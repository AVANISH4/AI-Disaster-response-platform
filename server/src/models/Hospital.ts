import mongoose, { Schema, Document } from 'mongoose';

export interface IHospital extends Document {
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

const HospitalSchema = new Schema<IHospital>(
  {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    location: {
      lat: { type: Number, required: true },
      lng: { type: Number, required: true },
      address: { type: String, required: true },
    },
    totalBeds: { type: Number, default: 200 },
    availableBeds: { type: Number, default: 45 },
    icuBedsTotal: { type: Number, default: 30 },
    icuBedsAvailable: { type: Number, default: 6 },
    ambulancesAvailable: { type: Number, default: 8 },
    doctorsOnDuty: { type: Number, default: 35 },
    bloodBankStatus: {
      oPositive: { type: Number, default: 45 },
      oNegative: { type: Number, default: 12 },
      aPositive: { type: Number, default: 30 },
      bPositive: { type: Number, default: 25 },
      abPositive: { type: Number, default: 10 },
    },
    status: { type: String, enum: ['Normal', 'High Demand', 'Full Capacity', 'Emergency Only'], default: 'Normal' },
  },
  { timestamps: true }
);

export const Hospital = mongoose.model<IHospital>('Hospital', HospitalSchema);
