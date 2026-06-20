"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { siteContentConfig } from "@/content/site-config";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <header className="border-border bg-background/90 sticky top-0 z-40 border-b backdrop-blur-xl">
      <Container className="flex h-18 items-center justify-between gap-6">
        <Link
          href="/"
          className="text-foreground focus-visible:ring-ring/30 inline-flex items-center gap-3 text-sm font-semibold tracking-normal outline-none focus-visible:ring-3"
          aria-label={`${siteContentConfig.name} home`}
          onClick={closeMenu}
        >
          <span className="bg-brand text-brand-foreground flex size-9 items-center justify-center rounded-full text-xs font-semibold">
            SS
          </span>
          <span>{siteContentConfig.name}</span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {siteContentConfig.navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-muted-foreground hover:text-foreground focus-visible:ring-ring/30 text-sm font-medium transition-colors outline-none focus-visible:ring-3"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            asChild
            size="sm"
            variant="premium"
            className="hidden sm:inline-flex"
          >
            <Link
              href={siteContentConfig.cta.href}
              target={siteContentConfig.cta.external ? "_blank" : undefined}
              rel={siteContentConfig.cta.external ? "noreferrer" : undefined}
            >
              {siteContentConfig.cta.label}
            </Link>
          </Button>

          <button
            type="button"
            className="border-border bg-surface-elevated text-foreground hover:bg-accent focus-visible:ring-ring/30 inline-flex size-10 items-center justify-center rounded-full border shadow-sm transition-colors outline-none focus-visible:ring-3 lg:hidden"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsOpen((value) => !value)}
          >
            {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </Container>

      {isOpen ? (
        <div
          id="mobile-navigation"
          className="border-border bg-background border-t lg:hidden"
        >
          <Container className="grid gap-5 py-5">
            <nav className="grid gap-1" aria-label="Mobile primary">
              {siteContentConfig.navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-foreground hover:bg-surface-elevated focus-visible:ring-ring/30 rounded-2xl px-4 py-3 text-base font-medium transition-colors outline-none focus-visible:ring-3"
                  onClick={closeMenu}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <Button asChild variant="premium" className="w-full rounded-full">
              <Link
                href={siteContentConfig.cta.href}
                target={siteContentConfig.cta.external ? "_blank" : undefined}
                rel={siteContentConfig.cta.external ? "noreferrer" : undefined}
                onClick={closeMenu}
              >
                {siteContentConfig.cta.label}
              </Link>
            </Button>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
