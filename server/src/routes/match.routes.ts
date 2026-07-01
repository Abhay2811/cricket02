import { Router } from 'express';
import { authenticate } from '../middleware/auth.middleware';
import {
  createMatch,
  getTeamMatches,
  getMatchById,
  updateMatchResult,
  addPlayerStats,
  updatePlayerStat,
  deleteMatch,
} from '../controllers/match.controller';

const router = Router();

router.use(authenticate);

router.post('/', createMatch);
router.get('/team/:teamId', getTeamMatches);
router.get('/:id', getMatchById);
router.put('/:id/result', updateMatchResult);
router.post('/player-stats', addPlayerStats);
router.put('/player-stats/:id', updatePlayerStat);
router.delete('/:id', deleteMatch);

export default router;
