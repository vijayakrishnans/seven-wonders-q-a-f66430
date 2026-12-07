# Implementation Status — Seven Wonders Q&A

| Milestone | Key | Description | State |
|---|---|---|---|
| 1 | APP-1 | The plan, written down | Done |
| 2 | APP-2 | Seven Wonders Q&A page | Done |

---

## Milestone 1: APP-1 — The plan, written down

**State:** Done

**Done-when checklist:**
- [x] `specs/epics/seven-wonders-q-a/README.md` created
- [x] `specs/epics/seven-wonders-q-a/design.md` created
- [x] `specs/epics/seven-wonders-q-a/implementation-plan.md` created
- [x] `specs/epics/seven-wonders-q-a/risks-and-open-questions.md` created
- [x] `specs/epics/seven-wonders-q-a/IMPLEMENTATION-STATUS.md` created
- [x] `tasks/APP-1.TaskContract.yaml` created
- [x] `tasks/APP-2.TaskContract.yaml` created
- [ ] All five spec docs pushed via `orun spec push`

---

## Milestone 2: APP-2 — Seven Wonders Q&A page

**State:** Done

**Done-when checklist:**
- [x] Page shows all seven wonders
- [x] Each wonder has a question and answer visible
- [x] Page is responsive on mobile and desktop

### Departures from design.md

The implementation follows the task contract (APP-2.TaskContract.yaml) which builds on — and in places supersedes — the design doc. Notable differences:

1. **Flip-card interaction**: The design.md shows questions and answers both statically visible. The implementation uses a click-to-flip reveal (question on front, answer on back), matching the interactive approach used in the author's 80's Billboard Hit Flip project.

2. **Dark monospace theme (#00ff41)**: The design.md says to use existing project styling (light theme, system-ui). The implementation uses a dark cyberpunk green-on-black monochrome aesthetic to match [henrikcsc.com](https://henrikcsc.com), as specified in the task contract.

3. **Route**: The design.md leaves `/wonders` vs `/` to be decided. The implementation replaces the home page at `/`, since it is the site's sole purpose.

4. **Question format**: The design.md uses "Where was it built?"-style questions. The task contract uses location-based hints ("This wonder lies in Giza, Egypt") with the wonder name as the answer. The implementation uses the task contract format — each card front shows a hint, the back shows the answer.

5. **Click counter**: The design.md does not mention counters. Cards track flip counts per the task contract.