import Link from "next/link";
import { Instagram, Linkedin, Mail, MapPin, Phone, Youtube } from "lucide-react";

import { siteConfig } from "@/config/site";
import { Logo } from "@/components/layout/logo";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";

const socialLinks = [
  { href: siteConfig.social.instagram, label: "Instagram", Icon: Instagram },
  { href: siteConfig.social.linkedin, label: "LinkedIn", Icon: Linkedin },
  { href: siteConfig.social.youtube, label: "YouTube", Icon: Youtube },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-walnut text-background">
      {/* Editorial sign-off */}
      <div className="container mx-auto border-b border-background/15 py-20 text-center">
        <span className="overline text-accent">
          <span className="h-px w-8 bg-accent/60" aria-hidden />
          Begin a Partnership
        </span>
        <h2 className="mx-auto mt-6 max-w-2xl font-display text-4xl font-normal leading-[1.12] text-background sm:text-5xl lg:text-6xl">
          Let&apos;s create something extraordinary, together
        </h2>
        <div className="mt-9">
          <WhatsAppButton topic="trade" variant="gold" size="lg">
            Enquire on WhatsApp
          </WhatsAppButton>
        </div>
      </div>

      <div className="container mx-auto py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo invert />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-background/65">
              {siteConfig.description}
            </p>
            <div className="mt-7 flex items-center gap-3">
              {socialLinks.map(({ href, label, Icon }) => (
                <Link
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex size-10 items-center justify-center border border-background/25 text-background/80 transition-colors hover:border-accent hover:bg-accent hover:text-accent-foreground"
                >
                  <Icon className="size-4" />
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-sans text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-accent">
              Explore
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-background/75 transition-colors hover:text-background">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="font-sans text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-accent">
              The Atelier
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-background/75">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-accent" />
                <span>
                  {siteConfig.address.line1}, {siteConfig.address.line2}, {siteConfig.address.state}{" "}
                  {siteConfig.address.postalCode}, India
                </span>
              </li>
              <li>
                <a href={`tel:${siteConfig.contact.phoneHref}`} className="flex items-center gap-3 transition-colors hover:text-background">
                  <Phone className="size-4 shrink-0 text-accent" />
                  {siteConfig.contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.contact.email}`} className="flex items-center gap-3 transition-colors hover:text-background">
                  <Mail className="size-4 shrink-0 text-accent" />
                  {siteConfig.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-background/15 pt-8 sm:flex-row">
          <p className="text-center text-xs text-background/55 sm:text-left">
            © {year} {siteConfig.legalName}. All rights reserved.
          </p>
          <p className="font-sans text-[0.7rem] uppercase tracking-[0.16em] text-background/55">
            {siteConfig.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
