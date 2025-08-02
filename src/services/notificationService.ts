import { Notification } from '../models/Notification';
import { RealTimeError } from '../errors/RealTimeError';
import { Logger } from '../utils/Logger';

export class NotificationService {
  async sendNotification(userId: string, message: string) {
    try {
      const notification = await Notification.create({ userId, message });
      // Here you would implement real-time notification logic, e.g., using WebSockets
      return notification;
    } catch (error) {
      Logger.error('Error sending notification:', error);
      throw new RealTimeError('Failed to send notification');
    }
  }
}