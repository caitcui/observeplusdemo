import { createApp } from './app.js';
import { assertRequiredEnv, env } from './config/env.js';
import { connectMongo } from './db/mongo.js';
import { pgPool } from './db/postgres.js';

const bootstrap = async () => {
  assertRequiredEnv();

  await connectMongo();
  await pgPool.query('SELECT 1');

  const app = createApp();
  app.listen(env.port, () => {
    // eslint-disable-next-line no-console
    console.log(`observeplus-backend listening on :${env.port}`);
  });
};

bootstrap().catch((error) => {
  // eslint-disable-next-line no-console
  console.error('Failed to start backend:', error);
  process.exit(1);
});
