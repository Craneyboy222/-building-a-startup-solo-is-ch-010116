import { query } from './database';

export const seedDatabase = async () => {
  try {
    // Example seeding
    await query(`
      INSERT INTO users (name, email, passwordHash) VALUES
      ('John Doe', 'john@example.com', 'hashedpassword');
    `);
    // Add more seeding queries here
  } catch (err) {
    console.error('Seeding error:', err);
    throw err;
  }
};