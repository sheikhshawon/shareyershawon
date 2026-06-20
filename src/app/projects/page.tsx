import type { Metadata } from "next";

import { FeaturedProjectsSection } from "@/components/projects/featured-projects-section";
import { ProjectsCta } from "@/components/projects/projects-cta";
import { ProjectsGrid } from "@/components/projects/projects-grid";
import { ProjectsHero } from "@/components/projects/projects-hero";

export const metadata: Metadata = {
  title: "Projects & Website Work",
  description:
    "Explore selected website projects by Shareyer Shawon across WordPress, Shopify, custom development, business websites, and optimization.",
};

export default function ProjectsPage() {
  return (
    <>
      <ProjectsHero />
      <FeaturedProjectsSection />
      <ProjectsGrid />
      <ProjectsCta />
    </>
  );
}
