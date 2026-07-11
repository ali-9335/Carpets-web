import type { Metadata } from "next";

import { siteConfig } from "@/config/site";
import { PageHero } from "@/components/layout/page-hero";
import { Story } from "@/components/sections/story";
import { Values } from "@/components/sections/values";
import { Stats } from "@/components/sections/stats";
import { Testimonials } from "@/components/sections/testimonials";
import { Cta } from "@/components/sections/cta";

const years = new Date().getFullYear() - siteConfig.meta.foundedYear;

export const metadata: Metadata = {
  title: "About Us",
  description: `The story of ${siteConfig.name} — ${years}+ years of family-run, handmade carpet craftsmanship from Bhadohi, India, built on heritage, artisans and sustainability.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumb="About"
        overline="Our House"
        title="About Kaaru"
        subtitle="A family business, a community of artisans and a quiet ambition — to make the world's most beautiful handmade carpets."
        image="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=2000&q=72"
      />

      <Story />
      <Values />
      <Stats />
      <Testimonials />

      <Cta
        overline="Work With Us"
        title="Become a Kaaru partner"
        subtitle="Join the architects, hoteliers and retailers who trust us to ground their finest spaces."
        topic="trade"
        primaryLabel="Enquire on WhatsApp"
      />
    </>
  );
}
