import { exportProcess } from "@/config/content";
import { Section, Container, SectionHeader } from "@/components/ui/section";
import { RevealGroup, RevealItem } from "@/components/animations/reveal";

export function ExportProcess() {
  return (
    <Section className="bg-secondary/50">
      <Container>
        <SectionHeader
          overline="How We Work"
          title="From enquiry to your door"
          subtitle="A clear, transparent process — so partnering with a manufacturer across the world feels effortless."
        />

        <RevealGroup className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {exportProcess.map((p) => (
            <RevealItem key={p.number} className="border-t border-gold/40 pt-6">
              <span className="font-display text-4xl text-gold sm:text-5xl">{p.number}</span>
              <h3 className="mt-4 font-display text-xl font-normal">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  );
}
