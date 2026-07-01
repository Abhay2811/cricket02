import { z } from 'zod';

export const createPlayerSchema = z.object({
  body: z.object({
    teamId: z.string().min(1, 'Team is required'),
    name: z.string().min(2, 'Player name must be at least 2 characters').max(100),
    mobileNumber: z.string().optional(),
    email: z.string().email('Invalid email').optional().or(z.literal('')),
    dateOfBirth: z.string().optional(),
    jerseyNumber: z.number().int().positive().optional(),
    role: z.enum(['BATTER', 'BOWLER', 'ALL_ROUNDER', 'WICKET_KEEPER', 'BATTER_WICKET_KEEPER']).optional(),
    battingStyle: z.enum(['RIGHT_HANDED', 'LEFT_HANDED']).optional(),
    bowlingStyle: z.enum(['RIGHT_ARM_FAST', 'LEFT_ARM_FAST', 'RIGHT_ARM_SPIN', 'LEFT_ARM_SPIN', 'MEDIUM_PACE']).optional(),
    primarySkill: z.string().optional(),
    secondarySkill: z.string().optional(),
  }),
});

export const updatePlayerSchema = z.object({
  body: z.object({
    name: z.string().min(2).max(100).optional(),
    mobileNumber: z.string().optional(),
    email: z.string().email().optional().or(z.literal('')),
    dateOfBirth: z.string().optional(),
    jerseyNumber: z.number().int().positive().optional(),
    role: z.enum(['BATTER', 'BOWLER', 'ALL_ROUNDER', 'WICKET_KEEPER', 'BATTER_WICKET_KEEPER']).optional(),
    battingStyle: z.enum(['RIGHT_HANDED', 'LEFT_HANDED']).optional(),
    bowlingStyle: z.enum(['RIGHT_ARM_FAST', 'LEFT_ARM_FAST', 'RIGHT_ARM_SPIN', 'LEFT_ARM_SPIN', 'MEDIUM_PACE']).optional(),
    primarySkill: z.string().optional(),
    secondarySkill: z.string().optional(),
    status: z.enum(['ACTIVE', 'INACTIVE', 'INJURED']).optional(),
  }),
});
