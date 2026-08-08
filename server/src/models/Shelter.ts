import mongoose, { Schema, Document } from 'mongoose';

export interface IShelter extends Document {
  name: string;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  totalCapacity: number;
  currentOccupancy: number;
  contactPerson: string;
  phone: string;
  suppliesAvailable: {
    food: boolean;
    water: boolean;
    medical: boolean;
    blankets: boolean;
  };
  status: 'Open' | 'Near Capacity' | 'Full' | 'Closed';
}

const ShelterSchema = new Schema<IShelter>(
  {
    name: { type: String, required: true },
    location: {
      lat: { type: Number, required: true },
      lng: { type: Number, required: true },
      address: { type: String, required: true },
    },
    totalCapacity: { type: Number, default: 500 },
    currentOccupancy: { type: Number, default: 180 },
    contactPerson: { type: String, required: true },
    phone: { type: String, required: true },
    suppliesAvailable: {
      food: { type: Boolean, default: true },
      water: { type: Boolean, default: true },
      medical: { type: Boolean, default: true },
      blankets: { type: Boolean, default: true },
    },
    status: { type: String, enum: ['Open', 'Near Capacity', 'Full', 'Closed'], default: 'Open' },
  },
  { timestamps: true }
);

export const Shelter = mongoose.model<IShelter>('Shelter', ShelterSchema);
