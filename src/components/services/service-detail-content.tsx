import { AlertCircle, ArrowDownRight, Wrench } from "lucide-react";

import { ServicesSectionHeading } from "@/components/services/services-section-heading";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import type { ServiceContent, ServiceDetailPageContent } from "@/content/types";

export function ServiceDetailContent({
  service,
  detail,
}: {
  service: ServiceContent;
  detail: ServiceDetailPageContent;
}) {
  return (
    <>
      <Section spacing="lg" tone="surface" className="py-24 sm:py-32 lg:py-44">
        <Container size="xl">
          <ServicesSectionHeading
            eyebrow="The problem"
            title="When the website creates friction instead of confidence."
            description={`The right ${service.title.toLowerCase()} engagement starts by identifying what is limiting the customer experience or the business behind it.`}
          />

          <div className="mt-16 grid gap-5 md:grid-cols-2">
            {detail.problems.map((problem, index) => (
              <Card
                key={problem}
                className="bg-surface-elevated flex min-h-64 flex-col justify-between border-0 p-8 shadow-none sm:p-9"
              >
                <div className="flex items-start justify-between">
                  <AlertCircle
                    className="size-6"
                    strokeWidth={1.4}
                    aria-hidden="true"
                  />
                  <span className="text-muted-foreground text-xs">
                    0{index + 1}
                  </span>
                </div>
                <p className="mt-16 max-w-xl text-xl leading-8 font-medium sm:text-2xl">
                  {problem}
                </p>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      <Section spacing="lg" className="py-24 sm:py-32 lg:py-44">
        <Container size="xl">
          <ServicesSectionHeading
            eyebrow="What I do"
            title={service.detail.title}
            description={service.detail.description[0]}
          />

          <div className="border-border mt-16 grid border-t md:grid-cols-2">
            {detail.includedDetails.map((item, index) => (
              <article
                key={item.title}
                className={`border-border py-9 md:px-10 lg:min-h-80 lg:py-10 ${
                  index > 0 ? "border-t" : ""
                } ${index % 2 === 1 ? "md:border-l" : ""} ${
                  index >= 2 ? "md:border-t" : "md:border-t-0"
                } ${index === 0 || index === 2 ? "md:pl-0" : ""}`}
              >
                <div className="flex items-start justify-between">
                  <span className="text-muted-foreground text-xs font-semibold tracking-[0.2em]">
                    0{index + 1}
                  </span>
                  <ArrowDownRight className="size-5" aria-hidden="true" />
                </div>
                <h3 className="mt-20 text-2xl font-medium sm:text-3xl">
                  {item.title}
                </h3>
                <p className="text-muted-foreground mt-4 max-w-lg leading-7">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}

export function ServiceTools({
  service,
  detail,
}: {
  service: ServiceContent;
  detail: ServiceDetailPageContent;
}) {
  return (
    <Section spacing="lg" className="py-24 sm:py-32 lg:py-40">
      <Container size="xl">
        <div className="bg-surface-elevated grid gap-12 rounded-[2rem] p-8 sm:p-12 lg:grid-cols-[0.75fr_1.25fr] lg:items-end lg:p-14">
          <div>
            <Wrench className="size-8" strokeWidth={1.4} aria-hidden="true" />
            <p className="text-muted-foreground mt-16 text-xs font-semibold tracking-[0.2em] uppercase">
              Tools & technologies
            </p>
            <h2 className="mt-5 text-3xl leading-tight font-light sm:text-4xl">
              Selected for the work, not for the buzzword list.
            </h2>
          </div>
          <div>
            <p className="text-muted-foreground mb-8 max-w-xl leading-7">
              The exact stack depends on your requirements. For {service.title},
              these are the tools and platforms I work with most often.
            </p>
            <ul
              className="flex flex-wrap gap-3"
              aria-label="Tools and technologies"
            >
              {detail.tools.map((tool) => (
                <li key={tool}>
                  <Badge className="rounded-full px-4 py-2 text-sm">
                    {tool}
                  </Badge>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </Section>
  );
}
