import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { ProjectContent } from "@/content/types";

function projectInitials(title: string) {
  return title
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0])
    .join("");
}

export function ProjectCard({
  project,
  className,
}: {
  project: ProjectContent;
  className?: string;
}) {
  return (
    <article className={cn("group", className)}>
      <Link
        href={project.href}
        aria-label={`View ${project.title} case study`}
        className="focus-visible:ring-ring/30 block rounded-[1.75rem] outline-none focus-visible:ring-3"
      >
        <div className="bg-surface-elevated relative aspect-[4/4.3] overflow-hidden rounded-[1.75rem]">
          {project.image ? (
            <Image
              src={project.image.src}
              alt={project.image.alt}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="absolute inset-0 bg-[linear-gradient(145deg,var(--surface-elevated),var(--proof))]">
              <div
                aria-hidden="true"
                className="bg-background/55 absolute -top-16 -right-16 size-56 rounded-full transition-transform duration-500 group-hover:scale-110"
              />
              <div
                aria-hidden="true"
                className="bg-card/70 absolute -bottom-24 -left-16 size-72 rounded-full"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-7xl font-light tracking-[-0.08em] sm:text-8xl">
                  {projectInitials(project.title)}
                </span>
              </div>
              <span className="absolute bottom-6 left-6 text-xs font-semibold tracking-[0.18em] uppercase">
                Case study preview
              </span>
            </div>
          )}
          <span className="bg-background absolute top-5 right-5 flex size-11 items-center justify-center rounded-full shadow-sm">
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </span>
        </div>
      </Link>

      <div className="px-1 pt-6">
        <div className="flex flex-wrap gap-2">
          {project.category.map((category) => (
            <Badge key={category} variant="brand">
              {category}
            </Badge>
          ))}
        </div>
        <h3 className="mt-5 text-2xl leading-tight font-medium sm:text-3xl">
          {project.title}
        </h3>
        <p className="text-muted-foreground mt-3 leading-7">
          {project.summary}
        </p>

        <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2">
          {project.techStack.map((technology) => (
            <span
              key={technology}
              className="text-muted-foreground text-xs font-medium"
            >
              {technology}
            </span>
          ))}
        </div>

        <p className="border-border text-muted-foreground mt-6 flex gap-3 border-t pt-5 text-sm leading-6">
          <CheckCircle2 className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          {project.result}
        </p>

        <Link
          href={project.href}
          className="focus-visible:ring-ring/30 mt-6 inline-flex items-center gap-2 text-sm font-semibold outline-none focus-visible:ring-3"
        >
          View Case Study
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
