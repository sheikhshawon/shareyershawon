import { ContentStatus, Prisma } from "@prisma/client";

import { prisma } from "@/lib/prisma";
import {
  resolvePagination,
  type PaginationOptions,
} from "@/lib/repositories/pagination";

const blogListSelect = Prisma.validator<Prisma.BlogPostSelect>()({
  id: true,
  title: true,
  slug: true,
  excerpt: true,
  coverImageUrl: true,
  status: true,
  readingTimeMinutes: true,
  publishedAt: true,
  createdAt: true,
  updatedAt: true,
  category: {
    select: {
      id: true,
      name: true,
      slug: true,
    },
  },
});

const blogDetailSelect = Prisma.validator<Prisma.BlogPostSelect>()({
  id: true,
  title: true,
  slug: true,
  excerpt: true,
  content: true,
  coverImageUrl: true,
  status: true,
  readingTimeMinutes: true,
  seoTitle: true,
  seoDescription: true,
  publishedAt: true,
  createdAt: true,
  updatedAt: true,
  category: {
    select: {
      id: true,
      name: true,
      slug: true,
      description: true,
    },
  },
  author: {
    select: {
      id: true,
      name: true,
      email: true,
      imageUrl: true,
    },
  },
});

export type BlogListItem = Prisma.BlogPostGetPayload<{
  select: typeof blogListSelect;
}>;

export type BlogDetail = Prisma.BlogPostGetPayload<{
  select: typeof blogDetailSelect;
}>;

export type GetPublishedBlogsOptions = PaginationOptions & {
  categorySlug?: string;
};

export async function getPublishedBlogs(
  options: GetPublishedBlogsOptions = {},
): Promise<BlogListItem[]> {
  const { skip, take } = resolvePagination(options);

  return prisma.blogPost.findMany({
    where: {
      status: ContentStatus.PUBLISHED,
      publishedAt: {
        lte: new Date(),
      },
      category: options.categorySlug
        ? {
            slug: options.categorySlug,
          }
        : undefined,
    },
    orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
    skip,
    take,
    select: blogListSelect,
  });
}

export async function getBlogBySlug(slug: string): Promise<BlogDetail | null> {
  return prisma.blogPost.findUnique({
    where: { slug },
    select: blogDetailSelect,
  });
}
