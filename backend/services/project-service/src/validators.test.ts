import { describe, expect, it } from 'vitest';
import { createProjectSchema, listQuerySchema } from './validators.js';
describe('Project validators', () => {
  it('rejects target dates before start dates', () => expect(() => createProjectSchema.parse({ title: 'Test', researchDomain: 'AI', startDate: '2026-12-10', targetCompletionDate: '2026-12-01' })).toThrow());
  it('validates and defaults pagination', () => expect(listQuerySchema.parse({}).limit).toBe(10));
});
