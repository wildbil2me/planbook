# WO-3.82 — the right-alignment check reads a word the browser no longer reports · implementation brief

**Route** Claude (work-order-implementer)
**Work order** `plans/work-orders/phase-3-gradebook.md`
**Report to** `.claude/dispatch/WO-3.82-result.md` — as your last act, and return it in-band too.

**Routing decision.** Claude, at **Opus** (no model override). The deciding signals are `ROUTING.md`'s "teacher-facing prose" (`TESTING.md` § WO-3.82 must argue a choice) and "Traps about judgment" (the obvious fix -- editing `src/assignments.css` to a word the browser echoes back -- is the forbidden one). The runner-up, Codex, fits the work's size (S, one harness file) but was set aside: the tree carries another work order's live uncommitted diff and this one's method is a mutation in `src/`, which is the wrong thing to hand an unwatched runner.

---

## 1. The work order, verbatim

Every section of it, including **Why it exists** and **Traps**. These are not background: they
record decisions already made and already argued. An implementation that undoes one has failed
the work order however clean the code looks.

## WO-3.82 — the right-alignment check reads a word the browser no longer reports

**Ship** — · **Status** 🤖 CLAIMED — 2026-11-25 · **Size** S · **Depends on** WO-3.54 · **Blocks** WO-2.57's third Acceptance line
**Closes roadmap** *(no box. Owner-directed, 2026-11-25, out of WO-2.57's verdict.)*

**Booked 2026-11-25, out of WO-2.57's verdict**, and placed ahead of WO-2.57's re-verify on the
owner's call. `node tools/verify-shell.mjs` exits 1 on one check, and it is not WO-2.57's: WO-3.54's
second Acceptance check at `tools/verify/assignment-list-tidy.mjs:187` asserts that the body's first
row, `.assign-actions.end`, computes `justify-content` as the string `'flex-end'`. Edge now reports
`"flow-end"`, while `src/assignments.css:240` still writes `flex-end` and the same check measures
**+ New assignment's right edge on the row's content edge** (`gapRight: 0`). The button is where the
drawing put it; only the word compared has moved. WO-2.57's verifier reproduced the failure on a clean
checkout of `7ccfe99`, before WO-2.57's diff, so it **fails every work order's verdict until it is
repaired** — which is why it lands first. The last green full run was 2026-11-06; the Edge update of
2026-11-21 is the implementer's guess at the cause, and nobody has checked it.

**Deliverables**
- **Check the premise first.** Confirm the failure on the tree as it stands, and read the computed
  value directly — `getComputedStyle()` on `.assign-actions.end`, and on a throwaway element carrying
  `justify-content: flex-end` alone — so the report says whether this is the browser serialising
  `flex-end` differently or a rule in `src/` actually winning. **If a rule in `src/` is winning, stop
  and report**: that is a layout defect, not a stale check, and it is not this work order.
- **`tools/verify/assignment-list-tidy.mjs`: the check asserts the position, not the word.** The
  `gapRight` measurement is the claim WO-3.54's Acceptance line makes (*its right edge on the row's
  content edge*); keep it, and stop the check depending on one serialisation of `justify-content`.
  Either accept both `flex-end` and `flow-end` with a comment naming why, or drop the string test and
  add a measurement that would catch the button drifting left (e.g. the row wider than its controls,
  so a left-packed row would show a gap). The implementer picks and says why in `TESTING.md`.
- **Grep the rest of `tools/verify/` for the same pattern** — a computed `justify-content` or
  `align-*` compared to `'flex-end'` / `'flex-start'` — and list what it finds. Repair only the ones
  failing today; name the others in `TESTING.md` rather than widening this row.
- **`TESTING.md` § WO-3.82** and the `CHANGELOG.md` entry. **No `CACHE` bump** — nothing in `SHELL`
  moves.

**Acceptance**
- [ ] The computed value is read and recorded in `TESTING.md`, on the tree as it stands, and the cause
      is named: the browser's serialisation, or a rule in `src/`. If it is a rule in `src/`, the work
      order stops here and reports.
- [ ] WO-3.54's right-alignment check passes on today's Edge, and still asserts that + New assignment's
      right edge sits on the row's content edge.
- [ ] Moving the button off the edge turns the check red — `.assign-actions.end` changed to
      `justify-content: flex-start` in `src/assignments.css` — and is reverted. `TESTING.md` § WO-3.82
      quotes the red line.
- [ ] `node tools/verify-shell.mjs` and `node tools/wo-sweep.mjs` pass.
- [ ] `TESTING.md` § WO-3.82 carries these lines verbatim with the evidence for each.

**Traps** — **Do not touch `src/assignments.css`** except for the reverted mutation: the stylesheet is
right, and changing `flex-end` to something the browser echoes back is fixing the test by moving the
app. **Do not delete the check** — a right-alignment the owner drew and read on the iPad is worth
asserting. **Do not touch WO-2.57's uncommitted diff** (`src/prefs.js`, `src/alert-sound.js`, `sw.js`,
`tools/verify/attendance-passes.mjs`, `tools/README.md`, `TESTING.md` § WO-2.57): it is awaiting its
re-verify, and this work order exists to clear its way, not to edit it.

---

## 2. Read these first, before writing anything

- `CLAUDE.md` — the architecture and the reasoning that must not be undone.
- Referenced by this work order:
  - `src/alert-sound.js`
  - `src/assignments.css`
  - `src/prefs.js`
  - `tools/README.md`
  - `tools/verify-shell.mjs`
  - `tools/verify/assignment-list-tidy.mjs`
  - `tools/verify/attendance-passes.mjs`
  - `tools/wo-sweep.mjs`
- `tools/README.md` § "Driving a browser over CDP" — four traps that all present as app defects
  rather than harness bugs, and that two agents have each rediscovered from scratch.

- `src/assignments.css` around line 240 (`.assign-actions.end`) -- read, never edit except the reverted mutation.
- `tools/verify/assignment-list-tidy.mjs` -- the `READ` expression that builds `w.firstRow` (`justify`, `gapRight`), and the check at line ~185.

### The shared tree -- read this before your first write

The working tree already holds **WO-2.57's uncommitted diff**, which belongs to another session awaiting re-verify: `TESTING.md`, `plans/work-orders/phase-2-attendance.md`, `src/alert-sound.js`, `src/prefs.js`, `sw.js`, `tools/README.md`, `tools/verify/attendance-passes.mjs`, `.claude/dispatch/WO-2.57-*`. `plans/work-orders/phase-3-gradebook.md` also shows modified -- that is this dispatch's own `--start` claim, and it is yours to tick in.

- **Never `git checkout`, `git restore`, `git stash`, stage or commit** any of those files. Do not commit anything at all -- the teacher commits.
- **`TESTING.md` is shared.** Your edit is additive: insert § WO-3.82 under `## Phase 3 — Gradebook` and touch no other line. Check `git diff TESTING.md` afterwards shows WO-2.57's hunks intact plus yours.
- **The mutation is in `src/assignments.css`, which WO-2.57 does not touch.** Revert it by editing the word back, then confirm `git diff --stat src/assignments.css` is empty. Before you report, `grep -rn MUTATION src/ tools/` must find nothing of yours.
- **`tools/README.md` records `check()` counts and is WO-2.57-modified.** Prefer a repair that does not change the number of `check(` call sites in `assignment-list-tidy.mjs`. If it must change, `wo-sweep.mjs` will go red on the recorded count: update only that one number additively and name the overlap in your result file.
- **`verify-shell.mjs` runs over WO-2.57's diff too.** If a check that is not WO-3.54's fails, record it verbatim and do not fix it -- it is the other work order's. Expect ~4.5+ min per full run; you need at least one clean run and one mutation run.

### Two notes

- **`flow-end` is not a value a stylesheet can write for `justify-content`**, so the premise check matters: read `getComputedStyle()` on the live row **and** on a bare throwaway element with only `justify-content: flex-end`, and say what each returns. Equal answers mean serialisation; different answers mean a rule winning -- stop and report.
- **The `CHANGELOG.md` entry: draft it in your result file, do not write it into `CHANGELOG.md`.** Section 3 below leaves that file to the teacher, and the maintenance step lands it.

---

## 3. Constraints — non-negotiable, and each one has already cost someone a day

Codex does not read `CLAUDE.md`. It reads [`../../AGENTS.md`](../../AGENTS.md), which points back at
it — but the pointer is not enough for the constraints that matter. The orchestrator inlines these
into every brief, verbatim:

- No dependencies, no framework, no bundler, no linter, no test framework. No `package.json`.
- Colors inline, not CSS variables. No dark mode anywhere — no `prefers-color-scheme`, no
  `[data-theme]`.
- Every new control gets a 44px minimum in the `@media (pointer: coarse)` block.
- `localStorage` prefix `planbook_`, UI preferences only — never student data.
- No merge field, log line, print surface, or export emits accommodation, medical, or plan data.
- `late` and `missing` are teacher-marked, never inferred from a date. Blank means ungraded.
- Empty categories redistribute their weight.
- Taken · dropped · not-taken-yet are three states. Everything counts recorded meetings, never
  calendar days.
- Stay inside the work order's **Out of scope** line.
- Write `TESTING.md` § <your work order>, every time: its Acceptance lines copied verbatim and the
  evidence for each. **It is a deliverable, not a permission** — the brief's § 5 names the heading,
  docs-only and process work owe one too (only a gate, whose boxes live in `gates.md`, does not), and
  `wo-gate.mjs --tick` refuses ✅ DONE without it.
- You may tick the boxes your own run closed, and update `plans/` and the rest of `TESTING.md` as
  you go. Two
  exceptions: **never tick a 👤 or 📆 line** — one needs a real iPad you do not have, the other a date
  that has not arrived — and leave the `CHANGELOG.md` entry to the teacher, who decides what a change
  means. Anything you do tick must be
  something you actually checked; a tick you cannot point at evidence for is worse than a blank box.

---

## 4. Verification

```
node tools/verify-shell.mjs      # measures what a stylesheet review gets wrong
node tools/wo-sweep.mjs          # the eight standing greps
```

Both must be green before you report. **Do not write a second harness** — if this work order
needs a check `verify-shell.mjs` cannot make, say so in your report as a proposed follow-up.
Add checks for what you build; a fixture that cannot express the failure is not evidence.

---

## 5. Done means these 5 lines, reported against one by one

1. The computed value is read and recorded in `TESTING.md`, on the tree as it stands, and the cause is named: the browser's serialisation, or a rule in `src/`. If it is a rule in `src/`, the work order stops here and reports.
2. WO-3.54's right-alignment check passes on today's Edge, and still asserts that + New assignment's right edge sits on the row's content edge.
3. Moving the button off the edge turns the check red — `.assign-actions.end` changed to `justify-content: flex-start` in `src/assignments.css` — and is reverted. `TESTING.md` § WO-3.82 quotes the red line.
4. `node tools/verify-shell.mjs` and `node tools/wo-sweep.mjs` pass.
5. `TESTING.md` § WO-3.82 carries these lines verbatim with the evidence for each.

**Write `TESTING.md` § WO-3.82 — it is a deliverable, not a permission.** Add `### WO-3.82 — the right-alignment check reads a word the browser no longer reports` under `## Phase 3 — Gradebook`, with this work order's Acceptance lines copied verbatim and the evidence for each beside it. If there is nothing to run, the section says so in two lines; a missing section cannot be told from a forgotten one, and `node tools/wo-gate.mjs --tick WO-3.82` refuses ✅ DONE without it.

Report honestly rather than favorably. A separate verifier reads your work cold against this
list and sees none of your reasoning — claiming a line you did not meet costs a correction
round, not a pass. Anything needing a real iPad or human eyes: say so, do not assume it.

