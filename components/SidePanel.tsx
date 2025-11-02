import React from 'react';
import { OrbitalObject } from '../types';
import { SelectedObjectPanel } from './SelectedObjectPanel';
import { ObjectCatalogPanel } from './ObjectCatalogPanel';
import { MissionPlannerPanel } from './MissionPlannerPanel';
import { SimulationPanel } from './SimulationPanel';

interface SidePanelProps {
  activePanel: 'catalog' | 'mission' | 'simulation' | null;
  selectedObject: OrbitalObject | null;
  objects: OrbitalObject[];
  onSelectObject: (object: OrbitalObject | null) => void;
  setActivePanel: (panel: 'catalog' | 'mission' | 'simulation' | null) => void;
}

export const SidePanel: React.FC<SidePanelProps> = ({ activePanel, selectedObject, objects, onSelectObject, setActivePanel }) => {

  const handlePlanMission = (objectId: string) => {
    const target = objects.find(o => o.id === objectId);
    if (target) {
        onSelectObject(target);
        setActivePanel('mission');
    }
  };
  
  const handleSelectFromCatalog = (object: OrbitalObject) => {
    onSelectObject(object);
    setActivePanel(null); // Close catalog and show selected object panel
  }

  const renderContent = () => {
    if (activePanel === 'catalog') {
      return <ObjectCatalogPanel objects={objects} onSelectObject={handleSelectFromCatalog} onClose={() => setActivePanel(null)} />;
    }
    if (activePanel === 'mission') {
      return <MissionPlannerPanel targetObject={selectedObject || undefined} objects={objects} onClose={() => setActivePanel(null)} />;
    }
    if (activePanel === 'simulation') {
        return <SimulationPanel onClose={() => setActivePanel(null)}/>
    }
    if (selectedObject && !activePanel) {
      return <SelectedObjectPanel object={selectedObject} onClose={() => onSelectObject(null)} onPlanMission={handlePlanMission} />;
    }
    return null;
  };
  
  const content = renderContent();
  if (!content) return null;

  return (
    <aside className="absolute top-20 right-4 bottom-4 w-96 z-10 text-gray-200">
      {content}
    </aside>
  );
};
