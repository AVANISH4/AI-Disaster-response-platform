import mongoose, { Schema, Document } from 'mongoose';
import { UserRole } from '../types';

export interface IUser extends Document {
  name: string;
  email: string;
  password?: string;
  role: UserRole;
  phone?: string;
  avatar?: string;
  googleId?: string;
  isVerified: boolean;
  otpCode?: string;
  otpExpires?: Date;
  location?: {
    lat: number;
    lng: number;
    address?: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String },
    role: {
      type: String,
      enum: ['Citizen', 'Volunteer', 'Police', 'Fire Department', 'Hospital', 'NGO', 'Government Admin', 'Super Admin'],
      default: 'Citizen',
    },
    phone: { type: String },
    avatar: { type: String },
    googleId: { type: String },
    isVerified: { type: Boolean, default: true },
    otpCode: { type: String },
    otpExpires: { type: Date },
    location: {
      lat: { type: Number },
      lng: { type: Number },
      address: { type: String },
    },
  },
  { timestamps: true }
);

export const User = mongoose.model<IUser>('User', UserSchema);
