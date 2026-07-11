import { Hero } from "@/components/sections/hero";
import { Stats } from "@/components/sections/stats";
import { Collections } from "@/components/sections/collections";
import { Reasons } from "@/components/sections/reasons";
import { Craft } from "@/components/sections/craft";
import { Materials } from "@/components/sections/materials";
import { ExportFacts } from "@/components/sections/export-facts";
import { Projects } from "@/components/sections/projects";
import { Testimonials } from "@/components/sections/testimonials";
import { Cta } from "@/components/sections/cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <Collections limit={3} />
      <Reasons />
      <Craft limit={3} />
      <Materials />
      <ExportFacts />
      <Projects />
      <Testimonials />
      <Cta
        overline="Begin a Partnership"
        title="Bring our looms to your next project"
        subtitle="Request our catalogue or start a trade conversation — our export team replies within 24 hours."
        topic="catalogue"
        primaryLabel="Request the Catalogue"
      />
    </>
  );
}
