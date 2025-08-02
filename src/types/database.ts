/* Database types */

/**
 * Represents a video record in the database.
 */
export interface Video {
  id: string;
  userId: string;
  title: string;
  url: string;
  createdAt: Date;
}

/**
 * Represents a task record in the database.
 */
export interface Task {
  id: string;
  userId: string;
  title: string;
  description: string;
  status: 'pending' | 'completed';
  dueDate: Date;
  createdAt: Date;
}

/**
 * Represents an event record in the database.
 */
export interface Event {
  id: string;
  userId: string;
  title: string;
  description: string;
  startTime: Date;
  endTime: Date;
  createdAt: Date;
}

/**
 * Represents a CRM contact record in the database.
 */
export interface CRMContact {
  id: string;
  userId: string;
  contactName: string;
  contactEmail: string;
  notes: string;
  createdAt: Date;
}

/**
 * Represents an AI Insight record in the database.
 */
export interface AIInsight {
  id: string;
  userId: string;
  insightType: string;
  content: string;
  createdAt: Date;
}