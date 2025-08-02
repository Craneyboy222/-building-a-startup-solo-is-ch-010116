export interface AuditLog {
  id: string;
  userId: string;
  eventType: string;
  details: string;
  createdAt: Date;
}