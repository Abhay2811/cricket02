import prisma from '../config/database';
import { ApiError } from '../utils/ApiError';
import { uploadToCloudinary } from '../config/cloudinary';
import fs from 'fs';
import { ExpenseCategory } from '@prisma/client';

export const createExpense = async (data: { teamId: string; amount: number; date?: string; category: string; description?: string; addedById: string }) => {
  const expense = await prisma.expense.create({
    data: {
      teamId: data.teamId,
      amount: parseFloat(data.amount as any),
      date: data.date ? new Date(data.date) : new Date(),
      category: data.category as ExpenseCategory,
      description: data.description,
      addedById: data.addedById,
    },
  });

  await prisma.notification.create({
    data: {
      teamId: data.teamId,
      type: 'EXPENSE_ADDED',
      title: 'New Expense Added',
      message: `₹${data.amount} expense added for ${data.category}`,
    },
  });

  return expense;
};

export const getTeamExpenses = async (teamId: string, filters: { category?: string; startDate?: string; endDate?: string; search?: string }) => {
  const where: any = { teamId };
  if (filters.category) where.category = filters.category;
  if (filters.startDate) where.date = { ...where.date, gte: new Date(filters.startDate) };
  if (filters.endDate) where.date = { ...where.date, lte: new Date(filters.endDate) };
  if (filters.search) where.description = { contains: filters.search, mode: 'insensitive' };

  const expenses = await prisma.expense.findMany({
    where,
    orderBy: { date: 'desc' },
    include: { addedBy: { select: { id: true, name: true } } },
  });

  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  return { expenses, total };
};

export const uploadReceipt = async (expenseId: string, filePath: string) => {
  if (!filePath) throw new ApiError(400, 'No file uploaded');
  const receiptUrl = await uploadToCloudinary(filePath, 'receipts');
  fs.unlinkSync(filePath);
  return prisma.expense.update({ where: { id: expenseId }, data: { receiptImage: receiptUrl } });
};
