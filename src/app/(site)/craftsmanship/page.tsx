import type { Metadata } from "next";

import { siteConfig } from "@/config/site";
import { PageHero } from "@/components/layout/page-hero";
import { Craft } from "@/components/sections/craft";
import { Materials } from "@/components/sections/materials";
import { Reasons } from "@/components/sections/reasons";
import { Cta } from "@/components/sections/cta";

export const metadata: Metadata = {
  title: "Craftsmanship",
  description: `The craft behind ${siteConfig.name} — hand-painted designs, hand-spun and dyed yarns, hand-knotting, washing, finishing and rigorous quality inspection.`,
  alternates: { canonical: "/craftsmanship" },
};

export default function CraftsmanshipPage() {
  return (
    <>
      <PageHero
        crumb="Craftsmanship"
        overline="The Art of the Handmade"
        title="Craftsmanship"
        subtitle="No machines. No shortcuts. Just the patient, generational skill of master artisans — knot by knot, thread by thread."
        image="https://images.unsplash.com/photo-1531835551805-16d864c8d311?auto=format&fit=crop&w=2000&q=72"
      />

      <Craft withHeader={false} />
      <Materials />
      <Reasons />

      <Cta
        overline="See It For Yourself"
        title="Visit the looms"
        subtitle="We welcome serious buyers and designers to tour our facilities. Arrange a visit or request a virtual walkthrough."
        topic="trade"
        primaryLabel="Arrange a Visit"
        image="https://images.unsplash.com/photo-1604754742629-3e5728249d73?auto=format&fit=crop&w=2000&q=72"
      />
    </>
  );
}
