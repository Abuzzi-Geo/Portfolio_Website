import * as React from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  /** Two-digit order in the page, e.g. "02" — homepage sections read top to bottom like a config file, so the index is real information, not decoration. */
  index: string;
  /** Short machine-style key, e.g. "skills.yaml" or "about" */
  eyebrow: string;
  title: string;
  description?: string;
  id?: string;
  className?: string;
  align?: "left" | "center";
}

/**
 * Every top-level homepage section opens with this. It's the one
 * signature element repeated deliberately across the page: an
 * eyebrow styled like a config-file key/comment, in monospace,
 * followed by the plain-language heading in the display face.
 */
export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  id,
  className,
  align = "left",
}: SectionHeadingProps) {
  const headingId = id ? `${id}-heading` : undefined;

  return (
    <div
      className={cn(
        "mb-10 flex flex-col gap-3 sm:mb-14",
        align === "center" && "items-center text-center",
        className
      )}
    >
      <p
        aria-hidden="true"
        className="font-mono text-xs tracking-widest text-muted"
      >
        <span className="text-accent">{index}</span>
        <span className="mx-2 text-border-strong">/</span>
        {eyebrow}
      </p>
      <h2
        id={headingId}
        className="text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "max-w-2xl text-pretty text-base leading-relaxed text-muted",
            align === "center" && "mx-auto"
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
