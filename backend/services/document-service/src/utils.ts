import { randomUUID } from 'node:crypto';
export class DocumentError extends Error { constructor(public code: string, message: string, public status = 400) { super(message); } }
export const eventId = () => randomUUID();
export const safeFilename = (name: string) => name.replace(/[^a-zA-Z0-9._ -]/g, '_').replace(/\s+/g, ' ').trim().slice(0, 255);
export const asData = (value: unknown) => JSON.parse(JSON.stringify(value, (_k, v) => typeof v === 'bigint' ? Number(v) : v));
