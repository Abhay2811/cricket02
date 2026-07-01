import { Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { AuthRequest } from '../middleware/auth.middleware';
import * as playerService from '../services/player.service';

export const createPlayer = asyncHandler(async (req: AuthRequest, res: Response) => {
  const player = await playerService.createPlayer(req.body);
  res.status(201).json({ success: true, message: 'Player created successfully', data: player });
});

export const getTeamPlayers = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { teamId } = req.params;
  const { status, role, search } = req.query;
  const players = await playerService.getTeamPlayers(teamId, {
    status: status as string,
    role: role as string,
    search: search as string,
  });
  res.json({ success: true, message: 'Players fetched', data: players });
});

export const getPlayerById = asyncHandler(async (req: AuthRequest, res: Response) => {
  const player = await playerService.getPlayerById(req.params.id);
  res.json({ success: true, message: 'Player details fetched', data: player });
});

export const updatePlayer = asyncHandler(async (req: AuthRequest, res: Response) => {
  const player = await playerService.updatePlayer(req.params.id, req.body);
  res.json({ success: true, message: 'Player updated successfully', data: player });
});

export const uploadPlayerPhoto = asyncHandler(async (req: AuthRequest, res: Response) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: 'No file uploaded' });
  }
  const player = await playerService.uploadPlayerPhoto(req.params.id, req.file.path);
  res.json({ success: true, message: 'Photo uploaded successfully', data: player });
});

export const deletePlayer = asyncHandler(async (req: AuthRequest, res: Response) => {
  await playerService.deletePlayer(req.params.id);
  res.json({ success: true, message: 'Player deleted successfully', data: null });
});

export const updatePlayerStats = asyncHandler(async (req: AuthRequest, res: Response) => {
  const player = await playerService.recalculatePlayerStats(req.params.id);
  res.json({ success: true, message: 'Player stats updated', data: player });
});
