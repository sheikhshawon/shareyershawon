import type { HeroContent } from "@/content/types";

export const heroContent: HeroContent = {
  eyebrow: "Web developer & digital partner",
  title: "Websites built to move your business forward.",
  description:
    "I help small businesses, coaches, educational platforms, and eCommerce brands create fast, modern websites that turn visitors into customers.",
  stats: [
    { value: "4+", label: "Years Experience" },
    { value: "10+", label: "Projects" },
    { value: "CEO", label: "at Enif IT" },
  ],
  actions: [
    { label: "View My Work", href: "#projects" },
    {
      label: "Book a Call",
      href: "https://calendly.com/shareyershawon",
      external: true,
    },
  ],
  image: {
    src: "https://shareyershawon.com/wp-content/uploads/2026/02/IMG_0302-hero.png",
    alt: "Shareyer Shawon",
  },
  sourceUrl: "https://shareyershawon.com/",
};
