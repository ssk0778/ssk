import React, { useEffect, useRef, useState } from 'react';
import { OrbitalObject, RiskLevel } from '../types';

declare global {
    interface Window {
        Cesium: any;
    }
}

interface GlobeViewProps {
  objects: OrbitalObject[];
  onSelectObject: (object: OrbitalObject | null) => void;
  selectedObject: OrbitalObject | null;
}

// NOTE: Please use your own Cesium ION Access Token for production use.
const CESIUM_ION_TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiJlYWE1OWUxNy1mMWZiLTQzYjYtYTQ0OS1kMWFjYmFkNjc5YzciLCJpZCI6Njk5Nywic2NvcGVzIjpbImFzciIsImdjIl0sImlhdCI6MTU0ODk4MDI5MX0.sfwE5zAp5Q2w2n-2S9n_I5aym5i3n4INd3t7t3iIIMs';

export const GlobeView: React.FC<GlobeViewProps> = ({ objects, onSelectObject, selectedObject }) => {
  const cesiumContainer = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<any>(null);
  const propsRef = useRef({ objects, onSelectObject });
  const [isViewerInitialized, setIsViewerInitialized] = useState(false);

  useEffect(() => {
    propsRef.current = { objects, onSelectObject };
  }, [objects, onSelectObject]);

  // Effect for viewer initialization, runs only once on mount
  useEffect(() => {
    let viewer: any;
    let handler: any;

    if (cesiumContainer.current) {
      window.Cesium.Ion.defaultAccessToken = CESIUM_ION_TOKEN;

      viewer = new window.Cesium.Viewer(cesiumContainer.current, {
        animation: false,
        timeline: false,
        fullscreenButton: false,
        geocoder: false,
        homeButton: false,
        infoBox: false,
        sceneModePicker: false,
        selectionIndicator: false,
        navigationHelpButton: false,
        baseLayerPicker: false,
        imageryProvider: new window.Cesium.IonImageryProvider({ assetId: 3954 }),
        terrainProvider: window.Cesium.Terrain.fromWorldTerrain(),
      });
      
      viewer.scene.globe.enableLighting = true;
      viewerRef.current = viewer;

      handler = new window.Cesium.ScreenSpaceEventHandler(viewer.scene.canvas);
      handler.setInputAction((movement: any) => {
        const pickedObject = viewer.scene.pick(movement.position);
        if (window.Cesium.defined(pickedObject) && pickedObject.id) {
            const selected = propsRef.current.objects.find(o => o.id === pickedObject.id.id);
            propsRef.current.onSelectObject(selected || null);
        } else {
            propsRef.current.onSelectObject(null);
        }
      }, window.Cesium.ScreenSpaceEventType.LEFT_CLICK);

      setIsViewerInitialized(true);
    }
    
    return () => {
        // Cleanup function
        if (handler && !handler.isDestroyed()) {
            handler.destroy();
        }
        if (viewer && !viewer.isDestroyed()) {
            viewer.destroy();
        }
        viewerRef.current = null;
        setIsViewerInitialized(false);
    };
  }, []); // Empty dependency array ensures this runs only once on mount and unmount

  // Effect for updating entities when objects array or viewer initialization status changes
  useEffect(() => {
    if (!isViewerInitialized || !viewerRef.current) return;
    const viewer = viewerRef.current;

    viewer.entities.removeAll();

    const riskColorMapCesium: Record<RiskLevel, any> = {
        [RiskLevel.LOW]: window.Cesium.Color.fromCssColorString('#22c55e'), // Green-500
        [RiskLevel.MEDIUM]: window.Cesium.Color.fromCssColorString('#f59e0b'), // Amber-500
        [RiskLevel.HIGH]: window.Cesium.Color.fromCssColorString('#f97316'), // Orange-500
        [RiskLevel.CRITICAL]: window.Cesium.Color.fromCssColorString('#ef4444'), // Red-500
    };

    objects.forEach(obj => {
      const semiMajorAxis = obj.orbitalParameters.semiMajorAxis;
      const inclination = obj.orbitalParameters.inclination;
      const raan = (obj.id.charCodeAt(0) + obj.id.charCodeAt(obj.id.length - 1)) % 360;
      
      const positionProperty = new window.Cesium.SampledPositionProperty();
      const start = viewer.clock.startTime;
      const period = 2 * Math.PI * Math.sqrt(Math.pow(semiMajorAxis, 3) / 3.986004418e14);
      const timeStepInSeconds = Math.round(period / 180);

      for (let i = 0; i <= period; i += timeStepInSeconds) {
          const time = window.Cesium.JulianDate.addSeconds(start, i, new window.Cesium.JulianDate());
          const meanAnomaly = (2 * Math.PI * i) / period;
          
          const x_orbital = semiMajorAxis * Math.cos(meanAnomaly);
          const y_orbital = semiMajorAxis * Math.sin(meanAnomaly);
          const positionInOrbitalPlane = new window.Cesium.Cartesian3(x_orbital, y_orbital, 0);

          const orbitalToEciMatrix = window.Cesium.Matrix3.multiply(
              window.Cesium.Matrix3.fromRotationZ(window.Cesium.Math.toRadians(raan)),
              window.Cesium.Matrix3.fromRotationX(window.Cesium.Math.toRadians(inclination)),
              new window.Cesium.Matrix3()
          );
          const positionInEci = window.Cesium.Matrix3.multiplyByVector(orbitalToEciMatrix, positionInOrbitalPlane, new window.Cesium.Cartesian3());
          
          const icrfToFixed = window.Cesium.Transforms.computeIcrfToFixedMatrix(time, new window.Cesium.Matrix3());
          if (window.Cesium.defined(icrfToFixed)) {
              const positionInFixedFrame = window.Cesium.Matrix3.multiplyByVector(icrfToFixed, positionInEci, new window.Cesium.Cartesian3());
              positionProperty.addSample(time, positionInFixedFrame);
          }
      }
      
      const pathColor = riskColorMapCesium[obj.riskLevel] || window.Cesium.Color.CYAN;

      viewer.entities.add({
          id: obj.id,
          name: obj.name,
          position: positionProperty,
          orientation: new window.Cesium.VelocityOrientationProperty(positionProperty),
          model: {
              uri: 'https://assets.cesium.com/models/satellite.glb',
              minimumPixelSize: 64,
              maximumScale: 1000,
          },
          path: {
              resolution: 1,
              material: new window.Cesium.PolylineGlowMaterialProperty({
                  glowPower: 0.25,
                  color: pathColor.withAlpha(0.9),
                  taperPower: 0.5,
              }),
              width: 3,
              trailTime: period/2,
              leadTime: period/2,
          },
      });
    });
  }, [objects, isViewerInitialized]);

  // Effect for tracking the selected object
  useEffect(() => {
    if (!isViewerInitialized || !viewerRef.current) return;
    const viewer = viewerRef.current;

    if (selectedObject) {
        const entity = viewer.entities.getById(selectedObject.id);
        if (entity) {
            viewer.trackedEntity = entity;
        }
    } else {
        viewer.trackedEntity = undefined;
    }
  }, [selectedObject, isViewerInitialized]);

  return <div ref={cesiumContainer} className="w-full h-full" />;
};
