import api from '../../lib/axios';
import { ApiResponse, Notification } from '../../types';

export const notificationApi = {
  getByTeam: (teamId: string) =>
    api.get<ApiResponse<Notification[]>>(`/notifications/team/${teamId}`),

  markRead: (id: string) =>
    api.put<ApiResponse<null>>(`/notifications/${id}/read`),

  markAllRead: (teamId: string) =>
    api.put<ApiResponse<null>>(`/notifications/read-all`, { teamId }),
};
