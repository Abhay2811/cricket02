import { Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { AuthRequest } from '../middleware/auth.middleware';
import * as expenseService from '../services/expense.service';

export const createExpense = asyncHandler(async (req: AuthRequest, res: Response) => {
  const expense = await expenseService.createExpense({
    ...req.body,
    addedById: req.user!.userId,
  });
  res.status(201).json({ success: true, message: 'Expense created', data: expense });
});

export const getTeamExpenses = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { teamId } = req.params;
  const { category, startDate, endDate, search } = req.query;
  const result = await expenseService.getTeamExpenses(teamId, {
    category: category as string,
    startDate: startDate as string,
    endDate: endDate as string,
    search: search as string,
  });
  res.json({ success: true, message: 'Expenses fetched', data: result });
});

export const uploadReceipt = asyncHandler(async (req: AuthRequest, res: Response) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: 'No file uploaded' });
  }
  const expense = await expenseService.uploadReceipt(req.params.id, req.file.path);
  res.json({ success: true, message: 'Receipt uploaded', data: expense });
});
