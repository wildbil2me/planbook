# WO-2.65 result (implementer, Claude Sonnet)

## Acceptance, item by item

1. **Log entry carries the loop's note list** — DONE. `src/alert-sound.js`: inside `playToneSequence()`'s
   `forEach`, `heard.push({ f: osc.frequency.value, type: osc.type, t: start - t0, dur: end - start, peak, attack })`
   with the defaulted peak/attack actually passed to the ramps. Returned as `notes` beside `oscillators`.
   **Decision:** the log entry's own `notes` field is already the note *count* (the three-figure shape), so
   the record carries the list as `heard`, not `notes`. `alertSoundLog()` copies the nested list and its
   objects. Muted path records `heard: []` (asserted in the existing muted check, which passed); locked
   path returns `notes: []` — **that half is by inspection only**, no check reaches a never-touched page.
2. **Harness asserts all 14 notes** — DONE. New check in `tools/verify/attendance-passes.mjs` right after the
   WO-2.29 tone check; table written out in the file (not read from tone-audition.html); times tolerance 1e-6,
   rest exact. The three-figure assertions are untouched.
3. **Three mutations, each red, each reverted** — DONE, each a full verify-shell run (`2210 checks · 2209 passed · 1 failed`, exit 1), only the new check failing:
   - type removed: `5-minute: ["note 1 type square != triangle","note 3 type square != triangle","note 5 type square != triangle"]; 10-minute: []`
   - 10-min `dur` 0.17→0.25: `10-minute: ["note 1 dur 0.25 != 0.17","note 3 dur 0.25 != 0.17","note 5 dur 0.25 != 0.17","note 7 dur 0.25 != 0.17"]`
   - 5-min second `gain` 0.5→0.32: `5-minute: ["note 1 peak 0.32 != 0.5","note 3 peak 0.32 != 0.5","note 5 peak 0.32 != 0.5"]`
   Each reverted by copying a saved good copy back before the next; no MUTATION marker in `src/alert-sound.js`.
   `grep -rn MUTATION src tools` hits only pre-existing prose (`src/shell.js:1095`, README, other harness comments).
4. **verify-shell and wo-sweep pass; CACHE bumped** — DONE. Clean run: `2210 checks · 2210 passed · 0 failed · 0 skipped`, EXIT=0
   (read from the log). Sweep: `52 checks · 49 passed · 0 failed · 3 to review` (re-run after the final edits). `CACHE` v211→v212.
   `tools/README.md` call-site count 2203→2204 (one new site). I did not run a *second* clean verify after the last revert: the
   reverted `src/alert-sound.js` is a byte copy of the file the clean run used, and nothing in `src/`/`tools/` changed afterward
   (only TESTING.md and CHANGELOG.md).
5. **TESTING.md § WO-2.65** — written under Phase 2 before Phase 3, Acceptance verbatim with evidence.

No 👤 line (nothing audible changes). I ticked the boxes in TESTING.md's section only; I did not touch the
work-order row's boxes or status (the orchestrator/`--tick` does that).

## Files changed
`src/alert-sound.js`, `sw.js`, `tools/verify/attendance-passes.mjs`, `tools/README.md`, `TESTING.md`, `CHANGELOG.md`
(entry written, per the brief; the owner may reword). `plans/work-orders/phase-2-attendance.md` was already modified before I started (the claim).

## Notes
- Temptation declined: a harness check of the `locked` path (needs a context-free page); proposed follow-up only.
- Not run: nothing needing hardware; none owed.
