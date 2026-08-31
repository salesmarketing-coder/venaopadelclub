# Venao Padel Club — Landing Page

A premium, mobile-first landing page for Venao Padel Club (Playa Venao, Panamá), built with Next.js, React and Tailwind CSS.

## Tech stack

- **Next.js 16** (App Router, TypeScript)
- **Tailwind CSS v4**
- Self-hosted fonts via `@fontsource` (Big Shoulders Display + Inter) — no runtime calls to Google Fonts
- All content driven from `src/lib/config.ts` so you can update the business info without touching components

## Project structure

```
src/
  app/
    layout.tsx        # fonts, metadata, SEO, JSON-LD structured data
    page.tsx           # assembles all sections
    globals.css         # design tokens (brand colors, type, motion)
  components/
    Navbar.tsx
    Hero.tsx
    About.tsx
    BookCourt.tsx
    Lessons.tsx         # Padel lessons with Agustin
    PadelKids.tsx
    Gallery.tsx          # masonry gallery + lightbox
    Reviews.tsx          # Google Reviews — integration-ready
    Location.tsx         # embedded map, centered on club coordinates
    Contact.tsx
    Footer.tsx
    FloatingWhatsApp.tsx
    WhatsAppIcon.tsx
  lib/
    config.ts            # EDIT THIS for brand info, WhatsApp number, coordinates, prices
    useReveal.ts          # scroll-reveal animation hook
public/
  images/                 # club photography
.env.example
```

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build for production

```bash
npm run build
npm run start
```

## Deploy

The site is a standard Next.js app and deploys cleanly to **Vercel** (recommended, zero config):

1. Push this repo to GitHub/GitLab/Bitbucket.
2. Import it at https://vercel.com/new.
3. Add any environment variables from `.env.example` in the Vercel project settings (optional — see below).
4. Deploy.

It also works on any Node hosting platform that supports `next build && next start` (Netlify, Render, a VPS, etc.).

## Where to update things

All of the business-specific values live in **`src/lib/config.ts`**:

| What | Where |
|---|---|
| WhatsApp number | `contact.whatsappNumber` |
| WhatsApp pre-filled messages | `whatsappMessages` |
| Club coordinates | `coordinates` |
| Brand name / tagline | `brand` |
| Navigation links | `nav` |
| Agustin lesson pricing | `agustinPricing` |
| Padel Kids schedule/pricing | `kidsSchedule` |
| Google Place ID | `googlePlaces.placeId` (reads from `NEXT_PUBLIC_GOOGLE_PLACE_ID`) |

**Brand colors** live in `src/app/globals.css` under `:root` — `--color-venao-blue` (#074386) and `--color-venao-lime` (#e7f95d). Do not change these hex values without checking with the club.

**Images** live in `public/images/`. Filenames are referenced directly in each component (e.g. `Hero.tsx`, `Gallery.tsx`). Swap a file in place (same filename) to update a photo without touching code, or add new files and update the `src` path in the relevant component.

**Copy/text** is written directly in each component in `src/components/`. Nothing is invented beyond what was provided — prices, schedules and copy match the source material supplied.

## Google Maps

The Location section currently uses a **key-free Google Maps embed** (`https://www.google.com/maps?q=...&output=embed`), centered on the exact court coordinates (7.432523, -80.182689). This works out of the box with no configuration.

If you later want a fully custom-styled interactive map (custom marker icon, brand-colored map styling, clustering, etc.), you'll need the **Maps JavaScript API**:

1. Create a project in [Google Cloud Console](https://console.cloud.google.com/).
2. Enable **Maps JavaScript API**.
3. Create an API key, restrict it to your domain.
4. Add it to `.env.local` as `GOOGLE_MAPS_API_KEY=...`.
5. Replace the `<iframe>` in `src/components/Location.tsx` with a JS Maps API implementation (e.g. via `@vis.gl/react-google-maps`).

## Google Reviews

No official Google Business Profile / Place ID was found for Venao Padel Club at the time this site was built, so **no reviews are faked or hardcoded**. The Reviews section (`src/components/Reviews.tsx`) is built to activate once you provide a Place ID:

1. Confirm/create the club's Google Business Profile.
2. Find the Place ID: https://developers.google.com/maps/documentation/places/web-service/place-id
3. Add it to `.env.local`:
   ```
   NEXT_PUBLIC_GOOGLE_PLACE_ID=ChIJ...
   GOOGLE_MAPS_API_KEY=...
   ```
4. Enable the **Places API** in Google Cloud Console for that key.
5. Implement the live fetch inside `GoogleReviewsSummary()` in `src/components/Reviews.tsx` — a server route calling the Places API `Place Details` endpoint is the standard approach, since the Places API is not meant to be called directly from the browser with an unrestricted key.

Until then, the section shows a clean "not connected yet" state with a "See us on Google" link to the map — never fake review content.

## SEO

- Title, meta description, Open Graph and Twitter card tags are set in `src/app/layout.tsx`.
- `SportsActivityLocation` structured data (JSON-LD) is included with the club's name, coordinates and phone number.
- Update `siteUrl` in `layout.tsx` once you have a production domain.
- All images have descriptive `alt` text.

## Accessibility notes

- Visible focus rings (brand-lime) on all interactive elements.
- Semantic headings (`h1` → `h2`) throughout.
- Reduced-motion is respected (`prefers-reduced-motion`).
- Mobile menu and lightbox are keyboard-operable (Escape closes, arrow keys navigate the lightbox).

## What still needs real information from you

- **Google Business Profile / Place ID** — for the Reviews section (see above).
- **Social media links** — Instagram and Facebook are set in `config.ts` (`social`) and shown as icons in the footer.
- **Production domain** — update `siteUrl` in `src/app/layout.tsx`.
- Confirm the aerial bay photo (`public/images/venao-bay.png`) is actually Playa Venao before using it publicly — visually it wasn't fully verifiable against the exact club coordinates, so it's currently only used in the general Gallery, not the Location section.
