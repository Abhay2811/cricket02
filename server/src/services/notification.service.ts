import prisma from '../config/database';

export const getMyNotifications = async (userId: string) => {
  return prisma.notification.findMany({
    where: {
      OR: [{ userId }, { userId: null }],
    },
    orderBy: { createdAt: 'desc' },
    take: 50,
  });
};

export const getTeamNotifications = async (teamId: string) => {
  return prisma.notification.findMany({
    where: { teamId },
    orderBy: { createdAt: 'desc' },
    take: 50,
  });
};

export const markAsRead = async (notificationId: string) => {
  return prisma.notification.update({
    where: { id: notificationId },
    data: { isRead: true },
  });
};

export const markAllAsRead = async (teamId: string, userId: string) => {
  await prisma.notification.updateMany({
    where: { teamId, userId, isRead: false },
    data: { isRead: true },
  });
};

export const getUnreadCount = async (userId: string) => {
  return prisma.notification.count({
    where: {
      OR: [{ userId }, { userId: null }],
      isRead: false,
    },
  });
};
