---
name: Vinuga Portfolio
description: A kinetic print-collage portfolio for networks, systems, and the work behind them.
colors:
  primary: "#e64b35"
  primary-text: "#a62d1b"
  accent-soft: "#ff806b"
  paper: "#dedede"
  paper-soft: "#f0f0f0"
  paper-deep: "#c9c9c9"
  ink: "#111111"
  ink-soft: "#292929"
  muted: "#505050"
  rule: "#a9a9a9"
  dark: "#151515"
  dark-text: "#f4f4f4"
  dark-muted: "#d2d2d2"
typography:
  display:
    fontFamily: "Barlow Condensed, Impact, sans-serif"
    fontSize: "clamp(5rem, 14vw, 12.5rem)"
    fontWeight: 800
    lineHeight: 0.68
    letterSpacing: "-0.055em"
  section-heading:
    fontFamily: "Barlow Condensed, Impact, sans-serif"
    fontSize: "clamp(2.7rem, 4.8vw, 4rem)"
    fontWeight: 700
    lineHeight: 1.02
  body:
    fontFamily: "Manrope, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
  body-large:
    fontFamily: "Manrope, Segoe UI, sans-serif"
    fontSize: "clamp(0.94rem, 1.1vw, 1.08rem)"
    fontWeight: 400
    lineHeight: 1.75
  label:
    fontFamily: "Manrope, Segoe UI, sans-serif"
    fontSize: "0.72rem"
    fontWeight: 700
    letterSpacing: "0.08em"
  action:
    fontFamily: "Manrope, Segoe UI, sans-serif"
    fontSize: "0.92rem"
    fontWeight: 600
    lineHeight: 1.65
  body-small:
    fontFamily: "Manrope, Segoe UI, sans-serif"
    fontSize: "0.9rem"
    fontWeight: 400
    lineHeight: 1.55
  body-compact:
    fontFamily: "Manrope, Segoe UI, sans-serif"
    fontSize: "0.82rem"
    fontWeight: 500
    lineHeight: 1.5
  wordmark:
    fontFamily: "Barlow Condensed, Impact, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 800
    letterSpacing: "-0.04em"
  entry-heading:
    fontFamily: "Barlow Condensed, Impact, sans-serif"
    fontSize: "clamp(1.35rem, 2vw, 1.7rem)"
    fontWeight: 700
    lineHeight: 1.2
  mobile-display:
    fontFamily: "Barlow Condensed, Impact, sans-serif"
    fontSize: "clamp(4.5rem, 20vw, 7rem)"
    fontWeight: 800
    lineHeight: 0.7
  collage-label:
    fontFamily: "Manrope, Segoe UI, sans-serif"
    fontSize: "0.55rem"
    fontWeight: 700
    letterSpacing: "0.1em"
  collage-mark:
    fontFamily: "Barlow Condensed, Impact, sans-serif"
    fontSize: "clamp(3rem, 7vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.8
  collage-caption:
    fontFamily: "Barlow Condensed, Impact, sans-serif"
    fontSize: "clamp(1.45rem, 3.2vw, 3rem)"
    fontWeight: 700
    lineHeight: 0.9
  collage-statement:
    fontFamily: "Barlow Condensed, Impact, sans-serif"
    fontSize: "clamp(1.5rem, 3.7vw, 3.5rem)"
    fontWeight: 700
    lineHeight: 0.88
  collage-mark-mobile:
    fontFamily: "Barlow Condensed, Impact, sans-serif"
    fontSize: "clamp(2.4rem, 15vw, 4rem)"
    fontWeight: 800
    lineHeight: 0.8
  collage-caption-mobile:
    fontFamily: "Barlow Condensed, Impact, sans-serif"
    fontSize: "clamp(1.2rem, 7vw, 2rem)"
    fontWeight: 700
    lineHeight: 0.9
  status-summary:
    fontFamily: "Manrope, Segoe UI, sans-serif"
    fontSize: "clamp(1.05rem, 1.7vw, 1.3rem)"
    fontWeight: 400
    lineHeight: 1.55
  contact-heading:
    fontFamily: "Barlow Condensed, Impact, sans-serif"
    fontSize: "clamp(3.5rem, 7vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.85
components:
  poster-link:
    textColor: "{colors.primary-text}"
    typography: "{typography.label}"
  hero-poster:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    padding: "clamp(3rem, 7vw, 6rem) 0 2.5rem"
  status-panel:
    backgroundColor: "{colors.dark}"
    textColor: "{colors.dark-text}"
    padding: "clamp(3.5rem, 7vw, 6rem) 0"
---

# Design System: Vinuga Portfolio

## Overview

**Creative North Star: "The Living Print Table"**

The portfolio feels like an art-directed print spread assembled from overlapping study sheets: blunt type, a sharply placed vermilion block, diagrammatic marks, and paper surfaces in a close grayscale range. It brings the energy of a graphic poster to Vinuga's real work without dressing technical interests up as a fake terminal or dashboard.

The first impression is a typographic statement crossed by a red slab and backed by a loose stack of illustrated sheets. The rest of the site carries that visual grammar through compact labels, decisive black bands, ruled project entries, and purposeful offset. Motion is a single composed entrance: headline letters arrive in a quick stagger, followed by the facts that ground the page.

**Key Characteristics:**
- High-contrast grayscale with one vivid red and a darker, readable red for text.
- Condensed uppercase display type paired with a calm, highly legible sans-serif.
- Overlapping print-like composition, visible paper edges, and crisp rather than glossy depth.

## Colors

The palette stays near monochrome so vermilion can hold the eye; the darker red is reserved for links and small text on light paper.

### Primary
- **Signal Vermilion** (`{colors.primary}`): The headline slab, collage print, and selected graphic marks; use as a field of color, not as body text.
- **Ink-Red** (`{colors.primary-text}`): Links and small red labels on gray paper where readable contrast matters.
- **Hot Coral** (`{colors.accent-soft}`): Small labels on black surfaces and the current-status marker.

### Neutral
- **Photocopy Grey** (`{colors.paper}`): Main page and navigation background.
- **Fresh Sheet** (`{colors.paper-soft}`): Light collage paper and menu surface.
- **Carbon Copy** (`{colors.paper-deep}`): Education band and alternate paper field.
- **Registration Black** (`{colors.ink}`): Headlines, rules, and diagram marks.
- **Soft Black** (`{colors.ink-soft}`): Supporting copy and the darkest collage print.
- **Graphite** (`{colors.muted}`): Metadata and quiet explanatory labels.
- **Print Rule** (`{colors.rule}`): Divisions between editorial entries.
- **Black Ink Field** (`{colors.dark}`): Status and contact sections.
- **Paper White** (`{colors.dark-text}`): Main text on black.
- **Halftone Grey** (`{colors.dark-muted}`): Supporting text on dark fields.

**The Red-For-Reading Rule.** Use bright vermilion for large marks and shapes; use Ink-Red for text on light paper.

## Typography

**Display Font:** Barlow Condensed (with Impact, sans-serif)<br>
**Body Font:** Manrope (with Segoe UI, sans-serif)<br>
**Label/Mono Font:** No separate mono face; compact labels use Manrope.

**Character:** Barlow Condensed makes the headline feel printed, oversized, and immediate. Manrope brings the supporting facts back to a steady, readable rhythm.

### Hierarchy
- **Display** (800, `clamp(5rem, 14vw, 12.5rem)`, 0.68 line-height, -0.055em tracking): The three-line hero statement, scaled down for mobile.
- **Section heading** (700, `clamp(2.7rem, 4.8vw, 4rem)`, 1.02 line-height): Section titles in condensed uppercase display type.
- **Entry title** (700, `clamp(1.35rem, 2vw, 1.7rem)`, 1.2 line-height): Project, experience, education, and interest headings.
- **Body** (400, 1rem, 1.65 line-height): Reading copy; keep measures near 60–67ch.
- **Hero body** (400, `clamp(0.94rem, 1.1vw, 1.08rem)`, 1.75 line-height): Context that identifies role and study.
- **Label** (700, 0.72rem, 0.08em letter-spacing): Compact metadata, often uppercase.
- **Compact copy** (500, 0.82rem): Navigation, supporting facts, and short project metadata.
- **Small copy** (400, 0.9rem): Register details and secondary explanatory lines.
- **Poster marks** (Barlow Condensed, role-specific clamp sizes): Letterforms and statements are sized to each printed sheet, not reused as interface text.
- **Mobile display** (`clamp(4.5rem, 20vw, 7rem)`): Keeps the hero's typographic interruption legible and contained on narrow screens.
- **Status summary** (`clamp(1.05rem, 1.7vw, 1.3rem)`): Separates current-focus copy from compact status metadata.
- **Contact display** (`clamp(3.5rem, 7vw, 6rem)`): Gives the final section the same confident close as the opening.

**The Two-Tempo Rule.** Let display type move and interrupt; keep explanatory copy unhurried and easy to scan.

## Layout

The site stays on a centered 76rem canvas with responsive gutters. The hero is a tall, poster-like field: a large three-line headline occupies the upper area, layered sheets sit behind and across it, and role, study, and short intro copy ground the bottom edge.

Below the hero, the one-column reading journey is retained. The status details adapt from three columns to two at 52rem and a single stack at 40rem. At the mobile breakpoint, the headline scales sharply, the collage tightens into the page width, and the introductory facts stack without hiding the location. Project and experience rows remain open, ruled compositions rather than equal-size cards.

## Elevation & Depth

Depth comes from actual overlap, angled paper sheets, small registration shadows, and shifts between grayscale surfaces. Only the collage sheets lift from the page; the rest of the content remains flat. There are no glass effects or ambient glows.

**The Layer, Not Glow Rule.** Build depth with offset shapes and paper edges; do not add halos, gradient lighting, or decorative blur.

## Shapes

The composition is rectangular and print-like: square paper edges, clipped graphic crops, thin rules, and a few rotated sheets. The red field is a bold block, not a pill or rounded card. Diagram circles appear only as part of the abstract printed artwork.

## Components

### Hero poster
- **Character:** A typographic artwork with a clear, readable headline rather than a conventional profile card.
- **Layers:** A vermilion slab crosses behind the middle word; black, red, and pale paper illustrations overlap beneath it.
- **Motion:** Letters rise in a staggered sequence; supporting intro and factual register follow. Keep all text visible without animation when reduced motion is enabled.

### Navigation
- **Style:** Wordmark and small uppercase links sit on the same gray paper as the page.
- **Mobile:** Use the existing keyboard-operable disclosure menu, with a square pale-paper panel and visible focus.
- **Interaction:** Hover shifts link color to Ink-Red; preserve clear focus outlines.

### Current status
- **Character:** A full-width black field creates a sharp, quiet counterpoint to the poster hero.
- **Content:** Manual status, date freshness, focus, learning, active work, and public GitHub activity remain distinct. Empty availability remains explicit.
- **Freshness:** Old, future-dated, or invalid status is marked for review; do not imply online presence.
- **Activity:** GitHub data is optional and must retain an understandable fallback.

### Work rows
- **Character:** Open project and experience entries with fine rules, uppercase labels, and restrained red directional marks.
- **Interaction:** A small horizontal shift identifies a hovered project without animating layout dimensions.

### Contact
- **Character:** The closing invitation returns to a black field, paper-white type, and precise ruled links.
- **Behavior:** Use verified channels only; external links open safely and remain identifiable.

## Do's and Don'ts

### Do:
- **Do** use the vivid red for large graphic shapes and the darker red for readable links.
- **Do** let select artwork and headline layers overlap without obscuring the facts.
- **Do** keep the opening collage abstract and typographic rather than inventing a portrait or project screenshot.
- **Do** use staggered motion for the hero only and honor reduced-motion preferences.
- **Do** preserve verified work, study, contact information, status freshness, and public-activity fallback.

### Don't:
- **Don't** use bright red for small text on gray paper.
- **Don't** add gradients, glowing edges, glass panels, or rounded dashboard cards.
- **Don't** animate every section or hide content until it enters the viewport.
- **Don't** imply availability, achievements, or project activity that is not configured or verified.
