import { Prisma, SubscriberStatus } from "@prisma/client";

import { prisma } from "@/lib/prisma";

const subscriberSelect = Prisma.validator<Prisma.SubscriberSelect>()({
  id: true,
  email: true,
  name: true,
  source: true,
  status: true,
  consentAt: true,
  createdAt: true,
  updatedAt: true,
});

export type SubscriberRecord = Prisma.SubscriberGetPayload<{
  select: typeof subscriberSelect;
}>;

export type CreateSubscriberInput = {
  email: string;
  name?: string | null;
  source?: string | null;
  consentAt?: Date;
};

export async function createSubscriber(
  input: CreateSubscriberInput,
): Promise<SubscriberRecord> {
  const email = input.email.trim().toLowerCase();

  return prisma.subscriber.upsert({
    where: { email },
    create: {
      email,
      name: input.name,
      source: input.source,
      status: SubscriberStatus.ACTIVE,
      consentAt: input.consentAt ?? new Date(),
    },
    update: {
      name: input.name,
      source: input.source,
      status: SubscriberStatus.ACTIVE,
      consentAt: input.consentAt ?? new Date(),
      unsubscribedAt: null,
    },
    select: subscriberSelect,
  });
}

export async function getActiveSubscriberByEmail(
  email: string,
): Promise<SubscriberRecord | null> {
  return prisma.subscriber.findFirst({
    where: {
      email: email.trim().toLowerCase(),
      status: SubscriberStatus.ACTIVE,
    },
    select: subscriberSelect,
  });
}
