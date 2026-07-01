import prisma from '../config/database';
import { ApiError } from '../utils/ApiError';
import { uploadToCloudinary } from '../config/cloudinary';
import fs from 'fs';

export const createPlayer = async (data: any) => {
  return prisma.player.create({
    data: {
      teamId: data.teamId,
      name: data.name,
      mobileNumber: data.mobileNumber,
      email: data.email,
      dateOfBirth: data.dateOfBirth ? new Date(data.dateOfBirth) : undefined,
      jerseyNumber: data.jerseyNumber,
      role: data.role,
      battingStyle: data.battingStyle,
      bowlingStyle: data.bowlingStyle,
      primarySkill: data.primarySkill,
      secondarySkill: data.secondarySkill,
    },
  });
};

export const getTeamPlayers = async (teamId: string, filters: { status?: string; role?: string; search?: string }) => {
  const where: any = { teamId };
  if (filters.status) where.status = filters.status;
  if (filters.role) where.role = filters.role;
  if (filters.search) {
    where.OR = [
      { name: { contains: filters.search, mode: 'insensitive' } },
      { email: { contains: filters.search, mode: 'insensitive' } },
    ];
  }

  return prisma.player.findMany({
    where,
    orderBy: { createdAt: 'desc' },
  });
};

export const getPlayerById = async (playerId: string) => {
  const player = await prisma.player.findUnique({
    where: { id: playerId },
    include: {
      team: { select: { id: true, name: true, logo: true } },
      matchStats: {
        include: { match: { select: { id: true, opponentTeam: true, matchDate: true } } },
        orderBy: { match: { matchDate: 'desc' } },
        take: 20,
      },
    },
  });

  if (!player) throw new ApiError(404, 'Player not found');
  return player;
};

export const updatePlayer = async (playerId: string, data: any) => {
  const protectedFields = ['matches', 'runs', 'highestScore', 'wickets', 'average', 'strikeRate', 'economy'];
  protectedFields.forEach(field => delete data[field]);

  return prisma.player.update({ where: { id: playerId }, data });
};

export const uploadPlayerPhoto = async (playerId: string, filePath: string) => {
  if (!filePath) throw new ApiError(400, 'No file uploaded');
  const photoUrl = await uploadToCloudinary(filePath, 'player-photos');
  fs.unlinkSync(filePath);
  return prisma.player.update({ where: { id: playerId }, data: { profilePicture: photoUrl } });
};

export const deletePlayer = async (playerId: string) => {
  await prisma.matchPlayerStat.deleteMany({ where: { playerId } });
  await prisma.player.delete({ where: { id: playerId } });
};

export const recalculatePlayerStats = async (playerId: string) => {
  const matchStats = await prisma.matchPlayerStat.findMany({ where: { playerId } });

  const totals = matchStats.reduce(
    (acc, stat) => ({
      matches: acc.matches + 1,
      runs: acc.runs + stat.runsScored,
      ballsFaced: acc.ballsFaced + stat.ballsPlayed,
      fours: acc.fours + stat.fours,
      sixes: acc.sixes + stat.sixes,
      wickets: acc.wickets + stat.wicketsTaken,
      runsConceded: acc.runsConceded + stat.runsGiven,
      ballsBowled: acc.ballsBowled + stat.oversBowled * 6,
      catches: acc.catches + stat.catches,
      stumpings: acc.stumpings + stat.stumpings,
      mom: acc.mom + (stat.isManOfTheMatch ? 1 : 0),
    }),
    { matches: 0, runs: 0, ballsFaced: 0, fours: 0, sixes: 0, wickets: 0, runsConceded: 0, ballsBowled: 0, catches: 0, stumpings: 0, mom: 0 }
  );

  const highestScore = Math.max(...matchStats.map((s) => s.runsScored), 0);
  const average = totals.matches > 0 ? totals.runs / totals.matches : 0;
  const strikeRate = totals.ballsFaced > 0 ? (totals.runs / totals.ballsFaced) * 100 : 0;
  const economy = totals.ballsBowled > 0 ? (totals.runsConceded / totals.ballsBowled) * 6 : 0;

  return prisma.player.update({
    where: { id: playerId },
    data: {
      matches: totals.matches,
      runs: totals.runs,
      highestScore,
      ballsFaced: totals.ballsFaced,
      average: parseFloat(average.toFixed(2)),
      strikeRate: parseFloat(strikeRate.toFixed(2)),
      wickets: totals.wickets,
      economy: parseFloat(economy.toFixed(2)),
      ballsBowled: totals.ballsBowled,
      runsConceded: totals.runsConceded,
      fours: totals.fours,
      sixes: totals.sixes,
      catches: totals.catches,
      stumpings: totals.stumpings,
      manOfTheMatch: totals.mom,
    },
  });
};
