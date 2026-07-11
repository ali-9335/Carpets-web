import type { Metadata } from "next";

import { siteConfig } from "@/config/site";
import { PageHero } from "@/components/layout/page-hero";
import { ExportFacts } from "@/components/sections/export-facts";
import { ExportProcess } from "@/components/sections/export-process";
import { Projects } from "@/components/sections/projects";
import { Stats } from "@/components/sections/stats";
import { Cta } from "@/components/sections/cta";

export const metadata: Metadata = {
  title: "Export",
  description: `Export with ${siteConfig.name} — 45 years of experience shipping handmade carpets to 40+ countries, with full documentation, flexible MOQ and worldwide logistics.`,
  alternates: { canonical: "/export" },
};

export default function ExportPage() {
  return (
    <>
      <PageHero
        crumb="Export"
        overline="Global Export"
        title="Worldwide, with ease"
        subtitle="A manufacturer built for international trade — countries served, capacity, lead times, certifications and logistics, all handled in-house."
        image="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=2000&q=72"
      />

      <ExportFacts withHeader={false} />
      <ExportProcess />
      <Stats />
      <Projects />

      <Cta
        overline="Trade Enquiry"
        title="Let's discuss your requirement"
        subtitle="Importer, retailer, hotelier or designer — share your project and our export team will respond within 24 hours."
        topic="trade"
        primaryLabel="Start a Trade Enquiry"
      />
    </>
  );
}
