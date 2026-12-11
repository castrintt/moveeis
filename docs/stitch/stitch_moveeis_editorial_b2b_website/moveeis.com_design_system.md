---
name: "moveeis.com — Editorial B2B Architecture"
description: "Architectural, tactile, Swiss-editorial design system for moveeis.com, blending Brazilian contemporary furniture craftsmanship from Ubá with executive B2B e-commerce intelligence."
---

## Overview

**moveeis.com** embodies architectural, tactile, editorial minimalism—inspired by European industrial design studios (such as Floema) and grounded in the contemporary Brazilian woodworking heritage of Ubá, Minas Gerais. It is neither a dark SaaS dashboard nor a retail furniture discount catalog. Every surface, hairline rule, and typographic proportion communicates executive rigor, curated selectivity, and 12-month commercial discipline.

- **Audience:** Furniture industry directors, commercial executives, and curated national e-commerce/marketplace partners.
- **Tone:** Authoritative, architectural, data-driven, and tactile.

## Colors

The palette anchors on Warm Architectural Ivory (`#F4F1EA`) and Soft Sand (`#EBE6DC`), contrasted by Matte Obsidian Charcoal (`#161514`) for deep manifesto and method chapters. Vibrant Solar Amber (`#F9B800`) is reserved with surgical restraint for key data highlights, active rules, the tilted "e" wordmark accent, and the monumental footer. Natural Brazilian Freijó Wood (`#C49664`) enters primarily through curated architectural photography.

```yaml
colors:
  warm-ivory: "#F4F1EA"
  soft-sand: "#EBE6DC"
  obsidian-charcoal: "#161514"
  stone-charcoal: "#1E1B1A"
  warm-graphite: "#635D58"
  subdued-graphite: "#57524E"
  solar-amber: "#F9B800"
  freijo-wood: "#C49664"
  hairline-stone: "#DED9CF"
  dark-hairline: "#32302F"
  light:
    surface: "#F4F1EA"
    on-surface: "#1E1B1A"
    surface-container: "#EBE6DC"
    on-surface-container: "#1E1B1A"
    on-surface-variant: "#635D58"
    primary: "#161514"
    on-primary: "#F4F1EA"
    accent: "#F9B800"
    on-accent: "#161514"
    outline: "#DED9CF"
  dark:
    surface: "#161514"
    on-surface: "#F4F1EA"
    surface-container: "#1E1B1A"
    on-surface-container: "#F4F1EA"
    on-surface-variant: "#AEAAA9"
    outline: "#32302F"
```

## Typography

A disciplined three-voice typographic system: **Plus Jakarta Sans** for monumental geometric headings and crisp institutional UI copy, **Instrument Serif** (italicized) for select editorial emphasis phrases inside display statements, and **JetBrains Mono** for numbered chapter indices (`01`–`05`), micro-eyebrows, and tabular growth metrics (`+177%`, `+89,62%`).

```yaml
typography:
  display-hero:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 68px
    fontWeight: 600
    lineHeight: 71px
    letterSpacing: -2.72px
  display-hero-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: -1.1px
  display-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 56px
    fontWeight: 600
    lineHeight: 60px
    letterSpacing: -2.24px
  display-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 30px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.9px
  display-quote:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 52px
    fontWeight: 500
    lineHeight: 57px
    letterSpacing: -1.8px
  display-quote-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 28px
    fontWeight: 500
    lineHeight: 34px
    letterSpacing: -0.75px
  serif-italic:
    fontFamily: "Instrument Serif"
    fontSize: 68px
    fontWeight: 400
    lineHeight: 71px
    letterSpacing: -1.36px
  serif-italic-mobile:
    fontFamily: "Instrument Serif"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 36px
    letterSpacing: -0.6px
  kpi-monumental:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 72px
    fontWeight: 600
    lineHeight: 74px
    letterSpacing: -2.88px
  kpi-monumental-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: -1.0px
  headline-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 40px
    fontWeight: 600
    lineHeight: 44px
    letterSpacing: -1.2px
  headline-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.6px
  headline-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.6px
  headline-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.4px
  body-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: -0.1px
  body-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  label-nav:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.96px
  mono-eyebrow:
    fontFamily: "JetBrains Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 1.1px
  mono-index:
    fontFamily: "JetBrains Mono"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0.4px
```

## Layout & Spacing

Strict asymmetric 12/24-column Swiss editorial grid at `1440px` desktop canvas width with `48px` outer horizontal padding (`page-margin`), `24px` column gutters, and generous vertical section rhythm (`96px`–`128px`). Full-bleed horizontal `1px` hairline dividers (`#DED9CF` on ivory, `#32302F` on charcoal, `#161514` at 20% opacity on Solar Amber) anchor the architectural alignment across every section.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 64px
  section-md: 96px
  section-lg: 128px
  page-margin: 48px
```

## Elevation & Depth

Flat architectural hierarchy driven by tonal surface contrast (`#F4F1EA` vs `#EBE6DC` vs `#161514` vs `#F9B800`) and crisp `1px` hairline rules. Floating metric cards and editorial preview overlays use a clean `12px` radius with an ultra-subtle ambient shadow (`0 16px 40px -12px rgba(22, 21, 20, 0.12)`) and zero clutter. Do not use heavy drop shadows, neon glows, or decorative glassmorphism blurs.

## Shapes

Buttons and structural frames use sharp architectural radii (`0px` or `2px`–`4px`) to reinforce the Swiss grid, while floating photographic preview cards and UI metric overlays use `12px` (`md`) for tactile warmth.

```yaml
rounded:
  none: 0px
  xs: 2px
  sm: 4px
  md: 12px
  full: 9999px
```

## Motion & Micro-interaction

Crisp, architectural transitions (`200ms` cubic-bezier) for hover underlines, directional arrow nudges (`translate-x-1`), and interactive row reveals in the Categories index. No decorative looping animations.

```yaml
motion:
  state-change:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  reveal:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

All interface copy is written in crisp, executive **Brazilian Portuguese**.
- **Tone:** Direct, strategic, anti-hype ("Produto bom exige estratégia à altura"). Avoids generic SaaS buzzwords.
- **Numbers:** Tabular numerals (`tabular-nums`) for all percentages (`+177%`, `+89,62%`), chapter indices (`01`–`05`), and durations (`12 Meses`).
- **CTAs:** Uppercase micro-tracked action phrases with directional arrow (`→`), e.g. `DIAGNÓSTICO DE CANAL →`, `ESTRUTURAR MINHA INDÚSTRIA →`.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **List** → `@components/list.html` — `list-single`, `list-two-line`, `list-leading-icon`, `list-trailing-action`, `list-interactive`, `list-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
