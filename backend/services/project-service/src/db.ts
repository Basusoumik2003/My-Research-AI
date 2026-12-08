import { PrismaClient } from '../node_modules/.prisma/client/default.js';
// Prisma 6's generated client is runtime-correct here; the local package install
// does not expose its generated delegate declarations consistently in TS.
type ProjectPrisma = {
  [key: string]: any;
  $transaction: {
    <T>(callback: (tx: any) => Promise<T>, options?: any): Promise<T>;
    <T>(queries: T[], options?: any): Promise<T[]>;
  };
};
export const prisma = new PrismaClient() as unknown as ProjectPrisma;
