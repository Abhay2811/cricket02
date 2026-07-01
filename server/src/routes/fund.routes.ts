import { Router } from 'express';
import { authenticate } from '../middleware/auth.middleware';
import {
  createFundRecord,
  getTeamFunds,
  recordPayment,
} from '../controllers/fund.controller';

const router = Router();

router.use(authenticate);

router.post('/', createFundRecord);
router.get('/team/:teamId', getTeamFunds);
router.put('/payment', recordPayment);

export default router;
