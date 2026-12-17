---
name: Vinuga Portfolio
description: A personal field journal for work, study, systems, and the present moment.
colors:
  primary: "#704456"
  accent-soft: "#c9a7b3"
  paper: "#e9ebe5"
  paper-soft: "#f3f2eb"
  paper-deep: "#dfe3da"
  ink: "#202a24"
  ink-soft: "#39453d"
  muted: "#536057"
  rule: "#c3c9bf"
  dark: "#26342d"
  dark-text: "#f1f0e8"
  dark-muted: "#d1d8d0"
typography:
  display:
    fontFamily: "Alegreya, Georgia, serif"
    fontSize: "clamp(3.35rem, 7.4vw, 6.1rem)"
    fontWeight: 400
    lineHeight: 0.98
    letterSpacing: "-0.035em"
  section-heading:
    fontFamily: "Alegreya, Georgia, serif"
    fontSize: "clamp(2.7rem, 4.8vw, 4rem)"
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  body:
    fontFamily: "Public Sans, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
  body-large:
    fontFamily: "Public Sans, Segoe UI, sans-serif"
    fontSize: "clamp(1rem, 1.5vw, 1.18rem)"
    fontWeight: 400
    lineHeight: 1.8
  label:
    fontFamily: "Public Sans, Segoe UI, sans-serif"
    fontSize: "0.72rem"
    fontWeight: 700
    letterSpacing: "0.08em"
  action:
    fontFamily: "Public Sans, Segoe UI, sans-serif"
    fontSize: "0.92rem"
    fontWeight: 600
    lineHeight: 1.65
components:
  editorial-link:
    textColor: "{colors.primary}"
    typography: "{typography.action}"
  current-status-band:
    backgroundColor: "{colors.dark}"
    textColor: "{colors.dark-text}"
    padding: "clamp(3.5rem, 7vw, 6rem) 0"
---

# Design System: Vinuga Portfolio

## Overview

**Creative North Star: "The Working Field Journal"**

The site reads like a considered field journal: personal, observant, and grounded in the systems Vinuga is learning and working with. Its quiet-luxury direction comes from restraint rather than ornament: warm mineral paper, ink-dark passages, a single muted accent, editorial serif headlines, and generous room around the evidence.

The page is a continuous publication, not a product dashboard. It gives the writing and verified details the visual authority; fine rules, aligned metadata, and changes in paper tone do the organizing. The palette and structure should feel calm and human without making the work seem less technical.

**Key Characteristics:**
- Editorial hierarchy with a personal, measured voice.
- Paper-like neutral surfaces, deep green-black bands, and rare mulberry accents.
- Flat composition, precise dividers, and generous whitespace instead of card grids.

## Colors

The palette pairs mineral paper and carbon-leaning greens with one restrained mulberry accent; the dark bands are reserved for status and contact.

### Primary
- **Muted Mulberry** (`{colors.primary}`): Small emphasis, text links, and selected labels. Treat it as punctuation, not a background wash.
- **Mulberry Mist** (`{colors.accent-soft}`): Secondary accent for labels and markers placed on the dark band.

### Neutral
- **Mineral Paper** (`{colors.paper}`): Main page and header background.
- **Soft Paper** (`{colors.paper-soft}`): Subtle surface contrast, including the open mobile navigation.
- **Dried Sage Paper** (`{colors.paper-deep}`): The education and interests band.
- **Carbon Green** (`{colors.ink}`): Primary text and strong rules.
- **Soft Carbon** (`{colors.ink-soft}`): Paragraph text and secondary navigation.
- **Lichen Grey** (`{colors.muted}`): Metadata and quiet explanatory text.
- **Pencil Rule** (`{colors.rule}`): Fine separators between editorial entries.
- **Forest Ink** (`{colors.dark}`): Current-status and contact bands.
- **Warm Chalk** (`{colors.dark-text}`): Main text on the dark bands.
- **Chalk Shadow** (`{colors.dark-muted}`): Supporting text on the dark bands.

**The One Accent Rule.** Mulberry marks a link, label, or small point of emphasis; it never becomes a gradient, glow, or large decorative field.

## Typography

**Display Font:** Alegreya (with Georgia, serif)  
**Body Font:** Public Sans (with Segoe UI, sans-serif)  
**Label/Mono Font:** No separate mono face; labels use Public Sans.

**Character:** Alegreya brings a literary, slightly idiosyncratic voice to large headings. Public Sans keeps paragraphs, navigation, and metadata crisp and direct.

### Hierarchy
- **Display** (400, `clamp(3.35rem, 7.4vw, 6.1rem)`, 0.98 line-height): The homepage statement; reduced on narrow screens.
- **Section heading** (400, `clamp(2.7rem, 4.8vw, 4rem)`, 1.02 line-height): Major editorial section titles.
- **Entry title** (400, `clamp(1.35rem, 2vw, 1.7rem)`, 1.2 line-height): Experience, project, education, and interest headings.
- **Body** (400, 1rem, 1.65 line-height): Reading copy; keep measure near 60–67ch.
- **Lead body** (400, `clamp(1rem, 1.5vw, 1.18rem)`, 1.8 line-height): Hero introduction and current-status summary.
- **Label** (700, 0.72rem, 0.08em letter-spacing, uppercase): Compact section metadata and status labels.

**The Two-Voice Rule.** Use Alegreya for display headings and Public Sans for everything that must scan quickly; do not introduce a third type family for decoration.

## Layout

The page uses a centered reading canvas capped at 76rem, with side gutters that grow from 1.25rem to 4rem. Horizontal rules, aligned metadata columns, and alternating paper tones create structure without enclosing every item.

The hero pairs a wide statement column with a narrow role-and-study register. Main content sections use an asymmetric title/copy split; projects and experience become ruled rows. The status details form three columns on wide screens, two columns at 52rem and below, then a single stack at 40rem and below. At 40rem and below, the hero, content sections, and contact band stack into one column; the navigation changes to a native disclosure menu. Keep the document naturally scrollable and preserve comfortable reading measure.

Use the existing 52rem and 40rem responsive thresholds. The desktop navigation is quiet and horizontal; the mobile menu stays simple, keyboard-operable, and closes after an in-page link is chosen.

## Elevation & Depth

The page is flat by default. Depth comes from paper-tone shifts, dark full-width bands, and hairline borders rather than cards or stacked panels. The open mobile navigation is the one floating surface and uses a restrained shadow (`0 14px 28px rgb(32 42 36 / 12%)`); do not extend that elevation to ordinary content.

**The Paper, Not Panels Rule.** Use alignment, spacing, tone, and rules to group content; keep project and interest entries open to the page.

## Shapes

The form language is square-edged and print-like: no rounded cards, pills, or decorative clipping. Use thin straight rules for divisions. The only circular mark is the small status-freshness indicator; it is a dot, not a permanent online signal.

## Components

### Editorial links
- **Character:** Text-first actions with a small directional cue, not filled buttons.
- **Shape:** Underlined or clean text with a straight, visible keyboard-focus outline.
- **Color and type:** Muted mulberry with semibold Public Sans; hover shifts the accent and nudges the arrow slightly.
- **Motion:** Short, subtle transitions; remove motion when reduced motion is requested.

### Navigation
- **Desktop:** Uppercase wordmark at left, restrained text links at right, and a fine bottom rule.
- **Mobile:** Native `details`/`summary` disclosure with a simple two-line mark; the open menu uses soft paper and a single border.
- **States:** Keep focus visible and maintain a usable tap target; close the disclosure after selecting a section.

### Current status
- **Character:** A full-width dark reading band, not a dashboard card.
- **Content:** Manual status, date freshness, focus, learning, active work, and public GitHub activity remain distinct. Empty availability is labeled “Not specified”; absent active projects are stated plainly.
- **Freshness:** Status older than 30 days, future-dated, or invalid is marked “Review recommended.” Do not imply live presence.
- **Activity:** GitHub public events are optional supporting context; show an understandable fallback if the API is unavailable.

### Work and interest rows
- **Character:** Open editorial rows divided by fine rules, with compact uppercase metadata and descriptive copy.
- **Behavior:** Keep repository or live-site links attached to the relevant project; do not make a whole row look interactive when only its link is.

### Contact
- **Character:** A final dark band with a large serif invitation and ruled contact links.
- **Behavior:** Use verified channels only; external links open safely and remain visually identifiable.

## Do's and Don'ts

### Do:
- **Do** keep role, study, focus, active projects, availability, and update date centralized in the status data file.
- **Do** label old or invalid status data as needing review rather than presenting it as current.
- **Do** use semantic headings, visible keyboard focus, readable contrast, and reduced-motion support.
- **Do** prioritize verifiable projects and keep claims close to their evidence.
- **Do** preserve the sparse, continuous editorial rhythm across screen sizes.

### Don't:
- **Don't** claim availability, online presence, active projects, achievements, or activity that is not supported by the configured data.
- **Don't** add fake metrics, testimonials, badges, terminal interfaces, network diagrams, or decorative gradients.
- **Don't** turn each section or project into a rounded card.
- **Don't** add a new typeface or accent color without a clear, durable role.
