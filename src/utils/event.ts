import { Pool } from 'pg';
import { Event } from './types';
import winston from 'winston';

const pool = new Pool();

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.Console(),
    new winston.transports.File({ filename: 'events.log' })
  ]
});

export async function createEvent(event: Event): Promise<void> {
  const client = await pool.connect();
  try {
    await client.query('INSERT INTO Events (userId, title, description, startTime, endTime, createdAt) VALUES ($1, $2, $3, $4, $5, $6)', [event.userId, event.title, event.description, event.startTime, event.endTime, event.createdAt]);
    logger.info('Event created successfully');
  } catch (error) {
    logger.error('Failed to create event', error);
    throw error;
  } finally {
    client.release();
  }
}

export async function deleteEvent(id: number): Promise<void> {
  const client = await pool.connect();
  try {
    await client.query('DELETE FROM Events WHERE id = $1', [id]);
    logger.info('Event deleted successfully');
  } catch (error) {
    logger.error('Failed to delete event', error);
    throw error;
  } finally {
    client.release();
  }
}