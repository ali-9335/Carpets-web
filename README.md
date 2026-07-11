# Kaaru — Luxury Carpet Exporter Website Template

A production-ready, fully responsive **multi-page** website for a premium handmade-carpet manufacturer & exporter. A calm, editorial luxury experience designed to impress international buyers, architects, hotels and retailers — built to look like a global interior brand, not a typical exporter site.

![Kaaru](public/favicon.svg)

## ✨ Highlights

- **A luxury B2B experience** — Home, Collections, Craftsmanship, Export, About & Contact, each with its own editorial layout. Not ecommerce — no prices, no cart, just storytelling and trade enquiries.
- **Calm, premium identity** — warm white (#FAF9F6), charcoal (#1F1F1F), antique gold (#B08D57) and walnut (#5A4632), an elegant **Marcellus** serif display with an understated **Mulish** sans, massive white space, large photography and slow image reveals.
- **100% frontend-only** — no backend, no database, no email service. Every catalogue, trade and custom enquiry is handled through **WhatsApp**.
- **One-file rebranding** — edit `src/config/site.ts` to change the whole site.
- **Fully responsive & accessible** — mobile-first, keyboard-friendly, reduced-motion aware, active-route highlighting.
- **SEO ready** — per-page metadata, Open Graph, Twitter cards, schema.org JSON-LD (Organization/LocalBusiness + FAQ), `robots.txt`, `sitemap.xml`, web manifest and a dynamic OG image.
- **Optimised images** via `next/image` (AVIF/WebP, lazy loading).

## 🧱 Tech Stack

| Concern        | Choice                          |
| -------------- | ------------------------------- |
| Framework      | Next.js 15 (App Router)         |
| UI library     | React 19 + TypeScript           |
| Styling        | Tailwind CSS + CSS variables    |
| Components     | shadcn/ui pattern (Radix UI)    |
| Animation      | Framer Motion                   |
| Icons          | Lucide React                    |
| Enquiries      | WhatsApp deep links (no forms)  |

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Build for production:

```bash
npm run build && npm run start
```

## 📄 Pages

| Route             | Purpose                                                              |
| ----------------- | ------------------------------------------------------------------- |
| `/`               | Home — hero, stats, collections, why-us, craft, materials, export, projects, reviews, CTA. |
| `/collections`    | The seven collections + materials.                                |
| `/craftsmanship`  | The handmade process, materials & promises.                       |
| `/export`         | Export facts, certifications, process, projects.                  |
| `/about`          | Heritage story, values, stats, reviews.                          |
| `/contact`        | WhatsApp-first contact, factory address, map & FAQ.              |

## 💬 WhatsApp — how enquiries work

There are **no forms** and **no email integrations**. Every "Enquire / Catalogue / Trade" button opens WhatsApp with a pre-filled message, and a floating WhatsApp button is present on every page.

Configure it in one place — `src/config/site.ts`:

```ts
contact: {
  whatsapp: "919876543210",        // international format, digits only
  whatsappMessage: "Hello Kaaru, ...",
},
whatsappMessages: {
  enquiry:   "Hello Kaaru, I have an enquiry:",
  catalogue: "Hello Kaaru, I'd like to request your catalogue...",
  trade:     "Hello Kaaru, I'm a buyer / importer interested in a partnership...",
  custom:    "Hello Kaaru, I'd like to discuss a custom rug project...",
  quote:     "Hello Kaaru, I'd like to request a quotation...",
},
```

CTAs use the `<WhatsAppButton topic="catalogue">` component or the `getWhatsAppLink(topic)` helper (which also accepts a custom string) — collection buttons even inject the specific collection — so links are generated from a single source.

## ⚙️ Configuration

Copy the example environment file (only the site URL is needed):

```bash
cp .env.example .env.local
```

| Variable                | Purpose                                        |
| ----------------------- | ---------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`  | Canonical site URL (SEO, sitemap, Open Graph). |

## 🎨 Rebranding for a new client

Almost everything lives in two files:

1. **`src/config/site.ts`** — business name, tagline, phone, **WhatsApp number & messages**, email, factory address, hours, social links, navigation and SEO copy.
2. **`src/config/content.ts`** — collections, why-us reasons, craft steps, materials, export facts & process, certifications, projects, testimonials, values and FAQs.

To change the **colour palette**, edit the HSL CSS variables in `src/app/globals.css` (`:root`) — the warm white, charcoal, antique gold and walnut tokens. To change **fonts**, swap the `next/font` imports in `src/app/layout.tsx`. Replace `public/favicon.svg` with the client's logo and update `src/components/layout/logo.tsx`.

## 📁 Project Structure

```text
src/
├── app/
│   ├── layout.tsx          # Root layout, fonts, metadata, nav, footer, JSON-LD
│   ├── page.tsx            # Home page
│   ├── collections/page.tsx
│   ├── craftsmanship/page.tsx
│   ├── export/page.tsx
│   ├── about/page.tsx
│   ├── contact/page.tsx    # Contact page (WhatsApp + map + FAQ)
│   ├── globals.css         # Design tokens + base styles
│   ├── opengraph-image.tsx # Dynamic social share image
│   ├── robots.ts / sitemap.ts / manifest.ts
│   └── not-found.tsx       # Custom 404
├── components/
│   ├── ui/                 # Primitives (button, accordion, section, whatsapp-button…)
│   ├── layout/             # Navbar, footer, page-hero, floating actions, logo
│   ├── sections/           # Page sections (hero, collections, craft, export, projects…)
│   ├── animations/         # Framer Motion reveal helpers
│   └── seo/                # JSON-LD structured data
├── config/                 # site.ts + content.ts (edit these!)
└── lib/                    # utils
```

## 📈 Performance & Accessibility

- All pages statically rendered for a fast first load.
- Optimised, lazy-loaded imagery and `next/font` self-hosted fonts.
- Semantic HTML, ARIA labels, breadcrumbs, a skip link and active-route indication.
- `prefers-reduced-motion` respected throughout.

## 📝 License

This template is provided for use in client projects. Replace all placeholder content, images and branding before going live. Unsplash images are used as royalty-free placeholders — confirm licensing or swap for the client's own assets in production.
