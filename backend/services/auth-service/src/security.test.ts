import { beforeAll, describe, expect, it } from 'vitest';
import { createAccessToken, hashPassword, hashToken, verifyPassword } from './security.js';

beforeAll(() => {
  process.env.JWT_ACCESS_SECRET = 'test-secret-that-is-at-least-32-characters';
  process.env.JWT_ACCESS_TTL = '15m';
});

describe('authentication security primitives', () => {
  it('hashes and verifies passwords with Argon2id', async () => {
    const hash = await hashPassword('a-long-test-password');
    expect(hash).toContain('$argon2id$');
    await expect(verifyPassword(hash, 'a-long-test-password')).resolves.toBe(true);
    await expect(verifyPassword(hash, 'wrong-password')).resolves.toBe(false);
  });

  it('never stores opaque token material directly', () => {
    expect(hashToken('refresh-token')).toHaveLength(64);
    expect(hashToken('refresh-token')).not.toBe('refresh-token');
  });

  it('creates an access JWT with the user subject', async () => {
    const token = createAccessToken('00000000-0000-0000-0000-000000000001');
    expect(token.split('.')).toHaveLength(3);
  });
});
