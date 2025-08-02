export interface User {
  id: number;
  name: string;
  email: string;
  passwordHash: string;
  profileSettings: string;
}

export interface Video {
  id: number;
  userId: number;
  title: string;
  url: string;
  createdAt: Date;
}

export interface Task {
  id: number;
  userId: number;
  title: string;
  description: string;
  status: string;
  dueDate: Date;
  createdAt: Date;
}

export interface Event {
  id: number;
  userId: number;
  title: string;
  description: string;
  startTime: Date;
  endTime: Date;
  createdAt: Date;
}

export interface CRM {
  id: number;
  userId: number;
  contactName: string;
  contactEmail: string;
  notes: string;
  createdAt: Date;
}

export interface AIInsight {
  id: number;
  userId: number;
  insightType: string;
  content: string;
  createdAt: Date;
}