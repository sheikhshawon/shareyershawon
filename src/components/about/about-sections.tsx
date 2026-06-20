import {
  ArrowRight,
  ArrowUpRight,
  Blocks,
  BriefcaseBusiness,
  Check,
  Code2,
  Gauge,
  Globe2,
  HeartHandshake,
  MessageCircleMore,
  PanelsTopLeft,
  Rocket,
  ShoppingBag,
  Sparkles,
  Target,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { aboutContent } from "@/content/about";
import { heroContent } from "@/content/hero";

function AboutSectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <header className="grid gap-7 lg:grid-cols-[minmax(0,1.2fr)_minmax(18rem,0.55fr)] lg:items-end">
      <div>
        <p className="text-muted-foreground mb-5 text-xs font-semibold tracking-[0.22em] uppercase">
          {eyebrow}
        </p>
        <h2 className="text-[clamp(2.65rem,5.6vw,5.4rem)] leading-[1.02] font-light tracking-[-0.045em] text-balance">
          {title}
        </h2>
      </div>
      {description ? (
        <p className="text-muted-foreground max-w-md text-base leading-7 lg:pb-2">
          {description}
        </p>
      ) : null}
    </header>
  );
}

export function AboutPageHero() {
  return (
    <Section
      spacing="lg"
      className="relative isolate overflow-hidden py-14 sm:py-20 lg:py-28"
      aria-labelledby="about-page-title"
    >
      <div
        aria-hidden="true"
        className="bg-surface-elevated absolute -top-52 right-[-12rem] -z-10 size-[40rem] rounded-full opacity-75 blur-3xl"
      />
      <Container size="xl">
        <div className="grid items-center gap-12 lg:grid-cols-[1.12fr_0.88fr] lg:gap-16">
          <div>
            <p className="text-muted-foreground mb-7 text-xs font-semibold tracking-[0.22em] uppercase">
              {aboutContent.eyebrow} · Web Developer · Founder
            </p>
            <h1
              id="about-page-title"
              className="max-w-5xl text-[clamp(3.5rem,7.4vw,7.7rem)] leading-[0.95] font-light tracking-[-0.055em] text-balance"
            >
              I build websites people trust and businesses can grow with.
            </h1>
            <p className="text-muted-foreground mt-9 max-w-2xl text-lg leading-8">
              Web Developer and Founder/CEO of Enif IT Services Ltd., combining
              business thinking with careful design and dependable development.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button
                asChild
                size="lg"
                variant="premium"
                className="h-13 rounded-full px-6"
              >
                <Link href={aboutContent.actions[0].href}>
                  {aboutContent.actions[0].label}
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-13 rounded-full bg-transparent px-6"
              >
                <Link href={aboutContent.actions[1].href}>
                  {aboutContent.actions[1].label}
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="relative min-h-[31rem] overflow-hidden rounded-[2rem] bg-[linear-gradient(145deg,var(--surface-elevated),var(--proof))] shadow-lg sm:min-h-[39rem]">
            <Image
              src={heroContent.image.src}
              alt="Shareyer Shawon, web developer and founder of Enif IT Services Ltd."
              fill
              priority
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="object-contain object-bottom"
            />
            <div
              aria-hidden="true"
              className="from-background/75 absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t to-transparent"
            />
            <Card className="absolute top-6 right-6 max-w-48 border-white/30 bg-white/55 p-5 backdrop-blur-xl sm:top-8 sm:right-8">
              <BriefcaseBusiness
                className="size-5"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <p className="mt-8 text-sm font-semibold">Founder & CEO</p>
              <p className="text-muted-foreground mt-1 text-xs leading-5">
                Enif IT Services Ltd.
              </p>
            </Card>
            <dl className="absolute right-6 bottom-6 left-6 grid grid-cols-2 rounded-[1.5rem] border border-white/30 bg-white/50 backdrop-blur-xl sm:right-8 sm:bottom-8 sm:left-8">
              {aboutContent.stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className={`p-5 ${index > 0 ? "border-l border-white/40" : ""}`}
                >
                  <dd className="text-3xl font-light">{stat.value}</dd>
                  <dt className="text-muted-foreground mt-1 text-xs">
                    {stat.label}
                  </dt>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Container>
    </Section>
  );
}

export function PersonalIntroduction() {
  return (
    <Section spacing="lg" className="py-24 sm:py-32 lg:py-44">
      <Container size="xl">
        <AboutSectionHeading
          eyebrow="The person behind the work"
          title="Technical depth, grounded in business reality."
          description="The best digital work starts by understanding what the business needs to communicate, prove, and achieve."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-[0.76fr_1.24fr]">
          <Card className="bg-surface-elevated flex min-h-80 flex-col justify-between border-0 p-8 shadow-none sm:p-10">
            <Sparkles className="size-9" strokeWidth={1.4} aria-hidden="true" />
            <div className="mt-20">
              <p className="text-muted-foreground text-xs font-semibold tracking-[0.18em] uppercase">
                Based in Dhaka · Working globally
              </p>
              <p className="mt-5 text-3xl leading-tight font-light">
                Personal attention with a professional delivery process.
              </p>
            </div>
          </Card>

          <Card className="bg-card border-0 p-8 shadow-none sm:p-12 lg:p-14">
            <p className="max-w-3xl text-2xl leading-10 font-light sm:text-3xl sm:leading-12">
              {aboutContent.description[0]}
            </p>
            <p className="text-muted-foreground mt-8 max-w-3xl text-base leading-8">
              {aboutContent.description[1]}
            </p>
            <div className="border-border mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t pt-7">
              {["Clear strategy", "Useful design", "Clean execution"].map(
                (value) => (
                  <span
                    key={value}
                    className="flex items-center gap-2 text-sm font-medium"
                  >
                    <Check className="size-4" aria-hidden="true" />
                    {value}
                  </span>
                ),
              )}
            </div>
          </Card>
        </div>
      </Container>
    </Section>
  );
}

export function ExperienceJourney() {
  return (
    <Section spacing="lg" tone="surface" className="py-24 sm:py-32 lg:py-44">
      <Container size="xl">
        <AboutSectionHeading
          eyebrow="Experience & journey"
          title="Four-plus years of learning by building."
          description="Each role added a new layer—from hands-on development and team leadership to building a company around dependable digital work."
        />

        <ol className="border-border mt-16 border-t">
          {aboutContent.experience.map((item, index) => (
            <li
              key={`${item.role}-${item.organization}`}
              className="border-border grid gap-5 border-b py-8 md:grid-cols-[5rem_1fr_1fr_auto] md:items-center md:gap-8 lg:py-10"
            >
              <span className="text-muted-foreground text-xs font-semibold tracking-[0.2em]">
                0{index + 1}
              </span>
              <h3 className="text-xl font-medium sm:text-2xl">{item.role}</h3>
              <p className="text-muted-foreground text-base">
                {item.organization}
              </p>
              <p className="text-muted-foreground text-sm md:text-right">
                {item.period}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-8 flex items-center gap-3 text-sm">
          <span className="bg-foreground size-2 rounded-full" />
          <span className="font-medium">Still learning. Still building.</span>
        </div>
      </Container>
    </Section>
  );
}

const skillDetails = [
  {
    icon: PanelsTopLeft,
    description:
      "Flexible, manageable websites with custom themes, structured content, and dependable functionality.",
  },
  {
    icon: ShoppingBag,
    description:
      "Shopify storefronts shaped around product discovery, buyer confidence, and smoother conversion paths.",
  },
  {
    icon: Code2,
    description:
      "Purpose-built websites and features when an off-the-shelf solution cannot serve the business properly.",
  },
  {
    icon: Globe2,
    description:
      "Clear, credible business websites designed to explain value and help the right visitors take action.",
  },
  {
    icon: Gauge,
    description:
      "Focused improvements to performance, usability, SEO foundations, and conversion-critical journeys.",
  },
  {
    icon: Blocks,
    description:
      "Responsive interfaces built with Next.js and modern frontend patterns for speed, clarity, and maintainability.",
  },
];

export function SkillsExpertise() {
  return (
    <Section spacing="lg" className="py-24 sm:py-32 lg:py-44">
      <Container size="xl">
        <AboutSectionHeading
          eyebrow="Skills & expertise"
          title="A practical toolkit for modern business websites."
          description="Platform knowledge matters. Knowing when and how to use it matters more."
        />

        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {aboutContent.skills.map((skill, index) => {
            const Icon = skillDetails[index].icon;

            return (
              <Card
                key={skill.name}
                className="bg-surface-elevated flex min-h-80 flex-col border-0 p-8 shadow-none sm:p-9"
              >
                <div className="flex items-start justify-between">
                  <span className="bg-background flex size-12 items-center justify-center rounded-full">
                    <Icon
                      className="size-5"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="text-muted-foreground text-xs font-semibold tracking-[0.16em]">
                    {skill.level}%
                  </span>
                </div>
                <div className="mt-auto pt-16">
                  <h3 className="text-2xl leading-tight font-medium">
                    {skill.name}
                  </h3>
                  <p className="text-muted-foreground mt-4 leading-7">
                    {skillDetails[index].description}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}

const reasons = [
  {
    icon: Target,
    title: "Business-first thinking",
    description:
      "Decisions connect back to your audience, offer, and the result the website needs to create.",
  },
  {
    icon: MessageCircleMore,
    title: "Clear communication",
    description:
      "You get direct explanations, visible progress, and a collaborative process without unnecessary mystery.",
  },
  {
    icon: HeartHandshake,
    title: "Ownership & care",
    description:
      "I treat the details as part of the outcome—from responsive behavior to the experience after launch.",
  },
  {
    icon: Rocket,
    title: "Built for what’s next",
    description:
      "The final website is structured to remain useful, maintainable, and ready for your next stage of growth.",
  },
];

export function WhyWorkWithMe() {
  return (
    <Section spacing="lg" tone="surface" className="py-24 sm:py-32 lg:py-44">
      <Container size="xl">
        <AboutSectionHeading
          eyebrow="Why work with me"
          title="A partner who sees both the website and the business behind it."
          description="Strong work is not only about how the page looks. It is also about how clearly the process runs and how confidently the result performs."
        />

        <div className="border-border mt-16 grid border-t md:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason, index) => (
            <article
              key={reason.title}
              className={`border-border py-9 md:px-8 lg:min-h-96 lg:py-10 ${
                index > 0 ? "border-t md:border-t-0 md:border-l" : ""
              } ${
                index === 2
                  ? "md:border-t md:border-l-0 lg:border-t-0 lg:border-l"
                  : ""
              } ${index === 0 ? "md:pl-0" : ""}`}
            >
              <reason.icon
                className="size-8"
                strokeWidth={1.4}
                aria-hidden="true"
              />
              <h3 className="mt-20 text-2xl font-medium">{reason.title}</h3>
              <p className="text-muted-foreground mt-4 leading-7">
                {reason.description}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export function PersonalMission() {
  return (
    <Section spacing="lg" className="py-24 sm:py-32 lg:py-44">
      <Container size="xl">
        <div className="bg-surface-elevated grid overflow-hidden rounded-[2rem] lg:grid-cols-[0.72fr_1.28fr]">
          <div className="flex min-h-80 flex-col justify-between p-8 sm:p-12 lg:p-14">
            <div>
              <Badge variant="brand">Personal mission</Badge>
              <h2 className="mt-6 text-3xl leading-tight font-light sm:text-4xl">
                Building a more dependable digital future.
              </h2>
            </div>
            <div className="mt-24">
              <p className="text-muted-foreground text-sm leading-7">
                Through my own work and Enif IT Services Ltd., I want to make
                high-quality digital execution feel clearer, more dependable,
                and more accessible to ambitious businesses.
              </p>
            </div>
          </div>
          <div className="bg-card flex min-h-[30rem] items-end p-8 sm:p-12 lg:p-14">
            <blockquote className="max-w-4xl text-[clamp(2.4rem,5vw,5rem)] leading-[1.06] font-light tracking-[-0.04em] text-balance">
              “Technology should make an ambitious idea easier to trust, use,
              and grow.”
            </blockquote>
          </div>
        </div>
      </Container>
    </Section>
  );
}

export function AboutCallToAction() {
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
            Ready when you are
          </p>
          <h2 className="mt-6 text-[clamp(3.2rem,7vw,7rem)] leading-[0.98] font-light tracking-[-0.05em] text-balance">
            Let’s turn your next website into a reason to trust your business.
          </h2>
          <p className="text-brand-foreground/70 mt-8 max-w-2xl text-lg leading-8">
            Tell me what you are building, where you are stuck, or what your
            current website needs to do better.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="h-13 rounded-full px-6"
            >
              <Link href={aboutContent.actions[0].href}>
                {aboutContent.actions[0].label}
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-13 rounded-full border-white/25 bg-transparent px-6 text-white hover:bg-white/10 hover:text-white"
            >
              <Link href={aboutContent.actions[1].href}>
                {aboutContent.actions[1].label}
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
