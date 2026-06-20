import type { ProjectContent } from "@/content/types";

export const projectCategories = [
  "All",
  "WordPress",
  "Shopify",
  "Custom Website",
  "Business Website",
  "Optimization",
] as const;

export const projectsContent: ProjectContent[] = [
  {
    title: "Personal Brand Website",
    slug: "personal-brand-website",
    category: ["Custom Website"],
    summary:
      "A production-level personal brand platform built to showcase work, publish content, collect leads, and grow authority.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
    result:
      "A clear foundation for publishing expertise, presenting services, and turning attention into qualified conversations.",
    featured: true,
    href: "/projects/personal-brand-website",
    sourceUrl: "/projects",
  },
  {
    title: "Business Website Redesign",
    slug: "business-website-redesign",
    category: ["Business Website", "WordPress"],
    summary:
      "A modern business website focused on trust, clean presentation, service clarity, and lead generation.",
    techStack: ["WordPress", "Elementor", "Forms"],
    result:
      "A more credible customer journey with clearer services, proof, and contact paths.",
    featured: true,
    href: "/projects/business-website-redesign",
    sourceUrl: "/projects",
  },
  {
    title: "Shopify Store Optimization",
    slug: "shopify-store-optimization",
    category: ["Shopify", "Optimization"],
    summary:
      "A Shopify improvement project focused on product layout, mobile experience, and conversion-focused UI.",
    techStack: ["Shopify", "Liquid", "JavaScript"],
    result:
      "A cleaner storefront that makes products easier to explore and purchase on mobile.",
    featured: true,
    href: "/projects/shopify-store-optimization",
    sourceUrl: "/projects",
  },
  {
    title: "WordPress Service Website",
    slug: "wordpress-service-website",
    category: ["WordPress", "Business Website"],
    summary:
      "A professional WordPress website built for easy content management, service presentation, and customer inquiries.",
    techStack: ["WordPress", "Elementor", "PHP"],
    result:
      "A manageable website with a clearer path from service discovery to inquiry.",
    featured: false,
    href: "/projects/wordpress-service-website",
    sourceUrl: "/projects",
  },
  {
    title: "Website Speed Optimization",
    slug: "website-speed-optimization",
    category: ["Optimization", "WordPress"],
    summary:
      "A performance-focused improvement project to make an existing website faster, cleaner, and more user-friendly.",
    techStack: ["Lighthouse", "WordPress", "Cloudflare"],
    result:
      "A more responsive experience with reduced friction across important pages and devices.",
    featured: false,
    href: "/projects/website-speed-optimization",
    sourceUrl: "/projects",
  },
  {
    title: "Agency Landing Page",
    slug: "agency-landing-page",
    category: ["Custom Website", "Business Website"],
    summary:
      "A clean landing page designed to communicate services, build credibility, and guide visitors toward contact.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
    result:
      "A focused, high-clarity page that supports campaigns and direct sales conversations.",
    featured: false,
    href: "/projects/agency-landing-page",
    sourceUrl: "/projects",
  },
];
