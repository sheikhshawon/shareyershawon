import { ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";

import { Card } from "@/components/ui/card";
import type { ServiceContent } from "@/content/types";

export function ServiceCard({ service }: { service: ServiceContent }) {
  return (
    <Card className="group bg-surface-elevated flex min-h-[32rem] flex-col border-0 p-8 shadow-none transition-transform duration-300 hover:-translate-y-1 sm:p-10">
      <div className="flex items-start justify-between">
        <span className="text-muted-foreground text-xs font-semibold tracking-[0.2em]">
          {service.number}
        </span>
        <span className="bg-background flex size-11 items-center justify-center rounded-full transition-transform group-hover:rotate-6">
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </span>
      </div>

      <div className="mt-16">
        <h3 className="max-w-lg text-2xl leading-tight font-medium sm:text-3xl">
          {service.title}
        </h3>
        <p className="text-muted-foreground mt-5 max-w-xl leading-7">
          {service.summary}
        </p>
      </div>

      <div className="mt-auto pt-10">
        <ul
          className="border-border border-t"
          aria-label={`${service.title} features`}
        >
          {service.detail.included.slice(0, 4).map((feature) => (
            <li
              key={feature}
              className="border-border flex items-center gap-3 border-b py-3 text-sm font-medium"
            >
              <Check
                className="text-muted-foreground size-3.5"
                aria-hidden="true"
              />
              {feature}
            </li>
          ))}
        </ul>
        <Link
          href={service.href}
          className="focus-visible:ring-ring/30 mt-7 inline-flex items-center gap-2 text-sm font-semibold outline-none focus-visible:ring-3"
        >
          Learn More
          <ArrowUpRight
            className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </Card>
  );
}
