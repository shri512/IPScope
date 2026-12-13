# IPScope

**Explore the Network. Understand the Address.**

IPScope is an open-source IP intelligence tool. Look up any public IPv4 or IPv6 address to inspect its geolocation, ISP, organization, ASN, timezone, and approximate coordinates — plotted on an interactive dark map.

This repository is both the working tracker **and** its project website: a modern, dark developer-oriented landing page that embeds the live tool.

---

## Features

Every capability below is implemented and working — nothing is mocked.

- **IPv4 & IPv6 lookup** with client-side validation
- **Visitor IP lookup** — one click to resolve your own public address
- **Geolocation** — country, region, city, postal code, latitude/longitude
- **ISP & organization** intelligence
- **ASN** information for the address's routing network
- **Interactive Leaflet map** with dark Esri tiles (no map API key)
- **Recent lookups** persisted in `localStorage` (up to 12)
- **Copy IP / copy details** and replay from history
- Loading, error, and empty states throughout

## Website sections

1. **Hero** — animated canvas network globe with live telemetry cards
2. **Live IP Tracker** — the real lookup tool, embedded and fully functional
3. **Features** — what the tracker actually does
4. **Architecture** — end-to-end data-flow and module map
5. **Technology Stack** — the libraries the project really ships with
6. **Showcase** — genuine screenshots, how-it-works, roadmap, GitHub link

The animated globe is a hand-written `<canvas>` renderer (no 3D library), paused when offscreen and respecting `prefers-reduced-motion`.

## Requirements

- Node.js 20+
- npm

## Setup

```bash
npm install
```

No API key is required. Lookups use [ipwho.is](https://ipwho.is) over HTTPS.

To point at a different compatible endpoint, copy `.env.example` to `.env` and set:

```
VITE_IP_API_BASE=https://ipwho.is
```

## Run locally

```bash
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  App.tsx                 Landing page composition
  api/ipLookup.ts         IP lookup HTTP client (live ipwho.is)
  hooks/
    useIpLookup.ts        Lookup + history state
    useInView.ts          Scroll-reveal / reduced-motion helpers
  components/             Tracker UI (search, cards, map, history, status)
  components/site/        Marketing site sections (hero, features, etc.)
  types/ip.ts             Shared types
  utils/                  Validation, history storage, clipboard
public/screenshots/       Real captures used in the Showcase section
```

## Deployment — GitHub Pages

The site is a static SPA and deploys to GitHub Pages automatically.

1. Push to `main`.
2. In **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**.
3. The workflow at `.github/workflows/deploy.yml` builds with `VITE_BASE=/IPScope/`
   and publishes `dist/` on every push to `main`.

The app is served from `https://<user>.github.io/IPScope/`. Vite's `base` is derived
from the `VITE_BASE` env var, so asset and screenshot URLs resolve correctly under that
sub-path.

**Custom domain or user/org root site?** Set `VITE_BASE=/` when building (the workflow
already respects this env var — edit it in `.github/workflows/deploy.yml`).

### Alternative hosts

Because the build is fully static, it also deploys unchanged to Netlify, Vercel,
Cloudflare Pages, or any static host. For a root-domain deploy, build with
`VITE_BASE=/ npm run build` and publish the `dist/` folder.

## Notes

IP geolocation is approximate. It can identify a city, region, or ISP network — not an
exact home or street address.

The free ipwho.is service is rate-limited. If lookups start failing, wait a moment and
try again, or set `VITE_IP_API_BASE` to your own proxy.


## Click to visit site 
https://shri512.github.io/IPScope/
