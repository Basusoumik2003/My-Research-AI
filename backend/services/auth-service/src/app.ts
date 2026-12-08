import express from 'express';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import rateLimit from 'express-rate-limit';
import type { Request } from 'express';
import { AuthError } from './authService.js';
import { authRouter } from './routes.js';
import { logger } from './logger.js';


export const app = express();
app.use(helmet());
app.use(express.json({ limit: '32kb' }));
app.use(cookieParser());
app.use((req: Request, _res, next) => {
  logger.info({ method: req.method, path: req.path, correlationId: req.headers['x-correlation-id'] }, 'auth request');
  next();
});
app.get('/health', (_req, res) => res.json({ status: 'ok', service: 'auth-service' }));
app.get('/ready', (_req, res) => res.json({ status: 'ready', service: 'auth-service' }));
app.get('/api/v1', (_req, res) => res.json({ service: 'auth-service', version: 'v1' }));
app.use('/api/v1/auth', rateLimit({ windowMs: 15 * 60 * 1000, limit: 100, standardHeaders: 'draft-7', legacyHeaders: false }), authRouter);
app.use((error: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  if (error instanceof AuthError) return res.status(error.status).json({ error: { code: error.code, message: error.message } });
  if (error instanceof Error && error.name === 'ZodError') return res.status(400).json({ error: { code: 'VALIDATION_ERROR', message: 'Request validation failed' } });
  logger.error({ err: error }, 'unhandled auth request error');
  return res.status(500).json({ error: { code: 'INTERNAL_ERROR', message: 'An unexpected error occurred' } });
});
