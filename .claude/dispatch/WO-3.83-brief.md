# WO-3.83 — drop lowest is set per quarter · implementation brief

**Route** Claude (work-order-implementer)
**Work order** `plans/work-orders/phase-3-gradebook.md`
**Report to** `.claude/dispatch/WO-3.83-result.md` — as your last act, and return it in-band too.

**Routing decision.** Claude, **Opus** (no model override). The deciding signal is the Claude column on its own merits: a new editor line lifted from a drawn mockup with accessible-name judgment, a backup-and-restore compatibility ruling (legacy `dropLowest` must restore and grade unchanged, nothing migrates on load), and teacher-facing prose in `docs/data-model.md`, `TESTING.md` and `CHANGELOG.md`. Set aside: the engine half (`dropCountOf`) is Codex-shaped arithmetic, but it is not separable from the editor's conversion-in-one-`update()` rule, so the work order goes whole to one implementer.

---

## 1. The work order, verbatim

Every section of it, including **Why it exists** and **Traps**. These are not background: they
record decisions already made and already argued. An implementation that undoes one has failed
the work order however clean the code looks.

## WO-3.83 — drop lowest is set per quarter

**Ship** — · **Status** 🤖 CLAIMED — 2026-11-26 · **Size** M · **Depends on** WO-3.69, WO-3.71 · **Blocks** —
**Closes roadmap** *(no box. Owner-directed, 2026-11-26.)*

**Booked 2026-11-26, owner-directed.** WO-3.69 put *Drop lowest* on the category as one whole number,
`dropLowest`, and it applies to every term of the class. The engine already **drops** per term:
`categoryResult()` and `isDropped()` take a `termId`, so each quarter drops its own lowest N. What is
year-wide is **N itself**, and the owner's practice is not: *"some quarters we might do 1, some we
might do 2 or more."* So this work order changes where the count is stored, not how a drop is chosen.
Every ruling in `docs/data-model.md` § Dropping each student's lowest N stands unchanged.

**The owner's ruling on the editor, 2026-11-26 — a count per quarter, all visible at once.** Each
category row in the categories editor gets a second line, *drop lowest*, followed by one small number
field per term of the class, each labelled with the term's short name (*Q1 [1] Q2 [2] Q3 [ ] Q4 [ ]*).
The alternative, one field that follows the open term, was declined: it shows one quarter at a time and
lets a teacher change Q2 while thinking she is in Q1, and a change to a recorded quarter moves that
quarter's grade.

**The shape, ruled at booking (change it only by asking):**
- **`dropLowestByTerm: { [termId]: n }`** on the category. Only whole numbers above zero are written;
  blank or `0` in a term's field **deletes that term's key**, and an empty map **deletes the map** —
  the settings-block rule (CLAUDE.md: an absent key IS its default). A term with no key drops nothing.
- **The legacy `dropLowest` number keeps meaning what it means today**: on a category with no
  `dropLowestByTerm`, it applies to every term. Nothing migrates on load and there is no
  `SCHEMA_VERSION` bump, so every backup restores and grades exactly as before, and **no grade moves on
  upgrade**. The editor shows a legacy value in every term's field.
- **The first per-term edit converts the category, in one `update()`**: write the legacy N under every
  current term's id, apply the edit, delete `dropLowest`. So setting Q2 to 2 on a category that dropped
  1 leaves Q1 at 1, and **Q1's recorded grade does not move**. From this build on, the two keys never
  coexist on a category; if a hand-edited document carries both, the map governs.
- **Copying a class carries the counts quarter for quarter.** `copyTerm()` mints new ids, so
  `copyCategories()` needs the old-id → new-id pairs `copyClass()` already has; a key whose term is gone
  is not copied. A legacy number copies as a legacy number. WO-3.71's malformed-value rule holds per key.
- **A term removed or added needs no cleanup.** An orphan key is read by nothing; a new term has no key
  and drops nothing (unless the category is still on a legacy number, which covers every term).

**Deliverables**
- **Check the premise first.** Confirm on the tree that the engine's drop is already chosen per term,
  and grep every reader of `dropLowest` (`src/`, `tools/verify/`) so the report lists what reads the
  count and what reads only `isDropped()`. If anything outside the two count readers below reads
  `dropLowest` directly, name it.
- **`src/grade-engine.js`: `dropCountOf(category, termId)`** reads the map, then the legacy number,
  under the existing malformed-value rule. **`src/categories.js`: `honouredDrop()` changes in step** —
  the two are kept in step by hand, by that file's own comment (WO-3.71), and both harnesses read them.
- **`src/categories.js`: the per-term drop line** under each category row, its fields carrying
  `data-category-field="dropLowest"` plus a `data-term-id`, the conversion above, and the existing
  refusal for a fraction or negative. The term's short name comes from one place — `shortTermName()`
  in `src/term-record-view.js` today; if importing it closes a loop (`wo-sweep.mjs` § 33), move it to a
  module both can import rather than writing a second copy. Each field's accessible name says the
  category, the term and the class. Points mode shows the line as it shows the field today.
- **`src/shell.css`**: the second line, wrapping cleanly on a portrait iPad; 44px fields under
  `@media (pointer: coarse)`, as WO-3.69's field has. **`src/shell.js`**: the hook comment.
- **`src/classes.js` / `src/categories.js`: the copy** maps term ids as above.
- **`docs/data-model.md`**: the schema sketch's `dropLowest` comment and § Dropping each student's
  lowest N gain the per-term shape and the legacy rule; § Recording a quarter's grades' bullet
  *Grading settings stay per class, not per term* is corrected — weights and the letter scale still
  are, and the drop count is not.
- **Harness**: `tools/verify/drop-lowest.mjs` grades one category with Q1 at 1 and Q2 at 2, and a
  legacy number across both terms; `tools/verify/copy-class.mjs` copies a map and a legacy number.
- **`TESTING.md` § WO-3.83**, the `CHANGELOG.md` entry, and a **`CACHE` bump** in `sw.js`.
- **Surface**: [`design/mockups/drop-per-quarter.html`](../../design/mockups/drop-per-quarter.html),
  drawn 2026-11-26 — read it before building. Its `§ DROP BY TERM` in `proposed-drop-terms.css` is the
  line and the pair to lift into `src/shell.css`; the field inside each pair is `.category-drop` as it
  ships. Amend the drawing's banner in the same sitting as the lift.
- **Ruled — the owner, 2026-11-26: no mark.** A quarter that has ended or been recorded draws its
  field exactly like the others. The record bar (WO-3.72) already flags a recorded quarter whose
  grades move, and a greyed or locked field would get in the way of a deliberate fix.

**Acceptance**
- [ ] A category whose quarters carry different counts drops each quarter's own lowest N: with Q1 at 1
      and Q2 at 2, a student's Q1 grade leaves out one score and her Q2 grade two, and `isDropped()`
      agrees with the grade in both terms.
- [ ] A document written by an earlier build, with `dropLowest: 1`, restores and grades exactly as it
      did, in every term, and the editor shows `1` in every term's field.
- [ ] Changing one quarter's count on a legacy category converts it in a single save, keeps every
      other quarter's count, removes `dropLowest`, and moves no other quarter's grade. Blank or `0`
      removes that term's key, and the last one removes the map.
- [ ] Copying a class carries each quarter's count to the copy's matching quarter, under the copy's
      own term ids, and carries a legacy number as a legacy number.
- [ ] A fraction or a negative in a term's field writes nothing and says why in the panel's error line.
- [ ] Deleting the term-reading half of `dropCountOf()` (falling back to the legacy number only) turns
      the first check red, and is reverted. `TESTING.md` § WO-3.83 quotes the red line.
- [ ] 👤 On the iPad in portrait, a four-quarter class's drop line reads as one line per category or
      wraps cleanly, every field takes a thumb, and the numeric keypad opens.
- [ ] `node tools/verify-shell.mjs` and `node tools/wo-sweep.mjs` pass.
- [ ] `TESTING.md` § WO-3.83 carries these lines verbatim with the evidence for each.

**Traps** — **Do not touch how a drop is chosen**: rulings 1–6 are WO-3.69's and stand. **Do not
migrate on load** and do not seed a map on a new category: a legacy number is a valid state, and
converting it the moment a document opens would rewrite every class nobody edited. **Do not write a
`0`** to mean "this quarter drops nothing"; an absent key says it. **An earlier build reading a
converted category drops nothing**, because it does not know the map — accepted, since both of the
owner's devices update together; say so in `docs/data-model.md` rather than adding a fallback key.

---

## 2. Read these first, before writing anything

- `CLAUDE.md` — the architecture and the reasoning that must not be undone.
- Referenced by this work order:
  - `design/mockups/drop-per-quarter.html`
  - `docs/data-model.md`
  - `src/categories.js`
  - `src/classes.js`
  - `src/grade-engine.js`
  - `src/shell.css`
  - `src/shell.js`
  - `src/term-record-view.js`
  - `tools/verify-shell.mjs`
  - `tools/verify/copy-class.mjs`
  - `tools/verify/drop-lowest.mjs`
  - `tools/wo-sweep.mjs`
- `tools/README.md` § "Driving a browser over CDP" — four traps that all present as app defects
  rather than harness bugs, and that two agents have each rediscovered from scratch.

- `design/mockups/drop-per-quarter.html` and `design/mockups/proposed-drop-terms.css` — the surface; lift `§ DROP BY TERM` into `src/shell.css` and amend the drawing's banner in the same sitting.
- `sw.js` — the `CACHE` bump; `TESTING.md` and `CHANGELOG.md` — the owed section and entry.

**Traps the orchestrator adds (not in the work order's text):**
- **Two count readers, kept in step by hand.** `dropCountOf()` in `src/grade-engine.js` and `honouredDrop()` in `src/categories.js`. Change both, and the premise grep (48 `dropLowest` hits across `src/` and `tools/verify/` at dispatch time) belongs in your report as a list: who reads the count, who reads only `isDropped()`.
- **The conversion is one `update()`.** Write legacy N under every *current* term id, apply the one edit, delete `dropLowest` — inside a single mutator. A harness check of "single save" should read `rev` after `flush()`, not after `update()`: `update()` only schedules the save (the WO-5.3 blind spot).
- **`shortTermName()` must not be copied.** If importing it from `src/term-record-view.js` into `src/categories.js` closes an import loop, `wo-sweep.mjs` § 33 goes red — move it to a module both can import.
- **The mutation round.** Insert the Acceptance-line-6 mutation, run, capture the red line, **revert it before writing anything else**, then re-run green. Mark it with a `MUTATION` comment while it is in, so `grep -rn MUTATION` finds it if you die mid-round.
- **`tools/README.md` records `check()` counts** for the harness; if you add checks, the sweep may go red until that count is updated (the WO-3.26 last mile). Update it.
- **`TESTING.md` § WO-3.83 is a deliverable, not optional** — Acceptance lines verbatim, evidence for each; leave the 👤 line `- [ ]`.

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

## 5. Done means these 9 lines, reported against one by one

1. A category whose quarters carry different counts drops each quarter's own lowest N: with Q1 at 1 and Q2 at 2, a student's Q1 grade leaves out one score and her Q2 grade two, and `isDropped()` agrees with the grade in both terms.
2. A document written by an earlier build, with `dropLowest: 1`, restores and grades exactly as it did, in every term, and the editor shows `1` in every term's field.
3. Changing one quarter's count on a legacy category converts it in a single save, keeps every other quarter's count, removes `dropLowest`, and moves no other quarter's grade. Blank or `0` removes that term's key, and the last one removes the map.
4. Copying a class carries each quarter's count to the copy's matching quarter, under the copy's own term ids, and carries a legacy number as a legacy number.
5. A fraction or a negative in a term's field writes nothing and says why in the panel's error line.
6. Deleting the term-reading half of `dropCountOf()` (falling back to the legacy number only) turns the first check red, and is reverted. `TESTING.md` § WO-3.83 quotes the red line.
7. 👤 On the iPad in portrait, a four-quarter class's drop line reads as one line per category or wraps cleanly, every field takes a thumb, and the numeric keypad opens.
8. `node tools/verify-shell.mjs` and `node tools/wo-sweep.mjs` pass.
9. `TESTING.md` § WO-3.83 carries these lines verbatim with the evidence for each.

**Write `TESTING.md` § WO-3.83 — it is a deliverable, not a permission.** Add `### WO-3.83 — drop lowest is set per quarter` under `## Phase 3 — Gradebook`, with this work order's Acceptance lines copied verbatim and the evidence for each beside it. If there is nothing to run, the section says so in two lines; a missing section cannot be told from a forgotten one, and `node tools/wo-gate.mjs --tick WO-3.83` refuses ✅ DONE without it.

Report honestly rather than favorably. A separate verifier reads your work cold against this
list and sees none of your reasoning — claiming a line you did not meet costs a correction
round, not a pass. Anything needing a real iPad or human eyes: say so, do not assume it.

