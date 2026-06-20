import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Code2,
  Gauge,
  PanelsTopLeft,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { NewsletterForm } from "@/components/home/newsletter-form";
import { ProjectCard } from "@/components/projects/project-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { aboutContent } from "@/content/about";
import { heroContent } from "@/content/hero";
import { blogPreviewContent, homeServices, processSteps } from "@/content/home";
import { projectsContent } from "@/content/projects";
import { siteContentConfig } from "@/content/site-config";

const serviceIcons = [PanelsTopLeft, ShoppingBag, Code2, Gauge];

function EditorialHeading({
  eyebrow,
  title,
  description,
  centered = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  centered?: boolean;
}) {
  return (
    <header
      className={`grid gap-7 lg:grid-cols-[minmax(0,1.2fr)_minmax(18rem,0.55fr)] lg:items-end ${
        centered ? "mx-auto max-w-5xl text-center lg:block" : ""
      }`}
    >
      <div>
        <p className="text-muted-foreground mb-5 text-xs font-semibold tracking-[0.22em] uppercase">
          {eyebrow}
        </p>
        <h2 className="text-[clamp(2.65rem,5.6vw,5.4rem)] leading-[1.02] font-light tracking-[-0.045em] text-balance">
          {title}
        </h2>
      </div>
      {description ? (
        <p
          className={`text-muted-foreground text-base leading-7 ${
            centered ? "mx-auto mt-7 max-w-2xl" : "max-w-md lg:pb-2"
          }`}
        >
          {description}
        </p>
      ) : null}
    </header>
  );
}

export function HomeHero() {
  return (
    <Section
      spacing="lg"
      className="relative isolate overflow-hidden py-12 sm:py-18 lg:py-24"
      aria-labelledby="home-hero-title"
    >
      <div
        aria-hidden="true"
        className="bg-surface-elevated absolute -top-40 right-[-14rem] -z-10 size-[36rem] rounded-full opacity-80 blur-3xl"
      />
      <Container size="xl">
        <div className="grid items-center gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          <div className="relative order-2 min-h-[30rem] overflow-hidden rounded-[2rem] bg-[linear-gradient(145deg,var(--surface-elevated),var(--proof))] shadow-lg sm:min-h-[36rem] lg:order-1 lg:min-h-[42rem]">
            <Image
              src={heroContent.image.src}
              alt={heroContent.image.alt}
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-contain object-bottom"
            />
            <div
              aria-hidden="true"
              className="from-background/70 absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t to-transparent"
            />

            <Card className="absolute top-6 right-6 w-40 border-white/30 bg-white/55 p-5 backdrop-blur-xl sm:top-8 sm:right-8 sm:w-48">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase">
                Digital partner
              </p>
              <p className="mt-8 text-4xl font-light tracking-tight">10+</p>
              <p className="text-muted-foreground mt-1 text-xs">
                projects shaped with care
              </p>
            </Card>

            <div className="absolute right-6 bottom-6 left-6 flex items-center justify-between rounded-full border border-white/30 bg-white/45 px-5 py-3 backdrop-blur-xl sm:right-8 sm:bottom-8 sm:left-8">
              <span className="text-sm font-medium">
                Dhaka · Working globally
              </span>
              <span className="flex items-center gap-2 text-xs font-semibold uppercase">
                <span className="size-2 rounded-full bg-emerald-600" />
                Available
              </span>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <p className="text-muted-foreground mb-7 text-xs font-semibold tracking-[0.22em] uppercase">
              {heroContent.eyebrow}
            </p>
            <h1
              id="home-hero-title"
              className="text-[clamp(3.4rem,7vw,7.35rem)] leading-[0.96] font-light tracking-[-0.055em] text-balance"
            >
              {heroContent.title}
            </h1>
            <div className="mt-9 grid gap-8 xl:grid-cols-[1fr_auto] xl:items-end">
              <div>
                <p className="text-muted-foreground max-w-xl text-base leading-8 sm:text-lg">
                  {heroContent.description}
                </p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <Button
                    asChild
                    size="lg"
                    variant="premium"
                    className="h-13 rounded-full px-6"
                  >
                    <Link href={heroContent.actions[0].href}>
                      {heroContent.actions[0].label}
                      <ArrowUpRight aria-hidden="true" />
                    </Link>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="h-13 rounded-full bg-transparent px-6"
                  >
                    <Link
                      href={siteContentConfig.cta.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <CalendarDays aria-hidden="true" />
                      {siteContentConfig.cta.label}
                    </Link>
                  </Button>
                </div>
              </div>
            </div>

            <dl className="border-border mt-12 grid border-y sm:grid-cols-3">
              {heroContent.stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className={`py-5 sm:px-6 ${
                    index > 0
                      ? "border-border border-t sm:border-t-0 sm:border-l"
                      : ""
                  } ${index === 0 ? "sm:pl-0" : ""}`}
                >
                  <dd className="text-3xl font-light tracking-tight">
                    {stat.value}
                  </dd>
                  <dt className="text-muted-foreground mt-1 text-xs font-medium">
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

export function AboutPreview() {
  const capabilities = [
    "Business websites",
    "WordPress",
    "Shopify",
    "Custom-coded solutions",
  ];

  return (
    <Section id="about" spacing="lg" className="py-24 sm:py-32 lg:py-44">
      <Container size="xl">
        <EditorialHeading
          eyebrow="About"
          title="A thoughtful digital partner for your next stage of growth."
          description="Good websites bring clarity to a business. I combine practical strategy, considered design, and dependable development to make that happen."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
          <Card className="bg-surface-elevated flex min-h-96 flex-col justify-between border-0 p-8 shadow-none sm:p-10">
            <Sparkles className="size-9" strokeWidth={1.4} aria-hidden="true" />
            <div className="mt-20 max-w-2xl">
              <p className="text-2xl leading-10 font-light sm:text-3xl sm:leading-12">
                I’m Shareyer Shawon, a web developer working across business
                websites, WordPress, Shopify, and custom-coded solutions.
              </p>
              <p className="text-muted-foreground mt-6 max-w-xl leading-7">
                {aboutContent.description[1]}
              </p>
            </div>
          </Card>

          <Card className="bg-card border-0 p-8 shadow-none sm:p-10">
            <p className="text-muted-foreground text-xs font-semibold tracking-[0.18em] uppercase">
              Focus areas
            </p>
            <ul className="mt-8" aria-label="Areas of expertise">
              {capabilities.map((capability, index) => (
                <li
                  key={capability}
                  className="border-border flex items-center justify-between border-t py-5"
                >
                  <span className="text-lg font-medium">{capability}</span>
                  <span className="text-muted-foreground text-xs">
                    0{index + 1}
                  </span>
                </li>
              ))}
            </ul>
            <Button asChild variant="link" className="mt-5 h-auto p-0">
              <Link href="/about">
                More About Me
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </Card>
        </div>
      </Container>
    </Section>
  );
}

export function ServicesPreview() {
  return (
    <Section
      id="services"
      spacing="lg"
      tone="surface"
      className="py-24 sm:py-32 lg:py-44"
    >
      <Container size="xl">
        <EditorialHeading
          eyebrow="Services"
          title="The right build for the job—not a one-size-fits-all template."
          description="From focused business sites to growing online stores, every engagement is shaped around the outcome you need."
        />

        <div className="mt-16 grid gap-5 md:grid-cols-2">
          {homeServices.map((service, index) => {
            const Icon = serviceIcons[index];

            return (
              <Card
                key={service.title}
                className={`group bg-surface-elevated flex min-h-80 flex-col justify-between overflow-hidden border-0 p-8 shadow-none transition-transform duration-300 hover:-translate-y-1 sm:p-10 ${
                  index === 1 || index === 2 ? "md:bg-card" : ""
                }`}
              >
                <div className="flex items-start justify-between">
                  <span className="text-muted-foreground text-xs font-semibold tracking-[0.18em]">
                    {service.number}
                  </span>
                  <span className="bg-background flex size-12 items-center justify-center rounded-full">
                    <Icon
                      className="size-5"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </span>
                </div>
                <div className="mt-20">
                  <h3 className="max-w-lg text-2xl leading-tight font-medium sm:text-3xl">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground mt-4 max-w-lg leading-7">
                    {service.description}
                  </p>
                  <Link
                    href={service.href}
                    className="focus-visible:ring-ring/30 mt-7 inline-flex items-center gap-2 text-sm font-semibold outline-none focus-visible:ring-3"
                  >
                    Explore service
                    <ArrowUpRight
                      className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}

export function FeaturedProjects() {
  const featuredProjects = projectsContent
    .filter((project) => project.featured)
    .slice(0, 3);

  return (
    <Section id="projects" spacing="lg" className="py-24 sm:py-32 lg:py-44">
      <Container size="xl">
        <EditorialHeading
          eyebrow="Selected work"
          title="Real websites, built around real business needs."
          description="A selection of platforms shaped for education, publishing, commerce, and experience-led brands."
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {featuredProjects.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              className={index === 1 ? "lg:mt-16" : ""}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}

export function ProcessSection() {
  return (
    <Section
      id="process"
      spacing="lg"
      tone="surface"
      className="py-24 sm:py-32 lg:py-44"
    >
      <Container size="xl">
        <EditorialHeading
          eyebrow="How it works"
          title="A clear path from first conversation to launch."
          description="A simple, collaborative process keeps decisions focused, progress visible, and surprises to a minimum."
        />

        <ol className="border-border mt-16 grid border-t lg:grid-cols-4">
          {processSteps.map((step, index) => (
            <li
              key={step.title}
              className={`border-border py-8 lg:min-h-80 lg:px-8 lg:py-10 ${
                index > 0 ? "border-t lg:border-t-0 lg:border-l" : ""
              } ${index === 0 ? "lg:pl-0" : ""}`}
            >
              <span className="text-muted-foreground text-xs font-semibold tracking-[0.2em]">
                {step.number}
              </span>
              <h3 className="mt-16 text-3xl font-light">{step.title}</h3>
              <p className="text-muted-foreground mt-4 max-w-xs leading-7">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}

export function BlogPreview() {
  return (
    <Section id="insights" spacing="lg" className="py-24 sm:py-32 lg:py-44">
      <Container size="xl">
        <EditorialHeading
          eyebrow="From the notebook"
          title="Practical ideas for a better web presence."
          description="Clear, useful notes on websites, platforms, and the decisions that help a business grow online."
        />

        <div className="mt-16 grid gap-5 lg:grid-cols-3">
          {blogPreviewContent.map((post, index) => (
            <article
              key={post.title}
              className={`bg-surface-elevated flex min-h-96 flex-col rounded-[1.75rem] p-8 sm:p-9 ${
                index === 1 ? "lg:mt-12" : ""
              }`}
            >
              <div className="flex items-center justify-between">
                <Badge variant="brand">{post.category}</Badge>
                <span className="text-muted-foreground text-xs">
                  0{index + 1}
                </span>
              </div>
              <div className="mt-auto pt-20">
                <h3 className="text-2xl leading-tight font-medium">
                  {post.title}
                </h3>
                <p className="text-muted-foreground mt-4 leading-7">
                  {post.excerpt}
                </p>
                <Link
                  href={post.href}
                  className="focus-visible:ring-ring/30 mt-6 inline-flex items-center gap-2 text-sm font-semibold outline-none focus-visible:ring-3"
                >
                  Read Article
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export function NewsletterSection() {
  return (
    <Section
      id="newsletter"
      spacing="lg"
      tone="surface"
      className="py-20 sm:py-28 lg:py-36"
    >
      <Container size="xl">
        <div className="bg-surface-elevated grid gap-12 rounded-[2rem] p-8 sm:p-12 lg:grid-cols-[1fr_0.85fr] lg:items-end lg:p-16">
          <div>
            <p className="text-muted-foreground text-xs font-semibold tracking-[0.22em] uppercase">
              Weekly field notes
            </p>
            <h2 className="mt-5 max-w-3xl text-[clamp(2.5rem,4.8vw,4.75rem)] leading-[1.04] font-light tracking-[-0.04em] text-balance">
              Better websites and smarter growth, one useful email at a time.
            </h2>
          </div>
          <div>
            <p className="text-muted-foreground mb-7 max-w-xl leading-7">
              Weekly tips on websites, domains, Shopify, WordPress, and growing
              a stronger business online.
            </p>
            <NewsletterForm />
          </div>
        </div>
      </Container>
    </Section>
  );
}

export function FinalCallToAction() {
  return (
    <Section
      id="contact"
      spacing="lg"
      tone="brand"
      className="relative overflow-hidden py-24 sm:py-32 lg:py-44"
    >
      <div
        aria-hidden="true"
        className="absolute -right-40 -bottom-64 size-[36rem] rounded-full border border-white/10"
      />
      <Container size="xl" className="relative">
        <div className="max-w-5xl">
          <p className="text-brand-foreground/65 text-xs font-semibold tracking-[0.22em] uppercase">
            Have a project in mind?
          </p>
          <h2 className="mt-6 text-[clamp(3.2rem,7vw,7rem)] leading-[0.98] font-light tracking-[-0.05em] text-balance">
            Let’s build the website your next chapter deserves.
          </h2>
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
              <Link
                href={siteContentConfig.cta.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <CalendarDays aria-hidden="true" />
                {siteContentConfig.cta.label}
              </Link>
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
