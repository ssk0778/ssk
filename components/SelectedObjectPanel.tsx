import React from 'react';
import { OrbitalObject, RiskLevel, ObjectType } from '../types';
import { Card } from './shared/Card';
import { Button } from './shared/Button';
import { DebrisIcon, DroneIcon, SatelliteIcon, TargetIcon } from './icons';

interface SelectedObjectPanelProps {
  object: OrbitalObject;
  onClose: () => void;
  onPlanMission: (objectId: string) => void;
}

const riskColorMap: Record<RiskLevel, string> = {
    [RiskLevel.LOW]: 'text-green-400 border-green-400',
    [RiskLevel.MEDIUM]: 'text-yellow-400 border-yellow-400',
    [RiskLevel.HIGH]: 'text-orange-400 border-orange-400',
    [RiskLevel.CRITICAL]: 'text-red-500 border-red-500',
};

const TypeIcon = ({ type, className }: { type: OrbitalObject['type'], className?: string}) => {
    switch(type) {
        case ObjectType.SATELLITE: return <SatelliteIcon className={className} />;
        case ObjectType.DEBRIS: return <DebrisIcon className={className} />;
        case ObjectType.DRONE: return <DroneIcon className={className} />;
        default: return null;
    }
}

export const SelectedObjectPanel: React.FC<SelectedObjectPanelProps> = ({ object, onClose, onPlanMission }) => {
  return (
    <Card className="flex flex-col h-full">
      <div className="flex justify-between items-start">
          <div className="flex items-center gap-3">
              <TypeIcon type={object.type} className="w-8 h-8 text-cyan-400"/>
              <div>
                  <h2 className="text-lg font-bold text-white">{object.name}</h2>
                  <p className="text-sm text-gray-400">{object.id} &middot; {object.source}</p>
              </div>
          </div>
        <button onClick={onClose} className="text-gray-400 hover:text-white">&times;</button>
      </div>
      
      <div className="mt-4 flex-grow overflow-y-auto space-y-4 pr-2">
        <div className="grid grid-cols-2 gap-4 text-sm">
            <InfoItem label="Object Type" value={object.type} />
            <InfoItem label="Object Size" value={`${object.size} m`} />
            <InfoItem label="Inclination" value={`${object.orbitalParameters.inclination}°`} />
            <InfoItem label="Altitude" value={`${(object.orbitalParameters.semiMajorAxis - 6371000) / 1000} km`} />
        </div>

        <div>
            <h3 className="text-md font-semibold text-gray-200 mb-2">Risk Assessment</h3>
            <div className="bg-gray-900/50 p-3 rounded-md space-y-2">
                <div className="flex justify-between items-center">
                    <span className="text-gray-400">Risk Level</span>
                    <span className={`text-sm font-semibold px-2 py-0.5 rounded-full border ${riskColorMap[object.riskLevel]}`}>
                        {object.riskLevel}
                    </span>
                </div>
                 <div className="flex justify-between items-center">
                    <span className="text-gray-400">Collision Probability</span>
                    <span className="text-white font-mono">{ (object.collisionProbability * 100).toFixed(2) }%</span>
                </div>
            </div>
        </div>
      </div>
      
      <div className="mt-4 pt-4 border-t border-gray-700">
        <Button onClick={() => onPlanMission(object.id)} className="w-full" leftIcon={<TargetIcon className="w-4 h-4" />}>
          Plan Intercept Mission
        </Button>
      </div>
    </Card>
  );
};

const InfoItem = ({ label, value }: { label: string, value: string | number }) => (
    <div className="bg-gray-900/50 p-2 rounded-md">
        <p className="text-xs text-cyan-400 uppercase tracking-wider">{label}</p>
        <p className="text-md font-semibold text-white">{value}</p>
    </div>
)
