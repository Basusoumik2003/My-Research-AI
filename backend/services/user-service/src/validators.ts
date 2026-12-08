import { z } from 'zod';

const optionalUrl = z.string().url().max(500).nullable().optional();
const currentYear = new Date().getUTCFullYear();

export const profileCreateSchema = z.object({
  firstName: z.string().trim().min(1).max(100), lastName: z.string().trim().min(1).max(100),
  displayName: z.string().trim().min(1).max(200), researcherType: z.enum(['STUDENT','PHD_SCHOLAR','PROFESSOR','INDEPENDENT_RESEARCHER']),
  academicDomain: z.string().trim().min(1).max(160), profileImageUrl: optionalUrl, currentPosition: z.string().trim().max(160).nullable().optional(),
  institutionName: z.string().trim().max(200).nullable().optional(), department: z.string().trim().max(160).nullable().optional(), country: z.string().trim().max(100).nullable().optional(), city: z.string().trim().max(100).nullable().optional(), bio: z.string().trim().max(2000).nullable().optional(), websiteUrl: optionalUrl,
  orcidId: z.string().regex(/^https:\/\/orcid\.org\/\d{4}-\d{4}-\d{4}-\d{3}[\dX]$/).nullable().optional(), linkedinUrl: optionalUrl, githubUrl: optionalUrl,
});

export const profileUpdateSchema = profileCreateSchema.partial();
export const interestSchema = z.object({ name: z.string().trim().min(1).max(120) });
const qualificationFields = {
  degree: z.string().trim().min(1).max(160), fieldOfStudy: z.string().trim().min(1).max(200), institutionName: z.string().trim().min(1).max(200),
  startYear: z.number().int().min(1800).max(currentYear + 5).nullable().optional(), endYear: z.number().int().min(1800).max(currentYear + 5).nullable().optional(), grade: z.string().trim().max(100).nullable().optional(), description: z.string().trim().max(2000).nullable().optional(),
};
const validateYears = (value: { startYear?: number | null; endYear?: number | null }, ctx: z.RefinementCtx) => { if (value.startYear && value.endYear && value.startYear > value.endYear) ctx.addIssue({ code: 'custom', path: ['endYear'], message: 'endYear must be greater than or equal to startYear' }); };
export const qualificationSchema = z.object(qualificationFields).superRefine(validateYears);
export const qualificationUpdateSchema = z.object(qualificationFields).partial().superRefine(validateYears);
export const preferenceSchema = z.object({
  preferredLanguage: z.enum(['ENGLISH','HINDI','OTHER']).optional(), preferredCitationStyle: z.enum(['APA','MLA','CHICAGO','IEEE','HARVARD','OTHER']).optional(), preferredResearchFields: z.array(z.string().trim().min(1).max(120)).max(50).optional(), preferredAnswerLength: z.enum(['CONCISE','BALANCED','DETAILED']).optional(), enableResearchSuggestions: z.boolean().optional(),
});
