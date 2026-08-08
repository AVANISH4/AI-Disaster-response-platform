import mongoose, { Schema, Document } from 'mongoose';
import { DisasterType, PriorityLevel, IncidentStatus } from '../types';

export interface IIncident extends Document {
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
    userId?: string;
  };
  mediaUrls: string[];
  aiAnalysis?: {
    severityScore: number;
    confidenceScore: number;
    recommendedActions: string[];
    affectedAreaKm2: number;
    estimatedDamageUSD: number;
  };
  assignedUnits: {
    volunteers: string[];
    hospitals: string[];
    police: string[];
    fire: string[];
  };
  createdAt: Date;
  updatedAt: Date;
}

const IncidentSchema = new Schema<IIncident>(
  {
    title: { type: String, required: true },
    disasterType: { type: String, required: true },
    priority: { type: String, enum: ['Low', 'Medium', 'High', 'Critical'], default: 'High' },
    status: { type: String, enum: ['Reported', 'Verified', 'Dispatched', 'In Progress', 'Resolved', 'Closed'], default: 'Reported' },
    description: { type: String, required: true },
    victimCount: { type: Number, default: 0 },
    location: {
      lat: { type: Number, required: true },
      lng: { type: Number, required: true },
      address: { type: String, required: true },
      landmark: { type: String },
    },
    reporter: {
      name: { type: String, default: 'Anonymous Citizen' },
      phone: { type: String },
      isAnonymous: { type: Boolean, default: false },
      userId: { type: String },
    },
    mediaUrls: [{ type: String }],
    aiAnalysis: {
      severityScore: { type: Number, default: 85 },
      confidenceScore: { type: Number, default: 94 },
      recommendedActions: [{ type: String }],
      affectedAreaKm2: { type: Number, default: 12.5 },
      estimatedDamageUSD: { type: Number, default: 450000 },
    },
    assignedUnits: {
      volunteers: [{ type: String }],
      hospitals: [{ type: String }],
      police: [{ type: String }],
      fire: [{ type: String }],
    },
  },
  { timestamps: true }
);

export const Incident = mongoose.model<IIncident>('Incident', IncidentSchema);
