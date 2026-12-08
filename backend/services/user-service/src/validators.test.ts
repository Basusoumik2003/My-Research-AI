import { describe, expect, it } from 'vitest';
import { interestSchema, profileCreateSchema, qualificationSchema } from './validators.js';

describe('User Service validators', () => {
  it('accepts independent researchers without an institution', () => {
    expect(profileCreateSchema.parse({ firstName: 'A', lastName: 'B', displayName: 'A B', researcherType: 'INDEPENDENT_RESEARCHER', academicDomain: 'AI' }).institutionName).toBeUndefined();
  });
  it('rejects invalid qualification year ranges', () => {
    expect(() => qualificationSchema.parse({ degree: 'PhD', fieldOfStudy: 'AI', institutionName: 'Test', startYear: 2025, endYear: 2020 })).toThrow();
  });
  it('requires a non-empty research interest', () => {
    expect(() => interestSchema.parse({ name: '' })).toThrow();
  });
});
