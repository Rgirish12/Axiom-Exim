# Axiom Exim

International B2B website for **Axiom Exim** — *Delivering Quality Across Borders*.

## Current Status

- **Phase 1 (Complete):** Base Astro + TypeScript + Tailwind CSS v4 setup.
- **Phase 2 (Complete):** Original unaltered logo received; user confirmed product photos will be added later and requested a generated unbranded port showcase image for the Homepage hero.
- **Phase 3 (Approved):** Master website strategy approved.
- **Phase 4 (Built):** Bilingual (`en` & `mr`) responsive website built from scratch with zero stock product photos, zero invented claims/certifications, and hidden Testimonials until verified client feedback is supplied.

## Pages Built

| Page | English | Marathi |
| :--- | :--- | :--- |
| Home / होम | `/` | `/mr/` |
| About Us / आमच्याबद्दल | `/about` | `/mr/about` |
| Services / Products / सेवा / उत्पादने | `/products-services` | `/mr/products-services` |
| Contact Us / संपर्क करा | `/contact` | `/mr/contact` |
| Testimonials / ग्राहक अभिप्राय | *Hidden until real feedback is added* | *Hidden until real feedback is added* |

## Configuration

Copy `.env.example` to `.env` before deploying:

- `SITE_URL` — Production domain (e.g. `https://axiomexim.com`). Enables `@astrojs/sitemap`, canonical URLs, and bidirectional `hreflang` (`en`, `mr`, `x-default`).
- `PUBLIC_FORM_ENDPOINT` — Real form delivery endpoint (compatible with **Formspree**, **Web3Forms**, or a custom JSON API endpoint forwarding enquiries to `axiomexim18@gmail.com`). While blank, the form validates all 10 fields and offers instant pre-filled WhatsApp and Email fallback buttons so no lead is lost.

## Adding Future Assets & Content

- **Product Photos:** Save real owned product photos under `src/assets/products/` (e.g. `fresh-bananas.jpg`) and pass the imported asset via the `image` prop on [`ProductCard.astro`](src/components/ProductCard.astro) — or migrate entries into `src/content/products/` matching [`src/content.config.ts`](src/content.config.ts).
- **Catalogues / Blog / Markets / Certifications:** Ready-to-use collection schemas are configured in `src/content.config.ts`.
- **Testimonials:** Keep `src/content/testimonials/` empty until real verified customer quotes are available; only then add the route and enable its navigation link.

## Scripts

```bash
npm run dev      # Start local development server
npm run check    # Run Astro & TypeScript diagnostics
npm run build    # Build production static output to dist/
npm run preview  # Preview production build locally
```
