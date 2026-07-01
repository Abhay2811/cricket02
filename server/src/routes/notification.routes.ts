import { Router } from 'express';
import { authenticate } from '../middleware/auth.middleware';
import {
  getMyNotifications,
  getTeamNotifications,
  markAsRead,
  markAllAsRead,
  getUnreadCount,
} from '../controllers/notification.controller';

const router = Router();

router.use(authenticate);

router.get('/', getMyNotifications);
router.get('/team/:teamId', getTeamNotifications);
router.get('/unread-count', getUnreadCount);
router.put('/:id/read', markAsRead);
router.put('/read-all', markAllAsRead);

export default router;
