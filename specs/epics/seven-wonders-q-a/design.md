# Seven Wonders Q&A — Design

## Overview

The Seven Wonders Q&A site is a single-page Astro application that displays the
Seven Wonders of the Ancient World in a clean, readable format. Each wonder has
a question (such as "Where was it built?") and its answer displayed together on
the page.

## Architecture

The site runs on the existing `apps/web` Astro component — no new components
are required. The stack uses:

- **Astro** — static site generation with optional server-side rendering
- **Cloudflare Workers + Static Assets** — deployment target via
  `@astrojs/cloudflare`
- **No database or API** — the content is static data embedded in the page

## Content model

Each wonder is a data record with:

| Field | Type | Example |
|---|---|---|
| `name` | string | "Great Pyramid of Giza" |
| `question` | string | "Where was it built?" |
| `answer` | string | "Giza, Egypt" |

The seven wonders are:

1. **Great Pyramid of Giza** — Built c. 2560 BCE in Giza, Egypt. The oldest and
   only surviving wonder.
2. **Hanging Gardens of Babylon** — Built c. 600 BCE in Babylon (present-day
   Iraq). Exact location unknown.
3. **Statue of Zeus at Olympia** — Built c. 435 BCE in Olympia, Greece.
4. **Temple of Artemis at Ephesus** — Built c. 550 BCE in Ephesus (present-day
   Turkey).
5. **Mausoleum at Halicarnassus** — Built c. 350 BCE in Halicarnassus
   (present-day Turkey).
6. **Colossus of Rhodes** — Built c. 292–280 BCE in Rhodes, Greece.
7. **Lighthouse of Alexandria** — Built c. 280–247 BCE in Alexandria, Egypt.

## Page structure

The page follows a simple layout:

```
┌─────────────────────────────────┐
│           Header                │
│     Seven Wonders Q&A           │
├─────────────────────────────────┤
│                                 │
│  ┌─────────────────────────┐   │
│  │ Wonder 1                │   │
│  │ Question: ...           │   │
│  │ Answer:   ...           │   │
│  └─────────────────────────┘   │
│  ┌─────────────────────────┐   │
│  │ Wonder 2                │   │
│  │ Question: ...           │   │
│  │ Answer:   ...           │   │
│  └─────────────────────────┘   │
│  ...                           │
│                                 │
├─────────────────────────────────┤
│           Footer                │
└─────────────────────────────────┘
```

- Each wonder is rendered as a card with the wonder's name as the heading,
  followed by its question and answer.
- Cards are stacked vertically on mobile and arranged in a responsive grid on
  desktop.

## Route

The page lives at a new route — e.g. `/wonders` or replaces the home page `/`.
The chosen route will be decided during implementation (APP-2).

## Styling approach

The page uses the existing Asto project's styling conventions (variables,
layout patterns) and extends them for the Q&A content. Responsive design is
achieved with CSS Grid or Flexbox — no external CSS framework required.

## Implementation boundaries

- No new components or packages are introduced beyond the existing Astro site.
- The content is static — no backend, database, or API calls.
- The existing CI/CD pipeline, deployment environments, and smoke tests remain
  unchanged.
