import { query } from './database';

export const runMigrations = async () => {
  try {
    // Example migration
    await query(`
      CREATE TABLE IF NOT EXISTS migrations (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        executed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    // Add more migration queries here
  } catch (err) {
    console.error('Migration error:', err);
    throw err;
  }
};