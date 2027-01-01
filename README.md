# Axiom Exim

International B2B website for **Axiom Exim** — *Delivering Quality Across Borders*.

## Current Status

- **Phase 1 (Complete):** Project structure and base setup (`Astro`, `TypeScript`, `Tailwind CSS`). No design or content sections have been added yet.
- **Phase 2 (Waiting):** Awaiting official company logo, product photos, and brand material from the client.
- **Phase 3 (Pending):** Master website strategy (branding, design, SEO, international export marketing, structure, copy, colors, typography, image placement, handover).
- **Phase 4 (Pending):** Build the approved design with clean, reusable code.

## Tech Stack

- [Astro](https://astro.build/)
- [TypeScript](https://www.typescriptlang.org/) (strict mode)
- [Tailwind CSS](https://tailwindcss.com/) (v4 via `@tailwindcss/vite`)
- `@astrojs/sitemap` (auto-enabled once `SITE_URL` is configured)
- Built-in Astro i18n configured for English (`en`, default) and Marathi (`mr`)

## Project Structure

```text
├── public/                 # Static files (favicons, robots.txt in Phase 4)
├── src/
│   ├── assets/             # Client-supplied logo & product photos (Phase 2)
│   │   ├── brand/
│   │   └── products/
│   ├── components/         # Reusable UI components (Phase 4)
│   ├── content/            # Expandable content collections (Phase 4)
│   │   ├── blog/
│   │   ├── catalogues/
│   │   ├── certifications/
│   │   ├── markets/
│   │   ├── products/
│   │   └── testimonials/
│   ├── data/               # Structured configuration & constants (Phase 4)
│   ├── i18n/               # English & Marathi translation dictionaries (Phase 4)
│   ├── layouts/            # Shared page layouts (Phase 4)
│   ├── pages/              # English routes (/)
│   │   └── mr/             # Marathi routes (/mr/)
│   └── styles/             # Tailwind CSS entry & theme tokens
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

## Scripts

```bash
npm run dev      # Start local development server
npm run check    # Run Astro & TypeScript diagnostics
npm run build    # Build production static output to dist/
npm run preview  # Preview production build locally
```

## Environment Variables

See `.env.example` for optional configuration variables (domain URL for sitemap/canonical URLs, enquiry form endpoint).
