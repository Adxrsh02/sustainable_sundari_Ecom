@AGENTS.md

# Sustainable Sundari by Sayra: storefront

Mobile-first Indian affordable-luxury jewellery store. Tagline: "Jewellery that feels like YOU".
Values: Strong • Real • Beautiful.

## Non-negotiables

- **Mobile-first** (design at 390px, then 768 / 1024 / 1440). **No heavy UI libraries**: no component kits, slider libs, icon fonts, animation libs, or CSS-in-JS. Tailwind + small hand-written components only.
- **Server Components by default.** A component gets `"use client"` only if it needs state, effects or browser APIs, and it must stay tiny. Pass server-rendered markup to client controllers as `children` (see `components/home/CarouselController.tsx`).
- **Design source of truth:** `design/stitch/<section>/` (HTML + `*_design_system.md`). Match layout, spacing, colours, fonts and copy exactly. Read the export fully before building a section.
- Never use `next/image` (its optimizer does not run on Cloudflare Workers). Use `components/ui/Picture.tsx` with images from the pipeline.

## Stack

- Next.js 16 App Router + TypeScript strict, with `experimental.inlineCss` (Tailwind CSS is inlined into the HTML).
  - Read `node_modules/next/dist/docs/` before using unfamiliar Next APIs (see AGENTS.md).
  - **Keep `cacheComponents` off.** It is not supported on Cloudflare yet: every page returns 500 in workerd even though `next build` passes. Verify with `pnpm preview`, not only `pnpm build`.
- Tailwind CSS v4 (CSS-first config in `app/globals.css`, `@theme`). It scans only `app/`, `components/` and `lib/` (`source(none)` + `@source`).
- Lenis (smooth scroll) via `components/layout/SmoothScroll.tsx`. It is dynamically imported after idle, and skipped for reduced motion and touch devices.
- Deploy target: **Cloudflare Workers** via `@opennextjs/cloudflare` (`wrangler.jsonc`, `open-next.config.ts`).
- Later: D1 (DB), R2 (media + incremental cache), Auth.js (Google), Razorpay.
- Package manager: **pnpm** (`nodeLinker: hoisted` in `pnpm-workspace.yaml`, needed because OpenNext's bundler can't create pnpm's symlinks on Windows without admin/Developer Mode).

## Commands

| Command                                        | What it does                                                                |
| ---------------------------------------------- | --------------------------------------------------------------------------- |
| `pnpm dev`                                     | Next dev server (Turbopack), http://localhost:3000                          |
| `pnpm build && pnpm start`                     | Production build on Node (Lighthouse baseline)                              |
| `pnpm preview`                                 | OpenNext build + run in workerd (Workers runtime), http://localhost:8787    |
| `pnpm optimize-images`                         | Regenerate `public/images/**` + `lib/images.generated.ts` from `images/**`  |
| `pnpm lint` / `pnpm typecheck` / `pnpm format` | ESLint (flat config + prettier) / tsc / Prettier (+ tailwind class sorting) |
| `pnpm cf-typegen`                              | Regenerate `cloudflare-env.d.ts` after editing `wrangler.jsonc`             |

## Brand tokens (`app/globals.css` → Tailwind utilities)

Colours: `primary-magenta #C2187A`, `deep-berry #8E1A5C`, `blush-pink #F8D7E3`, `petal-mist #FDF1F5`, `ivory-white #FFFFFF`, `ink-black #1F1A1D`, `champagne-gold #C9A46A` (thin 1–2px accents only, never text or fills), `muted-plum #534248`, `subtle-rose #6C5A60`, `rose-hairline #F5DCE3`, `blush-border #D8C0C8`, `outline #A39097`.

Fonts (next/font, self-hosted WOFF2, `display: swap`):

- `font-headline`: Playfair Display 600, the only preloaded font.
- `font-script`: Great Vibes, used sparingly ("new", "by Sayra", "Sustainable").
- `font-body`: Poppins 400/500, latin + latin-ext (latin-ext carries `₹`).

Type scale (size/line-height/tracking/weight baked in):

- `text-display-lg` 56/64, `text-display-lg-mobile` 32/38
- `text-headline-lg` 40/48, `text-headline-lg-mobile` 28/34, `text-headline-md` 24/30
- `text-script-accent` 28/34, `text-script-sm` 20/24
- `text-body-lg` 16/24, `text-body-md` 14/21
- `text-label-lg` 14/20, `text-label-md` 12/16, `text-label-caps` 12/16 with 1.6px tracking (use with `uppercase`)

Radius: `sm` 8, `md` 16, `lg` 20, `xl` 24, `full`. Shadows: `shadow-header`, `shadow-card` (berry-tinted, 8% opacity). Easing: `ease-silk` (cubic-bezier(0.22,1,0.36,1)). Animation: `animate-ken-burns` (use with `motion-safe:`).

Voice: warm, poised, never salesy. Title Case for nav and CTAs; uppercase + wide tracking for micro-labels. Prices as `₹499` (no decimals).

## Folder structure

```
app/                  routes (layout.tsx = announcement + header + <main id="main-content">), globals.css, icon.png
components/layout/    header, nav, menu, announcement bar, smooth scroll
components/home/      home sections (chips, hero carousel, trust strip, shop by collection, tagline)
components/ui/        Picture, shared primitives
components/product|pdp|cart|wishlist|checkout|search/  shopping UI (client components only where needed)
components/icons/     inline Material Symbols (weight 300) SVGs. Add icons here; never load an icon font.
lib/                  products.ts (the only door to product data), store.ts (cart/wishlist), search.ts, pricing.ts, site.ts, images.generated.ts (generated; do not edit)
db/schema.sql         future D1 table, mirrors the Product type (not applied)
images/               SOURCE photos (not in git, 76 MB; keep a backup). Replace a file here, then run `pnpm optimize-images`.
public/images/        GENERATED AVIF/WebP/JPEG (committed), served with 1-year immutable cache
scripts/              optimize-images.mjs
design/stitch/        Stitch exports (reference only; excluded from Tailwind scanning and lint)
```

## Images

- Add or replace a source in `images/`, register it in the `RESPONSIVE` list in `scripts/optimize-images.mjs` (key, widths), then run `pnpm optimize-images`.
- Outputs are content-hashed (`name.<hash>-<w>w.<ext>`), which is why `/images/*` can be cached `immutable`. Never hand-edit or hand-name files in `public/images/`.
- Quality: AVIF q55, WebP q75, JPEG q80. Widths: hero 400/800/1200/1600; small thumbnails sized to their CSS box ×3 at most.
- Render with `<Picture image="key" alt="…" sizes="…" />`. Always give meaningful `alt` and an accurate `sizes`. Only the single LCP image per page gets `priority` (eager + fetchpriority=high + preload).
- Hero is art-directed: each slide has `hero-<name>-desktop.png.png` (4:3, >=768px; widths 800/1200/1600/2400, capped at source width) and `-mobile.png.png` (4:5, <768px; 400/800/1080). Pass `image` + `mobileImage` to `<Picture>`; the LCP slide preloads both with media queries.
- Category photos are square (`images/categories/category-<name>.png.png`, 160/320/480/720w), listed with alt text in `CATEGORIES` (`lib/site.ts`). "Shop by Collection" (desktop only) uses the first four, cropped to 3:4; set `styles` there to show a count badge. Add larger widths before reusing them at bigger sizes.
- Lighthouse Total Blocking Time on this laptop swings with host CPU speed (check `benchmarkIndex` in the report); compare runs only at similar values.

## Shop

- Demo catalogue: `lib/products.data.ts`. UI reads it only through the async functions in `lib/products.ts`, so D1 can replace it.
- Product photos: `images/Items/<Name>.avif` → `public/images/products/<slug>/` (200-1200w), registered in `scripts/optimize-images.mjs`.
- Client code never imports `lib/products.ts` (it pulls in the image manifest). Pass it a `ProductSummary` (`lib/types.ts`) instead.
- Cart and wishlist: `lib/store.ts` (localStorage, empty on the server, so no hydration mismatch). Overlays open through `lib/ui.ts` and load lazily (`components/cart/ShopOverlays.tsx`).
- Prices and totals come from `lib/pricing.ts`; the checkout server action re-prices from the catalogue and never trusts client prices.
- Payments plug into `lib/payments.ts` (server only). Nothing is charged or stored today.

## Performance rules (target: Slow 4G, mid-range Android)

- LCP < 2.5s, INP < 200ms, CLS < 0.1. Verify with Lighthouse mobile before calling UI work done.
- Minimal client JS: no new dependency without a clear need and a size check. Prefer CSS (scroll-snap, `:hover`, `details`) over JS.
- Defer everything non-critical: dynamic `import()` after idle, `loading="lazy"` below the fold.
- Every image has explicit width/height or an aspect-ratio box. No layout shift from fonts (next/font fallbacks) or late content.
- Long immutable cache for `/_next/static/*` and `/images/*` (`public/_headers` on Workers, `next.config.ts` headers on Node).
- No third-party scripts or fonts from external CDNs.

## Accessibility rules

- Touch targets ≥ 44px tall on mobile (≥ 24px wide minimum). WCAG AA contrast; gold is never text on light backgrounds.
- One `<h1>` per page. Semantic landmarks (`header`, `nav`, `main`, labelled `section`s). Skip link is in the layout.
- Respect `prefers-reduced-motion` (no autoplay, Ken Burns or Lenis). Anything that auto-moves must pause on hover/focus/hidden tab and have a pause control.
- Menus and dialogs: `aria-expanded`/`aria-controls`, focus trap, Esc closes and restores focus.

## SEO

- Root metadata and the Organization JSON-LD are in `app/layout.tsx` / `lib/jsonld.ts`. Each page sets `alternates.canonical`.
- Set `NEXT_PUBLIC_SITE_URL` to the production origin in the Cloudflare build settings (`metadataBase`, OG URLs, JSON-LD). Add social profile URLs to `sameAs` in `lib/jsonld.ts`.

## Git

- Default branch `main`, remote `origin` = github.com/Adxrsh02/sustainable_sundari_Ecom.

## Deploy and finishing a task

- **Never run `wrangler deploy` locally**, nor `pnpm run deploy` / `opennextjs-cloudflare deploy`. Cloudflare deploys the Worker `sustainable-sundari-ecom` from GitHub on every push to `main`.
- After each finished task: run `pnpm lint`, `pnpm typecheck` and `pnpm build`; only if all pass, commit and push to `main`. This is standing permission to push, and every push goes live.
- Live site: https://sustainable-sundari-ecom.10peakstudios.workers.dev
