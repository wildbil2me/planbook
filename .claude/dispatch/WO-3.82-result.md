# WO-3.82 — result (implementer, Claude Opus)

**The cause is how the browser serialises the value, not a rule in `src/`.** Edge now reports `flow-end`
for `justify-content: flex-end` on the live row and on a bare throwaway element alike. I repaired the
check so it asserts the button's position and stopped comparing it to one browser's word. Both tools
are green. I committed nothing, and WO-2.57's diff is untouched.

## Acceptance, line by line

1. **[x] Computed value read and recorded, and the cause named.**
   - Baseline `node tools/verify-shell.mjs`, run on the tree as it stood (WO-2.57's diff included):
     `2211 checks · 2210 passed · 1 failed · 0 skipped`, `EXIT=1`.
   - The only FAIL was WO-3.54's line, with detail `{"cls":"assign-actions end","controls":1,"lastIsNew":true,"justify":"flow-end","gapRight":0}`.
   - The repaired check reads both values on every run. They were `"justify":"flow-end","flexEnd":"flow-end"`: the row, and a bare
     `<div style="display:flex;justify-content:flex-end">`.
   - The two readings are equal and the bare element has no rule to lose to, so the cause is serialisation.
   - Which Edge update made the change was **not** checked. The work order's 2026-11-21 guess is still a guess.
2. **[x] The check passes on today's Edge and still asserts the right edge sits on the content edge.**
   - PASS detail: `{"cls":"assign-actions end","controls":1,"lastIsNew":true,"justify":"flow-end","flexEnd":"flow-end","gapRight":0,"gapLeft":1078}`.
   - `Math.abs(gapRight) <= 1` is unchanged.
3. **[x] The mutation turns it red, and it is reverted.**
   - I changed `src/assignments.css:240` to `flex-start` and ran the full harness. It printed:
     `FAIL | WO-3.54: + New assignment is the last control … :: {"cls":"assign-actions end","controls":1,"lastIsNew":true,"justify":"flow-start","flexEnd":"flow-end","gapRight":1078,"gapLeft":0}`.
     That run finished `2211 checks · 2210 passed · 1 failed`, `EXIT=1`, and this was its only FAIL.
   - I edited the word back as soon as the line printed, while later sections were still running. The red line is unaffected, and `TESTING.md` says so.
   - `git diff --stat src/assignments.css` is empty.
   - `grep -rn MUTATION src/ tools/` finds only prose that was already there. None of it is mine.
4. **[x] Both tools pass.**
   - `verify-shell.mjs` on the repaired tree, taken before the mutation run: `2211 checks · 2211 passed · 0 failed · 0 skipped`, `EXIT=0`.
   - `wo-sweep.mjs`, re-run after the final TESTING.md edit: `52 checks · 49 passed · 0 failed · 3 to review`. The three are the standing reviews.
5. **[x] `TESTING.md` § WO-3.82** is under `## Phase 3 — Gradebook`, after § WO-3.81. It quotes the Acceptance lines verbatim with the evidence for each.

There is no 👤 or 📆 line in this work order. I ticked all five boxes in `plans/work-orders/phase-3-gradebook.md`. I left the status at `🤖 CLAIMED`, for `--handoff` / `--tick`.

## The decision the work order left open
The work order offered two repairs: accept both words, or measure. I did neither as written:
- **I kept and strengthened the measurement.** `gapRight ≈ 0` stays. I added `gapLeft > 1`: the first control's left edge sits more than 1px inside the row's content-left edge. That proves the row has slack, so `gapRight ≈ 0` actually discriminates. A row packed to the left fails it, and a row full of controls (where `gapRight` would pass whatever the alignment) goes red on `gapLeft` instead.
- **I kept the word but compared it to a reference.** The row is compared to the browser's own computed value for `flex-end`, read off a throwaway element, not to a literal or a list.
  - A list (`flex-end`, `flow-end`) goes stale at the next re-serialisation.
  - A list would also accept `flow-end` from a browser that reports `flex-end` for the declaration. That is exactly the "a rule in `src/` is winning" case.
  - With the reference, the premise test from line 1 runs on every pass.
- **The number of `check(` call sites did not change.** The count recorded in `tools/README.md` stands, and I did not touch that file.

## Grep of `tools/verify/` for the same pattern
- Only `assignment-list-tidy.mjs` reads a computed `justify-content` / `align-*`. Its one literal comparison is the line I repaired.
- `tools/verify/report-alignment.mjs` compares computed `text-align` to `left` / `center` / `right`. That is a different property, and it passes today. I named it in TESTING.md and did not change it.

## Shared tree
- `git diff TESTING.md` shows WO-2.57's two hunks (around 13765 and 13773) intact, plus mine at ~21488.
- I did not checkout, restore, stash or stage anything.
- `src/prefs.js`, `src/alert-sound.js`, `sw.js`, `tools/README.md` and `tools/verify/attendance-passes.mjs` were not edited.
- Every verify-shell run included WO-2.57's diff. No check of WO-2.57's failed in any of the three runs.
- No `CACHE` bump. Nothing in `SHELL` moved.

## Files changed
- `c:\dev\planbook\tools\verify\assignment-list-tidy.mjs`: `READ` gains `flexEnd` (the throwaway-element reading) and `gapLeft`. WO-3.54's second check now compares against both, with comments saying why.
- `c:\dev\planbook\TESTING.md`: § WO-3.82 added. Nothing else changed.
- `c:\dev\planbook\plans\work-orders\phase-3-gradebook.md`: five Acceptance boxes ticked.
- `c:\dev\planbook\src\assignments.css`: mutated and reverted, no net change.

## Draft CHANGELOG entry (for the teacher; not written to CHANGELOG.md)
> **The harness stopped failing on a word Edge changed.** Since late November, Edge has reported
> `justify-content: flex-end` as `flow-end`, and one check of the assignment list's + New button had
> compared that word directly. It went red for every work order with the button exactly where the drawing
> puts it. The check now asserts the button's position from both sides: its right edge on the row's edge,
> with slack on the left. It holds the word only against the browser's own reading of `flex-end`, so the
> next re-serialisation is not a red run, and a stylesheet rule genuinely winning still is. No app change.

## Not done / temptations declined
- I did not find out which Edge version changed the serialisation.
- I did not touch `report-alignment.mjs`'s `text-align` comparisons. They pass, and widening the row was out of scope.
