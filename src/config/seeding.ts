import { Pool } from 'pg';
import { Env } from './env';

export const seedDatabase = async () => {
  const pool = new Pool({ connectionString: Env.DATABASE_URL });
  try {
    await pool.query('INSERT INTO Users (name, email, passwordHash) VALUES ($1, $2, $3)', ['Admin', 'admin@example.com', 'hashed-password']);
    // Additional seeding logic here
  } catch (err) {
    console.error('Seeding error:', err);
  } finally {
    pool.end();
  }
};

seedDatabase();