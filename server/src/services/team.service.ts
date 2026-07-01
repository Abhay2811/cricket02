import prisma from '../config/database';
import { ApiError } from '../utils/ApiError';
import { uploadToCloudinary } from '../config/cloudinary';
import fs from 'fs';

export const createTeam = async (data: { name: string; description?: string; homeGround?: string; city?: string; state?: string; contactNumber?: string }, ownerId: string) => {
  const team = await prisma.team.create({
    data: { ...data, ownerId },
  });

  await prisma.teamMember.create({
    data: { userId: ownerId, teamId: team.id, role: 'OWNER' },
  });

  await prisma.user.update({
    where: { id: ownerId },
    data: { role: 'TEAM_OWNER' },
  });

  return team;
};

export const getMyTeams = async (userId: string) => {
  const memberships = await prisma.teamMember.findMany({
    where: { userId },
    include: {
      team: {
        include: { _count: { select: { players: true, members: true, matches: true } } },
      },
    },
  });

  return memberships.map((m) => ({ ...m.team, myRole: m.role }));
};

export const getTeamById = async (teamId: string, userId: string, userRole: string) => {
  const team = await prisma.team.findUnique({
    where: { id: teamId },
    include: {
      owner: { select: { id: true, name: true, email: true, profilePicture: true } },
      captain: { select: { id: true, name: true, email: true, profilePicture: true } },
      viceCaptain: { select: { id: true, name: true, email: true, profilePicture: true } },
      members: {
        include: { user: { select: { id: true, name: true, email: true, profilePicture: true, phone: true } } },
      },
      _count: { select: { players: true, members: true, matches: true, expenses: true } },
    },
  });

  if (!team) throw new ApiError(404, 'Team not found');

  const isMember = team.members.some((m) => m.userId === userId);
  if (!isMember && userRole !== 'SUPER_ADMIN') throw new ApiError(403, 'You are not a member of this team');

  return team;
};

export const updateTeam = async (teamId: string, data: any, userId: string, userRole: string) => {
  const team = await prisma.team.findUnique({ where: { id: teamId } });
  if (!team) throw new ApiError(404, 'Team not found');
  if (team.ownerId !== userId && userRole !== 'SUPER_ADMIN') throw new ApiError(403, 'Only team owner can update team');

  return prisma.team.update({
    where: { id: teamId },
    data,
  });
};

export const uploadTeamLogo = async (teamId: string, filePath: string) => {
  const logoUrl = await uploadToCloudinary(filePath, 'team-logos');
  fs.unlinkSync(filePath);
  return prisma.team.update({ where: { id: teamId }, data: { logo: logoUrl } });
};

export const deleteTeam = async (teamId: string, userId: string, userRole: string) => {
  const team = await prisma.team.findUnique({ where: { id: teamId } });
  if (!team) throw new ApiError(404, 'Team not found');
  if (team.ownerId !== userId && userRole !== 'SUPER_ADMIN') throw new ApiError(403, 'Only team owner can delete team');

  await prisma.$transaction([
    prisma.transaction.deleteMany({ where: { teamId } }),
    prisma.notification.deleteMany({ where: { teamId } }),
    prisma.payment.deleteMany({ where: { fundRecord: { teamId } } }),
    prisma.fundRecord.deleteMany({ where: { teamId } }),
    prisma.expense.deleteMany({ where: { teamId } }),
    prisma.matchPlayerStat.deleteMany({ where: { teamId } }),
    prisma.match.deleteMany({ where: { teamId } }),
    prisma.player.deleteMany({ where: { teamId } }),
    prisma.teamMember.deleteMany({ where: { teamId } }),
    prisma.team.delete({ where: { id: teamId } }),
  ]);
};

export const getTeamStats = async (teamId: string) => {
  const [matches, players, expenses, funds] = await Promise.all([
    prisma.match.findMany({ where: { teamId } }),
    prisma.player.findMany({ where: { teamId } }),
    prisma.expense.findMany({ where: { teamId } }),
    prisma.fundRecord.findMany({ where: { teamId }, include: { payments: true } }),
  ]);

  const teamRecord = await prisma.team.findUnique({ where: { id: teamId }, select: { name: true } });
  const totalMatches = matches.length;
  const wins = matches.filter((m) => m.winner === teamRecord?.name).length;
  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
  const totalCollection = funds.reduce((sum, f) => sum + f.payments.filter(p => p.status !== 'PENDING').reduce((s, p) => s + p.amount, 0), 0);
  const balance = totalCollection - totalExpenses;

  return {
    totalMatches,
    totalPlayers: players.length,
    activePlayers: players.filter((p) => p.status === 'ACTIVE').length,
    totalExpenses,
    totalCollection,
    balance,
    wins,
    losses: totalMatches - wins,
    winPercentage: totalMatches > 0 ? ((wins / totalMatches) * 100).toFixed(1) : 0,
  };
};
