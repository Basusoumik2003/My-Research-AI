import { z } from 'zod';

export const userCreatedEventSchema = z.object({
  eventId: z.string().uuid(), eventType: z.literal('user.created'), eventVersion: z.literal('v1'),
  occurredAt: z.string().datetime(), correlationId: z.string().min(1), entityId: z.string().uuid(), userId: z.string().uuid(),
  payload: z.object({ email: z.string().email().optional() }).default({}),
});
export type UserCreatedEvent = z.infer<typeof userCreatedEventSchema>;

export interface UserCreatedEventConsumer {
  hasProcessed(eventId: string): Promise<boolean>;
  markProcessed(eventId: string): Promise<void>;
  createMinimalProfile(userId: string): Promise<void>;
}

export async function consumeUserCreated(event: unknown, consumer: UserCreatedEventConsumer) {
  const parsed = userCreatedEventSchema.parse(event);
  if (await consumer.hasProcessed(parsed.eventId)) return { processed: false, duplicate: true };
  await consumer.createMinimalProfile(parsed.userId);
  await consumer.markProcessed(parsed.eventId);
  return { processed: true, duplicate: false };
}
