import { z } from "zod";

export const subscriberFormSchema = z.object({
  email: z
    .string()
    .trim()
    .email("Enter a valid email address.")
    .max(254, "Email must be 254 characters or less.")
    .transform((value) => value.toLowerCase()),
  name: z
    .string()
    .trim()
    .max(120, "Name must be 120 characters or less.")
    .optional()
    .transform((value) => value || undefined),
  source: z
    .string()
    .trim()
    .max(120, "Source must be 120 characters or less.")
    .optional()
    .transform((value) => value || undefined),
});

export type SubscriberFormInput = z.infer<typeof subscriberFormSchema>;
