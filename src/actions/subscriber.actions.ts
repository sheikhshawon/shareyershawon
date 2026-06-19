"use server";

import {
  createSubscriber,
  getActiveSubscriberByEmail,
} from "@/lib/repositories/subscriber.repository";
import { checkRateLimit } from "@/lib/rate-limit";
import { subscriberFormSchema } from "@/lib/validations/subscriber.validation";

type SubscriberActionState = {
  success: boolean;
  message: string;
  fieldErrors?: Partial<
    Record<keyof typeof subscriberFormSchema.shape, string[]>
  >;
};

function formDataToObject(formData: FormData) {
  return Object.fromEntries(formData.entries());
}

export async function subscribeAction(
  formData: FormData,
): Promise<SubscriberActionState> {
  const parsed = subscriberFormSchema.safeParse(formDataToObject(formData));

  if (!parsed.success) {
    return {
      success: false,
      message: "Please enter a valid email address.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const rateLimit = await checkRateLimit({
    key: `subscriber:${parsed.data.email}`,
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
    const existingSubscriber = await getActiveSubscriberByEmail(
      parsed.data.email,
    );

    if (existingSubscriber) {
      return {
        success: false,
        message: "This email is already subscribed.",
      };
    }

    await createSubscriber(parsed.data);

    return {
      success: true,
      message: "You are subscribed.",
    };
  } catch (error) {
    console.error("Failed to create subscriber", error);

    return {
      success: false,
      message: "Something went wrong. Please try again later.",
    };
  }
}
