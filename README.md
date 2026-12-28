# Baskin Robbins — Reimagined

<p align="center">
  <img src="./public/assets/brand/BR-India.webp" alt="Baskin Robbins" width="240" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-15.5-000000?style=flat-square&logo=next.js&logoColor=white" alt="Next.js 15.5" />
  <img src="https://img.shields.io/badge/React-19-149ECA?style=flat-square&logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-6-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
  <img src="https://img.shields.io/badge/GSAP-3.15-88CE02?style=flat-square&logo=greensock&logoColor=000000" alt="GSAP 3.15" />
  <img src="https://img.shields.io/badge/Zustand-5-443E38?style=flat-square" alt="Zustand 5" />
</p>

An independent, frontend-focused redesign concept for Baskin Robbins India built with Next.js App Router, TypeScript, Tailwind CSS, GSAP, Lenis, Zustand, and Leaflet. The project combines editorial food photography, scroll-choreographed storytelling, and a layered image-based dessert builder in a responsive single-page experience.

## Live Demo

- **Production:** [https://baskin-robbins-reimagined-three.vercel.app/](https://baskin-robbins-reimagined-three.vercel.app/)

---

## Key Features

- **Cinematic video hero** with dual WebM/MP4 playback, edge-blended dark navy staging, and direct jump-to-flavour CTA.
- **Interactive signature flavour carousel** with 7 flavours, five-layer studio lighting and shadow choreography, floating ingredients, swipe navigation, and expandable tasting notes.
- **Scroll-driven cone assembly animation** (*From Scoop to Smile*) synchronizing 192 WebP frames on HTML5 Canvas with an interactive 4-stage timeline (`01 Cone`, `02 Scoop`, `03 Drizzle`, `04 Crunch`).
- **Real-time layered dessert customization** (*The Dessert Studio*) using a unified image-based renderer for both custom builds and presets.
- **Five dessert categories** (`Waffle Bowls`, `Cones`, `Sundaes`, `Milkshakes`, `Cups`) with base variants, scoop counts, sauces, toppings, and garnishes.
- **Eight predefined dessert presets** rendered through the same data-driven layered pipeline without overwriting active custom drafts.
- **Interactive flavour recommendation quiz** (*Find Your Flavour*) with multi-step selection and tailored matches.
- **Offers & combos** with accessible detail dialogs and an editorial **Our Process** timeline.
- **Animated spatial storytelling gallery** (*Our Story*) with elliptical orbital layout and scroll-linked depth.
- **Interactive store locator** powered by lazy-loaded Leaflet/OpenStreetMap with search by city, locality, or PIN, optional geolocation, and Google Maps directions links.
- **Responsive mobile experience** tuned across `320px–767px` with a sticky Dessert Studio preview, unclipped mobile carousel labels, and `44px+` touch targets.

---

## Technology Stack

| Layer | Technologies |
| --- | --- |
| Framework | Next.js `15.5` (App Router), React `19`, TypeScript |
| Styling | Tailwind CSS `4`, CSS Modules |
| Animation & Scrolling | GSAP `3.15` + ScrollTrigger, Lenis `1.3` |
| State Management | Zustand `5` |
| Graphics & Media | HTML5 Canvas API, WebP image assets, WebM (VP9) & MP4 (H.264) video |
| Maps | Leaflet `1.9` with OpenStreetMap tiles |
| Icons | Lucide React |

---

## Architecture Overview

The application is organized around feature ownership under `src/features/`, keeping `src/app/page.tsx` as a lightweight composition layer while sharing reusable primitives in `src/components/`, `src/hooks/`, `src/lib/`, `src/data/`, and `src/store/`.

### Project Structure

```text
.
├── public/
│   ├── assets/                 # Optimized WebP product, hero, story, offer, and UI assets
│   │   └── videos/             # Hero-1080p.webm (VP9) & Hero-1080p.mp4 (H.264)
│   ├── images/                 # Signature flavour scoop assets
│   ├── smile/                  # 192 scroll-synced WebP frames (000.webp–191.webp)
│   └── studio/                 # Supporting Dessert Studio media
└── src/
    ├── app/                    # Next.js App Router entry & /design-system route
    ├── components/             # Shared UI, layout, navigation, motion, and footer
    ├── data/                   # Typed flavours, categories, presets, combos, stores, links
    ├── features/
    │   ├── dessert-studio/     # Category carousel, builder controls, layered renderer
    │   ├── hero/               # Cinematic video hero & Pistachio Crunch preview
    │   ├── offers/             # Better Together combos & modal dialog
    │   ├── our-process/        # Interactive 3-step editorial timeline
    │   ├── our-story/          # Spatial orbital gallery
    │   ├── personalization/    # Find Your Flavour quiz
    │   ├── scoop-story/        # 192-frame Canvas scroll animation
    │   ├── signature-flavours/ # 7-flavour spotlight carousel & CSS lighting layers
    │   └── store-locator/      # Lazy Leaflet map & search UI
    ├── hooks/                  # Reduced-motion & isomorphic layout effect hooks
    ├── lib/                    # GSAP & Lenis configuration and shared helpers
    ├── providers/              # Global app providers
    ├── store/                  # Zustand builder state
    └── types/                  # Shared TypeScript interfaces
```

---

## Engineering Decisions

- **Feature-based folder structure** isolates each homepage section's components, configuration, styles, and renderers for maintainable iteration.
- **Shared layered image rendering pipeline** (`LayeredDessertRenderer`) unifies both Custom and Presets modes under one typed data model, removing duplicated rendering paths.
- **Data-driven dessert customization** maps bases, variants, scoops, sauces, toppings, garnishes, and all 8 presets to typed configuration tables (`src/data/dessert-customizer.ts`, `src/data/dessert-presets.ts`).
- **Deterministic topping placement** renders individual transparent ingredient pieces with stable coordinates and rotation wrappers so updating one topping does not jump or replay unrelated layers.
- **Dynamic imports for heavy interactive features** defer loading `DessertStudio` and `LocatorMap` (Leaflet) until requested or approaching the viewport.
- **Bounded animation frame caching** in `ScoopStory` keeps a sliding radius around the active frame index and clears cached bitmaps when offscreen.
- **Offscreen animation management** uses `IntersectionObserver` and visibility listeners to pause continuous animations outside the viewport or in background tabs.
- **Responsive asset delivery** pairs `next/image` sizing with mobile-specific layout regions so narrow viewports (`320px+`) avoid horizontal overflow and overlap.
- **Image and video optimization** converted product photography to alpha-preserving WebP, deduplicated identical assets, and re-encoded hero video sources to VP9 WebM and fast-start H.264 MP4.

---

## Performance Optimization

The table below distinguishes **repository/disk storage reductions** achieved during engineering cleanup from **browser JavaScript delivery** measured by `next build`.

| Metric | Before | After | Scope |
| --- | ---: | ---: | --- |
| Clean repository size | `959.88 MB` | `40.42 MB` | Repository storage on disk |
| `public/` directory size | `205.73 MB` | `39.51 MB` | Static asset storage on disk |
| Hero video assets (WebM + MP4) | `12.10 MB` | `5.53 MB` | Static video files on disk |
| Initial First Load JS (`/`) | — | `211 kB` | Browser JS bundle (`next build`, `103 kB` shared) |

*Note: Repository storage includes all 192 animation frames and every flavour/topping asset across the app; it is not the initial browser network transfer for a single page load.*

---

## Local Installation

### Requirements

- **Node.js:** `>= 18.18.0` (required by Next.js 15; verified locally on `v24.22.0`)
- **npm:** bundled with Node.js

No environment variables or external API keys are required to run the project locally.

### Setup

```bash
git clone <your-repo-url>
cd Baskin-Robbins-Antigravity
npm ci
npm run dev
```

Open `http://localhost:3000` in your browser.

---

## Available npm Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Next.js development server |
| `npm run build` | Create an optimized production build |
| `npm run start` | Serve the production build locally |
| `npm run lint` | Run ESLint across the repository |
| `npm run typecheck` | Run TypeScript type validation (`tsc --noEmit`) |

---

## Author

**Chakshu Arora**

---

## Disclaimer

This is an independent, unofficial redesign concept created for educational and portfolio purposes. Baskin Robbins and its associated trademarks belong to their respective owners. This project is not affiliated with or endorsed by Baskin Robbins.
