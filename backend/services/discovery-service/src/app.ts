import 'dotenv/config'; import express from 'express'; import helmet from 'helmet'; import { router } from './routes.js';
export const app = express(); app.use(helmet()); app.use(express.json({limit:'1mb'}));
app.get('/health', (_req,res)=>res.json({status:'ok',service:'discovery-service'}));
app.get('/ready', (_req,res)=>res.json({status:'ready',service:'discovery-service'}));
app.get('/api/v1', (_req,res)=>res.json({service:'discovery-service',version:'v1'}));
app.use('/api/v1/discovery', router);
app.use((error: unknown,_req: express.Request,res: express.Response,_next: express.NextFunction)=>res.status(502).json({success:false,error:{code:'DISCOVERY_ERROR',message:'Discovery provider request failed'}}));
