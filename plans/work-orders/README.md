# Work orders — the path to 1.0.0

[`../ROADMAP.md`](../ROADMAP.md) says **what** Planbook will be and **why** each decision was made.
These work orders say **how the work is cut and in what order**. The roadmap stays the source of
truth for intent; a work order that contradicts it is wrong.

A **work order** is one self-contained brief: enough context to start cold, a bounded set of
deliverables, and acceptance criteria that are testable rather than felt. It is sized to be picked
up, finished, and verified without needing to hold the rest of the project in your head.

---

## How to use one

1. Open the work order. Read its **Why it exists** — it carries the reasoning that must not be
   undone, restated so you don't have to go find it.
2. Check **Depends on**. If a dependency isn't ✅, you are about to build on sand.
3. Work on `main`. A work order is a commit or a short stack of them, not a branch — of any kind.
   *(Phase branches were retired on 2026-08-15 by WO-1.19; the reasoning is in `CLAUDE.md`
   § Conventions and in the work order itself. **This step is the only per-phase answer to "where
   does this work go?" — the `Branch: phase/<n>-<slug>` line that opened all eight phase files went
   on 2026-08-16, WO-1.20.** Deleted rather than put in the past tense, for two reasons. No single
   tense fitted: Phases 1–3 named a branch that existed and was deleted, Phases 4–8 named one that
   was never cut, and eight headers in two voices read worse than none. And the answer is now the
   same for every phase, so writing it eight more times would guarantee this work order a successor
   — WO-1.19 rewrote the two files it knew about and there turned out to be six, which is the whole
   reason WO-1.20 exists. When Ship 3 settles branching, this step is the one line that changes.
   The branches themselves are history and the history is kept: `CHANGELOG.md`, WO-1.19's decision
   record, and the dashboard note below on where WO-1.13 landed.)*
4. Move its **Acceptance** lines into `TESTING.md` and run them. They are written to be checklist
   items already.
5. Then, and only then, do the roadmap maintenance protocol: tick the roadmap box, note any
   divergence in an *(italic paren)*, update the dashboard, add the `CHANGELOG.md` entry.

**Do not tick a work order that is written but unverified.** Same rule as the roadmap, same reason.

**Status vocabulary:** `⬜ NOT STARTED` · `🤖 CLAIMED — <dispatch>` · `🔍 AWAITING VERDICT — <dispatch>` ·
`🔨 IN PROGRESS` · `✅ DONE — <date>` · `🚧 BLOCKED` · `🔒 GATED` · `🚫 STRUCK — <date>` ·
`⏳ DEFERRED — <date>` · 🚩 marks a **go-live blocker**.

**`🔒 GATED` means do not start it, and what it is gated *on* is the work order's to say.** `next`
skips it and the gate report refuses it in those words. Every use of it in this directory meant
*waiting on Google's OAuth verification* until 2026-08-20, when
[WO-G2](gates.md#wo-g2--ship-2-gate-first-grades) took it for *waiting on the calendar* — four of its
boxes want a real class's real grades, and the term begins Sep 2. **That is the word used as defined
rather than widened**, and it is written here because two examples that happened to agree had started
to look like the definition. It is not `🚫` or `⏳`: the work is coming, it is counted, and the status
goes back to `⬜` when the thing it waits on arrives.

**The second half of that sentence is now a field rather than a hope, and the status line is where it
goes: `🔒 GATED — <what it waits for>`** (WO-1.31, 2026-09-12). The obligation had been on the
document and on nothing else since the word was defined, and a lock that names no gate **cannot be
re-checked and cannot expire** — [WO-7.2](phase-7-sync.md#wo-72--document-transfer--conflicts) kept
one for seventeen days after the argument behind it had been demolished for its whole phase, and it
was found by a human reading an unrelated runbook, not by any tool. `wo-gate.mjs` refuses a bare one
in the gate report and again directory-wide in `--audit`; the second is the one that matters, because
**a lock is the one status that guarantees nobody runs a gate report on it.** The grammar and its
limits are the **Status** row in § "Header fields" below — in particular that **nothing parses the
suffix**, and that `🚧 BLOCKED` is outside the rule. *(The check can only ask whether a gate is
**stated**, never whether it is still **live**. WO-3.18 is the reason to keep the difference in view:
its gate was stated, in its body, and had been discharged for five days when this landed — the lock
came off the same sitting, by hand, because that reading is a person's.)*

**`🚫` and `⏳` are the two that mean this is not coming, and 2026-08-16 (WO-1.21) is when the tracker
gained a word for it.** `🚫 STRUCK` is a *whether*: the owner decided it should not be built, and the
roadmap box it closes — if it has one — stops being a promise. `⏳ DEFERRED` is a *when*: not now, the
box stands, and it comes back the first time somebody wants the thing. **Neither is counted in either
dashboard**, because a phase with a ceiling under 100% teaches everyone to stop reading the number;
the dashboard below names what came out in the column beside the count, and a roadmap box belonging to
one of them keeps its place in `ROADMAP.md` wearing the matching glyph straight after its checkbox.
**They are two statuses and not one on purpose** — WO-3.13 and WO-2.7 are the two live cases and each
argues the difference in its own words. Neither can be `--start`ed, `--tick`ed or `--release`d, and
neither will ever satisfy a dependency: `wo-gate.mjs` says that in those words rather than reporting a
wait that can never end. **Both are written by hand and reversed by hand** — this is the owner's
decision, and no flag writes or unwrites it.

**🤖 and 🔨 are two different facts, and 2026-08-09 (WO-3.11) is when they stopped being one.**
`🤖 CLAIMED — <dispatch>` is written by `--start` and undone by `--release`: a run has this in flight.
`🔨 IN PROGRESS` is what `--tick` writes over an open Acceptance list: part-built, nobody in flight,
and `--release` refuses it. A work order that **landed** with lines it cannot close is neither — it is
`✅ DONE` with a `**Owes**` field. One glyph for the first two meant `next` stepped over finished work,
WO-3.3's gate failed on it, and `--release` could not be run without knowing which was meant.

**`🔍 AWAITING VERDICT — <dispatch>` is the third of those facts, and 2026-08-30 (WO-1.38) is when the
pipeline started producing it on purpose.** The verifier is now dispatched from a **fresh session on
every work order** — ten dispatches have died at a handoff and six at that exact seam — so a row
spends real time **claimed, with nothing in flight and a finished implementer behind it.** That is
neither of the two above: `🤖` says a run is working on it and `🔨` says the work is half-done, and
this one says the work is **finished and unchecked**. `--handoff` writes it at the implementer's
return and `--tick` is the only way out; a verifier FAIL does not change it, because a correction goes
back to the same implementer and the verdict is still owed.

**`--release` refuses it, and that refusal is the whole point of the status.** From the running order
it looks exactly like the abandoned claim `--release` exists to clear — and releasing it would put a
complete, unverified tree back to `⬜ NOT STARTED`, where `next` offers it to somebody as unstarted
work and the result file describes a work order nobody is holding. The tool names the file it would
orphan. **The two have to be told apart by the tool rather than by whoever is reading**, which is why
this is a status and not a note in the `Suggested` column. It is **not `✅ DONE`**, so it satisfies no
dependency and a gate report still refuses it: built is not verified. **The glyph is the owner's to
change; the behaviour is not.**

**Size:** `S` ≈ a sitting · `M` ≈ a day · `L` ≈ several days, and a candidate for splitting if it
starts to sprawl.

---

## Header fields, and the two ways they rot

The paragraph under a `## WO-x.y — Title` heading is read by `tools/wo-gate.mjs`, `wo-brief.mjs` and
by people. These are the fields it may carry. A field the script has never heard of **used to get
swallowed by whichever field was written before it**; since WO-2.16 it does not, because the boundary
between one field and the next is now a *position* — the start of a header line, or a `·` — rather
than the closed list below. A new field is still a change to `KNOWN_FIELDS` in `wo-gate.mjs` if you
want it read; it is no longer a change to what the field above it means if you forget.

| Field | Read by the tool as |
|---|---|
| **Ship** · **Status** · **Size** · 🚩 | The status line. `--start`, `--release` and `--tick` rewrite **Status** and nothing else |
| **Ship**, specifically | `1`, `2`, `3` — the ship whose table carries it, and whose gate work order depends on it. `—` means **in no ship**, which is a statement and not a blank: either the work order sits outside the delivery plan (the tooling ones — WO-2.14, WO-2.15), or it has been deferred out of a ship (WO-2.7), or no ship covering it exists yet (Phases 5–8, WO-G4 — the delivery table stops at Ship 3). **Every work order carries this field.** It was missing from thirty-three of them until 2026-08-09, which is exactly the rot the row below describes: absent read as *"no ship,"* when it meant *"nobody has said"* |
| **Status**, specifically | One of the nine in the vocabulary above, and **four of them take a `— <suffix>`** — `✅ DONE — <date>`, `🚫 STRUCK — <date, reason>`, `⏳ DEFERRED — <date, reason>` and `🔒 GATED — <what it waits for>`, beside the two the tool writes for itself (`🤖 CLAIMED — <dispatch>`, `🔍 AWAITING VERDICT — <dispatch>`). **The first three carry a date and `🔒` carries a sentence**, which is the row worth reading twice: the paragraph above puts *what it is gated on* on the document, and until WO-1.31 nothing read it back. A lock that says nothing **cannot be re-checked and cannot expire** — WO-7.2 wore one for seventeen days after WO-3.10 had demolished the reasoning behind it for the whole of Phase 7, and what found it was a human reading an unrelated runbook. `wo-gate.mjs` now refuses a bare `🔒 GATED` twice: as a second problem under the refusal the lock already earns, and directory-wide in `--audit` — the half that matters, because **a lock is the one status that guarantees nobody runs a gate report on it**. **Nothing parses the suffix and nothing may start to**: it is prose for a person, and a reader here that expected a date would make the sentence unwriteable. Write the em dash, which is what all six spellings above use. **`🚧 BLOCKED` is deliberately outside this rule** — it has its own row in the vocabulary, and widening the check to every non-`⬜` status is how a small fence becomes a large one |
| **Depends on** | Every `WO-` token is a gate; anything else on the line is reported as prose for a human to read. A `…` between two `WO-` tokens is **two dependencies and not a range** — the gate warns about it and will never expand it, because WO-G2's `WO-2.5 … WO-2.7` left WO-2.6 gating nothing for a week and a parser guessing at ranges invents dependencies nobody typed. **A value with no `WO-` token in it must be one of this directory's ways of saying *no dependencies*** — `—`, `-`, `–`, `none`, `nothing`, or `nothing` with a reason after it — **and anything else is refused by the gate** (WO-1.30). Those six raise no problem and no note, and the report reads `depends nothing` for all of them; a clause that is none of them parses to **zero** dependencies, and zero dependencies is indistinguishable from every dependency satisfied. That is not hypothetical: WO-G4, the 1.0.0 call, read `every work order` and **cleared its own gate** with a note beside the `PASS`, and WO-8.1's `every phase` did the same until 2026-08-28. If a clause is what you mean, **name the work order it stands for and keep the clause after it** — the way WO-8.1's names WO-7.3 and WO-G4's names WO-8.1 — because ids and prose together are the ordinary case: the ids gate, the clause is printed for a human, and 20 work orders are written that way |
| **Owes** | The work orders carrying this one's re-homed Acceptance lines, and **the one field here that is acted on rather than only reported**. Present exactly when a line has been moved, absent everywhere else. Each named ID must be pointed at by a `- [ ] … → WO-x.y` line below, and each of those pointers must land on **exactly one box that is still `[ ]`** under the target — `--tick` refuses the work order when one does not, and `--audit` resolves every pointer in the directory each run. Quote the target's box after the marker, the way **Closes roadmap** quotes a roadmap box, whenever the wording changed on the way; write the marker **bare**, because a `→ WO-x.y` inside backticks is read as prose about markers. **A value from which no ID parses is refused** — by `--audit`, naming the work order and its file line, and by `--tick`, which writes nothing (WO-1.29). There is no legitimate reading of one: the two sentences above say the field is present exactly when a line has moved and that every ID on it must be pointed at, and a value with no ID satisfies neither. It is a **refusal** where a field name written in prose draws only a NOTE, because that is prose discussing a field and this is the value of a field really at a field position. **The prose goes in the body**, where a reader looks for it and no parser does — which is where WO-4.3's went on 2026-09-07, after a fortnight in this slot in which both of the cross-checks above ran over an empty list and reported it clean |
| **Blocks** | Reported, never acted on, and **never a dependency** — it is the opposite of one. Prose written by a hand rather than a list of IDs: WO-1.1's says `everything` and WO-1.5's ends `— **unblocked as of 2026-08-04**`. Until WO-2.16 the `WO-` tokens on it reached the dependency walk, so WO-1.5 — the backup work order the whole sprint waits on — was reported as *depending on* WO-1.6. Both were ✅ DONE so nothing was gated wrongly, which was luck: the same line between two open work orders is a cycle the gate would have called satisfied |
| **Target** | Reported, never acted on. A date, on three of the four gate work orders — WO-G4 has none, because the 1.0.0 call is the one gate no calendar can set — because a gate is otherwise calendar-bound rather than work-bound. It sat inside `Depends on` until WO-2.16 for the same reason **Blocks** did, and got away with it because a date carries no `WO-` token |
| **Closes roadmap** | Each `"quoted fragment"` must match **exactly one** box in `ROADMAP.md`, which `--tick` then ticks — **unless the line opens *(no box***, in which case nothing on it is a fragment and a quotation there only says whose box it is (WO-1.67). **One box, one work order**: `--audit` fails a box two work orders' fragments both reach, unless it is excused by name in `SHARED_BOXES` in `tools/wo-gate.mjs` — one is, WO-2.1 and WO-2.10's *Marking screen*, an amendment |
| **Amends roadmap** | Reported, never acted on. This work order changes the promise of a box some earlier one already closed — WO-2.12 and WO-2.13 carry it. The *(italic paren note)* it owes `ROADMAP.md` is still a hand edit |
| **Takes from WO-x.y** | Prose. Nothing reads it |
| *anything with no row here* | **Read by nothing, and said so once per gate report.** It is parsed far enough to keep it out of the field written above it, and `node tools/wo-gate.mjs WO-x.y` names it as a field with no row. If it is real, give it both a row here and a line in `KNOWN_FIELDS`; if it is not, take it out of the header block. This row exists because three fields — **Amends roadmap**, **Blocks**, **Target** — were each invented by a hand, absorbed in silence, and found one at a time by a human reading the gate's output and thinking it looked odd |

**A field is recognised by where it sits as much as by its name.** It must start a line of the header
block or follow a `·`, and the asterisks must hold nothing but capitalised words — plus the `WO-x.y`
that `**Takes from WO-2.9**` names its own argument with. Bold *prose* inside a field's value is left
alone and stays part of that value, which is why WO-1.13's *see **Why it exists** below* does not end
its **Closes roadmap** line and WO-1.11's **Not a go-live blocker.** does not end its **Depends on**.
Write a new field at the start of a line, the way every existing one is written, and it will be seen.

**That rule is enforced in both halves of the parser since WO-1.27 — the scan that names the fields
and the parse that reads their values — and until 2026-09-06 it was enforced in one.** `fieldsIn()`
read the block's lines and applied the position rule; the value parse was a regex over the block
collapsed into one string, where there are no positions left to apply it to, so **a field name
written in prose was read as a field by everything that actually consumes one**. WO-6.3's header
paragraph ran straight on into an italic note ending `` `**Owes**`.)* ``, and the phantom **Owes**
that produced was printed on WO-6.4 and WO-6.5 — two work orders that have never had the field —
because a gate report names a *dependency's* **Owes** beside it. Both readers now come off one
predicate, and a field-shaped token written anywhere else **draws a NOTE on the gate report naming
its line**. It is a note and never a refusal: prose in a header block may legitimately discuss a
field name, as the row above and this paragraph both do. If you meant it as a field, move it to the
start of a line — which is what WO-2.52's `**Takes from WO-2.51**`, written mid-sentence and the one
live instance in the directory the day the note was built, needed.

**Everything must sit in one paragraph with no blank line in it.** The header block ends at the
first blank line, and a field below that line is invisible to every script here — WO-2.8's
**Closes roadmap** sat one blank line out of reach under an italic note, so `--tick` would have
reported "no **Closes roadmap** line" and closed nothing, and its box was only ever ticked by hand.

**Quoting a `Closes roadmap` fragment — four rules, each one learned from a fragment that matched
nothing.** The matcher normalises backticks, `**`, ellipses, trailing punctuation and case, then asks
whether one roadmap line *contains* the fragment.

1. **Quote the box, do not paraphrase it.** WO-2.11 wrote *"Cancel a pass issued by mistake, writing
   nothing to the log"* for a box that reads *"The pass banner, and cancelling a pass issued by
   mistake — writing nothing to the log."*
2. **Include the parentheticals.** WO-2.5 and WO-8.3 both dropped one and both matched zero boxes.
3. **A fragment is matched against ONE line.** Roadmap boxes wrap; stop where the box wraps and end
   with `…`, which is stripped. You may stop early, you may never skip a middle — an ellipsis in the
   *middle* of a fragment matches nothing, which is how WO-6.2's fragment failed.
4. **Anything in double quotes on that line is read as a fragment**, including inside an *(italic
   paren note)*. Write notes about fragments in backticks, and use no quotation marks at all when the
   work order closes no box — WO-1.13, WO-3.10 and WO-G4 each pointed at a heading or a paragraph
   rather than a checkbox, and each was reported as rot until the quotation marks came off.
   **The one exception is a line that opens *(no box*** (WO-1.67, 2026-10-09): nothing on it is read
   as a fragment, so a no-box line may quote another work order's box to say whose it is — WO-8.16's
   does, and before that rule `--tick WO-8.16` ticked WO-8.6's box. The test is the opening words,
   after an optional `Phase N →`; `no box` anywhere else on the line is prose and changes nothing.

**A re-homed Acceptance line stays `- [ ]`.** *(2026-08-09, WO-3.11.)* When a line names work another
work order will actually do, leave the box open, add `**Owes** WO-x.y` to the header beside
**Depends on**, and end the line with a bare `→ WO-x.y` and a quotation of the box that carries it now:

```
- [ ] Reweighting recomputes every displayed grade … the crossing in both directions.
      → WO-3.5 "Reweighting recomputes every displayed grade in that class immediately"
```

**Never `- [x]`.** WO-3.1's two were ticked by hand for a day, each with a paragraph underneath saying
that ☑ meant *resolved on this work order, not verified* — and a mark that needs a paragraph to stop it
meaning "verified" is the wrong mark, with the paragraph in a place no check reads. The marker says the
same thing on its face and is checkable from both ends. **The debt ends when the target ticks its box:**
`--audit` then fails on the pointer — a box that is already `[x]` — which is the signal to tick the line
at the source on that evidence and take the **Owes** field off.

**Run `node tools/wo-gate.mjs --audit`.** It checks every fragment in this directory against
`ROADMAP.md`, every `**Owes**` pointer against the box it names, and `ROADMAP.md`'s progress dashboard
against the boxes under its own `## Phase N`
headings. It writes nothing, and it is the cheapest way to find out that a box was reworded under a
work order that will not be ticked for another six weeks.

*(That sweep was run for the first time on 2026-08-08, at WO-2.15, and found **nine** problems across
sixty-three work orders: six fragments quoting a box that had been reworded or elided, one too short
to match safely, one field below the header paragraph, and one quoting a heading rather than a box.
All nine are fixed above, each with a dated note at the fragment. The point is not the nine — it is
that every one of them would have surfaced as a silent no-op at tick time, months later, on a work
order whose author had moved on. Which is exactly what happened to WO-2.5 on 2026-08-08.)*

---

## Acceptance-line marks

*(2026-08-26, WO-1.28.)* The section above describes the **header paragraph**. This one describes a
mark on a **box**, which is a different thing about a different part of the work order, and that is
why it is a section of its own rather than a tenth row in that table.

Two marks, and the pair is the point: each says what **kind of evidence** closes a line, in the one
case where the answer is *"not a build"*. Everything else in an Acceptance list is closed by writing
code and running `verify-shell.mjs` over it.

| Mark | The line says | Who can close it |
|---|---|---|
| 👤 | No headless browser can close this — it wants a person, on real hardware, with a thumb | The owner, on an iPad or a laptop, written up in [`TESTING.md`](../../TESTING.md) |
| 📆 | **No build can close this — it waits on the calendar.** A fortnight of a real term, two consecutive weekly runs on real grades, four weeks of real attendance | Time, and then the owner re-running it |

**Write the mark straight after the checkbox** — `- [ ] 📆 Two consecutive weekly runs on real
data …`. `wo-gate.mjs` accepts it anywhere on the line, because 👤 has been written at both ends
across this directory for three weeks depending on whether the whole line or one clause is the
human's, and a position rule invented now would silently unmark half of them. A mark **inside
backticks is prose about the mark, not a mark** — the same rule `→ WO-x.y` markers already carry, and
the reason this section can discuss 📆 without every paragraph of it becoming a deferred box.

**Neither mark closes anything, and `--tick` treats the two identically.** A marked line stays
`- [ ]`, holds its work order at 🔨 IN PROGRESS, and closes no roadmap box, on a green harness and a
green sweep, exactly as an unmarked one does. That equivalence is load-bearing: the moment a mark
becomes a way to *close* a box by describing it, both marks are worth nothing.

**📆 changes exactly one thing: whether the work order it sits in gates its dependents.** A dependency
that is 🔨 IN PROGRESS and whose **every open** Acceptance line is 📆 reports as *code-complete* — a
NOTE naming what it is still waiting for, instead of the `FAIL | dependency … is 🔨 IN PROGRESS, not
✅ DONE` it used to earn. **This is derived from the boxes, never asserted by a hand.** A header field
saying the same thing — `**Soft depends on**`, or any spelling of it — was the tidy version and is
refused: a field is an assertion *about* the boxes underneath it and drifts from them, which is the
failure the table above already records three times. A derived answer cannot drift, because there is
nothing to drift from.

**Five fences, and each is a way the mark could eat something it must not.**

1. **A gate work order never accepts a 📆 dependency.** [WO-G3](gates.md#wo-g3--ship-3-gate-signals)
   exists precisely to check what the mark defers, so it is the one dependent for which
   *code-complete* answers nothing it was written to ask. `node tools/wo-gate.mjs WO-4.5` passes on
   WO-4.3 and `node tools/wo-gate.mjs WO-G3` refuses the same work order on the same tree; the two
   together are what says the mark did not eat the gate.
2. **Only 🔨 IN PROGRESS qualifies.** ⬜ has no code for the mark to be about; 🤖 CLAIMED is in flight
   and its tree is moving under whoever is reading it; 🚫 STRUCK and ⏳ DEFERRED are **dead ends
   rather than waits** and keep WO-1.21's own wording — *"it will never be ✅ DONE"* — because a dead
   end reported as a wait is the confusion that whole work order exists to prevent.
3. **Mark the line, not the work order.** One unmarked open box and the dependency blocks again.
   That is what stops the mark waving through genuinely part-built work, and it is why this is not a
   status word: a status is about the work order, and the question is about each line.
4. **A 🔨 work order with nothing open is not code-complete-and-waiting** — it is a work order
   somebody forgot to `--tick`. "Every open line is marked" is trivially true of an empty list, and a
   defer reported over nothing reads like a pass.
5. **It chains, and every hop is said out loud.** WO-4.5 will itself be 🔨-with-a-📆-box from ~Sep 13
   to ~Sep 23, and [WO-6.4](phase-6-calendar-glance.md#wo-64--the-glance-page) depends on WO-4.5. The
   gate report names the near hop, then each far one with `(through WO-x.y)` beside it — a two-hop
   defer that reads like a one-hop pass is worse than the refusal it replaced.

**Why not `**Owes**`.** That field means *another work order will do this work*, and every pointer
under it has to land on exactly one open box beneath a named target. WO-4.3's real-data box is not
work anyone else does; it is the **same** work, waiting on a term that starts Sep 2. Re-homing it to
WO-G3 would invent a debtor to satisfy a parser, and would file the box under the one work order that
must not be able to open without it. **Owes** is untouched by any of this, in both directions: an
open re-homed line still counts as open when 📆 is being asked about.

**Marks are on the boxes, and the running order says so in prose too** — § Ship 3's *"Rows 4 and 5
are rowed twice on purpose — built before the term, closed after it"* is the same fact, written for a
reader. The prose came first, on 2026-08-19; the tool refused WO-4.5 over it on 2026-08-25. When the
two disagree, the boxes are the record.

---

## Ride-along rows

*(2026-08-28, WO-1.35.)* The two sections above describe the **header paragraph** and a mark on a
**box**. This one describes a mark on a **row of the running order** — a third thing, about a third
part of the tracker — and it is a section of its own for the reason the one above is: it is not a
field, so a tenth row in that table would file it under fields and teach the next reader to look for
it in a header block.

**Some rows here are not work to schedule. They are work to fold into a sitting that is already
open** — an hour of `index.html` while somebody is in `index.html` anyway. 🎒 in the `Suggested`
column says that, and names what the row rides with.

| Written in the `Suggested` cell | Read as |
|---|---|
| 🎒 `index.html` — **Nothing blocks it.** An hour, whenever … | a ride-along, riding with `index.html` |
| 🎒 anything — **Rides along with anything.** Depends only on … | a ride-along, riding with anything |
| **After row 21** | **not** a ride-along. That is a sequence, and **Depends on** carries it |

**`next` steps over a marked row and says so.** Named, with what it rides with and the command that
starts it anyway, in the same shape it already prints a skipped 🔨 — because *a row that vanishes
from the report is a row nobody remembers*, which is this section's own defect inverted.

**🎒 changes ordering and nothing else.** It closes no box, opens no gate, satisfies no dependency,
and holds no work order at 🔨 IN PROGRESS. A marked row is `⬜ NOT STARTED` and fully buildable:
`node tools/wo-gate.mjs WO-8.13` produces the gate report it produced before the mark went on, word
for word, and still clears. **That equivalence is load-bearing**, exactly as the one above it is — a
mark that could refuse by ID is 🔒 GATED under a new name, and 🔒 already exists for the thing it
means. The line this draws is between *deprioritised* and *forbidden*, and only the first of those
is a scheduling note.

**Write it at the start of the cell; what it rides with runs to the first em dash.** Backticks and
bold are stripped off, so `` 🎒 `index.html` — … `` rides with `index.html`. **This has a position
rule where 📆 refused one, and the difference is the subject.** 👤 had been written at both ends of
forty-two Acceptance lines before anybody wrote a rule down, so a position rule invented then would
have silently unmarked half of them. A `Suggested` cell is free prose in thirty shapes and 🎒 has
never been written in one before today — so there is nothing to unmark, and *"anywhere in the cell"*
would read a cell that **mentions** a ride-along as being one. **A mark inside backticks is prose
about the mark, not a mark**, the rule 📆 and `→ WO-x.y` already carry, and the reason this section
can write the glyph while explaining it.

**`--audit` reports a marked row that has become the first `⬜` in the running order — as a NOTE,
never as a problem.** *(**"In the running order", not "in its section", since WO-1.36, 2026-10-01.**
The shelf above a ride-along is every `⬜` row above it in this file, whatever heading it sits under,
because the NOTE says `next` steps over the row and `next` ignores headings: an open row in an
earlier section is the row `next` answers instead, and a sitting that can host the fold. The NOTE
still names the section the row sits in. The ruling, and the reading that lost, are at
`rideAlongReport()` in `tools/wo-gate.mjs`; a `--self-check` plant on two headings of its own pays
for it.)* That state is precisely what this mark was written out of: the shelf above WO-8.13
emptied on 2026-08-28, `next` began answering with the one row that spends a paragraph asking not to
be answered with, and nothing said so. But an empty shelf is not two documents disagreeing. It has
**three** correct answers — re-place the row, start it, or take the mark off — and which is right is
a call about somebody's week, so the audit names it and stops. A tracker that goes red until a human
makes a judgment call teaches its reader to clear it without making one.

**Do not mark a row whose `Suggested` column merely says "After row 21."** That is a sequence and
`Depends on` already carries it. Only a row whose argument is *fold this into a sitting that has X
open* earns the mark. The two live cases on the day this was written are
[WO-8.13](phase-8-packaging.md#wo-813--the-about-modal-names-two-documents-and-not-the-licence) —
row 10 then, row 42 since it was re-placed on 2026-08-29, an hour of `index.html` — and [WO-6.5](phase-6-calendar-glance.md#wo-65--a-tapped-day-opens-on-that-day),
row 18, which rides with anything. Read every other candidate against that sentence rather than
against the word "after".

**The `Suggested` column keeps its sentence, and nothing parses it.** The mark is the parseable half
of something the column has been writing in prose for a week; a parser over the column itself was
this work order's **Out of scope**, because thirty rows of argument in thirty shapes is the second
truth the `--audit` rules exist to prevent. **The glyph is the owner's to change; the behaviour is
not.**

*(**Why a mark and not a fifth reading of `Depends on`.** § Ship 3's preamble keeps a count of real
ordering constraints found somewhere other than the header fields, and this is the fifth — but it is
**the first that is not a dependency**. Nothing blocks WO-8.13 and it blocks nothing, so no amount
of work on that field would ever have caught it. The mitigation had been the row's **position** at
the foot of a table, and position is not stable: it is undone by the rows above it succeeding.)*

---

## Citing code

**Cite a symbol, not a line number.** `src/classes.js`'s `dateField()`, `.term-date` in
`src/shell.css`'s coarse block, the DAYS OFF section of `src/shell.css` — never `src/classes.js:1046`.
A symbol is found by grep and moves with the code it names; a line number is a claim about a tree
that is still being edited, and it decays silently. Nothing checks these. No harness reads prose, no
harness opens the sibling repo, and a wrong pointer costs nothing at write time and misleads a reader
months later. The reader is the only instrument there is.

**The two exceptions**, both narrow: a citation into a **frozen artifact** — a specific commit, a
file in Roll Call! that this work is copying from, a dispatch result already written — where the line
cannot move; and a citation a **tool parses**, which the tool's own format decides. When you cite a
line in the sibling repo, cite the symbol *and* the line, because the symbol is what survives and the
line is what a reader checks it against.

*(The scar: WO-2.23, 2026-08-10. Its comment above `.term-date` failed verification **four times in a
row**, every time on a checkably false claim about Roll Call! — three of substance, and then a fourth
where the reasoning was right in every particular and the line number was off by six, pointing a
reader at two modal-width rules. The same work order's own **Why it exists** paragraph carried five
line numbers; by the time it closed, three had drifted under WO-3.17's commit and two under its own
comment additions. It cost five verification rounds to learn that prose about code is unguarded by
construction, and that the cheapest defence is to write pointers that cannot drift.)*

---

## The files

| File | Work orders | Roadmap phase |
|---|---|---|
| [`ROUTING.md`](ROUTING.md) | — | Which agent gets which work order, and why |
| [`gates.md`](gates.md) | WO-G1 … WO-G4 | The delivery gates and the 1.0.0 call |
| [`phase-1-shell-store-roster.md`](phase-1-shell-store-roster.md) | WO-1.1 … WO-1.93 | Phase 1 |
| [`phase-2-attendance.md`](phase-2-attendance.md) | WO-2.1 … WO-2.65 | Phase 2 |
| [`phase-3-gradebook.md`](phase-3-gradebook.md) | WO-3.1 … WO-3.83 | Phase 3 |
| [`phase-4-signals.md`](phase-4-signals.md) | WO-4.1 … WO-4.6 | Phase 4 |
| [`phase-5-outreach.md`](phase-5-outreach.md) | WO-5.1 … WO-5.17 | Phase 5 |
| [`phase-6-calendar-glance.md`](phase-6-calendar-glance.md) | WO-6.1 … WO-6.9 | Phase 6 |
| [`phase-7-sync.md`](phase-7-sync.md) | WO-7.1 … WO-7.17 | Phase 7 🔒 |
| [`phase-8-packaging.md`](phase-8-packaging.md) | WO-8.1 … WO-8.18 | Phase 8 |

*None of these files says where its work goes, on purpose. **Work lands on `main`** — step 3 above
is the single answer for every phase, and the `Branch:` line that opened all eight went on
2026-08-16 rather than be maintained in eight copies (WO-1.20).*

**The middle column is first-and-last in document order, and `node tools/wo-gate.mjs --audit` reads
every row of it against the file it names** *(2026-08-16, WO-1.21)*. The `…` is prose shorthand for
"through", never a range to expand — which is why `WO-2.1 … WO-2.34` is correct over thirty-three
work orders, WO-2.2 having been merged into WO-2.1 on 2026-08-06. **Nine rows rot the same way, one
per phase, every time a phase gains a work order**: the Phase 1 row read `WO-1.1 … WO-1.19` from the
day WO-1.20 was booked, and it was fixed here as a check rather than as a row because the next
booking breaks it again otherwise. A file with work orders and no row is caught too — a file nothing
indexes is a file nobody reads. **The table above is the work this system tracks; the section below
is the files it is made of**, and those rot the same way.

---

## The pipeline's own files

**Read this before editing the pipeline.** WO-1.38 changed the shape of a dispatch in **six** files
and wrote five of them; the one it left behind was `.claude/commands/wo.md`, which went on telling a
human to relay an Acceptance list from the stop that had just stopped producing one. Nothing noticed,
because nothing was reading it — and *"named nowhere"* is the state this table exists to end.

| File | What it is | What watches it |
|---|---|---|
| [work-order-orchestrator.md](../../.claude/agents/work-order-orchestrator.md) | The dispatcher's own instructions: the gates, the route, the brief, the wait, the handoff, and the two reports | Its own line count, self-asserted at the foot of the file — and `tools/wo-sweep.mjs` § 21, as the **reference** half of a pair |
| [wo.md](../../.claude/commands/wo.md) | **The file a human types** to start a dispatch, and the one file in the pipeline with no agent standing between it and a person | `tools/wo-sweep.mjs` § 21, against the orchestrator's file, on three claims about **the pipeline's stops** |
| [work-order-implementer.md](../../.claude/agents/work-order-implementer.md) | What a Claude implementer is dispatched with | Nothing |
| [work-order-verifier.md](../../.claude/agents/work-order-verifier.md) | What the verifier reads, cold, on a fresh session | Nothing |
| [AGENTS.md](../../AGENTS.md) | What a dispatched agent is told — Codex reads this and not `CLAUDE.md` | `tools/wo-sweep.mjs` § 21, against [`CLAUDE.md`](../../CLAUDE.md), on four claims about **the rules both files carry** — WO-1.41, 2026-08-30. It is the **second pair**, and `CLAUDE.md` is its **reference** half: the rules are maintained there, and `AGENTS.md`'s own first paragraph says so |
| [ROUTING.md](ROUTING.md) § "What every Codex brief must carry" | The constraints block `tools/wo-brief.mjs` copies **verbatim into every brief, on both routes** — so a sentence here is a sentence every implementer is handed. Since WO-1.66 (2026-10-09) it carries the owed `TESTING.md` section, beside the concrete heading `wo-brief.mjs` writes into the brief's § 5 | **Only its heading**: `tools/wo-brief.mjs` refuses to write a brief if the section is gone. Nothing reads its words, and `--tick`'s refusal is what enforces the `TESTING.md` line it carries |

*The scripts are not here — they are in [`tools/README.md`](../../tools/README.md), which is their
own map and says which of them checks itself.*

**`.claude/` is in `wo-sweep.mjs`'s `IGNORE_DIRS` and stays there.** Every app-code claim in that
directory is prose *stating the prohibition*, so a walk that reached it would have all twenty
sections above § 21 reading agent instructions as source. § 21 gets to its files by **naming their
paths** instead, which is also why three of the six rows are watched, two are not, and the sixth —
`ROUTING.md`'s constraints block, added at WO-1.66 — is watched only for being there: a pair is a
hand-maintained thing and not a directory scan. Adding a row here watches nothing on its own.
*(**The second pair needs no path trick and is still named rather than walked**: `AGENTS.md` and
`CLAUDE.md` sit at the repository root, where the walk already reaches them — but every other section
reads them as prose about code, and a pair is a list a person maintains either way.)*

**What § 21 checks is contradiction, not symmetry** *(WO-1.40, 2026-08-30)*. These files are
*supposed* to differ — the caller's file has no business restating the dispatcher's, and demanding
that it did would force the pipeline to be written out a third time — so **silence is green**, and
what gets reported is one file giving an instruction the other forbids. It reports it as a `REVIEW`
rather than a `FAIL`, because on prose only a person can tell a contradiction from narrower telling;
the mechanical half — whether the claims still match the file they are maintained against, and
whether this table still names both halves of every pair — is a second check beside it and **does**
go red. The claim lists are in `tools/wo-sweep.mjs` § 21 — **two pairs, three claims and four** — and
they are meant to be amended by hand. **They are the fourth thing each pair has to keep in step**:
the two files, this table's row for them, and then the claims.

**So: change the shape of the pipeline in one of these files and change it in the others in the same
sitting.** § 21 is a fence and not a reading — it knows three claims about where a dispatch stops and
four about the rules `AGENTS.md` and `CLAUDE.md` both carry, and nothing else at all; the two rows
still reading *Nothing* are watched by no one.

---

## Dashboard

| Phase | Work orders | Done | Not coming | Status |
|---|---|---|---|---|
| 1 — Shell, store, roster | 93 | 93 | — | 🔨 IN PROGRESS (reopened nineteen times; last on 2026-09-03) |
| 2 — Attendance | 63 | 63 | ⏳ WO-2.7 | 🔨 IN PROGRESS |
| 3 — Gradebook | 82 | 81 | 🚫 WO-3.13 | 🔨 IN PROGRESS |
| 4 — Signals | 6 | 6 | — | ✅ DONE — 2026-09-30 |
| 5 — Outreach | 16 | 15 | 🚫 WO-5.11 | 🔨 IN PROGRESS — WO-5.1, WO-5.2 and WO-5.3 all ✅ DONE; the first two 2026-08-28 and the send flow **2026-08-29, when the owner read its last two 👤 lines on hardware** — the draft opened in the default client on both devices and the copy reached the sent folder. **That sitting is also where rows 5.5–5.8 came from**: six changes asked for after using it, booked rather than folded in, plus one defect fixed the same day (WO-5.2’s editor had no way out — see its note). **Three of those rows are already ✅ — WO-5.6, WO-5.5 and now WO-5.4, all 2026-08-29**; WO-5.7 and WO-5.8 ⬜. **WO-5.4 is the one that mattered for Sep 2**: it writes the `contact` entry two Phase 4 readers were already reading, so the cooldown has an input for the first time. **WO-5.9 joined them 2026-08-30** — a ride-along inside `tools/verify/contact-log.mjs` that drives the one branch of that writer nothing had ever walked, and the only row here that changed no app code. The phase stays 🔨 — the owner's call on the day, with two rows still ⬜. **WO-5.7 ✅ 2026-09-12**, its paste read on hardware the same day, and **WO-5.10 booked out of its verdict** — an XS ride-along on `src/outreach-view.js` for the one field the projector branch does not empty, found by the implementer and confirmed by the verifier — **and ✅ 2026-09-15**, its second Acceptance line reworded on the owner's ruling rather than closed by code. **WO-5.11 booked the same evening**, scheduled rather than 🎒: the owner registered Gmail as Chrome's `mailto:` handler and the PWA window navigated to Gmail's bare compose page — one attribute, and an iPad reading that decides it. **And 🚫 STRUCK before the evening was out** — the iPad passed and the laptop failed: with `_blank` Chrome left a blank tab on the `mailto:` URL and never reached the handler, so the attribute came out and the harness now asserts its absence. **And WO-5.8 was cut in four on 2026-09-20 before it was ever dispatched** — the last `Size L` row in the directory, cut along its own deliverable seams on the WO-6.4 precedent because one L is roughly a whole session window. It keeps its id, its running-order slot and the picker; [WO-5.13](phase-5-outreach.md#wo-513--every-template-whatever-the-recipient) took the audience-filter reversal and **must land first**, [WO-5.14](phase-5-outreach.md#wo-514--the-compose-doors-take-a-list-and-which-header-the-others-ride-in) took the address list and the disclosure ruling WO-5.8 said it owed, and [WO-5.15](phase-5-outreach.md#wo-515--one-contact-several-audiences) was booked out of the reading rather than out of WO-5.8's Deliverables — `writeContact({ audience })` is a scalar enum with three readers and a draft to two guardians and the counselor has no single value for it. **WO-5.13 and WO-5.14 both PASS their gates today**; WO-5.14 names WO-5.3 and not WO-5.12 on purpose, because WO-5.12 is 🔨 on an Outlook reading the owner has no account for. **Three of the four landed the same day they were cut — WO-5.13 ✅, WO-5.14 ✅ and WO-5.8 ✅, all 2026-09-20** — so the sentence above saying WO-5.8 is ⬜ is history rather than state, and the picker consumed both settled rulings instead of re-opening either. **The one judgment left to it was decided the other way from WO-5.3's**: an addressless recipient is now **genuinely unchoosable**, refused at the chip out loud, and the standing harness check that clicked her was rewritten rather than re-asserted — argued at `toggleOutreachRecipient()`, because under a selection the same tap means *also send this to her* over a message that is finished. **No 👤 and no 📆 on that row**, which is unusual enough to say. What is left of the cut is [WO-5.15](phase-5-outreach.md#wo-515--one-contact-several-audiences) ⬜, and the phase stays 🔨 on it and on WO-5.12 |
| 6 — Calendar & glance | 9 | 9 | — | 🔨 IN PROGRESS |
| 7 — Drive sync | 17 | 16 | — | 🔨 IN PROGRESS — WO-7.1 ✅ DONE 2026-08-24, all six lines closed the same day including the three that needed a human; WO-7.2 ✅ DONE 2026-09-07, both two-device lines closed by the owner on two Chrome profiles; WO-7.4 ✅ DONE 2026-09-26, the sign-in opened on the deployed domain and read on the laptop and the iPad; WO-7.5 ✅ DONE 2026-09-26, the header's sync button; WO-7.6 ✅ DONE 2026-09-26, the privacy documents say when Google's library loads, read off the deployed /privacy; WO-7.7 ✅ DONE 2026-09-26, a download repaints the open screen, read both ways on laptop and iPad; WO-7.3 still 🔒 |
| 8 — 1.0 packaging | 18 | 13 | — | 🔨 IN PROGRESS |
| Gates | 4 | 3 | — | WO-G2 ✅ **2026-09-30**: worked 2026-09-29 with six of eight boxes closed, and the letter-scale setting and the backup drill closed the next day on the owner's reading; WO-G3 ✅ **2026-09-30** on the owner's ruling, watched across four weeks of the term with nothing recorded |
| | **308** | **299** | **3** | `[█████████░] 97%` |

***Phase 1's row moved by hand on 2026-09-03, from `46 | 36` to `48 | 36`, and the total with it.***
*Two rows were booked that day —* [WO-1.47](phase-1-shell-store-roster.md#wo-147--a-zero-typed-into-a-date-field-clears-the-date-and-takes-the-field-with-it)
*and* [WO-1.48](phase-1-shell-store-roster.md#wo-148--a-date-field-cannot-tell-mid-typing-from-cleared-and-the-app-infers-it-anyway)
*— which is the one edit that makes this table stale the moment it lands, because `--tick` only
rewrites it when something is ticked and neither row will be for days. Recomputed against the same
rule `--tick` applies, and* **the next `--tick` is still the authority**, *exactly as the note below
says. The percentage went* **down** *a point on a denominator that grew: 133 of 165.*

***And by hand again on 2026-09-06, from `49 | 37` to `50 | 37`.*** *Same cause, third instance:*
[WO-1.50](phase-1-shell-store-roster.md#wo-150--a-document-you-can-read-is-not-a-document-anything-checks)
*was booked that day and* `--tick` *only rewrites this table when something is ticked, so a booking
that ticks nothing leaves the count one short until the next unrelated tick. The percentage went*
**down** *again on a denominator that grew — 134 of 167 is 80%, where 134 of 166 was 81% — which is
the direction a booking should move it and the direction a stale table hides.* **Recomputed against
`recomputeDashboard()`'s own rule and not by counting rows here**: *total is headings minus struck
and deferred, done is* `✅ DONE`*, and the percentage is* `Math.round`*. The next* `--tick` *is still
the authority.*

***And by hand again on 2026-09-08, from `50 | 42` to `51 | 42`.*** *Same cause, fourth instance:*
[WO-1.51](phase-1-shell-store-roster.md#wo-151--the-word-boundary-that-keeps-nothing-a-sentinel-is-asserted-nowhere)
*was booked that day out of WO-1.30's verification, and* `--tick` *only rewrites this table when
something is ticked — WO-1.30's own tick ran minutes earlier, so this booking missed it by one
command. The percentage went* **down** *again on a denominator that grew — 140 of 168 is 83%, where
140 of 167 was 84% — and the bar did not move, because* `filled` *is* `Math.floor(pct / 10)` *and both
numbers floor to eight.* **Recomputed against `recomputeDashboard()`'s own rule and not by counting
rows here.** *The next* `--tick` *is still the authority.*

***And by hand again on 2026-09-12, from `51 | 43` to `52 | 43`.*** *Same cause, fifth instance, and
this one missed the* `--tick` *by minutes in the other direction:* [WO-1.52](phase-1-shell-store-roster.md#wo-152--a-planning-document-can-contradict-the-tracker-and-nothing-looks)
*was booked out of WO-1.31's verdict sitting, and WO-1.31's own tick had already run and already
written this table.* **The percentage went down again on a denominator that grew** *— 141 of 169 is
83%, where 141 of 168 was 84% — and the bar did not move, for the same reason as last time. Recomputed
against* `recomputeDashboard()`*'s rule, not by counting rows. The next* `--tick` *is still the
authority.*

***And Phase 5's by hand the same afternoon, from `9 | 8` to `10 | 8`.*** *Sixth instance:* [WO-5.10](phase-5-outreach.md#wo-510--the-status-line-is-the-one-field-the-projector-does-not-empty) *was booked out of WO-5.7's verdict sitting after WO-5.7's own tick had run. 142 of 170 rounds to 84% where 142 of 169 did, so the percentage held and the bar with it. Recomputed against* `recomputeDashboard()`*'s rule. The next* `--tick` *is still the authority.*

***And again that evening, from `10 | 8` to `11 | 8`.*** *Seventh instance:* [WO-5.11](phase-5-outreach.md#wo-511--a-web-mail-handler-takes-the-pwa-window-with-it) *was scheduled out of the same sitting, after the owner hit it on the laptop. 142 of 171 is 83% where 142 of 170 was 84%, the bar stays at eight. Recomputed against* `recomputeDashboard()`*'s rule. The next* `--tick` *is still the authority.*

***And back again before the evening was out, from `11 | 8 | —` to `10 | 8 | 🚫 WO-5.11`, and the total from `171 | 142 | 2` to `170 | 142 | 3`.*** *Eighth instance, and the first in the other direction:* [WO-5.11](phase-5-outreach.md#wo-511--a-web-mail-handler-takes-the-pwa-window-with-it) *was built, verified and* **struck on the laptop reading** *in one sitting — a struck row leaves the count, per the rule above, and takes its place in the* Not coming *column. 142 of 170 is 84% again. Recomputed by hand against* `recomputeDashboard()`*'s rule, because* `--tick` *cannot run on a struck row and nothing else rewrites this table. The next* `--tick` *is still the authority.*

***And forward once more the same night, from `10 | 8` to `11 | 8`, the total from `170` to `171`.*** *Ninth instance:* [WO-5.12](phase-5-outreach.md#wo-512--a-webmail-door-that-is-not-a-mailto) *was booked out of WO-5.11's striking — the answer to what struck it. 142 of 171 is 83% where 142 of 170 was 84%, the bar stays at eight, the* Not coming *column keeps its three. Recomputed against* `recomputeDashboard()`*'s rule. The next* `--tick` *is still the authority.*

***And Phase 6's by hand on 2026-09-15, from `6 | 4` to `8 | 4`, the total from `171 | 143` to `173 | 143`.*** *Tenth instance, and the first that booked two rows out of one:* [WO-6.7](phase-6-calendar-glance.md#wo-67--the-glance-pages-stack-its-readers-and-the-quiet-day) *and* [WO-6.8](phase-6-calendar-glance.md#wo-68--today-and-this-week-waiting-to-be-graded-and-closing-in) *were cut out of WO-6.4, which keeps its id and its roadmap box and drops L → M. 143 of 173 is 83% where 143 of 171 was 84%; the bar stays at eight. Recomputed against* `recomputeDashboard()`*'s rule. The next* `--tick` *is still the authority.*

***And Phase 4's by hand the same day, from `5 | 3` to `6 | 3`, the total from `173 | 144` to `174 | 144`.*** *Eleventh instance, and the first booked out of a **verdict** rather than a sitting:* [WO-4.6](phase-4-signals.md#wo-46--a-rule-that-cannot-fire-yet-is-a-different-sentence-from-a-rule-that-is-not-built) *came from WO-6.7's verifier, which upheld the owner's* `no` *on the quiet panel's "not yet" sentence and, in upholding it, named the reason as a hole in the engine rather than a choice about the screen —* `inertRules()` *filters on a static per-rule string and knows nothing about term length. **A declined sentence and a missing answer are two different findings**, and only the second is a work order; this is the second one, booked where the rules live rather than where the sentence was declined. 144 of 174 is 83% where 144 of 173 was also 83%; the bar does not move. Recomputed against* `recomputeDashboard()`*'s rule, and the next* `--tick` *is still the authority.*

***And Phase 6's by hand on 2026-09-16, from `8 | 5` to `9 | 5`, the total from `174 | 144` to `175 | 144`.*** *Twelfth instance, and the second booked out of a verdict:* [WO-6.9](phase-6-calendar-glance.md#wo-69--the-review-count-opens-a-page-that-shows-the-review) *came from WO-6.8's first verifier pass, which flagged that the review count's tap opens this month while its window can end in the next. The owner booked it rather than holding WO-6.8 open, because the fix is a choice between four landings and not a patch. 144 of 175 is 82% where 144 of 174 was 83%; the bar stays at eight. The next* `--tick` *is still the authority.*

***And Phase 1's by hand on 2026-09-17, from `52 | 43` to `53 | 43`, the total from `175 | 145` to `176 | 145`.*** *Thirteenth instance, and the third booked out of a verdict:* [WO-1.53](phase-1-shell-store-roster.md#wo-153--the-residue-meets-the-registers-earlier-page-for-a-week-every-september) *came from WO-6.9's verifier, which ran the harness on the real clock as well as on the shifted one and found the two disagreeing about a tree that had not moved — the WO-2.3 precondition reads the register's earlier page, and for a week every September that page holds the record `classes-terms.mjs` plants on a hard-coded date, with an eighth day where it is the dropped edge instead. Booked rather than folded into WO-6.9 because it is a harness defect the diff never touched, and rather than into WO-1.46 because that row's helper walks forward off a date the fixture is free to pick and this one is not. 145 of 176 is 82%, as before; the bar stays at eight. The next* `--tick` *is still the authority.*

***And Phase 1's by hand on 2026-09-24, from `53 | 48` to `54 | 48`, the total from `180 | 161` to `181 | 161`.*** *Fourteenth instance, booked out of WO-1.52's verdict minutes after its tick:* [WO-1.54](phase-1-shell-store-roster.md#wo-154--the-line-that-keeps-two-strips-apart-is-proved-by-nothing) *is the one line of § 26's new cell reader that survives its own deletion, booked as a 🎒 on* `tools/wo-sweep.mjs`*. 161 of 181 is 89%, as before; the bar stays at eight. Recomputed against* `recomputeDashboard()`*'s rule, not by counting rows. The next* `--tick` *is still the authority.*

*(**The Status cell beside it was left alone, and that is a flag rather than a fix.** "Reopened
nineteen times; last on 2026-09-03" is hand-kept, `--tick` never touches column 5, and it had
**already** drifted before WO-1.50: commit* `3acc086` *booked WO-1.45 and WO-1.46 and did not bump
it, so the number is not one-per-sitting after all and there is no rule left to recompute it from.
It is the* `WO-1.40`/`WO-1.42`/`WO-1.45`/`WO-1.49` *shape for the fifth time — a hand-typed number in
prose that nothing checks — and guessing a replacement would re-arm it with a later expiry date,
which is exactly what* [WO-1.49](phase-1-shell-store-roster.md#wo-149--a-comment-counts-three-document-level-listeners-and-there-are-twelve)
*rules against. **The owner's call:** take the count out and let the cell say* 🔨 IN PROGRESS
*(reopened repeatedly), or fence it.)*

***And Phase 8's by hand on 2026-09-21, from `13 | 7` to `14 | 7`, the total from `179 | 155` to
`180 | 155`.*** *Fifteenth instance, and the third booked out of one row rather than a sitting —
[WO-8.14](phase-8-packaging.md#wo-814--the-three-doc-links-in-about-are-measured-by-nothing) came out
of WO-8.13's landing the same day WO-8.13 was ticked, so this edit and that* `--tick` *fall in one
sitting and the tool wrote `155` before the hand wrote `180`.* **Order matters here and did not bite:**
`--tick` *recomputes from the phase rows it can see, so booking the new row* **after** *the tick is why
the two numbers agree — booking it first would have had the tool recompute over an* `⬜` *it had not
been told about, which is the same sitting reaching the same total by luck. 155 of 180 is 86% where
155 of 179 was 87%; the bar stays at eight. Recomputed against* `recomputeDashboard()`*'s rule. The
next* `--tick` *is still the authority.*

***And Phase 5's by hand on 2026-09-20, from `11 | 9` to `14 | 9`, the total from `176 | 150` to `179 | 150`.*** *Fourteenth instance, and the second that booked rows out of one row rather than out of a sitting or a verdict — the first was the tenth, Phase 6's, and this is the same move for the same reason.* [WO-5.8](phase-5-outreach.md#wo-58--several-recipients-and-one-of-them-is-primary) *was* **the last `Size L` in the directory** *and was cut in four before it was ever dispatched:* [WO-5.13](phase-5-outreach.md#wo-513--every-template-whatever-the-recipient)*,* [WO-5.14](phase-5-outreach.md#wo-514--the-compose-doors-take-a-list-and-which-header-the-others-ride-in) *and* [WO-5.15](phase-5-outreach.md#wo-515--one-contact-several-audiences) *came out of it, and WO-5.8* **keeps its id, its roadmap standing and its running-order slot** *and drops L → M — which is what keeps WO-8.13's 🎒 shelf resolving, since that cell names row 41 as the sitting that opens* `index.html`*. 150 of 179 is 84% where 150 of 176 was 85%; the bar stays at eight. Recomputed against* `recomputeDashboard()`*'s rule. The next* `--tick` *is still the authority.*

*(**Three of the four came out of the deliverables; the fourth came out of the reading.**
WO-5.13, WO-5.14 and what stays are WO-5.8's own Deliverables list, split where it already had
seams. [WO-5.15](phase-5-outreach.md#wo-515--one-contact-several-audiences) is not on that list and
never was — `writeContact({ audience })` is a scalar enum pinned in `docs/data-model.md` with three
readers, and a draft to two guardians **and** the counselor has no single value for it. **A cut is
also an audit**, which is the argument for doing it as its own sitting rather than discovering this
at hour four of an L. The owner's call the same day that it is booked rather than folded in,
because WO-5.8 lands writing `audienceOf(primary)` — **incomplete, not false**, since the message is
addressed to the primary.)*

***And Phase 1's by hand on 2026-10-09, from `64 | 64` to `65 | 64`, the total from `241 | 230` to `242 | 230`.*** *Booked out of WO-3.47's verdict the day it was ticked:* [WO-1.65](phase-1-shell-store-roster.md#wo-165--the-glance-readers-no-arithmetic-rule-is-read-by-nobody) *fences* `src/glance.js`*'s no-arithmetic rule, a 🎒 on* `tools/wo-sweep.mjs`*. 230 of 242 is 95%, as before; the bar stays at nine. The next* `--tick` *is still the authority.*

***And Phase 1's by hand again on 2026-10-09, from `65 | 65` to `66 | 65`, the total from `242 | 231` to `243 | 231`.*** *Booked out of that day's bookkeeping pass, which found WO-1.65 and WO-3.44 closed with no* `TESTING.md` *section:* [WO-1.66](phase-1-shell-store-roster.md#wo-166--a-work-order-can-close-with-no-testingmd-section-and-the-brief-says-it-need-not-write-one) *makes* `--tick` *refuse one and the brief demand one. 231 of 243 is 95%, as before; the bar stays at nine. The next* `--tick` *is still the authority.*

***And Phase 1's by hand a third time on 2026-10-09, from `66 | 66` to `67 | 66`, the total from `243 | 233` to `244 | 233`.*** *Booked out of WO-8.16's close, where* `--tick` *ticked WO-8.6's roadmap box off a line that quoted it to say it was not WO-8.16's:* [WO-1.67](phase-1-shell-store-roster.md#wo-167----tick-ticks-a-roadmap-box-that-a-closes-roadmap-line-quotes-in-order-to-disown-it)*. 233 of 244 is 95%, down from 96%; the bar stays at nine. The next* `--tick` *is still the authority.*

***And Phase 1's by hand a fourth time on 2026-10-09, from `67 | 66` to `68 | 66`, the total from `244 | 233` to `245 | 233`.*** *Booked out of WO-1.67's verdict, minutes before its tick:* [WO-1.68](phase-1-shell-store-roster.md#wo-168--the-shared-box-excuse-says-exact-and-matches-a-substring-and-its-mismatch-branch-is-proved-by-nothing) *makes the* `SHARED_BOXES` *comment and code agree and plants the branches nothing proves, a 🎒 on* `tools/wo-gate.mjs`*. 233 of 245 is 95%, as before; the bar stays at nine. The next* `--tick` *is still the authority.*

***And Phase 2's by hand on 2026-10-09, from `55 | 54` to `58 | 54`, the total from `245 | 234` to `248 | 234`.*** *Three rows booked in one sitting, each drawn before it was booked:* [WO-2.58](phase-2-attendance.md#wo-258--the-attendance-header-gives-back-the-rows-it-does-not-need)*,* [WO-2.59](phase-2-attendance.md#wo-259--the-attendance-dialogs-are-as-wide-as-they-were-meant-to-be-and-the-record-has-two-tabs) *and* [WO-2.60](phase-2-attendance.md#wo-260--a-tap-on-a-name-opens-today-and-the-history-moves-to-the-student-page)*, the attendance screen's header, dialogs and name tap. 234 of 248 is 94%, down from 96%; the bar stays at nine. Recomputed against* `recomputeDashboard()`*'s rule. The next* `--tick` *is still the authority.*

***And Phase 1's by hand a fifth time on 2026-10-09, from `68 | 67` to `69 | 67`, the total from `248 | 234` to `249 | 234`.*** *Booked out of the same sitting:* [WO-1.69](phase-1-shell-store-roster.md#wo-169--a-proposed-stylesheet-whose-sections-cannot-be-read-passes-the-collision-check-unread) *makes § 19 fail a proposed stylesheet whose sections it cannot read, a 🎒 on* `tools/wo-sweep.mjs`*. 234 of 249 is 94%, as before; the bar stays at nine. The next* `--tick` *is still the authority.*

***And Phase 1's by hand a sixth time on 2026-10-09, from `69 | 68` to `70 | 68`, the total from `249 | 235` to `250 | 235`.*** *Booked out of WO-1.68's verdict, minutes after its tick:* [WO-1.70](phase-1-shell-store-roster.md#wo-170--an-excuse-naming-a-work-order-that-does-not-claim-its-box-is-proved-by-nothing) *plants the one `SHARED_BOXES` branch WO-1.68's verifier could delete with all 52 plants green, a 🎒 on* `tools/wo-gate.mjs`*. 235 of 250 is 94%, as before; the bar stays at nine. The next* `--tick` *is still the authority.*

***And Phase 2's by hand on 2026-10-09, after WO-2.58's tick, from `58 | 55` to `59 | 55`, the total from `250 | 236` to `251 | 236`.*** *Booked out of WO-2.58's close:* [WO-2.61](phase-2-attendance.md#wo-261--the-search-boxs-focus-ring-traces-the-field-inside-it-not-the-box-you-see) *gives the border of both search boxes to the field, so the one global focus ring draws around the box a teacher sees, a 🎒 riding with WO-2.59. 236 of 251 is 94%, as before; the bar stays at nine. The next* `--tick` *is still the authority.*

***And Phase 1's by hand a seventh time on 2026-10-10, from `70 | 68` to `74 | 68`, the total from `251 | 238` to `255 | 238`.*** *Four rows booked out of one conversation about the header, drawn in* `design/mockups/settings-hub.html`*:* [WO-1.71](phase-1-shell-store-roster.md#wo-171--the-header-keeps-what-is-used-in-class-and-the-rest-goes-behind-a-gear) *keeps what is used in class in the header and puts the rest behind a gear,* [WO-1.72](phase-1-shell-store-roster.md#wo-172--a-dialog-opened-from-settings-has-a-way-back-to-it) *gives a dialog opened from it a way back,* [WO-1.73](phase-1-shell-store-roster.md#wo-173--the-sync-button-stands-on-its-own-at-phone-width-if-the-row-now-has-room) *measures whether Sync now fits at 390px, and* [WO-1.74](phase-1-shell-store-roster.md#wo-174--a-roster-rows-also-in-note-sits-under-the-name) *moves a roster row's note under the name. 238 of 255 is 93%; the bar stays at nine. The next* `--tick` *is still the authority.*

***And Phase 1's by hand an eighth time on 2026-10-10, after WO-1.69's tick, from `74 | 69` to `75 | 69`, the total from `255 | 239` to `256 | 239`.*** *Booked out of WO-1.69's verdict:* [WO-1.75](phase-1-shell-store-roster.md#wo-175--a-one-line-banner-in-a-sheet-with-no-header-index-is-still-read-as-part-of-the-section-above-it) *makes § 19 refuse a one-line banner on its own, without leaning on a header index, and reshapes the one in* `proposed-phase7.css`*, a 🎒 on* `tools/wo-sweep.mjs`*. 239 of 256 is 93%, down from 94%; the bar stays at nine. The next* `--tick` *is still the authority.*

***And Phase 1's by hand a ninth time on 2026-10-10, after WO-1.71's tick, from `75 | 72` to `76 | 72`, the total from `256 | 243` to `257 | 243`.*** *Booked out of WO-1.71's iPad reading:* [WO-1.76](phase-1-shell-store-roster.md#wo-176--the-roster-dialog-is-wide-enough-for-its-rows) *widens the roster dialog past the 480px default, where the support dot sits awkwardly. 243 of 257 is 95%; the bar stays at nine. The next* `--tick` *is still the authority.*

***And Phase 1's by hand a tenth time on 2026-10-11, from `76 | 76` to `77 | 76`, the total from `262 | 248` to `263 | 248`.*** *Booked out of a conversation about modal widths:* [WO-1.77](phase-1-shell-store-roster.md#wo-177--every-dialog-is-as-wide-as-it-was-ruled-and-480-is-for-confirms) *gives every dialog a width that was ruled for it, not inherited from the default, and WO-3.58 now waits for it. 248 of 263 is 94%; the bar stays at nine. The next* `--tick` *is still the authority.*

***And Phase 3's by hand on 2026-10-12, from `61 | 59` to `65 | 59`, the total from `270 | 259` to `274 | 259`.*** *Four rows booked out of* [WO-3.58](phase-3-gradebook.md#wo-358--the-dialogs-behind-the-assignments-and-scores-screens-are-read-together-and-a-layout-is-ruled)*'s review, drawn in* `design/mockups/dialog-messages.html` *under the owner's rule that a dialog's messages draw above its buttons, in one place:* [WO-3.63](phase-3-gradebook.md#wo-363--the-assignment-editors-messages-draw-together-just-above-its-buttons) *(the editor),* [WO-3.64](phase-3-gradebook.md#wo-364--the-move-confirms-note-and-the-categories-panels-error-line-draw-above-their-buttons) *(the move confirm and the categories panel),* [WO-3.65](phase-3-gradebook.md#wo-365--the-grade-sheets-warning-and-empty-sentences-draw-above-print-and-csv) *(the Grade sheet) and* [WO-3.66](phase-3-gradebook.md#wo-366--a-nameless-close-from-the-scores-screen-shows-its-warning-on-the-scores-screen) *(the Scores screen's nameless warning, its placement the owner's at dispatch). 259 of 274 is 95%, down from 96%; the bar stays at nine. Recomputed against* `recomputeDashboard()`*'s rule. The next* `--tick` *is still the authority.*

***And Phase 1's and Phase 3's by hand on 2026-10-12, after WO-3.66's verdict, Phase 1 from `80 | 80` to `81 | 80` and Phase 3 from `65 | 63` to `66 | 63`, the total from `274 | 263` to `276 | 263`.*** *Two ride-alongs booked out of that verdict:* [WO-1.81](phase-1-shell-store-roster.md#wo-181--the-no-import-loop-rule-is-checked-by-hand-one-work-order-at-a-time) *makes the sweep refuse an import loop under* `src/`*, a 🎒 on* `tools/wo-sweep.mjs`*, and* [WO-3.67](phase-3-gradebook.md#wo-367--wo-366s-no-roster-check-passes-with-the-scores-screens-own-paint-deleted) *makes WO-3.66's no-roster check prove the Scores screen's own paint, a 🎒 on* `tools/verify/copy-class.mjs`*. 263 of 276 is 95%, down from 96%; the bar stays at nine. The next* `--tick` *is still the authority.*

***And Phase 3's by hand on 2026-10-21, from `66 | 65` to `68 | 65`, the total from `276 | 266` to `278 | 266`.*** *Two rows booked owner-directed:* [WO-3.68](phase-3-gradebook.md#wo-368--an-excused-cell-keeps-the-score-it-had) *keeps the score in an excused cell, drawn struck through and counting toward nothing, and* [WO-3.69](phase-3-gradebook.md#wo-369--a-category-can-drop-each-students-lowest-n-scores) *lets a category drop each student's lowest N, worked out by the engine and never written. 266 of 278 is still 96%; the bar stays at nine. The next* `--tick` *is still the authority.*

***And Phase 3's by hand on 2026-10-22, from `68 | 65` to `69 | 65`, the total from `278 | 266` to `279 | 266`.*** *Booked out of WO-3.68's verdict, on the owner's ruling:* [WO-3.70](phase-3-gradebook.md#wo-370--the-student-report-lists-excused-work-with-any-score-it-kept) *gives the student report and its CSV excused rows with any kept score, the half of WO-3.68's fourth line that had no row to sit on, re-homed rather than waived. 266 of 279 is 95%, down from 96%; the bar stays at nine. The next* `--tick` *is still the authority.*

***And Phase 3's by hand on 2026-10-23, from `69 | 67` to `70 | 67`, the total from `279 | 268` to `280 | 268`.*** *Booked out of WO-3.69's verdict, owner-directed:* [WO-3.71](phase-3-gradebook.md#wo-371--a-copied-class-keeps-each-categorys-drop-lowest) *makes a copied class keep each category's drop lowest. 268 of 280 is still 96%. The next* `--tick` *is still the authority.*

***And Phase 3's by hand again on 2026-10-23, from `70 | 67` to `74 | 67`, the total from `280 | 268` to `284 | 268`.*** *Four rows booked from the ruled* [closing-a-quarter](../closing-a-quarter.md) *design thread, its first to be booked:* [WO-3.72](phase-3-gradebook.md#wo-372--a-quarters-grades-can-be-recorded-and-the-engine-says-when-they-stop-matching) *to* [WO-3.75](phase-3-gradebook.md#wo-375--the-notice-says-which-score-changed)*. 268 of 284 is 94%. The next* `--tick` *is still the authority.*

***And Phase 1's and Phase 3's by hand on 2026-10-23, after WO-3.72's tick, Phase 1 from `81 | 81` to `82 | 81` and Phase 3 from `74 | 68` to `75 | 68`, the total from `284 | 269` to `286 | 269`.*** *Two rows booked out of WO-3.72's verdict, owner-directed:* [WO-3.76](phase-3-gradebook.md#wo-376--n-to-grade-skips-work-filed-under-no-category) *makes the home card's* N to grade *and the queue count uncategorized work, as the quarter dialog will, and* [WO-1.82](phase-1-shell-store-roster.md#wo-182--the-logs-append-only-check-has-three-regexes-with-no-backslashes) *restores the three regexes in the log's append-only check that have never matched. 269 of 286 is 94%, down from 95%; the bar stays at nine. The next* `--tick` *is still the authority.*

***And Phase 1's by hand on 2026-10-24, before WO-1.82's tick, from `82 | 81` to `83 | 81`, the total from `286 | 269` to `287 | 269`.*** *One row booked out of WO-1.82's verdict, owner-directed:* [WO-1.83](phase-1-shell-store-roster.md#wo-183--the-logs-append-only-check-passes-two-ways-of-emptying-the-log) *refuses* `d.log.length = 0` *and a bracketed* `d['log'] = []`*, the two removers WO-1.82's verifier planted past the repaired check. 269 of 287 is 94%; the bar stays at nine. The next* `--tick` *is still the authority.*

***And Phase 1's by hand on 2026-10-24, after WO-1.83's tick, from `83 | 83` to `84 | 83`, the total from `287 | 271` to `288 | 271`.*** *One row booked out of WO-1.83's verdict, owner-directed:* [WO-1.84](phase-1-shell-store-roster.md#wo-184--the-harnesss-no-remover-checks-have-never-been-read-against-one-list-of-removers) *reads every check that refuses a writer or remover by searching source text against one catalogue of shapes, and books nothing: the correction comes after it, in one go. 271 of 288 is 94%; the bar stays at nine. The next* `--tick` *is still the authority.*

***And Phase 1's by hand on 2026-10-25, after WO-1.84's tick, from `84 | 84` to `87 | 84`, the total from `288 | 272` to `291 | 272`.*** *Three rows booked out of WO-1.84's recommendation, owner-directed:* [WO-1.85](phase-1-shell-store-roster.md#wo-185--the-no-remover-checks-say-they-catch-more-than-they-do) *makes every fence's prose say what passes it,* [WO-1.86](phase-1-shell-store-roster.md#wo-186--the-two-append-only-checks-close-what-one-token-settles) *widens the two append-only fences, and* [WO-1.87](phase-1-shell-store-roster.md#wo-187--the-four-whole-file-no-writer-checks-share-one-pattern-that-sees-only-dotted-writes) *widens or narrows the four whole-file ones. 272 of 291 is 93%; the bar stays at nine. The next* `--tick` *is still the authority.*

***And Phase 1's by hand on 2026-10-25, after WO-1.86's tick, from `87 | 86` to `88 | 86`, the total from `291 | 274` to `292 | 274`.*** *One row booked out of WO-1.86's verdict, owner-directed:* [WO-1.88](phase-1-shell-store-roster.md#wo-188--the-two-append-only-checks-still-miss-three-spellings-their-own-words-cover) *closes three spellings F1 and F3 let past while their printed words claim them; the probe repair and a whitespace trap went into WO-1.87 instead. 274 of 292 is 94%; the bar stays at nine. The next* `--tick` *is still the authority.*

***And Phase 3's by hand on 2026-10-29, after WO-3.73's tick, from `75 | 69` to `76 | 69`, the total from `292 | 277` to `293 | 277`.*** *One row booked out of WO-3.73's verdict, owner-directed:* [WO-3.77](phase-3-gradebook.md#wo-377--the-record-bar-names-every-quarter-that-needs-it-newest-first) *makes the quarter bar name every term that needs recording, newest first, and WO-3.74 now depends on it. 277 of 293 is 95%; the bar stays at nine. The next* `--tick` *is still the authority.*

***And Phase 3's by hand on 2026-10-30, after WO-3.77's tick, from `76 | 70` to `77 | 70`, the total from `293 | 278` to `294 | 278`.*** *One row booked out of WO-3.77's verdict, owner-directed:* [WO-3.78](phase-3-gradebook.md#wo-378--the-record-bars-order-is-tested-only-where-every-order-agrees) *gives the bar's order a fixture where list, name and end-date order disagree. 278 of 294 is 95%; the bar stays at nine. The next* `--tick` *is still the authority.*

***And Phase 3's by hand on 2026-10-31, after WO-3.75's tick, from `77 | 73` to `78 | 73`, the total from `294 | 281` to `295 | 281`.*** *One row booked out of WO-3.75's verdict, owner-directed:* [WO-3.79](phase-3-gradebook.md#wo-379--what-changed-names-the-cause-honestly-and-a-recording-closes-the-edit-window) *widens the setting line, makes a recording a version boundary in the score history, and moves `newestRecord()` onto parsed instants. 281 of 295 is 95%; the bar stays at nine. The next* `--tick` *is still the authority.*

***And Phase 1's by hand on 2026-11-01, after WO-3.70's tick, from `88 | 88` to `89 | 88`, the total from `295 | 283` to `296 | 283`.*** *One row booked out of WO-3.70's verdict, owner-directed:* [WO-1.89](phase-1-shell-store-roster.md#wo-189--cooldown-quietmjs-sometimes-finds-no-class-tab-to-click) *chases the `nothing to click` that turned `verify/cooldown-quiet.mjs` red on two of the verifier's three runs with no file moving. 283 of 296 is 96%; the bar stays at nine. The next* `--tick` *is still the authority.*

***And Phase 2's by hand on 2026-11-01, after the row above, from `59 | 58` to `60 | 58`, the total from `296 | 283` to `297 | 283`.*** *One row booked, owner-directed, from a screenshot of the attendance record:* [WO-2.62](phase-2-attendance.md#wo-262--every-reports-numbers-sit-under-their-own-heads-and-the-term-row-is-one-builder) *puts every report's numbers under their own heads — two specificity ties, five attendance-side tables and the printed grade sheet — and makes the term row one builder. 283 of 297 is 95%; the bar stays at nine. The next* `--tick` *is still the authority.*

***And Phase 1's by hand on 2026-11-01, after WO-1.89's tick, from `89 | 89` to `90 | 89`, the total from `297 | 284` to `298 | 284`.*** *One row booked out of WO-1.89's verdict, owner-directed:* [WO-1.90](phase-1-shell-store-roster.md#wo-190--front-doormjss-installed-cold-launch-timed-out-once-under-load) *steadies the `verify/front-door.mjs` installed cold-launch check that read `settled: "timeout"` once in five full runs, under load, a 🎒 on `tools/verify/`. 284 of 298 is 95%, down from 96%; the bar stays at nine. The next* `--tick` *is still the authority.*

***And Phase 2's by hand on 2026-11-01, after WO-2.62's tick, from `60 | 59` to `61 | 59`, the total from `300 | 288` to `301 | 288`.*** *One row booked out of WO-2.62's verdict, owner-directed:* [WO-2.63](phase-2-attendance.md#wo-263--the-day-by-day-grid-centres-its-marks-under-their-dates) *centres the record's day-by-day grid as its CSS already intends. 288 of 301 is 96%; the bar stays at nine. The next* `--tick` *is still the authority.*

***And Phase 3's by hand on 2026-11-01, after WO-3.76's tick, from `78 | 76` to `80 | 76`, the total from `298 | 285` to `300 | 285`.*** *Two rows booked out of WO-3.76's verdict and survey, owner-directed:* [WO-3.80](phase-3-gradebook.md#wo-380--a-held-column-filed-under-no-category-is-listed-nowhere) *widens the held readers to uncategorized work, the row the owner's 2026-11-01 ruling on WO-3.70 named, and* [WO-3.81](phase-3-gradebook.md#wo-381--a-missing-mark-on-work-filed-under-no-category-is-listed-nowhere) *makes a missing mark on uncategorized work show on student detail, in the student CSV, in* `{{missing.*}}` *and in the missing-count signal. 285 of 300 is 95%, down from 96%; the bar stays at nine. The next* `--tick` *is still the authority.*

***And Phase 1's by hand on 2026-11-02, after WO-1.90's tick, from `90 | 90` to `91 | 90`, the total from `301 | 289` to `302 | 289`.*** *One row booked out of WO-1.90's verdict, owner-directed:* [WO-1.91](phase-1-shell-store-roster.md#wo-191--hload-sleeps-a-fixed-800-ms-and-every-section-reloads-through-it) *replaces the fixed 800 ms in the shared* `h.load()` *with a wait for the new document, the likely cause of* `verify/sync-button.mjs` *throwing on two consecutive full runs with no file moving. 289 of 302 is 96%; the bar stays at nine. The next* `--tick` *is still the authority.*

***And Phase 1's by hand on 2026-11-02, after WO-1.91's tick, from `91 | 91` to `93 | 91`, the total from `302 | 290` to `304 | 290`.*** *Two rows booked out of WO-1.91's verdict, owner-directed:* [WO-1.92](phase-1-shell-store-roster.md#wo-192--a-fresh-document-sometimes-never-runs-its-modules-and-nothing-has-said-why) *diagnoses why a fresh document sometimes never runs its modules, the flake WO-1.91 made loud and did not cure, and* [WO-1.93](phase-1-shell-store-roster.md#wo-193--about-a-hundred-section-reloads-throw-away-waitforboots-answer) *makes the hundred section reloads that discard* `waitForBoot()`*'s answer fail at the reload, with* `reload45()` *reporting what* `load()` *reports. 290 of 304 is 95%, down from 96%; the bar stays at nine. The next* `--tick` *is still the authority.*

***And Phase 2's by hand on 2026-11-05, after WO-2.63's tick, from `61 | 60` to `62 | 60`, the total from `304 | 294` to `305 | 294`.*** *One row booked out of the overdue-tone design thread, owner-directed:* [WO-2.64](phase-2-attendance.md#wo-264--the-overdue-tone-becomes-the-low-pulse) *replaces Roll Call!'s square-wave tone with the low pulse the owner picked from* `tools/tone-audition.html`*, and WO-2.57 now waits on it. 294 of 305 is 96%, down from 97%; the bar stays at nine. The next* `--tick` *is still the authority.*

***And Phase 2's by hand again on 2026-11-05, after WO-2.64's tick, from `62 | 61` to `63 | 61`, the total from `305 | 295` to `306 | 295`.*** *One row booked out of WO-2.64's verdict, owner-directed:* [WO-2.65](phase-2-attendance.md#wo-265--the-harness-hears-the-whole-tone-not-its-first-note) *makes the harness assert every note of both overdue tones as scheduled, ahead of WO-2.57's default flip. 295 of 306 is 96%, down from 97%; the bar stays at nine. The next* `--tick` *is still the authority.*

***And Phase 3's by hand on 2026-11-25, from `80 | 79` to `81 | 79`, the total from `306 | 296` to `307 | 296`.*** *One row booked out of WO-2.57's verdict, owner-directed:* [WO-3.82](phase-3-gradebook.md#wo-382--the-right-alignment-check-reads-a-word-the-browser-no-longer-reports) *repairs WO-3.54's right-alignment check, which compares `justify-content` to `flex-end` while Edge now reports `flow-end`, and turns every verdict red until it lands. 296 of 307 is 96%, down from 97%; the bar stays at nine. The next* `--tick` *is still the authority.*

***And Phase 3's by hand on 2026-11-26, from `81 | 80` to `82 | 80`, the total from `307 | 298` to `308 | 298`.*** *One row booked, owner-directed:* [WO-3.83](phase-3-gradebook.md#wo-383--drop-lowest-is-set-per-quarter) *moves* Drop lowest *from one count per category to one count per quarter, the editor showing every quarter's field at once on the owner's ruling. 298 of 308 is 96%, down from 97%; the bar stays at nine. The next* `--tick` *is still the authority.*

***Phase 2 read `50 | 49` here until 2026-08-20, and Phase 8 read `11 | 5`.*** *Both were stale, and
in the direction that undercounts: WO-2.53 and WO-2.54 landed on 2026-08-19–20 without this table being
recomputed, and WO-8.12 was booked on the 20th. **This table is `--tick`'s to write, not a hand's** —
`recomputeDashboard()` reads every phase file and rewrites columns 2, 3 and 4, which is why
`wo-gate.mjs` says in as many words that it does not belong in `--audit`. It went stale anyway, because
`--audit` checks* ROADMAP.md*'s dashboard and never this one, so nothing was watching. The numbers here
were recomputed by hand against the same rule `--tick` applies — total is headings minus struck and
deferred, done is `✅ DONE` — and* **the next `--tick` is still the authority.** *Recorded rather than
quietly corrected, because a count that moves without a reason is the thing the paragraph below is
about.*

***The fourth column arrived on 2026-08-16 (WO-1.21), and it is what makes the third honest.*** *The
count is now work orders somebody intends to write, so a phase can reach 100%; the two that left are
named in the row they left, by `wo-gate.mjs` and out of the same parse that produces the numbers
beside them — a hand-written note would have been true today and stale at the next strike. **Where
they went:*** [*WO-2.7*](phase-2-attendance.md#wo-27--roll-call-importer) *is `⏳ DEFERRED` — the Roll
Call! importer, deferred by the owner on 2026-08-09, keeping its work order, its dependency and its
roadmap box, and coming back the first time somebody wants a prior year read in.*
[*WO-3.13*](phase-3-gradebook.md#wo-313--paste-a-column-of-scores) *is `🚫 STRUCK` — pasting a column
of scores, struck by the owner on 2026-08-15 because the scores arrive on paper. Both are still in
their phase files, in full, with the reasoning at the top; neither was deleted and neither is hidden.
**The denominator went down by two and the percentage went up by one point**, which is the move to
distrust — the guard against it is that the number and the names come out of one pass, so a work
order cannot leave the count without appearing in the column beside it.*

*Phase 1 was stamped ✅ DONE on 2026-08-06 and reopened the same day. WO-2.1 needed a screen to live
in and found that `<main>` has no navigation — the header class row sets a preference and repaints
itself, and nothing swaps the panel underneath. That is a Phase 1 gap discovered by Phase 2, so it
is booked where it belongs (WO-1.13) rather than smuggled into an attendance work order to keep a
dashboard tidy. The work landed on `phase/2-attendance`, because that is where the tree was.*

---

## Ship 1 — the three weeks that matter

Twenty-one work orders between 2026-08-03 and ~2026-08-24. This is the only stretch where the
ordering is genuinely tight, so it is written out day by day rather than left to be discovered.
**Closed 2026-08-08** — every row ✅ DONE, WO-G1's rehearsal included. *(The count read "twenty"
until 2026-08-09; WO-2.5 was pulled into the table on 2026-08-08 and the sentence above it was not.)*

*(Four changes on 2026-08-06, all from one root cause — building attendance without holding it
against Roll Call! first, screen by screen. **WO-2.2 merged into WO-2.1**, because splitting today
from past dates produced a marking screen worse than the app it replaces. **WO-1.13 added**, because
that screen then had nowhere to live but a modal. **WO-2.8 added**, because the owner opened the
finished registry and found the hall passes she issues every period simply absent — never in the
roadmap, never in a work order, never dropped by anyone, just never written down. Each was found by
the owner using the thing, not by a check. **WO-2.10 added**, because she then found the marking
model itself backwards: a cell that starts on `?` and jumps to `A` makes confirming a student
present cost four taps, and one tap resolved the whole room. That is the pattern worth naming: the
harness cannot fail a feature nobody specified, and it cannot fail a model that works exactly as
designed while being wrong for the room it ships into.)*

*(Two more on 2026-08-07, both from the owner's first iPad sitting with the finished hall passes,
and the pattern above repeating a third time. **WO-2.11 added**, 🚩, because a misclicked pass has
no way out but Return — which writes a phantom trip into a log that is append-only by rule and read
by Phase 4 as a signal. It pulls **the banner card forward out of WO-2.9**, because cancel needs a
surface and the 160px pass column has no room for one — which is how Roll Call! does it, and the
"dropdown" this was first written around turned out not to exist. **WO-2.12 added**, because
WO-2.8's escalation asked the wrong question:
offered four, five or six day columns in portrait, the owner said portrait should show today and
landscape should show the week. Neither is a defect in WO-2.8, which verified clean on all seven
acceptance lines; both are what using it on glass revealed. **WO-2.13 added**, because WO-2.4's
verifier broke its own fixture to ask what it could not express and found the per-student totals
being recomputed once per row — 76 ms per render at a year of data, on the screen that has to keep
up with students walking in. Not a defect in WO-2.4, which is arithmetically correct and verified;
it is the cost of that arithmetic being asked twenty-six times for one answer, and the same file
already hoists three other reads for exactly this reason.)*

| # | Work order | Size | 🚩 | Suggested |
|---|---|---|---|---|
| 1 | [WO-1.1](phase-1-shell-store-roster.md#wo-11--repo-skeleton--docs-spine) Repo skeleton & docs spine | S | | Aug 3–4 |
| 2 | [WO-1.2](phase-1-shell-store-roster.md#wo-12--app-shell--design-frame) App shell & design frame | M | | Aug 4–5 |
| 3 | [WO-1.3](phase-1-shell-store-roster.md#wo-13--pwa-install-path--eviction-warning) PWA install path & eviction warning | M | 🚩 | Aug 5–6 |
| 4 | [WO-1.4](phase-1-shell-store-roster.md#wo-14--year-document-store) Year document store | M | 🚩 | Aug 6–7 |
| 5 | [WO-1.5](phase-1-shell-store-roster.md#wo-15--backup--restore) **Backup & restore** | M | 🚩 | Aug 7–8 |
| 6 | [WO-1.6](phase-1-shell-store-roster.md#wo-16--classes--terms) Classes & terms | M | 🚩 | Aug 10–11 |
| 7 | [WO-1.7](phase-1-shell-store-roster.md#wo-17--roster--contacts) Roster & contacts | M | 🚩 | Aug 11–12 |
| 8 | [WO-1.8](phase-1-shell-store-roster.md#wo-18--accommodations-on-the-roster) Accommodations on the roster | M | 🚩 | Aug 12–13 |
| 9 | [WO-1.9](phase-1-shell-store-roster.md#wo-19--presentation-mode) Presentation mode | S | 🚩 | Aug 13 |
| 10 | [WO-1.10](phase-1-shell-store-roster.md#wo-110--home-screen-v0) Home screen v0 | M | 🚩 | Aug 14 |
| 11 | [WO-2.1](phase-2-attendance.md#wo-21--attendance-registry-students--recent-days) Attendance registry: students × recent days | L | 🚩 | Aug 17–19 |
| 12 | [WO-1.13](phase-1-shell-store-roster.md#wo-113--main-area-views-make-the-header-actually-navigate) Main-area views | M | 🚩 | Aug 19–20 |
| 13 | [WO-2.10](phase-2-attendance.md#wo-210--mark-cells-unconfirmed-timed-and-noted) Mark cells: unconfirmed, timed, noted | L | 🚩 | Aug 19–20 |
| 14 | [WO-2.8](phase-2-attendance.md#wo-28--hall-passes-issue-hold-return) Hall passes: issue, hold, return | M | 🚩 | Aug 20 |
| 15 | [WO-2.11](phase-2-attendance.md#wo-211--the-pass-banner-and-cancelling-a-pass-issued-by-mistake) Pass banner & cancel | M | 🚩 | Aug 20 |
| 16 | [WO-2.12](phase-2-attendance.md#wo-212--portrait-shows-today-landscape-shows-the-week) Portrait shows today | S | | Aug 20 |
| 17 | [WO-2.3](phase-2-attendance.md#wo-23--days-off--pre-drops) Days off & pre-drops | M | 🚩 | Aug 20–21 |
| 18 | [WO-2.4](phase-2-attendance.md#wo-24--counts--attendance-percentage) Counts & attendance % | M | 🚩 | Aug 21 |
| 19 | [WO-2.13](phase-2-attendance.md#wo-213--the-totals-are-recomputed-once-per-student-compute-them-once-per-render) Totals once per render, not per student | S | | Aug 21–22 |
| 20 | [WO-2.5](phase-2-attendance.md#wo-25--keyboard--touch-pass) **Keyboard & touch pass** | S | 🚩 | Aug 22 |
| 21 | [WO-G1](gates.md#wo-g1--ship-1-go-live-rehearsal) **Ship 1 go-live rehearsal** | M | 🚩 | Aug 22–24 |

**The hard ordering constraint:** WO-1.5 ships before WO-1.6. Nothing that writes student data
lands before the path that gets it back out. Everything else in the table can shuffle.
**Satisfied 2026-08-04** — WO-1.5 verified, iPad half included. WO-1.6 is clear to start.

**If the schedule slips**, cut in this order: WO-2.12 portrait layout — five day columns and a
readable name column is a worse fit than one column, not a broken screen · WO-1.9 presentation mode degrades to
"accommodations are collapsed by default and there's a hide-everything toggle in the header" ·
WO-2.4 percentages can be read from Roll Call! for a week · WO-1.10 home screen degrades to a class
list. **Never cut WO-1.5, WO-1.3, WO-2.5, or WO-G1** — those four are what make going live in three
weeks a considered risk rather than a reckless one.

*(WO-2.5 joined that list and moved into Ship 1 on 2026-08-08, when the laptop became the device of
record for the term — see WO-G1's decision record. It is the keyboard path, and without it a class
of 25 is marked by mouse while students walk in. A work order that was a Ship 2 polish item under
the old model is a go-live blocker under the new one; the deliverable did not change, the standard
it is built to did.)*

---

## Ship 2 — first grades

The rows below, between 2026-08-09 and ~2026-09-15, ending at
[WO-G2](gates.md#wo-g2--ship-2-gate-first-grades). *(This sentence opened with a count and no longer
does. It read "Eighteen" on 2026-08-09, was corrected to "Thirty" on 2026-08-10, and was sitting above
fifty-four rows on 2026-08-16 — wrong for longer than it was ever right, and its own note had been
recording the drift without fixing it since the first correction. **The count is struck rather than
corrected a third time**, which is WO-2.23's "cite a symbol, not a line number" rule applied to a
number about this file: the table below is the count, it is three lines away, and it cannot go stale.
The table's last row number moves on its own and is the thing to read if a total is wanted.)*
Written 2026-08-09, the day after Ship 1 closed,
because until it existed there was **no running order at all** past Ship 1 — `next` reads the tables
in this file and had nothing left to read, and the ordering everyone was working from lived in three
documents that disagreed. Naming the disagreements, since they are the reason this table is worth
more than its rows:

- [`../ROADMAP.md:80`](../ROADMAP.md) calls Ship 2 *"categories & weights · assignments · score entry
  with late/missing · weighted grade · letter scale"* — five items, all gradebook.
- **WO-G2's dependency line** wanted all of Phase 3 plus WO-2.5 … WO-2.7 — and got neither, because
  "Phase 3" is not a work order ID and the ellipsis was read as two tokens rather than a range. Ten
  work orders it waits on were invisible to the gate, and WO-2.6 sat in the middle of the range
  gating nothing. Rewritten as an explicit list on 2026-08-09.
- **The `**Ship**` header fields disagreed with both** — WO-2.6, WO-2.7 and WO-2.9 said `**Ship** 2`
  while every Phase 3 work order left the field blank, so by header alone the entire gradebook was in
  no ship at all. **Filled in on 2026-08-09**, and the gap turned out to be four times bigger than
  Phase 3: the field was missing from **thirty-three** work orders, every one from Phase 3 through
  Phase 8 plus WO-G4. Only Phases 1 and 2 and the first three gates ever carried it. Phase 3 → Ship 2
  (WO-G2 depends on all ten), Phase 4 → Ship 3 (WO-G3 depends on Phase 4), Phases 5–8 and WO-G4 → `—`,
  which is not a shrug: the delivery table defines no ship past 3, so they are genuinely in none yet.
  **WO-G2 carries the line that revisits them** when there is a ship to put them in.

**The unit of urgency is different from Ship 1's, and the table is built around that.** Ship 1 raced
a fixed date with students behind it. Ship 2 races a date the owner sets — but from **~Aug 24 the
owner is teaching**, so capacity halves at the exact midpoint. The heavy items are therefore front-
loaded into the two weeks *before* the term rather than spread evenly to Sep 15.

| # | Work order | Size | G2 | Suggested |
|---|---|---|---|---|
| 1 | [WO-2.16](phase-2-attendance.md#wo-216--the-self-check-states-its-precondition-and-blocks-stops-being-a-dependency) Self-check precondition & `**Blocks**` | S | | Aug 10 |
| 2 | [WO-2.17](phase-2-attendance.md#wo-217--the-term-nav-repaints-the-screen-it-is-sitting-on) Term nav repaints its screen | S | | Aug 10–11 |
| 3 | [WO-3.1](phase-3-gradebook.md#wo-31--categories--weights) Categories & weights | S | ✔ | Aug 10–11 |
| 4 | [WO-3.2](phase-3-gradebook.md#wo-32--letter-scale-editor) Letter-scale editor | S | ✔ | Aug 11–12 |
| 5 | [WO-3.11](phase-3-gradebook.md#wo-311--owes-and-splitting-what--in-progress-means) `**Owes**` & the status split | S | | Aug 12, half a day |
| 6 | [WO-3.3](phase-3-gradebook.md#wo-33--assignments) Assignments | M | ✔ | Aug 12–14 |
| 7 | [WO-3.4](phase-3-gradebook.md#wo-34--grade-engine) **Grade engine** | M | ✔ | Aug 14–17 |
| 8 | [WO-2.18](phase-2-attendance.md#wo-218--the-term-switch-checks-cover-every-surface-the-repaint-paints) Term-switch check coverage | S | | Aug 17 |
| 9 | [WO-3.5](phase-3-gradebook.md#wo-35--score-entry-grid) **Score entry grid** | L | ✔ | Aug 17–21 |
| 10 | [WO-2.20](phase-2-attendance.md#wo-220--the-orchestrator-must-not-report-a-spawn-as-a-run) Orchestrator reports a spawn as a run | S | | Aug 21, half a day |
| 11 | [WO-2.19](phase-2-attendance.md#wo-219--the-harnesss-own-check-count-is-checked) Harness check count | S | | Aug 21, half a day |
| 12 | [WO-3.17](phase-3-gradebook.md#wo-317--the-assigned-and-due-fields) The Assigned and Due fields | S | | Aug 22 |
| 13 | [WO-2.23](phase-2-attendance.md#wo-223--every-date-field-in-the-app-is-short-of-44px-on-the-ipad) Date fields are short of 44px | S | | Aug 22, half a day |
| 14 | [WO-3.14](phase-3-gradebook.md#wo-314--percentages-to-two-decimal-places) Percentages to two decimals | S | | Aug 22, half a day |
| 15 | [WO-3.10](phase-3-gradebook.md#wo-310--the-oauth-client-exists-and-asks-for-one-scope) OAuth client & consent screen | S | | Aug 22, an hour |
| 16 | [WO-2.6](phase-2-attendance.md#wo-26--attendance-history--output) Attendance history & output | M | ✔ | Aug 21–24 |
| 17 | [WO-1.15](phase-1-shell-store-roster.md#wo-115--the-restore-compare-cannot-see-what-it-is-about-to-delete) The restore compare cannot see what it deletes | S | | Aug 23, half a day |
| 18 | [WO-2.25](phase-2-attendance.md#wo-225--the-print-gate-is-answered-when-it-is-read-on-every-surface) The print gate is answered when it is read | S | | Aug 13–14, a sitting |
| 19 | [WO-2.21](phase-2-attendance.md#wo-221--the-44px-sweep-can-see-a-screen-that-is-not-the-one-on-screen) 44px sweep sees every view | S | | Aug 25, half a day |
| 20 | [WO-3.12](phase-3-gradebook.md#wo-312--the-grade-engine-cases-cover-the-arguments-the-engine-actually-takes) Grade-engine cases cover real arguments | S | | Aug 25, half a day |
| 21 | [WO-2.22](phase-2-attendance.md#wo-222--a-missing-harness-is-a-failure-and-one-call-per-line-stops-being-an-assumption) A missing harness fails; one call per line is checked | S | | Aug 25, half a day |
| 22 | [WO-2.24](phase-2-attendance.md#wo-224--nothing-in-the-tree-notices-if-the-shared-date-reset-is-deleted) The shared date reset is guarded against deletion | S | | Aug 26, half a day |
| 23 | [WO-3.21](phase-3-gradebook.md#wo-321--nothing-notices-if-the-accommodation-prompt-stops-counting-students) The accommodation prompt's dedupe is unguarded | XS | | Aug 26, an hour |
| 24 | [WO-3.7](phase-3-gradebook.md#wo-37--per-student-grade-detail) Per-student grade detail | L | ✔ | Aug 25–29 |
| 25 | [WO-8.7](phase-8-packaging.md#wo-87--the-name-and-the-host-decided) **The name and the host, decided** | S | | Aug 28, a sitting |
| 26 | [WO-8.8](phase-8-packaging.md#wo-88--read-the-deployment-not-the-repository) Read the deployment, not the repository | S | | Aug 28, half a day |
| 27 | [WO-3.9](phase-3-gradebook.md#wo-39--grades-print--csv) Grades print & CSV | M | ✔ | Aug 28–Sep 2 |
| 28 | [WO-3.6](phase-3-gradebook.md#wo-36--past-due-prompt) Past-due prompt | S | ✔ | Aug 14 |
| 29 | [WO-3.8](phase-3-gradebook.md#wo-38--accommodation-prompts-at-point-of-use) Accommodation prompts at point of use | S | ✔ | Aug 14–15 |
| 30 | [WO-3.19](phase-3-gradebook.md#wo-319--the-overdue-tint-on-a-score-grid-column-head) The overdue tint on a column head | XS | | Aug 15, half a day |
| 31 | [WO-2.9](phase-2-attendance.md#wo-29--pass-banner-overdue-alerts-and-history) Pass overdue alerts & history | M | | Aug 15–16 |
| 32 | [WO-2.26](phase-2-attendance.md#wo-226--the-student-report-screen-shows-the-hall-passes) The Student Report screen shows the hall passes | S | | Aug 16, a sitting |
| 33 | [WO-2.27](phase-2-attendance.md#wo-227--where-the-pass-work-says-one-thing-and-does-another) Where the pass work says one thing and does another | S | | Aug 16, a sitting |
| 34 | [WO-2.28](phase-2-attendance.md#wo-228--the-pass-tick-reads-the-document-not-the-banner) The pass tick reads the document, not the banner | S | | Aug 17, a sitting |
| 35 | [WO-2.29](phase-2-attendance.md#wo-229--the-overdue-alert-gets-its-primary-channel-back) The overdue alert gets its primary channel back | M | | Aug 18, a day + an iPad sitting |
| 36 | [WO-3.15](phase-3-gradebook.md#wo-315--a-way-to-add-an-assignment-from-the-score-grid) Add an assignment from the grid | S | | Aug 17 |
| 37 | [WO-3.16](phase-3-gradebook.md#wo-316--left-and-right-arrows-move-across-the-grid) Left and right arrows across the grid | S | | Aug 17 |
| 38 | [WO-8.9](phase-8-packaging.md#wo-89--the-sweep-cannot-see-_headers) The sweep cannot see `_headers` | S | | Aug 18 |
| 39 | [WO-1.17](phase-1-shell-store-roster.md#wo-117--the-backup-nag-cannot-see-a-year-whose-only-content-is-grades) The backup nag cannot see a grades-only year | S | | Aug 19, half a day |
| 40 | [WO-8.10](phase-8-packaging.md#wo-810--the-app-cannot-say-which-build-it-is-running) The app cannot say which build it is running | S | | Aug 19, a sitting |
| 41 | [WO-1.18](phase-1-shell-store-roster.md#wo-118--the-harness-section-comment-miscounts-its-own-checks) The harness comment miscounts its checks | S | | Aug 19, a word |
| 42 | [WO-1.19](phase-1-shell-store-roster.md#wo-119--the-phase-branch-convention-is-dead-and-still-written-down) The phase-branch convention is dead and still written | S | | Aug 19–20, a sitting |
| 43 | [WO-3.20](phase-3-gradebook.md#wo-320--one-date-formatter-and-a-name-that-means-one-thing) One date formatter, and a name that means one thing | S | | Aug 24, a sitting |
| 44 | [WO-2.30](phase-2-attendance.md#wo-230--archiving-the-open-class-misdirects-the-pass-alert) Archiving the open class misdirects the pass alert | S | | Aug 24, a sitting |
| 45 | [WO-2.31](phase-2-attendance.md#wo-231--the-held-audio-context-has-two-ways-to-die-that-nothing-watches) The held audio context has two ways to die | S | | Aug 24, a sitting |
| 46 | [WO-3.22](phase-3-gradebook.md#wo-322--the-key-legend-omits-a-pair-the-hint-beside-it-promises) The key legend omits a pair the hint promises | S | | Aug 24, a sitting |
| 47 | [WO-3.23](phase-3-gradebook.md#wo-323--the-score-grid-never-learns-which-modifier-keys-were-held) The grid never learns which modifiers were held | S | | Aug 24, a sitting |
| 48 | [WO-1.20](phase-1-shell-store-roster.md#wo-120--the-retired-phase-branch-rule-is-still-live-in-roadmapmd-and-testingmd) The retired branch rule is still live in `ROADMAP.md` | S | | Aug 24, a sitting |
| 49 | [WO-1.21](phase-1-shell-store-roster.md#wo-121--the-tracker-has-no-word-for-work-that-is-not-coming) The tracker has no word for work that is not coming | S | | Aug 24, a sitting |
| 50 | [WO-2.32](phase-2-attendance.md#wo-232--the-overdue-tone-is-withdrawn-and-the-tint-is-the-alert) The overdue tone withdrawn, the tint is the alert | S | | **Built 2026-08-16; one 👤 line open.** An iPad sitting, nothing to build |
| 51 | [WO-3.24](phase-3-gradebook.md#wo-324--no-legend-row-in-this-app-has-ever-been-measured-for-spill) No legend row has been measured for spill | S | | Aug 26, half a day |
| 52 | [WO-2.34](phase-2-attendance.md#wo-234--nothing-compares-the-marking-key-list-with-the-keys-the-screen-answers-to) The marking key list is unchecked against its keys | S | | Aug 26, half a day |
| 53 | [WO-2.35](phase-2-attendance.md#wo-235--a-key-bound-any-way-but-a-literal-comparison-is-invisible-to-both-key-checks) A key bound any way but a literal comparison is invisible | S | | Aug 27, half a day |
| 54 | [WO-2.36](phase-2-attendance.md#wo-236--retiring-a-key-correctly-turns-both-key-checks-red) Retiring a key correctly turns both key checks red | S | | Aug 27, half a day |
| 55 | [WO-2.37](phase-2-attendance.md#wo-237--the-codex-cap-silently-excludes-any-work-order-with-a-slow-acceptance) The Codex cap silently excludes a slow acceptance | S | | Aug 28, half a day |
| 56 | [WO-2.38](phase-2-attendance.md#wo-238--nothing-exercises-the-anti-vacuity-guard-so-it-can-rot-behind-a-green-run) Nothing exercises the anti-vacuity guard | M | | Aug 28, a day |
| 57 | [WO-2.39](phase-2-attendance.md#wo-239--four-line-references-in-toolsreadmemd-have-been-wrong-for-thousands-of-lines) Four line references in tools/README.md are wrong | S | | Aug 29, half a day |
| 58 | [WO-2.40](phase-2-attendance.md#wo-240--the-codex-invoke-gates-have-never-been-exercised-by-anything-but-a-hand) The codex-invoke gates are exercised by nothing | S | | Aug 29, half a day |
| 59 | [WO-2.41](phase-2-attendance.md#wo-241--the-wo-315-mislabel-lives-only-in-a-status-file-that-says-to-delete-it) The WO-3.15 mislabel has no home but a status file | XS | | Aug 29, an hour |
| 60 | [WO-2.42](phase-2-attendance.md#wo-242--waitforpassalert-waits-on-a-flag-its-callers-do-not-assert-so-a-correct-app-can-go-red) waitForPassAlert() waits on a flag its callers do not assert | S | | Aug 30, half a day |
| 61 | [WO-2.44](phase-2-attendance.md#wo-244--wo-gates-repo-write-guard-is-case-blind-to-the-one-thing-it-guards) wo-gate's repo-write guard is case-blind to what it guards | XS | | Aug 30, an hour — **ahead of #62 on purpose** |
| 62 | [WO-2.43](phase-2-attendance.md#wo-243--three-more-pointers-in-toolsreadmemd-miss-by-little-enough-to-be-believed) Three more pointers miss by little enough to be believed | XS | | Aug 30, an hour |
| 63 | [WO-2.45](phase-2-attendance.md#wo-245--the-outer-bash-timeout-binds-ten-minutes-before-the-cap-everything-is-calibrated-to) The outer Bash timeout binds before the cap | M | | **A decision before a keystroke.** Aug 31, a day |
| 64 | [WO-2.46](phase-2-attendance.md#wo-246--three-readings-in-the-pass-block-sit-behind-waits-that-do-not-assert-them) Three readings sit behind waits that do not assert them | S | | Aug 31, half a day |
| 65 | [WO-2.47](phase-2-attendance.md#wo-247--the-repo-write-guard-is-protected-by-prose-in-both-scripts-that-carry-it) The repo-write guard is protected by prose | S | | Aug 31, half a day |
| 66 | [WO-1.16](phase-1-shell-store-roster.md#wo-116--the-term-opens-in-a-fresh-year) **The term opens in a fresh year** | S | | **When the roster arrives — hard stop before the first class.** Re-queued 2026-08-15: premise expired, clean slate, see its amendment |
| 67 | [WO-1.22](phase-1-shell-store-roster.md#wo-122--copy-a-class-carrying-its-terms-and-its-categories) Copy a class, with its terms and categories | S | | Booked and built 2026-08-17, **an hour after the row above it closed** — see the correction below |
| 68 | [WO-3.25](phase-3-gradebook.md#wo-325--a-score-cell-takes-any-string-number-can-read-not-any-number-a-teacher-can-mean) A score cell takes any string `Number()` can read | M | | Sep 1, a day — **ahead of WO-2.48 on purpose** |
| 69 | [WO-1.23](phase-1-shell-store-roster.md#wo-123--import-a-classs-students-and-contacts-from-the-sis-csv) **Import students and contacts from the SIS CSV** | M | | **When the roster arrives — before the first class.** Sep 1–2, a day |
| 70 | [WO-2.50](phase-2-attendance.md#wo-250--a-date-outside-every-term-is-not-a-date-to-mark) **A date outside every term is not a date to mark** | M | | **Before Aug 28 — the window this lives in is open now.** Aug 19, a day |
| 71 | [WO-2.48](phase-2-attendance.md#wo-248--the-sweeps-list-of-guarded-scripts-is-written-down-rather-than-derived) The sweep's list of guarded scripts is not derived | S | | Sep 2, half a day |
| 72 | [WO-2.49](phase-2-attendance.md#wo-249--the-ticks-acceptance-check-cannot-read-a-work-order-with-crlf-line-endings) The tick cannot read a CRLF work order | S | | Sep 2, half a day — **booked out of WO-3.25s tick** |
| 73 | [WO-2.51](phase-2-attendance.md#wo-251--the-term-ended-and-the-screen-never-said-so) The term ended and the screen never said so | S | | Sep 3, half a day — **the first rollover is late October** |
| 74 | [WO-2.52](phase-2-attendance.md#wo-252--the-register-opens-on-the-term-not-on-the-clock) **The register opens on the term, not on the clock** | L | | **Before Sep 2 — the window this lives in is open now.** Aug 20, a day |
| 75 | [WO-3.26](phase-3-gradebook.md#wo-326--the-ungraded-count-on-the-home-screen) The ungraded count on the home screen | S | | Aug 21, half a day |
| 76 | [WO-2.54](phase-2-attendance.md#wo-254--today-goes-to-the-term-and-there-is-no-way-back-to-today) **`Today` goes to the term, and there is no way back to today** | M | | **Before Sep 2 — the register opens in the wrong term right now.** Aug 20, half a day |
| 77 | [WO-2.53](phase-2-attendance.md#wo-253--the-rows-detail-panel-says-what-the-row-already-says) **The row's detail panel says what the row already says** | L | | **Before Sep 2 — while there is no habit to unlearn.** Aug 21, a day |
| 78 | [WO-G2](gates.md#wo-g2--ship-2-gate-first-grades) **Ship 2 gate: first grades** | S | — | **Now — unlocked 2026-09-07, first grades Sep 8.** Target ~Sep 15. Three boxes are perishable and want the first entry session; box 8 waits on WO-7.2 → WO-3.18 and closes from no desk |

***WO-3.18 left this table on 2026-08-20, owner-directed, and it is the only row ever removed from it
rather than reordered.*** *Its row was #78 and its cell read* **"One uninterrupted sitting, then a
queue. Submit by ~Sep 15."** *The sitting turned out not to exist yet: the work order's third
deliverable is a demo video* **showing the scope in use**, *and nothing in the app uses the scope —
the token flow is* [WO-7.1](phase-7-sync.md#wo-71--auth) *and it has not been built. So WO-3.18 gained
a third dependency, dropped to* `**Ship** —`, *and moved to* [§ After Ship 3](#after-ship-3--the-sign-in-and-the-paperwork)
*with WO-7.1 ahead of it. The full reasoning is in the two notes under its own header;* **the ship
argument is WO-G2's own, from 2026-08-10:** *Ship 2 is first grades and contains no sync, and keeping
the row would have put an M of token flow inside it to protect one checkbox.* **WO-G2's eighth box was
re-homed rather than waived** *— to WO-3.18's own third Acceptance line, with* `--tick` *holding the
pointer, which is the mechanism* [WO-3.11](phase-3-gradebook.md#wo-311--owes-and-splitting-what--in-progress-means)
*built for exactly this. Nothing else in the table moved.*

***Removing #78 pinned `next` on the gate, and that took a second edit the same day.***
`next` *walks these tables in* **document order** *and stops at the first* `⬜`. *WO-3.18 had been
standing in that slot and was a real answer — the cell above said "startable now." With it gone,*
`next` *returned* **WO-G2**, *whose eleven dependencies are all* `✅ DONE` *and which reports* `PASS`
*— and which cannot be worked until there are real grades to run it against.* **It hid seven `⬜` work
orders behind it:** *all four remaining rows of § Ship 3, plus WO-8.12, WO-7.1 and WO-3.18. A `next`
that answers with a row nobody can start, for four weeks, is a `next` people stop running.*

***The fix was the gate's status, not the tool.*** *WO-G2 is* `🔒 GATED` *as of 2026-08-20 — the word
the vocabulary already had, and the gate report's own sentence for it is* **"do not start it,"** *which
is the truth about a checklist waiting on Sep 2.* `next` *now returns* **WO-4.2**, *the head of*
[§ Ship 3](#ship-3--signals) *— so the tool and the running order agree again, and* `CLAUDE.md`*'s
"§ Ship 3 is the running order" is now something* `next` *says rather than something a human has to
know.* *(**It answers* **WO-4.4** *from later the same day**: WO-4.2 was built, verified and ✅ that
evening — four days ahead of the table — so row 3 of six is the head of the running order now. The
point above is unchanged and so is the gate's status.)* **Put WO-G2 back to `⬜` when the grades exist** *— `--tick` refuses the status, so the gate
cannot be closed while wearing it, which is the safety this leans on. **Teaching `next` to skip a gate
by reading its `**Target**` was the alternative and was refused:** it would have taught the tool to
walk past WO-G1, which was the one row nobody was allowed to walk past.*

*WO-2.50 and WO-2.51 were booked on 2026-08-18, owner-directed, out of her own report from the deployed
app: her first term begins Aug 28 and the attendance grid was offering Aug 18 to mark. **WO-2.50 is
rowed ahead of WO-2.48 and WO-2.49**, which had been `next` and `next` after it — the same move rows #61
and #68 made, and the same one-line reversal if the owner wants the housekeeping first. The argument is
the calendar rather than the size: both of those are half-days of harness housekeeping with no deadline,
and **the window WO-2.50's defect lives in is open right now.** Aug 18 → Aug 28 is the setup fortnight,
every tap in it is a test tap, and in this data model a test tap is a recorded meeting in the live
ledger — sitting in the year total and in no term's percentage, where nothing on any screen can find it.
Ten days of that is what the row buys back.*

*WO-2.52 was booked on 2026-08-19, owner-directed, out of the screen the two rows above it left
behind: her term now starts **Sep 2**, and WO-2.50 working exactly as specified means the register
draws six greyed columns with nothing to tap on them until it does. It is rowed **immediately after
WO-2.51** and ahead of the Ship 2 gate for the same reason WO-2.50 was rowed ahead of the housekeeping:
the setup fortnight is the window this lives in, and it is open right now. It is an **L** rather than
the S its sibling rows were, because it moves the write gate and not only the drawing — see its own
four decisions, two of which reverse something already in writing here.*

*WO-3.26 was booked on 2026-08-19, owner-directed, by* [*WO-1.25*](phase-1-shell-store-roster.md#wo-125--phase-6-is-cut-against-a-model-that-is-not-there)
*out of a read-only audit of Phase 6, and it is a **Phase 3** row in this table on the strength of one
standing obligation:* **the home screen accretes** *— every phase adds its line to WO-1.10's screen
rather than deferring it to Phase 6.* `src/home.js` *has appended* `.class-card-signals` *empty since
2026-08-04 with* `WO-3.x — ungraded work` *written in the file as its owner, and the string* `home
screen` *appears in no Phase 3 work order at all, so Phase 3 would have closed with the slot unfilled
and WO-6.4 carrying the debt unmarked. Both its dependencies are* `✅ DONE` *— WO-3.4's engine and
WO-1.10's screen — so it is buildable today rather than late in the phase it belongs to.* **It gates
nothing:** *WO-G2's* `**Depends on**` *is a curated explicit list and not every row in this ship,
which is why* [WO-3.25](phase-3-gradebook.md#wo-325--a-score-cell-takes-any-string-number-can-read-not-any-number-a-teacher-can-mean)
*has sat in this table since 2026-08-17 without gating the gate.* **WO-3.18 and WO-G2 each moved down
one; nothing moved above them.**

*WO-2.53 was booked on 2026-08-20, owner-directed, out of her own reading of the deployed registry: the
⋯ on a row opens a panel that repeats the row. **It was rowed at #76, so it was `next` and WO-3.18 was
not** *(WO-2.54 took #76 the following day, and this row is #77)* — and WO-3.18 and WO-G2 have now
each moved down one a second time, for the second time without anything moving above them, which is
the shape to expect from this table rather than a sign of churn. The
ordering argument is the owner's and it reversed the first answer given: the instinct was
`⏳ DEFERRED`, on the grounds that rewiring the critical-path marking screen thirteen days before
teaching with it is a risk taken for a cosmetic gain. **Her reversal is that the risk runs the other
way** — after Sep 2 there is a term of muscle memory invested in a control that is being removed, so
the change is cheapest now and gets dearer every week. It is an* **L** *and not the S it looks like,
because the note and the un-confirm have to land somewhere before the panel can go, and where they land
is a file whose header promises it holds no writers.*

*WO-2.54 was booked on 2026-08-20, owner-reported off the deployed app, and it is* **a defect in WO-2.52
three days after it shipped** *rather than a new capability: `Today` returns to the selected term's edge
and no control on the screen goes back to today. It is rowed at* **#76, ahead of WO-2.53**, *which had
been `next` for a day — the argument is neither size nor recency but that both rows are in the same file
and one of them is broken. WO-2.53 rewires the registry's row and the pager sits beside it; doing the
defect first means that work rebases onto a pager that is correct, and doing it second means an L landing
on top of a live bug on the critical-path screen twelve days out.* **A one-line reversal if the owner
wants the panel first** — *the same reversal offered at #61 and #70.* **WO-2.53, WO-3.18 and WO-G2 each
moved down one; nothing moved above them**, *which is now the third time in two days and still the shape
of this table rather than churn.*

***WO-8.4 was rowed into this table on 2026-08-19 and taken back out the same day***, *owner-directed
both times, by* [*WO-1.24*](phase-1-shell-store-roster.md#wo-124--the-ships-past-2-have-no-running-order)
*and its § Correction. **The row is recorded rather than erased**, because the argument that put it here
was checkable and nobody checked it. It was: WO-8.4's fourth Acceptance box and* **WO-G2's fifth are the
same check** *— the gradebook printout ordered to match the SIS entry screen — so landing it after a
hand re-key of five classes would cost a second one.*

***The check was already closed, by the work order two rows of prose below this one.***
[*WO-3.9*](phase-3-gradebook.md#wo-39--grades-print--csv) *is where the SIS ordering was decided: the
owner answered it on 2026-08-12, it is recorded there so a verifier need not trust the builder's memory,
and on 2026-08-13 the owner printed the sheet and confirmed it against the live SIS. **WO-8.4 reorders
nothing** — its deliverables are chrome, a header, a modal gate and a presentation-mode rule. And it
cannot close at all yet: one of its four surfaces is the calendar month, which* [*WO-6.3*](phase-6-calendar-glance.md)
*has not built. **So the move would have put a work order that cannot finish into a ship, to protect a
box that was already ticked** — and the "Never cut" paragraph below was making the WO-3.9 argument
correctly the whole time, three paragraphs from where the mistake was written.*

***WO-3.18's cell says what it is waiting on, and it is not a dependency.*** *Owner-reported
2026-08-19: the OAuth submission is a form that wants one uninterrupted sitting, and the days before
the term are being worked in and out of. Both its gates have been clear since WO-8.7 settled the
domain, so it is startable now and has been — **what it costs is attention, not prerequisites.** It
stays rowed ahead of WO-G2 because* **WO-G2's eighth box cannot be ticked until this is submitted**,
*and because the queue it enters afterwards is Google's rather than anybody's here: submitting on ~Sep
15 does not delay Ship 2, it delays* [*Phase 7*](phase-7-sync.md) *by however long the review takes.*

***WO-2.51 is rowed behind both of them instead***, *at #73 and not beside its sibling, because its
deadline is genuinely different: the first term rollover is late October, and a reminder to move to
Quarter 2 has nothing to remind anybody of before then. It also depends on WO-2.50's predicate, so it
could not lead. **They were cut as two rather than one** for that reason and only that one — the lock
must land before the term and the nudge must not hold it up.*

*WO-1.22 was booked on 2026-08-17, owner-directed rather than out of a dispatch, rowed in the same
sitting, dispatched within the hour and closed the same evening — booked, built and ticked between two
readings of this table.*

*WO-3.25 was booked on 2026-08-17, owner-directed, out of the owner's own report that a score cell
takes values it should not. It is rowed **ahead of WO-2.48**, which had been `next`: WO-2.48 is a
half-day of harness housekeeping and WO-3.25 is a wrong-number path in the screen that is the whole
point of Ship 2. The same move row #61 made over #62, and the same one-line reversal if the owner
wants the housekeeping first.*

***It was first seated at #66, ABOVE WO-1.16, on an argument whose premise was already false when it
was written, and it now sits at #67, below it.*** *The argument was: WO-1.16 is the fresh-year cutover,
five classes created from nothing, and a copy button is what makes that setup one keying instead of
five — so land it afterwards and what ships is a button for next August. **WO-1.16 had closed about an
hour earlier**, at commit `0c12da4`, in a log that was on screen when the row was written. So the
placement was not a judgment that turned out badly; it was a claim about the future made after the
future had happened, which is the one kind of tracker error nothing here can catch — `--audit` reads
fragments, pointers and counts, and no check compares a row's reasoning against a status two files
away.*

***The row was dropped rather than the paragraph quietly amended, on the precedent one commit below
it*** *(`71818da`, which corrected WO-2.48's premise and moved it under WO-1.16 for a different
reason). The rows in this table are read in order by people and by `next`, and a done row seated above
the row it claimed to precede reads as a record of something that did not happen. **The cell is the
correction and this paragraph is the reason**; both are left in rather than tidied away, because the
useful thing here is not the position, it is that the argument was checkable in the log and was not
checked.*

***What survives the correction is the feature's own case, which never rested on the ordering.*** *Five
sections that share a calendar and a weighting are set up once rather than five times — true in the week
the term opens, true next August, and true for any teacher who is not the owner. What was actually lost
by landing an hour late is one keying of one year's setup, which is a smaller thing than the paragraph
that argued for it.*

*WO-1.23 was booked on 2026-08-17, owner-directed, and given row #69 **in the same sitting** — the
running order updated at booking rather than afterwards, which is now the second time in a row rather
than the seventh failure. It is a per-class importer for the SIS's contacts export: eight columns, two
rows per student where there are two guardians, and roughly nine fields × twenty-five students × five
sections that are otherwise typed by hand before the first class. **The file's real shape was pasted
into the booking conversation and is quoted verbatim in the work order**, which is why this one is
sized M with a written fixture rather than sized L with an investigation in front of it.*

***It sits behind WO-3.25 and ahead of WO-2.48, and only one half of that is a judgment.*** *The half
that is not: WO-3.25 is `🤖 CLAIMED` with a dispatch in flight, and a row seated above work that is
already being done is the mistake three paragraphs up — a claim about the future written after the
future had started. The half that is: WO-2.48 is half a day of harness housekeeping and this is the
screen that has to be full of real students before ~Aug 24, when the owner starts teaching and capacity
halves. **It inherits the seat WO-1.16 vacated** — the cut band's argument stops applying now that
Ship 2's one deadline-the-world-sets row has closed, and this is the row that replaces it. One line
reverses the order if the housekeeping is wanted first.*

***It is deliberately not 🚩.*** *The paste box plus hand-keyed contacts is a working fallback — slow,
not blocked — and a go-live blocker is a thing without which the term cannot open. What is at stake
here is an evening of typing, five times over, which is worth an M and is not worth a flag.*

***Row #68's cell was reworded in the same edit and that is not tidying.*** *It read* **ahead of #69
on purpose** *and #69 is now this row rather than WO-2.48, so a true sentence became a false one by
somebody else's insertion. It names the work order now.* **A running-order cell that argues against a
row number argues against whatever lands there next** *— WO-2.23's "cite a symbol, not a line number"
rule, in the one file where the numbers are guaranteed to move. Row #61's cell has the same shape and
is left alone: it is correct today, and rewriting a neighbour's reasoning inside this edit is the thing
the correction three paragraphs up says not to do.*

*WO-2.32 was given row #50 on 2026-08-16, having had none since it was booked and built on 2026-08-14.
**It is the fourth work order to land in this directory with no place in the running order**, after
WO-3.10, WO-3.12 and WO-2.24 — and it is the first of the four that was not booked by a verifier. It
was owner-directed at the iPad, mid-sitting, which is its own way of skipping the step: the work was
done before there was anything to schedule, so nobody's hand went to the table. It is not WO-1.14's
case, which is deliberately rowless and says so — that one closed inside the hour, and this one is
🔨 IN PROGRESS with a live 👤 line. **The cell says what is actually left**, which is a sitting rather
than a dispatch: the tint, the silence, and the speaker persisting across a relaunch. Everything below
it moved down one.*

*WO-3.24 and WO-2.34 were booked on 2026-08-16 out of WO-3.22's implementation and its iPad sitting,
and given rows #51 and #52 the same day — the rule six paragraphs down being obeyed rather than
recorded a fifth time. WO-1.16, WO-3.18 and WO-G2 each moved down three; **nothing moved above them**,
which is the placement decision. They go behind WO-1.21 and ahead of WO-1.16 because they are the
**cut band**: neither is a defect, both guard something that is correct today, and WO-1.16 is the one
row in Ship 2 with a deadline the world sets. WO-3.18 keeps its place as the last work order before
the gate.*

***They are two halves of the same finding and were deliberately not made one work order.*** *WO-3.22
existed because nothing compared the score grid's key card with the keys the grid answers to, and it
closed that in one direction on one panel. What the sitting then showed is that the panel had never
been **measured** either — the 2026-08-16 iPad look is the first time any legend row in this app was
examined for spill, and it was a pair of eyes, not an instrument — and that the **attendance** legend
has exactly the comparison gap WO-3.22 was written for, on the screen a teacher is on while students
walk in. One is a layout measurement over `.scores-key`; the other is a document comparison over a
modal `<dl>` with its own map and its own two exceptions. Folding them would put two unrelated claims
in one work order, which is the shape WO-3.22 declined twice inside its own dispatch.*

***WO-3.24 is the first of the two to cut and it carries a risk WO-3.22 could not take.*** *If the
measurement lands red it will be on WO-3.16's `← →` row, which was already the longest in the panel —
and rewording that row is **in** WO-3.24's scope precisely because it was out of WO-3.22's, which is
why the follow-up is a row rather than a correction round. The owner's sitting says it will not go
red; the row exists because "will not" from one pair of widths on one device is not a check.*

*WO-2.35 and WO-2.36 were booked on 2026-08-16 out of WO-2.34's verification and given rows #53 and
#54 the same day. WO-1.16, WO-3.18 and WO-G2 each moved down two; **nothing moved above them**, and
they take WO-3.24 and WO-2.34's placement argument unchanged — the **cut band**, behind the work order
that produced them and ahead of the one row in Ship 2 with a deadline the world sets. Neither is a
defect: both key checks are green and correct on the tree that booked them.*

***They are the two ways a check can be right today and wrong later, and they were deliberately not
made one work order.*** *WO-2.35 is a check that will **pass when it should fail** — both blocks learn
what the code binds by grepping for a literal `=== '…'`, so a key added through a `switch`, an
`includes()` or `e.code` is bound and invisible, and the legend row it needs goes unwritten exactly as
`↑ ↓` did. WO-2.36 is the same two blocks **failing when they should pass** — the anti-vacuity floors
are hardcoded to the counts of the day they were written, so retiring a key on both sides at once, an
edit that leaves the two in perfect agreement, turns them red. One is a hole and the other is a false
alarm; they touch the same four lines and want opposite things from them, which is the argument for
reading them together and against folding them.*

***WO-2.35 is the first of the two to cut, and the reason is a sentence rather than a severity.***
*The score-grid block's comment already names its static-read limit and cites the asserted count as
the reason it is tolerable — and that citation is **false**: a key added through a `switch` leaves
`bound.length` exactly where it was, so the floor it points at never moves. A wrong comment at the
one place a reader goes looking is this project's fifth work order whose deliverable is a true
sentence, after WO-1.18, WO-3.19, WO-3.20 and WO-2.27. WO-2.36's floors, by contrast, are correct
until somebody retires a key, and nobody is retiring one this term.*

***Both carry a routing fact in their Traps, and it is new.*** *WO-2.34 was rubricked to Codex and
re-routed to Claude on arithmetic — `verify-shell.mjs` runs ~262s, and `codex-invoke.mjs`'s hard
20-minute cap cannot hold four of them plus the reading and the writing. These two inherit that shape:
mutation-proved acceptance over a slow harness is now a routing constraint, not a preference. It is
written into each work order rather than only into a dispatch result because that is the whole lesson
of WO-3.19 and WO-3.20 — **a follow-up that lives only in a dispatch result file is a follow-up
nothing reads.** The cap itself is WO-2.37, booked the same day and rowed behind them.*

*WO-2.37 was booked on 2026-08-16 out of the same dispatch and given row #55, behind the two work
orders that hit the cap rather than ahead of them. WO-1.16, WO-3.18 and WO-G2 each moved down one
more. **It is the third row out of one dispatch and the only one of the three that is not about the
app's own harness** — it is about the pipeline that dispatches work orders, which is why its `**Ship**`
field reads `—` on WO-2.20's precedent: tooling sits outside the delivery plan. **It still gets a row,
and that is deliberate rather than a contradiction.** A work order in neither table is one `next` can
never reach — the mistake named at WO-1.17 and WO-1.18 — and a known hole with no row is a hole nobody
schedules.*

***The argument for pulling it forward is real and was not taken.** Fixing the cap first would let
WO-2.35 and WO-2.36 route on their merits instead of on arithmetic, and the orchestrator has now done
that multiplication by hand once and will do it twice more. Against: neither of those two is blocked
by it — a forced route to Claude is a working route — and the two harness rows are the ones with a
false comment and a false alarm in them, which are defects in what the tree says about itself. **If the
orchestrator has to do the arithmetic by hand a third time, that is the signal to pull this row
forward**, not a reason to have placed it first.*

*WO-2.38 and WO-2.39 were booked on 2026-08-16 out of **WO-2.36's verification**, and given rows #56
and #57 the same day. WO-1.16, WO-3.18 and WO-G2 each moved down two more; **nothing moved above
them.** They take the placement argument WO-2.35 and WO-2.36 established unchanged — the cut band,
behind the dispatch that produced them. **Neither is a defect on today's tree**, and WO-2.36 itself
passed: its four Acceptance lines were re-derived independently against mutated copies of the real
files, and the one prose defect the verifier found was corrected before commit rather than booked.*

***WO-2.38 is the guard-that-guards-nothing row, and it is the more interesting of the two.***
*WO-2.36 replaced six hardcoded floors with anchors asserted found by name, which is the right shape
and was proved by mutation on the day. But **on a green tree every branch of that guard is dead
code** — `vacuity` is empty, nothing downstream of it evaluates, and no check in either tool reaches
a single push site. The only thing that has ever executed them is a hand mutation applied twice on
one afternoon and reverted both times. **That is WO-2.36's own argument one level up:** empty agrees
with everything, and a guard nobody exercises agrees with everything too. It is sized M rather than S
because it carries a real design question — a self-test that drives the same predicates brushes
against **"do not write a second harness"**, and the row makes that decision explicitly rather than
assuming a sibling file is allowed.*

***WO-2.39 is the smaller and the more embarrassing.*** *Four `:NNN` pointers in `tools/README.md`
miss by roughly 3,200–3,500 lines each, and they were **already wrong at HEAD before WO-2.36 ran** —
inherited debt, not that row's doing, though it added 145 lines to the file while its entire thesis
was that a comment pointing at the wrong line is a defect. The reason it is a row rather than a quiet
fix is the fourth reference, `:1869`, which has no obvious referent: the honest deliverable there may
be "this pointed at something that no longer exists" rather than a corrected number, and that is a
judgment nobody should make inside somebody else's commit. **It also asks whether this should be
swept mechanically** — `wo-sweep.mjs` already asserts one cross-file number, so the precedent exists
to end the class rather than pay it down once.*

*[**Closed 2026-08-17, and the prediction above came out backwards.** `:1869` **was** resolvable — the
WO-1.15 banner, correct when written and 920 lines behind by the time anyone followed it. The pointer
with no recoverable answer was the fifth one carved in later, block B's `markKeys` read, which was
wrong the day it was typed under every reading and landed a reader on the exact thing its own sentence
exists to contrast itself against. **The sweep was refused**, on the ground that a resolver can only
assert the named line exists and all five wrong pointers named lines that did — the full argument is in
`plans/verification-tooling.md`. Booking a row so the judgment happened in the open rather than inside
someone else's commit is what surfaced both, so the reason it was a row held even though its guess did
not.]*

*WO-2.44 and WO-2.45 were booked on 2026-08-17 out of **WO-2.40's dispatch**, and given rows #61 and
#63 **later the same day rather than at booking — which makes them the fifth and sixth work orders to
land in this directory with no place in the running order**, after WO-3.10, WO-3.12, WO-2.24 and
WO-2.32. **This one has less excuse than any of the four.** WO-2.32's was an owner-directed fix at the
iPad, where the work was done before there was anything to schedule; these two were written as rows, by
one hand, in the sitting that also moved the dashboard from 116 to 118 and re-pointed § The files. Two
of the three artifacts were updated and the third was not. **The tell is that `--audit` passed anyway**
— it checks `**Closes roadmap**` fragments, `**Owes**` pointers, § The files and the dashboard against
its own boxes, and **nothing anywhere checks whether a work order has a row**. So the one artifact
`next` actually reads is the one artifact no gate defends, which is why the failure has now happened six
times and been caught six times by a person. Worth a row of its own; deliberately not written as one
from inside the same sitting that needed it.*

***The placement is an ordering fact rather than a priority.*** *WO-2.44 goes **ahead of** WO-2.43 at
#61 because its deliverable puts prose into `tools/README.md` near `:64`, above all three of the
references WO-2.43 exists to re-anchor — and WO-2.40's 45 insertions at `:116` had already moved those
three by +43 within hours of WO-2.43 being booked, which is recorded in an amendment on the row itself.
Doing WO-2.44 second would shift them a third time. WO-2.43 re-anchors to text and is immune to
everything after it, so it is cheapest last. **WO-2.45 sits behind both at #63** as the only M in the
band and the only one carrying a decision rather than an edit — its cell says so, because a row whose
first act is a design call should not be picked up by somebody with an hour.*

*WO-2.42 and WO-2.43 were booked on 2026-08-17 out of **WO-2.39's verification**, and given rows #60
and #61 the same day. *(WO-2.43 became **#62** later that day when WO-2.44 was inserted ahead of it —
see two paragraphs up for why. The number here is left as it was written; this is the amendment.)* WO-1.16, WO-3.18 and WO-G2 each moved down two more; **nothing moved above
them** — the cut band's argument again, unchanged for the fourth time. **The percentage went down a
point**, from 73% to 72%, which is the honest direction: two rows were added and none closed, and a
denominator that only ever grows when something closes is a denominator being managed.*

***WO-2.42 is the only one of WO-2.39's four follow-ups with a claim on anyone's attention, and it is
the flake that was not one.*** *`verify-shell.mjs` went 824 · 823 · 824 across three runs on an
unchanged documentation-only tree, and the temptation was to log it as intermittent and move on. The
verifier read the helper instead and found the seam: the wait exits on a flag, its three callers assert
the flag **and** the announcement, and the app writes them in that order — so there is a window where
the wait is satisfied and the assertion is not. **That is why this one is rowed ahead of the pointer
work rather than behind it**: a check that reddens one run in three trains its readers to re-run
instead of read, and the next real regression in WO-2.30's block arrives pre-discounted. It is booked
with the diagnosis attached, which makes it a fix rather than an investigation, and sized S on that
basis.*

*WO-2.46 was booked on 2026-08-17 out of **WO-2.42's own sibling audit** and given row #64. WO-1.16,
WO-3.18 and WO-G2 each moved down one; **nothing moved above them** — the cut band's argument for the
fifth time. It goes behind WO-2.45 rather than beside WO-2.42 because the band is ordered by when a
row was booked, not by which row produced it, and this one was booked last.*

***It is the first row here that exists because a deliverable was fulfilled and then read again.***
*WO-2.42 was told to answer whether any sibling wait exits on a proxy — a deliverable written precisely
because "an unasked question is not a deliverable" — and its first answer said no other **named helper**
does, which was true and was not the question anybody needed answered. The correction round found three
**inline** readings behind waits that do not assert them, one of them (`said41`) the closest structural
analogue in the file to the bug that row had just fixed. So the audit was run twice inside one dispatch
and came back different, and* **the row is booked on the second reading, not the first**. *That is the
argument for the deliverable being a written sentence rather than a checked box: nobody re-reads a tick.*

*WO-2.47 was booked on 2026-08-17 out of **WO-2.44's verification** and given row #65 **in the same
sitting as the row itself**, which is the first time in seven that the running order was updated at
booking rather than afterwards — the failure four paragraphs up, not repeated. WO-1.16, WO-3.18 and
WO-G2 each moved down one; **nothing moved above them** — the cut band's argument for the sixth time.
**The percentage did not move**, and that is rounding rather than management: 86/119 and 86/120 both
round to 72%, and the denominator is stated beside it so nobody has to take the bar's word for it.*

***It is deliberately not a reopening of WO-2.44.*** *That row's **Out of scope** refused a new
`--self-check` case in as many words, on the ground that the guard is a property of the harness rather
than a plant — a judgment made in the open, by a row whose whole subject was a measurement, and the
right one for it. Folding this guard back into it would delete the record of that call and leave a
spent work order carrying deliverables nobody dispatched. So the refusal stands where it was written and
the consequence gets its own row, which is the same shape WO-2.46 took out of WO-2.42's deliberate
**Out of scope**. **The half nobody has looked at is `codex-invoke.mjs`** — it has carried this fix since
WO-2.40 and no check in this repository has ever read it, which is why the sweep half of this row is
worth more than its size suggests.*

*WO-2.48 was booked on 2026-08-17 out of **WO-2.47's verification** and given row #67 the same sitting,
the second time running the order was updated at booking rather than afterwards. WO-3.18 and WO-G2 each
moved down one. **The percentage did move this time**, 76% to 75%, and it is the same rounding rather
than a step backwards: 91/120 and 91/121, one denominator apart, landing either side of 75.5. The bar is
unchanged at seven tenths, which is what the bar is actually able to say.*

***It is the first row in the cut band placed BELOW WO-1.16, and that ends a six-row habit rather than
continuing it.*** *WO-2.44 through WO-2.47 all went in above it under one argument — "nothing moved above
them" — which was sound each time and had stopped being examined by the fourth repetition. The owner
examined it here: **is this pressing enough to go there, or is it only precedent?** The honest answer was
precedent, so it moved. **What makes the placement safe rather than merely humble** is that WO-1.16's
trigger is "when the roster arrives" and not a queue slot, so its row number was always close to
decorative — while `wo-gate.mjs next` hands out whatever sits highest, which is the one thing about the
order with teeth. A half-day of toolchain hardening was standing in front of the single Ship 2 row whose
deadline is set by the world.*

***The question that moved it also corrected it.*** *Asking whether the row was pressing sent somebody
to look, and the look found `verify-shell.mjs:1073` already building a temp directory from `os.tmpdir()`
and deleting it recursively with no guard — a third script, live, on a row booked in the belief that the
third script was hypothetical. **So the row got a better argument and a smaller position on the same
afternoon**, which is the opposite of what re-litigating a placement is supposed to do and worth leaving
written down. The correction is on the row itself rather than folded away; its Out of scope now refuses
guarding the harness by the owner's direct call, and `verify-shell.mjs` is carried as a named exemption
with the reason attached — `mkdtemp` makes a fresh directory and the `rm` deletes only that directory, so
the worst case is a stray folder rather than the loss of anything that existed first.*

***It is WO-2.47's own gap, booked by the row that declined to close it.*** *That dispatch found the
sweep's `COPIES` list hardcoded at two files with nothing asserting it is complete, said so, and did not
widen to fix it — the same call WO-2.44 made about WO-2.47 and WO-2.42 made about WO-2.46, three
generations of the same discipline. **The thing worth noticing is that this is the third turn of it.**
WO-2.44 fixed a guard and left it protected by prose; WO-2.47 replaced the prose with two checks and left
the checks' own scope written down as a list; this one derives the list. Each row closes a silence and
leaves a smaller one, named, one level up. That is not a regress to chase forever — the gap this closes
is the last one where a **new** file can join the unwatched set, and what remains after it (a guard under
another name, a sandbox spelled some third way) is out of reach of any textual check and is written down
as such rather than booked. **Each turn was also cheaper than the one before**, which is the argument for
booking at the point of discovery: WO-2.44 was found by a harness escaping into the repository, WO-2.47 by
a verifier reading the fix, and this one by a question about a table row.*

***None of the three has been observed red, and that is deliberate rather than a weakness.*** *WO-2.42
was booked off a failure somebody watched happen; this one is booked off a mechanism somebody can point
at, which is the earlier and cheaper place to catch it. The acceptance is built so the row cannot pass
by assertion: `announce()`'s 30ms defer is raised to three seconds and the three checks must go red on
the unfixed tree and green on the fixed one, so the difference is measured rather than argued. **The
cost is a `src/` mutation on the file whose revert this project has twice had trouble proving**, which
is why the hash discipline is in the acceptance rather than in the traps.*

***WO-2.43 is the tail of WO-2.39 and is deliberately not part of it.*** *Three pointers, two of them
off by nine and ten lines into a 270-line file. WO-2.39 found them in a spot-check it ran to twelve
references rather than the six its Acceptance asked for, reported all twelve, and re-pointed none of
them — out of scope, said so, and named the temptation rather than acting on it. **The reason they are
worth a row at all is that they are the quiet kind:** `:1611` lands on `assignmentsFor()` when the
sentence is about `scoreCell()`, the other function named in the same paragraph, so the reader absorbs
it as their own misreading. A three-thousand-line miss reports itself; a ten-line miss into a
neighbour does not. **Nine other wrong-looking numbers in the same file are out of scope by name**,
because they are a measurement of the WO-2.19 tree and correct as history — the row says so twice,
since the obvious way to fail it is to be helpful.*

***The fourth follow-up was not booked, and neither was the audit the same sitting could have started.***
*WO-2.39 named a sweep clause that would assert every text anchor still occurs in the file it quotes —
non-vacuous, unlike the `:NNN` resolver it refused, because an empty grep is a red. It waits on a
convention for which backticked strings in 1,900 lines of prose are anchors, and **a row whose first line
is "invent a convention nobody asked for" is a row that sits at the back of the order being re-read at
every triage.** The trigger is the convention, not a queue position; the reasoning lives in
`plans/verification-tooling.md`, which is where notes about the harness go.*

*And the same sitting measured how far the practice actually reaches, which is further than
`tools/README.md`: **`src/` carries about seventy `path:NNN` pointers, forty-three of them into Roll
Call!'s `dashboard.html`.** Those forty-three are ungreppable from here and were briefly written up as
the dangerous ones; **they are the opposite.** Roll Call! development is paused in favour of this project
(owner, 2026-08-17), so its line numbers are frozen — it stays deployed and in daily use, and use does
not move a line. The rot is all in this tree, which is the one under daily change: a sample of the
twenty-four in-repo pointers found at least three that miss, one in `src/scores.css`* **corrected on
2026-08-10 and rotted again.** *That is not booked as an audit, deliberately. An*
eighty-pointer sweep across `src/` buys a tidier comment layer and no working software, three weeks
before a real class walks in, and the recurrence proves the audit is the wrong instrument anyway — a
back-catalogue pass leaves the practice that produced it intact. **The standing rule is fix-on-touch:**
WO-2.39's § 11 note is written, so a comment edited for any reason gets a text anchor on the way past,
and the wrong ones die as the files are worked. The two exceptions are rowed as WO-2.43 because a
ten-line miss will not announce itself to the reader who needs it.*

*WO-2.40 and WO-2.41 were booked on 2026-08-16 out of **WO-2.37's dispatch**, and given rows #58 and
#59 the same day. WO-1.16, WO-3.18 and WO-G2 each moved down two more; **nothing moved above them.**
They take the cut band's argument unchanged — behind the dispatch that produced them, ahead of the one
row in Ship 2 with a deadline the world sets. **Neither is a defect**: WO-2.37 passed on its second
verifier pass, and both gates WO-2.40 is about were driven by hand and behaved on the day they
shipped.*

***WO-2.40 is the same shape as WO-2.38 and is deliberately not folded into it.*** *Both are guards
whose every branch is dead code on a green tree, and both were proved once by a hand mutation that no
longer exists. But WO-2.38 is about `verify-shell.mjs` reading the app, where the standing "do not
write a second harness" rule is a live question it has to answer; WO-2.40 is about a dispatch tool
checking its own refusals, where `wo-gate.mjs --self-check` already settles the shape. One carries a
design decision and is sized M; the other carries a seam and is sized S. **The reason they are read
together is the trap they share**: WO-2.37's demonstration had to edit `INVOKE_TIMEOUT_MS` in the real
file and put it back, which is the exact mutate · run · revert hazard WO-2.37 was booked to name, and
neither row may commit a check that does it.*

***WO-2.41 is an hour and it is the one with a clock on it.*** *The only account of the 2026-08-14
kill is a status file whose own third line tells its reader to delete it, and the result file that
triggers that instruction has existed since that afternoon. Every sitting that passes is a sitting in
which somebody obeys the file and the scar goes with it. **This is the fourth row in this directory
whose deliverable is a true sentence in the right place** — after WO-1.18, WO-3.19, WO-3.20 and
WO-2.27, and it is the first of them where the sentence already exists and is simply in a file
marked for deletion.*

***And the pull-forward signal WO-2.37's own note named was never pulled.*** *That note said: if the
orchestrator has to do the cap arithmetic by hand a third time, pull the row forward. It did the
multiplication by hand again while routing WO-2.37 itself — though the route was decided in the Claude
column before the budget could matter, so the signal fired without costing anything. **The rubric now
asks the question, so the count stops here at three.***

*WO-2.31 was booked on 2026-08-14 out of WO-2.29's correction round and placed at the back of Ship 2,
directly behind WO-2.30 and ahead of the gate only. **Both halves of it are doors WO-2.29's fix left
open rather than faults in the fix**, which is why it is a row and not a second correction round: the
one-context shape is right and is audible on glass, and what is missing is a recovery path for an
interruption that never hides the app, plus a harness clause that a bare `new AudioContext()` cannot
walk past. **It takes WO-2.30's placement and WO-2.30's argument** — it needs a rare event (an
incoming call during a period with a student out), no harness check in the project can reach it
because there is no way to interrupt an audio session from CDP, and what it produces is silence
rather than an error anybody sees. A green run will never find it. **The counter-argument, and it is
real:** the failure it describes is the exact failure WO-2.29 was written to fix, on an app that goes
into a classroom in late August, and the two findings would have been lost entirely — they lived only
in a dispatch result file until this row, which is the thing WO-3.19 and WO-3.20 were booked to stop
happening. If the sprint holds, this is a cheap row to pull forward; nothing above it depends on it.*

*WO-2.30 was booked on 2026-08-14 out of WO-2.28's close-out and placed at the back of Ship 2, ahead
of the gate only. **It is a separate bug, not a WO-2.28 loose end** — its cause is
`getSelectedClassId()`'s `list[0]` fallback in `src/classes.js:165`–`170`, not anything in
`paintPassElapsed()`, and it predates the work order that found it. It sits at the back because it
needs a class archived while a student is out on a pass, which is rare; it is in Ship 2 rather than
deferred because **no harness check in the project can currently reach it**, so it will not be found
by a green run, and the failure it produces is a pass alert computed for the wrong room rather than an
error anybody sees.*

*WO-2.28 was booked on 2026-08-14 at row #34, out of WO-2.27's verification, and the rows below it
moved down one. **It is the acceptance line WO-2.27 could not close**, and the reason it became a
work order rather than a correction round is that no correction could close it: the implementer and
the verifier both read the code right, and what they had found was a decision nobody had taken.
**It sits directly under the work order that produced it, and that placement is the argument.** The
context is hot — two agents and the owner have just read this code closely — and the thing under
discussion is a live-classroom behaviour on a surface that ships this term, not a tidy that can wait
for the quiet week.*

***Re-cut the same day, and split.*** *As first written it carried a bug and a design question in one
brief — "how far should the overdue alert follow the teacher?" — and said both halves needed fixing
whichever way the question went. **That was true of one half only, and the correction is the reason
this note is being rewritten rather than left standing.** The bug is real under every answer:
switching class while off the registry silences the alert for both classes until the registry is
repainted, because `paintPassElapsed()`'s per-pass guard kills the threshold check along with the
text write. **The other half was not a gap, it was the question restated** — off the registry the
alert reaches a screen-reader user only, and whether that is wrong depends entirely on the answer.
So WO-2.28 is now the fix alone, which needs no decision and should not wait behind one, and the
question moved to WO-2.29 — where reading the reference implementation answered it.*

***WO-2.29 was booked on 2026-08-14 at row #35, and it exists because the answer was already
written.*** *Roll Call!'s hall-pass alert is a **sound**, with `announce()` beside it under a comment
naming it the accessible mirror for deaf and hard-of-hearing users (`src/dashboard.html:3528`).
Planbook lifted the mirror and left the primary channel behind, then wrote a comment promoting the
mirror to primary — which is the WO-2.11 scar again, and `CLAUDE.md`'s "lift the design with the
function" is the rule it breaks. Once the tone exists, WO-2.28's original question stops being a
question: the alert follows the teacher because it is not on a screen, and it names nobody, so it
walks past the presentation-mode rule that any visible off-registry indicator would collide with.*

***It goes before the term, and it costs a day that WO-1.16 would otherwise have had.*** *That is the
one placement here worth arguing about. The case for early: this is the only WO-2.9 surface that
fails **silently** — a teacher is told nothing and the alert is spent all the same — and its 👤 line
needs an installed PWA, a real iPad and a quiet room to test a suspend-and-resume, none of which the
first week of term provides. The case against is simply that WO-1.16 is the one row with a real
classroom deadline. **If the fortnight tightens, WO-2.29 is the row to move**, not WO-1.16 and not
WO-2.28 — the fix is a sitting and closes a live hole; the sound is a day and closes a design gap
that has been open since WO-2.9 shipped.*

*WO-2.27 was booked on 2026-08-14 at row #33, out of WO-2.9's verification, and the rows below it
moved down one. **Widened the same day, out of WO-2.26's**, from XS to S: two more comment debts and
two harness gaps, and the count came out of its title because it rotted inside a day. **They are
findings that were correctly not acceptance failures**, which is
exactly the kind that evaporates: WO-2.9 and WO-2.26 both passed, so nothing in the tracker was ever
going to carry
them. They are placed here rather than late because one of them is a live timer on a device that
suspends, and the term opens ~Aug 24. **One of the harness gaps is the sharper reason to keep it
early**: WO-2.26's term window has an unproven upper bound, so a date filter that half-rots would
ship green. **Most of the rest are comments**, and this project has now booked
four work orders whose deliverable is a true sentence — WO-1.18, WO-3.19, WO-3.20 and this one. That
is not four accidents either: every dispatch here is briefed by comments before it is briefed by
anything else, so a comment that lies costs a whole run.*

*WO-2.26 was booked on 2026-08-14 at row #32, out of WO-2.9's iPad sitting, and the rows below it
moved down one. **It is placed adjacent to the work order that created it, and that is the argument
for the placement rather than urgency.** Nothing waits on it — a guardian conference is not in the
week the term opens — but it is one sitting against two files whose reasoning is currently in
somebody's head, and both of them, `src/attendance-report.js` and `src/pass-history.js`, open with
headers about a promise the join must not break. The cheap version of this work order is the one
written while the seam is still fresh. **It was found by the owner using the thing**, which is the
fourth time in this phase — WO-2.10, WO-2.11 and WO-2.12 are the others — and that run is worth
reading as a pattern rather than as four accidents: the surfaces this app is judged on are the ones
nobody opens until they need an answer in front of another adult.*

*WO-3.19 and WO-3.20 were inserted on 2026-08-13, out of WO-3.6's close, and the rows between them
moved down one. **Both are debts WO-3.6 created and named rather than paid**, which is the right call
twice over — neither was in its Deliverables — but a follow-up that lives only in a dispatch result
file is a follow-up nothing reads.*

***WO-3.19 was placed early on 2026-08-13, and it is the promise rather than the pixel that put it
there.*** *Nine comment sites in five files say WO-3.6 owns every rule about a past due date on the
score grid, and WO-3.6 closed ✅ DONE without the tint. The three score-grid work orders — WO-3.15,
WO-3.16 and WO-3.13 — sit below it; each opens `src/scores.css` and `src/scores.js` and reads those
comments on the way in. Half a day now
buys three dispatches a true briefing — and `--audit` cannot see this kind of drift, because comments
are not a tracker.*

*(**The three became two on 2026-08-15**, and both had already gone through before WO-3.19 was
picked up: WO-3.15 and WO-3.16 landed on 2026-08-14 and 2026-08-15 reading the untrue comments, and
WO-3.13 was struck. The case for placing WO-3.19 early has therefore expired — it bought nothing,
because the dispatches it was meant to brief overtook it. **The work itself is not expired**: the
nine comment sites still say WO-3.6 owns a tint WO-3.6 never shipped, and they now lie to a reader
rather than to a queue. It stays booked, on its own merits, at its own place in the order — and the
lesson is about placement, which is that booking a briefing ahead of dispatches only pays if it is
actually done first.)*

***WO-3.20 goes late, behind WO-1.16.*** *It depends on the three grid work orders above it for
a real reason: they open the same files, and consolidating a set that is still growing means doing it
twice. And a five-file refactor that changes nothing a teacher sees has no business landing in the week
the term opens. It sits after the fresh-year cutover and still ahead of WO-3.18, which keeps its place
as the last row before the gate.*

***WO-3.21 was inserted at #23 on 2026-08-13, out of WO-3.8's verification, and every row below it
moved down one.*** *It is the **fifth** harness-coverage item booked this way, and it is rowed in the
same sitting it was booked — which is the whole point of the rule four paragraphs down, recorded there
three times over WO-3.10, WO-3.12 and WO-2.24 and now not repeated a fourth. It went in directly below
WO-2.24, keeping the harness-coverage block contiguous, and it belongs to the same cut band: **nothing
in it is a defect**, the `seen` Set it guards is correct today, and what is missing is only the check
that would notice if somebody deleted it. It is an hour rather than the half-day the other four are — the fixture already
exists and the case is one extra accommodation row on a student who is already there — so it is the
**last** of the five to cut, not the first.*

***It went in ahead of WO-3.19, and that placement is a decision rather than an oversight.*** *WO-3.19
has its own written argument for going early, two paragraphs up: nine comment sites name WO-3.6 as
owner of the tint, and three score-grid work orders read them on the way in. That argument is not
weakened by an hour. WO-3.21 is the smaller row and the fixture it needs is fresh out of the sitting
that booked it, while WO-3.19's briefing value is spent against dispatches that sit further down than
either of them. **The owner made the call on 2026-08-13.** If the fortnight tightens, WO-3.21 is the
row to move, not WO-3.19.*

*WO-2.25 was inserted at #18 on 2026-08-13 and every row below it moved down one — **ahead of WO-1.16,
which is the one row here with a real classroom deadline, and that placement is a decision rather than
an oversight.** It was booked out of WO-3.9's own printing: the owner tapped Print twice in one sitting
and the second print came out as the whole app. That bug is fixed on the grade sheet, and the two
older print surfaces still have it, because the mechanism was lifted three times and corrected once.
The argument for going first is that the fix is already written and already proven on one surface, so
this is carrying it rather than finding it — and that the same lift is due a fourth time in Phase 4.
The argument against is WO-1.16's date. **The owner made the call on 2026-08-13.** If the sprint
tightens, this is the row to move, not that one.*

*WO-8.8 was given row #23 on 2026-08-12, the day it was booked out of WO-8.7's deployment, and every
row below it moved down one. **It sits directly behind the work order that produced it, and ahead of
everything else, because what it checks is already live.** `planbook.hwgteach.com` is serving the app
now; every deploy from here until someone writes this script is a deploy nobody can verify except by
hand, and the two faults that motivated it were both found that way, both in production, both by the
owner rather than by a tool. Half a day, and it removes the only class of defect in this project with
no instrument pointed at it.*

*WO-8.9 was booked on 2026-08-12 out of WO-8.8's follow-ups and given row #32, at the back of Ship 2
rather than beside the work order it came from, with only WO-G2 below it. **That is deliberate, and it
is the opposite call from WO-8.8's.** WO-8.8 went to the front because the defect it hunts is live and
unwatched; this one guards a file that is present and correct today, against a deletion nobody has
made. The exposure is the window between someone deleting `_headers` and someone next running
`verify-deploy.mjs` by hand — narrow, and narrowed further by WO-8.8 having shipped. It earns a row
because a known hole with no row is a hole nobody schedules; it earns a late one because scheduling it
ahead of grade math would be paying for tidiness with the term. No row moved except WO-G2, which stays
last where a gate belongs.*

***The open rows were re-dated on 2026-08-13, and WO-1.16 moved from #19 to #36 as a consequence of
that rather than as a decision of its own.*** The trigger was a dispatch problem: `next` hands out the
first ⬜ row in document order, so every `/wo` with no argument was being handed **WO-1.16 — a cutover
the owner performs, where four of five Acceptance lines are 👤 and nothing edits a file here.** The
first instinct was to move the row down, and that was wrong: **row position is the only place this
work order's deadline is written**, so sliding it into the September rows would have made the board
state something false about when it is due. The real fault was that the dates were stale, not that the
row was misplaced. Rows #1–#26 were planned Aug 10–28 and closed Aug 9–13; the board had been running
about a fortnight ahead since WO-8.7, and every note above says so without any of them fixing the
column. **Re-dated against observed throughput — five to seven rows a day, sustained since Aug 9 —
the remaining work lands Aug 13–19, and WO-1.16 falls after it naturally, on Aug 20–23, still before
the first class.** It stops being row #19 because the work that used to sit behind it now sits in
front of it, which is what "ahead of schedule" actually means.

**Two rows did not move up, and neither exception is about pace.** WO-G2 is data-bound — its checklist
wants a real class's weighted grade computed by hand, grades entered across all five classes, and a
backup drill run *after* grades exist — so it cannot happen before the term regardless of how fast the
code lands. WO-3.18 was deliberately delayed to the last row before the gate on 2026-08-12, one day
before this, and its cell is a submit-by rather than a start; re-dating a tail is not a licence to
quietly undo a decision booked the day before. **The ✅ rows keep their original dates on purpose.**
They are a record of what was planned, not a claim about what happened — the same convention that let
row #17 read *Aug 23* while WO-1.15 closed on Aug 12, which is the evidence this re-date is built on.

*WO-1.17 and WO-1.18 were booked on 2026-08-12 out of WO-1.15's verification and given rows #34 and
#35, on WO-8.9's reasoning above rather than WO-8.8's — both guard something that is correct today.
They were briefly written with no row at all, which is the mistake that note exists to name: `next`
reads only the numbered rows in this file (`wo-gate.mjs:544`), so a work order absent from both tables
is one the queue can never reach, and neither `--audit` nor `wo-sweep.mjs` notices. The self-check at
`wo-gate.mjs:1675` guards a row that **drops out** of the running order; it cannot see one that was
never written. **WO-1.17 is latent rather than safe** — score cells cannot exist without an assignment
to hang them on, so a field that is not omitted fires first and the nag appears anyway. It stops being
latent the moment a document can hold scores with no assignment, which is what makes row #34 a
judgment and not an obvious call: if anything before it lets an assignment be deleted while its column
survives, this moves up. WO-3.18 and WO-G2 each moved down two; WO-3.18 stays the last row before the
gate, which is its own deliberate placement.*

*WO-1.15 and WO-1.16 were booked on 2026-08-12 at rows #17 and #18, and everything below them moved
down two. **They are placed by the calendar rather than by the board**, which is why they sit in the
middle of a run of half-day tooling items: from ~Aug 24 the owner is teaching, and WO-1.16 is a
cutover that has to happen **before the first class** or not at all — once real marks land beside the
rehearsal's fabricated ones, separating them means editing a live ledger during a term. That is the
only deadline in Ship 2 that belongs to the world rather than to us.*

*WO-3.18 was moved from #25 to #34 on 2026-08-12 — **the last work order in Ship 2, immediately before
the gate that consumes it** — and the rows between it and there moved up one. **This is a deliberate
delay, decided by the owner, and it is booked as a decision rather than allowed to happen as a slip.**
Three things make it affordable. It blocks nothing that is built here: WO-7.1 depends on WO-3.10, which
is done, so the whole of Phase 7 can be built and run against a Testing-mode client while the paperwork
waits — the only work order behind WO-3.18 is WO-7.3, and what that gates is a **stranger** signing in.
WO-G2's checklist line asks for it **submitted with the date recorded, not approved**, so the gate can
pass with the queue still running. And the board is roughly a fortnight ahead of the dates in this
table: row #25 was suggested for Aug 28 and closed Aug 12.*

*Its date column now reads a **submit-by** rather than a start, because that is the only shape of
deadline this work order has — the work is an afternoon and the wait is somebody else's. **The risk the
move accepts, stated plainly: it is now adjacent to the gate that needs it, with no slack in front of
it.** If it slips again, WO-G2 cannot tick, and that gate's own note is explicit that the honest
options are to submit it or to move the line to a later gate **deliberately** — waving it through is
what these trackers exist to prevent. **The pairing worth remembering when the sitting comes:** its
privacy policy and `docs/FERPA.md` (WO-8.5, currently unscheduled) say overlapping things to different
readers, and WO-3.18 says in its own body — write them together or write them twice.*

*They are a pair, in that order, and the order is the point.* WO-1.15 makes a wrong-direction restore
*visible*; WO-1.16 makes it *impossible*, because restore is keyed by year and an iPad living in
`2030-2031` cannot replace the term at all. The guard lands first so that the rule is enforced before
there is a real ledger worth destroying — but if only one of the two ever gets done, **it must be
WO-1.16**, which is the actual fix. Both come out of the Ship 1 rehearsal's one unclosed note and
`gates.md`'s iPad rules, read together against `src/backup.js` for the first time.*

*WO-1.14 has no row and that is deliberate, which this file's own rule below requires saying rather
than leaving to be noticed. It was booked and shipped inside the same hour, in `8de1ae4`, because the
app was broken in production while the owner watched. A row would schedule work that is already done.
The rule below is about work orders that arrive **open** — the failure it names is a finding that
lands in the directory and never in the order, and a `✅ DONE` work order cannot fail that way.*

*WO-2.7 has no row and that is deliberate too, and it is **one of the two open work orders in the
directory without one** — which is why it is said here rather than left to a count. (**It read "the
only" until 2026-08-17**, and had been wrong since the afternoon WO-2.33 was booked: a hand-written
count, in the one file where nothing counts, inside the section whose whole subject is a work order
nobody notices. WO-2.33's paragraph follows this one.) It was deferred out of Ship 2 on 2026-08-09 by
the owner, and the reasoning is in its own header: no live data is coming across from Roll Call!, the
2026-27 rosters are pasted fresh, and the ledger starts empty, so there is nothing historical that
anyone wants imported. **The deferral is about *when*, not about whether** — it keeps
its work order, its roadmap box and its dependency, and it comes back the first time someone wants a
prior year read in. It also came off WO-G2's `Depends on` line the same day, for the reason recorded
there: a gate that waits on work nobody intends to do is a gate that gets waived. The rule below is
satisfied by that paragraph; this line exists because the paragraph lives in
`phase-2-attendance.md` and the question "why is this not in the running order" gets asked here.*

*[WO-2.33](phase-2-attendance.md#wo-233--the-overdue-tone-is-silent-on-the-ipad-and-nobody-knows-why)
is the second, booked 2026-08-16, and it is **unscheduled rather than deferred** — which is a different
thing and is the reason it gets its own paragraph instead of a line in WO-2.7's. Its header carries
`**Ship** —` and says why in its own words: Ship 2 is grades, the teacher goes live in late August, and
the overdue alert has a **working visual channel** since WO-2.32 withdrew the tone. So the sound is
real work that is not urgent work, and it gets picked up when somebody wants it back. **Nobody has
decided it is not happening**, which is what keeps it `⬜ NOT STARTED` and out of ⏳ DEFERRED: a
deferral is the owner's *when*, written by hand and reversed by hand, and no such call has been made
here. If the tone matters again, this takes a row — not a status change.*

***It is also the target of a live `**Owes**` pointer, and that is the sharper reason to say this out
loud.*** *WO-2.31 is ✅ DONE carrying `**Owes** WO-2.33`, because its sixth Acceptance line was **run
on the iPad and failed** — an interruption that left Planbook on screen silenced both alerts while the
card tinted correctly — so the line stays `- [ ]` under a marker pointing here. That is a debt this
directory is tracking, on a work order the running order cannot offer: `--audit` resolves the pointer
every run and will keep saying `ok`, because the pointer is honest. **What nothing checks is whether
the target is reachable.** Being un-rowed is the right answer today; being un-rowed and unremarked is
the WO-1.17 and WO-1.18 failure, and the difference between the two is this paragraph.*

***And a dispatch could not close it anyway.*** *Two of its four Acceptance lines are 👤 and both need
the installed PWA on the teaching iPad **while the fault is happening** — a reading taken mid-failure,
and an erratic spell from the 2026-08-16 sitting either reproduced or recorded as not reproducing. That
is WO-1.16's shape rather than WO-2.38's: hardware, a quiet room, and the owner's own hands. A row in
the running order would schedule a sitting, not a dispatch, which is worth knowing before anybody gives
it one.*

*(**The three paragraphs above are history as of 2026-09-30.** WO-2.33 had taken row 19 by then, and
that day it was worked exactly as the last of them said it would have to be: a sitting, not a
dispatch, the owner's hands on the teaching iPad with a runbook. Neither failure came back, it is
✅ DONE, and WO-2.31's `**Owes**` pointer is discharged. What it left behind is WO-2.57, row 106,
which is `🔒 GATED` on the owner's classroom trial rather than un-rowed.)*

*WO-2.24 was given row #20 on 2026-08-10, the day it was booked out of WO-2.23's verification — **the
third time this file has had to record the same failure**, after WO-3.12 and WO-3.10 below. A work
order with no numbered row is invisible to `next`; it is never offered at all. The pattern is now
specific enough to name: **all three were booked by a verifier, out of a work order that had already
passed.** That is the right call every time — the finding does not belong in the passing work order's
diff — but the booking ends with a `**Ship** —` header and nobody's hand on a row, so it lands in the
directory and not in the order. **A work order booked out of a verification needs a row in the same
sitting, or it needs saying out loud that it is deliberately unscheduled.***

*It went in beside WO-2.21, WO-3.12 and WO-2.22, the other three harness-coverage items, this being a
fourth of the same kind — four half-days that were all reading "Aug 25", which is why this one says
Aug 26 and the block should be read as spilling into it. **It is the second row to cut if the
fortnight tightens**, behind WO-3.12 and for the same reason: nothing in it is a defect. The rule it
guards is correct today, and what is missing is only the check that would notice if somebody deleted
it.*

*WO-3.12 was given a row at #17 on 2026-08-10, having had none since it was booked out of WO-3.4's
verification eight days earlier — **the same failure WO-3.10 had**, and the reason both are worth a
line here: a work order with no numbered row is invisible to `next`, so it is not scheduled late, it is
never offered at all. It is placed **beside WO-2.21 and ahead of WO-3.7** because both are harness
coverage and WO-3.7 is the next work order to consume the grade engine — the coverage is worth more
before another caller arrives than after. **It is also the first row to cut if the fortnight tightens**,
and says so in its own header: nothing in it is a defect, the arithmetic is right today, and what is
missing is only the check that would notice if it stopped being.*

***The OAuth split, 2026-08-10 — three rows where there was one work order that could not be started.***
*WO-3.10 was an M carrying everything from "create a Cloud project" to "submit for verification", and
its own deliverables required a verified domain, which required a naming decision that lived in WO-8.6
in Phase 8. **So the one item on the board paced by an outside party was also the one nobody could pick
up**, and it was invisible here — it had no numbered row, so `next` never offered it.*

*It became three rows: **WO-3.10** (the client and the consent screen — an hour, needs nothing),
**WO-8.7** (the name and the host — split out of WO-8.6) and **WO-3.18** (policy, video,
submission — and then a queue that is not ours). **The three are ordered by what unblocks
what**, not by size: WO-8.7 is the critical path for sync ever reaching another teacher, and it sat
five phases away from where it was needed.*

***WO-3.10 also came off WO-G2's `Depends on` line*** *— see the note under that gate. Ship 2 is first
grades and contains no sync; leaving it there meant a grade-arithmetic gate could slip on Google's
review queue.*

***And the thing the old shape hid: verification gates public launch, not development.*** *An OAuth
client in Testing mode runs `drive.file` today, so the whole of Phase 7 can be built and used on the
owner's own devices long before any paperwork clears. That is why WO-3.10 is an hour rather than a
phase, and why it is worth doing whether or not the distribution question is ever answered yes.*

*WO-2.21 was inserted on 2026-08-10, out of WO-3.5's verification, and it is **deliberately ahead of
WO-3.7** — the next work order that adds a view. Every screen added before it lands arrives with the
44px sweep blind to it and needs WO-3.5's by-hand workaround written again; the half day buys that back
for WO-3.7, WO-3.9 and WO-3.6 together. No row below was re-flowed, on the same reasoning as the note
above.*

*WO-2.22 was inserted at #18 on 2026-08-10, out of WO-2.19's verification, which raised two residuals
against the check that work order had just shipped. **It is placed third in the Aug 25 tooling cluster
— behind WO-2.21 and WO-3.12, ahead of WO-3.7 — for one reason: all three are half-day verification-
tooling items and the sitting is worth loading once.** Ahead of WO-3.7 on WO-2.21's argument rather
than its own: WO-3.7 is the next work order that adds a batch of checks, and both halves of WO-2.22
exist to keep the call-site count honest as checks arrive. **If the fortnight tightens this is the
second row to cut, after WO-3.12** — nothing in it is a defect, §11 is right today, and what is
missing is the guard on the premises it is right for. No row below was re-flowed.*

*WO-2.23 was inserted at #13 on 2026-08-10, out of the same iPad sitting that diagnosed WO-3.17 —
which found the fault it was sent to look at and the same fault on every other screen with a date on
it. **It sits immediately after WO-3.17 because the two close in one sitting**: WO-3.17 proves the
mechanism on the hardware, and this one applies it to the two screens WO-3.17 is forbidden to touch.
It is a genuine touch-target failure on three shipped screens rather than a tooling item, and the
reason it went unnoticed for a phase and a half is written into it — **neither harness can see this,
and neither should be asked to**, because the desk browser honours the rule the device ignores and a
check for it would go green on the broken tree.*

*And the drift these notes keep acquiring, since it has now happened three times: **a row number in
prose goes stale the moment a row is inserted above it, and the prose does not notice.** Two rounds of
corrections on 2026-08-10 alone. The second round found the damage was worse than one insertion's
worth: the paragraphs about WO-3.15, WO-3.16 and WO-3.13 were pointing at #20, #21 and #22 when the
table had them at #26, #27 and #28 — stale by six rows, from insertions nobody went back for. **The
convention that survives this is the one the historical notes already use**: "was inserted at #N on
`<date>`" is a fact about a moment and stays true, while "it is now at #N" is a pointer and rots.
Prefer the first, and check the second whenever a row goes in — nothing else will, since
`wo-gate.mjs --audit` reads roadmap fragments and `**Owes**` pointers and never looks at these
numbers.*

*WO-3.14 through WO-3.17 were booked on 2026-08-10 out of the owner's first sitting with the score grid
on real hardware — the four things a working teacher found that no agent and no harness had. **They
split two and two, and the split is by when the thing bites rather than by how big it is** (all four
are S).*

***WO-3.17 and WO-3.14 come before the term opens.*** *WO-3.17's first half is a real
defect on real hardware — the Assigned and Due fields overlap and push off screen on the iPad — on the
dialog that creates every assignment the gradebook holds, and the term opens ~Aug 24. WO-3.14 is the
precision mismatch against the school's SIS, which lands on the teacher every time she re-keys a row,
which is week one. Both sit right after the two tooling rows and before WO-2.6.*

***WO-3.15 and WO-3.16 stay late.*** *A button that saves three navigations and a pair
of arrow keys are conveniences on a screen that already works, and WO-3.16 in particular carries a real
trap — left and right are also how a caret moves inside a number — which is worth taking slowly rather
than early.*

***No row was re-flowed for the two that moved up, and that is deliberate.*** *They are two sittings
inside a window that runs to ~Sep 15, the same call the WO-2.17 note below records. WO-3.13 moved down
to keep the three convenience-shaped rows together ahead of the gate. **If the fortnight turns out
not to hold two extra sittings, #12 and #14 are not the rows to move** — they are the two that bite in
week one. The rows to move are the three convenience rows — WO-3.15, WO-3.16 and WO-3.13.*

*(**That relief valve is spent as of 2026-08-15**, and it went without being pulled: WO-3.15 and
WO-3.16 both landed, and WO-3.13 was struck. None of the three is available to move any more, so if
the fortnight comes up short the next candidates have to be found somewhere with a cost attached.)*

*WO-2.17 was inserted at #2 on 2026-08-09, out of WO-3.3's verification, and every row below it moved
down one. It is dated Aug 10–11 alongside WO-3.1 rather than given a slot of its own — it is half a
day, and the two do not touch the same files — so **no other row's dates were re-flowed**. If that
half day is not there, it is the row to move rather than the ones with a ✔. It is early because it is
a wrong number on the screen the teacher opens every period, and the term opens ~Aug 24.*

*WO-2.18 was inserted at #8 on 2026-08-10, out of WO-2.17's verification, and every row below it moved
down one. **It is deliberately after WO-3.4 and deliberately before WO-3.5.** It buys a teacher
nothing — it is harness coverage for a repaint chain that is correct today — so it does not go ahead
of the grade engine, which is on the G2 gate and is the last M-sized item that fits before capacity
halves. It goes before the score grid because WO-3.5 is the **third** screen to hang off
`afterTermChange()` and the first one term-filtered by construction: a hole in the chain's coverage
starts costing there, not here. It is dated Aug 17 alongside WO-3.5's start rather than given a slot
of its own — it is half a day against a fixture that already exists — so **no other row's dates were
re-flowed**. If that half day is not there, this is the row to move.*

*WO-2.19 was inserted at #10 on 2026-08-10 and every row below it moved down one. **It is deliberately
behind WO-3.5 rather than in front of it.** It makes `wo-sweep.mjs` fail when `verify-shell.mjs`'s check
count and the number written in `tools/README.md` disagree — and WO-3.5 is the largest batch of new
checks since WO-3.4, which is the batch most likely to go in without that line being touched. Ahead of
WO-3.5 the check exists with nothing to catch and costs half a day off the last L item before capacity
halves; behind it, it catches WO-3.5's own miss in the same week. It is dated Aug 21 alongside WO-2.6's
start rather than given a slot of its own — half a day against a file that already exists — so **no
other row's dates were re-flowed**. It carries `**Ship** —` and that is not a contradiction: the ship
field says WO-G2 does not wait on it, this row says when it gets done. Being in no ship is what put
WO-2.14 and WO-2.15 outside every table, and outside every table is where `next` cannot see a work
order at all.*

*WO-3.13 was inserted at #17 on 2026-08-10, split out of WO-3.5's deliverable list, and only WO-G2
moved below it. **It is last before the gate because it is the row to cut**: it closes no roadmap box,
WO-G2 does not depend on it, and a teacher who cannot paste can still type the column. It is also the
one row here whose worth is not yet established — see the question at the head of the work order, which
is whether scores routinely arrive in a pasteable column at all. If the answer is paper, this row comes
out rather than moving.*

***The answer was paper, and the row came out on 2026-08-15.** WO-3.13 is struck: `**Ship** —`, out of
the running order, and off WO-3.20's dependency line, which is the half that would have done damage —
the gate accepts only `✅ DONE` and a struck work order can never reach it. Every row below #38 moved
up one. The work order itself is kept for the positional-paste risk analysis in its Deliverables,
which any future attempt at this has to answer. **This is the first row here retired by asking its
question instead of building it**, and it cost the queue nothing: eight days between the split and the
answer, and no code was written in between.*

*WO-3.11 was inserted at #5 on 2026-08-09 and was the one row here that bought nothing a teacher can
see, until WO-2.18 joined it on 2026-08-10.
It sits before WO-3.3 because WO-3.3 is the next work order that lands with Acceptance lines it cannot
close — its grade-calculation lines wait on WO-3.4 and WO-3.5 — and a `🔨` there blocks WO-3.5, which
depends on it. **It is also the row to cut first if the fortnight tightens**, ahead of everything with
a ✔: the gap it fixes has a hand workaround, and that workaround is written down in WO-3.1.*

**Running in parallel, on nobody's critical path and its own clock:** the OAuth work, **which was one
work order until 2026-08-10 and is now three** — the split is described at WO-3.10, and the short
version is that the half needing nothing was trapped behind the half needing a domain.

- [WO-3.10](phase-3-gradebook.md#wo-310--the-oauth-client-exists-and-asks-for-one-scope) — the client
  and the consent screen. Depended on **nothing**, took an hour in a console, and was **done
  2026-08-11**. It is what lets all of Phase 7 be built against a Testing-mode client long before any
  paperwork clears.
- [WO-8.7](phase-8-packaging.md#wo-87--the-name-and-the-host-decided) — the name and the host,
  decided. **The real critical path**, because it is what a domain requires and a domain is what the
  submission requires. It needs no code and nobody but the owner can do it.
- [WO-3.18](phase-3-gradebook.md#wo-318--verification-submitted-) — policy, video, submission. The
  G2 checklist item (*submitted*, with the date recorded), and the one item here that is
  **calendar-bound rather than work-bound**: submitting late does not cost a week of work, it costs
  however long Google takes. *(The precedent is sitting on disk: Roll Call! is at 0.9.0-beta with
  every engineering blocker closed, held by exactly this class of task.)* **Moved to #34 on
  2026-08-12**, last before the gate — the reasoning is in the row note above, and the short version is
  that nothing built here waits on it and G2 needs it *submitted* rather than approved. **It is the one
  row in this table that cannot be cut**, only rescheduled: cutting it does not descope a feature, it
  descopes the gate.

**The hard ordering constraint:** WO-3.1 and WO-3.2 before everything else in the gradebook. Six of
the ten Phase 3 work orders sit behind them, and WO-3.5 — the L, and the screen WO-G2 actually
tests — is four deep. *Ship 1's constraint (backup before anything that writes student data) is
already satisfied here: WO-1.5 backs up the whole year document, and grades land inside it.*

**If the schedule slips**, cut in this order: **WO-2.9** — overdue pass alerts are a convenience over
a log that is already being written correctly · **WO-3.6** past-due prompt, which is a nudge toward
marks the teacher can already set by hand · **WO-3.8** accommodation prompts degrade to what Ship 1
already delivers, the accommodation on the roster where the legal obligation is met, and the prompt
is what makes it convenient rather than what makes it lawful.

**Never cut WO-3.1, WO-3.2, WO-3.4 or WO-3.9.** The first three are the grade math, and grade math
wrong in September is discovered in November by a guardian. WO-3.9 is there for a less obvious
reason: WO-G2 tests *"the printout order matches the SIS entry screen, confirmed against a real
re-key"*, and the SIS has no usable export, so re-keying by hand is the owner's actual recurring
labor. Cutting it does not descope a feature, it descopes the gate.

**Deferred out of Ship 2** — [WO-2.7](phase-2-attendance.md#wo-27--roll-call-importer), the Roll Call!
importer, on 2026-08-09: no live data is coming across, the rosters are pasted fresh, and the ledger
starts empty. It keeps its work order and its roadmap box; it lost its place in the running order and
its seat on WO-G2's dependency line.

---

## Ship 3 — signals

The rows below, between 2026-08-20 and **~2026-10-16**, ending at
[WO-G3](gates.md#wo-g3--ship-3-gate-signals). Written 2026-08-19 by
[WO-1.24](phase-1-shell-store-roster.md#wo-124--the-ships-past-2-have-no-running-order),
the day Ship 2's build queue emptied — every row in § Ship 2 is `✅ DONE` except WO-3.18 and
the gate itself, and **WO-G2 is calendar-bound by construction**: four of its nine boxes want a real
class's real grades. *(**WO-3.18 left § Ship 2 entirely on 2026-08-20** — see the note under that
table. The sentence is left standing because it is an argument about the day this table was written,
and because the conclusion it reaches only got stronger: § Ship 2 now holds nothing but its gate.)* So this table is written now for the same reason § Ship 2's was written the day
after Ship 1 closed, and one work order earlier: `next` is about to run out of rows again.

**The unit of urgency is different from Ship 2's, and it is not a deadline.** Ship 1 raced a fixed
date with students behind it; Ship 2 raced a date the owner set. **Ship 3 races the data.**
[WO-G3](gates.md#wo-g3--ship-3-gate-signals) opens only once 4–6 weeks of real grades and attendance
exist, and the term begins **Sep 2** — so the gate cannot run before ~Sep 30 no matter how fast the
building goes, and mid-October is the honest target. That inverts Ship 2's front-loading argument
into something simpler: **build in the setup fortnight because capacity is there, and let the boxes
that need a term of data close on their own schedule.**

| # | Work order | Size | G3 | Suggested |
|---|---|---|---|---|
| 1 | [WO-4.1](phase-4-signals.md#wo-41--signal-engine--thresholds) **Signal engine & thresholds** | M | ✔ | ✅ **2026-08-19** — all five Acceptance lines, the day this table was written. Booked for **Aug 20–21, before the term**, and landed ahead of it. Unblocks five work orders — nothing else in Phase 4 or 5 can start |
| 2 | [WO-4.2](phase-4-signals.md#wo-42--concern-signals) Concern signals | M | ✔ | ✅ **2026-08-20, four days early** — all six boxes and thirteen 👤 readings, the nine-rule read done by hand on a test install |
| 3 | [WO-4.4](phase-4-signals.md#wo-44--behavior--note-logging) Behavior & note logging | S | ✔ | ✅ **2026-08-24, three days early** — all five boxes closed and the nine 👤 readings green the same day; carries [WO-3.8](phase-3-gradebook.md#wo-38--accommodation-prompts-at-point-of-use)'s owed line, which is closed |
| 4 | [WO-4.3](phase-4-signals.md#wo-43--praise-signals) Praise signals | M | ✔ | 🔨 **2026-08-24, a week early** — four of five boxes closed and mutation-proved, and the 👤 sitting green 2026-08-25; **only its real-data box is left and cannot close before ~Sep 16** |
| 5 | [WO-4.5](phase-4-signals.md#wo-45--cooldown--the-quiet-middle) Cooldown & the quiet middle | M | ✔ | 🔨 **2026-08-27, the first day of the fortnight it was booked into** — four of five boxes closed and both central claims mutation-proved; **only its 📆 real-data box is left and cannot close before ~Sep 16**. Three of the four 👤 readings closed on the iPad 2026-08-28; the fourth — the quiet middle at real length — is held open on purpose and re-read in the term (`TESTING.md` § WO-4.5) |
| 6 | [WO-G3](gates.md#wo-g3--ship-3-gate-signals) **Ship 3 gate: signals** | S | — | ✅ **2026-09-30**, on the owner's ruling: both lists watched across the term and accurate, the defaults kept, and **nothing recorded on purpose**, so the runbook went unfilled. *(Unlocked the same morning, four weeks from the term's first day, to be worked from [`../runbooks/wo-g3-runbook.html`](../runbooks/wo-g3-runbook.html). Its gate still refuses until row 5 (WO-4.5) closes its 📆 line, which is the same reading as this gate's third box.)* *(This cell read "🔒 **GATED 2026-08-28** — **~Oct 16**, once four weeks of real data exist" until the lock came off. The date in it was never the gate's own, which said ~Sep 30. Marked when row 5 landed and left it the first `⬜` in the running order, so `next` was answering with a gate nobody can start.)* |

***The order is not the phase order, because two Acceptance lines carry dependencies their headers do
not.*** *WO-4.4's* `Depends on` *reads WO-1.7 and nothing else, so by header alone it is free to lead
— and its third box is* **"Behavior entries feed WO-4.2's behavior rule and the count matches,"**
*which WO-4.2 has to exist for. WO-4.2's sixth box is the other half:* **"The behavior rule is inert
until WO-4.4 exists, and says so rather than erroring."** *They were cut to land in that order on
purpose, and the table follows the boxes rather than the headers.* **A `Depends on` line is not the
whole dependency graph in this directory** *— that is the fourth time a real ordering constraint has
been found somewhere other than that field, and* `wo-gate.mjs` *reads only the field.*

***Rows 4 and 5 are rowed twice on purpose — built before the term, closed after it.*** *WO-4.3's
third box wants* **"Running the praise list two weeks apart on real data,"** *and WO-4.5's fourth
wants* **"Two consecutive weekly runs on real data."** *A fortnight of term, not a fortnight of
calendar, and the term starts Sep 2. **Rowing them by build date alone would have promised two ticks
in August that no amount of work could earn**, which is the failure the "do not tick what is written
but unverified" rule exists to catch — here, caught in the table instead of at the tick.*

**The capacity assumption is Sep 2 and it moved twice to get there.** § Ship 2's preamble says *"from
~Aug 24 the owner is teaching"*; WO-2.50 moved that to Aug 28 on 2026-08-18 and WO-2.52 moved it to
**Sep 2** on 2026-08-19. That sentence is left standing because it is an argument about how § Ship 2's
table was built and rewriting the premise under a finished table makes the table unreadable — **but
this one is built on Sep 2**, which is what buys rows 1–4 a setup fortnight at full capacity. Rows 5
and 6 are the ones worked in and out of a teaching week, which is why row 5 sits on a weekend and row
6 is a gate rather than a build.

*(**Row 5's date changed on 2026-08-27, and both paragraphs above are left standing because both were
true when they were written.** Row 5 said* **Sep 12–13, a weekend** *from the day this table was cut,
and the sentence directly above gives the reason. That was never a preference:* `WO-4.5` *carries*
`**Depends on** WO-4.2, WO-4.3`*, the tooling reads that field as* **must be ✅ DONE**, *and WO-4.3's
last box cannot close before ~Sep 16. The earliest a gate report would clear WO-4.5 was therefore
after the term had started — so* **row 5 was the one row here that could not obey the note two
paragraphs up**, *the one saying rows 4 and 5 are "built before the term, closed after it." Its date
was set by the tooling rather than by the work.*

[WO-1.28](phase-1-shell-store-roster.md#wo-128--a-dependency-waiting-on-the-calendar-blocks-work-that-is-ready-to-build)
*removed that on 2026-08-26. WO-4.3 is code-complete, its one open box wears 📆, and WO-4.5's gate
clears today — so row 5 moves into the setup fortnight where that note always said it belonged, and
its own real-data box moves with it, from ~Sep 23 to ~Sep 16.* **Read this before the Sep 12–13 date
is quoted from anywhere else:** *it is not a slipped row, it is a row that was waiting on a gate that
no longer exists.*

***Row 13 of § After Ship 3 was corrected in the same sitting, and the claim it lost is worth naming.***
*It read that WO-1.28* **"takes ten days off WO-G3."** *It does not.* [WO-G3](gates.md#wo-g3--ship-3-gate-signals)
*targets* **"October 2026, once 4–6 weeks of real data exist"** *— a floor of ~Sep 30 counting from
Sep 2. WO-4.5's box lands ~Sep 16 built now and ~Sep 23 built on the weekend, and* **both sit inside
that floor**, *so WO-4.5 was never the binding constraint on the gate and moving it takes nothing off
WO-G3 at all. What WO-1.28 buys is the paragraph above: an M of signal work moved out of a teaching
week.* **That is the better payoff and it is the one the row now claims** *— a tooling change credited
with a schedule saving it did not make is the same class of thing as a tracker count nothing
maintains.)*

**What Ship 3 does not carry.** Phases 5–8 and WO-G4 keep `**Ship** —`:
[WO-G2](gates.md#wo-g2--ship-2-gate-first-grades)'s ninth box owns that call and says to take it *at*
the gate, when what follows Ship 3 has stopped being hypothetical. **Nothing has been discharged early
after all** — WO-8.4 was moved out of `—` on 2026-08-19 and moved back the same day, so the box the gate
runs is the whole one. [WO-2.33](phase-2-attendance.md#wo-233--the-overdue-tone-is-silent-on-the-ipad-and-nobody-knows-why)
also stays at `—`, the owner's call on 2026-08-19, on the argument its own header makes: the overdue
alert has a working visual channel on hardware, so the tone is real work and not urgent work.

**Never cut WO-4.1.** It is the only thing in this table with no alternative route around it —
WO-4.2, WO-4.3, WO-4.5 and [WO-5.1](phase-5-outreach.md#wo-51--merge-field-resolver) all gate on it,
and so, through those, does every work order in Phases 5 and 6. Cutting anything else here descopes a
list; cutting this one descopes Phase 4, Phase 5, and the glance page.

---

## After Ship 3 — the sign-in and the paperwork

**Two rows, and they are not a ship.** Both carry `**Ship** —`: no gate work order depends on either,
which is what ship membership means in § Header fields. They are here because **a work order with no
row is a work order `next` cannot reach**, and that is the failure
[WO-1.24](phase-1-shell-store-roster.md#wo-124--the-ships-past-2-have-no-running-order) was written
about. Written 2026-08-20, when WO-3.18 came out of § Ship 2 and would otherwise have had nowhere to
land.

*(**"Two rows" is the count on the day this was written and the table now holds eight.** The heading
sentence is left standing because it is an argument about what this section is *for* — a landing
place for work no gate depends on — and that argument is unchanged by the count. **But the heading's
other word is now doing damage.** Two of the five rows did not wait for Ship 3 at all: row 9 has said
"startable now" since it was written, and row 11 was built on 2026-08-25, with Ship 3 still open.
**§ After Ship 3 sorts by ship membership, not by date** — every row here carries `**Ship** —`
because no gate depends on it, which is the only thing the section actually asserts. Read the
Suggested column for when, and never the heading.)*

*(**Row 11 was booked and built inside one day**, 2026-08-24 to 2026-08-25. A scheduling argument
sat here between those two commits and has been cut rather than kept: it reasoned at length about
which window WO-1.26 should take, against a tracker read that had WO-4.3 as `⬜ NOT STARTED` when it
was already built. **This directory keeps a superseded argument when it was once true, and this one
never was** — it was answered before it was written. What is worth carrying forward is only the
reading error: **`next` and a per-work-order gate report are a snapshot, and a parallel dispatch
moves the tracker under a long sitting.** Re-read the status immediately before scheduling against
it, never from a reading taken earlier in the same session.)*

| # | Work order | Size | G3 | Suggested |
|---|---|---|---|---|
| 50 | [WO-1.44](phase-1-shell-store-roster.md#wo-144--the-browser-harness-dies-at-check-518-and-766-checks-never-run) **The browser harness dies at check 518** | M | — | ✅ **2026-08-31** — **and the number is a label, not the position.** *This row led the table as* **Next** *until 2026-09-06, when a tidy-up read the head of the table against the tracker and found the two disagreeing: the row was `✅ DONE` on the day it was booked and its cell still said* **Next** *for six days.* `next` *was never fooled — it reads the* `**Status**` *field and answered* [WO-1.27](phase-1-shell-store-roster.md#wo-127--a-field-name-in-prose-is-read-as-a-field-and-only-half-the-parser-knows-the-rule) *(row 12) throughout — so the cost was to a person reading the table, which is the only reader this column has.* **The row stays at the head rather than moving to the foot**, *because the paragraph below is still the reason nobody may renumber it, and a finished row is the cheapest place to keep that argument.* Booked **2026-08-31**, owner-directed, out of WO-1.42's dispatch. It sits at the **head of this table** rather than at the foot because `next` walks document order — `runningOrder()` reads the row's place and never its `#`, which `tools/wo-gate.mjs:2378` says in as many words — and renumbering 12–49 to open a slot would break the prose cross-references that name rows by number ("behind row 20", "Pairs with row 15"). So the label continues the sequence and the position carries the priority. **Why it led:** `verify-shell.mjs` throws out of the run partway through and **766 of its 1,284 checks have not executed since at least 2026-08-30**, with no summary line printed to say so. **That is exposure to the next app change and not to Wednesday's deploy** — no app file has moved since the last full green run, so the build that meets students is the build that passed 1,284/1,284; the row said go-live at first and the Why now carries the correction. Not 🚩: 🚩 is a claim about a surface a teacher touches, and this is the instrument, not the app. **Read the working order before the Traps** — the row is written crash-first and is meant to be worked snow-day-confirm-first, because that one failure asks whether a teacher is told which periods a snow day touches, and it is the only part of this with a consequence she meets in week one. The crash containment is second and is the fallback if the diagnosis runs long |
| 7 | [WO-8.12](phase-8-packaging.md#wo-812--the-privacy-policy-and-the-ferpa-document) **The privacy policy and the FERPA document** | M | — | ✅ **2026-08-21** — **all seven boxes**, including the 👤. *(This cell read "six of seven boxes; line 1 waits on the push and the deploy" until 2026-08-28. It was stale on the day it was written: line 1 was ticked in the same sitting, against `verify-deploy.mjs` at `16 checks · 16 passed · 0 failed` on the live origin. **A row that says a work order is waiting invites somebody to go and pay a debt that does not exist** — it cost exactly that here, one session later.)* |
| 8 | [WO-7.1](phase-7-sync.md#wo-71--auth) **Auth — the GIS token flow** | M | — | ✅ **2026-08-24** — built, green, and closed the same day. The sitting happened: consent screen read, a real token left to lapse for its hour, iPad confirmed clear. **Row 9 is unblocked** |
| 80 | [WO-8.15](phase-8-packaging.md#wo-815--the-homepage-google-is-given-is-an-empty-gradebook) The homepage Google is given is an empty gradebook | S | — | **Before row 9, and ✅ 2026-09-25.** Booked and built **2026-09-25** out of a fresh-eyes read of row 9's runbooks: the form's Homepage field pointed at the app, which a reviewer opening it cold sees as *No classes yet.* with no description and no visible privacy link. `about.html` is at the root and green at the desk; **Deployed at `8b188bf`, `verify-deploy.mjs` green at `/about`, and read cold by the owner on the iPad and the laptop the same day.** Row 9 depended on it, and its gate report no longer names it |
| 82 | [WO-7.4](phase-7-sync.md#wo-74--the-deployed-app-has-no-sign-in-for-googles-reviewer-to-find) The deployed app has no sign-in for Google's reviewer to find | S | — | **Before row 9, which depends on it.** Booked **2026-09-25**, owner-directed, after row 80 closed: `hostAllowsSignIn()` shut the Drive section on the live domain, so the app the form names never used the scope it asks for. WO-7.3's flag deliverable, split off and moved ahead of the submission. Then row 9 |
| 83 | [WO-7.5](phase-7-sync.md#wo-75--the-header-says-how-fresh-this-devices-sync-is) The header says how fresh this device's sync is | M | — | **Before row 9, owner-directed.** Booked **2026-09-26** out of *"what about making the sync across devices more clean?"*: a header button, drawn only on a device that opted in, reading freshness rather than connection, and the tap that reconnects on the iPad inside the gesture. **All five of its questions ruled by the owner the same day**, four of them the amber questions on [`design/mockups/sync-button.html`](../../design/mockups/sync-button.html). Ahead of row 9 because the demo video films the sync flow, and filming it before this lands films a flow that is about to change |
| 84 | [WO-7.6](phase-7-sync.md#wo-76--the-privacy-documents-say-google-loads-only-on-the-connect-tap-and-since-wo-75-it-also-loads-at-launch) The privacy documents say Google loads only on the Connect tap | S | — | **Before the push that deploys row 83, owner-directed.** Booked **2026-09-26** out of WO-7.5's verdict: ruling 5 made an opted-in device load Google's library at every launch, and `privacy.html`, `docs/FERPA.md` and four notes still say it loads only on the Connect tap. Words only, never the behaviour. Row 83's 👤 lines need the deployed app, so this lands first and they ship together. Then row 9 *(**Overdue by construction, not by neglect**: row 83's own 👤 lines could only be read on the deployed app, so it was pushed before this landed, 2026-09-26. The live `/privacy` has been wrong since that push, and this is the next row to run.)* |
| 85 | [WO-7.7](phase-7-sync.md#wo-77--a-sync-that-downloads-leaves-the-screen-showing-the-document-it-replaced) A sync that downloads leaves the screen showing the document it replaced | S | — | **Before row 9, owner-reported.** Booked **2026-09-26** from the owner's iPad reading of row 83: a sync that pulls the newer copy down changes the data but not the open screen, because no screen subscribes to the store and `src/shell.js` has a comment saying they do. WO-7.2's defect, made easy to hit by row 83's header button. Before the demo video films a sync. Then row 9 |
| 86 | [WO-7.8](phase-7-sync.md#wo-78--the-stale-by-day-check-cannot-tell-a-calendar-day-from-24-hours-after-1512) The stale-by-day check cannot tell a calendar day from 24 hours after 15:12 | XS | — | **After row 85, owner-directed.** Booked **2026-09-26** from WO-7.5's verifier: both stale checks in `tools/verify/sync-button.mjs` pass under a 24-hour rule after mid-afternoon, so ruling 4 is only guarded for part of the day. Harness only: pin a fixed clock and plant syncs at 23:30 and 00:30 |
| 88 | [WO-8.17](phase-8-packaging.md#wo-817--an-open-app-only-looks-for-an-update-when-it-loads-a-page) An open app only looks for an update when it loads a page | S | — | ✅ **2026-09-26** — all four boxes; the 👤 read by the owner on the iPad and the laptop against the v135 deploy, after the first attempt found the iPad stuck and booked row 90. **After row 87, owner-directed.** Booked **2026-09-26** from WO-7.7's hardware reading: v132 went live and neither device moved on its own, because nothing calls `registration.update()` and a browser looks only when a page loads. Checks on return to the screen and shows a notice outside About. **Both rulings taken the same day**: offer the reload, never take it; a banner under the header, hidden in presentation mode. Nothing is open |
| 90 | [WO-8.18](phase-8-packaging.md#wo-818--a-stuck-update-serves-the-old-copy-for-ever) A stuck update serves the old copy for ever | S | — | ✅ **2026-09-26** — all four boxes; the 👤 read by the owner at v136, one copy. Neither v135 nor v136 installed on the iPad until the Google sign-in pop-up was blocked, which is row 91. **Before row 88's 👤 reading, owner-reported.** Booked **2026-09-26** during that reading: after the v134 deploy the iPad's About named two copies (v132 and v134) through four force-quits, and it is the second time. `sw.js` deletes old caches only in `activate`, and both lookups use an unscoped `caches.match`, so a surviving old cache answers every launch. Row 88's device check cannot be read on a device in this state. Nothing is open |
| 91 | [WO-7.10](phase-7-sync.md#wo-710--the-silent-sign-in-renewal-opens-a-window-and-on-the-ipad-it-blocks-updates-and-taps) The silent sign-in renewal opens a window, and on the iPad it blocks updates and taps | S | — | **Next, owner-reported, and before row 9.** Booked **2026-09-26** during row 90's device reading: on the iPad a Google window opened at every launch, About stopped answering taps, and neither v135 nor v136 arrived until the owner blocked the pop-up. Both devices show the *blocked the Google sign-in window* red line while connected and syncing. WO-7.5's launch renewal is not silent: Google's token client always opens a window. **The owner ruled option A the same day**: drop the launch renewal, keep the opt-in, sign in only on a tap. Before row 9 because the demo video films the sync flow. Nothing is open |
| 89 | [WO-5.16](phase-5-outreach.md#wo-516--a-restore-closes-the-outreach-draft-twice) A restore closes the outreach draft twice | XS | — | 🎒 `src/shell.js` — **Nothing blocks it.** Ten minutes inside any sitting that already has `src/shell.js` open. Booked **2026-09-26** from WO-7.7's verdict: `afterRestore()` calls `resetOutreach()` twice, both from WO-5.3's landing. Harmless, and WO-7.7's download repaint inherits it |
| 93 | [WO-7.11](phase-7-sync.md#wo-711--after-a-reload-sync-cannot-be-switched-off-without-signing-in-first) After a reload, sync cannot be switched off without signing in first | S | — | **After row 92, owner-directed.** Booked **2026-09-26** from WO-7.10's verdict: every launch now starts with no token, Disconnect is drawn only while signed in, and Disconnect is the only thing that clears the opt-in — so switching sync off means signing in first, and offline it cannot be done at all. The switch-off control is drawn whenever the device is opted in and makes no request of Google. Its deploy is the one that can read WO-7.10's last box |
| 98 | [WO-7.13](phase-7-sync.md#wo-713--a-sign-in-that-lapses-with-about-open-leaves-the-panel-saying-connected) A sign-in that lapses with About open leaves the panel saying Connected | S | — | **Next, then row 94 (WO-7.12), then row 87 (WO-7.9), owner-directed 2026-09-27.** Booked **2026-09-27** from WO-7.12's verdict. A `signed-out` `syncNow()` repaints only the sync half of the Drive panel and never calls `refreshAuthChrome()`, so with About open across a lapse, a Sync tap leaves no Connect button under *"Connected to Google Drive"*, and a comment in `src/drive-sync.js` says the reverse. No data at risk. It sits ahead of row 94 because steadying that check first would make it steadily green on a stale paint. `src/` and a 👤 on the laptop; route to Claude, as it is the OAuth code |
| 94 | [WO-7.12](phase-7-sync.md#wo-712--the-lapsed-sign-in-check-reads-connect-before-the-panel-has-settled) The lapsed-sign-in check reads Connect before the panel has settled | XS | — | **Next, now row 98 (WO-7.13) has closed. The order from here is 94 → 99 → 87 → 92 → 97, owner-directed 2026-09-27, and this row goes first because rows 99 and 87 both add checks to the Drive harness it steadies. Re-cut 2026-09-27**, owner-directed, after its first dispatch stopped on its own *"if it is the app"* branch, with the verdict *stopped correctly, not closeable* and no code landed. What is left is the harness half: a named wait before drive-sign-in's foot `disconnect()`, the false comment there, and the twenty runs. *(This cell read "**Next, now row 95 (WO-1.55) has closed, and before row 87 (WO-7.9), owner-directed 2026-09-27**" until the re-cut:)* booked as a 🎒 the same morning and taken off it when it failed on the next whole-harness run too, and because WO-7.9 builds on the Drive checks it steadies. Booked **2026-09-27** from WO-7.11's verdict: the check at ~906 read Connect hidden in 2 of 14 runs, once on unmodified `HEAD`, and again in the 05:49 run. **Worse since**: in WO-1.56's eight whole-harness runs the same day it failed in five (three of the implementer's four, two of the verifier's four), including that session's baseline on unmodified `HEAD`. Harness only; the suspected cause is `verify/drive-sign-in.mjs`'s last Connect tap settling after the seeded token. Nothing in `src/` moves |
| 99 | [WO-7.14](phase-7-sync.md#wo-714--a-sign-in-google-has-refused-still-reads-as-signed-in-and-every-sync-tap-refuses-again) A sign-in Google has refused still reads as signed in, and every sync tap refuses again | S | — | ✅ **2026-09-27** — all five boxes; the 👤 read by the owner at v141 on the deployed origin, where the second tap opened Google's sign-in. The first tap drew no failure, which became row 100 (WO-7.15). *(This cell read "**After row 94 (WO-7.12) and before row 87 (WO-7.9), owner-directed 2026-09-27**" until it closed.)* It is the one stuck state on this list, it is small, and WO-7.9 builds on the sign-in code it corrects. Booked the same day from WO-7.13's verdict, first at the foot after row 97. On a `401`, `src/drive-sync.js` settles `signed-out` but `src/auth.js` keeps the session, because `signedIn` reads only the clock. About then says *Connected* beside "Tap Connect Google Drive above", and the header button retries the refused token on every tap until the hour runs out. Reached when access is revoked (myaccount, password change, Workspace admin), not on a lapse. No data at risk: a `401` wrote nothing. `src/`, a harness check and a 👤 on the laptop. Route to Claude, since it is the OAuth code |
| 100 | [WO-7.15](phase-7-sync.md#wo-715--a-sync-google-refused-leaves-the-header-button-looking-like-one-that-worked) A sync Google refused leaves the header button looking like one that worked | S | — | **After row 99 (WO-7.14) and before row 87 (WO-7.9)**, placed there when booked **2026-09-27** from WO-7.14's 👤 reading. The owner asked for the booking and did not choose a slot, so move it if it belongs elsewhere. After a `401` the header button falls through to its freshness reading, the look of a sync that worked; only the announcement and the label say otherwise. No data at risk, but a teacher who taps once believes the year reached Drive. `src/sync-button.js`, a harness check and a 👤 on the laptop. Route to Claude, since it is the sync chrome WO-7.14 just changed |
| 103 | [WO-7.16](phase-7-sync.md#wo-716--the-privacy-documents-say-google-loads-only-on-connect-and-since-wo-79-a-fresh-device-has-a-second-door) The privacy documents say Google loads only on Connect, and since WO-7.9 a fresh device has a second door | S | — | **Next, and before the push that deploys row 87 (WO-7.9), owner-directed 2026-09-28.** Booked the same day from WO-7.9's verdict. WO-7.9 is committed (`665b18c`) and held back from `main`'s remote because *Open from Google Drive* loads Google's library on a device where Connect was never tapped, and `privacy.html` and `docs/FERPA.md` say that fetches nothing. Words only, never the behaviour; the two land together and ship in one push with row 87, whose 👤 lines need the deployed app. WO-7.6 is the precedent. Must also land before WO-3.18 submits. Placed ahead of row 102 by the booking session, not the owner, so move it if it belongs elsewhere |
| 102 | [WO-2.56](phase-2-attendance.md#wo-256--the-strip-above-the-attendance-grid-moves-under-the-pointer) The strip above the attendance grid moves under the pointer | M | — | **Next, ahead of row 87 (WO-7.9), placed there when booked 2026-09-28** on the booking session's recommendation, which the owner accepted without naming a slot, so move it if it belongs elsewhere. The marking screen is used every period, and three things on it jump under the pointer: the unconfirmed note appears on the first tap, the paging band appears above the state line on the first `◀ Earlier` and duplicates `Today`, and the pager's buttons sit at opposite edges. One work order because one set of measurements proves all three. Rulings taken at booking are in the work order, including one that narrows WO-2.52's band precedence. `src/`, `index.html`, a new harness fence at three sizes, rewrites of existing band checks, and a 👤 on the iPad. Route to Claude |
| 101 | [WO-2.55](phase-2-attendance.md#wo-255--a-tardy-caught-late-has-no-way-to-say-when-it-happened) A tardy caught late has no way to say when it happened | S | — | **After row 102 (WO-2.56), owner-directed 2026-09-28**, moved up from the foot the same day so it follows the other attendance-screen row while that code is fresh. *(This cell read "**At the foot, booked 2026-09-28**, owner-directed, with no slot chosen, so move it if it belongs elsewhere" until the move.)* `at` is stamped only by the tap and only on today's column, and nothing can change it afterwards, so a tardy caught late carries the wrong time and a past-day tardy carries none. A time field for `T` and `D` in the history dialog, beside the note. Three rulings taken at booking: no dialog on the tap, no flag for a typed time, and a `D` that closed a hall pass keeps its time read-only. `src/`, harness checks and a 👤 on the iPad. Kept apart from the attendance-screen layout fixes booked the same day, because this is new behaviour and they are not |
| 87 | [WO-7.9](phase-7-sync.md#wo-79--a-fresh-device-cannot-open-the-year-it-already-has-in-google-drive) A fresh device cannot open the year it already has in Google Drive | M | — | **After row 99 (WO-7.14), owner-directed 2026-09-27**, and after row 85, which it depends on. Booked **2026-09-26** after the owner connected a fresh laptop and found no way in: sync matches only its own `docId`, and first run makes a new one. The owner ruled that first run offers Drive **or** a backup. **Ruling 1 taken the same day (leave the backup-then-Connect conflict). Ruling 2 the same day: variant B of [`design/mockups/first-run.html`](../../design/mockups/first-run.html), the doors inside the empty state. Nothing is open.** Whether it goes ahead of row 9 is the owner's call: the demo video films a sync between two devices that are already set up, so it does not need this |
| 92 | [WO-5.17](phase-5-outreach.md#wo-517--no-check-opens-a-draft-and-then-restores) No check opens a draft and then restores | XS | — | **After row 87 (WO-7.9), owner-directed 2026-09-27.** It had been placed after row 91, which closed 2026-09-26, and nothing scheduled it after that. Booked **2026-09-26** from WO-5.16's verdict: nothing in the harness opens an outreach draft and then restores or downloads, so deleting `afterRestore()`'s one `resetOutreach()` call stays green at 1538/1538. Harness only: two checks, one through `restoreFromText()` and one through a sync that downloads, each mutation-proved against that deletion. Nothing in `src/` moves |
| 97 | [WO-1.57](phase-1-shell-store-roster.md#wo-157--a-section-that-throws-hands-the-next-one-whatever-emulation-it-had-changed) A section that throws hands the next one whatever emulation it had changed | S | — | **After row 92 (WO-5.17), owner-directed 2026-09-27.** Booked the same day from WO-1.56's verdict and first placed after row 87. WO-1.56's audit found 21 of the other 38 touch-setting sections leave emulation changed across a throw, and `recoverPage()`'s reload resets none of it. The fix is one restore in the recovery path to the state the failed section started with, not 21 `finally` blocks. No live symptom unless a section throws. Harness only; nothing in `src/` moves |
| 95 | [WO-1.55](phase-1-shell-store-roster.md#wo-155--the-date-field-checks-type-into-a-field-that-takes-no-keystrokes) The date-field checks type into a field that takes no keystrokes | S | — | ✅ **2026-09-27** — all four boxes. The cause was Edge 154 ignoring keys typed into a date input under touch emulation, not the app; the checks now type on a fine pointer, a canary check separates a browser failure from an app one, and the harness reads 1550/1550. *(This cell read "**Next, then row 94 (WO-7.12), then row 87 (WO-7.9)** — owner-directed 2026-09-27, and scheduled rather than 🎒" until it closed:)* because it holds the whole harness red: every run since the evening of 2026-09-26 fails the same three `date-zero-key` checks, unmodified `HEAD` included, so every verifier has to diff against a baseline. Booked **2026-09-27** from WO-7.11's verdict. The owner typed `10032026` on the laptop the same day and it read Oct 3 — so harness, not app, as far as a reading can say. The clock theory is out (a 05:49 run failed the same). Nothing in `src/` should move |
| 96 | [WO-1.56](phase-1-shell-store-roster.md#wo-156--a-date-field-section-that-throws-leaves-the-rest-of-the-run-on-a-fine-pointer) A date-field section that throws leaves the rest of the run on a fine pointer | XS | — | ✅ **2026-09-27** — all four boxes. A `try/finally` now spans the touch-off to the touch-on, mutation-proved by a temporary probe in the next section; harness 1550/1550. The audit in `TESTING.md` § WO-1.56 found 21 of the other 38 touch-setting files diverge across a throw and proposes `recoverPage()` restoring emulation instead of more `finally` blocks — the owner's to book. *(This cell read "**After row 87 (WO-7.9)**, placed there when booked on **2026-09-27** from WO-1.55's verdict. The owner asked for the booking and did not choose a slot, so move it if it belongs elsewhere" until it closed:)* `date-zero-key.mjs` turns touch emulation off to type and back on at its foot, with no `finally` between them. A throw between the two leaves every later section on a fine pointer, because `recoverPage()` reloads the page and a reload does not reset emulation. No live symptom yet. Harness only; nothing in `src/` moves |
| 128 | [WO-3.45](phase-3-gradebook.md#wo-345--a-class-tab-on-the-assignment-list-or-the-score-grid-drops-you-on-attendance) A class tab on the assignment list or the score grid drops you on Attendance | S | — | **Next, owner-directed 2026-10-04**, placed ahead of row 9. Booked the same day from the owner's own use: the calendar and the concern list keep their screen when a header tab switches class, and Assignments and Scores fall back to Attendance. The owner reversed `selectClass()`'s ruling for those two screens. Student detail still goes to Attendance, and a card tap and a reload still land on Attendance. Headless, plus one 👤; bumps `CACHE` |
| 132 | [WO-3.49](phase-3-gradebook.md#wo-349--the-copy-dialog-is-one-line-per-class-and-the-due-date-picks-each-copys-term) The copy dialog is one line per class, and the due date picks each copy's term | M | — | ✅ **2026-10-06** — all ten Acceptance lines, verifier PASS, the 👤 read by the owner on v168 on the iPad and the laptop; untouched lines also follow the source's category, accepted as built. **Placed next, owner-directed 2026-10-06, ahead of row 9.** Booked out of WO-3.48's 👤 reading, drawn first in `design/mockups/copy-classes.html`, every question ruled the same day. **Before Quarter 2 starts on 2026-11-01**: v167 defaults every copy into another class's first term, so from Q2 on copies land in Quarter 1 unless changed by hand. One line per class in a wider panel, no term control, an assigned date per class, and the source as an editable first line. `src/`, harness checks, a 👤 on the iPad; bumps `CACHE` |
| 135 | [WO-3.51](phase-3-gradebook.md#wo-351--no-check-presses-the-copy-dialogs-source-line-clears) No check presses the copy dialog's source-line Clears | XS | — | **Ahead of row 133, owner-directed 2026-10-06**, booked the same day out of a reading of WO-3.49's Clears. The source line's two Clears are measured but never pressed, so clearing a source date, untouched lines following it, and Cancel undoing it are all untested. WO-3.50's sixth ruling changes what is behind that path, so the fence goes first. Harness only; nothing in `src/` moves |
| 133 | [WO-3.50](phase-3-gradebook.md#wo-350--the-due-date-picks-an-assignments-term-in-the-editor-too) The due date picks an assignment's term in the editor too | M | — | **After row 132, which it depends on.** Booked 2026-10-06 with it, owner-directed: the SIS files work by due date and names no term. **Six rulings, approved by the owner 2026-10-06 with the third amended**: create files under today's term, a due-date move happens on close and never per keystroke, a blank due date takes the assigned date at close, a warning when a move carries scores, no migration, and the copy dialog's source following suit. `src/`, harness checks, a 👤 on the iPad; bumps `CACHE` |
| 9 | [WO-3.18](phase-3-gradebook.md#wo-318--verification-submitted-) Verification submitted 🔒 | S | — | **Startable, and ⬜ rather than 🔒 since 2026-09-12.** Row 20 landed **2026-09-07**, which is the condition this work order's own lock note named — `src/drive-sync.js` carries the document both ways, so the scope is in use and the demo video has a file transfer to film. *(Read "**Gate-clear and not startable — behind row 20**" from 2026-08-28, and "**Startable now**" before that. The `🔒` outlived its condition by five days and was found by [WO-1.31](phase-1-shell-store-roster.md#wo-131--a--gated-work-order-that-never-says-what-it-is-gated-on)'s new check rather than by anyone reading this cell — which is that work order's whole argument, arriving live between its booking and its build.)* **Not an hour to fold into a teaching week**: a shoot, a console trip and a form, with the shot list in [`plans/runbooks/wo-3-18-video-runbook.html`](../runbooks/wo-3-18-video-runbook.html) |
| 10 | [WO-1.38](phase-1-shell-store-roster.md#wo-138--the-verifier-is-spawned-on-the-far-side-of-the-implementers-spend) The verifier is spawned on the far side of the implementer's spend | S | — | **Takes the slot WO-8.13 vacated on 2026-08-29** — placed here 2026-08-30 rather than at the foot, because a row whose whole value is *it protects every dispatch after it* is worth nothing dispatched last, and **position is not a fence** (row 36). Booked **2026-08-30** out of a transcript audit of all 124 dispatches: **ten carry a session-limit death and every one died at a handoff**, six of them at the implementer/verifier seam. The orchestrator is 15.3% of a dispatch's spend and 22% of its deaths — it is not dying of its own consumption. Makes the verifier's cold start **planned rather than imposed**, which the quota has done ten times and which WO-5.2 and WO-5.4 both proved survivable. **The deliverable is a third claim state**: a row whose implementer returned and whose verifier is owed reads today as an abandoned claim, and `--release` on it would orphan a finished tree. Owner's call the same day that the rule is **uniform, not size-gated** — see row 46 for why size predicts nothing **The discipline does not wait for the row**: taking the verifier as a second session and reading the window before `--start` can start on the very next dispatch, so this hardens a habit rather than gating one |
| 11 | [WO-1.26](phase-1-shell-store-roster.md#wo-126--verify-shellmjs-is-32000-lines-and-most-runs-never-see-it-green) verify-shell.mjs is 32,000 lines | L | — | ✅ **2026-08-25** — booked and built inside one day. `verify-shell.mjs` 32,218 → **738 lines**, the checks in `tools/verify/` one file per surface, check count and exit code unchanged |
| 12 | [WO-1.27](phase-1-shell-store-roster.md#wo-127--a-field-name-in-prose-is-read-as-a-field-and-only-half-the-parser-knows-the-rule) A field name in prose is read as a field | M | — | **Whenever the tracker is quiet.** Nothing depends on it and the tree is clean today — it is the plant that stops the next italic note doing it again |
| 13 | [WO-1.28](phase-1-shell-store-roster.md#wo-128--a-dependency-waiting-on-the-calendar-blocks-work-that-is-ready-to-build) A calendar-bound dependency blocks buildable work | M | — | ✅ **2026-08-26** — all nine Acceptance lines, including the 👤. Built **ahead of WO-4.5, which it unblocked.** The only row here on anything's critical path: it pulls WO-4.5's own real-data box from ~Sep 23 to ~Sep 16, and what it actually buys is **capacity rather than schedule** — an M of signal work moves off a teaching-week weekend into the last days of full capacity. *(Corrected 2026-08-27: this row read "and takes ten days off WO-G3" and that does not hold — see the note under § Ship 3's table.)* |
| 14 | [WO-1.29](phase-1-shell-store-roster.md#wo-129--the-owes-field-on-wo-43-names-no-work-order-and-nothing-notices) An Owes field that names no work order passes its own check | S | — | **Whenever the tracker is quiet, and it pairs with row 12** — same field, same file, one sitting. Nothing depends on it and the only live instance is WO-4.3's, which it removes |
| 15 | [WO-1.30](phase-1-shell-store-roster.md#wo-130--a-depends-on-that-names-no-work-order-clears-its-own-gate) A Depends on that names no work order clears its own gate | M | — | **Whenever the tracker is quiet, and it is the third of the four tracker rows** — 12, 14, 15, 16. Its live instance is row 32, left standing on purpose so the fix has something real to fail against. **Read its table before writing a line:** the obvious fix refuses forty-one work orders that are correct today, twenty-one of which use `—` to mean "no dependencies" — re-measured 2026-09-07 against 169 work orders, up from thirty and fourteen against 143 |
| 16 | [WO-1.31](phase-1-shell-store-roster.md#wo-131--a--gated-work-order-that-never-says-what-it-is-gated-on) A 🔒 GATED work order that never says what it is gated on | S | — | **Pairs with row 15 — same file, same neighbourhood, one sitting.** A plant rather than a repair: all four gated work orders name their gate today, and the one that did not — WO-7.2 — cost seventeen days and was found by a human reading an unrelated runbook |
| 57 | [WO-1.51](phase-1-shell-store-roster.md#wo-151--the-word-boundary-that-keeps-nothing-a-sentinel-is-asserted-nowhere) The word boundary that keeps `nothing` a sentinel is asserted nowhere | S | — | 🎒 `tools/wo-gate.mjs` — **Nothing blocks it, and it is the fourth row of this neighbourhood** — 12, 14, 15, 16 and now this. An hour to fold into whichever sitting opens that file next; row 16 is the obvious one. Booked **2026-09-08** out of WO-1.30's verification, which raised it and declined to widen that row with it. **The row it fences is WO-1.30's own sentinel arm:** dropping the `\b` from `/^nothing\b/i` leaves `--self-check` green at 39 of 39, measured the same day, and under that mutant `nothingburger` parses as *no dependencies* — WO-1.30's defect arriving through the arm built to make WO-1.30 safe. **The drift is permissive and therefore silent**, where its two neighbouring mutations go red at 5 of 39 and 2 of 39 |
| 58 | [WO-1.52](phase-1-shell-store-roster.md#wo-152--a-planning-document-can-contradict-the-tracker-and-nothing-looks) A planning document can contradict the tracker and nothing looks | S | — | ✅ **2026-09-24** — all five Acceptance lines, no 👤 and no 📆, on the **second** verifier pass. `wo-sweep.mjs` § 26 reads the status claims in the planning documents it names by path — `IGNORE_DIRS` and `--audit` untouched — checks each against the tracker, and reports a contradiction in a live voice as a `REVIEW`; a `class="was"` passage, a dated sentence or a named dated document is excused. **The first pass failed**: a full stop in a dependency strip's description cell stood between the id and its state, so `plans/runbooks/wo-3-18-runbook.html` yielded no claims and two stale strips went unread, and the "at least one claim" check counted all documents together. One correction round added a cell reader and made the count per document. **It paid for itself on its first run** — four stale strips in `plans/runbooks/wo-3-18-runbook.html` and `plans/runbooks/wo-7-1-runbook.html`, WO-7.1 and WO-8.12 still drawn unfinished — repaired in the commit after the tick. One line of the new cell reader (`tools/wo-sweep.mjs:3298`) survives its mutation, because no document exercises it |
| 79 | [WO-1.54](phase-1-shell-store-roster.md#wo-154--the-line-that-keeps-two-strips-apart-is-proved-by-nothing) The line that keeps two strips apart is proved by nothing | XS | — | 🎒 `tools/wo-sweep.mjs` — **Nothing blocks it.** An hour, whenever § 26 or the sweep is open for something else. Booked **2026-09-24** out of WO-1.52's verdict: the cell reader's "an id cell ends the search" line survives its own deletion, because no document § 26 reads puts two ids in one strip. Proved on a scratch file through `--claims-in`, never by planting the shape in a planning document |
| 17 | [WO-5.1](phase-5-outreach.md#wo-51--merge-field-resolver) **Merge-field resolver** | M | — | ✅ **2026-08-28** — booked and built the same day, all six Acceptance lines closed. *By construction* turned out to mean a **whitelist**: `src/merge-fields.js` holds the sixteen documented names and matches a token against them by exact string, with no path expression anywhere in it, so a support field added to the data model next year is refused on the day it is added. **Rows 21–23 are unblocked** |
| 18 | [WO-6.5](phase-6-calendar-glance.md#wo-65--a-tapped-day-opens-on-that-day) A tapped day opens on that day | S | — | ✅ **2026-09-23** — all six Acceptance lines, including the 👤, which the owner read on hardware in both orientations the same day. The date reaches the register as an argument (`resetRegistry(date)`), is held only in view state, and the register draws once on that day, with no flash of today. *(This cell carried 🎒 until it landed; it rode along with nothing in the end and was dispatched on its own.)* |
| 19 | [WO-2.33](phase-2-attendance.md#wo-233--the-overdue-tone-is-silent-on-the-ipad-and-nobody-knows-why) The overdue tone is silent on the iPad | M | — | ✅ **2026-09-30** — all four boxes, both 👤 on the owner's re-run of the August sitting from `plans/runbooks/wo-2-33-runbook.html`: neither the interruption failure nor the erratic spell came back, on iPadOS 26.6 and v147. Decision: the tone comes back as it is, trialled on the teaching iPad first; the default is row 106. WO-2.31's `**Owes**` pointer is discharged |
| 106 | [WO-2.57](phase-2-attendance.md#wo-257--the-overdue-tone-comes-back-on-by-default-after-a-classroom-trial) The overdue tone comes back on by default after a classroom trial | S | WO-2.64, WO-2.65 | **After the owner's trial, booked 2026-09-30 out of row 19.** Was `🔒 GATED` on two weeks of real periods with the speaker on — the trial passed 2026-11-04, and the lock came off 2026-11-05 once WO-2.64 built the low pulse. Then one default in `src/prefs.js`, its prose, the harness check that asserts the default, and a fixture that sets the sound explicitly |
| 20 | [WO-7.2](phase-7-sync.md#wo-72--document-transfer--conflicts) **Document transfer & conflicts** | L | — | **After Sep 2.** `⬜` since 2026-08-28, when a `🔒` that named no gate came off — see its own note. **Row 9 cannot be filmed until this exists**, and row 26 needs both. An L with six Acceptance lines, several wanting two real devices: it is the wrong shape for the five days before a class starts, and nothing dates it sooner — Phase 7 has no deadline and Google's queue does not start until row 9 is submitted either way |
| 21 | [WO-5.2](phase-5-outreach.md#wo-52--templates) **Templates** | M | — | ✅ **2026-08-28** — all four Acceptance lines closed, no 👤 and no 📆. The three `Open` lines were answered by the owner before dispatch and are recorded in place: a **fourth header icon** opening a full view, a **permanent** block strip, and **eight starters that ship filled in and are never auto-loaded**. **One reading was waived and stays open** — the palette under a phone keyboard, which no headless run can close. **Row 22 is unblocked** |
| 22 | [WO-5.3](phase-5-outreach.md#wo-53--send-flow) **Send flow** | M | — | ✅ **2026-08-29** — **all seven Acceptance lines**, the last two closed by the owner on hardware: a draft opening in the default mail client on desktop and on iPad, and a copy landing in a sent folder. Both end outside the app, and the harness closes everything up to that edge — the `mailto:` URL is read off the handoff link and the body decoded back out of it matches the box character for character. `mailto:` only, as the architecture table requires. **Row 23 landed the same day.** *(This cell read "🔨 **2026-08-28** — five of seven Acceptance lines closed and both open ones are 👤" until 2026-08-30. Row 7's defect again, in its more expensive direction: it named as owed two readings the owner had already taken, and a row that says a work order is waiting invites somebody to go and pay a debt that does not exist.)* |
| 23 | [WO-5.4](phase-5-outreach.md#wo-54--contact-log--history) Contact log & history | S | — | **✅ DONE 2026-08-29**, all five Acceptance lines, no 👤 and no 📆. *The reason to build it was that nothing wrote a `contact` entry and two readers already read one — `src/log.js`'s cooldown and the quiet middle's "nor contacted all term" — so on Sep 2 the cooldown could not fire and WO-4.5's own 📆 fortnight would have measured a rule with no input. **That is now closed**: the handoff appends, and suppression is proved to follow from it off a student who trips two rules.* The stale line in `src/merge-fields.js`'s header went with it. **Read its note in `TESTING.md` before trusting the row**: the dispatch was killed by a session limit mid-mutation-proof and left a live `ruleId: ''` aimed straight at the second line — the cooldown dead in silence, every screen looking exactly as it does when it works. Found by `grep -rn MUTATION`, reverted, and the check that carries that line was red at the moment of death and green after |
| 59 | [WO-6.7](phase-6-calendar-glance.md#wo-67--the-glance-pages-stack-its-readers-and-the-quiet-day) The glance page's stack, its readers, and the quiet day | M | — | **First of three, and placed above row 24 rather than at the foot because it is row 24's first third.** Cut out of WO-6.4 on **2026-09-15**, owner-directed, for the window and not the work: one L is roughly a whole five-hour window on WO-1.39's figures, and a pause inside a dispatch cannot protect against the limit that kills the turn the pause needs — so the seams are work orders, at the stops the pipeline already has. Builds the stack, one reader per source in `src/glance.js`, and the quiet panel; rows 60 and 24 draw panels over its arrays. **Reads WO-4.5's post-cooldown hits as a count only**, which is the one thing here that touches the caution row 24 used to carry, and that caution expires ~Sep 16 either way. One `Open` line — the "not yet" sentence on the quiet panel — is the owner's before dispatch |
| 60 | [WO-6.8](phase-6-calendar-glance.md#wo-68--today-and-this-week-waiting-to-be-graded-and-closing-in) Today and this week, Waiting to be graded, and Closing in | M | — | **The day row 59 lands.** The three panels whose sources a live term has already confirmed — calendar items, the ungraded count, lead-time deadlines — none of which draws a signal. Carries WO-6.1's `**Owes**` pointer, moved with the grades-due box at the cut. Two `Open` lines for the owner before dispatch: whether a grades-due date also appears under *Today and this week* (proposed: no, deadlines live under *Closing in*), and panel 2's free-text titles staying up under a projector, recorded as a known edge rather than fixed |
| 24 | [WO-6.4](phase-6-calendar-glance.md#wo-64--the-glance-page) The glance page | M | — | **After rows 59 and 60, and not before ~Sep 16 — which is now one panel's wait rather than the page's.** *(This cell read "**Not before ~Sep 16, though its gates clear today** … the glance page draws Phase 4's signals, and drawing them before a real term has confirmed they fire correctly is building on a promise" until 2026-09-15, when the row was cut in three along exactly that line and dropped **L → M**.)* What is left here is panel 4 — the one that draws Phase 4 — and the lines about the page as a whole: the five-section walk, the two 👤 readings, the `supports` line, and a new line for the panel shutting under a projector, which the 2026-09-15 redraw found the page had never been asked about. It still depends on WO-4.5, whose open box is 📆 — the mark reports it code-complete and the tool lets it through, and that is still the mark working as designed and not a recommendation. One `Open` line — how many rows before `and N more ›` (proposed: four) — was the owner's number before dispatch, **answered four at dispatch, 2026-09-16** |
| 61 | [WO-4.6](phase-4-signals.md#wo-46--a-rule-that-cannot-fire-yet-is-a-different-sentence-from-a-rule-that-is-not-built) A rule that cannot fire *yet* | S | — | **After row 24, and the dependency is an argument rather than a build.** Booked 2026-09-15 out of WO-6.7's verdict. `inertRules()` answers *not built* and has answered `[]` since WO-4.4; nothing answers *not enough term yet*, so a teacher reading a thin concern column in week one cannot tell the two apart — WO-4.2's own confusion arriving from the calendar's side. **WO-6.7 declined the sentence and was right to**: the screen was never the missing piece, the engine answer was, and this row books it where the rules live. It changes no screen by construction, so it does not depend on row 24 to build — it is placed after it because *which surface wears this, if any* is a room argument best made with the glance page in front of you. A candidate for 🎒 if a `src/signals.js` sitting comes up first; the mark is the owner's |
| 62 | [WO-6.9](phase-6-calendar-glance.md#wo-69--the-review-count-opens-a-page-that-shows-the-review) The review count opens a page that shows the review | S | — | **After row 60, and nothing waits on it.** Booked 2026-09-16 out of WO-6.8's verdict. *1 review coming up* opens the calendar on this month, and `leadWindowOf()`'s window can end in the next, so a review early next month is counted on the glance page and missing from the page the tap opens. Nothing is disclosed and nothing is lost; the tap lands one page short. One `Open` line, where the tap lands, is the owner's before dispatch, and the Traps line refuses the option that puts a review's date on the button |
| 25 | [WO-8.4](phase-8-packaging.md#wo-84--print-stylesheets) Print stylesheets | S | — | **Read the code before dispatching.** Its premise may already be satisfied — `wo-sweep.mjs` § "no print-gate attribute is also a delegated click hook" already finds four registered gates each with an `@media print` block behind it. This work order cost a commit and a correction once before for exactly that reason |
| 26 | [WO-7.3](phase-7-sync.md#wo-73--verification-complete) Verification complete | S | — | **Google's queue, then one function.** Depends on rows 9 and 20. Its code half is a single edit to `hostAllowsSignIn()`, paired with the console origins — already registered, so this side is the one behind |
| 27 | [WO-8.1](phase-8-packaging.md#wo-81--testingmd-complete-and-passing) `TESTING.md` complete and passing | M | — | **After Phase 7.** Reported gates-clear until 2026-08-28 on a `**Depends on**` field holding prose and no id — see its own note. Now gated on row 26, which is where it always belonged |
| 28 | [WO-8.2](phase-8-packaging.md#wo-82--demo-build) Demo build | M | — | After row 27 |
| 29 | [WO-8.3](phase-8-packaging.md#wo-83--accessibility-pass) Accessibility pass | M | — | After row 28 |
| 30 | [WO-8.5](phase-8-packaging.md#wo-85--readme-ferpa-and-known-limitations) README, FERPA, and known limitations | S | — | After row 27. Dropped M → S when [WO-8.12](phase-8-packaging.md#wo-812--the-privacy-policy-and-the-ferpa-document) took the FERPA half; what is left is the README, which **quotes** `LICENSE.md`'s copyright line rather than composing its own |
| 81 | [WO-8.16](phase-8-packaging.md#wo-816--a-first-time-visitor-meets-the-front-page-not-an-empty-gradebook) A first-time visitor meets the front page, not an empty gradebook | M | — | **After row 80, and before row 31, which now depends on it.** Booked **2026-09-25** beside row 80: that row fixes the URL Google is given, and this one fixes the bare domain a colleague is given. **A front door, not a gate** — the ruling it starts from, argued in its own Why. **Ruled 2026-10-04**, the owner — six rulings under its own heading, including the probe and the harness flag; nothing open before dispatch |
| 31 | [WO-8.6](phase-8-packaging.md#wo-86--onboarding) Onboarding | M | — | After row 30 |
| 32 | [WO-G4](gates.md#wo-g4--the-100-call) **The 1.0.0 call** | S | — | The end of the road. Depends on everything above it — **though not in a way `wo-gate.mjs` can read**, which is row 15's live instance |
| 33 | [WO-1.32](phase-1-shell-store-roster.md#wo-132--the-sweep-proves-the-name-and-not-the-shape) The sweep proves the name and not the shape | S | — | ✅ **2026-08-28** — all six boxes, no 👤 and no 📆, built the same day it was booked. § 20 carries a **fifth claim**: no dynamic property read in `src/merge-fields.js`. WO-5.1's own mutation, pasted back in, turns it red at the line; `eval(`, `new Function(` and `Reflect.get(` each do the same. **Row 34 did not ride along** — it is a different file (`tools/verify/merge-fields.mjs`) and this work order's Out of scope forbade touching it |
| 34 | [WO-1.33](phase-1-shell-store-roster.md#wo-133--the-second-fixture-student-fires-no-rules) The second fixture student fires no rules | S | — | ✅ **2026-08-28** — all five boxes, no 👤 and no 📆, built the same day it was booked. Three checks inside the existing § *the merge-field resolver (WO-5.1)*: the second student gains sentences of his own, the first student's sixteen-field draft is byte-identical either side of that, and neither his sentences nor his surname reaches it — searched over the whole resolved draft, not just `{{signals.list}}`. Cutting the `studentId` filter turns **four** red. **This row's own title is wrong and it keeps it:** he fired two praise rules all along (`no-missing`, `attendance-window`), so the instrument was never vacuous — it could not *name* what it proved, which is what the three new checks do |
| 35 | [WO-1.34](phase-1-shell-store-roster.md#wo-134--claim-5-reads-member-position-and-three-spellings-walk-around-it) Claim 5 reads member position | S | — | ✅ **2026-08-28** — all six boxes, no 👤 and no 📆, booked and built the same day, and **closed one correction round later by its own verifier**. § 20 claim 5 now reads the stripped source *whole*: the member class gained `?.`, `}` and any run of whitespace including newlines, the key may straddle a newline of its own, a fourth family catches a computed key, and a match offset is mapped back to a line so the fault still cites `src/merge-fields.js:<line>`. **Five spellings closed, not the three it was booked for** — the verifier planted `root[` ⏎ `name]` and `{ ...root }[name]` against the first fix and both passed green, because the gap in *front* of the bracket had been widened and the key class had not. **The lasting half is a sentence**: the header now enumerates the spellings the check covers and names one it cannot see (`Object.entries(root).find(([k]) => k === name)[1]`), because a universal with an exception hung off the end is the same claim with a footnote — which is exactly what the last two spellings walked through |
| 36 | [WO-1.35](phase-1-shell-store-roster.md#wo-135--a-ride-along-row-rises-to-the-top-when-the-rows-above-it-clear) A ride-along row rises to the top | M | — | ✅ **2026-08-28** — all seven Acceptance lines, no 👤 and no 📆, and **its own verifier booked row 37** on the keying its fixtures cannot tell apart. Built **before the next time `next` was trusted without reading the row it names.** Row 10 — re-placed to row 42 on 2026-08-29 — argues at length that it is last on purpose and must not lead; **its only fence is its position in this table**, and on 2026-08-28 rows 7, 8 and 9 cleared and it led anyway — silently, with nothing in the report saying the row it named had spent a paragraph asking not to be. **A fifth ordering constraint found outside the header fields, and the first that is not a dependency**: nothing blocks WO-8.13 and it blocks nothing, so no reading of `Depends on` would ever have caught it. Gives the `Suggested` column's *"rides along"* a parseable half, and makes `--audit` say when the shelf above a ride-along has emptied |
| 37 | [WO-1.36](phase-1-shell-store-roster.md#wo-136--two-fixtures-in-one-table-cannot-prove-a-per-section-shelf) Two fixtures in one table cannot prove a per-section shelf | S | — | 🎒 `tools/wo-gate.mjs` — **Rides along with the next sitting in the gate tool.** Booked by WO-1.35's verifier, which proved by mutation that collapsing `openAbove` to one global bucket leaves `--self-check` at 27 of 27: both 🎒 fixture rows sit adjacent in the **same** table, so the per-section keying the comment claims has no plant behind it. **No live symptom to work from, and less of one since 2026-08-29** — WO-8.13 was the first `⬜` in its section *and* in the document, so both readings agreed by printing the same NOTE; re-placing it to row 42 leaves no 🎒 row first anywhere, so they now agree by printing nothing. Neither state tells the two keyings apart. Rule the keying first; the two disagree about a sentence `--audit` already prints **It gained a second instance on 2026-08-30**, folded in rather than given a row: `applyRelease()`'s missing-result-file arm at `tools/wo-gate.mjs:1137` is the same shape — two behaviours behind one check, no fixture separating them — reported by WO-1.38's verifier and asked for by this work order's fifth Acceptance line |
| 38 | [WO-5.6](phase-5-outreach.md#wo-56--a-draft-survives-a-change-of-mind) **A draft survives a change of mind** | S | — | ✅ **2026-08-29** — all five boxes, no 👤 and no 📆, built the same day it was booked. **The first of the four the owner's 2026-08-29 sitting produced, and the one that stopped the app throwing away something a teacher typed.** The test is a **comparison against what the resolver produced**, not a keystroke flag, so a character typed and removed again rebuilds in silence and a rewritten subject over an untouched body still asks. The three doors are now `set…`/`apply…` pairs — nothing moves until she says so, and *cancel* is the absence of a call rather than an undo. **No stylesheet was opened**: every control in the panel is one `src/shell.css` already owns. **Row 41 extends it rather than re-deciding it** |
| 39 | [WO-5.5](phase-5-outreach.md#wo-55--the-two-sentences-the-flow-does-not-say) The two sentences the flow does not say | S | — | ✅ **2026-08-29** — all four Acceptance lines, no 👤 and no 📆. Two places the app knows something the teacher does not: a starter template is inert until saved and nothing says so, and a blocked draft says *"cannot be sent"* without saying what to do about it. Copy and one shared heading — the strip belongs to two screens over one `src/shell.css` section, so it changes in one place. **Its own verifier booked row 43** rather than closing it inside this row: making the block-strip head conditional left the surviving arm asserted nowhere |
| 40 | [WO-5.7](phase-5-outreach.md#wo-57--copy-the-draft-to-the-clipboard) Copy the draft to the clipboard | S | — | The second honest door out of a draft, for a teacher whose real mail is webmail and whose `mailto:` default opens nothing she uses. **Not a workaround for a missing scope** — the architecture table forbids the scope, and this costs no permission at all. Sending mail from the app itself is a v2.0 question the owner named as one |
| 68 | [WO-5.11](phase-5-outreach.md#wo-511--a-web-mail-handler-takes-the-pwa-window-with-it) A web mail handler takes the PWA window with it | XS | — | **Straight after row 40, and scheduled rather than 🎒** — the owner's call, 2026-09-12, because it is the thing hit every time a draft is sent from the laptop. `#outreachOpen` has no `target`, so with Gmail registered as Chrome's `mailto:` handler the installed PWA navigates to Gmail's bare compose page and loses the app. One attribute, `target="_blank" rel="noopener"`; an OS handler ignores it. **The iPad reading decides it** — Safari has left blank tabs behind for `_blank` on a `mailto:` before, and if it does here the attribute comes out. Nothing here detects the handler or explains a settings page. **🚫 STRUCK 2026-09-12, the same evening, and it was the laptop that decided it**: the iPad passed both ways, and on the laptop `_blank` opened a tab that sat blank on the `mailto:` URL and never reached the Gmail handler — installed app and plain Chrome tab alike. The attribute came out; the header note and an inverted harness check stay, so the next hand reaching for `_blank` gets a red line naming the reading. **WO-5.12 is the answer**, booked the same night: stop using the scheme for webmail at all. *(**Labelled `40a` until 2026-09-20**, and renumbered with row 67 for the same reason — `runningOrder()` never matched it. **Here it cost nothing and that is luck, not safety**: a 🚫 STRUCK row falls through `next()`'s loop unread anyway, so the broken label and the correct one produce identical output today. It is fixed because the* pattern *is what bites — `41a` one row below was the same keystroke and did real damage — and because a struck row that is ever un-struck would go invisible on the day it mattered.)* |
| 64 | [WO-5.13](phase-5-outreach.md#wo-513--every-template-whatever-the-recipient) Every template, whatever the recipient | S | — | ✅ **2026-09-20** — both Acceptance lines, no 👤 and no 📆, landed the day it was cut and before row 41, as required. *(Marked here 2026-09-20 during WO-5.8's maintenance: the phase file had read ✅ since the landing while this cell still read as booked, which is a table saying a done row's prerequisite is not.)* **After row 38, and it must land before row 41.** Cut out of WO-5.8 on 2026-09-20 with the reversal it carried: WO-5.3's seventh Acceptance line — proved and mutation-tested — filters templates on tone AND audience, and this drops the audience half. The tone half stays. **It is independent of multi-select and the ordering is not a preference** — a filter that needs one audience cannot survive a draft that has no single one, so reversing it after the picker exists means building the picker against a rule already known to be wrong. It amends four documents in place: WO-5.2's first Acceptance line, WO-5.3's seventh, both `TESTING.md` twins and `docs/data-model.md`. Four call sites, all in `src/outreach-view.js`; `templatesFor()` keeps its signature |
| 65 | [WO-5.14](phase-5-outreach.md#wo-514--the-compose-doors-take-a-list-and-which-header-the-others-ride-in) The compose doors take a list, and which header the others ride in | M | — | ✅ **2026-09-20** — all three Acceptance lines, no 👤 and no 📆, landed the day it was cut and before row 41, which consumed its Cc ruling without re-opening it. *(Marked here 2026-09-20 during WO-5.8's maintenance, for the reason given on row 64.)* **After row 38, before row 41, and independent of row 64 — either order.** Cut out of WO-5.8 on 2026-09-20, carrying **the argument that row said it owed**: which header the non-primary recipients ride in — To, Cc or Bcc — a disclosure question, not a formatting one. It is made here so the picker consumes a settled ruling instead of making one at the point in a build where the budget is thinnest. `encodeAddress()` is written for exactly one address and all three doors share it; a comma-joined list comes back with `%2C` between addresses, which is not the RFC 6068 grammar. **It lands invisibly** — the model passes one-element lists — so the multi-address behaviour is proved on hand-built drafts, which is clean because § 24 already forbids `src/outreach.js` a store import. **Names WO-5.3 and not WO-5.12 on purpose**: WO-5.12 built two of the three doors and is 🔨 on an Outlook reading the owner has no account for, and a dependency that cannot be discharged is a row that never starts |
| 41 | [WO-5.8](phase-5-outreach.md#wo-58--several-recipients-and-one-of-them-is-primary) **Several recipients, and one of them is primary** | M | — | ✅ **2026-09-20** — all five Acceptance lines, no 👤 and no 📆, built and verified the same day the cut that made it an M was written. Its one open judgment went the other way from WO-5.3's: an addressless recipient is **genuinely unchoosable**, and the standing check at `tools/verify/outreach.mjs:873` was rewritten rather than re-asserted. **After rows 64 and 65.** The picker itself: several recipients at once, exactly one primary, the primary being who merge fields resolve against and who the message is addressed to. `recipientKey` is one string today and every consumer downstream assumes one. **Cut in four on 2026-09-20 — this row keeps its id, this slot and the picker**, which is what keeps row 42's 🎒 shelf resolving, since that cell names row 41 as the sitting that opens `index.html`. *(This cell read "**After row 38, and it reverses a verified Acceptance line.** WO-5.3's seventh — proved and mutation-tested — filters templates on tone AND audience; this drops the audience half, because a message to both guardians and the counselor has no single audience. The tone half stays. Whoever builds it amends that line in place. It also owes an argument nobody has made yet: which header the non-primary recipients ride in is a disclosure question, not a formatting one" until 2026-09-20, when the reversal went to row 64 and the owed argument to row 65.)* One trap the Acceptance line hides: an addressless recipient is **choosable and then blocked** today, not unchoosable, and the harness clicks that chip to assert the block. *(**Answered on the landing, 2026-09-20: unchoosable.** That sentence is the state this row inherited, not the state it left — the chip is refused at the door on a `aria-disabled` live button, the `kind: 'recipient'` reason did not go vacuous, and a new check reaches it through a student with nobody addressable.)* |
| 67 | [WO-5.12](phase-5-outreach.md#wo-512--a-webmail-door-that-is-not-a-mailto) A webmail door that is not a `mailto:` | S | — | **After row 41, booked 2026-09-12 the night WO-5.11 was struck, and it is the answer to what struck it.** `mailto:` cannot reach a teacher whose mail is Gmail in a tab — the same-window link takes the app and a `_blank` one reaches nothing — so this stops using the scheme for webmail: an https compose URL for Gmail or Outlook on the web behind a per-device preference, `mailto:` still the default, the iPad unchanged. **It revisits `privacy.html` and `docs/FERPA.md` before any code is written** — the shared data-flow statement says the draft goes to *your own mail app*, and with this built it goes into the URL of a Google page; WO-8.12 is a dependency for that reason. The 👤 line that decides it is the one WO-5.11 could not close. *(**This row was labelled `41a` from its booking on 2026-09-12 until 2026-09-20, and for those eight days `next` could not see it at all.** `runningOrder()` matches `/^\|\s*(\d+)\s*\|\s*\[(WO-[\dG][\w.]*)\]/` — `41a` is not `\d+`, so the row was skipped before its id was ever read, and `next()` does `if (!wo) continue;` without a word. **That is the WO-1.24 failure this directory exists to prevent**, and it cost exactly what that one cost: WO-5.12 has been 🔨 with one open 👤 line since 2026-09-14, `next` names every 🔨 row it steps over as* part-built work, pick it up where it stopped*, and it has never once named this one. Found on 2026-09-20 while cutting WO-5.8, by a check that listed the rows the regex matches and noticed which id was missing. **The label is `67` because the number is a label and never a position** — `41a` was someone reaching for a positional one, which is the exact reading § "the running order" warns against three times; the row has not moved, and the cell above still names row 41 correctly.)* |
| 42 | [WO-8.13](phase-8-packaging.md#wo-813--the-about-modal-names-two-documents-and-not-the-licence) The About modal names two documents and not the licence | S | — | 🎒 `index.html` — **Nothing blocks it.** An hour, whenever `index.html` is open for something else. **Re-placed here from row 10 on 2026-08-29**, the owner’s call, after `--audit` reported its shelf had emptied — it was written to sit at the foot and thirty-one rows landed above it without moving it. **Row 41 is the shelf it is waiting for**: WO-5.8 opens `index.html` for the recipient picker |
| 66 | [WO-5.15](phase-5-outreach.md#wo-515--one-contact-several-audiences) One contact, several audiences | S | — | **After row 41, which is the only row here that could not be started before it.** Cut out of WO-5.8 on 2026-09-20 and **the one of the four that was not on its Deliverables list** — `writeContact({ audience })` records a scalar enum, pinned in `docs/data-model.md` and read by three: the history chip, `lastContactAbout()` (the cooldown), and signals-view's *"You wrote to their guardian about this on Sep 6"*. A draft to two guardians **and** the counselor has no single value for it. **WO-5.8 lands writing `audienceOf(primary)`, which is incomplete rather than false** — the message is addressed to the primary — so this is a real row and not a defect left open. `src/log.js` has no updater and no delete, so whatever is decided is decided on the write and no entry already in a teacher's document is ever rewritten. **Found by reading the row, not by building it**, which is the argument for cutting an L as its own sitting: a cut is also an audit |
| 43 | [WO-1.37](phase-1-shell-store-roster.md#wo-137--the-strips-other-head-is-asserted-nowhere-and-no-fixture-can-reach-it) The strip's other head is asserted nowhere | S | — | Booked **2026-08-29** by WO-5.5's own verifier, which found it and declined to close it inside the row that made it. WO-5.5 made the send flow's block-strip head conditional — correctly, since three of the four things that block a draft are not merge fields — and `grep -rn "cannot be sent" tools/verify/` returns **nothing**: the surviving arm at `src/outreach-view.js:504` is asserted nowhere, and every blocked draft the fixture builds carries a field, so the harness cannot express the failure. An edit making the head unconditional stays green at 1265 while telling a teacher whose only fault is a missing address that her draft has an undefined field. **WO-1.33's defect a third time** — an instrument whose fixtures agree with each other |
| 44 | [WO-5.9](phase-5-outreach.md#wo-59--the-hitless-draft-is-written-but-never-driven) The hitless draft is written but never driven | S | — | ✅ **2026-08-30** — all four Acceptance lines, no 👤 and no 📆, and **it rode along exactly as booked**: one sitting inside `tools/verify/contact-log.mjs`, two checks, one more student, and no app code at all. `recordHandoff()`’s false branch is driven for the first time — a draft for a student **no rule has fired for**, opened through the student record’s door because there is no card for her — and the record it writes is handed straight back to `lastContactAbout()`, which is the loop `cooldown-quiet.mjs` structurally cannot close. **The fixture takes a THIRD student rather than Ben**, the choice the Traps line left open: Ben’s empty history is what a projected one is compared against character for character, so a contact written for him reddens that check for a reason that looks unrelated. Both regressions proved by real runs and reverted by hand — dropping the guard reddens **both** new checks while the anchor keeps its `href` (the mail app opens and nothing is logged), and inventing `'manual'` is caught by the READER conjunct rather than by the string comparison |
| 45 | [WO-1.39](phase-1-shell-store-roster.md#wo-139--the-window-is-spent-by-measure-and-read-by-feel) The window is spent by measure and read by feel | M | — | *(**This row was numbered 46 from 2026-08-30 until later that day**, and the gap it left is the only one in this table that never held a row. Its sitting booked two rows and appended one: WO-1.38 filled the vacancy at row 10 that WO-8.13 left when it moved to 42, so the count owed the foot was 44 + 1 and 44 + 2 was written. **Renumbering it cost nothing, which is why it was done here and is refused elsewhere** — no prose in this file cites row 45 or 46, and this is the last row, so nothing below it moved. Read the WO-1.37 note above before assuming that generalises: a splice above an occupied row costs every reference that names a number, and `runningOrder()` ignores the digits either way.)* After WO-1.38. `--start` asks whether the gates are clear and nothing asks whether there is a **window** to fit the dispatch in. **The `Size` column is not a capacity estimate**: S ran 6.8–13.3M weighted units and M ran 7.2–15.7M, overlapping almost entirely, and the priciest S outran five of six Ms — so a budget rule that fires on the big ones fires on the wrong ones. The data is already on disk at a **two-second lag** in the transcripts `wo-cost.mjs` reads. **Advisory, never refusing**, on row 36's precedent that only a person can pick. Three traps carry it: a project-scoped read under-reads (16 project dirs, 3 active in 24h), an account swap over-reads with nothing on disk recording it, and a `0.0M` meaning *no data* must not look like one meaning *fresh window* |
| 46 | [WO-1.40](phase-1-shell-store-roster.md#wo-140--the-file-a-human-types-is-outside-every-fence) The file a human types is outside every fence | S | — | ✅ **2026-08-30** — booked that morning by WO-1.38's verifier as a thing nobody had claimed, and built the same day; it was the fifth of the tracker rows — 12, 14, 15, 16, 46. WO-1.38 changed the pipeline in **six** files and wrote five: `.claude/commands/wo.md` went on telling its caller to relay an Acceptance list from the one stop that now deliberately returns none, and the only material for satisfying it is the implementer's self-claims — **the WO-3.5 defect one level above the orchestrator, in the file with no agent between it and a human**. *The prose was corrected the same day, directly; this row was the fence, not the repair.* **`.claude/commands/` was named nowhere in this system** — no work order, no `--audit`, and `.claude` sits in `wo-sweep.mjs`'s `IGNORE_DIRS`, which is right for app code and was not a reason for no check at all. **§ "The pipeline's own files" above names it now**, and § 21 reaches both halves of the pair by path rather than by widening that walk. **Its second trap is what the section became:** the two files are *supposed* to differ, so what is wanted is contradiction rather than symmetry, and `REVIEW` is the honest state |
| 47 | [WO-1.41](phase-1-shell-store-roster.md#wo-141--the-two-files-that-must-never-drift-apart-are-held-together-by-nothing) The two files that must never drift apart are held together by nothing | M | — | ✅ **2026-08-30** — booked alongside row 46 that morning and built the same day; it was the sixth of the tracker rows — 12, 14, 15, 16, 46, 47. It was **deliberately booked before row 46 was built**: `CLAUDE.md` stated *“a rule changed here is changed there in the same sitting”* in bold and **nothing enforced it** — a grep over `tools/*.mjs` found two mentions of `AGENTS.md`, neither a check. It was row 46's defect on a surface an order of magnitude larger: 207 lines against 627, with the shared rules deliberately worded differently in each. **It depended on row 46 rather than duplicating it** — these two files sit at the repository root and the sweep already walked them, so the half that carried over was the comparison, and booking this first is what made row 46 build one that takes a pair; the change here is **+88 lines and every one of them inside `DRIFT_PAIRS`**, with the comparison engine below byte-untouched. **Its fourth trap became the shape of the thing:** the set of shared rules cannot be inferred from prose, so the four claims are hand-written at `tools/wo-sweep.mjs:2418-2505`, and that list is **the fourth thing that has to be kept in step** — after `CLAUDE.md`, `AGENTS.md` and the map row in § “The pipeline's own files” above. **What it cannot see is itself:** the two sentences this work order made false — `AGENTS.md`'s *“nothing enforces that sentence yet”* and `CLAUDE.md`'s *“not yet a watched pair”* — are structurally invisible to the fence it built, one an italic parenthetical the engine skips and the other in the **reference** half, which is searched for anchors and never scanned for contradiction |
| 48 | [WO-1.42](phase-1-shell-store-roster.md#wo-142--the-sweeps-own-check-count-is-maintained-by-hand) The sweep's own check count is maintained by hand | S | — | **Whenever the tracker is quiet, and it is the seventh of the tracker rows** — 12, 14, 15, 16, 46, 47, 48. Booked **2026-08-30** on WO-1.40's verifier's proposal. `tools/README.md` records how many checks `wo-sweep.mjs` runs and **a person types that number**; WO-1.40's verification found it reading **33 against a tool that ran 34**, already stale before that work order touched it. **This is not cosmetic** — a stale count in `tools/README.md` is the tell that betrayed the dead dispatches on WO-3.26 and WO-4.4, and `plans/dispatch-retro.md` calls it the cheapest single thing to look at; a tell that drifts on its own has quietly stopped reporting while the recovery procedure still points at it. It is § 11's census turned on the sweep itself. **Read its first trap before writing a line:** assert against `results.length` at runtime and never a second hard-coded number, or the check is one more hand-maintained figure policing a hand-maintained figure |
| 49 | [WO-1.43](phase-1-shell-store-roster.md#wo-143--a-broken-excuse-reads-as-a-contradiction-and-a-vanished-claim-reads-as-green) A broken excuse reads as a contradiction, and a vanished claim reads as green | S | — | ✅ **2026-09-23** — all five Acceptance lines, no 👤 and no 📆, and **taken on its own rather than riding with row 48**, which is still ⬜; it was the eighth of the tracker rows — 12, 14, 15, 16, 46, 47, 48, 49. § 21 now names a lost `confinedTo` region on the REVIEW branch as well as the green one, and prints occurrences **per claim** (`#1 7, #2 0, #3 5, #4 5` where it used to print `17`) while a zero stays green, as its first trap required. Matching and excuse logic are unchanged; the one new line in the loop is the counter. **The count paid for itself on its first run:** pair 1's claim #1 (*relay the report in full*) has **0** occurrences in `.claude/commands/wo.md`, so it currently checks nothing — green by this row's rules, and whether to re-point or retire it is the owner's call, not yet made. Its verifier named two uncovered cases: two regions lost at once, and the `'none'` label, which nothing can reach today |
| 51 | [WO-1.45](phase-1-shell-store-roster.md#wo-145--a-green-run-cannot-say-whether-the-containment-is-still-there) A green run cannot say whether the containment is still there | S | — | 🎒 WO-1.43 — **an hour to fold into whichever sitting opens `wo-sweep.mjs` next**, and row 49 is the one already booked to it. Booked **2026-08-31**, owner-directed, on WO-1.44's verifier's first proposal. Nothing blocks it; WO-1.44 ✅ is its only dependency. **It carries no date constraint** — it edits `wo-sweep.mjs`, the grep half, and cannot affect a harness run, so unlike row 52 it could be taken before Sep 2 without trading anything. **Why it exists:** restore the bare `for (const s of BROWSER_SECTIONS)` loop and the harness prints `1284 · 1284 · 0 · 0` with a green sweep — **a green run is what a healthy harness and an uncontained one both produce**, and today the only proof is a hand-planted mutation. Third instance of the WO-1.40/WO-1.42 shape in four days. **Read its first trap before writing a line:** a grep for `runSection(` is a tripwire and not a proof, and the failure mode of this row is shipping the weak version described as the strong one |
| 52 | [WO-1.46](phase-1-shell-store-roster.md#wo-146--four-fixtures-still-guess-a-date-and-one-of-them-is-the-twin-of-the-one-that-broke) Four fixtures still guess a date | S | — | **Not before 2026-09-02**, owner-directed — and the constraint is the point of the row's placement rather than a note on it. It edits four fixture files inside `tools/verify/`, the surface WO-1.44 just stabilised on five green weekdays, and re-opening that two days before the app meets students trades a real risk for one that has already been downgraded. Booked **2026-08-31** on WO-1.44's verifier's second proposal. **Why it exists:** WO-1.44 derived its date instead of guessing it and closed **two sites of six**; `register-opens-on-term.mjs:75`, `term-edges-marking.mjs`, `term-ended.mjs` and `today-goes-to-term.mjs` still guess, were green on all five weekdays driven, and **none is immune by construction** — which is the evidence that failed on 2026-08-30. **Why it can wait:** before WO-1.44 a collision killed the run and hid 766 checks; it now reddens its own section and lets the rest finish, so this **fails safely**. **Read its second paragraph before scheduling it:** one of the four is a twin — `nodeWeekdayAhead(9)`, the same construct on the same offset — and three are cousins planting term edges, so four sites are not four equal jobs |
| 63 | [WO-1.53](phase-1-shell-store-roster.md#wo-153--the-residue-meets-the-registers-earlier-page-for-a-week-every-september) The residue meets the register's earlier page for a week every September | S | — | **Pairs with row 52 — same directory, same collision, one sitting — and not the same fix.** Booked **2026-09-17** out of WO-6.9's verdict, the first row here booked from a verifier's *real-clock* run rather than its shifted one: same tree, `--today=2026-09-16` green at 1411, the real clock red at 1396 · 1391 · 5. **Why it exists:** `attendance-passes.mjs:2172` asserts the register's earlier page is empty before measuring across it, and from **2026-09-17 through 2026-09-23** that page holds the `2026-09-09` record `classes-terms.mjs:705` plants on purpose, and on the 24th the residue is the dropped edge and one check goes red on its own — eight days, driven both ends with `--today` the day it was booked. Not a site row 52's helper fits — that helper walks *forward* to a date the fixture is free to pick, and the earlier page is whatever the app draws. **Why it can wait, and why not long:** it fails safely, its own section and fifteen named losses, so nothing about the Sep 2 build changes — but **every real-clock `verify-shell` between the 17th and the 24th is red**, `--today` outside the window is the pre-deploy check until it lands, and after the 24th only the flag can show it. Read its Traps before choosing a side: two of its three shapes are wrong, and the edge on the 24th fails quietly enough to be left unfixed |
| 53 | [WO-1.49](phase-1-shell-store-roster.md#wo-149--a-comment-counts-three-document-level-listeners-and-there-are-twelve) A comment counts three document-level listeners and there are twelve | S | — | 🎒 `src/shell.js` — **an hour to fold into whichever sitting opens `src/shell.js` next**, and **[WO-1.48](phase-1-shell-store-roster.md#wo-148--a-date-field-cannot-tell-mid-typing-from-cleared-and-the-app-infers-it-anyway) is the shelf it is waiting for** — it opens all five date fields and the census paragraph this row is about sits directly above them. **That shelf is named by ID and not by a row number, and the reason this cell first gave for that was false when it was written** — it said WO-1.47 and WO-1.48 *"have no row in any running-order table"* and that `next` "has never been able to reach either", when **the very commit that added this row added theirs**: rows 54 and 55, `2c51015`, 2026-09-06. Repaired 2026-09-06. Naming the shelf by ID stands anyway, for row 50's reason rather than this one — **a row's `#` is a label and never its position**, so a shelf named "row 55" would go stale the next time anything is inserted above it. Nothing blocks it. Booked **2026-09-06**, owner-directed, on WO-1.47's implementer's own proposal — it found the defect mid-correction-round, declined to widen a work order that had just failed for a stale comment, and said it would rather the count were booked than smuggled. **Why it exists:** the delegation preamble says *"Three other document-level listeners live further down"* and there are **eleven** below the `click` it excludes — twelve `document.addEventListener` calls in the file. **It was already wrong before WO-1.47** (`beforeinput`, `change`, `focusin` and the three drag listeners all postdate the sentence) and WO-1.47's `focusout` made it one worse, with nothing in the repository noticing across any of them — the WO-1.40/WO-1.42/WO-1.45 shape for the fourth time, a hand-typed number in prose that nothing checks. **Read its ruling before writing a line:** the answer is not "type 11" — take the number out and close the class, or repair it *and* fence it at runtime against the file the way WO-1.42's is against `results.length`. **Writing a fresh number and stopping is this row's own defect re-armed with a later expiry date** |
| 54 | [WO-1.47](phase-1-shell-store-roster.md#wo-147--a-zero-typed-into-a-date-field-clears-the-date-and-takes-the-field-with-it) A zero typed into a date field clears the date and takes the field with it | S | — | ✅ **2026-09-06** — built and verified 2026-09-03, the 👤 iPad line closed 2026-09-06. **Booked and dispatched by ID on 2026-09-03 with no row here**, which is why this one is being written three days late: `next` could not reach it, and nothing reported that. Typing `0` as the first digit of a date fired `change` on Chromium's empty read, and `assignmentDateCommitted()`'s unconditional `wrap.replaceWith(dateField(...))` **threw away the element under the caret** — focus to `BODY`, every later digit nowhere, and an assignment left with no due date at all, silently. The rebuild moved from `change` to `focusout` at all five sites, where it cannot take a caret by construction. **It is a guard and not the repair**, and what it gives up is named rather than hidden — row 55 is the repair. **It failed verification on its first pass**, on its own line 4: four census entries in `src/shell.js` still said the rebuild ran on `change`, and the stated check missed them because it grepped **function names** while those comments name only the **event**. The correction round replaced it with a grep on the event across a `-B3 -A3` window and proved it against the pre-repair tree — 29 hits, each read. **Read that before writing a comment-accuracy check anywhere:** the check that fails is the one aimed at the wrong token |
| 55 | [WO-1.48](phase-1-shell-store-roster.md#wo-148--a-date-field-cannot-tell-mid-typing-from-cleared-and-the-app-infers-it-anyway) A date field cannot tell mid-typing from cleared, and the app infers it anyway | M | — | **After a teaching week, and deliberately at the foot** — it is the real repair for row 54's defect and it is still not a thing to cut into one. New design across five surfaces, a control this app has never had, and it wants a real iPad rather than a harness. Booked **2026-09-03** alongside row 54 and likewise with no row here until 2026-09-06. Depends on WO-1.47 ✅. **Why it exists:** the guard stops the app eating the field a teacher is typing into; it does not remove the reason it could — a native date input reports `''` for both *mid-typing* and *deliberately emptied* and hands the page nothing to tell them apart, so every repair that keeps inferring *she cleared it* from an empty value is arguing with the ambiguity instead of removing it. An explicit **Clear** hangs the reset off a button where there is no caret, and the `focusout` rebuild comes back out. **It has a measured before-picture rather than an assumed one:** the case row 54 knowingly gave up was read on hardware 2026-09-06 and written down as failing in `TESTING.md` § WO-1.47 — cleared a due date holding September 4, stayed in the field, tapped September 4 again, field stayed empty. **There is nothing to lift:** Roll Call! has the same native fields, no clear affordance and no rebuild of any kind — which is also the evidence that never replacing the element is why it does not have row 54's bug |
| 56 | [WO-1.50](phase-1-shell-store-roster.md#wo-150--a-document-you-can-read-is-not-a-document-anything-checks) A document you can read is not a document anything checks | M | — | **At the foot, and the owner put it there** — booked **2026-09-06** out of the sitting that built `tools/data-viewer.html`, which is not a work order and has no row: it was owner-directed and landed as one commit. **Lower priority than everything above, in the owner's own framing**, and the row exists so the concept is not lost rather than so it gets scheduled. **Why it exists:** the viewer makes [`known-bugs.md`](../known-bugs.md) § 2 — a class reading *1 unconfirmed* with every student on the grid present — **readable**, and cannot make it **noticed**; nobody opens a viewer about a class that looks fine. **Read the Traps before the drawing:** the checks are the easy half, and the hazard is that a panel re-deriving `countsFor()` puts the defect in the tool while wearing a report's clothes — plus a third reader of the masking rule that already failed once, on the day the viewer was built. **Nothing blocks it**, and it blocks nothing. Not 🎒: nothing rides along with a new file |
| 57 | [WO-5.10](phase-5-outreach.md#wo-510--the-status-line-is-the-one-field-the-projector-does-not-empty) The status line is the one field the projector does not empty | XS | — | ✅ **2026-09-15** — built and handed off 2026-09-14, verified the same day with one FAIL on Acceptance line 2, and that line **reworded on the owner's ruling** 2026-09-15 rather than paid for with a hook in `src/shell.js`: the sentence redrawn when the projector goes off comes back beside everything else the same flip un-hides. *(Was 🎒 on `src/outreach-view.js`, with row 41 as its shelf; taken on its own instead, so the mark is off.)* Its booking: WO-5.8 rewrites the recipient handler that writes the first of the two sentences. Booked 2026-09-12 out of WO-5.7's verdict. `outreachModel()` puts `status` on `base` before it asks about the projector, so a rebuilt-for or handed-off sentence naming a guardian or a child survives the blocked branch inside the hidden form — `display: none`, which the flow's own rule says is not a redaction. Not a live disclosure today; the harness is green over it only because its fixture flips the projector before anything has written a status. One model line, one check that switches recipient first |
| 58 | [WO-8.14](phase-8-packaging.md#wo-814--the-three-doc-links-in-about-are-measured-by-nothing) The three doc links in About are measured by nothing | S | — | **At the foot, booked 2026-09-21 out of WO-8.13's landing.** `.modal-body .doc-link { min-height: 44px }` in the `(pointer: coarse)` block carries three rows in the About modal — privacy, FERPA, and the licence — and **no tool has ever measured one of them**: every modal sweep in `tools/verify/touch-targets.mjs` selects `button, input`, a `.doc-link` is an `<a>`, and the string `doc-link` is not in that file at all. Deleting the declaration leaves **all 1446 checks green** and three sub-thumb rows in the modal a teacher opens to find the privacy policy. **How it was found is the part worth keeping:** WO-8.13's own Acceptance line 3 said *"`touch-targets.mjs` measures the row, not the gap"* — written into the work order the day before, false when written, and doing the work of assuring a reader that a regression here would be caught. The criterion was still honestly met, so that line is ✅ and carries a correction rather than a ❌. **A work order's own reasoning is not a fence** — this is the row to point at next time one is read as one. Widens the existing sweep rather than adding a second; no 👤, because a headless coarse-pointer measurement is better than a thumb at exactly this |
| 104 | [WO-7.17](phase-7-sync.md#wo-717--a-first-sign-in-from-the-drive-door-is-announced-as-a-reconnect) A first sign-in from the Drive door is announced as a reconnect | XS | — | **At the foot, booked 2026-09-28**, owner-directed, with no slot chosen, so move it if it belongs elsewhere. Booked from WO-7.9's result: *Open from Google Drive* signs in through `auth.reconnect()`, which announces *"Reconnected to Google Drive."* on every success, so a first sign-in on a new device is spoken as a reconnect. Screen-reader only, no data at risk. `src/auth.js`, a harness check in `tools/verify/first-run.mjs`, no 👤. Route to Claude, as it is the OAuth code |
| 105 | [WO-1.58](phase-1-shell-store-roster.md#wo-158--a-section-that-throws-still-hands-on-print-media-a-time-zone-and-blocked-urls) A section that throws still hands on print media, a time zone and blocked URLs | XS | — | **At the foot, booked 2026-09-30**, owner-directed, with no slot chosen, so move it if it belongs elsewhere. Booked from WO-1.57's verdict. WO-1.57's restore follows touch, device metrics and page-start scripts; `setEmulatedMedia`, `setTimezoneOverride` and `Network.setBlockedURLs` survive a reload the same way and are not followed. `TESTING.md` § WO-1.57 names the first two as out of reach, and the verifier found the third. The same record-and-restore, widened to three more methods, each mutation-proved by a planted throw. No live symptom unless a section throws. Harness only; nothing in `src/` moves |
| 107 | [WO-1.59](phase-1-shell-store-roster.md#wo-159--a-section-that-throws-while-offline-hands-an-offline-network-on) A section that throws while offline hands an offline network on | XS | — | **At the foot, booked 2026-10-01**, owner-directed, with no slot chosen, so move it if it belongs elsewhere. Booked from WO-1.58's verdict. `Network.emulateNetworkConditions` survives a reload the way the three WO-1.58 settings did, and is sent `OFFLINE` then `ONLINE` in `sync-button.mjs`; a throw between them hands an offline network on. `TESTING.md` § WO-1.58 names it as out of reach. The same record-and-restore, widened to one more method, mutation-proved by a planted throw. No live symptom unless a section throws. Harness only; nothing in `src/` moves |
| 108 | [WO-3.27](phase-3-gradebook.md#wo-327--the-score-grid-scrolls-in-a-box-of-its-own-and-a-focused-cell-is-never-under-the-frozen-columns) The score grid scrolls in a box of its own, and a focused cell is never under the frozen columns | M | — | **At the foot, booked 2026-10-01**, owner-directed, with no slot chosen, so move it if it belongs elsewhere. Drawn first: `design/mockups/score-tools.html`, all eight questions answered the same day. The head scrolls off the top because the wrapper scrolls only sideways, a focused cell can sit under the frozen name and grade because nothing tells the browser they are there, and the laptop's horizontal scrollbar is below the last student. One CSS change in `src/scores.css`: a box that scrolls both ways, a stuck head, `scroll-padding`, column snapping. The focus fix is mutation-proved by real keystrokes; two 👤 readings, iPad and laptop. Ahead of row 109, which widens its padding |
| 110 | [WO-3.29](phase-3-gradebook.md#wo-329--the-score-grid-narrows-by-student) The score grid narrows by student | S | — | **Ahead of row 109**, booked 2026-10-02, owner-directed: the student half cut out of WO-3.28 along rows and columns. Type-to-narrow by the attendance search's own rule, moved into one shared function with attendance's answers unchanged; a count, the empty line, Escape clears; not remembered. Needs nothing but the shipped grid, and lifts the toolbar WO-3.28 adds its pills to. One 👤 reading: the iPad's on-screen keyboard |
| 109 | [WO-3.28](phase-3-gradebook.md#wo-328--the-score-grid-narrows-to-one-category) The score grid narrows to one category | M | — | **After row 110 (WO-3.29)**, booked 2026-10-01, owner-directed, and cut in two on 2026-10-02. Same drawing. One category at a time, with that category's average from `categoryPercentage()` as a third frozen column beside an unmoved overall grade, and the category's class average on the summary line. Not remembered. Carries the checks for both filters at once. One 👤 reading, iPad portrait |
| 111 | [WO-3.30](phase-3-gradebook.md#wo-330--a-class-can-be-graded-on-total-points) A class can be graded on total points | M | — | **At the foot, booked 2026-10-02**, owner-directed, with no slot chosen, so move it if it belongs elsewhere. The engine half: `gradingMode`, absent meaning weighted; one `classGrade()` replacing `weightedClassGrade()` in all seven callers; categories kept, weights ignored; *Weighted grade below* reworded. Headless only, nothing a teacher can see. Uncategorized work counts in points mode, the owner's ruling |
| 115 | [WO-3.34](phase-3-gradebook.md#wo-334--student-detail-draws-a-points-class-in-a-weighted-classs-words) Student detail draws a points class in a weighted class's words | S | — | **After row 111 and ahead of row 112**, booked 2026-10-03, owner-directed, out of WO-3.30's verdict. An extra-credit-only category in a points class counts toward the grade but draws as empty on student detail, so the *Contributes* column misses the Overall. The breakdown, the scores hint and the assignments screen still speak of weights, and `copyClass()` drops `gradingMode`. WO-3.31 depends on it, so the control does not ship before the screens are right. Unreachable until then; headless, no 👤 |
| 116 | [WO-3.35](phase-3-gradebook.md#wo-335--the-student-csv-and-an-extra-credit-only-student-read-a-points-class-wrong) The student CSV and an extra-credit-only student read a points class wrong | S | — | **After row 115 and ahead of row 112**, booked 2026-10-03, owner-directed, out of WO-3.34's verdict. `studentCsv()` still tests emptiness on `percentage === null`, so its column misses the Overall in a points class, and an extra-credit-only student is told nothing is graded. WO-3.31 depends on it. Unreachable until then; headless, no 👤 |
| 117 | [WO-3.36](phase-3-gradebook.md#wo-336--the-score-grid-the-grade-sheet-and-the-unfiled-group-still-speak-weights-in-a-points-class) The score grid, the grade sheet and the unfiled group still speak weights in a points class | S | — | **After row 116 and ahead of row 112**, booked 2026-10-03, owner-directed, out of WO-3.34's verdict. *Weights total N%* and weighted column chips on the score grid, an unread grade sheet, a red *Not in a category* group, and stale comments. WO-3.31 depends on it. Unreachable until then; headless, no 👤 |
| 118 | [WO-3.37](phase-3-gradebook.md#wo-337--the-quiet-list-says-an-extra-credit-only-student-has-no-graded-work) The quiet list says an extra-credit-only student has no graded work | S | — | **After row 117 and ahead of row 112**, booked 2026-10-03, owner-directed, out of WO-3.35's verdict. `quietSentence()` in `src/signals.js` says *has no graded work yet* whenever the percentage is null, which is false for a points-class student whose only graded work is extra credit, and may already be false for a weighted class whose weights do not total 100%. WO-3.31 depends on it. Headless, no 👤 |
| 119 | [WO-3.38](phase-3-gradebook.md#wo-338--a-bonus-scored-0-reads-as-nothing-graded) A bonus scored 0 reads as nothing graded | S | — | **After row 118 and ahead of row 112**, booked 2026-10-03, owner-directed, out of WO-3.35's verdict. A 0 on extra credit is 0 of 0, the same as a blank, so the engine cannot tell it is graded. **One Open at dispatch**: the engine adds a count, student detail reads its own rows, or the row is struck. WO-3.31 depends on it. Unreachable until then; headless, no 👤 |
| 120 | [WO-3.39](phase-3-gradebook.md#wo-339--the-score-grids-help-explains-weights-to-a-points-class-first) The score grid's help explains weights to a points class first | S | — | **After row 119 and ahead of row 112**, booked 2026-10-03, owner-directed, out of WO-3.36's verdict. The shared help paragraph leads with the weighted rule; a points class reads it and then its own one sentence. **One Open at dispatch**: draw only the class's own half, or strike the row. WO-3.31 does **not** depend on it, because the paragraph is true in both modes. Unreachable until then; headless, no 👤 |
| 121 | [WO-3.40](phase-3-gradebook.md#wo-340--two-comments-say-misfiled-work-is-invisible-on-the-list) Two comments say misfiled work is invisible on the list | XS | — | 🎒 `src/assignments.js` or `src/detail.js` — **Nothing blocks it.** Booked 2026-10-03, owner-directed, out of WO-3.36's verdict. Two comments still call a misfiled assignment *invisible on B's list*, though the *Not in a category* group lists it. **A third added the same day out of WO-3.41's verdict**: the `src/detail.js` comment above the breakdown still says the banner names the weights' total. Comments only; no cache bump |
| 122 | [WO-3.41](phase-3-gradebook.md#wo-341--a-class-with-no-categories-is-told-its-weights-total-0) A class with no categories is told its weights total 0% | S | — | **After row 121 and ahead of row 112**, booked 2026-10-03, owner-directed, out of WO-3.37's verdict. The engine checks weights first, so a class with no categories reads *"The category weights total 0%"* on student detail and, since WO-3.37, the quiet list. The message changes; the `reason` does not. WO-3.31 does **not** depend on it. Reachable today; headless, no 👤 |
| 123 | [WO-3.42](phase-3-gradebook.md#wo-342--the-score-grid-and-grade-sheet-tell-a-screen-reader-a-bonus-scored-0-is-nothing-graded) The score grid and grade sheet tell a screen reader a bonus scored 0 is nothing graded | S | — | **After row 122 and ahead of row 112**, booked 2026-10-03, owner-directed, out of WO-3.38's verdict. The grade column's accessible name still reads the engine's *"There is no graded work yet."* on two screens WO-3.38 left alone. **One Open at dispatch**: lift `gradedPieces()` into a shared module, let the engine carry the fact, or strike the row. WO-3.31 does **not** depend on it. Unreachable until then; headless, no 👤 |
| 112 | [WO-3.31](phase-3-gradebook.md#wo-331--the-categories-editor-offers-total-points) The categories editor offers total points | M | — | ✅ **2026-10-04** — all eight Acceptance lines, the 👤 read by the owner on v161; the remove confirm it found is row 124. **After row 111**, booked 2026-10-02 beside it. The mode control, weights greyed and kept, each category's share of the points from `pointsShare()`, and a confirmation listing every student whose letter changes. One 👤 reading, laptop and iPad |
| 124 | [WO-3.43](phase-3-gradebook.md#wo-343--removing-a-category-moves-its-work-to-no-category) Removing a category moves its work to *no category* | S | — | **Straight after row 112**, booked 2026-10-04, owner-directed, out of WO-3.31's 👤 reading. **Reachable today**: the remove confirm tells a points class to set a disabled weight to 0. The owner ruled that removal stops destroying work in either mode: the work goes to *no category*, uncounted and leaving the weights short of 100 in a weighted class, still counted in a points class. Reverses WO-3.1's cascade. Headless, plus one 👤 |
| 113 | [WO-3.32](phase-3-gradebook.md#wo-332--a-score-cell-can-carry-a-note) A score cell can carry a note | M | — | **At the foot, booked 2026-10-02**, owner-directed, with no slot chosen. An optional `note` on a score cell, on the attendance mark's precedent; in no merge field and not on the print. Absent under the projector, the owner's ruling. Goes before row 114, so the history holds notes from the start. One 👤 reading, iPad |
| 114 | [WO-3.33](phase-3-gradebook.md#wo-333--a-changed-score-cell-keeps-what-it-was) A changed score cell keeps what it was | M | — | **After row 113**, booked 2026-10-02. Every cell write stamps `at`; an overwrite pushes the old cell, flag and note included, onto `was`; student detail shows the trail. Nothing else reads it, signals included. A rewrite within five minutes replaces rather than pushes, and the grid marks a cell with history, both the owner's rulings; and under the projector neither the mark nor the trail is on the page, ruled 2026-10-04 at dispatch. One 👤 reading, iPad |
| 125 | [WO-3.44](phase-3-gradebook.md#wo-344--a-comment-says-a-misfiled-copy-looks-identical-on-the-list) A comment says a misfiled copy looks identical on the list | XS | — | ✅ **2026-10-04** — both Acceptance lines, verifier PASS, comment only; no cache bump, so § 9 waits on row 126. `src/shell.js` — Booked 2026-10-04, owner-directed, out of WO-3.40's verdict. The seam comment above `assignments, screenNav` says the naive duplicate and this build's look identical on the list, which is false when the target has a category of the same name. Comments only; the `CACHE` question is row 126's |
| 126 | [WO-1.60](phase-1-shell-store-roster.md#wo-160--a-comment-only-change-to-a-shell-file-turns-the-sweep-red) A comment-only change to a shell file turns the sweep red | S | — | ✅ **2026-10-04** — all three Acceptance lines, verifier PASS; the owner ruled **option 1, the commit trailer** (`Shell-Cache: not needed — comments only`), and § 9 believes it only when every commit to the file carries it, never for `sw.js` or `index.html`. WO-3.40's and WO-3.44's commits predate it, so § 9 stays red on `main` until the next `CACHE` bump. The verdict found § 9 has never watched `index.html` at all: row 127. **At the foot, booked 2026-10-04**, owner-directed, from WO-3.40's verdict. Tooling only; nothing in `src/` moves |
| 127 | [WO-1.61](phase-1-shell-store-roster.md#wo-161--the-sweeps-cache-check-has-never-watched-indexhtml) The sweep's cache check has never watched `index.html` | S | — | ✅ **2026-10-04** — all three Acceptance lines, verifier PASS; § 9 now reads SHELL's `'./'` as `index.html`, and the real tree's § 9 is unchanged because `index.html` has not moved since the last bump. **At the foot, booked 2026-10-04**, owner-directed, out of WO-1.60's verdict. § 9 drops SHELL's `'./'` entry, so an `index.html` edit with no `CACHE` bump stays green, though CLAUDE.md says an `index.html` edit counts. Makes the sweep stricter. Tooling only; nothing in `src/` moves |
| 137 | [WO-3.52](phase-3-gradebook.md#wo-352--a-held-column-counts-toward-nothing-and-keeps-no-history-in-the-engine) A held column counts toward nothing and keeps no history, in the engine | S | — | ✅ **2026-10-08** — verifier PASS; the engine half of holding. **First of four, cut out of row 129 on 2026-10-07 before dispatch.** WO-3.50, an M, used most of a usage window, and rows 129 and 130 as booked were each larger. This is the logic: the `held`/`committedAt` shape, `isHeld()`, the engine's two choke points, and `reviseCell()`'s rulings 1 and 2 (the owner's, 2026-10-07, as proposed). **It lands invisibly**, because nothing can hold a column until row 129, so every check builds a fixture. `src/`, harness checks with one mutation proof, no 👤; bumps `CACHE` |
| 138 | [WO-3.53](phase-3-gradebook.md#wo-353--the-readers-that-hide-a-held-column-ask-the-engine-whether-it-is-held) The readers that hide a held column ask the engine whether it is held | M | — | ✅ **2026-10-08** — verifier PASS; the four hiding readers ask `isHeld()`. **After row 137, which it depends on. Cut out of row 130 on 2026-10-07.** Signals, the past-due sweep, graded pieces and merge fields: the four readers ruled to treat a held column as absent. Also invisible. It lands before row 129 so that the grade, the concern list, the past-due prompt and a letter home already agree on the day a teacher first holds a column. Adds a `wo-sweep.mjs` claim that nothing outside `src/grade-engine.js` names `.held`. `src/`, harness checks, a sweep claim, no 👤; bumps `CACHE` |
| 129 | [WO-3.46](phase-3-gradebook.md#wo-346--a-score-column-can-be-held-out-of-the-grade-until-it-is-committed) A score column can be held out of the grade until it is committed | M | — | ✅ **2026-10-08** — verifier PASS; *Hold* and *Commit* on the grid, read on the iPad by the owner. **After rows 137 and 138, which it depends on.** Booked 2026-10-05, cut in four on 2026-10-07, and **this is where holding becomes possible**: the writers, the grid's *Hold* and *Commit* controls, the confirm that names whose grade moves (ruling 3), and the editor's checkbox, unticked by default (ruling 4). All four rulings were the owner's on 2026-10-07, as proposed. Until row 130 lands, the home card's *N to grade* does not count a held column. `src/`, harness checks, a 👤 on the iPad; bumps `CACHE` |
| 130 | [WO-3.47](phase-3-gradebook.md#wo-347--every-reader-outside-the-grade-engine-agrees-about-a-held-column) Every reader outside the grade engine agrees about a held column | M | — | ✅ **2026-10-09** — verifier PASS, the 👤 read on the iPad by the owner 2026-10-09; the showing readers, through `heldWork()`. **After row 129, which it depends on.** Booked 2026-10-05; **the last of the four pieces**, keeping its id. The readers that **show** a held column, marked *held*: the queue and the home card (through a new engine call, never reader arithmetic), student detail's open work, and the grade sheet and CSV. **The whole reader table was ruled by the owner on 2026-10-07**, including the two readers the booking missed (score history and score notes, unchanged). `src/`, harness checks, a 👤 on the iPad |
| 131 | [WO-3.48](phase-3-gradebook.md#wo-348--one-assignment-goes-into-several-classes-in-one-dialog) One assignment goes into several classes in one dialog | M | — | ✅ **2026-10-06** — all eleven Acceptance lines, verifier PASS, the 👤 read by the owner on v167, who found the dialog too long to scroll on both devices and clunky on the laptop, a layout follow-up. **At the foot, booked 2026-10-05**, owner-directed, out of `plans/future-features.md` § Assignments screen item 1. The duplicate dialog becomes multi-target: one row per class with its own term, category and due date, the due date starting on the source's, and copies never a shared structure. Creation offers it every time. The create door's shape and no pre-selection were confirmed by the owner at `7eaf2c4`. `src/`, harness checks, a 👤 on the iPad; bumps `CACHE` |
| 134 | [WO-1.62](phase-1-shell-store-roster.md#wo-162--a-run-under---today-in-quarter-2-is-red-before-any-work-order-touches-it) A run under `--today` in Quarter 2 is red before any work order touches it | S | — | **At the foot, booked 2026-10-06**, owner-directed, out of WO-3.49's verdict. `--today=2026-11-10` fails 11 checks on `e3abd60`: one class-tab term-nav check, plus `build-line`, `stuck-update` and `worker-takeover`, the last throwing a stack overflow from inside `Date`. **Before 2026-11-01**, when the real clock reaches Quarter 2 and the same failures may turn up on an unshifted run. Harness only; nothing in `src/` moves |
| 135 | [WO-1.63](phase-1-shell-store-roster.md#wo-163----today-takes-a-date-before-the-fixtures-year-and-reports-fifteen-failures-instead-of-refusing) `--today` takes a date before the fixtures' year and reports fifteen failures instead of refusing | XS | — | ✅ **2026-10-07** — all four Acceptance lines, verifier PASS. The floor is **2026-09-19**, not the fixtures' year: the first reading, 2026-07-01, and 2026-09-18 each failed one score-grid check (WO-3.27) that holds only with a past-due banner for a 2026-09-18 due date, so Sep 1–18 is refused too. Row 136 gets that window back. Was `tools/verify-shell.mjs` — **Nothing blocks it.** An hour, whenever `verify-shell.mjs` is open for something else. Booked **2026-10-07**, owner-directed, out of WO-1.62's verdict: `--today=2026-01-20` falls before the fixtures' school year and reports fifteen failures that are not defects. The owner ruled such dates unsupported, so the fix is a refusal with a floor read off the fixtures, not a re-fixture. |
| 136 | [WO-1.64](phase-1-shell-store-roster.md#wo-164--the-harness-floor-refuses-sep-118-because-of-one-check-measured-to-a-fraction-of-a-pixel) The harness floor refuses Sep 1–18 because of one check measured to a fraction of a pixel | S | WO-1.63 | **At the foot, booked 2026-10-07**, owner-directed, out of WO-1.63's verdict. The WO-3.27 viewport check asserts `top >= 0` exactly and has only passed because a fixture's past-due banner moves the page; without the banner it reads −0.12. The fix gives that check a half-pixel tolerance and brings `TODAY_FLOOR` back down, expected to 2026-07-01, so the term's first eighteen days can be run again. Also refuses impossible dates like `2026-13-40`, and drops the failure counts from the refusal. Harness only; nothing in `src/` moves |
| 139 | [WO-1.65](phase-1-shell-store-roster.md#wo-165--the-glance-readers-no-arithmetic-rule-is-read-by-nobody) The glance reader's no-arithmetic rule is read by nobody | S | — | 🎒 `tools/wo-sweep.mjs` — **Nothing blocks it.** An hour, whenever the sweep is open for something else. Booked **2026-10-09**, owner-directed, out of WO-3.47's verdict: `src/glance.js`'s no-arithmetic rule had only a behavioural check and a verifier's throwaway script. One claim on § 20's claim-5 model, every refused shape mutation-proved, `+` deliberately unfenced |
| 140 | [WO-1.66](phase-1-shell-store-roster.md#wo-166--a-work-order-can-close-with-no-testingmd-section-and-the-brief-says-it-need-not-write-one) A work order can close with no `TESTING.md` section, and the brief says it need not write one | S | — | **At the foot, booked 2026-10-09**, owner-directed, out of a bookkeeping pass: WO-1.65 and WO-3.44 had closed with no section, and 58 work orders have since WO-1.9. `--tick` refuses ✅ DONE without a heading naming the id, and every brief demands the section. The owner ruled **every work order, no exemption**, except the gates, which keep their boxes in `gates.md`. Forward only, no backfill. Pipeline files and `tools/wo-gate.mjs`; nothing in `src/` moves |
| 141 | [WO-1.67](phase-1-shell-store-roster.md#wo-167----tick-ticks-a-roadmap-box-that-a-closes-roadmap-line-quotes-in-order-to-disown-it) `--tick` ticks a roadmap box that a **Closes roadmap** line quotes in order to disown it | S | — | **At the foot, booked 2026-10-09**, owner-directed, out of WO-8.16's close. WO-8.16's line reads *(no box. It is the front half of … "Onboarding: install → marking …", and WO-8.6 closes that one.)*, and `--tick` ticked WO-8.6's box anyway, because `roadmapEdits()` takes every double-quoted run on the line as a fragment. Reverted by hand before `1482edc`. `--audit` passed throughout, because it checks that a fragment matches one box, never that one box is claimed by two work orders. `tools/wo-gate.mjs` only; nothing in `src/` moves |
| 142 | [WO-1.68](phase-1-shell-store-roster.md#wo-168--the-shared-box-excuse-says-exact-and-matches-a-substring-and-its-mismatch-branch-is-proved-by-nothing) The shared-box excuse says exact and matches a substring, and its mismatch branch is proved by nothing | XS | — | 🎒 `tools/wo-gate.mjs` — **Nothing blocks it.** An hour, whenever the gate tool is open for something else. Booked **2026-10-09**, owner-directed, out of WO-1.67's verdict: the comment above `SHARED_BOXES` says an excuse is an exact line match and the code uses `.includes`, and no plant covers an excused box with the wrong claimants or a stale excuse. Nothing in `src/` moves |
| 143 | [WO-2.58](phase-2-attendance.md#wo-258--the-attendance-header-gives-back-the-rows-it-does-not-need) The attendance header gives back the rows it does not need | M | — | **At the foot, booked 2026-10-09**, owner-directed, drawn the same day in `design/mockups/attendance-header.html`. Eight rows above the first student upright become six: the totals into the state line, the actions onto the pager's row, Sort as one toggle and the doors as icons, a clear ✕ in both search boxes, and "Not taken yet" in place of the pressed "✓ Everyone's here". `src/`, harness checks, a 👤 on the iPad; bumps `CACHE` |
| 144 | [WO-2.59](phase-2-attendance.md#wo-259--the-attendance-dialogs-are-as-wide-as-they-were-meant-to-be-and-the-record-has-two-tabs) The attendance dialogs are as wide as they were meant to be, and the record has two tabs | S | — | **At the foot, booked 2026-10-09** with row 143, drawn in `design/mockups/attendance-dialogs.html`. Record, Passes, the history dialog and the Grade sheet set `max-width` over `.modal-panel`'s `width: 480px` and have been 480px since they shipped. `width` instead, Keys at 640, and the Record in two tabs with Print printing the one on screen. `src/`, harness checks, a 👤; bumps `CACHE` |
| 145 | [WO-2.60](phase-2-attendance.md#wo-260--a-tap-on-a-name-opens-today-and-the-history-moves-to-the-student-page) A tap on a name opens today, and the history moves to the student page | M | — | **At the foot, booked 2026-10-09** with row 143, drawn in `design/mockups/attendance-today.html`. The history dialog becomes today's card — mark, time, note, Un-confirm and one door — and its term table and day by day move to the student page's attendance card. `src/`, harness checks, a 👤 on the iPad; bumps `CACHE` |
| 146 | [WO-1.69](phase-1-shell-store-roster.md#wo-169--a-proposed-stylesheet-whose-sections-cannot-be-read-passes-the-collision-check-unread) A proposed stylesheet whose sections cannot be read passes the collision check unread | XS | — | 🎒 `tools/wo-sweep.mjs` — **Nothing blocks it.** An hour, whenever the sweep is open for something else. Booked **2026-10-09**, owner-directed, out of drawing the attendance screen: `proposed-attendance.css` was first written with one-line banners, § 19 parsed neither section, and the sweep stayed green, because its empty-parse guard fires only when every sheet parses to nothing. Nothing in `src/` moves |
| 147 | [WO-1.70](phase-1-shell-store-roster.md#wo-170--an-excuse-naming-a-work-order-that-does-not-claim-its-box-is-proved-by-nothing) An excuse naming a work order that does not claim its box is proved by nothing | XS | — | 🎒 `tools/wo-gate.mjs` — **Nothing blocks it.** An hour, whenever the gate tool is open for something else. Booked **2026-10-09**, owner-directed, out of WO-1.68's verdict: the verifier deleted the half of the `SHARED_BOXES` check that requires every work order an excuse names to claim the box, and all 52 plants stayed green. One plant. Nothing in `src/` moves |
| 148 | [WO-2.61](phase-2-attendance.md#wo-261--the-search-boxs-focus-ring-traces-the-field-inside-it-not-the-box-you-see) The search box's focus ring traces the field inside it, not the box you see | XS | — | 🎒 `WO-2.59` — **Nothing blocks it.** An hour of `src/shell.css`, folded into WO-2.59's sitting, which is already a CSS-and-`CACHE` sitting on the attendance screen. Booked **2026-10-09**, owner-directed, out of WO-2.58's close: the global focus ring lands on the borderless `<input>` inside `.search-box`, so both search boxes draw a square ring inside a rounded box. The field takes the border and the glyphs sit over it; the focus rule is not touched. `src/`, harness checks, a 👤 on the iPad; bumps `CACHE` |
| 149 | [WO-1.71](phase-1-shell-store-roster.md#wo-171--the-header-keeps-what-is-used-in-class-and-the-rest-goes-behind-a-gear) The header keeps what is used in class, and the rest goes behind a gear | M | — | **At the foot, booked 2026-10-10**, drawn in `design/mockups/settings-hub.html`. Top row Backup · Sync · Presentation · Year · About over Roll Call!'s orange rule; one gear opens Settings — Roster (naming the open class), Classes and terms, Templates, Your details and the alert sound. The doors keep their hooks. `src/`, harness checks, a 👤 on the iPad; bumps `CACHE` |
| 150 | [WO-1.72](phase-1-shell-store-roster.md#wo-172--a-dialog-opened-from-settings-has-a-way-back-to-it) A dialog opened from Settings has a way back to it | S | WO-1.71 | **Booked 2026-10-10** with row 149. "‹ Settings" in the header of a dialog the hub opened, and only then. One open question at dispatch: a second hop. `src/`, harness checks, a 👤; bumps `CACHE` |
| 151 | [WO-1.73](phase-1-shell-store-roster.md#wo-173--the-sync-button-stands-on-its-own-at-phone-width-if-the-row-now-has-room) The sync button stands on its own at phone width, if the row now has room | S | WO-1.71 | **Booked 2026-10-10** with row 149. A measurement first: if the 44px WO-1.71 frees fits a sync button at 390px, it lays out and About's badge is retired (reversing WO-7.5 ruling 2); if not, nothing changes |
| 152 | [WO-1.74](phase-1-shell-store-roster.md#wo-174--a-roster-rows-also-in-note-sits-under-the-name) A roster row's "also in" note sits under the name | XS | — | **Booked 2026-10-10** with row 149, drawn in frame G. `src/roster.js`'s `studentRow()` and one rule; no empty note in the DOM. Bumps `CACHE` |
| 153 | [WO-1.75](phase-1-shell-store-roster.md#wo-175--a-one-line-banner-in-a-sheet-with-no-header-index-is-still-read-as-part-of-the-section-above-it) A one-line banner in a sheet with no header index is still read as part of the section above it | XS | — | 🎒 `tools/wo-sweep.mjs` — **Nothing blocks it.** An hour, whenever the sweep is open for something else. Booked **2026-10-10**, owner-directed, out of WO-1.69's verdict: both of WO-1.69's rules reach a one-line banner only through a header index or an empty parse, and `proposed-phase7.css:19` is one neither sees. A rule that refuses the one-line shape on its own, and that sheet reshaped. Nothing in `src/` moves |
| 154 | [WO-1.76](phase-1-shell-store-roster.md#wo-176--the-roster-dialog-is-wide-enough-for-its-rows) The roster dialog is wide enough for its rows | S | WO-1.74 | **At the foot, booked 2026-10-10**, owner-directed, out of WO-1.71's iPad reading: the support dot sits awkwardly in the roster dialog, which still draws at `.modal-panel`'s default 480px. A width class on that panel, the way WO-2.59 gave Keys 640; the width, any second dialog, and whether the dot moves are the owner's at dispatch. After WO-1.74, whose 480px measurement it would otherwise void. Bumps `CACHE` |
| 155 | [WO-1.77](phase-1-shell-store-roster.md#wo-177--every-dialog-is-as-wide-as-it-was-ruled-and-480-is-for-confirms) Every dialog is as wide as it was ruled, and 480 is for confirms | M | WO-1.76 | **Ahead of the 3.5x rows, booked 2026-10-11**, owner-directed: dialogs "continue to feel too narrow for their content," and the owner named the assignment editor and About. Thirty-two of 38 dialogs sit at `.modal-panel`'s 480 because nobody gave them another width. Three kinds, each with its own width, carried as a class on the panel: `modal-confirm` 480, `modal-form` 640, `modal-report` 900 (Duplicate joins at 900, up from 880), with one named override for the Grade sheet. `.modal-panel` stays 480 as the fallback, and the harness fails a panel with no kind. Every dialog's kind ruled by the owner at booking. **Runs before row 161**, so WO-3.58 draws the editor at its new width. `src/`, `design/style-guide.md` § 5, harness, one 👤 on the iPad; bumps `CACHE` |
| 156 | [WO-3.54](phase-3-gradebook.md#wo-354--the-assignment-lists-top-matches-the-other-class-screens-and-its-rows-get-lighter) The assignment list's top matches the other class screens, and its rows get lighter | M | — | **At the foot, booked 2026-10-10**, owner-directed, drawn the same day in `design/mockups/assignments-tidy.html`. **First of two, cut at booking to stay below L.** ← All classes to the title row as every class screen has it, + New assignment to the right of the body row; the name opens the editor and Edit goes; Duplicate and Delete become icons; an empty or unfiled category's notice becomes its own coloured heading and the bar goes. Nothing lives only in a tooltip. Nothing open: the points-class wording on "Not in a category" was answered before dispatch. `src/`, harness, one 👤 on the iPad; bumps `CACHE` |
| 157 | [WO-3.59](phase-3-gradebook.md#wo-359--the-assignments-screen-scrolls-sideways-at-phone-width) The assignments screen scrolls sideways at phone width | S | WO-3.54 | **Ahead of row 158, moved 2026-10-11**, the owner's call: WO-3.54 found the cause — the Actions `<th>`'s sr-only span — and that is the cell WO-3.55 rebuilds. Booked out of WO-1.77's verdict: at 390×844 under a coarse pointer the assignments screen behind the editor scrolls sideways by 134px. Nothing has checked that screen at phone width. **Check the premise first**: the cause is not known and may be only the fixture's blank-dated term. After WO-3.54, which reshapes the list. `src/` if the premise holds, `horizontal-overflow.mjs` gains the screen; bumps `CACHE` if `src/` moves |
| 158 | [WO-3.55](phase-3-gradebook.md#wo-355--the-assignment-list-sorts-within-each-category-and-writes-nothing) The assignment list sorts within each category, and writes nothing | M | WO-3.54, WO-3.59 | **After rows 156 and 157**, booked 2026-10-10 with WO-3.54, same drawing, frame C. Five headings sort what is under each category; the first tap gives the useful direction; ↑ ↓ rest under a sort and ↺ Your order brings them back. **A sort writes nothing and is not remembered** — the arrow order is what the Scores grid reads, so the write-nothing line is mutation-proved. A view-only Scores sort waits for the Scores conversation. `src/`, a new harness file, one 👤; bumps `CACHE` |
| 159 | [WO-3.56](phase-3-gradebook.md#wo-356--an-assignment-needs-a-name-and-an-unnamed-one-takes-one-when-it-is-opened) An assignment needs a name, and an unnamed one takes one when it is opened | M | — | **At the foot, booked 2026-10-10**, owner-directed, out of a reading that was not a bug: the copy dialog's name field was empty because the source had never been named, and nothing stopped a nameless copy going into every ticked class. The copy button and the editor's Done both need a name; Close, Escape and the backdrop keep a blank one as *Untitled assignment* with a visible warning on the list; an existing unnamed assignment takes *Untitled assignment* when it is opened. The editor writes it on open, Duplicate holds it until its button, and a brand-new assignment is untouched. The copy still starts with the source's own name, not *Copy of*. `src/`, harness, one 👤 on the iPad; bumps `CACHE` |
| 160 | [WO-3.57](phase-3-gradebook.md#wo-357--the-nameless-warning-reaches-the-teacher-wherever-the-editor-closed) The nameless warning reaches the teacher wherever the editor closed | S | WO-3.56 | **At the foot, booked 2026-10-11**, owner-directed, out of WO-3.56's verdict: the amber warning lives on the list's note, keyed by class and term, so a blank close from another door may leave it unseen. **Premise checked the same day**: of three doors, only the calendar's misses it, and only when the class's list is open on another term — where the row itself is missing from the list behind the editor too. *(A fourth door, Scores' own `+ New assignment`, was missed by that check and found at the build; its warning is not drawn on the grid, accepted at the verdict and handed to WO-3.58.)* **Ruled**: the calendar door moves the list to the assignment's term, stores it, and says so in the indigo note. Bumps `CACHE` |
| 161 | [WO-3.58](phase-3-gradebook.md#wo-358--the-dialogs-behind-the-assignments-and-scores-screens-are-read-together-and-a-layout-is-ruled) The dialogs behind the Assignments and Scores screens are read together, and a layout is ruled | M | WO-3.54, WO-3.55, WO-3.57, WO-1.77 | **At the foot, booked 2026-10-11**, owner-directed, out of WO-3.56's iPad reading: the editor's *needs a name* message draws under its buttons. **A review, not a build** — a drawing of each dialog as it is and as proposed, one ruling on where messages go, and the build booked as M/S rows. After rows 156, 158 and 160; any dialog change they make is input to it. The owner confirms the dialog list at dispatch. Nothing in `src/` moves |
| 162 | [WO-1.78](phase-1-shell-store-roster.md#wo-178--the-style-guides-rendered-twin-does-not-show-the-three-dialog-kinds) The style guide's rendered twin does not show the three dialog kinds | XS | WO-1.77 | **At the foot, booked 2026-10-11**, owner-directed, out of WO-1.77's verdict: `design/style-guide.html` still shows one 480 modal, and it is meant to be copied into sibling apps, where the kinds do not apply. Note only, the kinds in full, or nothing and a narrower *kept in step* sentence: the owner's at dispatch. Nothing in `src/` moves |
| 163 | [WO-1.79](phase-1-shell-store-roster.md#wo-179--the-browser-harnesss-header-comment-counts-its-files-and-the-count-is-wrong) The browser harness's header comment counts its files, and the count is wrong | XS | — | 🎒 `tools/verify-shell.mjs` — **Nothing blocks it.** An hour, whenever the harness entry file is open for something else. Booked **2026-10-11**, owner-directed, out of WO-1.77's verdict: the comment says *Seventy-five files* and there are ninety-one. The comment loses its count, and `tools/README.md`'s count stays only if something checks it. Nothing in `src/` moves |
| 164 | [WO-3.60](phase-3-gradebook.md#wo-360--the-scores-screens-top-matches-the-other-class-screens) The Scores screen's top matches the other class screens | M | — | **At the foot, booked 2026-10-11**, owner-directed, drawn the same day in `design/mockups/scores-tidy.html` from a photograph of the iPad upright. **First of three, cut at booking to stay below L.** The owner's rule for the run: similar controls sit in the same place on every class screen. The actions row goes; + New assignment takes the summary row's right end; Sort: Last, ⌨ and 🖨 sit at the search row's right end, the doors as icons, as on Attendance; the search box shrinks so the pills start beside it (reverses WO-2.58 ruling 8); the flag bar moves directly over the grid as *The cell you are in*. The sort is a view and never reaches the grade sheet. `src/`, harness, one 👤 on the iPad; bumps `CACHE` |
| 165 | [WO-3.61](phase-3-gradebook.md#wo-361--the-scores-keys-open-a-dialog-and-clear-and-note-get-a-key) The Scores keys open a dialog, and Clear and Note get a key | M | WO-3.60 | **After row 164**, booked 2026-10-11 with it, same drawing, frame D. ⌨ opens a `modal-form` dialog in Attendance's own key rows and the strip goes; `?` opens it from a score cell; C clears a cell and N opens its note, neither a key the grid already uses; the flag bar carries both letters; the first hint paragraph shrinks. Outside WO-3.58's review, by the owner's ruling. `src/`, harness, one 👤 with a keyboard on the iPad; bumps `CACHE` |
| 166 | [WO-3.62](phase-3-gradebook.md#wo-362--the-scores-column-head-gets-lighter-and-the-name-column-narrower) The Scores column head gets lighter, and the name column narrower | M | — | **At the foot**, booked 2026-10-11 with row 164, same drawing, frame C. The head goes from five lines to four: points and due share a line, the name wraps to two and opens the assignment editor, and Hold stays under the category chip. The frozen name column narrows, with every number tied to it. **Settled at dispatch**: 168 on both pointers — the laptop narrows 190 → 168 and the iPad keeps the 168 it had. `src/`, harness, one 👤 on the iPad; bumps `CACHE` |
| 167 | [WO-1.80](phase-1-shell-store-roster.md#wo-180--nothing-stops-a-file-count-creeping-back-into-the-harnesss-prose) Nothing stops a file count creeping back into the harness's prose | XS | WO-1.79 | 🎒 `tools/wo-sweep.mjs` — **Nothing blocks it.** An hour, whenever the sweep is open for something else. Booked **2026-10-11**, owner-directed, out of WO-1.79's result file: WO-1.79 took the file count out of `verify-shell.mjs`'s header comment and `tools/README.md`, and nothing stops one coming back. A check that refuses a count in either place, in digits or words, fails loudly if it loses its anchor, and leaves the README's dated ledger alone. One plant per place. Nothing in `src/` moves |
| 168 | [WO-3.63](phase-3-gradebook.md#wo-363--the-assignment-editors-messages-draw-together-just-above-its-buttons) The assignment editor's messages draw together, just above its buttons | S | WO-3.58 | **At the foot, booked 2026-10-12** out of WO-3.58's review, drawn in `design/mockups/dialog-messages.html` frame 1. **Dialogs:** `assignmentModal`. The first case of the owner's rule — a dialog's messages draw above its buttons, in one place: the *needs a name* refusal moves from under Done to just above it, **not beside the field**, and the amber term note joins it. Both of its Open lines answered by the owner at dispatch, 2026-10-12, as drawn: the term note first and the refusal last, and the accommodation prompt is not a message and stays under the fields. `index.html`, harness, one 👤 on the iPad; bumps `CACHE` |
| 169 | [WO-3.64](phase-3-gradebook.md#wo-364--the-move-confirms-note-and-the-categories-panels-error-line-draw-above-their-buttons) The move confirm's note and the categories panel's error line draw above their buttons | S | WO-3.58 | **At the foot, booked 2026-10-12** with row 168, same drawing, frames 2 and 6. **Dialogs:** `assignmentMoveModal`, `categoriesModal`. The move confirm's *To change the date instead…* moves above its buttons; `#categoryError` — which nothing in `src/` has ever written — moves up beside the weights total — **moved, not deleted**, the owner's answer at dispatch, 2026-10-12. `index.html`, harness; bumps `CACHE` |
| 170 | [WO-3.65](phase-3-gradebook.md#wo-365--the-grade-sheets-warning-and-empty-sentences-draw-above-print-and-csv) The grade sheet's warning and empty sentences draw above Print and CSV | S | WO-3.58 | **At the foot, booked 2026-10-12** with row 168, same drawing, frame 10. **Dialogs:** `gradesRecordModal`. Its buttons are first by design; the no-grade banner and the three empty-state sentences move above them, and the head, the table, the key and the printed note stay. What prints must not change. `index.html`, `src/grades-report.js`, harness; bumps `CACHE` |
| 171 | [WO-3.66](phase-3-gradebook.md#wo-366--a-nameless-close-from-the-scores-screen-shows-its-warning-on-the-scores-screen) A nameless close from the Scores screen shows its warning on the Scores screen | S | WO-3.58 | **At the foot, booked 2026-10-12** with row 168, same drawing, frames S0–S2. **Not a dialog** — the case WO-3.57's ruling 4 handed WO-3.58. **Ruled by the owner before dispatch, 2026-10-12**: S1, the list's whole note (amber and indigo) drawn on Scores in the notice band, read from the one note, now in `src/list-note.js` so no import loop closes; the scrolled-list case accepted and not built. **✅ 2026-10-12**, read on the iPad the same day. `index.html`, `src/`, harness; `CACHE` v195 |
| 172 | [WO-1.81](phase-1-shell-store-roster.md#wo-181--the-no-import-loop-rule-is-checked-by-hand-one-work-order-at-a-time) The no-import-loop rule is checked by hand, one work order at a time | S | — | 🎒 `tools/wo-sweep.mjs` — **Nothing blocks it.** An hour, whenever the sweep is open for something else. Booked **2026-10-12**, owner-directed, out of WO-3.66's verdict: the rule has been held by an Acceptance line in each work order and a verifier's throwaway script, and WO-3.66 nearly closed a three-module loop. A sweep check over `src/*.js` that names the whole loop, refuses an empty read, and is planted with two cycles. 64 modules and zero cycles on 2026-10-12. Nothing in `src/` moves |
| 173 | [WO-3.67](phase-3-gradebook.md#wo-367--wo-366s-no-roster-check-passes-with-the-scores-screens-own-paint-deleted) WO-3.66's no-roster check passes with the Scores screen's own paint deleted | XS | WO-3.66 | 🎒 `tools/verify/copy-class.mjs` — An hour, whenever that harness file is open for something else. Booked **2026-10-12**, owner-directed, out of WO-3.66's verdict: the line-4 fixture reaches Scores from the list, whose paint already fills the Scores host, so the verifier deleted Scores' own paint and it stayed green. The route changes to empty the host first; mutation-proved. Nothing in `src/` moves unless it finds a defect |
| 174 | [WO-3.68](phase-3-gradebook.md#wo-368--an-excused-cell-keeps-the-score-it-had) An excused cell keeps the score it had | M | — | **At the foot, booked 2026-10-21**, owner-directed: excusing a cell erased its score, and the owner wants the record kept. The engine already ignores `v` on excused, so only the Scores screen and the readers that print a cell move. **Ruled by the owner at booking**: a kept score is drawn struck through; typing into an excused cell changes the kept score and keeps the flag. `docs/data-model.md`, `src/`, harness; `CACHE` bump |
| 175 | [WO-3.69](phase-3-gradebook.md#wo-369--a-category-can-drop-each-students-lowest-n-scores) A category can drop each student's lowest N scores | M | WO-3.68 | **After row 174**, booked 2026-10-21 with it, owner-directed. Worked out by the engine at read time and never written to a cell, behind one asker, `isDropped()`. **Four open questions for the owner before `--start`** (missing zeros, ties, points mode, N too large), each with a recommendation in the work order. `docs/data-model.md`, `src/`, harness; `CACHE` bump |
| 176 | [WO-3.70](phase-3-gradebook.md#wo-370--the-student-report-lists-excused-work-with-any-score-it-kept) The student report lists excused work, with any score it kept | M | WO-3.68 | **After row 175**, booked 2026-10-22, owner-directed, out of WO-3.68's verdict: the student report's screen and CSV list no excused piece, so WO-3.68's kept score had nowhere to show there. A third engine reader beside `openWork()` and `heldWork()`, never folded into either. Independent of WO-3.69. `src/`, harness, one 👤 on the iPad; `CACHE` bump |
| 193 | [WO-1.89](phase-1-shell-store-roster.md#wo-189--cooldown-quietmjs-sometimes-finds-no-class-tab-to-click) cooldown-quiet.mjs sometimes finds no class tab to click | S | — | **Ahead of row 177**, booked 2026-11-01, owner-directed, out of WO-3.70's verdict; its row added the same day, after the booking had left it off this table. `verify/cooldown-quiet.mjs` threw `nothing to click` on two of three full runs with no file moving. It leads the open build rows because every verdict after it reads a harness that fails one run in three. Cause first, then a wait on the condition rather than a longer sleep; an app-side cause stops and reports. Harness only; no `CACHE` bump |
| 177 | [WO-3.71](phase-3-gradebook.md#wo-371--a-copied-class-keeps-each-categorys-drop-lowest) A copied class keeps each category's drop lowest | S | WO-3.69 | **After row 176**, booked 2026-10-23, owner-directed, out of WO-3.69's verdict: `copyCategories()` copies name and weight only, so a copied class silently stops dropping. Carries the key when set and writes none when not. `src/categories.js`, harness; `CACHE` bump |
| 178 | [WO-3.72](phase-3-gradebook.md#wo-372--a-quarters-grades-can-be-recorded-and-the-engine-says-when-they-stop-matching) A quarter's grades can be recorded, and the engine says when they stop matching | M | — | **After row 177**, booked 2026-10-23, owner-directed, the first of four from the ruled [closing-a-quarter](../closing-a-quarter.md) thread. A `termRecords` block created by its first write, an append-only writer, and readers for ended / recorded / who changed / empty boxes. No screen. **One open question for the owner at `--start`** (a recorded student who has left the roster). `docs/data-model.md`, new `src/term-record.js`, harness; `SHELL` and `CACHE` |
| 179 | [WO-3.73](phase-3-gradebook.md#wo-373--record-q1-grades-the-dialog-and-the-bar-on-the-classs-screens) Record Q1 grades: the dialog, and the bar on the class's screens | M | WO-3.72 | **After row 178**, booked 2026-10-23 with it. Frames A0, A, B, C, D and F of `design/mockups/closing-a-quarter.html`, lifted. A count, never a name, on the bar; the dialog refused under a projector. `index.html`, `src/`, harness, one 👤 on the iPad; `CACHE` bump |
| 189 | [WO-3.77](phase-3-gradebook.md#wo-377--the-record-bar-names-every-quarter-that-needs-it-newest-first) The record bar names every quarter that needs it, newest first | S | WO-3.73 | **Before row 180**, booked 2026-10-29, owner-directed, out of WO-3.73's verdict; labelled 189 and placed here because `next` reads position, not the number. WO-3.73's bar shows one term per class, the earliest, so a never-recorded Q1 hides Q2–Q4 for the year on a bar with no ✕. **Ruled by the owner**: one bar, a line per term, unrecorded before changed and then newest first, a button each. Ahead of WO-3.74, whose home-bar buttons read the same list. `src/term-record.js`, `src/term-record-view.js`, harness, one 👤 on the iPad; `CACHE` bump |
| 190 | [WO-3.78](phase-3-gradebook.md#wo-378--the-record-bars-order-is-tested-only-where-every-order-agrees) The record bar's order is tested only where every order agrees | XS | WO-3.77 | **Before row 180**, booked 2026-10-30, owner-directed, out of WO-3.77's verdict; labelled 190 and placed here because `next` reads position. Every WO-3.77 fixture has two quarters whose list, name and date orders agree, so a later sort by name or date would pass. Three quarters, and a planted class where the three orders disagree; two mutations. Ahead of WO-3.74, whose home bar now opens the newest entry on the owner's ruling. Harness only |
| 180 | [WO-3.74](phase-3-gradebook.md#wo-374--the-notice-opens-when-you-leave-a-quarter-that-changed-and-home-carries-the-bar) The notice opens when you leave a quarter that changed, and home carries the bar | M | WO-3.73 | **After row 179**, booked 2026-10-23 with it. Opens on leaving the quarter, never while working in it; once for a change made elsewhere; never under a projector. Frame E′ on home, beside the backup nag and not a glance panel. `src/`, harness, one 👤 on the iPad; `CACHE` bump |
| 181 | [WO-3.75](phase-3-gradebook.md#wo-375--the-notice-says-which-score-changed) The notice says which score changed | S | WO-3.74 | **After row 180**, booked 2026-10-23 with it. *What changed* under the notice, from each cell's own history since the recording; a setting line when no score moved. `src/`, harness; `CACHE` bump |
| 191 | [WO-3.79](phase-3-gradebook.md#wo-379--what-changed-names-the-cause-honestly-and-a-recording-closes-the-edit-window) *What changed* names the cause honestly, and a recording closes the edit window | S | WO-3.75 | **After row 181**, booked 2026-10-31, owner-directed, out of WO-3.75's verdict; labelled 191 and placed here because `next` reads position. The setting line widened to every uncounted cause; a recording seals the five-minute window so an edit just after one is not *not known*; `newestRecord()` compares instants. `src/score-history.js`, `src/term-record.js`, `src/term-record-view.js`, harness; `CACHE` bump |
| 182 | [WO-1.82](phase-1-shell-store-roster.md#wo-182--the-logs-append-only-check-has-three-regexes-with-no-backslashes) The log's append-only check has three regexes with no backslashes | XS | — | **After row 181**, booked 2026-10-23, owner-directed, out of WO-3.72's result file. The reassignment and index-assignment searches in `tools/verify/log-entries.mjs` have never matched, since `0447d51`, so the half of the check guarding CLAUDE.md's append-only rule against reassignment is down. Scheduled rather than 🎒: it guards a rule CLAUDE.md calls structural. Harness only; no `CACHE` bump |
| 183 | [WO-3.76](phase-3-gradebook.md#wo-376--n-to-grade-skips-work-filed-under-no-category) "N to grade" skips work filed under no category | S | WO-3.73 | **After row 182**, booked 2026-10-23, owner-directed, out of WO-3.72's verdict. The card's *N to grade* and the queue ask `openWork()`, which walks categories only; once WO-3.73 counts uncategorized empty boxes, they would disagree with the quarter dialog. Through WO-3.73's engine reader, never a widened `openWork()`. `src/`, harness; `CACHE` bump |
| 184 | [WO-1.83](phase-1-shell-store-roster.md#wo-183--the-logs-append-only-check-passes-two-ways-of-emptying-the-log) The log's append-only check passes two ways of emptying the log | XS | WO-1.82 | **After row 183**, booked 2026-10-24, owner-directed, out of WO-1.82's verdict. `d.log.length = 0` and `d['log'] = []` both pass the repaired check in `tools/verify/log-entries.mjs`; its detail line names them as *a fence, not a reading* until this lands. Scheduled rather than 🎒, on WO-1.82's reasoning: it guards a rule CLAUDE.md calls structural. Harness only; no `CACHE` bump |
| 185 | [WO-1.84](phase-1-shell-store-roster.md#wo-184--the-harnesss-no-remover-checks-have-never-been-read-against-one-list-of-removers) The harness's no-remover checks have never been read against one list of removers | M | WO-1.83 | **After row 184**, booked 2026-10-24, owner-directed, out of WO-1.83's verdict, which found `d.log += ''` and `[d.log] = [[]]` past the check WO-1.83 had just closed: the third verdict running to find shapes the last one missed. **An inventory, not a repair.** Every source-text fence (at least six: `log-entries`, `contact-log`, `term-record`, sweep §§ 17, 20 and 24) is probed against one catalogue, the results go in a table in `TESTING.md`, and a correction is recommended but not booked. No file under `src/` or `tools/` changes; no `CACHE` bump |
| 186 | [WO-1.85](phase-1-shell-store-roster.md#wo-185--the-no-remover-checks-say-they-catch-more-than-they-do) The no-remover checks say they catch more than they do | S | WO-1.84 | **After row 185**, booked 2026-10-25, owner-directed, the first of WO-1.84's three recommendations. **Prose only; no assertion moves.** Every fence F1–F8 drops *"on any input"* and its kin and names the shape families WO-1.84's table shows passing it; also fixes F2's guarded file and the § 17 "eleven" count. Lands first because the other two rewrite its lists. Harness comments and `tools/README.md`; no `CACHE` bump |
| 187 | [WO-1.86](phase-1-shell-store-roster.md#wo-186--the-two-append-only-checks-close-what-one-token-settles) The two append-only checks close what one token settles | M | WO-1.85 | **After row 186**, booked 2026-10-25, owner-directed. F1 (`log-entries`) and F3 (`term-record`) refuse compound assignment, every `delete`, `.length` updates, the reflective writes and the two document swaps; F3 gets WO-1.83's `.length` and bracketed-key patterns, which it never had. Each token argued per file first. Harness only; no `CACHE` bump |
| 188 | [WO-1.87](phase-1-shell-store-roster.md#wo-187--the-four-whole-file-no-writer-checks-share-one-pattern-that-sees-only-dotted-writes) The four whole-file no-writer checks share one pattern that sees only dotted writes | M | WO-1.85 | **After row 187**, booked 2026-10-25, owner-directed. One widened `MUTATES` for sweep §§ 17 and 24; F2 (`contact-log`) and F5 (§ 20 claim 4) each widened or narrowed **on the owner's ruling**, asked before either moves. Harness only; no `CACHE` bump |
| 192 | [WO-2.62](phase-2-attendance.md#wo-262--every-reports-numbers-sit-under-their-own-heads-and-the-term-row-is-one-builder) Every report's numbers sit under their own heads, and the term row is one builder | S | WO-2.59 | **After row 188**, booked 2026-11-01, owner-directed, from a screenshot of the record's *By student* tab. `.attendance-report-num` loses to the table-wide `td` rule in five tables, and the grade sheet's print rules move its name and total cells but not their heads. A dash for no meetings; `totalsRow()` shared with the student page. `src/attendance.css`, `src/scores.css`, `src/attendance-report.js`, `src/detail.js`, harness, one 👤 on the iPad and one printed sheet; `CACHE` bump |
| 194 | [WO-1.90](phase-1-shell-store-roster.md#wo-190--front-doormjss-installed-cold-launch-timed-out-once-under-load) front-door.mjs's installed cold launch timed out once under load | S | — | 🎒 `tools/verify/` — **Nothing blocks it.** An hour inside any sitting that already has the browser harness open. Booked **2026-11-01**, owner-directed, from WO-1.89's verdict: the installed cold-launch check read `settled: "timeout"` once in five full runs, with the sweep and the audit running beside it. The same kind of fixed pause and budget WO-1.89 replaced with a wait on the condition. An app-side cause stops and reports. Harness only; no `CACHE` bump |
| 195 | [WO-3.80](phase-3-gradebook.md#wo-380--a-held-column-filed-under-no-category-is-listed-nowhere) A held column filed under no category is listed nowhere | S | WO-3.76 | **After row 194**, booked 2026-11-01, owner-directed, out of WO-3.76's verdict: `heldWork()` and `heldExcusedWork()` walk categories only, so a held uncategorized column is counted nowhere and listed nowhere, against WO-3.47's *not hidden* rule. The row the owner's 2026-11-01 ruling on WO-3.70 named. **Ruled 2026-11-01, before `--start`**: the home card and the queue list it under its held word, as they do held categorized work. `src/grade-engine.js`, `src/detail.js`, `src/home.js`, `src/glance.js`, harness; `CACHE` bump |
| 196 | [WO-3.81](phase-3-gradebook.md#wo-381--a-missing-mark-on-work-filed-under-no-category-is-listed-nowhere) A missing mark on work filed under no category is listed nowhere | S | WO-3.76 | **After row 195**, booked 2026-11-01, owner-directed, out of WO-3.76's survey: student detail's *Missing work* card, the student CSV, `{{missing.list}}`/`{{missing.count}}` and the signals' missing-count rule all ask `openWork()`, so in a points class a zero in the grade is named nowhere. **Ruled 2026-11-01, before `--start`**: it counts as missing in both weighted and points classes, and costs points only where the class charges them. `src/detail.js`, `src/merge-fields.js`, `src/signals.js`, harness; `CACHE` bump |
| 198 | [WO-1.91](phase-1-shell-store-roster.md#wo-191--hload-sleeps-a-fixed-800-ms-and-every-section-reloads-through-it) h.load() sleeps a fixed 800 ms, and every section reloads through it | S | — | **Ahead of row 197**, booked 2026-11-02, owner-directed, out of WO-1.90's verdict. `verify/sync-button.mjs` threw on two consecutive full runs with `window.planbook` missing, straight after a reload through the shared `load()`: navigate, a fixed 800 ms, then a `waitForBoot()` that cannot tell the old page from the new one. It leads the open build rows on WO-1.89's reasoning: every verdict after it reads a harness that fails two runs in five. One fix in `tools/verify-shell.mjs` covers every section. An app-side cause stops and reports. Harness only; no `CACHE` bump |
| 199 | [WO-1.92](phase-1-shell-store-roster.md#wo-192--a-fresh-document-sometimes-never-runs-its-modules-and-nothing-has-said-why) A fresh document sometimes never runs its modules, and nothing has said why | M | WO-1.91 | **Ahead of row 197**, booked 2026-11-02, owner-directed, out of WO-1.91's verdict, on WO-1.89's reasoning: every verdict reads a harness where a fresh document failed to boot in 2 of 6 full runs (`readyState: complete`, `modulesRan: false`). Diagnosis first: collect occurrences through the changed `load()`, which now quotes the page's errors, and name the cause. A retry is not a fix. A cause in `src/` or `sw.js` stops and reports. Harness only unless it finds otherwise; no `CACHE` bump |
| 200 | [WO-1.93](phase-1-shell-store-roster.md#wo-193--about-a-hundred-section-reloads-throw-away-waitforboots-answer) About a hundred section reloads throw away waitForBoot()'s answer | S | WO-1.91 | **After row 199**, booked 2026-11-02, owner-directed, out of WO-1.91's verdict. 100 bare `await waitForBoot();` lines in `tools/verify/` carry on past a page that never booted, the defect WO-1.91 fixed in `load()`; and `cooldown-quiet.mjs`'s `reload45()` cannot say whether the modules ran. Sites that expect a failed boot keep reading the answer. `tools/verify/`, harness only; no `CACHE` bump |
| 201 | [WO-2.64](phase-2-attendance.md#wo-264--the-overdue-tone-becomes-the-low-pulse) The overdue tone becomes the low pulse | S | — | **Ahead of WO-2.57 (row 106)**, booked 2026-11-05, owner-directed, out of the overdue-tone design thread. The trial passed but the owner does not like Roll Call!'s square-wave tone; picked the low pulse from `tools/tone-audition.html`. `src/alert-sound.js`, the two tone checks in `attendance-passes.mjs`, `audio-probe.html`; one 👤 on the iPad; `CACHE` bump |
| 202 | [WO-2.65](phase-2-attendance.md#wo-265--the-harness-hears-the-whole-tone-not-its-first-note) The harness hears the whole tone, not its first note | S | WO-2.64 | **Ahead of WO-2.57 (row 106)**, booked 2026-11-05, owner-directed, out of WO-2.64's verdict. The harness reads three figures per tone, from the list asked for; a build that lost the triangle wave, a duration or a second-note gain would stay green. The log carries what the loop scheduled, and the check asserts every note. `src/alert-sound.js`, `attendance-passes.mjs`; no 👤; `CACHE` bump |
| 203 | [WO-3.82](phase-3-gradebook.md#wo-382--the-right-alignment-check-reads-a-word-the-browser-no-longer-reports) The right-alignment check reads a word the browser no longer reports | S | WO-3.54 | **Ahead of WO-2.57's re-verify (row 106)**, booked 2026-11-25, owner-directed, out of WO-2.57's verdict. WO-3.54's check at `assignment-list-tidy.mjs:187` wants `justify-content` to read `flex-end`; Edge reports `flow-end`, the button still measures on the row's edge, and the failure reproduces before WO-2.57's diff. Check the premise, then assert the position rather than the word. `tools/verify/` only; no 👤; no `CACHE` bump |
| 204 | [WO-3.83](phase-3-gradebook.md#wo-383--drop-lowest-is-set-per-quarter) Drop lowest is set per quarter | M | WO-3.69, WO-3.71 | **After row 203**, booked 2026-11-26, owner-directed. The engine already drops per term; the count is year-wide. `dropLowestByTerm` on the category, a legacy `dropLowest` still meaning every term, converted on the first per-term edit so no recorded quarter moves. **Ruled at booking**: the editor shows one field per quarter, all at once. `src/grade-engine.js`, `src/categories.js`, `src/classes.js`, `src/shell.css`, `docs/data-model.md`, harness; one 👤 on the iPad; `CACHE` bump |
| 197 | [WO-2.63](phase-2-attendance.md#wo-263--the-day-by-day-grid-centres-its-marks-under-their-dates) The day-by-day grid centres its marks under their dates | XS | WO-2.62 | **After row 196**, booked 2026-11-01, owner-directed, out of WO-2.62's verdict. `.attendance-report-day` and `.attendance-report-cell` lose to the table-wide left rule, the same tie WO-2.62 settled for the number column; heads and cells agree at left, so WO-2.62's check never saw it. Behind WO-3.71 on the owner's call. `src/attendance.css`, harness, one 👤 on the iPad; `CACHE` bump |

***Rows 17 through 32 were added 2026-08-28, and the reason is the third occurrence of the failure
this section exists to prevent.*** *Before that sitting,* **sixteen open work orders had no row in
any running-order table** *— every one of Phases 5, 7 and 8, both open rows of Phase 6, WO-2.33 and
WO-G4. `next` walks these tables in document order, so a work order with no row is a work order the
tool cannot reach:* [WO-1.24](phase-1-shell-store-roster.md#wo-124--the-ships-past-2-have-no-running-order)
*was written about exactly that and this section was its answer. **Four rows remained readable** —
9, 10, 12 and 14 — so the order was one short sitting from running dry again, which is the same
warning § Ship 3 and § After Ship 3 were each written under. **The lesson is that a running order
decays by completion, not by error**: nothing was ever wrong here, the rows were simply used up, and
no check counts the survivors. Booked beside the two tracker rows it belongs with.*

***Phase 5 opened on 2026-08-28 without anybody building anything, and that is 📆 working.***
*Row 17's `Depends on` is WO-3.4 and WO-4.1, both ✅ — but* [WO-4.3](phase-4-signals.md#wo-43--praise-signals)
*and* [WO-4.5](phase-4-signals.md#wo-45--cooldown--the-quiet-middle) *are the rows Phase 5 actually
waits on in substance, and both are* `🔨` *with **only their 📆 real-data boxes left**, unclosable
before ~Sep 16. Under the rule* [WO-1.28](phase-1-shell-store-roster.md#wo-128--a-dependency-waiting-on-the-calendar-blocks-work-that-is-ready-to-build)
*wrote, a work order whose every open Acceptance line is 📆 reports as* **code-complete** *and stops
blocking work that needs only its code. **So the outreach half of this app became buildable the day
the signals half stopped being buildable**, and neither fact required a human to notice. That is the
whole of what 📆 was for, and this is its first use on something other than the WO-4.3 → WO-4.5 pair
it was booked to unstick. It still closes nothing: rows 4 and 5 stay* `🔨`*, and* **WO-G3 refuses
them outright**, *because the gate is where the wait is actually paid.*

***Row 7 was booked the same day this section was, and it is the row to start with.***
[WO-8.12](phase-8-packaging.md#wo-812--the-privacy-policy-and-the-ferpa-document) *is the privacy
policy and* `docs/FERPA.md` *together, split out of* [WO-8.5](phase-8-packaging.md#wo-85--readme-ferpa-and-known-limitations)
*— which keeps the README and dropped M → S. It leads the section because it is the only row here that*
**nothing blocks**: *its one dependency is WO-8.7, done since 2026-08-12, while row 8 is an M of code
and row 9 waits on row 8. WO-3.18's first Acceptance line is re-homed to it, so the policy is asserted
once, in the work order that publishes it. Two things a dispatch should know before opening a file:*
**`sw.js:156` answers every navigation with the app shell**, *so the policy URL renders the gradebook
on any device with the worker installed — invisible to Google's cold fetch and fatal on the owner's
iPad — and* **the contact line on a public policy is the owner's call**, *because* [WO-8.7](phase-8-packaging.md#wo-87--the-name-and-the-host-decided)
*rules that an address in a public file is a spam target. Both are written up as traps in the work
order.*

***The numbering continues § Ship 3's rather than restarting, and that is deliberate.*** `runningOrder()`
*reads document order and ignores the number entirely — `tools/wo-gate.mjs` says so at its own
definition — so the digits are for a human. (It was `shipOneOrder()` until WO-1.35, which renamed it
where it stood: the name said "the Ship 1 table" and the function had read every table in this file
since 2026-08-09.) Restarting at 1 under a heading that is not a ship would
read as a fourth ship, which is the thing the paragraph above is at pains to deny.*

***Why these two sit after Ship 3 rather than inside it.*** *WO-7.1 is buildable today — the
Testing-mode client issues real `drive.file` tokens and its* `🔒` *came off 2026-08-20 — so nothing
technical holds it. What holds it is that* **Ship 3 races the data and this races nobody.** [§ Ship
3](#ship-3--signals)*'s rows 2–5 are the ones that must be built in the setup fortnight to have four
weeks of real signals by mid-October; slipping one of those to make room for an M of sync work spends
the only capacity that is genuinely scarce. WO-3.18's own deadline is* [WO-7.3](phase-7-sync.md#wo-73--verification-complete)*,
which is a* `—` *in a phase with no date, and its cost of delay is paid in Phase 7 — public sync
moves right by however long Google's queue takes. **That is the trade this placement accepts, stated
plainly:** the earlier WO-7.1 is built, the earlier the paperwork starts, and every week of drift here
is a week later that a teacher who is not the owner can sign in.*

***The half that is not blocked, and should not wait for the other half.*** *WO-3.18's first
deliverable is a* **published privacy policy at the verified domain**, *which needs no sign-in and no
video. It pairs with* `docs/FERPA.md` *(*[WO-8.5](phase-8-packaging.md#wo-85--readme-ferpa-and-known-limitations)*,
unscheduled) — WO-3.18 says in its own body* **write them together or write them twice** *— and
`CLAUDE.md` records that the backup's accommodation and medical disclosure currently lives in the UI
alone, which is the weaker half of the obligation in* `docs/data-model.md` *§ Accommodations. Drafting
both is the one part of this section that can be done before WO-7.1 exists.*

***Row 42 was booked 2026-08-21 as row 10, and it is last on purpose.*** [WO-8.13](phase-8-packaging.md#wo-813--the-about-modal-names-two-documents-and-not-the-licence)
*is one link in the About modal naming the licence* `LICENSE.md` *has carried since that morning.
Nothing blocks it and nothing depends on it, which is exactly why it belongs at the foot of the
table:* `next` *stops at the first* `⬜` *in document order, so a row placed higher would put an hour
of `index.html` in front of an M of sync work and five signal boxes that race the term.* **It is the
kind of row to fold into a sitting that already has that file open** *— which is also how the two
rows it sits beside got written, outside a work order, on 2026-08-21.*

*(**It was re-placed on 2026-08-29, and the paragraph above is now an argument for where it sits
rather than a description of it.** That paragraph said "it sits at the foot of the table" from the
morning it was written, and the claim was true for one day: thirty-one rows landed above it over the
following week and* **not one of them moved it**, *so by 2026-08-28 the row that had spent a
paragraph asking not to lead was leading.* [WO-1.35](phase-1-shell-store-roster.md#wo-135--a-ride-along-row-rises-to-the-top-when-the-rows-above-it-clear)
*made that visible — the* 🎒 *mark, and an* `--audit` *NOTE when a marked row's shelf empties — and
the NOTE is what produced this move, the owner's call, in the sitting that landed WO-5.6.* **The
mark is what protects the row now; the position never did.** *It was re-placed because the argument
above is still good, not because the foot of a growing table was ever a fence — and it will be
overtaken again the moment rows 43 and up exist. Read this before writing a row that protects itself
by where it sits.)*

*(**Row 43 landed the same day and the sentence above is now a reading rather than a prediction.**
WO-1.37 was booked on 2026-08-29 and appended below WO-8.13 —* **deliberately, and this paragraph is
why**: *the alternative was to splice it in at 42 and renumber, which preserves the foot and costs
three prose references that name the number. The mark is what protects the row, so the row moved to
43 and WO-8.13 stayed where it was written.* `--audit` *reports nothing new: rows 40 and 41 are still
open above it, so its shelf is not empty either way.)*

***The section has three sizes and no shape.*** *§ Ship 3 is a plan; this is a shelf, and rows land
on it because* **a work order with no row is a work order `next` cannot reach**. *Read the* `Suggested`
*column as the only ordering argument here — the numbers continue Ship 3's for the reason two
paragraphs up, and nothing in this section gates anything in it.*

---

## Standing obligations

These are not work orders because they never finish. They apply to every one that follows.

- **`TESTING.md` and `CHANGELOG.md` accrete.** Every work order adds its acceptance lines and its
  changelog entry as it lands. A checklist written at the end documents what you remember.
- **The home screen accretes.** Every phase adds its line to WO-1.10's screen rather than deferring
  it to Phase 6.
- **The consent screen stays at one scope.** `drive.file`. Not `spreadsheets`, not a mail scope,
  not a backend.
- **No dependencies, no framework, no bundler, no linter, no test framework.** The service worker
  is the only build-adjacent piece.
- **No merge field, log line, print surface, or export ever emits accommodation, medical, or plan
  data** — except the JSON backup, which says so in its own UI.
- **Roll Call! stays deployed** until Planbook has survived a full term.
- **Every new control appears in the `@media (pointer: coarse)` block** with a 44px minimum.
