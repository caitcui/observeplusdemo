import mongoose from 'mongoose';
import { env } from '../config/env.js';

let isConnected = false;

export const connectMongo = async () => {
  if (isConnected) return mongoose.connection;

  await mongoose.connect(env.mongodbUri, {
    autoIndex: true,
    serverSelectionTimeoutMS: 10000,
  });

  isConnected = true;
  return mongoose.connection;
};
