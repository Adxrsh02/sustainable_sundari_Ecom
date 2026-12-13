---
name: "Sustainable Sundari by Sayra"
description: "Romantic, airy, affordable-luxury Indian jewellery design system pairing high-contrast editorial serif headings with soft blush surfaces and magenta accents."
---

## Overview

**Sustainable Sundari by Sayra** is an Indian affordable-luxury jewellery brand for modern women aged 18–35. Its tagline — *"Jewellery that feels like YOU"* — and core values (**Strong • Real • Beautiful**) guide a soft, romantic, and graceful visual language.

The aesthetic blends **Editorial Minimalism** with **Romantic Softness**: generous ivory breathing room, delicate botanical leaf line-art at 5–10% opacity, soft watercolor blush glows, thin champagne gold dividers, and crisp high-contrast serif typography. Every surface feels light, luminous, and skin-safe—festive yet effortless for everyday wear.

## Colors

The palette is anchored by **Primary Magenta** and **Deep Berry** for brand identity and primary actions, grounded by **Ivory White**, **Petal Mist**, and **Blush Pink** surfaces with **Ink Black** body copy. **Champagne Gold** is reserved strictly for thin 1px–2px accents, dividers, and subtle sparkle details—never as a heavy fill or text color on light backgrounds.

```yaml
colors:
  primary-magenta: "#C2187A"
  on-primary-magenta: "#FFFFFF"
  deep-berry: "#8E1A5C"
  on-deep-berry: "#FFFFFF"
  blush-pink: "#F8D7E3"
  on-blush-pink: "#1F1A1D"
  petal-mist: "#FDF1F5"
  on-petal-mist: "#1F1A1D"
  ivory-white: "#FFFFFF"
  on-ivory-white: "#1F1A1D"
  ink-black: "#1F1A1D"
  champagne-gold: "#C9A46A"
  muted-plum: "#534248"
  subtle-rose: "#6C5A60"
  rose-hairline: "#F5DCE3"
  blush-border: "#D8C0C8"
  light:
    primary: "#C2187A"
    on-primary: "#FFFFFF"
    secondary: "#8E1A5C"
    on-secondary: "#FFFFFF"
    surface: "#FFFFFF"
    on-surface: "#1F1A1D"
    surface-container-low: "#FDF1F5"
    surface-container: "#F8D7E3"
    outline: "#A39097"
    outline-variant: "#F5DCE3"
```

## Typography

A three-voice typographic hierarchy:
- **Headline (`Playfair Display`)**: High-contrast editorial serif for hero titles, brand wordmark ("Sundari"), and section headings.
- **Accent (`Great Vibes`)**: Delicate calligraphic script used sparingly for intimate flourishes like *"by Sayra"*, *"Sustainable"*, and *"new"*.
- **Body & UI (`Poppins`)**: Clean, geometric sans-serif with generous x-height for 14–16px body copy, navigation, trust badges, and uppercase micro-labels with wide letter-spacing.

Every display and headline level above `32px` has an explicit `-mobile` counterpart for `390px` viewports.

```yaml
typography:
  display-lg:
    fontFamily: "Playfair Display"
    fontSize: 56px
    fontWeight: 600
    lineHeight: 64px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Playfair Display"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Playfair Display"
    fontSize: 40px
    fontWeight: 600
    lineHeight: 48px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Playfair Display"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.2px
  headline-md:
    fontFamily: "Playfair Display"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: 0px
  script-accent:
    fontFamily: "Great Vibes"
    fontSize: 28px
    fontWeight: 400
    lineHeight: 34px
    letterSpacing: 0.5px
  script-sm:
    fontFamily: "Great Vibes"
    fontSize: 20px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0.25px
  body-lg:
    fontFamily: "Poppins"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Poppins"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 21px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Poppins"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0.25px
  label-md:
    fontFamily: "Poppins"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.5px
  label-caps:
    fontFamily: "Poppins"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 1.6px
```

## Layout & Spacing

- **Mobile (`390px`)**: Fluid full-width layout with `16px` horizontal page margins, `44px` minimum touch targets on all header and interactive controls, and horizontally scrollable rails for category chips and the trust strip.
- **Desktop (`1440px`)**: Centered `1280px` max-width content container within full-bleed `1440px` sections (`32px`–`64px` outer breathing room), 12-column grid for asymmetric hero split (`5` cols copy left / `7` cols editorial photo right) and 4-column trust strip.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 16px
  page-margin-desktop: 64px
```

## Elevation & Depth

Hierarchy is conveyed primarily through **tonal surface shifts** (`#FFFFFF` Ivory White -> `#FDF1F5` Petal Mist -> `#F8D7E3` Blush Pink) and whisper-thin `1px` rose hairlines (`#F5DCE3`), paired with **soft, diffused ambient shadows** tinted with warm berry/rose (`0 8px 28px rgba(142, 26, 92, 0.08)` on sticky scroll headers and hero cards). Heavy drop shadows, harsh gradients, and neon glows are strictly forbidden.

## Shapes

Generous, feminine curvature with pill-shaped interactive controls and soft-cornered media frames (`16px`–`24px`).

```yaml
rounded:
  sm: 8px
  DEFAULT: 16px
  md: 16px
  lg: 20px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is graceful, fluid, and unhurried—like silk settling. Carousel transitions pair a gentle fade and horizontal slide (`600ms cubic-bezier(0.22, 1, 0.36, 1)`) with a subtle Ken Burns slow zoom (`7000ms ease-out`) on the active hero photograph. Navigation links reveal a thin `1.5px` magenta underline from left to right on hover (`250ms ease-out`). All animations respect `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 200ms
    delay: 0ms
    timingFunction: ease-out
  nav-underline:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  hero-slide:
    duration: 600ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  ken-burns:
    duration: 7000ms
    delay: 0ms
    timingFunction: ease-out
```

## Voice & Content Strategy

- **Tone of voice**: Warm, poised, empowering, and intimate—never loud, salesy, or generic. Speak directly to the modern Indian woman celebrating both everyday moments and festive occasions.
- **Capitalisation**: Title Case for collection names, navigation items, and primary CTAs (*"Shop Festive"*, *"Explore Collection"*); uppercase with wide tracking (`1.6px`) for announcement bar micro-copy; lowercase delicate script for *"new"* and *"by Sayra"*.
- **Currency & Trust**: Always format Indian Rupees with the `₹` symbol and no unnecessary decimals (`₹499`, `₹999`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Banner** → `@components/banner.html` — `banner-info`, `banner-with-action`, `banner-dismissible`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
