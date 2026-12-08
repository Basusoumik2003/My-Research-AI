import { describe, expect, it } from 'vitest';
import { initiateSchema } from './validators.js';
describe('document upload validation', () => {
  it('accepts a valid PDF request', () => expect(initiateSchema.parse({ filename: 'paper.pdf', mimeType: 'application/pdf', fileSizeBytes: 100 })).toMatchObject({ filename: 'paper.pdf' }));
  it('rejects an invalid checksum', () => expect(() => initiateSchema.parse({ filename: 'paper.pdf', mimeType: 'application/pdf', fileSizeBytes: 100, checksumSha256: 'bad' })).toThrow());
});
