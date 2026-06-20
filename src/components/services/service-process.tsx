import {
  CheckCircle2,
  HeartHandshake,
  MessageCircleMore,
  ShieldCheck,
  Target,
} from "lucide-react";

import { ServicesSectionHeading } from "@/components/services/services-section-heading";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { servicesContent } from "@/content/services";

export function ServiceProcess() {
  const process = servicesContent[0].detail.process;

  return (
    <Section spacing="lg" tone="surface" className="py-24 sm:py-32 lg:py-44">
      <Container size="xl">
        <ServicesSectionHeading
          eyebrow="Work process"
          title="A clear process from first conversation to long-term value."
          description="You always know what we are solving, what comes next, and what is needed to keep the project moving."
        />

        <ol className="border-border mt-16 grid border-t md:grid-cols-2 lg:grid-cols-5">
          {process.map((step, index) => (
            <li
              key={step.title}
              className={`border-border py-8 md:px-7 lg:min-h-[24rem] lg:py-10 ${
                index > 0 ? "border-t" : ""
              } ${index % 2 === 1 ? "md:border-l" : ""} ${
                index >= 2 ? "md:border-t" : "md:border-t-0"
              } ${
                index > 0 ? "lg:border-t-0 lg:border-l" : ""
              } ${index === 0 ? "md:pl-0" : ""}`}
            >
              <span className="text-muted-foreground text-xs font-semibold tracking-[0.2em]">
                0{index + 1}
              </span>
              <h3 className="mt-16 text-2xl leading-tight font-light">
                {step.title}
              </h3>
              <p className="text-muted-foreground mt-4 text-sm leading-7">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}

const reasons = [
  {
    icon: Target,
    title: "Business-aware decisions",
    description:
      "Recommendations connect back to your customers, offer, and commercial priorities.",
  },
  {
    icon: MessageCircleMore,
    title: "Direct communication",
    description:
      "You get clear explanations, realistic expectations, and visible progress throughout the work.",
  },
  {
    icon: ShieldCheck,
    title: "Reliable execution",
    description:
      "Responsive behavior, accessibility, performance, and maintainability are part of the build—not extras.",
  },
  {
    icon: HeartHandshake,
    title: "Personal ownership",
    description:
      "With Shareyer, the person discussing the strategy is also accountable for the quality of the result.",
  },
];

export function WhyChooseMe() {
  return (
    <Section spacing="lg" className="py-24 sm:py-32 lg:py-44">
      <Container size="xl">
        <ServicesSectionHeading
          eyebrow="Why choose me"
          title="Professional delivery without losing the personal attention."
          description="Four-plus years of hands-on development experience means I can connect the strategic conversation to the details that make the website work."
        />

        <div className="border-border mt-16 grid border-t md:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason, index) => (
            <article
              key={reason.title}
              className={`border-border py-9 md:px-8 lg:min-h-96 lg:py-10 ${
                index > 0 ? "border-t" : ""
              } ${index % 2 === 1 ? "md:border-l" : ""} ${
                index >= 2 ? "md:border-t" : "md:border-t-0"
              } ${
                index > 0 ? "lg:border-t-0 lg:border-l" : ""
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
              <CheckCircle2
                className="text-muted-foreground mt-8 size-4"
                aria-hidden="true"
              />
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
