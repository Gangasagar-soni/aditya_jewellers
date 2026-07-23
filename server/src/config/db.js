import mongoose from 'mongoose';
import { env } from './env.js';

mongoose.set('strictQuery', true);
mongoose.connection.on('error', (error) => console.error('MongoDB connection error:', error.message));
mongoose.connection.on('disconnected', () => console.warn('MongoDB disconnected'));

export async function connectDb() {
  await mongoose.connect(env.mongoUri, { serverSelectionTimeoutMS: 10000, maxPoolSize: 10, minPoolSize: 1 });
  console.log('MongoDB connected');
}

export async function disconnectDb() {
  if (mongoose.connection.readyState !== 0) await mongoose.disconnect();
}
