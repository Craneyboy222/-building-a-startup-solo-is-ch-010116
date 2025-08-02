import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import jwt from 'jsonwebtoken';
import { Pool } from 'pg';
import { OrderService } from '../services/OrderService';
import { authenticateToken } from '../middleware/authentication';
import { authorizeRole } from '../middleware/authorization';

const router = express.Router();
const pool = new Pool(); // Configure your PostgreSQL connection here
const orderService = new OrderService(pool);

// Error handling middleware
const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
};

// Request validation middleware
const validateRequest = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Route to create a new order
router.post(
  '/',
  authenticateToken,
  authorizeRole('admin', 'user'),
  [
    body('productId').isInt().withMessage('Product ID must be an integer'),
    body('quantity').isInt({ gt: 0 }).withMessage('Quantity must be a positive integer'),
    body('totalPrice').isFloat({ gt: 0 }).withMessage('Total price must be a positive number')
  ],
  validateRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { productId, quantity, totalPrice } = req.body;
      const userId = req.user.id; // Assuming req.user is set by the authenticateToken middleware
      const order = await orderService.createOrder(userId, productId, quantity, totalPrice);
      res.status(201).json(order);
    } catch (error) {
      next(error);
    }
  }
);

// Route to get an order
router.get(
  '/:id',
  authenticateToken,
  authorizeRole('admin', 'user'),
  [param('id').isInt().withMessage('Order ID must be an integer')],
  validateRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const orderId = parseInt(req.params.id);
      const order = await orderService.getOrderById(orderId);
      if (!order) {
        return res.status(404).json({ error: 'Order not found' });
      }
      res.json(order);
    } catch (error) {
      next(error);
    }
  }
);

// Route to update an order
router.put(
  '/:id',
  authenticateToken,
  authorizeRole('admin'),
  [
    param('id').isInt().withMessage('Order ID must be an integer'),
    body('status').isIn(['pending', 'completed', 'canceled']).withMessage('Invalid status')
  ],
  validateRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const orderId = parseInt(req.params.id);
      const { status } = req.body;
      const updatedOrder = await orderService.updateOrderStatus(orderId, status);
      if (!updatedOrder) {
        return res.status(404).json({ error: 'Order not found' });
      }
      res.json(updatedOrder);
    } catch (error) {
      next(error);
    }
  }
);

// Route to delete an order
router.delete(
  '/:id',
  authenticateToken,
  authorizeRole('admin'),
  [param('id').isInt().withMessage('Order ID must be an integer')],
  validateRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const orderId = parseInt(req.params.id);
      const success = await orderService.deleteOrder(orderId);
      if (!success) {
        return res.status(404).json({ error: 'Order not found' });
      }
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
);

router.use(errorHandler);

export default router;
