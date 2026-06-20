import * as React from "react";

import { cn } from "@/lib/utils";

type SectionProps = React.ComponentPropsWithoutRef<"section"> & {
  tone?: "default" | "surface" | "brand";
  spacing?: "sm" | "md" | "lg";
};

const tones = {
  default: "bg-background",
  surface: "bg-surface",
  brand: "bg-brand text-brand-foreground",
};

const spacings = {
  sm: "py-10 sm:py-12",
  md: "py-14 sm:py-18",
  lg: "py-18 sm:py-24",
};

export function Section({
  className,
  tone = "default",
  spacing = "md",
  ...props
}: SectionProps) {
  return (
    <section
      data-slot="section"
      className={cn(tones[tone], spacings[spacing], className)}
      {...props}
    />
  );
}
