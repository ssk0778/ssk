import React, { useState } from 'react';
import { Card } from './shared/Card';
import { OrbitalObject, RiskLevel, ObjectType } from '../types';
import { DebrisIcon, DroneIcon, SatelliteIcon } from './icons';

interface ObjectCatalogPanelProps {
  objects: OrbitalObject[];
  onSelectObject: (object: OrbitalObject) => void;
  onClose: () => void;
}

const riskColorMap: Record<RiskLevel, string> = {
    [RiskLevel.LOW]: 'bg-green-500/20 text-green-400',
    [RiskLevel.MEDIUM]: 'bg-yellow-500/20 text-yellow-400',
    [RiskLevel.HIGH]: 'bg-orange-500/20 text-orange-400',
    [RiskLevel.CRITICAL]: 'bg-red-500/20 text-red-500',
};

const TypeIcon = ({ type, className }: { type: OrbitalObject['type'], className?: string}) => {
    const props = {className: `w-5 h-5 ${className || ''}`.trim()};
    switch(type) {
        case ObjectType.SATELLITE: return <SatelliteIcon {...props} />;
        case ObjectType.DEBRIS: return <DebrisIcon {...props} />;
        case ObjectType.DRONE: return <DroneIcon {...props} />;
        default: return null;
    }
}

export const ObjectCatalogPanel: React.FC<ObjectCatalogPanelProps> = ({ objects, onSelectObject, onClose }) => {
  const [filter, setFilter] = useState('');

  const filteredObjects = objects.filter(obj =>
    obj.name.toLowerCase().includes(filter.toLowerCase()) ||
    obj.id.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <Card className="flex flex-col h-full">
      <div className="flex justify-between items-start mb-4">
        <h2 className="text-lg font-bold text-white">Object Catalog</h2>
        <button onClick={onClose} className="text-gray-400 hover:text-white">&times;</button>
      </div>
      
      <input
        type="text"
        placeholder="Search by name or ID..."
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        className="w-full bg-gray-900 border border-gray-600 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-cyan-500 focus:border-cyan-500 sm:text-sm mb-4"
      />

      <div className="flex-grow overflow-y-auto">
        <table className="w-full text-sm text-left text-gray-400">
          <thead className="text-xs text-gray-300 uppercase bg-gray-900/70 sticky top-0">
            <tr>
              <th scope="col" className="px-4 py-2"></th>
              <th scope="col" className="px-4 py-2">Name</th>
              <th scope="col" className="px-4 py-2">Risk</th>
            </tr>
          </thead>
          <tbody>
            {filteredObjects.map(obj => (
              <tr
                key={obj.id}
                onClick={() => onSelectObject(obj)}
                className="border-b border-gray-800 hover:bg-gray-700/50 cursor-pointer"
              >
                <td className="pl-4 py-3"><TypeIcon type={obj.type} /></td>
                <td className="px-4 py-3 font-medium text-white">{obj.name}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${riskColorMap[obj.riskLevel]}`}>
                    {obj.riskLevel}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
};
