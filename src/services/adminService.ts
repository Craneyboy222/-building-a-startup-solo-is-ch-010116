import { Request, Response, NextFunction } from 'express';
import { User } from '../models/User';
import { Role } from '../models/Role';
import { Logger } from '../utils/logger';

export class AdminService {
  static async manageRoles(req: Request, res: Response, next: NextFunction) {
    try {
      const { userId, role } = req.body;
      const user = await User.findById(userId);
      if (!user) {
        throw new Error('User not found');
      }
      user.role = role;
      await user.save();
      Logger.info(`User role updated: ${userId} to ${role}`);
      res.status(200).json({ message: 'Role updated successfully' });
    } catch (error) {
      Logger.error('Error updating role: ', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  static async listUsers(req: Request, res: Response, next: NextFunction) {
    try {
      const users = await User.find();
      res.status(200).json(users);
    } catch (error) {
      Logger.error('Error fetching users: ', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
}
