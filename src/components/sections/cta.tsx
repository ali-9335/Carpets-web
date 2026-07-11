import Image from "next/image";

import { siteConfig, type WhatsAppTopic } from "@/config/site";
import { Container } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { Reveal } from "@/components/animations/reveal";

interface CtaProps {
  overline?: string;
  title: React.ReactNode;
  subtitle?: string;
  topic?: WhatsAppTopic | string;
  primaryLabel?: string;
  image?: string;
}

/**
 * Full-width call-to-action over an interior image with a soft scrim.
 * Reused at the foot of most pages — the site is frontend-only.
 */
export function Cta({
  overline = "Let's Talk",
  title,
  subtitle,
  topic = "trade",
  primaryLabel = "Enquire on WhatsApp",
  image = "https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=2000&q=72",
}: CtaProps) {
  return (
    <section className="relative overflow-hidden py-28 sm:py-36">
      <Image src={image} alt="" fill sizes="100vw" className="object-cover" aria-hidden />
      <div className="absolute inset-0 bg-black/65" aria-hidden />

      <Container>
        <Reveal className="relative mx-auto flex max-w-2xl flex-col items-center text-center text-background">
          <span className="overline text-accent">
            <span className="h-px w-8 bg-accent/60" aria-hidden />
            {overline}
          </span>
          <h2 className="mt-6 font-display text-4xl font-normal leading-[1.12] text-background sm:text-5xl lg:text-6xl">
            {title}
          </h2>
          {subtitle ? (
            <p className="mt-5 max-w-xl leading-relaxed text-background/75">{subtitle}</p>
          ) : null}

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <WhatsAppButton topic={topic} variant="gold" size="lg">
              {primaryLabel}
            </WhatsAppButton>
            <Button asChild size="lg" variant="light">
              <a href={`tel:${siteConfig.contact.phoneHref}`}>{siteConfig.contact.phoneDisplay}</a>
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
