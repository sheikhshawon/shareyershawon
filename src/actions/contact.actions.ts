"use server";

import { createContactMessage } from "@/lib/repositories/contact.repository";
import { checkRateLimit } from "@/lib/rate-limit";
import { contactFormSchema } from "@/lib/validations/contact.validation";

type ContactActionState = {
  success: boolean;
  message: string;
  fieldErrors?: Partial<Record<keyof typeof contactFormSchema.shape, string[]>>;
};

function formDataToObject(formData: FormData) {
  return Object.fromEntries(formData.entries());
}

export async function submitContactAction(
  formData: FormData,
): Promise<ContactActionState> {
  const parsed = contactFormSchema.safeParse(formDataToObject(formData));

  if (!parsed.success) {
    return {
      success: false,
      message: "Please check the form and try again.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const rateLimit = await checkRateLimit({
    key: `contact:${parsed.data.email}`,
    limit: 5,
    windowMs: 60 * 60 * 1000,
  });

  if (!rateLimit.allowed) {
    return {
      success: false,
      message: "Too many attempts. Please try again later.",
    };
  }

  try {
    await createContactMessage(parsed.data);

    return {
      success: true,
      message: "Your message has been sent.",
    };
  } catch (error) {
    console.error("Failed to create contact message", error);

    return {
      success: false,
      message: "Something went wrong. Please try again later.",
    };
  }
}
