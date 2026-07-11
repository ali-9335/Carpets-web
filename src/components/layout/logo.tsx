import Link from "next/link";

import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";

/**
 * Brand logo — an elegant Marcellus wordmark with a small descriptor.
 * Replace with the client's logo asset when customising.
 */
export function Logo({
  className,
  invert = false,
}: {
  className?: string;
  invert?: boolean;
}) {
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} — home`}
      className={cn("group flex flex-col leading-none", className)}
    >
      <span
        className={cn(
          "font-display text-2xl uppercase tracking-[0.3em] transition-colors sm:text-[1.65rem]",
          invert ? "text-background" : "text-foreground",
        )}
      >
        {siteConfig.shortName}
      </span>
      <span
        className={cn(
          "mt-1 font-sans text-[0.5rem] font-semibold uppercase tracking-[0.3em]",
          invert ? "text-background/70" : "text-accent",
        )}
      >
        Handmade Carpets
      </span>
    </Link>
  );
}
