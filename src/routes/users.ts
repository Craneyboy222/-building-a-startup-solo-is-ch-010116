import express, { Request, Response, NextFunction } from 'express';
import { body, validationResult } from 'express-validator';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../models/User';
import { authenticateJWT } from '../middleware/authenticateJWT';
import { logger } from '../middleware/logger';

const router = express.Router();

// Register a new user
router.post('/register',
  body('name').isString().notEmpty(),
  body('email').isEmail(),
  body('password').isLength({ min: 6 }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { name, email, password } = req.body;
      const existingUser = await User.findOne({ where: { email } });
      if (existingUser) {
        return res.status(400).json({ message: 'User already exists' });
      }

      const passwordHash = await bcrypt.hash(password, 10);
      const newUser = await User.create({ name, email, passwordHash });

      const token = jwt.sign({ id: newUser.id }, process.env.JWT_SECRET!, { expiresIn: '1h' });

      res.status(201).json({ token, user: { id: newUser.id, name: newUser.name, email: newUser.email } });
    } catch (error) {
      logger.error('Error in user registration', error);
      next(error);
    }
  }
);

// Login user
router.post('/login',
  body('email').isEmail(),
  body('password').exists(),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { email, password } = req.body;
      const user = await User.findOne({ where: { email } });
      if (!user) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
      if (!isPasswordValid) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET!, { expiresIn: '1h' });

      res.status(200).json({ token, user: { id: user.id, name: user.name, email: user.email } });
    } catch (error) {
      logger.error('Error in user login', error);
      next(error);
    }
  }
);

// Get user profile
router.get('/profile', authenticateJWT, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = await User.findByPk(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.status(200).json({ user: { id: user.id, name: user.name, email: user.email, profileSettings: user.profileSettings } });
  } catch (error) {
    logger.error('Error fetching user profile', error);
    next(error);
  }
});

// Update user profile
router.put('/profile', authenticateJWT,
  body('name').optional().isString().notEmpty(),
  body('email').optional().isEmail(),
  body('profileSettings').optional().isObject(),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const user = await User.findByPk(req.user.id);
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }

      const { name, email, profileSettings } = req.body;
      if (name) user.name = name;
      if (email) user.email = email;
      if (profileSettings) user.profileSettings = profileSettings;

      await user.save();

      res.status(200).json({ user: { id: user.id, name: user.name, email: user.email, profileSettings: user.profileSettings } });
    } catch (error) {
      logger.error('Error updating user profile', error);
      next(error);
    }
  }
);

export default router;
