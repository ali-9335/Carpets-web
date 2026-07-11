import { Hand, PencilRuler, ShieldCheck, Ship, type LucideIcon } from "lucide-react";

import { reasons } from "@/config/content";
import { Section, Container, SectionHeader } from "@/components/ui/section";
import { RevealGroup, RevealItem } from "@/components/animations/reveal";

const iconMap: Record<string, LucideIcon> = {
  Hand,
  PencilRuler,
  ShieldCheck,
  Ship,
};

export function Reasons() {
  return (
    <Section className="bg-secondary/50">
      <Container>
        <SectionHeader
          overline="Why Kaaru"
          title="A partner you can build a name on"
          subtitle="For four decades, the world's designers and hoteliers have trusted us for craft, consistency and care."
        />

        <RevealGroup className="mt-16 grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r) => {
            const Icon = iconMap[r.icon] ?? Hand;
            return (
              <RevealItem
                key={r.title}
                className="bg-background p-10 transition-colors duration-300 hover:bg-card"
              >
                <Icon className="size-7 text-accent" strokeWidth={1.4} />
                <h3 className="mt-6 font-display text-xl font-normal">{r.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{r.description}</p>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </Container>
    </Section>
  );
}
