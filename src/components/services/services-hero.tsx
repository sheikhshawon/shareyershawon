import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Gauge,
  PanelsTopLeft,
} from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

const serviceSignals = [
  "Fast & responsive",
  "Conversion-focused",
  "Built for real business goals",
];

export function ServicesHero() {
  return (
    <Section
      spacing="lg"
      className="relative isolate overflow-hidden py-14 sm:py-20 lg:py-28"
      aria-labelledby="services-page-title"
    >
      <div
        aria-hidden="true"
        className="bg-surface-elevated absolute -top-44 right-[-13rem] -z-10 size-[40rem] rounded-full opacity-75 blur-3xl"
      />
      <Container size="xl">
        <div className="grid items-end gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <div>
            <p className="text-muted-foreground mb-7 text-xs font-semibold tracking-[0.22em] uppercase">
              Services · 4+ years of practical experience
            </p>
            <h1
              id="services-page-title"
              className="max-w-6xl text-[clamp(3.5rem,7.3vw,7.65rem)] leading-[0.95] font-light tracking-[-0.055em] text-balance"
            >
              Web Development Services Built for Business Growth
            </h1>
          </div>

          <div className="lg:pb-2">
            <p className="text-muted-foreground max-w-xl text-lg leading-8">
              I help businesses, creators, and growing brands build professional
              websites that are fast, clean, responsive, and designed to convert
              visitors into customers.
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

        <div className="mt-16 grid gap-5 lg:mt-24 lg:grid-cols-[1.2fr_0.8fr]">
          <Card className="bg-surface-elevated grid min-h-80 gap-10 border-0 p-8 shadow-none sm:grid-cols-[1fr_auto] sm:p-10">
            <div className="flex flex-col justify-between">
              <Code2 className="size-9" strokeWidth={1.4} aria-hidden="true" />
              <div className="mt-20 max-w-xl">
                <p className="text-3xl leading-tight font-light sm:text-4xl">
                  The right platform, structure, and experience for the job.
                </p>
                <p className="text-muted-foreground mt-5 max-w-lg leading-7">
                  No forced template and no unnecessary technology—just a clear
                  solution built around what your business needs next.
                </p>
              </div>
            </div>
            <div className="flex gap-3 sm:flex-col sm:justify-between">
              {[PanelsTopLeft, Gauge, ArrowUpRight].map((Icon, index) => (
                <span
                  key={index}
                  className="bg-background flex size-12 items-center justify-center rounded-full"
                >
                  <Icon
                    className="size-5"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </span>
              ))}
            </div>
          </Card>

          <Card className="bg-card flex min-h-80 flex-col justify-between border-0 p-8 shadow-none sm:p-10">
            <p className="text-muted-foreground text-xs font-semibold tracking-[0.18em] uppercase">
              What every project gets
            </p>
            <ul className="mt-16" aria-label="Project qualities">
              {serviceSignals.map((signal) => (
                <li
                  key={signal}
                  className="border-border flex items-center gap-3 border-t py-5 text-lg font-medium"
                >
                  <Check className="size-4" aria-hidden="true" />
                  {signal}
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </Container>
    </Section>
  );
}
