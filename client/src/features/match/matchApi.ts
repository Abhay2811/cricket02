import api from '../../lib/axios';
import { ApiResponse, Match } from '../../types';

export const matchApi = {
  create: (data: Partial<Match>) =>
    api.post<ApiResponse<Match>>('/matches', data),

  getByTeam: (teamId: string, params?: { status?: string }) =>
    api.get<ApiResponse<Match[]>>(`/matches/team/${teamId}`, { params }),

  getById: (id: string) =>
    api.get<ApiResponse<Match>>(`/matches/${id}`),

  update: (id: string, data: Partial<Match>) =>
    api.put<ApiResponse<Match>>(`/matches/${id}`, data),

  delete: (id: string) =>
    api.delete<ApiResponse<null>>(`/matches/${id}`),
};
