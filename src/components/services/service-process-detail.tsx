import { ServicesSectionHeading } from "@/components/services/services-section-heading";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import type { ServiceContent } from "@/content/types";

export function ServiceProcessDetail({ service }: { service: ServiceContent }) {
  return (
    <Section spacing="lg" tone="surface" className="py-24 sm:py-32 lg:py-44">
      <Container size="xl">
        <ServicesSectionHeading
          eyebrow="The process"
          title="Clear stages, shared context, and fewer surprises."
          description="The scope changes from project to project. The need for thoughtful discovery, visible progress, and responsible launch work does not."
        />

        <ol className="border-border mt-16 grid border-t md:grid-cols-2 lg:grid-cols-5">
          {service.detail.process.map((step, index) => (
            <li
              key={step.title}
              className={`border-border py-8 md:px-7 lg:min-h-[25rem] lg:py-10 ${
                index > 0 ? "border-t" : ""
              } ${index % 2 === 1 ? "md:border-l" : ""} ${
                index >= 2 ? "md:border-t" : "md:border-t-0"
              } ${index > 0 ? "lg:border-t-0 lg:border-l" : ""} ${
                index === 0 ? "md:pl-0" : ""
              }`}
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
