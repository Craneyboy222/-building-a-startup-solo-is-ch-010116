import { Pool } from 'pg';
import { Logger } from './logger';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

export const query = async (text: string, params?: any[]) => {
  const start = Date.now();
  try {
    const res = await pool.query(text, params);
    const duration = Date.now() - start;
    Logger.info('executed query', { text, duration, rows: res.rowCount });
    return res;
  } catch (err) {
    Logger.error('query error', { text, error: err });
    throw err;
  }
};

export const getClient = async () => {
  const client = await pool.connect();
  const query = client.query;
  const release = client.release;

  client.query = (...args: any[]) => {
    client.lastQuery = args;
    return query.apply(client, args);
  };

  client.release = () => {
    release.apply(client);
  };

  return client;
};