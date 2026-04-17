import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pgPool } from '../db/postgres.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const run = async () => {
  const relativePath = process.argv[2];
  if (!relativePath) {
    throw new Error('Usage: node src/scripts/runSqlFile.js <sql-file-path>');
  }

  const rootDir = path.resolve(__dirname, '../../');
  const sqlFile = path.resolve(rootDir, relativePath);
  const sql = await fs.readFile(sqlFile, 'utf8');

  await pgPool.query(sql);
  // eslint-disable-next-line no-console
  console.log(`Executed SQL file: ${relativePath}`);
};

run()
  .catch((error) => {
    // eslint-disable-next-line no-console
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await pgPool.end();
  });
