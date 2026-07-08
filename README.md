# Partrac — Premium Web Experience

A cinematic, editorial reimagining of [partrac.com](https://www.partrac.com) — the marine-science
consultancy specialising in metocean, marine geoscience and survey expertise.

This is a **frontend-only** rebuild that preserves Partrac's brand, messaging, colours, logo and
positioning, while dramatically elevating the experience with premium design and tasteful motion.
_"The same company, five years ahead."_

## Stack

- **React 18** + **TypeScript** + **Vite 5**
- **Tailwind CSS** — design tokens for the preserved brand palette
- **Framer Motion** — scroll reveals, split-text, parallax, page transitions, animated stats
- **Lenis** — smooth inertia scrolling (respects `prefers-reduced-motion`)
- **React Router** — client-side routing with lazy-loaded, code-split pages
- **lucide-react** — iconography

## Getting started

```bash
npm install
npm run dev        # dev server (http://localhost:5173)
npm run build      # type-check + production build → dist/
npm run preview    # preview the production build
```

## Brand system (preserved)

Extracted directly from the live site and logo — see `tailwind.config.ts` and `src/index.css`.

| Token | Value | Role |
| --- | --- | --- |
| `slate` | `#333f48` | Primary dark / text |
| `coral` | `#ff585d` (hover `#e85156`) | Accent / CTAs |
| `sun` | `#f1d521` | Secondary accent |
| `teal` (light→deep) | `#87c9cd → #0a5763` | Logo wave / cinematic "abyss" gradients |

**Type:** `Bebas Neue` (display, condensed uppercase — the free equivalent of the brand's *Bebas
Kai*) paired with `Montserrat` (body). Loaded via Google Fonts in `index.html`.

## Project structure

```
public/
  logos/partrac-logo.svg     Real brand logo (unchanged)
  favicon.svg                Brand wave mark
  images/  videos/           Drop production assets here (see README in each)
src/
  data/site.ts               All content — copy kept verbatim from partrac.com
  lib/utils.ts               cn() + reduced-motion helper
  components/                Reusable primitives & motion system
    SmoothScroll, ScrollProgress, PageTransition, PageHero
    Reveal, SplitText, Magnetic, StatCounter, Marquee
    Navbar, Footer, Logo, Button, SectionHeading, Placeholder, VideoBackground
  pages/                     Home, Services, Sectors, VLidar, Projects, About, Contact, NotFound
  App.tsx                    Router + shell
  main.tsx                   Entry
```

## Assets & placeholders

No Base64 or embedded images — everything is referenced from `/public`. Anywhere a real
photograph or video belongs, a **clearly-labelled placeholder** is rendered (`<Placeholder>` /
`<VideoBackground>`), captioned with the intended subject. Drop files into `public/images` and
`public/videos` (see the READMEs there) and update the matching `src=` to go live. The hero and
V-LiDAR sections look for `/videos/hero-ocean.mp4` and `/videos/vlidar-buoy.mp4`.

## Notes

- The contact form is frontend-only (no backend wired). Point it at your form endpoint in
  `src/pages/Contact.tsx`.
- All motion degrades gracefully under `prefers-reduced-motion`.
- Pages are lazy-loaded and code-split for fast first paint.
- Content, services, sectors and messaging are unchanged from the live site — only the
  presentation has been elevated.
