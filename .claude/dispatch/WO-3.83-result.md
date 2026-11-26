# WO-3.83 — drop lowest is set per quarter · result

**Implementer:** Claude (Opus), 2026-11-26. **Not committed.** The CHANGELOG entry is drafted at the
foot and not written. `--start` and `--release` were not run.

## Summary

The drop count moves from one number per category to one per term. How a drop is chosen is unchanged,
and WO-3.69's rulings 1–6 are untouched.

- **Data shape.** A category can now carry `dropLowestByTerm: { [termId]: n }`. Where that map exists
  it governs. Where it does not, the legacy `dropLowest` applies to every term. Nothing migrates on
  load and there is no `SCHEMA_VERSION` bump.
- **Editor.** Each category row gets a second line, *drop lowest*, with one field per term behind its
  short name. The first per-term edit on a legacy category converts it inside one `update()`.
- **Copy.** Copying a class carries the counts quarter for quarter, under the copy's own term ids.

## Premise check

The engine already chose its drop per term before this work order: `categoryWalk()` builds candidates
from `assignmentsFor(doc, cls, termId, categoryId)`, and both `categoryResult()` and `isDropped()` go
through it. Only N was year-wide.

What `grep -rn dropLowest src tools/verify` found, by role:
- **Reads the count:** `dropCountOf()` in `src/grade-engine.js`, and `honouredDrop()` in
  `src/categories.js` (behind `copyCategories()` and `dropShown()`).
- **Writes the count:** only `editCategoryField()` in `src/categories.js`.
- **Other `src/` hits:** the hook comment in `src/shell.js`, which is prose.
- **Reads only `isDropped()`:** `src/scores.js`, `src/grades-report.js`, `src/detail.js`.
  `src/signals.js` asks neither, on purpose (ruling 5).
- **Harness fixtures that write a legacy `dropLowest`:** `term-record.mjs`, `excused-report.mjs`,
  `copy-class.mjs`, `drop-lowest.mjs`. The legacy number still means every term, so they still grade
  as before.

**Nothing outside the two count readers reads the count directly.**

## Acceptance, line by line

1. **[x] Each quarter drops its own lowest N.**
   - Evidence: `PASS | WO-3.83: a category whose quarters carry different counts drops each quarter's
     own lowest N …` in `tools/verify/drop-lowest.mjs`.
   - Setup: the WO-3.69 class gains a *Quarter 2*, and every first-term assignment is cloned into it
     with the same scores. With Q1 at 1 and Q2 at 2:
     - Q1 drops DROP1's six cells, and Ada grades 71.25%.
     - Q2 drops DROP2's eleven cells, and Ada grades 71.6666…%.
     - The drop-2 fractions per student were worked by hand from the file's own table.
   - Companion checks in the same run, all green:
     - The legacy number drops one in both terms.
     - Where both keys are present, the map governs.
     - An orphan key, `1.5` and `'2'` per key all drop nothing.
     - A map that is not an object is read as no map.
2. **[x] An earlier build's `dropLowest: 1` restores and grades as before.**
   - Method: the live year holds Quizzes as `dropLowest: 1` with no map, across two terms. The backup
     module writes it, and it is restored through the real `[data-backup-confirm]`.
   - Result: the key is exactly as it was, Ada is at 71.25% in both terms, and Quizzes shows `1` in
     both term fields while Tests shows blank in both.
3. **[x] Conversion.**
   - Typing 2 into Q2 on the legacy category writes `{Q1:1, Q2:2}` and deletes `dropLowest`. The
     document is already in that state when the input event returns, and `rev` goes up by exactly 1
     (381 → 382, read after `flush()`).
   - Q1 stays at 71.25%. Q2 moves to 71.6666…%. Tests is untouched.
   - Typing the 1 the field already shows writes nothing, and `rev` is unchanged.
   - A blank in Q2 removes the Q2 key. Then a 0 in Q1 removes the last key and the whole map, with no
     0 written and no `dropLowest` put back.
4. **[x] Copy.**
   - Evidence: `PASS | WO-3.83: copying a class carries each quarter's drop count …` in
     `copy-class.mjs`.
   - Fixture: Classwork holds the map `{A:1, B:1.5, D:3, gone:2}` beside a stray `'2'`.
   - Result: the copy holds `{copyA:1, copyD:3}` under its own fresh term ids, and no `dropLowest`.
     Quizzes' legacy 2 copies as a legacy 2 with no map.
5. **[x] Refusal.**
   - Typing 1.5 or -1 in Q2 writes nothing; the document is unchanged.
   - The error line is shown and reads: *"Drop lowest takes a whole number: 1 leaves out each
     student’s lowest score in Quizzes in Q2, 2 the lowest two. Leave it blank to drop nothing."*
   - A valid number typed afterwards clears it.
6. **[x] Mutation round.**
   - Mutation: `dropCountOf()`'s body was reduced to `const n = category && category.dropLowest;` and
     marked with a `MUTATION` comment.
   - The line-1 check went red: `FAIL | WO-3.83: a category whose quarters carry different counts …
     "q1":{"pct":69.16666666666667,"dropped":"[]",…},"q2":{"pct":69.16666666666667,"dropped":"[]",…}`.
     This line is quoted in `TESTING.md`.
   - The mutation run ended `2221 checks · 2217 passed · 4 failed`, `EXIT=1`. The four failures are
     all checks that read the map.
   - **Revert:** done by Edit as soon as the red line printed, while later sections were still running.
     `grep -rn MUTATION src` finds nothing from this work order. The green run (line 8) was taken
     before the mutation, over the same text.
7. **[ ] 👤 iPad portrait — not ticked; it needs a real iPad.**
   - What the harness measured, under an emulated coarse pointer: all 8 fields of a four-quarter,
     two-category class are 44×52 at both 1024 landscape and 768 portrait. Each line sits under its
     row's first line, every short name stays on its field's line, and nothing passes the row edge.
   - At 768 portrait the four pairs fit on one line.
   - The fields are `type="number"` with `inputmode="numeric"`. Whether iPadOS actually opens the
     keypad, and whether the line reads well, has not been checked.
8. **[x] Harness and sweep both green.**
   - `node tools/verify-shell.mjs`: `2221 checks · 2221 passed · 0 failed · 0 skipped`, 72,627 lines,
     1215s, `EXIT=0`, read from the log after it exited.
   - `node tools/wo-sweep.mjs`: `52 checks · 49 passed · 0 failed · 3 to review` (the three standing
     reviews), run after the revert.
   - An earlier run had 3 failures, all in the harness, and all repaired before the green run:
     - `categories-weights.mjs` had a literal field count of 9 (it is now 18 = 3 × (2 + 4 terms)).
     - My backup regex assumed compact JSON.
     - My block left Q1 with no drop ahead of WO-3.69's coarse check.
9. **[x] `TESTING.md` § WO-3.83** is written under Phase 3, with the Acceptance lines verbatim and
   evidence for each.

`wo-gate.mjs --audit` passes.

## Decisions the work order did not settle

- **Where `shortTermName()` lives.** Importing it from `src/term-record-view.js` would close a loop
  (term-record-view → classes → categories). It moved unchanged to a new `src/term-name.js` that
  imports nothing, following the `src/date-text.js` precedent. It is now in `SHELL`.
- **`.category-drop-field` is deleted** from `src/shell.css` (the mockup left this to the
  implementer). As a result, frame 0 of the mockup ("as shipped at v213") now draws that wrapper
  unstyled. The CSS header of the drawing says so.
- **Accessible name.** The field reads "…lowest scores in Quizzes to leave out of the grade in
  Quarter 2 of P1 — blank drops none".
  - The term is given by its full label; the printed name is the short one.
  - A term with no label prints "Term N".
  - The error line uses the printed (short) name, matching mockup C.
- **No-op edits write nothing.** Typing the number a field already shows does not convert a legacy
  category. One exception: a blank or 0 typed over a malformed legacy key still deletes that key, as
  WO-3.69's field did.
- **Orphan and malformed keys in an existing map are left alone** by an edit to another term. Only
  the edited key changes, and `dropLowest` is deleted on every write, so the two keys never coexist.
- **A map that is not a plain object** (an array, or a number) is read as no map. The category then
  falls back to its legacy number, in both the engine and the editor.
- **A class with no terms draws no drop line.**
- **Changes to existing checks:**
  - `verify/categories-weights.mjs` now works its field count out from the class's terms; this check
    was not in the work order's harness list.
  - WO-3.69's editor check and WO-3.71's key check now expect the new storage.

## Files changed

- `src/grade-engine.js`, `src/categories.js`, `src/classes.js`, `src/term-record-view.js`
- `src/term-name.js` (new)
- `src/shell.css`, `src/shell.js`, `sw.js` (`CACHE` v213 → v214, plus `term-name.js` in `SHELL`)
- `docs/data-model.md`
- `design/mockups/drop-per-quarter.html` and `design/mockups/proposed-drop-terms.css` (banners
  marked as lifted)
- `tools/verify/drop-lowest.mjs`, `tools/verify/copy-class.mjs`, `tools/verify/categories-weights.mjs`
- `tools/README.md` (call sites 2205 → 2216, executed 2211 → 2221)
- `TESTING.md`
- `plans/work-orders/phase-3-gradebook.md` (8 boxes ticked; the 👤 box left open; Status left as
  claimed)

## Out-of-scope temptations declined

- Marking recorded quarters in the editor (ruled against).
- Cleaning up orphan keys when a term is removed.
- A `SCHEMA_VERSION` bump or a fallback key for older builds.

## Draft CHANGELOG entry (for the teacher to decide)

> **Drop lowest is set per quarter.** Each category in *Categories & weights* now has a *drop lowest*
> line with one box per quarter — Q1, Q2, Q3, Q4 — so a category can drop the lowest quiz in one
> quarter and the lowest two in another. A count set before this build still applies to every quarter
> and shows in every box; changing one quarter's box leaves the others as they were, so a quarter
> already keyed into Blackbaud does not move. Copying a class carries each quarter's count to the
> copy. (WO-3.83)
