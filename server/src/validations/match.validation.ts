import { z } from 'zod';

export const createMatchSchema = z.object({
  body: z.object({
    teamId: z.string().min(1, 'Team is required'),
    opponentTeam: z.string().min(1, 'Opponent team is required'),
    matchDate: z.string().min(1, 'Match date is required'),
    matchTime: z.string().optional(),
    ground: z.string().optional(),
    tournament: z.string().optional(),
    overs: z.number().int().positive().optional(),
  }),
});

export const updateMatchResultSchema = z.object({
  body: z.object({
    teamScore: z.number().int().optional(),
    opponentScore: z.number().int().optional(),
    teamWickets: z.number().int().optional(),
    opponentWickets: z.number().int().optional(),
    winner: z.string().optional().nullable(),
    resultMargin: z.string().optional(),
    isDraw: z.boolean().optional(),
    isAbandoned: z.boolean().optional(),
    notes: z.string().optional(),
    status: z.enum(['SCHEDULED', 'LIVE', 'COMPLETED', 'CANCELLED', 'ABANDONED', 'POSTPONED']).optional(),
    teamTotalOvers: z.number().optional(),
    opponentTotalOvers: z.number().optional(),
    tossWinner: z.string().optional(),
    tossDecision: z.enum(['BAT', 'BOWL']).optional(),
  }),
});
