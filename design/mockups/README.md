# Mockups

Five rooms. **The gradebook drawings** were made 2026-08-09, before any Phase 3 screen was built;
**the Phase 6 drawings** were made 2026-08-19, before any of Phase 6 existed at all; **the Phase 4
drawings** were made 2026-08-20, three days before the work order they are for was due to start; and
**the Phase 5 drawing** was made 2026-08-28, the same day its resolver landed with no screen on it.
Open [`index.html`](index.html) — or, with `node tools/serve-https.mjs` running,
`https://<your-lan-ip>:8443/design/mockups/`.

Everything below the next divider is about the gradebook drawings, which came first. The Phase 6,
Phase 4 and Phase 5 rooms have their own sections at the bottom of this file; the rules — no
JavaScript, the black band, `src/shell.css` linked rather than copied, never in `sw.js`'s precache —
are the same for all four, and are written out once in [`PROTOCOL.md`](PROTOCOL.md).

**Before drawing another round, read [`PROTOCOL.md`](PROTOCOL.md).** This file describes the drawings
that exist; that one is the procedure for making one, written 2026-08-20 out of the two rounds below
after both had been reconstructed from scratch by different sittings. `node tools/wo-sweep.mjs` § 19
is the half of it a grep settles — including the selector check this file used to describe as a
hand-run step.

These are **drawings**. There is no JavaScript in any of them, nothing reads or writes a document,
and no number recomputes. Every page says so in a black band across the top, and `mockup.css` exists
to keep that band impossible to mistake for a component of the app.

## Why they exist

To make one decision arguable before it got expensive: **the assignment list, the score entry grid
and the per-student detail are main-area views, not modals.** The reasoning, and the rule it follows,
is [`../../plans/gradebook-surfaces.md`](../../plans/gradebook-surfaces.md). WO-3.3, WO-3.5 and
WO-3.7 each carry a **Surface** deliverable and a trap pointing at it.

The second reason is the annotations — places where a drawing had to guess and the guess was not the
drawing's to make. Amber ones are still **open**; green ones marked **DECIDED** have since been
answered and are kept in place rather than deleted, because a drawing that quietly absorbs a decision
loses the record of there having been a choice. **Three are decided and ten are open** — the first
two decisions each spawned a smaller question of their own, and the third is the screen switcher,
which was the question these drawings existed to make arguable. All are listed at the bottom of this
file so they are not lost when someone reads only the pictures.

## What is here

| File | What |
|---|---|
| `index.html` | Contents, and what to look at on a tablet |
| `scores.html` | Score entry grid — WO-3.5 |
| `assignments.html` | Assignment list and its modal editor — WO-3.3 |
| `student.html` | Per-student grade detail — WO-3.7 |
| `class-manager.html` | The class manager row, two variants, deliberately undecided |
| `proposed.css` | **The half that lifts.** Proposed styles for all three views |
| `mockup.css` | **The half that does not.** The "this is a drawing" chrome |

## How they relate to the real stylesheets

Each page links `../../src/shell.css` **directly**. Nothing is copied and nothing is re-derived, so a
drawing cannot quietly disagree with the app — if the shell changes, these change with it, and if one
of them breaks, that is information. The header, the panel, `.class-action-btn`, `.search-box`,
`.modal-*`, `.avatar` and `.class-row` are all worn as shipped.

`proposed.css` **defined no rule that targeted a class any `src/` stylesheet styles** — checked by
stripping its comments and diffing its selectors against `src/*.css`, not by reading it. The check
caught one violation on the first run: `.detail-hero .avatar { width: 44px }`, which is the shorter
way to enlarge the hero's avatar and exactly the thing the rule forbids. It is now `.detail-avatar`,
a second class worn alongside `.avatar` — the shape `.hdr-mode-btn` uses.

**Past tense, since 2026-08-20, and the tense is the point.** That sentence was true on the day it was
written and is false now: 85 of this sheet's 98 classes are in `src/` today, because WO-3.3, WO-3.5 and
WO-3.7 *lifted* them, and identical names are what a lift looks like. The rule holds where it still
means something — a section whose target stylesheet does not exist yet — and
[`PROTOCOL.md`](PROTOCOL.md) rule 5 is that scoping written down. `tools/wo-sweep.mjs` § 19 runs it
that way, and flips to asking whether a landed section reached the stylesheet its banner named. A flat
whole-file version of the check would have been red on arrival.

The one shared name still in the file is `.active`, and it is always compound-qualified by one of
this sheet's own classes (`.screen-nav-btn.active`), which is the posture `src/attendance.css` takes
with `.attendance-state.taken`. It splits three ways on lift, at the section banners:

```
§ SCORE GRID       →  src/scores.css        (WO-3.5)
§ ASSIGNMENT LIST  →  src/assignments.css   (WO-3.3)
§ STUDENT DETAIL   →  src/detail.css        (WO-3.7)
§ SHARED           →  src/assignments.css   (WO-3.3, which landed first — written in 2026-08-20)
```

It follows the app's own stylesheet rules so that "lift" means lift: colours inline and never as
custom properties, no dark mode, one grouped touch-action selector at the top, and a
`@media (pointer: coarse)` block at the end naming every control the file adds.

**These files are not in `sw.js`'s precache and must never be.** They are not part of the app.

## Decided since the drawings were made

Both on **2026-08-09**, by the owner, and both are recorded in
[`../../docs/data-model.md`](../../docs/data-model.md) § Grade math, which is the authority. The
drawings have been redrawn to match and carry green **DECIDED** notes where the amber ones were.

- **There is no grade at all until the weights total 100** — not a provisional figure, not a figure
  with a label on it. This *replaces* a paragraph WO-3.1 added to the data model that morning, which
  said the engine should divide by the actual total; the work order's own result file had flagged
  that paragraph as the thing to cut if it had legislated into WO-3.4's territory. It had.
  Consequences: WO-3.1's Acceptance line 2 is struck and rewritten, and **`src/categories.js`'s copy
  is now false** — it promises a provisional grade where there will be none. That correction is a
  code change coupled to a `verify-shell.mjs` check and is folded into WO-3.5's brief.
- **Extra credit is a zero-point assignment**, needing no flag, field or category type. It falls out
  of a category being `sum(earned) / sum(possible)` — which this decision therefore also pins.
  A category may exceed 100% and so may the overall grade; nothing caps either.

## The open questions, collected

Ten, in the order a reader meets them. Each is drawn in place with an amber note.

1. **The score cell is `type="text"` + `inputmode="decimal"`, not `type="number"`.** WO-3.1's weight
   field is a real number input and passed the iPad sitting — but that is one 58px field in a dialog,
   where this is ~240 of them in 96px columns. Needs a device before WO-3.5 commits.
2. **A category holding only zero-point assignments has `possible = 0`.** Not 100%, not 0%, and a
   crash in a naive engine — and a teacher reaches it by making an "Extra credit" category and
   putting only extra credit in it, which is the obvious thing to do. It should redistribute like an
   empty category. *Added to WO-3.4's acceptance list; it is the tail of the extra-credit decision
   rather than a separate question.*
3. **What does "class average" say when there is no grade?** Presumably the same em dash — but the
   per-assignment footer averages are computed from points, not weights, and have no reason to
   disappear with it. Drawn that way; worth confirming.
4. **Five buttons per assignment row** is the class manager's crowding problem again, at nine rows.
   Drawn wide on purpose so it can be seen rather than argued about.
5. **Three hand-rolled form layouts and counting** — the categories editor, the roster's
   `.student-field`, and now the assignment editor. This is normally where the suite lifts a field
   component from `design/portable-components.md` instead. Cheaper before WO-3.3 than after.
6. **Should the per-student detail be reachable in presentation mode at all?** WO-3.7 only requires
   that no `supports` data appears. A named student's failing grade on a projector is a different
   kind of disclosure and the work order is silent on it. **The owner's call.**
7. **Class manager: variant A or variant B.** Six controls with a wrapping row on long class names,
   or five with Terms and Categories folded behind one door at the cost of a tap. Nothing in Phase 3
   is blocked on it.
8. **The removal confirm counts data, not effort.** "2 assignments and 10 scores" is honest about
   what is destroyed, but an assignment worth 25 points with no scores in it costs nothing by that
   sentence's arithmetic — while still being work the teacher set up and would have to set up again.
   Cheaper to settle before WO-3.3 makes removals common.
9. **Five controls per category row inside a 480px dialog** — the class manager's crowding, one level
   down. Worth reading on the tablet beside `class-manager.html` rather than separately.
10. **"What it would take to move" has to count outstanding bonus work**, now that extra credit is
    real — and "score 75% on everything left" is ambiguous when one of those is worth 0 points.
    Bonus work needs its own line in that arithmetic. WO-3.7's; not yet drawn.

## The one the drawings deliberately did not decide, and its answer

**How the class view switches between its screens — decided 2026-08-09 by the owner.** A segmented
control under the panel title was drawn in all three pages so there was something concrete to argue
with, and arguing with it changed two things:

- **Three tabs, not four.** Attendance · Assignments · Scores. The drawings carried a fourth,
  *A student*, set apart by a gap that admitted it was a different kind of destination. The gap was
  the right instinct and the wrong fix: a tab you cannot enter without first choosing a student is
  either dead on a freshly-opened class or it invents a selection nobody made. Detail is reached by
  tapping a name, and the strip shows that name as a **breadcrumb** only while you are in it — which
  is what `student.html` was already drawing, and the reason that page needed no redraw.
- **A class always opens on Attendance**, never on the screen it was left on. Marking at the door
  while the class walks in is the critical path; grade entry pays a second tap per class for it.

`assignments.html` and `scores.html` have lost their *A student* tab and all three pages carry green
**DECIDED** notes. The record is
[`../../plans/gradebook-surfaces.md`](../../plans/gradebook-surfaces.md) § "How the class view
navigates between its screens", and WO-3.3 now carries it as a deliverable with two acceptance lines
rather than as a question.

---

# Phase 6 — the calendar and the glance page

**Drawn 2026-08-19**, and a long way ahead of the work: Ship 2 is still waiting on the term, and
Phase 6 is the last phase before packaging. They exist anyway for the reason
`plans/ROADMAP.md` gives for putting the glance page late — *"build it before signals and outreach
exist and you build it twice"* — which cuts the other way too. **The home screen has been
accreting toward this page since WO-1.10, and every phase between here and there adds a line to
it.** A drawing of the destination is what stops each of those lines being designed on its own.

| File | What |
|---|---|
| `glance.html` | The glance page — WO-6.4. Drawn 2026-08-19 twice, **redrawn 2026-09-15 three ways**: a Tuesday with things on it, the same Tuesday while projecting, and a quiet day two weeks into the term — see § "Redrawn against the built half" below |
| `calendar.html` | Month view, week view, the same month projected, and the event editor — WO-6.1 · 6.2 · 6.3 |
| `proposed-phase6.css` | **The half that lifts**, split three ways at its section banners |

`proposed-phase6.css` is a second file rather than more of `proposed.css`, because one of those
sheets describes a phase that has shipped and the other describes a phase that has not. It obeys
the same rule — **no selector targets a class any `src/*.css` styles** — and it obeys it more
strictly than its predecessor had to: every rule's key compound is anchored on a `cal-` or `gl-`
class this sheet owns, checked mechanically against the 536 class names the app's five stylesheets
define. Neither prefix appears anywhere in `src/`. It splits:

```
§ SHARED          →  whichever lands first
§ CALENDAR        →  src/calendar-view.css   (WO-6.3)
§ EVENT EDITOR    →  src/events.css          (WO-6.1)
§ GLANCE          →  src/glance.css          (WO-6.4 — lifted whole by WO-6.7, 2026-09-15)
```

`src/calendar.js` already exists and is the event **model** (WO-2.3). The view is not it — hence
`calendar-view.css`, since a module with no DOM in it should not acquire a stylesheet named after
it.

`glance.html` links `src/home.css` as well as `src/shell.css`, because the first thing on that page
*is* the home grid: `.class-card`, `.class-card-state`, `.class-card-signals` and — since the redraw —
both `.class-card-count` chips are worn exactly as shipped, and that panel proposes **no** class of
its own any more. It links `src/signals-view.css` too, for the reason given in the next section. If
WO-6.4 ever needs to restyle one of them, that drawing breaks loudly, which is the point.

## Redrawn against the built half — 2026-09-15

The first drawing was made on 2026-08-19, before any of the three work orders it depends on had
landed. By 2026-09-15 all three had — WO-3.26 and WO-4.5 filled the card slot, WO-4.2 / 4.3 / 4.5
built the screen panel 4 summarises — and the drawing was showing a card the app no longer draws and
a two-column list the app draws differently. It was redrawn rather than left, under PROTOCOL rule 1
read the other way: a drawing made *before* the build is still worth keeping in step with the parts
of the build that arrived under it, or the implementer lifts a proposal the app has already refused.

Four things changed, and each is a deletion from `proposed-phase6.css` § GLANCE rather than an
addition:

1. **`.gl-sig` is gone.** The slot took two grey `.class-card-count`s — *N to grade*, *N need you* —
   and `src/home.js` measured that a third does not fit. The card on the drawing is the card in the
   app.
2. **`.gl-two`, `.gl-col` and `.gl-col-head` are gone.** WO-4.2 and WO-4.3 shipped that exact layout
   as `.sig-two` / `.sig-col` / `.sig-col-head`, with the figure in the strong position and the
   cooldown foot under each column. Panel 4 is a summary of that screen, so its rows are that
   screen's rows, worn as shipped. What the section still proposes is the `and N more ›` foot and
   the `›` the cooldown foot gains because here it is a door and not an expansion.
3. **The page is drawn while projecting**, which the first drawing did not do and the work order does
   not mention — see the questions below.
4. **The quiet day is two weeks into a term**, with the quiet-middle door on it and the signals
   screen's own `.sig-inert` line under it.

The counts on the page now add up across panels — five *to grade* chips are five rows in panel 3, six
*need you* are the six students in panel 4 — which is a property worth keeping through any later
redraw: WO-6.4's Traps line is about a second answer, and a card saying 2 over a list showing 3 is
where a teacher would first see one.

## What the drawings propose

Six things that are decisions rather than renderings, each argued at the point it appears:

1. **Colour is urgency; the glyph is the kind.** Twelve event kinds in four washes — not meeting ·
   in your diary · due from you · inside its lead time — rather than twelve palettes. The reason is
   `src/assignments.css`'s own, about `.cat-chip` carrying no colour per category: a palette that
   has to be memorised is not a palette.
2. **A derived item is plain and carries `↗`.** Never dashed — dashed already means "the class did
   not meet" in three places, and a second meaning for one border style is how a grammar stops
   being one.
3. **A holiday tints the cell; a planned drop tints only a chip.** One is a fact about the day,
   the other about two classes. One event naming two classes, never two events.
4. **`Repeat weekly` says out loud that it is making fourteen separate rows**, before the button
   rather than after it, and the edit dialog carries a *Delete all 14* beside *Delete this one*.
   That second button is the price of materializing instead of storing an RRULE, and it is worth
   paying.
5. **Concern and praise are `1fr 1fr`, side by side.** A stack buries whichever is second on any
   screen shorter than both lists, and every iPad is. At the phone breakpoint they stack and
   **praise is drawn first**, for the same reason they are equal above it.
6. **A quiet day is one panel, and it shows its warrant.** The other four do not exist — the
   decision is about how many panels there *are*, which is why it cannot live inside any of them
   as an empty state. The four chips say what was checked, because a bare "nothing needs you" on a
   teacher's busiest morning is one she will go behind and verify.

## The open questions, collected

Nine, in the order a reader meets them. Each is drawn in place with an amber note. **None is
settled**, and three of them are cheaper to answer now than after a work order is cut.

*On the calendar —*

1. **Mon–Fri, or the full seven?** Five columns buy each day 20% of the width instead of 14%, which
   on an iPad is a title rather than an ellipsis. But a Saturday trip has nowhere to go, and a
   teacher who types one and cannot find it will not trust the calendar again. Drawn at five.
2. **The chips are not 44px**, and every other control in the app is. Four items in a September
   cell at a 44px floor is a month that needs two screens. The proposal makes the *cell* the
   target — the same call `src/home.css` makes for `.class-card-state` — and **it needs a thumb on
   the real tablet before WO-6.3 commits**, exactly as the score cell's input type did before
   WO-3.5.
3. **Month · Week is a second segmented control.** `.screen-nav` ships already, but its ARIA says
   "Screens for this class" and its module resolves through `src/views.js`'s class screens. Same
   shape, different meaning: generalise the component or carry two that look identical. *Cheaper
   before WO-6.3 than after.*
4. **What happens to “Days off”?** WO-2.3's dialog authors `no-school` and `dropped`; WO-6.1's
   editor authors all eight kinds including those two. Two authoring surfaces for the same two
   kinds is the "two controls meaning one thing" defect that reopened Phase 1. Drawn as though the
   dialog has gone — the home panel's `📅 Days off` button is `📅 Calendar` on the glance page.
   **DECIDED (WO-6.6, 2026-08-20):** the home screen keeps *Calendar* and loses the other two; both
   authoring panels live on the calendar's own header. `glance.html` draws it as shipped.
5. **Which kinds take a class list?** `no-school` is school-wide and `dropped` refuses an empty
   one — both already shipped in `src/calendar.js`. The other six are undecided, and `studentId`
   has been in the schema since day one with nothing ever writing it. Drawn with the class picker
   omitted, which is the version that ducks the question.
6. **Eight kind pills is three wrapped lines at 390px.** A `<select>` is what `src/shell.css`
   explicitly rejected for the iPad on `.dayoff-kinds`. Third option: the `+ Add` on a cell offers
   the four common kinds and "more…" opens the rest.
7. **Five rail dots with no labels.** The colours are `avatarClass(id)`'s and are the same ten the
   teacher already reads on the class cards — but a dot has no initials on it and the week panel
   has no key. Drawn with the answer in a `title`, which is the option that fails silently on a
   tablet.

*On the glance page —*

8. **The chips on a card report; they do not tap through.** WO-6.4 says every item taps through,
   and "3 to grade" landing on the attendance grid is a half-answer — but the card has been a
   single `<button>` since WO-1.13 and a control cannot nest inside a control. The proposal is
   that **the card says how many and the panels below say who**. That is a defensible reading of
   the work order and it is not the only one. **The owner's call.**
   **DECIDED by two landings rather than a ruling (WO-3.26 2026-08-19, WO-4.5 2026-08-27):** both
   chips shipped as `<span>`s inside the card's one button, and `src/home.js` says in its own words
   that the chip says how many and the screen behind the Signals segment says who. WO-6.4's own
   text still calls this "the open one" — it is not, and the work order should say so.
9. **Five panels is two scrolls on an iPad**, which puts "who needs you" — the reason the app
   exists — below the fold at 7:40am. Reorder is ruled out by the work order; collapsing panels
   2–3 to their counts, or a two-column page above 1024px, are not. **Worth reading on the real
   iPad against this drawing.** *Still open at the redraw.*

*Raised by the 2026-09-15 redraw —*

10. **Panel 4 while projecting is not in the work order, and it is the state that matters most.**
    WO-6.4's fifth Acceptance line covers `supports` data and nothing else — but panel 4 is a list
    of named students in trouble, which is exactly what WO-4.2's screen refuses to draw under a
    projector, and the glance page is the one an iPad is most likely to be on when the cable goes
    in. `src/home.js` is deliberately absent from `flipPresentationMode()`'s redraw list, with a
    note saying what would change that. Drawn **shut, with the counts kept** — the screen's own
    refusal, worn as shipped — as the proposal. The work order wants an Acceptance line for it and
    the glance module on the redraw list.
11. **The deadline panel owns `grades-due` and the week list does not draw it.** The first drawing
    put "Progress grades due" on the page twice. Proposed: a grades-due date is a deadline by
    definition and lives under *Closing in* whether or not it is inside its lead time; *Today and
    this week* lists what is scheduled. The cost is a Thursday grades-due date missing from a list
    headed "this week". **The owner's call.**
12. **How many rows before "and N more ›"?** Drawn at three per column because three fired. A
    November Monday can put twelve in the concern column, and a summary that draws twelve is the
    list it summarises. Proposed: four, then a foot row that opens the full list. **The number is
    the owner's.**
    **DECIDED (the owner, 2026-09-16, at WO-6.4's dispatch): four** per column, concern and praise
    alike, then the foot row.
13. **The quiet-middle door on a quiet day.** Panel 4 does not exist on a quiet day and the door
    lived in its header — which would take it off the page on exactly the day `index.html`'s own
    comment says that list is the most useful thing on the screen. Drawn on the quiet panel.
14. **Panel 2's titles are free text and it stays up while projecting.** "Guardian call — Owen
    Bennett" is typed by the teacher, and nothing stops "IEP meeting — Owen Bennett". The same open
    edge `CLAUDE.md` records for a note to self, reached from the calendar's side; the calendar
    draws these chips while projecting today. Named so it is a known edge, not a surprise.

## The one that was not a preference — answered

**There is no IEP/504 review date anywhere on the first glance drawing, and that was two work orders
in the same phase disagreeing.** WO-6.1 asked for review dates "surfaced ahead of time, in
presentation-mode-safe form"; WO-6.2 put them on the calendar and required them to vanish when
projected; and WO-6.4's old acceptance line said *"Nothing on the page displays `supports` data"* —
where a review date is `students[].supports.reviewDate`. Read literally, the one deadline a teacher
is legally obliged not to miss was the one *Closing in* could not show her.

**DECIDED (the owner, 2026-08-19, WO-1.25), and now in WO-6.4's own text:** the review item is a
**count** — `1 review coming up`, no name, no date, no kind — tapping through to the calendar, which
is a surface she opened on purpose. The redraw puts it under *Closing in*, and reads it through
`reviewDatesIn()`, which already answers with an empty list while projecting: the row is absent
under a projector for free, with one asker, and no "1 hidden" line, because a count of hidden
reviews is the disclosure one step removed.

## And one thing the first drawings assumed without asking — drawn now

**Signals need 4–6 weeks of real data before they fire at all** (Phase 4's own note), and Phase 6
sits behind Phase 4. From Sep 2 until mid-October, most days are quiet days for panels 4 and 5 —
so the quiet-day drawing is what the glance page looks like for the first six weeks of the term it
ships into. The first round asked whether that state needed a second voice for **"not yet" rather
than "nothing"**. Phase 4 shipped the sentence — `src/signals-view.js` draws a `.sig-inert` line
from `inertRules()` — and the redraw wears it as shipped under the quiet panel rather than
composing a second one. Whether it belongs on the page at all is the owner's call: it is honest,
and it is also a line of grey on the page she opens every morning for six weeks.

---

# Phase 4 — who needs you, and what was written down

**Drawn 2026-08-20**, the third room and the first one made under [`PROTOCOL.md`](PROTOCOL.md)
rather than before it. It is also the first room drawn *against a phase that is being built next*:
WO-4.1, the signal engine, landed on 2026-08-19 and has no screen at all — it measures, explains,
and returns, and every answer it produces currently goes nowhere. WO-4.2 is row 2 of Ship 3, dated
Aug 24–26. This is the drawing of where those answers go, made in the days before someone has to
decide it inside a work order.

| File | What |
|---|---|
| `signals.html` | The concern and praise lists, the signal card, the cooldown opened, the quiet middle, the projected state, and the fifth segment measured at 390px — WO-4.2 · 4.3 · 4.5 |
| `behavior.html` | Two taps from a roster to a written entry, the absence prompt, and the log on the student record in both states — WO-4.4 |
| `proposed-phase4.css` | **The half that lifts.** Five sections, all pending, two of them targeting stylesheets that already ship |

`behavior.html` links four shipped stylesheets — `shell.css`, `attendance.css`, `assignments.css`,
`detail.css` — because every state on it is drawn *on* a screen that already exists. The
accommodation prompt in particular is lifted whole rather than re-drawn: it is WO-3.8's shipped
component, wearing its own classes, with nothing in `proposed-phase4.css` touching it.

**Two sections target a stylesheet that already exists**, which no earlier round did, and that is
what produced the `not yet lifted` token in PROTOCOL.md rule 4 and in `wo-sweep.mjs` § 19. The log
sheet is a modal and this app styles its modals in `src/shell.css`; the log on the student record is
a card on WO-3.7's detail view. Read by file existence alone, both would have counted as *already
lifted* and their new class names would have gone unchecked — which is the one case the collision
rule most needs to catch.

## What the drawings propose

1. **The number in the strong position is the change, never the level.** `plans/ROADMAP.md` Phase 4
   says this phase ranks by delta; a list that ranks by delta and draws the level big is arguing
   with itself. So the current grade is not on a row at all, the two column heads say *worst change
   first* and *biggest climb first* out loud, and the rules with no arithmetic behind them
   ("5 absences", "61%") draw a quiet count in the same slot rather than leaving it empty.
2. **Concern and praise keep the glance page's `1fr 1fr`, at full width.** Not a matching decision —
   the same one, argued in `proposed-phase6.css` § GLANCE: praise stacked under concern on a screen
   shorter than both lists is praise that does not exist. Praise is drawn **first** below 720px.
3. **One student, one row.** Three fired rules ride as tags and the card opens with all of them;
   three rows for one student would push two other students off the screen.
4. **The signal card is a modal.** `plans/gradebook-surfaces.md`'s own test rather than a new
   opinion: the list is a surface she works down for ten minutes, one student is a task she finishes
   and dismisses, and she wants the list still scrolled where she left it.
5. **A suppressed row names the contact that silenced it and the date it comes back.** WO-4.5's
   "hidden, not deleted" said out loud — a count with no door on it is indistinguishable from a list
   that has quietly lost three students.
6. **The screen closes in presentation mode rather than redacting.** It is the only surface in the
   app whose entire content is a ranked list of named students in trouble.
7. **The behavior log's door is on the roster, not on the attendance registry.** The registry is the
   critical path by the working agreements — a fourth control on that row competes with the tap that
   marks a student present.
8. **Append-only, drawn with a wrong entry still in it**, struck through at the subject with the
   correction in the body. Roll Call!'s hall passes reached the same answer the same way.

## The questions, and how they were answered

Twelve were drawn in amber. **Eleven were answered by the owner on 2026-08-20**, the day after the
drawings were made, and each is now a green **DECIDED** note in place on the page it belongs to — the
question kept beside the answer, per [`PROTOCOL.md`](PROTOCOL.md) rule 10, because a drawing that
quietly absorbs a decision loses the record of there having been a choice. Every one is also written
into the work order it affects, as a `Decided` line with its consequence.

*On the signals list —*

1. **Severity means attendance first.** A student who is not in the room is the more urgent problem
   than a student whose grade slipped: the second is often a symptom of the first, and it is the one
   a teacher cannot fix later. The list bands — attendance rules ahead of everything else, biggest
   change leading inside each band. **This was the one question that changes what the engine returns
   rather than what a screen draws.** Where missing work, low scores and tardies sit relative to a
   grade fall is deliberately left at the drawn default.
2. **The list re-sorts, and filters by which rule fired.** A sort control whose default is the ruled
   order, with *the biggest change*, *lowest grade* and *most missing work* under it; and a second
   toolbar strip of rule chips. What protects the phase's argument is which option the list **opens
   on**, not which options are absent.
3. **The screen closes in presentation mode rather than redacting** — the first surface in the app
   that refuses rather than hides. Initials protect nobody in a room of thirty who know each other's
   initials. The cost is accepted rather than argued away: a teacher who leaves the projector on for
   a period loses the screen for that period, which is why the refusal names the control that undoes
   it.
4. **Five segments, wrapped.** `.screen-nav` gains `flex-wrap: wrap`, so the strip is two rows at
   390px rather than one that scrolls silently — WO-6.6's trap, one segment further along. That edit
   is a WO-4.2 deliverable: it touches a shipped sheet three other views already wear.
5. ***Write anyway* exists on a suppressed row.** The cooldown suggests; it does not hold the door
   shut. What stops it dissolving the cooldown is where it sits — quiet, at the end of a muted row,
   behind an expansion opened on purpose.
6. **The quiet middle is a panel on this screen**, not a page. The consequence belongs to WO-6.4: the
   glance page's `The quiet middle · N` control is a **door onto this screen**, scrolled to that
   panel. One list, one place, two ways in.

*On the behavior log —*

7. **The door goes on the roster**, and both alternatives are refused with it — a control on the
   registry row costs the critical path a thumb target, and a long-press is a gesture this suite uses
   nowhere and iOS has already claimed. If the two taps *before* WO-4.4's two taps hurt in a real
   period, that is a new row rather than a re-opening.
8. **Six pre-written quick entries, with the back door left open by one rule:** a chip writes a
   `subject` and never a code. That is what makes a per-teacher list later a settings block and a
   picker rather than a migration.
9. **Both directions belong in the sheet, and the middle ground goes fourth.** *Left the room* is
   gone; *Showing improvement* takes position 4 — the first slot after the conduct entries, and the
   one a thumb reaches without reading to the end.
10. **The absence prompt's *N* is the attendance rule's own N.** No new threshold key: it fires on
    the number *N absences within the last N meetings* already uses, so loosening the attendance
    signal loosens the prompt with it and the two can never disagree.
11. **Append-only stands, and there is no correction mechanism to build.** A correction is an
    ordinary later entry that says so — no pointer, no strikethrough, no schema change. **This one
    took a round trip**: the ruling first arrived as *"you can just delete and re-enter"*, which
    would have reversed WO-4.4's deliverable, its acceptance line and `docs/data-model.md` § log in
    one move. Put back to the owner the same day and settled the other way. Nothing in the log is
    deletable.
12. **Behavior entries and notes part company under a projector.** Behavior is not built — absent
    from the DOM, WO-1.9's standard. Notes stay: they are the teacher's working memory, and hiding
    her own reminders from her is not the app's job. No "N hidden" line, because a count is the
    disclosure.

## The twelfth, closed 2026-08-24

**`students[].supports` had no attendance clause for WO-4.4's prompt to read** — free-text field, or
a kind of its own? **A free-text field, `attendanceClause`, beside `medical` and `behaviorPlan`,
settled by the work order that owned it.** A thirteenth accommodation KIND was refused with it: an
accommodation row is scoped by `appliesTo`, which names kinds of WORK, so the field would be
meaningless on the row — and its documented default, *empty means everything*, would make every such
row fire the assignment editor's own prompt on every assignment in the year. `docs/data-model.md`
§ Accommodations carries the ruling. The component was not in question and was not touched.


## And two things the drawings assume without asking

**That the absence prompt has something to read.** WO-4.4's re-homed line wants an
attendance-related plan clause and an *N*, and when this was drawn neither existed. Both are settled
now: the clause is `supports.attendanceClause` (above) and the *N* is the attendance rule's own, with
**no new threshold key** — so the drawing's assumption held and is no longer one.

**That signals exist at all by the time this ships.** Phase 4's own note is that the rules need four
to six weeks of real data before they fire, and the term starts 2026-09-02. Everything drawn here is
the screen as it looks in mid-October; what the owner will actually see for the first fortnight is
two empty columns, and no state on either page draws that.


# Phase 5 — the template editor, and the door it does not open

**Drawn 2026-08-28**, the fourth room, the same day WO-5.1's merge-field resolver landed. Like Phase
4's room it is drawn against the phase being built next, and for a sharper reason than precedent: the
resolver has sixteen fields, three named ways to fail and no screen at all, and **the rule two of its
work orders share is a visual one.** `phase-5-outreach.md` says at its head that *an unresolved merge
field never renders blank*, and WO-5.2's own Acceptance line says its preview shows unresolved fields
*"exactly as the send flow will"* — a different work order, weeks later, reading the same sentence.
Prose cannot settle what "visibly" looks like. That is what this room is for.

| File | What |
|---|---|
| `outreach.html` | The editor with its list, palette and preview; the same template blocked one student later; a template carrying a typo and a supports field; and the stacking order at 390px — WO-5.2 |
| `proposed-phase5.css` | **The half that lifts.** Five sections, all pending, one of them targeting a stylesheet that already ships |

**It draws one work order and stops.** WO-5.3's send flow — audience picker, copy to self, the
`mailto:` handoff — is not here. A drawing that outruns its build is already a live REVIEW in this
directory, and Phase 5 does not need a second one.

## What the drawing proposes

1. **Three columns, in the order of the work:** pick the template, write it, watch it resolve. The
   preview is not behind a button, because WO-5.2 asks for it so a broken field is caught at
   authoring time, and a preview a teacher has to open is one she stops opening by the third
   template.
2. **One in-body treatment for all three failures.** `src/merge-fields.js` tells refused, unknown and
   unresolved apart by a named code and never by the shape of the output. The token comes back
   intact, on a background that says it did not become anything; the block strip is the layer that is
   allowed to explain, and it names the student in every line.
3. **§ UNRESOLVED lifts into `src/shell.css`, not into either screen's own sheet** — the posture
   `§ LOG SHEET` took, and for the same reason: two screens render a resolved draft and the rule they
   answer to is one sentence.
4. **The palette says the rule out loud.** WO-5.2's Deliverables call it documentation of the refusal
   list *by omission*; omission alone is a weak way to document a rule nobody has been told exists,
   so the head of the palette states that nothing on the supports block can be merged, in words. It
   is drawn amber and phrased as a property of the app rather than as a caution to the teacher.
5. **The body is a plain `textarea`, with no token highlighting.** Colouring tokens as you type means
   a `contenteditable`; this app has none, and the first one arrives with its own selection, paste
   and undo problems on an iPad. The preview is where a token stops being text.
6. **The tone switch is a filter, not a mode**, and `All` is the state a teacher lands in — the
   question *which of my templates says this* does not know its own tone yet.

## The open questions, collected

**Where is this screen reached from?** It is drawn with *All classes* selected, because a template is
not about one class — `{{class.name}}` resolves per draft, at send time. The class switcher is
therefore wrong; *Your details* is the nearest existing home; a sixth screen-nav segment is the thing
WO-6.6 ruled against twice. **The owner's call, and an `Open` line on WO-5.2.**

**Does the block strip stay when nothing is wrong?** Drawn green and permanent, on the argument that
a strip appearing only on failure reads as an error banner while one that is always there is a
report — and WO-5.3 reads the same `blocked` flag for its own send button. The cost is permanent
chrome on a narrow screen. **The owner's call, and an `Open` line on WO-5.2.**

**Should the starter templates ship filled in, or empty?** Five are drawn. Written well they are the
fastest way to teach what a merge field is; written once they are also the sentences a hundred
guardians read in the same words. The drawing takes no position on how many, or on whether the first
launch opens with one loaded.

## The one thing in it that no thumb has touched

**The palette at the foot of a phone screen is the weakest thing in this drawing, and it says so on
the page.** *Tap a chip to insert at the cursor* is a desk gesture: on a phone the keyboard is up,
the palette is below the fold, and tapping it may well dismiss the field it is meant to type into.
Nothing about it is measured. It wants a reading on the real tablet before WO-5.2 is dispatched, and
the alternative worth having in hand is a palette that opens as a sheet over the keyboard rather than
a column under it.

---

# The printed pages — WO-8.4, drawn 2026-09-21

**The fifth room, and the first drawn of paper rather than a screen.** [`print.html`](print.html)
lays the four sheets the app can already print on a desk at US Letter size (8.5 × 11 in, the calendar
landscape), at the pt and mm the shipped print blocks use.

## What the drawing proposes

**One thing: a header band on every sheet** — what the sheet is, the class, the term, and the day it
was printed — styled in [`proposed-phase8.css`](proposed-phase8.css) § PRINT HEADER, bound for
`src/shell.css` and carrying the `not yet lifted` token. Everything else on the sheets is a picture
of print rules that already shipped (WO-2.6, 3.7, 3.9, 6.3), drawn in `mk-` classes so nothing about
them lifts. **The calendar is the sheet the band fixes**: its only title today is
`Planbook · September 2026`, with no class, term or print date.

## The open questions, collected

Each is an amber note on the page and an item in WO-8.4's **Surface** line.

- **One shared `#printHeader`, or four heads restyled to match?** Same paper either way.
- **A continuation line at the page breaks the app forces** — is that enough, given a true running
  header on every page does not print reliably across Chrome and Safari?
- **The grade sheet's letter scale** — at the foot, as drawn, or back in the header if it is read
  while typing into the SIS?
- **Landscape for the month only**, via a named `@page`, which Safari on the iPad ignores?
- **What the band says about class and term on a calendar showing several classes.**
- **One ungated support-dot belt in `src/shell.css`** for a plain Ctrl+P from a non-print screen.
- **Whether the four per-surface gates already meet the `data-modal-print` deliverable.**

---

# The sync button — WO-7.5, drawn 2026-09-26

**The sixth room, and the first drawn of a single control.** [`sync-button.html`](sync-button.html)
puts one new button into the real header — `src/shell.css` linked, every shipped header control drawn
beside it — in each of the states it can be in, twice: once as a bare icon with a corner badge, once
with its reading written beside the icon.

## What the drawing proposes

**A header button that reads freshness, not connection**, styled in
[`proposed-phase7.css`](proposed-phase7.css) § SYNC BUTTON, bound for `src/shell.css` and carrying the
`not yet lifted` token. It is drawn only on a device that has opted into Drive sync, and the argument
for its shape is `docs/sync.md` § *And if it becomes automatic, it needs a status on the glass*:

1. **Up to date is the quiet state** — the same wash as its neighbours, no green anywhere, because a
   green dot reads as *your gradebook is safe in the cloud*.
2. **Ahead is amber and a dot, never a count** — `rev − baseRev` counts saves, not grades.
3. **Lapsed is the loud state**, in the presentation button's inverted fill, because it is the one
   where nothing syncs until the teacher acts — and its tap is the reconnect.
4. **Failed is a red outline, not a fill**, because nothing on the device is in danger.
5. **A clock time, not "2 min ago"** — true without a timer, as the Drive panel's *ends at 2:47* is.

## The open questions, collected

All four were answered by the owner on 2026-09-26, the day the drawing was made, and each note on the
page is now green with its answer in place. WO-7.5's **Rulings** are the record, and a fifth, about
consent, was never on the page.

- **Variant A or B** — **A**, a bare icon with a corner badge.
- **Phone width** — **no fifth button**; the About button wears the sync badge.
- **Beside the year, or last before About?** — **last before About**, which the drawing does not show.
- **When does *up to date* go stale** — **on a new calendar day**: amber, *Last synced yesterday at 3:12.*

---

# First run — WO-7.9, drawn 2026-09-26

**The seventh room.** [`first-run.html`](first-run.html) draws the home screen of a fresh device (an
empty 2026-2027, the one `boot()` creates) with a way to bring in the year the teacher already has
elsewhere: **open it from Google Drive, or restore a backup file.** The owner ruled on 2026-09-26 that
first run offers both. It is drawn twice, because where the doors sit is the one open question.

## What the drawing proposes

Styled in [`proposed-phase7.css`](proposed-phase7.css) § FIRST RUN, bound for `src/home.css` and
carrying the `not yet lifted` token. **Only one variant lifts**; the other's rules are deleted in the
same sitting.

1. **Variant A: its own panel at the top of the glance stack**, titled *Already use Planbook on another
   device?*, with the Drive door as a primary button and the backup door beside it.
2. **Variant B: inside the empty state**, under a hairline below *Add your first class*, with both
   doors as secondary buttons. The empty state keeps one primary.
3. **Shared by both**: the Drive list is the year picker's `.year-list` worn as shipped, one row per
   year naming the device that last saved it and when, with conflict copies left out. The confirm
   names what it replaces and carries the About panel's *sync is not a backup* line.
4. **On the LAN address** only the backup door is drawn, because `hostAllowsSignIn()` is shut there.

## The open questions, collected

- **Variant A or B.** A is louder and puts two primary buttons on one screen. B is quieter and keeps
  one primary and one empty state. **Decided 2026-09-26: B.** WO-7.9 ruling 2.
- **A backup restored here, then Connect**: its first sync ends in keep-both, once. **Decided 2026-09-26:
  leave it.** WO-7.9 Open line 1.

---

# Front door — WO-8.16, drawn 2026-10-01

**The eighth room.** [`front-door.html`](front-door.html) draws what `/` shows a visitor who is not
running installed and has no school year stored, in place of the app's header and main. Everyone
else goes straight in. It is drawn per device because the right words differ by device.

## What the drawing proposes

Styled in [`proposed-phase8.css`](proposed-phase8.css) § FRONT DOOR, bound for `src/front-door.css`.
The band is `about.html`'s, value for value, and controls are `.class-action-btn` worn as shipped.

1. **iPad, in Safari**: install steps first, the caution as one paragraph beside them, and *Use it in
   Safari for now* last, as a secondary button. No primary button, because the next step is Safari's.
2. **iPad, in Safari, the gate**: the same steps with no browser path, drawn so the choice can be seen.
3. **Laptop, in Edge or Chrome**: no caution, *Use it in this browser* as the primary, and the install
   described as the browser's own address-bar control.
4. **A browser that cannot install**: its own words, if the build can tell it apart.
5. **After the door**: the home screen as shipped (first-run.html variant B), one tap from *Restore*,
   which is the answer to trap 4. Nothing new drawn.

## The open questions, collected

- **How firm on iPad Safari**: the door with the browser path last, or no browser path. WO-8.16 Open
  line 1.
- **Is *use it in this browser* remembered**: proposed yes, once. WO-8.16 Open line 2.
- **A browser that cannot install**: its own words if detectable, or the laptop door if not. WO-8.16
  Open line 3.

---

# Score grid tools — WO-3.27, WO-3.28 and WO-3.29, drawn 2026-10-01

**The ninth room, and the first drawn of a screen that already ships.**
[`score-tools.html`](score-tools.html) draws the owner's list of 2026-10-01 against the score grid
WO-3.5 built: filter by assignment type, filter by student, keep the assignment names on screen, a
cleaner sideways scroll on the laptop, and a focused cell that is never hidden. Its first frame is the
grid as shipped, so the focus bug can be reproduced on the page by hand.

## What the drawing proposes

Styled in [`proposed-scores.css`](proposed-scores.css), two sections, both bound for
`src/scores.css` and both `not yet lifted`.

1. **§ SCORE SCROLL BOX: the grid gets a box of its own that scrolls both ways.** Three of the five
   asks are this one change: sticky `top` on the head only works once the wrapper scrolls
   vertically, the horizontal scrollbar moves from under the last row to the bottom of the box, and
   `scroll-padding` tells the browser where the frozen columns end, which is the focus fix.
   No JavaScript changes for any of it. `scroll-snap-type: x proximity` lets a trackpad swipe settle
   on a column edge.
2. **§ SCORE TOOLBAR: `.attendance-toolbar`, value for value.** `.search-box` and `.pill` are worn as
   shipped. The search narrows rows by the attendance search's own rule. The pills pick one category
   or *All*. Neither is remembered, and neither touches the printed grade sheet.
3. **A third frozen column while a category is picked: that category's average**, tinted, with the
   category named in its header, a percentage and no letter, from `categoryPercentage()`. The
   overall grade stays where it is.

## Decided before drawing

- **The overall grade stays in place; the category average is a second column beside it.** The
  owner, 2026-10-01.
- **Filtering by student is type-to-narrow.** The owner, 2026-10-01.

## The open questions, collected — all eight answered 2026-10-01

Every one answered by the owner the day it was drawn, and every one as drawn except 7, which widened.

1. **How tall the box is**: the viewport less what sits above it, with the summary and toolbar
   scrolling away (drawn), or those pinned too. **Decided: as drawn.**
2. **Whether a swipe at the grid's edge carries on into the page**: drawn with
   `overscroll-behavior: contain`, so it does not. **Decided: it stops.** Ruled from the desk; the
   iPad reading is still owed as a 👤 line in the work order.
3. **The stuck head is ~84px**: kept whole (drawn), or a compact version that drops the due line.
   **Decided: all four lines.**
4. **One category at a time or several**: one plus *All* (drawn). **Decided: one**, because a single
   category's average is what gets checked against the SIS.
5. **The summary line gains the category's class average** while one is picked (drawn), or not.
   **Decided: yes.**
6. **Weights on the pills**: names only (drawn). **Decided: names only.**
7. **What a name matches on**: first or last name prefix (drawn); a preferred name too? And whether
   Escape clears the search box. **Decided: a preferred name matches too, and Escape clears.** And
   a follow-up the drawing had not seen: the attendance search matched anywhere in a name and
   skipped the preferred name. **Decided: attendance changes to this rule**, in the same work order,
   so the two boxes cannot answer one query differently. **Revised 2026-10-02, the owner: the
   reverse.** Attendance stays exactly as it is, and the scores search takes its rule: letters
   anywhere in "Last, First" or "First Last", with no preferred name on either screen. Escape still
   clears. The drawing's search frames now show four matches for *ma*, Amari included.
8. **Three frozen columns in iPad portrait**: kept (drawn), or the category average replaces the
   grade there. **Decided: kept, the same in every orientation.**

---

# Copy into other classes — WO-3.49, drawn 2026-10-06

**The tenth room, and the second drawn of a screen that already ships.**
[`copy-classes.html`](copy-classes.html) draws the copy dialog WO-3.48 shipped at v167, which the
owner's iPad reading on 2026-10-06 passed and found clunky on the laptop and too long to scroll on
both devices. Its first frame is the dialog as it ships, with the same errand as the frames after
it, so the two can be compared directly. Drawn at the owner's request before anything was booked,
then booked the same day as [WO-3.49](../../plans/work-orders/phase-3-gradebook.md#wo-349--the-copy-dialog-is-one-line-per-class-and-the-due-date-picks-each-copys-term),
whose Rulings carry every answer. Each question below keeps its drawn wording, with its answer
beside it.

## What the drawing proposes

Styled in [`proposed-copy.css`](proposed-copy.css), one section bound for `src/assignments.css`,
**lifted 2026-10-06 by WO-3.49** under every name drawn. Three things the build did differently, each
written in the stylesheet's own banner: the fold is a `@media (max-width: 919px)` rule (open question
2's answer, with the width measured rather than copied — the Clear leaves its cell below 844px under a
fine pointer and below 909px under a coarse one); the amber line is a `<div>`, because `.modal-body p`
would draw it grey; and the name row's margin, written inline here, is a class there.

1. **A wider panel**, 880px, a second class beside `.modal-panel`, whose `95vw` cap still applies.
2. **One list, one line per class.** Every class the copy could go into is listed from the start.
   The tick is the class name, with the copy's term under it, then category, assigned date and due
   date on the same line. The column heads are written once. The pills and the per-class cards go,
   so each class is on screen once instead of twice.
3. **No term control.** The due date decides the term (see Decided below), so the line states it.
4. **An assigned date per class**, starting on the source's, where the term column was.
5. **The source heads the list**, with no tick and its term under its name. Its category and dates
   stay editable, and the confirm reads *Save P1 and copy into 3 classes* when P1 has changed.
6. **An unticked class is one short line**, so ticking one doesn't move the rest of the list.
7. **A line's own fallback is an amber line under it**: no category of that name, or no terms.
   The disabled confirm and "each line shows what will be written" are unchanged.
8. **The list folds by its own width**: below 820px each ticked class is two rows, the name and then
   category and both dates side by side with a small label each. That is a portrait iPad, at about
   130px a class under a thumb against about 280px today.

## Decided before booking

- **The due date decides the term, and each copy gets its own assigned date.** The owner,
  2026-10-06: in the school's SIS a term is never named, the due date places the work. A copy goes
  into the term of its own class that holds its due date. The column the term dropdown took holds an
  assigned date per class instead, for a section a day behind or a class that lost a day to a
  schedule drop. **This also retires a shipped defect**: v167 proposes every other class's *first*
  term (`firstTermId()` in `src/assignments.js`), so from Quarter 2 on every copy would default to
  Quarter 1 unless changed on each card.

- **The source is the first line, from either door, and stays editable.** The owner, 2026-10-06: it
  is the assignment already set up, not a copy to make, and its line is a quick reference whose
  category and dates can still be corrected there. So the confirm can save the source as well as
  create the copies, and says so. v167 offered it
  as a target from a row's Duplicate; open question 8 is what becomes of that.

## The open questions, collected — all nine answered 2026-10-06

1. **The wording.** The lead, the per-line notes and the note under the list are drawn at about a
   third of the shipped length, keeping every claim the shipped text makes. The exact words are the
   owner's. **Decided: the drawn wording, corrected by the owner at the iPad reading.**
2. **`@container` or `@media`.** The fold is drawn as a CSS size container, which nothing in `src/`
   uses yet (iPadOS 16+). A `@media (max-width: 900px)` rule is the app's existing shape and
   behaves the same on real devices. **Decided: a `@media` rule, the app's existing shape.**
3. **Two dates and two Clears on a portrait line.** If the iPad draws a date field wider than a
   third of the line, the dates get a row of their own, at about 50px a class. Only a thumb can
   settle it. **Decided: settled at the iPad reading, with the fallback written into the work order.**
4. **The order after the source.** Drawn in the class manager's order. The other option is the source
   course's other sections first. **Decided: the class manager's order.**
5. **A "tick every section of this course" shortcut.** Not drawn. **Decided: not now.**
6. **A due date no term holds**: blank, in a gap between terms, or in a class whose term dates
   aren't typed in. Proposed: a blank due date falls back to the term holding the assigned date, and
   a date outside every term blocks that line until the date changes, the way a class with no terms
   does. **Decided: as proposed.**
7. **Moving the assigned date.** Drawn so it moves only itself. The other option is for the due
   date to follow by the same number of days. **Decided: no. Each date moves only itself.**
8. **A second copy in the same class**, which v167's Duplicate allows ("Quiz 2" from "Quiz 1"). An
   *Another copy in P1* control on the source line, or drop it, since New is one tap away. **Decided: dropped. A second copy in one class is made with New.**
9. **When the source's dates change in the dialog.** Drawn so the copies stay where they are. The
   other option is that a line still showing the source's old date follows it, and a line the
   teacher changed stays put. **Decided: a line still on the source's old date follows it; a line the teacher changed stays put.**

**Outside this drawing:** the assignment editor still files new work under the term being viewed, not
the term its due date falls in. The owner wants it to follow the SIS rule too, booked as
[WO-3.50](../../plans/work-orders/phase-3-gradebook.md#wo-350--the-due-date-picks-an-assignments-term-in-the-editor-too).

---

# The attendance screen — WO-2.58, WO-2.59 and WO-2.60, drawn 2026-10-09

**The eleventh room, and the third drawn of a screen that already ships.** Three pages, talked
through with the owner against two photographs of the teaching iPad (portrait and landscape) and
drawn the same day, after a stand-in drawing outside the repository had been read and amended. Each
page has a frame 0 showing v174 as it ships. Booked the same day as
[WO-2.58](../../plans/work-orders/phase-2-attendance.md#wo-258--the-attendance-header-gives-back-the-rows-it-does-not-need),
[WO-2.59](../../plans/work-orders/phase-2-attendance.md#wo-259--the-attendance-dialogs-are-as-wide-as-they-were-meant-to-be-and-the-record-has-two-tabs)
and [WO-2.60](../../plans/work-orders/phase-2-attendance.md#wo-260--a-tap-on-a-name-opens-today-and-the-history-moves-to-the-student-page),
whose Rulings carry every answer.

## What the drawings propose

Styled in [`proposed-attendance.css`](proposed-attendance.css): § ATTENDANCE HEADER bound for
`src/attendance.css` and § STUDENT ATTENDANCE bound for `src/detail.css`. **§ ATTENDANCE HEADER
landed 2026-10-09 with WO-2.58**, under the drawn names — `.search-clear` in `src/shell.css` rather
than `src/attendance.css`, because both search boxes wear it — and **§ STUDENT ATTENDANCE landed
2026-10-09 with WO-2.60**, in `src/detail.css` under the drawn names; its summary's touch-action is
restated there rather than shared, and day by day prints only when it is open.
`mockup.css` gained `.mk-device`, a frame at a device's own CSS width, so a toolbar that wraps in
the drawing wraps on the device. **The iPad frames show 44px controls only when the page is opened on
a touch device**, so read them on the iPad.

[`attendance-header.html`](attendance-header.html):

1. **The totals move inside the state line**, at its far end and muted.
2. **The action buttons share the pager's row**: writes on the left, paging on the right. The row
   never wraps, because it grows from two buttons to three on the first mark, and a row that wraps
   only then drops the grid under the finger. Frame A is that widest state at 820px.
3. **A clear ✕ in both search boxes** (attendance and Scores), shown when there is text.
4. **Sort is one toggle, and Keys, Record and Passes are icons**, the four as one group that wraps
   together. The attendance search box gives up width, down to 200px, before the toolbar wraps.
5. **"Not taken yet" replaces the pressed "✓ Everyone's here"**, and "Un-confirm everyone" waits for
   real marks.

Eight rows above the grid become six upright and five lying down; seven become five on a laptop.

[`attendance-dialogs.html`](attendance-dialogs.html):

6. **The read-back dialogs at the width they asked for.** `.attendance-report-panel` and
   `.grades-report-panel` set only `max-width` over `.modal-panel`'s `width: 480px`, so Record,
   Passes, the history dialog and the Grade sheet have been 480px everywhere since they shipped.
   Drawn at 900px (and 980 for the Grade sheet, not drawn). The fix is a `width` on a class `src/`
   already styles, so it is not in the proposed sheet; the frames set it inline.
7. **The Record in two tabs, By student and Day by day**, wearing `.screen-nav`.
8. **Keys at 640px**, because it is prose.

**Items 6 to 8 landed 2026-10-09 with WO-2.59**, built as drawn. Nothing was in the proposed sheet, so
there is no banner to amend. The three captions marked as asks — the tabs' look, which tab opens
first, and 640 — were ruled as drawn by the owner the same day.

[`attendance-today.html`](attendance-today.html):

9. **Tapping a name opens today's card**: the student's name as the title, the write block as it
   ships (mark, time, note, Un-confirm), and one door to the student page. The rate badge, the pass
   count, the "Grades for" door and both tables go.
10. **A present student's hint in a teacher's words**, and **a read-only card on a day nothing can
    be written to**, which today draws no block at all.
11. **The term table and day by day move to the student page's attendance card**, day by day in a
    closed `<details>`.

**Items 9 to 11 landed 2026-10-09 with WO-2.60**, built as drawn, with open questions 4 to 8 below
built as drawn and still the owner's to rule on. The read-only card's sentences for the three
reasons the drawing did not word are in `src/attendance-report.js` and quoted in
`.claude/dispatch/WO-2.60-result.md`.

## Decided before drawing

- **The clear button blurs the field**, so the iPad keyboard goes away; Escape clears it too.
- **The search box's focus ring stays.** It is the app's one global `:focus-visible` ring.
- **The actions move down to the pager's row**, not the pager up.
- **Sort travels with the three doors, and they are icons only.**
- **The pressed "✓ Everyone's here" goes**, for "Not taken yet" — the one-tap undo for a wrong-class
  tap, which "Un-confirm everyone" is not: it leaves the class met with every student absent.
- **The Record prints the tab on screen**; the CSV saves everything.
- **The history leaves the name tap for the student page.** The owner, on the reasoning in
  `attendance-today.html`'s first caption: two jobs, standing up and sitting down, in one dialog.

All seven are the owner's, 2026-10-09.

## The open questions, collected

1. **The strip's fit at 820px.** If "Un-confirm everyone" plus the pager does not fit under a coarse
   pointer, the fallbacks are "Un-confirm all", then ◀ and ▶ without words, in that order.
   **Measured at the build (WO-2.58): it fits, so neither fallback was taken** — the widest state
   needs 630px of a 740px strip under a coarse pointer at 820. **Read on the iPad by the owner on
   2026-10-09: it fits there too. Closed.**
2. **The Record's tabs**: `.screen-nav`'s look (drawn), and which tab opens first (drawn: By student).
3. **Keys at 640px** — the drawing's guess.
4. **The today card's door**: drawn as "Attendance history and grades →".
5. **The term percentage on the today card**: drawn without it.
6. **The read-only card**: drawn for a locked past day; the other four reasons need their own
   sentences, worded from the same reasons `editableMark()` refuses on.
7. **Day by day on arrival from the today card's door**: drawn closed; it could open and scroll.
8. **Day by day newest first** on the student page (drawn); the dialog listed oldest first.

---

# The header and Settings — WO-1.71, WO-1.72, WO-1.73 and WO-1.74, drawn 2026-10-10

**The twelfth room, and the fourth drawn of a screen that already ships.** One page, talked through
with the owner on 2026-10-09 and 2026-10-10 against Roll Call!'s running header and a stand-in drawn
outside the repository while WO-2.60 was in flight. Frame 0 is the header as it ships at v177.
Booked the same day as
[WO-1.71](../../plans/work-orders/phase-1-shell-store-roster.md#wo-171--the-header-keeps-what-is-used-in-class-and-the-rest-goes-behind-a-gear),
[WO-1.72](../../plans/work-orders/phase-1-shell-store-roster.md#wo-172--a-dialog-opened-from-settings-has-a-way-back-to-it),
[WO-1.73](../../plans/work-orders/phase-1-shell-store-roster.md#wo-173--the-sync-button-stands-on-its-own-at-phone-width-if-the-row-now-has-room)
and [WO-1.74](../../plans/work-orders/phase-1-shell-store-roster.md#wo-174--a-roster-rows-also-in-note-sits-under-the-name),
whose Rulings carry every answer.

## What the drawing proposes

Styled in [`proposed-settings.css`](proposed-settings.css): § SETTINGS HUB, § SETTINGS BACK and
§ ROSTER WHO, all bound for `src/shell.css`. `mockup.css` gained `.mk-stage`, which pins a dialog's
overlay to its own frame, and `.mk-row`, two dialogs side by side.

**§ SETTINGS HUB landed 2026-10-10 with WO-1.71**, class for class and value for value, together with
the orange rule on `.header` and items 1–5 below. One rule departs from the drawing: the switch's
input, 0x0 at opacity 0 here and in Roll Call!, ships laid over the track and drawn as nothing by
`appearance: none`, so the app's one global focus ring lands around the track instead of on nothing
— the reason is at its point of departure in `src/shell.css`.
**§ SETTINGS BACK landed 2026-10-10 with WO-1.72**, class for class and value for value, its § TOUCH
line with it into `src/shell.css`'s coarse block. The lift found one thing the drawing could not say:
the coarse block's bare `button { min-height: 44px }` already gives the button its 44, so what the
named rule adds is the drawing's padding and 14px type — and the harness asserts the type for that
reason. **§ ROSTER WHO landed 2026-10-10 with WO-1.74**, class for class and value for value, as a
child rule beside the shipped `.roster-row-note`, so the days-off and events rows that share that
class and `.roster-row-name` are untouched; the note is now built only when it names a class. One
rule departs: the column's children ship at `line-height: 1.25`, because at the drawing's values the
column measured 33px beside the 32px avatar and a three-class row stood a pixel taller than a
one-class row — the reason is at its point of departure in `src/shell.css`.
Sync at phone width was WO-1.73's to measure.

[`settings-hub.html`](settings-hub.html):

1. **The orange rule.** 2px `#e67e22` under the header on every screen, not on dialogs. In Roll Call!
   it is the collapsed pass banner's bottom border showing through at zero height; here it is the
   header's own. Drawn inline, because it is a declaration on `.header`.
2. **The top row: Backup · Sync · Presentation · Year · About.** Mute leaves the header.
3. **The second row: tabs and terms, then one gear.** Roster, Classes and terms, Your details and
   Templates leave the header.
4. **Settings** is the stock `.modal-panel`: *Your classes* (Roster and contacts, naming the open
   class · Classes and terms), *Outreach* (Message templates · Your details), *Hall passes* (Sound
   alerts, Roll Call!'s own switch). Each door carries the hook its header icon carried.
5. **Your details gets a person icon**; its cog-like glyph beside a gear would read as two settings.
6. **"‹ Settings"** in the header of a dialog opened from the hub, and only then.
7. **The roster row's "also in" note under the name**, so the actions never wrap.

## Decided before booking

- **The test is "used in class, or set and forget".** Presentation is flipped mid-period and stays;
  the alert sound is a preference and moves. It replaces WO-5.2's "a message a hundred guardians read
  is not a setting" as the reason templates live where they do.
- **The roster is never opened mid-class** — after class for an incident, or at the start of a
  semester — so two taps to reach it cost nothing.
- **The roster door names the open class** (frame F, option 2). A class switcher inside the roster
  dialog is likely later and not booked.
- **A dialog opened from Settings gets "‹ Settings"** (frame D), not the hand-off with no way back.
- **The orange rule goes on every screen and on no dialog.**

All five are the owner's, 2026-10-09 and 2026-10-10.

## The open questions, collected

1. **Does "‹ Settings" survive a second hop** — Roster → Edit student, Classes and terms →
   Categories? The drawing's lean is first level only, since the inner dialogs already return to
   their parent. **Answered at WO-1.72's dispatch, the owner, 2026-10-10: first level only.** Both
   inner dialogs open over their parent rather than replacing it, so the parent keeps its button
   underneath and the inner one draws none.
2. **Does Sync fit at 390px once Mute has gone?** Not drawn. WO-1.73 measures it.
3. **The alert-sound move and WO-2.57.** WO-2.57 is 🔒 on a classroom trial deciding the tone's
   default. The move changes where the switch lives and nothing about its default, so neither waits
   for the other.

# The assignment list, tidied — WO-3.54 and WO-3.55, drawn 2026-10-10

**The thirteenth room, and the fifth drawn of a screen that already ships.** One page, talked through
with the owner on 2026-10-10 while WO-1.76 was in flight. Frame A is the list as it ships at v182.
Booked the same day as two M rows, cut at booking to stay below L:
[WO-3.54](../../plans/work-orders/phase-3-gradebook.md#wo-354--the-assignment-lists-top-matches-the-other-class-screens-and-its-rows-get-lighter),
the layout, and
[WO-3.55](../../plans/work-orders/phase-3-gradebook.md#wo-355--the-assignment-list-sorts-within-each-category-and-writes-nothing),
sorting, after it. Their Rulings carry every answer.

**§ ASSIGN TIDY landed 2026-10-11 (WO-3.54)**, lifted into `src/assignments.css` under the drawn
names: the title row ends in ← All classes, + New assignment is the body row's right end, the name
opens the editor, Duplicate and Delete are icons, and both notices are headings. Frame A's two bars
now draw unstyled, because `.assign-group-empty` and `.assign-group-orphan` left the shipped sheet
with the bars — frame A is the screen as it shipped at v182, kept as the record of what changed.
**§ ASSIGN SORT landed the same day (WO-3.55)**, lifted under the drawn names: five headings sort
what is under each category, the arrows rest, and ↺ Your order stands in the Actions heading while a
sort is on. Two departures, both in the lifted section's note: the sort button's coarse rule takes
`min-width: 44px` as well as the drawn height, and the Actions heading keeps its hidden name beside
↺ Your order. Frame C's note that a held column "keeps its *held* word" was dropped by the owner on
2026-10-11 — the list never drew one. The record is `TESTING.md` § WO-3.55.
One thing the WO-3.54 build added that the drawing did
not settle: in a class graded on total points the hint's empty-category sentence keeps its first half
and takes ruling 5's points clause for its second — *it adds nothing until something is in it* —
because the drawn second half names a weight, and WO-3.34 ruled that a points class's screen names
none. The record is `TESTING.md` § WO-3.54.

## What the drawing proposes

Styled in [`proposed-assign-tidy.css`](proposed-assign-tidy.css): § ASSIGN TIDY (WO-3.54) and
§ ASSIGN SORT (WO-3.55), both bound for `src/assignments.css`. The page links the shipped
`src/assignments.css` as well as `src/shell.css`, so frame A is today's screen drawn by today's rules,
and frames B and C differ from it only by what the proposed sheet adds.

[`assignments-tidy.html`](assignments-tidy.html):

1. **← All classes at the right end of the title row**, as on every other class screen; **+ New
   assignment** at the right end of the body row it vacated.
2. **The name opens the editor**; the Edit button goes.
3. **Duplicate is two offset squares and Delete is a bin.** ↑ ↓ unchanged.
4. **An empty category's notice is its heading**, in the old bar's amber; **"Not in a category"** is
   red the same way. No bars remain.
5. **The hint carries in words what a tooltip cannot** on an iPad.
6. **Frame C: sorted by Due.** Five headings sort what is under each category; the arrows rest and
   ↺ Your order appears in the Actions heading.

## Decided before booking

- **A sort is a view, writes nothing, and is not remembered.** The arrow order is the Scores grid's
  column order, and a remembered sort greys the arrows on a later day for a reason nobody recalls.
- **Entered is sortable**, and fewest-first is its first tap — it is why the screen gets opened.
- **Collapsible categories are deferred.** The list is one term long, and a collapsed group would hide
  the overdue tint and the part-filled bars inside it.
- **The roster keeps "✎ · Edit · Remove".** Its rows are people.
- **Large work is cut at booking**, not only at dispatch: the owner's rule from this sitting.

All five are the owner's, 2026-10-10.

## The open questions, collected

1. **The points-class note on "Not in a category"** was not drawn. **Answered — the owner,
   2026-10-10, before dispatch: as proposed**, *counted, but in no category — tap its name to file
   it*, now WO-3.54's ruling 6.
2. **A view-only Due sort on the Scores grid** was raised and waits for the Scores conversation,
   which the owner has put next. It is WO-3.55's *Not in scope*, so it is not lost.

# Scores, tidied — WO-3.60, WO-3.61 and WO-3.62, drawn, ruled and booked 2026-10-11 · frame A lifted 2026-10-11 · frame D landed 2026-10-12

**The fourteenth room, and the sixth drawn of a screen that already ships.** One page, drawn from a
photograph of the teaching iPad upright, as the third screen in the run that tidied Attendance
(WO-2.58) and Assignments (WO-3.54). **The owner asked to see it before any row was booked**; it was
ruled and booked the same day as three M rows, cut to stay below L:
[WO-3.60](../../plans/work-orders/phase-3-gradebook.md#wo-360--the-scores-screens-top-matches-the-other-class-screens),
frame A, the top;
[WO-3.61](../../plans/work-orders/phase-3-gradebook.md#wo-361--the-scores-keys-open-a-dialog-and-clear-and-note-get-a-key),
frame D, the keys; and
[WO-3.62](../../plans/work-orders/phase-3-gradebook.md#wo-362--the-scores-column-head-gets-lighter-and-the-name-column-narrower),
frame C, the column head. Their Rulings carry every answer. Every student name on the page is
invented.

**Frame A's half landed 2026-10-11, WO-3.60.** `.scores-tools`, `.scores-top`, `.scores-find` and
`.scores-pills-flow` are in `src/scores.css` under their drawn names, and the section's banner now
says so. **Two values did not survive measurement**: in a wrapping row the browser breaks lines by
flex basis before anything shrinks, so the drawn `.scores-find { flex: 0 1000 360px }` never shrank
and at 820px the pills went beneath a 360px box. The build gives the pills their one-line width as a
basis and lets the box grow from 200 into what is left (`flex: 1 1 200px; max-width: 360px` — the
same values as `.attendance-find`, with the pills' basis doing what the ruling asked);
`src/scores.css` argues it. Three things the build added, each argued at its own point in `src/scores.css`:
`.scores-sort-toggle`, the sort button's own name (the drawing's wears none), with Attendance's
indigo order word; a sibling rule that hands the tools' auto margin to the search count while it is
drawn, because frame A draws no count and two auto margins on one line split the space; and coarse
44s on Sort and on the wordless ⌨. **Still drawn and not lifted:** `.scores-col-meta`,
`.scores-col-name.wraps` and `.scores-col-edit` (frame C, WO-3.62 — *lifted since, 2026-10-12; see
below*) and `.scores-headline-figs` (frame B, not chosen). Frame 0 is the screen as it shipped before
WO-3.60 and is a record now — its `.scores-actions` row draws unstyled, because that rule left
`src/scores.css` with the row.

**Frame D landed 2026-10-12, WO-3.61.** ⌨ opens `#scoresKeysModal` in `index.html`, a `modal-form`
in `src/attendance.css`'s shipped `.attendance-keys` rows, row for row as drawn, and `?` opens it
from a score cell. The strip it replaced, `.scores-keys`, is gone from `src/scores.css` (no frame on
this page draws the strip, so nothing here changed with it). **One row departs from
the frame:** N's says *Done* puts you back in the cell, where the frame says *Enter or Esc* —
neither does, measured on the build, and making Escape close the note panel was not ruled, so the
row says what is true. Frame A's two flag-bar labels, *Clear (C)* and *Note (N)*, and its first hint
paragraph landed in the same work order.

**Frame C landed 2026-10-12, WO-3.62.** `.scores-col-meta`, `.scores-col-name.wraps` and
`.scores-col-edit` are in `src/scores.css` under their drawn names, beside the rules they modify in
the score grid's column-head subsection rather than in § SCORES TIDY with frame A's half, and the
coarse `min-height: 44px` with them. The column name is a real button carrying
`data-assignment-edit`, the assignment list's own hook, so one handler opens the editor from both
screens. **Two departures, each argued in `src/scores.css`:** the hover's indigo and dotted underline
are put on the name inside the button, because the drawn rule coloured the button and the name sets
its own ink, so on the drawing the name never turned indigo; and the button takes a coarse
`min-width: 44px` too, because a column called "Q1" draws a name narrower than a thumb. The meta line's
two halves stay spans of their own, `.scores-col-pts` and `.scores-col-due`, so the overdue tint lands
on the due date alone. Those two lost their line rules, so **frames 0, A and B, and
[`score-tools.html`](score-tools.html), now draw the points and the date inline** — records of a
head that has gone, in the posture frame 0's `.scores-actions` row already takes. **The frozen name
column is 168px on both pointers, not the drawing's 156** — the owner's ruling at dispatch, below.

## What the drawing proposes

Styled in [`proposed-scores-tidy.css`](proposed-scores-tidy.css): § SCORES TIDY, bound for
`src/scores.css`. The page links the shipped `src/scores.css`, `src/assignments.css` and
`src/attendance.css`, so frame 0 is today's screen drawn by today's rules.
[`scores-tidy.html`](scores-tidy.html):

- **0** — as it ships: six rows between the title and the grid, and a five-line column head.
- **A** — five rows. Sort: Last, ⌨ and 🖨 sit in a group at the search row's right end, the doors as
  icons; the search box gives up width so the pills start beside it; + New assignment takes the
  right end of the summary's row; the flags move directly over the grid, relabelled *The cell you
  are in*, with *Clear (C)* and *Note (N)*; the first hint paragraph shrinks and points at ⌨.
- **B** — the alternative, not chosen: the summary folded into the title.
- **C** — the column head on four lines: points and due share one, and the name may wrap to two.
  Hold stays under the category chip. The column name opens the assignment editor.
- **D** — ⌨ opens a dialog in Attendance's own key rows, the `modal-form` kind, with C and N listed.
- **E** — the five class screens' tops, slot by slot: the map the owner's rule for this run is
  checked against.

## Decided, the owner, 2026-10-11

- **The rule for the run: similar, matching or analogous controls sit in the same place on every
  class screen.** Frame E maps the five screens' tops slot by slot, and is what the Calendar and
  Signals passes read first.
- **A, not B** — the summary keeps its own row, with + New assignment at its right end.
- **⌨ and 🖨 as icons at the search row's right end**, as on Attendance, with **Attendance's
  *Sort: Last* toggle** beside them — a view, never remembered, and never reaching the grade sheet.
- **The search box does not take the whole row**: it gives up width, 360 down to 200, and the pills
  start beside it and wrap below only when there are too many. Reverses WO-2.58 ruling 8.
- **Clear and Note each get a key — C and N.** N keeps WO-3.32's Trap: it is not a key the grid
  already uses.
- **`?` opens the Keys dialog from the grid**, as it does on Attendance.
- **The Keys dialog stays outside WO-3.58's review**: it has no message, note or warning to place —
  a read-only list and a ✕, like Attendance's. WO-3.58's *Not in scope* names it.
- **Hold stays in the column head, under the category chip**, on every column; the column name opens
  the assignment editor. The head goes from five lines to four.
- **The frozen name column narrows, 190px → 156px.** *190 is the laptop width; under a coarse
  pointer the column is already 168, so on the iPad 156 buys 12px. Corrected at booking, and the
  coarse width is an Open line in WO-3.62.* **Revised by the owner at dispatch, 2026-10-12: 168px on
  both pointers** — the laptop 190 → 168, the iPad unchanged, one set of numbers (name 168, grade
  `left` 168, third column `left` 252, `scroll-padding-left` 252, filtered 336). That settles the
  Open line.
- **The summary's `·` separators stay as they ship.**

## The open questions, collected

None for Scores. The search row's wrap under a thumb is a 👤 line for the build, not a question for
the drawing. Frame E's three disagreements — doors in the title row or the toolbar, where paging
lives, and one sort control or several — are expected, the owner, 2026-10-11: the run is working
toward Calendar and Signals, and they follow Attendance, Assignments and Scores when their turn comes.

# Where a dialog's messages go — WO-3.58, drawn and booked 2026-10-12

**The fifteenth room, and the seventh drawn of something that already ships — and the first drawn of
ten things at once.** One page, [`dialog-messages.html`](dialog-messages.html): the ten dialogs
reached from the Assignments and Scores screens, each as it ships at v191 and at the width
[WO-1.77](../../plans/work-orders/phase-1-shell-store-roster.md#wo-177--every-dialog-is-as-wide-as-it-was-ruled-and-480-is-for-confirms)
ruled for its kind, with every message picked out in a magenta dashed outline, and beside it as
proposed. It is a review rather than a screen: WO-3.56's iPad reading found the editor's *needs a
name* refusal drawing under Done, and the owner asked for the dialogs to be read together instead
of patched one at a time. Booked the same day as four S rows:
[WO-3.63](../../plans/work-orders/phase-3-gradebook.md#wo-363--the-assignment-editors-messages-draw-together-just-above-its-buttons)
(the editor),
[WO-3.64](../../plans/work-orders/phase-3-gradebook.md#wo-364--the-move-confirms-note-and-the-categories-panels-error-line-draw-above-their-buttons)
(the move confirm and the categories panel),
[WO-3.65](../../plans/work-orders/phase-3-gradebook.md#wo-365--the-grade-sheets-warning-and-empty-sentences-draw-above-print-and-csv)
(the Grade sheet) and
[WO-3.66](../../plans/work-orders/phase-3-gradebook.md#wo-366--a-nameless-close-from-the-scores-screen-shows-its-warning-on-the-scores-screen)
(the Scores screen, not a dialog). Every name on the page is invented.

**No `proposed*.css`, and that is a finding.** Every proposal on the page is a shipped element moved
— the editor's `#assignmentError` and `#assignmentTermNote`, the move confirm's `.class-hint`,
`#categoryError`, the Grade sheet's `.grade-none` — and the one new surface, the Scores screen's
warning, wears the assignment list's shipped `.assign-moved.assign-moved-nameless` as it is. So there
is no section for § 19 to read and no collision to check; the page links `src/shell.css`,
`src/assignments.css` and `src/scores.css` and nothing else of the app's. What it adds is chrome:
`.mk-hit`, `.mk-hit-tag` and `.mk-elide` in [`mockup.css`](mockup.css). **The consequence:** § 19's
back-pointer check reads only proposed sheets, so nothing mechanical ties the four rows to this page.
Each row names it in a **Surface** deliverable by hand, which is rule 9 kept rather than checked.

## What the drawing proposes

- **1 · The editor** — the red refusal and the amber term note move into one place, directly above
  Done, after the two hints; the refusal last, nearest the button. *(WO-3.63.)*
- **2 · The move confirm** — its one note, *To change the date instead…*, moves from under the
  buttons to above them. *(WO-3.64.)*
- **6 · Categories & weights** — the error line nothing has ever written moves up to sit with the
  weights total, above *Add a category*. *(WO-3.64.)*
- **10 · The Grade sheet** — the no-grade banner, and the three empty-state sentences, move above
  Print and CSV; the head, the table, the key and the printed note stay where they are. *(WO-3.65.)*
- **3, 4, 5, 7, 8, 9** — Hold, Duplicate, Delete, Grading mode, Remove category and Letter grades
  already draw their messages above their buttons, together. Drawn once each, marked "now, and
  proposed: nothing moves."
- **S1 / S2 · the Scores screen** — the list's nameless warning drawn on Scores too, either in the
  notice band at the top of the body (S1, the drawing's lean) or under the summary row beside
  *+ New assignment* (S2). *(WO-3.66, the owner's at its dispatch.)*

## Decided, the owner, 2026-10-12, at dispatch

- **The scope is exactly the ten dialogs** the work order lists. Nothing added; the Scores Keys
  dialog and the past-due banner stay out.
- **The rule is option A:** *a dialog's messages — refusals, warnings, notes — draw ABOVE its
  buttons, in one place, for every dialog in scope.* The editor's refusal moves from under the
  buttons to just above them, **not** beside the Name field.

## Decided, the owner, 2026-10-12, after the verdict

- **"In one place" means above the buttons and together, not one fixed spot.** The editor's messages
  sit directly above Done because they answer the tap just made; a confirm's warning that frames the
  question stays its headline. Grading mode's `#gradingModeWarn` stays where it ships, and its own
  *Every letter below goes* stays true. *(Open question 5, answered as drawn.)*
- **The Scores screen takes S1** — the nameless warning in the notice band at the top of the body,
  after the past-due prompt and before the summary row. *(Open question 7's first part.)*
- **The indigo moved-work note comes to Scores too** — the S1 host draws the whole note, never a
  filtered half. **A scrolled list's note off screen is accepted and recorded**, not built; WO-3.57's
  ruling 3 is discharged on WO-3.66. *(Open question 7's other two parts.)*
- **A line's own flag stays on its line.** Duplicate's `.assign-copy-flag` sentences are about one
  ticked class each and stay under it; the foot note is the place for messages about the whole
  dialog. *(Open question 3, answered as drawn.)* Neither ruling books a row.

## Decided, the owner, 2026-10-12, at WO-3.63's dispatch

- **The editor's one place holds the term note first and the refusal last**, touching Done: the
  refusal is about the tap just made and is the one thing that can stop it. *(Open question 1,
  answered as drawn.)*
- **The accommodation prompt is not a message.** It is a panel about the category picked above it,
  with its own button, and stays under the fields; in the message place it would put a sentence about
  students' accommodations directly on top of Done. WO-3.63 grows no line for it. *(Open question 2,
  answered as drawn.)*

## Decided, the owner, 2026-10-12, at WO-3.64's dispatch

- **`#categoryError` is moved, not deleted** — to directly under `#categoryTotal`, above *Add a
  category*. The harness's two reads stay meaningful and a future refusal has the place the rule
  names; what it would say is another row's. *(Open question 4, answered as drawn.)*

## Decided, the owner, 2026-10-12, before WO-3.65's dispatch

- **The banner and an empty sentence can both show, and the host takes both, the banner first.** The
  drawing showed the banner alone; the build found the pair. *(In the build it only ever draws over a
  roster with nothing assigned in the term: the balance question is asked of a student, so an empty
  roster draws its sentence and no banner, as it always did.)*
- **"Nothing under them" means the sentence, not the head.** The sheet's head stays under the
  buttons in every state that has one, which is what frame 10's caption already says.
- **What prints is closed by the build, not by a ruling** — the banner prints first under
  `#printHeader`, where it printed, and `tools/verify/print-sheets.mjs` reads it there.

## The open questions, collected

1. **Order inside the editor's one place** — the drawing puts the refusal last, touching Done. The
   other order is equally "one place." *(**Answered 2026-10-12, the owner: as drawn** — see above.)*
2. **The accommodation prompt** — the drawing reads it as not a message (a panel about the category
   above it, with its own button) and leaves it under the fields. *(**Answered 2026-10-12, the owner:
   as drawn** — see above.)*
3. **A copy line's amber flag** — the drawing leaves each on its own line rather than gathering them
   into the foot note. *(**Answered 2026-10-12, the owner: as drawn** — see above.)*
4. **`#categoryError`** — move it (drawn) or delete it. *(**Answered 2026-10-12, the owner: move,
   as drawn** — see above.)*
5. **"In one place" as "directly above"** — read strictly, the grading-mode warning would move under
   the letters, and its own *Every letter below goes* would have to change. The drawing reads the rule
   as written and leaves it. *(**Answered 2026-10-12, the owner: as drawn** — see above.)*
6. **The Grade sheet's key and printed note** — read as the sheet, not messages; they stay under the
   table. *(Noted on WO-3.65.)*
7. **Scores: S1, S2 or neither** — **S1, the owner, 2026-10-12**, with the indigo note coming too
   and the scrolled-list case accepted (see above). *(**Answered 2026-10-12, the owner**; recorded
   on WO-3.66.)*

---

# First run, start to finish — WO-8.6, drawn 2026-10-13

**The whole path, on one page.** [`first-run-flow.html`](first-run-flow.html) draws what a stranger
walks from the landing page to either a first attendance mark or their own year opened on a new
device. It is the drawing [`plans/first-run.md`](../../plans/first-run.md) asked for, after the
owner found the deployed first run "wordy and uninviting" on 2026-10-12. It replaces nothing yet:
[`front-door.html`](front-door.html) and [`first-run.html`](first-run.html) still draw what shipped.

## What the drawing proposes

Styled in [`proposed-first-run.css`](proposed-first-run.css): § LANDING → `src/front-door.css`,
§ WELCOME → `src/home.css`, § SETUP STEPS and § BRING OPTION → `src/shell.css`, all WO-8.6 and not
yet lifted. Everything else is worn as shipped — the door, the Paste a roster dialog, the restore
confirm's `.restore-side` card, `.install-banner`.

1. **① Landing** — the band, four one-line bullets, the privacy promise in one sentence, one
   *Get started* button. No install steps. `about.html` shortens to match, so the door still lifts it.
2. **② Install** — iPad or iPhone in Safari only, after *Get started*: three steps, one sentence of
   why, *Use it in Safari for now* last and secondary. WO-8.16's ruling 4 kept.
3. **③ The one question** — the empty state reworked: *Nothing is stored on this iPad yet*, then two
   equal cards, *I'm new to Planbook* and *I already use Planbook*. WO-7.9's hairline doors move behind
   the second. No install banner on this launch.
4. **A** — three guided steps under a step strip: the class name only; then the students, by a
   choice of the school system's contact-list `.csv` (WO-1.23's importer, drawn first because it
   brings guardians and emails too) or the shipped roster paste; then the class's real attendance
   screen with one dismissible line of how.
5. **B** — three steps: *where is it?* (backup file first; Drive disabled with its reason while
   Google reviews; the Safari-trap line), *get it*, then *Open this year here?* on one `.restore-side`
   card with an indigo *Open it here* — nothing to destroy, so no red and no comparison.
6. **⑥ The install banner** — two sentences per device; the iPad keeps ⚠ and the data-safety reason,
   the laptop drops both. Not shown on the first launch after the door (an in-memory flag).

## Decided before drawing — the owner, 2026-10-13

- **The question is a rework of the empty state**, not a new screen between the door and the app.
- **`about.html` is shortened** rather than the door getting words of its own.
- **On a laptop the install banner is shortened**, not removed.

## The open questions

**Collected in the thread's design note, not here** —
[`plans/first-run.md`](../../plans/first-run.md) § *Open questions*, which is where they are answered.
This drawing is the first under [`plans/design-threads.md`](../../plans/design-threads.md), and that
file's rule is one list per thread: the amber notes in the drawing, the collected list and answers in
the note.

---

# Closing a quarter — drawn, ruled and booked 2026-10-23 as WO-3.72 to WO-3.75

[`closing-a-quarter.html`](closing-a-quarter.html), styled in
[`proposed-quarter.css`](proposed-quarter.css). The second drawing under
[`plans/design-threads.md`](../../plans/design-threads.md), from
[`plans/closing-a-quarter.md`](../../plans/closing-a-quarter.md), after the owner answered that
thread's thirteen questions.

## What the drawing proposes

1. **A** — the day after a quarter ends, an amber bar under the header on every screen of the class
   while the quarter is not recorded. The backup nag's values, copied; no dismiss.
2. **B** — *Record Q1 grades*, a stock 480px confirm: every student's percentage and letter in last
   name order, a line counting empty boxes, a line naming any uncommitted held column, and one tap.
3. **C** — after a change, the same dialog as a notice: only the students who changed, recorded
   figures beside the live ones, a letter change bold and a percentage-only change quiet.
4. **D** — the bar while a recorded quarter no longer matches: a count, never a name.
5. **E** — the home screen: one bar naming the classes that need recording, with no button.
6. **F** — presentation mode: the bar stays, the dialog refuses and names the control.

## The open questions

**Collected in the thread's design note, not here** —
[`plans/closing-a-quarter.md`](../../plans/closing-a-quarter.md) § *The drawing's questions*. The
drawing marks each in amber where it is drawn.

---

# Drop lowest per quarter — drawn 2026-11-26 for WO-3.83

[`drop-per-quarter.html`](drop-per-quarter.html), styled in
[`proposed-drop-terms.css`](proposed-drop-terms.css). Drawn after booking rather than before, at the
owner's request, to see the shape the booking ruled on: every quarter's count at once.

## What the drawing proposes

1. **0** — the editor as it ships at v213: one *drop lowest* field per category, meaning every quarter.
2. **A** — the field moves to a second line under each category, one field per quarter with its short
   name in front (*Q1 [1] Q2 [2] Q3 [ ] Q4 [ ]*). Line one keeps the name, weight and actions. A
   category set before this build shows its one number in every field.
3. **B** — a semester class graded on total points: two fields, weights greyed, the drop line live.
4. **C** — WO-3.69's refusal, naming the quarter.

## The open questions

- ~~**Does an ended or recorded quarter's field look different?**~~ **Decided 2026-11-26, the owner:
  no mark.** The record bar already flags a recorded quarter that stops matching. Recorded in
  WO-3.83 and in green on the drawing.
