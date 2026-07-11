"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { Logo } from "@/components/layout/logo";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  // Home floats over a dark hero image; inner pages also use image heroes.
  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled
            ? "border-b border-border bg-background/95 backdrop-blur-md"
            : "border-b border-white/15 bg-gradient-to-b from-black/40 to-transparent",
        )}
      >
        <nav
          aria-label="Primary"
          className="container mx-auto flex h-20 items-center justify-between gap-4 lg:h-24"
        >
          <Logo invert={!scrolled} />

          <ul className="hidden items-center gap-9 lg:flex">
            {siteConfig.nav.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative py-1.5 font-sans text-[0.72rem] font-semibold uppercase tracking-[0.16em] transition-colors",
                      scrolled
                        ? active
                          ? "text-accent"
                          : "text-foreground/60 hover:text-foreground"
                        : active
                          ? "text-accent"
                          : "text-background/80 hover:text-background",
                    )}
                  >
                    {item.label}
                    {active ? (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute -bottom-1 left-0 h-px w-full bg-accent"
                      />
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="hidden lg:block">
            <WhatsAppButton
              topic="catalogue"
              size="sm"
              showIcon={false}
              variant={scrolled ? "default" : "light"}
            >
              Request Catalogue
            </WhatsAppButton>
          </div>

          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen(true)}
            className={cn(
              "inline-flex size-11 items-center justify-center transition-colors lg:hidden",
              scrolled ? "text-foreground" : "text-background",
            )}
          >
            <Menu className="size-6" />
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-50 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0 bg-foreground/50 backdrop-blur-sm"
              onClick={() => setOpen(false)}
              aria-hidden
            />
            <motion.div
              className="absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col bg-background p-7 shadow-card"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
            >
              <div className="flex items-center justify-between">
                <Logo />
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setOpen(false)}
                  className="inline-flex size-11 items-center justify-center text-foreground hover:text-accent"
                >
                  <X className="size-6" />
                </button>
              </div>

              <ul className="mt-12 flex flex-col">
                {siteConfig.nav.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "block border-b border-border py-5 font-display text-2xl transition-colors hover:text-accent",
                          active ? "text-accent" : "text-foreground",
                        )}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-auto flex flex-col gap-3 pt-8">
                <Button asChild variant="outline">
                  <a href={`tel:${siteConfig.contact.phoneHref}`}>
                    <Phone className="size-4" />
                    {siteConfig.contact.phoneDisplay}
                  </a>
                </Button>
                <WhatsAppButton topic="catalogue" onClick={() => setOpen(false)}>
                  Request Catalogue
                </WhatsAppButton>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
