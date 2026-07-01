import prisma from '../config/database';
import { ApiError } from '../utils/ApiError';

export const createMatch = async (data: { teamId: string; opponentTeam: string; matchDate: string; matchTime?: string; ground?: string; tournament?: string; overs?: number }) => {
  const match = await prisma.match.create({
    data: {
      teamId: data.teamId,
      opponentTeam: data.opponentTeam,
      matchDate: new Date(data.matchDate),
      matchTime: data.matchTime,
      ground: data.ground,
      tournament: data.tournament,
      overs: data.overs || 20,
    },
  });

  await prisma.notification.create({
    data: {
      teamId: data.teamId,
      type: 'NEW_MATCH',
      title: 'New Match Scheduled',
      message: `Match against ${data.opponentTeam} scheduled on ${new Date(data.matchDate).toLocaleDateString()}`,
      link: `/matches/${match.id}`,
    },
  });

  return match;
};

export const getTeamMatches = async (teamId: string, filters: { status?: string; tournament?: string }) => {
  const where: any = { teamId };
  if (filters.status) where.status = filters.status;
  if (filters.tournament) where.tournament = filters.tournament;

  return prisma.match.findMany({
    where,
    orderBy: { matchDate: 'desc' },
    include: { _count: { select: { playerStats: true } } },
  });
};

export const getMatchById = async (matchId: string) => {
  const match = await prisma.match.findUnique({
    where: { id: matchId },
    include: {
      playerStats: {
        include: {
          player: {
            select: { id: true, name: true, jerseyNumber: true, profilePicture: true, role: true, battingStyle: true, bowlingStyle: true },
          },
        },
      },
      team: { select: { id: true, name: true, logo: true } },
    },
  });

  if (!match) throw new ApiError(404, 'Match not found');
  return match;
};

export const updateMatchResult = async (matchId: string, data: any) => {
  const match = await prisma.match.update({
    where: { id: matchId },
    data: {
      teamScore: data.teamScore,
      opponentScore: data.opponentScore,
      teamWickets: data.teamWickets,
      opponentWickets: data.opponentWickets,
      winner: data.winner,
      resultMargin: data.resultMargin,
      isDraw: data.isDraw,
      isAbandoned: data.isAbandoned,
      notes: data.notes,
      status: data.status,
      teamTotalOvers: data.teamTotalOvers,
      opponentTotalOvers: data.opponentTotalOvers,
      tossWinner: data.tossWinner,
      tossDecision: data.tossDecision,
    },
  });

  await prisma.notification.create({
    data: {
      teamId: match.teamId,
      type: 'MATCH_RESULT',
      title: 'Match Result Updated',
      message: `Match against ${match.opponentTeam}: ${data.winner ? data.winner + ' won' : 'No result'}`,
      link: `/matches/${match.id}`,
    },
  });

  return match;
};

export const addPlayerStat = async (data: { matchId: string; playerId: string; [key: string]: any }) => {
  const match = await prisma.match.findUnique({ where: { id: data.matchId } });
  if (!match) throw new ApiError(404, 'Match not found');

  const playerStat = await prisma.matchPlayerStat.create({
    data: {
      matchId: data.matchId,
      playerId: data.playerId,
      teamId: match.teamId,
      runsScored: data.runsScored,
      ballsPlayed: data.ballsPlayed,
      fours: data.fours,
      sixes: data.sixes,
      wicketsTaken: data.wicketsTaken,
      oversBowled: data.oversBowled,
      runsGiven: data.runsGiven,
      catches: data.catches,
      stumpings: data.stumpings,
      isManOfTheMatch: data.isManOfTheMatch,
    },
  });

  const allStats = await prisma.matchPlayerStat.findMany({ where: { playerId: data.playerId } });
  const totals = allStats.reduce(
    (acc, s) => ({
      runs: acc.runs + s.runsScored,
      wickets: acc.wickets + s.wicketsTaken,
      catches: acc.catches + s.catches,
      stumpings: acc.stumpings + s.stumpings,
      mom: acc.mom + (s.isManOfTheMatch ? 1 : 0),
    }),
    { runs: 0, wickets: 0, catches: 0, stumpings: 0, mom: 0 }
  );

  await prisma.player.update({
    where: { id: data.playerId },
    data: {
      matches: { increment: 1 },
      runs: totals.runs,
      wickets: totals.wickets,
      catches: totals.catches,
      stumpings: totals.stumpings,
      manOfTheMatch: totals.mom,
    },
  });

  return playerStat;
};

export const updatePlayerStat = async (statId: string, data: any) => {
  return prisma.matchPlayerStat.update({ where: { id: statId }, data });
};

export const deleteMatch = async (matchId: string) => {
  await prisma.matchPlayerStat.deleteMany({ where: { matchId } });
  await prisma.match.delete({ where: { id: matchId } });
};
