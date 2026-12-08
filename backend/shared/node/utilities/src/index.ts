import { randomUUID } from 'node:crypto';

export function correlationId(value?: string): string {
  return value?.trim() || randomUUID();
}
