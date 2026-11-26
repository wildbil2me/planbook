# WO-2.57 — the overdue tone comes back on by default after a classroom trial · implementation brief

**Route** Claude (work-order-implementer)
**Work order** `plans/work-orders/phase-2-attendance.md`
**Report to** `.claude/dispatch/WO-2.57-result.md` — as your last act, and return it in-band too.

**Routing (orchestrator, 2026-11-24).** Claude, **Opus** (no model override). The deciding signal is
that the work is mostly *prose and judgment around one boolean*: the withdrawal comments must be
rewritten rather than trimmed, `TESTING.md` is teacher-facing, and the Traps (keep the key, set the
fixture's sound state on purpose rather than by toggle) are judgment traps — ROUTING § "Route to
Claude", prose and Traps bullets. The runner-up was Codex (Size S, one default flip, mechanically
checkable second line); set aside because it is a tie at best and ties go to Claude. No Codex probe
was run because this is not a Codex route.

---

## 1. The work order, verbatim

Every section of it, including **Why it exists** and **Traps**. These are not background: they
record decisions already made and already argued. An implementation that undoes one has failed
the work order however clean the code looks.

## WO-2.57 — the overdue tone comes back on by default after a classroom trial

**Ship** — · **Status** 🤖 CLAIMED — 2026-11-24 · **Size** S · **Depends on** WO-2.33, WO-2.64, WO-2.65

**The lock came off 2026-11-05, the owner's call.** It was on the overdue-tone design thread
(`plans/overdue-tone.md`): the trial passed on the owner's word 2026-11-04, the owner then picked a
new sound — the low pulse — and [WO-2.64](#wo-264--the-overdue-tone-becomes-the-low-pulse) built it
and was read on the iPad on 2026-11-05. **So the default this flips is the low pulse, not the tone the
trial heard**; the trial proved the alert fires, which is what the 📆 line asks, and the sound was
heard separately at WO-2.64's 👤 line. The Traps line *do not touch the tone* still stands.

**Booked 2026-09-30, out of WO-2.33's decision.** The owner re-ran the August sitting on the iPad and
neither failure came back (`TESTING.md` § WO-2.33), so the tone is coming back as it is. **But one
clean sitting does not undo four that failed**, and August's failures came after sittings that looked
fine at first. So the owner runs a trial first: the header speaker switched on on the teaching iPad,
on the deployed app, in real periods. This work order turns the default back on once the trial has
held up, and it is the `src/prefs.js` Deliverable WO-2.33 set aside for this reason.

**Ship is `—` for WO-2.33's reason.** The tint already does the job and nothing waits on the tone.

**Deliverables**
- **`src/prefs.js`: `alertSoundOn` defaults to `true`.** Keep the key. A device whose teacher tapped
  the speaker off has a stored `false`, and that choice must survive the flip; a device that never
  touched it starts chiming, which is the point.
- **The withdrawal's prose rewritten, not trimmed**: the `WITHDRAWN 2026-08-16` block in `src/prefs.js`,
  the matching comment in `src/alert-sound.js` (~88–98) and `OFF_LABEL`'s neighbourhood, so none of
  them still says the tone is opt-in.
- **The harness check that asserts the default flips with it.** `tools/verify/attendance-passes.mjs`
  ~625 asserts *a browser that has never touched the speaker is SILENT*; it becomes the opposite
  assertion, still made **before** any tap.
- **The fixture still sets the sound explicitly.** Today it turns the sound on with one click on
  `#soundsBtn`; under the new default that same click turns it **off**, and every tone check after it
  would go red or, worse, read `silenced` as correct. Set the state the checks need on purpose, which
  is WO-2.33's fourth Acceptance line carried forward.
- **`CACHE` bumped in `sw.js`**, `TESTING.md` § WO-2.57 and the `CHANGELOG.md` entry.

**Acceptance**
- [ ] 📆 👤 The owner has used the teaching iPad with the speaker on through at least two weeks of real
      periods, and every overdue pass in that time chimed at its thresholds, or any silence is written
      down and explained. A silence that is not explained sends this back to WO-2.33's probes, not on.
- [ ] A browser that has never touched the speaker plays the tone, and a stored `false` still silences
      it — both asserted by the harness, before any tap.
- [ ] `node tools/verify-shell.mjs` and `node tools/wo-sweep.mjs` pass, with the fixture setting the
      sound state explicitly rather than toggling from a default.

**Traps** — **Do not start before the 📆 line**: the trial is the evidence, and flipping the default
first makes every device the trial. **Do not rename the key** to reset everyone; a teacher who turned
the sound off chose that. **Do not touch the tone, the thresholds or `tools/audio-probe.html`** — the
probe page is kept on the owner's call (WO-2.33) as the first thing to run if the tone goes quiet
again.

---

## 2. Read these first, before writing anything

- `CLAUDE.md` — the architecture and the reasoning that must not be undone.
- Referenced by this work order:
  - `plans/overdue-tone.md`
  - `src/alert-sound.js`
  - `src/prefs.js`
  - `tools/audio-probe.html`
  - `tools/verify-shell.mjs`
  - `tools/verify/attendance-passes.mjs`
  - `tools/wo-sweep.mjs`
- `tools/README.md` § "Driving a browser over CDP" — four traps that all present as app defects
  rather than harness bugs, and that two agents have each rediscovered from scratch.

- **Every other place the key or `#soundsBtn` is touched — check each under the new default:**
  `tools/verify/settings-hub.mjs` (~79–103, ~242–267, ~322: it reads `planbook_alertSoundOn`, sets it
  with `setPref`, and restores it — make sure nothing there assumes an absent key means off),
  `tools/README.md` ~3494 (says `src/prefs.js` defaults it to false — that prose goes stale with this
  flip and must be corrected in the same sitting), and `src/outreach-view.js` ~80 (a comment naming
  the key; read it, change only if it now says something false).
- `src/prefs.js` ~206 also names `alertSoundOn` in another block's reasoning — read it.

**Traps the orchestrator adds, which the work order does not spell out:**
- **The 📆 👤 line (Acceptance 1) is NOT yours to tick.** Its evidence is the owner's word on
  2026-11-04, recorded in `plans/overdue-tone.md` lines 6–8. Cite that in `TESTING.md` § WO-2.57 as
  the evidence on record and leave the box `- [ ]` — the owner closes it. The *Do not start before the
  📆 line* trap is discharged by that record and the lock lifting on 2026-11-05; you are cleared to build.
- **"Before any tap" means set the stored state before the page reads it**, not after load. Both
  halves of Acceptance 2 — never-touched plays, stored `false` silences — must be observed with zero
  clicks on `#soundsBtn` between the state being established and the assertion. `tools/README.md`
  § "Driving a browser over CDP" has the traps on seeding `localStorage` before navigation.
- **The fixture trap is the real one.** After the flip, the existing one-click "turn sound on" becomes
  "turn sound off", and a check that reads `silenced` could then pass for the wrong reason. Make every
  tone check after the default assertion run against a state you set *explicitly* (e.g. `setPref` /
  `localStorage` to `true`), and make sure some check would go red if the fixture silently left the
  sound off. A mutation that proves it — e.g. default back to `false` turning your new default check
  red — is welcome; if you do one, **mark it `// MUTATION` and revert it before writing anything else**
  (AGENTS.md § dispatched with a work order).
- **`CHANGELOG.md`**: the work order lists it, the constraint block says leave it to the teacher.
  Resolve it this way: **draft the entry in your result file** under a heading "CHANGELOG draft", and
  do not edit `CHANGELOG.md` itself. The maintenance pass writes it.
- **Do not touch `playToneSequence()`, the note lists, the thresholds, `tools/audio-probe.html` or
  `tools/tone-audition.html`.** `wo-sweep.mjs` may have a count of `check()` calls recorded in
  `tools/README.md` — if your harness edits change the count, update the recorded number (WO-3.26's
  red sweep was exactly this).
- **Bump `CACHE` in `sw.js`** — `src/prefs.js` and `src/alert-sound.js` are SHELL files.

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

## 5. Done means these 3 lines, reported against one by one

1. 📆 👤 The owner has used the teaching iPad with the speaker on through at least two weeks of real periods, and every overdue pass in that time chimed at its thresholds, or any silence is written down and explained. A silence that is not explained sends this back to WO-2.33's probes, not on.
2. A browser that has never touched the speaker plays the tone, and a stored `false` still silences it — both asserted by the harness, before any tap.
3. `node tools/verify-shell.mjs` and `node tools/wo-sweep.mjs` pass, with the fixture setting the sound state explicitly rather than toggling from a default.

**Write `TESTING.md` § WO-2.57 — it is a deliverable, not a permission.** Add `### WO-2.57 — the overdue tone comes back on by default after a classroom trial` under `## Phase 2 — Attendance`, with this work order's Acceptance lines copied verbatim and the evidence for each beside it. If there is nothing to run, the section says so in two lines; a missing section cannot be told from a forgotten one, and `node tools/wo-gate.mjs --tick WO-2.57` refuses ✅ DONE without it.

Report honestly rather than favorably. A separate verifier reads your work cold against this
list and sees none of your reasoning — claiming a line you did not meet costs a correction
round, not a pass. Anything needing a real iPad or human eyes: say so, do not assume it.

