import { z } from 'zod';

export const createTeamSchema = z.object({
  body: z.object({
    name: z.string().min(2, 'Team name must be at least 2 characters').max(100),
    description: z.string().optional(),
    homeGround: z.string().optional(),
    city: z.string().optional(),
    state: z.string().optional(),
    contactNumber: z.string().optional(),
  }),
});

export const updateTeamSchema = z.object({
  body: z.object({
    name: z.string().min(2).max(100).optional(),
    description: z.string().optional(),
    homeGround: z.string().optional(),
    city: z.string().optional(),
    state: z.string().optional(),
    contactNumber: z.string().optional(),
    captainId: z.string().optional(),
    viceCaptainId: z.string().optional(),
  }),
});
