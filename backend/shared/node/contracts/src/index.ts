import { z } from 'zod';

export const eventEnvelopeSchema = z.object({
  eventId: z.string().uuid(),
  eventType: z.string().min(1),
  eventVersion: z.string().regex(/^v\d+$/),
  occurredAt: z.string().datetime(),
  correlationId: z.string().min(1),
  entityId: z.string().uuid(),
  userId: z.string().uuid().optional(),
  payload: z.record(z.unknown()),
});

export type EventEnvelope = z.infer<typeof eventEnvelopeSchema>;
