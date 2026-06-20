import { CheckCircle2 } from "lucide-react";

import { ServicesSectionHeading } from "@/components/services/services-section-heading";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import type { ServiceContent, ServiceDetailPageContent } from "@/content/types";

export function ServiceBenefits({
  service,
  detail,
}: {
  service: ServiceContent;
  detail: ServiceDetailPageContent;
}) {
  return (
    <Section spacing="lg" tone="surface" className="py-24 sm:py-32 lg:py-44">
      <Container size="xl">
        <ServicesSectionHeading
          eyebrow="Key benefits"
          title="What better execution should change for the business."
          description={`${service.title} should create practical value across trust, performance, user experience, and the path toward conversion.`}
        />

        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {detail.benefits.map((benefit, index) => (
            <Card
              key={benefit.title}
              className={`flex min-h-80 flex-col border-0 p-8 shadow-none sm:p-9 ${
                index === 1 || index === 3 ? "bg-card" : "bg-surface-elevated"
              }`}
            >
              <div className="flex items-start justify-between">
                <CheckCircle2
                  className="size-6"
                  strokeWidth={1.4}
                  aria-hidden="true"
                />
                <span className="text-muted-foreground text-xs">
                  0{index + 1}
                </span>
              </div>
              <div className="mt-auto pt-20">
                <h3 className="text-2xl font-medium">{benefit.title}</h3>
                <p className="text-muted-foreground mt-4 leading-7">
                  {benefit.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}
