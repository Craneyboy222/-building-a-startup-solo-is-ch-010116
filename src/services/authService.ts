import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';
import { checkSchema, validationResult } from 'express-validator';
import { Logger } from 'winston';
import dotenv from 'dotenv';
dotenv.config();

const pool = new Pool();
const logger: Logger = require('../utils/logger');

// JWT Secret
const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';
const JWT_EXPIRATION = '1h';

// Validation schema for request bodies
const registerValidation = checkSchema({
  email: {
    isEmail: true,
    errorMessage: 'Invalid email format'
  },
  password: {
    isLength: {
      options: { min: 6 },
      errorMessage: 'Password should be at least 6 characters'
    }
  }
});

const loginValidation = checkSchema({
  email: {
    isEmail: true,
    errorMessage: 'Invalid email format'
  },
  password: {
    notEmpty: true,
    errorMessage: 'Password cannot be empty'
  }
});

// User registration
export const register = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);

    const client = await pool.connect();
    try {
      const result = await client.query('INSERT INTO Users (email, passwordHash) VALUES ($1, $2) RETURNING id, email', [email, hashedPassword]);
      const user = result.rows[0];

      const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: JWT_EXPIRATION });

      res.status(201).json({ token, user });
    } finally {
      client.release();
    }
  } catch (error) {
    logger.error('Error during registration', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// User login
export const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;

    const client = await pool.connect();
    try {
      const result = await client.query('SELECT id, passwordHash FROM Users WHERE email = $1', [email]);

      if (result.rows.length === 0) {
        return res.status(401).json({ message: 'Invalid email or password' });
      }

      const user = result.rows[0];
      const isPasswordValid = await bcrypt.compare(password, user.passwordhash);

      if (!isPasswordValid) {
        return res.status(401).json({ message: 'Invalid email or password' });
      }

      const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: JWT_EXPIRATION });

      res.json({ token, user: { id: user.id, email } });
    } finally {
      client.release();
    }
  } catch (error) {
    logger.error('Error during login', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Middleware for token verification
export const verifyToken = (req: Request, res: Response, next: NextFunction) => {
  const token = req.headers['authorization']?.split(' ')[1];

  if (!token) {
    return res.status(403).json({ message: 'No token provided' });
  }

  jwt.verify(token, JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    req.body.userId = decoded?.userId;
    next();
  });
};

// Error handling
export const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
  logger.error('Unhandled error', err);
  res.status(500).json({ message: 'Something went wrong' });
};

// Export validation middlewares
export const validations = {
  registerValidation,
  loginValidation
};