import Image from "next/image";
import { Quote } from "lucide-react";

import { testimonials } from "@/config/content";
import { Section, Container, SectionHeader } from "@/components/ui/section";
import { RevealGroup, RevealItem } from "@/components/animations/reveal";

export function Testimonials() {
  return (
    <Section className="bg-secondary/50">
      <Container>
        <SectionHeader
          overline="In Their Words"
          title="Trusted by the trade, worldwide"
          subtitle="Architects, hoteliers and luxury retailers on what it's like to work with us."
        />

        <RevealGroup className="mt-16 grid gap-8 lg:grid-cols-3">
          {testimonials.map((t) => (
            <RevealItem
              key={t.name}
              className="flex flex-col border border-border bg-background p-8 sm:p-10"
            >
              <Quote className="size-8 text-gold/40" />
              <p className="mt-6 flex-1 font-display text-xl font-normal italic leading-relaxed text-foreground">
                {t.quote}
              </p>
              <div className="mt-8 flex items-center gap-4 border-t border-border pt-6">
                <div className="relative size-12 shrink-0 overflow-hidden rounded-full">
                  <Image src={t.avatar} alt={t.name} fill sizes="48px" className="object-cover" />
                </div>
                <div className="min-w-0">
                  <p className="truncate font-display text-lg font-normal">{t.name}</p>
                  <p className="truncate font-sans text-[0.7rem] uppercase tracking-wide text-muted-foreground">
                    {t.role}
                  </p>
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  );
}
