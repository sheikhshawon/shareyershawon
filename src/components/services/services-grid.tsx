import { ArrowUpRight, Code2, Gauge, Globe2 } from "lucide-react";
import Link from "next/link";

import { ServiceCard } from "@/components/services/service-card";
import { ServicesSectionHeading } from "@/components/services/services-section-heading";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { servicesContent } from "@/content/services";

export function ServicesGrid() {
  return (
    <Section spacing="lg" tone="surface" className="py-24 sm:py-32 lg:py-44">
      <Container size="xl">
        <ServicesSectionHeading
          eyebrow="Services overview"
          title="Focused services for building, improving, and growing online."
          description="Choose the service that fits where your business is today. Every engagement is tailored around the result—not a fixed package of busywork."
        />

        <div className="mt-16 grid gap-5 lg:grid-cols-2">
          {servicesContent.map((service, index) => (
            <div
              key={service.slug}
              className={index === 1 || index === 4 ? "lg:translate-y-10" : ""}
            >
              <ServiceCard service={service} />
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

const featuredOutcomes = [
  {
    icon: Globe2,
    label: "Establish trust",
    title: "Launch a credible business presence",
    description:
      "Clarify what you offer, build confidence quickly, and give qualified visitors a direct next step.",
    href: "/services/business-website-development",
    services: ["Business websites", "WordPress"],
  },
  {
    icon: Gauge,
    label: "Improve performance",
    title: "Make an existing website work harder",
    description:
      "Address speed, usability, technical SEO, and conversion friction based on the impact they have on your business.",
    href: "/services/website-optimization",
    services: ["Optimization", "Conversion paths"],
  },
  {
    icon: Code2,
    label: "Build beyond templates",
    title: "Ship a tailored digital experience",
    description:
      "Create custom functionality or a modern Next.js frontend when the project needs more control and room to scale.",
    href: "/services/custom-website-development",
    services: ["Custom development", "Next.js"],
  },
] as const;

export function FeaturedServices() {
  return (
    <Section spacing="lg" className="py-24 sm:py-32 lg:py-44">
      <Container size="xl">
        <ServicesSectionHeading
          eyebrow="Main outcomes"
          title="Start with the business problem, then choose the build."
          description="A useful website is not defined by its platform. It is defined by what it helps your customer understand and do."
        />

        <div className="mt-16 grid gap-5 lg:grid-cols-3">
          {featuredOutcomes.map((outcome, index) => (
            <Card
              key={outcome.title}
              className={`group flex min-h-[31rem] flex-col border-0 p-8 shadow-none sm:p-10 ${
                index === 1 ? "bg-card lg:mt-14" : "bg-surface-elevated"
              }`}
            >
              <div className="flex items-start justify-between">
                <span className="bg-background flex size-12 items-center justify-center rounded-full">
                  <outcome.icon
                    className="size-5"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </span>
                <span className="text-muted-foreground text-xs">
                  0{index + 1}
                </span>
              </div>
              <div className="mt-auto pt-20">
                <p className="text-muted-foreground text-xs font-semibold tracking-[0.16em] uppercase">
                  {outcome.label}
                </p>
                <h3 className="mt-5 text-3xl leading-tight font-light">
                  {outcome.title}
                </h3>
                <p className="text-muted-foreground mt-5 leading-7">
                  {outcome.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {outcome.services.map((service) => (
                    <Badge key={service}>{service}</Badge>
                  ))}
                </div>
                <Link
                  href={outcome.href}
                  className="focus-visible:ring-ring/30 mt-7 inline-flex items-center gap-2 text-sm font-semibold outline-none focus-visible:ring-3"
                >
                  Explore the service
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
