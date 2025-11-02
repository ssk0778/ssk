import React from 'react';
import { Card } from './shared/Card';
import { Button } from './shared/Button';
import { TelemetryPoint } from '../types';
import { mockTelemetryData } from '../data/mockData';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

// Note: This component uses 'recharts' for charting, which is assumed to be available in the execution environment.

interface SimulationPanelProps {
    onClose: () => void;
}

const Chart: React.FC<{ data: TelemetryPoint[], dataKey: keyof TelemetryPoint, name: string, color: string, unit: string }> = ({ data, dataKey, name, color, unit }) => (
    <div className="h-40">
        <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="time" stroke="#9ca3af" fontSize={12} tick={{ fill: '#9ca3af' }} />
                <YAxis stroke="#9ca3af" fontSize={12} tick={{ fill: '#9ca3af' }} unit={unit} />
                <Tooltip
                    contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #4b5563' }}
                    labelStyle={{ color: '#d1d5db' }}
                />
                <Legend wrapperStyle={{fontSize: "12px"}}/>
                <Line type="monotone" dataKey={dataKey} name={name} stroke={color} strokeWidth={2} dot={false} />
            </LineChart>
        </ResponsiveContainer>
    </div>
);


export const SimulationPanel: React.FC<SimulationPanelProps> = ({ onClose }) => {
  return (
    <Card className="flex flex-col h-full">
      <div className="flex justify-between items-start mb-4">
        <h2 className="text-lg font-bold text-white">Simulation Console</h2>
        <button onClick={onClose} className="text-gray-400 hover:text-white">&times;</button>
      </div>

      <div className="flex items-center justify-center gap-2 p-2 bg-gray-900/50 rounded-md">
        <Button variant="secondary">▶ Play</Button>
        <Button variant="secondary">❚❚ Pause</Button>
        <Button variant="secondary">■ Stop</Button>
        <Button variant="secondary">› Step</Button>
      </div>

      <div className="mt-4 flex-grow space-y-4 overflow-y-auto">
        <h3 className="text-md font-semibold text-gray-200">Drone Telemetry (NEXORA-1)</h3>
        <Chart data={mockTelemetryData} dataKey="altitude" name="Altitude" color="#38bdf8" unit="km" />
        <Chart data={mockTelemetryData} dataKey="velocity" name="Velocity" color="#a78bfa" unit="km/s" />
        <Chart data={mockTelemetryData} dataKey="battery" name="Battery" color="#4ade80" unit="%" />
      </div>

      <div className="mt-4 pt-4 border-t border-gray-700">
        <Button variant="secondary" className="w-full">Export Simulation Data</Button>
      </div>
    </Card>
  );
};
