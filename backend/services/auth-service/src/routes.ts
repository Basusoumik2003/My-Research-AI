import { Router, type Response } from 'express';
import { z } from 'zod';
import {
  login,
  register,
  requestPasswordReset,
  resetPassword,
  revokeRefreshToken,
  rotateRefreshToken,
  verifyEmail,
} from './authService.js';

const email = z.string().trim().email().max(320);
const password = z.string().min(12).max(128);
const refreshCookie = 'my_research_refresh';

export const authRouter = Router();

authRouter.post('/register', async (req, res, next) => {
  try {
    const input = z.object({ email, password }).parse(req.body);
    const result = await register(input.email, input.password);
    res.status(201).json({
      user: { id: result.id, email: result.email, status: result.status },
      ...(process.env.NODE_ENV !== 'production' ? { devVerificationToken: result.verificationToken } : {}),
    });
  } catch (error) { next(error); }
});

authRouter.post('/verify-email', async (req, res, next) => {
  try {
    const { token } = z.object({ token: z.string().min(1) }).parse(req.body);
    res.json({ user: await verifyEmail(token) });
  } catch (error) { next(error); }
});

authRouter.post('/login', async (req, res, next) => {
  try {
    const input = z.object({ email, password: z.string().min(1).max(128) }).parse(req.body);
    const result = await login(input.email, input.password);
    setRefreshCookie(res, result.refreshToken);
    res.json({ accessToken: result.accessToken, user: result.user });
  } catch (error) { next(error); }
});

authRouter.post('/refresh', async (req, res, next) => {
  try {
    const token = req.cookies?.[refreshCookie] as string | undefined;
    if (!token) return res.status(401).json({ error: { code: 'MISSING_REFRESH_TOKEN', message: 'Refresh token is required' } });
    const result = await rotateRefreshToken(token);
    setRefreshCookie(res, result.refreshToken);
    res.json({ accessToken: result.accessToken, user: result.user });
  } catch (error) { next(error); }
});

authRouter.post('/logout', async (req, res, next) => {
  try {
    const token = req.cookies?.[refreshCookie] as string | undefined;
    if (token) await revokeRefreshToken(token);
    res.clearCookie(refreshCookie, cookieOptions());
    res.status(204).send();
  } catch (error) { next(error); }
});

authRouter.post('/forgot-password', async (req, res, next) => {
  try {
    const input = z.object({ email }).parse(req.body);
    const token = await requestPasswordReset(input.email);
    res.status(202).json({
      message: 'If the account exists, reset instructions will be sent.',
      ...(process.env.NODE_ENV !== 'production' && token ? { devResetToken: token } : {}),
    });
  } catch (error) { next(error); }
});

authRouter.post('/reset-password', async (req, res, next) => {
  try {
    const input = z.object({ token: z.string().min(1), password }).parse(req.body);
    await resetPassword(input.token, input.password);
    res.status(204).send();
  } catch (error) { next(error); }
});

function cookieOptions() {
  return { httpOnly: true, secure: process.env.COOKIE_SECURE === 'true', sameSite: 'lax' as const, path: '/api/v1/auth' };
}

function setRefreshCookie(res: Response, token: string) {
  res.cookie(refreshCookie, token, { ...cookieOptions(), maxAge: 30 * 24 * 60 * 60 * 1000 });
}
