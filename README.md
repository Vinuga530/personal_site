# Vinuga Kisath — Personal Portfolio

A lightweight Astro and TypeScript portfolio for work, study, technical interests, and current status. The site is statically rendered and remains compatible with the existing GitHub/Vercel deployment.

## Content

- `src/data/status.ts` is the source of truth for current role, education, focus, active projects, availability, and the last-updated date. Review the date when changing the status; information older than 30 days is labelled for review.
- `src/data/config.ts` contains selected projects, areas of interest, navigation, and contact links.
- `src/data/notes.ts` contains the typed list for future notes. It is intentionally empty until there are notes ready to publish.
- The Now section supplements the manual status with a few public GitHub events. It uses the public API without a token, caches results for the browser session, and shows a fallback if the API is unavailable.

## Commands

- `npm run check` — Astro and TypeScript checks.
- `npm run build` — checks the project and builds the static site.
