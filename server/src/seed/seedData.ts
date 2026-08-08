import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { connectDB } from '../config/db';
import { Incident } from '../models/Incident';
import { Hospital } from '../models/Hospital';
import { Resource } from '../models/Resource';
import { Volunteer } from '../models/Volunteer';
import { Shelter } from '../models/Shelter';
import { PoliceStation } from '../models/PoliceStation';
import { FireStation } from '../models/FireStation';
import { initialIncidents, initialHospitals, initialResources, initialVolunteers, initialShelters, initialPolice, initialFire } from '../config/inMemoryDb';

dotenv.config();

const seed = async () => {
  console.log('🌱 RescuingSphere AI Seed Data Script Starting...');
  const isConnected = await connectDB();

  if (isConnected) {
    console.log('Clearing old collections...');
    await Incident.deleteMany({});
    await Hospital.deleteMany({});
    await Resource.deleteMany({});
    await Volunteer.deleteMany({});
    await Shelter.deleteMany({});
    await PoliceStation.deleteMany({});
    await FireStation.deleteMany({});

    console.log('Seeding MongoDB Atlas...');
    await Incident.insertMany(initialIncidents.map(({ _id, ...rest }) => rest));
    await Hospital.insertMany(initialHospitals.map(({ _id, ...rest }) => rest));
    await Resource.insertMany(initialResources.map(({ _id, ...rest }) => rest));
    await Volunteer.insertMany(initialVolunteers.map(({ _id, ...rest }) => rest));
    await Shelter.insertMany(initialShelters.map(({ _id, ...rest }) => rest));
    await PoliceStation.insertMany(initialPolice.map(({ _id, ...rest }) => rest));
    await FireStation.insertMany(initialFire.map(({ _id, ...rest }) => rest));

    console.log('✅ MongoDB Atlas Seed Completed Successfully!');
    process.exit(0);
  } else {
    console.log('ℹ️ In-Memory DB Mode active. Seed data pre-loaded into memory arrays.');
    process.exit(0);
  }
};

seed();
