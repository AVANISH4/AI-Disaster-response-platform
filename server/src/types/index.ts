export type UserRole =
  | 'Citizen'
  | 'Volunteer'
  | 'Police'
  | 'Fire Department'
  | 'Hospital'
  | 'NGO'
  | 'Government Admin'
  | 'Super Admin';

export type DisasterType =
  | 'Flood'
  | 'Fire'
  | 'Earthquake'
  | 'Cyclone'
  | 'Landslide'
  | 'Forest Fire'
  | 'Building Collapse'
  | 'Road Accident'
  | 'Chemical Leak'
  | 'Tsunami'
  | 'Storm'
  | 'Heatwave'
  | 'Pandemic';

export type PriorityLevel = 'Low' | 'Medium' | 'High' | 'Critical';
export type IncidentStatus = 'Reported' | 'Verified' | 'Dispatched' | 'In Progress' | 'Resolved' | 'Closed';

export interface LocationCoordinates {
  lat: number;
  lng: number;
  address?: string;
  landmark?: string;
}

export interface DisasterAnalysisResult {
  disasterType: DisasterType;
  severityScore: number; // 0 to 100
  confidenceScore: number; // 0 to 100
  affectedAreaKm2: number;
  estimatedDamageUSD: number;
  recommendedActions: string[];
  suggestedResources: Array<{ name: string; quantity: number; unit: string }>;
  aiSummary: string;
}
