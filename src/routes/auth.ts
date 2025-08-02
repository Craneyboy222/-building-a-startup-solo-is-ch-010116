import express, { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { body, validationResult } from 'express-validator';
import { Pool } from 'pg';
import { customAlphabet } from 'nanoid';
import { logger } from '../utils/logger';

const router = express.Router();
const pool = new Pool();

const nanoid = customAlphabet('1234567890abcdef', 10);
const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';
const SALT_ROUNDS = 10;

// POST /api/auth/register
router.post('/register',
    body('name').isString().notEmpty(),
    body('email').isEmail(),
    body('password').isLength({ min: 8 }),
    async (req: Request, res: Response) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { name, email, password } = req.body;

        try {
            const client = await pool.connect();

            const userCheck = await client.query('SELECT * FROM Users WHERE email = $1', [email]);
            if (userCheck.rows.length > 0) {
                return res.status(400).json({ message: 'Email already in use' });
            }

            const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
            const userId = nanoid();

            await client.query('INSERT INTO Users (id, name, email, passwordHash) VALUES ($1, $2, $3, $4)', [userId, name, email, passwordHash]);

            client.release();

            return res.status(201).json({ message: 'User registered successfully' });
        } catch (error) {
            logger.error('Error during registration:', error);
            return res.status(500).json({ message: 'Internal Server Error' });
        }
    }
);

// POST /api/auth/login
router.post('/login',
    body('email').isEmail(),
    body('password').notEmpty(),
    async (req: Request, res: Response) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { email, password } = req.body;

        try {
            const client = await pool.connect();

            const userResult = await client.query('SELECT * FROM Users WHERE email = $1', [email]);
            const user = userResult.rows[0];
            client.release();

            if (!user) {
                return res.status(401).json({ message: 'Invalid email or password' });
            }

            const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
            if (!isPasswordValid) {
                return res.status(401).json({ message: 'Invalid email or password' });
            }

            const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '1h' });

            return res.status(200).json({ token });
        } catch (error) {
            logger.error('Error during login:', error);
            return res.status(500).json({ message: 'Internal Server Error' });
        }
    }
);

export default router;
