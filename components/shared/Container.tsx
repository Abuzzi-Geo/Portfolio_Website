import * as React from "react";
import { cn } from "@/lib/utils";

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Narrower measure for long-form reading content (case studies) */
  narrow?: boolean;
}

/**
 * The single source of truth for page width and horizontal padding.
 * Every section renders inside a Container so the reading measure
 * stays consistent site-wide — change it here, not per-section.
 */
export function Container({
  className,
  narrow = false,
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-6 sm:px-8 lg:px-10",
        narrow ? "max-w-3xl" : "max-w-5xl",
        className
      )}
      {...props}
    />
  );
}
