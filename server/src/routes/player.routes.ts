import { Router } from 'express';
import { authenticate } from '../middleware/auth.middleware';
import { upload } from '../middleware/upload.middleware';
import {
  createPlayer,
  getTeamPlayers,
  getPlayerById,
  updatePlayer,
  uploadPlayerPhoto,
  deletePlayer,
  updatePlayerStats,
} from '../controllers/player.controller';

const router = Router();

router.use(authenticate);

router.post('/', createPlayer);
router.get('/team/:teamId', getTeamPlayers);
router.get('/:id', getPlayerById);
router.put('/:id', updatePlayer);
router.post('/:id/photo', upload.single('photo'), uploadPlayerPhoto);
router.delete('/:id', deletePlayer);
router.post('/:id/recalculate-stats', updatePlayerStats);

export default router;
