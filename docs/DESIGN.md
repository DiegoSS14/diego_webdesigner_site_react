---
name: "Diego Web Designer — Design System"
description: "Minimalist editorial design system pairing geometric sans-serif clarity with classic italic serif highlights for high-conversion landing pages."
---

## Overview

This design system embodies **Minimalist Editorial** sophistication tailored for **Diego — Web Designer**, focused on converting small businesses and independent professionals into WhatsApp leads. It pairs generous whitespace, crisp card boundaries, and high-contrast pill CTAs with an editorial typography contrast: clean geometric sans-serif (`Plus Jakarta Sans`) for structure and scannability, accented by italic serif (`Playfair Display`) for expressive emphasis.

The default polarity is **Light Mode** to convey transparency, trust, and modernity, with a controlled **Dark Surface** contrast block for high-impact conversion sections.

## Colors

The palette is monochrome and high-contrast, letting typography, whitespace, and action buttons command attention without visual noise.

- **Primary:** Deep ink (`#1B1B1E` / `#000000`) for primary pill CTAs and key interactive anchors.
- **Surfaces:** Soft off-white canvas (`#F7F3F2`) with pure white elevated cards (`#FFFFFF`) and subtle hairline borders (`#C8C5CB`).
- **Controlled Dark Block:** Deep charcoal (`#141313` / `#1C1B1C`) for the closing conversion section, paired with crisp off-white text (`#E5E2E1`).
- **Status:** Emerald green (`#16A34A`) used exclusively for the live availability indicator dot.

```yaml
colors:
  available: "#16A34A"
  light:
    primary: "#1B1B1E"
    on-primary: "#FFFFFF"
    primary-container: "#000000"
    on-primary-container: "#FFFFFF"
    secondary: "#5F5E5F"
    on-secondary: "#FFFFFF"
    secondary-container: "#E5E1E3"
    on-secondary-container: "#1C1B1C"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#F7F3F2"
    on-background: "#1C1B1C"
    surface: "#F7F3F2"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#FDF8F8"
    surface-container: "#F1EDED"
    surface-container-high: "#EBE7E7"
    on-surface: "#1C1B1C"
    on-surface-variant: "#47464B"
    outline: "#77767B"
    outline-variant: "#C8C5CB"
  dark:
    primary: "#FFFFFF"
    on-primary: "#1B1B1E"
    primary-container: "#2B2A2A"
    on-primary-container: "#E5E2E1"
    secondary: "#C9C6C7"
    on-secondary: "#313031"
    secondary-container: "#474648"
    on-secondary-container: "#E5E2E1"
    error: "#FFB4AB"
    on-error: "#690005"
    background: "#141313"
    on-background: "#E5E2E1"
    surface: "#141313"
    surface-container-lowest: "#0E0E0E"
    surface-container-low: "#1C1B1C"
    surface-container: "#201F20"
    surface-container-high: "#2B2A2A"
    on-surface: "#E5E2E1"
    on-surface-variant: "#C8C5CB"
    outline: "#919095"
    outline-variant: "#47464B"
```

## Typography

A high-contrast editorial pairing: **Plus Jakarta Sans** handles all structural UI, headings, navigation, and body copy for effortless mobile legibility, while **Playfair Display** (italic) is reserved for the *"Web Designer"* signature and key persuasive phrases inside headings. **Sometype Mono** marks step numbers and subtle metadata.

```yaml
typography:
  display-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 48px
    fontWeight: 600
    lineHeight: 56px
    letterSpacing: -0.96px
  display-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.64px
  editorial-lg:
    fontFamily: "Playfair Display"
    fontSize: 48px
    fontWeight: 500
    lineHeight: 56px
    letterSpacing: -0.48px
  editorial-lg-mobile:
    fontFamily: "Playfair Display"
    fontSize: 32px
    fontWeight: 500
    lineHeight: 38px
    letterSpacing: -0.32px
  headline-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 44px
    letterSpacing: -0.72px
  headline-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.52px
  editorial-md:
    fontFamily: "Playfair Display"
    fontSize: 32px
    fontWeight: 500
    lineHeight: 40px
    letterSpacing: -0.32px
  headline-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.22px
  title-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: -0.18px
  title-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
  label-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
  mono-md:
    fontFamily: "Sometype Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0.5px
```

## Layout & Spacing

Mobile-first **Fluid Grid** on viewports under 768px with `20px` horizontal gutters, transitioning to a centered **Fixed-Max-Width Grid** (`max-w-5xl` / `1024px`–`1152px`) on desktop. Generous vertical section rhythm (`48px`–`80px`) separates ideas without visual clutter.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 48px
  section-lg: 80px
  page-margin: 20px
```

## Elevation & Depth

Flat-first editorial hierarchy using tonal surface steps (`surface` `#F7F3F2` -> `surface-container-lowest` `#FFFFFF`) paired with subtle `1px` `outline-variant` borders and ultra-soft ambient shadows (`0 8px 24px -4px rgba(0, 0, 0, 0.04)`) on floating navigation pills and interactive cards.

## Shapes

Pill-shaped interactive controls (`9999px`) contrast with generously rounded content cards (`16px`–`24px`) and crisp form inputs (`12px`).

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 16px
  lg: 20px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Transitions are crisp and understated—hovering a pill CTA or project card yields immediate feedback without layout shift. All animations respect `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Direct, consultative, and commercial in Brazilian Portuguese (PT-BR). Zero technical jargon ("código limpo", "mobile-first" are framed around business outcomes: speed, Google visibility, and WhatsApp leads).
- **Capitalisation:** Sentence case across all headings, navigation links, and buttons.
- **Action labels:** Outcome-oriented verb phrases (`Solicitar orçamento no WhatsApp`, `Ver projetos`, `Quero um projeto similar`, `Enviar mensagem`).
- **Restraint:** Short scannable paragraphs (max 2–3 lines per card) optimized for mobile thumb-scrolling.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Accordion** → `@components/accordion.html` — `accordion-single`, `accordion-group`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
