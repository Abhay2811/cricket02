import api from '../../lib/axios';
import { ApiResponse, Player } from '../../types';

export const playerApi = {
  create: (data: Partial<Player>) =>
    api.post<ApiResponse<Player>>('/players', data),

  getByTeam: (teamId: string, params?: { status?: string; role?: string; search?: string }) =>
    api.get<ApiResponse<Player[]>>(`/players/team/${teamId}`, { params }),

  getById: (id: string) =>
    api.get<ApiResponse<Player>>(`/players/${id}`),

  update: (id: string, data: Partial<Player>) =>
    api.put<ApiResponse<Player>>(`/players/${id}`, data),

  uploadPhoto: (id: string, file: File) => {
    const formData = new FormData();
    formData.append('photo', file);
    return api.post<ApiResponse<Player>>(`/players/${id}/photo`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },

  delete: (id: string) =>
    api.delete<ApiResponse<null>>(`/players/${id}`),

  recalculateStats: (id: string) =>
    api.post<ApiResponse<Player>>(`/players/${id}/recalculate-stats`),
};
