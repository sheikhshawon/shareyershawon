"use client";

import { useMemo, useState } from "react";

import { ProjectCard } from "@/components/projects/project-card";
import { ProjectFilter } from "@/components/projects/project-filter";
import { ProjectsSectionHeading } from "@/components/projects/projects-section-heading";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { projectCategories, projectsContent } from "@/content/projects";

export function ProjectsGrid() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filteredProjects = useMemo(
    () =>
      activeCategory === "All"
        ? projectsContent
        : projectsContent.filter((project) =>
            project.category.includes(activeCategory),
          ),
    [activeCategory],
  );

  return (
    <Section
      id="all-projects"
      spacing="lg"
      tone="surface"
      className="py-24 sm:py-32 lg:py-44"
    >
      <Container size="xl">
        <ProjectsSectionHeading
          eyebrow="Project library"
          title="Explore the work by platform and business need."
          description="The filter is intentionally frontend-only for now. Project data remains a clean static content layer that can be replaced as full case studies are published."
        />

        <div className="border-border mt-12 flex flex-col gap-5 border-y py-6 lg:flex-row lg:items-center lg:justify-between">
          <ProjectFilter
            categories={projectCategories}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />
          <p className="text-muted-foreground text-sm" aria-live="polite">
            Showing {filteredProjects.length} project
            {filteredProjects.length === 1 ? "" : "s"}
          </p>
        </div>

        <div className="mt-14 grid gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              className={index % 3 === 1 ? "lg:mt-14" : ""}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}
