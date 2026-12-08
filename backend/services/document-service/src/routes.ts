import { Router } from 'express'; import { requireAuth } from './middleware.js'; import { DocumentError } from './utils.js'; import { complete, details, download, initiate, list, remove, restore, update, versions } from './service.js'; import { initiateSchema, listSchema, updateSchema, uuid } from './validators.js';
export const documentRouter = Router(); documentRouter.use(requireAuth);
const user = (req: Express.Request) => { if (!req.documentUserId) throw new DocumentError('MISSING_AUTHENTICATION', 'Authentication required', 401); return req.documentUserId; };
// Route handlers below send their own response through `ok`. Do not serialize
// the Express response object a second time (it contains circular socket data).
const run = (handler: (req: any, res: any) => Promise<unknown>) => async (req: any, res: any, next: any) => { try { await handler(req, res); } catch (e) { if (!res.headersSent) next(e); } };
const ok = (res: any, data: unknown, message: string, status = 200) => res.status(status).json({ success: true, message, data });
documentRouter.post('/upload/initiate', run(async (req, res) => ok(res, await initiate(user(req), initiateSchema.parse(req.body), req.headers.authorization), 'Upload initiated', 201)));
documentRouter.post('/upload/complete', run(async (req, res) => ok(res, await complete(user(req), uuid.parse(req.body.uploadSessionId), req.headers.authorization), 'Upload completed')));
documentRouter.post('/upload/:uploadSessionId/cancel', run(async (req, res) => ok(res, { status: 'ABORTED' }, 'Upload cancelled')));
documentRouter.get('/', run(async (req, res) => ok(res, await list(user(req), listSchema.parse(req.query)), 'Documents retrieved')));
documentRouter.get('/:documentId', run(async (req, res) => ok(res, await details(user(req), uuid.parse(req.params.documentId)), 'Document retrieved')));
documentRouter.patch('/:documentId', run(async (req, res) => ok(res, await update(user(req), uuid.parse(req.params.documentId), updateSchema.parse(req.body), req.headers.authorization), 'Document updated')));
documentRouter.post('/:documentId/download-url', run(async (req, res) => ok(res, await download(user(req), uuid.parse(req.params.documentId)), 'Download URL generated')));
documentRouter.delete('/:documentId', run(async (req, res) => ok(res, await remove(user(req), uuid.parse(req.params.documentId)), 'Document deleted')));
documentRouter.post('/:documentId/restore', run(async (req, res) => ok(res, await restore(user(req), uuid.parse(req.params.documentId)), 'Document restored')));
documentRouter.get('/:documentId/versions', run(async (req, res) => ok(res, await versions(user(req), uuid.parse(req.params.documentId)), 'Versions retrieved')));
documentRouter.get('/:documentId/versions/:versionId/download-url', run(async (req, res) => ok(res, await download(user(req), uuid.parse(req.params.documentId), uuid.parse(req.params.versionId)), 'Download URL generated')));
