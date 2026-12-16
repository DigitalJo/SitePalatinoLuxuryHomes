# Palatino Luxury Homes: website

Astro 7 · React islands · Tailwind 4 · GSAP + Lenis · EN / EL / TR

## Run

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
```

Requires Node ≥ 22.23.4 (developed on Node 26 LTS).

## Structure

| Path | What |
| --- | --- |
| `src/i18n/ui.ts` | All interface text in English, Greek, Turkish; booking URL; contact details |
| `src/data/homes.ts` | The three residences: names, stories, amenities, stats (per language) |
| `src/data/leros.ts` | Leros page content (per language) |
| `src/assets/homes/<slug>/` | Curated photos; sorted by filename (01, 02, …). `01` is the cover |
| `src/views/` | Page templates shared by all languages |
| `src/pages/` | Routes: `/` (EN), `/el/…`, `/tr/…` |
| `src/scripts/motion.ts` | Smooth scroll, reveal and parallax animations |
| `src/components/Gallery.tsx` | Mosaic gallery + lightbox (React island) |
| `public/brand/` | Logo (emblem, wordmark, full) from the official FullLogo_Transparent.png |
| `src/assets/hero/` | Home hero slideshow photos |

## URLs

- `/`, `/el/`, `/tr/`: home
- `/homes/villa-kokkali/`, `/homes/alinda-beach-house/`, `/homes/alinda-suite/`
- `/leros/`, `/contact/`
- Old WordPress URLs redirect to the new ones (see `redirects` in `astro.config.mjs`).

## Booking

All "Book" buttons open Smoobu: https://booking.smoobu.com/9A1822721

## To do before launch

- Turkish copy: have a native speaker review `ui.ts`, `homes.ts`, `leros.ts`.
- Property names: Villa Kokkali / Alinda Beach House / Alinda Beach Suite. Keep them identical on Booking, Airbnb and Google.
- Hero slideshow: photos in `src/assets/hero/`, listed in `heroSlides` in `src/views/HomePage.astro` (the first loads first; `focus` sets the crop on phones). 6 s per slide, paused off-screen; reduced-motion visitors see a still.
- Optional: EmDash CMS (requires server output + Node adapter/SQLite or Cloudflare).

## Hosting (Cloudflare Pages)

Every push to `main` on GitHub is built and published by Cloudflare Pages.

- Build command: `npm run build` · Output directory: `dist` · Node version: from `.node-version`
- Redirects: real 301s live in `public/_redirects`; keep `redirects` in `astro.config.mjs` in sync (dev and fallback pages). `wrangler.jsonc` deploys `dist` as static assets, so Cloudflare no longer auto-adds the Astro adapter · Headers: `public/_headers`
- `public/.htaccess` is only used if the site is ever hosted on Apache again.
