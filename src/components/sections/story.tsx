import Image from "next/image";

import { siteConfig } from "@/config/site";
import { Section, Container } from "@/components/ui/section";
import { Reveal, RevealImage } from "@/components/animations/reveal";

export function Story() {
  const years = new Date().getFullYear() - siteConfig.meta.foundedYear;

  return (
    <Section>
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <RevealImage className="relative aspect-[4/5]">
            <Image
              src="https://images.unsplash.com/photo-1531835551805-16d864c8d311?auto=format&fit=crop&w=900&q=76"
              alt="Detail of a carpet on the loom"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </RevealImage>

          <Reveal direction="left">
            <span className="overline">
              <span className="h-px w-8 bg-gold/50" aria-hidden />
              Our Heritage
            </span>
            <h2 className="mt-6 font-display text-4xl font-normal leading-[1.12] sm:text-5xl">
              A family house, woven over generations
            </h2>
            <div className="rule-gold my-7 max-w-[5rem]" />
            <p className="measure leading-relaxed text-muted-foreground sm:text-lg">
              {siteConfig.name} was founded in {siteConfig.meta.foundedYear} in Bhadohi — the
              historic heart of India&apos;s carpet weaving. What began as a single family workshop
              has grown into a house trusted across {siteConfig.meta.countries}+ countries, yet our
              philosophy has never changed.
            </p>
            <p className="mt-5 measure leading-relaxed text-muted-foreground sm:text-lg">
              We believe a carpet should be made slowly, honestly and by hand — supporting the
              {" "}
              {siteConfig.meta.artisans} artisans whose skill, passed down through generations, is
              the true luxury woven into every piece.
            </p>
            <p className="mt-8 font-display text-2xl italic text-walnut">
              — {years} years of the handmade.
            </p>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
