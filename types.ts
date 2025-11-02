export enum ObjectType {
  SATELLITE = 'Satellite',
  DEBRIS = 'Debris',
  DRONE = 'Drone',
  UNKNOWN = 'Unknown',
}

export enum RiskLevel {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High',
  CRITICAL = 'Critical',
}

export interface OrbitalObject {
  id: string;
  name: string;
  type: ObjectType;
  riskLevel: RiskLevel;
  collisionProbability: number;
  size: number; // in meters
  source: string; // country or organization
  orbitalParameters: {
    semiMajorAxis: number; // in meters from earth center
    inclination: number; // in degrees
  };
}

export enum InterceptStrategy {
  CAPTURE = 'Capture',
  DEBOOST = 'Deboost',
  NUDGE = 'Nudge',
}

export interface Mission {
  id: string;
  name: string;
  targetObjectId: string;
  strategy: InterceptStrategy;
  droneId: string;
  estimatedDeltaV: number; // m/s
  estimatedFuel: number; // kg
  timeline: string; // e.g., "72 hours"
  status: 'Planning' | 'Dispatched' | 'Completed' | 'Failed';
}

export interface TelemetryPoint {
  time: number;
  battery: number; // percentage
  altitude: number; // km
  velocity: number; // km/s
}
