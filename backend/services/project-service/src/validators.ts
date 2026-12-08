import { z } from 'zod';
const date = z.coerce.date().nullable().optional();
export const objectiveInput = z.object({ title: z.string().trim().min(1).max(240), description: z.string().trim().max(2000).nullable().optional(), status: z.enum(['NOT_STARTED','IN_PROGRESS','COMPLETED']).optional() });
export const questionInput = z.object({ question: z.string().trim().min(1).max(2000), description: z.string().trim().max(2000).nullable().optional(), status: z.enum(['OPEN','UNDER_INVESTIGATION','ANSWERED']).optional() });
const projectFields = { title: z.string().trim().min(1).max(240), description: z.string().trim().max(5000).nullable().optional(), researchDomain: z.string().trim().min(1).max(160), researchSubDomain: z.string().trim().max(160).nullable().optional(), methodology: z.string().trim().max(5000).nullable().optional(), hypothesis: z.string().trim().max(5000).nullable().optional(), status: z.enum(['PLANNING','IN_PROGRESS','ON_HOLD','COMPLETED','ARCHIVED']).optional(), priority: z.enum(['LOW','MEDIUM','HIGH','CRITICAL']).optional(), startDate: date, targetCompletionDate: date, keywords: z.array(z.string().trim().min(1).max(120)).max(50).optional(), objectives: z.array(objectiveInput).max(100).optional(), researchQuestions: z.array(questionInput).max(100).optional() };
const validateDates = (value: { startDate?: Date | null; targetCompletionDate?: Date | null }, ctx: z.RefinementCtx) => { if (value.startDate && value.targetCompletionDate && value.targetCompletionDate < value.startDate) ctx.addIssue({ code: 'custom', path: ['targetCompletionDate'], message: 'targetCompletionDate must not be earlier than startDate' }); };
export const createProjectSchema = z.object(projectFields).superRefine(validateDates);
export const updateProjectSchema = z.object(projectFields).partial().superRefine(validateDates);
export const listQuerySchema = z.object({ page: z.coerce.number().int().min(1).default(1), limit: z.coerce.number().int().min(1).max(100).default(10), search: z.string().trim().max(160).optional(), status: z.enum(['PLANNING','IN_PROGRESS','ON_HOLD','COMPLETED','ARCHIVED']).optional(), domain: z.string().trim().max(160).optional(), priority: z.enum(['LOW','MEDIUM','HIGH','CRITICAL']).optional(), tag: z.string().trim().max(120).optional(), includeArchived: z.enum(['true','false']).default('false'), sortBy: z.enum(['createdAt','updatedAt','targetCompletionDate']).default('updatedAt'), order: z.enum(['asc','desc']).default('desc') });
export const reorderSchema = z.object({ orderedIds: z.array(z.string().uuid()).min(1) });
const noteFields = {
  title: z.string().trim().min(1).max(240),
  content: z.string().max(100000).default(''),
  topic: z.string().trim().max(160).nullable().optional(),
  tags: z.array(z.string().trim().min(1).max(120)).max(50).optional(),
  isPinned: z.boolean().optional(),
  isFavorite: z.boolean().optional(),
  linkedDocumentIds: z.array(z.string().uuid()).max(100).optional(),
  linkedPaperIds: z.array(z.string().trim().min(1).max(500)).max(100).optional(),
};
export const createNoteSchema = z.object(noteFields);
export const updateNoteSchema = z.object(noteFields).partial();
export const noteListQuerySchema = z.object({ page: z.coerce.number().int().min(1).default(1), limit: z.coerce.number().int().min(1).max(100).default(50), search: z.string().trim().max(160).optional(), topic: z.string().trim().max(160).optional(), tag: z.string().trim().max(120).optional(), pinned: z.enum(['true','false']).optional(), favorite: z.enum(['true','false']).optional() });
