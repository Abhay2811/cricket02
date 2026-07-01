import api from '../../lib/axios';
import { ApiResponse, Expense } from '../../types';

export const expenseApi = {
  create: (data: any) =>
    api.post<ApiResponse<Expense>>('/expenses', data),

  getByTeam: (teamId: string, params?: any) =>
    api.get<ApiResponse<{ expenses: Expense[]; total: number }>>(`/expenses/team/${teamId}`, { params }),

  uploadReceipt: (id: string, file: File) => {
    const fd = new FormData();
    fd.append('receipt', file);
    return api.post<ApiResponse<Expense>>(`/expenses/${id}/receipt`, fd, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
};
