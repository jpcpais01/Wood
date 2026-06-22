# Wood Coffee Brunch — Website

A beautiful, high-converting single-page marketing & menu site for **Wood Coffee Brunch**, a premium specialty-coffee & brunch spot in Telheiras, Lisboa. Built mobile-first with an editorial, warm-minimalist aesthetic.

All client-facing copy is in European Portuguese (pt-PT).

## Tech stack

- **Next.js 14** (App Router, React Server Components)
- **Tailwind CSS 3** with a custom warm/organic design system
- **Framer Motion** for subtle scroll reveals & micro-interactions
- **shadcn/ui** primitives (Button, Tabs) on **Radix UI**
- **lucide-react** icons
- Fonts via `next/font`: **Playfair Display** (serif headings) + **Plus Jakarta Sans** (sans body)

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

Other scripts:

```bash
npm run build    # production build
npm run start    # serve the production build
npm run lint     # eslint
```

## Project structure

```
app/
  layout.tsx          # fonts, SEO metadata, <html lang="pt-PT">
  page.tsx            # section composition + JSON-LD structured data
  globals.css         # design tokens, base styles, helpers
components/
  ui/                 # shadcn primitives (button, tabs)
  site/               # navbar, hero, marquee, concept, menu-section,
                      # location, footer, reveal (motion helpers)
lib/
  site.ts             # brand contact info, hours, external links
  menu-data.ts        # menu categories & items (single source of truth)
  images.ts           # image manifest (Unsplash, swap for real photos)
  utils.ts            # cn() class helper
```

## Sections

1. **Navbar** — sticky `backdrop-blur` header, mobile drawer, `Reservar Mesa` CTA → TheFork.
2. **Hero** — asymmetric image composition, dual CTAs (`Ver Menu`, `Reservar no TheFork`).
3. **O Nosso Espaço** — narrative + image collage + experience pillars.
4. **Destaques da Ementa** — interactive shadcn Tabs with signature dishes, pricing & dietary markers.
5. **Visite-nos** — address, hours, transit/parking context, map card (Google Maps embed + graceful branded fallback).
6. **Footer** — final reservation CTA, social links, quick links, copyright.

## Customising

- **Menu items** — edit [`lib/menu-data.ts`](lib/menu-data.ts).
- **Contact details / hours / links** — edit [`lib/site.ts`](lib/site.ts) (TheFork & Instagram URLs live here).
- **Images** — the restaurant's real photos (from their TheFork listing) live in [`public/images`](public/images) (`wood-1`…`wood-9`) and are wired up in [`lib/images.ts`](lib/images.ts). TheFork had no coffee/interior/terrace shots, so the **Café** category still uses an Unsplash placeholder — drop a real coffee photo into `/public/images` and point `menuCafe` at it. `wood-2` and `wood-7` are spare photos not currently placed.
- **Colours / type scale** — [`tailwind.config.ts`](tailwind.config.ts) and the CSS variables in [`app/globals.css`](app/globals.css).
- **Phone number** is a placeholder in `lib/site.ts` — update `phoneDisplay` / `phoneHref` with the real one.

## Deploying to Vercel

1. Push this repo to GitHub/GitLab/Bitbucket.
2. Import it at [vercel.com/new](https://vercel.com/new) — Vercel auto-detects Next.js; no extra config needed.
3. Deploy. (Remote images are whitelisted in [`next.config.mjs`](next.config.mjs); add hostnames there if you introduce new image sources.)

> **Note:** The map uses Google's keyless `output=embed` iframe with a styled brand fallback, so it works out of the box without an API key.
