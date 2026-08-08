import mongoose, { Schema, Document } from 'mongoose';

export interface IVolunteer extends Document {
  userId?: string;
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
  assignedMissionId?: string;
  completedMissions: number;
  badgeLevel: 'Bronze' | 'Silver' | 'Gold' | 'Platinum Hero';
  rating: number;
}

const VolunteerSchema = new Schema<IVolunteer>(
  {
    userId: { type: String },
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, required: true },
    skills: [{ type: String }],
    isAvailable: { type: Boolean, default: true },
    location: {
      lat: { type: Number, required: true },
      lng: { type: Number, required: true },
      address: { type: String, required: true },
    },
    assignedMissionId: { type: String },
    completedMissions: { type: Number, default: 0 },
    badgeLevel: { type: String, enum: ['Bronze', 'Silver', 'Gold', 'Platinum Hero'], default: 'Silver' },
    rating: { type: Number, default: 4.8 },
  },
  { timestamps: true }
);

export const Volunteer = mongoose.model<IVolunteer>('Volunteer', VolunteerSchema);
