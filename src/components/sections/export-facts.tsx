import { exportFacts, certifications } from "@/config/content";
import { Section, Container, SectionHeader } from "@/components/ui/section";
import { Reveal, RevealGroup, RevealItem } from "@/components/animations/reveal";

interface ExportFactsProps {
  withHeader?: boolean;
}

export function ExportFacts({ withHeader = true }: ExportFactsProps) {
  return (
    <Section id="export">
      <Container>
        {withHeader ? (
          <SectionHeader
            overline="Global Export"
            title="Built for international trade"
            subtitle="Four decades of exporting to the world's most demanding markets — with the documentation, capacity and reliability your business depends on."
          />
        ) : null}

        <RevealGroup className="mt-16 grid grid-cols-2 gap-px overflow-hidden border border-border bg-border lg:grid-cols-3">
          {exportFacts.map((f) => (
            <RevealItem key={f.label} className="bg-background p-8 sm:p-10">
              <p className="font-display text-4xl text-foreground sm:text-5xl">{f.value}</p>
              <p className="mt-4 font-sans text-[0.72rem] font-semibold uppercase tracking-[0.16em]">
                {f.label}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{f.note}</p>
            </RevealItem>
          ))}
        </RevealGroup>

        {/* Certifications */}
        <Reveal className="mt-16 flex flex-col items-center gap-6 text-center">
          <span className="overline">
            <span className="h-px w-8 bg-gold/50" aria-hidden />
            Certifications &amp; Memberships
          </span>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            {certifications.map((c) => (
              <span
                key={c}
                className="font-display text-lg text-foreground/80 sm:text-xl"
              >
                {c}
              </span>
            ))}
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
