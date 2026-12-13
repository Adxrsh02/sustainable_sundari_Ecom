# Sustainable Sundari by Sayra

**Jewellery that feels like YOU** · Strong • Real • Beautiful

A mobile-first e-commerce storefront for an Indian affordable-luxury jewellery brand: skin-safe, anti-tarnish necklaces, earrings, bracelets and rings for the modern woman.

**Live preview:** _coming soon_ <!-- TODO: add the Cloudflare Workers URL after the first deploy -->

## Tech stack

| Layer          | Technology                                      | Status                         |
| -------------- | ----------------------------------------------- | ------------------------------ |
| Framework      | Next.js 16 (App Router, Server Components)      | In use                         |
| Language       | TypeScript (strict)                             | In use                         |
| Styling        | Tailwind CSS v4                                 | In use                         |
| Smooth scroll  | Lenis (mouse and trackpad only)                 | In use                         |
| Hosting        | Cloudflare Workers via `@opennextjs/cloudflare` | Runs locally, not yet deployed |
| Database       | Cloudflare D1                                   | Planned                        |
| Object storage | Cloudflare R2                                   | Planned                        |
| Authentication | Auth.js (Google)                                | Planned                        |
| Payments       | Razorpay                                        | Planned                        |

## Features

### Done

- [x] Announcement bar with rotating offers
- [x] Sticky header with accessible mobile menu (focus trap, Esc to close)
- [x] Hero carousel: three slides, separate mobile and desktop crops, swipe, keyboard, reduced-motion support
- [x] Category chips on mobile and tablet
- [x] Trust strip and brand tagline
- [x] Placeholder pages for all navigation routes
- [x] Image pipeline (AVIF, WebP, JPEG)
- [x] SEO basics: metadata, Open Graph, Organization JSON-LD
- [x] Cloudflare Workers build and local preview

### Roadmap

- [ ] First production deploy and custom domain
- [ ] "Shop by Collection" section
- [ ] Product catalogue and product pages (D1)
- [ ] Product media on R2
- [ ] Search
- [ ] Sign in with Google (Auth.js)
- [ ] Wishlist and cart (the header counts are placeholders today)
- [ ] Checkout with Razorpay and Cash on Delivery
- [ ] Order history and admin tools
- [ ] Sitemap and robots.txt

## Folder structure

```
app/                Routes, root layout, global styles and theme tokens
components/
  layout/           Header, navigation, mobile menu, announcement bar, smooth scroll
  home/             Category chips, hero carousel, trust strip, tagline
  ui/               Picture and other shared pieces
  icons/            Inline SVG icons
lib/                Site content, JSON-LD, generated image manifest
public/images/      Optimized images (committed)
scripts/            Image optimizer
design/stitch/      Design reference exports
```

## Prerequisites

- Node.js 22 or newer
- pnpm 11
- A Cloudflare account (only needed to deploy)

## Local setup

```bash
git clone https://github.com/Adxrsh02/sustainable_sundari_Ecom.git
cd sustainable_sundari_Ecom
pnpm install
pnpm dev
```

Open http://localhost:3000.

### Environment

| Variable               | Purpose                                                                          | Default                 |
| ---------------------- | -------------------------------------------------------------------------------- | ----------------------- |
| `NEXT_PUBLIC_SITE_URL` | Public site origin used in metadata, Open Graph and JSON-LD. Read at build time. | `http://localhost:3000` |

Put local values in `.env.local`. Env files are ignored by git; never commit secrets.

## Scripts

| Command                | Description                                                                                           |
| ---------------------- | ----------------------------------------------------------------------------------------------------- |
| `pnpm dev`             | Development server on port 3000                                                                       |
| `pnpm build`           | Production Next.js build (`pnpm start` serves it)                                                     |
| `pnpm preview`         | Build with OpenNext and run in the local Workers runtime (port 8787)                                  |
| `pnpm run deploy`      | Build and deploy to Cloudflare Workers (`run` is required: `pnpm deploy` is a different pnpm command) |
| `pnpm optimize-images` | Regenerate optimized images from the source photos                                                    |
| `pnpm lint`            | ESLint                                                                                                |
| `pnpm typecheck`       | TypeScript check                                                                                      |
| `pnpm format`          | Prettier                                                                                              |
| `pnpm cf-typegen`      | Regenerate Cloudflare binding types                                                                   |

## Image pipeline

`scripts/optimize-images.mjs` uses sharp to turn source photos in `images/` into AVIF (q55), WebP (q75) and JPEG (q80) files at several widths in `public/images/`, without upscaling. File names include a content hash, so they are cached for a year. It also writes `lib/images.generated.ts`, which the `<Picture>` component uses to render `srcset`, `sizes`, explicit dimensions and, for the hero, separate mobile and desktop crops.

The source photos in `images/` are **not in this repository** because of their size. The optimized files are committed, so building and deploying work without them. You only need the sources to add or change images; ask the maintainer for a copy.

## Performance targets

Measured on a mid-range Android phone over Slow 4G:

| Metric                          | Target   |
| ------------------------------- | -------- |
| Largest Contentful Paint (LCP)  | < 2.5 s  |
| Interaction to Next Paint (INP) | < 200 ms |
| Cumulative Layout Shift (CLS)   | < 0.1    |

## Deployment

The project is configured for Cloudflare Workers but has not been deployed yet.

1. Sign in: `pnpm exec wrangler login`
2. Set `NEXT_PUBLIC_SITE_URL` to the production URL.
3. Check the production build in the Workers runtime: `pnpm preview`
4. Deploy: `pnpm run deploy`

Notes:

- OpenNext recommends building on Linux or WSL; Windows works but is not fully supported.
- Do not enable Next.js `cacheComponents`. On Workers it currently makes every page return 500.

## License

Copyright © 2026 Sustainable Sundari by Sayra. **All rights reserved.** No part of this code, design or imagery may be copied, modified or distributed without written permission.
