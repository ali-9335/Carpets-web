import { materials } from "@/config/content";
import { Section, Container, SectionHeader } from "@/components/ui/section";
import { RevealGroup, RevealItem } from "@/components/animations/reveal";

export function Materials() {
  return (
    <Section className="bg-walnut text-background">
      <Container>
        <SectionHeader
          light
          overline="The Materials"
          title="Only the finest natural fibres"
          subtitle="We hand-select wool, silk and cotton for their lustre, strength and the way they hold colour across a lifetime of use."
          className="mx-auto items-center text-center"
        />

        <RevealGroup className="mt-16 grid gap-px overflow-hidden border border-background/15 bg-background/15 sm:grid-cols-2 lg:grid-cols-4">
          {materials.map((m, i) => (
            <RevealItem key={m.name} className="bg-walnut p-8">
              <span className="font-display text-3xl text-accent">0{i + 1}</span>
              <h3 className="mt-4 font-display text-xl font-normal text-background">{m.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-background/65">{m.note}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  );
}
