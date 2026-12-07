# Seven Wonders Q&A — Risks and Open Questions

## Open questions

### Route

Should the Q&A page replace the existing home page (`/`) or live at a dedicated
route like `/wonders`?

- Replacing `/` gives visitors the content immediately and removes the
  boilerplate landing page.
- A dedicated route keeps the existing pages intact and lets the home page act
  as an entry point to the Q&A content.

**Decision:** To be made in APP-2.

### Question format per wonder

Should every wonder have the same question (e.g. "Where was it built?") or
different questions tailored to each wonder?

- Same question is consistent and clean.
- Different questions are more informative but require more content authoring.

**Decision:** To be made in APP-2. The done-when condition allows varied
questions (it says "e.g. 'Where was it built?'").

### Content depth

Should each wonder show only a question and brief answer, or include additional
details (date, builder, historical context)?

**Decision:** The done-when condition specifies a question and its answer.
Additional content is optional and can be added in a future milestone.

## No risks identified

This is a straightforward content page on an already-deployed Astro site. No
significant technical risks at this scope.
