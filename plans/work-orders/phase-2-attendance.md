# Phase 2 work orders — Attendance

**Phase goal:** the owner stops opening Roll Call!.

**Read [`../rotating-schedule.md`](../rotating-schedule.md) before starting anything in this phase.**
It is a decision record, and it exists because the next session will want to build a cycle model.
There is no schedule object, no rotation, no meeting pattern: a class met if it has an attendance
record without an `exception`.

WO-2.1 through WO-2.4 are Ship 1 (day one). WO-2.5 through WO-2.7 are explicitly cut from Ship 1
and land in Ship 2.

**Drawings, 2026-10-09: read them before building WO-2.58, WO-2.59 or WO-2.60.**
[`attendance-header.html`](../../design/mockups/attendance-header.html),
[`attendance-dialogs.html`](../../design/mockups/attendance-dialogs.html) and
[`attendance-today.html`](../../design/mockups/attendance-today.html), styled in
[`proposed-attendance.css`](../../design/mockups/proposed-attendance.css), with every question
collected in `design/mockups/README.md` § "The attendance screen". The iPad frames show their 44px
controls only on a touch device, so read them on the iPad.

---

## WO-2.1 — Attendance registry: students × recent days

**Ship** 1 · **Status** ✅ DONE — 2026-08-06 · **Size** L · 🚩 · **Depends on** WO-1.7, WO-1.10
**Closes roadmap** Phase 2 → "Marking screen, exceptions-only", "Marks `P / T / A / E / D`",
"One-tap drop", "Three distinct states per class per day", "Mark a **past** date"

**Why it exists.** This is the critical-path flow — it runs while students walk in, and it is the
one thing the owner does every single class period. It is also *the riskiest thing on day one*: a
live term of attendance in a three-week-old app.

**Read this before building.** A first pass at this work order shipped a one-class, one-day screen
with five explicit `P T A E D` buttons per student. It passed every acceptance line it had, and it
was **wrong for the owner** — she came from Roll Call!'s registry view, which shows six days of
columns at once, and going back to one day at a time is a step down from the app she is replacing.
The fault was in this work order, not the build: the original cut split Roll Call!'s single surface
across three work orders (today here, past dates in WO-2.2, history in WO-2.6), so the multi-day
view was partitioned away before anyone wrote a line of it. **WO-2.2 has been merged into this
work order** for that reason — see its tombstone below. The commit holding that first pass is
`11f0780`; its storage layer and predicate survive, its rendering does not.

**The reference is Roll Call!'s registry view** — `src/dashboard.html`, `#registryView`, and
`renderHead()` / `getWindowedDays()`. Read it before designing anything here.

**Deliverables**
- **The default surface is a table for one class: students are rows, recent dates are columns,**
  most recent first. `DEFAULT_DAY_COLS = 6` in Roll Call!; match it, and show fewer on a narrow
  viewport rather than scrolling sideways.
- **Which dates are columns:** the last N **weekdays**, Mon–Fri, by calendar. *Not* the dates this
  class has records for — a day you forgot has no record, and a hole you cannot see is a hole you
  cannot fill. This is a calendar fact, not a schedule model; nothing here predicts which classes
  meet. Re-read [`../rotating-schedule.md`](../rotating-schedule.md) if that feels like a loophole.
- **Tap a cell to cycle the mark.** Roll Call!'s cycle is `'' → P → A → T → E`. Ours is
  **`'' → A → T → E → D → ''`** — `P` is skipped because present is never stored, and `D` joins the
  cycle because Planbook has no hall-pass flow to log it from. That is a deliberate divergence from
  the owner's habit and the only one; name it in the UI, not just here.

  > **Amended 2026-08-06, under WO-1.13.** The owner reordered the two middle steps: the cycle
  > shipped as `'' → A → E → T → D → ''`, event before tardy, because the second-commonest mark in
  > her rooms is a student pulled out for an event rather than one arriving late. The line above is
  > left as written because it is the decision this work order was built from; this is what changed
  > after it. Nothing else about the cycle moved — `P` is still the never-stored wrap-around, and a
  > resting cell is still drawn as `P`. `src/attendance.js`'s `CYCLE`, the hint under the grid, the
  > harness's five-tap check and `TESTING.md`'s 👤 line all say the new order.
- **Every column header carries that class's state for that date** — taken · dropped · not taken
  yet — because in a grid an empty cell is ambiguous on its own (see Traps).
- **Per-column controls, as in Roll Call!:** today's column marks the class dropped in one tap; a
  past column takes a deliberate unlock before it accepts edits, and says so while unlocked.

  > **Amended 2026-08-07, under WO-2.12: backfilling a past day needs a day column, and in portrait
  > there is only today's.** So correcting last Tuesday means turning the iPad to landscape, where
  > the week and its ✏ come back. Paging still works in portrait — "Earlier" simply walks back one
  > weekday per tap instead of six — but the rotation is the route, and this is the accepted cost of
  > portrait showing today rather than a gap someone should try to close. Written here rather than
  > only in WO-2.12 so that it is beside the unlock it constrains; `src/attendance.js`'s
  > `editPastDay()` carries the same note at the code.
- **Past dates are markable and land on that date**, with unmissable indication that you are not on
  today. Future dates are blocked or clearly flagged.
- **Finding the holes:** untaken columns are visually distinct at a glance, so "which day did I
  forget?" is answered by looking rather than remembering.
- Class-level **"Everyone's here"** (writes `{ classId, date, marks: {} }`) and **un-drop**, both
  without leaving the screen. "Everyone's here" is what replaces Roll Call!'s `'' → P` step.
- Search, filter-by-mark pills, and sort by first/last name, per Roll Call!'s `#registryView`.
- Storage exactly per [`../../docs/data-model.md`](../../docs/data-model.md): one record per class
  per date; `marks` holding only exceptions; `exception` present means the class did not meet.
- The home-screen card slot from WO-1.10 filled with today's state per class, each with a one-tap
  fix. The home screen stays the all-five-classes view; this screen is one class in depth.

**Reuse from `11f0780`, do not rewrite:** `stateOf()`, `setMark()`, `dropClass()`, `ensureRecord()`,
and the exceptions-only guard in [`../../src/attendance.js`](../../src/attendance.js) are model code
and are already verified by 260 harness checks. The rendering half is what changes.

**Out of scope** — percentages (WO-2.4), the keyboard path (WO-2.5), per-student history and
print/CSV output (WO-2.6). Calendar events still belong to WO-2.3; this screen will read them later.

**Acceptance**
- [x] A mark lands and survives a reload. *(One of the three things that must be right before
      students walk in.)*
- [x] **Six days of columns in LANDSCAPE, today's column alone in PORTRAIT, for a class of 26 and
      with nothing scrolling sideways in either.** 👤 **Rewritten by WO-2.12 on 2026-08-07 and closed
      by the owner the same day**, on her own iPad, against the build carrying both of that work
      order's re-cuts. This was WO-2.1's last open line.

      > **The line this replaces**, kept because it was ticked on the owner's own device on
      > 2026-08-06 and a tick is not deleted quietly: *"Six days of columns are visible at once for a
      > class of 26 without sideways scrolling on an iPad, in the orientation the owner actually
      > holds it."* WO-2.8 put a 160px `Passes` column into the grid, `dayColumnCount()` budgeted for
      > it, and portrait fell to four columns at 768–820px and five on the owner's 834pt 11″. That
      > was put to her as three options — four columns, five at a ~165px name cap, or six at a ~95px
      > one — and **she rejected the question** on 2026-08-07: in portrait this screen is held at the
      > classroom door to mark *today*, and the six-day window is read at a desk. So six-in-portrait
      > stopped being the goal, and a line whose goal has changed is replaced rather than re-ticked.
      > The half about *sideways scrolling* was always true, is measured, and carries over unchanged.
      > WO-2.12 is where the new line is built and argued.
- [x] A dropped class and an untaken class are visually distinguishable without reading fine print,
      and are distinguishable in the stored document — **in the column header and in the cells
      under it.**
- [x] Marking a class taken with zero exceptions still creates a record — otherwise "taken with
      everyone present" is indistinguishable from "forgot."
- [x] One tap drops a class; one tap undoes it.
- [x] Taking attendance for a class of 25 with two absences takes under 15 seconds on an iPad. 👤
      *(Needs a real iPad and a stopwatch.)*
- [x] **Attendance can be recorded for a date two weeks back and it lands on that date** — reached
      from this screen, without a separate view.
- [x] **The "not today" indication is visible in a glance, on an iPad, in a classroom.** 👤
- [x] **Future dates are either blocked or clearly flagged** — marking Friday's attendance on
      Wednesday is a mistake, not a feature.
- [x] **A hole deliberately left three days earlier is findable by looking at the grid**, without
      remembering which day it was.
- [x] All five marks are reachable from a cell without opening a submenu or leaving the row.
- [x] The document after a full day of five classes contains no `P` entries.

*Nine of twelve closed on the desk pass of 2026-08-06 — `verify-shell.mjs` 274 of 274, `wo-sweep.mjs`
10 passed / 0 failed / 1 standing review — with four mutation proofs behind the absence claims. The
status line above stays 🔨 IN PROGRESS on purpose: the three 👤 lines need the owner's own iPad, and
`TESTING.md` § WO-2.1 (the grid) lists the sitting they are owed.*

**Traps** — Storing `P` for present will pass every test here and quietly triple the document. The
absence of a mark *is* the mark. Do not add a "submit"/"finalize" step: a mark is saved when tapped,
because the teacher will be interrupted mid-class. And **the grid creates a new way to be
ambiguous** that the one-day screen did not have: an empty cell means "present" on a date the class
was taken, and "no data at all" on a date it wasn't. Those must not look alike, or the teacher will
read a forgotten day as a day everyone showed up.

---

### ~~WO-2.2 — Marking a past date~~ · merged into WO-2.1 on 2026-08-06

**This is a tombstone, not a work order.** It is deliberately demoted out of `##` so
`tools/wo-gate.mjs` no longer parses it; there is nothing here to start, and the ID is retired
rather than reused.

WO-2.2 asked for a date control, a not-today indication, past dates in the same three states, and a
list of recent dates with untaken classes. **Every one of those is now a WO-2.1 deliverable**, and
they are there because separating them was the mistake. Roll Call!'s registry view answers "what
did I forget?" by *showing six days at once* — the question never needs a date picker, a separate
view, or a list, because the hole is a blank column you can see. Cutting that surface into
"today" and "past dates" produced a WO-2.1 that shipped a one-day screen and satisfied its own
acceptance criteria while being worse than the app it replaces.

**Do not re-split this.** If a future session finds WO-2.1 large and looks for a seam, the seam
between today and yesterday is the one place there isn't one.

*(The `Ship 1` table in [`README.md`](README.md) and the route in [`ROUTING.md`](ROUTING.md) were
renumbered to match. `CHANGELOG.md` carries the entry. Historical mentions of WO-2.2 in
`CHANGELOG.md` and `plans/dispatch-retro.md` describe events that happened and are left alone.)*

---

## WO-2.3 — Days off & pre-drops

**Ship** 1 · **Status** ✅ DONE — 2026-08-08 · **Size** M · 🚩 · **Depends on** WO-2.1
**Closes roadmap** Phase 2 → "Days off and pre-drops, set ahead."

*Built 2026-08-07 — `verify-shell.mjs` **379 of 379** (thirteen new: twelve at the end of the
attendance section, one in the coarse sweep), `wo-sweep.mjs` 10 passed / 0 failed / 1 standing
review, with six mutation proofs behind the new checks. **All five acceptance lines close at the
desk** and are ticked below; what stays owed is a sitting on the owner's own iPad, listed in
`TESTING.md` § WO-2.3, which is why the status is 🔨 rather than ✅. Nothing in this work order
carries a 👤 acceptance line — the two things that want eyes are the fourth column palette read
across a room and the 44px of a date picker under a thumb, and both are judgements a headless
Chrome cannot make however green it measures.*

*Sat on the iPad 2026-08-08. **All three 👤 lines pass, and the sitting sent back five defects that
every green check above had missed.*** Two were layout under a real coarse pointer, one was the
software keyboard, one was a design rule that only looks wrong once a thumb is doing the work, and
one was a hole nobody had noticed because the feature that opened it had shipped the day before:
**days off could be set ahead and not looked at ahead**, because the registry's window ended at
today. All five are fixed on this branch (`verify-shell.mjs` **389 of 389**, ten new); the table,
those checks and the acceptance list they close are in `TESTING.md` § WO-2.3 → "What the sitting
sent back". The one that is a real
change rather than a fix is the registry paging **forward** as far as the calendar reaches —
`src/attendance.js`'s `dayColumns()` and `futureLimit()` carry the reasoning, and the rule it did
**not** touch is that `writableDate()` still refuses every date after today. Opening the columns was
only safe because the block was never in the rendering.

*Closed 2026-08-08 on a second sitting the same day: all eight checks over the six fixes pass, which
was the last line this work order owed. Two sittings on one day is what this work order actually
cost, and it is worth saying why rather than filing it as thoroughness — the first sitting found
five things behind a fully green harness, and the fix for the largest of them introduced the sixth.
**A change that opens a new axis on a screen re-opens every rule that was phrased against the old
one.** Here it was `Later ▶`, disabled by a test that had silently been answering two questions at
once for as long as the forward end and today were the same date.*

*Two modules, split the way `src/passes.js` and `src/attendance.js` already are.* `src/calendar.js`
*is the model — no DOM, no clock, never calls the store — and* `src/days-off.js` *is the only writer
of* `doc.events` *in the app. The registry reads the first through* `stateOf()` *and never touches
the second, which is what keeps "did this class meet" a question with one answer.*

*The fourth state is* `covered`*, and the word on screen is the event's own — "No school" or "Planned
drop", with the teacher's title beside it as the reason. It takes the dropped column's quiet grey
made **solid** rather than dashed: the two mean the same thing about the class and different things
about where the undo lives, and the undo is what a teacher is looking for when she reads that chip.
The header slot* `src/attendance.js` *reserved for it at WO-2.1 was filled without re-flowing
anything, and the 🚫 in a covered head became a 📅 — a door to the screen the reason was authored on
rather than an undo, because removing a holiday affects every class on every date of its range and
that is not a decision to take from inside one class's column head.*

*One consequence worth stating rather than discovering: **a covered day is read-only, so a class
that met on a school-wide day off cannot be recorded from the registry.** The escape hatch is the
calendar — narrow the range, or name classes instead — and that is a real cost, chosen over the
alternative of leaving the cells live, which would let a mis-tap invent a meeting on Thanksgiving.
Noted as a proposed follow-up rather than fixed here, because "record a class on a covered day" is
not in the Deliverables and a work order that grows is one that cannot be verified.*

**Why it exists.** Two things are known in advance and shouldn't wait for the day to load: holidays
(the whole school is out) and pre-drops (an assembly is shifting Thursday's rotation). Both are
authored as calendar **events** and **read** by attendance — never copied into attendance records.
Delete the holiday and every class follows automatically.

**Reference:** [`../rotating-schedule.md`](../rotating-schedule.md) § Setting exceptions ahead of
time, and its precedence rules. Follow them exactly.

**Deliverables**
- A minimal date-picker UI: mark a date or range school-wide `no-school`, or mark named classes
  `dropped` on a future date.
- Stored as `events[]` entries of kind `no-school` / `dropped` per the data model. Empty `classIds`
  means school-wide.
- The marking screen reads these at render: a covered class shows as not-meeting, with the reason.
- **Precedence:** a class met if it has an attendance record with no exception. Otherwise it did
  not meet, whether from its own record or from a covering event.
- **The one rule protecting history:** a day with attendance actually recorded stays a meeting even
  if a calendar exception is added over it later. Warn, and leave the record alone.

**Out of scope** — the month view over this data (WO-6.3), other event kinds (WO-6.1).

**Acceptance**
- [x] A `no-school` range across a week shows every class as not-meeting on every date in it.
- [x] Deleting that event restores all those days to "not taken yet" with no attendance records
      having been touched.
- [x] A future `dropped` event naming two classes affects only those two.
- [x] Adding a retroactive snow day over a date that already has recorded attendance **warns and
      does not void the record**. Verify the marks are still there afterward.
- [x] No attendance record is ever created by authoring an event. Inspect the document to confirm.

**Traps** — Copying the event into attendance records is the obvious implementation and it is the
one thing this design exists to prevent. It creates a second source of truth, and the one the
teacher isn't looking at is the wrong one.

---

## WO-2.4 — Counts & attendance percentage

**Ship** 1 · **Status** ✅ DONE — 2026-08-08 · **Size** M · 🚩 · **Depends on** WO-2.1, WO-2.3
**Closes roadmap** Phase 2 → "Per-student counts and attendance % over recorded meetings."

**Why it exists.** The owner reads both apps' numbers this year and **they have to agree**. That
makes the formula a compatibility requirement, not a design choice.

**Deliverables**
- A meeting predicate, used everywhere: an attendance record for that class with no `exception`.
  Never calendar days, never a formula over dates.
- Per-student counts of P / T / A / E / D, per term and per year.
- Percentage: **`(P + T + E + D) / (P + T + A + E + D)`**, matching Roll Call!. Excused absences and
  dismissals sit in the numerator, so an excused absence does not damage a student's rate.
- A meeting-count window helper (`last N meetings of this class`) exported for Phase 4's signals,
  since every signal window counts meetings rather than days.
- Counts visible per class and per student.

**Out of scope** — signals and thresholds (Phase 4), the history view (WO-2.6).

**Acceptance**
- [x] Percentages match a hand count across a term of a randomly shifting rotation. 👤 *(One of the
      three things that must be right before students walk in — verify against a real class. Run by
      the owner at the desk, 2026-08-08.)*
- [x] Dropped days and `no-school` days are absent from both numerator and denominator.
- [x] A student with one excused absence out of ten meetings shows 100%, not 90%.
- [x] Untaken days do not appear in the denominator.
- [x] A student with zero recorded meetings shows an honest empty state, not `NaN` or `0%`.
- [x] Cross-checked against Roll Call!'s number for the same class and date range. 👤 *(Quarter
      against quarter, per the precondition below. Run by the owner at the desk, 2026-08-08.)*

*Built 2026-08-08 — `verify-shell.mjs` **400 of 400**, `wo-sweep.mjs` 9 passed / 0 failed / 2
standing reviews, behind ten fixtures written for this work order. **Held at 🔨 IN PROGRESS for the
day it took to run the two 👤 lines**, which needed a real class and Roll Call!'s own numbers on a
🚩 go-live blocker — the roadmap box stayed unticked until the owner had run them. She ran the
sitting `TESTING.md` § WO-2.4 lists on 2026-08-08 and both agreed; closed the same day.*

*Two preconditions found while verifying, both of which will waste that sitting if she doesn't know
them first. **Term dates must be set on the class before either line is checkable** — terms ship with
blank `start`/`end`, which is valid, and an undated term now renders "Term dates not set · Year: N
recorded meetings" rather than a term figure. And **the comparison must be quarter against quarter,
never year against year**: Roll Call! disagrees with itself, its per-quarter sheet formula being
`(P+T+E+D)/(P+T+A+E+D)` (`bridge.gs:625-626`, which Planbook matches at the source) while its year
roll-up drops `E` from the numerator and `D` entirely (`dashboard.html:4058-4073`). A year-to-year
check shows a divergence that is Roll Call!'s, not this app's.*

**Traps** — Denominators built from calendar dates will look right in September and diverge by
November. The denominator is *recorded meetings of that class*, per class, always.

---

## WO-2.5 — Keyboard & touch pass

**Ship** 1 · **Status** ✅ DONE — 2026-08-08 · **Size** S · 🚩 · **Depends on** WO-2.1
**Closes roadmap** Phase 2 → "Keyboard path on desktop (row select, `P`/`T`/`A`/`E`, arrows) and
44px touch targets under…" *(re-quoted from the box on 2026-08-08, WO-2.15. The old fragment left
the parenthetical out and matched zero boxes, so the box was hand-ticked; a fragment is matched
against one line, so it stops where the box wraps and the ellipsis carries the rest.)*

**Why it exists.** The roadmap says both, not either, because building for one device is how the
other one becomes unusable.

**Moved into Ship 1 and marked 🚩 on 2026-08-08, and the reason changes what this work order is.**
This was written when the model was *"attendance is marked on the iPad while students arrive and
reviewed on the laptop afterward,"* which made the keyboard path an affordance for the quiet half of
the job. That model is inverted for the first term: **the laptop is the device of record and the
keyboard path is how a live class gets marked while students walk in** — see WO-G1's decision
record, which turns on two devices being two databases and sync being Phase 7.

So the deliverable is unchanged and the **standard it is built to is not**. This is now on the
critical path CLAUDE.md names: *fast enough to do while students arrive*, for a class of 25–30, by
someone who is greeting a room rather than looking at a screen. A keyboard path that is merely
present and correct passes the acceptance list below and still fails the term. Mouse-clicking 25
rows one at a time is the failure this work order exists to prevent, and until it lands the
laptop-only decision is not safe to act on.

**Do not let this quietly become an iPad work order.** The touch and screen-reader deliverables stay
— the iPad remains a verification device and Phase 7 brings it back as a peer — but the keyboard
half is the one with a term riding on it, and it is the half with no hardware sitting of its own
behind it. Every 👤 line in Phase 2 was closed on the iPad.

**Deliverables**
- Desktop: row selection, `P`/`T`/`A`/`E`/`D` keys to mark, arrow keys to move, Escape to
  deselect. Shortcuts discoverable, not folklore.
- Touch: audit every control added in WO-2.1–2.4 against the `@media (pointer: coarse)` block.
- Screen-reader labels on the mark buttons — an icon-only `A` button needs `aria-label` and `title`.

**Acceptance**
- [x] A full class can be marked from the keyboard without touching the mouse.
- [x] No attendance control is under 44px on a coarse pointer.
- [x] Keyboard focus is visible on every step and never lost after a mark.
- [x] The shortcuts are documented somewhere in the UI, not only in this file.

*All four measured at a desk on 2026-08-08 — `verify-shell.mjs` 428 of 428, twenty-two of them new,
eight mutations reverted. `TESTING.md` § WO-2.5 carries the evidence line by line and the mutation
table. **The classroom sitting is still owed**: five 👤 lines are open there, and the two that
matter are marking a real class from the doorway and the 44px pass on the owner's own iPad — the
figure above is an emulated coarse pointer at 1024×768, which is a measurement and not a thumb.*

---

## WO-2.6 — Attendance history & output

**Ship** 2 · **Status** ✅ DONE — 2026-08-11 · **Size** M · **Depends on** WO-2.4
**Closes roadmap** Phase 2 → "Per-student attendance history view" and "Print/CSV output for the
attendance record."

**Why it exists.** Cut from Ship 1 because the data is being recorded either way and the views can
follow. It becomes urgent the first time a guardian conference asks "which days?"

**Deliverables**
- Per-student history: every recorded meeting, its mark, and the running percentage, per term.
- Print view and CSV export of the attendance record for a class and term.
- Presentation-mode safe: no `supports` data on either surface.

**Acceptance**
- [x] A student's history lists exactly the meetings counted in their percentage — the two agree.
- [x] The CSV opens cleanly in a spreadsheet with dates as columns.
- [x] The print view fits a class on a page and carries the class, term, and date range.
- [x] Neither surface emits accommodation, medical, or plan data.

*Three of the four measured at a desk on 2026-08-11 — `verify-shell.mjs` 582 of 582, eighteen of them
new, six mutations reverted. `TESTING.md` § WO-2.6 carries the evidence line by line and the mutation
table.*

***The fourth was settled on paper the same day, and the two halves are worth keeping apart.*** *The
desk half of the print line was always measurable and was measured — the header carries the class,
the term, the date range and the count of recorded meetings, and a term of thirty meetings comes out
as two slices of twenty-four and six columns rather than one table nobody could print. What no
emulator has is a sheet of paper, and* **fits a class on a page** *is a claim about paper: the roster
down the page and the margins around it. The owner printed one on 2026-08-11 on the printer she has,
from a term of* **42 recorded meetings** *— the case that actually exercises the page break and the
repeated student column, where anything under twenty-four draws a single slice and proves neither.
All four* 👤 *lines in* `TESTING.md` *§ WO-2.6 were closed in the same sitting.*

***The CSV line is the one to read carefully, because it was ticked at a desk and the desk could not
have known.*** *The bytes were asserted character by character — BOM, CRLF, quoting, one row per
student, ISO dates as the columns — and the verifier still called the tick unsupportable, on a sharp
point: no name anywhere in the harness contains a non-ASCII character, so the* **BOM was asserted
present and never asserted useful**. *The owner's own roster settled it on 2026-08-11, accents
intact. The gap is worth remembering rather than closing quietly: an all-ASCII fixture set will keep
passing a UTF-8 claim it never tests, and the next export surface inherits that hole.*

---

## WO-2.7 — Roll Call! importer

**Ship** — · **Status** ⏳ DEFERRED — 2026-08-09 · **Size** M · **Depends on** WO-1.7
**Closes roadmap** Phase 2 → "Roll Call! importer."

**Deferred out of Ship 2 on 2026-08-09, by the owner: no live data is coming across from Roll Call!**
The 2026-27 rosters are pasted fresh and the attendance ledger starts empty, so there is nothing
historical to import that anyone wants imported. It keeps its work order, its roadmap box and its
dependency — the deferral is about *when*, not about whether — and it comes back the first time
someone wants a prior year read in. **It was also removed from WO-G2's dependency line the same day**;
a gate that waits on work nobody intends to do is a gate that gets waived, and a waived gate teaches
the next one that gates are advisory.

*(**The status line says so as of 2026-08-16**, WO-1.21. It had sat in `⬜ NOT STARTED` for a week,
and the residue was arithmetic: Phase 2's row in `work-orders/README.md` counted a work order nobody
was going to write, and `ROADMAP.md`'s Phase 2 row read 15/16 against a box nobody was going to tick.
`⏳ DEFERRED` is a *when* and not a *whether* — this keeps its work order, its dependency and its
roadmap box, and the box keeps its place in the file wearing a `⏳` that takes it out of the count.
Reviving it is a hand edit of the status line back to `⬜ NOT STARTED`, the marker off the box, and a
row in the running order.)*

*One thing goes with it, so it is not discovered later:* acceptance line 2 — *"imported attendance
produces the same percentage Roll Call! reports for that class"* — was the only mechanized check that
WO-2.4's formula agrees with the app it replaces. That agreement is a compatibility requirement, not
a preference (WO-2.4, *Why it exists*), so with the importer deferred it stays where it already was
in practice: the owner reading both apps' numbers by hand this term.

**Why it exists.** Cut from Ship 1 deliberately: August is a fresh year with fresh rosters, and they
get pasted. The importer is for *historical* data and can land any time before it's wanted. It is
an **import, not an integration** — nothing stays coupled afterward, and it costs zero permissions
because the teacher exports the file themselves and drops it on a file input.

**Reference:** [`../../docs/data-model.md`](../../docs/data-model.md) § Importing from Roll Call!,
and Roll Call!'s own `CLAUDE.md` for the exact sheet layout.

**Deliverables**
- File input accepting `.csv` / `.xlsx` exported from a Roll Call! class sheet.
- Reads the `Raw Input` roster: Full Name, Nickname, Student Email, Guardian 1/2 Name & Email,
  Counselor Name & Email, Graduation Year, Notes.
- Reads the term tabs: students from row 6, dates from row 5, marks from column L.
- **Preview before commit** — what will be added, what will be updated, what will be skipped.
- **Idempotent**: re-running must not double a roster or double attendance records.

**Out of scope** — reading anything from Drive. That would need the `spreadsheets` scope this whole
architecture exists to avoid. The teacher exports the file; the app never fetches it.

**Acceptance**
- [ ] Importing a real exported class sheet produces the right students with the right contacts.
- [ ] Imported attendance produces the same percentage Roll Call! reports for that class.
- [ ] Running the same import twice changes nothing the second time. Verify the document is
      unchanged, not just that the UI looks right.
- [ ] The preview accurately predicted what the commit did.
- [ ] No Google scope is requested at any point in this flow.

**Traps** — `.xlsx` parsing without a dependency is real work; if it threatens the phase, ship
`.csv` only and say so in `README.md`'s known limitations. Do not add a parsing library.

---

## WO-2.8 — Hall passes: issue, hold, return

**Ship** 1 · **Status** ✅ DONE — 2026-08-07 · **Size** M · 🚩 · **Depends on** WO-2.1, WO-1.13
**Closes roadmap** Phase 2 → "Hall passes: bathroom, nurse, quick"

*Built 2026-08-06; correction round 1 on 2026-08-07 date-gated the `D` coupling's reopen half and
qualified WO-2.1's six-column line, which this order made false in portrait. All seven acceptance
lines are verified — five at the desk, the two 👤 lines on the owner's own iPad on 2026-08-07.
**Two things came out of that sitting that are not defects in this order and are booked as their
own:** a misclicked pass can only be undone by Return, which writes a phantom trip into the
append-only log (**WO-2.11**, 🚩), and the portrait grid is down a day column (**WO-2.12**).
WO-2.1's acceptance line 2 stays qualified until WO-2.12 rewrites it — the owner's answer was
neither four nor six but "portrait should show today", which is a different line than the one
that was ticked. **WO-2.12 rewrote it on 2026-08-07**, and the qualification is gone with it: the
line now reads six in landscape and today alone in portrait, unticked, waiting on the owner's own
device.*

**Why it exists.** The owner issues hall passes every period in Roll Call! and found them missing
the first time she used Planbook's registry. This phase's goal is *"the owner stops opening Roll
Call!"* — and a Planbook without passes does not meet it, because she keeps the other app open for
this one thing.

**This feature was never in the roadmap.** It is not something a work order dropped; it was never
written down. The only two mentions anywhere in the repo — in
[`../../docs/data-model.md`](../../docs/data-model.md) § log and
[`phase-4-signals.md`](phase-4-signals.md) — cite Roll Call!'s pass log as a *precedent for
append-only storage*, not as a feature Planbook would have. Found on first use, 2026-08-06.

**The reference is Roll Call!'s pass flow** — `src/dashboard.html`: `startPass()` (~3328),
`timeBack()` (~3350), `passButtonsHTML()` (~5260), `_finalizeDismissedPass()` (~5126), and the
`col-passes` column in `renderHead()`. Read them before designing. Three types, in the owner's own
words: **Bathroom · Nurse · Quick** (Roll Call! labels them 🚽 Bath, 🏥 Nurse, ⚡ Quick).

**Deliverables**
- **A `Passes` column in the registry**, per Roll Call!'s `col-passes` at `min-width: 160px`. Three
  buttons per student while they are in the room; a single **Return** button while they are out.
  *(The attendance panel's 720px cap was lifted on 2026-08-06 partly for this — see
  `src/attendance.css`.)*
- **Issue a pass in one tap.** Records who, which type, and the time out.
- **Return in one tap.** Computes minutes out and appends one entry to the pass log.
- **A concurrent cap**, as Roll Call! has (`MAX_ACTIVE_PASSES = 3`), with the buttons disabled and
  the reason on screen rather than a dead control.
- **An open pass SURVIVES A RELOAD, A CRASH, AND A FORCE-QUIT.** See Traps — this is the one place
  this work order deliberately does *not* copy Roll Call!.
- **The pass log is append-only and keyed by student id**, per
  [`../../docs/data-model.md`](../../docs/data-model.md) § log. Never by name.
- **`D` and an open pass agree.** Marking a student dismissed while they are out closes the open
  pass rather than leaving one that never returns; undoing the `D` restores it. Roll Call!'s
  `_finalizeDismissedPass()` / `cancelDismiss()` pair is the model.

**Out of scope** — the elapsed-time banner, the overdue alerts, and the pass-history view, all of
which are WO-2.9. Pass data as a Phase 4 signal. Printing a physical pass.

**Acceptance**
- [x] Issuing a pass, force-quitting the app, and relaunching shows the student still out, with the
      original time out — not a cleared board. 👤 *(The reload half is measured: the record is read
      back out of IndexedDB after a `Page.reload` and the time out compared character for character.
      A force-quit of an installed PWA is not something a desk can do — run by hand on the owner's
      iPad, 2026-08-07.)*
- [x] Return writes one log entry with the right minutes, and the student's buttons come back.
- [x] The fourth concurrent pass is refused with a reason on screen, not by a dead button.
- [x] Marking a student `D` while they are out leaves no pass open, and undoing the `D` puts it back.
      *(Both halves are gated to today, and both are measured — a `D` edited on a later day neither
      reopens a finished pass nor retracts the dismissal from the log. The reopen half shipped
      ungated on 2026-08-06 and was fixed in correction round 1 on 2026-08-07; the harness fixture
      that could not express it was rebuilt in the same round.)*
- [x] The log is keyed by student id — verify in the document, not the UI. Renaming a student after
      the fact neither orphans nor re-attaches their passes.
- [x] Issuing and returning a pass creates no attendance record and changes no attendance mark. A
      student who went to the bathroom was present.
- [x] Every pass control clears 44px on a coarse pointer. 👤 *(Measured under an emulated coarse
      pointer with both shapes of the column on screen; the thumb test that is the actual line was
      run on the owner's iPad, 2026-08-07.)*

**Traps** — **Roll Call! keeps `activePasses` in memory only, and copying that here is the one
mistake this work order exists to prevent.** Over there the app runs a session on a machine that
stays awake; here it is an installed iPad PWA that iOS suspends and evicts, used by a teacher who is
interrupted every period. An in-memory pass means a force-quit loses track of a student who is
physically out of the room, and the app cannot say so because it no longer knows. That is a safety
property, not a convenience.

And **do not infer presence from a pass.** A student on a bathroom pass is present; the mark and the
pass are independent, and the `D` rule above is the only coupling between them.

---

## WO-2.9 — Pass banner, overdue alerts, and history

**Ship** 2 · **Status** ✅ DONE — 2026-08-14 · **Size** M · **Depends on** WO-2.11
**Closes roadmap** Phase 2 → "Overdue alerts, the elapsed clock, and pass history" *(field added
2026-08-13, on the build: the box has existed since the Ship 1 cut and no work order named it, so
nothing would have ticked it. `--audit` resolves it to exactly one box.)*

*Built 2026-08-13 — `verify-shell.mjs` **732 of 732**, `wo-sweep.mjs` 15 passed / 0 failed / 2
standing reviews, with four mutation proofs behind the new checks. Four of the five acceptance lines
are closed at the desk; **acceptance line 1 stays open on purpose** — ten minutes of a real
backgrounded PWA is not something a headless browser has, and `TESTING.md` § WO-2.9 lists the sitting
it is owed along with five other 👤 lines. Two things worth knowing about the build: the fired-ness of
an alert is a field on the open pass (`alerted`, documented in `docs/data-model.md`) rather than a
module variable, which is the same inversion WO-2.8 made about the pass itself and is what makes
"fires once" survive a force-quit; and the history is a new module, `src/pass-history.js`, rather than
a section of `src/attendance-report.js`, because that file's header promises never to import
`src/supports.js` and this surface has to ask it.*

**Why it exists.** Cut from Ship 1 deliberately: WO-2.8 makes the daily flow work, and everything
here is what makes it comfortable. The data is recorded either way, so these views can follow
without losing any of it.

**The banner itself moved to WO-2.11** on 2026-08-07, because cancel needed a surface to live on and
the 160px pass column had no room for one. What came forward was the card — name, type, time out,
Return and Cancel — and nothing else. **What stayed here is the hard half**, which is why this work
order is still M and still carries the Traps section below.

**Deliverables**
- **The elapsed clock on WO-2.11's card**, computed from the stored timestamp on every render. This
  is the piece the banner shipped without, and the Traps section is the reason.
- **Two escalating overdue alerts**, per Roll Call!'s configurable `alertOneMin` / `alertTwoMin`.
- **A pass history view**, per student and per class, reading the append-only log. This is the
  Planbook half of Roll Call!'s report modal — its `Student Report` carries a **Hall Pass History**
  table (`src/dashboard.html` ~4718: date, type, out, back, minutes, note) and its `Hall Pass
  Summary` tab is the per-class view (~4803). Both are worth reading before designing this.
- Presentation-mode safe, **and this view is the one that most needs it**: presentation mode is a
  parent-teacher-night tool, and a pass history is exactly what gets read beside a guardian. It
  obeys [`../../src/supports.js`](../../src/supports.js) like every other surface that names anyone.
  *(WO-2.11's banner deliberately does not — see the decision recorded there. That decision rests on
  passes and presentation mode never overlapping, which is true of a live class and **not** true of
  this view.)*

**Acceptance**
- [x] Elapsed time is correct after the app has been backgrounded for ten minutes. 👤 *(Closed by the
      owner 2026-08-14, on the installed iPad, along with the other six 👤 lines in one sitting — the
      Traps warning is the thing that was measured and the clock survived it. The desk half stands
      behind it: the stored stamp is wound 41 minutes into the past through the store with no timer
      running, and the next paint reads `41:0x` — a build that counted ticks reads `0:0x`.)*
- [x] Both alerts fire once each, not repeatedly, and not again after the student returns. *(All
      three clauses measured. The fired level is a field on the pass — `alerted` — so it survives a
      repaint, a reload and a force-quit, and it is gone with the record when the student is back.)*
- [x] The history view's totals match the log; a hand count of one student's passes agrees. *(The
      expected numbers are computed in Node off `doc.passes`, so the dialog is compared with the
      record rather than with the module that drew it.)*
- [x] A cancelled pass appears in no history view and in no total — WO-2.11 writes nothing, and this
      is the work order that would notice if that stopped being true. *(Measured as a before-and-
      after over the whole dialog; mutating `cancelPass()` into a zero-minute return turns five
      checks red, one of them this one.)*
- [x] Presentation mode suppresses names in the history view. *(Both readings: no name and no door
      in the class table, and the student view refuses through the module rather than through a
      missing button. The mode-off pass is asserted first, so the absence means something.)*

**Traps** — **iOS suspends timers when Safari backgrounds a PWA.** An elapsed counter that ticks
will read "2 minutes" after twenty, and it will do it silently. Compute elapsed from the stored
timestamp on every render; never accumulate. Same class of bug as the eviction hazard in
`CLAUDE.md` — correct on a desktop, wrong on the device this ships to.

---

## WO-2.10 — Mark cells: unconfirmed, timed, and noted

**Ship** 1 · **Status** ✅ DONE — 2026-08-06 · **Size** L · 🚩 · **Depends on** WO-2.1
**Closes roadmap** Phase 2 → amends "Marking screen, exceptions-only", closes "`U` for unconfirmed"
and "Timestamps on tardies and dismissals" *(see below)*

**This work order reshapes what a `marks` cell IS.** It carries two changes that arrived separately
and must land together, because both rewrite every reader and writer of `marks` and doing them in
sequence would mean migrating live student data twice — the second time over a real term, weeks
after go-live. They are folded deliberately, on 2026-08-06, with that reason.

**Why it exists.** The owner used the registry and found the marking model backwards for how she
stands in a room. Two specific complaints, 2026-08-06:

1. A cell starts on `?`, and the first tap jumps to `A` — so confirming a student **present** costs
   four taps round the cycle. The first tap should mean *"I see you, you're here."*
2. Tapping one student takes the whole class, so every other cell flips from `?` to `P` at once.
   You cannot tell who you have actually looked at.

Underneath both: **an unmarked student should read as absent, not present.** If the teacher is
pulled out mid-period, the honest record is "I had not accounted for these students", and the safe
default for the ones she never reached is absent rather than a silent room full of `P`.

**The design, in the owner's own construction.** A new code **`U` — unconfirmed** is written for
every student when a class is first touched, and deleted as each student is confirmed. It is a
temporary mark that sorts itself out as the real record is taken.

| Stored | Means | Drawn as |
|---|---|---|
| *(no entry)* | present | `P` |
| `U` | unconfirmed — **counts as absent** | `?` |
| `A` `E` `T` `D` | as today | their letter |

**The second change: a mark cell becomes an object, and `T` and `D` carry the time.** Roll Call!
captures the moment a mark settles on tardy or dismissed — `preTardyLog[si] = {time, dateStr}`,
flushed as `{last, first, type, time}` with a note, and surfaced as a "Tardy & Dismissal History"
section on the student report. **Planbook records only that a student was tardy, never when.** That
was never specified: `plans/` mentions "tardy" nowhere outside WO-2.1's cycle line, so no work order
could have produced it and no check could have failed it. Found by the owner, 2026-08-06.

It matters past completeness. Twenty minutes late and two minutes late are different conversations
with a guardian, and Phase 5's templates want the difference. Dismissal time is closer to a safety
record — when the student actually left the room. Phase 4 ranks by pattern, which is much weaker if
every tardy looks identical.

```jsonc
"marks": {
  "s_1": { "code": "T", "at": "2026-09-09T08:14:00-04:00", "note": "missed the bus" },
  "s_2": { "code": "A" },
  "s_3": { "code": "U" }
}
```

**Every cell is an object, including `U` and the untimed codes.** This is not decoration — it is
[`../../docs/data-model.md`](../../docs/data-model.md)'s own rule, one datatype over: *"A score cell
is always an object, never a bare number. Polymorphic cells (`87` here, `{v:87}` there) are where
grade bugs live."* A `marks` cell that is `"A"` sometimes and `{code:"T",…}` other times is exactly
that mistake. `at` and `note` are simply absent where they do not apply.

- **`P` is still never stored.** The exceptions-only rule is not repealed, it is re-pointed: the
  document holds exceptions to *present* exactly as it does now, plus `U` for students not yet
  reached. Clearing a mark still means present.
- **At rest the document is unchanged.** A finished class holds only its real exceptions, because
  every `U` has been deleted on the way. The `U` entries exist only between starting a class and
  finishing it, and they shrink as the teacher works.
- **A class left half-taken keeps its `U`s**, which is the point: that is an accurate record of an
  unfinished class rather than a fabricated complete one.

**The cycle** is `P → A → E → T → D → P`. `U` is **not a step** — it is where a cell starts, and
once tapped a cell never returns to it. From `?` the first tap gives `P`.

**Deliverables**
- `U` added to the vocabulary in [`../../src/attendance.js`](../../src/attendance.js) and to
  [`../../docs/data-model.md`](../../docs/data-model.md), described as temporary.
- **Initialization on the first attendance button pressed**, and never on merely opening the screen
  — see Traps. Two entry points, and they differ deliberately:
  - **Tapping a single cell** creates the record, writes `U` for every student in the class, and
    moves that one student to `P`. **Every other cell still reads `?`.** Nothing else on the screen
    changes.
  - **"Everyone's here"** creates the record and resolves *all* students to present at once. This
    is the one control allowed to change every row, because that is what it says it does.
- The cycle reordered to `P → A → E → T → D`, entered at `P` from `?`.
- **`U` counts as absent** wherever attendance is counted. WO-2.4 must treat it as `A` in
  `(P+T+E+D)/(P+T+A+E+D)` — in the denominator, not the numerator.
- **The home card says how many are unconfirmed** when a class holds any `U`. A half-taken class
  must be loud, not silent — see Traps.
- **Every `marks` cell is an object**, uniformly, per the shape above. One migration, run once, over
  documents that today hold bare code strings — including restored backups written before this
  work order. A restore of an old backup must come out right, not half-converted.
- **`at` is captured at the moment a cell settles on `T` or `D`**, from the device clock, stored as
  a full ISO timestamp with offset. Cycling *past* `T` on the way to something else must not leave a
  stray time behind — Roll Call!'s `_trackTardyMark()` handles exactly this case and is worth
  reading before writing it.
- **A note is editable on any mark**, reachable without leaving the row. Roll Call! offers it on
  tardies and dismissals; here it costs nothing to allow on all of them.
- **The time is visible where the mark is** — a tardy cell shows its time, or reveals it on the row,
  without needing a report to be run.
- Un-confirm is reachable: a student cycled by mistake can be returned to `?`, or the class reset,
  without leaving the screen.

**Out of scope** — hall passes (WO-2.8), compact view, the name-column width. Whether `D` leaves the
cycle once WO-2.8 lands: that is WO-2.8's call, and this work order keeps `D` where the owner put it.

**Acceptance**
- [x] Tapping one student's cell moves that cell to `P` and **changes no other cell on the screen**.
      Verify by reading every other cell, not by looking at one.
- [x] "Everyone's here" resolves every student to `P` in one tap, and the document holds no `U`
      afterwards.
- [x] A class with 25 students, two of them absent, is **two entries** in the finished document —
      no `U`, no `P`. Storage at rest is unchanged from WO-2.1.
- [x] Tapping one cell, then reloading, still shows one `P` and twenty-four `?` — the unconfirmed
      state survives, which is the whole reason it is stored.
- [x] A class nobody has touched has **no record at all** and reads "not taken yet". It is not a
      class of 25 absences. *(The single most damaging way to get this wrong.)*
- [x] The home card names the number of unconfirmed students on a half-taken class.
- [x] The cycle from `?` reads `P → A → E → T → D` and returns to `P`, never to `?`.
- [x] A student added to the roster after a class was taken does not acquire a mark for it
      retroactively.
- [x] Marking a student tardy stores an `at` timestamp; the marking screen shows the time without
      running a report.
- [x] Cycling `P → A → E → T → D` past `T` and landing on `D` leaves **one** time — the dismissal's
      — and no orphaned tardy time. Verify in the document.
- [x] Cycling all the way back to `P` clears the entry entirely: no code, no `at`, no note left
      behind.
- [x] A note typed on a mark survives a reload and appears on the same student, date and class.
- [x] **Every cell in the document is an object.** Not one bare string anywhere, including `U`s and
      including untimed codes. Inspect the document, not the UI.
- [x] **Restoring a backup written before this work order produces object cells**, with the codes
      intact and no `at` invented for marks that never had one. *(WO-1.5's restore path is the one
      thing standing between a teacher and a lost term — this is the acceptance line that says the
      migration did not eat it.)*

**Traps** — **Opening the screen must still write nothing.** `src/attendance.js` says so and the
reason stands: if arriving on a class wrote 25 `U`s, "not taken yet" would be unreachable the moment
a teacher browsed, and the home screen's only question would stop having an answer. Initialization
is an act, not a visit.

**A class holding `U`s is a meeting, and every `U` in it is an absence.** That is correct and it is
also dangerous: one stray tap creates a meeting with 24 absences in it. This is why the home card
must announce unconfirmed counts — the failure mode is silent, looks like data, and is only
discovered when a percentage is wrong in November. Do not ship the `U` state without the surface
that makes it visible.

And **`U` is not a sixth attendance code to a teacher.** It never appears on a button, never appears
in a total, and never reaches a report. It is scaffolding that the finished record does not contain.

**The migration is the dangerous half of this work order, not the cell shape.** Every document in
existence holds bare strings, and so does every backup file already on the teacher's disk. A
migration that runs twice, runs halfway, or runs on read without being written back is how a term of
attendance turns into `{"code": {"code": "A"}}` or vanishes. Convert on load, write back once,
and make a restored pre-WO-2.10 backup an acceptance line rather than an assumption — it is one of
the three things `CLAUDE.md` says must be right before students walk in.

**Do not put the time anywhere but the cell.** A `log` entry mirroring each tardy would reuse
machinery that already exists and would immediately create two records of one event, which is the
second-source-of-truth pattern this project has refused four times. The cell is the record.

---

## WO-2.11 — The pass banner, and cancelling a pass issued by mistake

**Ship** 1 · **Status** ✅ DONE — 2026-08-07 · **Size** M · 🚩 · **Depends on** WO-2.8
**Closes roadmap** Phase 2 → "The pass banner, and cancelling a pass issued by mistake" *(re-quoted
from the box on 2026-08-08, WO-2.15 — the old fragment paraphrased it and matched zero boxes)*
**Takes from WO-2.9** the banner card only — the elapsed timer, the overdue alerts and the history
view stay there. See *Why the banner comes with it*.

**Why it exists.** WO-2.8 shipped three issue buttons side by side in a 160px column and no way
back out of any of them. Found by the owner on 2026-08-07, in the first iPad sitting with the
finished feature — the same way hall passes themselves were found.

**What a misclick costs today**, which is why this carries 🚩 rather than waiting for WO-2.9:
[`../../src/passes.js`](../../src/passes.js) exports `openPass`, `closePass` and `reopenPass` and
nothing else. The only exit from an open pass is **Return**, which appends a permanent entry to
`passes` — a phantom trip, `minutes: 0`, for a student who never left the room. `passes` is
append-only, and `reopenPass()` refuses anything whose `endedBy` is not `dismissed`, so the app
cannot remove it afterwards. Phase 4 is specified to read pass data as a signal, so these
accumulate as real history in the record that feeds it.

### Why the banner comes with it

**There is no dropdown in Roll Call!, and an earlier draft of this work order said there was.**
Corrected 2026-08-07 against the source. What is actually there:

- The **grid cell** carries a bare `Return` and nothing else — `passOutHTML()`, `src/dashboard.html`
  ~5270, a single line.
- **Cancel lives on the active-pass banner card**: `✕ Cancel` beside `✓ Return`, ~3439, on a card
  that also holds the avatar, the name, the type chip, the time out, the elapsed clock and a note
  field. `cancelPass(si)` itself, ~3345, is four lines — `delete activePasses[si]`, repaint.
- Compact mode has its own `✕ Pass` beside Return, ~5027.

So in Roll Call! **you never cancel from the row you issued from.** That is the design, and it is
the answer to the constraint this work order was written around: the 160px column has no room for a
third target, and putting one there is how a thumb reaching for Return destroys a real trip's
minutes. The banner has room outright.

The owner chose this shape on 2026-08-07 over adding a control to the cell. What comes forward is
**the card and nothing else.** The elapsed timer stays in WO-2.9 deliberately — it carries the
iOS-suspend trap that WO-2.9's Traps section exists for, and cancel does not need it.

**Deliverables**
- **The active-pass banner**, per Roll Call!'s `renderActivePassBanner()`: one card per open pass,
  carrying the student's name, the pass type, and the time out. **No elapsed clock** — see above.
- **`✕ Cancel` on the card**, beside Return. It removes the entry from `openPasses` and **writes
  nothing to `passes`**.
- **`Return` on the card too**, as Roll Call! has it, so the banner is a complete surface rather
  than a place where half the actions live. The cell keeps its own Return; both call the same writer.
- **An `Add note…` field on the card**, as Roll Call! has it, and **`note` added to the pass
  record** — optional, absent where unused, the same shape rule the mark cell's `note` follows. It
  is typed while the student is out and **carried through `closePass()` into the `passes` entry**,
  which is what makes it worth anything: WO-2.9's history view renders it (Roll Call!'s
  `.sr-pass-note`), and a note that died on return would render nowhere.
  **Add the field now rather than in WO-2.9.** It is one optional string, and the alternative is
  retrofitting it onto pass records already written during a live term. No migration is needed —
  absent is a legal value — but [`../../docs/data-model.md`](../../docs/data-model.md) records it
  with the two collections.
- **A `cancelPass()` in the model**, beside `closePass()` and deliberately not a variant of it —
  cancel is not a close with a flag. `closePass()` writes history; this one is the only writer that
  removes an open pass without leaving a record, and it says so at the definition.
- **The banner is scoped to the class on screen** — `openPassesFor(doc, classId)`, not
  `openPassesIn(doc)`. Both exist in the model and this is the deliberate choice between them,
  made by the owner on 2026-08-07: passes are issued for one room at a time, and a banner carrying
  another period's students is noise on the screen you are standing in front of. A pass left open
  in an earlier class is **not** invisible — its own row keeps its Return button and its time out in
  that class's grid, which is the surface the owner confirmed on the iPad reads as a reminder. The
  cross-class case, if it ever wants one, belongs to WO-2.9's overdue alerts.
- **44px under `(pointer: coarse)`**, per the standing obligation.

**Presentation mode is deliberately NOT handled here**, and the reasoning is recorded because the
card is exactly the shape of thing a later session will flag. The card names a student beside a
coloured type chip reading `Bathroom` / `Nurse` / `Quick` (confirmed from a screenshot of Roll Call!
running, 2026-08-07), and `Nurse` beside a named child on a projected wall is health-adjacent
information of the kind [`../../CLAUDE.md`](../../CLAUDE.md) puts in the never-disclose set.

**The owner's call, 2026-08-07, and the argument for it:** presentation mode is a parent-teacher
night tool — reviewing a student's record with a guardian, not running a live class. Passes are
issued during class. The two do not overlap, so there is no card on the wall to hide.

**The residual case, named rather than hidden:** nothing expires a stale pass (WO-2.8, deliberately
— inventing a return time is the same sin as inventing a tardy's `at`). A pass forgotten in period 7
is still open at a 6pm conference. If the banner is ever drawn on a projector, that is how. The fix
if it happens is three lines, because the card only has to ask
[`../../src/supports.js`](../../src/supports.js) like every other surface — the work is knowing to,
which is what this paragraph is for.
**Out of scope** — presentation-mode handling for the card, per the decision recorded above. The
elapsed clock, the two overdue alerts, and the pass history view, all of
which stay in WO-2.9 and are why that work order still exists. Cancelling a pass that has already
been returned: that entry is history, the append-only rule protects it, and correcting it is a job
for the history view. An undo for the `D` coupling's dismissal-close, which has its own retraction.

**Acceptance**
- [x] Issuing a pass and cancelling it leaves `passes` **byte-identical** to before the tap, and
      `openPasses` back to its prior length. Verified in the document, not the UI.
- [x] A cancelled pass frees its slot against the per-class cap of three immediately.
- [x] Cancel and Return cannot be confused at speed on glass. 👤 *(Two sittings on the owner's iPad,
      2026-08-07. The first passed and sent the card back to be lifted from Roll Call! properly,
      which re-opened this line; the second passed on the re-cut card and returned a layout report —
      three open passes wrapped their buttons onto two rows in landscape and three in portrait,
      caused entirely by rules in the coarse block. Fixed, and the one-row property is now measured
      at the cap of three in both orientations. Cancel is no longer red at rest on a touch device;
      two of the three differences are carried by fill and glyph rather than hue. `TESTING.md` has
      the detail and the fix if that ever stops reading.)*
- [x] Cancelling creates no attendance record and changes no attendance mark — the same silence
      WO-2.8's acceptance line 6 measures.
- [x] A pass returned normally still writes exactly one entry. Cancel does not weaken Return.
- [x] A note typed on the card survives the Return and is on the entry in `passes`. A pass with no
      note carries no `note` key at all.
- [x] A note on a **cancelled** pass goes wherever the pass goes — nowhere.
- [x] The banner shows one card per open pass **in the class on screen**, and disappears entirely
      when that class has none — including when another class still does. Returning or cancelling
      from the **card** updates the row's cell, and from the **cell** updates the card.
- [x] The banner costs the registry no day columns — it is above the grid, not beside it. The
      portrait width budget is already tight and WO-2.12 is spending it.

**Traps** — **`passes` is append-only, and this work order is the one exception being added to
that rule, so it must not become two.** The rule protects trips that happened; a tap that sent
nobody anywhere is not one, and that is the whole argument. The failure mode to avoid is a
`cancelPass()` general enough to delete a *returned* entry — at which point the append-only claim
in [`../../docs/data-model.md`](../../docs/data-model.md) is no longer true of anything and
Phase 4's signal is reading a mutable log. Gate it on the pass being **open**, the way
`reopenPass()` is gated on `endedBy === 'dismissed'`.

And **do not implement cancel as Return with `minutes: 0`.** It reads as the smaller change and it
is the defect: a zero-minute trip is exactly the phantom record this exists to prevent, just
written deliberately.

---

## WO-2.12 — Portrait shows today, landscape shows the week

**Ship** 1 · **Status** ✅ DONE — 2026-08-07 · **Size** S · **Depends on** WO-2.8
**Amends roadmap** Phase 2 → WO-2.1's "students × recent days" grid, in portrait only

*Built 2026-08-07 — `verify-shell.mjs` **366 of 366** after two same-day re-cuts below (359 as first
built, 361 after the rotation trigger), `wo-sweep.mjs` 10 passed / 0 failed / 1 standing review, with
nine mutation proofs behind the new checks. Four of the six acceptance lines are closed
at the desk. **The status stays 🔨 IN PROGRESS on purpose:** the two 👤 lines need the owner's own
iPad in her own hands, and `TESTING.md` § WO-2.12 lists the sitting they are owed — along with
WO-2.1's rewritten line 2, which is the same sitting and the line that closes that work order's.*

*One thing found on the way that the work order did not ask for and that acceptance lines 2 and 3
turn out to require: **nothing in this app listened for a rotation.** `dayColumnCount()` is read when
the grid is painted, so before this the iPad could be turned and the grid would keep whatever it had.
That never showed because portrait and landscape drew the same six columns; it becomes "turn the iPad
and it still says today" the moment they differ. A `(orientation: portrait)` media-query listener is
the repaint, and it is argued under `dayColumnCount()`.*

*🔁 **Re-cut the same day, on the owner's report from her own iPad**, hours after this shipped: the
first turn worked, the turn back did not, a reload restored the week, and the next turn did nothing.
The arithmetic was never wrong — 359 checks were green over a build that failed at the door — and the
**trigger** was, in two WebKit-specific ways no Chrome harness can produce. A `MediaQueryList` that
nothing holds a reference to can be garbage-collected with its listener, which is exactly "worked
once, then never again"; and iOS reports pre-turn `innerWidth`/`innerHeight` while the change event
is being delivered, so the repaint measures the orientation the device just left. The trigger is now
the media query **plus** `resize` **plus** `orientationchange`, each looking three times (now, next
frame, and after the rotation settles), made free by a guard that compares the count it would draw
against the count on screen and does nothing when they match — which also answers the original
argument against `resize`. Two new checks, two that stopped being hand-rendered, two mutation proofs,
`verify-shell.mjs` **361 of 361**. Full account in `TESTING.md` § "The turn that only worked once".
**Neither cause is reproducible at a desk, so the 👤 sitting now asks for five or six turns, not
one.***

*🔁 **Re-cut again the same day, on the owner's second report:** page back three windows in landscape,
turn to portrait, and the screen showed 8/4 rather than today. Two defects behind one symptom. The
page position was counted in **windows** and the slice was `offset * count`, so a number standing for
where the teacher is got multiplied by a number that changes when the iPad turns — three taps is
eighteen weekdays back at six columns and three at one. It is counted in **weekdays** now and the
step is the window (`pageDays()` adds `count`), so "two taps is two weeks" survives and a laptop drag
from six columns to five stops sliding the teacher two weekdays sideways. And **portrait no longer
pages at all** — her rule, stated plainly: in portrait we only want to see today. Pinned in
`visibleColumns()`, which every paint goes through, because a turn is one of five routes into an
upright screen that is paged away. The page controls stay on screen disabled, the way `Later ▶`
already does at today, and their tooltip is the first place the backfill route is written where a
teacher can see it. `verify-shell.mjs` **366 of 366**, two more mutation proofs. Full account in
`TESTING.md` § "Paging across a turn".*

*And one defect the listener opens, fixed in the same pass: **an unlocked past column survives a turn
that takes it off the screen.** `editingPast` is module state, so unlocking Tuesday in landscape and
turning the iPad upright left `editDate()` answering Tuesday with no Tuesday drawn — every cell in
today's column read-only, under a banner naming a day that is not there. `pageDays()` already carries
the rule that covers it (the strip saying which day you are editing is only honest while that day is
on screen), so a turn takes the same exit through `lockPastDay()`. Measured, and the mutation that
removes it is tabulated in `TESTING.md` § WO-2.12.*

**Why it exists.** WO-2.8's 160px `Passes` column joined a grid WO-2.10 had tuned to fit with
nothing to spare, and the day columns paid for it. `dayColumnCount()` became a width budget and
portrait lost columns: four at 768pt, **five at the owner's 834pt 11″**, six only at 1024pt.

WO-2.8 escalated this as a three-way choice — four, five or six, the sixth bought by cutting the
name column to an avatar and an ellipsis. **The owner rejected the question**, 2026-08-07: in
portrait the screen is used at the classroom door to mark *today*, and the six-day window is a
thing you read at a desk. So portrait should show **today only** and landscape should keep six.

What that buys at 834pt: `834 − 80 chrome − 160 Passes − 72 = 522px` for the name column against
today's 232px cap. Full names, no truncation, and the Passes column stops competing for width.

**Deliverables**
- **A portrait rule in `dayColumnCount()`** ([`../../src/attendance.js`](../../src/attendance.js)),
  which is already a width budget and not a breakpoint ladder — this is a few lines, not a rewrite.
- **A documented exception to `MIN_DAY_COLS = 3`**, whose comment currently reads *"Three is the
  fewest this screen will draw."* That rule is not being deleted; it is being given its one
  deliberate exception, and the comment has to say which.
- **The name column's coarse cap revisited** now that it is no longer competing with five day
  columns — it went 256 → 232 under WO-2.8's pressure and that pressure is gone in portrait.
- **WO-2.1's acceptance line 2 rewritten**, in the work order and in
  [`../../TESTING.md`](../../TESTING.md). It is currently qualified with a ⚠ pointing at WO-2.8.
  Six-in-portrait stops being the goal, so the line is not re-closed as written — it is replaced,
  with the reason, and the owner closes the new one.

**Out of scope** — a portrait/landscape toggle the teacher sets by hand. The orientation is the
signal; a preference to override it is a setting nobody will find and everybody will have to
maintain. Also out: any change to what landscape draws.

**Acceptance**
- [x] Portrait draws exactly one day column — today's — with the Passes column intact. *(Measured on
      an emulated 834×1112 with a coarse pointer: one column, its date is today's, and the `Passes`
      head is still 148px+ wide.)*
- [x] Landscape still draws six, on the same device, with no reload. *(The same emulated device
      turned to 1112×834 and read WITHOUT the harness repainting it — so what passes is the trigger,
      not the arithmetic. Removing it turns this red. **And four more turns after it**, added on the
      re-cut: one flip and five flips are the two different questions, and the first build answered
      only the first.)*
- [x] Rotating the iPad mid-class repaints without losing scroll position or an in-flight mark. 👤
      *(The desk half was closed first — the mark made in portrait is on the cell and in the document
      after the turn. **The owner closed the rest on her own iPad, 2026-08-07, against the re-cut
      build**; the build this line was first written for failed on her device, which is what the
      re-cut above is.)*
- [x] Full student names are readable in portrait without truncation, at the owner's roster's
      longest name. 👤 *(The desk half was closed first — "Delacroix-Nguyen, Xiomara" is drawn in full
      in portrait with the ellipsis not engaging. **The owner closed her own longest name on her iPad,
      2026-08-07.**)*
- [x] The grid's wrap does not overflow in either orientation — the `overflow-x` valve stays shut,
      which is the WO-2.10 defect this must not reopen. *(Measured in both, at 834pt and at 768pt.)*
- [x] A narrow **laptop** window does not fall to one column. Orientation is the signal, not width
      alone, and a 900px browser window is landscape. *(900×700 fine-pointer draws five, 1280×900
      draws six. Implementing the rule as `w < 1024 → 1` turns this red and nothing else.)*

**Traps** — **`dayColumnCount()` is measured off `window.innerWidth`, not off the panel**, and the
comment above it explains why: this screen can legitimately be painted while `#classView` is still
hidden, and a hidden element measures zero. Whatever asks the orientation question has to survive
being asked a frame early, the same way the width question does.

**Backfilling a past day needs a day column**, so in portrait the teacher rotates to correct
Tuesday. That is the accepted cost of this trade and it should be written down where WO-2.1's
unlock is described, not left for someone to hit at the door.

---

## WO-2.13 — The totals are recomputed once per student; compute them once per render

**Ship** 1 · **Status** ✅ DONE — 2026-08-08 · **Size** S · **Depends on** WO-2.4
**Amends roadmap** Phase 2 → WO-2.4's "per-student counts and attendance %", on the render path only

**Why it exists.** WO-2.4 is arithmetically correct and verified — this work order does not touch a
single number it produces. What it fixes is *how many times* that arithmetic runs.

`attendanceTotals()` (`src/attendance.js:1153`) calls `meetingDates()` (`:1129`), which walks the
whole of `doc.attendance`, dedupes the dates it finds, and then runs `stateOf()` on every candidate —
and `stateOf()` calls `recordFor()`, which is another full scan of the ledger. `attendanceTotals()`
then maps `recordFor()` across those dates a second time. That is the cost of one student.

It is called **once per student**, inside `students.forEach` at `:2943-2944`.

**The meeting dates are identical for every student in the class.** A 26-student roster therefore
computes the same list of dates twenty-six times, and re-derives every record on it twenty-six
times, to produce twenty-six different tallies over one shared set of days. The only per-student part
is `readingOf(record, studentId)` — one property lookup per meeting.

Measured: **76 ms** for one `renderAttendance()` at 875 records / 175 meetings / 27 rows, desktop
headless. A full year across five classes is that size. On an iPad, that lands somewhere in the
region of 250–400 ms — **after every mark tap**, on the screen `CLAUDE.md` names as the critical
path, being used while students walk into the room.

**The fix has an obvious shape and this file already argues for it three times within twenty lines of
the offending code.** `renderRows()` hoists `perColumn` (*"Read once per column rather than once per
cell: twenty-six rows times six columns is a hundred and fifty-six lookups through the whole
attendance array otherwise"*), `cover` (*"asking the calendar once per cell would walk `events`
twenty-six times to arrive at one answer"*), and `passesFull` (*"Read once for the whole table rather
than once per row… asking it twenty-six times would walk `openPasses` twenty-six times"*). The
per-student totals were added **one line below that last comment** and do the thing it forbids.

**Deliverables**
- The meeting dates for the render's window, and the record on each, computed **once per render** and
  shared across every row — the same hoist `perColumn` and `passesFull` already are, in the same
  place and in the same style.
- Every student's counts folded out of that one shared pass. `readingOf()` stays the per-student
  reader; `stateOf()` stays the meeting predicate.
- The same treatment for the class-level counts at `:3114-3116`, which call `meetingDates()` twice
  more per render, and for the detail panel at `:3052-3053`, which computes a year and a term total
  for one student while the row above it has already computed the same thing.
- A measured before/after recorded in the work order and in `TESTING.md`.

**Out of scope** — any change to the arithmetic, the formula, the predicate, or the rendered strings.
Caching *across* renders, or anywhere outside one `renderAttendance()` call. Indexing `doc.attendance`
in the store, which is a bigger decision than this work order and would touch every reader in the app.

**Acceptance**
- [x] **Every total is byte-identical to today's output.** This is a pure refactor. Assert the full
      `attendanceTotals()` return object — counts, `meetings`, `attended`, `percent` — for a roster
      including a student with no marks at all, a student with an `E`, and a student with a `U`,
      against the values recorded in `tools/verify-shell.mjs`'s WO-2.4 block today.
      *(All four objects match, `percent: null` on the zero case included.)*
- [x] All eleven existing WO-2.4 checks still pass, unmodified. If a check has to be edited to
      accommodate this change, that is a behavior change and the work order has gone wrong.
      *(`git diff -U0 -- tools/verify-shell.mjs | grep -c "^-[^-]"` returns 0 — purely additive.)*
- [x] A before/after measurement of `renderAttendance()` at 875 records / 175 meetings / 27 rows,
      taken the same way both times, reported as two numbers. The before figure is 76 ms.
      *(Measured 2026-08-08: before 40.10 / 32.80 ms, after 9.20 / 9.20 ms — see the pair below. The
      76 ms does not reproduce on this machine; the before column above replaces it.)*
- [x] `meetingDates()` is called **O(1) times per render**, not once per student. Assert it by
      counting calls, not by reading the code. *(`2 call(s)` measured — the count seam was live, not
      the `calls === null` path. That fallback is a known soft spot: the assertion is
      `calls === null || calls === 2`, so it would go quietly green if the exports were ever
      dropped.)*
- [x] `stateOf()` is still the only meeting predicate, and `readingOf()` is still the only cell
      reader. No second copy of either appears anywhere in the diff.
- [x] The detail panel and the class-level count line show the same numbers they show today.
      *(Both byte-identical across the mark; the filtered-out **row** is the one thing that changed,
      and it changed from stale to correct — see the note below.)*
- [x] Marking a student re-renders with the new totals immediately — the shared pass is rebuilt per
      render, not carried between them. 👤 *(A stale total after a tap is the failure mode this
      work order introduces if it gets caching wrong, and it is the one a desk check will miss.)*

**Traps** — **The tempting fast version is the wrong one.** A hand-rolled loop that tests
`record.exception` directly, or that skips `stateOf()` because "we already know which dates are
meetings", rebuilds the precedence rule in a second place and undoes WO-2.4's central design — see
`plans/rotating-schedule.md` § Precedence and the header on `stateOf()`. Call the predicate once and
keep the answer; do not write a faster predicate.

**Do not cache across renders.** The whole point of the hoist is that it lives and dies inside one
`renderAttendance()`. A module-level cache keyed on class id will be correct until the day a mark,
an event or a restore changes the ledger without going through the invalidation nobody remembered to
write — and the symptom is a wrong percentage, which is the one thing WO-2.4 exists to prevent.

**`percent: null` is not zero and must survive the refactor.** A student with no recorded meetings
reads "No recorded meetings"; a folded-counts implementation that initialises to `0` and divides
will produce `NaN` or a confident `0%` for exactly the students a teacher is most likely to be
looking at in the first week.

**Implementation run — 2026-08-08, correction round 1.** The first-round tree was run outside the
sandbox twice, both times green (`404 checks · 404 passed · 0 failed · 0 skipped`); the harness is
not broken. This round adds the missing active-filter/detail-open regression, filtered-out row,
exact dated-term detail, and `unconfirmAll()` checks. Its timing block now returns the nine samples
before touching the optional call-count seam, so it can also time `HEAD:src/attendance.js`, and its
fixture restore is persisted.

**Before/after pair — 2026-08-08, measured on the owner's machine.** Same harness, same fixture
(875 records / 175 meetings / 27 rows), same Edge, one sitting. The "before" was taken by checking
`HEAD` out into a detached worktree and copying this branch's `verify-shell.mjs` into it, so the
only difference between the two columns is `src/attendance.js`; the working tree was never swapped.
Each figure is the median of nine consecutive `renderAttendance()` calls.

| | run 1 | run 2 |
|---|---|---|
| **before** (`HEAD:src/attendance.js`) | 40.10 ms | 32.80 ms |
| **after** (this tree) | 9.20 ms | 9.20 ms |

**3.6–4.4× faster.** The after column is stable to the sample; the before column carries real
run-to-run spread (its nine samples run to 63–65 ms at the tail either way), which is why both runs
are recorded rather than one. The historical 76 ms does not reproduce on this machine — that is a
shifted baseline, not a discrepancy, and it is not what the pair above is measured against.

**The before tree fails one of the new checks, and that is the point.** Run against `HEAD`, the
harness reports `405 checks · 404 passed · 1 failed`, and the failure is *a filtered-out row and its
open detail repaint exact term/year totals after a mark*: on `HEAD` the row reads `Quarter 1 · P 87 ·
T 1 · A 2 · E 0 · D 0 · 98%` both before and after the mark — **stale** — while the detail beside it
repaints correctly. So the new check is not vacuous, and the refactor is not purely a performance
change: it also fixes a pre-existing stale total on a row the active filter has excluded. Acceptance
line 6 asks the *detail panel and class line* to stay byte-identical, and they do; the row was never
covered by it. Flagged here because a behaviour change nobody asked for is worth a sentence even
when it is an improvement — see also the `paintRenderedTotals()` wiring in `dropClass()`/
`undropClass()`, which the verifier judged correct but unrequested and which no check covers.

---

## WO-2.14 — Close two wo-gate blind spots found at WO-2.4

**Ship** — · **Status** ✅ DONE — 2026-08-08 · **Size** S · **Depends on** nothing

**Not a go-live blocker.** Added 2026-08-08, out of WO-2.4's close. *(The blank line above is
deliberate: `parseFile()` ends the header block at the first one, and `depsOf()` regex-scans
everything inside it for `WO-` tokens. WO-1.12 carries this note inside the block and is read as
depending on the work order that merely found it. This one depends on nothing on purpose — the gaps
were found at WO-2.4 but the fix touches only `tools/wo-gate.mjs`, and hanging it off a work order
that stays 🔨 IN PROGRESS until the owner's desk sitting would block it for a reason that isn't
real.)*

**Why it exists.** `tools/wo-gate.mjs` is the only script in `tools/` that writes into `plans/`, and
it is the only one nothing checks — `verify-shell.mjs` tests the app and `wo-sweep.mjs` reads a
diff, so the tool that edits the tracker runs unverified. WO-2.4 walked into two of its gaps in one
dispatch. Neither is an app defect; both let the tracker say something untrue, which is the failure
`plans/verification-tooling.md` keeps naming as worse than no check at all.

**The two gaps**

- **Nothing ever claims a work order, so the collision guard can never fire.** There is no
  `--start`. WO-2.4 sat at `⬜ NOT STARTED` through two Codex rounds, a correction brief and two
  verifier passes, because the only thing that writes a status is `--tick`, and `--tick` is the last
  step. Meanwhile `gate()` carries the guard built for exactly this — `wo-gate.mjs:169`, *"already
  🔨 IN PROGRESS — ask before proceeding"* — which no dispatch can arm. A second `/wo` with no
  argument would have had `next` hand it WO-2.4 and started building it in the same working tree,
  with nothing anywhere saying a run was already in flight.
- **`--tick` can only ever write `✅ DONE`.** `wo-gate.mjs:324-327` hardcodes the status; the fence
  at `:309` accepts `⬜ NOT STARTED` or `🔨 IN PROGRESS` and then flattens both to done. So the
  project's own convention — land at `🔨 IN PROGRESS` while 👤 or 🙋 lines are still owed, as at
  WO-2.1, WO-2.11 and WO-2.12 — is unreachable through the tool, and has been hand-edited every
  time. At WO-2.4 the offered maintenance was `--tick WO-2.4`, which would have stamped `✅ DONE` on
  a 🚩 go-live blocker with two acceptance lines still owed to the owner. It was caught by reading
  the source, not by the tool refusing.

The second gap is the one with teeth. `parseFile()` (`:43-78`) reads only the header block, so the
script has never looked at an Acceptance list — it will write "done" over a work order whose own
checkboxes say otherwise and report `PASS`.

**Deliverables**
- **`--start <ID>`**, refusing anything that is not `⬜ NOT STARTED`, writing `🔨 IN PROGRESS`, and
  honouring `--dry-run` the way `--tick` does. The orchestrator calls it after the routing decision
  and before the brief is written, which is what arms `:169`.
- **A way back.** An abandoned dispatch must not leave a permanent claim — see Traps.
- **`--tick` reads the work order's own Acceptance list.** If any line is still `[ ]`, write
  `🔨 IN PROGRESS` instead of `✅ DONE`, name the lines that held it open, and **leave the roadmap
  boxes unticked** — an unfinished work order closes nothing. `parseFile()` learns to find the
  Acceptance block; nothing else needs new knowledge, because the orchestrator already ticks by hand
  what it verified before it runs the tool.
- **`next` says what it skipped.** Claimed rows drop out of "next" the moment `--start` exists, and
  a running order that silently steps over a work order is how one gets forgotten.
- The claim step written into `ROUTING.md` and the orchestrator's own definition, so it is protocol
  rather than a flag nobody calls.

**Out of scope** — no new script and no `tools/lib/`; this closes blind spots in a file that already
exists and stays one file, per [`../verification-tooling.md`](../verification-tooling.md). No change
to what `--tick` touches: still one named work order, still never a 👤 line in `TESTING.md`, still
never `CHANGELOG.md`. Not a status for *why* a run stopped — `🚧 BLOCKED` already exists and is set
by a human.

**Acceptance**
- [x] `--start` on a `⬜ NOT STARTED` work order writes `🔨 IN PROGRESS`, and a **second** `--start`
      on the same ID exits non-zero. Prove it by running it twice, not by reading the fence.
- [x] `--start` refuses `✅ DONE`, `🚧 BLOCKED` and `🔒 GATED` without editing the file.
- [x] A claimed work order does **not** move either dashboard. They count finished work, and
      `recomputeDashboard()` (`:241`) must keep counting only `✅ DONE`.
- [x] The way back returns a claimed work order to `⬜ NOT STARTED`, and says so in one line.
- [x] **`--tick` on a work order with one unticked Acceptance line writes `🔨 IN PROGRESS`, not
      `✅ DONE`, and names that line.** Plant the violation: untick one line of a work order that
      would otherwise pass, run it, watch it refuse. This is the WO-2.4 case, reproduced.
- [x] That same refusal leaves every roadmap box it *Closes* unticked.
- [x] `--tick` on a fully ticked work order still writes `✅ DONE — <date>`, ticks its roadmap boxes
      and recomputes the dashboard. No regression on the path that works today.
- [x] `--dry-run` on `--start` and on the new `--tick` path prints the exact edit and writes
      **nothing** — compare the file before and after, don't trust the banner.
- [x] `next` names any `🔨 IN PROGRESS` row it stepped over, and why.
- [x] `verify-shell.mjs` and `wo-sweep.mjs` still run clean afterward — 400/400/0-skips and exit 0 —
      neither of which covers this file, which is the point of the planting above.

**Traps** — **Per `verification-tooling.md`'s precondition rule, a check that could not have caught
the gap it is named for is not evidence.** WO-1.12 proved each fix by planting the violation first
and watching the script fail; do the same here. A `--tick` that refuses a work order nobody unticked
has demonstrated nothing.

**The claim outlives the run, and that is the new failure this work order introduces.** A dispatch
that dies mid-flight leaves `🔨 IN PROGRESS` behind, `next` steps over it forever, and the work order
is lost from the running order while looking healthy — the tracker lying in the other direction. The
way back and the loud skip are why this is two deliverables and not one. `gate()` already has the
shape of the answer at `:179-181`, where a brief with no result over a dirty tree is reported as an
interrupted draft; a stale claim should be as loud.

**Do not let the two gaps become one flag.** `--start` writes a status because a run began;
`--tick`'s refusal writes the same status because the work is not finished. They arrive at
`🔨 IN PROGRESS` for unrelated reasons, and collapsing them into shared code is how a future
`--start` starts ticking checkboxes.

**Nothing here may make the status line harder to hand-edit.** Every `🔨 IN PROGRESS` in `plans/`
today was written by hand, including WO-2.4's, and will be again the first time this script is wrong
about something. The file stays the record; the tool stays a convenience over it.

*(**The glyph in the four ticked lines above is `🤖 CLAIMED` now** — 2026-08-09, WO-3.11. The Traps
paragraph two up was right and did not go far enough: keeping `--start` and `--tick`'s refusal in
separate code did not stop them meaning the same thing on the page, and `--release` could not tell a
dead dispatch from a work order that landed with lines owed. Everything those lines assert still
holds, with `🤖 CLAIMED` where they say `🔨 IN PROGRESS` for a claim; `🔨` keeps only the second
meaning, which is what `--tick` writes over an open Acceptance list. Nothing here was re-verified or
re-ticked — this note is so a reader running these lines by hand is not told the tool is broken.)*

---

## WO-2.15 — wo-gate tells the truth about its own writes

**Ship** — · **Status** ✅ DONE — 2026-08-09 · **Size** M · **Depends on** WO-2.14

**Not a go-live blocker, and deliberately after it.** Added 2026-08-08, out of WO-2.14's close. This
is the harness, not the app: a bug here makes the tracker lie, which is expensive and slow to
notice, but it never reaches a classroom. The sprint's governing rule is about code that writes
student data, and nothing in this work order does. **Do not pull it forward into Ship 1.**

**Why it exists.** WO-2.14 closed two gaps in `tools/wo-gate.mjs` and proved all ten of its
acceptance lines by planting violations and running them. Every one of those plants was unwound the
same hour, and the evidence for them now lives in a dispatch transcript. **In November there is
nothing.** `verify-shell.mjs` drives a browser and `wo-sweep.mjs` greps `src/`; neither can express
*"the tracker was told the truth"*, so the only script in `tools/` that writes into `plans/` is still
the only one nothing checks — which is exactly the sentence WO-2.14 was written to stop being true,
and it closed the gaps without closing that.

**And then a third gap turned up while ticking WO-2.14.** WO-2.5's **Closes roadmap** fragment quotes
*"Keyboard path on desktop and 44px touch targets. Both, not either."*; the roadmap box at
`ROADMAP.md:280` actually reads *"Keyboard path on desktop (row select, `P`/`T`/`A`/`E`, arrows) and
44px touch targets under…"*. The parenthetical is in the box and not in the quotation, so
`roadmapEdits()` (`:453-471`) matches zero boxes. That is *reported* — `misses` prints
`NOTE | roadmap: "…" matched 0 roadmap boxes — not ticking it` at `:548` — and then the run says
`PASS` and exits 0. **Same family as the two WO-2.14 closed: the tool does something other than what
it was asked, says so quietly, and nothing stops.** Nobody has ticked WO-2.5 yet, so the roadmap box
it is supposed to close would simply have stayed open with a green run behind it.

**Deliverables**
- **A standing check on `wo-gate.mjs`, inside `wo-gate.mjs`.** `--self-check` copies `plans/` to a
  temp directory, plants the violations WO-2.14 proved by hand — an unticked acceptance line, a
  double `--start`, a `--start` on `✅ DONE`, a `--release` of nothing, a `--dry-run` that must write
  nothing — runs the script against the copy, and fails if any of them stops being caught. One flag,
  one exit code, no new file.
- **Decide what a zero-match `Closes roadmap` fragment is**, and make the tool act on the decision.
  The recommendation is that it becomes a `HELD`, not a `NOTE`: a work order that names a roadmap box
  and closes none of them is either quoting a box that moved or quoting one that never existed, and
  both want a human before the status line says done. Whatever is chosen, the reasoning goes in a
  comment at the point of decision.
- **Fix WO-2.5's fragment** so it matches `ROADMAP.md:280`, and **sweep every other work order's
  `Closes roadmap` line for the same rot** — a fragment written against a roadmap box that has since
  been reworded fails silently and only at tick time, which is the worst moment to discover it. The
  sweep should also find the fields the tool does not know exist: WO-2.13 carries an **Amends
  roadmap** clause on its `Depends on` line, which `depsOf()` scrapes into the dependency field and
  reports as prose, and which nothing else in the script has ever heard of. Decide whether that field
  is real; if it is, it needs handling, and if it is not, it should not be in a header block.
- Whatever the sweep finds, recorded where the next person will see it rather than fixed and
  forgotten.
- **A drift check on `ROADMAP.md`'s progress dashboard.** Count the ticked and total boxes under
  each `## Phase N` heading and compare against that phase's dashboard row, including the overall
  total — which must also equal the sum of its own rows. **Report only, never write**: the
  out-of-scope rule below still binds, and `--tick` touches the same files after this work order
  that it touches before it. This is *not* a `--self-check` item — that flag plants violations and
  tests the tool, whereas this checks the documents, so it rides the normal run and takes the same
  `HELD`-versus-`NOTE` decision as the zero-match fragment above. **Why it is here:** `ROADMAP.md:36`
  makes updating the dashboard row a manual fourth step, `wo-gate.mjs` only ever writes the dashboard
  in `work-orders/README.md`, and nothing reads the roadmap's back. Found 2026-08-08 with Phase 1
  reading `🔨 IN PROGRESS · 11/12` against **twelve ticked boxes and zero unticked** — Phase 1 having
  closed on 2026-08-06 — Phase 2 reading 10/16 against twelve, and an overall of 22/81 where the rows
  sum to 25/82. Three wrong numerators, and a denominator wrong independently of all of them.

**Out of scope** — no new script and no `tools/lib/`, per
[`../verification-tooling.md`](../verification-tooling.md); `--self-check` lives in the file it
checks or it does not exist. **No second harness**: this does not grow into a test framework, and if
it starts wanting one, stop and say so. No change to what `--tick` writes or to which files it may
touch. Not a fix for the `'504'` needle in `verify-shell.mjs` — that was repaired on 2026-08-08 and
is a different file's problem.

**Acceptance**
- [x] `--self-check` passes on the current tree, and the run says how many plants it made — "0 plants
      passed" is what a broken self-check prints, and it must be visible rather than inferred.
- [x] **Each plant is proved to be able to fail.** Restore the pre-WO-2.14 script from git into a
      temp path, run `--self-check` against it, and watch the acceptance-list plant and the
      double-`--start` plant report failures. A self-check that passes against the code it was
      written to catch is not evidence.
- [x] `--self-check` writes nothing inside the repository. Hash `plans/` before and after; compare
      the hashes, not the banner.
- [x] `--self-check` leaves no temp directory behind on either exit path, including the failing one.
- [x] A work order whose `Closes roadmap` fragment matches zero boxes is handled per the decision
      above, and the behaviour is demonstrated on a planted fragment rather than on WO-2.5 — WO-2.5
      is being fixed in this same work order and cannot be the fixture that proves it.
- [x] WO-2.5's fragment matches exactly one roadmap box — proved by the fragment sweep below, **not
      by `--tick WO-2.5 --dry-run`**, which no longer works and cannot be made to. WO-2.5 shipped on
      2026-08-08, so that command now exits `FAIL | WO-2.5 is "✅ DONE" — only ⬜ NOT STARTED or
      🔨 IN PROGRESS may be ticked`, and `ROADMAP.md:280` was hand-ticked the same day, so even a
      corrected fragment has no edit left to plan. If a live `--tick` demonstration is still wanted,
      do it inside `--self-check`'s temp copy of `plans/`, where the status line and the roadmap box
      can both be rolled back to their pre-2026-08-08 values and the run costs the repository
      nothing. **This line was rewritten on 2026-08-08, the day its fixture was spent** — the same
      family of rot this work order exists to catch, arriving in its own acceptance list.
- [x] Every `Closes roadmap` fragment in `plans/work-orders/` is reported as matching exactly one
      box, or listed as not doing so with the reason. Run it over all of them, not a sample.
- [x] Every `## Phase N` row in `ROADMAP.md`'s dashboard matches the box counts under its own
      heading, or is reported as not doing so **with both numbers shown**; the overall row is
      checked against the sum of the rows as well as against the file. **Prove it on a planted
      wrong count in a temp copy** — the tree's own three wrong rows are being corrected by hand
      before this work order lands and cannot be the fixture. *(That sentence is the lesson from
      acceptance line 6 above, which named a fixture that was spent the day WO-2.5 shipped. A work
      order about drift should not keep writing acceptance lines that drift.)*
- [x] `--tick`, `--start` and `--release` behave exactly as they did before on the paths that already
      work — WO-2.14's acceptance list, re-run.
- [x] `verify-shell.mjs` and `wo-sweep.mjs` still run clean afterward — **all checks passing, zero
      skips, exit 0, and the count matching whatever `tools/README.md` says at the time**. No number
      is written here on purpose: this line read `400/400` until 2026-08-08, by which point the tree
      was at 428 and the line had been quietly wrong for three work orders. A hardcoded total in an
      acceptance box goes stale every time the harness grows, which is every work order.

**Traps** — **The precondition rule applies to the self-check itself, one level up.** WO-1.12 and
WO-2.14 both proved a fix by planting the violation and watching the script fail. A `--self-check`
is a check on checks, and the same rule bites harder: the way it fails is by planting something the
current script happens to catch for an unrelated reason, then passing forever. The second acceptance
line — run it against the old script and watch it go red — is the whole guarantee here, and it is
the one to do first, not last.

**The temp copy is the only safe fixture, and getting it wrong is the worst bug in this file.** A
self-check that plants an unticked acceptance line in the real `plans/` and then dies before
unwinding leaves corrupted tracker state that looks hand-written. Copy first, operate on the copy,
and never let a plant path take a real repository path — not even under `--dry-run`, because the
next edit to that code will remove the flag.

**A green self-check is not coverage, and the run should not imply it is.** This checks the handful
of behaviours WO-2.14 built and nothing else — not the Acceptance parser against all 61 work orders,
not `recomputeDashboard()`'s arithmetic, not `next`'s ordering. Say what it covers in the output, or
the next reader will trust it for the parts it never touched.

---

## WO-2.16 — the self-check states its precondition, and `**Blocks**` stops being a dependency

**Ship** 2 · **Status** ✅ DONE — 2026-08-09 · **Size** S · **Depends on** WO-2.15

**Not a go-live blocker, and the same kind of work as WO-2.15.** Added 2026-08-09, out of WO-2.15's
verification. Harness, not app: nothing here writes student data or reaches a classroom. **Do not
pull it into Ship 1**, which closed on 2026-08-08.

Two findings from WO-2.15's own verification, neither of which failed one of its acceptance lines,
and both of which are in the code it shipped. They are one work order because they are both the same
shape — the tool doing something defensible and describing it wrongly.

**Why it exists — one.** `--self-check` copies the live `plans/` (`wo-gate.mjs:1003`), so it inherits
whatever drift the trackers are carrying, and drift makes plants fail. Proved 2026-08-09 in a scratch
copy of `plans/` and `tools/` outside the repository: set one `## Phase N` dashboard row to `11/12` —
the exact drift this tree carried on the morning of 2026-08-08, before WO-2.15 corrected it — and the
run prints `9 plants, 7 caught, 2 missed` and exits 1. The two it names are *"`--dry-run` on
`--start`, `--release` and `--tick` writes nothing at all"* and *"a fully ticked work order still gets
✅ DONE, its roadmap box, and the dashboard"*. **Neither of those is what went wrong.** Both plants
behaved perfectly; the copied `ROADMAP.md` earned a `HELD`, which is `--tick` doing exactly what
WO-2.15 built it to do, and the 160-character clip at `wo-gate.mjs:1182` cuts the message off before
the reason arrives. So the self-check has a precondition it has never stated — the trackers must
already be clean — and announces the violation as two unrelated plant failures.

**And on 2026-08-09 it stopped being theoretical — `--self-check` is red on the tree as of the Ship 2
table.** The `next` plant claims the fixture row and expects `next` to step over it and offer *"the
one ⬜ NOT STARTED row in the table"*. That expectation is written into the plant, and the comment at
`wo-gate.mjs:1025-1026` says why: *"Every real row in that table is ✅ DONE, so a run against the copy
without this would exercise nothing."* True on 2026-08-08, when Ship 1 had just closed and the
running order was empty. False on 2026-08-09, when a Ship 2 table put twelve ⬜ NOT STARTED rows
ahead of the fixture — so `next` now answers WO-2.16 and never reaches it, and the plant reports
three failures, none of which is a defect in `next`.

**Nothing is wrong with the tool's writes.** `--audit` passes, `--tick`, `--start` and `--release`
are untouched, and the repository is not in a bad state. What is broken is the self-check's fixture,
by a *documentation* edit — which is the sharpest possible statement of the problem: a check on the
tool is failing because of something that is not the tool. Until this work order lands, a red
`--self-check` cannot be read at face value, and *"a control that goes red for a reason the reader
learns to dismiss is worse than no control"* is this project's own rule, written down at WO-1.12.

The fix is the same one the precondition deliverable asks for, one level along: **the fixture must
not depend on what the live running order happens to contain.** Give the fixture its own table, or
its own copy with the real rows neutralised, or assert against its own row rather than against *the
one* NOT STARTED row. Whichever is chosen, the comment at `:1025` gets rewritten, because the
sentence that made the old assumption reasonable is the sentence that made it invisible.

It fails loud, which is the safe direction to be wrong in, and that is why this is `S` and not `M`.
The cost is a reader's morning: the first thing a red self-check makes you do is go and read the two
plants it named, which are fine. Note the boundary, because it is not obvious — drift in
`work-orders/README.md`'s dashboard does **not** trip it (also checked), since `--tick` recomputes
that table itself. Only what can earn a `HELD` does: `ROADMAP.md` dashboard drift, and a
`Closes roadmap` fragment that matches no box.

**Why it exists — two.** `**Blocks**` is a header field nothing has ever heard of, and it is being
read as a dependency:

- `phase-1-shell-store-roster.md:15` — WO-1.1 carries `**Depends on** nothing · **Blocks** everything`
  on its status line, and `node tools/wo-gate.mjs WO-1.1` reports
  `depends (prose) nothing · **Blocks** everything`. Harmless, and visibly odd.
- `phase-1-shell-store-roster.md:195` — WO-1.5 carries `**Blocks** WO-1.6 and every work order after
  it` on its own line under the header, and `node tools/wo-gate.mjs WO-1.5` reports
  `depends WO-1.6 ✅ DONE`. **That is the relationship backwards.** WO-1.5 is the backup-and-restore
  work order that WO-1.6 waits on — the one hard ordering constraint in the whole sprint — and the
  gate reads it as WO-1.5 waiting on WO-1.6. Both are done, so nothing is gated wrongly today, and
  that is luck rather than design: the same line between two open work orders is a cycle, and the
  gate would report the ordering satisfied while pointing the wrong way down it.

WO-2.15's deliverable three asked for exactly this — *"the fields the tool does not know exist"* —
and found **Amends roadmap** while walking past this one. The new field table at
[`README.md:44-48`](README.md) documents five fields and not this one.

**And a second unknown field, found 2026-08-09 while rewriting WO-G2's dependency line:**
`**Target**`, which three of the four gate work orders carry on the line under their header
(`gates.md:14`, `:183`, `:219` — WO-G4 has none, since the 1.0.0 call is the one gate no calendar can
set). It lands in the same place — `node tools/wo-gate.mjs WO-G2` ends its
dependency report with `(prose) … **Target** ~2026-09-15, before the first grades are entered for
real`. Harmless today, because a date carries no `WO-` token to be misread as a dependency. It is
here because it is the third instance of one defect: **any line in the header block that is not
`Depends on` is absorbed into `Depends on`.** Fix the class, not the three fields — and if the fix
is per-field, say in a comment why the general one was rejected.

*(That same rewrite found the other half of this: `WO-2.5 … WO-2.7` was read as two tokens rather
than a range, so WO-2.6 sat in the middle of WO-G2's dependency line gating nothing. That one is
fixed in place rather than in code — an ellipsis range is a thing a human writes and a parser should
not be taught to guess at. If this work order adds anything there, it is a **warning** when a
dependency line contains `…` between two `WO-` tokens, never an expansion.)*

**Deliverables**
- **`--self-check` says what it requires and checks it first.** Run the drift readers `--audit`
  already has over the copy before any plant is made, and if the copy is not clean, stop with that as
  the reason — the trackers' drift, named, and the command that shows it — rather than running nine
  plants and reporting two of them red. A plant failure should mean a plant failed.
- **Un-couple the `next` plant from the live running order — this one is red right now**, and it is
  the first thing to fix, because until it is green nothing else in this work order can be verified
  by a passing run. The plant asserts against *"the one ⬜ NOT STARTED row in the table"*; give it its
  own row to assert against, or its own table, or neutralise the real rows in the copy. Rewrite the
  comment at `wo-gate.mjs:1025-1026` with it — the sentence that made the assumption reasonable in
  August is the sentence that will hide the next one.
- **The clip stops hiding the reason.** Whatever the plant failure prints, `HELD` and its cause must
  survive into the output. Decide whether that is a longer clip, the last line rather than the first,
  or the whole captured run behind a flag; the reasoning goes in a comment at the point of decision.
- **Decide whether `**Blocks**` is a real field**, and make the tool act on the decision. The
  recommendation is that it is real and is treated as **Amends roadmap** is — parsed, reported,
  never acted on — because it is genuine information a human wants at the top of a work order and it
  reads naturally beside `Depends on`. Whatever is chosen, **no `WO-` token on a `**Blocks**` line
  may reach `depsOf()`**, and the field table in `work-orders/README.md` gains a row either way.
- **A third thing, which is the actual lesson:** an unknown header field currently fails by being
  silently absorbed into the nearest known one. Say in the field table what happens to a field that
  is not in it, so the next person who invents `**Supersedes**` finds out from the document rather
  than from a gate report that reads plausibly and is wrong.

**Out of scope** — no new script and no `tools/lib/`, per
[`../verification-tooling.md`](../verification-tooling.md). No new plants beyond what the precondition
check needs; `--self-check` is not growing into a test framework, and if it starts wanting to, stop
and say so. **No change to what `--tick`, `--start` or `--release` write**, or to which files they may
touch — this work order changes what the tool *says*, and its reading of one field, and nothing about
its writes. Do not correct the two `**Blocks**` lines' prose; they are the fixtures.

**Acceptance**
- [x] With `ROADMAP.md`'s dashboard drifted in a temp copy, `--self-check` stops before planting and
      names the drift as the reason. **Prove it on a planted row in a copy outside the repository** —
      the tree's own rows are clean as of 2026-08-08 and cannot be the fixture, and planting drift in
      the live `plans/` to test a drift check is how a bad morning starts.
- [x] The same, for the other thing that earns a `HELD`: a `Closes roadmap` fragment matching zero
      boxes in the copy.
- [x] On a clean tree, `--self-check` still passes with all nine plants caught and still says how
      many it made — the precondition check must not cost a plant.
- [x] **The `next` plant passes with a populated running order**, which is the state the tree has
      been in since 2026-08-09 and the state it will be in for every phase from here. Prove it both
      ways: with ⬜ NOT STARTED rows ahead of the fixture, and with none — the second is the
      condition that has been silently holding the plant up since it was written.
- [x] A plant that genuinely fails still reports as a plant failure, with the `HELD` reason visible
      rather than clipped away. Prove it by mutating the subject script, not by drifting the
      trackers — those are the two cases this work order exists to tell apart, so the evidence has to
      tell them apart too.
- [x] `node tools/wo-gate.mjs WO-1.5` no longer reports `WO-1.6` as a dependency, and WO-1.5's
      `**Blocks**` line is unchanged on disk.
- [x] `node tools/wo-gate.mjs WO-1.1` no longer scrapes `**Blocks** everything` into its dependency
      field.
- [x] `--list` and `next` are unchanged on every other work order — diff the full output of both
      against the same commands run before the change, and show that the only differences are the two
      lines above.
- [x] `**Blocks**` has a row in `work-orders/README.md`'s field table, and the table says what becomes
      of a field that has no row.
- [x] `--self-check` writes nothing inside the repository and leaves no temp directory on either exit
      path, including the new early one. **The early exit is a new exit path** — WO-2.15's acceptance
      line 4 was written before it existed.
- [x] `verify-shell.mjs` and `wo-sweep.mjs` still run clean afterward — all checks passing, zero
      skips, exit 0, and the count matching whatever `tools/README.md` says at the time.

**Traps** — **The precondition check must not become a tenth plant.** It runs over the copy before
any plant exists, it tests the trackers rather than the script, and folding it into the plant loop is
how a future reader concludes the trackers are what `--self-check` checks. They are its fixture.

**Do not fix the drift you find.** If the precondition check goes red on the real trees while this is
being built, that is `--audit`'s job and a separate edit with a human behind it. A self-check that
repairs `plans/` to make itself pass is the worst possible version of this tool.

**`**Blocks**` is prose written by a hand, not a schema.** WO-1.5's line ends with
`— **unblocked as of 2026-08-04**`, and WO-1.1's says `everything`. Neither is a list of work order
IDs, and code that assumes it is will be wrong the third time someone writes one. Parse it as
reportable text that happens to contain `WO-` tokens, exactly as `Depends on` already does for its
prose tail — and make sure the tokens go nowhere near the gate.

---

## WO-2.17 — the term nav repaints the screen it is sitting on

**Ship** 2 · **Status** ✅ DONE — 2026-08-10 · **Size** S · **Depends on** nothing
**Closes roadmap** *(no box. This is a defect found by WO-3.3's verification, in code Phase 2
shipped — it closes no product box, and inventing one to make the dashboard tidier is the drift
WO-2.15 and WO-2.16 exist to catch.)*

**Why it exists.** `classes.selectTerm()` writes the preference, repaints the class bar, and announces
the change (`src/classes.js:477-490`). It repaints **nothing else**. That was right while the term nav
sat on exactly one screen and that screen did not care: the attendance registry is a window of recent
dates, and the columns do not move when the term does.

**But the totals under it are term-scoped, and they always have been.** `paintClassTotals()` is fed
`totalsForRender(cls, getSelectedTerm(), visibleStudents(cls))` — `src/attendance.js:3405`, and again
at `:3174` and `:3289`. So tapping *Quarter 2* on the registry moves the highlight in the header, says
"Quarter 2 is open" out loud, and leaves **Quarter 1's percentages on the screen**, with nothing to
tell the teacher which term the number belongs to. It corrects itself on the next repaint from any
other cause, which is what has kept it invisible: mark one student and the numbers jump, and the jump
reads as the mark landing rather than as the term finally arriving.

**Found by WO-3.3's verifier on 2026-08-09**, in the assignment list rather than here — that screen is
term-filtered top to bottom, so the whole body went wrong at once instead of one line of it, and the
defect was impossible to miss. WO-3.3's correction round fixed its own screen in one line
(`src/shell.js:614-628`) and deliberately did **not** reach into attendance: repainting the registry
from that branch would have hidden this rather than fixed it, and the note at `shell.js:624-626` says
so at the point of departure. This work order is the other half, booked where the code lives.

**The general shape, which is the reason this is a work order and not a one-line patch.** The term nav
is a header control that every class screen sits underneath, and the number of those screens is
growing — attendance, assignments, and WO-3.5's score grid, which is term-filtered by construction.
Each new screen that reads `getSelectedTerm()` and does not repaint on a term change is this same bug
again. The fix should make the repaint a property of the term change rather than a thing each screen
remembers to ask for.

**Deliverables**
- **A term change repaints whatever class screen is up.** The pattern to match is
  `afterCategoryChange()` in `src/shell.js` — the chain the category controls already use, and the one
  WO-3.3's assignment-list line was hung off.
- **The registry's totals line is correct immediately after a term switch**, with no second action
  needed to bring it right.
- **The order of operations stays in `src/shell.js`.** `src/classes.js` must not learn what screens
  exist; its header records that it is the read point for "which class, which term" and nothing more,
  and an import from it into the screens would close a loop this repo has refused four times.

**Out of scope** — the term nav's own appearance, `openTermIds`, and anything about which term is
*selected*. This is about what repaints after it changes, not about the choice.

**Acceptance**
- [x] Switching term on the attendance registry updates the totals line in the same paint — no mark,
      no reload, no second tap.
- [x] Switching term on the assignment list still repaints it (WO-3.3's line, which must not regress).
- [x] A screen that does not read the term is not repainted by a term change — the fix is a chain, not
      a blanket repaint of everything.
- [x] `src/classes.js` gains no import from a screen module, and `selectTerm()` still returns without
      writing when the term id does not belong to the open class.
- [x] The harness proves the pre-fix failure: a check that reads the totals line after a term switch
      and goes red against the current code. 👤 *not needed — this one is measurable at the desk.*

**Traps** — **Do not fix this by repainting every class screen on every term change.** The registry
paints a grid of students × days and the score grid will be larger still; a blanket repaint is a cost
that arrives on the flow the whole app is measured by, and `src/attendance.js`'s own history is one
long argument about paint cost (WO-2.13 exists because the totals were computed once per student).
Paint what is up, the way `afterCategoryChange()` does. **And do not move the term resolution into a
screen module** to make the repaint easier — `src/classes.js:6-12` argues that classes and terms are
not separable, and the resolution living in one place is why a preference naming a removed term
answers correctly everywhere.

---

## WO-2.18 — the term-switch checks cover every surface the repaint paints

**Ship** 2 · **Status** ✅ DONE — 2026-08-10 · **Size** S · **Depends on** WO-2.17 · **Blocks** nothing, and
that is the point — it is the row to cut first if the fortnight tightens
**Closes roadmap** *(no box. Harness, not app: nothing here changes what a teacher sees. It closes no
product box, and inventing one would be the drift WO-2.15 and WO-2.16 exist to catch — the same call
WO-2.17 made.)*

**Not a go-live blocker.** Added 2026-08-10, out of WO-2.17's verification. Nothing here writes
student data or reaches a classroom, and **nothing here is a defect in what WO-2.17 shipped** — the
behaviour is correct today. What is missing is the check that would notice if it stopped being.

**Why it exists.** `paintRenderedTotals()` paints **three** surfaces that know which term is open —
the class line, one line per student row, and the open detail panel (`src/attendance.js:3300-3306`).
Its own header comment says so, in those words. WO-2.17's seven harness checks assert the first two
and **no fixture has a detail panel open across the term switch**. So deleting `paintDetail(totals)`
at `src/attendance.js:3306` leaves all seven green while an open panel keeps the previous term's
figures on screen — which is the original WO-2.17 defect, surviving inside the work order that fixed
it, on the one surface a teacher opens *because* she wants the detail.

**A check that asserts two of three painted surfaces licenses the third to be deleted.** That is the
general statement, and it is worth more than the instance: this is the second time on this chain that
correct numbers have been mistaken for a correct fix. WO-2.17's verifier ran a blanket-repaint
mutation and watched both "the figures moved" checks stay green — the row sentinel was the only thing
that separated the right fix from a wrong one that computed the right answer. Same shape here, one
surface along.

**And the second half of an Acceptance line was read rather than run.** WO-2.17's fourth line asks
that `selectTerm()` still return without writing when the term id does not belong to the open class
(`src/classes.js:478-479`). Nothing in the harness ever drives it with another class's term id, so
that half was confirmed by reading the guard. The guard is two lines and obviously right, which is
exactly the condition under which a guard gets refactored away — and the failure it prevents is a
preference naming a term the open class does not have, which is the case `src/classes.js:480-483`
keys the whole preference per class to avoid.

**Deliverables**
- **A check with a detail panel open across the term switch**, asserting the panel's own figures move
  with the class line and the row line. The WO-2.17 fixture already builds what this needs — two dated
  terms, `wo217-student`, three meetings against five — so this extends that block rather than
  standing up a second one.
- **The check is proved by a mutation, and the proof is written down.** Drop `paintDetail(totals)` at
  `src/attendance.js:3306`, run the harness, and the new check must go red **while the other seven
  stay green**. If they all go red, the fixture is coupled and the check is not measuring what it
  claims. Record the mutation and its result in `tools/README.md`, the way WO-2.17's is.
- **A check that drives `selectTerm()` with a term id belonging to a different class** and asserts
  that nothing was written: the preference unchanged, the class bar unmoved, and no announcement. Two
  classes with terms already exist in the fixtures; this needs an id from one aimed at the other.

**Out of scope** — anything in `src/`. If a check goes red against current code, that is a defect
found and it gets its own work order; do not fix the app from inside this one. And **no new fixture
year** — everything here hangs off what WO-2.17 already builds.

**Acceptance**
- [x] With a detail panel open, switching term moves the panel's figures in the same paint as the
      class line and the row line.
- [x] Deleting `paintDetail(totals)` at `src/attendance.js:3306` turns the new panel check red and
      leaves WO-2.17's seven green — run, not reasoned, with the counts before and after quoted.
- [x] `selectTerm()` called with another class's term id writes no preference, moves no highlight and
      announces nothing — asserted from the harness rather than from reading the guard.
- [x] `node tools/verify-shell.mjs` passes whole, and `node tools/wo-sweep.mjs` shows no new line.
- [x] `src/` is byte-identical to HEAD across the whole work order.

**Traps** — **Do not widen `paintRenderedTotals()` to make it easier to observe.** The narrowness is
the deliverable WO-2.17 shipped, and a check that needs the code changed to be checkable is measuring
the change. **And do not assert the detail panel by re-reading the totals map** — read the text the
teacher reads, out of the panel in the DOM, for the same reason WO-2.17's row sentinel is an attribute
on a surviving element rather than a count: a figure recomputed correctly and never painted is the
whole bug.

---

## WO-2.19 — the harness's own check count is checked

**Ship** — · **Status** ✅ DONE — 2026-08-10 · **Size** S · **Depends on** nothing — `wo-sweep.mjs` and the
count line in `tools/README.md` both exist today · **Blocks** nothing
**Closes roadmap** *(no box. Tooling, not app — the same call WO-2.14, WO-2.15 and WO-2.18 made.)*

**Not a go-live blocker, and in no ship.** Added 2026-08-10, out of WO-2.18's verification. It sits
outside the delivery plan the way WO-2.14 and WO-2.15 do: it buys a teacher nothing, it is not on
WO-G2, and no row of the Ship 2 table moves for it.

**Why it exists.** `tools/README.md` records how many checks `verify-shell.mjs` runs — **537 at
WO-2.18** — and that number is maintained by whoever lands a work order remembering to update it. The
file says so in as many words: *"Update this line when you add checks."* **It has now been missed
twice.** WO-1.5's line said 79 when the real number was 82. WO-2.18 arrived to find it saying 522
against a tree that measured 535, because WO-3.4's thirteen grade-engine checks landed without
reaching it — so the arithmetic `522 + 2` would have written 524, and read as a green run thirteen
checks smaller than it was.

**A number that is maintained by remembering is not maintained.** The file's own footnote already
argues the standard — *"a count that is nearly right is the same problem as a stale one"* — and the
remedy it prescribes is thirty seconds of care per work order, which is precisely the thing that has
failed twice. This is the general statement and it is worth more than the instance: `wo-sweep.mjs`
exists because `plans/verification-tooling.md` directs grep-shaped checks out of the browser and into
a grep, and *how many times does this file call `check()`* is grep-shaped.

**Why nobody has folded it into another work order.** WO-2.18's implementer proposed exactly this and
judged it too small to book, to be picked up by "the next work order that touches the sweep." Nothing
left on the board touches the sweep — Phase 2's remainder is WO-2.6, WO-2.7 and WO-2.9, Phase 3 is
product screens, and the gates are ship checkpoints. So *the next one that touches it* is never, which
is how the third miss happens.

**The measurement that makes this harder than it sounds, taken 2026-08-10 on `6e90e53`.** The sweep
can count call sites; the README records executed checks; **the two numbers are not the same and the
gap is unexplained.** `grep -c 'check(' tools/verify-shell.mjs` is **542**. One is the definition at
`tools/verify-shell.mjs:68`. One is an `else check(` at `:10563`, which a line-anchored pattern misses.
That leaves roughly **541 call sites against 537 executed** — four sites that a run does not reach,
presumably conditional branches, and nobody has yet said which four. Settling that is most of this
work order; a check asserting `541 === 537` written by rounding the difference away would be worse
than no check at all.

**Deliverables**
- **A check in `wo-sweep.mjs` that counts `check()` call sites in `verify-shell.mjs` and compares them
  against a number recorded in `tools/README.md`**, failing on disagreement with `file:line`, in the
  shape the sweep's other checks take. The pattern carries its own written-down allowlist, per that
  file's convention — the definition and any non-call occurrence are named there rather than
  re-derived by the next reader.
- **The four-site gap, named.** Whichever four call sites a run does not reach are identified and
  written into `tools/README.md` alongside the count, with the reason. If the gap turns out to be
  structural rather than a fixed four — a `check()` inside a loop makes call sites permanently unequal
  to executed checks — say so and record the number the sweep is actually asserting, so the paragraph
  claims what it can prove and not one word more.
- **Proved by mutation in both directions, and the proof written down.** Add a throwaway `check()` to
  `verify-shell.mjs` and the sweep must go red without the README being touched; correct the README
  and it must go green. Both reverted, in the tabulated form `TESTING.md` § WO-2.18 uses.

**Out of scope** — anything in `src/`, and anything that changes what `verify-shell.mjs` prints or how
it counts. This work order asserts the existing number; it does not redesign the reporting. If a
disagreement turns up that is a defect rather than a stale line, that is a finding and it gets its own
work order.

**Acceptance**
- [x] `node tools/wo-sweep.mjs` fails when `verify-shell.mjs` gains or loses a check and
      `tools/README.md` is not updated to match — run, not reasoned, with the output quoted both ways.
      *Both directions run and quoted in `TESTING.md` § WO-2.19: a throwaway call site added gives
      `up 1 on the 560 recorded`, exit 1; the README corrected to 561 goes green; the throwaway then
      removed with the README left at 561 gives `down 1 on the 561 recorded`, exit 1.*
- [x] The number the sweep asserts is the number `tools/README.md` states it is, and the paragraph
      says which quantity it is counting — call sites or executed checks — rather than leaving a
      reader to assume they are the same. *`tools/README.md:504` is the sentence the sweep greps, and
      it says **call sites**; the executed count sits in the paragraph above it, labelled as such.*
- [x] The four call sites a run does not reach are named in `tools/README.md` with their reason, or
      the paragraph records why a fixed number cannot be stated. *It is not four and no fixed number
      can be stated: measured, a green run leaves **28** call sites unfired and fires **10** others
      more than once, and 28 − 22 = 6 is the arithmetic that looked like a short list. Both groups are
      named with their shape and examples by `file:line`.*
- [x] `node tools/wo-sweep.mjs` otherwise prints the line it printed before — no new REVIEW, and the
      standing sensitive-field-name REVIEW unchanged. *`diff` of the whole run before and after is two
      hunks: one added PASS line and `15 checks` → `16 checks`. The REVIEW block does not appear in the
      diff at all.*
- [x] `node tools/verify-shell.mjs` passes whole and `src/` is byte-identical to HEAD.
      *`554 checks · 554 passed · 0 failed · 0 skipped`, exit 0, run after every edit;
      `git diff --stat src/ tools/verify-shell.mjs` empty.*

**Traps** — **Do not make the sweep run or import the harness.** Its own header is explicit: it opens
no browser and drives nothing, and a sweep that shells out to a 160-second browser run stops being the
cheap command a verifier runs first. **Do not settle the gap by loosening the assertion** — a check
that passes when the numbers are "close" restates the problem it was written to solve, and a `REVIEW`
that prints on every clean run is noise a verifier learns to scroll past. If the honest answer is that
the two counts cannot be made equal, the check asserts the one it can count and the README names the
other. **And do not update the count as part of this work order's own landing** without the check
proving it: correcting the line by hand one more time is the ritual that has failed twice.

---

## WO-2.20 — the orchestrator must not report a spawn as a run

**Ship** — · **Status** ✅ DONE — 2026-08-10 · **Size** S · **Depends on** nothing — `.claude/agents/` and
the dispatch status-file convention both exist today · **Blocks** nothing
**Closes roadmap** *(no box. Tooling, not app — the same call WO-2.14, WO-2.15, WO-2.18 and WO-2.19
made.)*

**Not a go-live blocker, and in no ship.** Added 2026-08-10, out of WO-3.5's dispatch. It is at the
top of the running order anyway, ahead of WO-2.19, because it is the one thing on the board that
makes the *next* dispatch safer, and the next dispatch is imminent.

**Why it exists — the incident, in full, because the fix is small and the reasoning is the valuable
part.** On 2026-08-10 the `work-order-orchestrator` was dispatched on WO-3.5. Sixty seconds in it
returned a complete, confident report: the route with its reasoning, the claim written, the brief
written, and *"the implementer is in the background at Opus. Expect 20 to 40 minutes."* Every word was
true except the tense. It had **spawned** the implementer and returned; it had observed no work at all.

The coordinator, reading a finished-shaped report against a status file frozen at the dispatch line,
concluded the child had never launched — and re-dispatched. **It had launched. It was reading.** A
`work-order-implementer` on an L-sized work order reads the brief, the design mockup, the surfaces
document and six or eight source files before it writes anything: on WO-3.5 that was **21 minutes
between spawn and first write.** For those 21 minutes the status file does not grow, no result file
appears, and `git status` is unchanged — the three signals a watcher naturally reaches for, all of
them blind, all of them blind *longest on the largest work orders*, which are exactly the ones a
duplicate hurts most.

**Two implementers then built WO-3.5 concurrently for 19 minutes.** The tree survived — both lifted
`design/mockups/scores.html` and `plans/gradebook-surfaces.md` rather than inventing, so the halves
fit, `src/shell.js` imported exactly the six functions `src/scores.js` exported, and the ids matched.
That is luck resting on a shared brief, not a property of the system. It still cost both defects the
verifier found: each was a file asserting something about a file the *other* implementer owned, which
neither had opened.

**The root cause is one sentence: a report written at spawn time is indistinguishable from a report
written at completion.** Everything downstream — the false stall, the duplicate, the two defects —
follows from a reader being unable to tell those apart. Fix the ambiguity and the rest cannot happen.

**Deliverables**
- **`.claude/agents/work-order-orchestrator.md` does not emit its report until the implementer has
  returned.** If it spawns in the background, it waits — and a long flat stretch in the status file is
  explicitly *not* evidence of failure while it waits.
- **The status line it writes at dispatch says what is actually true**: `spawned, awaiting` rather
  than a duration prediction phrased as an observation. A predicted 20 to 40 minutes is fine as a
  prediction and misleading as a report.
- **The reading phase is written down where the next reader of that file will hit it** — that an
  implementer's first write is not its start, that 20+ minutes of silence is normal on an L, and that
  the mtime-shaped signals are blind for all of it.
- **A rule against re-dispatching a work order that already carries a `🤖 CLAIMED` line**, in the
  orchestrator's own instructions, whatever a status file appears to show. `--release` exists for a
  claim that is genuinely dead and it is a deliberate, named act; a silent second spawn is not.
- **The same reading applied to `work-order-verifier` and `work-order-implementer`** if either can
  report before its own children return. Do not assume it cannot — check.

**Out of scope** — a liveness or heartbeat mechanism, a progress protocol, anything that makes the
agents observable. That is a real and larger piece of work and this one must not become it. **The
cheap fix is to stop producing the ambiguous report**, not to build the instrument that would let a
reader see through it.

**Acceptance**
- [x] The orchestrator's definition, read start to finish by someone who has not seen this note,
      cannot be followed in a way that reports before the implementer returns.
- [x] The dispatch-time status line says the child was spawned and is awaited, and predicts a
      duration only in words that read as a prediction.
- [x] The reading phase and the blindness of the file-based signals are stated in the file, with the
      21-minute measurement from WO-3.5 quoted as the evidence.
- [x] The definition forbids re-dispatching over a live `🤖 CLAIMED` line and names `--release` as the
      only way a claim is cleared.
- [x] `work-order-verifier` and `work-order-implementer` are each read and either fixed the same way
      or ruled unaffected in one sentence saying why.
- [x] The next real dispatch after this lands produces a report that arrives when the work does.
      *(This is the only line that cannot be checked at the desk, and it is deliberately last: the
      failure it names took a full dispatch to surface.)* **Closed 2026-08-10 by WO-2.19's dispatch**,
      the next one after this landed at `e58858a`. One line at dispatch, then the full graded report
      31 minutes later — confirmed by the owner as the only thing that reached him, and the failure
      this line names is a reader unable to tell a spawn from a run, so the owner is the instrument.
      `.claude/dispatch/WO-2.19-status.md` corroborates it in order: `spawned … awaiting return.
      Expect 20–40 min` phrased as a prediction, `implementer returned (~17 min)` marked *"Not graded
      by me"*, verifier spawned and awaited, `verifier returned: PASS`. The report was also *made of*
      the verifier's own re-instrumentation — 560/554/532/22/28 re-derived, four mutations the
      implementer never claimed — which is content that cannot exist before the child returns, and
      exactly what WO-3.5's sixty-second report had none of.

---

## WO-2.21 — the 44px sweep can see a screen that is not the one on screen

**Ship** — · **Status** ✅ DONE — 2026-08-11 · **Size** S · **Depends on** WO-3.5 — the by-hand fix it
generalises is in `tools/verify-shell.mjs` § "the score entry grid (WO-3.5)" · **Blocks** nothing
**Closes roadmap** *(no box. Tooling, not app — the same call WO-2.14, WO-2.15, WO-2.18, WO-2.19 and
WO-2.20 made.)*

**Not a go-live blocker, and in no ship.** Added 2026-08-10, out of WO-3.5's verification, where it
was raised as a residual and deliberately not folded into that work order.

**Why it exists.** The standing 44px touch-target sweep collects `button, input, select, …` across the
page and skips anything computing to `display: none`. **`.hidden` is `display: none !important`, and
every view but the one on screen is `.hidden`.** So the sweep measures whichever screen the fixture
happened to leave open and reports green over the rest.

**This is not hypothetical and the number is the point.** WO-3.5 shipped a grid holding roughly 250
score inputs. The sweep walked past every one of them and passed — and because the *Scores* segment
shipped disabled in the same round, **nothing in that run could have opened the view to measure them
even if it had wanted to.** A green run over a fixture that cannot express the failure is the backup
nag escape exactly, and this is its third appearance.

**What WO-3.5 did about it, and why that is not enough.** It opens `#scoresView` through the real
navigation segment before measuring, and asserts *"the grid is OPEN and drawn under the coarse
pointer"* as a check of its own, because a sweep over nothing is what it was closing. **All of that is
hand-written inside WO-3.5's own section and covers `#scoresView` alone.** The mechanism is untouched.

**The cost of leaving it, which is what makes this worth an S now rather than later.** WO-3.6, WO-3.7
and WO-3.9 each add a screen. On today's harness each one arrives with the same hole, needs the same
by-hand workaround written again, and **reports green in the meantime whether or not anyone remembers
to write it.** The failure is silent and it is silent in the direction of looking fine — which is the
same shape as WO-2.19's stale check count, and the same argument for fixing the mechanism rather than
the instance.

**Deliverables**
- **The sweep enumerates every view and measures each one opened**, rather than measuring whatever the
  fixture left visible. How it opens them is the design question: driving the real navigation is
  truest and is what WO-3.5 did by hand; un-hiding them directly is cheaper and risks measuring a
  layout no teacher can reach. **Pick one deliberately and write the reasoning down** — a sweep that
  measures a screen in a state the app never puts it in is a new way to be green and wrong.
- **A view with nothing in it fails rather than passes.** The count assertion is the part that makes
  this real: WO-3.5's section asserts ≥200 cells before measuring, because zero controls measured is
  indistinguishable from zero controls undersized. **Every view carries its own floor.**
- **A view the sweep does not know about is named**, so the next screen is a failing check rather than
  a silent omission. This is the WO-2.19 principle: a list maintained by remembering is not maintained.
- **WO-3.5's by-hand block collapses into the general mechanism**, or the work order says in a sentence
  why it must stay special. Two mechanisms measuring the same screen is how one of them rots.

**Out of scope** — widening what the sweep measures beyond touch targets, and any change to the 44px
threshold itself. This is about *which screens are looked at*, not about what is checked on them.

**Acceptance**
- [x] Every view in `index.html` is measured under the coarse pointer, enumerated from the document
      rather than from a list someone typed. *`document.querySelectorAll('main > *')` is the list;
      the run prints `4 in <main>: homeView, classView, assignmentsView, scoresView` and measures
      7 · 27 · 5 · 4 controls on them with each view OPEN, every one ≥44px. Each is opened by driving
      the real navigation — the design decision is argued at the block, and the short form is that
      un-hiding would have reported green over WO-3.5's disabled Scores segment.*
- [x] **Deleting WO-3.5's by-hand block does not reduce coverage of `#scoresView`** — the general
      mechanism reaches it, proved by running with the block removed and quoting the counts.
      *Run with the block deleted: `588 checks · 588 passed · 0 failed · 0 skipped`, and `#scoresView`
      still opened through the real segment and measured — at **4 controls**, against the **259** that
      block prints on a real run (`measured 259 visible control(s) with the grid open`). The view's
      coverage survives; the grid's density does not, because the 25×10 fixture is planted 2,700 lines
      later and torn down before that section ends. So the block **stays**, which the Deliverable
      allows, and the one sentence why is written at the block and in `tools/README.md`.*
- [x] A view that opens empty fails on its own floor, driven by planting an empty one rather than
      argued. *An empty `#wo221EmptyView` planted as a real class screen (index.html + `src/views.js`
      + `src/screen-nav.js` + its `VIEW_PLAN` entry) goes red on the floor:
      `{"hidden":false,"display":"block","w":984,"h":0} :: 0 control(s) measured`, with the 44px check
      red beside it rather than green over nothing. Reverted; tabulated in `TESTING.md` § WO-2.21.*
- [x] Adding a view to `index.html` and not to the harness turns a check red, driven the same way.
      *`<div id="wo221UnknownView" class="hidden">` in `<main>` and nowhere else:
      `6 in <main>: … :: NOT IN VIEW_PLAN, so nothing measured them: wo221UnknownView`. Reverted.*
- [x] The total check count rises and `tools/README.md` records the new number — which is WO-2.19's
      mechanism if it has landed, and a hand edit with a note if it has not. *It has landed and it
      named the move: §11 went red at "592 `check()` call site(s), up 3 on the 589 recorded". Both
      numbers now come off real runs — **592 call sites** from the sweep's own grep, **591 executed**
      from `591 checks · 591 passed · 0 failed · 0 skipped`. Nine results from three call sites,
      because two of them fire once per view; the gap paragraph records why it moved from 7 to 1.*

---

## WO-2.22 — a missing harness is a failure, and one call per line stops being an assumption

**Ship** — · **Status** ✅ DONE — 2026-08-12 · **Size** S · **Depends on** WO-2.19 — this is §11 of
`tools/wo-sweep.mjs`, which that work order wrote · **Blocks** nothing
**Closes roadmap** *(no box. Tooling, not app — the same call WO-2.14, WO-2.15, WO-2.18, WO-2.19,
WO-2.20 and WO-2.21 made.)*

**Not a go-live blocker, and in no ship.** Added 2026-08-10 out of WO-2.19's verification, where both
halves were raised as residuals and deliberately not folded into a work order that had already passed
— the same call WO-2.21 got out of WO-3.5. Neither is a defect in what WO-2.19 shipped; both are
places where §11 is right today for a reason it does not check.

**Why it exists — two things, and the first is a severity, not a bug.** §11 has three ways to be
unhappy and they are not ranked the way the failures are. A `tools/README.md` whose sentence has been
*reworded* is a `FAIL` at `tools/wo-sweep.mjs:644`. A `tools/verify-shell.mjs` that has been
*deleted* is a `REVIEW` at `:613` — it prints, it does not fail, and the run exits 0. **The larger
disaster is the quieter signal.** This file's own header defines `REVIEW` as *"greppable evidence that
needs a human decision"*, and a vanished harness is not a decision anybody is being asked to make; it
is the one condition under which every claim this sweep makes about the harness is void. It also
inverts the section's own logic: `:634` fails loudly when the *pattern* stops matching, on the
explicit reasoning that a green run over an empty grep "reads green from a distance and is not". A
missing file is that same shape, one step further along.

**The second is a premise the check relies on and does not state.** §11 pushes one entry per *line*
that holds a `check(` call (`:620–623`), so its count is a count of lines. That equals the count of
calls only while no line holds two, which is true of all **596** call sites in the harness today and
is nowhere written down.

**That 596 was 561 when this work order was written on 2026-08-10, and it is re-measured here rather
than carried forward** — WO-3.5, WO-2.21 and WO-3.12 have all added checks since. The premise is
unchanged and so is every line citation above, which is the point: it is the *count* that rots, which
is the whole reason §11 exists. **Measure it again at the start of the work rather than trusting this
sentence** — `node tools/wo-sweep.mjs` prints the true figure in a second, and `tools/README.md:636`
records it. *(Refreshed 2026-08-11, from a run.)* A second call appended to a line already holding one would be invisible: the
count would not move, §11 would pass, and the number in `tools/README.md` would be quietly wrong —
which is precisely the failure WO-2.19 exists to prevent, arriving through the one door that work
order left open.

**Deliverables**
- **A missing `tools/verify-shell.mjs` or `tools/README.md` is a `FAIL`, not a `REVIEW`.** Both, not
  just the harness: neither absence leaves a question for a human.
- **§11 asserts that no line in the harness holds more than one `check(` occurrence**, so
  lines-equals-calls becomes a check rather than a premise. The message names the offending line.
- **The allowlist paragraph at `:592` records that the count is a count of lines** and points at the
  new clause as what makes that safe, in the form the rest of that paragraph already uses.
- **`tools/README.md`'s `wo-sweep.mjs` is **16 checks** sentence carries a note saying why that number
  is deliberately unguarded** — the sweep prints its own true count on every run, in a second, where
  a reader will see it, which is the asymmetry that made WO-2.19 worth doing for the harness and not
  worth doing here. Nobody should have to re-derive that.

**Out of scope, and this is the load-bearing half of the work order: `verify-shell.mjs` does not
assert its own summary against `tools/README.md`.** WO-2.19's implementer proposed it as the obvious
follow-up — eight lines, and the executed count is the one number in this system that nothing
watches. It is refused on two grounds, recorded here so the next reader who notices an unguarded
number does not re-propose it. **First, a red `verify-shell.mjs` run means the app is broken**, and in
week one of a live term that signal has to stay clean enough to drop everything for; making it also
mean "a sentence in a README is stale" spends the one alarm that must not be second-guessed.
**Second, the hole is already mostly closed, sideways.** §11's `FAIL` text at `:647` says in as many
words: *update that line, **and the executed-check count in the paragraph beside it**, from a run
rather than by arithmetic.* Every event that makes the executed count stale — a check added, a check
removed — now trips §11 and hands the reader both numbers. What remains is somebody editing the
executed count wrongly while touching no check at all, which is not the failure that happened three
times. Also out of scope: any change to what `verify-shell.mjs` prints or how it counts, and anything
in `src/`.

**Acceptance**
- [x] `node tools/wo-sweep.mjs` FAILs and exits 1 with `tools/verify-shell.mjs` moved aside, and again
      with `tools/README.md` moved aside — both run, both outputs quoted, both reverted.
- [x] §11 FAILs when a second `check()` call is appended to a line that already holds one, naming the
      line. **Proved non-vacuous by the count clause passing in that same run** — appending adds no
      new line, so the line count is unchanged, the old clause is satisfied, and the new one is the
      only thing red. **Quote that count from the run.** The figure here was `560` against a premise
      of `561` when this was written, which is a relationship an append cannot produce; do not carry
      either number in, and do not derive one by arithmetic — the Traps below say why. Reverted.
- [x] `tools/README.md` states why `wo-sweep.mjs`'s own count is left unguarded, and states that §11
      counts lines and what now guarantees that is a count of calls.
- [x] `tools/README.md` records why `verify-shell.mjs` does not assert its own summary, in enough
      detail that the argument does not have to be rebuilt.
- [x] `node tools/wo-sweep.mjs` otherwise prints what it printed before: §11 still PASSes at the true
      call-site count, no new REVIEW, and the standing sensitive-field-name REVIEW unchanged — proved
      by diffing a whole run before and against after.
- [x] `tools/verify-shell.mjs` and `src/` are byte-identical to HEAD by hash. **A full harness run is
      not required and should not be spent**: nothing in this work order touches `src/`, `index.html`,
      `sw.js` or the harness itself except inside a mutation that is reverted, and 177 seconds buys no
      claim that the hash does not already make.

**Traps** — **Do not switch §11 to counting occurrences per line.** It looks like the fix and it is
the wrong one: `check(` appears in trailing comments and in the harness's own quoted prose, and
`commentLines()` excludes whole comment lines rather than trailing ones, so occurrence counting trades
a hypothetical undercount for a plausible overcount and a false `FAIL`. The premise is the thing to
check; the counting is already correct. **Do not update `16 checks` → `17 checks` by arithmetic** —
this work order adds exactly one check and the temptation to increment is the ritual that has failed
three times in the sibling file. Measure it from a run and quote the summary line. **And do not build
the self-assertion**, however small it looks by then; the argument against it is above, and a work
order that quietly does its own Out of scope line is worse than one that argues with it.

---

## WO-2.23 — every date field in the app is short of 44px on the iPad

**Ship** — · **Status** ✅ DONE — 2026-08-10 · **Size** S · **Depends on** nothing · **Blocks** nothing
**Closes roadmap** *(no box. A defect in three shipped screens, found on the device after all three
closed.)*

**Booked 2026-08-10 from the owner's iPad sitting for WO-3.17**, which was looking at one dialog and
found the same thing on every other screen that has a date on it. *(This work order depends on nothing
and can be picked up cold. It is placed immediately after WO-3.17 in the running order because that
one proves the same mechanism on the hardware and the two close in a single sitting — which is a
scheduling argument, not a dependency, and the `**Depends on**` field says so by saying nothing. The
first draft of this line named WO-3.17 as an aside and `wo-gate.mjs` correctly refused it, which is
WO-2.16's rule doing its job.)*

**Why it exists.** Three screens put an `<input type="date">` in front of the teacher — the assignment
editor's *Assigned* and *Due* (`.assign-field-date`, built by `src/assignments.js`'s `dateField()`),
the term editor's *Starts* and *Ends*, and the days-off form's *From* and *To* (both `.term-date`,
built by `src/classes.js`'s `dateField()`, laid out by `.term-dates` and `.dayoff-dates` in
`src/shell.css`). **All six are visibly about half the height of the text fields beside them, and all
six are declared 44px**: `src/assignments.css` names `.assign-field-date` and `src/shell.css` names
`.term-date`, each inside a `@media (pointer: coarse)` rule carrying `min-height: 44px`. The rules
are right. The control ignores them.

*(Cited by symbol rather than by line, per the rule in [`README.md`](README.md) → Citing code. This
paragraph originally carried five line numbers; by the time WO-2.23 closed, three had drifted under
WO-3.17's commit and two under this work order's own comment additions — pointers into a live tree
that had silently stopped landing on what they named.)*

**The cause, and it is one line missing from the whole codebase.** iOS Safari paints
`<input type="date">` as a **native control**, and while its native appearance is in force the
author's box model is advisory — which is why `min-height` does nothing here and does everything on
the text field 10px away. `-webkit-appearance: none` is the switch that hands the box back, and
`src/` was grepped for it, for `appearance:`, and for any `input[type=…]` selector at all: **zero
matches for all three.** Nothing in this app has ever told WebKit to stop drawing these natively.

**Neither harness can see this, and that is not a gap either of them should be asked to close.** The
44px sweep skips anything computing to `display: none`, and all six fields live behind `.hidden`
dialogs, so none has ever been measured — but the more important half is that **measuring them would
not help**: desktop Chrome under an emulated coarse pointer honours `min-height` on a date input and
would report a compliant 44px on the broken tree. This is device-only. WO-2.21 does not close it and
must not be read as closing it.

**Deliverables**
- **Every `<input type="date">` in the app renders at the declared 44px floor under a coarse
  pointer**, on the device.
- **The reset lives in one place rather than being pasted into two sheets** — or the work order says
  in a sentence why per-sheet was the better answer here. There is no shared input reset in this app
  today and no CSS custom properties by convention, so this is a real design question with two
  defensible answers; **pick one deliberately and write the reasoning at the rule.**
- **A note in `TESTING.md` recording that this class of defect is invisible to both harnesses and
  why**, so the next reader does not book a check that would have gone green on the broken tree.

**Out of scope** — restyling the date fields beyond what the reset costs, any change to how dates are
stored or parsed, and the assignment dialog's *overlap*, which is WO-3.17's and has a different cause
(that dialog is the only place a date input is given `width: 100%` inside a shrinking flex parent).

**Acceptance**
- [x] The reset is applied to every date input in the app, in one place or with the per-sheet choice
      argued at the rule. **One rule in `src/shell.css`'s BASE section, keyed to `input[type="date"]`
      rather than to the four date classes**, with the choice argued above it: this file may not name
      a class another sheet owns, and a rule keyed to a class is one somebody has to remember for
      every date field added after it — on the one defect nothing here can catch. WO-3.17's identical
      copy on `.assign-field-date` is deliberately left standing rather than deleted, and the note at
      that rule says why, so the tree does not hold two unexplained answers.
- [x] 👤 On the iPad, portrait and landscape: the assignment editor's *Assigned* and *Due*, the term
      editor's *Starts* and *Ends*, and the days-off *From* and *To* are all full-height tappable
      fields rather than squat ones. *(Walked on the hardware by the owner, 2026-08-10. The plan
      *Review date* on the student editor — a seventh field this work order never named, reached by
      the same element-keyed rule — was walked with them and is good.)*
- [x] 👤 **The iPadOS date picker still opens from all six**, and a date picked in it still lands in
      the field. This is the thing the reset could plausibly break. *(Owner, 2026-08-10: opens from
      every one. The Trap's stop-and-report condition never fired.)*
- [x] 👤 An empty date field still reads as a field on the device — iOS draws no placeholder in it,
      so "empty" and "not there" are a real pair to tell apart, and empty is a legal value everywhere.
      *(Owner, 2026-08-10.)*
- [x] 👤 Days off: the dates still clear after a successful add. `src/days-off.js` discards and
      rebuilds the element to beat the picker's retained selection (WO-2.3's scar, reported off the
      hardware on 2026-08-08), and the reset must leave that working. *(Owner, 2026-08-10: still
      working under the reset.)*
- [x] A date field is never allowed to collapse to its tap-target floor: `.term-date` carries
      `min-width: 44px` in the coarse block, and with the native intrinsic width gone the field still
      has to be wide enough to show a whole date. **Raised to 160px in the coarse block** — copied
      rather than re-derived, and part of what the reset costs rather than a restyle. The source is
      Roll Call!'s `#dateJumpInput` (`src/dashboard.html:437-440`), which is a date-*picking*
      `<select>` under the same two reset declarations, **not** a date input: Roll Call!'s own date
      inputs carry no reset and no `min-width`, so it lends a width for a rendered date and no
      precedent for this control. Both rows the class sits in wrap, so the wider floor costs a
      wrapped line and never an overflow — **reasoned from the box model rather than measured**,
      since no check opens either dialog. *(What a laptop can say is that the floor is declared and that the rows it sits
      in wrap. The 👤 lines above are what prove a date legible on glass.)*
- [x] `node tools/verify-shell.mjs` passes whole, and `node tools/wo-sweep.mjs` prints what it printed
      before. **563 checks · 563 passed · 0 failed · 0 skipped**, and the sweep **16 checks · 15
      passed · 0 failed · 1 to review** with the REVIEW unchanged at 174 mentions — the three PASS
      details that move are the style-line count, the coarse-block check naming `.term-date` as the
      one new selector (already in that block), and the CACHE bump reported as uncommitted. Both runs
      quoted in `TESTING.md` § WO-2.23.

**Traps** — **Do not book a harness check for this.** Chrome under an emulated coarse pointer honours
`min-height` on a date input, so a check written for this defect goes green on the tree that has it —
and a check that cannot fail is worse than no check, because it tells the next reader the rule is
guarded. Record the limit instead. **Do not take the native picker away to win the pixels.** Both
`src/assignments.js`'s `dateField()` and `src/days-off.js` state, in comments, that these are real
date inputs specifically so iPadOS gives the teacher its own picker rather than a text field she types
an ISO string into; if the reset costs the picker on this iPadOS, **stop and report it** rather than
shipping the typed string those comments refuse. **And do not fix the assignment dialog's overlap
here** — it looks like the same bug and it is the same *cause* through a different door, WO-3.17 owns
it, and two work orders editing `.assign-field-date` in the same fortnight is how one of them gets
reverted.

*(Closed 2026-08-10 after **five** verification rounds, every failure in the same comment paragraph
and not one of them in the code: three false claims about Roll Call!, then a citation off by six
lines. The code passed round 1 and never changed after it. What the rounds bought is written up as a
standing rule — [`README.md`](README.md) → Citing code — and as WO-2.24 below, which closes the hole
this work order could see and was right not to close from inside itself.)*

---

## WO-2.24 — nothing in the tree notices if the shared date reset is deleted

**Ship** — · **Status** ✅ DONE — 2026-08-12 · **Size** S · **Depends on** WO-2.23 — this guards the rule
that work order added · **Blocks** nothing
**Closes roadmap** *(no box. Tooling, not app — the same call WO-2.14, WO-2.15, WO-2.18, WO-2.19,
WO-2.20, WO-2.21 and WO-2.22 made.)*

**Not a go-live blocker, and in no ship.** Added 2026-08-10 out of WO-2.23's verification, which
named the hole in as many words and correctly declined to close it from inside a work order about
something else.

**Why it exists.** WO-2.23 put one rule in `src/shell.css`'s BASE section —
`input[type="date"] { -webkit-appearance: none; appearance: none; }` — and seven date fields across
four screens depend on it. **Delete that rule and `node tools/verify-shell.mjs` still prints
563 checks · 563 passed · 0 failed.** The harness's one computed-`appearance` assertion reads
`.assign-field-date`, which keeps its own identical copy in `src/assignments.css` for WO-3.17's
reasons; the five fields that depend on the shared rule *alone* — the term editor's two, the days-off
form's two, and the student editor's plan *Review date* — live behind `.hidden` dialogs the harness
never opens, so nothing measures them and nothing ever has.

**The deletion this invites is a reasonable-looking one.** A reader who finds the same two
declarations in two sheets, checks that the tests stay green, and removes the "duplicate" from
`shell.css` has done what the evidence in front of them supports. Five fields silently revert to
native-drawn, the defect WO-2.23 fixed comes back on three screens, and the tree is green. The
duplicate is the *safe* copy to keep — `shell.css` may not name a class another sheet owns, so the
shared rule cannot mention `.assign-field-date`, which means the copy in `assignments.css` is the one
that cannot be the survivor.

**Why this is not the check WO-2.23's Traps forbid, and the distinction is the whole work order.**
That ban is on a **height** check: Chrome under an emulated coarse pointer honours `min-height` on a
date input either way, so a check written for the *defect* passes on the broken tree and tells the
next reader a rule is guarded when it is not. A **computed `appearance`** check is a different claim
and fails cleanly — no rule, `appearance: auto`, red. The harness already makes exactly this
assertion for WO-3.17 on `.assign-field-date`; this extends the assertion it has to the fields it
cannot currently see. **Say this in the check's own message**, because the next reader will arrive
holding the Trap and needs to know why this one is allowed.

**Deliverables**
- **`verify-shell.mjs` asserts computed `appearance: none` on a `.term-date` in the term editor, on a
  `.term-date` in the days-off form, and on the student editor's `.student-date`** — the three
  surfaces that today depend on the shared rule alone. This means opening those dialogs in the
  harness, which nothing does yet.
- **Deleting the BASE rule turns the run red.** Prove it by deleting it, running, and restoring —
  and record the observed failure text in the work order's result, because a guard nobody has watched
  fail is a guard nobody has tested.
- **The check's message states what it does and does not cover**: the reset's presence in the
  cascade, never the rendered height, which is device-only and stays 👤 forever.
- **`TESTING.md` § WO-2.23's "why no check was booked" note gains a pointer to this work order**, so
  the two read as one decision rather than as a reversal. That note stays true — no check was booked
  *for the defect*, and this one is not that.

**Out of scope** — any height or touch-target assertion on a date field (that is the forbidden check,
and `@media (pointer: coarse)` measurement is WO-2.21's ground); any change to the reset itself or to
`.assign-field-date`'s deliberate duplicate; and any change to what the two harnesses print or how
they count, which is WO-2.19's and WO-2.22's.

**Acceptance**
- [x] `node tools/verify-shell.mjs` asserts computed `appearance` on all three surfaces named above,
      and the run is green on the tree as it stands. *(`598 checks · 598 passed · 0 failed ·
      0 skipped`, 193s, exit 0. Each read is taken with the dialog asserted open and the element
      laying out a client rect.)*
- [x] With `input[type="date"]` deleted from `src/shell.css`'s BASE section, the run **fails**, and
      the failure names which field and which sheet. The result file quotes the failure text.
      *(`598 checks · 595 passed · 3 failed`, exit 1 — the three new checks and nothing else.
      Restored; `git hash-object src/shell.css` matches HEAD. Quoted in `TESTING.md` § WO-2.24 and
      in the result file.)*
- [x] The check's message distinguishes itself from the height check WO-2.23's Traps forbid, in its
      own words rather than by reference. *(No message cites the work order, the Trap or a line
      number; each says what a height would and would not prove on this engine.)*
- [x] `tools/README.md`'s check count and `TESTING.md` are updated from a run rather than by
      arithmetic, per WO-2.19. *(Call sites 596 → 599, executed count recorded as 598 off the
      summary line, gap paragraph `599 − 598 = 1`.)*
- [x] `node tools/wo-sweep.mjs` prints what it printed before, but for the check count.
      *(`17 checks · 16 passed · 0 failed · 1 to review`, exit 0; the two §11 clauses move 596 → 599
      and no other line changes.)*

**Traps** — **The dialogs are not on screen at rest.** WO-2.21 is the scar: the 44px sweep was
measuring a screen that was not the one on screen. Open the dialog, assert the element is actually
rendered, and do not let a `display: none` node answer the question — a computed `appearance` read
off a hidden node is the same class of lie. **And do not fold in the height.** It will be tempting,
because the harness will finally have these fields open in front of it. The height on desktop Chrome
says nothing about the height on iOS, which is the entire reason WO-2.23 exists.

---

## WO-2.25 — the print gate is answered when it is read, on every surface

**Ship** — · **Status** ✅ DONE — 2026-08-13 · **Size** S · **Depends on** WO-3.9 — the fix this carries is
written there, and reading it is the first step · **Blocks** nothing
**Closes roadmap** *(no box. A defect in shipped work, not a promise anyone made — the same call
WO-2.13 made.)*

**Not a go-live blocker, and in no ship.** Added 2026-08-13, out of the owner's own printing on the
grade sheet. **Two shipped print surfaces have a bug that has already been found, diagnosed and fixed
once**; this is that fix carried to them, and the duplication that let one bug live in three places
removed on the way.

**Why it exists.** `src/attendance-report.js` and `src/detail.js` both hold this, verbatim:

```js
body.setAttribute(PRINT_ATTR, '1');
window.print();
setTimeout(() => body.removeAttribute(PRINT_ATTR), PRINT_RELEASE_MS);   // 500
```

The reasoning under it — WO-2.6's, and Roll Call!'s before that — is that `window.print()` blocks
while the browser's own dialog is up, so 500ms is a margin after it. **It does not always block, and
the owner found both ways it comes apart on 2026-08-12, on the second tap of one sitting:**

- **Chrome throttles a repeated `print()`.** The second call in a short window is refused with *"This
  website has been blocked from automatically printing"* — and **a refused `print()` returns at
  once.** The timer cleared the gate while the teacher read the message; the print they then allowed
  was ungated, and what came out of the printer was **the whole app**.
- **Turning the preview from portrait to landscape** re-generates it from the **live DOM**. Whatever
  the attribute is at that moment is what prints, and the timer had cleared it long before.

Both are one mistake: the gate is **set** when the app asks to print and **read** when the browser
actually prints, and the gap between those is however long a teacher looks at a preview.

**The fix is settled, and it is not this work order's to invent.** `src/grades-report.js` carries it
with the reasoning written out at `printGrades()`: the gate is answered from a `beforeprint`
listener, at the moment the browser serialises the page, by **asking the DOM** whether that surface
is on screen — never remembered from the tap. That is self-correcting rather than balanced: a print
the teacher blocks outright leaves the attribute on, which costs nothing because only `@media print`
reads it, and the next print of anything at all asks again and clears it. **Read that file before
writing anything here.**

**Why the copies go, and not just the bug.** There are three because the idiom was lifted three
times — WO-2.6 wrote it, WO-3.7 copied it, WO-3.9 copied it again — and that is precisely how one
mistake came to live in three places and be fixed in one. The three **attributes** stay three, and
that part was always right: `data-attendance-print`, `data-detail-print` and `data-grades-print` each
re-show a different surface, and sharing one would print the wrong thing rather than nothing. It is
the **mechanism** that must stop being copied. A fourth print surface is a certainty — Phase 4's
signal lists and Phase 6's glance page both want one — and it must not be able to arrive with a
fourth timer in it.

**Deliverables**
- **`src/print-gate.js`, one module, taking the attribute and a predicate**: which `<body>` attribute
  this surface gates on, and a function answering whether that surface is on screen right now. It
  registers the `beforeprint`/`afterprint` listeners and hands back the sync function to call
  immediately before `window.print()` — the belt-and-braces set, for an engine that fires neither
  event.
- **All three surfaces call it**: `src/attendance-report.js`, `src/detail.js`, `src/grades-report.js`.
  Every `PRINT_RELEASE_MS` and every `setTimeout` around a print attribute is gone from the tree.
- **The reasoning moves with it.** `printGrades()`'s comment block is the record of what went wrong
  and why the shape is what it is; it belongs in `src/print-gate.js` now, told once, with the three
  callers pointing at it rather than restating it.
- **The two stale `@media print` headers are corrected** — `src/attendance.css` and `src/detail.css`
  still describe a timer, and `src/scores.css`'s header says so at the point where a reader would
  lift it a fourth time. That sentence comes out when it stops being true.
- **`verify-shell.mjs` covers all three surfaces the way it now covers the grade sheet**: the gate on
  at print time, still on while the surface is up, re-armed by a `beforeprint` the app never asked
  for, cleared by `afterprint`, and cleared by a `beforeprint` raised when the surface is **not** up
  — which is the guarantee the deleted timer used to give. The attendance and detail sections each
  still carry the check that measured the timer; **those come out.**
- **One tap, one `print()`, on all three.** The grade sheet asserts this since 2026-08-13; the other
  two collect the count already and have never asserted it.

**Out of scope** — anything about what the three sheets *contain*, their layout, their page breaks or
their CSVs; the fourth print surface Phase 4 and Phase 6 will want; and **any attempt to suppress
Chrome's throttle message**, which is browser policy and was settled on 2026-08-13 — one tap calls
`print()` exactly once, so there is nothing here to fix and a work order that tries will fail.

**Acceptance**
- [x] `src/print-gate.js` exists, and `grep -rn "PRINT_RELEASE_MS\|setTimeout" src/` returns no line
      that clears a print attribute anywhere in the tree. *(`PRINT_RELEASE_MS` returns nothing at
      all; the seven remaining `setTimeout`s in `src/` are the rotation settle, the object-URL
      revoke, the live region, the save-indicator fade and the store's debounce, max-wait and retry —
      none of them touches an attribute. `TESTING.md` § WO-2.25 lists them.)*
- [x] All three surfaces gate through it, and each keeps its own attribute — a print from one shows
      that one and hides the other two, asserted per surface rather than argued from the shared call.
      *(One check per surface, each reading all three attributes and the boxes of all three surfaces
      out of the same snapshot, taken inside the stubbed `window.print()`.)*
- [x] `verify-shell.mjs` makes the same five readings of each of the three surfaces, and **the two
      checks that asserted a timed release are gone.** The run is green. *(`674 checks · 674 passed ·
      0 failed · 0 skipped`, exit 0. **One correction to the line, not a shortfall:** there was only
      ever ONE timed-release check in the tree — the detail section's, deleted here. The attendance
      section never called `printRecord()` at all, so it had nothing of the kind to delete, and the
      grade sheet's was already deleted at WO-3.9. `grep -n "700" tools/verify-shell.mjs` now finds
      no assertion about a release. **Correction round 2, 2026-08-13:** three more checks and a
      re-run — `677 checks · 677 passed · 0 failed · 0 skipped`, 17,011 lines, 25.1 lines per check,
      214s.)*
- [x] **Each new check fails on the tree as it stands.** Run them against the unfixed
      `attendance-report.js` and `detail.js` before the fix and record the failure text — a guard
      nobody has watched fail is a guard nobody has tested (WO-2.24's rule, and the reason this bug
      shipped: the check that was watching it was green throughout). *(Thirteen call sites were
      added and one deleted, a net twelve. **Four of the thirteen fail on the unfixed tree** —
      `674 checks · 670 passed · 4 failed`, exit 1, the failure text in `TESTING.md` § WO-2.25. The
      other nine are shaped as ABSENCES that the timer build also satisfies — it had already cleared
      the attribute — so they were watched failing under three mutations instead. **This box is
      ticked on thirteen of thirteen watched red, not on thirteen of thirteen failing pre-fix**, and
      the four-row table in `TESTING.md` says which is which. **Correction round 2's three checks
      were each watched red before the box moved**: the detail one on the unfixed tree — `677 checks
      · 676 passed · 1 failed`, `window.print() calls per neutral target = {"body":1,"header.header":
      1,"main":1}` — and the attendance and grade-sheet ones under a two-line mutation that gives
      each of them the collision the detail screen had, `677 checks · 675 passed · 2 failed`.)*
- [x] 👤 **On the owner's own machine: print the attendance record twice in one sitting, and the
      detail sheet twice**, allowing Chrome's block when it appears, and turn one preview to
      landscape. The right sheet comes out every time. *(This is the only reading that matters and no
      emulator has it — the grade sheet's fix was confirmed this way on 2026-08-13.)*
      **Owner's run, 2026-08-13, verbatim — four results, and the box stays open:**
      ✅ *Attendance record printed twice in one sitting, Chrome's block allowed — the record came
      out, not the app.* ✅ *Student grade detail, same, twice in one sitting with the block allowed.*
      ✅ *Portrait → landscape inside a preview — the sheet survived the rotation.* ✅ *Ctrl+P with no
      print surface open prints the ordinary page —* **verified on the laptop only.** iOS has no
      Ctrl+P equivalent; the shortcut raises no print dialog on the iPad at all, so that fourth
      reading is a **desktop-only** verification and not an iPad pass. The same guarantee IS reachable
      on iOS — Share → Print raises the same `beforeprint` the gate answers — and that is the version
      an iPad can run. **Why the box stayed open, and what closed it:** the same run found the
      *Ignore* path broken — dismissing Chrome's block left `data-detail-print` on `<body>`, where
      `src/shell.js`'s `closest('[data-detail-print]')` matched every click on screen and re-opened
      the print dialog. Fixed in correction round 2 by renaming the button to
      `data-detail-sheet-print`. **The owner re-ran the checklist against that fix on 2026-08-13 and
      it passes** — after pressing *Ignore*, clicking the header and a blank patch of page opens no
      dialog on any of the three surfaces; print-twice-and-Allow still puts the sheet on the paper;
      the rotation still survives; and **Share → Print on the iPad** gives the open sheet with one
      up and the ordinary page with none, which is the Ctrl+P guarantee finally read on the device
      rather than on the laptop. The five readings are recorded in `TESTING.md` § WO-2.25.
- [x] `tools/README.md`'s check count and `TESTING.md` are updated from a run rather than by
      arithmetic, per WO-2.19, and `node tools/wo-sweep.mjs` prints what it printed before but for
      the count. *(Call sites 663 → **675**, executed 662 → **674**, both copied off the runs rather
      than added up; the gap paragraph goes `659 − 658 = 1` → `675 − 674 = 1`. The sweep is what
      forced it: before the edit it printed `FAIL | … has 675 check() call site(s), up 12 on the 663
      recorded at tools/README.md:729`. **Correction round 2** moves them again — sites 675 → **676**,
      executed 674 → **677**, and the gap with them: `676 − 677 = −1`, the first time this file's
      executed count has exceeded its call sites, because the three new checks are one call site
      inside a loop over the three gate attributes. Forced by the sweep the same way: `FAIL | … has
      676 check() call site(s), up 1 on the 675 recorded at tools/README.md:766`.)*

**Traps** — **Do not share the attribute.** Three surfaces, three attributes; the module takes it as
an argument for exactly this reason, and `src/scores.css`'s header explains what sharing one costs.
**Do not make the module ask which surface is open.** It takes a predicate because the module must
not know about modals, views, or `.hidden` — `src/detail.js`'s surface is a view in `<main>` and the
other two are dialogs, which is why WO-3.7's `@media print` block is the hard one and the other two
are easy. **Do not delete the timer without replacing the guarantee it gave**: a Ctrl+P made when no
print surface is up must leave the ordinary page alone, and that is now the `beforeprint` sync
clearing the attribute rather than a timeout having fired. There is a check for it on the grade
sheet; write the other two. **And re-verify the grade sheet too.** It works today, and this work
order rewires it — the surface that is already correct is the one nobody will think to re-test.

---

## WO-2.26 — the Student Report screen shows the hall passes

**Ship** 2 · **Status** ✅ DONE — 2026-08-14 · **Size** S ·
**Depends on** WO-2.6, WO-2.9, WO-3.7
**Closes roadmap** *(no box. Phase 2's pass-history line is WO-2.9's and is ticked; this is the join
between two surfaces that work order deliberately left apart.)*

**RE-CUT 2026-08-14, same day, by the owner against the running build — and the fault was in this
document, not in the dispatch that read it.** The first version was built exactly as written and
landed on the wrong screen. The title said *"the student report"*; every deliverable and every
acceptance line underneath it said *"the student **attendance** report"*, and those are two different
surfaces one door apart. The body won, as it should have. **"Student report" is a name this
repository had not spent, and both surfaces answered to it**: `src/attendance-report.js` renders what
its own code calls the student attendance report, and WO-3.7's `src/detail.js` is the screen a teacher
means when she says she is looking at a student's report. From here the second is **the Student Report
screen** and gets called that by name; the first is **the attendance history dialog**. Anything that
still reads "the student report" unqualified is this work order's ambiguity and not a third surface.

**Booked 2026-08-14, out of WO-2.9's iPad sitting.** All seven manual lines passed, and the first
question after them was *"where do I see a record of the hall pass?"* — asked by the owner, on the
build, with both surfaces in front of her. That is the whole of the evidence and it is enough: the
record is two dialogs away from the screen a teacher opens to talk about one student.

**Why it exists.** *Roll Call! puts it on one page and Planbook puts it on two.* Roll Call!'s Student
Report carries the **Hall Pass History** table inline (`src/dashboard.html` ~4718), so a teacher at a
conference opens one thing. Here 🖨 Record and 🚪 Passes are separate dialogs that share no data:
`src/attendance-report.js` contains no reference to a pass, and `src/pass-history.js` contains no
attendance. **The split itself is correct and is not what this work order undoes** —
`src/attendance-report.js`'s header promises it never imports `src/supports.js` and has no path to
`student.supports`, which is what keeps its printed page and its CSV clean in either presentation
mode, and the pass history has to ask about presentation mode. Two files, two promises, both true.
What was never decided on purpose is that the **teacher** pays for the seam. This joins the two
surfaces in the UI and leaves both promises standing.

**The breakdown is a card on the Student Report screen, not a door on a dialog.** Roll Call! puts the
Hall Pass History table **inline** on its Student Report (`src/dashboard.html` ~4718) and that is the
part to copy — a teacher at a conference reads the trips on the page she is already on, without
opening anything. `src/detail.js` already builds exactly this shape at `attendanceCard()` (~line 503):
a `.detail-card` with a title carrying its own summary, a body, and a note underneath that says what
the numbers are counted out of. **The pass card is that card's sibling and is built the same way.**

**The per-student trip rendering already exists** — WO-2.26's first cut wrote `openStudentPasses()` in
`src/pass-history.js`, verified, and it renders every trip with times and notes. It renders into a
modal. What this re-cut needs is that same rendering returned as a **card**, so both callers share one
list-builder and the two surfaces cannot drift. Extracting it is the work; writing it again is not.

**`src/detail.js` carries the same firewall `src/attendance-report.js` does** — its header (lines
36–42) promises no import of `src/supports.js` and no path to `student.supports`, and WO-3.7's eighth
acceptance line extends that to the printout and the CSV in **both** presentation modes. The pass card
needs to know whether the mode is on; that answer lives in `src/supports.js`; this file may not ask.
**The precedent is already set and upheld:** the first cut had `src/pass-history.js` build the block
and hand it over, the verifier checked that against the same arrangement `src/assignments.js` has with
`src/accommodation-prompt.js`, and it held. Take that road deliberately this time rather than
rediscovering it — and say so at both ends, as the first cut did.

**Deliverables**
- **A hall-pass card on the Student Report screen**, inline beside the attendance card, listing this
  student's trips — per Roll Call!'s one-page report. Not a door, not a dialog, not a second tap.
- **Term-scoped, with the attendance card's own fallback.** The trips listed are the open term's, and
  when a term has no dates set the card says so in the words `attendanceCard()` already uses rather
  than in new ones. *(Owner, 2026-08-14: the whole screen answers one question about one stretch of
  time, and a year-wide list would be the only thing on it that does not.)*
- **The count line stays on the attendance history dialog, and the door comes off.** *(Owner,
  2026-08-14.)* The dialog keeps `Hall passes · N trips · N minutes out` as a fact a teacher sees
  while marking attendance; 🚪 **Every trip** is deleted, because the breakdown now has one home.
- **The two per-student counts agree, which means the dialog's line is term-scoped too.** This is what
  the first cut's acceptance line 1 got wrong, and it is corrected below rather than carried forward.
- **Presentation-mode safe on both surfaces**, by the arrangement described above — the card and the
  count line both go, and the screen that remains is a screen, not a hole.
- **A decision about print, made out loud.** `src/detail.js` gates printing on `data-detail-print`
  and WO-3.7's eighth line covers the printed page in both modes. Whether the trips print with the
  grade is a choice; make it, and write the reason where the gate is.

**Acceptance**
- [x] **The Student Report screen lists this student's trips inline** — every trip in the open term,
      with its date, its clock and its note, on the screen itself and behind no tap.
- [x] The list is **term-scoped**, and says which term it covers. A term with no dates set falls back
      to the whole year in `attendanceCard()`'s existing words, not in new ones.
- [x] **The attendance history dialog shows the count and no door.** `🚪 Every trip` is gone from it,
      and the count line that remains agrees — **exactly** — with the Student Report card for the same
      student in the same term. One number, two surfaces, no label reconciling them.
- [x] A student with no trips is **stated as none on both surfaces**, rather than left blank or given
      an empty card.
- [x] Presentation mode: the card and the count line are both suppressed, and the Student Report
      screen still draws. A negative control proves suppression rather than a screen that failed.
- [x] `src/attendance-report.js` still imports nothing from `src/supports.js` and has no path to
      `student.supports` — the grep WO-2.6's fourth acceptance line rests on still comes back empty.
- [x] **`src/detail.js` holds the same line** — no import of `src/supports.js`, no path to
      `student.supports`, and WO-3.7's eighth acceptance line still true of the printed page and the
      CSV in both modes.
- [x] The trips **print or do not print** as decided, and the printed page matches the decision. 👤
- [x] The card reads at arm's length beside a guardian, and the Student Report screen still reads as
      one page rather than as a page with a table bolted to it. 👤

*(**Re-cut 2026-08-14. The ticks above are deliberately mostly empty**, and the one that survives is
the one whose subject did not move: `src/attendance-report.js`'s firewall was proved by the first cut
and the re-cut does not touch it. Everything else was verified **against the wrong screen** — the
`verify-shell.mjs` run was real (740 of 740, 0 failed, 0 skipped, eight new checks) and its checks are
sound, but they assert a door this re-cut deletes. **A green harness against a wrong target is not
evidence, and re-ticking those lines because they were once ticked is the failure this note exists to
prevent.** The eight checks get re-pointed at the card, not re-run at the dialog.*

*What carries forward, and should not be rebuilt: `openStudentPasses()` and its trip rendering; the
`studentPassSummary()` arrangement whereby `src/pass-history.js` builds a block and the calling
surface only provides a container, which the verifier upheld against the `src/assignments.js` ↔
`src/accommodation-prompt.js` precedent; and the count's single source in `tallyPasses()`. What comes
out: the `🚪 Every trip` door, its CSS, its harness checks, and the "whole year, not just this term"
label, which the term-scoping decision makes untrue rather than merely unnecessary.)*

*(**The note above is the owner's and is kept as written; the seven ticks it describes as empty were
closed on 2026-08-14 by the re-cut's own run, at the card and not at the door.** `verify-shell.mjs`
**746 of 746, 0 failed, 0 skipped**, 246s — fourteen call sites inside the existing hall-pass
section, replacing the first cut's eight, which were deleted rather than re-run. `wo-sweep.mjs` 17
checks, 0 failed, 2 standing reviews. The two 👤 lines stay open and were not ticked: the printed
page is measured under emulated print media in a headless window, which is not paper, and the second
is a page read at arm's length beside a guardian.*

*The re-cut left **three decisions** to the implementation and each is written at the code that makes
it. **The date window lives in `src/passes.js`** — `passesForStudent()` took optional `from`/`to`
compared as strings the way `meetingDates()` does, and `passesForStudentInTerm()` wraps it — so three
callers ask one question and no screen holds a second opinion about what a term is. **The no-dates
fallback is `attendanceCard()`'s own sentence**, adapted rather than rewritten, because a reader who
meets both on one screen should meet one sentence. **And the trips print with the grade**, for the
four reasons at `src/detail.js` § PRINTING A VIEW, of which the first governs: the sheet is the
screen, and a card the teacher and the guardian have just read together, silently missing from the
page the guardian takes home, is that rule broken in its most confusing form. `studentCsv()` is
deliberately untouched — a column of trips in the file is a separate decision and would be a work
order rather than a line here.*

*Both blocks are built by `src/pass-history.js` and handed over already built, which costs **one
import of that module into each of `src/attendance-report.js` and `src/detail.js`** against both
headers' expectation of none. The reason is written at both ends of both seams, and it is the
precedent `src/assignments.js` set with `src/accommodation-prompt.js`: acceptance line 5 needs these
surfaces to suppress under presentation mode, that answer is `presentationMode()`, it comes from
`src/supports.js`, and both files' firewalls forbid them from asking. So neither asks. Everything the
traps line protects is intact — no import of `src/supports.js` in either file, no path to
`student.supports`, and no second loop over the log.*

*Two things the harness run is the record of. **The first cut's block did not fail, it crashed:** its
first check clicked the deleted door, `clickSel` threw, and the run died before WO-2.3 and everything
under it with no summary printed. The replacement asks for every door with `has()` before clicking
one. **And the crash was hiding a real defect** — WO-2.6's "every print rule is gated" check went red
the moment the run reached it, because the first cut's `body[data-detail-print]` rules for the trip
table live in `src/attendance.css`, correctly, and that check demanded `data-attendance-print` on
every rule touching those class names. It now sorts rules by which surface's attribute gates them;
ungated is still a failure, and the borrowed arm is counted so that losing it goes red.)*

**Traps** — **The promise in `src/attendance-report.js`'s header is the thing to protect**, and it is
protected by the shape of the join rather than by care. Read that header before writing, and if the
design ends up needing an import, stop and say so rather than writing "this file does not import that
module" above an import. **The count is a number two surfaces now show**: it comes from
`src/passes.js`'s `tallyPasses()` like every other one, never from a loop written here — WO-2.9's
third acceptance line is about exactly this, and a second loop agrees with the first on every fixture
anybody writes. **The pass history is not term-scoped and both surfaces here are.** A trip count on a
term report, sourced from a log that holds the whole year, is two date windows on one page. The first
cut left this to the implementation and got the label; **the re-cut decides it — scope it, both
places** (owner, 2026-08-14), and the class-wide 🚪 Passes dialog stays the year-wide view it already
is. **`src/detail.js`'s header firewall is now the second one to protect**, and it is the more
exposed of the two: WO-3.7's eighth acceptance line covers its printed page and its CSV in both
presentation modes, and this is the screen most likely to be handed across a desk. Read lines 36–42
before writing, and if the design needs an import, take the road the first cut proved and say why at
both ends — do not write "this file does not import that module" above an import.

---

## WO-2.27 — where the pass work says one thing and does another

**Ship** 2 · **Status** ✅ DONE — 2026-08-14 · **Size** S · **Depends on** WO-2.9, WO-2.26

**Booked 2026-08-14, out of WO-2.9's verification, and widened the same day out of WO-2.26's.** Two
dispatches' worth of findings that were correctly **not** acceptance failures — nothing either work
order promised is unmet — and that would otherwise live only in `.claude/dispatch/WO-2.9-result.md`
and `.claude/dispatch/WO-2.26-result.md`. The rule that puts them here is the one written under the
Ship 2 table when WO-3.19 and WO-3.20 were booked: *a follow-up that lives only in a dispatch result
file is a follow-up nothing reads.* **The count came out of the title on 2026-08-14** for the reason
this work order is otherwise about: a number in a heading is a promise that rots the next time
anything is added, and this one rotted within a day of being written.

**Why it exists.** *Two kinds of debt, and the second is the one that can cost a term.* The first
kind is a comment making a promise the code beside it does not keep — the failure mode this
repository treats as expensive, because every dispatch here is briefed by comments before it is
briefed by anything else. WO-3.19 was booked for the same reason one phase over and its note says the
pixel was the smaller half. **The second kind is a check that cannot fail**, which is worse, because a
comment that lies is found by the next reader and a green check that proves nothing is found by
nobody. WO-2.26 went to real trouble to make its term-scoping check falsifiable and got the lower
bound only; the two harness items below are that gap and its neighbour.

**The comment debts**
- **The pass clock outlives its banner.** `src/attendance.js:2833` — `paintPassBanner()` returns at
  line 2835 when the banner element is not in the document, so the `stopPassClock()` at line 2860 is
  unreachable on that path and navigating off the registry with a pass open leaves a 1-second
  interval running. Every tick is a no-op, which is why this is XS and not a bug report.

  > **Two of those sentences are wrong, and they are left standing because the correction is the
  > finding (2026-08-14, at close).** Leaving the registry never reaches that early return — the
  > banner is static markup in `index.html:627` and `src/views.js:120` hides views rather than
  > removing them, so nothing calls `paintPassBanner()` on the way out at all. And the ticks are
  > **not** no-ops: the cards the last paint left behind are still in the document, so
  > `paintPassElapsed()` keeps recomputing from the stamps and keeps firing **WO-2.9's overdue
  > alerts** on whatever screen the teacher is standing on. Stopping the clock on a view change —
  > which is what this bullet asks for, read plainly — would silence that alert on four screens out
  > of five. The early return was fixed anyway and the comment made true; the navigation half became
  > **WO-2.28**, because it is a decision about an alert's reach and not a tidy. *A work order booked
  > to pay comment debt got its own diagnosis wrong, which is the argument for the sweep rule below
  > rather than against it: the four debts a person found by reading are exactly the ones a person
  > can also mis-read.*

  **What makes it a comment problem is line 2856**: *"A run with an empty room costs nothing at all, not one timer
  doing nothing once a second."* That is true of the empty-room path and false of the navigated-away
  path, and it is the sentence a reader would trust instead of checking. A live timer on a device
  that suspends is also the exact hazard class WO-2.9's own Traps section is about.
- **`flipPresentationMode()` carries a standing instruction that WO-2.9 did not obey.**
  `src/shell.js:747` tells the next screen that shows support data to add its redraw there; WO-3.8
  obeyed it, and WO-2.9 added a third name-bearing surface without one. **It is not a bug and must
  not be "fixed" by adding the redraw**: the header sits at `z-index: 999` under the modal overlay's
  `1000`, so the mode cannot be flipped while the pass dialog is showing names — the first tap closes
  the dialog and the second reaches the control. The owner confirmed that walk on glass on
  2026-08-14 and read it as the sensible flow. **The geometry is also the safer behaviour**, since a
  flip reaching through an open dialog would repaint names in front of whoever is sitting there. What
  is missing is that none of this is written anywhere. One comment, at the instruction or at the
  dialog, naming the stacking as the reason and the date it was checked on a device.
- **A harness comment points at something that is not there.** `tools/verify-shell.mjs:10077` reads
  *"a build that fired off a variable would say it again after the reload below."* There is no reload
  below. The check is sound; the sentence explaining why it is sound is not.
- **`src/shell.js`'s hook inventory claims to be one and is not — and it is missing SEVEN, not three.**
  The block under *"The hooks, all handled by the one listener below"* lists every delegated attribute
  in the app. Diffed 2026-08-14 against every `closest('[data-…')` in the same file, these are
  delegated and absent:

      data-pass-history · data-pass-history-all · data-pass-history-student      (WO-2.9)
      data-attendance-history · data-attendance-record
      data-attendance-record-csv · data-attendance-record-print                  (earlier)

  WO-2.26's first verifier found the **three** because it was reading WO-2.9. **The other four have
  been missing longer and nobody ever flagged them**, and that is the finding rather than the count:
  this list does not rot when one person forgets once, it has been rotting continuously across at
  least two work orders, in silence. An inventory is a promise of completeness in a way a paragraph is
  not, so a missing row reads as *"no such hook exists"* rather than *"this list is partial"* — and it
  is the first thing a dispatch looking for the delegation seam reads.

  **The diff is trustworthy in ONE direction only, and the other direction is a trap** — see Traps.

**And two gaps in the harness, from WO-2.26's verification**

Both are checks that pass and would keep passing if the thing they cover were removed. Neither is a
failure of WO-2.26 — its verifier ran 746 of 746 and proved the scoping check falsifiable by deleting
the whole term filter — but proving *a* filter is load-bearing is not proving *both bounds* are.

- **Nothing is planted after `term.end`, so a dropped upper bound stays green.** Every trip in the
  hall-pass fixture falls on or before the term's end, and the out-of-term trip WO-2.26 planted to
  make scoping visible sits *before* `term.start`. So `passesForStudentInTerm()` reduced to
  `(from)` only — the `to` bound dropped, the commonest way a date window rots — passes the suite.
  **The fix is one more planted trip, dated after `term.end`**, and the check that proves the fix is
  the same one the verifier already ran by hand: drop the bound in a copy of the tree and watch it go
  red. A bound with no trip beyond it is decoration.
- **WO-3.7's `#scoresBody` route is walked but not asserted.** WO-3.7's block opens the Student Report
  screen through `#scoresBody [data-student-detail="…"]` and WO-2.26's asserts the card — but on its
  own route. Nothing checks the card is on the screen *when it is reached from the score grid*, which
  is the route a teacher actually uses most. It is one assertion on a walk that already happens.

**Deliverables**
- The clock is stopped on every path that leaves the banner, including the one that returns early.
- The stacking argument is written down at the point a reader will look for it, with the date it was
  confirmed on the device.
- `tools/verify-shell.mjs:10077` says what the check actually rests on.
- `src/shell.js`'s hook inventory lists all **seven** missing hooks, or says in one line that it is not
  exhaustive. **Either discharges it; a third option — adding some rows and leaving others out —
  discharges nothing** and leaves the same false promise a few rows shorter.
- **A sweep rule in `tools/wo-sweep.mjs` that diffs the delegated hooks against the inventory**, so the
  eighth omission is a red check rather than a discovery. *This is the deliverable that matters more
  than the seven rows.* Four of this work order's debts were found by a human reading and thinking
  "that looks odd"; this is the only one a script can hold, and it is the only one that has recurred.
  Listing the seven by hand fixes today and leaves the mechanism that produced them running — the same
  reasoning that took the count out of this work order's own title.
- **A trip planted after `term.end`**, and the upper bound of `passesForStudentInTerm()` thereby made
  load-bearing.
- **One assertion that the hall-pass card is on the Student Report screen when it is reached from the
  score grid**, on the walk WO-3.7's block already takes.

**Acceptance**
- [x] **`paintPassBanner()` leaves no interval running on any path out of it, the early return
      included**, and there is a check that fails if that stop is removed.
      *(**Re-cut by the owner on 2026-08-14, after the verifier failed the line as written.** It
      read "navigating off the registry with a pass open leaves no interval running", which rests on
      the diagnosis corrected under the first comment-debt bullet above: leaving the registry does
      not reach the early return, and the interval it leaves running is carrying WO-2.9's overdue
      alerts to whatever screen the teacher is on. The line now asks for what the deliverable
      actually discharges. **The behaviour question it used to smuggle in is booked as WO-2.28** —
      it is a decision about how far an alert should follow the teacher, and the verifier was right
      that no correction round could close it. `.claude/dispatch/WO-2.27-result.md` carries the
      implementer's full argument.)*
- [x] `src/attendance.js:2856`'s comment is true of every path through the function it describes.
- [x] A reader of `src/shell.js:747` can tell why WO-2.9's surface is not registered there without
      opening a dispatch result file or this work order.
- [x] `tools/verify-shell.mjs:10077` describes the mechanism the check actually uses.
- [x] A reader of `src/shell.js`'s hook inventory who searches it for any of the **seven** named above
      either finds the hook or finds a sentence telling them the list is partial.
- [x] **`wo-sweep.mjs` fails when a delegated hook is missing from the inventory.** Prove it the way
      WO-2.26's verifier proved the term filter: delete one row from the inventory in a copy of the
      tree, watch the sweep go red, and state that in the result file. A rule that has only ever been
      run against a list somebody just finished fixing has not been shown to catch anything.
- [x] **The term window's upper bound is load-bearing:** with a trip planted after `term.end`,
      reducing `passesForStudentInTerm()` to its `from` bound alone turns the suite red. State the
      count in the result file, the way WO-2.26's verifier stated 739/746 for the whole-filter case —
      *"it would go red"* is the claim this line exists to stop anyone making by reading.
- [x] The hall-pass card is asserted present on the Student Report screen reached from
      `#scoresBody [data-student-detail="…"]`, not only on WO-2.26's own route.
- [x] `node tools/verify-shell.mjs` and `node tools/wo-sweep.mjs` print what they printed before, but
      for the count.

**Traps** — **Do not add the presentation-mode redraw.** The finding is a missing *comment*, not a
missing call; adding the redraw would wire a repaint for a state that cannot occur and would have to
be reasoned about again by everyone after. **Do not delete the promise in `src/attendance.js:2856`
instead of making it true** — "a run with an empty room costs nothing" is a real guarantee about a
device that suspends, and the cheap fix is to honour it on the fourth path rather than to stop
claiming it.

**THE HOOK DIFF RUNS ONE WAY, AND RUNNING IT THE OTHER WAY WILL DESTROY THE INVENTORY.** Attributes
found in a `closest('[data-…')` call and missing from the list are real omissions — that is the seven.
The reverse comparison produces **twenty-odd inventory entries with no `closest()` call, and they are
mostly correct entries**: `data-pass-type`, `data-score-student`, `data-term-id`, `data-assignment-id`
and `data-model` are value-carrying companions read off an element some *other* hook matched, and
several more are reached by `matches()` or `getAttribute()` rather than by `closest()`. A dispatch that
diffs both ways and deletes the difference will strip working documentation and call it tidying. **The
sweep rule must assert one direction only**, and its comment must say why — that sentence is itself one
of this work order's deliverables in spirit, since a rule whose asymmetry is undocumented is the next
comment debt.

**No `src/` file needs to change for either harness gap**, and if one starts to, stop: both are
fixtures and assertions, and a source edit made to satisfy a test this work order is writing is the
tail wagging the dog. **The planted trip is put back the way WO-2.26's block puts its own back** —
that block already plants trips and terms and restores both at its foot, and a second plant that
leaks would be read as a scoping bug by every check after it. **`src/shell.js:747` is unchanged and
its bullet above is not an instruction to register anything**: WO-2.26 *did* add
`detail.renderDetail()` there, guarded on the view being on screen, so the standing instruction now
has two obeyers and one documented exception — which is the state the missing comment has to
describe, and the reason that bullet got no wider when this work order did.

---

## WO-2.28 — the pass tick reads the document, not the banner

**Ship** 2 · **Status** ✅ DONE — 2026-08-14 · **Size** S · **Depends on** WO-2.9, WO-2.27

**Booked 2026-08-14 out of WO-2.27's verification, and re-cut the same day once the reference
implementation was read.** It was written as the decision WO-2.27 could not take — *how far should
the overdue alert follow the teacher off the registry?* — carrying a bug and a design question in one
brief. **The design question turned out to be answered already, in Roll Call!, and it is now WO-2.29.**
What is left here is the bug, and it should not wait behind a decision: WO-2.9's overdue alert stops
firing for **both** classes when the teacher switches class while standing anywhere but the registry.

**The bug, and it is one line.** `paintPassElapsed()` (`src/attendance.js:2956`) iterates the open
passes of `openClass()` and then, per pass, does `if (!node) return;` (`src/attendance.js:2982`) when
the banner holds no card for it. That guard was written for the empty-banner case and it kills the
**alert** as well as the text write. So:

- `afterClassChange()` (`src/shell.js:427`) repaints only the class screen currently on view, and
  `paintPassBanner()` is called from just two places, `paintPasses()` (`src/attendance.js:3050`) and
  the registry render (`src/attendance.js:3886`).
- Switch from period 2 to period 3 while standing on Scores and `openClass()` moves while the banner
  still holds period 2's cards. `paintPassElapsed()` then scopes to period 3, finds no matching
  `[data-pass-elapsed]` node for any of its passes, and returns on every one of them.
- **Nothing alerts, for either class**, until the registry is next painted. It recovers there — the
  level is recomputed from elapsed and `markAlerted()` still refuses a non-increase, so a crossed
  threshold announces once on arrival — so this is a delay and not a permanent loss. The delay is
  unbounded: it lasts as long as the teacher stays off the registry.

The honest statement of the alert's reach today is therefore **whatever the last registry paint
drew**, which is narrower than anything the code says about itself, `startPassClock()`'s WO-2.27
paragraph (`src/attendance.js:2899`) included.

**How Roll Call! does it, which is the fix.** Its timer tick (`src/dashboard.html:3511`–`3538`) loops
over `activePasses` — its data — computes elapsed, writes the two DOM figures **guarded** (`if (el)`,
`if (bl)`), and then runs the threshold checks unconditionally. The alert never asks whether an
element exists. That is the same loop this file wants: move the guard so it skips the two DOM writes
and falls through to the threshold check.

**Why this is the fix and not a workaround.** The alternative — call `paintPassBanner()` from
`afterClassChange()` so the hidden banner keeps up — repairs the symptom by painting a screen nobody
is looking at, which is the thing `afterClassChange()`'s own comment declines to do. Reading the
document instead makes the alert independent of the DOM altogether, which is what WO-2.27's paragraph
called *"a driver of their own"* and priced as a work order. It is four lines.

**Deliverables**
- `paintPassElapsed()`'s per-pass guard skips the DOM writes only. The threshold comparison, the
  `fired` collection and the single `update()` run for every open pass of the open class, card or no
  card.
- `startPassClock()`'s paragraph corrected: the interval survives leaving the registry **and** a class
  change, and the alert is scoped to the open class rather than to the last paint.
- Two checks in `tools/verify-shell.mjs`. The first is a walk that leaves the registry: the alert
  fires with a pass open and the Scores screen up. The second asserts the property this work order is
  named for, directly — see the re-cut below.

**Acceptance line 2 was re-cut 2026-08-14, on the owner's call, after the first build failed it.**
It read *"switching class while off the registry no longer silences the alert for either class"*, and
**that scenario is not reachable.** `selectClass()` (`src/classes.js:467`–`475`) calls
`showView('class')` unconditionally, and `src/shell.js:39` documents `data-class-tab` as opening a
class *to its registry* — so every deliberate class switch lands on the registry and paints the
banner on the way. The harness proved it rather than argued it: the check fired the right alert for
the right class with the banner unrepainted, and failed on `registry shown = true`. The one route that
moves `openClass()` without a registry paint is `getSelectedClassId()`'s stale-id fallback
(`src/classes.js:165`–`170`) — archiving or deleting the open class while standing on Scores — **and
that turned out to be a different bug with a different cause, now booked as WO-2.30.** It is not
fixed by the guard this work order moves, and an earlier draft of this paragraph described it wrongly
as hitting `paintPassElapsed()`'s first guard; it does not, except in the tail case where no active
class survives at all. Rather than assert a rare route, the
line now asserts **the property itself**, which is what the title of this work order claims and what
makes the fix worth having on every route, including ones nobody has thought of yet.

**Acceptance**
- [x] With a pass open and the teacher on the Scores screen, crossing a threshold still fires the
      alert — asserted, on a walk that leaves the registry.
- [x] **The alert is computed from the document, not from the banner.** With no `[data-pass-elapsed]`
      node in the banner for the pass — the banner emptied, or holding another class's cards — a pass
      over a threshold still fires: `alerted` is written and the sentence names the student. Asserted
      without the registry being painted, and **it goes red if the guard moves back** above the DOM
      writes; state the red count.
- [x] The card tint and the elapsed figure are unchanged on the registry itself — every existing
      hall-pass check still prints what it printed.
- [x] `src/attendance.js:2899` describes the shipped behaviour, and no longer implies the banner is
      what the alert is driven from.
- [x] `node tools/verify-shell.mjs` and `node tools/wo-sweep.mjs` print what they printed before, but
      for the count.

**Traps** — **Do not repaint the hidden banner to fix this.** It is the tempting one-liner in
`afterClassChange()` and it treats the symptom; `paintPassElapsed()` reading the document is the fix,
and the two do not both need doing. **Do not widen the scope to cross-class alerts.** The alert stays
scoped to `openClass()` — WO-2.11 left that door open and WO-2.9 and WO-2.26 both declined it on the
record (`src/attendance.js:2968`), and an alert naming a student from the room the teacher is not in
is a third work order with a surface of its own. **Do not touch the `alerted` field's semantics**
while you are in here: it is the record that makes the alert fire once, it is deliberately not copied
by `closePass()` (`src/passes.js:447`), and it is the reason a returning app announces the worse
threshold rather than both. **This does not make the alert reachable** — see WO-2.29. A build that
closes this line has fixed who the alert is *computed* for, not who can perceive it.

---

## WO-2.29 — the overdue alert gets its primary channel back

**Ship** 2 · **Status** ✅ DONE — 2026-08-14 · **Size** M · **Depends on** WO-2.9, WO-2.28

**Booked 2026-08-14, out of WO-2.27's close and a reading of Roll Call!.** WO-2.27 asked whether the
pass clock should keep running once the teacher leaves the registry. Answering it turned up something
better than an answer: **the alert is missing the half that makes the question moot**, and the half
is sitting finished in the reference implementation.

**What WO-2.9 shipped, and what it lifted from.** Planbook's overdue alert is two things: a class on
the pass card, and `announce()` into `#srLive`. `#srLive` lives inside `.sr-only`
(`src/live-region.js:4`) and is **visually hidden by design**. So off the registry the card is on a
banner nobody is looking at and the sentence is inaudible to anyone not running a screen reader — a
sighted teacher entering scores with a student twenty minutes gone is told **nothing**, while the
alert is spent all the same, because `markAlerted()` has written `alerted` to the pass and
`level > alertedLevel(pass)` is false ever after. `src/attendance.js:3008`–`3011` says this is by
design: *"there is no sound at all, so this sentence and the colour on the card are the alert."*

**Roll Call! is where that sentence comes from, and it says the opposite.** Its tick fires
`playAlertFive()` / `playAlertTen()` on the two thresholds, gated on `config.soundsOn`
(`src/dashboard.html:3528`–`3536`), and calls `announce()` beside them under a comment naming its
job: *"Announce as text too, so the alarm isn't sound-only (WCAG 1.4.1 / deaf & hard-of-hearing
users)."* **`announce()` is the accessible mirror of an alert, not the alert.** Planbook lifted the
mirror, left the primary channel behind, and then wrote a comment promoting the mirror to primary.
That is a re-derivation of a decision a year of classroom use already tuned, which is the failure
`CLAUDE.md` names under *"Lift the design with the function."*

**Why a sound is the right surface here specifically, and not just the inherited one.** It follows
the teacher across every screen at no cost, because it is not a screen. And **it names nobody** —
which matters more in this app than in Roll Call!, since the alternative surface, a visible
off-registry indicator, would have to put a student's name or a count on whatever the teacher is
projecting onto a classroom wall. The presentation-mode rule in `CLAUDE.md` is the one that would
have to be negotiated; a tone does not go near it.

**What to lift, and the scar that comes with it.** All of `src/dashboard.html:3448`–`3508`, in this
project's idiom:

- `playToneSequence(notes)` — AudioContext oscillators, **no audio assets**. This is the shape that
  keeps the no-dependencies rule: it is a browser API, not a library, and nothing is fetched.
  ⚠️ **The context lifetime below is the one thing NOT to lift, and this paragraph originally said to
  lift it.** Roll Call! builds a fresh context per sequence and closes it on a timeout after the last
  note; that is what this work order shipped on 2026-08-14 and it was **inaudible on the iPad**, while
  sounding perfectly on the laptop. On current WebKit a context constructed outside a user gesture
  reports `state: "running"`, advances `currentTime`, starts its oscillators — and plays to nothing.
  The correction holds **one** context, born in the first gesture, for the life of the page. Evidence,
  including the probe that separates it from Silent Mode: `TESTING.md` § WO-2.29.
- `playAlertFive()` — a steady two-note 660 Hz beep, five times over ~3 s. `playAlertTen()` — six
  rising pairs from 700 Hz at a higher gain, deliberately more insistent than the first. **Take the
  frequencies and the patterns as they are.** They are tuned to carry across an occupied classroom
  and to be told apart from each other without counting; re-deriving them is the WO-2.11 scar again.
- **The iOS unlock, which is the whole risk — and the premise stated here was wrong.** ⚠️ Roll Call!
  primes a context inside a one-shot `touchstart` listener and discards it
  (`src/dashboard.html:3451`–`3462`), on the understanding that the *document* is thereby unlocked and
  later contexts may run. **The iPad falsified that on 2026-08-14.** The priming act carries nothing:
  what is unlocked is the **context**, not the document, so a discarded primer buys exactly nothing
  and every later context is born dead. The probe that settles it is in `TESTING.md` § WO-2.29 —
  identical logs, opposite outcomes, the only difference being whether the context was constructed
  inside the tap. What this work order had to answer on glass turned out not to be the suspend
  question at all; the suspend was never reached, because the mechanism never worked. *Roll Call! is
  the source of this premise and is still in daily classroom use — its own alert tones may be failing
  the same way behind its visual banner, and nobody has checked.*

**The preference.** `soundsOn`, defaulting on, in `localStorage` under `planbook_` — a UI preference
and therefore allowed there (`CLAUDE.md`, Conventions), never in the year document. A teacher
proctoring a test needs one tap to silence it, and it belongs beside the presentation-mode control
rather than buried in a settings screen nobody opens mid-period.

**Deliverables**
- The two alert tones and the unlock, lifted, in a module of their own rather than inside
  `src/attendance.js` — the pass code should ask for an alert, not own an oscillator.
- Both thresholds fire the tone as well as `announce()`, and `announce()` stays, with Roll Call!'s
  reason for it carried across in the comment rather than re-invented.
- The `soundsOn` preference, its control, and the sound respecting it.
- `src/attendance.js:3008`–`3011` rewritten: the sentence claiming the app has no sound is the exact
  comment debt WO-2.27 existed to pay, and it will be false the moment this lands.
- A harness check that the tone is requested at each threshold and suppressed when the preference is
  off. The harness cannot hear anything — assert the call, through a seam that exists for that.
- **A precondition clause on WO-2.28's missing-node fixture, while you are in that block.** The alert
  check at `tools/verify-shell.mjs:10083` asserts `alerted === 1` after the clock is wound back and
  never asserts it was **not** `1` before, and `waitForPassAlert()` (`:10005`–`10006`) loops *until*
  the flag is `1` — so a pre-set flag returns on the first read and the check goes green having
  proved nothing.

  **It is not vacuous today, and not by luck:** `:10035`–`10036` cancel the pass and re-issue it, so
  the record the fixture starts from is new and carries no `alerted` key at all — the same property
  the key-set check at `:10209` pins down. What is missing is the guard that keeps that true when
  someone later reorders the block, which is exactly the shape
  [`../dispatch-retro.md`](../dispatch-retro.md) § "Fixture assumptions" says escapes a green run.

  **Put the clause on the fixture check at `:10069`, not on the alert check at `:10083`** — that is
  where the precondition belongs, and `beforeMissingNodePass` (`:10053`–`10056`) is already captured
  there and already asserted, as a bare `!!beforeMissingNodePass` truthiness test. Upgrade that one
  clause to assert the saved record carries no `alerted` key. **A clause on a check that exists, not
  a new `check()` site**: a new site churns the 754 call-site count `tools/README.md:783` has just
  settled, for a fixture guard rather than a new claim.

  *(An earlier draft of this line said "the wound assertion", which is a misreading worth naming
  because it points at the wrong check. `missingNodeWound` is the return of `windBack()` at `:9936` —
  **wound** as the past tense of **wind**, the clock wound back 5.2 minutes, as the comment at
  `:10324` uses it. No injury, no wound to assert on.)*

**Acceptance**
- [x] Crossing either threshold plays its tone, and the two are distinguishable from each other.
- [x] `announce()` still fires at both thresholds, with the same sentence it says today, and the
      comment beside it says it is the accessible equivalent of the sound rather than the alert.
- [x] The `soundsOn` preference silences the tone and leaves the announcement and the card tint
      alone; it lives under `planbook_` and never in the year document.
- [x] The tone is asserted in `tools/verify-shell.mjs` through a seam rather than by listening, and
      the check fails if either threshold stops requesting it.
- [x] No comment in `src/attendance.js` still says this app has no sound.
- [x] **The alert is audible on the teaching iPad from an installed PWA, on a screen that is not the
      registry, after the app has been backgrounded and resumed.** If the primed context does not
      survive the suspend, the finding and what was done about it are written down here. 👤
      *Failed on the first sitting 2026-08-14 — silent at both thresholds — and the finding is the
      reason this work order has a correction round: an `AudioContext` built outside a user gesture
      reports `running`, advances its clock, and plays to nothing on current WebKit. Passed on the
      second sitting the same day, both legs, installed PWA on `planbook-shell-v60`. Both runs and
      the probe evidence are in `TESTING.md` § WO-2.29.*
- [x] `node tools/verify-shell.mjs` and `node tools/wo-sweep.mjs` print what they printed before, but
      for the count.

**Traps** — **Do not make `#srLive` visible** as a shortcut to a sighted alert. It is one string
shared by the whole app (`src/live-region.js`) and a pass alert is not the only thing that lands in
it; exposing it would put every announcement the app makes on the glass. **Do not add a visible
off-registry indicator in this work order.** It is a defensible feature and it collides with the
presentation-mode rule — a count is arguable, a name is a disclosure — so it needs its own argument
and its own work order, not a corner of this one. **Do not ship a sound with no off switch**, and do
not make the off switch a year-document field: a teacher who cannot silence it during a test will
silence the whole app instead. **The 👤 line is not optional and no harness closes it.** The unlock
path is the entire risk and `verify-shell.mjs` has never seen a service worker, an installed app, or
a suspend.

---

## WO-2.30 — archiving the open class misdirects the pass alert

**Ship** 2 · **Status** ✅ DONE — 2026-08-15 · **Size** S · **Depends on** WO-2.9, WO-2.28

**Booked 2026-08-14 out of WO-2.28's close-out, and it is a separate bug rather than a loose end of
that work order.** WO-2.28 made the overdue alert independent of the banner. This is independent of
that fix: it would have been a bug before WO-2.28 and it is still one after, because its cause is not
in `src/attendance.js` at all.

**The bug.** `getSelectedClassId()` (`src/classes.js:165`–`170`) resolves rather than trusts — a
deliberate and correct design, and its comment says why: *"the preference can name a class that has
since been archived or deleted … the answer is the first one that exists rather than nothing. A
header that goes blank because a stored id went stale reads as the app losing the class."* So when
the open class is archived or deleted:

```js
return list.some((c) => c.id === want) ? want : list[0].id;
```

`openClass()` becomes **`list[0]` — the first surviving class, which is not the one that went away.**
`paintPassElapsed()` then walks a *different* class's open passes, on the next tick and every tick
after. A student still out on a pass from the class that was just archived is **never alerted on
again**: no guard fires, nothing returns early, and the loop is busily and correctly processing
somebody else's room.

**It is misdirection, not silence, and that distinction is the work.** An earlier note in this file's
close-out described it as hitting `paintPassElapsed()`'s first guard
(`if (!box || !cls || !doc) return;`, `src/attendance.js:2962`). **That is wrong and the wording has
been corrected.** The first guard only fires when there is no active class left *at all* — the last
class archived — which is the rare tail of a rare case. The ordinary case is that another class
exists, so `cls` is truthy, the function runs happily, and the alert is computed for the wrong room.
A silent return is a feature that stopped; a silent misdirection looks exactly like a working app.

**Why no harness check reaches it today.** WO-2.28's missing-node check punches its hole in the DOM by
hand, which is the honest limit its own `TESTING.md` entry records. This path has to be reached
*through the app* — issue a pass, archive that class from the class manager, and let the clock tick —
and no check in the suite archives a class with a pass open. That is what makes this worth a work
order rather than a comment: **it is invisible to every green run the project currently makes.**

**THE DECISION, taken 2026-08-15 and written here before a line of it existed: the SECOND
candidate — leave the passes, and refuse the act that would leave them behind.** Archiving a class
while somebody is out of it is refused at the door, in `archiveClass()`, with a sentence in the
manager's own error line naming the class and how many students are still out. Nothing is written,
nothing is closed, the class stays on the bar, and the teacher goes back to it and taps Return or
Cancel — after which the archive is the one tap it always was.

**Why not the first.** *Close the open passes* sounds like tidying up and is the app inventing a
fact about a child. `src/passes.js` has no verb for "the room went away", and neither of the two it
has can be borrowed: `closePass()` writes a `back` stamp and a minute count into an append-only log
for a return nobody saw, and `cancelPass()` says the trip never happened at all. Which of those is
true is exactly what the teacher knows and the app does not. It is also the sin `reopenPass()`'s
comment already refuses somewhere else — *"the app would be asserting that a student who is out of
the room is not"* — and archiving a class is a filing decision, not a sighting of a student in the
doorway.

**Why not the third.** The cross-class alert is refused on the record three times over and the
objection has not moved: an announcement about a child in a room the teacher is not in, with no
card, no Return button and nothing to act on. It is a real feature; it needs a surface of its own.

**Why the refusal is cheap.** It costs nothing in the common case — a class with nobody out archives
in one tap, exactly as before — and it can only appear in the situation this work order is about. It
leaves `getSelectedClassId()`'s fallback and `paintPassElapsed()`'s scoping untouched, which is what
the Traps require: both are right, and what was missing is anything that noticed a pass had been
left behind by them. And it is refused rather than *disabled*, because a control that has quietly
stopped working is a question the teacher has no way to ask.

**And deletion, which the bug statement names too: left exactly as it is, deliberately.** Delete is
offered on an archived row only (`src/classes.js`'s header, decision 3), so after this change no
sequence of taps reaches it with an open pass — the archive door is the only way a class becomes
archived and it now refuses one. Refusing the delete as well would be worse than useless: an
archived class is off the tab bar, so there is no screen left on which to tap Return, and a refusal
the teacher cannot satisfy is a class she can never delete. What is left over is a document that
arrives *already* holding an open pass on an archived class — a restore, a hand edit, a sync — and
that is a hole this work order does not close and does not pretend to. It is written up as a
*proposed* follow-up in `.claude/dispatch/WO-2.30-result.md` and has no row of its own — proposing
one is not booking one — because in that document the pass is un-alerted whether or not anybody ever
deletes the class.

**Deliverables**
- The behaviour decided and implemented. The three candidates, and the decision belongs in the work
  order before code is written: close the open passes of a class being archived (the pass's room no
  longer exists, so the trip is over); or leave the passes and refuse to let `openClass()` silently
  become a class whose passes nobody is watching; or alert across the boundary, which
  `src/attendance.js:2970`–`2981` has now refused on the record three times and should not be
  reopened casually.
- Whatever is chosen, `src/passes.js` and the archive path in `src/classes.js` agree about what
  happens to an open pass when its class stops being open.
- A harness check that reaches it **through the app** — a pass issued, the class archived, the clock
  ticked — rather than by editing the DOM.

**Acceptance**
- [x] Archiving a class with a student out on a pass has a defined, written-down outcome, and the
      work order says which of the three it is and why.
- [x] A student out on a pass in the archived class is not silently left un-alerted while a different
      class's passes are processed in their place.
- [x] The check drives the real path — issue, archive, tick — and fails on today's build.
- [x] `node tools/verify-shell.mjs` and `node tools/wo-sweep.mjs` print what they printed before, but
      for the count.

**Traps** — **Do not "fix" `getSelectedClassId()`'s fallback.** Returning `''` instead of `list[0]`
would blank the header on a stale id, which is the exact failure its comment was written to prevent,
and it would reach far beyond hall passes. The fallback is right; what is missing is anything that
notices a pass was left behind by it. **Do not reach for the cross-class alert** as the easy answer —
see the refusal at `src/attendance.js:2970`–`2981`, which is now three work orders deep and names the
real objection: an alert about a child in a room the teacher is not in, with no card, no Return
button and nothing to act on. **This is not a WO-2.28 regression** and its fix does not belong in
`paintPassElapsed()`'s loop.

---

## WO-2.31 — the held audio context has two ways to die that nothing watches

**Ship** 2 · **Status** ✅ DONE — 2026-08-16 · **Size** S · **Depends on** WO-2.29

**Booked 2026-08-14 out of WO-2.29's correction round, and both halves are doors left open by the
fix rather than faults in it.** WO-2.29 shipped a fresh `AudioContext` per alert; the iPad proved on
2026-08-14 that a context built outside a user gesture reports `running`, advances its clock and
plays to nothing, and the correction replaced it with **one** context born in the first gesture and
held for the life of the page. That is the right shape and it is audible on glass. These are the two
ways the held context can still end up dead with nothing saying so — one in the app, one in the
harness that guards it. Both were raised by the correction round's verifier; neither blocked it.
They are one work order because they are one file and one sitting.

**The bug: an interruption that never hides the app disarms it silently.** The held context is
resumed from `visibilitychange → visible`, which is the right hook for a suspend — the app goes to
the background and comes back. **An iOS interruption that leaves the app foregrounded fires no
`visibilitychange` at all.** An incoming call, a FaceTime request, an alarm: iOS interrupts the audio
session, the held context is left interrupted, and because the page never hid, nothing re-arms the
gesture listener and nothing calls `resume()`. The next overdue alert schedules its oscillators onto
a dead context and the teacher hears silence — *the exact failure WO-2.29 was written to fix, through
a door the fix did not close.* It does not self-heal: with the primer consumed and the re-arm bound
only to `visibilitychange`, the audio stays dead until the app is backgrounded and returned, or
reloaded.

**Why it sits at the back of Ship 2 rather than beside the work order that found it.** It needs an
interruption during a period with a student out on a pass, which is rare. It is in Ship 2 rather than
deferred for the same reason WO-2.30 is: **no harness check in this project can reach it** — there is
no way to interrupt an audio session from CDP — so a green run will never find it, and what it
produces is silence rather than an error anybody sees. That combination is what earns a row.

**The harness half: the check that guards the fix can be walked past.** WO-2.29's correction added a
source clause asserting that exactly one `AudioContext` is ever constructed, and it matches the
literal string `new (window.AudioContext`. A bare `new AudioContext()` — which is what anyone writing
this fresh on a modern browser would type, and which is what the file itself would use if the
`webkit` fallback were ever tidied away — **satisfies the code and slips the check**. The guarantee
the whole correction rests on is one refactor away from being unguarded, and the failure mode is a
green harness, which is the failure mode this work order series has already been bitten by twice.

**Deliverables**

- `src/alert-sound.js` — resume the held context on the paths `visibilitychange` cannot see. The
  candidates, and the work order does not settle which: the context's own `statechange`, which fires
  when iOS interrupts it; `focus`/`blur` on the window; or re-arming the gesture listener whenever
  the context is found in any state other than `running` at alert time. **Whichever is chosen, the
  fallback that must exist is the cheap one** — if a tone is asked for and the context is not
  `running`, re-arm the listener so the teacher's next touch anywhere restores audio, and say in a
  comment that the cost is one missed alert rather than a dead feature.
- `tools/verify-shell.mjs` — widen the clause so a bare `new AudioContext(` is caught as well as the
  `window.`-qualified form, and assert against the count of construction sites rather than a literal
  spelling wherever that is possible.

**Acceptance**

- [x] An interrupted context is recovered without the app being backgrounded and returned: the seam
      shows the alert's tone scheduled on a `running` context after a simulated interruption, and the
      recovery path is driven rather than asserted from source.
- [x] If the context cannot be recovered without a gesture, the gesture listener is re-armed and the
      seam records that it was — so "waiting for a touch" and "dead" are not the same absence, which
      is the distinction `alertSoundLog()` already draws for the muted case.
- [x] Rewriting `new (window.AudioContext || window.webkitAudioContext)()` as a bare
      `new AudioContext()` leaves the harness **red**, not green. Watched failing.
- [x] Still exactly one context over the life of the page, still born in a gesture — WO-2.29's
      guarantees are unchanged and its checks still pass.
- [x] `node tools/verify-shell.mjs` and `node tools/wo-sweep.mjs` print what they printed before, but
      for the count.
- [x] 👤 **RUN 2026-08-16 — FAILED, and left unticked deliberately.** On the teaching iPad, with a
      pass running and an interruption that did not background the app, **both alerts were silent
      and the card tinted at both thresholds**. The tint puts the failure in the audio half rather
      than the alert logic. The finding is in `TESTING.md` § WO-2.31, along with what the two new
      probes settled — WO-2.29's held-context design is **audible** on that device and was never the
      bug — and an erratic spell late in the sitting that is recorded unexplained. The tone was
      withdrawn on every device rather than re-cut a fifth attempt: **WO-2.32**. This line stays open
      because it was tested and it failed, which is not the same as untested and not the same as
      done. 👤
      *(Ticked 2026-09-30, and the `**Owes**` field came off with it. This line ended in a bare
      `→ WO-2.33` until then. WO-2.33's first box closed on the owner's re-run, which passed on
      iPadOS 26.6 and `planbook-shell-v147`; the 2026-08-16 failure above is kept as the record.)*

**Traps** — **Do not go back to a context per alert.** That is the shape the iPad falsified on
2026-08-14 and the evidence is in `TESTING.md` § WO-2.29; a context built outside a gesture reports
`running` and plays to nothing. **Do not tune the frequencies, note counts, durations or gains** —
they are Roll Call!'s, tuned by a year of classroom use, and re-deriving them is the WO-2.11 scar.
**Do not accept a source-only assertion for the recovery path.** The seam saying `running` is exactly
what it said all through the failure WO-2.29 shipped with; what has to be shown is a tone scheduled
on a context that was interrupted first. **And no machine can hear anything** — the audible half
stays 👤 and goes to the iPad, as it did twice for WO-2.29.

---

## WO-2.32 — the overdue tone is withdrawn, and the tint is the alert

**Ship** 2 · **Status** ✅ DONE — 2026-08-16 · **Size** S · **Depends on** WO-2.31

**Booked and built 2026-08-16, owner-directed rather than dispatched** — the decision was taken at
the iPad, mid-sitting, and the work is one preference and its fixture. Recorded here because the
tracker is where a behaviour change lives, and because folding it into WO-2.31 would file a decision
to stop as though it were a fix that worked.

**Why.** Four 👤 sittings across 2026-08-14 to 08-16 could not make the overdue tone sound reliably
on the teaching iPad. WO-2.29 rebuilt the unlock around one held context; WO-2.31 added interruption
recovery on top of it; the acceptance line still failed, and late in the last sitting the behaviour
went erratic in a way nothing has explained. `TESTING.md` § WO-2.31 has the whole run. **The
diagnosis is not finished and this work order does not finish it** — it takes the unreliable channel
out of a teacher's way until someone can.

**What it is not.** A deletion. Every line of WO-2.29's and WO-2.31's machinery is still in the tree,
still exercised by the harness, and still one tap from being switched back on. The probe page keeps
probes 5 and 6, which are the evidence that the held-context design is **audible** on that device and
was never the thing that was broken.

**Deliverables**

- `src/prefs.js` — the default becomes `alertSoundOn: false`. **The key is renamed and that is
  load-bearing**: the preference is persisted per device on purpose, so a browser holding a stored
  `true` under the old `soundsOn` would have gone on chiming through a default flip alone.
- `src/alert-sound.js` — `soundsOn()` reads `getPref('alertSoundOn') === true` rather than
  `getPref('soundsOn') !== false`; opt-in rather than opt-out. The header speaker still writes it.
- `tools/verify-shell.mjs` — assert the withdrawn default on an untouched browser, then **tap the
  speaker on** so the tone checks keep measuring. Without the tap the new default turns seven
  existing checks green against `"state":"silenced"`.
- `tools/audio-probe.html` — probes 5 and 6, kept.
- `sw.js` — `planbook-shell-v69`.

**Acceptance**

- [x] A browser that has never touched the speaker is silent: `soundsOn()` is `false` and
      `planbook_alertSoundOn` is unset, asserted **before** any tap in that section.
- [x] A device holding a stored `true` under the retired `soundsOn` key is silent too — which is what
      the rename buys and what a default flip alone would not have.
- [x] The tint at 5 and 10 minutes, the spoken announcement and the `alerted` level on the pass are
      **exactly** what they were with the sound on.
- [x] One tap on the header speaker still turns the sound on for that device, and the next threshold
      sounds — the withdrawal is a default, not a removal.
- [x] `node tools/verify-shell.mjs` **789 · 789 passed · 0 failed · 0 skipped**, and
      `node tools/wo-sweep.mjs` **20 · 18 passed · 0 failed · 2 to review**.
- [x] 👤 On the teaching iPad, on the shell `sw.js` currently names — `planbook-shell-v71` as this
      line is written, and a reading to confirm rather than a version to match: a pass crossing both
      thresholds tints at 5 and 10 minutes and **makes no sound**, and the header speaker reads OFF
      on a device that has never touched it. Then tap it: it reads ON and stays ON across a
      relaunch. **That is the whole of this line.** Whether a tone is then AUDIBLE on that iPad is
      deliberately not asked here — it is WO-2.31's Acceptance 6, it failed, and it is why this work
      order exists. A 👤 line that demanded a sound would be demanding the thing four sittings could
      not get, and would leave WO-2.32 permanently open for a failure that belongs to WO-2.31. 👤

*(**Run 2026-08-16 by the owner, on `planbook-shell-v71`** — the About line confirmed first, then all
four in one sitting: the pass tinted at 5 and 10 minutes and made no sound, the header speaker read
OFF on a device that had never touched it, one tap read ON, and ON survived a relaunch. That reading
is now a record of what was tested rather than an instruction, so the version in the line above is
fixed where it stands.)*

*(**The shell target above was repointed on 2026-08-16, WO-1.21.** It read `planbook-shell-v69`,
which `sw.js` left behind at WO-3.23, so the one line standing between this work order and `✅ DONE`
was sending a tester to a build nobody could be running. **Only the target moved** — what the line
asks is word for word what it was, and it is still unticked, because repointing a check is not
running it and only the teacher can run it. **The wording is the durable half of the fix**: an
unticked 👤 line names the shell `sw.js` currently names and carries the version as a reading to
confirm, so the next `CACHE` bump dates this note instead of breaking the instruction. A version
inside a **ticked** 👤 line is the opposite — there it is a record of what was tested, and rewriting
one falsifies a result. On the same rule the `sw.js` — `planbook-shell-v69` line in **Deliverables**
above stands untouched: it is not an instruction to anybody, it is what WO-2.32 shipped, and what
WO-2.32 shipped was v69.)*

**Traps** — **Do not delete `src/alert-sound.js` or its harness block.** The channel is withdrawn,
not abandoned, and a deletion would cost the evidence that the design works. **Do not let the new
default carry into the harness fixture** — that is the seven-checks-green-against-an-absence failure,
watched happening on 2026-08-16 and the reason the fixture taps the speaker on explicitly. **Do not
"clean up" the retired `planbook_soundsOn` key** with a `removePref()` written for one orphan; it is
a boolean about a speaker and `src/prefs.js` owns the prefix. **And do not read this as the
diagnosis being over** — WO-2.31's Acceptance 6 is a live failure and the erratic spell is
unexplained.

---

## WO-2.33 — the overdue tone is silent on the iPad and nobody knows why

**Ship** — · **Status** ✅ DONE — 2026-09-30 · **Size** M · **Depends on** WO-2.32

**Booked 2026-08-16, carrying WO-2.31's Acceptance 6.** That line was not re-homed because someone
ran out of time: **it was run, and it failed.** On the teaching iPad, an interruption that left
Planbook on screen silenced both alerts while the card tinted correctly at both thresholds. The line
below is the same question asked again, and this work order exists because the tone was withdrawn
(WO-2.32) rather than because the question was answered. Nothing here is a tidy handoff.

**Ship is `—` on purpose.** Ship 2 is grades, the teacher goes live in late August, and the alert now
has a working visual channel. This is real work and it is not urgent work; giving it a ship would
crowd a queue that has a term coming. It gets picked up when someone wants the sound back.

**What is known, and it is more than it looks.** Three sittings of evidence are in `TESTING.md`
§ WO-2.29 and § WO-2.31 and none of it should be re-derived:

- **The design is not the bug.** Probe 5 — a context born in a tap, held, sounded 8s later untouched
  — is **audible** on that device. That is `src/alert-sound.js`'s exact shape, and no probe had
  tested it before 2026-08-16.
- **The audio chain works.** Switching into the app with an overdue pass chimes, in the installed
  PWA, on hardware.
- **A cold launch nobody has touched is silent and that is correct** — no gesture, no context, the
  tone records itself `locked` and the first touch restores it.
- **`resume()` hangs on an interrupted context** on this device — neither resolving nor rejecting
  (§ WO-2.29, probe 3). That is almost certainly why WO-2.31's optimistic half cannot work here, and
  it is the first thing to test rather than the last.
- **An `<audio>` element primed in a gesture still plays 8s later untouched** (probe 6). A live
  candidate for a replacement channel, and a runtime-built WAV keeps the no-assets rule.

**The part with no explanation at all, and it may be the whole work order.** Late in the 2026-08-16
sitting the behaviour went **erratic**: the tone fired on the return button, fired when a new pass
was issued, then stopped firing entirely. No reading was taken while it was happening. A theory that
explains the interruption failure but not this one is not finished — and it is possible the erratic
spell is the real defect and the interruption is a symptom of it.

**Deliverables**
- **A reading taken while it is wrong**, on the device, not a theory built from a green desk run.
  `alertAudioState()` and `alertSoundLog()` already carry `interruptions`, `recoveries`,
  `wakeResumes` and `rearmed`; if getting them off an iPad mid-failure needs a surface, build the
  surface first — this is the third work order in a row to be argued from prose.
- **An explanation for the erratic spell, or an honest statement that it did not reproduce.**
- **A decision on the channel**: restore the tone as it is, replace it with probe 6's `<audio>`
  path, or leave it withdrawn and say so — all three are legitimate outcomes and the last is not a
  failure.
- **`src/prefs.js`'s default revisited** if and only if the answer is that the tone can be trusted.

**Worked 2026-09-30, and neither failure came back.** The owner re-ran the August sitting before
anything was built, from `plans/runbooks/wo-2-33-runbook.html`, on a test install served from the
laptop (`planbook-shell-v147`, iPadOS **26.6**, so no real student's pass history was touched). Probes
1, 5 and 6 audible; a plain pass chimed at 5 and 10 minutes and was silent on Return; **a Clock timer
fired over the app with Planbook on screen and both tones still played on time, untouched**; and a
deliberate attempt at the erratic spell, with all three pass buttons in use, three passes open at once,
a pass issued as a tone ended and two tones overlapping, chimed at every threshold and at nothing else.
The full record is `TESTING.md` § WO-2.33. **No reading was taken from inside the app**, because there
was no failure to take one during, so the first Deliverable's surface was never needed and is not
built. **One explanation fits and is not proven:** August's readings were on iPadOS 26.5.2, and a hung
`resume()` is the kind of WebKit defect a point release fixes, but the version on the iPad for the
2026-08-16 sitting itself was never written down.

**The decision, the owner's, 2026-09-30: the tone comes back as it is, on one device first.** Not probe
6's `<audio>` path, which is no longer needed, and not left withdrawn. The owner switches the header
speaker on on the teaching iPad and uses it in real periods; `src/prefs.js`'s default stays `false`
until that trial has run, because one clean sitting followed three that looked fine at first in August.
Turning the default back on is [WO-2.57](#wo-257--the-overdue-tone-comes-back-on-by-default-after-a-classroom-trial),
booked the same day with the trial as its 📆 line. `tools/audio-probe.html` is **kept**, also the
owner's call: its header said it goes when this line closes, and it has earned a place as the first
thing to run if the tone goes quiet again.

**Acceptance**
- [x] 👤 On the teaching iPad, from the installed PWA: an interruption that leaves the app
      foregrounded no longer costs the alert its sound, or the reason it does is written down with a
      reading taken from the device while it was failing.
      *(The owner's reading 2026-09-30, runbook run 3: Clock timer over the app, both tones on time.)*
- [x] 👤 The erratic firing of 2026-08-16 is either reproduced and explained, or recorded as not
      reproducing after a deliberate attempt to make it happen again.
      *(Not reproducing, the owner's run 4 2026-09-30, quoted in `TESTING.md` § WO-2.33.)*
- [x] The channel decision is made and written into `plans/work-orders/` and `TESTING.md`, including
      the case where the answer is that it stays withdrawn.
- [x] `node tools/verify-shell.mjs` and `node tools/wo-sweep.mjs` pass, and any fixture that turns
      the sound on still does it explicitly rather than relying on a default.
      *(2026-09-30, on the tree with no byte of `src/` moved: `verify-shell.mjs` **1600 of 1600**, 0
      failed, 0 skipped, exit 0, the fixture still asserting the default silent and then tapping
      `#soundsBtn` on; `wo-sweep.mjs` 45 checks, 42 passed, 0 failed, the standing 3 to review.)*

**Traps** — **Do not re-derive the probe table.** Probes 1–6 cost three sittings; `TESTING.md` has
them and `tools/audio-probe.html` still runs them. **Do not start from the interruption.** The
erratic spell is less understood and may contain the other. **Do not let a green harness stand in for
an answer** — it was green through every one of these failures, and the seam said `running` the whole
time. **And do not restore the default silently**: the withdrawal is the owner's, and reversing it is
a decision to bring back, not a tidy-up to perform.

---

## WO-2.34 — nothing compares the marking key list with the keys the screen answers to

**Ship** 2 · **Status** ✅ DONE — 2026-08-16 · **Size** S · **Depends on** WO-3.22 · **Blocks** nothing, and
that is deliberate — the two agree today, so this is a row to cut if the fortnight tightens
**Closes roadmap** *(no box. Harness, not app: nothing here changes what a teacher sees. The same call
WO-3.12, WO-3.21 and WO-3.24 made.)*

**Not a go-live blocker, and nothing here is a defect.** Booked 2026-08-16 out of WO-3.22's
implementation. Both sides were read that day and **found in agreement**. **Do not go hunting for a
missing key; there isn't one.** What is missing is the check that would notice if one appeared.

**Why it exists.** WO-3.22 was booked because the score grid's ⌨ Keys panel documented three arrow
directions out of four, and the reason nobody caught it was that **nothing compared the card with the
keys the code answers to**. The same gap is open one screen over. `#attendanceKeysModal` in
`index.html` documents `↓ ↑`, `P`, `T`, `A`, `E`, `D`, `Esc` and `?`; `src/shell.js` holds
`MARK_KEYS = ['P','T','A','E','D']` and the `ArrowDown`/`ArrowUp`, `Escape` and `?` branches of the
same `keydown` listener. Nothing in the tree holds the two against each other, so the next key added
to that listener can go undocumented exactly as `↑ ↓` did — and this is the marking screen, which is
the one a teacher is on while students walk in.

**It is the same claim and not the same check.** That legend is a `<dl>` of `.attendance-key` chips
in `.attendance-key-row` divs, not `.scores-key` spans, so it needs its own map. Two asymmetries are
already visible and both must be decided rather than discovered: `Esc` and `?` are documented and are
handled in the listener rather than in `MARK_KEYS`, so the bound set is not one array; and the
listener's own guards — a modifier held, a modal open, focus inside an input, a view that is not
`class` — are conditions rather than keys and belong nowhere in the comparison.

**Deliverables**
- **A check comparing the legend with the keys that listener answers to**, in both directions, with
  every exception taken **by name** the way WO-3.22's `⇥` is. An exception taken by dropping a
  direction is a check that cannot see a legend row left behind by a deleted binding — which is the
  defect WO-3.22 shipped and had to correct.
- **The bound side read from `src/shell.js`, not from a table inside the harness.** That is WO-3.22's
  scar in one sentence: `stray` asked the harness's own name-to-glyph map whether a row was bound, so
  the answer was yes forever and the direction could never go red.
- **Floors against vacuity** — a renamed modal id, a renamed constant or a regex that quietly stops
  matching must go red rather than green, as WO-3.22's three floors do.
- **A written judgment on whether one shared check or two separate ones is right**, now that two
  legends want the same comparison. Do it or write down why not.

**Out of scope** — rewording the legend, adding or removing a binding, and the spill measurement over
either panel (WO-3.24). If the new check goes red against current code, **that is a defect found and
it gets its own work order** — do not fix the app from inside this one.

**Acceptance**
- [x] A check compares `#attendanceKeysModal` with the keys the `keydown` listener in `src/shell.js`
      answers to, and passes on the delivered tree.
- [x] Removing a letter from `MARK_KEYS` while its row stays on the list turns it red, naming the
      row — run, not reasoned, with the counts before and during quoted.
- [x] Deleting a documented row while its key stays bound turns it red, naming the key — run, not
      reasoned. **Both directions are proved by mutation or this work order has not landed**, which is
      the single lesson of WO-3.22's correction round.
- [x] Renaming the modal id or the `MARK_KEYS` constant turns it red rather than passing vacuously.
- [x] `node tools/verify-shell.mjs` passes whole, with the check count in `tools/README.md` moved in
      step, and `git diff --stat -- src/` is empty across the whole work order.

**Traps** — **`Esc` and `?` are not in `MARK_KEYS` and are correctly documented**, so a check that
reads only that array reports two stray rows on a correct build. **The arrows are two keys and one
row**, the way `Backspace` and `Delete` share `⌫` on the score grid — the map is what carries that,
and a key missing from the map must fail rather than skip. **Do not fold a second claim into one
`check()` call site**: the row order, the prose and the spill are three other questions, and folding
is the WO-3.15 mistake WO-3.22 declined to repeat.

---

## WO-2.35 — a key bound any way but a literal comparison is invisible to both key checks

**Ship** 2 · **Status** ✅ DONE — 2026-08-16 · **Size** S · **Depends on** WO-2.34 · **Blocks** nothing, and
that is deliberate — both checks are correct on today's tree, so this is a row to cut if the fortnight
tightens
**Closes roadmap** *(no box. Harness, not app: nothing here changes what a teacher sees. The same call
WO-3.12, WO-3.21, WO-3.24 and WO-2.34 made.)*

**Not a go-live blocker, and nothing here is a defect.** Booked 2026-08-16 out of WO-2.34's
verification. Every key either check reads is written as a literal comparison today, so both are
telling the truth about the tree they are on. **Do not go hunting for an undocumented key; there
isn't one.** What is missing is the check noticing when a key stops being written that way.

**Why it exists.** Both key-legend checks in `tools/verify-shell.mjs` learn what the code binds by
grepping for a literal equality: the score-grid block matches `key === '…'` and `letter === '…'`
inside `handleScoreKey()`, and WO-2.34's marking-screen block matches `e.key === '…'` below the
class-view guard, plus the quoted letters of `MARK_KEYS`. **A binding written any other way is bound
and invisible** — a `switch (e.key)` with `case` labels, an `includes()` or `indexOf()` over an array
that is not `MARK_KEYS`, a `startsWith`, a comparison against `e.code` rather than `e.key`, or a
lookup object keyed by the key name. The check reads the same number of bound keys it read yesterday,
finds every one of them on the legend, and passes — while the legend is missing the row for the key
that was just added. That is precisely the failure WO-3.22 was written to stop, arriving through a
door WO-3.22 left open.

**The limit is known and written down, which is what makes this a row rather than a defect.** The
score-grid block's own comment names it — *"A comparison written any other way arrives here as a key
this block cannot see, which is the honest limit of a static read and the reason the count below is
asserted rather than assumed."* WO-2.34 inherited the shape deliberately. **But the second half of
that sentence does not hold, and that is the finding.** The asserted count is a floor —
`bound.length >= 8` on the score grid, `>= 9` on the marking screen — and a key added through a
`switch` does not lower it. `bound.length` stays exactly where it was, the floor passes, and nothing
goes red. The floors catch a regex that stops matching *everything*; they cannot catch a regex that
matches everything it used to and misses only the new thing. **A mitigation that does not cover the
case it is cited for is worse than none**, because the comment stops the next reader looking.

**Deliverables**
- **A decision on how wide the binding read should be**, written into the harness comment where the
  next reader hits it: widen the pattern to the forms a hand actually reaches for here, or assert the
  *absence* of the forms it cannot read, or both. Either is acceptable; leaving it unsaid is not.
- **Whichever is built, it covers both blocks** — the score grid's and the marking screen's. The two
  were deliberately kept separate by WO-2.34 and that decision stands; covering both does not mean
  merging them.
- **A floor that a new invisible binding actually trips**, if the chosen answer is the assert-the-
  absence one. A grep that finds `switch (e.key)` in the listener and fails, naming it, is a check;
  a comment saying not to write one is not.
- **The `e.code` case decided by name.** It is the one form on the list that is not a stylistic
  variant — it reads a different property with different values, and a check widened to spell it
  wrong would be worse than one that admits it cannot see it.

**Out of scope** — merging the two blocks into a shared helper (WO-2.34 decided that and gave its
reasoning), rewording either legend, and adding or removing any binding. If widening the read turns
either check red against current code, **that is a defect found and it gets its own work order.**

**Acceptance**
- [x] Both key checks are covered — score grid and marking screen — and both still pass on the
      delivered tree. *(`802 checks · 802 passed · 0 failed · 0 skipped`, 258s. Widened read plus one
      refusal check per block, written twice rather than shared.)*
- [x] Adding a binding in a form the pre-work-order check could not see, with no legend row added,
      turns a check red and names it — run, not reasoned, with the counts before and during quoted.
      **This is the whole work order**; a green run proving nothing changed is not evidence.
      *(One run, one mutation per block: `const WO235_MUTATION_KEYS = ['S']` membership-tested below
      the class-view guard took the marking check from **9 bound keys to 10** and named `S`; a
      `switch (key) { case 'F': }` in `handleScoreKey()` left that block's legend check reading its
      usual **10** and passing, and turned the new refusal check red naming the `switch`. `802 checks
      · 800 passed · 2 failed · 0 skipped`, 254s. Reverted.)*
- [x] The existing mutations still work: removing a bound key while its row stays, and deleting a row
      while its key stays bound, both still go red on both blocks. Run at least one of the four.
      *(Two of the four, one per block, one per direction, in one run: `'D'` out of `MARK_KEYS` with
      its row left → "ON THE LEGEND AND NOT BOUND: D"; the `↑ ↓` row deleted from `#scoresKeys` with
      both keys bound → "BOUND AND NOT ON THE LEGEND: ArrowDown (↓), ArrowUp (↑)". `802 checks · 797
      passed · 5 failed · 0 skipped`, 254s. Reverted.)*
- [x] The decision is written in the harness comment, and the score-grid comment's claim about the
      asserted count is corrected or removed — it is currently false. *(Withdrawn and replaced at
      `tools/verify-shell.mjs:271-319`; the marking block states the same decision in its own words
      and points there. `e.code` decided by name: refused, never read.)*
- [x] `node tools/verify-shell.mjs` passes whole, the check count in `tools/README.md` moved in step
      if a call site was added, and `git diff --stat -- src/` is empty across the whole work order.
      *(803 → 805, two call sites; `git diff --stat -- src/` empty, confirmed after each mutation and
      at the end.)*

**Traps** — **The floors are not the mitigation and the comment says they are.** Read WO-2.34's
result and this work order's third paragraph before trusting either block's comment on this point.
**Do not widen the pattern by guessing**: a regex that matches a form nobody writes here costs a
reader's time forever and catches nothing. **`e.code` is a different property, not a different
spelling** — `e.code === 'KeyP'` where `e.key === 'P'`, and a map that conflates them documents a
key the app does not bind. **Acceptance needs at least two full harness runs at ~4.5 minutes each**,
which is a routing fact before it is an implementation one.

---

## WO-2.36 — retiring a key correctly turns both key checks red

**Ship** 2 · **Status** ✅ DONE — 2026-08-16 · **Size** S · **Depends on** WO-2.34 · **Blocks** nothing, and
that is deliberate — no key is being retired today, so this is a row to cut if the fortnight tightens
**Closes roadmap** *(no box. Harness, not app: nothing here changes what a teacher sees. The same call
WO-3.12, WO-3.21, WO-3.24 and WO-2.34 made.)*

**Not a go-live blocker, and nothing here is a defect.** Booked 2026-08-16 out of WO-2.34's
verification. Both checks are green and correct on today's tree. This is about what they do on a
*future* correct tree.

**Why it exists.** Both key checks floor themselves against a vacuous pass with hardcoded counts
taken from the tree the day they were written — `bound.length >= 8 && glyphs.length >= 8 &&
rows.length >= 7` on the score grid, `>= 9 && >= 9 && >= 8` on the marking screen. The floors exist
for a real reason and it is the right reason: **empty agrees with everything**, so a renamed modal
id, a renamed constant or a regex that quietly stops matching all produce two empty lists that
compare equal, and the check passes while measuring nothing. WO-3.22 and WO-2.34 both had to prove
that floor by mutation.

**But the floor also fires on the one edit that is entirely correct.** Retire a key — take `D` out of
`MARK_KEYS` *and* delete its row from the legend, leaving the two sides in perfect agreement — and
`bound.length` is 8, `rows.length` is 7, and the check goes **red on a correct tree**. The two
directions it exists to police are both satisfied; only the floor objects. The same is true of the
score grid.

**What that costs is the floor itself, not a morning.** The person who retires that key sees red,
reads the failure, finds the tree is right, and edits the number down. **A floor that is edited every
time it fires is a floor nobody defends** — the next reader has already been taught it is a
formality, and the pass it is guarding against is exactly the one that arrives looking like a
formality. This is the same erosion WO-3.22's `stray` line suffered in a different form: a guard that
answers the wrong question is not a guard, and a guard the procedure says to edit is on the way to
being one.

**The tension is the work, and it does not have a free answer.** A floor derived from the thing it is
guarding is vacuous again — count the legend rows and assert the bound keys match that count, and a
lost modal id empties both sides and passes. So the fix is not "make it dynamic." It is a decision
about **where an independent expected count can honestly come from**, or an admission that it cannot
and the number stays hand-maintained with the failure made legible enough that moving it is a
considered edit rather than a reflex.

**Deliverables**
- **A decision, written into the harness comment**, on whether each floor becomes an independently
  sourced count, stays a hand-maintained constant, or is replaced by a different anti-vacuity guard
  entirely — the id being *found*, the slice being non-empty, the regex having matched at all. Note
  that the third option may make the counts unnecessary rather than accurate, which would be the
  cleanest answer if it holds.
- **Whatever replaces them keeps the vacuity mutations red.** The three WO-3.22 proved and the three
  WO-2.34 proved are the regression set; a floor that is easier to move must not be easier to walk
  past.
- **A failure message that tells the reader which case they are in** — the tree drifted, or a key was
  retired and the expected count is owed a move. Today both read as the same red.
- **Both blocks**, score grid and marking screen. Not merged; WO-2.34 decided that.

**Out of scope** — merging the two blocks, retiring any actual key, rewording either legend, and
WO-2.35's separate question of *which* bindings the read can see at all. The two rows touch the same
lines and should be read together, but a floor that counts the wrong keys correctly is a different
fault from a count that is right and inconvenient.

**Acceptance**
- [x] Retiring a key on both sides at once — removed from the binding **and** its legend row deleted,
      leaving them in agreement — leaves the check **green** on at least one of the two blocks.
      Run, not reasoned. This is the case that fails today. *(`'D'` out of `MARK_KEYS` and the
      Dismissed row deleted: `PASS … 8 key(s) answered below the class-view guard [ArrowDown ArrowUp
      Escape ? P T A E] against 7 legend row(s) carrying [↓ ↑ P T A E Esc ?]` — the exact 8-and-7 the
      old floor rejected. `802 checks · 798 passed · 4 failed · 0 skipped`, 263s; the four red are the
      marking readings a teacher loses with `D` gone, and neither key check is among them. Reverted.)*
- [x] A renamed modal id, a renamed `MARK_KEYS`, and a regex that matches nothing each still turn the
      relevant check red rather than passing vacuously — run at least two of the three, on the block
      that was changed, with counts quoted. *(All three, two runs. Modal `id` renamed in `index.html`
      alone and the eight `<span class="scores-key">` requoted so the row regex matches nothing —
      both blocks red at **0 legend rows**, each naming its own anchor under `NOTHING TO COMPARE`;
      `802 · 798 · 4`, 266s. `MARK_KEYS` → `MARKING_LETTERS` at both use sites — **one failure in the
      whole run**, `802 · 801 · 1`, 265s, at counts **9 and 8 unchanged from the green tree**, which
      is why the named anchor matters: the old floor passed and `unmapped` blamed `GLYPH_OF`. Each
      reverted and confirmed with `git diff` before the next.)*
- [x] Both blocks carry the decision in their comment, in the words the next reader needs rather than
      a reference to this work order. *(`tools/verify-shell.mjs:371-422` is the long form where the
      score grid's counts stood; the marking block states the same decision in its own words in the
      last paragraph of its header, naming its own anchors. Both say what a red line means and that
      there is no number left to move.)*
- [x] `node tools/verify-shell.mjs` passes whole, the check count in `tools/README.md` moved in step
      if a call site was added, and `git diff --stat -- src/` is empty across the whole work order.
      *(`802 checks · 802 passed · 0 failed · 0 skipped`, 21,833 lines, 27.2 lines per check, 263s,
      exit 0. **No call site added** — 805 stands. `git diff --stat -- src/` empty, confirmed after
      each of the three mutations rather than only at the end.)*

**Traps** — **Do not derive the floor from the list it guards.** That is the vacuity the floor exists
for, arriving through the fix. **The retire-a-key mutation must touch both sides**, or it is
WO-2.34's Acceptance line 2 again rather than this work order's line 1 — the point is a tree where
the two sides *agree* and the check still objects. **Revert every mutation before the next and
confirm it with `git diff`**, not by remembering. **Acceptance needs three or more full harness runs
at ~4.5 minutes each**, which is a routing fact before it is an implementation one.

---

## WO-2.37 — the Codex cap silently excludes any work order with a slow acceptance

**Ship** — · **Status** ✅ DONE — 2026-08-16 · **Size** S · **Depends on** nothing — `codex-invoke.mjs` and
`ROUTING.md` both exist today · **Blocks** nothing
**Closes roadmap** *(no box. Tooling, not app — the same call WO-2.14, WO-2.15, WO-2.18, WO-2.19 and
WO-2.20 made.)*

**Not a go-live blocker, and the runner is not broken.** Booked 2026-08-16 out of WO-2.34's dispatch.
`codex-invoke.mjs` works; its probe passed that day (`SMOKE OK`, exit 0). **Do not go looking for a
fault in the runner; there isn't one.** What is missing is anybody being told about a limit that
decides routes.

**Why it exists.** WO-2.34 was rubricked to **Codex** on the merits — spec complete inside the work
order, a byte-level precedent ninety lines up the same file, acceptance proved by mutation rather
than by eye, `src/` out of scope entirely. It was re-routed to Claude on **arithmetic**:
`verify-shell.mjs` was measured at 264s on that tree, its Acceptance needed one clean run plus three
mutation runs, and ~17.6 minutes of that leaves nothing inside `INVOKE_TIMEOUT_MS` — `20 * 60 * 1000`
at `tools/codex-invoke.mjs`, a hard cap — for reading the precedent or writing the check. The route
was decided correctly. **The problem is that it was decided by hand, once, by an orchestrator that
happened to do the multiplication.**

**`ROUTING.md`'s rubric has no input for it.** Every question the rubric asks is about the *work* —
is the spec complete, is there a precedent, is the acceptance mechanical, does it touch design. None
of them asks how long proving it takes. So the cap does not appear in the routing decision at all; it
appears, or fails to appear, depending on whether the person routing thinks of it unprompted. **Two
more work orders that hit this cap were booked the same day** — WO-2.35 and WO-2.36 both need two to
three full harness runs, and both carry the arithmetic in their Traps because there was nowhere else
to put it. Writing the same fact into every future work order by hand is the state this row exists to
end.

**The failure it produces is not a slow run, and this is the sharp end.** `runCodex()` passes
`timeout` to `spawnSync`, which **SIGTERMs the child** when it expires. Anything the run has already
written to the tree stays written. And the work orders this cap excludes are precisely the ones whose
method is *mutate · run · revert* — so the run most likely to be killed is the one holding a
deliberate mutation in `index.html` or `src/` at the moment it dies. **That is not a failed check; it
is a broken app with nobody watching**, discovered whenever somebody next reads a diff. WO-2.34's
brief named this risk in as many words and routed around it. Nothing in the tree names it.

**Deliverables**
- **The constraint written into `ROUTING.md`'s rubric as an input**, in the form the rubric already
  uses — harness runtime × runs the Acceptance demands, against the cap — so it is asked rather than
  remembered.
- **A decision on `INVOKE_TIMEOUT_MS` itself, with its reasoning**: raised, made per-invocation so a
  caller can buy what a work order needs, or deliberately left at twenty minutes with the route
  forced. Any of the three is acceptable. Leaving the number unexamined now that it is known to
  decide routes is not.
- **Something that states the exclusion rather than leaving it to be rediscovered.** A refusal before
  the run starts is worth more than a SIGTERM seventeen minutes in; if that is judged not worth
  building, write why where the orchestrator reads it.
- **The mid-run kill's effect on the tree, stated at `INVOKE_TIMEOUT_MS`.** The constant currently
  reads as a patience setting. It is also the thing that decides whether a half-applied mutation gets
  left behind, and the comment above it should say so.

**Out of scope** — re-routing any work order already dispatched, changing what `verify-shell.mjs`
measures or how long it takes, and the two key-check rows this was booked beside (WO-2.35, WO-2.36).
If the honest answer is that the cap stays and some work orders simply route to Claude forever, that
is a finding to write down, not a failure to fix.

**Acceptance**
- [x] `ROUTING.md`'s rubric asks about the cost of proving the work, not only about the work, and a
      reader routing a mutation-proved work order is led to the multiplication rather than expected
      to invent it. *(A sixth bullet in the Codex column — "all of these" — carrying runtime × runs
      against the cap, then the SIGTERM consequence and WO-2.34/2.35/2.36 worked underneath it, and
      a fourth row in "Which Claude" so a budget refusal lands on Sonnet the way a failed probe
      does. Applied cold to the three siblings it reproduces the routes they got.)*
- [x] The `INVOKE_TIMEOUT_MS` decision is written down with its reasoning, whichever way it went.
      *(Left at twenty minutes, deliberately, in three bullets at the constant: raising it is the
      named trap, the orchestrator's own 600000 ms Bash timeout binds ten minutes earlier anyway, and
      a `--timeout` flag was refused because a caller who can raise the cap can buy the mid-mutation
      SIGTERM. `--budget` spends the same argument the other way.)*
- [x] The comment at `INVOKE_TIMEOUT_MS` says what expiry does to the working tree — SIGTERM, and
      whatever the run had already written stays written. *(`tools/codex-invoke.mjs:48-75`, first
      paragraph, naming the mutate · run · revert case as the one most likely to be killed, and
      pointing at the exit code that kill now reports — 3, never 2.)*
- [x] If a pre-flight refusal was built, it refuses a dispatch whose stated run budget exceeds the
      cap and says so in one line — demonstrated, not described. If it was not built, the reasoning
      is written where the orchestrator reads it. *(Built: `--budget <minutes>`, refusing before the
      install is inspected and before any spawn. `--budget 17.6` → one `REFUSED before dispatch`
      line, exit **2**, no output file created; `--budget 10` passes the gate and stops at the next
      check, which is what keeps the refusal from being unconditional; `--budget 10.1` refuses;
      `--budget soon` and `--probe --budget 4` both refuse as usage errors. Exit 2, never 1 —
      nothing ran, so there is no runner verdict to report.)*
- [x] `node tools/wo-sweep.mjs` is green and `git diff --stat -- src/` is empty — this work order
      touches tooling and prose only. *(`20 checks · 18 passed · 0 failed · 2 to review`, exit 0 —
      both REVIEWs pre-existing and in files this work order never opened. `git diff --stat -- src/`
      printed nothing; `git status --short` names no file under `src/`.)*

**Traps** — **The runner is not the subject.** The probe passed; a work order that ends up
"investigating Codex" has gone somewhere else. **Do not raise the cap to a number that makes the
symptom go away** — four harness runs fit in forty minutes and five do not, and the next slow
acceptance is a bigger number again; the deliverable is that the constraint is *visible*, whatever it
is set to. **A dispatch that times out is not a route that failed**, and the report should not read
like one. **This is the third row booked out of one dispatch** — read WO-2.35 and WO-2.36 first, and
note that both of them are among the work orders this cap would exclude.

---

## WO-2.38 — nothing exercises the anti-vacuity guard, so it can rot behind a green run

**Ship** — · **Status** ✅ DONE — 2026-08-17 · **Size** M · **Depends on** WO-2.36 · **Blocks** nothing
**Closes roadmap** *(no box. Harness, not app — the same call WO-3.12, WO-3.21, WO-3.24, WO-2.34 and
WO-2.36 made.)*

**Not a go-live blocker, and nothing here is a defect today.** Booked 2026-08-16 out of WO-2.36's
verification, which established by construction that the guard works *now*. This row is about the
day after.

**Why it exists.** WO-2.36 replaced six hardcoded floors with a `vacuity` array in each key block:
the anchors asserted found, one by one, by name. It is the right shape and it was proved by mutation.
But **on a green tree every branch of it is dead code.** `vacuity` is empty, so nothing downstream of
`if (!vacuity.length)` is ever evaluated, and no check in `verify-shell.mjs` or `wo-sweep.mjs`
reaches any of the fourteen-odd push sites. The only thing that has ever executed them is a hand
mutation, applied twice by hand on one afternoon and reverted both times.

**That is a guard whose failure mode is silence.** A refactor that renames `panelAt`, an `indexOf`
that starts returning `0` where the code tests `< 0`, a regex tightened in a way that makes one of
the `else if` arms unreachable — none of it turns anything red. The run still prints `802 · 802 · 0`
and the reader still believes both legends are policed. **This is the same class of fault the guard
was built to prevent, one level up:** WO-2.36's whole argument is that empty agrees with everything,
and a guard nobody exercises is a guard that agrees with everything too. The floors it replaced had
the identical weakness and that was not the reason they went.

**The method already exists and should not be re-derived.** WO-2.36's verification did exactly this,
in a scratchpad, and it is the shape to lift: replicate the two `check()` predicates against
**in-memory mutations of the real `index.html` and `src/shell.js`**, never against the tree itself.
It drove eight mutations that way — retire-both-sides, `MARK_KEYS` renamed, modal id renamed,
`scores-key` spans requoted, `handleScoreKey` renamed, one legend row deleted, one key removed from
the binding only, the glyph regex broken on seven of eight rows — and got the right verdict from
every one, plus a duplicated `id="scoresKeys"` and a truncated slice. **Those files are gone** (a
session scratchpad), so the work is to build that properly and commit it, not to recover them.

**Deliverables**
- **The two key blocks' reads factored so they can be driven with supplied text** rather than only
  with what is on disk — the smallest change that makes the predicates callable, not a rewrite.
- **Checks that assert each `vacuity` arm fires on the input that should trip it**, and that a
  correct retirement trips none. The mutations are named above; the set is the regression set.
- **A decision on where these live.** `verify-shell.mjs` is a browser harness and these need no
  browser, which argues for a sibling. Against that: **"Do not write a second harness" is a standing
  rule**, and a second file that drives the same predicates is exactly what it forbids. Resolve it
  explicitly and write the reasoning where the next reader meets it. `wo-gate.mjs --self-check` is
  the in-suite precedent for a tool testing itself. *(WO-2.40 proposes a `--self-check` on
  `codex-invoke.mjs` on that same precedent. Two locally-sensible answers that disagree with each
  other are worth less than one answer given twice, so whichever way this goes, say enough about why
  for the other row to follow it.)*
- **Make that decision before writing a check, because it sets what proving this costs.** Acceptance
  line 1 wants every arm of both arrays shown firing. If an arm can only be reached by a full
  `verify-shell.mjs` run, that is fourteen-odd runs at ~4.4 minutes each; if the arms are drivable in
  process, it is seconds plus the one whole-harness run line 4 asks for. **The design and the run
  budget are one decision**, and the routing arithmetic WO-2.37 put into `ROUTING.md` — harness
  runtime × runs demanded, against the Codex cap — reads whichever answer this bullet gives.
- **The call-site count in `tools/README.md` moved in step**, which this row almost certainly does
  change — unlike WO-2.36, which added none. **The baseline as WO-2.36 left it, 2026-08-16: 802 checks
  passing, 805 `check()` call sites.** `wo-sweep.mjs` asserts that number against the harness (WO-2.19),
  so a count that moves without the ledger moving turns the sweep red.

**Out of scope** — the residue WO-2.36's verification named (a `MARK_KEYS` left declared while the
listener stops testing it reads green, because `markKeys` is read file-wide); that is WO-2.35's
question of which bindings the read can see at all, and it is not made better or worse here. Also out
of scope: merging the two blocks, and any change to what either check concludes on the real tree.

**And out of scope, specifically: the four wrong `:NNN` pointers in `tools/README.md`, which WO-2.39
owns.** This row edits that file for the count and will be reading them on the way past — they miss by
roughly 3,200–3,500 lines and they were already wrong at HEAD before WO-2.36. Fixing them here means
taking a judgment call inside somebody else's commit, and one of the four (`:1869`) has no known
referent at all, which is the reason WO-2.39 is a row rather than a quiet correction. Move the count;
leave the pointers.

**Acceptance**
- [x] Every arm of both `vacuity` arrays is shown firing on an input that should trip it, and the
      failure text names the right anchor. Run, not reasoned. *(All **19** — 8 on the score-grid block,
      11 on the marking block including the `MARK_KEYS` declaration arm outside the `else if` chain.
      One case per arm in the full run, each asserting exactly one arm fired and that its text carries
      the anchor, and printing both: `expected an arm naming `the handleScoreKey() slice is`, got: the
      handleScoreKey() slice is 50 byte(s), too short to be that function`. Mutations are in-memory
      copies only.)*
- [x] A correct retirement — key out of the binding **and** its legend row deleted — trips no arm and
      leaves the check green, driven through the new path rather than by editing the tree. *(Both
      blocks. `X` off the score grid: `9 key(s) bound [Enter ArrowDown ArrowUp ArrowRight ArrowLeft
      Backspace Delete L M] against 7 legend row(s) carrying [↵ ⇥ ↑ ↓ ← → L M ⌫]`, no arm, nothing
      unmapped/missing/stray. `D` off the marking card: `8 key(s) … against 7 legend row(s)` — the 8
      and 7 the retired floor rejected. Each case first asserts the key WAS bound on the real tree, so
      a mutation that removed nothing cannot report a green retirement.)*
- [x] Deleting an arm of either `vacuity` array, or inverting one of its conditions, turns something
      red. **This is the acceptance line that matters**: a self-test that passes whether or not the
      thing it tests exists is this work order's own failure repeated inside itself. *(Both, done and
      run on truncated scratch copies outside the repo's run and deleted afterwards. Arm **deleted**
      (`!glyphs.length`, scores block): 2 red — `NO ARM FIRED, and the guard therefore passed on
      emptiness …` and `18 arm(s) pushed in tools/verify-shell.mjs against 19 case(s) above`. Condition
      **inverted** (`panelAt < 0` → `panelAt >= 0`): **10** red, led by the real score-grid check on an
      untouched tree — `NOTHING TO COMPARE … index.html has no `id="scoresKeys"`` — with the cases
      below reading `A DIFFERENT ARM FIRED`.)*
- [x] `node tools/verify-shell.mjs` passes whole and `git diff --stat -- src/ index.html` is empty
      across the work order. *(`824 checks · 824 passed · 0 failed · 0 skipped`, 22,141 lines, 26.9
      lines per check, 261s, exit 0, run locally on this tree. `git diff --stat -- src/ index.html`
      empty, checked after each mutation as well as at the end — no mutation is ever written to disk.)*
- [x] The check count in `tools/README.md` moved in step with whatever call sites were added. *(805 →
      **808**; `node tools/wo-sweep.mjs` green on it, `808 call site(s) … none holding a second
      `check(``. Three sites, twenty-two executed results — two sites are loops, over 19 cases and over
      2 retirements — so the gap is **808 − 824 = −16**, the largest in the file's history and named in
      the ledger entry. The four wrong `:NNN` pointers were read past and left alone: WO-2.39's.)*

**Traps** — **Do not test the guard by mutating the tree in a committed check.** A check that writes
to `index.html` or `src/` and reverts is one crash away from leaving the app broken, which is the
exact hazard WO-2.37 is booked over; drive supplied text instead. **Do not let the replica drift from
the predicate** — two copies of the same read is the second hand-maintained copy WO-2.36 refused for
counts, and it arrives here as a real temptation. Factoring the predicate so both callers use *one*
copy is the deliverable; a parallel reimplementation that agrees today is not. **The green tree is
not the fixture.** On it the guard is inert, so a run that only reads the real files proves nothing
this row is about.

---

## WO-2.39 — four line references in tools/README.md have been wrong for thousands of lines

**Ship** — · **Status** ✅ DONE — 2026-08-17 · **Size** S · **Depends on** nothing · **Blocks** nothing
**Closes roadmap** *(no box. Documentation, not app.)*

**Not a go-live blocker.** Booked 2026-08-16 out of WO-2.36's verification, which audited the
reference drift in the direction nobody had checked.

**Why it exists.** `tools/README.md` carries `:NNN` pointers into `tools/verify-shell.mjs`, and four
of them do not land. They were **already wrong at HEAD before WO-2.36**, by roughly 3,200–3,500 lines
each, so this is inherited debt rather than any one row's doing:

| Reference | Cited | Actually at |
|---|---|---|
| `else check(` | `:10773` | `:14286` |
| the WO-3.5 fixture guard | `:12532` | `:16304` |
| the `wo38-s1` Ashdown fixture | `:17574` | `:21372` |
| `:1869` | `:1869` | *was unresolved at booking; resolved on dispatch — see "How it came out" below* |

**The right-hand column was re-resolved 2026-08-17, and two of the three had been wrong in a second
way.** WO-2.38 inserted ~297 lines above all three, so every number in it was stale again within a
day of being written — but shifting them by 297 would have preserved an error rather than fixed one.
`:15996` was inside the WO-3.5 fixture's plant block, eleven lines above the `check('the WO-3.5
fixture is real…')` the reference actually names, and `:21064` was the `categories:` line of the
fixture rather than `wo38-s1` Ashdown. Both were close enough to look right and land a reader in the
neighbourhood instead of on the thing. So these three are resolved **to the named referent**, freshly
grepped, which is this row's own trap applied to the table that exists to hold the right numbers.
`else check(` is unambiguous — there is exactly one in the file.

**A fifth pointer, in a different file, added to this row 2026-08-17 — the heading still says four
because four is the count of `tools/README.md` pointers, and this one is in the harness.** WO-2.38's
implementer found it on the way past and left it alone, which was the right call, since guessing was
the only alternative. `tools/verify-shell.mjs:595` (block B) says *"`markKeys` is read FILE-WIDE out
of src/shell.js (`:611`)"*, and nothing at `:611` in either file is that read:

| Reference | Cited | Actually at |
|---|---|---|
| block B's `markKeys` read | `src/shell.js:611` | *unresolved — `MARK_KEYS` is at `src/shell.js:1617`, and `src/shell.js:611` is prose inside an unrelated function. **Stayed unresolved, and was worse than this — see "How it came out" below.*** |

Read the other way — as the harness's own line — it is no better: that read was at
`tools/verify-shell.mjs:623` before WO-2.38 and is at `:647` now, so whichever was meant had already
rotted. **This is the same judgment `:1869` needs, in a second file**, which is why it belongs to this
row rather than to a quiet fix inside somebody else's commit. It is also the sharper argument for the
sweep question below: this one sits in a comment whose whole subject is that a mitigation cited for a
case it does not cover is worse than none.

**Why it is worth a row rather than a quiet fix.** The suite keeps taking the same wound: WO-2.35 had
to re-point two cross-references after its own insertions moved them, WO-2.36 re-pointed six more,
and **WO-2.36's entire thesis is that a comment pointing at the wrong line is a defect** — while the
row itself added 145 lines to this file's drift without touching it. A pointer that is off by three
thousand lines does not read as stale; it reads as a pointer, and the reader who follows it lands in
unrelated code and concludes they have misunderstood the document. That is worse than no pointer.

**The fourth one is the interesting one.** `:1869` has no obvious referent, which means the honest
deliverable may be "this pointed at something that no longer exists, and here is what it should say
instead" rather than a corrected number. *(That prediction was wrong, and the row was right to be
interested in the wrong pointer for the wrong reason — see "How it came out".)*

**Deliverables**
- **The four references corrected**, or replaced with something that does not rot where no correct
  number exists.
- **A decision on whether this should be swept mechanically.** `wo-sweep.mjs` already asserts one
  cross-file number (the `check()` call-site count against `tools/README.md`), so the precedent for
  a standing check exists. A sweep that resolves `tools/README.md`'s `:NNN` claims against the file
  they point into would end this class of drift rather than paying it down once. **Either answer is
  acceptable** — build it, or write down why the hand-maintained version is the right cost — but the
  question gets answered rather than left.
- **A note on anchoring by text instead of by line**, which is what several comments in
  `verify-shell.mjs` already do and what makes them survive insertion.

**Out of scope** — the `:NNN` references *inside* `tools/verify-shell.mjs` and inside `TESTING.md`,
which WO-2.36's verification checked and found landing correctly — **except block B's `markKeys`
pointer named above**, carved in by name because that audit missed it, and by name rather than by
reopening the whole set. Re-auditing the rest is not this row. Also out of scope: renumbering or
restructuring `tools/README.md`.

**Acceptance**
- [x] Each of the four references resolves to what it claims, or says something that cannot go stale,
      with the reasoning recorded for any that could not be resolved.
- [x] The fifth reference — block B's `markKeys` pointer in `tools/verify-shell.mjs` — is corrected or
      replaced with something that cannot rot. An honest "this cannot be established, and here is what
      the comment should say instead" closes this line; a plausible number nobody resolved does not.
- [x] A spot-check of at least six other `:NNN` references in `tools/README.md` is reported —
      whether they land or not — so the size of the remaining debt is known rather than assumed.
- [x] The sweep question is answered in writing, and if a check was built it is demonstrated failing
      on a deliberately wrong reference before it is demonstrated passing.
- [x] `node tools/wo-sweep.mjs` green, `git diff --stat -- src/` empty.

**Traps** — **Line numbers move while you work.** Fix the references last, after every insertion this
row makes is final, and re-resolve each one immediately before reporting rather than trusting a
number read earlier in the session. **Do not fix these by deleting the pointers**; the pointer is
carrying real information and a reader wants it. **`:1869` may not have an answer** — an honest "this
referred to X, which is gone" beats a plausible number nobody verified.

**How it came out — 2026-08-17, written after the dispatch closed.** *Everything above is the record of
what was believed at booking and is left standing. Two of its claims did not survive the work, in
opposite directions.*

*`:1869` **was** resolvable. It named the WO-1.15 block's banner —* `Eight checks, and the fixture is
the whole argument` *— confirmed three ways, including `.claude/dispatch/WO-1.18-result.md`, which
records both the one-word edit the README sentence describes and the fact that the banner sat at
`:1869` when that was written. So it was correct at birth and had fallen 920 lines behind, not 3,200,
and it died the ordinary way rather than pointing at something gone.*

*Block B's `markKeys` pointer was the unrecoverable one, and worse than the table above knew: it was
wrong **on the day it was typed**, under every reading, proved from `392a80d`, the commit that wrote
the sentence — `MARK_KEYS` has never moved from `src/shell.js:1617`, and `tools/verify-shell.mjs:611`
at that commit was* `guardAnchor`*, **the listener-slice read the sentence exists to contrast itself
against.** That closed its Acceptance line by the honest route the line allows: no number was adopted.*

*All five references were answered with text anchors rather than corrected numbers, including the three
that had a clean numeric answer — the reasoning is in `plans/verification-tooling.md` § "The `:NNN`
pointers into the harness are anchored by text, not swept" and in `tools/README.md` § 11. **The sweep
was refused** in writing; no check was built, so the demonstrate-failing-first clause did not apply,
and the result file says so rather than leaving it implied. The spot-check ran to twelve references
rather than six.*

---

## WO-2.40 — the codex-invoke gates have never been exercised by anything but a hand

**Ship** — · **Status** ✅ DONE — 2026-08-17 · **Size** S · **Depends on** WO-2.37 · **Blocks** nothing
**Closes roadmap** *(no box. Dispatch tooling, not app — the same call WO-2.20 and WO-2.37 made.)*

**Not a go-live blocker, and nothing here is a defect today.** Booked 2026-08-16 out of WO-2.37's
dispatch, where the implementer and the verifier proposed it independently and neither built it.
Both gates below were driven by hand on the day they shipped and both behaved. This row is about the
day after.

**Why it exists.** WO-2.37 added two caller-side gates to `tools/codex-invoke.mjs`, and **the whole
value of each one is behaviour nobody sees on a normal run**:

- `refuseIfBudgetDoesNotFit()`, called from `runInvoke()` before anything is spawned. If that call is
  deleted, or moved below the spawn, or the comparison is inverted, every dispatch in this project
  still passes and the next work order with a slow Acceptance is SIGTERMed mid-mutation exactly as
  before.
- The **started-then-killed** split in `runInvoke()` — `result.error && result.signal` → exit 3. If
  that regresses, a killed dispatch goes back to reporting exit 2, whose documented invariant is that
  the working tree is untouched. **That is not hypothetical: it is the WO-3.15 scar**, 2026-08-14,
  where Codex wrote all seven of its files, was killed at the cap, and the script reported "could not
  be run" over 206 insertions sitting in the tree.

**The only thing that has ever executed either path is a hand.** WO-2.37's demonstrations ran in a
scratchpad throwaway repo with `INVOKE_TIMEOUT_MS` and `PROBE_TIMEOUT_MS` **temporarily edited in the
real file** and restored afterwards — mutate · run · revert, on the one file whose own comment warns
what an interrupted mutation costs. The evidence was correct and it is gone, and repeating it costs
the next reader the same afternoon. **This is WO-2.38's argument one file over:** a gate nobody
exercises agrees with everything.

**The mechanism is already measured and should not be re-derived.** WO-2.37's correction round
established the discriminator by running it — `TIMEOUT` gives `status null · signal SIGTERM · error
ETIMEDOUT`, `ENOENT` gives `status null · signal null`, a `maxBuffer` overrun gives `signal SIGTERM ·
error ENOBUFS` — and established that a sleeping `process.execPath` reproduces the timeout case
exactly. That is the stand-in child; what is missing is a seam to hand it in.

**Deliverables**
- **A `--self-check` on `codex-invoke.mjs`**, on `wo-gate.mjs --self-check`'s precedent: a tool that
  proves its own gates still bite. **This is not the "second harness" question WO-2.38 has to
  answer** — the checks live in the file they check, which is the shape this suite already blesses.
- **A seam for the command and the timeouts**, so the paths can be driven without editing the
  constants. The smallest change that makes them callable, not a rewrite of `runInvoke()`.
- **Every caller-side gate driven by its exit code**, with no real Codex process spawned: both
  `--budget` boundaries, the non-numeric budget, `--probe --budget`, the missing `--brief`/`--out`,
  the missing brief file, the unrecognized flag, and the started-then-killed branch against the
  stand-in child.
- **A decision, either way, on the two adjacent findings WO-2.37's verifier named and explicitly did
  not call defects.** (a) An **externally** killed child — `signal` set, `error` unset — falls past
  the exit-3 branch and is reported as exit **1**, the runner-verdict code, for a kill that produced
  no verdict. (b) `mkdirSync(dirname(outPath))` runs ahead of the `codex-resources` check, so a later
  exit 2 can leave an empty output directory behind after a run that never started. Each is a line of
  code if it is wrong and a written sentence if it is right.
  *(2026-08-17, on landing: **(b) as written here has the order backwards** and the sentence above is
  left standing only so this note has something to correct. At `HEAD` that `mkdirSync` was already
  below both the brief check and the `codex-resources` check, confirmed against the pre-dispatch file
  by the implementer and again by the verifier — so neither refusal it worried about can leave a
  directory behind. What survives is narrower: `runCodexWithFallback()` can still return `{ infra }`
  after that line. A finding inherited from another row's verifier was booked here without the file
  being re-read, which is the cheap step that would have caught it.)*
- **A decision on who runs this and when** — `wo-sweep.mjs`, the orchestrator's step 2b beside the
  probe, or by hand at the next change to the file. Any answer, written down.

**Out of scope** — the runner itself (`--probe`'s real spawn is not the subject; WO-2.37's Traps
already say so), raising `INVOKE_TIMEOUT_MS`, and the orchestrator's outer 600000 ms Bash timeout —
which is the constraint that actually binds first and is a work order of its own if anyone wants it
pursued. Re-verifying WO-2.37's five Acceptance lines is not this row either; they passed.

**Acceptance**
- [x] Every caller-side refusal in `codex-invoke.mjs` is driven and asserted on **both** its exit code
      and a distinguishing phrase of its message, in one run, with no Codex process spawned.
      *(`--self-check`, the `runCases()` table under `// ---- self-check` in `tools/codex-invoke.mjs`
      — anchored by its own words rather than by a line number, WO-2.39's call. 17 cases, 2.3s,
      `PASS | 17 of 17`. The eleven
      caller-side ones: no args, `--brief` alone, `--out` alone, an unrecognized flag, `--probe
      --budget`, a non-numeric budget, a zero budget, both boundaries, and `codex-resources` missing in
      both modes. No spawn is possible: a four-variable seam replaces the command, so
      `runCodexWithFallback()` never looks up `codex` or `CODEX_FALLBACK`, and a subject that does not
      read that seam is refused rather than driven.)*
- [x] The started-then-killed branch reports exit **3** against a stand-in child, and a never-started
      child still reports exit **2**, in that same run. The two cases are distinguished by `signal`,
      not by the error code's name.
      *(Three cases in the same run: a sleeping `process.execPath` killed at a seamed cap → 3, a 25 MB
      writer overrunning the 16 MB `maxBuffer` → 3, and a command that does not exist → 2. The second
      is what makes the `signal` claim non-vacuous — a copy keyed on `error.code === 'ETIMEDOUT'`
      passes the first and reports the overrun as 2, shown as mutant M5.)*
- [x] Nothing the check writes reaches `tools/`, `src/` or `index.html` — no constant is mutated and
      restored, at any point, by anything committed. **This is the acceptance line with a scar behind
      it:** the hazard WO-2.37 exists to name is a mutation left in the tree by a run that died.
      *(Every path goes through `assertOutsideRepo()`, including the sandbox itself; no `--dry-run`
      escape. Shown firing, not assumed — `TMP` pointed at a directory in the tree throws and writes
      nothing, and the first cut of that guard did NOT fire, because it compared paths case-sensitively
      against a `c:` / `C:` drive letter. `git status --short` after ~30 runs of the check and 11
      `--against` runs names only the four files edited by hand.)*
- [x] Deleting any one of those gates, or inverting its condition, turns the check red — shown, not
      argued. A self-check that passes whether or not the thing it checks exists is this row's own
      failure repeated inside itself.
      *(`--against <path>`, wo-gate.mjs's mechanism, so no mutation ever entered `tools/`: ten mutants
      in a scratchpad copy, each red on the case aimed at it and nothing else, plus the pre-WO-2.37
      file (`5839bc3`) stopping at the precondition. Tabulated in `tools/README.md`.)*
- [x] The two adjacent findings above are answered in writing, and anything fixed in answering them is
      covered by the run.
      *(Both answered as written sentences at the point of the decision, neither as a line of code, so
      no exit code moved. (a) at the `if (result.error && result.signal)` branch — `signal` set with
      `error` unset is not producible on win32: measured, `taskkill /F` and a self-sent SIGTERM both
      give `status 1 · signal null · error undefined`, so widening the branch buys nothing drivable and
      the real Windows shape is not separable from codex exiting 1. (b) at the
      `mkdirSync(dirname(outPath), { recursive: true })` call — the finding has the order backwards,
      that call already runs below the `codex-resources` check; what survives is the `{ infra }`
      refusal, left alone because `recursive: true` writes nothing over an existing directory, git does
      not track an empty one, and moving it means restructuring `runCodexWithFallback()`. The
      surviving ordering claim IS covered: the boundary-that-does-not-fit case asserts the output
      directory was never created, which is what turns mutant M2 red.)*
- [x] `node tools/wo-sweep.mjs` is green and `git diff --stat -- src/` is empty.
      *(`20 checks · 18 passed · 0 failed · 2 to review`, exit 0 — the two REVIEWs are the standing
      pair, in files this row never opened. `git diff --stat -- src/` printed nothing; no app file was
      touched, so `verify-shell.mjs` was not run.)*

**Traps** — **Do not spawn Codex to test the plumbing.** Every gate here is reachable without it, and
a check that needs the runner installed is a check that goes yellow on a machine where the runner is
the thing being routed around. **Do not test by editing the constants**, which is precisely what the
hand demonstration had to do and precisely what a committed check must not. **A child that never
started and a child that was started and killed are the two cases under test** — a fixture that
cannot tell them apart cannot express the failure, which is this file's oldest lesson (§ Fixture
assumptions in `plans/dispatch-retro.md`). **The exit codes are read by two agent files and by
`tools/README.md`**; if a decision here changes one, it changes all of them in the same sitting.
*(2026-08-17, on landing: **there is one agent file, not two.** `grep -rln codex-invoke .claude/agents/`
finds only `work-order-orchestrator.md`, and `AGENTS.md` names neither this script nor any of its exit
codes — so the readers are that file and `tools/README.md`. The brief widened this to three readers and
both agents refuted it independently. The rule is unharmed: no exit code moved, so nothing had to
propagate anywhere. But a propagation rule that overstates its own reach teaches its reader to spot-check
it, and the next row to change an exit code should re-run that grep rather than trust this count.)*

---

## WO-2.41 — the WO-3.15 mislabel lives only in a status file that says to delete it

**Ship** — · **Status** ✅ DONE — 2026-08-17 · **Size** XS · **Depends on** WO-2.37 · **Blocks** nothing
**Closes roadmap** *(no box. Documentation, not app — the same call WO-2.39 made.)*

**Not a go-live blocker, and the fault it records is already fixed.** Booked 2026-08-16 out of
WO-2.37's dispatch, which fixed it. This row is about where the account of it lives.

**Why it exists.** `plans/dispatch-retro.md` is where this project keeps the scar that produced a
rule — `CLAUDE.md` says so in as many words. The 2026-08-14 kill is not in it. The only account is
`.claude/dispatch/WO-3.15-status.md`, **whose own third line instructs the reader to delete the file
once the result file exists** — and the result file has existed since that afternoon. So the one
record of the worst dispatch failure mode this pipeline has is sitting in a file marked for deletion,
and the entry ends *"Proposed follow-up, not fixed here."*

**And § Codex now says two thirds of a scheme.** Its closing paragraph reads *"exit 1 is a runner
verdict, exit 2 is a harness bug"* — true when it was written, and WO-2.37 added exit 3 and re-scoped
exit 2 from *"a harness bug"* to *"never started"*. WO-2.37's implementer left the sentence alone
deliberately and said so on the record: it sits inside a past-tense narrative that ends *"Verified
2026-08-06"*, and editing a dated retro entry to describe today is its own kind of wrong. **That call
is the question this row settles rather than inherits.**

**Deliverables**
- **A § Codex entry for 2026-08-14** — what the kill actually did (seven files written, the run killed
  at the cap, exit 2 reported over 206 insertions), what it cost, and what the same event reports now.
  Written the way this file writes: the scar first, the rule it produced second.
- **A decision on the stale sentence.** Corrected in place, given a dated parenthetical, or left as
  history with the current scheme stated in the new entry and a pointer between them. Any of the three
  is acceptable; two accounts of the exit codes with nothing joining them is not.
- **The status file's instruction honoured or explicitly overridden**, once its content has a home.

**Out of scope** — any change to `tools/codex-invoke.mjs`, and any re-litigation of the exit-code
scheme itself. This row moves an account and settles a sentence; it decides nothing about the codes.
Also out of scope: the other dispatch status files in `.claude/dispatch/`, whatever their own first
lines say.

**Acceptance**
- [x] `plans/dispatch-retro.md` § Codex carries the 2026-08-14 kill, with the numbers, and a reader
      arriving at it learns what exit 3 is for without opening another file. *(New `###` subsection at
      `plans/dispatch-retro.md:245`, after the WO-2.4 one and last in § Codex, in date order. Carries
      the seven files written 19:18–19:23, the result file at 19:23:50, the SIGTERM at the
      twenty-minute cap at 19:33, `spawnSync codex ETIMEDOUT` reported as "could not be run", exit 2
      over 206 insertions, and the day's cost — 757/757 locally at 251s, two FAILs, stopped and the
      user brought in. Its fourth paragraph states exit 3 in full, plus exit 2's re-scope and that 0
      and 1 did not move, so nothing has to be opened to read it.)*
- [x] No sentence in that file describes the exit codes in a way that is false today, or if one is
      kept as history it is dated and points at the current account. *(One sentence was stale — `:175`,
      "exit 1 is a runner verdict, exit 2 is a harness bug". **Kept as history**, the third of the
      three treatments: a dated parenthetical now follows it saying it is the scheme as it stood
      2026-08-06, naming the re-scope and exit 3, and pointing at § WO-3.15 below. Corrected in place
      was refused because the paragraph is an account of what shipped that week and it sits above
      "Verified 2026-08-06". `grep -n exit plans/dispatch-retro.md` finds no other exit-code claim
      that has gone false: `:185-187`'s three exit-2 paths — missing argument, missing brief file,
      unrecognized flag — are all still `fail(2)` at `codex-invoke.mjs:272,280,198`.)*
- [x] `.claude/dispatch/WO-3.15-status.md` is either deleted on its own instruction or carries a line
      saying why it is being kept. *(Deleted, `git rm`, once its content had a home — the instruction
      is its own third line and the result file has existed since 19:23:50 on 2026-08-14. Keeping it
      would also have left a line reading "WO-3.15 stays 🤖 CLAIMED … working tree uncommitted" in the
      tree, false since that row went ✅ DONE. The retro entry names the file, says it was deleted,
      and gives `git show c279498:.claude/dispatch/WO-3.15-status.md` — the only commit it appeared
      in — so WO-2.37's `:20-25` pointers still resolve.)*
- [x] `node tools/wo-gate.mjs --audit` is `PASS` and `git diff --stat -- src/` is empty. *(`PASS |
      every fragment matches exactly one roadmap box …`, exit 0, every phase file `ok`. `git diff
      --stat -- src/` printed nothing. `node tools/wo-sweep.mjs`: `20 checks · 18 passed · 0 failed ·
      2 to review`, exit 0 — both REVIEWs pre-existing, in files this row never opened.
      `verify-shell.mjs` not run: prose only, and the empty `src/` diffstat is the evidence.)*

**Traps** — **Do not rewrite the history to be about the fix.** The entry's value is what the failure
looked like from the inside on the day, which is why the status file's own wording is the best source
in the repository. **Do not quietly delete the "Verified 2026-08-06" narrative** — it is the record of
four probes and a fix, and it is still true about what it describes. **The retro is not a changelog:**
if the entry starts listing what WO-2.37 built, it has gone somewhere else.

---

## WO-2.42 — waitForPassAlert() waits on a flag its callers do not assert, so a correct app can go red

**Ship** — · **Status** ✅ DONE — 2026-08-17 · **Size** S · **Depends on** nothing · **Blocks** nothing
**Closes roadmap** *(no box. Harness, not app.)*

**Not a go-live blocker, and the app is not defective.** Booked 2026-08-17 out of WO-2.39's
verification, which caught the failure in passing and then diagnosed it from source rather than
writing it off.

**Why it exists.** `verify-shell.mjs` ran three times on WO-2.39's unchanged tree: 824/824, then
**823/824**, then 824/824. The red was *"and the clock still reaches that student five minutes later,
because the class it belongs to is still the one that is open"*. WO-2.39 changed documentation and two
block comments; `git diff --stat -- src/` was empty. So this is the harness, not a regression — but
**"probably flaky" is the verdict this project does not accept**, and the cause is now known.

**The seam.** `waitForPassAlert()` polls for up to six seconds and its exit condition reads **one**
thing: `(…openPasses.filter(…)[0] || {}).alerted !== 1`. Its three callers assert **two** — the flag
*and* the text of the live region, via `said`. `said` is re-read on every tick, but only ever
*before* the re-test, so on the iteration where the flag flips to 1 the function returns the
announcement as it stood at that instant and never looks again. The app writes the flag and the
announcement in that order, so there is a window in which the helper's exit condition is satisfied and
the thing the caller checks is not yet true. **Nothing is wrong with the app; the wait is waiting on
the wrong event.**

**The failure signature says so, which is what makes this diagnosable rather than a guess.**
`TESTING.md:3486` records what this check prints on the unfixed build it was written for — *"the open
class is `c_2b2z71075k`, the pass belongs to `c_b1` and records `alerted = undefined`"*: wrong room, no
alert. The red run printed *"the open class is `c_b1`, the pass belongs to `c_b1` and records
`alerted = 1`"* — **right room, alert fired, announcement unsampled.** A real defect and this flake
print differently, and only one of them has ever been seen on a green tree.

**Why it is worth a row.** This is the failure mode that costs the most and shows the least: a check
that reddens perhaps one run in three teaches its readers to re-run rather than to read, and the next
genuine regression in that block arrives already discounted. `tools/README.md` trap 5 is this exact
subject — *"a fixed sleep before a measurement is a race, and it hides defects rather than only
causing flakes"* — and its own lesson is that the flaky-looking check is worth investigating.

**Deliverables**
- **`waitForPassAlert()` exits on the condition its callers assert**, which means folding the
  announcement into the loop's test rather than sampling it after. Three call sites share it
  (`:11118`, `:11187`, `:12895` on the tree that booked this — grep `waitForPassAlert`, the numbers
  will have moved), and all three must stay green.
- **A note at the helper** saying what it waits for and why the flag alone is not it, so the next
  person to add a fourth caller does not re-open this.
- **An answer on the sibling helpers**: whether any other wait in the file exits on a proxy for the
  thing its callers check. Reported either way — a sentence naming that this one is alone is a
  deliverable, an unasked question is not.

**Out of scope** — anything under `src/`. The app's write order is correct and this row does not
change it. Also out of scope: the 41-minute clock check at what was `:11269`, and any widening into
WO-2.30's hall-pass block beyond the three call sites.

**Acceptance**
- [x] `waitForPassAlert()`'s exit condition includes the announcement its callers test, and no fixed
      sleep was added anywhere in the change.
- [x] **`node tools/verify-shell.mjs` green on three consecutive runs**, quoted with their summary
      lines. Three because one green run is what the unfixed helper already produces two times in
      three; the count is the evidence here.
- [x] The check is demonstrated **still able to go red** for the reason it exists — the defect
      `TESTING.md:3486` records — rather than made green by waiting longer.
- [x] The sibling-helper question is answered in writing.
- [x] `node tools/wo-sweep.mjs` green, `git diff --stat -- src/` empty.

**Traps** — **A longer timeout is not the fix and neither is a sleep**; both make the race less likely
and leave it in, which is trap 5's whole point. **Do not weaken the check to match the helper** — the
callers assert the announcement because the announcement is what the teacher gets, and dropping it
would close this row by deleting its subject. **Three runs, not one**, and if one of the three is red
the row is not done however plausible the excuse.

**How it came out — 2026-08-17.** *The diagnosis above survived contact: the seam is real and it is
exactly where the work order says. What it did not name is the mechanism, and the mechanism is what
makes this a race rather than an ordering nobody can observe —* `announce()` *in `src/live-region.js`
**defers its `textContent` write by 30ms** (`setTimeout`, so that a repeated message reaches assistive
tech as a change), while `paintPassElapsed()` marks the record synchronously. The two writes are in
different tasks, which is the only reason a poll between them can see one and not the other. That is
written at the helper.*

*The fix is a conjunction, not a clock: the loop exits when the flag reads 1* **and** *the caller's own
pattern matches the live region, on the same pair of samples — and that pair is what the caller is
handed. The pattern is now one shared `PASS_ALERT_SAID` const, passed in by each of the three call
sites and tested by each of their three checks, so what the helper waits for and what the checks assert
cannot drift apart. The cap stays at 24 × 250ms; no sleep was added; no assertion was weakened. Three
consecutive runs:* **824 · 824 passed · 0 failed · 0 skipped** *at 253s each.*

*The red demonstration used the defect `TESTING.md:3486` records —* `archiveClass()`'s *open-pass
refusal removed (`const out = 0`) — and printed the WO-2.30 signature rather than the flake's:* **the
open class is `c_4f2i6a6k5z`, the pass belongs to `c_b1`, `alerted = undefined`, announcement still the
sentinel** *(`824 · 822 passed · 2 failed`, exit 1). `src/classes.js` was restored byte-identically —
md5 `8506f8915eb7725b67b2e8593856ef89` before the mutation and again after the revert, which is this
row's proof and needs nothing else. The* `df7b2e98…` *recorded in `TESTING.md`'s WO-2.30 entry matches
no blob of that file at any commit in its history: nothing has touched `src/classes.js` since*
`aa10ec2` *— WO-2.30's own commit — where it already hashed* `8506f891…`*, all eight historical blobs
hash to something else, and line endings do not account for it (`core.autocrlf=false`; the CRLF variant
is* `1be194fd…`*).* **WO-2.30's proof-of-revert is therefore unverifiable, and I cannot account for the
hash it records.** *No second explanation is offered, because none is known; the WO-2.30 entry is left
as written, its discrepancy being pre-existing and not this row's to rewrite. (Corrected 2026-08-17 in
this row's correction round — the first version of this sentence said the file had moved on since,
which is false.)*

*The sibling question is answered in the result file and in `TESTING.md` below:* **no other named
helper waits on a proxy — but one inline poll does, and the first answer missed it.** *Every other
named wait in `tools/verify-shell.mjs` either exits on the thing its check reads, or is handed the
caller's own condition, or waits on a state written in a single synchronous task where no in-between is
observable. What the audit turned up is three readings taken behind a wait that does not assert them,
all three inside this row's* **Out of scope** *line and so left alone. The closest analogue to the bug
just fixed is* `said41`*: the interval-tick poll at `:11335` exits on the elapsed figure changing —
right for the check directly beneath it at `:11341`, but the check at `:11357` rides the same loop to
read `said41` and then asserts `alerted === 2` and the 41-minute sentence, which is the same two-task
pair. The other two are fixed 250ms sleeps between `wakeUp()` and a `heard()` reading in the five- and
ten-minute threshold checks (`:11532`/`:11535` and `:11551`/`:11554`) — not proxy waits, but trap 5's
own shape against the same 30ms deferred write.* **All three are booked as WO-2.46**, *written the same
day this row closed out. (The first version of this sentence said they were booked when nothing had
been; that is the correction, and the row is now the thing it claimed.)*

---

## WO-2.43 — three more pointers in tools/README.md miss by little enough to be believed

**Ship** — · **Status** ✅ DONE — 2026-08-17 · **Size** XS · **Depends on** nothing · **Blocks** nothing
**Closes roadmap** *(no box. Documentation, not app — the same call WO-2.39 and WO-2.41 made.)*

**Not a go-live blocker.** Booked 2026-08-17 out of WO-2.39's spot-check, which measured the remaining
debt rather than assuming it. **These three are the part of that measurement worth acting on**; the
rest is either historical by its own admission or scoped as a record of a reading, and WO-2.39's note
in § 11 says which is which.

**Why it exists.** WO-2.39's four references missed by thousands of lines, which is at least a *loud*
kind of wrong — a reader who lands eight hundred lines from anything relevant knows something is
broken. These three miss by 9, 10 and 47, into short files, and land on real code:

| At | Cites | Lands on | What the sentence is about |
|---|---|---|---|
| `tools/README.md:1608` | `src/grade-engine.js:35-36` | the tail of a comment and `numberOrZero()` | the `classId`/`termId` filters, at `:44-45` |
| `tools/README.md:1611` | `src/grade-engine.js:41-42` | `assignmentsFor()`'s signature | `scoreCell()`'s `studentId` lookup, at `:51-52` |
| `tools/README.md:1767` | `tools/README.md:783` | *"…made almost none. Three things about it are worth knowing."* | the call-site sentence, at `:830` |

*(2026-08-17, hours after booking: **every number in the table above is now wrong by exactly +43, and
this row's own subject is why.** WO-2.40 landed 45 insertions and 2 deletions at `tools/README.md:116`
the same afternoon, so the three references are at `:1651`, `:1654` and `:1810`, and the Traps' `:830`
target is at `:873`. The table is left as measured against `adb4fe6~1` rather than corrected, because
correcting it would make this note the third wrong number in a row about wrong numbers — **find all
three by text, not by line**: `grep -n "grade-engine.js:35-36" tools/README.md` for the first, the
`scoreCell()` sentence four lines below it for the second, `grep -n 'README.md:783' tools/README.md`
for the third, and `grep -n "made almost none" tools/README.md` for the target it should have named.
**Re-measure before dispatching, and expect WO-2.44 to shift them again** — its prose lands near
`tools/README.md:64`, above all three, which is why it goes first. One thing this shift makes sharper
than the row could: the `:783` self-reference was **correct as a number** the day it was typed, and a
hardcoded number in prose does not move with the text, so it now misses by 43 the sentence it was only
ever landing on by accident. A pointer that is right today and silently wrong tomorrow is the whole
case for the text anchor, made by this row's own file while the row sat unstarted.)*

**`:1611` is the one to look at.** `assignmentsFor()` is named in the same paragraph as `scoreCell()`,
so the pointer lands the reader on the *other* function the sentence mentions — plausible, adjacent,
and wrong, which is the shape that does not get caught. A three-thousand-line miss is reported by the
reader; a ten-line miss into a neighbouring function is absorbed as *"I must have misread this."*

**The third is free.** A file citing its own line number is the one case where the text anchor costs
nothing: the sentence it means is **already quoted verbatim by `wo-sweep.mjs` § 11**, so the anchor is
a string a standing check is already maintaining.

**Deliverables**
- **All three re-anchored to the target's own text**, in WO-2.39's idiom: a single-hit grep, plus a
  dated note of the number it used to be. Not corrected numbers — `src/grade-engine.js` is 270 lines
  and will move again, and WO-2.39's § 11 paragraph is the standing rule now.
- **Nothing else in the file re-audited.** WO-2.39 already reported all twelve; this row acts on three
  and leaves the nine WO-2.19-tree numbers alone, which its own note explains.

**Out of scope** — the nine numbers at `tools/README.md:1454` and `:1461-62`, which are a measurement
of the WO-2.19 tree and correct as history; the quoted failure text at `:1392`, which is a record of a
reading; the self-declaring reference at `:1252`. **All four categories are already documented as
staying numbers** — re-pointing any of them is undoing WO-2.39, not extending it. Also out of scope:
`:NNN` references in `src/` and in `TESTING.md`.

**Acceptance**
- [x] All three references name their referent in the target file's own words, each a single-hit grep,
      re-resolved **after** the last edit this row makes.
- [x] The old numbers survive as dated notes; no pointer was deleted.
- [x] Nothing in the four out-of-scope categories changed — say so, with the diff as the evidence.
- [x] `node tools/wo-sweep.mjs` green (§ 11's `tools/README.md:830` assertion included), and
      `git diff --stat -- src/` empty.

**Traps** — **Line numbers move while you work**, and this row's own edits to `tools/README.md` move
the self-reference: resolve `:830` last. **Do not "fix" the nine historical numbers**, however wrong
they look — WO-2.39 recorded the temptation and refused it, and the paragraph above them already says
they measure another tree. **`src/grade-engine.js` is app code and stays untouched**; the fix is in the
prose that points at it.

*(**Ticked 2026-08-17. Two things came out other than as written, and both are about the third
reference.** First, **this row's own `+43` note sent the dispatch at the wrong sentence.** The brief
took `:847` from the row's `grep -n "made almost none"` measurement — but that sentence is where the
broken pointer **lands**, not what it should name; the target is the `check()`-count sentence, at
`:894` when the implementer resolved it. The implementer caught the discrepancy and the verifier
settled it from history rather than from either agent's reading: `git show a942526` shows the pointer
born at WO-3.21 naming that sentence while it sat at `:783`. **The row's table was right the whole
time; only the note added to help was wrong** — which is the row's own thesis arriving one level up, a
measurement recorded as a number and then read as a pointer. Second, **the obvious way to write a
same-file anchor would have failed two Acceptance lines at once**, and no earlier row had needed one.
Quoting § 11's pattern literally makes the anchor match § 11's own regex, so the sweep sees the count
stated twice and goes red — tested on a scratchpad copy at verification rather than argued. The anchor
that landed is a transliteration, and because that is now the only thing keeping the sweep green, the
reason was moved out of the dispatch record and into the sentence itself.)*

---

## WO-2.44 — wo-gate's repo-write guard is case-blind to the one thing it guards

**Ship** — · **Status** ✅ DONE — 2026-08-17 · **Size** XS · **Depends on** WO-2.40 · **Blocks** nothing
**Closes roadmap** *(no box. Dispatch tooling, not app — the same call WO-2.20, WO-2.37 and WO-2.40 made.)*

**Not a go-live blocker, and it has never fired.** Booked 2026-08-17 out of WO-2.40's dispatch, where
the implementer hit the identical bug in the guard it was writing, fixed it there, and both agents
flagged this copy independently rather than reaching into another file. **The fix is already written**;
this row is the carry.

**Why it exists.** `tools/wo-gate.mjs:1517-1523` and the pre-WO-2.40 `codex-invoke.mjs` had the same
three lines, because both derive `REPO` the same way — `path.resolve(dirname(fileURLToPath(
import.meta.url)), '..')` at `wo-gate.mjs:52`, which on win32 yields a **lowercase** drive letter,
`c:\dev\planbook`. `os.tmpdir()` through `realpathSync` yields `C:\`. So when the sandbox lands inside
the repository, `"C:\dev\planbook\…".startsWith("c:\dev\planbook\")` is `false`, and **a guard whose
only job is refusing paths inside the repository reports that a path inside the repository is outside
it.** WO-2.40 measured this rather than reasoning about it: its first cut ran all seventeen cases
happily inside `C:\dev\planbook\.guard-probe\…` and exited 0.

*(**Amended at the tick, 2026-08-17 — the sentence above is wrong about which spelling win32 gives you,
and the correction makes this row's premise stronger rather than weaker.** `import.meta.url` does not
yield a lowercase drive letter; it yields **whatever case launched node**, and `REPO` was observed
answering both `c:\dev\planbook` and `C:\dev\planbook` on this machine within one sitting during the
dispatch. So the pre-fix guard was never dependably broken — it was **correct by coincidence of
invocation**, which is the worse failure of the two, because it means a run of the unfixed script can
refuse correctly and be indistinguishable from a fixed one. The verifier's own first unfixed run did
exactly that: a true negative that reads like a pass. Nothing about the fix or the acceptance changes —
folding both sides is the right answer to either spelling, and the acceptance already asserted the
absence of writes rather than the presence of a pass, which is what let this be caught at all. The
shape of the bug is recorded once in `tools/README.md` § the `--self-check` paragraph, where a reader
lands; this note is here because the row is what a reader of the tracker finds first.)*

**Why this copy is the worse one.** `codex-invoke.mjs`'s plants are inert fixture files. This script
copies the real `plans/` tree into its sandbox (`wo-gate.mjs:1606`) and then plants **deliberately
corrupted tracker files** — a `**Closes roadmap**` fragment that closes no box, dashboard drift — so it
can prove `--audit` catches them. Land those in the real `plans/` and the corruption is
indistinguishable from tracker rot; worse, the `finally` cleanup then `rmSync`s a sandbox that overlaps
the live trackers. WO-2.15's own comment at that function calls a plant escaping into the real `plans/`
*"the worst bug this file could carry."* It is right, and the guard it wrote to prevent it does not
hold on this filesystem.

**It is latent, not live.** `TMP`/`TEMP` must point inside the repository for the sandbox to land
there, which is not the normal state on this machine — it is one scratchpad convention away from being
the normal state, and it is precisely what somebody does while testing a guard.

**Deliverables**
- **The `norm()` two-liner from `codex-invoke.mjs`'s `assertOutsideRepo()`**, applied here. Case-folded
  on win32 only, comparing both sides, still throwing the un-folded path in the message so the reader
  sees what they actually passed. **Copied, not extracted** — see Traps.
- **The guard shown firing**, the way WO-2.40 showed it: `TMP` and `TEMP` at a directory inside the
  tree, the throw quoted, and the tree proved unchanged afterwards.
- **A sentence on `tools/wo-sweep.mjs`**, which derives `REPO` identically at `:28` but only ever
  reads. Fixed or deliberately left, said out loud either way, in the same sitting.

**Out of scope** — `codex-invoke.mjs`, which already has the fix; any new `--self-check` case in
`wo-gate.mjs` (its seventeen plants are about tracker rot, and the guard is a property of the harness,
not a plant — WO-2.16's precondition reasoning); and the wider question of whether these two scripts
should share anything, which the Traps answer no.

**Acceptance**
- [x] With `TMP` and `TEMP` pointed at a directory inside the repository, `node tools/wo-gate.mjs
      --self-check` throws from `assertOutsideRepo()` and **writes nothing** — `git status --short`
      identical before and after, and no plant anywhere under `plans/`.
- [x] The same probe against the **unfixed** file is run and reported, so the acceptance is a
      difference rather than an assertion. If it does not reproduce, say so and stop — this row's whole
      premise is a measurement.
- [x] With `TMP` at its normal value, `--self-check` is still `PASS | 17 of 17 plants were caught` and
      `--audit` is still PASS.
- [x] `tools/wo-sweep.mjs`'s copy is resolved in writing, and `tools/README.md` records the shape of
      this bug once — a case-sensitive compare against a case-insensitive filesystem — rather than
      twice in two scripts' comments.
- [x] `node tools/wo-sweep.mjs` green and `git diff --stat -- src/` empty.

**Traps** — **Run the reproducer on a clean tree, and commit first.** A plant that escapes is only
visible against a clean `git status`, and this row is the one where the escape is the thing being
tested. **Do not extract a shared helper.** No script in `tools/` imports another — checked, zero
cross-imports across twelve files — and that is the suite's no-dependencies rule reaching into its own
toolchain; three duplicated lines is the price. **The guard is silent when it works and silent when it
fails**, which is why the acceptance asserts the *absence* of writes and not the presence of a pass:
WO-2.40's first cut passed everything.

---

## WO-2.45 — the outer Bash timeout binds ten minutes before the cap everything is calibrated to

**Ship** — · **Status** ✅ DONE — 2026-08-17 · **Size** M · **Depends on** WO-2.40 · **Blocks** nothing
**Closes roadmap** *(no box. Dispatch tooling, not app — the same call WO-2.20, WO-2.37 and WO-2.40 made.)*

**Not a go-live blocker, and it has been declined by name three times** — WO-2.37 put it out of scope,
WO-2.40 put it out of scope again, and both dispatches proposed it as somebody else's row. Booked
2026-08-17 so that the third refusal is the last one. **This is the row that is not XS**, and it is the
one the other two were protecting.

**Why it exists.** `.claude/agents/work-order-orchestrator.md:220-221` instructs the orchestrator to
give the Codex Bash call a **600000 ms** timeout, and adds that the script's internal cap is 20 minutes
*"but the outer timeout is what actually protects the session."* Ten minutes against twenty. Everything
downstream is calibrated to the twenty:

- `INVOKE_TIMEOUT_MS = 20 * 60 * 1000` (`codex-invoke.mjs:83`)
- `WORK_RESERVE_MS = 10 * 60 * 1000` (`:92`)
- the `--budget` refusal at `:264`, which **approves** up to ten minutes of stated harness runs on the
  arithmetic *"10 + 10 fits inside 20"* — and prints that arithmetic to the router as a promise

**So the gate WO-2.37 built approves dispatches the outer call cannot possibly hold**, and it tells the
router so in a printed sentence. That is worse than an unguarded cap: it is a guard that clears the
exact dispatch it exists to refuse.

**The sharper consequence is what it does to exit 3.** The started-then-killed report — *"no verdict
either way, go and read the diff"* — is printed by `codex-invoke.mjs` when **it** SIGTERMs its child at
its own cap. If the outer Bash timeout fires first, the script itself is the thing killed; it never
reaches that branch, never prints the diagnosis, and the orchestrator sees a bare Bash timeout over a
tree that may be holding a half-applied mutation. **That is the 2026-08-14 shape exactly** — the scar
WO-2.37 fixed and WO-2.40 made permanent — reachable around the side of both. The two rows that just
hardened this path hardened the ten minutes nobody gets to.

**And 600000 is a ceiling, not a preference.** The Bash tool caps `timeout` at 600000 ms, so *"raise
the outer number to match the inner one"* is not available. That is what makes this a design question
rather than a constant edit, and it is why the two rows that met it declined it.

**Deliverables**
- **A decision between the two shapes that are actually available**, with the reasoning written where
  the next router meets it:
  - **Shrink the cap to fit.** `INVOKE_TIMEOUT_MS` below ten minutes, and `WORK_RESERVE_MS` and the
    `--budget` arithmetic re-derived against the smaller number. Honest, small, and it narrows the
    Codex route further — which WO-2.37 already called the wrong shape of fix in the other direction.
  - **Detach and poll.** The dispatch outlives the Bash call; the orchestrator starts it, returns, and
    reads a status file. This restores exit 3 by construction, since the script is no longer inside
    the thing that gets killed — and it is a change to how a dispatch is supervised, not to a number.
- **Whichever lands, the printed arithmetic must stop over-promising.** If a router is told a budget
  fits, it must fit the constraint that actually binds.
- **The three files that read these numbers move together** — `codex-invoke.mjs`,
  `work-order-orchestrator.md`, `tools/README.md` — and the reader count is now one agent file plus
  `tools/README.md`, re-checked by grep rather than inherited (WO-2.40's note on this row's ancestor).

**Out of scope** — the runner itself; `codex-invoke.mjs --self-check`, which asserts the boundary at 10
and 10.1 **deliberately** and will go red when a constant moves (WO-2.40 wrote that down as intended,
not brittle — so **updating those two cases is part of this row, and their going red is the check
working**); and anything about which work orders route to Codex, which is `ROUTING.md`'s subject.

*(The two cases became two moved and **nine new** ones, 26 in total. This row expected a constant to
move and the boundary cases to follow it; what landed instead was a new dispatch shape, and Acceptance
line 5 demands exit 3 be **driven** rather than asserted — which under detach-and-poll is only provable
by a standing case that launches, loses its parent, and then reads the corpse. The verifier judged the
nine in scope for that reason. The out-of-scope line was right about the mechanism and short by seven
because it was written against the smaller of the two shapes.)*

**Acceptance**
- [x] The mismatch is demonstrated before it is fixed: a dispatch shape that `--budget` clears and the
      outer call cannot hold, named with its arithmetic. A row that begins *"obviously"* has skipped
      the only step that proves the premise.
      *(**WO-2.35's own shape**, the worked example in `ROUTING.md` § "Route to Codex": Traps say at
      least two `verify-shell.mjs` runs at ~4.4 min → `--budget 9`. Run against the **shipped** file
      before a byte was changed, it printed `stated run budget 9 min + 10 min reserve fits inside the
      20 min cap.` — 19 minutes approved inside a call that dies at 10, and the harness runs alone
      (8.8) leave 1.2 minutes for reading, writing, reverting and the result file, against the only
      reading time this repo records: 21 minutes, WO-3.5. The second half was driven, not argued: the
      same script with an outer deadline **shorter** than its own cap printed **nothing at all** and
      ended on `SIGTERM` with no exit code, where the identical run left alone printed the whole
      exit-3 diagnosis. The gate clears the dispatch it exists to refuse, and the report WO-2.37 built
      is unreachable around the side of it.)*
- [x] One of the two shapes is chosen, built, and the **rejected** one is written down with why —
      `plans/verification-tooling.md`, the file that already holds this thread's decisions.
      *(**Detach and poll**, in `plans/verification-tooling.md` § "The Codex dispatch is detached and
      polled, not shrunk to fit". The rejected shrink is written there with the arithmetic that kills
      it: the cap must sit meaningfully under 600000 ms, the reserve is not compressible, so at eight
      minutes and a halved five-minute reserve the budget ceiling is **three minutes** against a 4.4
      minute harness run — no work order needing one full run could route to Codex, which is
      WO-2.37's invisible exclusion arriving through the door WO-2.37 held shut.)*
- [x] After the change, no printed sentence tells a router that a budget fits unless it fits the
      binding constraint. Shown on both sides of the boundary.
      *(`bindingCap()` answers what constrains **this** invocation and the message names it. Five runs:
      `--budget 9 --detach` and `--budget 10 --detach` print `fits inside the 20 min
      INVOKE_TIMEOUT_MS`; `--budget 10.1 --detach` is `REFUSED`; and in the foreground `--budget 9`
      and `--budget 0.1` are **both** refused against `the 10 min OUTER_CALL_CEILING_MS (a foreground
      dispatch dies with the call that made it)`, telling the caller to pass `--detach`. The
      foreground has no fitting side — the ten-minute reserve alone fills the ceiling — which is the
      arithmetic finally being done against the number that was killing dispatches.)*
- [x] `codex-invoke.mjs --self-check` passes again, with its boundary cases moved to the new numbers
      and the move explained at the cases.
      *(`PASS | 26 of 26 cases behaved`, exit 0, ~7 s. The two boundary cases now carry `--detach` and
      assert the constraint by name, and two FOREGROUND cases sit beside them asserting the refusal
      that used to read "fits" — the move is explained in the `--self-check` section comment under
      "AND THE BOUNDARY MOVED AT WO-2.45" and at the cases themselves. Non-vacuous: nine mutants
      driven with `--against` into a scratchpad copy, never into `tools/`, each red only on the cases
      aimed at it — the first, `bindingCap()` answering `INVOKE_TIMEOUT_MS` unconditionally, is this
      row's own regression and turns exactly the two foreground cases red. The committed
      pre-WO-2.45 file goes **11 of 26 red**, which is every new and moved case and nothing else.)*
- [x] If exit 3 survives a kill at the binding constraint, that is **driven**, not asserted — the whole
      point of WO-2.40 is that this branch is exercised rather than reasoned about.
      *(Driven twice. In `--self-check`: a `--detach` launcher exits **4** in a fraction of its own
      4 s cap — the case times it, because a subject that silently ran in the foreground prints the
      same words — and `--status --wait` then answers **3** carrying `KILLED, not refused`,
      `ended by SIGTERM`, `INVOKE_TIMEOUT_MS` and `Read 'git status' and the diff`. And by hand across
      two **separate** shell calls: the launcher returned in 105 ms, the call that made it exited, and
      a later call read exit 3 with the full diagnosis 22 s afterwards. Both `ABANDONED` arms are
      driven too — a supervisor that is gone, and one alive past its cap — with a RUNNING control
      beside them so "everything is a corpse" cannot pass.)*
- [x] `node tools/wo-sweep.mjs` green and `git diff --stat -- src/` empty.
      *(`20 checks · 18 passed · 0 failed · 2 to review`, exit 0 — the two `REVIEW`s are the standing
      pair, in files this row never opened. `git diff --stat -- src/` printed nothing; `git diff
      --check` clean; whole-tree diffstat 730 insertions / 61 deletions across 6 files as it stood
      at the tick — *(the figure first written here, 660 / 54, was stale from before this row's last
      edits and was corrected 2026-08-17)* — and `file`
      reports plain UTF-8 with no CRLF on every one. `node tools/verify-shell.mjs` was also run —
      `824 checks · 824 passed · 0 failed · 0 skipped`, 256 s, exit 0.)*

**Traps** — **Do not spawn Codex to measure this**, WO-2.40's Traps line unchanged: every number here
is reachable with a stand-in child through the seam WO-2.40 built. **Detach-and-poll is the tempting
answer and it is the one with the hidden cost** — a dispatch nobody is holding is a dispatch nobody
notices dying, and this pipeline's oldest scar (`plans/dispatch-retro.md` § the 2026-08-14 kill) is a
run whose death was misreported. If it detaches, say what reads the corpse. **Shrinking the cap is not
the safe default just because it is smaller**: it silently takes work orders off the Codex route, which
is the invisible exclusion WO-2.37 exists to have made visible.

---

## WO-2.46 — three readings in the pass block sit behind waits that do not assert them

**Ship** — · **Status** ✅ DONE — 2026-08-17 · **Size** S · **Depends on** WO-2.42 · **Blocks** nothing
**Closes roadmap** *(no box. Harness, not app — the same call WO-2.42 made.)*

**Not a go-live blocker, and none of the three has ever been seen red.** Booked 2026-08-17 out of
WO-2.42's sibling audit, which was a deliverable of that row and turned up three sites its own
**Out of scope** line forbade it to touch. **The claim here is structural, not observed** — which is
the honest version of WO-2.42's own history, since that helper was also correct-looking for weeks and
then reddened a green tree one run in three.

**Why it exists.** WO-2.42 fixed one wait and wrote the rule the fix implies into `tools/README.md`
trap 5: *"wait on the condition the check asserts, and return what you tested. A wait that exits on a
proxy for the real thing is a sleep with extra steps."* Three readings in the same block still break
it. The mechanism is unchanged and is the whole reason any of this is a race rather than an ordering
nobody can observe: `paintPassElapsed()` marks the record **synchronously**, `announce()` in
`src/live-region.js` **defers its `textContent` write by 30ms** so a repeated message reaches
assistive tech as a change, and a CDP round-trip can land between the two tasks.

| The site | What it waits on | What the check asserts |
|---|---|---|
| `const said41 = await heard();` | the tick poll above it exits when the **elapsed figure changes** | `alerted === 2`, the card at level 2, **and** the 41-minute sentence |
| `const saidFive = await heard();` | a fixed `setTimeout(250)` after `wakeUp()` | `alerted === 1`, the card at level 1, **and** the five-minute sentence |
| `const saidTen = await heard();` | a fixed `setTimeout(250)` after `wakeUp()` | `alerted === 2`, the card at level 2, **and** the ten-minute sentence |

*(All three are in `tools/verify-shell.mjs`. Find them by the text in the first column — one hit each.
On the tree that booked this they were at `:11355`, `:11535` and `:11554`, with their checks at
`:11357`, `:11536` and `:11555`; the numbers are recorded because a reader can check them today and
will not be able to tomorrow.)*

**`said41` is the closest analogue to the bug WO-2.42 fixed, and it is worse in one way.** The poll
exits on the elapsed figure moving — which is exactly the claim of the check directly beneath it,
*"the figure moves on its own… the interval is running"*, and that check is **right**. What rides the
same loop is the next one: the escalation reads `alerted === 2` off `ticked`, the loop's own exit
sample, while the sentence is a **later, separate** `heard()`. So the two halves of one check come
from two different samples, and neither of them is the thing the loop exited on. The figure moving is
a proxy for the escalation, and the escalation and its announcement are the two-task pair again.

**The other two are trap 5 in its original clothes** — a fixed sleep before a measurement — with a
220ms margin over a 30ms defer. Wide today on this machine. The margin is the whole defence, and a
margin is what trap 5 says is not one.

**Why it is worth a row rather than a fix-on-touch.** These three are the *last* readings in this
file that WO-2.42's audit could not reach, they are all in the block that has already produced two
work orders (WO-2.30, WO-2.42), and the failure they would produce is the one this project has
decided it will not accept twice: a check that reddens rarely, trains its readers to re-run, and
discounts the next real regression in the same block before anyone reads it.

**Deliverables**
- **All three exit on the condition their check asserts**, on the **same pair of samples**, handing
  that pair back — WO-2.42's shape, applied three more times. The two fixed sleeps are **removed**,
  not lengthened.
- **A decision on `waitForPassAlert()`, made and written at the code.** It hardcodes `alerted === 1`
  and two of these three want 2. Either give it the level as an argument beside the pattern it already
  takes, or write a second local wait and say why one helper should not serve both. Either is
  acceptable; an unstated choice is not.
- **`said41`'s interval check keeps its exact meaning.** It is *"the only check here that watches the
  TIMER rather than the arithmetic"* by its own comment, and it is the one that goes red if the
  interval is never started. Say — in the work, not only in the report — what it asserted before and
  what it asserts after, and if those differ the row has broken the thing it was protecting.
- **A sentence on the fourth site in the same fixture**: the `setTimeout(250)` after `wakeUp()` that
  feeds `cardAwake`, whose check reads the card's figure, sentinel and note field and **no
  announcement at all**. Fixed or deliberately left, said out loud either way — the same deliverable
  WO-2.42 was given, and the reason this row exists is that WO-2.42's first answer to it undercounted
  by one.

**Out of scope** — anything under `src/` as a *change*; the app's write order is correct and the two
mutations below are measurements that get reverted. Also out of scope: the rest of `verify-shell.mjs`,
whose named waits WO-2.42 already audited and cleared, and any new check — this row fixes waits, it
does not add coverage.

**Acceptance**
- [x] Each of the three waits exits on the flag **and** the sentence its check tests, from one pair of
      samples, with no fixed sleep anywhere in the change and no cap raised.
- [x] **The fix is measured as a difference, not asserted.** With `announce()`'s defer raised from
      30ms to **3000ms** — well inside the 6s cap — the three checks go **red on the unfixed tree and
      green on the fixed one**. Both runs reported, with the failing sentences quoted from the red one.
- [x] **The new condition can still fail.** With the defer raised past the cap (30000ms), the fixed
      waits go red at these three checks and the failure text names the announcement that never
      arrived — a wait that cannot go red is a sleep that has learned to poll.
- [x] `src/live-region.js` is restored byte-identically: md5 taken before the first mutation and again
      after the last revert, both quoted, and `git diff --stat -- src/` empty at the end.
- [x] The `waitForPassAlert()` decision and the fourth-site answer are both in writing, at the code.
- [x] `node tools/verify-shell.mjs` green on two consecutive unmutated runs, quoted with their summary
      lines.
- [x] `node tools/wo-sweep.mjs` green.

*(Verified 2026-08-17, PASS, all seven re-derived by the verifier from its own runs rather than read off
the report — two clean greens at `824 checks · 824 passed · 0 failed · 0 skipped`, plus the three-tree
differential reproducing 11 red unfixed @3000ms, 8 fixed @3000ms, 15 fixed @30000ms. The restore is
proved against the **committed blob**, not just a pair of quoted hashes: working tree and
`git show HEAD:src/live-region.js` both md5 `deb65cffbf947bd3c4d5e3e0e41ea8a8`, so WO-2.42's scar — a
hash no blob in the file's history matched — does not repeat here. `check(` call sites 812 before and
812 after: this row fixed waits and added no coverage, as its Out of scope line required.*

*One margin narrowed and is worth knowing before it surprises somebody.* `a student who comes back and
goes out again starts clean` *reddens under the 3000ms mutation on the fixed tree and not on the
unfixed one, which is the Traps line's "data, not a failure" — it is wall-clock, not logic
(`loggedB.minutes === 11` where the check wants `10`), because every wait now spends ~3s under that
defer. But the worst-case slack in the `10:24` → `11:00` budget went from ~34s to ~22s. Green on every
unmutated run, and typical cost is ~0.1s per wait. If that check ever flickers, this is the first place
to look.)*

**Traps** — **The 3000ms measurement will redden checks that are not this row's**, anywhere in 22,000
lines that reads the live region behind its own margin. That is data, not a failure: report the whole
summary line, name the failures that are these three, and do not chase the others into scope. **Mutate ·
run · revert on `src/live-region.js` is the hazard this project has a scar for** — WO-2.37's constant
edit, WO-2.42's `src/classes.js` md5 that no blob in the file's history matches. Take the hash first,
commit nothing while the tree is dirty, and prove the revert rather than reporting it. **Do not fold
the interval poll and the escalation wait into one loop** unless you can say why the interval check
still means what its comment says; the cheaper shape is a second bounded wait after it, which leaves
the timer claim untouched. **And a longer sleep is not a fix here either**, which should not need
saying in a row whose entire subject is trap 5 — but WO-2.42's traps said it and WO-2.42 is why this
row exists.

---

## WO-2.47 — the repo-write guard is protected by prose in both scripts that carry it

**Ship** — · **Status** ✅ DONE — 2026-08-17 · **Size** S · **Depends on** WO-2.44 · **Blocks** nothing
**Closes roadmap** *(no box. Dispatch tooling, not app — the same call WO-2.20, WO-2.37, WO-2.40 and WO-2.44 made.)*

**Not a go-live blocker, and it has never fired.** Booked 2026-08-17 out of WO-2.44's verification,
where both agents independently reported that nothing standing protects the fix that row had just
landed. **WO-2.44's Out of scope refused this on purpose** — *"the guard is a property of the harness,
not a plant"* — and that was the right call for a row whose whole subject was a measurement. It leaves
the fix guarded by a comment.

**Why it exists.** `assertOutsideRepo()` is **silent when it works and silent when it fails**, which is
WO-2.44's own trap. A regression would be exactly as quiet as the original defect: WO-2.40's first cut
ran all seventeen plants inside `C:\dev\planbook\.guard-probe\…` and printed `PASS | 17 of 17`. Nothing
in either script, in `--self-check`, in `--audit` or in the sweep would notice the fold coming back out.

**The compare is the load-bearing half, and the call site is worth one empty directory.** Measured on
the fixed tree rather than assumed, because it decides what is worth guarding: the copy targets at
`wo-gate.mjs:1630-1631` are *already* wrapped in the guard, so deleting the `assertOutsideRepo(sandbox)`
line WO-2.44 added at `:1609` moves the refusal later by one `fs.mkdirSync(sandbox/tools)` — an empty
directory inside the repository, then a throw. Deleting the **fold** at `:1535` restores the whole
silent escape. So a guard over the compare gets nearly all of the coverage, and the ordering line is
prose worth keeping rather than a second thing to test.

**And `codex-invoke.mjs`'s copy is tested by nothing at all today** — it has carried this fix since
WO-2.40 and it is the script that spawns Codex. Since the two copies are **duplicated on purpose**
rather than shared, "both copies still fold" is a claim no behavioural check in either file can make.
That is a sweep claim, and `wo-sweep.mjs:630-689` is already exactly this shape.

**Deliverables**
- **A precondition assertion over `assertOutsideRepo()` itself**, in `selfCheck()`, before the sandbox
  exists — beside `trackerDrift()`'s precondition (`:1638`) and reported the way that one is. Three
  facts, because two of them do not separate the failure modes: `path.join(REPO, '.probe')` throws; the
  same path with the drive letter's case **flipped** throws, on win32 only *(on POSIX that path is
  genuinely outside, and asserting a throw there would be asserting a bug)*; and a path that really is
  outside does **not** throw, which is what distinguishes "the fold was deleted" from "it throws at
  everything."
- **The `--against` asymmetry written at the code**, because this assertion is unlike every other check
  in the file: it runs in the **invoking** script, not the subject, so `--self-check --against <old
  copy>` would pass it while running the buggy guard. It is provable by **mutation** instead — delete
  the fold, watch it go red — which is the pattern `tools/README.md`'s WO-3.11 table already uses. The
  new mutation goes in that table.
- **A sweep check that both copies still fold**, over `tools/wo-gate.mjs` and `tools/codex-invoke.mjs`.
  **FAIL and not REVIEW** when either pattern stops matching, and FAIL on an empty grep — this file's
  own rule, stated twice in its header and applied at `:660-665`.
- **Whatever recorded count the new check moves**, updated from a run rather than by arithmetic, per the
  rule at `wo-sweep.mjs:673`. The sweep reported `20 checks · 18 passed · 0 failed · 2 to review` on the
  tree that booked this row.
- ~~**A correction to WO-2.44's own premise, in an italic-paren amendment on its row.**~~ *(**Landed
  before this row was ever dispatched, at WO-2.44's tick on 2026-08-17**, as maintenance-protocol step 2
  — "note any divergence in an *(italic paren)*" — rather than as work owed to a successor. It is left
  here struck instead of deleted because the reasoning is what this row inherited: the premise held that
  win32 yields a **lowercase** drive letter, it yields whatever case launched node, and the pre-fix guard
  was therefore correct **by coincidence of invocation** — worse than always-broken, and why the
  verifier's own first unfixed run refused correctly and read exactly like a pass. **Do not re-do it**;
  read the amendment on WO-2.44's row and carry the reasoning into the assertion this row asks for,
  because "either spelling" is the thing the win32 clause has to be right about.)*

**Out of scope** — **rewriting the guard to use `path.relative()`**, which would make this class of bug
unrepresentable rather than tested. It is a real option and was measured, not dismissed: win32
`path.relative` is case-blind about the drive letter (`c:\dev\planbook` → `C:\dev\planbook\plans\x`
gives `plans\x`), returns `""` for the same directory, `..\` for a sibling whose name shares a prefix,
and an **absolute** path across drives — that last being the clause that must be handled or the guard
permits everything. `tools/README.md:90-91` already leans on this property to argue `wo-sweep.mjs` needs
no fix. It is out of scope here for two reasons: a row about protecting a fix should not also change the
fix, and it would break the "same two lines, copied from the sibling" relationship unless
`codex-invoke.mjs` changes in the same sitting. Book it separately if the shape is wanted.

Also out of scope: **a standing end-to-end probe** — a subprocess with `TMP` inside the tree, asserting
exit 1 and zero writes, which is what WO-2.44's verifier ran by hand. It proves the whole path and it is
the one check that, on regression, **performs the escape it is testing for**. Contained, at least: every
write in `runPlants()` goes under `sandbox`, so a regression writes into the probe directory and never on
top of the live `plans/`. The coverage delta over the first deliverable is one empty `mkdirSync`, and the
cost is a subprocess and an env mutation in a script that has neither. And: `codex-invoke.mjs` as a
*change* — this row only reads it.

**Acceptance**
- [x] With the fold deleted from `wo-gate.mjs`'s `assertOutsideRepo()`, `--self-check` goes **red at the
      new precondition**, names the path it should have refused, and plants nothing. Reverted, and the
      revert proved rather than reported. *(Exit 1, `0 plants made`, naming `C:\dev\planbook\.probe` —
      the flipped spelling, which is the fact the fold owns; the un-flipped one passes without it.
      `git status --short` byte-identical either side of the run and nothing under `plans/` but this
      row's own claim line. md5 `c2cf86fb…` before, mutated to `dac1636a…`, `c2cf86fb…` again after.)*
- [x] With the fold deleted from `codex-invoke.mjs`, `node tools/wo-sweep.mjs` goes **red at the new
      check** and names that file. Reverted and proved the same way. *(`21 checks · 18 passed · 1
      failed`, exit 1, naming `tools/codex-invoke.mjs:746`. md5 `ad68d45d…` before, `faff4949…`
      mutated, `ad68d45d…` after — the file is unmodified in `git status`, which this row required.)*
- [x] **The new sweep check FAILs rather than passing quietly when it matches nothing** — shown, not
      asserted, by pointing it at a path that does not exist. A green run over an empty grep is the
      shape this whole file exists to catch. *(Both arms shown: a nonexistent path FAILs on the
      missing-file clause, and a real file carrying no such guard — `tools/wo-brief.mjs` — FAILs on
      "has stopped matching anything in it". Exit 1 both times; md5 restored to `c7ff9d19…`.)*
- [x] On the unmutated tree: `--self-check` still `PASS | 17 of 17 plants were caught`, `--audit` still
      PASS, `node tools/wo-sweep.mjs` green with its new count matching whatever `tools/README.md`
      records. *(`21 checks · 19 passed · 0 failed · 2 to review`, exit 0, the two standing REVIEWs;
      the 21 is copied from the run and `tools/README.md` records it in all three places it states a
      figure. `codex-invoke.mjs --self-check` also re-run after its revert: `26 of 26`.)*
- [x] The `--against` asymmetry is written at the code **and** in `tools/README.md`'s mutation table.
- [x] `git diff --stat -- src/` is empty. *(This line carried WO-2.44's premise correction until that
      landed at its tick — see the struck deliverable above.)*

**Traps** — **This is not an eighteenth plant, and it must not be counted as one.** The seventeen are
about tracker rot; the count is recorded in `tools/README.md`, in the run's own output and in WO-2.44's
acceptance, and a precondition that arrives as a plant makes three records wrong at once. WO-2.16's
precondition reasoning is the model: it reports before any plant is made and says so in its own output.
**Do not extract a shared helper** — WO-2.44's trap, unchanged; no script in `tools/` imports another,
and that is the suite's no-dependencies rule reaching into its own toolchain. **A textual sweep check
guards against deletion, not against subtle breakage** — say that where it is written, or the next
reader takes it for behavioural coverage of a file nothing behaviourally covers. **And take the md5
before the first mutation and prove the revert**, even though these mutations are in `tools/` rather
than `src/`: WO-2.37's constant edit and WO-2.42's `src/classes.js` md5 that no blob in the file's
history matches are both this hazard, and neither was in `src/` by intention either.

## WO-2.48 — the sweep's list of guarded scripts is written down rather than derived

**Ship** — · **Status** ✅ DONE — 2026-08-18 · **Size** S · **Depends on** WO-2.47 · **Blocks** nothing
**Closes roadmap** *(no box. Dispatch tooling, not app — the same call WO-2.20, WO-2.37, WO-2.40, WO-2.44 and WO-2.47 made.)*

**Not a go-live blocker, and it cannot fire today.** Booked 2026-08-17 out of WO-2.47's verification,
which named it while declining to widen that row to fix it — the same shape WO-2.47 itself took out of
WO-2.44. It is the one gap that row left standing, written down at the moment it was found rather than
carried in a verifier's report nobody re-reads.

**Why it exists.** `wo-sweep.mjs` § 15 opens with `const COPIES = ['tools/wo-gate.mjs',
'tools/codex-invoke.mjs']` and is thorough about exactly those two files. **Nothing asserts the list is
complete.** It is complete today, by observation and not by construction: `function assertOutsideRepo(`
is declared exactly twice repo-wide, at `wo-gate.mjs:1534` and `codex-invoke.mjs:746`, in exactly the two
scripts that build a sandbox out of `os.tmpdir()` — `wo-gate.mjs:1706`, `codex-invoke.mjs:252` and
`:772`. Two facts that agree, and no check standing behind either.

**The failure has a shape, and the pattern is already two-for-two.** A third script under `tools/` grows
a sandbox — every script that has needed one has needed the guard — and its author copies the guard,
correctly, because the copies are copied on purpose. The new copy joins a set the sweep does not read.
It is watched by nothing, and § 15 goes on reporting green about the two files it was told about. **That
is the silence WO-2.47 closed, one level up:** the check that guards the guard is itself guarded by a
hardcoded list, and a list is prose with brackets around it.

**The third script is not hypothetical — it is already here, and this row was booked believing otherwise.**
`verify-shell.mjs:1073` builds a directory out of `os.tmpdir()`, hands it to Edge as `--user-data-dir`,
redirects browser downloads into it (`:1998`, `:2195`) and ends at `:22277` with
`fs.rm(udd, { recursive: true, force: true })` — a recursive force-delete of an env-derived path, with no
guard anywhere near it. Found on 2026-08-17, hours after this row was written, by the owner asking whether
the row was pressing or merely following precedent. **The first draft of this row asserted the scan would
find nothing today. It was wrong**, and the correction is left here rather than quietly applied, because
the row is now the record of how it was found: the placement argument was the weakest part of the booking
and the question aimed at it turned up the fact the booking was missing.

**Its blast radius is genuinely smaller, and that is why this stays a check and not a fix.** `mkdtemp`
creates a *fresh unique* directory and the `rm` targets only that directory, so the worst case is a stray
folder appearing inside the repository and then being deleted again. `wo-gate --self-check` is the
dangerous one: its `finally` deletes a sandbox holding **copies of the live trackers**, which is a
different sentence entirely. Same class, different stakes — so `verify-shell.mjs` is carried here as a
**named, reasoned exemption** rather than as a third file to guard or a fourth thing to ignore.

**Deliverables**
- **Derive the set and diff it against the declared one**, failing when the two diverge **in either
  direction**. The extra direction is not symmetry for its own sake: the cheapest way to silence a
  failing § 15 is to delete a file from `COPIES`, which turns a red check green while removing the
  coverage. The model is already in this file — the delegated-hook check diffs a derived census against
  a declared inventory and says which way it went.
- **Two signals over `tools/*.mjs`, unioned, because either alone misses the case that matters.** A
  top-level `function assertOutsideRepo(` finds a third *copy* of the guard. A temp-dir sandbox —
  `mkdtempSync`, or a `mkdirSync` under `os.tmpdir()` — finds a third script that sandboxes and **forgot**
  the guard, which is the dangerous direction and the one a scan for the guard's own name is blind to by
  construction. A file matching either signal and classified by **neither** list below is a fault.
- **Two declared lists, not one, because the sandbox signal has a true positive that is not a defect.**
  The guarded set — the two copies § 15 already reads — and an **exempt** set, each entry carrying a
  written reason, holding `tools/verify-shell.mjs` and its argument: `mkdtemp` gives a fresh unique
  directory and the only `rm` is of that directory, so the failure it can produce is a stray folder rather
  than a deletion of anything that existed first. An exemption with a sentence attached is a decision; a
  file silently missing from an array is the thing this row exists to end. **A file in neither list FAILs**,
  which is what makes adding a fourth script a deliberate act.
- **What the derived scan still cannot see, written at the code**, with § 15's own discipline about
  deletion versus subtle breakage: a guard under a different name, a sandbox spelled some third way, a
  script that writes into the repository on purpose and correctly. This narrows the unwatched set; it does
  not close it, and a reader who takes it for a proof of completeness has been misled by a check that
  exists because somebody took a list for one.
- **FAIL and not REVIEW, and FAIL when the scan matches nothing.** Zero files carrying either signal means
  the scan broke, not that the repository got safer — `wo-sweep.mjs`'s own rule, stated twice in its
  header, and the rule WO-2.47's third Acceptance line already had to prove once.
- **Whatever recorded count this moves**, updated from a run rather than by arithmetic, per the rule at
  `wo-sweep.mjs:673`. The sweep reported `21 checks · 19 passed · 0 failed · 2 to review` on the tree that
  booked this row, and `tools/README.md` states that figure in three places.

**A decision the row makes rather than leaves open: this goes inside § 15, not beside it.** The claim is
about that check's own scope — its list, its files, its blind spot — and a § 16 that exists only to
police § 15's array separates the assertion from the thing asserted, so a later edit to `COPIES` has no
reason to look at it. Fold it in as a preamble that runs before the per-file loop and feeds it. **If that
lands as a second `check()` and moves the count, take the count from the run**; the deliverable above
governs and this paragraph is not a prediction of the number.

**Out of scope** — **anything outside `tools/*.mjs`.** Nothing in `src/` touches the filesystem; the app
is a browser PWA and the guard is a property of the toolchain. Scanning wider buys nothing and gives the
check a way to be wrong.

Also out of scope: **rewriting either guard to `path.relative()`**, unchanged from WO-2.47's refusal and
for its reason — a row about protecting a fix should not also change the fix, and it cannot be done to one
copy without the other.

And, the one the owner ruled on directly: **putting a guard on `verify-shell.mjs`.** The scan finds it
today — that is the corrected premise four paragraphs up — and the temptation is to make the derived set
and the guarded set agree by guarding it. **Do not.** A row that builds an alarm does not also do what the
alarm asks, which is the distinction WO-2.47 kept when it left *this* gap standing rather than growing to
meet it, and which is the only reason there is a row here to dispatch. Guarding the harness is a separate
row if the bounded-blast-radius argument above ever stops holding — if that `rm` is ever pointed at a path
it did not itself create, the exemption is void and the reason string is where a reader will look.

**Acceptance**
- [x] On the unmutated tree every file the scan finds is classified by one list or the other, and the
      proof line **names the files** rather than reporting a count — a bare `3 of 3` is the same trust this
      row exists to remove. `tools/verify-shell.mjs` appears as exempt, with its reason, and the run is
      green. *(`22 checks · 20 passed · 0 failed · 2 to review`, exit 0. The proof line reads
      `tools/codex-invoke.mjs (guard at :746, temp-dir sandbox at :252), tools/wo-gate.mjs (guard at
      :1534, temp-dir sandbox at :1706) — declared in COPIES and checked below. tools/verify-shell.mjs
      is EXEMPT: …`, with the whole bounded-blast-radius sentence, then `10 tools/*.mjs scanned; no
      other file carries either signal`. The self-match trap did not fire, proved by the run and not
      by reading the pattern.)*
- [x] Deleting `tools/verify-shell.mjs` from the exempt list turns the sweep **red**, naming it as an
      unclassified temp-dir user. This is the one check that proves the exemption is a decision the sweep
      enforces rather than a comment somebody wrote — and it is the same direction as the `COPIES` line
      below, for the same reason. *(Exit 1, naming `tools/verify-shell.mjs (temp-dir sandbox at :1073) —
      found by this scan and named by neither COPIES nor EXEMPT`. md5 `2941d0ad…` before, restored to
      `2941d0ad…` after; `git status --short` unchanged.)*
- [x] A **new** `tools/*.mjs` carrying a top-level `function assertOutsideRepo(` turns the sweep **red**,
      names the file, and says it is unwatched. The scratch file is deleted in a `finally`, `git status
      --short` is byte-identical either side, and the revert is proved rather than reported.
      *(`22 checks · 19 passed · 1 failed`, exit 1, naming `tools/wo-2-48-probe-guard.mjs (guard at :5)`
      as read by nothing below and checked by nothing anywhere. Deleted by a shell `trap … EXIT`;
      `ls -la tools/` compared name-and-size either side — identical — and `git status --short`
      byte-identical.)*
- [x] A **new** `tools/*.mjs` that makes a `mkdtempSync` sandbox and carries **no guard at all** turns the
      sweep red on the second signal — unclassified, not exempt. This is the case the name scan cannot see
      and the reason there are two signals; a row that ships one has not built this check. Same revert
      discipline. *(`22 checks · 19 passed · 1 failed`, exit 1, naming `tools/wo-2-48-probe-sandbox.mjs
      (temp-dir sandbox at :6)` — no guard in that file at all, so the first signal never saw it. Same
      `trap`, same identical listing and `git status`.)*
- [x] Deleting `'tools/codex-invoke.mjs'` from the declared list turns the sweep red rather than green.
      Reverted and proved the same way. *(`22 checks · 19 passed · 1 failed`, exit 1, naming
      `tools/codex-invoke.mjs (guard at :746, temp-dir sandbox at :252)`. md5 `2941d0ad…` before and
      after. The other direction was shown too, on a sixth run: `COPIES` pointed at
      `tools/wo-gate-renamed.mjs` FAILs on both clauses at once and says which way each went.)*
- [x] The scan matching **zero** files FAILs, shown rather than asserted. *(Shown by running a copy of
      the sweep with the three census patterns replaced by `/^NEVER_MATCHES_ANYTHING/`: exit 1,
      `neither signal matched anything in 11 tools/*.mjs … zero hits means the patterns have stopped
      matching, not that the toolchain stopped writing outside the repository`. The copy lived in
      `tools/` and was deleted by the same `trap`; listing identical either side.)*
- [x] On the unmutated tree: `node tools/wo-sweep.mjs` green with its count matching `tools/README.md`
      everywhere that file states one, `wo-gate.mjs --self-check` still `PASS | 17 of 17 plants were
      caught`, `--audit` still PASS. *(`22 checks · 20 passed · 0 failed · 2 to review`, exit 0, the two
      standing REVIEWs naming exactly what they named before. The 22 is copied from the run, not
      arithmetic, into the **four** places `tools/README.md` states the figure — the table row, the
      cross-reference paragraph, "The 22 above", and the summary-line sentence; WO-2.47's tick says
      three, and there were four then too. `--self-check` `PASS | 17 of 17 plants were caught` and
      `--audit` PASS, both exit 0 — and this row added no plant.)*
- [x] `git diff --stat -- src/` is empty. *(Empty output; the scan is bounded to `tools/*.mjs` by
      construction.)*

**Traps** — **`wo-sweep.mjs` will match its own scan if the pattern is loose.** This file now carries the
string `assertOutsideRepo` in its § 15 prose *and* inside the regex that looks for it, so a scan for the
bare name reports the sweep itself as an unwatched third copy — a red run on the day it lands, from a
check that is working exactly as written. § 15's existing `/^function\s+assertOutsideRepo\s*\(/` is
anchored for this reason; stay anchored, and prove it by running the thing rather than by reading it.
**The mutations for this row write files into `tools/`**, which is the one directory the guard under
examination exists to keep temporary files out of — so the hash-and-revert discipline applies to the
**directory listing**, not just to a file's contents, and an interrupted mutation leaves a stray script
in the toolchain rather than an edit in one file. **Do not extract a shared helper** — WO-2.44's and
WO-2.47's trap, unchanged. **And this is not an eighteenth plant either**; the seventeen are about
tracker rot, and WO-2.47's version of this trap holds here word for word.

## WO-2.49 — the tick's Acceptance check cannot read a work order with CRLF line endings

**Ship** — · **Status** ✅ DONE — 2026-08-18 · **Size** S · **Depends on** nothing · **Blocks** nothing
**Closes roadmap** *(no box. Dispatch tooling, not app — the same call WO-2.20, WO-2.37, WO-2.40, WO-2.44, WO-2.47 and WO-2.48 made.)*

**Booked 2026-08-18, out of WO-3.25's tick, which was one keystroke from landing on nobody's
authority.** Not a go-live blocker and it touches no student data. It is on this list because it is
the failure mode this project has spent six work orders building checks against — a green report from
a check that examined nothing — and this time the check was the one that decides whether a work order
is done.

**Why it exists.** `acceptanceOf()` collects a work order's boxes with
`/^\s*-\s*\[([ x])\]\s*(.+)$/` (`tools/wo-gate.mjs:377`). In JavaScript **`.` does not match `\r`** —
a carriage return is a line terminator, alongside `\n`, `U+2028` and `U+2029` — and the script splits
on `'\n'` (`:189`), so on a CRLF file every line arrives ending in a bare `\r` that `(.+)$` cannot
reach. **Every checkbox in the file becomes invisible.** Measured with bare Node on 2026-08-18, not
read off the spec:

| line as split | `/^\s*-\s*\[([ x])\]\s*(.+)$/` |
|---|---|
| `- [x] hello` | matches |
| `- [x] hello\r` | **no match** |

**What it produced, in full.** WO-3.25's dispatch rewrote `plans/work-orders/phase-3-gradebook.md`
from LF to CRLF — 4,086 lines changed for a ~130-line edit. `--tick WO-3.25 --dry-run` then printed:

```
NOTE | all 0 Acceptance lines are ticked — nothing holds WO-3.25 open
NOTE | this work order has no **Closes roadmap** line — no roadmap box to tick
```

Both sentences are false and both read as reassurance. The work order had **ten** Acceptance lines,
one of them the open 👤 iPad line, and it has a **Closes roadmap** line. Converting the file back to
LF and re-running the same command, on the same content, printed `all 10 Acceptance lines are ticked`
and `this work order's **Closes roadmap** line quotes no box`. **The tick would have written ✅ DONE
over a fully open list**, and the only reason it did not is that the diffstat was read first.

**The damage is wider than `--tick`, and the second NOTE is the proof.** The `**Closes roadmap**`
stray-collector (`:395`) also went blind, so this is not one regex — it is every parse in the file
anchored with `$` or matching to end-of-line, against a whole phase file at once. **Do not fix the
one regex this row names and stop.** What is *not* affected is the parse that finds the work order at
all: `/^##\s+(WO-...)/` and `/^\*\*Acceptance\*\*/` carry no `$`, matched fine, and are exactly why
the failure is silent instead of loud — the script found the work order, found its Acceptance
heading, and reported an empty list as a satisfied one.

**`--self-check` does not catch this, and it is the one gap it already names.** Its closing note lists
*"NOT covered: the Acceptance parser against the real work orders"* — this bug lives inside that
sentence. The seventeen plants are written into a temp copy by the script itself, in LF, so they can
never carry the defect. **A plant that writes LF cannot fail this**, which is the trap below.

**Deliverables**

- **Read the file's lines regardless of terminator.** Split on `/\r?\n/` at `:189` — one place, and it
  fixes every downstream regex at once rather than hardening them one at a time. Prefer this over
  editing `(.+)$`: patching the checkbox regex alone leaves the `**Closes roadmap**` collector and
  anything added later carrying the same latent fault, and the next reader has no way to know which
  regexes were audited.
- **An empty Acceptance list must not print as a satisfied one.** `all 0 Acceptance lines are ticked —
  nothing holds this open` is true only in the way that makes it dangerous. A work order whose
  Acceptance heading is found but whose list parses **empty** is the tracker being wrong about itself
  — the same class as the two conditions `--tick` already refuses on — so **refuse and write nothing**,
  naming the file. `wo.acceptance === null` (no heading at all) is a different case with an existing
  message and stays as it is.
- **A plant, written in CRLF.** It goes in beside the seventeen and it must write `\r\n` explicitly
  rather than inheriting the platform's, or it proves nothing on a machine that already writes LF.
  What it asserts is the refusal above, not the parse — an assertion about a count is satisfied by any
  number, and this row exists because a count reassured somebody.
- **Whatever recorded count this moves**, taken from a run rather than by arithmetic, per
  `wo-sweep.mjs:673`. `--self-check` reports `17 of 17 plants were caught` on the tree that booked this
  row, and `tools/README.md` states that figure.
- **The `--self-check` closing note updated at the sentence that stops being true.** It names the
  Acceptance parser as uncovered; after this row it is covered *for this one fault* and not generally.
  Write that distinction there — the note's honesty is why this row could be aimed, and a reader who
  takes a narrowed gap for a closed one is worse off than before.

**Out of scope: making anything convert line endings.** No `.gitattributes`, no normalisation pass, no
write-side rewrite. **The CRLF file was a symptom and this row is about the instrument, not the
patient** — a gate that reads a file correctly is worth having whatever wrote it, and a gate that
silently repairs its inputs is a gate that stops reporting on them. Whether dispatches should be
prevented from flipping line endings is a real question and **a separate row**; it needs a decision
about `.gitattributes` across a no-dependencies repo, and it does not belong to the parser.

Also out of scope: **`wo-sweep.mjs` and `verify-shell.mjs`**, which have their own parsers and were not
measured for this. If either shares the fault it is a finding for its own row rather than a silent
widening of this one — WO-2.47's and WO-2.48's rule, unchanged.

**Acceptance**
- [x] A phase file converted to CRLF and otherwise byte-identical parses to the **same** Acceptance
      lists as its LF original — proved by naming the counts for a work order that has boxes, not by a
      green run. `WO-3.25` and its ten lines is the case that produced this row and is the one to use.
      *(Two copies of `plans/` plus this script in `TMP`, outside the repository; only
      `phase-3-gradebook.md` differs, and only in its terminators — `0/2118` CRLF and 157,008 bytes
      against `2118/2118` and 159,126, identical once normalised. `--tick WO-3.25 --dry-run` in each
      printed **byte-identical output**, `NOTE | all 10 Acceptance lines are ticked` in both. The
      pre-WO-2.49 script on that same CRLF copy printed `all 0 Acceptance lines are ticked` and exit
      0 — the row's own measurement, reproduced. WO-3.25 is ✅ DONE, so its status was hand-edited to
      🤖 CLAIMED in **both** copies to get past the status fence; the two stayed identical.)*
- [x] `--tick` on a CRLF file with an **open** box writes 🔨 IN PROGRESS and names the open line,
      exactly as it does on LF. This is the check the defect actually defeated; a row that only proves
      the count is right has not proved the decision is. *(The same box unticked in both copies
      (`:2075`), then a live `--tick WO-3.25` in each — outside the repository, never against this
      tree. Both: `HELD | 1 of 10 Acceptance lines are still [ ] — WO-3.25 is not done`, the same
      line named at `phase-3-gradebook.md:2075`, `🔨 IN PROGRESS` written to the status line. The
      CRLF copy is still `2118/2118` CRLF after that write, and both files lost the same 11 bytes:
      the writers still split and join on `'\n'`, so nothing here converted anything.)*
- [x] The `**Closes roadmap**` stray-collector reads a CRLF file too — shown, because it is the second
      parse that went blind and the evidence the fault was never one regex. *(A stray
      `**Closes roadmap**` planted below WO-3.25's header paragraph in both copies: `--audit` reports
      `…phase-3-gradebook.md:1979 is below the header paragraph` in both, same words, same line. **And
      a correction, measured rather than assumed**: the strays loop carries no `$` and was never
      blind — the pre-WO-2.49 script finds that same stray in the CRLF copy. The parse that produced
      the false second NOTE is `fieldRe()`'s `(.*?)`, which cannot cross the `\r`s left inside a
      header paragraph joined across three lines. Pre-fix, CRLF: `no **Closes roadmap** line`.
      Post-fix, CRLF: `quotes no box` — the LF answer.)*
- [x] An Acceptance heading whose list parses empty makes `--tick` **refuse and write nothing**, naming
      the file. Driven, and `git status --short` proved byte-identical either side. *(Twice. In the
      plant, against a CRLF fixture whose heading carries no boxes: non-zero, `HELD`, the file named,
      no `Acceptance lines are ticked` sentence, and `changedSince()` empty — not one file in the
      copy of `plans/` moved. And by hand on the real CRLF copy through the pre-fix reader, where
      every box is invisible: `HELD | WO-3.25 has an **Acceptance** heading and no boxes under it —
      plans\work-orders\phase-3-gradebook.md:1972`, exit 1, nothing written. `git status --short` on
      this tree lists only the three files this work order edits; every probe ran in `TMP`.)*
- [x] The new plant is CRLF **in its own bytes** — asserted by reading them, not by writing the file
      and trusting the platform — and removing the `:189` fix turns `--self-check` red and names it.
      *(The plant writes `split(/\r?\n/).join('\r\n')` and then re-reads the file as `latin1` and
      counts: it fails itself unless every `\n` in it is preceded by `\r`, and it re-counts after the
      tick to catch a writer that normalised. `--self-check --against` a copy with the split reverted
      to `'\n'`: `18 plants, 17 caught, 1 missed`, `FAIL | 1 of 18 plants were not caught`, naming
      this plant and three reasons. Deleting the empty-list refusal instead reddens the same plant on
      its other half. No other plant moved under either mutation, and neither mutation was of the
      file in this tree — both were copies in `TMP`.)*
- [x] On the unmutated tree: `--self-check` green with its count matching `tools/README.md` wherever
      that file states one, `--audit` still PASS, and `node tools/wo-sweep.mjs` unchanged.
      *(`PASS | 18 of 18 plants were caught`, exit 0; `--audit` PASS, exit 0; `wo-sweep.mjs`
      `22 checks · 20 passed · 0 failed · 2 to review`, exit 0, the two standing REVIEWs naming what
      they named before. The 18 is copied out of that run, not added up, into the one place
      `tools/README.md` states the current figure — the readings further down that file are dated
      runs against older copies and stay at the number that was true then, as it says itself.)*
- [x] `git diff --stat -- src/` is empty. *(Empty output. Nothing here reads or writes `src/`.)*

**Traps** — **a plant that writes LF cannot fail this**, and the platform will hand you LF or CRLF
depending on how the file is opened; write the bytes and assert them. **Do not "fix" the trackers by
converting them** — the repository is LF today and the fault is in the reader, so a row that
normalises the files makes its own check unfailable and unprovable in the same move. **`.` not
matching `\r` is not the whole family**: `\s` *does* match `\r`, which is why `/^---\s*$/` and
`/^\*\*[A-Z]/` kept working and why the block boundaries were never wrong — do not assume a regex is
affected because it is nearby, and do not assume it is safe because the file parsed. **And this fault
is invisible to a reader**: the CRLF file renders identically in every editor and every diff view that
hides whitespace, so the only signal at the desk was the diffstat — 4,086 lines for a 130-line edit.
That is `plans/dispatch-retro.md`'s check, doing the job this parser could not.

## WO-2.50 — a date outside every term is not a date to mark

**Ship** 2 · **Status** ✅ DONE — 2026-08-18 · **Size** M · **Depends on** nothing · **Blocks** WO-2.51
**Closes roadmap** Phase 2 → *(no box. The three-states box is amended rather than replaced — see the
field below. Booked 2026-08-18, owner-directed, out of her own report from the deployed app.)*
**Amends roadmap** Phase 2 → the three-states box WO-2.1 closed, which promised taken · dropped · not
taken yet as the answers a class-day can have, and now also promises that a day outside every term the
class has is none of them and cannot be marked

**Owner-reported 2026-08-18, from `https://planbook.hwgteach.com/`.** Her first term begins **Aug 28**.
On **Aug 18** the attendance grid drew today's column live — a tappable cell for every student on the
roster and the 🚫 drop control in the head — ten days before the class exists. In her words: *we need to
remove the ability to accidentally enter attendance on days that are outside a term.*

**Why it exists.** `writableDate()` is the one gate every writer on this screen passes through, and it
answers exactly one question: **is this date today or earlier**. That is the whole rule, and every day
before the term is in the past-or-today set. Meanwhile `doc.classes[].terms[]` has carried `start` and
`end` since WO-1.6 (`docs/data-model.md`), and **five surfaces already read them** — `termTotals()`,
`termHistory()`, `passesForStudentInTerm()`, the grades report's own dated check, the pass history's.
Every one of them reads term dates as **arithmetic**. **Nothing reads them as a bound on writing.** The
register is the single place in this app where a term's dates mean nothing at all.

What that costs, and none of it is cosmetic:

- **A meeting recorded outside a term is invisible to the arithmetic that would reveal it.** Every count
  this screen and both reports print is scoped `term.start … term.end` through `meetingRecords()`. A
  record dated Aug 18 is in the document, in the backup, and in the year total; it is in **no** term
  percentage. So the number a teacher can find is wrong in a place she cannot see, which is
  `plans/ROADMAP.md`'s stated fear about grade math, applied to the ledger.
- **The grid does not ask, because nothing on it has an opinion.** There is no schedule model by design
  (`plans/rotating-schedule.md`), and that decision is why a class met if and only if a record says so.
  The term dates are the **only** thing in this document that knows the year has not started. Not
  reading them is not neutrality — it is the app declining to use the one fact it has.
- **The window it is loudest in is open right now.** Aug 18 → Aug 28 is the setup fortnight: the roster
  arriving (WO-1.23), classes copied (WO-1.22), term dates typed, everything tapped once to see that it
  works. Every one of those taps is a test tap and every one lands in the **live** ledger as a real
  meeting. `gates.md`'s rehearsal rule — *in this data model a simulated day **is** a real day* — is the
  same hazard seen from the other side, and it guards a rehearsal that nobody is running today.

**The rule, decided with the owner on 2026-08-18. Four answers, all hers, and the first is the one a
later reader will want to re-argue.**

1. **ANY term of the class bounds it — never the selected one.** A date is markable if it falls inside
   any term that class has. The term tab decides what is **counted**; it has never decided what is
   **writable**, and this work order does not make it start. The case that settles it is a term boundary
   mid-week: Q1 ends Friday, Q2 starts Monday, and the six-day window spans both. Under a
   selected-term rule half that grid locks according to which tab is up, and the teacher who has not
   switched tabs yet cannot mark today at all — a screen held at the classroom door refusing the day it
   is being held up for. The cost of this answer is real and is accepted: **a gap left between two terms
   locks the days in it.** That is the honest reading of the dates she typed, it is visible on the
   screen, and it is fixable in one place.
2. **The record wins.** A day that already carries attendance stays fully editable. This is
   `coveredDay()`'s rule verbatim — *what it refuses is CREATING a meeting* — never editing marks that
   exist, and it is what keeps the owner's own stray Aug-18 taps reachable from the screen that made
   them. A lock that strands a record leaves a wrong number in the year total with no way to reach it
   from inside the app.
3. **A class with no dated terms is unbounded**, exactly as today. A teacher part-way through typing her
   terms must not find the year sealed shut behind her.
4. **The home screen is in scope.** Otherwise the amber alarm simply relocates: five cards reading
   *Not taken yet* on a day school is not in session for her, which is the same false job the grid was
   inventing, moved one screen back.

**IT IS A MODIFIER, NOT A FIFTH STATE, and `paintActions()` already wrote the test:** *if `stateOf()`
would still answer the same word, it is a modifier.* It would. The class genuinely has no record and no
covering event, so the state is `NOT_TAKEN` and stays `NOT_TAKEN`. Out-of-term is carried **alongside**
the state the way `future` is — one extra argument, one extra column class, one different chip word —
and `stateOf()` learns nothing about terms. That is not tidiness: `stateOf()`'s four-line precedence is
the structural protection for history (a record is answered before the calendar is consulted), and a
fifth branch inside it is a fifth way for a term-date edit to change what a recorded day means.

**Deliverables**

- **One predicate, in the module that owns terms.** `src/classes.js` holds `terms[]` and
  `getSelectedTerm()`; the answer to *which of this class's terms contains this date* belongs there and
  is exported from there. **Do not add a date predicate to `src/attendance.js`** — it already has a
  private `termHasDates()`, and `src/date-text.js`'s header is a thousand words about what five copies
  of one date function cost this project. Decide deliberately whether that private one composes with
  the new export or stays as it is, and write which in a comment at the point of departure.
  - **`start` and `end` are inclusive at both ends**, and the comparison is a string compare on
    `YYYY-MM-DD`, which is what `meetingRecords()` and every other range read here already does. **No
    `new Date()` anywhere near it** — `parseISO()` and `src/date-text.js` both carry the long version of
    that scar, and a bound that is a day out is a bound that locks the first day of the term.
  - **A term carrying only one of the two dates is not a bound.** Half-typed dates are a state a teacher
    passes through, and a term with a `start` and no `end` must not seal the rest of the year.
- **The third gate, beside the two that exist.** `writableDate()` answers the clock and `coveredDay()`
  answers the calendar; this one answers the terms, and it is written the way `coveredDay()` is written
  — `!recordFor(...) && !inAnyTerm(...)` — because it is the same rule protecting the same history.
  Every writer that takes a date passes it. **Enumerate them out of the file rather than trusting a list
  written here**; at booking they are the six guarding on `writableDate(on)`, plus `editPastDay()`.
- **The column says it is out of term, and says which way it is out.** Carried alongside the state, not
  instead of it, so a day off in July is still `covered` and still reads as one — the same precedence
  `future` has, for the identical reason stated at `stateChip()`: *what the calendar says about a day
  is more useful than the fact that the day is ahead.* The chip word is **`Off term`**, inside the two
  or three syllables 72px holds. The **reason** goes where a covered day's reason goes — the head's
  `title` and accessible name, and the state line above the grid — and it names the side: before the
  first term, after the last, or between two terms that it names.
- **No control in an out-of-term column head.** The 🚫 creates a record and the ✏ opens a day whose every
  write the new gate would refuse. `dayHead()`'s own argument about a future column is the argument here
  word for word — *a control that looks live, takes a tap, and does nothing* — so the head returns with
  no button, and `COVERED` stays exempt exactly as it is for `future`.
- **The cells go inert and quiet.** A `<span>`, the `·` glyph, and the neutral future tone rather than
  the untaken amber: `?` means *you have a hole to fill*, and last June is not a hole. The accessible
  name says out of term in words, because a screen-reader user gets none of the wash.
- **`paintActions()` answers it in the shape it already answers `DID_NOT_MEET` and `COVERED`** — state
  line, a note saying **why** and **where the fix lives**, and one door. The door is the **term editor**
  (`data-term-manage`), which is `daysOffDoor()`'s pattern aimed at the screen that owns the dates.
  *An app that greys a screen out without saying what would un-grey it is an app she has to guess at
  with a class walking in* — dayHead()'s complaint, and it binds harder here, because the teacher most
  likely to meet this screen is the one who has not typed her term dates yet.
- **The home card.** `stateSummary()` decides the words for the card and the grid both, and that is the
  one place this answer is written. Its own quiet palette in `src/home.css`, never the untaken amber.
- **A stylesheet class of its own**, its values **copied** from the future column's rather than shared —
  same neutral to the eye, its own name, so the two can diverge later without a hunt. Colours inline,
  per `CLAUDE.md` § Conventions.
- **Bump `CACHE` in `sw.js`.** Every file this touches is in `SHELL`; without the bump no device sees any
  of it.
- **`TESTING.md` lines and the `CHANGELOG.md` entry**, per the maintenance protocol.

**Acceptance**
- [x] With terms typed as Aug 28 – Oct 31, the Aug 18 column draws **no tappable cell and no button**,
      reads `Off term`, and the state line above the grid names the term it is before and offers the
      term editor. Driven, not reasoned about.
- [x] **Aug 28 and Oct 31 are themselves markable** — the bound is inclusive at both ends, proved at
      both ends rather than at one.
- [x] **Nov 1**, between a term ending Oct 31 and one starting Nov 3, is locked and its reason names
      **both** terms.
- [x] A date carrying marks **written before this landed** stays fully editable on an out-of-term day:
      a mark can be changed and a drop can be undone. This is decision 2, and it is the line most likely
      to be lost in implementation.
- [x] Every writer **refuses** an out-of-term date handed to it directly — not merely lacks a button for
      it. Driven through WO-2.5's keyboard path and through a hook fired at a stale DOM, which is the
      pair `writableDate()`'s own comment says these gates exist for.
- [x] A class with **no** term dates, and a class with a `start` and no `end`, both behave exactly as
      they do today — nothing locks. **Both cases**, because they fail differently.
- [x] A `no-school` event on a day that is also outside every term still reads as **covered**, with its
      own title — the calendar outranks this the way it outranks `Ahead`.
- [x] The home card for an out-of-term day says so and is **not** amber; `stateSummary()` is the only
      place those words are decided, shown by the card and the grid agreeing.
- [x] `node tools/verify-shell.mjs` green, its count recorded, with **at least one mutation proof**:
      deleting the new gate turns it red and names it.
- [x] 👤 On the iPad, **force-quit from the app switcher first** (`CLAUDE.md`): portrait on a day before
      the term shows one column, greyed, with nothing to tap and the reason readable without hunting.

**Traps** — **the selected term is not the bound**, and a reader who reaches for `getSelectedTerm()`
here has quietly rebuilt the thing decision 1 refused; that tab decides what is counted. **Do not put
this in `stateOf()`** — the modifier test is quoted above, and the four-line precedence it would join is
the structural protection for history. **Inclusive at both ends, string compare only.** **A term with
one date typed is not a bound**, and the teacher is mid-keystroke when it happens. **The record-wins
half is the half that gets dropped under time pressure**; drop it and the owner's own Aug-18 taps become
unreachable from the app while still sitting in every year total. **Do not limit paging back to the
first term's start** — the window is what is DRAWN and the gate is what is WRITTEN, kept apart since
WO-2.1 precisely so a change to one could not become a change to the other; a locked column you can
*see* is the feature. **And check the diffstat before committing** (`plans/dispatch-retro.md`,
WO-2.49): a phase file silently rewritten to CRLF blinds `--tick` to every box above.

**Out of scope.** The end-of-term switch prompt — that is **WO-2.51**, and it depends on this one's
predicate. Assignment and due dates outside a term, which is a gradebook question with its own answer.
Any limit on how far the pager walks. And **nothing migrates**: records already sitting outside a term
stay exactly where they are, editable, uncounted by any term, and that is decision 2 working rather
than a gap.

## WO-2.51 — the term ended and the screen never said so

**Ship** 2 · **Status** ✅ DONE — 2026-08-18 · **Size** S · **Depends on** WO-2.50 · **Blocks** nothing
**Closes roadmap** Phase 2 → *(no box. Booked 2026-08-18 in the same sitting as WO-2.50 and out of the
same owner report — the second half of what she asked for.)*

**Owner-asked, 2026-08-18, in one sentence:** *at the end of the term, a reminder to move to the next
term should pop up.*

**Why it exists.** Nothing in this app ever moves a teacher from one term to the next.
`getSelectedTermId()` resolves a stored `planbook_` preference and, when it names nothing that exists,
falls back to **the first term in the list** — never to the term that contains today. So the tab stays
where she left it in August until she notices something and taps. What she notices is a **number**: the
counts, the percentage and the meeting total on the attendance screen and in both reports are all scoped
to the selected term, so a week into Q2 the screen is quietly reporting Q1 while she marks Q2.

**WO-2.50 makes this louder rather than quieter, and that is deliberate.** Its decision 1 says the
selected tab must never bound what is writable — so on the first Monday of Q2 with the Q1 tab still up,
every mark lands correctly in the ledger and every number above it describes a term that ended. Nothing
breaks, nothing warns, and the failure is pure arithmetic. That is the gap this row closes: **WO-2.50
refuses days that belong to no term; this one speaks up about days that belong to a term she is not
looking at.**

**The form, decided with the owner: a banner, not a modal.** `paintBanner()` already owns the band above
the grid that says *you are not on today* — full width, coloured edge, one button on it, and it comes
back every paint until the condition is gone. That is what a rollover needs. A modal costs a tap at the
classroom door on a morning she is busy, needs a *don't ask again* to be bearable, and a dismissed modal
is a reminder that has been dismissed. A banner that will not go away until she switches — or until the
condition stops being true — is the reminder she asked for without the interruption.

**Deliverables**

- **The condition, off WO-2.50's predicate and nothing new.** Today falls inside a term of the open
  class that is **not** the selected one. If today falls in **no** term, this says nothing at all —
  WO-2.50's screen is already saying it, and two bands disagreeing about the same day is worse than
  either.
- **One band, and the off-today message wins it.** A teacher paging back into October must not be told
  to move to Q2 while she is looking at Q1's own days; the existing banner describes the day on screen,
  which is the more immediate fact, and this one reappears the moment she is back on today. Write that
  precedence down where `paintBanner()` decides it.
- **The sentence names both terms and the button names the destination** — `Switch to Quarter 2`, taken
  from `term.label`, which is the only place in this app a quarter is ever named (`docs/data-model.md`:
  term ids are opaque and nothing switches on one). A class on trimesters must read correctly with no
  code change, and that is the test of whether the label was used or a word was invented.
- **Nothing switches by itself.** The selected term is the teacher's, held per class in a `planbook_`
  preference, and an app that moves it for her is an app that moved it while she was part-way through
  entering the last week of Q1. The switch goes through the same route the term nav uses, so the repaint
  chain WO-2.17 and WO-2.18 built runs — a second way to change the selected term is a second thing for
  those checks to miss.
- **`TESTING.md` lines and the `CHANGELOG.md` entry.** `sw.js` `CACHE` bump if anything in `SHELL` moves.

**Acceptance**
- [x] With terms Q1 ending Oct 31 and Q2 starting Nov 3, a document whose today is Nov 4 and whose
      selected tab is Q1 shows the band, naming both terms, with a button reading `Switch to Quarter 2`.
- [x] Tapping it selects Q2, the band goes, and **the counts, the state line and the totals repaint** —
      the surfaces WO-2.18 enumerates, checked the way that work order checks them.
- [x] With Q2 already selected on Nov 4, there is **no band**. With today inside no term at all, there
      is **no band** — WO-2.50's screen owns that day.
- [x] Paged back to an October column, the **off-today** band is the one shown; returning to today brings
      this one back. One band at a time, proved in both directions.
- [x] Terms labelled `Trimester 1` and `Trimester 2` produce the same behaviour with those labels in the
      sentence and on the button — no quarter vocabulary anywhere in the output.
- [x] Nothing changes the selected term without a tap: driven by loading a document whose today is in
      Q2 with Q1 selected, and reading the preference back **unchanged** until the button is pressed.
- [x] `node tools/verify-shell.mjs` green with its count recorded, and one mutation proof.
- [x] 👤 On the iPad, force-quit first: the band is readable at a glance in both orientations and its
      button clears 44px under `@media (pointer: coarse)`.

**Traps** — **do not switch the term for her**, however obvious the right answer looks; the preference
is per class and per device on purpose. **Do not fire on a day that is in no term** — that is WO-2.50's
sentence and this one would talk over it. **`term.label` or nothing**: a hardcoded `Q1`/`Q2` anywhere is
the one thing `docs/data-model.md` says a sweep looks for, and it makes the app unsellable to a teacher
on semesters. **And check the diffstat before committing** (WO-2.49).

**Out of scope.** A warning *before* a term ends (*Quarter 1 ends Friday*) — that is a calendar
lead-time question, and Phase 6 owns the event kind that carries it. Grades-due reminders. Anything that
creates, edits or reorders terms.

## WO-2.52 — the register opens on the term, not on the clock

**Ship** 2 · **Status** ✅ DONE — 2026-08-19 · **Size** L · **Depends on** WO-2.50 · WO-2.51 · **Blocks** nothing
**Closes roadmap** Phase 2 → *(no box. Owner-asked 2026-08-19, out of the screen the two rows above it
left behind.)*
**Takes from WO-2.51** its *nothing switches by itself* ruling, reversed with the owner in the same
sitting — see **Deliverables** § the jump.

**Owner-asked 2026-08-19, from `https://planbook.hwgteach.com/`:** *instead of showing all dates, it
should only show dates in the selected term, starting with the earliest term date closest to today.
Today is 8/18 but our term starts on 9/2, so I should see a locked 9/2 that I can pre-edit using the
edit interface — not 8/18 — and maybe a bar at the top that says this term opens in x days. It should
also just jump to the next term when that date arrives.*

**Why it exists.** WO-2.50 gave this screen a term bound and WO-2.51 gave it a voice about the term
that holds today. Neither moved the thing both of them are about: **the strip is still anchored on the
clock.** `visibleColumns()` walks weekdays back from `todayISO()`, `futureLimit()` measures the forward
stop from `todayISO()`, and `writableDate()` refuses every date after it. So on 2026-08-19, a fortnight
before her first term, the register draws six columns that are every one of them outside every term:
greyed end to end, no tappable cell, no control but the door to the term editor. **WO-2.50 is working
exactly as specified and the result is a screen with nothing on it.** The teacher who opens her
register to get ready for September is shown six dead days and told to come back later.

**What the fix is, in one sentence: the window follows the TERM and the gate follows the CLOCK, except
where the term says otherwise.** WO-2.1's separation — the window is what is DRAWN, the gate is what is
WRITTEN — is what makes most of this cheap, and it is not being given up. Three of the four decisions
below only move the drawing. The fourth moves the gate, deliberately, and is narrowed so that it can.

**The four decisions, taken with the owner 2026-08-19, each one written here because each one reverses
something this repo already has in writing.**

1. **A future day INSIDE A TERM OF THE CLASS becomes writable.** This overturns `writableDate()`'s
   founding sentence — *marking Friday's attendance on Wednesday is a mistake rather than a feature* —
   and it is narrowed rather than deleted. A future day outside every term is refused exactly as it is
   today, which is every future day of a class whose term dates are not typed. **The feature is paid
   for by typing the dates**, and a class with no dated terms behaves as it does now, to the keystroke.
2. **The selected term moves by itself, ON ARRIVAL AND NOWHERE ELSE.** This overturns WO-2.51's
   deliverable *Nothing switches by itself* and its Trap *do not switch the term for her*. What that
   ruling was protecting is the sentence it was argued with — *an app that moves it for her is an app
   that moved it while she was part-way through entering the last week of Quarter 1* — and arrival is
   the one moment that cannot be true of. It goes in `resetRegistry()`, beside the five other things
   every arrival already resets. **Nothing moves while the screen is open.**
3. **The term is a soft wall.** The strip OPENS inside the term; `◀ Earlier` still walks out of it and
   the days out there stay greyed `Off term` exactly as WO-2.50 draws them. A hard wall would be the
   window enforcing a rule instead of the gate, which is the one thing WO-2.50's own Traps line
   forbids: *a locked column you can see is the feature.*
4. **The bar speaks in both directions** — before a term and after one. A finished term browsed back
   to in February has the same question to answer as one that has not started, and the answer *this
   term ended on October 31* is the same sentence pointing the other way.

**Two costs, on the record before a line is written.** A pre-marked day is a **RECORD**, so Sep 2 is a
recorded meeting from the moment it is marked on Aug 19 — in the term percentage, in the year total and
in both reports, for a class that has not met. That is not a defect of this work order, it is what
marking a day MEANS in this data model, and it is the reason decision 1 is narrowed to days the teacher
has said are school days. And on a day when today is off-term the anchor day is live by default, so
*Everyone's here* is one tap from taking a class that has not happened; the banner and the date heading
above the grid are what make the day it would land on unmissable.

**Deliverables**

- **Three derived dates where there is one, all in `src/attendance.js` beside `editDate()`, none of
  them stored.** They are re-derived every paint the way `futureLimit()` already is, so nothing here
  can go stale across a midnight, a year switch or a restore.
  - **`anchorDate()` — the day the strip is BUILT FROM.** Today when the **selected** term contains
    today, when it is undated, or when there is no term at all; `term.start` when today is before it;
    `term.end` when today is after it. **It reads `getSelectedTerm()`, and that is allowed here and
    only here, because it bounds what is DRAWN.** WO-2.50's decision 1 — the selected tab must never
    bound what is written — is untouched and is checked below.
  - **`focusDate()` — the day the screen is ABOUT.** The unlocked day if there is one, else the anchor.
    This is what `paintActions()` describes and what the date heading reads. Without it the heading
    says *Wednesday, August 19* over a grid whose only column is September 2, which reads as a bug.
  - **`editDate()` — the day that ACCEPTS WRITES.** The unlocked day if there is one; else the anchor
    **when the anchor is today or later**; else nothing at all. That last clause is what keeps February
    honest: browse back to Quarter 1 in February and the anchor is Oct 31, a past day, which must stay
    **locked until the ✏️ is pressed** like every other past day. It answers `''`, which matches no
    column, so every existing `date === editDate()` comparison goes on working unchanged.
- **`visibleColumns()` walks from the anchor.** `weekdayAt()`, `dayColumns()` and `dayColumnCount()`
  do not change — they already take an origin and have simply always been handed today. `pageDaysBack`
  is now weekdays back **from the anchor**, and its comment says so.
- **The forward stop moves with the anchor.** `futureLimit()` becomes **`forwardLimit()`**: it walks
  from `anchorDate()` rather than from `todayISO()`, and the horizon is the furthest of the last
  calendar event **and the selected term's `end`**. Without the second half the strip opens on Sep 2
  with `Later ▶` dead on arrival, because the old horizon is measured from a today that is off screen.
  Keep the single walk; its comment says why it is not asked per index. `pageDays()`'s clamp and
  `paintPager()`'s `later.disabled` follow it, and `Later`'s disabled sentence gains the case it now
  has — *this term ends on October 31* is a different fact from *there is nothing further to look at*.
- **One gate, one edit.** `writableDate(date)` takes the class: *ISO-shaped, and either on or before
  today or inside a term of this class*, off `termContaining()` — **any term, never the selected one**,
  which is WO-2.50 decision 1 surviving the change that is most likely to break it. The rewritten
  header states the departure at the point of departure and names what still governs: every day that is
  in no term is refused by the same sentence as before. Every writer already has the class in hand, and
  a fourth gate spread across nine call sites would be nine chances to forget one.
- **One `writable` flag per column, computed where `editable` already is** — in `renderAttendance()`,
  in `paintColumn()` and in `renderRows()`'s `perColumn` map, which are the three places that already
  hoist `cover` and `offTerm` for the same reason. `editable` becomes `writable && date === editDate()`.
  **`dayHead()` takes it and draws the ✏️ on any writable column that is not the edit date**, which
  collapses its two early returns into one test that is *the same predicate the writer uses* — the rule
  this file states three times over. It also closes the trap in the obvious shortcut: `offTermOf()`
  answers null for a class with **no dated terms**, so a head keyed off `offTerm` alone would draw a
  live-looking pencil on a future day the gate then refuses.
- **The 🚫 stays on today's column and nowhere else.** A class that will not meet next Thursday is a
  calendar event, and WO-2.3 already owns that; `dropClass()` writes a record, and a record is not how
  the future says a class did not meet.
- **The names follow the meaning.** `editingPast` → `editingDay`, `editPastDay()` → `editDay()`,
  `lockPastDay()` → `lockDay()`. A function called `editPastDay` that opens September 2 is the kind of
  name WO-3.20 spent a whole work order removing. **The DOM hooks do not move** — `data-attendance-edit`
  and `data-attendance-lock` are the contract `src/shell.js`'s census documents. This reaches
  `tools/verify-shell.mjs` in about twenty places, which is being edited anyway: its mutation proof
  asserts `acceptedPast.moved.editPastDay === true` beside `acceptedToday === false`, and the
  future-in-term case has to join that pair.
- **`editDate()`'s midnight guard is rewritten**: clear the unlocked day when it equals the anchor —
  there is nothing to unlock on the day the screen is already on. The old `>= today` test throws away
  every future unlock the instant it is made, and it is the single line most likely to be left alone.
- **The bar, and the precedence it joins.** `paintBanner()` already owns this band and already has the
  rule — **one band at a time**. In order:
  1. a day is unlocked → *You are editing September 2, 2026.* with the way back. Unchanged, and its
     condition becomes the unlocked day itself rather than a comparison with today.
  2. **the ANCHOR is not among the columns** → *Showing …* with a button back to it. This is the
     existing off-today band with `todayShown` replaced by `anchorShown`; **without that change it
     fires on Aug 19 and talks over the new message**, which is the one ordering mistake this
     deliverable exists to prevent.
  3. today is in a term that is not the selected one → **WO-2.51's rollover band, untouched.** It
     carries an action, so it beats a bare statement about the same fact.
  4. today is in **no** term of the class and the selected term is dated → the new band:
     *Quarter 1 opens in 14 days.* / *Quarter 1 ended on October 31, 2026.*
  5. nothing.

  **3 and 4 are mutually exclusive by construction** and are written adjacent so a reader can see that.
  WO-2.51 declined to speak on a day that is in no term because WO-2.50's grid was already saying it
  four ways; the anchor has now moved the grid into the term, nothing is saying it, and this band is
  what explains the date on screen.
- **The count is calendar days**, from a small `daysUntil()` beside `parseISO()` — rounded, with the
  comment about the 23- and 25-hour days that make rounding the right answer. `1` reads *opens
  tomorrow*. The finished side uses `plainDate()`, which already exists and carries the year, because
  this band is read months later. **The term is named through `termName()`** and never through a word
  invented here — a class on trimesters has to read correctly with no code change.
- **The presentation of a live future column.** `stateChip()` keeps `Ahead`, unlocked or not: the day
  still has not happened and it is still not an alarm. `cellFor()` keeps the `·` and the `future` tone
  when the column is unlocked and changes only the accessible name and the tooltip, to say the day can
  be marked early. Amber `?` is the *you have a hole here* colour and next Tuesday is still not a hole.
  `src/attendance.css` makes the `editing` treatment win over the `attendance-col-future` wash, so an
  unlocked future column reads as live rather than as greyed-with-buttons.
- **The jump, in the module that owns the preference.** `openTermForToday()` in `src/classes.js` writes
  `openTermIds` when `termContaining(cls.id, todayISO())` names a term other than the selected one. It
  **writes only** — no `refreshClassBar()`, no announcement — because the arrival paint that follows
  redraws the bar anyway, and a render from inside a function documented as not rendering is how a
  double paint starts. **It is called from `resetRegistry()`**, not from `src/shell.js`: that is *the*
  arrival function, its own comment already says every arrival starts on today unpaged and unfiltered,
  and it has two callers. One place to add this is one place to forget it; two is two.
- **`TESTING.md` lines and the `CHANGELOG.md` entry**, per the maintenance protocol, and **bump `CACHE`
  in `sw.js`** — `./` is entry one and `index.html` is not the only file in `SHELL` this touches.

**Acceptance**
- [x] Today 2026-08-19, one class, terms `Quarter 1` 2026-09-02 – 2026-10-31: the strip opens with
      **9/2 as its newest column**, the bar reads *Quarter 1 opens in 14 days*, and **no August column
      is on screen**. Driven in the harness, not reasoned about.
      *(Divergence, found by driving it 2026-08-19: the last clause is true in PORTRAIT and cannot be
      true in landscape. The strip walks weekdays BACK from the day it is built from, so a six-column
      window ending on 9/2 necessarily draws Aug 26 – Sep 1 behind it — greyed `Off term`, nothing
      tappable, no button — which is **decision 3's soft wall rather than a leak**, and it is what the
      👤 line below is asking about when it says "portrait draws one column and it is 9/2". So the
      harness asserts the newest column, today's absence and the band on the landscape grid, and takes
      a second reading at 834×1112 where one column is drawn and it is 9/2. The check that claimed the
      literal sentence was red on a correct app.)*
- [x] **9/2 is live with nothing pressed** — a cell tap marks it and the record lands on `2026-09-02` —
      and **9/3 is not**: it carries a ✏️, and it accepts marks only after that ✏️ is pressed.
- [x] `◀ Earlier` from 9/2 still reaches August, and every column out there is greyed `Off term` with
      nothing tappable in it. The soft wall, proved from the inside out.
- [x] `Later ▶` reaches 10/31 and is disabled there saying why, **on a document with an empty
      calendar** — so the stop being proved is the term's end and not a day off.
- [x] **A class with no dated terms behaves exactly as it does today**: the anchor is today, no future
      column carries a ✏️, there is no bar, and `writableDate()` refuses tomorrow.
- [x] **The selected term never bounds a write.** With Q1 ending Oct 31 and Q2 starting Nov 3, the Q1
      tab up and today Nov 4, marking today succeeds — WO-2.50's decision 1, re-proved against the one
      change most likely to have broken it.
- [x] Today Nov 4, preference on Q1: **arriving at the screen selects Q2** and the strip opens on today.
      Selecting Q1 by hand during that session **sticks**, shows WO-2.51's rollover band, and anchors
      the strip on **10/31, locked** — no cell tappable until its ✏️ is pressed.
- [x] **Nothing moves the term while the screen is open**: with Q2 selected and the screen painted,
      repeated repaints leave the preference unchanged; only an arrival moves it.
- [x] Terms labelled `Trimester 1` and `Trimester 2` produce the same sentences with those labels. No
      quarter vocabulary anywhere in the output.
- [x] `grep -rn "editPastDay|lockPastDay|editingPast|futureLimit" src/ tools/ TESTING.md` returns
      nothing — the rename swept rather than shadowed.
- [x] `node tools/verify-shell.mjs` green with its check count recorded, and **one mutation proof over
      the new future-in-term branch of `writableDate()`**.
- [x] 👤 On the iPad, **force-quit from the app switcher first** (`CLAUDE.md`): on 2026-08-19 portrait
      draws **one column and it is 9/2**, the bar is readable at a glance without hunting, and the ✏️
      and the bar's button both clear 44px under `@media (pointer: coarse)`.
- [x] 👤 Pre-mark 9/2 on the iPad, then read the term percentage: the day counts as a meeting from that
      moment. The cost named in **Why it exists**, seen rather than assumed.

*Sat on the iPad 2026-08-19, force-quit from the app switcher first. **Both 👤 lines pass.**
So does the landscape reading the verifier raised as a design question rather than a defect: asked
whether Aug 26 – Sep 1 greyed behind 9/2 reads right against the owner's own *only show dates in
the selected term*, the answer was that it does. The anchor stays the NEWEST column and the window
goes on walking back from it — decision 3's soft wall, settled on the glass rather than from the
Deliverables.*

**Traps** — **the anchor is the SELECTED term and the gate is ANY term**, and the whole of WO-2.50
decision 1 is that those are two different questions; a reader who reaches for `getSelectedTerm()` in
`writableDate()` has rebuilt the defect that work order refused, and the acceptance line above is there
because it is one keystroke away. **`futureLimit()` cannot stay measured from today** — the symptom is
a `Later ▶` that is dead the moment the anchor is not today, and it will look like a paging bug rather
than a horizon bug. **The old midnight guard eats every future unlock**; rewrite it in the same edit
that allows one. **Do not draw the ✏️ off `offTerm`** — a class with no dated terms answers null there
and would get a pencil the gate refuses, which is the exact *looks live, takes a tap, does nothing*
control this file refuses three times in writing. **The banner order is load-bearing**: the off-anchor
band must not fire on an unpaged Aug 19, or the new message never appears at all. **`term.label` or
nothing.** **And check the diffstat before committing** (WO-2.49) — this touches `tools/verify-shell.mjs`,
which is the file a CRLF rewrite hides best.

**Out of scope.** A month or week calendar view, and anything that draws term boundaries on one —
Phase 6 owns that, and WO-6.2 already promises term start and end as derived events. Any change to the
home screen, whose cards are about today per class and stay that way. A warning *before* a term ends,
which WO-2.51 already booked to Phase 6. Validating the term date fields against each other — the
header of `src/classes.js` refuses that by name, and nothing here needs it. Sorting or repairing terms.

---

## WO-2.53 — the rows detail panel says what the row already says

**Ship** 2 · **Status** ✅ DONE — 2026-08-20 · **Size** L · **Depends on** WO-2.6 · WO-2.10 · WO-3.7 · **Blocks** nothing
**Amends roadmap** Phase 2 → *"Timestamps on tardies and dismissals, and a note on any mark"* — the note
survives and its writer is untouched; **where it is typed moves**, so the box's promise is re-pointed
rather than repealed. The *(italic paren)* it owes `ROADMAP.md` is a hand edit at tick time.
**Takes from WO-3.7** the ruling it wrote about this exact row, reversed with the owner in the same
sitting — see **Why it exists** § the seventh control.

**Owner-asked 2026-08-20, reading the deployed app:** *is the attendance details button superfluous?
Most of the information is already written on the screen elsewhere except for the Year counts. I don't
need the year count at a glance. If that button instead jumped me to the "Grades for []" I could see it
there when reviewing more information about the student. Instead, that profile page is two clicks away.
I would add the year at a glance to the attendance history modal, too. Don't we want it in place BEFORE
we build a habit around what we're replacing?*

**Why it exists.** The ⋯ at the end of a name opens a panel that, **on the state every row is in at the
start of every period, contains nothing the screen does not already say.** `paintDetail()` gates the
note field on `entry && code !== UNCONFIRMED` and the un-confirm on `record && code !== UNCONFIRMED`, so
on an unconfirmed row the panel is the name (on the row), the date (the column heading), the term counts
(under the name), *Not confirmed* (the `?` in the cell), a hint, and the year counts. **One new number
and a sentence, twenty-six times, before the first student is marked.** WO-2.10 built it when the panel
was assumed to be carrying the note and the un-confirm on every row; the two gates that make it hollow
were added in the same work order and nobody read them back against the empty case.

**The year counts are already one click away and this work order adds nothing for them.** The owner
asked for the year at a glance in the history dialog and `attendance-report.js` has painted a **Whole
year** row under every term row since WO-2.6 — `totalsRow('Whole year', attendanceTotals(...))`, the
same P/T/A/E/D/Meetings/Attendance columns. Written down here so that a reader who finds no deliverable
for the owner's second sentence does not conclude it was dropped. **Verify it and leave it alone.**

**The seventh control, and why this is not overturning WO-3.7.** The reason the grade screen is two
clicks from the registry is a ruling, not an oversight: `attendance-report.js`'s own comment says the
door was put *"HERE, one step further in"* because the name was already spoken for and `historyDoor()`
*"records why it must not become a seventh control on a row whose width is budgeted in day columns."*
That argument is untouched. **This adds no control** — it re-points the existing sixth one, which
already sits inside the name cell and already costs no day column. WO-3.7 did not consider it because
in August the ⋯ was believed to be doing work. It is the option that ruling did not have.

**And the habit argument is the reason this is next rather than deferred.** The first instinct was
`⏳ DEFERRED` — do not rewire the critical-path screen thirteen days before teaching with it. The owner
reversed it and the reversal is right: after Sep 2 there is a term of muscle memory invested in a button
that is being removed, and the change gets more expensive every week rather than less. **Rewiring costs
least while there is no habit to unlearn.**

**Deliverables**

- **The ⋯ becomes a door to that student's grade detail, and it costs no new hook.**
  `data-student-detail` is already delegated in `src/shell.js` — the dialog's own door carries it — and
  `showStudentDetail(studentId, opener)` already handles an opener that is **not** inside a modal
  (`opener.closest('.modal-overlay')` answers null and nothing is closed). So the registry gains a
  second element carrying an existing hook and `src/shell.js` gains **no routing line at all**.
  - **It stops being a toggle.** `aria-pressed` comes off — there is no pressed state once there is no
    panel — and `aria-haspopup="dialog"` must **not** go on: this navigates to a screen, not a dialog,
    and the name beside it is the one that opens a dialog. The pair would then be lying in opposite
    directions.
  - **`⋯` goes.** It promises *more of this, here*, and this button now leaves the screen. The
    deliverable's proposal is **`›`**; the reading on the glass settles it (👤 below). Rejected without
    a reading: a **word** — `attendance.css`'s cap block has the arithmetic, the name cell is `nowrap`
    and its min-content is a floor the browser widens the *table* to honour, so a label here is paid
    for in day columns. Also rejected: **the student's grade as the button** — a percentage per student
    on the screen most likely to be projected is a disclosure to the room, and this work order is not
    the place to decide that.
  - **The class rename follows the meaning**: `.attendance-detail-btn` → `.attendance-student-door`,
    and the 44px floor under `@media (pointer: coarse)` moves with it unchanged. The coarse block's own
    comment names the ⋯ as *"the only tappable thing"* in `.attendance-student-cell` and *"takes its
    44px from `.attendance-detail-btn` below"* — both halves stay true of the new name and the sentence
    is rewritten to say it.
- **The note and the un-confirm move into the history dialog, and the writers do not move.**
  `setNote()` and `unconfirmStudent()` in `src/attendance.js` are unchanged, and so is their routing:
  `data-attendance-note` + `data-attendance-note-date` are answered by the `input` listener and
  `data-attendance-unconfirm` by the click listener, both delegated at the document. **Only where the
  elements are painted changes.** No second writer, no second hook, no third gate.
- **`src/attendance-report.js` gains its first writers, and its header says so at the point of
  departure.** That file promises *"Read-only, all of it: there is no writer in src/attendance.js that
  this file imports, and there is no path through here that changes a mark."* That sentence becomes
  false and must be **rewritten rather than left standing**: exactly two writers, named, imported from
  the module that owns the ledger, and no reader in this file recomputing what they wrote. `wo-sweep.mjs`
  makes no structural assertion about this file — checked — so the invariant is prose, which is why
  falsifying it silently is the likeliest damage here.
- **One block, high in the dialog, about the day that accepts writes.** It carries the same four cases
  `paintDetail()` carries and **no new capability**: the mark in words with its time; the note field
  when there is an entry and it is confirmed; the un-confirm when there is a record and it is confirmed;
  and the two existing hint sentences otherwise. Its date is `editDate()`, which is the only day the
  registry has ever let a note be typed on — a past note still wants its ✏️ first, exactly as today.
  When `editDate()` answers `''` the block is not drawn.
  - **It sits above *Term by term*, under the pass summary**, because
    `attendance-report.js` already argues this placement in its own words for the two things beside it:
    *"a teacher who opened this dialog to talk about one child should not have to scroll a term of dates
    to find either."* A note on today's mark is the third thing that sentence is about.
- **An un-confirm from inside the dialog repaints the dialog as well as the grid.** `afterAttendanceChange()`
  already redraws the registry behind it. What is new is that **four things in the open dialog go stale
  on that write** — the percentage in the head, the open term's row, the *Whole year* row, and the
  day-by-day table — and they are the ones a dispatch will forget, because the screen underneath
  visibly updates and looks like the whole answer. The note field must **not** trigger a repaint: the
  `setNote()` seam already documents why (re-rendering takes the caret out of the field being typed
  into) and that reasoning survives the move intact.
- **The registry side is a deletion, and the count comment is part of it.** Out go `detailFor`,
  `toggleDetail()`, `paintDetail()`, the `paintDetail(totals)` call in `renderRows()` and the shared
  totals threaded into it, the four resets of `detailFor`, `detailButton()`'s toggle half, the
  `data-attendance-detail` row in `src/shell.js`'s census, and every `.attendance-detail*` rule in
  `src/attendance.css` including its coarse-block entries. **The view-state header says "Seven values"
  and becomes six** — that comment already carries the scar for exactly this (*"it is a number in a
  comment, which is the kind that goes stale silently. Counted, not guessed"*), so leaving it at seven
  is the one failure this file has pre-written.
- **Two comments describe machinery that will no longer exist.** `selectableRows()`'s *"The detail
  panel's own `<tr>` carries no `data-attendance-row`, so it is never a stop"* stops being about
  anything, and the keyboard block's list of what no key does — *"pages the window or opens a row's
  detail"* — loses its last clause. Both are load-bearing documentation of a delegation seam and both
  go red on a reading rather than on a run.
- **`tools/verify-shell.mjs`**: the detail-panel checks move to the dialog rather than being deleted —
  the note round-trip, the un-confirm, and the conditional cases. Add one that the registry row's door
  reaches the grade screen in **one** activation. **Record the new check count and reconcile
  `tools/README.md`** — a stale `check()` count there is what turned the sweep red in WO-3.26.
- **`TESTING.md` lines and the `CHANGELOG.md` entry**, per the maintenance protocol, and **bump `CACHE`
  in `sw.js`**.

**Acceptance**
- [x] On an unconfirmed row, **one activation of the row's door lands on the grade screen** for that
      student, with the breadcrumb naming them. No dialog opens on the way.
- [x] The name beside it still opens the history dialog, and that dialog still carries **Grades for
      \<name\>** and the **Whole year** row. Nothing the owner asked for in her second sentence was
      built, because both were already there.
- [x] **A note typed in the dialog lands on the same mark the panel wrote to**: type it, close the
      dialog, reopen it, and it is there; read it out of the document and it is on `editDate()`'s entry.
      The caret is **not** taken out of the field while typing.
- [x] **Un-confirm from the dialog** puts that student back to `?`, and **all five surfaces agree in one
      paint** — the dialog's head percentage, its open-term row, its *Whole year* row, its day-by-day
      table, and the grid behind it.
- [x] The four conditional cases are proved in the dialog, not reasoned about: a confirmed `A` gets the
      note field and the un-confirm; a confirmed present gets the un-confirm and the *present is stored
      as no mark at all* sentence; an unconfirmed student gets the *tap their question mark* sentence
      and neither control; a day with no meeting draws no block.
- [x] With `editDate()` answering `''` — paged back off the edit date, or a past day still locked — the
      dialog draws **no** write block, and there is no path through it that changes a mark.
      *(**Read narrower than written, and the reading is in the result file.** Paging the window back
      does not make `editDate()` answer `''` — the anchor does not move when the window does, so the
      day that accepts writes is still today and the block is still drawn, naming that day. The state
      this line is about is reached the way WO-2.52 describes it: a selected term that has ENDED puts
      the anchor on a past day, that day is locked until its ✏ is pressed, and `editDate()` answers
      `''`. That is what the harness drives.)*
- [x] `grep -rn "attendance-detail\|detailFor\|toggleDetail\|paintDetail" src/ tools/ index.html TESTING.md`
      returns nothing. The panel swept rather than shadowed.
- [x] `src/attendance.js`'s view-state comment says **six**, and `grep -n "Seven values" src/attendance.js`
      returns nothing.
- [x] `node tools/wo-sweep.mjs` green — the hook census loses `data-attendance-detail` on both sides in
      the same edit, so the one-way diff stays empty.
- [x] `node tools/verify-shell.mjs` green with its check count recorded and `tools/README.md` reconciled
      to it.
- [x] 👤 On the iPad, **force-quit from the app switcher first** (`CLAUDE.md`): the door clears 44px
      under a thumb, and **the glyph reads as "go to this student" rather than as "more here"** — this
      is the reading that settles `›`, and a different glyph coming off the glass is the answer, not a
      divergence.
- [x] 👤 Mid-period rehearsal on the iPad: mark a student tardy, add a note through the dialog, and get
      back to the grid — **without losing your place in the list**. This is the trade the panel used to
      buy (it opened in the row, never over it) and it is the one thing this work order spends.

**Traps** — **the tempting wrong answer is a button that does two things**: keep the panel on marked
rows and go to grades on unconfirmed ones. It reads as thrift and it is a control whose destination
depends on state the teacher cannot see before she taps, on the screen with the least time to spare.
One button, one destination. **Do not put `aria-haspopup="dialog"` on the door** — the name next to it
has it correctly, and two adjacent controls making opposite promises is worse than either being wrong
alone. **Do not add a routing line to `src/shell.js`**: `data-student-detail` is already delegated and a
second branch answering the same attribute is the kind of duplicate this repo's census exists to catch.
**The dialog's read-only promise must be rewritten, not left standing** — no harness asserts it, so a
false header here survives every green run. **The four stale numbers in the open dialog are the forgotten
half of un-confirm**, because the grid behind it repaints and looks like the whole answer. **`setNote()`
must still not repaint.** **The view-state count is pre-scarred** — six, counted. **And check the
diffstat before committing** (WO-2.49): this touches `tools/verify-shell.mjs`, the file a CRLF rewrite
hides best.

**Out of scope.** Editing a note on a **past** mark without unlocking its column first — that is a
capability the registry has never had and adding it here would hide a new feature inside a relocation.
The student's grade, or any signal about it, drawn on the registry row: a number per student on the
screen most likely to be projected is a disclosure decision, and Phase 4 owns what "needs attention"
means. Any change to the grade screen itself — it is the destination and it is not touched. Any change
to `historyDoor()` or to what the name opens. Presentation mode, which has nothing to suppress on this
row: the avatar carries initials and a colour derived from the id, and the door carries a name that is
already on screen.

---

## WO-2.54 — `Today` goes to the term, and there is no way back to today

**Ship** 2 · **Status** ✅ DONE — 2026-08-20 · **Size** M · **Depends on** WO-2.50 · WO-2.51 · WO-2.52 · **Blocks** nothing
**Closes roadmap** Phase 2 → *(no box. A defect in what WO-2.52 shipped, reported off the deployed app
three days later.)* **Widens WO-2.52's** *jump* — the writer it added moves the term when a term HOLDS
today, and this is the case where none does.

**Owner-reported 2026-08-20, from `https://planbook.hwgteach.com/`:** *If you're on a term other than
the first one, and you hit the "today" button it brings you to the wrong date. Right now, if I hit
"today" in quarter four, it brings me to the first day of quarter four not the actual first day of the
year.*

**Why it exists.** `Today` is not a control that goes to today. It resets `pageDaysBack` to 0
(`pageDays()`, `src/attendance.js`) and the date it lands on comes from `anchorDate()`, which since
WO-2.52 answers `term.start` for a selected term that begins after today. So with Quarter 4 up on
2026-08-20 the anchor is Quarter 4's first day, `Today` returns you to it, and **nothing on the screen
can get back to today or to the term today is nearest.** The label says `Today` by WO-2.52's own
deliberate choice — *the label stays `Today`, and the sentence under it tells the truth* — and the
tooltip does tell the truth, which is the whole of what that decision bought.

**The half that is worse than the report.** In exactly the state that needs it, the button is **off**:
`today.disabled = pageDaysBack === 0 && !editingDay`. Arrive on the Quarter 4 tab, page nothing, unlock
nothing, and the one control that could take you home is greyed out reading *You are on Apr 6, 2027*.
The teacher's route back is to work out which term holds today and tap its tab.

**And it is not only the button.** `openTermForToday()` (`src/classes.js`) is the arrival rollover, and
it gives up when `termContaining(cls.id, today)` answers null — which is every day in the gap between
two terms, every day after the last one, and **every day of the setup fortnight this app is being
readied in.** So on 2026-08-20 the register opens on whatever tab was last touched, six months from
today, and calls it correct. The report is one symptom of a rollover that only works from inside a term.

**The decision, taken with the owner 2026-08-20.** `Today` means today, and the term follows it: the
button moves the selected term to the one that **holds** today, and where no term holds today, to the
**nearest dated term** — at which point `anchorDate()`'s existing rule puts the strip on that term's near
edge with no change to it at all. On 2026-08-20 that is Quarter 1 anchored on 9/2, the first day of the
year, which is the date the report asks for. The same widening goes into the arrival rollover, because
the button and the arrival are the same question asked twice.

**What this must not undo, and it is one line of WO-2.52's acceptance:** *Selecting Q1 by hand during
that session sticks, shows WO-2.51's rollover band, and anchors the strip on 10/31, locked.* Browsing
back to a finished term is the feature, and a term tap still moves nothing but the tab. **The term moves
on an arrival and on a press of `Today`, and nowhere else** — both are a deliberate act, which is the
test WO-2.51's ruling was written with and the one WO-2.52 narrowed it to.

**Deliverables**

- **The writer widens and is renamed, in `src/classes.js`.** `openTermForToday()` → **`openTermNearToday()`**:
  the term containing today if there is one, else the nearest dated term, else no move. A name promising
  *for today* that answers Quarter 1 in August is the kind WO-3.20 spent a work order removing, and the
  sweep is four references — its definition, its import, its one caller, and the block comment at
  `src/attendance.js:383`.
  - **Nearest is measured off `outOfTermGap()`**, which already names the two sides and already answers
    null for a class with no dated terms: `after.start - today` against `today - before.end`, in calendar
    days, off the same `daysUntil()` WO-2.52 added. **Forward wins a tie** — a teacher opening her
    register in a gap is getting ready for what comes next, not revisiting what ended.
  - **It still writes only** — no `refreshClassBar()`, no announcement, no render. Both callers repaint,
    and a render from inside a function documented as not rendering is how a double paint starts.
  - **A class with no dated terms is untouched**, as everywhere else in this app: no term is nearest to
    anything, the writer answers false, and the screen behaves to the keystroke as it does today.
- **`pageDays('today')` moves the term before it draws.** The writer is called at the top of the
  `'today'` arm — before `renderAttendance()`, because the anchor, the totals and the strip are all
  derived from the selected term — and `refreshClassBar()` follows it when it moved, for the reason
  `resetRegistry()`'s comment already gives: a term moved after the bar is painted leaves the active mark
  on the term the teacher has just been moved off, with the counts under it describing the other one.
  **`'earlier'` and `'later'` move no term.**
- **One sentence out, and it names the term only when the term moved.** `pageDays()` already announces
  *Back to …* off `anchorDate()` re-read after the render, which is honest as it stands; the term
  landed in is added to that sentence when the jump happened — *Back to today in Quarter 1.* —
  and `selectTerm()`'s own announcement is not reached, so there is still one sentence per press.
- **The disabled test gains its third clause.** `Today` is off only when there is nowhere for it to go:
  unpaged, nothing unlocked, **and the selected term is already the one this button would choose.** The
  disabled tooltip stays *You are on …*, which is then true. This is the clause the pager's own
  WO-2.52-era comment predicts — *this screen now has two reasons a page control is off, and they are
  independent* — arriving as a third.
- **`Today` stays live in portrait**, refused-in-`pageDays` for `'earlier'`/`'later'` and not for this.
  It was already the way out of an unlocked column and it is now also the way out of a browsed term, on
  the orientation that cannot page at all.
- **`TESTING.md` lines and the `CHANGELOG.md` entry**, per the maintenance protocol, and **bump `CACHE`
  in `sw.js`**.

**Acceptance**
- [x] Today 2026-08-20, one class, four dated terms with Quarter 1 starting 2026-09-02: **the register
      opens on Quarter 1 anchored on 9/2 with the Quarter 4 tab stored as the preference.** The arrival
      half, driven rather than reasoned about.
- [x] From that screen, tap the Quarter 4 tab: the tab **sticks**, the strip anchors on Quarter 4's first
      day, and **`Today` is live** — pressing it returns the tab to Quarter 1 and the strip to 9/2, with
      one spoken sentence naming the term.
- [x] Today inside Quarter 1: `Today` behaves exactly as it does now — anchors on today, is disabled
      unpaged with nothing unlocked, and moves no term. **The ordinary day is unchanged, to the keystroke.**
- [x] **WO-2.52's February line survives:** today in Quarter 2, Quarter 1 selected by hand, the strip
      anchored on Quarter 1's last day and locked. `Today` is live there and is the way out; **a term tap
      still moves nothing but the tab**, and no repaint moves it.
- [x] Today in the gap between Quarter 1 (ends 10/31) and Quarter 2 (starts 11/3): arrival selects
      **Quarter 2**, the nearer side, and the band reads *Quarter 2 opens in n days*. With today one day
      past a term's end and two before the next's start, the forward side still wins.
      *(**Divergence, found by driving it 2026-08-20, and it is this line against the Deliverables above
      it.** Those give the measurement — `after.start - today` against `today - before.end`, forward
      winning a **tie** — and a tie-break decides nothing unless nearest is what decides. "One day past a
      term's end and two before the next's start" is the forward side being FURTHER by a day, so the two
      halves of this line cannot both hold. **The measurement is what shipped.** On the dates the line
      names it makes no difference: 10/31 is a Saturday and 11/3 a Tuesday, so the one day in that gap a
      teacher opens a register on is 11/2 — two days past the end, one before the start — where Quarter 2
      is the nearer side and this line's first sentence is exactly what the app does. The harness drives
      it three ways rather than one, because a single reading cannot tell a measurement from a build that
      always walks forward: forward when forward is nearer, the finished side when THAT is nearer, and
      forward on an exact tie. **Ruled by the owner 2026-08-20, after the iPad reading: nearest wins and
      the measurement stands.** What is wrong is this line's illustration, not the build — the sentence
      about the forward side winning when it is a day FURTHER is struck, and the decision paragraph's
      *nearest dated term* is what this work order shipped and what a later one should read.)*
- [x] Today after the last term ends: arrival selects the **last** term and anchors on its `end`, locked.
      There is no forward side and the walk does not fall through to no move at all.
- [x] **A class with no dated terms is untouched**: no jump on arrival, no jump on `Today`, and the
      disabled test reads exactly as it did before this work order.
- [x] `grep -rn "openTermForToday" src/ tools/ TESTING.md docs/` returns nothing — the rename swept
      rather than shadowed.
- [x] `node tools/verify-shell.mjs` green with its check count recorded and `tools/README.md` reconciled
      to it, and **one mutation proof over the nearest-term walk** — a build that only ever moves the term
      from inside one must go red.
- [x] `node tools/wo-sweep.mjs` green.
- [x] 👤 On the iPad, **force-quit from the app switcher first** (`CLAUDE.md`): in portrait, browse to
      Quarter 4 and get home in **one tap** on `Today`, which clears 44px under a thumb. This is the
      reading the report came off — the route back has to exist on the orientation that cannot page.
      *(Read 2026-08-20 by the owner, on the device, after a force-quit: `Today` live on the distant tab,
      one tap home with the tab and the strip moving together, 44px clear first attempt. **One reading
      the harness cannot take was added to it** — the new section drives a single class, so nothing
      asserts `openTermIds` is per class; moving one class's tab left the other four alone. A missing
      assertion, not a defect. See `TESTING.md`.)*

**Traps** — **the tempting wrong answer is `anchorDate()`**, which looks like the thing that is wrong and
is the thing that is right: it answers for the term it is given, and WO-2.52's whole soft-wall argument
rests on it. **What is wrong is which term it is given.** **Do not move the term on a repaint or on a
term tap** — that is WO-2.51's ruling and WO-2.52's narrowing of it, and a widening here that leaks into
either one takes the February case with it. **The disabled test is the half that will be forgotten**,
because the fix reads as finished the moment the button works when it is enabled — and the reported state
is one where it is not. **Order matters inside `pageDays()`**: move, repaint the bar, then render, then
announce off a re-read anchor; any other order announces or draws the term the teacher just left.
**`outOfTermGap()` answers null two different ways** — inside a term, and no dated terms at all — so the
containing test comes first and the no-terms case must not read as a gap with no sides. **And check the
diffstat before committing** (WO-2.49): this touches `tools/verify-shell.mjs`, the file a CRLF rewrite
hides best.

**Out of scope.** A way-home button on WO-2.52's band 4 — the pager already carries one, and a second
control doing one thing is what WO-1.13 retired the class selector over. Any change to what a term tab
does, to `anchorDate()`'s rule inside a term, or to the write gate. Sorting or repairing terms, and
validating one term's dates against another's — `src/classes.js`'s header refuses both by name, and the
nearest-term walk needs neither. Overlapping terms picking a winner: `termContaining()` already answers
the first match and this work order does not touch that.

---

## WO-2.55 — a tardy caught late has no way to say when it happened

**Ship** — · **Status** ✅ DONE — 2026-09-29 · **Size** S · **Depends on** WO-2.10 — the `at` this edits; WO-2.53 — the history dialog's write block it goes in; WO-2.8 — the pass a `D` can carry
**Closes roadmap** *(no box. A gap in WO-2.10's timed marks, found by the owner on 2026-09-28.)*

**Booked 2026-09-28**, owner-directed, from a question about what a past-day tardy writes. *"Sometimes
you just can't catch the tardy in the moment, so some method of editing it will be necessary."*

**What is missing.** `at` is written in exactly one place, `setMark()` in `src/attendance.js`
(~2196), and only when the column is today. So a `T` or `D` entered on a past day is
`{ "code": "T" }` with no time (`docs/data-model.md` § Attendance), and a tardy caught ten minutes
late today carries the moment of the tap, not the moment the student walked in. **Nothing in the app
can change `at` afterwards.** The history dialog's write block (`writeBlock()`,
`src/attendance-report.js` ~467) shows the time as part of the mark's label and offers only a note
field. The one workaround is cycling off `T` and back on today's column, which re-stamps to *now*.

**The rulings, taken with the owner 2026-09-28.**
1. **Not a dialog on the tap.** The cycle stays one tap per student with a class walking in. The time
   is corrected afterwards, in the history dialog, beside the note. That is where a mark's details
   already live, and `editableMark()` already gates which days can be written.
2. **No flag for a typed time.** A typed time is written to `at` in the same shape as a stamped one.
   No new field, no schema change, and every existing backup restores unchanged.
3. **`T` and `D` both get the field. A `D` that carries a `passId` shows its time read-only.** The
   pass log closed on that same stamp (`setMark()` ~2203), and two clocks for one dismissal would
   disagree. The field is replaced by a sentence saying the pass owns that time.

**Deliverables**
- **A writer, `setMarkTime(studentId, text, date)`, in `src/attendance.js`** beside `setNote()`, with
  the same gates (`writableDate()`, `offTermDay()`, a record, a mark on that student) plus: the code is
  `T` or `D`, and the cell has no `passId`. It writes `at` as a local ISO timestamp with offset, as
  `stampNow()` does, built for **the mark's own date** at the typed hour and minute, so a past day gets
  that day's offset rather than today's. An emptied field deletes `at`. It does not repaint the
  dialog, for `setNote()`'s reason. *(This read "It does not repaint" until the verdict, 2026-09-29.
  As built, it repaints the one grid column behind the dialog, because a time is drawn in the cell
  and a note is not. That column is not the surface the field is on. The verifier accepted it, it
  is argued above `setMarkTime()`, and the owner read no flicker on the iPad.)*
- **`editableMark()` hands over `canTime`** (`T` or `D`, no `passId`) and whether a `passId` locked
  it. The dialog decides nothing about writability, per WO-2.53's rule.
- **The history dialog's write block gains a time input** (`type="time"`) for `T` and `D`. It is
  pre-filled with the stored time when there is one and empty on a past day that has none. It carries
  its date on the element exactly as the note field does (`data-attendance-time-date`), is wired
  through `src/shell.js` beside the note listener, and meets the 44px coarse floor. A pass-linked `D`
  shows the time as text and one sentence instead.
- **`docs/data-model.md` § Attendance** rewords *"`at` is written only on today's column"*. What is
  true now is that the tap stamps only on today's column, and the teacher may type a time on any
  writable day.
- **Harness checks in `tools/verify/history-dialog-write.mjs`**: a typed time on a past-day `T` lands
  in the document with that date's offset; a typed time on today's `T` replaces the stamp; an emptied
  field deletes `at`; a pass-linked `D` draws no input; `A`, `E` and `U` draw no input.
- **`TESTING.md` § WO-2.55, the `CHANGELOG.md` entry, and bump `CACHE` in `sw.js`.**

**Acceptance**
- [x] On an unlocked past day, mark a student `T`, tap the name, type 8:20: the document holds
      `{ "code": "T", "at": "<that date>T08:20:00<that date's offset>" }` and the cell shows the time.
      Verify in the document.
- [x] On today's column, a typed time replaces the tap's stamp, and cycling the cell off `T` and back
      still re-stamps it (the cell is rewritten whole, as before).
- [x] A `D` carrying a `passId` draws no time input, and nothing writes its `at` except the tap.
- [x] `A`, `E`, `P` and `U` draw no time input, and `setMarkTime()` refuses them.
- [x] Mutation-proved: build the timestamp with today's offset instead of the mark's date, and the
      past-day check goes red across a daylight-saving change. **The mutation is reverted before
      anything else is written** (`AGENTS.md`).
- [x] `node tools/verify-shell.mjs` green with its check count recorded and `tools/README.md`
      reconciled; `node tools/wo-sweep.mjs` green.
- [x] 👤 **iPad, force-quit first** (`CLAUDE.md`): tap a tardy student's name, set the time with the
      iOS time wheel, close the dialog; the cell shows the new time. **Read by the owner on the
      teaching iPad at v146, 2026-09-29**, from the local server: today's column and an unlocked past
      day (8:20 → `8:20a`), no flicker from the column repainting behind the wheel, and the field
      thumb-sized beside the chip in portrait.

**Traps** — **Do not open a dialog from the cell tap.** That is ruling 1, and the attendance flow is
on the critical path. **Do not route the time through `setMark()`**: that writer rewrites the cell
whole and would drop the note, and it is the one that owns the pass. **The offset is the mark's
date's, not the device's today**: a tardy typed in November for a day in October is an EDT time, and
`new Date(y, m, d, hh, mm)` gives that for free where re-using `stampNow()`'s offset would not.
**Do not add a field to the cell** (ruling 2). **Do not write on a locked day**: the gate is
`editableMark()`'s, so the dialog never offers a field the writer would refuse.

**Out of scope.** Editing a pass's own times, or a pass-linked `D`'s time (ruling 3). Any change to
the cycle, to what a tap writes, or to `U`.

---

## WO-2.56 — the strip above the attendance grid moves under the pointer

**Ship** — · **Status** ✅ DONE — 2026-09-28 · **Size** M · **Depends on** WO-2.10 — the unconfirmed note this moves; WO-2.52 — the band precedence this narrows; WO-6.5 — the arrival band it re-homes
**Closes roadmap** *(no box. Three layout defects on the marking screen, found by the owner on 2026-09-28 in daily use.)*

**Booked 2026-09-28**, owner-directed, as one work order on purpose. The three defects share a cause
and a fence: **something above the grid appears, disappears or moves while the teacher's pointer is on
its way to the next control.** One set of measurements proves all three. Split, each piece could pass
while the strip as a whole still jumps.

**What is wrong.**
1. **The unconfirmed note pushes the grid down on the first tap.** `paintActions()` (`src/attendance.js`
   ~4258) un-hides `#attendanceNote` the moment `summary.unconfirmed` is non-zero: *"12 students have
   no mark yet, and count as absent until you confirm them. Tap a question mark once for present."*
   Every row moves down under the finger aimed at the second student, and moves back up when the last
   `?` goes. The amber state line above it already says *"12 unconfirmed"*, so the sentence repeats it.
2. **Paging or unlocking pushes the pager down under the pointer.** `paintBanner()` (~4020) un-hides
   `#attendanceBanner`, which sits **above** the state line (`index.html` ~776), on the first
   `◀ Earlier`. The pager moves down and the second click lands on whatever moved into its place. The
   band's own *"Back to today"* button (~4079) duplicates the pager's `Today`, which lights up at the
   same moment.
3. **The pager's buttons are split across the width and read as misaligned.** `◀ Earlier` sits alone
   at the left edge; `.attendance-pager-range` carries `margin-right: auto` (`src/attendance.css`
   ~295) and pushes `Today` and `Later ▶` to the far right. Next to the pale-yellow day columns the
   owner read Earlier as sitting higher; measured, it is level. The range repeats the dates every
   column head already prints (`dayHead()` ~3734), and phones already hide it (~1453).

**The rulings, taken with the owner 2026-09-28.**
1. **The "count as absent" sentence moves into the state line's `title` and `aria-label`**, and the
   note row is no longer drawn for unconfirmed students. The rule it states is the owner's, from
   WO-2.10, and stays true: a `U` counts as `A` everywhere. What changes is only where it is said.
   **WO-2.10's "do not make `U` quieter than it is" still holds**: the count and the amber wash stay
   on the column head, the state line and the home card. Only the explanation moves.
2. **The paging and editing band is drawn in the state line's slot, with no button, at the state
   line's height.** The owner's words: *"Same size, no button, just a new bit of information."*
   - **Paged away:** *"Today is not on screen."* When the anchor is a term edge rather than today, it
     names that edge (*"Sep 2 is not on screen."*). No date range: the column heads carry the dates.
   - **A past day unlocked:** the band and the state merge (*"Editing Mon 9/21 · 3 unconfirmed"*),
     in amber while any `?` are left on that day. The day's own state must not disappear, because it
     describes the day the teacher is about to tap.
   - **Opened on a day from the calendar (WO-6.5):** keeps its off-term clause, which no column head
     shows.
   - **Short, numeric dates**, so the line does not wrap on a narrow screen.
3. **The term-rollover band (WO-2.51) and the off-term band (WO-2.52) keep their slot above the state
   line, their tone and the rollover's Switch button.** They are present on arrival, not after a
   click, so they move nothing under the pointer. **They now stay visible while paged**: the
   precedence *"one band at a time, and the off-today message wins it"* existed because the messages
   shared one slot, and they no longer do. Hiding them on the first `◀ Earlier` would be defect 2
   again, and the rollover sentence is still true while the teacher reads older days.
4. **The pager is `[◀ Earlier] [Today] [Later ▶]`, grouped at the right, with the date range
   removed.**

**Deliverables**
- **`paintActions()`** draws no note for unconfirmed students and puts the sentence on the state line's
  `title` and `aria-label`. The note row stays for the states that still use it (did not meet,
  covered, locked past day, off term).
- **`paintBanner()`** writes the paging, editing and arrival messages into the state line rather
  than the band, merged as ruling 2 says, and draws no *Back to …* button. Its comment block is
  **rewritten, not trimmed**: the precedence argument (~4012) is replaced with ruling 3 and its
  reason, and every sentence describing the removed button goes.
- **`paintPager()`** draws no range span; `.attendance-pager` justifies its buttons to the right; the
  `.attendance-pager-range` rules in `src/attendance.css` go.
- **`index.html`'s comment at `#attendanceBanner`** says what the band now carries.
- **The fence**: a harness check, in a new `tools/verify/` file or in `tools/verify/attendance.mjs`,
  that records the bounding rect of the three pager buttons and of the first grid row, then does each
  of: the first tap on a student, `◀ Earlier`, `Later ▶`, the ✏️ on a past column, `Today`, and the
  last `?` confirmed. After each, every rect is unchanged to the pixel. Run at 1280×800, 1024×768
  (iPad landscape) and 768×1024 (iPad portrait, where Earlier and Later are disabled and the other
  four actions still apply).
- **Existing checks rewritten, not deleted**, wherever they read what moved: the `count as absent`
  check (`tools/verify/attendance.mjs` ~864) reads the state line's `title`; the band readers in
  `calendar-opens-on-day.mjs`, `portrait-landscape.mjs`, `register-opens-on-term.mjs`,
  `term-ended.mjs` and `today-goes-to-term.mjs` read the new slot, and any that click the band's
  *Back to today* click the pager's `Today`. The spoken *"Back to …"* announcement from `pageDays()`
  is untouched.
- **`TESTING.md` § WO-2.56, the `CHANGELOG.md` entry, and bump `CACHE` in `sw.js`** (`index.html` is
  in `SHELL`).

**Acceptance**
- [x] The fence is green at all three sizes: no pager button and no grid row moves by a pixel across
      the six actions.
- [x] Mutation-proved twice: un-hide the unconfirmed note again, and put the band back above the
      state line; each turns the fence red. **Each mutation is reverted before anything else is
      written** (`AGENTS.md`).
- [x] With 12 students unconfirmed, the state line reads *12 unconfirmed* in amber, its `title`
      carries *count as absent*, and `#attendanceNote` is hidden.
- [x] Paged back: the state line reads *Today is not on screen.*, there is no *Back to* button
      anywhere on the screen, and one `Today` press returns the strip.
- [x] A past day unlocked with `?`s left: the state line reads *Editing <date> · n unconfirmed* in
      amber; with none left it reads *Editing <date>* beside the day's own state.
- [x] With the term-rollover band up, paging back leaves it up and in place, Switch still works, and
      the pager does not move.
- [x] The pager shows its three buttons together at the right edge and no date range.
- [x] `node tools/verify-shell.mjs` green with its check count recorded and `tools/README.md`
      reconciled; `node tools/wo-sweep.mjs` green.
- [x] 👤 **iPad, force-quit first** (`CLAUDE.md`), in landscape: take a class from the first tap to the
      last, page back twice and forward twice, unlock a past day and return. Nothing under the thumb
      moves. *(Read by the owner on the iPad at v145 from the local server, 2026-09-28: behaving as
      expected.)*

**Traps** — **Do not touch the rollover or off-term bands' wording, tone or button** (ruling 3); the
only change to them is that paging no longer hides them. **Do not let *Today is not on screen*
replace an unlocked day's unconfirmed count.** **Height is the requirement, not a style**: a sentence
that wraps to two lines at 768px is defect 2 again, which is what the portrait run is for. **A
disabled `Earlier` in portrait keeps its place in the group**, per `paintPager()`'s own ruling that a
control that vanishes is one the teacher goes hunting for. **`paintActions()` and `paintBanner()` would
both write the state line now**: decide which one owns it and say so at the function, or the second
paint overwrites the first. **Check the diffstat before committing**: this touches several harness
files, which a CRLF rewrite hides best.

**Out of scope.** The note row for the states that still draw it (did not meet, covered, locked past
day, off term); those appear on arrival or after a deliberate button, not mid-marking. The direction of
the columns against the arrows (newest-first from the left while *◀ Earlier* points left), raised at
booking and not taken up. Any change to what a tap writes.

---

## WO-2.57 — the overdue tone comes back on by default after a classroom trial

**Ship** — · **Status** ✅ DONE — 2026-11-26 · **Size** S · **Depends on** WO-2.33, WO-2.64, WO-2.65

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
- [x] 📆 👤 The owner has used the teaching iPad with the speaker on through at least two weeks of real
      periods, and every overdue pass in that time chimed at its thresholds, or any silence is written
      down and explained. A silence that is not explained sends this back to WO-2.33's probes, not on.
- [x] A browser that has never touched the speaker plays the tone, and a stored `false` still silences
      it — both asserted by the harness, before any tap.
- [x] `node tools/verify-shell.mjs` and `node tools/wo-sweep.mjs` pass, with the fixture setting the
      sound state explicitly rather than toggling from a default.

**Traps** — **Do not start before the 📆 line**: the trial is the evidence, and flipping the default
first makes every device the trial. **Do not rename the key** to reset everyone; a teacher who turned
the sound off chose that. **Do not touch the tone, the thresholds or `tools/audio-probe.html`** — the
probe page is kept on the owner's call (WO-2.33) as the first thing to run if the tone goes quiet
again.

## WO-2.58 — the attendance header gives back the rows it does not need

**Ship** — · **Status** ✅ DONE — 2026-10-09 · **Size** M · **Depends on** —
**Closes roadmap** *(no box. Owner-directed, 2026-10-09.)*

**Booked 2026-10-09**, owner-directed, out of a sitting with two photographs of the teaching iPad. On
an upright iPad the attendance screen draws **eight rows above the first student**: the title, the
screen switcher, the state line, a totals line, the action buttons, the toolbar twice (it wraps) and
the pager, whose left half is empty. Lying down it draws seven. It was drawn before it was booked,
and every ruling below was made against the drawing.

**Surface.** [`design/mockups/attendance-header.html`](../../design/mockups/attendance-header.html),
frames A to D, styled in [`design/mockups/proposed-attendance.css`](../../design/mockups/proposed-attendance.css)
§ ATTENDANCE HEADER, with `design/mockups/README.md` § "The attendance screen". Frame 0 is v174 as it
ships. **Lift the section rather than re-deriving it** (`PROTOCOL.md` § When the drawing lands), and
amend its banner in the same sitting.

**Rulings, the owner's, 2026-10-09**
1. **The totals move inside the state line**, at its far end, muted (`.attendance-state-totals`).
   `#attendanceTotals` goes. The figures and their reader (`paintClassTotals()`) do not change.
2. **The action buttons move down to the pager's row** (`.attendance-strip`), writes on the left and
   paging on the right, directly over the grid. The state line stays where it is.
3. **The strip never wraps.** It grows from two buttons to three on the first mark, and a row that
   wraps only then drops the grid under the finger aiming at the second student — the defect WO-2.56
   removed. If the widest state does not fit at 820px under a coarse pointer, the fallbacks are
   "Un-confirm all", then ◀ and ▶ without their words, in that order, and the build says which it took.
4. **The pressed "✓ Everyone's here" goes, and "Not taken yet" takes its place** in the state *taken,
   nothing marked, nobody unconfirmed*. It removes the record, as the pressed button did.
   **"Un-confirm everyone" is offered only once there is a mark on the day** — what the comment over
   `unconfirmAll()` already says and `paintActions()` stopped doing. Offered on an empty record it
   leaves the class met with every student absent, which is the wrong undo for a wrong-class tap.
5. **A clear ✕ in both search boxes**, attendance and Scores (`.search-clear`): drawn only when the
   field has text; a tap clears it, re-runs the filter and **blurs the field**, so the iPad keyboard
   goes away; Escape clears it too. Its glyph is small and its target is 44px under a coarse pointer.
6. **The focus ring on the search box stays.** It is the app's one global `:focus-visible` ring.
7. **Sort is one toggle** (`.attendance-sort-toggle`, "Sort: **Last**"), and **⌨ Keys, 🖨 Record and
   🚪 Passes are icons only**, each keeping its words as its `aria-label` and `title`. The four are
   one group (`.attendance-tools`) that wraps together.
8. **The attendance search box gives up width before the toolbar wraps**, 360px down to 200
   (`.attendance-find`, worn beside `.search-box`). The Scores box keeps its 360.
   *(Reversed 2026-10-11 by WO-3.60 ruling 4, and since 2026-10-12 the Scores box wears these same
   flex values — the drawing's did not put a pill beside the box at 820px.)*
9. **On an off-term day, the term-dates door sits with the actions on the left** rather than pushing
   to the far edge, where the pager now is.

**Answered — the owner, at the 👤 reading, 2026-10-09: neither fallback.** The widest state took
630px of a 740px strip in Edge, and on the teaching iPad, in Safari's font, the strip held one line
upright and lying down. "Un-confirm everyone" keeps its words and ◀ ▶ keep theirs.

**Deliverables**
- **`index.html`**: the totals line goes; `#attendanceActions` and `#attendancePager` move into one
  `.attendance-strip` under the toolbar; the toolbar's sort pair becomes one button and the three
  doors lose their words; a `.search-clear` button in both `.search-box`es.
- **`src/attendance.js`**: `paintActions()` per ruling 4; the totals written into the state line
  (see Traps); the sort toggle's handler and label; the clear button's show, clear, re-filter and
  blur; Escape in the attendance search box.
- **`src/scores.js`**: the same clear button behaviour on the Scores search box.
- **`src/attendance.css`**: § ATTENDANCE HEADER lifted; `.attendance-toggle-on` and its coarse rule
  go if nothing else wears them; the strip's children lose the bottom margins the strip now owns.
  `src/shell.css` takes `.search-clear`, because both screens wear it.
- **The harness**: `tools/verify/attendance.mjs`, `strip-holds-still.mjs`, `portrait-landscape.mjs`,
  `recorded-meeting-counts.mjs` and `score-search.mjs` at least, for the moved totals, the removed
  toggle, the new sort control and the clear button.
- **`design/mockups/proposed-attendance.css`'s banner, its `README.md` section and its `index.html`
  entry** amended to say the section landed.
- **`TESTING.md` § WO-2.58**, the `CHANGELOG.md` entry, and **`CACHE` in `sw.js` bumped.**

**Acceptance**
- [x] At 820px under a coarse pointer, in the state with three action buttons, the strip is one line
      and the grid's first row is at the same height before and after the first mark on a class.
- [x] At 1180px under a coarse pointer the toolbar is one line; at 820px it is two, with Sort and the
      three doors together on the second.
- [x] In the state *taken, nothing marked, nobody unconfirmed* the strip offers exactly "Not taken
      yet" and "Didn't meet", and "Not taken yet" leaves the day with no record. "Un-confirm
      everyone" appears only when the day carries a mark.
- [x] The term and year totals are inside the state line, and stay correct after a mark and after a
      term change. `#attendanceTotals` does not exist.
- [x] On both screens the ✕ is absent on an empty field and present with text; a tap empties the
      field, shows the whole list and leaves the field unfocused; Escape empties it. It is ≥44px
      under a coarse pointer.
- [x] The sort toggle flips the order and its own label; the three doors are icons whose accessible
      names are unchanged.
- [x] `node tools/verify-shell.mjs` and `node tools/wo-sweep.mjs` pass. `CACHE` in `sw.js` is bumped.
- [x] 👤 On the iPad, after a force-quit, upright and lying down: take a class, mark one student, use
      both search boxes' ✕, and read the strip's fit and whether the grid held still on the first
      tap.

**Traps** — **The state line has one writer, and this adds a second thing to it.** `paintActions()`
sets `#attendanceState`'s `textContent`, which would wipe a totals `<span>` inside it on every write;
WO-2.56 argued at length against two writers on that node. Either `paintActions()` writes the totals
too, from the figures it is handed, or the line becomes two spans each with one writer — decide, and
say which at the line. **The search box is markup and must stay markup** (`index.html`'s note above
the toolbar): the ✕ is a sibling inside it, never a re-render of the field. **Do not change the
focus ring.** **Do not let the strip wrap "only in the rare state"** — that state is every class,
one tap in.

## WO-2.59 — the attendance dialogs are as wide as they were meant to be, and the record has two tabs

**Ship** — · **Status** ✅ DONE — 2026-10-09 · **Size** S · **Depends on** —
**Closes roadmap** *(no box. Owner-directed, 2026-10-09.)*

**Booked 2026-10-09**, owner-directed, in the same sitting as WO-2.58. The owner asked for the
attendance screen's dialogs to be wider on the laptop and a landscape iPad, and for the Record to be
shorter. **Most of the length is a bug.** `.modal-panel` sets `width: 480px`;
`.attendance-report-panel` (Record, Passes, the history dialog) and `.grades-report-panel` (the
Scores screen's Grade sheet) set only `max-width` — 900 and 980 — so the cap never comes into play,
and all four have been 480px on every screen since they shipped. Their comments say *"this raises the
cap only"*, which is accurate and is the defect. `.assign-copy-panel { width: 880px }` is the shape
that works.

**Surface.** [`design/mockups/attendance-dialogs.html`](../../design/mockups/attendance-dialogs.html),
frames A to E, with `design/mockups/README.md` § "The attendance screen". Frame 0 is v174 as it
ships. Nothing here is in `proposed-attendance.css`: every change is to a class `src/` already
styles, so the frames set their widths inline.

**Rulings, the owner's, 2026-10-09**
1. **`width`, not `max-width`**: Record and Passes at 900px, the Grade sheet at 980. `.modal-panel`'s
   `95vw` still governs a narrow window. The Grade sheet is a Phase 3 dialog and rides here because it
   is the same one-line fix with the same check.
2. **Keys at 640px**, on a class of its own beside `.modal-panel`: it is prose, and prose past ~80
   characters a line reads worse.
3. **The Record in two tabs, By student and Day by day**, under the record's head.
4. **Print prints the tab on screen**, so the dialog stays the print preview it was built to be.
   **Download CSV saves everything**, both parts, exactly as it does today.

**Ruled by the owner, 2026-10-09, after the verdict: all three as drawn.** The tabs wear the class
screen switcher's look (`.screen-nav`); By student opens first; Keys is 640px.

**Deliverables**
- **`src/attendance.css`**: `width: 900px` on `.attendance-report-panel`, its comment rewritten; a
  new Keys panel class at 640; the tab strip's spacing.
- **`src/scores.css`**: `width: 980px` on `.grades-report-panel`, its comment rewritten.
- **`src/attendance-report.js`**: `openRecord()` draws the tab strip and one part at a time; the tab
  is the module's own state, reset to the first tab on every open and never stored.
- **The print gate**: the attendance print block prints the part on screen and nothing else, and the
  printed header or caption says which part it is.
- **`index.html`**: the Keys dialog's panel class.
- **The harness**: `tools/verify/attendance-history.mjs`, `attendance-passes.mjs`, `grade-sheet.mjs`
  and `print-sheets.mjs` at least.
- **`TESTING.md` § WO-2.59**, the `CHANGELOG.md` entry, and **`CACHE` in `sw.js` bumped.**

**Acceptance**
- [x] In a 1280px window under a fine pointer, Record and Passes measure 900px wide, the Grade sheet
      980 and Keys 640. In an 820px window each is no wider than 95vw. Mutation-proved against
      restoring `max-width` alone.
- [x] The Record opens on its first tab; each tab shows its own part and only that; reopening the
      dialog returns to the first tab.
- [x] Printing from either tab puts that part on paper and not the other. The CSV is byte-identical
      to v174's for the same document.
- [x] `node tools/verify-shell.mjs` and `node tools/wo-sweep.mjs` pass. `CACHE` in `sw.js` is bumped.
- [x] 👤 On the laptop, print-preview both tabs; on the iPad lying down, after a force-quit, open all
      three attendance dialogs and the Grade sheet and read their widths.

**Traps** — **Do not drop the blocks of 24 dates**: they are what fits across a sheet, and the
screen shows the page breaks so the preview is a preview. **The CSV is not a preview** and does not
follow the tab. **If WO-2.60 has not landed, the history dialog widens too**, because it wears the
same class; that is expected, and WO-2.60 takes it off that class.

## WO-2.60 — a tap on a name opens today, and the history moves to the student page

**Ship** — · **Status** ✅ DONE — 2026-10-10 · **Size** M · **Depends on** —
**Closes roadmap** *(no box. Owner-directed, 2026-10-09.)*

**Booked 2026-10-09**, owner-directed, in the same sitting as WO-2.58. The owner's concern: the
attendance history dialog is **too much information in the wrong place**. A tap on a name during roll
call is "came in at 8:20", "left for the nurse", "un-confirm him" — standing up, one student, today.
The dialog puts that fourth, under a rate badge, a door and a pass count, and over a term table, a
row for every meeting and a paragraph. Those tables are what a conference reads, sitting down — and
the **›** at the end of the same name already goes to the student page, which carries this student's
attendance counts and every hall pass.

**Surface.** [`design/mockups/attendance-today.html`](../../design/mockups/attendance-today.html),
frames A to E, styled in [`design/mockups/proposed-attendance.css`](../../design/mockups/proposed-attendance.css)
§ STUDENT ATTENDANCE, with `design/mockups/README.md` § "The attendance screen". Frame 0 is v174 as
it ships. **Lift the section rather than re-deriving it**, and amend its banner in the same sitting.

**Rulings, the owner's, 2026-10-09**
1. **The name tap opens today's card**: the student's name as the dialog's title, the write block as
   it ships (mark, time, note, Un-confirm — the same hooks to the same writers), and one door to the
   student page. The rate badge, the pass count, the "Grades for" door, the term table, the
   day-by-day table and the footnote leave the dialog. It is the stock 480px `.modal-panel`.
2. **A present student's hint in a teacher's words** — drawn as *"Nothing to note on a present mark.
   Change the mark on the grid and a note field appears here."*
3. **On a day the card cannot write to, it shows the mark read-only and says what would open it**,
   instead of drawing no block.
4. **The term-by-term table and day by day move to the student page's attendance card**, under its
   five counts, from the same readers. Day by day is a closed `<details>`.

**Open — the owner's ruling, at dispatch.**
- The door's words: drawn as *"Attendance history and grades →"*.
- The term percentage on the card: drawn without it.
- The read-only card's sentence for each refusal — locked, paged away, did not meet, covered, off
  term — worded from the reasons `editableMark()` refuses on, not a second list. Drawn for a locked
  day only. On a day the class did not meet there is no mark to show.
- Whether day by day opens and scrolls into view when the card's door brings the teacher there
  (drawn closed), and whether it lists newest first (drawn so; the dialog listed oldest first).

**Deliverables**
- **`src/attendance-report.js`**: `paintHistory()` draws the card per rulings 1–3; the term table and
  day by day leave it; the read-only block needs the refusal reason, which comes from the module that
  owns `editableMark()`, not from a test written here.
- **`src/detail.js`**: `attendanceCard()` gains the term table (every term, the open one marked, and
  the whole year) and the `<details>` day by day, read through `termTotals()`, `attendanceTotals()` and
  `termHistory()` — no walk of `doc.attendance` in this file.
- **`src/detail.css`**: § STUDENT ATTENDANCE lifted, and its print block told what to do with the
  table and the `<details>`.
- **`index.html`**: the history dialog's comment and title; it comes off `.attendance-report-panel`.
- **`src/pass-history.js`**: `studentPassSummary()` goes if nothing else calls it.
- **The harness**: `tools/verify/attendance-history.mjs`, `history-dialog-write.mjs`,
  `note-panel.mjs`, `grade-detail.mjs` and `print-sheets.mjs` at least.
- **`design/mockups/proposed-attendance.css`'s banner, its `README.md` section and its `index.html`
  entry** amended to say the section landed.
- **`TESTING.md` § WO-2.60**, the `CHANGELOG.md` entry, and **`CACHE` in `sw.js` bumped.**

**Acceptance**
- [x] A tap on a name opens a dialog titled with the student's name, holding the write block and one
      door and no table. The door opens that student's page.
- [x] Time, note and Un-confirm write exactly as they did, through the same hooks, and Un-confirm
      repaints the card with focus inside it.
- [x] On a locked past day the card shows that day's mark, read-only, with its sentence and no input.
- [x] The student page's attendance card shows every term and the whole year with the same figures
      the dialog showed at v174 for the same document, and a day by day that is closed until opened
      and then lists every recorded meeting in the open term with its running fraction.
- [x] `node tools/verify-shell.mjs` and `node tools/wo-sweep.mjs` pass. `CACHE` in `sw.js` is bumped.
- [x] 👤 On the iPad, after a force-quit, upright: tap three names mid-roll-call — a tardy, a present
      student and a student on a locked day — and read each card; follow the door and open day by
      day. *(Read by the owner 2026-10-10, and the four Open items above ruled as drawn in the same
      word.)*

**Traps** — **The card is not a second writer.** Its controls carry the hooks they carry today, and
`src/shell.js` routes them to the same functions; the `window` listener that repaints after an
Un-confirm stays, for the reason written over it. **The note field must not re-render on a
keystroke.** **The running percentage survives the move** — it is what makes a row checkable by eye.
**Presentation mode**: read what the student page hides before adding a table to it.

## WO-2.61 — the search box's focus ring traces the field inside it, not the box you see

**Ship** — · **Status** ✅ DONE — 2026-10-10 · **Size** XS · **Depends on** —
**Closes roadmap** *(no box. Owner-directed, 2026-10-09.)*

**Booked 2026-10-09**, owner-directed, the day WO-2.58 gave both search boxes a ✕. The owner
compared two screenshots: the Relation field in the guardian dialog, whose focus ring is a rounded
halo just outside its border, and the Scores box's *Find a student…*, whose ring is a square
rectangle drawn **inside** the rounded box, with the 🔍 left outside it. **It is the same ring.**
`src/shell.css`'s one global `:focus-visible` outline lands on whatever has focus, and in
`.search-box` that is a borderless, square-cornered `<input>` sitting beside the glyph — the visible
rounded border belongs to the wrapper `<div>`, which never has focus. A text field draws
`:focus-visible` on a tap as well as from a keyboard, so this is what a teacher sees on every
search. **It is the only field in the app built this way**; the guardian dialog, the score cells
and the template editor all put the border on the field itself.

**Rulings, the owner's, 2026-10-09**
1. **Rebuild the box; do not move the ring.** The `<input>` becomes the rounded, bordered thing —
   `.search-box`'s border, radius and padding move onto it — and the 🔍 and the ✕ sit over its left
   and right edges, with the field's own padding keeping the text clear of both. The global ring
   then draws around it exactly as it does around Relation.
2. **The focus rule is not touched.** The rejected alternative — the ring drawn on the wrapper with
   `:focus-within` and the field's own ring suppressed — is two lines of CSS, and breaks WO-1.2's
   *"no rule removes an outline anywhere"*, `wo-sweep.mjs` § 8 and `tools/verify/focus-ring.mjs`'s
   second check, all three of which would need an exception written into them. This shape needs none.

**Deliverables**
- **`src/shell.css`**: `.search-box` and `.search-box input` rebuilt per ruling 1; `.search-clear`
  placed over the field's right edge; the coarse block's `.search-box` rules moved with them, the
  44px still on the `<input>` (the WO-1.2 `.search-box` lesson, written at the coarse block). The
  comment at `.search-box input` that explains why the source template's suppressed outline was not
  lifted stays true and is kept.
- **`src/attendance.css`**: `.attendance-find`'s 360→200 width still governs the box on the
  attendance screen; and § the coarse note at its line ~1202 kept true.
- **`src/scores.css`**: the Scores toolbar's box, likewise, if anything there reaches into it.
- **`index.html`**: only if the glyph needs a hook to position — the box stays markup and the ✕ stays
  a sibling of the field, per WO-2.58.
- **The harness**: `tools/verify/score-search.mjs` (both boxes), and the WO-2.58 strip and toolbar
  checks in `tools/verify/attendance-header.mjs` re-read, not loosened.
- **`TESTING.md` § WO-2.61**, the `CHANGELOG.md` entry, and **`CACHE` in `sw.js` bumped.**

**Acceptance**
- [x] On both screens the focused element is the bordered one: with the field focused, the
      `<input>`'s bounding box equals the visible border's box (it carries the border-radius and the
      border), and the 🔍 and the ✕ lie inside it. Mutation-proved against putting the border back
      on the wrapper.
- [x] Typed text never runs under the glyph or the ✕: with a long string in the field, the text's
      visible start is right of the 🔍 and its end is left of the ✕.
- [x] The ✕ keeps every WO-2.58 behaviour on both screens — absent on an empty field, a tap empties it,
      restores the list and leaves the field unfocused, Escape empties it — and is still a 44px
      target under a coarse pointer; the field is still ≥44px tall there.
- [x] `tools/verify/focus-ring.mjs` and `wo-sweep.mjs` § 8 pass **unchanged**: one global ring, and
      no rule removes an outline.
- [x] `node tools/verify-shell.mjs` and `node tools/wo-sweep.mjs` pass. `CACHE` in `sw.js` is bumped.
- [x] 👤 On the iPad, after a force-quit: tap into each search box and read the ring — rounded,
      outside the border, the 🔍 inside it, the same shape as the guardian dialog's Relation field.

**Traps** — **Do not suppress the field's outline** — not on `:focus`, not on `:focus-visible`, not
in the coarse block; ruling 2 is the whole reason for this shape. **Do not put the 44px on the
wrapper**: that is the WO-1.2 defect this file names a dozen times. **The ✕ is not a re-render** —
WO-2.58's rule, written above the attendance box in `index.html`. **Safari's ring follows a
border-radius only since 16.4**; the 👤 line is where that is settled, not a headless run.

## WO-2.62 — every report's numbers sit under their own heads, and the term row is one builder

**Ship** — · **Status** ✅ DONE — 2026-11-01 · **Size** S · **Depends on** WO-2.59 · **Blocks** nothing
**Closes roadmap** *(no box. Owner-directed, 2026-11-01.)*

**Booked 2026-11-01**, owner-directed, from a screenshot of the attendance record's *By student*
tab: the five counts sit to the left of P T A E D, each one apparently under the head before it, and
*No recorded meetings* reads as the Meetings column when it is Attendance. The rows were built
correctly — one cell per head, in order. **The stylesheets pull them apart, and so do two others.**

**Why it exists.**
1. **`.attendance-report-num` loses on every `<td>`.** `src/attendance.css` sets
   `.attendance-report-table th, .attendance-report-table td { text-align: left }` (0,1,1), and the
   column rule `.attendance-report-num { text-align: right }` (0,1,0) loses to it. Somebody saw the
   head lose and added `thead th.attendance-report-num` (0,2,2) — **which repaired the head and
   nothing under it**, so heads sit right and numbers sit left. Five tables wear the class: the
   record's *By student* summary (`totalsRow()`, `src/attendance-report.js`), the student page's
   term table (`attTotalsRow()`, `src/detail.js`), and in `src/pass-history.js` the per-student pass
   counts with their *All of …* footer and the trip table's *Minutes*. The print blocks set no
   alignment, so paper is the screen.
2. **The grade sheet ties the same way in the other direction.** `src/scores.css` centres
   `.grades-report-table th, td` (0,1,1), which beats both `.grades-report-student-head,
   .grades-report-row-head { text-align: left }` and `.grades-report-total-head,
   .grades-report-total { text-align: right }` (0,1,0) — contrary to the comment over them. On screen
   everything is centred and heads at least agree with cells. **On paper they do not**: the print
   block's `body[data-grades-print]` rules are specific enough to move the name cells left and the
   totals right, and nothing moves their heads, so the sheet a teacher re-keys Blackbaud from has
   *Student* and *Grade* centred over columns that are not.
3. **The term row exists twice.** `attTotalsRow()` in `src/detail.js` says it is *"the dialog's
   totalsRow(), moved with its table"*, and is a word-for-word copy of the one still in
   `src/attendance-report.js`. This fix is the first change that has to reach both.

**Rulings, the owner's, 2026-11-01**
1. **A dash, not the sentence, in the table.** Where a row has no recorded meetings its percentage
   cell reads `—` — the mark the pass tables already use for *nothing to count* — and carries the
   accessible name *No recorded meetings*. **`percentText()` is not changed**: the student page's card
   title, its term-history line and the merge fields all use the sentence where it has room. The two
   CSVs keep their empty cell.
2. **One builder.** `totalsRow()` is exported from `src/attendance-report.js` and `src/detail.js`
   imports it in place of `attTotalsRow()`, which is deleted — the `studentPassCard()` arrangement,
   where one builder renders for the dialog and the card so the two cannot drift.

**Deliverables**
- **`src/attendance.css`**: the column rule made specific enough to win on head and cell alike
  (e.g. `.attendance-report-table .attendance-report-num`), and **`thead th.attendance-report-num`
  deleted** — a head-only patch is the defect's shape. The coarse block's restatements stay true;
  they are deliberate (each class the block considered is listed) and are not cleanup.
- **`src/scores.css`**: the student and grade columns' rules win over the table-wide centring for
  head and cell on screen, and the print block's head rules agree with its cell rules. Read the
  `body[data-grades-print]` block through, not just the two lines that differ.
- **`src/attendance-report.js`**: `totalsRow()` exported, with the dash and its accessible name.
- **`src/detail.js`**: `attTotalsRow()` deleted, `totalsRow()` imported. **Confirm no import loop**
  before writing it — nothing in `src/attendance-report.js`'s import graph may reach
  `src/detail.js`; state what was checked in the result file.
- **`src/pass-history.js`**: nothing, unless the CSS change does not reach it — it wears the class.
- **The harness**: a check that, for each of the five tables and the grade sheet, compares every
  head's computed `text-align` with its column's body cells — on screen, and with
  `data-attendance-print`, `data-grades-print` and `data-detail-print` set. **A check that reads only
  heads passes both defects**, which is how they got here.
- **Two mutations**, each shown red and reverted before writing anything else: the
  `.attendance-report-table .attendance-report-num` specificity put back to `.attendance-report-num`,
  and the grade sheet's print head rule removed.
- **`CACHE` bump in `sw.js`**, **`TESTING.md` § WO-2.62** and the `CHANGELOG.md` entry.

**Acceptance**
- [x] In each of the five `.attendance-report-num` tables and in the grade sheet, every head's
      computed `text-align` equals its column's cells', on screen and under each print attribute
      that applies to it.
- [x] A student with no recorded meetings reads `—` in the percentage cell of the record's
      *By student* tab and of the student page's term table, and that cell's accessible name is
      *No recorded meetings*. The student page's card title still reads *Attendance · No recorded
      meetings*.
- [x] `src/detail.js` contains no `attTotalsRow`, and imports `totalsRow` from
      `src/attendance-report.js`; row heads keep `scope="row"`.
- [x] With either mutation in place the check goes red; both are reverted, and `TESTING.md`
      § WO-2.62 shows the red output.
- [x] `node tools/verify-shell.mjs` and `node tools/wo-sweep.mjs` pass. `CACHE` in `sw.js` is bumped.
- [x] 👤 On the iPad, after a force-quit: the record's *By student* tab and a student page's term
      table, numbers under their heads. On paper from the laptop: one grade sheet, *Student* over the
      names and *Grade* over the totals.
- [x] `TESTING.md` § WO-2.62 carries these lines verbatim with the evidence for each.

**Traps** — **Do not add another head-only rule**; that is the patch this work order deletes.
**Do not change `percentText()`**: the merge fields read it and a dash in a guardian's email is a
different bug. **`!important` is not the fix** — the print blocks already use it for colour, and
using it for alignment hides the next tie instead of settling this one. **The grade sheet's on-screen
centring was never visible as a misalignment**, so a screenshot will not show this half working; the
print attribute is where it is read.

## WO-2.63 — the day-by-day grid centres its marks under their dates

**Ship** — · **Status** ✅ DONE — 2026-11-04 · **Size** XS · **Depends on** WO-2.62 · **Blocks** nothing
**Closes roadmap** *(no box. Owner-directed, 2026-11-01.)*

**Booked 2026-11-01**, owner-directed, out of WO-2.62's verdict. The same specificity tie WO-2.62
settled for the number column, in the one table it left alone: the record's *Day by day* grid.

**Why it exists.** `src/attendance.css` sets
`.attendance-report-table th, .attendance-report-table td { text-align: left }` (0,1,1), and the grid's
`.attendance-report-day { text-align: center }` and `.attendance-report-cell { text-align: center }`
are (0,1,0) — so they lose, on screen and in the coarse block's restatements alike, and every date
head and every mark sits at the left of its column. Heads and cells **agree** (both left), which is
why WO-2.62's check, which excludes the grid (`:not(.attendance-report-grid)`), never saw it and why
it was not WO-2.62's defect. The CSS says centre and the screen does not.

**Deliverables**
- **`src/attendance.css`**: the day and cell rules made specific enough to win for head and cell alike,
  scoped to the grid (e.g. `.attendance-report-grid .attendance-report-day`,
  `.attendance-report-grid .attendance-report-cell`), on screen and in the coarse block. The row head
  (`.attendance-report-row-head`) and the *Student* head stay left. Read the `data-attendance-print`
  block through: it sets widths here, not alignment, so paper should follow the screen — confirm it.
- **The harness**: the grid joins `tools/verify/report-alignment.mjs` — every date head and every
  mark cell computes `center`, the *Student* column `left`, on screen and with `data-attendance-print`
  set. **A check that only asks heads and cells to agree passes this defect**, which is how it got
  past WO-2.62.
- **One mutation**, shown red and reverted before writing anything else: the grid rules put back to
  the bare `.attendance-report-day` / `.attendance-report-cell`.
- **`CACHE` bump in `sw.js`**, **`TESTING.md` § WO-2.63** and the `CHANGELOG.md` entry.

**Acceptance**
- [x] In the record's *Day by day* grid, every date head and every mark cell computes
      `text-align: center` and the *Student* head and row heads compute `left`, on screen and with
      `data-attendance-print` set.
- [x] With the mutation in place the check goes red; it is reverted, and `TESTING.md` § WO-2.63 shows
      the red output.
- [x] `node tools/verify-shell.mjs` and `node tools/wo-sweep.mjs` pass. `CACHE` in `sw.js` is bumped.
- [x] 👤 On the iPad, after a force-quit: the record's *Day by day* tab, each mark centred under its
      date.
- [x] `TESTING.md` § WO-2.63 carries these lines verbatim with the evidence for each.

**Traps** — **Do not add a head-only rule**, and **`!important` is not the fix** — the same two
WO-2.62 refused. **Do not centre `.attendance-report-row-head`**: names read down a left edge. **The
mark's own `text-align: center` is not the column's** — it centres a letter inside a chip, not the chip
inside the cell, so a check that reads `.attendance-report-mark` passes this defect.

---

## WO-2.64 — the overdue tone becomes the low pulse

**Ship** — · **Status** ✅ DONE — 2026-11-05 · **Size** S · **Depends on** — · **Blocks** WO-2.57, WO-2.65
**Closes roadmap** *(no box. Owner-directed, 2026-11-05, out of the overdue-tone design thread.)*

**Booked 2026-11-05**, the owner's ruling in [`plans/overdue-tone.md`](../overdue-tone.md). WO-2.57's
two-week trial passed — every overdue pass chimed — but the owner does not like the sound, and
WO-2.57 is about to make it the default on every device. Of the seven candidates on
[`tools/tone-audition.html`](../../tools/tone-audition.html) the owner picked **option 6, Low pulse**,
*"for now"* — so this replaces the tone, and a later change of mind is a new thread, not a reason to
build this one loosely.

**What changes.** Today's tone is Roll Call!'s, lifted note for note: square-wave pairs at 660 Hz
(5 minutes) and rising pairs from 700 Hz at a higher gain (10 minutes), about three seconds each. The
low pulse is a soft triangle-wave *ba-dum*, lower in pitch:

| Level | Pattern | Notes |
|---|---|---|
| 5 minutes | three pairs, 0.9 s apart; each pair `{440 Hz, t 0, dur 0.16, gain 0.6}` then `{440 Hz, t 0.19, dur 0.20, gain 0.5}` | 6 |
| 10 minutes | four pairs, 0.6 s apart; each pair `{523.25 Hz, t 0, dur 0.14, gain 0.62}` then `{523.25 Hz, t 0.16, dur 0.17, gain 0.52}` | 8 |

Both are `type: 'triangle'`, `attack: 0.01`, no partials — the audition page's `pulse` entry is the
source of truth, and it is copied, not re-derived.

**Deliverables**
- **`src/alert-sound.js`**: `playAlertFive()` and `playAlertTen()` return the low pulse's note lists,
  and stay **two functions** (the file's own rule). `playToneSequence()` reads a per-note `type` and
  `attack`, defaulting to `'square'` and `0.015` so a note without them plays exactly as today.
- **The file's head rewritten, not trimmed**: the paragraph saying *"THE FREQUENCIES, NOTE COUNTS,
  DURATIONS AND GAINS ARE NOT MINE TO TUNE"* was true of the lift from Roll Call! and is false the day
  the owner re-tunes it. Say what the tone now is, that the owner chose it on 2026-11-05 from an
  audition, and where the audition lives. The lift's history can stay as history.
- **`tools/verify/attendance-passes.mjs`**: the WO-2.29 check (~716) and the WO-2.31 one (~1027) move
  to the new figures — notes 6 and 8, first frequency 440 and 523.25, peaks 0.6 and 0.62 — and the
  comment above the first stops calling them Roll Call!'s numbers. The two levels must still differ on
  all three axes.
- **`tools/audio-probe.html`** plays the new pattern, because its header promises *"a difference
  between this page and the app is a difference in the app"* and that stays true only if it follows.
  Change the notes and the sentence naming what it plays; nothing else in the probe.
- **`CACHE` bump in `sw.js`**, **`TESTING.md` § WO-2.64** and the `CHANGELOG.md` entry.

**Acceptance**
- [x] The 5-minute and 10-minute tones are the low pulse's note lists above, note for note, and the
      harness asserts the recorded shape: 6 notes from 440 Hz at peak 0.6, then 8 from 523.25 Hz at
      peak 0.62.
- [x] A note with no `type` or `attack` still plays as a square wave with a 0.015 s attack.
- [x] With the 5-minute tone's first frequency put back to 660 the check goes red; it is reverted, and
      `TESTING.md` § WO-2.64 shows the red output.
- [x] `node tools/verify-shell.mjs` and `node tools/wo-sweep.mjs` pass. `CACHE` in `sw.js` is bumped.
- [x] 👤 On the iPad, after a force-quit, with the header speaker on: a pass crossing each threshold
      plays the low pulse, audible from across the room, and the two levels can be told apart without
      counting. If the level needs tuning, the gains settled at this reading are written into
      `TESTING.md` and the harness moves with them.
- [x] `TESTING.md` § WO-2.64 carries these lines verbatim with the evidence for each.

**Traps** — **Do not flip the default**: `alertSoundOn` stays `false` and is WO-2.57's to change.
**Do not touch the thresholds, `unlockAudio()`, or the one-tone-per-tick rule.** **No audio files** —
oscillators only, which is what keeps the no-dependencies rule. **Do not merge the two builders into
one parameterised call**; the harness reads them as two shapes on purpose.

---

## WO-2.65 — the harness hears the whole tone, not its first note

**Ship** — · **Status** ✅ DONE — 2026-11-06 · **Size** S · **Depends on** WO-2.64 · **Blocks** WO-2.57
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
- [x] The log entry for a played alert carries the note list the loop scheduled, read off the
      oscillators it configured, and a muted or locked alert carries an empty one.
- [x] The harness asserts all six notes of the 5-minute tone and all eight of the 10-minute tone —
      frequency, type, offset, duration, peak and attack — against WO-2.64's table.
- [x] Each of these turns the check red, one at a time, and is reverted: `type: 'triangle'` removed
      from the 5-minute tone's second note; the 10-minute tone's second-note `dur` changed from 0.17 to
      0.25; the 5-minute tone's second-note `gain` changed from 0.5 to 0.32. `TESTING.md` § WO-2.65
      quotes each red line.
- [x] `node tools/verify-shell.mjs` and `node tools/wo-sweep.mjs` pass. `CACHE` in `sw.js` is bumped.
- [x] `TESTING.md` § WO-2.65 carries these lines verbatim with the evidence for each.

**Traps** — **Nothing audible changes**: not a note, a gain or a threshold, so there is no 👤 line and
none should be added. **Record what was set on the nodes, not the note list passed in** — copying the
input into the log is the exact gap this closes, one level down. **Do not flip the default**; that is
WO-2.57. **Do not read the figures out of `tools/tone-audition.html` at run time** — the harness checks
the app against WO-2.64's table, and the audition page is free to gain new candidates.
