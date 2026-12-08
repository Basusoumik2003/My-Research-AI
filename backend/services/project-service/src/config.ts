import { z } from 'zod';
const schema = z.object({ PORT: z.coerce.number().int().positive().default(8083), PROJECT_DATABASE_URL: z.string().min(1), JWT_ACCESS_SECRET: z.string().min(32) });
export function getConfig() { return schema.parse(process.env); }
