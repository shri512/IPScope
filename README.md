# IPScope

A small React app for looking up IPv4 and IPv6 addresses. Search a public IP (or your own) to see country, city, ISP, ASN, timezone, coordinates, and an approximate map location.

## Features

- IPv4 and IPv6 lookup with input validation
- Visitor public IP lookup
- Result cards for geolocation and network details
- Interactive Leaflet map (Esri dark gray tiles, no API key)
- Recent lookups stored in `localStorage`
- Copy IP / copy details
- Loading, error, and empty states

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
  api/ipLookup.ts      IP lookup HTTP client
  components/          UI pieces (search, cards, map, history)
  hooks/useIpLookup.ts Lookup + history state
  types/ip.ts          Shared types
  utils/               Validation, history storage, clipboard
  App.tsx              Dashboard layout
```

## Notes

IP geolocation is approximate. It can identify a city, region, or ISP network — not an exact home address.

The free ipwho.is service is rate-limited. If lookups start failing, wait a moment and try again, or set `VITE_IP_API_BASE` to your own proxy.
