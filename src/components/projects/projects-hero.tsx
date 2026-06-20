import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
} from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

const projectValues = [
  "Business-focused structure",
  "Responsive, clean execution",
  "Clear conversion paths",
];

export function ProjectsHero() {
  return (
    <Section
      spacing="lg"
      className="relative isolate overflow-hidden py-14 sm:py-20 lg:py-28"
      aria-labelledby="projects-page-title"
    >
      <div
        aria-hidden="true"
        className="bg-surface-elevated absolute -top-44 right-[-13rem] -z-10 size-[40rem] rounded-full opacity-75 blur-3xl"
      />
      <Container size="xl">
        <div className="grid items-end gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <div>
            <p className="text-muted-foreground mb-7 text-xs font-semibold tracking-[0.22em] uppercase">
              Selected work · Websites built with purpose
            </p>
            <h1
              id="projects-page-title"
              className="max-w-6xl text-[clamp(3.6rem,7.6vw,8rem)] leading-[0.94] font-light tracking-[-0.055em] text-balance"
            >
              Selected Projects & Website Work
            </h1>
          </div>

          <div className="lg:pb-2">
            <p className="text-muted-foreground max-w-xl text-lg leading-8">
              A collection of websites, business platforms, and digital
              experiences built to help brands improve trust, performance, and
              online growth.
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
                <Link href="/services">
                  View Services
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-5 lg:mt-24 lg:grid-cols-[1.2fr_0.8fr]">
          <Card className="bg-surface-elevated relative min-h-96 overflow-hidden border-0 p-8 shadow-none sm:p-10">
            <div
              aria-hidden="true"
              className="bg-proof/80 absolute top-12 -right-24 size-64 rounded-full"
            />
            <div
              aria-hidden="true"
              className="bg-background/70 absolute -bottom-24 left-1/4 size-72 rounded-full"
            />
            <div className="relative flex h-full min-h-80 flex-col justify-between">
              <BriefcaseBusiness
                className="size-9"
                strokeWidth={1.4}
                aria-hidden="true"
              />
              <div className="max-w-xl">
                <p className="text-3xl leading-tight font-light sm:text-4xl">
                  Work that connects clean design to a real business job.
                </p>
                <p className="text-muted-foreground mt-5 max-w-lg leading-7">
                  Each project begins with what users need to understand and
                  what the business needs them to do next.
                </p>
              </div>
            </div>
          </Card>

          <Card className="bg-card flex min-h-96 flex-col justify-between border-0 p-8 shadow-none sm:p-10">
            <p className="text-muted-foreground text-xs font-semibold tracking-[0.18em] uppercase">
              What the work prioritizes
            </p>
            <ul className="mt-16" aria-label="Project priorities">
              {projectValues.map((value) => (
                <li
                  key={value}
                  className="border-border flex items-center gap-3 border-t py-5 text-lg font-medium"
                >
                  <Check className="size-4" aria-hidden="true" />
                  {value}
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </Container>
    </Section>
  );
}
