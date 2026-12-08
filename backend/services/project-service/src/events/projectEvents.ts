import { z } from 'zod';
export const projectEventSchema = z.object({ eventId: z.string().uuid(), eventType: z.enum(['project.created.v1','project.updated.v1','project.status_changed.v1','project.archived.v1','project.restored.v1','project.deleted.v1']), eventVersion: z.literal('v1'), occurredAt: z.string().datetime(), correlationId: z.string().min(1), projectId: z.string().uuid(), userId: z.string().uuid(), changedFields: z.array(z.string()).optional() });
export type ProjectEvent = z.infer<typeof projectEventSchema>;
export interface ProjectEventPublisher { publishAfterCommit(event: ProjectEvent): Promise<void>; }
