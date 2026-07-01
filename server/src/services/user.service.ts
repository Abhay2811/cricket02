import prisma from '../config/database';
import { ApiError } from '../utils/ApiError';

export const getAllUsers = async () => {
  return prisma.user.findMany({
    select: {
      id: true, name: true, email: true, phone: true, role: true, isActive: true, isEmailVerified: true, createdAt: true,
    },
    orderBy: { createdAt: 'desc' },
  });
};

export const getUserById = async (userId: string) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true, name: true, email: true, phone: true, profilePicture: true, role: true, isActive: true, isEmailVerified: true, createdAt: true,
      teams: { include: { team: { select: { id: true, name: true, logo: true, city: true } } } },
    },
  });

  if (!user) throw new ApiError(404, 'User not found');
  return user;
};

export const updateUser = async (userId: string, data: { name?: string; phone?: string }) => {
  return prisma.user.update({
    where: { id: userId },
    data,
    select: { id: true, name: true, email: true, phone: true, role: true },
  });
};

export const deactivateUser = async (userId: string) => {
  return prisma.user.update({
    where: { id: userId },
    data: { isActive: false },
    select: { id: true, name: true, email: true, isActive: true },
  });
};

export const activateUser = async (userId: string) => {
  return prisma.user.update({
    where: { id: userId },
    data: { isActive: true },
    select: { id: true, name: true, email: true, isActive: true },
  });
};
