import * as React from "react";

import { cn } from "@/lib/utils";
import { Reveal } from "@/components/animations/reveal";

/**
 * Section — a full-width, very generously-padded landmark wrapper. The
 * extra vertical rhythm is intentional: every section should breathe.
 */
export function Section({
  id,
  className,
  children,
  as: Tag = "section",
}: {
  id?: string;
  className?: string;
  children: React.ReactNode;
  as?: "section" | "div";
}) {
  return (
    <Tag id={id} className={cn("scroll-mt-24 py-24 sm:py-28 lg:py-36", className)}>
      {children}
    </Tag>
  );
}

export function Container({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return <div className={cn("container mx-auto", className)}>{children}</div>;
}

/**
 * SectionHeader — a small gold overline, a large light Marcellus title
 * and an airy subtitle. Centred by default for a calm, editorial feel.
 */
export function SectionHeader({
  overline,
  title,
  subtitle,
  align = "center",
  className,
  light,
}: {
  overline?: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  align?: "center" | "left";
  className?: string;
  light?: boolean;
}) {
  return (
    <Reveal
      className={cn(
        "flex flex-col gap-6",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className,
      )}
    >
      {overline ? (
        <span className={cn("overline", light && "text-accent")}>
          <span className="h-px w-8 bg-gold/50" aria-hidden />
          {overline}
        </span>
      ) : null}
      <h2
        className={cn(
          "max-w-3xl text-4xl font-normal leading-[1.12] sm:text-5xl lg:text-[3.5rem]",
          light ? "text-background" : "text-foreground",
        )}
      >
        {title}
      </h2>
      {subtitle ? (
        <p
          className={cn(
            "measure text-base leading-relaxed sm:text-lg",
            light ? "text-background/70" : "text-muted-foreground",
            align === "center" && "mx-auto",
          )}
        >
          {subtitle}
        </p>
      ) : null}
    </Reveal>
  );
}
