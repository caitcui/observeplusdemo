import dotenv from 'dotenv';

dotenv.config();

const asBool = (value, fallback = false) => {
  if (value == null) return fallback;
  return String(value).toLowerCase() === 'true';
};

export const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT || 4000),
  apiSharedSecret: process.env.API_SHARED_SECRET || '',
  mongodbUri: process.env.MONGODB_URI || '',
  postgres: {
    host: process.env.POSTGRES_HOST || 'localhost',
    port: Number(process.env.POSTGRES_PORT || 5432),
    database: process.env.POSTGRES_DB || 'observeplus',
    user: process.env.POSTGRES_USER || 'postgres',
    password: process.env.POSTGRES_PASSWORD || '',
    ssl: asBool(process.env.POSTGRES_SSL, false)
      ? { rejectUnauthorized: false }
      : false,
  },
};

export const assertRequiredEnv = () => {
  const missing = [];
  if (!env.mongodbUri) missing.push('MONGODB_URI');
  if (!env.postgres.host) missing.push('POSTGRES_HOST');
  if (!env.postgres.database) missing.push('POSTGRES_DB');
  if (!env.postgres.user) missing.push('POSTGRES_USER');

  if (missing.length > 0) {
    throw new Error(`Missing required env vars: ${missing.join(', ')}`);
  }
};
