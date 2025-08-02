import { AuditLog } from '../models/auditLog';

export const logSecurityEvent = async (userId: string, eventType: string, details: string) => {
  await AuditLog.create({ userId, eventType, details, createdAt: new Date() });
};