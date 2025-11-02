import { OrbitalObject, ObjectType, RiskLevel, TelemetryPoint } from '../types';

export const mockOrbitalObjects: OrbitalObject[] = [
  {
    id: 'sat-001',
    name: 'NEXORA-1',
    type: ObjectType.DRONE,
    riskLevel: RiskLevel.LOW,
    collisionProbability: 0.001,
    size: 5,
    source: 'NEXORA',
    orbitalParameters: { semiMajorAxis: 6871000, inclination: 28.5 }, // LEO
  },
  {
    id: 'deb-001',
    name: 'DEBRIS 34B',
    type: ObjectType.DEBRIS,
    riskLevel: RiskLevel.HIGH,
    collisionProbability: 0.87,
    size: 0.5,
    source: 'USA',
    orbitalParameters: { semiMajorAxis: 7000000, inclination: 51.6 }, // LEO
  },
  {
    id: 'sat-002',
    name: 'STARLINK-2042',
    type: ObjectType.SATELLITE,
    riskLevel: RiskLevel.MEDIUM,
    collisionProbability: 0.12,
    size: 2,
    source: 'SPACEX',
    orbitalParameters: { semiMajorAxis: 6921000, inclination: 53 }, // LEO
  },
   {
    id: 'sat-003',
    name: 'ISS',
    type: ObjectType.SATELLITE,
    riskLevel: RiskLevel.LOW,
    collisionProbability: 0.005,
    size: 109,
    source: 'International',
    orbitalParameters: { semiMajorAxis: 6790000, inclination: 51.6 },
  },
  {
    id: 'deb-002',
    name: 'IRIDIUM 33 DEBRIS',
    type: ObjectType.DEBRIS,
    riskLevel: RiskLevel.CRITICAL,
    collisionProbability: 0.95,
    size: 1.2,
    source: 'USA',
    orbitalParameters: { semiMajorAxis: 7158000, inclination: 86.4 },
  },
];

export const mockTelemetryData: TelemetryPoint[] = Array.from({ length: 100 }, (_, i) => ({
  time: i,
  battery: 100 - i * 0.3 + (Math.random() - 0.5) * 5,
  altitude: 500 + Math.sin(i * 0.1) * 20 + (Math.random() - 0.5) * 5,
  velocity: 7.6 + Math.cos(i * 0.1) * 0.1 + (Math.random() - 0.5) * 0.05,
}));
