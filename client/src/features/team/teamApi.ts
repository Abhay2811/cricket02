import api from '../../lib/axios';
import { ApiResponse, Team } from '../../types';

export const teamApi = {
  create: (data: Partial<Team>) =>
    api.post<ApiResponse<Team>>('/teams', data),

  getMyTeams: () =>
    api.get<ApiResponse<Team[]>>('/teams/my'),

  getById: (id: string) =>
    api.get<ApiResponse<Team>>(`/teams/${id}`),

  update: (id: string, data: Partial<Team>) =>
    api.put<ApiResponse<Team>>(`/teams/${id}`, data),

  uploadLogo: (id: string, file: File) => {
    const formData = new FormData();
    formData.append('logo', file);
    return api.post<ApiResponse<Team>>(`/teams/${id}/logo`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },

  delete: (id: string) =>
    api.delete<ApiResponse<null>>(`/teams/${id}`),

  getStats: (id: string) =>
    api.get<ApiResponse<any>>(`/teams/${id}/stats`),
};
