import { Router } from 'express';
import authRoutes from './auth.routes';
import userRoutes from './user.routes';
import teamRoutes from './team.routes';
import playerRoutes from './player.routes';
import matchRoutes from './match.routes';
import fundRoutes from './fund.routes';
import expenseRoutes from './expense.routes';
import notificationRoutes from './notification.routes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/teams', teamRoutes);
router.use('/players', playerRoutes);
router.use('/matches', matchRoutes);
router.use('/funds', fundRoutes);
router.use('/expenses', expenseRoutes);
router.use('/notifications', notificationRoutes);

export default router;
