import { ProjectCard } from "@/components/projects/project-card";
import { ProjectsSectionHeading } from "@/components/projects/projects-section-heading";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { projectsContent } from "@/content/projects";

export function FeaturedProjectsSection() {
  const featuredProjects = projectsContent
    .filter((project) => project.featured)
    .slice(0, 3);

  return (
    <Section spacing="lg" className="py-24 sm:py-32 lg:py-44">
      <Container size="xl">
        <ProjectsSectionHeading
          eyebrow="Featured projects"
          title="Selected work across brand, business, and commerce."
          description="A closer look at projects where structure, interface quality, and business purpose need to work together."
        />

        <div className="mt-16 grid gap-x-8 gap-y-16 lg:grid-cols-3">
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
