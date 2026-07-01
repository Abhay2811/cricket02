import { Router } from 'express';
import { authenticate } from '../middleware/auth.middleware';
import { authorize } from '../middleware/role.middleware';
import {
  getAllUsers,
  getUserById,
  updateUser,
  deactivateUser,
  activateUser,
} from '../controllers/user.controller';

const router = Router();

router.use(authenticate);

router.get('/', authorize('SUPER_ADMIN'), getAllUsers);
router.get('/:id', getUserById);
router.put('/:id', updateUser);
router.put('/:id/deactivate', authorize('SUPER_ADMIN'), deactivateUser);
router.put('/:id/activate', authorize('SUPER_ADMIN'), activateUser);

export default router;
