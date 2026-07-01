import { Router } from 'express';
import { authenticate } from '../middleware/auth.middleware';
import { authorize } from '../middleware/role.middleware';
import { upload } from '../middleware/upload.middleware';
import {
  createTeam,
  getMyTeams,
  getTeamById,
  updateTeam,
  uploadTeamLogo,
  deleteTeam,
  getTeamStats,
} from '../controllers/team.controller';

const router = Router();

router.use(authenticate);

router.post('/', createTeam);
router.get('/my', getMyTeams);
router.get('/:id', getTeamById);
router.put('/:id', updateTeam);
router.post('/:id/logo', upload.single('logo'), uploadTeamLogo);
router.delete('/:id', authorize('SUPER_ADMIN', 'TEAM_OWNER'), deleteTeam);
router.get('/:id/stats', getTeamStats);

export default router;
