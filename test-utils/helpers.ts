import { Client } from 'pg';
export async function setupDatabase() {
  const client = new Client();
  await client.connect();
  await client.query('SETUP YOUR TEST DATABASE HERE');
  await client.end();
}