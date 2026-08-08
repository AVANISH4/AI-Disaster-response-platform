import mongoose, { Schema, Document } from 'mongoose';

export interface IFireStation extends Document {
  name: string;
  phone: string;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  fireTrucksAvailable: number;
  hazmatUnits: number;
  firefightersOnDuty: number;
  chiefOfficer: string;
}

const FireStationSchema = new Schema<IFireStation>(
  {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    location: {
      lat: { type: Number, required: true },
      lng: { type: Number, required: true },
      address: { type: String, required: true },
    },
    fireTrucksAvailable: { type: Number, default: 6 },
    hazmatUnits: { type: Number, default: 2 },
    firefightersOnDuty: { type: Number, default: 18 },
    chiefOfficer: { type: String, default: 'Captain R. Miller' },
  },
  { timestamps: true }
);

export const FireStation = mongoose.model<IFireStation>('FireStation', FireStationSchema);
