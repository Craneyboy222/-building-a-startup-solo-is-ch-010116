export interface UserRepository {
  findById(id: number): Promise<User | null>;
  create(user: User): Promise<User>;
  update(id: number, user: Partial<User>): Promise<void>;
  delete(id: number): Promise<void>;
}

// Define other repository interfaces for Video, Task, Event, CRM, AI_Insight here