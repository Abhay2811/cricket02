import api from '../../lib/axios';
import { ApiResponse, FundRecord } from '../../types';

export const fundApi = {
  create: (data: any) =>
    api.post<ApiResponse<FundRecord>>('/funds', data),

  getByTeam: (teamId: string) =>
    api.get<ApiResponse<FundRecord[]>>(`/funds/team/${teamId}`),

  recordPayment: (data: any) =>
    api.put<ApiResponse<any>>('/funds/payment', data),
};
