import express from 'express';
import authRoutes from './auth';
import userRoutes from './users';
import videoRoutes from './videos';
import taskRoutes from './tasks';
import eventRoutes from './events';
import crmRoutes from './crm';
import aiRoutes from './ai';

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/user', userRoutes);
router.use('/videos', videoRoutes);
router.use('/tasks', taskRoutes);
router.use('/events', eventRoutes);
router.use('/crm', crmRoutes);
router.use('/ai', aiRoutes);

export default router;