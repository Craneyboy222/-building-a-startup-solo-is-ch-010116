import { Pool } from 'pg';
import { AuditLog } from '../models/AuditLog';

export class AuditLogRepository {
    private pool: Pool;

    constructor(pool: Pool) {
        this.pool = pool;
    }

    async createAuditLog(auditLog: AuditLog): Promise<AuditLog> {
        const query = 'INSERT INTO AuditLogs(action, entityId, entityType, timestamp, details) VALUES($1, $2, $3, $4, $5) RETURNING *';
        const values = [auditLog.action, auditLog.entityId, auditLog.entityType, auditLog.timestamp, JSON.stringify(auditLog.details)];

        try {
            const { rows } = await this.pool.query(query, values);
            return rows[0];
        } catch (error) {
            console.error('Error creating audit log:', error);
            throw new Error('Audit log creation failed');
        }
    }

    async getAuditLogById(id: number): Promise<AuditLog | null> {
        const query = 'SELECT * FROM AuditLogs WHERE id = $1';

        try {
            const { rows } = await this.pool.query(query, [id]);
            return rows[0] ? rows[0] : null;
        } catch (error) {
            console.error('Error retrieving audit log:', error);
            throw new Error('Audit log retrieval failed');
        }
    }

    // Additional methods for querying audit logs
}