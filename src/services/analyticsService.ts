import { Request, Response, NextFunction } from 'express';
import { Analytics } from '../models/Analytics';
import { Logger } from '../utils/logger';

export class AnalyticsService {
  static async trackEvent(req: Request, res: Response, next: NextFunction) {
    try {
      const { eventType, userId } = req.body;
      await Analytics.create({ eventType, userId });
      Logger.info(`Event tracked: ${eventType} for user: ${userId}`);
      res.status(200).json({ message: 'Event tracked successfully' });
    } catch (error) {
      Logger.error('Error tracking event: ', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  static async getReport(req: Request, res: Response, next: NextFunction) {
    try {
      const { userId } = req.params;
      const report = await Analytics.find({ userId });
      res.status(200).json(report);
    } catch (error) {
      Logger.error('Error fetching report: ', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
}
