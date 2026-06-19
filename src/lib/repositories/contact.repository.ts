import { Prisma } from "@prisma/client";

import { prisma } from "@/lib/prisma";

const contactMessageSelect = Prisma.validator<Prisma.ContactMessageSelect>()({
  id: true,
  name: true,
  email: true,
  company: true,
  subject: true,
  message: true,
  sourcePage: true,
  status: true,
  createdAt: true,
  updatedAt: true,
});

export type ContactMessageRecord = Prisma.ContactMessageGetPayload<{
  select: typeof contactMessageSelect;
}>;

export type CreateContactMessageInput = {
  name: string;
  email: string;
  company?: string | null;
  subject?: string | null;
  message: string;
  sourcePage?: string | null;
  ipHash?: string | null;
  userAgent?: string | null;
};

export async function createContactMessage(
  input: CreateContactMessageInput,
): Promise<ContactMessageRecord> {
  return prisma.contactMessage.create({
    data: {
      name: input.name.trim(),
      email: input.email.trim().toLowerCase(),
      company: input.company,
      subject: input.subject,
      message: input.message.trim(),
      sourcePage: input.sourcePage,
      ipHash: input.ipHash,
      userAgent: input.userAgent,
    },
    select: contactMessageSelect,
  });
}
