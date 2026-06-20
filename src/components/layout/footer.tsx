import Link from "next/link";

import { Container } from "@/components/ui/container";
import { siteContentConfig } from "@/content/site-config";
import { socialLinksContent } from "@/content/social-links";

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms", href: "/terms" },
];

export function Footer() {
  return (
    <footer className="border-border bg-surface border-t">
      <Container className="grid gap-10 py-12 md:grid-cols-[1.15fr_1fr] md:items-start lg:py-16">
        <div className="space-y-5">
          <Link
            href="/"
            className="text-foreground focus-visible:ring-ring/30 inline-flex items-center gap-3 text-sm font-semibold outline-none focus-visible:ring-3"
          >
            <span className="bg-brand text-brand-foreground flex size-9 items-center justify-center rounded-full text-xs font-semibold">
              SS
            </span>
            {siteContentConfig.name}
          </Link>
          <p className="text-muted-foreground max-w-xl text-sm leading-6">
            {siteContentConfig.description}
          </p>
          <p className="text-muted-foreground text-xs">
            &copy; {new Date().getFullYear()} {siteContentConfig.name}. All
            rights reserved.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-3 md:justify-end">
          <nav
            className="grid content-start gap-3"
            aria-label="Footer navigation"
          >
            <p className="text-foreground text-sm font-semibold">Pages</p>
            {siteContentConfig.navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-muted-foreground hover:text-foreground focus-visible:ring-ring/30 text-sm transition-colors outline-none focus-visible:ring-3"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <nav className="grid content-start gap-3" aria-label="Social links">
            <p className="text-foreground text-sm font-semibold">Social</p>
            {socialLinksContent.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noreferrer" : undefined}
                className="text-muted-foreground hover:text-foreground focus-visible:ring-ring/30 text-sm transition-colors outline-none focus-visible:ring-3"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <nav className="grid content-start gap-3" aria-label="Legal links">
            <p className="text-foreground text-sm font-semibold">Legal</p>
            {legalLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-muted-foreground hover:text-foreground focus-visible:ring-ring/30 text-sm transition-colors outline-none focus-visible:ring-3"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </Container>
    </footer>
  );
}
