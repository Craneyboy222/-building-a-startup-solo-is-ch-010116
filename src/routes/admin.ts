import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { verifyAdminToken } from '../middleware/auth';
import { logError } from '../middleware/logging';
import { getUsers, deleteUser, updateUserRole } from '../controllers/adminController';

const router = express.Router();

// Middleware to check admin authentication
router.use(verifyAdminToken);

// Error handling middleware
router.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  logError(err);
  res.status(500).json({ error: 'Internal server error' });
});

// Get all users
router.get('/users', async (req: Request, res: Response) => {
  try {
    const users = await getUsers();
    res.json(users);
  } catch (error) {
    logError(error);
    res.status(500).json({ error: 'Failed to retrieve users' });
  }
});

// Delete a user
router.delete('/users/:id', [
  param('id').isUUID().withMessage('Invalid user ID')
], async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    await deleteUser(req.params.id);
    res.status(204).send();
  } catch (error) {
    logError(error);
    res.status(500).json({ error: 'Failed to delete user' });
  }
});

// Update user role
router.put('/users/:id/role', [
  param('id').isUUID().withMessage('Invalid user ID'),
  body('role').isIn(['user', 'admin']).withMessage('Invalid role')
], async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    await updateUserRole(req.params.id, req.body.role);
    res.status(200).json({ message: 'User role updated successfully' });
  } catch (error) {
    logError(error);
    res.status(500).json({ error: 'Failed to update user role' });
  }
});

export default router;
