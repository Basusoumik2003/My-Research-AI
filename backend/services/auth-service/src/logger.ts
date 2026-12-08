import pino from 'pino';

export const logger = pino({
  level: process.env.LOG_LEVEL ?? 'info',
  redact: ['password', 'passwordHash', 'token', 'refreshToken', 'accessToken'],
});

export function securityEvent(event: string, data: Record<string, unknown> = {}) {
  logger.info({ securityEvent: event, ...data }, 'authentication security event');
}
