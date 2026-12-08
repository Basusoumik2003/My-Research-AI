import jwt from 'jsonwebtoken';

export type AccessClaims = { sub: string; roles?: string[]; iat?: number; exp?: number };

export function verifyAccessToken(token: string, secret = process.env.JWT_ACCESS_SECRET): AccessClaims {
  if (!secret) throw new Error('JWT_ACCESS_SECRET is not configured');
  return jwt.verify(token, secret) as AccessClaims;
}
