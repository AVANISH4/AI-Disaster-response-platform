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
  | 'Pandemic'
  | 'Other';

export type PriorityLevel = 'Low' | 'Medium' | 'High' | 'Critical';
export type IncidentStatus = 'Reported' | 'Verified' | 'Dispatched' | 'In Progress' | 'Resolved' | 'Closed';

export interface Incident {
  _id: string;
  title: string;
  disasterType: DisasterType;
  priority: PriorityLevel;
  status: IncidentStatus;
  description: string;
  victimCount: number;
  location: {
    lat: number;
    lng: number;
    address: string;
    landmark?: string;
  };
  reporter: {
    name: string;
    phone?: string;
    isAnonymous: boolean;
  };
  mediaUrls: string[];
  aiAnalysis?: {
    severityScore: number;
    confidenceScore: number;
    recommendedActions: string[];
    affectedAreaKm2: number;
    estimatedDamageUSD: number;
    aiSummary?: string;
    suggestedResources?: Array<{ name: string; quantity: number; unit: string }>;
  };
  assignedUnits: {
    volunteers: string[];
    hospitals: string[];
    police: string[];
    fire: string[];
  };
  createdAt: string;
  updatedAt: string;
}

export interface ResourceItem {
  _id: string;
  name: string;
  category: 'Food' | 'Water' | 'Medicine' | 'Blood Units' | 'Blankets' | 'Tents' | 'Medical Kits' | 'Fuel' | 'Generators';
  quantity: number;
  unit: string;
  minThreshold: number;
  location: {
    name: string;
    lat: number;
    lng: number;
  };
  supplier: string;
  status: 'Surplus' | 'Adequate' | 'Low' | 'Critical';
}

export interface HospitalData {
  _id: string;
  name: string;
  phone: string;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  totalBeds: number;
  availableBeds: number;
  icuBedsTotal: number;
  icuBedsAvailable: number;
  ambulancesAvailable: number;
  doctorsOnDuty: number;
  bloodBankStatus: {
    oPositive: number;
    oNegative: number;
    aPositive: number;
    bPositive: number;
    abPositive: number;
  };
  status: 'Normal' | 'High Demand' | 'Full Capacity' | 'Emergency Only';
}

export interface VolunteerData {
  _id: string;
  name: string;
  phone: string;
  email: string;
  skills: string[];
  isAvailable: boolean;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  completedMissions: number;
  badgeLevel: 'Bronze' | 'Silver' | 'Gold' | 'Platinum Hero';
  rating: number;
}
