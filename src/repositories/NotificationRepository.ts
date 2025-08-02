import { Pool } from 'pg';
import { Notification } from '../models/Notification';

export class NotificationRepository {
    private pool: Pool;

    constructor(pool: Pool) {
        this.pool = pool;
    }

    async createNotification(notification: Notification): Promise<Notification> {
        const query = 'INSERT INTO Notifications(userId, message, readStatus) VALUES($1, $2, $3) RETURNING *';
        const values = [notification.userId, notification.message, notification.readStatus];

        try {
            const { rows } = await this.pool.query(query, values);
            return rows[0];
        } catch (error) {
            console.error('Error creating notification:', error);
            throw new Error('Notification creation failed');
        }
    }

    async getNotificationById(id: number): Promise<Notification | null> {
        const query = 'SELECT * FROM Notifications WHERE id = $1';

        try {
            const { rows } = await this.pool.query(query, [id]);
            return rows[0] ? rows[0] : null;
        } catch (error) {
            console.error('Error retrieving notification:', error);
            throw new Error('Notification retrieval failed');
        }
    }

    // Additional methods for updating and deleting notifications
}