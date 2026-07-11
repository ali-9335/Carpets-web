import Image from "next/image";

import { craftSteps } from "@/config/content";
import { Section, Container, SectionHeader } from "@/components/ui/section";
import { Reveal, RevealImage } from "@/components/animations/reveal";
import { cn } from "@/lib/utils";

interface CraftProps {
  withHeader?: boolean;
  limit?: number;
}

export function Craft({ withHeader = true, limit }: CraftProps) {
  const steps = limit ? craftSteps.slice(0, limit) : craftSteps;

  return (
    <Section id="craft">
      <Container>
        {withHeader ? (
          <SectionHeader
            overline="Craftsmanship"
            title="Made entirely by hand, as it has been for centuries"
            subtitle="A single rug can pass through dozens of hands across many months. This is the slow, deliberate art of the handmade carpet."
          />
        ) : null}

        <div className="mt-20 flex flex-col gap-20 lg:gap-28">
          {steps.map((step, i) => (
            <div
              key={step.number}
              className={cn(
                "grid items-center gap-10 lg:grid-cols-2 lg:gap-20",
                i % 2 === 1 && "lg:[&>*:first-child]:order-2",
              )}
            >
              <RevealImage className="relative aspect-[4/3]">
                <Image
                  src={step.image}
                  alt={step.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </RevealImage>

              <Reveal direction={i % 2 === 1 ? "right" : "left"}>
                <span className="font-display text-5xl text-gold/40 sm:text-6xl">{step.number}</span>
                <h3 className="mt-4 font-display text-3xl font-normal sm:text-4xl">{step.title}</h3>
                <div className="rule-gold my-6 max-w-[4rem]" />
                <p className="measure text-base leading-relaxed text-muted-foreground sm:text-lg">
                  {step.description}
                </p>
              </Reveal>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
