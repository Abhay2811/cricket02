import { Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { AuthRequest } from '../middleware/auth.middleware';
import * as fundService from '../services/fund.service';

export const createFundRecord = asyncHandler(async (req: AuthRequest, res: Response) => {
  const fund = await fundService.createFundRecord(req.body);
  res.status(201).json({ success: true, message: 'Fund record created', data: fund });
});

export const getTeamFunds = asyncHandler(async (req: AuthRequest, res: Response) => {
  const funds = await fundService.getTeamFunds(req.params.teamId);
  res.json({ success: true, message: 'Fund records fetched', data: funds });
});

export const recordPayment = asyncHandler(async (req: AuthRequest, res: Response) => {
  const payment = await fundService.recordPayment(req.body, req.user!.userId);
  res.json({ success: true, message: 'Payment recorded', data: payment });
});
