import { ArrowRight, ArrowUpRight, Check, Code2 } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import type { ServiceContent, ServiceDetailPageContent } from "@/content/types";

export function ServiceDetailHero({
  service,
  detail,
}: {
  service: ServiceContent;
  detail: ServiceDetailPageContent;
}) {
  return (
    <Section
      spacing="lg"
      className="relative isolate overflow-hidden py-14 sm:py-20 lg:py-28"
      aria-labelledby="service-detail-title"
    >
      <div
        aria-hidden="true"
        className="bg-surface-elevated absolute -top-44 right-[-13rem] -z-10 size-[40rem] rounded-full opacity-75 blur-3xl"
      />
      <Container size="xl">
        <div className="grid items-end gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <div>
            <div className="mb-7 flex flex-wrap items-center gap-3">
              <Badge variant="brand">{detail.label}</Badge>
              <span className="text-muted-foreground text-xs font-semibold tracking-[0.18em] uppercase">
                Service {service.number} · 4+ years experience
              </span>
            </div>
            <h1
              id="service-detail-title"
              className="max-w-6xl text-[clamp(3.45rem,7.1vw,7.45rem)] leading-[0.95] font-light tracking-[-0.055em] text-balance"
            >
              {detail.heroHeadline}
            </h1>
          </div>

          <div className="lg:pb-2">
            <p className="text-muted-foreground max-w-xl text-lg leading-8">
              {detail.heroDescription}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                asChild
                size="lg"
                variant="premium"
                className="h-13 rounded-full px-6"
              >
                <Link href="/contact">
                  Start a Project
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-13 rounded-full bg-transparent px-6"
              >
                <Link href="/projects">
                  View Projects
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-5 lg:mt-24 lg:grid-cols-[0.72fr_1.28fr]">
          <Card className="bg-card flex min-h-80 flex-col justify-between border-0 p-8 shadow-none sm:p-10">
            <Code2 className="size-9" strokeWidth={1.4} aria-hidden="true" />
            <div className="mt-20">
              <p className="text-5xl font-light tracking-tight">4+</p>
              <p className="text-muted-foreground mt-2 max-w-xs text-sm leading-6">
                years building and improving websites across business,
                publishing, education, and commerce.
              </p>
            </div>
          </Card>

          <Card className="bg-surface-elevated border-0 p-8 shadow-none sm:p-10">
            <p className="text-muted-foreground text-xs font-semibold tracking-[0.18em] uppercase">
              Core delivery
            </p>
            <ul
              className="mt-10 grid gap-x-8 sm:grid-cols-2"
              aria-label="Core delivery"
            >
              {service.detail.included.map((item) => (
                <li
                  key={item}
                  className="border-border flex items-center gap-3 border-t py-5 text-sm font-medium"
                >
                  <Check className="size-4" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </Container>
    </Section>
  );
}
