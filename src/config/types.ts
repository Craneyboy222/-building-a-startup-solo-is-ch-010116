/* TypeScript types */

export type User = {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  profileSettings: Record<string, any>;
};

export type Video = {
  id: string;
  userId: string;
  title: string;
  url: string;
  createdAt: Date;
};

export type Task = {
  id: string;
  userId: string;
  title: string;
  description: string;
  status: 'pending' | 'completed';
  dueDate: Date;
  createdAt: Date;
};

// Additional type definitions...
