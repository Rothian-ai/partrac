# Image assets

Real imagery harvested from partrac.com is already in place:

- `photos/` — offshore-wind, substation-sunset, thames-barrier, marine-1…4,
  vlidar-at-sea, vlidar-data, safety-award, sector-*, coastal-*, etc. Used across the
  hero, services, sectors, projects, V-LiDAR, about and news pages.
- `clients/` — 24 real client logos (Equinor, RWE, SSE, TotalEnergies, Iberdrola,
  Ocean Winds, Vattenfall, E.ON, ESB, …) shown in the "Trusted across the marine
  economy" strip.

The `<Media>` component renders a real image when a `src` is supplied and falls back to a
captioned gradient placeholder otherwise, so any missing asset degrades gracefully.

**Optimisation note:** a few source JPGs are large (1–2.4 MB). For production, re-export at
~1600px wide as WebP/AVIF to cut page weight. Reference new files from `src/data/site.ts`.
