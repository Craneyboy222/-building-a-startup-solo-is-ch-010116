import { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';
import { validationResult } from 'express-validator';
import jwt from 'jsonwebtoken';
import winston from 'winston';

// Initialize logger
const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.Console(),
    new winston.transports.File({ filename: 'error.log', level: 'error' })
  ]
});

// Database pool
const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: parseInt(process.env.DB_PORT || '5432', 10)
});

// Order Service
class OrderService {
  // Create a new order
  static async createOrder(req: Request, res: Response, next: NextFunction) {
    try {
      // Validate request
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      // Extract user from JWT
      const token = req.headers.authorization?.split(' ')[1];
      if (!token) {
        return res.status(403).json({ message: 'No token provided' });
      }
      const decoded: any = jwt.verify(token, process.env.JWT_SECRET!);

      const { userId } = decoded;
      const { items, totalAmount } = req.body;

      // Insert order into the database
      const result = await pool.query(
        'INSERT INTO Orders(userId, items, totalAmount, createdAt) VALUES($1, $2, $3, NOW()) RETURNING *',
        [userId, JSON.stringify(items), totalAmount]
      );

      res.status(201).json({ order: result.rows[0] });
    } catch (error) {
      logger.error(`Error creating order: ${error.message}`);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  // Get orders for a user
  static async getOrders(req: Request, res: Response, next: NextFunction) {
    try {
      // Extract user from JWT
      const token = req.headers.authorization?.split(' ')[1];
      if (!token) {
        return res.status(403).json({ message: 'No token provided' });
      }
      const decoded: any = jwt.verify(token, process.env.JWT_SECRET!);

      const { userId } = decoded;

      // Fetch orders from the database
      const result = await pool.query('SELECT * FROM Orders WHERE userId = $1', [userId]);

      res.status(200).json({ orders: result.rows });
    } catch (error) {
      logger.error(`Error fetching orders: ${error.message}`);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  // Update an order
  static async updateOrder(req: Request, res: Response, next: NextFunction) {
    try {
      // Validate request
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      // Extract user from JWT
      const token = req.headers.authorization?.split(' ')[1];
      if (!token) {
        return res.status(403).json({ message: 'No token provided' });
      }
      const decoded: any = jwt.verify(token, process.env.JWT_SECRET!);

      const { userId } = decoded;
      const { orderId, items, totalAmount } = req.body;

      // Update order in the database
      const result = await pool.query(
        'UPDATE Orders SET items = $1, totalAmount = $2 WHERE id = $3 AND userId = $4 RETURNING *',
        [JSON.stringify(items), totalAmount, orderId, userId]
      );

      if (result.rowCount === 0) {
        return res.status(404).json({ message: 'Order not found or not authorized' });
      }

      res.status(200).json({ order: result.rows[0] });
    } catch (error) {
      logger.error(`Error updating order: ${error.message}`);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  // Delete an order
  static async deleteOrder(req: Request, res: Response, next: NextFunction) {
    try {
      // Extract user from JWT
      const token = req.headers.authorization?.split(' ')[1];
      if (!token) {
        return res.status(403).json({ message: 'No token provided' });
      }
      const decoded: any = jwt.verify(token, process.env.JWT_SECRET!);

      const { userId } = decoded;
      const { orderId } = req.params;

      // Delete order from the database
      const result = await pool.query('DELETE FROM Orders WHERE id = $1 AND userId = $2', [orderId, userId]);

      if (result.rowCount === 0) {
        return res.status(404).json({ message: 'Order not found or not authorized' });
      }

      res.status(204).send();
    } catch (error) {
      logger.error(`Error deleting order: ${error.message}`);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
}

export default OrderService;
