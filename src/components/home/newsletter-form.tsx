"use client";

import { ArrowRight } from "lucide-react";
import { useActionState } from "react";

import { subscribeAction } from "@/actions/subscriber.actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type NewsletterState = Awaited<ReturnType<typeof subscribeAction>>;

const initialState: NewsletterState = {
  success: false,
  message: "",
};

export function NewsletterForm() {
  const [state, formAction, isPending] = useActionState(
    async (_previousState: NewsletterState, formData: FormData) =>
      subscribeAction(formData),
    initialState,
  );

  return (
    <form action={formAction} className="w-full max-w-xl" noValidate>
      <input type="hidden" name="source" value="homepage-newsletter" />
      <div className="border-border bg-background flex flex-col gap-2 rounded-[1.5rem] border p-2 shadow-sm sm:flex-row">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <Input
          id="newsletter-email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="Email address"
          required
          aria-describedby="newsletter-message"
          aria-invalid={state.fieldErrors?.email ? true : undefined}
          className="h-12 flex-1 border-transparent bg-transparent px-4 shadow-none focus-visible:border-transparent focus-visible:ring-0"
        />
        <Button
          type="submit"
          variant="premium"
          size="lg"
          disabled={isPending}
          className="h-12 rounded-2xl px-6"
        >
          {isPending ? "Subscribing…" : "Subscribe"}
          <ArrowRight aria-hidden="true" />
        </Button>
      </div>
      <p
        id="newsletter-message"
        aria-live="polite"
        className={`mt-3 min-h-5 text-sm ${
          state.success ? "text-foreground" : "text-muted-foreground"
        }`}
      >
        {state.message || "No noise. Just useful ideas, once a week."}
      </p>
    </form>
  );
}
