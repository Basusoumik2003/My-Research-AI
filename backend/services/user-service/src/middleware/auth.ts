import type { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import { getConfig } from '../config.js';

const uuid = z.string().uuid();

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const header = req.header('authorization');
  if (!header?.startsWith('Bearer ')) return res.status(401).json({ success: false, message: 'Authentication required', error: { code: 'MISSING_AUTHENTICATION' } });
  try {
    const claims = jwt.verify(header.slice(7), getConfig().JWT_ACCESS_SECRET, {
      algorithms: ['HS256'], issuer: 'my-research-auth', audience: 'my-research-api',
    }) as jwt.JwtPayload;
    const userId = uuid.parse(String(claims.sub));
    req.authUserId = userId;
    next();
  } catch {
    return res.status(401).json({ success: false, message: 'Invalid or expired access token', error: { code: 'INVALID_ACCESS_TOKEN' } });
  }
}
