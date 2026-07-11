import Image from "next/image";

import { projects } from "@/config/content";
import { Section, Container, SectionHeader } from "@/components/ui/section";
import { RevealGroup, RevealItem } from "@/components/animations/reveal";

export function Projects() {
  return (
    <Section id="projects">
      <Container>
        <SectionHeader
          overline="Featured Projects"
          title="Underfoot in the finest interiors"
          subtitle="From boutique hotels to private villas and flagship stores — our carpets ground spaces around the world."
        />

        <RevealGroup className="mt-16 grid gap-8 sm:grid-cols-2">
          {projects.map((p) => (
            <RevealItem key={p.name} className="group">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={p.image}
                  alt={`${p.name}, ${p.location}`}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                />
              </div>
              <div className="mt-5 flex items-end justify-between gap-4 border-t border-border pt-4">
                <div>
                  <p className="overline mb-1.5">{p.type}</p>
                  <h3 className="font-display text-2xl font-normal">{p.name}</h3>
                </div>
                <span className="font-sans text-xs uppercase tracking-[0.12em] text-muted-foreground">
                  {p.location}
                </span>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  );
}
