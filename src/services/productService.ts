import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';
import jwt from 'jsonwebtoken';
import { LoomAPI, MotionAPI, MicrosoAPI, CronAPI, OpenAIAPI } from '../integrations';
import { db } from '../database';
import { errorLogger, requestLogger } from '../middleware/logger';
import { User, Video, Task, Event, CRMContact, AIInsight } from '../models';

export class ProductService {
  public static async authenticateUser(req: Request, res: Response, next: NextFunction) {
    requestLogger(req);
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;
    try {
      const user = await db.findUserByEmail(email);
      if (!user || !user.validatePassword(password)) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '1h' });
      return res.json({ token });
    } catch (error) {
      errorLogger(error);
      return res.status(500).json({ message: 'Internal server error' });
    }
  }

  public static async registerUser(req: Request, res: Response) {
    requestLogger(req);
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, email, password } = req.body;
    try {
      const existingUser = await db.findUserByEmail(email);
      if (existingUser) {
        return res.status(409).json({ message: 'Email already in use' });
      }

      const newUser = new User(name, email, password);
      await db.saveUser(newUser);
      return res.status(201).json({ message: 'User registered successfully' });
    } catch (error) {
      errorLogger(error);
      return res.status(500).json({ message: 'Internal server error' });
    }
  }

  public static async fetchVideos(req: Request, res: Response) {
    try {
      const userId = req.user.id;
      const videos = await db.findVideosByUserId(userId);
      return res.json(videos);
    } catch (error) {
      errorLogger(error);
      return res.status(500).json({ message: 'Internal server error' });
    }
  }

  public static async createVideo(req: Request, res: Response) {
    requestLogger(req);
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { title, url } = req.body;
    const userId = req.user.id;
    try {
      const newVideo = new Video(userId, title, url);
      await db.saveVideo(newVideo);
      return res.status(201).json({ message: 'Video created successfully' });
    } catch (error) {
      errorLogger(error);
      return res.status(500).json({ message: 'Internal server error' });
    }
  }

  // Additional methods for tasks, events, CRM, AI insights...
  // Comprehensive error handling and logging is applied similarly to each service method
}

// Middleware for JWT-based authentication
export const authenticateJWT = (req: Request, res: Response, next: NextFunction) => {
  const token = req.header('auth-token');
  if (!token) return res.status(401).json({ message: 'Access Denied' });

  try {
    const verified = jwt.verify(token, process.env.JWT_SECRET);
    req.user = verified;
    next();
  } catch (error) {
    errorLogger(error);
    res.status(400).json({ message: 'Invalid Token' });
  }
};