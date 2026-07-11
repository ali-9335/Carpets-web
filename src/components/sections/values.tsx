import { Globe, Landmark, Leaf, Users, type LucideIcon } from "lucide-react";

import { values } from "@/config/content";
import { Section, Container, SectionHeader } from "@/components/ui/section";
import { RevealGroup, RevealItem } from "@/components/animations/reveal";

const iconMap: Record<string, LucideIcon> = {
  Landmark,
  Users,
  Leaf,
  Globe,
};

export function Values() {
  return (
    <Section className="bg-secondary/50">
      <Container>
        <SectionHeader
          overline="What We Stand For"
          title="Values woven into every thread"
          subtitle="The principles that have guided our house from a single loom to a global name."
        />

        <RevealGroup className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2">
          {values.map((v) => {
            const Icon = iconMap[v.icon] ?? Landmark;
            return (
              <RevealItem key={v.title} className="flex gap-6 border-t border-gold/30 pt-7">
                <Icon className="size-7 shrink-0 text-accent" strokeWidth={1.4} />
                <div>
                  <h3 className="font-display text-2xl font-normal">{v.title}</h3>
                  <p className="mt-3 measure text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {v.text}
                  </p>
                </div>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </Container>
    </Section>
  );
}
