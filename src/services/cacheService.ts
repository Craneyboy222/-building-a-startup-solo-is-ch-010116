import Redis from 'ioredis';
import { Logger } from '../utils/logger';

const redis = new Redis();

export class CacheService {
  static async setCache(key: string, value: any, ttl: number = 60) {
    try {
      await redis.set(key, JSON.stringify(value), 'EX', ttl);
      Logger.info(`Cache set for key: ${key}`);
    } catch (error) {
      Logger.error('Error setting cache: ', error);
    }
  }

  static async getCache(key: string) {
    try {
      const data = await redis.get(key);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      Logger.error('Error getting cache: ', error);
      return null;
    }
  }
}
