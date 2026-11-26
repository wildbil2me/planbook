# WO-2.57 — result (re-dispatch over an interrupted draft)

**Implementer:** Claude Opus 5.5, 2026-11-24. Not committed. `CHANGELOG.md` not touched (draft below).

## Bottom line

The default is flipped, the prose is rewritten, and both harness checks plus the explicit fixture are
in and mutation-proved. **Acceptance 3 is left open because `verify-shell.mjs` did not pass.** It ran
from the final tree to `2211 checks · 2210 passed · 1 failed · 0 skipped`, exit 1. The one failure is
WO-3.54's alignment check, which has nothing to do with this work order (details under Acceptance 3).
`wo-sweep.mjs` is green.

## Draft audit

I ran `git diff` on every file first. `grep -rn MUTATION` over the draft's six files found only
older prose in `tools/README.md` (lines about earlier work orders' mutation rounds) and the
pre-existing `src/shell.js:1095` comment. No live mutation was found in what the draft added.

- **`plans/work-orders/phase-2-attendance.md`**: the draft changed only the status line, which is
  the orchestrator's `--start`. **Kept.** My one change is ticking Acceptance 2.
- **`src/prefs.js`**: `alertSoundOn: true` and the rewritten block. That block covers why the key is
  named `alertSoundOn`, why the default came back on after the trial, why the key was kept through
  the flip, and that the default is now the low pulse rather than the tone the trial heard. **Kept
  as is.** It matches the brief and stays in scope: the key was not renamed and no other pref moved.
- **`src/alert-sound.js`**: **kept with one paragraph rewritten.** The draft's paragraph *"THE READ IS
  STILL `=== true`, AND NOW IT IS ONLY ABOUT JUNK"* said a stored value that is not a boolean reads as
  off. That is only half true. `getPref()` returns the default (now `true`) in three cases: the key
  is absent, the stored string is not valid JSON, or `localStorage` throws (Safari's private window).
  Under the new default all three now chime. Only stored JSON that parses to a non-boolean still
  reads off. I rewrote the paragraph to say exactly that. It also notes the private-window
  consequence: a tap to off cannot be stored there, so the switch goes back to on. The rest of the
  draft's rewrite (the on-by-default history and *"NOTHING ELSE ABOUT THE ALERT HANGS ON THIS"*) is
  accurate and was kept. `OFF_LABEL` is not in this file any more (WO-1.71 removed the header button).
  The only `OFF_LABEL` in the tree is in `src/presentation.js` and is unrelated, so the brief's
  "`OFF_LABEL`'s neighbourhood" no longer exists. `playToneSequence()`, the note lists and the
  thresholds are untouched in the draft and by me.
- **`sw.js`**: `CACHE` v212 → v213. **Kept.**
- **`tools/verify/attendance-passes.mjs`**: **kept as is**, after checking it against the brief:
  - The old *"is SILENT"* check became *"PLAYS"*. It asserts no stored key, `soundsOn()` true, the
    switch painted on at boot, and an actual `playOverdueAlert(1)` recorded as `played` with 6
    oscillators.
  - A second check writes the raw string `'false'` into localStorage and asserts `silenced` with 0
    oscillators.
  - Neither check clicks the switch. The fixture then calls `setPref('alertSoundOn', true)` and
    `refreshSoundChrome()` instead of tapping.
  - `soundBeforeB`/`audioBefore` moved below the probes, so the downstream log slices read the same
    entries as before.
  - Both changes were proved by mutation (below).
- **`tools/README.md`**: the draft's call-site bump from 2204 to 2205 was **kept** (the sweep confirms
  2205). Its history note on the WO-2.32 paragraph (~3503) was **rewritten**. It was one overlong
  line, it said "the seven checks above" (they are not above, they are counted in that paragraph),
  and it did not say plainly that the stale sentence is "defaults `alertSoundOn` to false". I also
  **added** a "WO-2.57 moved it from 2204 to 2205" entry after WO-2.64's. It includes a one-line
  back-fill for WO-2.65, which bumped the count without writing its entry, and the full-run figures
  with the WO-3.54 failure named.
- **Not in the draft, and still owed:** `TESTING.md` § WO-2.57 (written), and the checks of the other
  places the brief listed (below).

## Other places the brief said to check

- `tools/verify/settings-hub.mjs` ~79–103, ~242–267, ~322: it sets `true` explicitly before its
  switch walk and restores the exact prior raw value (or removes the key) afterwards. Nothing assumes
  an absent key means off. **Unchanged.** Its WO-1.71 check passed in the clean run.
- `tools/README.md` ~3494: corrected (see above).
- `src/outreach-view.js` ~80: says `planbook_mailDoor` is the same kind of per-browser fact as
  `presentationMode` and `alertSoundOn`. That is still true. **Unchanged.**
- `src/prefs.js` ~206–220 (the `mailDoor` block): names `alertSoundOn` as a per-device switch
  position. That is still true. **Unchanged.**

## Acceptance, line by line

1. **📆 👤 The two-week trial.** **Not ticked; the owner closes it.** The evidence on record is
   `plans/overdue-tone.md` lines 6–8 (the trial passed, every overdue pass chimed, the owner's word
   2026-11-04). It is cited in `TESTING.md` § WO-2.57.
2. **Never-touched plays, stored `false` silences, both asserted before any tap.** **Ticked.**
   - Both checks are PASS in the clean run (quoted in `TESTING.md`).
   - **Mutation 1** set the `src/prefs.js` default back to `false`, marked `// MUTATION`. The run gave
     `2211 · 2209 passed · 2 failed`: the PLAYS check went red, reading `soundsOn() = false … "state":"silenced"`,
     and the other failure was WO-3.54's. I reverted it by copying the saved file back.
3. **Both tools pass, with the fixture setting the sound explicitly.** **Not ticked.**
   - The sweep passes: `52 checks · 49 passed · 0 failed · 3 to review`, the three standing reviews.
   - `verify-shell.mjs` does not pass: `2211 checks · 2210 passed · 1 failed · 0 skipped`, EXIT=1.
   - The failure is `WO-3.54: + New assignment is the last control of the body's first row …`, with
     `{"justify":"flow-end","gapRight":0}`. The check wants `flex-end`, which is what
     `src/assignments.css:240` writes. The measured edge is correct.
   - The cause looks environmental, but I have not proved it:
     - This work order changes no CSS and nothing on the assignment list.
     - Edge on this machine updated to 158.0.4370.33 on 2026-11-21.
     - The last green run (2210/2210) was 2026-11-06.
   - I did not run HEAD without my changes to confirm. That would be another ~20-minute run.
   - I did not repair it, because it is out of scope. A **follow-up work order** should decide
     whether `flow-end` is a legitimate serialization of `flex-end` in this Edge version or a real
     regression.
   - The fixture half of the line is met and proved. **Mutation 2** removed the fixture's
     `setPref('alertSoundOn', true)`, marked `MUTATION`. The run gave `2211 · 2202 passed · 9 failed`:
     eight sound checks went red (`silenced`, *expected 6 notes, found 0*, …) plus WO-3.54. So a
     fixture that leaves the sound off cannot pass quietly. I reverted it by copying the saved file back.
   - Every result above comes from a log I read after its `EXIT=` line was printed.

After both reverts, `grep -n MUTATION` over `src/prefs.js src/alert-sound.js sw.js
tools/verify/attendance-passes.mjs` prints nothing. The three hits in the `TESTING.md`/`tools/README.md`
diff are prose describing the mutation round. The clean run and the final tree are the same for every
file the harness loads. After the clean run I edited only `tools/README.md` and `TESTING.md`, which
the app never loads, and re-ran the sweep after those edits.

**Not verifiable here:** anything on the iPad, and whether the low pulse is audible by default on a
device that never touched the switch. That needs the deployed app on hardware.

## Files changed

- `c:\dev\planbook\src\prefs.js`
- `c:\dev\planbook\src\alert-sound.js`
- `c:\dev\planbook\sw.js`
- `c:\dev\planbook\tools\verify\attendance-passes.mjs`
- `c:\dev\planbook\tools\README.md`
- `c:\dev\planbook\TESTING.md`
- `c:\dev\planbook\plans\work-orders\phase-2-attendance.md` (Acceptance 2 ticked; the status line is the orchestrator's)
- `c:\dev\planbook\.claude\dispatch\WO-2.57-result.md` (this file)

## Decisions and notes

- **WO-3.54 left red rather than fixed.** Changing an unrelated check to get a green number is
  exactly the scope growth the brief forbids. Acceptance 3 stays open on that evidence.
- **The private-window case is a real behaviour change, noted in the comment rather than handled.**
  Before the flip, a device whose localStorage throws was silent. Now it chimes and cannot be switched
  off persistently. That follows directly from "absent means the default". I did not change it,
  because handling it would mean changing `getPref()` or `soundsOn()`.
- **Declined:** `src/prefs.js` lines ~146–150 still say *"The muted speaker in the header is what
  pays for the choice"*. That has been stale since WO-1.71 moved the control into Settings, and it
  was not made stale by this work order, so I left it. It is worth a one-line fix in a later sitting.

## CHANGELOG draft

> **The overdue tone is on by default again (WO-2.57).** A device that has never touched *Sound
> alerts* now plays the low pulse when a hall pass reaches five and ten minutes, as it did before the
> tone was withdrawn on 2026-08-16. It came back after a two-week trial on the teaching iPad in which
> every overdue pass chimed (2026-11-04). The setting kept its name, so a device whose teacher
> switched the sound off stays silent. Nothing about the tone, its thresholds, the card colour or the
> spoken announcement changed.
