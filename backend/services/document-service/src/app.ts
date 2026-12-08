import 'dotenv/config';
import express from 'express';
import helmet from 'helmet';
import { z } from 'zod';
import { documentRouter } from './routes.js';
import { prisma } from './db.js';
import { getConfig } from './config.js';
import { DocumentError } from './utils.js';
export const app = express();
app.use(helmet()); app.use(express.json({ limit: '1mb' }));
app.get('/health', (_req, res) => res.json({ status: 'ok', service: 'document-service' }));
app.get('/ready', (_req, res) => res.json({ status: 'ready', service: 'document-service' }));
app.get('/api/v1', (_req, res) => res.json({ service: 'document-service', version: 'v1' }));
app.post('/internal/v1/documents/:documentId/processing-status', async (req, res, next) => {
  try {
    if (req.header('x-internal-service-token') !== getConfig().INTERNAL_SERVICE_TOKEN) return res.status(401).json({ error: { code: 'INVALID_INTERNAL_TOKEN' } });
    const status = z.enum(['PROCESSING', 'READY', 'FAILED']).parse(req.body.status);
    const document = await prisma.document.update({ where: { id: req.params.documentId }, data: { status } });
    return res.json({ success: true, data: { id: document.id, status: document.status } });
  } catch (error) { return next(error); }
});
app.use('/api/v1/documents', documentRouter);
app.use((error: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  if (error instanceof DocumentError) return res.status(error.status).json({ success: false, message: error.message, error: { code: error.code } });
  if (error instanceof z.ZodError) return res.status(400).json({ success: false, message: 'Validation failed', error: { code: 'VALIDATION_ERROR', details: error.issues } });
  console.error(error); return res.status(500).json({ success: false, message: 'An unexpected error occurred', error: { code: 'INTERNAL_ERROR' } });
});
