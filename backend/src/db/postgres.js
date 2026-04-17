import pg from 'pg';
import { env } from '../config/env.js';

const { Pool } = pg;

export const pgPool = new Pool({
  host: env.postgres.host,
  port: env.postgres.port,
  database: env.postgres.database,
  user: env.postgres.user,
  password: env.postgres.password,
  ssl: env.postgres.ssl,
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 5000,
});

export const withPgClient = async (fn) => {
  const client = await pgPool.connect();
  try {
    return await fn(client);
  } finally {
    client.release();
  }
};
