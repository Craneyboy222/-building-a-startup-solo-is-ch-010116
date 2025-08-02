import { Pool } from 'pg';
import path from 'path';
import { migrate } from 'postgres-migrations';
import { Env } from './env';

const runMigrations = async () => {
  const dbConfig = {
    connectionString: Env.DATABASE_URL,
    ssl: { rejectUnauthorized: false }
  };

  await migrate(dbConfig, path.resolve(__dirname, '../migrations'));
};

runMigrations().catch(error => console.error('Migration error:', error));