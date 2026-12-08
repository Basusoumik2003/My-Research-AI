import { z } from 'zod';

const schema = z.object({
  PORT: z.coerce.number().int().positive().default(8082),
  USER_DATABASE_URL: z.string().min(1),
  JWT_ACCESS_SECRET: z.string().min(32),
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
});

export function getConfig() { return schema.parse(process.env); }
