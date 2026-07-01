import { z } from 'zod';

export const createExpenseSchema = z.object({
  body: z.object({
    teamId: z.string().min(1, 'Team is required'),
    amount: z.number().positive('Amount must be positive'),
    date: z.string().optional(),
    category: z.enum([
      'BAT', 'BALL', 'JERSEY', 'GROUND_FEE',
      'TOURNAMENT_FEE', 'TRANSPORT', 'REFRESHMENTS', 'MISCELLANEOUS',
    ]),
    description: z.string().optional(),
  }),
});
