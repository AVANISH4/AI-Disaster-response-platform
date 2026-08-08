import mongoose, { Schema, Document } from 'mongoose';

export interface IPoliceStation extends Document {
  name: string;
  phone: string;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  activeUnits: number;
  availableVehicles: number;
  chiefOfficer: string;
}

const PoliceStationSchema = new Schema<IPoliceStation>(
  {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    location: {
      lat: { type: Number, required: true },
      lng: { type: Number, required: true },
      address: { type: String, required: true },
    },
    activeUnits: { type: Number, default: 24 },
    availableVehicles: { type: Number, default: 10 },
    chiefOfficer: { type: String, default: 'Commander J. Vance' },
  },
  { timestamps: true }
);

export const PoliceStation = mongoose.model<IPoliceStation>('PoliceStation', PoliceStationSchema);
