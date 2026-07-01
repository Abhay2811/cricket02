import { Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { AuthRequest } from '../middleware/auth.middleware';
import * as teamService from '../services/team.service';

export const createTeam = asyncHandler(async (req: AuthRequest, res: Response) => {
  const team = await teamService.createTeam(req.body, req.user!.userId);
  res.status(201).json({ success: true, message: 'Team created successfully', data: team });
});

export const getMyTeams = asyncHandler(async (req: AuthRequest, res: Response) => {
  const teams = await teamService.getMyTeams(req.user!.userId);
  res.json({ success: true, message: 'Teams fetched', data: teams });
});

export const getTeamById = asyncHandler(async (req: AuthRequest, res: Response) => {
  const team = await teamService.getTeamById(req.params.id, req.user!.userId, req.user!.role);
  res.json({ success: true, message: 'Team details fetched', data: team });
});

export const updateTeam = asyncHandler(async (req: AuthRequest, res: Response) => {
  const team = await teamService.updateTeam(req.params.id, req.body, req.user!.userId, req.user!.role);
  res.json({ success: true, message: 'Team updated successfully', data: team });
});

export const uploadTeamLogo = asyncHandler(async (req: AuthRequest, res: Response) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: 'No file uploaded' });
  }
  const team = await teamService.uploadTeamLogo(req.params.id, req.file.path);
  res.json({ success: true, message: 'Logo uploaded successfully', data: team });
});

export const deleteTeam = asyncHandler(async (req: AuthRequest, res: Response) => {
  await teamService.deleteTeam(req.params.id, req.user!.userId, req.user!.role);
  res.json({ success: true, message: 'Team deleted successfully', data: null });
});

export const getTeamStats = asyncHandler(async (req: AuthRequest, res: Response) => {
  const stats = await teamService.getTeamStats(req.params.id);
  res.json({ success: true, message: 'Team stats fetched', data: stats });
});
