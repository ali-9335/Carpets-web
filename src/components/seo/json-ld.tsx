import { siteConfig } from "@/config/site";
import { faqs } from "@/config/content";

/**
 * Organization + WebSite structured data (schema.org).
 * Rendered site-wide from the root layout for SEO & rich results.
 */
export function CarpetJsonLd() {
  const { address, contact, social, meta, url, openingHoursSpec } = siteConfig;

  const org = {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness"],
    "@id": `${url}/#organization`,
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    alternateName: siteConfig.shortName,
    description: siteConfig.description,
    url,
    telephone: contact.phoneDisplay,
    email: contact.email,
    logo: `${url}/favicon.svg`,
    image: `${url}/opengraph-image`,
    slogan: siteConfig.tagline,
    foundingDate: String(meta.foundedYear),
    address: {
      "@type": "PostalAddress",
      streetAddress: `${address.line1}, ${address.line2}`,
      addressLocality: address.city,
      addressRegion: address.state,
      postalCode: address.postalCode,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: address.geo.latitude,
      longitude: address.geo.longitude,
    },
    hasMap: address.mapLink,
    areaServed: "Worldwide",
    knowsAbout: ["Handmade carpets", "Hand-knotted rugs", "Hand-tufted rugs", "Carpet export"],
    openingHoursSpecification: openingHoursSpec.map((spec) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: spec.days,
      opens: spec.opens,
      closes: spec.closes,
    })),
    sameAs: [social.instagram, social.linkedin, social.pinterest, social.youtube],
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }}
      />
    </>
  );
}

/** FAQ structured data — render only on the page that shows the FAQs. */
export function FaqJsonLd() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
    />
  );
}
