import { Router } from 'express';
import { authenticate } from '../middleware/auth.middleware';
import { upload } from '../middleware/upload.middleware';
import {
  createExpense,
  getTeamExpenses,
  uploadReceipt,
} from '../controllers/expense.controller';

const router = Router();

router.use(authenticate);

router.post('/', createExpense);
router.get('/team/:teamId', getTeamExpenses);
router.post('/:id/receipt', upload.single('receipt'), uploadReceipt);

export default router;
