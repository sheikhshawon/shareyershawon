import * as React from "react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type SectionHeaderProps = React.ComponentPropsWithoutRef<"div"> & {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  ...props
}: SectionHeaderProps) {
  return (
    <div
      data-slot="section-header"
      className={cn(
        "max-w-3xl space-y-4",
        align === "center" && "mx-auto text-center",
        className,
      )}
      {...props}
    >
      {eyebrow ? <Badge variant="brand">{eyebrow}</Badge> : null}
      <div className="space-y-3">
        <h2 className="text-foreground text-3xl leading-tight font-semibold tracking-normal sm:text-4xl">
          {title}
        </h2>
        {description ? (
          <p className="text-muted-foreground text-base leading-7 sm:text-lg">
            {description}
          </p>
        ) : null}
      </div>
    </div>
  );
}
