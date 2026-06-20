import { Plus } from "lucide-react";

import { ServicesSectionHeading } from "@/components/services/services-section-heading";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import type { ServiceDetailPageContent } from "@/content/types";

export function ServiceFaq({ detail }: { detail: ServiceDetailPageContent }) {
  return (
    <Section spacing="lg" tone="surface" className="py-24 sm:py-32 lg:py-44">
      <Container size="xl">
        <ServicesSectionHeading
          eyebrow="Frequently asked questions"
          title="A few useful answers before we talk."
          description="Every project has its own constraints. These answers cover the questions that commonly come up at the beginning."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-[0.55fr_1.45fr]">
          <div className="bg-surface-elevated h-fit rounded-[1.75rem] p-8 sm:p-10">
            <p className="text-3xl leading-tight font-light">
              Still deciding what the project needs?
            </p>
            <p className="text-muted-foreground mt-5 leading-7">
              That is a good reason to start with a short conversation, not a
              reason to guess at a solution.
            </p>
          </div>

          <div className="bg-card rounded-[1.75rem] px-6 sm:px-9">
            {detail.faqs.map((faq) => (
              <details
                key={faq.question}
                className="group border-border border-b"
              >
                <summary className="focus-visible:ring-ring/30 flex cursor-pointer list-none items-center justify-between gap-6 py-7 font-medium outline-none focus-visible:ring-3 [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <Plus
                    className="size-4 shrink-0 transition-transform group-open:rotate-45"
                    aria-hidden="true"
                  />
                </summary>
                <p className="text-muted-foreground max-w-3xl pb-7 leading-7">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
