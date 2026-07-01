import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { AuthRequest } from '../middleware/auth.middleware';
import * as authService from '../services/auth.service';

export const register = asyncHandler(async (req: Request, res: Response) => {
  const result = await authService.registerUser(req.body);
  res.status(201).json({
    success: true,
    message: 'Registration successful. Please verify your email.',
    data: result,
  });
});

export const login = asyncHandler(async (req: Request, res: Response) => {
  const { email, password } = req.body;
  const result = await authService.loginUser(email, password);
  res.json({
    success: true,
    message: 'Login successful',
    data: result,
  });
});

export const verifyEmail = asyncHandler(async (req: Request, res: Response) => {
  await authService.verifyUserEmail(req.query.token as string);
  res.json({ success: true, message: 'Email verified successfully', data: null });
});

export const forgotPassword = asyncHandler(async (req: Request, res: Response) => {
  const result = await authService.forgotUserPassword(req.body.email);
  res.json({ success: true, ...result, data: null });
});

export const resetPassword = asyncHandler(async (req: Request, res: Response) => {
  await authService.resetUserPassword(req.body.token, req.body.password);
  res.json({ success: true, message: 'Password reset successful', data: null });
});

export const getMe = asyncHandler(async (req: AuthRequest, res: Response) => {
  const user = await authService.getProfile(req.user!.userId);
  res.json({ success: true, message: 'User profile fetched', data: user });
});

export const refreshTokenHandler = asyncHandler(async (req: Request, res: Response) => {
  const result = await authService.refreshUserToken(req.body.refreshToken);
  res.json({ success: true, message: 'Token refreshed', data: result });
});
