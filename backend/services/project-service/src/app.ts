import express from 'express'; import helmet from 'helmet'; import 'dotenv/config'; import { z } from 'zod';
import { projectRouter } from './routes.js'; import { ProjectError } from './utils/errors.js';
export const app = express(); app.use(helmet()); app.use(express.json({limit:'1mb'}));
app.get('/health', (_req,res)=>res.json({status:'ok',service:'project-service'}));
app.get('/ready', (_req,res)=>res.json({status:'ready',service:'project-service'}));
app.get('/api/v1', (_req,res)=>res.json({service:'project-service',version:'v1'}));
app.use('/api/v1/projects', projectRouter);
app.use((error: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => { if (error instanceof ProjectError) return res.status(error.status).json({ success: false, message: error.message, error: { code: error.code } }); if (error instanceof z.ZodError) return res.status(400).json({ success: false, message: 'Validation failed', error: { code: 'VALIDATION_ERROR', details: error.issues } }); console.error(error); return res.status(500).json({ success: false, message: 'An unexpected error occurred', error: { code: 'INTERNAL_ERROR' } }); });
