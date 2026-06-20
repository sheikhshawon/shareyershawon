import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

export function ProjectsCta() {
  return (
    <Section
      spacing="lg"
      tone="brand"
      className="relative overflow-hidden py-24 sm:py-32 lg:py-44"
    >
      <div
        aria-hidden="true"
        className="absolute -right-48 -bottom-72 size-[40rem] rounded-full border border-white/10"
      />
      <Container size="xl" className="relative">
        <div className="max-w-5xl">
          <p className="text-brand-foreground/65 text-xs font-semibold tracking-[0.22em] uppercase">
            Your project could be next
          </p>
          <h2 className="mt-6 text-[clamp(3.2rem,7vw,7rem)] leading-[0.98] font-light tracking-[-0.05em] text-balance">
            Let’s build work that earns attention—and deserves trust.
          </h2>
          <p className="text-brand-foreground/70 mt-8 max-w-2xl text-lg leading-8">
            Share the business goal, the current limitation, or the idea you
            want to bring online. We can start by defining the right next step.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button
              asChild
              size="lg"
              variant="secondary"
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
              className="h-13 rounded-full border-white/25 bg-transparent px-6 text-white hover:bg-white/10 hover:text-white"
            >
              <Link href="/services">
                View Services
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
