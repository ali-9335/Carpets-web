import type { Metadata } from "next";

import { siteConfig } from "@/config/site";
import { PageHero } from "@/components/layout/page-hero";
import { Collections } from "@/components/sections/collections";
import { Materials } from "@/components/sections/materials";
import { Cta } from "@/components/sections/cta";

export const metadata: Metadata = {
  title: "Collections",
  description: `Explore the ${siteConfig.name} collections — modern, contemporary, traditional, hand-knotted, hand-tufted, custom and luxury hospitality carpets, all made to order.`,
  alternates: { canonical: "/collections" },
};

export default function CollectionsPage() {
  return (
    <>
      <PageHero
        crumb="Collections"
        overline="Our Collections"
        title="Collections"
        subtitle="Seven distinct worlds of handmade carpets — each piece made to order, in your design, dimension and colourway."
        image="https://images.unsplash.com/photo-1604754742629-3e5728249d73?auto=format&fit=crop&w=2000&q=72"
      />

      <Collections />
      <Materials />

      <Cta
        overline="Bespoke by Nature"
        title="Don't see it? We'll weave it"
        subtitle="Every collection can be customised — or created from scratch. Share your vision and we'll develop samples for you."
        topic="custom"
        primaryLabel="Discuss a Custom Rug"
      />
    </>
  );
}
