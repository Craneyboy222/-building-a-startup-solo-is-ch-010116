export interface User {
  id: number;
  name: string;
  email: string;
  passwordHash: string;
  profileSettings: object;
}

export interface Video {
  id: number;
  userId: number;
  title: string;
  url: string;
  createdAt: Date;
}

// Define other model interfaces like Task, Event, CRM, AI_Insight here