import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { collections } from "@/config/content";
import { getWhatsAppLink } from "@/config/site";
import { Section, Container, SectionHeader } from "@/components/ui/section";
import { Reveal, RevealGroup, RevealItem } from "@/components/animations/reveal";

interface CollectionsProps {
  limit?: number;
}

export function Collections({ limit }: CollectionsProps) {
  const list = limit ? collections.slice(0, limit) : collections;

  return (
    <Section id="collections">
      <Container>
        <SectionHeader
          overline="The Collections"
          title="Seven worlds, one standard of craft"
          subtitle="From timeless hand-knotted heirlooms to contract-grade hospitality carpets — each collection is made to order, to your specification."
        />

        <RevealGroup className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((c) => (
            <RevealItem key={c.id}>
              <a
                href={getWhatsAppLink(
                  `Hello Kaaru, I'd like to see your ${c.name} collection. Could you share the lookbook?`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={c.image}
                    alt={c.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                  />
                </div>
                <div className="mt-6 flex items-start justify-between gap-4">
                  <div>
                    <p className="overline mb-2">{c.detail}</p>
                    <h3 className="font-display text-2xl font-normal">{c.name}</h3>
                  </div>
                  <ArrowUpRight className="mt-1 size-5 shrink-0 text-accent transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{c.description}</p>
              </a>
            </RevealItem>
          ))}
        </RevealGroup>

        {limit ? (
          <Reveal className="mt-16 flex justify-center">
            <Link href="/collections" className="overline link-underline">
              View all collections
            </Link>
          </Reveal>
        ) : null}
      </Container>
    </Section>
  );
}
