import { Pool } from 'pg';
import { validate } from '../lib/validation';

class DatabaseService {
  private pool: Pool;

  constructor() {
    this.pool = new Pool({
      connectionString: process.env.DATABASE_URL,
    });
  }

  async query(text: string, params: any[]) {
    const client = await this.pool.connect();
    try {
      const result = await client.query(text, params);
      return result.rows;
    } catch (err) {
      console.error('Database query error', err);
      throw err;
    } finally {
      client.release();
    }
  }

  async insert(table: string, data: any) {
    const { error } = validate(data, table);
    if (error) {
      throw new Error(`Validation error: ${error.message}`);
    }

    const keys = Object.keys(data);
    const values = Object.values(data);
    const placeholders = keys.map((_, i) => `$${i + 1}`).join(', ');

    const queryText = `INSERT INTO ${table} (${keys.join(', ')}) VALUES (${placeholders}) RETURNING *`;
    return this.query(queryText, values);
  }

  async update(table: string, id: number, data: any) {
    const { error } = validate(data, table);
    if (error) {
      throw new Error(`Validation error: ${error.message}`);
    }

    const keys = Object.keys(data);
    const values = Object.values(data);
    const setString = keys.map((key, i) => `${key} = $${i + 1}`).join(', ');

    const queryText = `UPDATE ${table} SET ${setString} WHERE id = ${id} RETURNING *`;
    return this.query(queryText, [...values, id]);
  }
}

export default new DatabaseService();