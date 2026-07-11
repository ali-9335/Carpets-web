import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/ui/section";
import { Reveal } from "@/components/animations/reveal";

interface PageHeroProps {
  overline?: string;
  title: React.ReactNode;
  subtitle?: string;
  image: string;
  crumb: string;
}

/**
 * Inner-page banner — a calm, full-width image with a soft dark scrim
 * and centred Marcellus title. Each page supplies its own imagery.
 */
export function PageHero({ overline, title, subtitle, image, crumb }: PageHeroProps) {
  return (
    <section className="relative flex min-h-[58vh] items-center justify-center overflow-hidden pt-28 pb-16 text-center sm:min-h-[64vh]">
      <Image src={image} alt="" fill priority sizes="100vw" className="object-cover" aria-hidden />
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/40 to-black/55" aria-hidden />

      <Container>
        <Reveal className="relative mx-auto flex max-w-3xl flex-col items-center text-background">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-3 font-sans text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-background/70">
              <li>
                <Link href="/" className="transition-colors hover:text-background">
                  Home
                </Link>
              </li>
              <li aria-hidden>—</li>
              <li className="text-accent" aria-current="page">
                {crumb}
              </li>
            </ol>
          </nav>

          {overline ? (
            <span className="overline text-accent">
              <span className="h-px w-8 bg-accent/60" aria-hidden />
              {overline}
            </span>
          ) : null}

          <h1 className="mt-5 font-display text-5xl font-normal leading-[1.05] text-background sm:text-6xl lg:text-7xl">
            {title}
          </h1>

          {subtitle ? (
            <p className="mt-6 max-w-xl text-base leading-relaxed text-background/80 sm:text-lg">
              {subtitle}
            </p>
          ) : null}
        </Reveal>
      </Container>
    </section>
  );
}
