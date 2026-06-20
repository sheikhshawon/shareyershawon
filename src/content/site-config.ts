import type { SiteContentConfig } from "@/content/types";

export const siteContentConfig: SiteContentConfig = {
  name: "Shareyer Shawon",
  description:
    "Premium websites, product interfaces, and technical content for founders and growth-focused companies.",
  url: "http://localhost:3000",
  navigation: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Projects", href: "/projects" },
    { label: "Blog", href: "/blog" },
    { label: "Resources", href: "/resources" },
    { label: "Contact", href: "/contact" },
  ],
  cta: {
    label: "Book a Call",
    href: "https://calendly.com/shareyershawon",
    external: true,
  },
};
