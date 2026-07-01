import { Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { AuthRequest } from '../middleware/auth.middleware';
import * as matchService from '../services/match.service';

export const createMatch = asyncHandler(async (req: AuthRequest, res: Response) => {
  const match = await matchService.createMatch(req.body);
  res.status(201).json({ success: true, message: 'Match created successfully', data: match });
});

export const getTeamMatches = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { teamId } = req.params;
  const { status, tournament } = req.query;
  const matches = await matchService.getTeamMatches(teamId, {
    status: status as string,
    tournament: tournament as string,
  });
  res.json({ success: true, message: 'Matches fetched', data: matches });
});

export const getMatchById = asyncHandler(async (req: AuthRequest, res: Response) => {
  const match = await matchService.getMatchById(req.params.id);
  res.json({ success: true, message: 'Match details fetched', data: match });
});

export const updateMatchResult = asyncHandler(async (req: AuthRequest, res: Response) => {
  const match = await matchService.updateMatchResult(req.params.id, req.body);
  res.json({ success: true, message: 'Match result updated', data: match });
});

export const addPlayerStats = asyncHandler(async (req: AuthRequest, res: Response) => {
  const playerStat = await matchService.addPlayerStat(req.body);
  res.status(201).json({ success: true, message: 'Player stats added', data: playerStat });
});

export const updatePlayerStat = asyncHandler(async (req: AuthRequest, res: Response) => {
  const stat = await matchService.updatePlayerStat(req.params.id, req.body);
  res.json({ success: true, message: 'Player stat updated', data: stat });
});

export const deleteMatch = asyncHandler(async (req: AuthRequest, res: Response) => {
  await matchService.deleteMatch(req.params.id);
  res.json({ success: true, message: 'Match deleted successfully', data: null });
});
