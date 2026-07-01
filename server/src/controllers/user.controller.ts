import { Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { AuthRequest } from '../middleware/auth.middleware';
import * as userService from '../services/user.service';

export const getAllUsers = asyncHandler(async (req: AuthRequest, res: Response) => {
  const users = await userService.getAllUsers();
  res.json({ success: true, message: 'Users fetched', data: users });
});

export const getUserById = asyncHandler(async (req: AuthRequest, res: Response) => {
  const user = await userService.getUserById(req.params.id);
  res.json({ success: true, message: 'User details fetched', data: user });
});

export const updateUser = asyncHandler(async (req: AuthRequest, res: Response) => {
  const user = await userService.updateUser(req.params.id, req.body);
  res.json({ success: true, message: 'User updated successfully', data: user });
});

export const deactivateUser = asyncHandler(async (req: AuthRequest, res: Response) => {
  const user = await userService.deactivateUser(req.params.id);
  res.json({ success: true, message: 'User deactivated', data: user });
});

export const activateUser = asyncHandler(async (req: AuthRequest, res: Response) => {
  const user = await userService.activateUser(req.params.id);
  res.json({ success: true, message: 'User activated', data: user });
});
