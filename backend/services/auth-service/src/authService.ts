import { UserStatus } from '@prisma/client';
import { randomUUID } from 'node:crypto';
import { prisma } from './db.js';
import { getConfig } from './config.js';
import {
  createAccessToken,
  createFamilyId,
  createOpaqueToken,
  hashPassword,
  hashToken,
  verifyPassword,
} from './security.js';
import { securityEvent } from './logger.js';

const emailTokenTtlMs = 24 * 60 * 60 * 1000;
const resetTokenTtlMs = 60 * 60 * 1000;

export class AuthError extends Error {
  constructor(public readonly code: string, message: string, public readonly status = 400) {
    super(message);
  }
}

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

function refreshExpiry(): Date {
  return new Date(Date.now() + getConfig().REFRESH_TOKEN_TTL_DAYS * 24 * 60 * 60 * 1000);
}

export async function register(email: string, password: string) {
  const normalizedEmail = normalizeEmail(email);
  const existing = await prisma.user.findUnique({ where: { email: normalizedEmail } });
  if (existing && !existing.deletedAt) throw new AuthError('EMAIL_IN_USE', 'Email is already registered', 409);

  const passwordHash = await hashPassword(password);
  const rawVerificationToken = createOpaqueToken();
  const user = await prisma.$transaction(async (tx) => {
    const created = existing
      ? await tx.user.update({
          where: { id: existing.id },
          data: { passwordHash, deletedAt: null, status: UserStatus.PENDING_VERIFICATION },
        })
      : await tx.user.create({
          data: { email: normalizedEmail, passwordHash, status: UserStatus.PENDING_VERIFICATION },
        });
    await tx.emailVerificationToken.create({
      data: {
        userId: created.id,
        tokenHash: hashToken(rawVerificationToken),
        expiresAt: new Date(Date.now() + emailTokenTtlMs),
      },
    });
    return created;
  });

  securityEvent('user.registered', { userId: user.id });
  return { id: user.id, email: user.email, status: user.status, verificationToken: rawVerificationToken };
}

export async function verifyEmail(token: string) {
  const record = await prisma.emailVerificationToken.findUnique({ where: { tokenHash: hashToken(token) } });
  if (!record || record.usedAt || record.expiresAt <= new Date()) {
    throw new AuthError('INVALID_VERIFICATION_TOKEN', 'Verification token is invalid or expired');
  }
  const user = await prisma.$transaction(async (tx) => {
    await tx.emailVerificationToken.update({ where: { id: record.id }, data: { usedAt: new Date() } });
    return tx.user.update({
      where: { id: record.userId },
      data: { emailVerifiedAt: new Date(), status: UserStatus.ACTIVE },
    });
  });
  securityEvent('user.email_verified', { userId: user.id });
  return { id: user.id, email: user.email, status: user.status };
}

export async function login(email: string, password: string) {
  const user = await prisma.user.findUnique({ where: { email: normalizeEmail(email) } });
  if (!user || user.deletedAt || !(await verifyPassword(user.passwordHash, password))) {
    throw new AuthError('INVALID_CREDENTIALS', 'Email or password is incorrect', 401);
  }
  if (user.status === UserStatus.PENDING_VERIFICATION) {
    throw new AuthError('EMAIL_NOT_VERIFIED', 'Email address must be verified before login', 403);
  }
  if (user.status === UserStatus.SUSPENDED) throw new AuthError('ACCOUNT_SUSPENDED', 'Account is suspended', 403);
  securityEvent('user.login_succeeded', { userId: user.id });
  return issueSession(user.id, user.email);
}

export async function issueSession(userId: string, email: string, familyId = createFamilyId()) {
  const rawRefreshToken = createOpaqueToken();
  await prisma.refreshToken.create({
    data: { userId, tokenHash: hashToken(rawRefreshToken), familyId, expiresAt: refreshExpiry() },
  });
  return { accessToken: createAccessToken(userId), refreshToken: rawRefreshToken, user: { id: userId, email } };
}

export async function rotateRefreshToken(rawToken: string) {
  const current = await prisma.refreshToken.findUnique({ where: { tokenHash: hashToken(rawToken) }, include: { user: true } });
  if (!current || current.expiresAt <= new Date()) throw new AuthError('INVALID_REFRESH_TOKEN', 'Refresh token is invalid or expired', 401);
  if (current.revokedAt || current.replacedByTokenId) {
    await prisma.refreshToken.updateMany({ where: { familyId: current.familyId, revokedAt: null }, data: { revokedAt: new Date() } });
    securityEvent('refresh_token.reuse_detected', { userId: current.userId, familyId: current.familyId });
    throw new AuthError('REFRESH_TOKEN_REUSE', 'Refresh token reuse detected', 401);
  }
  const rawReplacement = createOpaqueToken();
  const replacement = await prisma.$transaction(async (tx) => {
    const next = await tx.refreshToken.create({
      data: { userId: current.userId, tokenHash: hashToken(rawReplacement), familyId: current.familyId, expiresAt: refreshExpiry() },
    });
    await tx.refreshToken.update({
      where: { id: current.id },
      data: { revokedAt: new Date(), replacedByTokenId: next.id, lastUsedAt: new Date() },
    });
    return next;
  });
  return { accessToken: createAccessToken(current.userId), refreshToken: rawReplacement, user: { id: current.userId, email: current.user.email }, replacementId: replacement.id };
}

export async function revokeRefreshToken(rawToken: string) {
  await prisma.refreshToken.updateMany({ where: { tokenHash: hashToken(rawToken), revokedAt: null }, data: { revokedAt: new Date(), lastUsedAt: new Date() } });
  securityEvent('user.logout');
}

export async function requestPasswordReset(email: string) {
  const user = await prisma.user.findUnique({ where: { email: normalizeEmail(email) } });
  if (!user || user.deletedAt) return null;
  const rawToken = createOpaqueToken();
  await prisma.passwordResetToken.create({ data: { userId: user.id, tokenHash: hashToken(rawToken), expiresAt: new Date(Date.now() + resetTokenTtlMs) } });
  // The future mail provider receives rawToken. The route exposes it only in development.
  return rawToken;
}

export async function resetPassword(token: string, password: string) {
  const record = await prisma.passwordResetToken.findUnique({ where: { tokenHash: hashToken(token) } });
  if (!record || record.usedAt || record.expiresAt <= new Date()) throw new AuthError('INVALID_RESET_TOKEN', 'Reset token is invalid or expired');
  await prisma.$transaction(async (tx) => {
    await tx.passwordResetToken.update({ where: { id: record.id }, data: { usedAt: new Date() } });
    await tx.user.update({ where: { id: record.userId }, data: { passwordHash: await hashPassword(password) } });
    await tx.refreshToken.updateMany({ where: { userId: record.userId, revokedAt: null }, data: { revokedAt: new Date() } });
  });
  securityEvent('user.password_reset', { userId: record.userId });
}

export function publicRequestId(): string {
  return randomUUID();
}
