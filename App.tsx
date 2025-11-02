import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { GlobeView } from './components/GlobeView';
import { SidePanel } from './components/SidePanel';
import { OrbitalObject } from './types';
import { mockOrbitalObjects } from './data/mockData';

const App: React.FC = () => {
  const [activePanel, setActivePanel] = useState<'catalog' | 'mission' | 'simulation' | null>('catalog');
  const [selectedObject, setSelectedObject] = useState<OrbitalObject | null>(null);

  const handleSelectObject = useCallback((object: OrbitalObject | null) => {
    setSelectedObject(object);
    if (object) {
        setActivePanel(null); // When an object is selected, hide any active menu panel to show the object details.
    }
  }, [setActivePanel]);

  return (
    <div className="w-screen h-screen bg-black text-white relative">
      <Header setActivePanel={setActivePanel} activePanel={activePanel}/>
      <main className="w-full h-full">
        <GlobeView
          objects={mockOrbitalObjects}
          onSelectObject={handleSelectObject}
          selectedObject={selectedObject}
        />
      </main>
      <SidePanel 
        activePanel={activePanel} 
        selectedObject={selectedObject}
        objects={mockOrbitalObjects}
        onSelectObject={setSelectedObject}
        setActivePanel={setActivePanel}
      />
    </div>
  );
};

export default App;