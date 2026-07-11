import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Instagram, Linkedin, Mail, MapPin, Phone, Youtube } from "lucide-react";

import { siteConfig, getWhatsAppLink } from "@/config/site";
import { PageHero } from "@/components/layout/page-hero";
import { Faq } from "@/components/sections/faq";
import { FaqJsonLd } from "@/components/seo/json-ld";
import { Section, Container } from "@/components/ui/section";
import { Reveal } from "@/components/animations/reveal";
import { Button } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { WhatsAppIcon } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${siteConfig.name} — message our export team on WhatsApp for catalogues, trade enquiries and custom projects. Factory address, hours and map here.`,
  alternates: { canonical: "/contact" },
};

const socials = [
  { href: siteConfig.social.instagram, label: "Instagram", Icon: Instagram },
  { href: siteConfig.social.linkedin, label: "LinkedIn", Icon: Linkedin },
  { href: siteConfig.social.youtube, label: "YouTube", Icon: Youtube },
];

export default function ContactPage() {
  const { address, contact, hours } = siteConfig;

  return (
    <>
      <PageHero
        crumb="Contact"
        overline="Get in Touch"
        title="Contact"
        subtitle="The fastest way to reach our export team is WhatsApp — for catalogues, quotations, custom projects or a visit to our looms."
        image="https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=2000&q=72"
      />

      <Section>
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="flex flex-col gap-10">
              <Reveal className="border border-border bg-card p-8 sm:p-10">
                <span className="flex size-12 items-center justify-center bg-foreground text-background">
                  <WhatsAppIcon className="size-6" />
                </span>
                <h2 className="mt-6 font-display text-3xl font-normal">Speak with our export team</h2>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
                  Catalogues, quotations, custom development or trade partnerships — message us and
                  we&apos;ll respond within 24 hours.
                </p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <WhatsAppButton topic="catalogue">Request catalogue</WhatsAppButton>
                  <Button asChild variant="outline">
                    <a href={getWhatsAppLink("trade")} target="_blank" rel="noopener noreferrer">
                      Trade enquiry
                    </a>
                  </Button>
                </div>
              </Reveal>

              <Reveal className="grid gap-px border border-border bg-border sm:grid-cols-2">
                <InfoCard icon={<Phone className="size-5" />} title="Call">
                  <a href={`tel:${contact.phoneHref}`} className="hover:text-accent">
                    {contact.phoneDisplay}
                  </a>
                </InfoCard>
                <InfoCard icon={<Mail className="size-5" />} title="Email">
                  <a href={`mailto:${contact.email}`} className="break-all hover:text-accent">
                    {contact.email}
                  </a>
                </InfoCard>
                <InfoCard icon={<MapPin className="size-5" />} title="Factory">
                  {address.line1}, {address.line2}
                  <br />
                  {address.state} {address.postalCode}, India
                </InfoCard>
                <InfoCard icon={<Clock className="size-5" />} title="Hours">
                  {hours.map((h) => (
                    <span key={h.day} className="block">
                      <span className="text-foreground">{h.day}:</span> {h.time}
                    </span>
                  ))}
                </InfoCard>
              </Reveal>

              <Reveal className="flex flex-wrap items-center gap-3">
                <span className="overline">Follow</span>
                {socials.map(({ href, label, Icon }) => (
                  <Link
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex size-10 items-center justify-center border border-border text-foreground transition-colors hover:border-accent hover:bg-accent hover:text-accent-foreground"
                  >
                    <Icon className="size-4" />
                  </Link>
                ))}
              </Reveal>
            </div>

            <Reveal direction="left" className="border border-border">
              <iframe
                title={`Map showing ${siteConfig.name}`}
                src={address.mapEmbedSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[480px] w-full grayscale-[0.4]"
                allowFullScreen
              />
            </Reveal>
          </div>
        </Container>
      </Section>

      <Faq />
      <FaqJsonLd />
    </>
  );
}

function InfoCard({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-card p-6">
      <span className="flex size-10 items-center justify-center text-accent">{icon}</span>
      <h3 className="mt-3 font-sans text-[0.7rem] font-semibold uppercase tracking-[0.16em]">{title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{children}</p>
    </div>
  );
}
