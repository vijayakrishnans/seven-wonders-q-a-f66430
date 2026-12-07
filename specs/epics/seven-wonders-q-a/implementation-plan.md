# Seven Wonders Q&A — Implementation Plan

## Milestone 1: APP-1 — The plan, written down

**This milestone.**

Write the approved plan as design documents and task contracts.

### Tasks

| Key | Description | Done when |
|---|---|---|
| APP-1 | The plan, written down — this task | Spec docs exist at `specs/epics/seven-wonders-q-a/`, task contracts at `tasks/`, and all docs are pushed via `orun spec push` |

### Deliverables

1. `specs/epics/seven-wonders-q-a/README.md` — Epic overview
2. `specs/epics/seven-wonders-q-a/design.md` — Design document
3. `specs/epics/seven-wonders-q-a/implementation-plan.md` — This plan
4. `specs/epics/seven-wonders-q-a/risks-and-open-questions.md` — Risks and open questions
5. `specs/epics/seven-wonders-q-a/IMPLEMENTATION-STATUS.md` — Status tracker
6. `tasks/APP-1.TaskContract.yaml` — Contract for APP-1
7. `tasks/APP-2.TaskContract.yaml` — Contract for APP-2

### Steps

1. Create directory structure and all doc files
2. Create task contract files
3. Commit and push
4. Attach each spec doc to the epic with `orun spec push`

---

## Milestone 2: APP-2 — Seven Wonders Q&A page

Build the Q&A page.

### Tasks

| Key | Description | Done when |
|---|---|---|
| APP-2 | Seven Wonders Q&A page — a single page listing all seven wonders with questions and answers, styled cleanly | See contract |

### Done-when conditions

1. The page shows all seven wonders: Great Pyramid of Giza, Hanging Gardens of
   Babylon, Statue of Zeus at Olympia, Temple of Artemis at Ephesus,
   Mausoleum at Halicarnassus, Colossus of Rhodes, Lighthouse of Alexandria.
2. Each wonder has a question (e.g. "Where was it built?") and its answer
   visible on the page.
3. The page is responsive — works well on mobile and desktop.

### Implementation steps

1. **Create page** — add a new Astro page (`.astro` file) under
   `apps/web/src/pages/` containing the seven wonders data and rendering.
2. **Define content** — embed the seven wonders with their questions and
   answers as static data (a TypeScript array or inline in the Astro front-
   matter).
3. **Style the page** — add responsive CSS for the wonder cards, using the
   project's existing CSS conventions.
4. **Verify** — run the build, check the page renders all seven wonders with
   questions and answers, and test responsiveness.
5. **Route decision** — determine whether the Q&A page replaces the home page
   (`/`) or lives at a dedicated path (e.g. `/wonders`).
