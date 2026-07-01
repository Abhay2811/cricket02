import { Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { AuthRequest } from '../middleware/auth.middleware';
import * as notificationService from '../services/notification.service';

export const getMyNotifications = asyncHandler(async (req: AuthRequest, res: Response) => {
  const notifications = await notificationService.getMyNotifications(req.user!.userId);
  res.json({ success: true, message: 'Notifications fetched', data: notifications });
});

export const getTeamNotifications = asyncHandler(async (req: AuthRequest, res: Response) => {
  const notifications = await notificationService.getTeamNotifications(req.params.teamId);
  res.json({ success: true, message: 'Team notifications fetched', data: notifications });
});

export const markAsRead = asyncHandler(async (req: AuthRequest, res: Response) => {
  const notification = await notificationService.markAsRead(req.params.id);
  res.json({ success: true, message: 'Notification marked as read', data: notification });
});

export const markAllAsRead = asyncHandler(async (req: AuthRequest, res: Response) => {
  await notificationService.markAllAsRead(req.body.teamId, req.user!.userId);
  res.json({ success: true, message: 'All notifications marked as read', data: null });
});

export const getUnreadCount = asyncHandler(async (req: AuthRequest, res: Response) => {
  const count = await notificationService.getUnreadCount(req.user!.userId);
  res.json({ success: true, message: 'Unread count fetched', data: { count } });
});
