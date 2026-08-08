import mongoose, { Schema, Document } from 'mongoose';

export interface IResource extends Document {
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
  updatedAt: Date;
}

const ResourceSchema = new Schema<IResource>(
  {
    name: { type: String, required: true },
    category: {
      type: String,
      enum: ['Food', 'Water', 'Medicine', 'Blood Units', 'Blankets', 'Tents', 'Medical Kits', 'Fuel', 'Generators'],
      required: true,
    },
    quantity: { type: Number, required: true, default: 0 },
    unit: { type: String, required: true, default: 'units' },
    minThreshold: { type: Number, default: 100 },
    location: {
      name: { type: String, required: true },
      lat: { type: Number, required: true },
      lng: { type: Number, required: true },
    },
    supplier: { type: String, default: 'Central Disaster Relief NGO' },
    status: { type: String, enum: ['Surplus', 'Adequate', 'Low', 'Critical'], default: 'Adequate' },
  },
  { timestamps: true }
);

export const Resource = mongoose.model<IResource>('Resource', ResourceSchema);
