import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { authenticateUser, authorizeRole } from '../middleware/auth';
import { Product } from '../models/Product';
import { logger } from '../utils/logger';

const router = express.Router();

// Middleware for handling validation errors
const handleValidationErrors = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// GET /api/products
router.get('/', authenticateUser, async (req: Request, res: Response) => {
  try {
    const products = await Product.findAll();
    res.status(200).json(products);
  } catch (error) {
    logger.error('Error fetching products', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// POST /api/products
router.post(
  '/',
  authenticateUser,
  authorizeRole('admin'),
  body('name').isString(),
  body('price').isFloat({ gt: 0 }),
  handleValidationErrors,
  async (req: Request, res: Response) => {
    try {
      const { name, price } = req.body;
      const newProduct = await Product.create({ name, price });
      res.status(201).json(newProduct);
    } catch (error) {
      logger.error('Error creating product', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
);

// PUT /api/products/:id
router.put(
  '/:id',
  authenticateUser,
  authorizeRole('admin'),
  param('id').isInt(),
  body('name').optional().isString(),
  body('price').optional().isFloat({ gt: 0 }),
  handleValidationErrors,
  async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const { name, price } = req.body;
      const product = await Product.findByPk(id);
      if (!product) {
        return res.status(404).json({ message: 'Product not found' });
      }
      await product.update({ name, price });
      res.status(200).json(product);
    } catch (error) {
      logger.error('Error updating product', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
);

// DELETE /api/products/:id
router.delete(
  '/:id',
  authenticateUser,
  authorizeRole('admin'),
  param('id').isInt(),
  handleValidationErrors,
  async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const product = await Product.findByPk(id);
      if (!product) {
        return res.status(404).json({ message: 'Product not found' });
      }
      await product.destroy();
      res.status(204).send();
    } catch (error) {
      logger.error('Error deleting product', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
);

export default router;
