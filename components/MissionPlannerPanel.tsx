import React, { useState } from 'react';
import { Card } from './shared/Card';
import { Button } from './shared/Button';
import { InterceptStrategy, OrbitalObject } from '../types';
import { RocketIcon } from './icons';

interface MissionPlannerPanelProps {
  targetObject?: OrbitalObject;
  objects: OrbitalObject[];
  onClose: () => void;
}

export const MissionPlannerPanel: React.FC<MissionPlannerPanelProps> = ({ targetObject, objects, onClose }) => {
  const [missionName, setMissionName] = useState(`Intercept ${targetObject?.name || ''}`);
  const [selectedTarget, setSelectedTarget] = useState(targetObject?.id || '');
  const [strategy, setStrategy] = useState<InterceptStrategy>(InterceptStrategy.CAPTURE);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would dispatch an action to create a mission
    console.log({
      missionName,
      target: selectedTarget,
      strategy,
    });
    alert('Mission dispatched to simulation!');
  };

  return (
    <Card className="flex flex-col h-full">
        <div className="flex justify-between items-start mb-4">
          <h2 className="text-lg font-bold text-white">Mission Planner</h2>
           <button onClick={onClose} className="text-gray-400 hover:text-white">&times;</button>
        </div>
        
      <form onSubmit={handleSubmit} className="flex flex-col flex-grow space-y-4">
        <div>
          <label htmlFor="missionName" className="block text-sm font-medium text-gray-300">Mission Name</label>
          <input
            type="text"
            id="missionName"
            value={missionName}
            onChange={(e) => setMissionName(e.target.value)}
            className="mt-1 block w-full bg-gray-900 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-cyan-500 focus:border-cyan-500 sm:text-sm"
          />
        </div>

        <div>
          <label htmlFor="target" className="block text-sm font-medium text-gray-300">Target Object</label>
          <select
            id="target"
            value={selectedTarget}
            onChange={(e) => setSelectedTarget(e.target.value)}
            className="mt-1 block w-full bg-gray-900 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-cyan-500 focus:border-cyan-500 sm:text-sm"
          >
            <option value="" disabled>Select a target...</option>
            {objects.map(obj => (
              <option key={obj.id} value={obj.id}>{obj.name}</option>
            ))}
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-300">Intercept Strategy</label>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {Object.values(InterceptStrategy).map(s => (
              <button
                key={s}
                type="button"
                onClick={() => setStrategy(s)}
                className={`px-3 py-2 text-sm rounded-md border transition-colors ${
                  strategy === s ? 'bg-cyan-500 border-cyan-500 text-white' : 'bg-gray-700 border-gray-600 text-gray-300 hover:bg-gray-600'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-grow">
             <h3 className="text-md font-semibold text-gray-200 mb-2">Estimates</h3>
             <div className="bg-gray-900/50 p-3 rounded-md space-y-2 text-sm">
                <div className="flex justify-between items-center">
                    <span className="text-gray-400">Est. Delta-V</span>
                    <span className="text-white font-mono">125.4 m/s</span>
                </div>
                 <div className="flex justify-between items-center">
                    <span className="text-gray-400">Est. Fuel</span>
                    <span className="text-white font-mono">8.2 kg</span>
                </div>
                 <div className="flex justify-between items-center">
                    <span className="text-gray-400">Est. Timeline</span>
                    <span className="text-white font-mono">48 hours</span>
                </div>
            </div>
        </div>

        <div className="mt-auto pt-4 border-t border-gray-700">
          <Button type="submit" className="w-full" leftIcon={<RocketIcon className="w-4 h-4" />}>
            Dispatch Mission
          </Button>
        </div>
      </form>
    </Card>
  );
};
