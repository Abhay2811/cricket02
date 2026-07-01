import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import prisma from '../config/database';
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from '../utils/generateToken';
import { ApiError } from '../utils/ApiError';
import { sendVerificationEmail, sendPasswordResetEmail } from '../config/mailer';

export const registerUser = async (data: { name: string; email: string; password: string; phone?: string }) => {
  const existingUser = await prisma.user.findUnique({ where: { email: data.email } });
  if (existingUser) throw new ApiError(409, 'Email already registered');

  const hashedPassword = await bcrypt.hash(data.password, 12);

  const user = await prisma.user.create({
    data: {
      name: data.name,
      email: data.email,
      password: hashedPassword,
      phone: data.phone,
      emailVerifyToken: crypto.randomBytes(32).toString('hex'),
    },
    select: {
      id: true, name: true, email: true, phone: true, role: true, isEmailVerified: true, emailVerifyToken: true, createdAt: true,
    },
  });

  sendVerificationEmail(user.email, user.emailVerifyToken!);

  const accessToken = generateAccessToken({ userId: user.id, email: user.email, role: user.role });
  const refreshToken = generateRefreshToken({ userId: user.id, email: user.email, role: user.role });

  return { user, accessToken, refreshToken };
};

export const loginUser = async (email: string, password: string) => {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) throw new ApiError(401, 'Invalid email or password');
  if (!user.isActive) throw new ApiError(403, 'Account is deactivated. Contact support.');

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) throw new ApiError(401, 'Invalid email or password');

  await prisma.user.update({
    where: { id: user.id },
    data: { lastLogin: new Date() },
  });

  const accessToken = generateAccessToken({ userId: user.id, email: user.email, role: user.role });
  const refreshToken = generateRefreshToken({ userId: user.id, email: user.email, role: user.role });

  return {
    user: {
      id: user.id, name: user.name, email: user.email, phone: user.phone, role: user.role, profilePicture: user.profilePicture, isEmailVerified: user.isEmailVerified,
    },
    accessToken,
    refreshToken,
  };
};

export const verifyUserEmail = async (token: string) => {
  const user = await prisma.user.findFirst({ where: { emailVerifyToken: token } });
  if (!user) throw new ApiError(400, 'Invalid or expired verification token');

  await prisma.user.update({
    where: { id: user.id },
    data: { isEmailVerified: true, emailVerifyToken: null },
  });
};

export const forgotUserPassword = async (email: string) => {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return { message: 'If the email exists, a reset link has been sent' };

  const resetToken = crypto.randomBytes(32).toString('hex');
  const resetExpires = new Date(Date.now() + 3600000);

  await prisma.user.update({
    where: { id: user.id },
    data: { resetPasswordToken: resetToken, resetPasswordExpires: resetExpires },
  });

  sendPasswordResetEmail(user.email, resetToken);
  return { message: 'If the email exists, a reset link has been sent' };
};

export const resetUserPassword = async (token: string, password: string) => {
  const user = await prisma.user.findFirst({
    where: { resetPasswordToken: token, resetPasswordExpires: { gt: new Date() } },
  });
  if (!user) throw new ApiError(400, 'Invalid or expired reset token');

  const hashedPassword = await bcrypt.hash(password, 12);

  await prisma.user.update({
    where: { id: user.id },
    data: { password: hashedPassword, resetPasswordToken: null, resetPasswordExpires: null },
  });
};

export const getProfile = async (userId: string) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true, name: true, email: true, phone: true, profilePicture: true, role: true, isEmailVerified: true, isActive: true, lastLogin: true, createdAt: true,
      teams: { include: { team: { select: { id: true, name: true, logo: true, city: true, homeGround: true } } } },
    },
  });
  if (!user) throw new ApiError(404, 'User not found');
  return user;
};

export const refreshUserToken = async (refreshToken: string) => {
  if (!refreshToken) throw new ApiError(400, 'Refresh token is required');
  try {
    const decoded = verifyRefreshToken(refreshToken);
    const accessToken = generateAccessToken({ userId: decoded.userId, email: decoded.email, role: decoded.role });
    return { accessToken };
  } catch {
    throw new ApiError(401, 'Invalid or expired refresh token');
  }
};
