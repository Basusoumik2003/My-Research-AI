import cors from 'cors';
import express, { type Request, type Response } from 'express';
import helmet from 'helmet';
import { logger } from '@my-research/node-logging';
import { correlationId } from '@my-research/node-utilities';

export const app = express();
app.use(helmet());
const allowedOrigins = (process.env.CORS_ORIGIN ?? 'http://localhost:3000').split(',').map((origin) => origin.trim()).filter(Boolean);
app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error('Origin is not allowed by CORS'));
  },
  credentials: true,
  methods: ['GET', 'HEAD', 'POST', 'PATCH', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Correlation-Id'],
}));
app.use(express.json({ limit: process.env.REQUEST_BODY_LIMIT ?? '1mb' }));
app.use((req: Request, _res, next) => {
  const id = correlationId(req.headers['x-correlation-id'] as string);
  logger.info({ method: req.method, path: req.path, correlationId: id }, 'gateway request');
  next();
});
app.get('/health', (_req: Request, res: Response) => res.json({ status: 'ok', service: 'api-gateway' }));
app.get('/ready', (_req: Request, res: Response) => res.json({ status: 'ready', service: 'api-gateway' }));
app.get('/api/v1', (_req: Request, res: Response) => res.json({ service: 'api-gateway', version: 'v1' }));
app.all(['/api/v1/auth', '/api/v1/auth/{*path}'], async (req: Request, res: Response) => {
  try { const headers: Record<string,string> = { ...(req.headers.authorization ? { authorization: String(req.headers.authorization) } : {}), ...(req.headers['content-type'] ? { 'content-type': String(req.headers['content-type']) } : {}), ...(req.headers.cookie ? { cookie: String(req.headers.cookie) } : {}) }; const response=await fetch(`${authServiceUrl()}${req.originalUrl}`,{method:req.method,headers,body:!['GET','HEAD'].includes(req.method)?JSON.stringify(req.body):undefined,redirect:'manual',signal:AbortSignal.timeout(10000)}); const setCookie=response.headers.get('set-cookie'); if(setCookie) res.setHeader('set-cookie',setCookie); res.status(response.status).type(response.headers.get('content-type')??'application/json').send(await response.text()); }
  catch(error){ logger.error({err:error},'auth service proxy failed'); res.status(502).json({error:{code:'AUTH_SERVICE_UNAVAILABLE',message:'Authentication service is unavailable'}}); }
});
const authServiceUrl = () => process.env.AUTH_SERVICE_URL ?? 'http://localhost:8081';
const userServiceUrl = () => process.env.USER_SERVICE_URL ?? 'http://localhost:8082';
const projectServiceUrl = () => process.env.PROJECT_SERVICE_URL ?? 'http://localhost:8083';
const documentServiceUrl = () => process.env.DOCUMENT_SERVICE_URL ?? 'http://localhost:8084';
const discoveryServiceUrl = () => process.env.DISCOVERY_SERVICE_URL ?? 'http://localhost:8085';
const researchAiServiceUrl = () => process.env.RESEARCH_AI_SERVICE_URL ?? 'http://localhost:8092';
app.all(['/api/v1/users', '/api/v1/users/{*path}'], async (req: Request, res: Response) => {
  try {
    const target = `${userServiceUrl()}${req.originalUrl}`;
    const headers: Record<string, string> = {};
    if (req.headers.authorization) headers.authorization = req.headers.authorization;
    if (req.headers['content-type']) headers['content-type'] = req.headers['content-type'];
    if (req.headers['x-correlation-id']) headers['x-correlation-id'] = String(req.headers['x-correlation-id']);
    const methodHasBody = !['GET', 'HEAD'].includes(req.method);
    const response = await fetch(target, { method: req.method, headers, body: methodHasBody ? JSON.stringify(req.body) : undefined, signal: AbortSignal.timeout(5000) });
    const contentType = response.headers.get('content-type') ?? 'application/json';
    res.status(response.status).type(contentType).send(await response.text());
  } catch (error) {
    logger.error({ err: error }, 'user service proxy failed');
    res.status(502).json({ error: { code: 'USER_SERVICE_UNAVAILABLE', message: 'User service is unavailable' } });
  }
});
app.all(['/api/v1/projects', '/api/v1/projects/{*path}'], async (req: Request, res: Response) => {
  try {
    const response = await fetch(`${projectServiceUrl()}${req.originalUrl}`, { method: req.method, headers: { ...(req.headers.authorization ? { authorization: req.headers.authorization } : {}), ...(req.headers['content-type'] ? { 'content-type': String(req.headers['content-type']) } : {}) }, body: !['GET','HEAD'].includes(req.method) ? JSON.stringify(req.body) : undefined, signal: AbortSignal.timeout(5000) });
    res.status(response.status).type(response.headers.get('content-type') ?? 'application/json').send(await response.text());
  } catch (error) { logger.error({ err: error }, 'project service proxy failed'); res.status(502).json({ error: { code: 'PROJECT_SERVICE_UNAVAILABLE', message: 'Project service is unavailable' } }); }
});
app.all(['/api/v1/documents', '/api/v1/documents/{*path}'], async (req: Request, res: Response) => {
  try {
    const target = `${documentServiceUrl()}${req.originalUrl}`;
    const headers: Record<string, string> = {};
    if (req.headers.authorization) headers.authorization = req.headers.authorization;
    if (req.headers['content-type']) headers['content-type'] = String(req.headers['content-type']);
    const response = await fetch(target, { method: req.method, headers, body: !['GET', 'HEAD'].includes(req.method) ? JSON.stringify(req.body) : undefined, signal: AbortSignal.timeout(5000) });
    res.status(response.status).type(response.headers.get('content-type') ?? 'application/json').send(await response.text());
  } catch (error) { logger.error({ err: error }, 'document service proxy failed'); res.status(502).json({ error: { code: 'DOCUMENT_SERVICE_UNAVAILABLE', message: 'Document service is unavailable' } }); }
});
app.all(['/api/v1/discovery', '/api/v1/discovery/{*path}'], async (req: Request, res: Response) => {
  try { const headers: Record<string,string> = {}; if (req.headers.authorization) headers.authorization=String(req.headers.authorization); if (req.headers['content-type']) headers['content-type']=String(req.headers['content-type']); const response=await fetch(`${discoveryServiceUrl()}${req.originalUrl}`,{method:req.method,headers,body:!['GET','HEAD'].includes(req.method)?JSON.stringify(req.body):undefined,signal:AbortSignal.timeout(10000)}); res.status(response.status).type(response.headers.get('content-type')??'application/json').send(await response.text()); }
  catch(error){ logger.error({err:error},'discovery service proxy failed'); res.status(502).json({error:{code:'DISCOVERY_SERVICE_UNAVAILABLE',message:'Discovery service is unavailable'}}); }
});
app.all(['/api/v1/research', '/api/v1/research/{*path}'], async (req: Request, res: Response) => {
  try { const headers: Record<string,string> = {}; if (req.headers.authorization) headers.authorization=String(req.headers.authorization); if (req.headers['content-type']) headers['content-type']=String(req.headers['content-type']); const response=await fetch(`${researchAiServiceUrl()}${req.originalUrl}`,{method:req.method,headers,body:!['GET','HEAD'].includes(req.method)?JSON.stringify(req.body):undefined,signal:AbortSignal.timeout(65000)}); res.status(response.status).type(response.headers.get('content-type')??'application/json').send(await response.text()); }
  catch(error){ logger.error({err:error},'research ai service proxy failed'); res.status(502).json({error:{code:'RESEARCH_AI_SERVICE_UNAVAILABLE',message:'Research AI service is unavailable'}}); }
});
app.use((_req, res) => res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Route not found' } }));
app.use((error: Error, _req: Request, res: Response, _next: unknown) => {
  logger.error({ err: error }, 'unhandled request error');
  res.status(500).json({ error: { code: 'INTERNAL_ERROR', message: 'An unexpected error occurred' } });
});
