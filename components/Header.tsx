import React from 'react';
import { GlobeIcon, ListIcon, RocketIcon, TargetIcon } from './icons';

interface HeaderProps {
    setActivePanel: (panel: 'catalog' | 'mission' | 'simulation' | null) => void;
    activePanel: 'catalog' | 'mission' | 'simulation' | null;
}

export const Header: React.FC<HeaderProps> = ({ setActivePanel, activePanel }) => {
  const NavButton = ({ panel, icon, label }: { panel: 'catalog' | 'mission' | 'simulation', icon: React.ReactNode, label: string }) => (
    <button
        onClick={() => setActivePanel(activePanel === panel ? null : panel)}
        className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
            activePanel === panel ? 'bg-cyan-500/20 text-cyan-400' : 'text-gray-400 hover:bg-gray-700/50 hover:text-white'
        }`}
    >
        {icon}
        {label}
    </button>
  );
    
  return (
    <header className="absolute top-0 left-0 right-0 z-10 p-4 flex justify-between items-center bg-black/20 backdrop-blur-sm">
      <div className="flex items-center gap-3">
        <GlobeIcon className="w-8 h-8 text-cyan-400" />
        <h1 className="text-xl font-bold text-gray-100 tracking-wider">NEXORA Mission Control</h1>
      </div>
      <nav className="flex items-center gap-2 bg-gray-900/50 border border-gray-700 rounded-lg p-1">
        <NavButton panel="catalog" icon={<ListIcon className="w-5 h-5" />} label="Object Catalog" />
        <NavButton panel="mission" icon={<RocketIcon className="w-5 h-5" />} label="Mission Planner" />
        <NavButton panel="simulation" icon={<TargetIcon className="w-5 h-5" />} label="Simulation" />
      </nav>
      <div className="w-48 text-right">
        <div className="text-sm text-gray-400">STATUS: <span className="text-green-400 font-semibold">NOMINAL</span></div>
      </div>
    </header>
  );
};
