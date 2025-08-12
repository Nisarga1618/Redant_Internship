import mongoose from 'mongoose';
import { config } from 'dotenv';

config(); // Load environment variables from .env file

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI as string); // Use the MONGO_URI from .env
    console.log('Connected to MongoDB successfully');
  } catch (error) {
    console.error('Connection failed:', error);
    process.exit(1);
  }
};