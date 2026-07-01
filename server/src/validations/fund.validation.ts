import { z } from 'zod';

export const createFundSchema = z.object({
  body: z.object({
    teamId: z.string().min(1, 'Team is required'),
    month: z.number().int().min(1).max(12),
    year: z.number().int().min(2020).max(2100),
    amount: z.number().positive('Amount must be positive'),
  }),
});

export const recordPaymentSchema = z.object({
  body: z.object({
    paymentId: z.string().min(1, 'Payment ID is required'),
    amount: z.number().positive(),
    status: z.enum(['PENDING', 'PAID', 'PARTIAL']),
    paidBy: z.string().optional(),
    transactionId: z.string().optional(),
    notes: z.string().optional(),
  }),
});
