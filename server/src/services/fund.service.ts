import prisma from '../config/database';
import { ApiError } from '../utils/ApiError';
import { PaymentStatus } from '@prisma/client';

export const createFundRecord = async (data: { teamId: string; month: number; year: number; amount: number }) => {
  const existing = await prisma.fundRecord.findUnique({
    where: { teamId_month_year: { teamId: data.teamId, month: data.month, year: data.year } },
  });
  if (existing) throw new ApiError(409, 'Fund record already exists for this month');

  const fund = await prisma.fundRecord.create({
    data: {
      teamId: data.teamId,
      month: data.month,
      year: data.year,
      amount: data.amount,
      dueDate: new Date(data.year, data.month - 1, 10),
    },
  });

  const members = await prisma.teamMember.findMany({
    where: { teamId: data.teamId },
    select: { userId: true },
  });

  await prisma.payment.createMany({
    data: members.map((m) => ({
      fundRecordId: fund.id,
      userId: m.userId,
      amount: data.amount,
      status: 'PENDING' as PaymentStatus,
      dueDate: fund.dueDate,
    })),
  });

  await prisma.notification.create({
    data: {
      teamId: data.teamId,
      type: 'FUND_DUE_REMINDER',
      title: 'Monthly Fund Due',
      message: `Fund collection for ${data.month}/${data.year} has been initiated. Amount: ₹${data.amount}`,
    },
  });

  return fund;
};

export const getTeamFunds = async (teamId: string) => {
  return prisma.fundRecord.findMany({
    where: { teamId },
    orderBy: [{ year: 'desc' }, { month: 'desc' }],
    include: {
      payments: {
        include: { user: { select: { id: true, name: true, profilePicture: true } } },
      },
    },
  });
};

export const recordPayment = async (data: { paymentId: string; amount: number; status: string; paidBy?: string; transactionId?: string; notes?: string }, receivedById: string) => {
  const payment = await prisma.payment.update({
    where: { id: data.paymentId },
    data: {
      amount: data.amount,
      status: data.status as PaymentStatus,
      paidBy: data.paidBy,
      transactionId: data.transactionId,
      notes: data.notes,
      paidAt: new Date(),
      receivedById,
    },
    include: {
      fundRecord: true,
      user: { select: { id: true, name: true } },
    },
  });

  await prisma.notification.create({
    data: {
      teamId: payment.fundRecord.teamId,
      userId: payment.userId,
      type: 'PAYMENT_RECEIVED',
      title: 'Payment Received',
      message: `₹${data.amount} payment received for ${payment.fundRecord.month}/${payment.fundRecord.year}`,
    },
  });

  return payment;
};
