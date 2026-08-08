import mongoose from 'mongoose';

export const connectDB = async (): Promise<boolean> => {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.log('ℹ️  No MONGODB_URI found. Initializing RescueSphere In-Memory Data Store (Production-Ready Mock Mode).');
    return false;
  }

  try {
    await mongoose.connect(uri);
    console.log('✅ MongoDB Atlas Connected Successfully.');
    return true;
  } catch (error) {
    console.warn('⚠️  MongoDB Connection Failed. Falling back to RescueSphere In-Memory Data Store.', error);
    return false;
  }
};
