# WO-2.65 — the harness hears the whole tone, not its first note · implementation brief

**Route** Claude (work-order-implementer)
**Work order** `plans/work-orders/phase-2-attendance.md`
**Report to** `.claude/dispatch/WO-2.65-result.md` — as your last act, and return it in-band too.

**Routing.** Claude **Sonnet**, by budget fallback. The work is Codex-shaped — record the fields set on each oscillator and assert them against a table already written in WO-2.64; every Acceptance line is mechanical and the Traps are mechanics — but `verify-shell.mjs` now runs ~20 min (WO-2.64: 1195s) and the Acceptance demands one clean run plus three mutation runs (~80 min) against Codex's 20-min cap, so ROUTING § "Which Claude" sends a budget refusal to Sonnet. Opus was set aside: no sensitive surface, no convention, no design; the TESTING/CHANGELOG prose is a factual record (same route as WO-2.64).

---

## 1. The work order, verbatim

Every section of it, including **Why it exists** and **Traps**. These are not background: they
record decisions already made and already argued. An implementation that undoes one has failed
the work order however clean the code looks.

## WO-2.65 — the harness hears the whole tone, not its first note

**Ship** — · **Status** 🤖 CLAIMED — 2026-11-05 · **Size** S · **Depends on** WO-2.64 · **Blocks** WO-2.57
**Closes roadmap** *(no box. Owner-directed, 2026-11-05, out of WO-2.64's verdict.)*

**Booked 2026-11-05, out of WO-2.64's verdict**, and placed ahead of WO-2.57 on the owner's call.
The verifier found that the harness reads three figures per tone — note count, first frequency, first
note's gain — out of the `shape` that `playOverdueAlert()` builds from the note list it *asked for*.
So a later build that dropped `type: 'triangle'` from the real notes, changed a duration or an offset,
or changed the second note's gain would play a different sound with all 2209 checks green. The one
check WO-2.64 added for `type` and `attack` drives `playToneSequence()` with a hand-made note list,
so it proves the defaults and says nothing about what the two alerts play. **WO-2.57 is about to make
this tone the default on every device**, and the sound it makes is the thing the owner chose; that is
why this lands first.

**Deliverables**
- **`src/alert-sound.js`: the log entry carries what the loop built**, not only what it was handed.
  Inside `playToneSequence()`'s `forEach`, after each oscillator is configured, collect
  `{ f, type, t, dur, peak, attack }` *as set on the nodes* — `osc.type`, `osc.frequency.value`, the
  `start - t0` offset, `end - start`, the peak and attack actually ramped to — and return them as
  `notes` beside `oscillators`. `playOverdueAlert()` carries that list into the record. A muted or
  `locked` alert built nothing and records an empty list. Keep the entry a plain copy:
  `alertSoundLog()` already returns copies, and a nested array must be copied too.
- **`tools/verify/attendance-passes.mjs`: the WO-2.29 check asserts every note of both tones** against
  WO-2.64's table, field by field — six for the 5-minute tone, eight for the 10-minute one, every one
  `triangle` with attack 0.01. Times compared with a small tolerance (the context's clock is a
  float), everything else exact. The existing three-figure assertions stay; this is added beside them.
- **`CACHE` bump in `sw.js`**, **`TESTING.md` § WO-2.65** and the `CHANGELOG.md` entry.

**Acceptance**
- [ ] The log entry for a played alert carries the note list the loop scheduled, read off the
      oscillators it configured, and a muted or locked alert carries an empty one.
- [ ] The harness asserts all six notes of the 5-minute tone and all eight of the 10-minute tone —
      frequency, type, offset, duration, peak and attack — against WO-2.64's table.
- [ ] Each of these turns the check red, one at a time, and is reverted: `type: 'triangle'` removed
      from the 5-minute tone's second note; the 10-minute tone's second-note `dur` changed from 0.17 to
      0.25; the 5-minute tone's second-note `gain` changed from 0.5 to 0.32. `TESTING.md` § WO-2.65
      quotes each red line.
- [ ] `node tools/verify-shell.mjs` and `node tools/wo-sweep.mjs` pass. `CACHE` in `sw.js` is bumped.
- [ ] `TESTING.md` § WO-2.65 carries these lines verbatim with the evidence for each.

**Traps** — **Nothing audible changes**: not a note, a gain or a threshold, so there is no 👤 line and
none should be added. **Record what was set on the nodes, not the note list passed in** — copying the
input into the log is the exact gap this closes, one level down. **Do not flip the default**; that is
WO-2.57. **Do not read the figures out of `tools/tone-audition.html` at run time** — the harness checks
the app against WO-2.64's table, and the audition page is free to gain new candidates.

---

## 2. Read these first, before writing anything

- `CLAUDE.md` — the architecture and the reasoning that must not be undone.
- Referenced by this work order:
  - `src/alert-sound.js`
  - `tools/tone-audition.html`
  - `tools/verify-shell.mjs`
  - `tools/verify/attendance-passes.mjs`
  - `tools/wo-sweep.mjs`
- `tools/README.md` § "Driving a browser over CDP" — four traps that all present as app defects
  rather than harness bugs, and that two agents have each rediscovered from scratch.

- `plans/work-orders/phase-2-attendance.md` § WO-2.64 — **the table this work order asserts against** (the
  only source; do not read `tools/tone-audition.html` at run time).
- `.claude/dispatch/WO-2.64-result.md` — the last implementer's account of this same file and check.

**Traps the work order does not spell out (orchestrator's additions):**
- **`playToneSequence()` has a second caller**: the harness drives it directly with a hand-made note list
  (`tools/verify/attendance-passes.mjs` ~755). Adding `notes` beside `oscillators` in its return must not
  break that check; read it before changing the return.
- **Read the values back off the nodes** (`osc.type`, `osc.frequency.value`) and record the `start`/`end`/peak/
  attack variables *the loop actually passed to the scheduling calls* — not `n.f`, `n.dur`, `n.gain` from the input.
  If peak and attack are defaulted in the loop (`gain || 0.32`, `attack || 0.015`), record the defaulted value.
- **The WO-2.31 check (~1027) also reads `alertSoundLog()`**; keep it green, and note `alertSoundLog()` copies
  entries — the nested `notes` array (and its objects) must be copied too, per the Deliverable.
- **`tools/README.md` records the harness's `check()` count** (WO-2.64 moved it 2202→2203). If you add checks,
  update that number or `wo-sweep.mjs` goes red — the one sweep line that goes red on work being done.
- **Run budget**: verify-shell is ~20 min per run and has no section filter. Four full runs are owed (clean +
  three mutations). Run them in the background and wait; do not shortcut a mutation by reasoning about it.
  Mark each mutation with a `MUTATION` comment while it is in, and **revert it before writing anything else**
  (AGENTS.md); finish with `grep -rn MUTATION src tools` empty and a final clean run.
- **The `CHANGELOG.md` entry is a deliverable here** — write it, don't only draft it. No 👤 line: nothing audible changes.
- Do not commit.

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

1. The log entry for a played alert carries the note list the loop scheduled, read off the oscillators it configured, and a muted or locked alert carries an empty one.
2. The harness asserts all six notes of the 5-minute tone and all eight of the 10-minute tone — frequency, type, offset, duration, peak and attack — against WO-2.64's table.
3. Each of these turns the check red, one at a time, and is reverted: `type: 'triangle'` removed from the 5-minute tone's second note; the 10-minute tone's second-note `dur` changed from 0.17 to 0.25; the 5-minute tone's second-note `gain` changed from 0.5 to 0.32. `TESTING.md` § WO-2.65 quotes each red line.
4. `node tools/verify-shell.mjs` and `node tools/wo-sweep.mjs` pass. `CACHE` in `sw.js` is bumped.
5. `TESTING.md` § WO-2.65 carries these lines verbatim with the evidence for each.

**Write `TESTING.md` § WO-2.65 — it is a deliverable, not a permission.** Add `### WO-2.65 — the harness hears the whole tone, not its first note` under `## Phase 2 — Attendance`, with this work order's Acceptance lines copied verbatim and the evidence for each beside it. If there is nothing to run, the section says so in two lines; a missing section cannot be told from a forgotten one, and `node tools/wo-gate.mjs --tick WO-2.65` refuses ✅ DONE without it.

Report honestly rather than favorably. A separate verifier reads your work cold against this
list and sees none of your reasoning — claiming a line you did not meet costs a correction
round, not a pass. Anything needing a real iPad or human eyes: say so, do not assume it.

