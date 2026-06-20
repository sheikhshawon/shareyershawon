import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { ServicesSectionHeading } from "@/components/services/services-section-heading";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { servicesContent } from "@/content/services";
import type { ServiceDetailPageContent } from "@/content/types";

export function RelatedServices({
  detail,
}: {
  detail: ServiceDetailPageContent;
}) {
  const relatedServices = detail.relatedSlugs
    .map((slug) => servicesContent.find((service) => service.slug === slug))
    .filter((service) => service !== undefined);

  return (
    <Section spacing="lg" className="py-24 sm:py-32 lg:py-44">
      <Container size="xl">
        <ServicesSectionHeading
          eyebrow="Related services"
          title="Other ways to strengthen the digital foundation."
          description="The right engagement depends on where the current limitation sits—in the platform, the experience, the performance, or the structure."
        />

        <div className="mt-16 grid gap-5 lg:grid-cols-3">
          {relatedServices.map((service, index) => (
            <Card
              key={service.slug}
              className={`group flex min-h-96 flex-col border-0 p-8 shadow-none sm:p-9 ${
                index === 1 ? "bg-card lg:mt-12" : "bg-surface-elevated"
              }`}
            >
              <div className="flex items-start justify-between">
                <span className="text-muted-foreground text-xs font-semibold tracking-[0.2em]">
                  {service.number}
                </span>
                <ArrowUpRight className="size-5" aria-hidden="true" />
              </div>
              <div className="mt-auto pt-20">
                <h3 className="text-2xl leading-tight font-medium">
                  {service.title}
                </h3>
                <p className="text-muted-foreground mt-4 leading-7">
                  {service.summary}
                </p>
                <Link
                  href={service.href}
                  className="focus-visible:ring-ring/30 mt-7 inline-flex items-center gap-2 text-sm font-semibold outline-none focus-visible:ring-3"
                >
                  Learn More
                  <ArrowUpRight
                    className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}
