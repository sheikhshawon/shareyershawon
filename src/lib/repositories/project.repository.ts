import { ContentStatus, Prisma } from "@prisma/client";

import { prisma } from "@/lib/prisma";
import {
  resolvePagination,
  type PaginationOptions,
} from "@/lib/repositories/pagination";

const projectListSelect = Prisma.validator<Prisma.ProjectSelect>()({
  id: true,
  title: true,
  slug: true,
  summary: true,
  coverImageUrl: true,
  services: true,
  technologies: true,
  status: true,
  isFeatured: true,
  publishedAt: true,
  createdAt: true,
  updatedAt: true,
});

const projectDetailSelect = Prisma.validator<Prisma.ProjectSelect>()({
  id: true,
  title: true,
  slug: true,
  summary: true,
  description: true,
  coverImageUrl: true,
  gallery: true,
  clientName: true,
  industry: true,
  services: true,
  technologies: true,
  outcomes: true,
  status: true,
  isFeatured: true,
  publishedAt: true,
  createdAt: true,
  updatedAt: true,
  author: {
    select: {
      id: true,
      name: true,
      email: true,
      imageUrl: true,
    },
  },
});

export type ProjectListItem = Prisma.ProjectGetPayload<{
  select: typeof projectListSelect;
}>;

export type ProjectDetail = Prisma.ProjectGetPayload<{
  select: typeof projectDetailSelect;
}>;

export type GetAllProjectsOptions = PaginationOptions & {
  status?: ContentStatus;
  featured?: boolean;
};

export async function getAllProjects(
  options: GetAllProjectsOptions = {},
): Promise<ProjectListItem[]> {
  const { skip, take } = resolvePagination(options);

  return prisma.project.findMany({
    where: {
      status: options.status,
      isFeatured: options.featured,
    },
    orderBy: [{ isFeatured: "desc" }, { publishedAt: "desc" }],
    skip,
    take,
    select: projectListSelect,
  });
}

export async function getProjectBySlug(
  slug: string,
): Promise<ProjectDetail | null> {
  return prisma.project.findUnique({
    where: { slug },
    select: projectDetailSelect,
  });
}
