# Changelog

Notable changes to Planbook, newest first. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/); versions, once they exist, follow
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

**Nothing has been released.** Everything lands under `## [Unreleased]` until the 1.0.0 call,
which is made against the criteria in `plans/ROADMAP.md` → "What 1.0.0 means" rather than on how
finished the app feels.

An entry goes in as the work lands, per the maintenance protocol — a changelog written at the end
records what someone remembered.

## [Unreleased]

### Drop lowest is set per quarter — 2026-11-26

WO-3.83. `CACHE` v214.

- **Each category in *Categories & weights* now has a *drop lowest* line with one box per quarter**
  — Q1, Q2, Q3, Q4 — so a category can drop the lowest quiz in one quarter and the lowest two in
  another.
- **A count set before this build still applies to every quarter** and shows in every box. Changing
  one quarter's box leaves the others as they were, so a quarter already keyed into Blackbaud does
  not move.
- **Copying a class carries each quarter's count to the copy.**

### The overdue tone is on by default again — 2026-11-26

WO-2.57. `CACHE` v213.

- **A device that has never touched *Sound alerts* now plays the low pulse** when a hall pass reaches
  five and ten minutes, as it did before the tone was withdrawn on 2026-08-16. It came back after a
  two-week trial on the teaching iPad in which every overdue pass chimed (2026-11-04). The setting
  kept its name, so a device whose teacher switched the sound off stays silent. Nothing about the
  tone, its thresholds, the card colour or the spoken announcement changed.
- **One edge to know:** in a browser that cannot keep settings — Safari's private window — the tone
  now plays and cannot be kept off between launches, because the setting falls back to its default.

### The harness stopped failing on a word Edge changed — 2026-11-26

WO-3.82, out of WO-2.57's verdict. No app change, no `CACHE` bump.

- **One check of the assignment list's + New button compared a word, and Edge changed the word.** Since
  late November Edge reports `justify-content: flex-end` as `flow-end`, so the check went red for every
  work order with the button exactly where the drawing puts it. It now asserts the button's position
  from both sides — right edge on the row's edge, slack on the left — and compares the word only to the
  browser's own reading of `flex-end`, so the next re-spelling is not a red run, and a stylesheet rule
  genuinely winning still is.

### The harness now hears the whole overdue tone — 2026-11-06

WO-2.65. `CACHE` v212. Nothing audible changes.

- **The alert's log entry records every note as it was set on the audio nodes** — pitch, wave,
  offset, length, loudness, attack — and the harness checks all fourteen notes of the two tones
  against the low pulse's table, so a later edit to any one of them can no longer pass unnoticed.

### The overdue tone is now the low pulse — 2026-11-05

WO-2.64, owner-directed. `CACHE` v211.

- **The overdue hall-pass tone is now a soft, low "ba-dum"**: three pairs when a pass crosses five
  minutes, four quicker, higher pairs at ten. It replaces the buzzy square-wave beeps lifted from
  Roll Call!. The owner chose it from seven candidates on `tools/tone-audition.html`, and heard it
  on the iPad the same day.
- **Sound alerts still default off.** Turning them on for everyone is WO-2.57, which this unblocks.
- `tools/audio-probe.html` plays the new pattern, so it still matches the app.

### The day-by-day grid centres its marks under their dates — 2026-11-04

WO-2.63. `CACHE` v210.

- **The attendance record's *Day by day* tab now centres each date over its column and each mark
  under its date**, on screen and on paper, as its stylesheet always intended. A table-wide left
  alignment had been outranking it, so every mark sat at the left edge of its column. Names still
  read down the left edge.
- **The harness now checks the alignment of the column, not the mark** — every date head and mark
  cell must compute `center` and the names `left`, on screen and under each print flag.

### A copied class keeps each category's drop lowest — 2026-11-03

WO-3.71, owner-directed. `CACHE` v209.

- **Copying a class now carries each category's *drop lowest*** along with its name and weight, so
  a copy of a class whose Quizzes drop their lowest score drops it too. A category that drops
  nothing copies with no setting at all, and so does one holding a value the grade never used.

### A page that never booted now says what it was handed — 2026-11-03

WO-1.92. Harness only — nothing in `src/`, `sw.js` or `index.html` moved, so no `CACHE` bump.

- **When a reload's page fails to start, the failure now lists what each module delivered:** its
  status and size, whether the service worker or the network answered, and what the worker held,
  compared against the run's first load. Until now the commonest version of this failure said
  nothing at all. It reads only, and it adds no retry and no longer wait.
- **The cause is still open.** The failure did not recur in six full runs or a 400-reload soak; the
  earlier logs put it at about one full run in twelve, always late in the run.
- **One limit, known:** the new message has been proved only against a module blocked outright. A
  stale module served with status 200 and the same size would look normal to it.

### The harness's own reloads now fail where they fail — 2026-11-03

WO-1.93. Harness only — nothing in `src/`, `sw.js` or `index.html` moved, so no `CACHE` bump.

- **About a hundred section reloads threw away `waitForBoot()`'s answer.** A reload that never
  booted let the section carry on and fail somewhere unrelated, with an error that named nothing.
  All 101 now go through a new `h.mustBoot()`, which stops at the reload and says how far the page
  got — whether its code ran, and any error the page reported.
- **The cooldown section's own `reload45()` now goes through the shared `h.load()`**, and opens
  `index.html?door=skip` rather than reloading whatever page it was on.
- **The sections that expect a failed boot were left alone** — they read the answer rather than
  discarding it. Three full runs on one tree, each 2205 of 2205.
- **One limit, known:** eight helper reloads sit inside a `finally`, so a boot failure there now
  replaces whatever error the `try` had already raised.

### The harness stops handing sections a page that never started — 2026-11-02

WO-1.91. Harness only — nothing in `src/`, `sw.js` or `index.html` moved, so no `CACHE` bump.

- **`verify-shell.mjs`'s shared `load()` no longer sleeps a fixed 800ms** and then returns whether
  the app booted or not. It waits until the old page is gone and the new one has booted, and gives up
  after 10 seconds.
- **A page that never boots now fails at the reload**, naming how far it got and quoting the
  exceptions and error-level log entries the page reported. Before, the section carried on and threw
  a confusing `TypeError` three reads later, which is what `verify/sync-button.mjs` kept doing.
- **The suspicion that it was reading the page it had just left was wrong**: in 256 tries it never
  did. The real cause was the thrown-away `false`.
- **The flake itself is not cured.** A fresh document failed to boot in 2 of 6 full runs that day.
  Booked as WO-1.92 (why) and WO-1.93 (the hundred section reloads that still discard the answer).

### The front-door harness waits for the page instead of guessing — 2026-11-02

WO-1.90. Harness only — nothing in `src/`, `sw.js` or `index.html` moved, so no `CACHE` bump.

- **`tools/verify/front-door.mjs` no longer sleeps a fixed 400ms or 250ms** after a navigation.
  Every navigation now marks the page it leaves, and each check waits until that page is really
  gone. The 12-second budget is unchanged.
- **A boot that fails now reads as `failed` straight away** instead of as a 12-second `timeout`,
  and the installed-launch check records how far the page got, so if it goes red again the line
  says why.
- **The single timeout on record was never reproduced** (0 in 315 scripted launches), so three
  green runs prove the fix breaks nothing rather than that it cures anything.

### Every report's numbers sit under their own heads — 2026-11-01

WO-2.62. `CACHE` v207 → v208.

- **Each count is now right-aligned under its own column head** in the attendance record's
  *By student* tab, the student page's term table and day by day, and both hall-pass tables.
  Before, every count sat one column to the left of where it seemed to belong.
- **On a printed grade sheet, *Student* sits over the names and *Grade* over the totals.**
- **A term with no recorded meetings shows `—`** in its Attendance column instead of a sentence that
  spilled into the Meetings column; a screen reader still says *No recorded meetings*. The student
  page's attendance title still uses the sentence, and so do emails.
- The student page builds its term row with the same code as the attendance record, so the two
  tables cannot drift apart.

### Missing work filed under no category is listed — 2026-11-01

WO-3.81. `CACHE` v206 → v207.

- **Work marked missing in an assignment that isn't in any category now shows up wherever missing
  work is listed**: the student's *Missing work* card and its count, the student CSV,
  `{{missing.list}}` and `{{missing.count}}` in drafts, and the concern list's missing-work rule —
  under *no category*.
- **In a points class it counts as the zero it already was in the grade. In a weighted class it is
  listed and counted as missing, and the card says it is *not in the grade***, because uncategorized
  work carries no weight there. No grade or *what it would take* figure changes.

### A held column filed under no category stays in sight — 2026-11-01

WO-3.80. `CACHE` v205 → v206.

- **Holding an assignment that isn't in any category no longer makes it vanish.** Its blanks and
  excused cells are listed with your other held work — on the home card, in *Waiting to be graded*,
  on the student's held card and in the student CSV — under *no category*, after the class's own
  categories.
- **The hold still counts toward nothing**: no grade or *what it would take* figure moves, and
  *N to grade* reads the same before the hold, during it and after you commit. The hero's *· N held*
  and the held card are built from one list, so they always agree.

### Work filed under no category now counts as work to grade — 2026-11-01

WO-3.76. `CACHE` v204 → v205.

- **The home card's *N to grade* and the *Waiting to be graded* list now include blanks in
  assignments that aren't in any category**, in both weighted and points classes. The list names
  them *no category*, the same words the *Record grades* dialog uses, so the card, the list and the
  dialog's empty-box count agree.
- **Grades and *what it would take* figures are unchanged**, and a held column filed under no
  category still counts toward nothing.

### The cooldown harness waits for the page instead of guessing — 2026-11-01

WO-1.89. Harness only — nothing in `src/`, `sw.js` or `index.html` moved, so no `CACHE` bump.

- **`tools/verify/cooldown-quiet.mjs` no longer sleeps a fixed 600ms** after a reload or before
  tapping a class card. It waits until the reloaded page has really replaced the old one, and until
  the card is on the screen, and still fails loudly if the card never appears — now saying whether
  the class was missing from storage or only from the screen.
- **The flake was never reproduced on demand** (0 in 293 scripted reloads), so three green runs
  prove the fix breaks nothing rather than that it cures anything; the next few runs under load are
  the real test.

### The student report lists excused work, with any score it kept — 2026-11-01

WO-3.70. `CACHE` v203 → v204.

- **A student's report now has an *Excused* card** listing each piece you excused them from, with
  the score the cell kept shown the way the grade sheet shows it: `Ex (62)`, or `Ex` alone. Its CSV
  carries the same rows, as `excused` or `excused — 62 kept`.
- **None of it counts** toward the grade or toward *what it would take to move*. An excused cell in
  a column you are holding is listed once, with the held work, as *excused, 62 kept*.
- **A student with nothing excused** gets exactly the report and file they got before.

### *What changed* names the cause honestly, and a recording closes the edit window — 2026-11-01

WO-3.79. `CACHE` v202 → v203.

- **When no score moved, the Record dialog no longer blames a class setting alone.** It now reads
  *No score changed. Something else did — weights, the letter scale, drop lowest, or an
  assignment's points, category or term, or one held or deleted*, because a deleted or re-filed
  assignment moves a grade too and keeps no history to name.
- **Recording a quarter and then fixing a typo now names both values** — *4 → 9 of 10* — instead of
  saying the earlier value is not known. A recording is now a version boundary in a score's
  history, the way a commit already was, so the first edit after it keeps what the recording saw.
  A recording of another term or another class does not count, and the past-due sweep marking
  *missing* just after a recording keeps it too.
- **Two recordings either side of a daylight-saving change** are now ordered by when they actually
  happened, not by how their timestamps sort as text.

### The Record dialog says which score changed — 2026-10-31

WO-3.75. `CACHE` v201 → v202.

- **When a recorded quarter stops matching, the Record dialog now says why, under *What changed***:
  each score that moved since the recording, from what it held then to what it holds now — *Act 2
  quiz (Exams): 4 → 9 of 10*, which is the line a Blackbaud grade-change form asks for. Two edits to
  one score are one line, recorded value to latest.
- **When no score of a student's moved**, one line says a class setting did — weights, the letter
  scale or drop lowest — because those keep no history to name.
- **A score changed within five minutes of the recording** says its earlier value is not known
  rather than guessing, and a held column is never listed. Under a projector the dialog still
  refuses.

### A changed quarter tells you when you leave it, and All classes says what still needs recording — 2026-10-31

WO-3.74. `CACHE` v200 → v201. Read on the iPad by the owner.

- **After a quarter is recorded, a change that moves a grade now opens *Quarter 1's grades have
  changed* when you leave it** — for another term, another class or All classes — and never while you
  are still correcting scores in it, so three corrections are not three interruptions.
- **A change made from elsewhere** — a setting changed from Quarter 2, a sync from the other device —
  opens it the next time the class is opened. Each change is shown once; a relaunch may show it once
  more, because nothing about the notice is stored. Never under a projector: it waits for the next
  opening with presentation mode off.
- **All classes carries a bar naming every class with a quarter to record**, with a button per class
  that opens its Scores on that quarter with the Record dialog up — on the newest quarter waiting,
  when there are two. It names classes and counts, never a student.

### The record bar's order is tested where the orders disagree — 2026-10-31

WO-3.78. A test-only change: nothing in the app moved, and no `CACHE` bump.

- **The bar's *newest first* is now checked against quarters whose list, name and end-date orders all
  differ.** Every earlier check used two quarters on which all three orders agreed, so a change that
  sorted the bar by quarter name or by end date would have passed unnoticed, and the bar would have
  sent a teacher to the wrong quarter first. The bar must follow the class's own term list.
- **Shown red against a sort by name and a sort by end date**, both reverted.

### The record bar names every quarter that needs it — 2026-10-30

WO-3.77. `CACHE` v199 → v200. Read on the iPad by the owner, in portrait and landscape.

- **The bar on a class's screens now has one line per quarter that needs recording**, each with its
  own *Record Qn grades* button. Until now it named one quarter, always the earliest, so a Q1 never
  recorded held the bar all year with Q2, Q3 and Q4 hidden behind it, and a Q1 correction in January
  hid that Q2 had just ended.
- **Unrecorded quarters come first**, because a whole quarter missing from Blackbaud matters more
  than a correction to one already there. Within each, the newest quarter comes first.
- **Recording a quarter removes its line only.** With one quarter waiting, the bar looks exactly as
  before, and under a projector it still names no student.

### Record Q1 grades: a bar on the class's screens, and the dialog it opens — 2026-10-29

WO-3.73, the screen half of WO-3.72's record. `CACHE` v198 → v199. Read on the iPad by the owner the
same week, in portrait and landscape.

- **When a quarter ends, every screen of that class carries a bar until its grades are recorded.**
  It reads *ends today* on the last day and *has ended* afterwards. It has no ✕: it goes when a
  recording matches. It appears on Attendance, Assignments, Scores, Student detail and Signals, and
  not on the calendar or Home, where WO-3.74 will draw its own.
- **Its button opens a list of every graded student in grade-sheet order**, the order Blackbaud is
  keyed in, with the empty boxes, any held column by name, and, in a weighted class, any work filed
  under no category that holds scores or missing marks, which are not in those grades.
- **If a recorded grade later moves, the bar says how many students changed**, and the dialog lists
  only those students, recorded beside now — a letter change bold, a percentage-only change quiet.
  Recording again clears the bar. Nothing is locked: a recorded quarter can still be edited.
- **Empty boxes in work filed under no category are now counted**, in either grading mode, and
  named under *no category*. No projection's figures moved.
- **The bar names no student, so it stays up under a projector; the dialog refuses there** and
  names the control that turns presentation mode off.

### The four whole-file no-writer checks see more than dotted writes — 2026-10-26

WO-1.87, out of WO-1.84's probe. Harness and comments only: the one `src/` change is a comment in
`src/contact-history.js`, committed under the comments-only trailer, so there is no `CACHE` bump.

- **The calendar-derived and outreach checks (§ 17 and § 24) shared a pattern that saw only
  `doc.name` and `d.name` followed by a write.** `delete doc.events`, `doc.events.length = 0`,
  `doc.events[0] = null`, `doc['events'] = []` and `.copyWithin(` all got past it. One widened
  pattern, in identical text in both, now refuses bracketed keys, index and `.length` writes,
  `delete`, compound assignment, `.copyWithin(`, and a reflective writer handed the document first.
  Both now also refuse `restoreDocument` and `adoptRemoteDocument`.
- **Before it landed, each guarded file was read against the widened pattern** for legitimate code
  it would wrongly refuse. Nothing matched: every write-shaped line in those files is on a local.
- **The contact-history check now asks a question the file can answer**, on the owner's ruling.
  The file never names the year, so it now refuses any `getDoc()` that is not handed straight to
  `visibleContactsFor(`. Before, it searched for three words and 47 of 50 shapes got past them.
- **The merge-field resolver's fourth claim says only what it searches**, on the owner's ruling:
  the named store calls, and no store import. Claims 1–3 and 5 are what guard that file.
- **What still passes is named in each fence**: a write through an alias, destructuring, a borrowed
  mutator, and a write split by a parenthesis, a comment or a line break. WO-1.84's probe was re-run
  and printed so it runs as printed. Every passing shape is filed under a family a fence names.
- **The log and term-record checks' words now match their patterns.** They no longer under-claim
  what they catch, and no regex moved.
- **`CLAUDE.md` and `AGENTS.md` now say what § 17 can see**, not that the derived module "holds no
  writer at all".

### The two append-only checks now refuse the three spellings their own words claimed — 2026-10-25

WO-1.88, out of WO-1.86's verdict. Harness only: nothing in the app changed, and there is no
`CACHE` bump.

- **WO-1.86's verifier found three spellings that got past the log and term-record checks while each
  check's title said it refused them.** In the log's check, `d.log[0] += 1` and `d . log = []` passed.
  In the term-record check, `delete` followed by a tab and `delete(d.termRecords)` passed, because
  its token wanted a space. Its comment said a `delete` "in any key form was already refused".
- **All three are refused now**, and so is an index write through a quoted key (`d['log'][0] = x`),
  in both checks. Each pattern reuses one WO-1.86 or WO-1.83 already argued. Each was first checked
  against the file it guards, and nothing there matches it but the create-on-first-write guards,
  which the checks lift out first.
- **`d . termRecords = []` was already refused**, and it was planted to make sure rather than
  assumed.
- **What still passes is named, including one family nobody had listed**: whitespace or a comment
  at any other dot or before a call's parenthesis (`d.log.splice (0, 1)`). It is left for its own
  work order rather than grown into this one.
- **This work order's own verifier then found more spellings that both titles already covered**, and
  planted two of them with the harness staying green: a parenthesised target (`(d.log) = []`,
  `(d.termRecords)[0] = x`) and a subscript that itself holds a bracket (`d.log[a[0]] = x`). Both
  checks now refuse them, in the dotted and the quoted-key form. The fix allows a close parenthesis
  in three places only: after the array's name, after a quoted key's closing bracket, and after a
  subscript. It also allows one bracketed subscript inside a subscript. Nothing else was widened:
  the `.length` patterns, the remover words such as `.splice(`, and the opening of a quoted key
  take no parenthesis. A subscript nested deeper than one level still passes, because a regex
  cannot count brackets to any depth, and both fence lines now name it. One false red is accepted
  in the term-record check: an arrow function whose parameter is named `termRecords` would now
  trip it. The file has no such parameter.
- **A second verifier pass then found the same hole one pattern over**, and the owner ruled to name
  it rather than chase it. `(d.log.length) = 0`, `(d.log.splice)(0, 1)`, `d[('log')] = []`, a `//`
  comment at the end of a line inside a write, and `d.log++` all got past, along with their
  `termRecords` twins. Each round had closed exactly the spellings it was shown, because a regex
  cannot follow JavaScript's parentheses or comments. So no pattern changed in this round. Both
  titles now promise only what the patterns hold, and both fence lines name what passes as a class:
  a parenthesis or a comment anywhere a pattern does not allow one, and `++` or `--` on the array
  or an entry. Closing that class means normalising the code before it is searched, which is left
  for its own work order.
- Every spelling was planted in `src/`, one per check per run, and each turned its own check red:
  four full harness runs in the first round and five in the correction round. All were reverted.
  Both tools are green at unchanged counts: 2117/2117 and 52 · 49 · 0 · 3.

### The two append-only checks now refuse what one token settles — 2026-10-25

WO-1.86, the second of WO-1.84's three recommendations. Harness only: nothing in the app changed,
and there is no `CACHE` bump.

- **The checks that `src/log.js` and `src/term-record.js` only append were each blind to shapes
  that empty or replace the collection.** The term-record check had never received the `.length`
  and quoted-key patterns the log's check gained in WO-1.83, so `d.termRecords.length = 0` passed
  it.
- **Both now refuse** compound assignment, every `delete`, `.length` decrements,
  `Reflect.set`/`deleteProperty`, `Object.defineProperty`, `Object.assign` and the two
  whole-document swaps by name. Each token was first checked against the file it guards, and
  neither file uses any of them. A red line now quotes what it matched.
- **What still passes is named in each check's own words**: computed keys, destructuring, index
  writes through a quoted key or an alias, edits to a stored entry, and mutators named by a string
  or borrowed.
- Every newly refused shape was planted in `src/` and turned its check red, then reverted. Both
  tools are green at unchanged counts: 2117/2117 and 52 · 49 · 0 · 3.

### The no-remover checks now say what they actually search for — 2026-10-25

WO-1.85, owner-directed, the first of WO-1.84's three recommendations. Prose only: no check
catches anything it did not catch before, nothing in the app changed, and there is no `CACHE`
bump.

- **"On any input" is gone from all six whole-file and append-only checks.** So are "could not
  write" and "nothing in the file could do otherwise". Each check now names what it searches for,
  and then, under *a fence, not a reading*, the families of shapes WO-1.84's table showed getting
  past it: bracketed and computed keys, compound assignment, destructuring, writes through an
  alias, `.length` writes, `delete`, the reflective writes, and the two whole-year swaps.
- **The contact-history check says plainly that it searches three words**, in
  `src/contact-history.js`, a file that imports the store. It also says that `src/log.js` is
  searched by a different check.
- **§ 30 names the four reflective writes it cannot see**, and the front-door check names the
  store function imported by name.
- **The § 17 paragraph in `tools/README.md` no longer counts the writer names.** It said
  "eleven", and the list holds twelve.
- **`CLAUDE.md` § Data no longer says the § 17 grep proves nothing could write "on any input".**
  The broader overclaims outside this work order — the § 17 and § 24 banners, the README row — are
  added to WO-1.87, which widens the pattern they describe.
- Both tools are green at unchanged counts: 2117/2117 and 52 · 49 · 0 · 3.

### Every check that refuses a remover has been read against one list of removers — 2026-10-24

WO-1.84, owner-directed, out of WO-1.83's verdict. This is an inventory, not a repair: nothing in
the app or the harness changed, and there is no `CACHE` bump.

- **Eight checks were found that guard a file by searching its text** for a writer, a remover or a
  mutation. Six were already known. The search added § 30's writer exception and the front door's
  "writes nothing". The contact-history check turned out to search `src/contact-history.js`, not
  `src/log.js` as the booking said.
- **Each was run against the same 52 ways of removing, overwriting, reordering or adding to a
  collection**, using the check's own code with one shape planted in memory. Nothing was planted
  in `src/`.
- **Every one of them has shapes that get past it, and every one claims more than it checks**,
  two of them only narrowly. The harshest gaps:
  - The quarter-record check still passes `d.termRecords.length = 0` and a bracketed key, the two
    holes WO-1.83 closed in the log's check.
  - The calendar and outreach "no writer" checks pass `delete`, `.length = 0` and index writes.
  - The contact-history check, which says "could not write on any input", searches for three
    words.
- **Fixing them is a separate decision.** `TESTING.md` § WO-1.84 ends with a recommendation for
  three work orders: one prose-only, one for the two append-only checks, and one for the four
  whole-file ones. **The owner booked all three on 2026-10-25** as WO-1.85, WO-1.86 and WO-1.87.
  The prose-only one lands first.

### The log's append-only check closes the two holes it named — 2026-10-24

WO-1.83, owner-directed, out of WO-1.82's verdict. Harness only; nothing in the app changed and no
`CACHE` bump.

- **Emptying the log in place now turns the check red.** Setting `.length` on anything in
  `src/log.js` (`d.log.length = 0`, or `-=`) is refused by name, and a read such as `.length === 0`
  is not.
- **So does a reassignment written with brackets** — `d['log'] = []`, with any kind of quote — which
  the dotted-name search could not see.
- **Two in-place overwrites joined the list**, `.fill(` and `.copyWithin(`, and nothing else did:
  `.sort(` and `.reverse(` reorder without removing, and were left out on purpose.
- **The check still says what it does not catch**, and the list is new: `d.log.length--`, an index
  write through an alias, `d['log'][0] = x`, a key held in a variable, and `Object.assign`.
- **That list is not yet complete, and WO-1.84 is booked to find out how far it falls short.** The
  verifier got `d.log += ''` and `[d.log] = [[]]` past the check as well. On the owner's ruling, the
  next step is an inventory rather than a third patch: every check in the harness that refuses a
  writer or remover by searching source text gets read against one list of shapes, and the
  correction is booked from the results.

### The log's append-only check actually checks — 2026-10-24

WO-1.82, owner-directed, out of WO-3.72's result file. Harness only; nothing in the app changed and
no `CACHE` bump.

- **Three regexes in the check had lost their backslashes since WO-4.4**, so the part meant to catch
  a reassignment of the log, or a write into it by index, could never fire, and the guard it reported
  read "not present" on every run with nobody reading it. All three are repaired.
- **The create-on-first-write guard is counted, not printed** — exactly two, one per writer — so a
  writer that loses its guard turns the check red. Planted removers now turn it red by name.
- **The check says what it does not catch.** Two ways of emptying the log still pass it —
  `d.log.length = 0` and a bracketed `d['log'] = []` — and its line now says *a fence, not a
  reading* and names both. Closing them is booked as WO-1.83.

### A quarter's grades can be recorded, and the app can tell when they stop matching — 2026-10-23

WO-3.72, owner-directed, from the closing-a-quarter thread. `CACHE` v198. No screen yet — the bar and
the *Record Q1 grades* dialog are WO-3.73.

- **A class's quarter can be recorded**: every graded student's percentage and letter, as the grade
  engine has them, and when. Recording again keeps the old one and the newest wins; nothing deletes
  a recording, and a recorded quarter stays fully editable.
- **Whether a quarter still matches is worked out every time and never stored.** A changed score,
  weight, letter scale or drop count shows up as the exact students whose percentage or letter moved —
  a move inside one letter counts. A student who has left the class is left out (the owner's ruling).
- **The empty boxes in a quarter are counted** — no score and not X or M, a late mark alone included,
  a dropped cell and a held column never — with the categories they are in. Work filed under no
  category is not counted yet; the owner ruled it in, and it lands with WO-3.73.
- **Old backups restore as unrecorded**: the record is written only when used, and the schema did not
  change. The privacy policy and the FERPA document now list the recorded grades among what is stored.

### A category can drop each student's lowest scores — 2026-10-23

WO-3.69, owner-directed. `CACHE` v197.

- **Set *drop lowest* beside a category's weight**, in either grading mode, and each student's lowest
  N scores in it stop counting. The drop is worked out every time and never written into a cell, so a
  later, lower score takes it over by itself.
- **Dropped scores stay on the Scores screen**, struck through and tagged *dropped*. The grade sheet
  and its CSV print them as `Dr (62)`, and student detail lists them on a *Dropped from the grade*
  card. Every screen asks the engine's `isDropped()`, so none of them can disagree with the grade.
- **A score marked missing is never dropped, extra credit is never dropped, and each student's best
  score is always kept.** *A run of low scores* still notices a dropped score.
- **Old backups restore and grade as before**: the setting is a key written only when used, and the
  schema did not change.

### An excused cell keeps the score it had — 2026-10-22

WO-3.68, owner-directed. `CACHE` v196.

- **Excusing a scored cell no longer erases the number.** It stays in the cell, struck through, and
  counts toward nothing, in both grading modes. Press X again and it counts.
- **Typing into an excused cell changes the kept score and leaves it excused**; emptying the field
  clears the score and keeps the flag. `missing` is unchanged.
- **The grade sheet and its CSV print it as `Ex (62)`**, the legend says the score is kept and not
  counted, and the score history reads "Excused, 62 kept".
- **The engine was not edited**: it already ignored a score on excused work, and a mutation that
  made it count one turned the grade checks red. Old backups restore and draw as before; scores
  erased by earlier builds are not recovered.
- **The student report does not list excused work yet**, so it shows no kept score. That is
  [WO-3.70](plans/work-orders/phase-3-gradebook.md#wo-370--the-student-report-lists-excused-work-with-any-score-it-kept),
  booked the same day.

### WO-3.66's no-roster check now tests the Scores screen's own paint — 2026-10-13

WO-3.67, out of WO-3.66's verdict. Test-only: nothing in `src/` moved, no `CACHE` bump.

- **The check that the "saved without a name" line draws on a no-roster class's Scores screen now
  empties that screen's line itself and arrives from home**, through the class card, with no
  assignment list drawn on the way. So it fails if Scores ever stops drawing the line on its own.
  Before, it could pass because the list had drawn the line first.
- **Mutation-proved**: with Scores' `paintListNote()` call deleted, the check goes red.
- **No route through another class or term was used**, because that render drops the note. The first
  dispatch failed on exactly that. Nothing a teacher sees changed.

### The sweep refuses an import loop in `src/` — 2026-10-12

WO-1.81, out of WO-3.66's verdict. Tooling only: nothing in `src/` moved, no `CACHE` bump.

- **`wo-sweep.mjs` § 33 fails on an import loop among the modules in `src/`.** Six work orders had
  each held that rule with their own Acceptance line and a throwaway script. Now every sweep reads
  the static imports, the re-exports and the literal dynamic imports, with comments stripped.
- **A loop is named in full**: every module in order, back to the first, with the line of each
  import, so you can see where to cut it.
- **It refuses to pass on an empty read**, and prints how many modules and imports it read. Today
  that is 64 modules and 359 imports.
- **It reads text, so a module path built at run time gets past it**, and the check's banner says
  so. § 31's comment-stripping scanner is now shared with it, and the sweep has 52 checks.

### A nameless assignment closed from Scores says so on Scores — 2026-10-12

WO-3.66, the Scores screen's case of WO-3.58's rule. `CACHE` v195.

- **Close a new assignment from Scores' + New assignment without naming it, and the amber "saved
  without a name" line now appears on Scores**, under the past-due prompt and above the summary row.
  Before, it was drawn only on the assignment list, so a teacher on Scores saw nothing.
- **A new assignment that lands in another term says so in indigo on Scores too**, as the list does.
- **It is one note, drawn on both screens.** Opening the editor again clears it from both, and another
  class or term never shows it.

### The grade sheet says what is wrong before you print it — 2026-10-12

WO-3.65, the third case of WO-3.58's rule. `CACHE` v194.

- **When the category weights do not add up to 100, the warning that there is no grade now sits
  above Print and Download CSV** instead of under them.
- **So do the sentences for a sheet with nothing on it** — no class open, nobody on the roster,
  nothing assigned this term.
- **The sheet itself, and what comes out of the printer, are unchanged.**

### The move confirm's note and the categories panel's error line draw above their buttons — 2026-10-12

WO-3.64, the second case of WO-3.58's rule. `CACHE` v193.

- **The move confirm's *To change the date instead…* note now sits above *Move it* and *Keep it*,**
  not under them. Its wording did not change.
- **Categories & weights' error line moved up to sit under the weights total, above *Add a
  category*,** instead of at the very foot under both hints. It still says nothing, because nothing
  in the app has ever written to it. The owner chose to keep it rather than delete it, so a future
  refusal has the right place to appear.

### The assignment editor's messages draw together, just above its buttons — 2026-10-12

WO-3.63, the first case of WO-3.58's rule. `CACHE` v192.

- **The *needs a name* refusal now sits directly above Done**, not under it where it was easy to
  miss — from Done and from *Copy into other classes…* alike. It is not beside the Name field, by
  the owner's ruling, and on the iPad it stays in view with the keyboard up.
- **The amber *no term holds these dates* note sits just above it**, so the editor's two messages
  are in one place. Neither message's wording or colour changed.
- **The accommodation prompt did not move**: it is a panel about its category, not a message.

### The dialogs behind Assignments and Scores are read together, and a layout is ruled — 2026-10-12

WO-3.58, owner-directed, out of WO-3.56's iPad reading. A design review; nothing in the app changed
and no cache bump.

- **One drawing, `design/mockups/dialog-messages.html`, shows all ten dialogs** reached from the
  Assignments and Scores screens, each with its messages outlined as it ships and as proposed.
- **The rule: a dialog's messages draw above its buttons, together.** The editor's *needs a name*
  refusal moves from under Done to just above it. Six of the ten already comply and do not move.
  "Together" means above the buttons, not one fixed spot, and a copy line's own flag stays on its line.
- **The Scores screen gets the nameless warning in its notice band at the top** (S1), drawing the
  whole note the assignment list keeps, including the indigo *moved* line. A note scrolled off screen
  on a long list is accepted as it is.
- **The build is booked as four small rows**: WO-3.63 (the editor), WO-3.64 (the move confirm and
  the categories panel), WO-3.65 (the Grade sheet) and WO-3.66 (the Scores screen).

### Nothing lets a file count creep back into the harness's prose — 2026-10-12

WO-1.80, out of WO-1.79. Tooling only; nothing in the app changed and no cache bump.

- **`wo-sweep.mjs` § 32 reads the two passages WO-1.79 cleared** — the header comment in
  `tools/verify-shell.mjs` and the sentence in `tools/README.md` saying what the call-site count
  spans — and fails if a count of files comes back, in digits or in words, even one that is right
  today. If either passage is reworded so the check can no longer find it, it fails and names it.
- **The README's dated ledger, which records the harness's size on the days it changed, is left
  alone** — the check's anchors are narrow enough to miss it, and nothing was rewritten to pass.
  It is a fence, not a reading: a count two words from its noun, or anywhere else in either file,
  goes unseen.

### The Scores column head gets lighter, and the name column narrower — 2026-10-12

WO-3.62, owner-directed. The last of three passes that tidy Scores. Shell cache v190 → v191.

- **Each assignment head is four lines, not five**: the name, *out of 10 · due Sep 7* on one
  line, the category chip, and Hold. A past-due date is still amber.
- **The assignment name wraps to two lines** before it is cut off with "…". Most columns are
  narrower than the name's limit, so names of a few words often take two lines.
- **Tapping the name opens the assignment editor** for that assignment, as the name does on
  Assignments.
- **Hold stays under the category chip on every column**, and a held column shows *Held* and
  *Commit* in the same place.
- **The student name column is 168px on the laptop as well as the iPad**, down from 190 on the
  laptop. The grade and category-average columns, and the scroll padding that keeps the cell you
  are in from hiding behind them, moved with it.

### The Scores keys open a dialog, and Clear and Note get a key — 2026-10-12

WO-3.61, owner-directed. The second of three passes that tidy Scores. Shell cache v189 → v190.

- **⌨ opens a dialog, *Entering scores from the keyboard*,** in the same rows Attendance's keys
  dialog uses. The strip that unfolded inside the panel is gone.
- **`?` opens it from the Scores screen, including from inside a score cell**, and closing it puts
  you back in that cell. Nothing is typed into the cell.
- **C clears the cell**, score and mark together, exactly as the Clear button does. **N opens the
  cell's note**, exactly as the Note button does, and does nothing under presentation mode, where
  the Note button is hidden. Ctrl+C still copies.
- **The flag bar reads *Clear (C)* and *Note (N)***, beside L, M and X.
- **The first hint under the grid is two sentences and points at ⌨.** It now says Escape does
  nothing *on the grid*; the dialog's last row says Escape closes it.
- **Escape does not close the note panel** — only *Done* does. That was measured, not changed, and
  the dialog's N row says *Done* rather than the drawing's *Enter or Esc*.

### The top of the Scores screen matches the other class screens — 2026-10-12

WO-3.60, owner-directed. The first of three passes that tidy Scores. Shell cache v188 → v189.

- **+ New assignment is at the right end of the summary row**, the place it has on Assignments. The
  row of action buttons that held it is gone.
- **The search row ends in Sort, ⌨ and 🖨**, as on Attendance. The keys and grade-sheet buttons are
  icons now and keep their words as labels.
- **Sort: Last / First reorders the grid only.** The printed grade sheet keeps surname order, the
  SIS's, and the sort goes back to Last whenever you change class.
- **The search box shrinks so the category pills start beside it.** It uses Attendance's widths,
  200 to 360px, rather than the drawing's, which left no pill on the box's line at iPad width.
- **The flag bar is now headed *The cell you are in* and sits directly over the grid.** The search
  box reads *Search students…*.

### The harness no longer says how many files it has — 2026-10-11

WO-1.79, owner-directed, out of WO-1.77's verdict. Tooling only; nothing in the app changed and no
cache bump.

- **`tools/verify-shell.mjs`'s header comment and `tools/README.md` no longer state how many check
  files there are.** Both figures were wrong — 75 and 91, against 93 on disk — and nothing in the
  repository checked either one. The sweep already counts the files from the harness's own section
  lists, so the prose now names none.

### The style guide's page draws the three dialog sizes — 2026-10-11

WO-1.78, owner-directed. Design files only; nothing in the app changed and no cache bump.

- **`design/style-guide.html` now shows Planbook's three dialog kinds** — a 480 confirm, a 640
  form and a 900 report — each opening from its own button and each labelled as Planbook's, not
  a suite rule. `design/style-guide.md` says the same.
- **A sibling app copying the page is told how to take them out**: both files list what to delete,
  ending with every sentence and comment that names them.

### Opening an assignment from the calendar shows it on its own list — 2026-10-11

WO-3.57, owner-directed, out of WO-3.56's verdict. Shell cache v187 → v188.

- **Tapping a due date on the calendar now moves the class's list to that assignment's term**, and
  remembers it. Before, the editor opened over whichever term the list was last on, so the work you
  had just edited could be nowhere on screen when you closed it.
- **The indigo note says the list moved**: *This list has moved to Quarter 2, the term "Persuasive
  essay" is due in.* For work filed in one term but due in another, it says *is filed in*, because
  that is the term the list goes to. No note when the list was already there.
- **Close it with no name and the amber warning leads that same line**, as it does from the list.
- **Known limit:** *+ New assignment* on the Scores screen still shows that warning only on the
  list, the next time you open it. Where it should appear on the grid is being decided with the
  rest of the dialogs.

### The assignment list sorts — 2026-10-11

WO-3.55, owner-directed. Shell cache v186 → v187.

- **Tap Assignment, Points, Assigned, Due or Entered to sort what is under each category.** A
  second tap reverses the order and a third gives your own order back. Categories stay in their own
  order; only the rows inside them move. Names sort the way you read them (Quiz 2 before Quiz 10),
  and an assignment with no date goes to the bottom either way.
- **While a sort is on, the ↑ ↓ arrows rest**, and **↺ Your order** appears to bring them back.
- **A sort is only a view.** It changes nothing in your gradebook, the Scores grid keeps its columns
  where you put them, and leaving the list, or changing class or term, returns your order.
- Sorted by Due, a row whose date you change moves when you close the editor, not while you type.

### The assignment list no longer slides sideways on a phone — 2026-10-11

WO-3.59, booked from WO-1.77's findings. Shell cache v185 → v186.

- **The page stays put at phone width; only the table scrolls.** A hidden "Actions" label meant for
  screen readers sat outside the table's scroll box and pushed the page 149px past the right edge of
  a 390px screen, so the whole screen dragged sideways under a thumb. The scroll box now holds it, and
  anything WO-3.55 later puts in that heading — a button included — is held the same way.
- Attendance and Scores were measured at the same width and never had the problem.

### The assignment list matches the other class screens — 2026-10-11

WO-3.54, owner-directed. Shell cache v184 → v185.

- **← All classes is at the right end of the title row**, where Attendance and Scores keep it, so the
  way home is in the same place on every screen of a class. **+ New assignment** moved down to the
  row above the list, at its right end.
- **Tap an assignment's name to edit it.** The Edit button is gone. Duplicate is now two squares and
  Delete a bin; both still say what they do to a screen reader, and both are full-size under a finger.
  ↑ ↓ are unchanged.
- **An empty category says so in its own heading**, in amber — *its 20% is shared across the others*,
  *0%, counts for nothing*, or in a class graded on total points *adds nothing until something is in
  it* — instead of a boxed bar underneath. **"Not in a category" does the same**, red in a weighted
  class and amber in a points class, and now says *tap its name to file it*.
- **The note under the list says in words what a tooltip cannot on an iPad**: tap a name to edit,
  Duplicate is the two squares, and an empty category does not count as a zero.
- The roster keeps *✎ · Edit · Remove* on purpose: those rows are people.

### Dialogs are as wide as what is in them — 2026-10-11

WO-1.77, owner-directed. Shell cache v183 → v184.

- **Every dialog is one of three kinds**: a confirm (480px), a form (640px) or a report (900px). The
  kind is written on the dialog itself, so the next one added has a rule to follow instead of a
  teacher to find it too narrow.
- **About, the assignment editor, Draft an email, Settings and the other forms move from 480 to
  640.** Duplicate goes from 880 to 900, beside the attendance record and hall passes. The Grade
  sheet keeps its 980 as the one stated exception. Confirms stay at 480.
- **A dialog nobody classified still draws at 480**, and the pre-deploy check fails it by name.
  `design/style-guide.md` § 5 states the three kinds and the rule.

### An assignment needs a name — 2026-10-11

WO-3.56, owner-directed. Shell cache v182 → v183.

- **Duplicate will not copy an assignment without a name.** The copy button stays disabled while the
  name is blank, and the note under it says why. A name of only spaces counts as blank. This applies
  both to a row's Duplicate and to the editor's *Copy into other classes…*.
- **Done will not close the editor on a blank name.** It says the assignment needs a name and puts
  the cursor in the Name field. Cancel on a new assignment still removes it.
- **Closing a blank editor another way keeps the work.** ✕, Escape or tapping outside save it as
  *Untitled assignment*, and an amber line under the list reads *"Untitled assignment" was saved
  without a name. Edit it to give it a name.*
- **An assignment that already has no name takes *Untitled assignment*** the first time it is opened
  to edit or to duplicate. A new assignment still opens with an empty name. Duplicate writes nothing
  until you copy, and then the original takes the same name as its copies, in one save (the owner's
  ruling, 2026-10-11).
- All 1957 harness checks pass under a fresh verifier. Read on the iPad by the owner. The refusal
  draws under the dialog's buttons, where it is hard to see. That is booked as **WO-3.58**, a review
  of where messages go in the Assignments and Scores dialogs. **WO-3.57** is booked to check whether
  the amber line can be missed when the editor is opened from the calendar.

### The roster dialog is wide enough for its rows — 2026-10-10

WO-1.76, owner-directed. Shell cache v181 → v182.

- **Roster & contacts now opens at 640px on a laptop and an iPad**, instead of the 480px every other
  dialog uses. A long name, the "also in" note, the support dot and ✎ · Edit · Remove all fit on one
  line. On a phone the dialog still fits the screen.
- Every other dialog, including confirms and the single-student form, stays at 480.
- **The support dot stays immediately left of ✎**, as it was. The extra width goes to the name
  column, so the dot sits beside the buttons rather than the name, and the owner ruled on the iPad
  that this is where it belongs. Presentation mode still removes it.
- `tools/verify/roster-width.mjs` measures the width, the one-line row and every other dialog's 480.
  All 1950 harness checks pass under a fresh verifier, and a planted fault that widened every dialog
  turned six checks red. Read on the iPad by the owner the same day, including a student in many
  classes.

### A roster row's "also in" note sits under the name — 2026-10-10

WO-1.74. Shell cache v180 → v181.

- **A student you share with another class no longer has a row twice as tall as everyone else's.**
  The note naming their other classes is set in grey under the name, and ✎ · Edit · Remove stay on
  the name's line. At 480px a three-class row and a one-class row are both 50px.
- Rows for students in only one class no longer carry an empty note.
- `tools/verify/roster-who.mjs` measures both. All 1942 harness checks pass under a fresh verifier,
  and three planted faults were each caught.
- **Known limit:** the equal height holds while the note fits on one line (about 210px at 480px).
  Long class names or a fourth class wrap it, which belongs to WO-1.76, the roster dialog's width.

### The sync button stays off the top row at phone width, measured — 2026-10-10

WO-1.73, owner-directed. Nothing in the app changed; the shell cache stays at v180.

- **WO-1.71 took a control out of the header's top row, so we measured whether the sync button now
  fits at phone width.** It does not: at 390px the row has 55.92px spare, the sync button and its gap
  need 50, and the 5.92px left over is under the 8px the owner ruled a fit must leave. Below the
  breakpoint the row stays Backup · Presentation · Year · About, and About keeps the badge — WO-7.5's
  ruling stands.
- `tools/verify/sync-button.mjs` now prints the spare width and goes red if the row ever has room, so
  the question gets asked again rather than forgotten. All 1937 harness checks pass under a fresh
  verifier; read on the iPad by the owner the same day.
- **Found, not booked:** at 320px (Slide Over), the 📓 sits about 6px under Backup in the row that
  already ships, and no overflow check sees it. One measurement by the implementer, not repeated.

### A dialog opened from Settings has a way back to it — 2026-10-10

WO-1.72, owner-directed, from `design/mockups/settings-hub.html` frames D and E. Shell cache v179 → v180.

- **Roster, Classes and terms and Your details now show "‹ Settings" in their header when you opened
  them from Settings.** It takes you back to Settings, on the row you came from, so setting up the
  roster, the classes and the templates in one sitting no longer starts again at the gear each time.
  ✕ and Done still close all the way.
- Opened any other way, such as the + tab or the dialogs inside them (Edit student, Categories), there
  is no back button, because there is no Settings to go back to.
- `tools/verify/settings-back.mjs` is new. All 1935 harness checks pass under a fresh verifier, and
  five of six planted faults failed as predicted; the sixth led to a sharper check. Read on the iPad
  by the owner the same day.

### The roster dialog's width is booked — 2026-10-10

Owner-directed, out of WO-1.71's iPad reading. Nothing in the app changed.

- **The support dot sits awkwardly in the roster dialog**, which still draws at the 480px every
  dialog starts from. Booked as
  [WO-1.76](plans/work-orders/phase-1-shell-store-roster.md#wo-176--the-roster-dialog-is-wide-enough-for-its-rows):
  a width of its own, the way WO-2.59 widened the attendance dialogs, after WO-1.74 moves a row's
  *also in* note under the name. The width, whether any other dialog widens with it, and whether the
  dot moves are the owner's to rule at dispatch.

### The header keeps what is used in class, and the rest goes behind a gear — 2026-10-10

WO-1.71, owner-directed, from `design/mockups/settings-hub.html`. Shell cache v178 → v179.

- **The header's top row reads Backup · Sync · Presentation · Year · About**, and the row below
  holds the class tabs, the terms and one gear. Roll Call!'s orange rule now runs under the header
  on every screen.
- **The gear opens Settings**: Roster and contacts (naming the class it will open on), Classes and
  terms, Message templates, Your details (now with a person icon), and Sound alerts as a switch.
  The + tab still adds a class in one tap.
- The sound control left the header, so a silenced device no longer shows it at a glance. An overdue
  pass is still announced and still tints its card.
- `tools/verify/settings-hub.mjs` is new; 1927 harness checks green, and a fresh verifier's three
  mutations all bit. Read on the iPad by the owner the same day, upright and lying down.

### The self-check proves the other half of the shared-box excuse — 2026-10-10

WO-1.70, booked out of WO-1.68's verifier. Tooling only; nothing in `src/` moved.

- **`wo-gate.mjs --self-check` now plants an excuse in `SHARED_BOXES` that names a work order which
  does not claim the box**, and proves `--audit` reports the box as one problem and names the excuse
  as *not this set* — still used, so never called stale. Until now that half of the set test was
  proved by nothing: deleting `ex.ids.every(id => set.has(id))` left all 52 plants green.
- No change to the check itself; the plant went green against the script as it stood. The count is
  **53 plants**, in `tools/README.md` and the self-check's coverage print-out.
- A fresh verifier deleted the conjunct on a scratch copy and watched the new plant go red alone
  (52 of 53 caught); the real `--audit` still reads `ROADMAP.md:275` as excused.

### The search boxes draw their focus ring where you'd expect — 2026-10-10

WO-2.61, owner-directed, booked the day WO-2.58 gave both boxes a ✕.

- **Tapping into *Search students…* on the attendance screen or *Find a student…* on Scores now
  outlines the rounded box you see**, with the 🔍 inside the ring — the same halo every other field
  in the app draws. It used to trace a square inside the box and leave the magnifier outside it.
- The border, radius and padding moved from `.search-box` onto its `<input>`, with the 🔍 and the ✕
  placed over the field's edges; the 44px coarse height stays on the input. The global
  `:focus-visible` rule is untouched, so `focus-ring.mjs` and sweep § 8 pass unchanged.
- `tools/verify/score-search.mjs` gained geometry and focus checks for both boxes. Nothing about
  searching or the ✕ changed. Read on the iPad by the owner the same day.

### The sweep refuses a one-line banner wherever it sits — 2026-10-10

WO-1.75, booked out of WO-1.69 the same day. Tooling and one drawing; nothing in `src/` moved.

- **`wo-sweep.mjs` § 19 now fails any line of a `proposed*.css` that carries both a `§` and a run of
  `═`**, naming the sheet and the line. A sheet needs no header index for this to fire, which closes
  the case WO-1.69 left open: a sheet with no index and one good banner box used to pass with a
  one-liner in it, and read that section's rules into the one above. The parser's banner shape is
  not widened — the one-liner is refused, never read.
- **`design/mockups/proposed-phase7.css`** had the one instance in the tree, at line 19. It is now a
  three-line banner box, same words.
- A fresh verifier ran the old sheet on a scratch copy and watched the sweep go red at line 19, then
  removed only the new rule and watched it go green. All ten proposed sheets pass.
- Three shapes still pass, none present in the tree: a one-liner with a single `═`, one with no `═`
  at all, and one with the `§` and the `═` on separate lines.

### The sweep catches a proposed stylesheet whose sections it cannot read — 2026-10-10

WO-1.69, the 🎒 booked out of drawing the attendance screen. Tooling only; nothing in `src/` moved.

- **`wo-sweep.mjs` § 19 now judges each proposed stylesheet on its own.** A sheet that declares
  classes but parses to no sections fails, naming the sheet and the banner shape it expects. It used
  to pass unless every sheet failed at once, which is how `proposed-attendance.css`, first drawn
  with one-line banners, had nine new class names go unchecked against `src/` under a green sweep.
- **A section a sheet's header index names, with no matching banner in the body, fails too.** That
  is what one mis-shaped banner looks like in a sheet whose other sections still parse. The parser
  still accepts only `PROTOCOL.md` rule 4's banner box.
- A fresh verifier broke each rule on a scratch copy and watched the sweep go red; every sheet in
  `design/` passes unchanged.
- One case neither rule reaches: a one-line banner in a sheet with no header index, which
  `proposed-phase7.css:19` already is. Booked as
  [WO-1.75](plans/work-orders/phase-1-shell-store-roster.md#wo-175--a-one-line-banner-in-a-sheet-with-no-header-index-is-still-read-as-part-of-the-section-above-it).

### The header and Settings are drawn and booked — 2026-10-10

Owner-directed, out of a conversation held while WO-2.60 was in flight. Nothing in the app changed.

- **`design/mockups/settings-hub.html`** draws the header sorted by a new test — *used in class, or
  set and forget*. The top row keeps Backup, Sync, Presentation, Year and About; the second row keeps
  the class tabs and terms and gains one gear; and a 2px orange rule runs under the header, lifted
  from Roll Call!, where it is the collapsed pass banner's border showing through.
- **The gear opens Settings**: Roster and contacts (naming the class it will open on), Classes and
  terms, Message templates, Your details, and the alert sound as a switch — Roll Call!'s own, from
  that app's Settings. A dialog opened from it gets *‹ Settings* to go back.
- **A roster row's "also in" note moves under the name**, so a student in two classes no longer gets
  a row twice the height of everyone else's.
- Booked as [WO-1.71](plans/work-orders/phase-1-shell-store-roster.md#wo-171--the-header-keeps-what-is-used-in-class-and-the-rest-goes-behind-a-gear),
  [WO-1.72](plans/work-orders/phase-1-shell-store-roster.md#wo-172--a-dialog-opened-from-settings-has-a-way-back-to-it),
  [WO-1.73](plans/work-orders/phase-1-shell-store-roster.md#wo-173--the-sync-button-stands-on-its-own-at-phone-width-if-the-row-now-has-room)
  — whether Sync now fits at phone width, which is a measurement rather than a drawing — and
  [WO-1.74](plans/work-orders/phase-1-shell-store-roster.md#wo-174--a-roster-rows-also-in-note-sits-under-the-name).

### A tap on a name opens today — 2026-10-10

WO-2.60, owner-directed, from `design/mockups/attendance-today.html`. Shell cache v176 → v177.

- **A student's name on the attendance screen opens today's card.** The dialog is titled with the
  name and holds that day's mark, its time and note, and Un-confirm — the same controls as before —
  and one door, *Attendance history and grades →*, to the student page. The rate badge, the pass
  count and the tables are gone from it; it is a normal-width dialog again.
- **On a day the card cannot write to, it says so.** A locked past day shows that day's mark and
  tells you to press its ✏; a day the class didn't meet, a day off on the calendar and a day outside
  every term each say what would open them. It used to show nothing.
- **The history moved to the student page.** The attendance card there now has the term-by-term
  table and the whole year under its five counts, and *day by day* below them — closed until you tap
  it, newest first, each row with its running *4 of 6 · 67%*. On paper, day by day prints only if
  it is open.
- A present student's hint now reads *"Nothing to note on a present mark. Change the mark on the
  grid and a note field appears here."*
- Built as drawn and ruled as drawn by the owner on the iPad, 2026-10-10: the door's words, no
  percentage on the card, day by day closed and newest first, and the wording of the read-only
  sentences.
- The old mockup's frame 0 ("v174 as it ships") now draws its rate badge and pass line unstyled —
  the CSS behind them was dead in the app and came out.

### The attendance dialogs are as wide as they were meant to be — 2026-10-09

WO-2.59, owner-directed, from `design/mockups/attendance-dialogs.html`. Shell cache v175 → v176.

- **Record, Passes and the history dialog are 900px wide, the Grade sheet 980.** All four asked
  for that width with `max-width` over a 480px panel, so the cap never applied and every one of them
  had been 480 on every screen since it shipped. Each is now a `width`; a narrow window still caps
  them at 95% of the screen.
- **Keys is 640px**, on a class of its own: it is prose, and prose much past 80 characters a line
  reads worse.
- **The Record is two tabs, By student and Day by day.** It opens on By student every time. Print
  prints the tab on screen and the printed header names it, so the summary alone is one sheet for a
  conference. Download CSV still saves the whole record from either tab, byte for byte what it saved
  before.
- Built as drawn, and ruled as drawn by the owner the same day on three points: the tabs wear the
  class screen switcher's look, By student opens first, and Keys is 640. Read by the owner in print
  preview and on the iPad.
- Harness: twelve new checks across `attendance-history`, `grade-sheet` and `print-sheets`, widths
  read at 1280, 820 and an iPad lying down, mutation-proved against restoring `max-width`.

### The attendance header gives back two rows to the grid — 2026-10-09

WO-2.58, owner-directed, lifted from `design/mockups/attendance-header.html`. Shell cache v174 → v175.

- **Eight rows above the first student become six upright, and seven become five lying down.**
  The term and year totals sit at the far end of the state line, muted. The action buttons share
  the pager's row directly over the grid, writes on the left and paging on the right, and that row
  never wraps on an iPad, so the grid holds still on the first tap.
- **Sort is one button that names the order in use** (*Sort: Last* / *Sort: First*). Keys,
  Record and Passes show their glyphs only, and keep their names for a screen reader and on hover.
- **Both search boxes, attendance and Scores, have a ✕** once there is text in them. It empties
  the box, brings the whole list back and puts the iPad keyboard away. Escape also empties the box
  and leaves the focus where it was.
- **A class taken with everyone present offers *Not taken yet*** where it offered a pressed
  *✓ Everyone's here*. *Un-confirm everyone* appears only once there is a mark to reset.
- **The state line has two writers, one per span**, so a mark no longer wipes the totals. This
  keeps WO-2.56's rule of one writer per node.
- Ruling 3's fallbacks were not needed. The widest state uses 630px of the strip's 740px upright,
  and the owner read the fit on the teaching iPad. On a phone (640px or narrower) the strip may wrap
  on purpose, as noted at the CSS rule.
- Harness: a new `tools/verify/attendance-header.mjs`, 1878 → 1898 checks, mutation-proved three
  times. Verified by a fresh verifier after the first verifier's session crashed.
- Out of the close: both search boxes draw the focus ring as a square inside the rounded box,
  because the border belongs to a wrapper and the ring lands on the borderless field. Booked as
  [WO-2.61](plans/work-orders/phase-2-attendance.md#wo-261--the-search-boxs-focus-ring-traces-the-field-inside-it-not-the-box-you-see),
  a 🎒 riding with WO-2.59. The field takes the border, and the focus rule is not touched.

### The shared-box excuse matches a box's whole wording, not a fragment of it — 2026-10-09

WO-1.68, the 🎒 booked out of WO-1.67's verdict. Tooling only; nothing in `src/` moved.

- **An excuse in `SHARED_BOXES` now matches the box's whole line**, checkbox taken off, where it
  used to match any substring. The comment above it always said exact; now the code does too. So
  rewording an excused box makes its excuse stale rather than quietly keeping it. The one excuse in
  the tree now carries the full text of `ROADMAP.md:275`, and `--audit` still reads that box as
  excused.
- `--self-check` 49 → 52 plants, covering the claimant-subset, stale-excuse and reworded-box
  branches. A fresh verifier broke each branch on a scratch copy and saw a plant go red every time.
- One branch is still unproved: an excuse naming more work orders than actually claim its box.
  Booked as [WO-1.70](plans/work-orders/phase-1-shell-store-roster.md#wo-170--an-excuse-naming-a-work-order-that-does-not-claim-its-box-is-proved-by-nothing),
  a 🎒 out of the verdict.

### `--tick` no longer ticks a roadmap box a "no box" line quotes — 2026-10-09

WO-1.67, out of WO-8.16's close, where `--tick` ticked WO-8.6's onboarding box off a line that quoted
it only to say it was WO-8.6's. Tooling only; nothing in `src/` moved.

- **A Closes roadmap line that opens with a "no box" note quotes nothing.** `closesFragments()` is
  now the one reader of quoted boxes for `--tick`, `--audit` and the tracker-drift check. Quoting a
  box in such a line stays legal: it is how a work order says whose box it is.
- **`--audit` fails on a roadmap box claimed by two work orders.** Today's tree has one,
  `ROADMAP.md:275` (WO-2.1 and WO-2.10), excused by name in `SHARED_BOXES` because WO-2.10's line
  says it amends that box. An excuse that stops matching is reported as stale.
- `--self-check` 47 → 49 plants. A scratch `--tick WO-8.16` left `ROADMAP.md` untouched; the old
  script on the same copy ticked line 712.
- Booked [WO-1.68](plans/work-orders/phase-1-shell-store-roster.md#wo-168--the-shared-box-excuse-says-exact-and-matches-a-substring-and-its-mismatch-branch-is-proved-by-nothing)
  as a 🎒 out of the verdict: the excuse's comment says exact match while the code matches a
  substring, and no plant covers an excuse with the wrong claimants.

### A first-time visitor meets the front page, not an empty gradebook — 2026-10-09

WO-8.16. Someone who types the domain into a browser that has never held a school year now sees
what Planbook is and how to install it, rather than an app with nothing in it.

- **The door is shown only to a browser visit with no stored year.** An installed launch, and any
  device that already holds a year, opens straight into the app. When in doubt, no door is shown.
- **The check writes nothing.** It lists the device's databases with `indexedDB.databases()` before
  `store.boot()` runs, and never opens one, because opening creates it. Nothing is stored until the
  visitor taps.
- **The words come from `about.html`, never retyped.** The door lifts the sections marked
  `data-front-door`. If one is missing, the door is not drawn at all.
- **Three versions: iPad, laptop and Firefox.** Each has its own install steps and a way past the
  door (*Use it in this browser*, or *Use it in Safari for now* on the iPad) that lands on home
  with *Restore a backup file* in view, so a teacher restoring onto a cleared device is not held up.
- **The service worker still does not choose.** `/` is answered from the cache as before, so an
  offline launch is unchanged. `sw.js` CACHE v173 → v174, with `src/front-door.js` and
  `src/front-door.css` added to `SHELL`.
- Harness: `tools/verify/front-door.mjs`, 18 new checks, 1881/1881 green. The owner walked the iPad
  in Safari and installed, and the laptop in Edge, cold, on 2026-10-09.

### A work order cannot close without a TESTING.md section — 2026-10-09

WO-1.66, the owner's ruling of the same day. Tooling and pipeline documents only; nothing in `src/`
moved.

- **`wo-gate.mjs --tick` refuses ✅ DONE, `--dry-run` included, until `TESTING.md` carries a
  `### WO-x.y — <title>` heading naming the work order** under its phase. The refusal names the
  heading it wants and the phase line to put it under. A heading naming two IDs counts for both,
  and `WO-1.60` does not count as `WO-1.6`. Gates are exempt; their boxes live in `gates.md`.
- **Forward only**: the 58 work orders that closed without a section are not backfilled, and
  `--audit` does not report them.
- **Every generated brief now states the section as a deliverable, not a permission**, and no
  pipeline file calls it optional. `CLAUDE.md` and `AGENTS.md` carry the rule together.
- `--self-check` runs 47 plants. It checks that a heading exists, never what the section says.

### The sweep now fences the glance reader's no-arithmetic rule — 2026-10-09

WO-1.65. Tooling only; nothing in `src/` moved.

- **`wo-sweep.mjs` § 31 reads `src/glance.js` and refuses arithmetic of its own**: `Math.`,
  division, multiplication, modulo, date comparisons, numeric `+=`, `new Date`, sorts, score reads,
  and calls to threshold or lead functions. Three named allowances are each permitted exactly once:
  `queueRows()`'s `open += 1`, `weekWindow()`'s rolling week and `leadShown()`'s width read back off
  the window.
- **Its header says what it cannot see**: a sum written with `+`, and arithmetic moved into a helper
  whose name is not on the list.
- The sweep runs 50 checks. The first verifier pass found a gap on lines that already held an
  allowance, and it was closed before the work order was ticked.

### A held column shows up wherever unfinished work is listed — 2026-10-09

WO-3.47, the last of WO-3.46's four pieces. Shell cache bumped to v173.

- **The home card's *N to grade* and the *Waiting to be graded* queue count a held column's blanks**,
  and its queue row ends *· held*. Committing the column leaves the count where it was until the
  blanks are filled.
- **A student's page has a *Held out of the grade* card** under the missing work, and the hero line
  adds *· N held*. Held work stays out of the missing card and out of every *what it would take to
  move* figure; the engine reports it through a new `heldWork()` beside an unchanged `openWork()`.
- **The grade sheet prints *held* under a held column's head**, and the CSV's header cell reads
  *Name (held)*. The student CSV's Work section carries held rows as *held — …*.
- In every case the grade beside it still does not count the column until it is committed. Read on
  the iPad by the owner the same day.

### A score column can be held out of the grade — 2026-10-08

WO-3.46, the third of its four pieces, and the one that makes holding possible. Shell cache bumped
to v172.

- **Hold and Commit on the score grid's column head.** *Hold* shows which students' grades would
  move, by name, before and after, and then keeps the column counting toward nothing. Scores, flags
  and notes can still be typed into it, and none of it keeps history until *Commit*, which shows the
  same list the other way and makes the column count. A confirm that moves nothing says so, and
  declining either leaves the year untouched. Built for re-keying against the SIS without a
  half-entered column moving every grade.
- **The assignment editor has *Hold out of the grade*,** unticked on a new assignment. On an
  existing column with scores it opens the same confirm on the tap, never at the close, so it is
  never stacked on WO-3.50's scored-move warning.
- **The confirm's figures come from the grade engine**, not a second computation, and the writers
  live in `src/held-column.js`, the one file § 30 of the sweep lets write `held`. § 30 now also
  catches `held` named in a destructured parameter.
- **The column head is about 48px taller on a touch screen**, roughly one row of scores in
  portrait. Accepted on the iPad by the owner the same day.
- **Still open, in WO-3.47:** the home card's *N to grade*, the queue, the grade sheet and student
  detail do not yet show a held column under its own word.

### Every reader that hides a held column asks the engine — 2026-10-08

WO-3.53, the second of WO-3.46's four pieces. Shell cache bumped to v171.

- **Not user-visible yet.** Nothing can hold a column until WO-3.46 adds the control. When one is
  held, the concern list, the past-due prompt, the graded-pieces count and `{{missing.list}}` all
  leave it out. A guardian is never told about a zero that does not count.
- **Each reader calls `isHeld()`; none reads `.held` itself.** `{{missing.list}}` gets the answer
  from the engine, with no second filter in `src/merge-fields.js`. `docs/data-model.md` has a table
  of the readers, with WO-3.47's marked as not yet built.
- **Sweep § 30 enforces it.** No file under `src/` outside `src/grade-engine.js` may read an
  assignment's `held`, and the four readers must each call `isHeld()`. The verifier broke it eight
  ways in a scratch copy, and each turned it red. It does not catch a destructured parameter
  (`({ held }) => held`). WO-3.46 now has an Acceptance line requiring it to add its writer to
  § 30's exceptions.

### A held column counts toward nothing, in the engine — 2026-10-08

WO-3.52, the first of WO-3.46's four pieces. Shell cache bumped to v170.

- **Not user-visible yet.** Nothing can hold a column until WO-3.46 adds the control. The grade
  engine now leaves a column marked `held` out of every grade, in weighted, points and
  uncategorized classes, and `isHeld()` is the one question every other reader asks.
- **A cell edited while its column is held keeps no history.** The first change after the column is
  committed records the committed figure, because the revision window is measured from the commit
  (ruling 1). A re-held column freezes its trail rather than clearing it, because a hold marks the
  edge between versions (ruling 2, amended 2026-10-08). A `missing` or `excused` flag with no number
  counts as a version.
- **Every earlier backup restores with every column live.** An absent `held` means live, so no
  migration was needed.
- **Two checks are owed to WO-3.46.** No check sends a held column through `putCell()` or
  `acceptPastDue()`, and none covers a held column that is the only work in its category. Both are on
  WO-3.46's Acceptance list now, because it is the first work order that can hold a column.

### The harness gets September back — 2026-10-07

WO-1.64. Tooling only; nothing under `src/` moved, so no shell cache bump, and none owed.

- **Not user-visible.** `--today` now accepts any date from **2026-07-01** on, down from
  2026-09-19. That is the floor WO-1.63 expected before one check moved it: the June 2026 term in
  `concern-list.mjs`. Runs at 2026-07-01, at 2026-09-10 and on the real clock are each 1832 of 1832,
  and 2026-06-30 is still refused before a browser starts.
- **The check that took Sep 1–18 away now allows half a pixel.** The WO-3.27 laptop-viewport check
  in `score-grid.mjs` compared the box's top to 0 exactly. That held only while a past-due banner
  sat above the grid. Without the banner the top lands at -0.12px, which is a rounding effect, not a
  defect. It now uses the same `- 0.5` allowance as the checks beside it, and a box planted 30px out
  of view still turns it red.
- **Impossible dates are refused as typos.** `--today=2026-02-30` and `2026-13-40` used to roll
  over silently to another day. They now get the same refusal as a malformed date.

### A harness date before the floor is refused — 2026-10-07

WO-1.63. Tooling only; nothing under `src/` moved, so no shell cache bump, and none owed.

- **Not user-visible.** `node tools/verify-shell.mjs --today=<date>` now refuses any date before
  **2026-09-19** in well under a second, before a browser starts. The message names the floor and
  why, and suggests `--today=2027-01-20`, which is measured green. A run without `--today` never
  reaches the check.
- **The floor is later than the work order expected.** Reading the June 2026 fixtures gave July 1,
  but a run on that date, and one on 2026-09-18, each failed one score-grid check. That check holds
  only when the past-due banner for a fixture assignment due 2026-09-18 is on screen. So
  Sep 1–18 is refused for now, and WO-1.64 is booked to get those days back. The floor run and the
  real-clock run are both 1832 of 1832.

### The due date files an assignment in the editor too — 2026-10-07

WO-3.50. Shell cache `planbook-shell-v169`.

- **A new assignment goes into the term today is in.** If another term was on screen, the list
  moves to today's term and says so in a note over it, instead of the new row vanishing.
- **Changing a due date moves the assignment when the editor closes**, by Done, ✕, Escape or a tap
  outside it, and never while you are still typing. The list follows it and says where it went.
- **A blank due date takes the assigned date** when the editor closes, and that date decides the
  term. Such work can now show as past due. If neither date falls in a term, the assignment stays
  where it is and the editor says so.
- **A move that carries scores asks first.** It names both terms and how many scores would move,
  because one of them may already be in the SIS. *Keep it in* leaves everything as it was.
- **Nothing old is re-filed.** An assignment moves only when its date is edited, and a backup
  restores exactly as it was.
- **The copy dialog's source line follows the same rule**, so a blank source due date is now saved
  as its assigned date. Read on the iPad by the owner on v169; harness 1832 of 1832 on the real
  clock and on `--today=2026-11-10`.

### A harness run with a shifted date is green in Quarter 2 — 2026-10-07

WO-1.62. Tooling only; nothing under `src/` moved, so no shell cache bump, and none owed.

- **Not user-visible.** `node tools/verify-shell.mjs --today=2026-11-10` was red before any work
  order touched it, for two independent reasons, and both are fixed in the harness. The clock shift
  `--today` installs overflowed the stack when a check replaced `Date.now` and later restored it,
  which took worker-takeover down. And the class-tab check always expected Quarter 1. It now works
  out the expected term from the run's date and the fixture's term dates. The shifted run and the
  real-clock run are both 1811 of 1811. Putting the old clock shift back turns 10 checks red.
- **Known:** `--today=2026-01-20` has 15 failures. That date falls before the fixtures' school year,
  and they are recorded in `TESTING.md` § WO-1.62 rather than fixed. The fixture year's own
  Quarter 3, `--today=2027-01-20`, is green. *(Since WO-1.63, the same day, that date is refused
  rather than run.)*

### The harness presses the copy dialog's source-line Clears — 2026-10-06

WO-3.51. Tooling only; nothing under `src/` moved, so no shell cache bump, and none owed.

- **Not user-visible.** `tools/verify/copy-class.mjs` now clicks the Clear buttons beside the
  source line's due and assigned dates and proves each one empties only the source's field, saves
  nothing until the confirm, is dropped by Cancel, and is saved with the copies in the same `rev`.
  The mutation that makes a Clear write at once turns four of the five new checks red. Census:
  1805 `check()` call sites.

### The copy dialog is one list, and the due date files each copy — 2026-10-06

WO-3.49, owner-directed, out of WO-3.48's reading the same day. Shell cache bumped to v168.

- **One line per class, in a wider panel.** Duplicate and *Copy into other classes…* show each
  class as a tick with its category, assigned date and due date on the same line. On a portrait
  iPad each class takes two rows.
- **The assignment you're copying heads the list, and can be fixed there.** Its category and dates
  are editable on its own line. Those fixes are saved with the copies, and Cancel, ✕ and Escape
  throw them away. Lines you haven't touched follow the source's dates and category.
- **A section a day behind gets its own dates.** Each line's dates go to that copy only.
- **There is no term menu any more.** A copy goes into the term its due date falls in, or its
  assigned date if it has no due date, the way the SIS does it, and the line says which. Before
  this, from Quarter 2 on, every copy would have been filed in Quarter 1. A class with no term
  holding the dates says so, and blocks the confirm until the date changes or the class is
  unticked.

### One assignment goes into several classes in one dialog — 2026-10-06

WO-3.48, owner-directed. Shell cache bumped to v167.

- **The duplicate dialog takes several classes at once.** Tick the sections and each gets its own
  row with its own term, category and due date. The due date starts on the source's, and a blank
  stays blank. Each copy is a separate assignment with its own id. Nothing links the copies.
- **A category never crosses classes by id.** Each copy is filed under the target class's category
  of the same name. If there isn't one, the copy goes to *no category*, and its row says so before
  you confirm. A class with no terms can't be confirmed, and its row says why.
- **Creating an assignment offers it every time.** **Copy into other classes…** sits beside Done
  while you are creating, when another active class exists. Nothing is pre-ticked, and the
  assignment's own class isn't listed.
- **The note no longer promises the dates come across as they are.** The hint beside it is reworded
  to match.
- **Known:** on the owner's iPad reading the dialog was too long to scroll on both devices and
  clunky on the laptop. Its layout is a follow-up.

### The harness puts the network back after a section that fails offline — 2026-10-05

WO-1.59. Tooling only; no shell cache bump, and none owed.

- **Not user-visible.** `verify-shell.mjs` now records and restores `Network.emulateNetworkConditions`
  per section, beside the state WO-1.58 already restored, so a section that throws while offline no
  longer hands every later section an offline page. The newer network-emulation methods are not
  covered; `TESTING.md` § WO-1.59 says so.

### A class tab keeps you on Assignments or Scores — 2026-10-05

WO-3.45, owner-directed. Shell cache bumped to v166.

- **A class tab tapped on the assignment list or the score grid shows that class's assignment list
  or score grid**, the way the calendar and the concern list already did. Before, it dropped you on
  Attendance. Student detail still drops to Attendance, because that student is not in the other
  class.
- **The score grid's search and category pill reset on the tap**, because the tap goes through the
  same arrival as the switcher's pill. A search for one class's student would otherwise narrow the
  next class's grid to nobody.
- **Nothing is remembered per class.** A card on the home grid and a reload still land on
  Attendance, and `REMEMBERED_AS` is unchanged. WO-3.3's line carries a dated note rather than being
  reopened.

### The sweep's cache check watches index.html — 2026-10-04

WO-1.61. Tooling only; no shell cache bump, and none owed.

- **Not user-visible.** `wo-sweep.mjs` § 9 now reads `SHELL`'s `'./'` entry as `index.html`, so an
  `index.html` edit with no `CACHE` bump turns the sweep red, as `CLAUDE.md` always said it did.
  `SHELL` itself is unchanged, and the real tree's § 9 is unchanged because `index.html` has not
  moved since the last bump.

### The data viewer checks the attendance it shows — 2026-10-04

WO-1.50. Tooling only; nothing under `src/` moved and the page is not in `SHELL`.

- **Not user-visible.** `tools/data-viewer.html` has a Checks panel that runs on every load and asks
  three questions about attendance, each with a report behind it in `plans/known-bugs.md` § 2: marks
  keyed to a student not on the class's roster, a day whose two tallies disagree, and two records for
  one class and date. A finding names paths and counts, and copies out as a known-bugs row with
  student ids and never names. It never writes and offers no repair, and every value it prints goes
  through the viewer's one `masked()`.
- **`wo-sweep.mjs` § 29** holds that `masked()` is the only place the page asks what is masked, and was
  proved against the 2026-09-06 key-name replacer put back on purpose. It cannot see a future reader
  that prints values without asking at all, and its banner says so.
- **Shell cache bumped to v165** in its own commit beforehand, for WO-3.40's and WO-3.44's comment
  edits, so § 9 is green again.

### The sweep can be told a shell change was comments only — 2026-10-04

WO-1.60. Tooling only; no shell cache bump, and none owed.

- **Not user-visible.** `wo-sweep.mjs` § 9 used to fail on any change to a precached file without a
  `CACHE` bump, comment edits included. A commit can now carry the trailer
  `Shell-Cache: not needed — comments only`, and § 9 believes it, but only when every commit to that
  file carries it, never for uncommitted work, and never for `sw.js` or `index.html`. It is the
  committer's word, not a measurement. WO-3.40's and WO-3.44's commits predate it, so § 9 stays red
  until the next `CACHE` bump.
- **Booked from the verdict:** WO-1.61. § 9 has never watched `index.html`, because it drops `SHELL`'s
  `'./'` entry, so an `index.html` edit with no bump passes.

### A fourth comment corrected to match the build — 2026-10-04

WO-3.44. No shell cache bump, so `wo-sweep.mjs` § 9 stays red until WO-1.60.

- **Not user-visible.** The comment in `src/shell.js` above the assignment-copy seam no longer says
  a copy duplicated into another class looks the same on the list as a naive copy would. They match
  only when the target class has no category of the same name; when it has one, the copy is filed
  under it.

### Three comments corrected to match the build — 2026-10-04

WO-3.40. No shell cache bump, by the work order's own rule, so `wo-sweep.mjs` § 9 stays red until
the next bump (WO-1.60).

- **Not user-visible.** Two comments in `src/assignments.js` now say a copy filed under another
  class's category would show up under *Not in a category*, not vanish. One in `src/detail.js` now
  says a class with no categories gets its own no-grade banner sentence rather than a weights total.
- **Booked from the verdict:** WO-3.44, a fourth comment in `src/shell.js` that overstates the same
  point, and WO-1.60, so a comment-only shell change need not turn the sweep red.

### A changed score keeps what it was — 2026-10-04

WO-3.33. Shell cache `v164`.

- **Changing a score cell more than five minutes after it was last written keeps the old version**:
  its score, flag, note and time. A change within five minutes is treated as a typo fix and keeps
  nothing, and typing back the value just replaced undoes that step.
- **A cell with history shows a small teal ring at its bottom right**, separate from the indigo
  note corner.
- **Student detail has a *Changed scores* card** showing each trail oldest first, with dates, e.g.
  *Missing (Sep 14) → Late, 70 (Sep 20) → 88 (Oct 1)*.
- **Only the current score counts.** No grade, signal, merge field, print or CSV reads the history.
- **Clearing a cell that has history keeps it as a blank with its trail**, and it counts in the
  backup panel's *N scores*. A cleared cell with no history is still deleted.
- **Under presentation mode the ring and the card are gone entirely.**
- Old backups restore unchanged, and history survives backup and restore.

### A score can carry a note — 2026-10-04

WO-3.32. Shell cache `v163`.

- **The score grid's flag bar has a fifth button, *Note*.** It opens a panel under the bar for the
  cell you are in. The note saves as you type, *Done* closes it, and *Remove note* deletes it. No key
  opens it, so score entry by keyboard is unchanged.
- **A cell with a note shows a small indigo corner at its top left.** A note can sit on any cell,
  including a blank, *missing* or *excused*, and it changes no grade.
- **Student detail has a *Notes on scores* card**, listing each note beside its assignment. It is
  left off the printed report.
- **Under presentation mode a score note is gone entirely**: no corner, no Note button, no card.
- **A note stays inside the app.** No merge field reads it and the grade sheet and CSV leave it out.
  It is in the backup, and `privacy.html` and `docs/FERPA.md` now say so.
- **Known gap:** attendance-mark notes still show under the projector, on the register cell's tooltip
  and in the history dialog. Recorded as a finding and left alone, per the owner's ruling of
  2026-10-02.

### Removing a category keeps its work, under *no category* — 2026-10-04

WO-3.43. Shell cache `v162`.

- **Removing a category no longer deletes its assignments or scores, in either mode.** The work moves
  to *no category* and shows on the assignment list under *Not in a category*.
- **Weighted class:** that work stops counting until it is filed under another category, and the
  remaining weights keep their values, so the class totals less than 100% until they are set.
- **Total points class:** the work keeps counting and no grade changes.
- **The confirm is no longer a warning.** It says where the work goes and what that does to the
  grade. It no longer mentions a backup or advises a weight of 0, and it isn't red. The editor's hint
  and the screen-reader announcements match each mode.
- **Fixes the known gap in WO-3.31's entry below**, where the dialog in a points class advised
  setting a weight of 0.

### A class can be switched to total points from its categories editor — 2026-10-04

WO-3.31. Shell cache `v161`.

- **The categories editor has two buttons, *Weighted categories* and *Total points*.** Tapping the
  one the class isn't on opens a confirmation first. It shows the class average both ways and lists
  every student whose letter would change in the open term. It also adds a line for each other term
  where letters would change, because that term's letters may already be in the SIS. Cancel changes
  nothing.
- **In points mode the weights are greyed out, never cleared.** Each category shows its share of
  the points assigned so far instead, including a *no category* row when uncategorized work holds
  points. Switching back brings every weight back exactly as typed.
- **A weighted class reads exactly as before.** The setting is stored only for a class on points.
- **Known gap:** removing a category in a points class still advises setting its weight to 0.
  WO-3.43 is booked to fix that.

### The score grid and grade sheet no longer tell a screen reader a bonus scored 0 is nothing graded — 2026-10-04

WO-3.42. Shell cache `v160`.

- **A screen reader on the score grid and the grade sheet no longer announces *"There is no graded
  work yet"*** for a student whose only graded work is a bonus scored 0. Student detail stopped
  saying it in WO-3.38; the other two screens now say the same thing it does.
- **The check lives in one place.** What counts as graded work moved out of student detail into
  its own module, which all three screens read. It does no grade arithmetic of its own.
- **A blank or excused bonus still counts as nothing graded, and a weighted class reads exactly as
  before.**

### A class with no grading categories says so instead of totalling its weights to 0% — 2026-10-03

WO-3.41. Shell cache `v159`.

- **Student detail and the quiet list now say what is true of a class with no categories yet.** They
  read *"This class has no grading categories yet, so there is nothing for a grade to be an average
  of."* where they used to say its weights total 0%. It is the same sentence the score grid's banner
  already uses.
- **A class with categories reads exactly as before.** Its message comes from the same expression it
  always did, and no existing check was edited to pass.

### The score grid's help explains only how this class is graded — 2026-10-03

WO-3.39. Shell cache `v158`.

- **A points class's help under the score grid no longer talks about weights.** It reads *"This
  class is graded on total points: the grade is every point earned over every point possible, work
  in no category included, from the first score you enter."* The word "weight" no longer appears
  anywhere in it.
- **A weighted class's help keeps its weights explanation word for word.** It no longer adds the
  sentence about points classes, which used to follow it.
- **Switching classes switches the help.** It follows the open class's grading mode on every
  redraw, even for a class with nothing to grade yet. It reads the mode and nothing else.

### A bonus scored 0 no longer reads as nothing graded — 2026-10-03

WO-3.38. Shell cache `v157`.

- **In a points class, a student whose only graded work is extra credit scored 0 is no longer told
  they have nothing graded**, on student detail or in its CSV. The summary reads *"The only work
  graded so far is extra credit, graded at 0, so there is no grade yet."*, and the category row reads
  *"extra credit, graded at 0 — it adds no points to either side"*. Work under no category gets the
  same wording.
- **A blank or excused bonus still reads as nothing graded.** A blank is never treated as a scored
  0. A bonus marked missing counts as graded, as the gradebook already counts it.
- **The grade engine is untouched.** Student detail works out which rows hold graded work from the
  cells it already lists, and a weighted class's screen and CSV are byte-identical to before.
- **Not fixed yet:** the screen-reader labels on the score grid and the grade sheet, and the quiet
  list's sentence, still say there is no graded work for this student.

### The quiet list says why a student has no grade — 2026-10-03

WO-3.37. Shell cache `v156`.

- **The signals screen's quiet list no longer tells a student with graded work that they have
  none.** *Has no graded work yet* is now printed only when nothing is graded. Any other student
  without a grade reads *has no grade*, followed by the grade engine's own reason.
- **This was already wrong in a weighted class, not only in a points class.** A class whose
  weights did not total 100% has no grade for anyone, so most of it landed on the quiet list,
  each student told they had no graded work over a column of scores. It now reads, for example,
  *"The category weights total 95%, so there is no grade yet."*
- **A points-class student whose only graded work is extra credit** reads *"The only work graded
  so far is extra credit, so there is no grade yet for it to add to."*
- **A student with a grade reads exactly as before.** A class with no categories reads *"The
  category weights total 0%"*, the engine's message, on the owner's ruling. WO-3.41 is booked to
  make the engine say the class has no categories instead.

### The score grid and the grade sheet stop speaking weights in a points class — 2026-10-03

WO-3.36. Shell cache `v155`.

- **A class graded on total points no longer shows category weights** on the score grid or the
  grade sheet. A column's chip names its category alone, and the summary line reads *graded on
  total points* where it said *Weights total*.
- **Work in no category is amber, not red, in a points class.** In a points class that work still
  counts toward the grade, so it is not an error. A weighted class keeps the red, unchanged.
- **Nothing changes in a weighted class**: every change is behind the points-mode branch, and every
  existing weighted check is green. The two help paragraphs WO-3.34 wrote still open *In a class
  graded by weighted categories…*, which is shared wording the work order's Traps left alone.

### The student CSV reads a points class in its own words — 2026-10-03

WO-3.35. Shell cache `v154`.

- **The student CSV adds up in a class graded on total points.** A category, or the `no category`
  row, holding only extra credit used to be written as "nothing graded — weight redistributes" with
  no *Contributes* cell, so the file came up short of its own *Overall grade*. It now uses the same
  test for an empty row as the screen, and the column adds up to the cent.
- **A points-class CSV has no weight columns.** *Share of points %* replaces *Weight %*, and
  *Counts at %* is gone, matching the screen's columns.
- **A student whose only graded work is extra credit is no longer told nothing is graded**, on
  student detail or in the CSV. Their Bonus row says it is extra credit waiting for work worth points,
  and the no-grade message says the same.
- **Nothing changes in a weighted class**: both existing test students' CSVs are byte-identical.
  No control sets a class to points until WO-3.31, which now also waits on WO-3.37 (the signals
  screen's quiet list says the same false sentence) and WO-3.38 (a bonus scored 0 still reads as
  nothing graded), booked out of this verdict.

### A points class reads in its own words — 2026-10-03

WO-3.34. Shell cache `v153`.

- **Student detail no longer drops extra credit from a class graded on total points.** A category,
  or the `no category` row, holding only 0-point work used to print a dash while its points counted,
  so the *Contributes* column came up short of the Overall. It now shows its earned points over 0
  and its share of the grade, and the column adds up.
- **In a points class the breakdown shows each category's share of the points instead of a
  weight**, from the grade's own `effectiveWeight`; nothing on the screen is computed.
- **The assignments screen stops showing weights in a points class** — no `weight N%` chip on a
  group head, no ` — N%` in the category picker or the copy dialog — and stops saying unfiled work
  counts for nothing, because there it counts.
- **The scores help paragraph** limits its "no grade until the weights total 100%" to weighted
  classes.
- **Copying a points class keeps it a points class.** Copying a weighted class writes no
  `gradingMode` key.
- **Nothing changes in a weighted class**: every weighted student-detail state the harness opens is
  byte-identical before and after. No control sets a class to points until WO-3.31, which now also
  waits on WO-3.35 and WO-3.36 — the student CSV and the score grid, booked out of this verdict.

### A class can be graded on total points — the engine half — 2026-10-03

WO-3.30. Shell cache `v152`.

- **A class can now carry `gradingMode: "points"`.** Its grade is then everything earned over
  everything possible, and the category weights are ignored. Categories still file the work, drive
  the score grid's category filter and keep their own percentages. An absent key means weighted,
  and going back to weighted deletes the key; `newYearDocument()` gains nothing, so every earlier
  backup still restores.
- **No control sets the mode yet.** That is WO-3.31, and WO-3.34 corrects the screens a points class
  is read on before it lands. A class with no mode grades exactly as before: the old and new engines
  agreed on 393,780 comparisons across 20,000 random classes.
- **One `classGrade()` replaces `weightedClassGrade()` in every caller**: the score grid, student
  detail, the grade sheet, the signals list and the `{{grade.percent}}` merge field. They cannot
  disagree, and `wo-sweep.mjs` § 27 fails if the old name comes back.
- **A points class has a grade as soon as anything is graded.** The weights-total-100 refusal does
  not apply to it. `projectedClassGrade()` takes the same branch and still solves by the straight
  line, and `pointsShare()` gives each category's share of the points for WO-3.31 to draw.
- **Work filed under no category counts in a points class**, the owner's ruling. It still counts
  toward nothing in a weighted one. On student detail it appears as a `no category` row.
- **The concern chip reads *Grade below*, not *Weighted grade below*,** and the merge-field palette
  and two help paragraphs no longer call the class grade weighted.

### The score grid narrows to one category — 2026-10-02

WO-3.28. Shell cache `v151`.

- **The score grid has a row of category pills.** Pick one and the grid shows only that category's
  assignments, which is how a category is checked against the SIS by hand. There is a pill for each
  category with work in the open term, plus *All*. Work filed under no category shows under *All*
  only.
- **A picked category adds a third frozen column: each student's average in it, with its letter
  underneath.** The figure comes from `categoryPercentage()` and the letter from
  `letterFromPercentage()`; the screen computes neither. The category number sits on the overall
  grade's number line and its letter on the grade's letter line. The summary line adds the
  category's class average, without a letter.
- **It changes no figure.** The class average, the blank count and every overall grade stay the
  same with the filter on and off, and the printed grade sheet ignores it.
- **Columns outside the category are not drawn, rather than hidden**, so Tab, the arrow keys and
  Enter stop at the last column shown. The name search and the pills work together, and clearing
  either leaves the other in place.
- **The filter is not remembered.** The grid opens on *All* every time, and nothing is written to
  `localStorage`.
- **The frozen columns are now exactly their declared widths, whatever the font.** On the iPad the
  grade column drew wider than its 84px, so the category column travelled a few pixels before it
  stuck. Each frozen cell's contents no longer widen the column, and the harness now checks every
  frozen column's left edge against its sticky `left` with the widest figures it can hold.
- **The pills sit between the search box and its count**, the owner's ruling: the count appears
  only while there is text, and pills placed after it would jump at the first keystroke.

### The score grid narrows by student — 2026-10-02

WO-3.29. Shell cache `v149`.

- **The score grid has a search box.** Type part of a name and the grid shows only those students,
  with *3 of 14 students* beside the box. When nothing matches, the grid's empty line shows with no
  head over it. Escape empties the box.
- **It finds names exactly as the attendance search always has, because the two boxes now share one
  rule.** The test moved out of `src/attendance.js` into `nameMatches()` in `src/roster.js`, and
  attendance answers every query as before. Nicknames are matched on neither screen.
- **It changes no figure.** The class average, the blank count and every grade stay whole-class
  numbers while the rows are narrowed, and the printed grade sheet ignores the search.
- **Rows that do not match are not drawn, rather than hidden**, so Enter and the arrow keys stop at
  the first and last shown row and never land on a hidden student. The box sits outside what the
  grid redraws, so the caret stays in it while typing.
- **It is not remembered.** The box is empty every time the grid is opened, and nothing is saved.
- **Checked on hardware 2026-10-02:** on the iPad with the on-screen keyboard up, the narrowed rows
  stay in view.

### The score grid scrolls in a box of its own — 2026-10-02

WO-3.27. Shell cache `v148`.

- **The assignment names stay on screen as a class is scrolled.** The grid now scrolls inside its own
  box, sized to the window, so the four-line column head sticks to the top of the box. Before, the
  head was stuck to a box that never scrolled vertically, and the names scrolled away.
- **A focused cell is never hidden under the frozen name and grade.** The box's `scroll-padding`
  equals the width of the frozen pair, so Tab, Shift+Tab, the arrow keys, Enter and a tap all bring
  a cell clear of it. This is a CSS declaration with no script fallback. The owner's iPad reading
  showed Safari honouring it.
- **Arriving from *Waiting to be graded* puts the box back to its top first.** The box keeps its
  scroll position while the teacher is on another screen. Without that reset, the caret could land
  in a first row hidden above the stuck head. This is one line in `revealScoreColumn()`, and a
  mutation run showed the harness goes red without it.
- **Checked on hardware 2026-10-02:** the iPad (a long assignment title included) and a laptop
  trackpad.

### The sweep's one-id-per-strip break is proved, and says how to prove it again — 2026-10-01

A tooling change only; nothing in the app moved, and no check was added or removed.

- **§ 26's "id cell reached first" break is now mutation-proved.** That line stops a strip holding
  two work-order ids from reading the second id's state as the first id's claim. No document § 26
  reads puts two ids in one strip, so deleting the line left the sweep green and nothing had ever
  shown it does anything. With it, a two-id fixture yields one claim, for the right id. Without it,
  the fixture yields two.
- **The re-run instructions sit beside the line in `tools/wo-sweep.mjs`:** the fixture, the
  `--claims-in` command and both expected readings. § 26's banner and `tools/README.md` point to
  them. Anyone editing that loop owes the same run, because the sweep still cannot catch the
  deletion on its own.

### A ride-along's shelf is the whole running order, not its section — 2026-10-01

A tooling change only; nothing in the app moved.

- **`--audit` now counts every open row above a 🎒 ride-along, whatever section it is in.** Before,
  it counted only rows in the ride-along's own section, so it could say *"`next` steps over it and
  there is nothing left to fold it into"* while open rows in an earlier section meant `next` would
  never reach it. `next` walks the document top to bottom and ignores headings, and the count now asks
  the same question. The ruling, and why per-section counting lost, is written at `rideAlongReport()`.
- **The change can only ever print fewer notes, never more.** Nothing reported before is now missed.
- **Two new self-check plants, the 45th and 46th.** One puts the open row and the ride-along under two
  different headings and goes red if the per-section counting comes back — the case WO-1.35's three
  plants could not tell apart, since each kept both rows in one table. The other reaches
  `--release`'s branch for a dispatch that left no result file, which nothing had exercised.
- **One `--audit` line changed wording:** WO-1.54 now reads *in the running order* where it said
  *in § After Ship 3*. No other gate report moved.

### The gate's self-check now proves `nothing` is a whole word — 2026-10-01

A tooling change only; nothing in the app moved.

- **`--self-check` now fails if the word boundary after `nothing` is dropped.** A `**Depends on**`
  that names no work order is accepted only when it says *no dependencies*, and `nothing` followed by
  a reason is one of those ways. The `\b` after it is what stops `nothings` or `nothingness` passing
  as the same thing. Until now, deleting it left the self-check fully green.
- **A new plant, the 44th**, asserts that `nothings`, `nothingness` and `nothing_but_a_hunch` are
  refused. It is separate from the existing one, which checks values that *should* pass.
- **No gate report changed.** All 212 work orders report byte for byte as before.
- **`nothing-x` still reads as no dependencies, deliberately.** A hyphen is how a reason gets written
  where there is no em-dash key, so refusing it would refuse the shape the rule exists to allow.

### Print mode, a time zone or a blocked URL no longer leaks past a failing section — 2026-10-01

A harness change only; nothing in the app moved.

- **When a section of the browser harness throws, the print media, time zone and blocked URLs it had
  set are now put back too**, alongside the emulation WO-1.57 restores. Before, a failure in a print
  test left every later section rendering as if on paper, a failure in the history-dialog checks left
  the rest of the run on another time zone, and a failure in the sync checks left Google's sign-in
  blocked for every later page.
- **Proved both ways** by planting a throw in each, once with the fix and once with it taken out.
  The time-zone leak turned about 40 checks red in an early-morning run and none in a daytime one,
  so whether it was noticed depended on the hour.
- **One setting is still not put back**: the offline network the sync checks switch on. It is booked
  as WO-1.59.
- The harness is 1,600 checks, all green.

### The overdue tone works on the iPad again, and comes back after a trial — 2026-09-30

- **The two August failures did not come back.** The owner re-ran the 16 August iPad sitting before
  anything was built. A timer going off over the app with Planbook on screen no longer silenced the
  overdue tone: both the 5 and 10 minute tones played on time. A deliberate attempt at the "erratic"
  behaviour, with three passes open, overlapping tones and returns between thresholds, chimed at
  every threshold and at nothing else. One likely reason is the iPadOS update since August (26.5.2 to
  26.6), but that isn't proven. The record is `TESTING.md` § WO-2.33.
- **The tone comes back as it is, one device first.** The owner turns the header speaker on on the
  teaching iPad and uses it in real periods. The default for everyone else stays off until that trial
  has run for two weeks. Changing the default is booked as WO-2.57.
- **Nothing in the app changed.** The audio probe page in `tools/` is kept for good as the first thing
  to run if the tone goes quiet again. The runbook for the sitting is
  `plans/runbooks/wo-2-33-runbook.html`.

### A first sign-in is no longer announced as a reconnect — 2026-09-30

- **Signing in from *Open from Google Drive* on a fresh device now says "Connected to Google
  Drive."** Before, the screen reader heard "Reconnected to Google Drive." on a device that had
  never connected. The header's sync button, drawn only on a device that has connected, still says
  "Reconnected", which is true there. The sentence is decided by whether the device had opted in
  before the tap, so the sign-in cannot change its own announcement.
- **Proved both ways** by two new harness checks, one per door: 1600 of 1600 with the change, and
  1599 of 1600 with the old `src/auth.js` put back, the one failure being the door hearing
  "Reconnected". Build v147.

### Ships 2 and 3 are closed on the real term — 2026-09-30

- **The first-grades gate is closed.** Its last two boxes closed on the owner's readings: the letter
  bands now start at the half point below each whole number (89.5 for an A-, 86.5 for a B+, and so
  on), which is how the SIS rounds, and a check against the SIS confirmed the letters match. The
  backup drill was run with real grades and worked.
- **The praise list moves on real data.** Run two weeks apart on the real term, it surfaces a
  different set of students, which is the test that says the ranking is working. That was the last
  open line on WO-4.3.
- **The signals gate is closed, and with it all of Phase 4.** The owner has watched both lists over
  the first four weeks of the term and ruled them accurate: the flags match the numbers, the lists
  change week to week, climbers outrank steady students, and the quiet middle names the right people.
  The default thresholds stand. Nothing about the classes was written down, by choice, so the runbook
  written for this sitting (`plans/runbooks/wo-g3-runbook.html`) stays as a procedure and was not
  filled in.

### A section that fails no longer changes what the next one sees — 2026-09-30

A harness change only; nothing in the app moved.

- **When a section of the browser harness throws, the device emulation and page-start scripts it
  had turned on are now put back** before the page reloads for the next section. Before, a failure
  while the page was set up as a touch iPad left every later section on a touch iPad, and a failure
  in the sync checks left a fake Google sign-in loading into every later page.
- **Proved both ways** by planting a throw, once with the fix and once with it taken out.
- **Three settings are still not put back** (print media, a time zone and blocked URLs). They are
  booked as WO-1.58.
- The harness is 1,598 checks, all green.

### A restore or a download now provably closes an open draft — 2026-09-29

A harness change only; nothing in the app moved.

- **Two new checks open an outreach draft and then replace the document under it**: once by a
  restore through the real Replace button, and once by a sync that downloads while the draft is
  open. Both read the draft window closed afterwards.
- **Deleting the call that closes it now turns those two checks red**, where before it turned
  nothing red. That was proved by taking the call out and putting it back.
- The harness is 1,598 checks, all green.

### The first-grades gate, worked — 2026-09-29

WO-G2 was worked at school from its runbook, and six of its eight boxes are closed.

- **The grade math held.** All fifteen worked cases in `docs/grade-math-cases.md` checked on paper,
  and a real class's grade computed by hand matched the app for three students: one with a
  `missing`, one with an `excused`, one with an empty category.
- **Entry fits the bar, exactly.** One real assignment across all five classes (119 students) took
  twenty minutes, four per class. Scrolling in the 26-student class was the one thing that slowed it.
- **The grade sheet's order matched the SIS** on a real 26-student re-key, top to bottom.
- **Still open: the letter scale and the backup drill.** The SIS rounds half up (89.50 is an A-,
  89.49 a B+), and the app never rounds, so its bands need to start at 89.5, 86.5 and so on. The
  drill was not run.
- **The OAuth-paperwork line moved to WO-7.3**, which already cannot close without the submission, so
  this gate is about grade arithmetic only.
- **Every phase has a ship.** Calendar and glance page in Ship 2, outreach in Ship 3, and a new
  Ship 4 for sync, packaging and the 1.0.0 call. These are ship numbers, not new gate dependencies.

### A tardy's time can be corrected afterwards — 2026-09-29

Tap a student's name, and the history dialog now has a time field beside the note for a tardy or a
dismissal.

- **It opens on the time the tap stamped**, or empty on a past day that was never stamped. Whatever
  you set is what the mark says, and the grid cell shows it when the dialog closes. Emptying the
  field removes the time.
- **A past day keeps its own clock offset**, so an October tardy typed in November is still an EDT
  time.
- **The tap is unchanged.** It is still one tap per student, and it still stamps only on today's
  column.
- **A dismissal that closed a hall pass keeps the pass's time.** The dialog shows that time and says
  why it can't be edited.

(WO-2.55. Harness green at 1596/1596, with a check that crosses a daylight-saving change so the two
offsets differ. Read on the iPad at v146 by the owner on 2026-09-29.)

### Nothing above the attendance grid moves while you mark — 2026-09-28

Three things above the attendance grid used to jump under your finger.

- **The first tap no longer pushes the grid down.** The first tap on a student opened a sentence
  about unconfirmed students counting as absent, which pushed every row down. That sentence is now
  the state line's tooltip. The count and the amber colour are unchanged, and a question mark still
  counts as absent until you tap it.
- **Paging no longer moves the pager.** Pressing ◀ Earlier opened a band above the state line,
  which pushed the pager down under your next click, and the band's own *Back to today* button
  duplicated `Today`. Now the state line itself says *Today is not on screen.*, at the same size and
  with no button.
- **An unlocked past day keeps its count.** The state line reads *Editing Mon 9/21 · 3 unconfirmed*,
  so that day's question marks stay visible.
- **The term-rollover band stays up while you page.** The band saying today is in another term no
  longer disappears when you page back, and its Switch button still works.
- **The pager's buttons sit together.** ◀ Earlier, Today and Later ▶ are grouped at the right, and
  the date range between them is gone, since every column already shows its date.

(WO-2.56. Harness green at 1588/1588. A new check measures the pager and the first row to the pixel
across the first tap, paging, unlocking, Today and the last question mark, at laptop, iPad landscape
and iPad portrait sizes. Read on the iPad at v145 by the owner the same day.)

### The privacy policy names the second way Google's sign-in can load — 2026-09-28

Since a fresh device gained *Open from Google Drive*, the privacy policy and the FERPA document
were one door short: they said Google's sign-in library loads first when Connect is tapped, and that
a device where Connect was never tapped fetches nothing from Google. Both now name both doors, say
the library loads each time Planbook opens only once a sign-in has succeeded, and promise that a
device where neither Connect nor *Open from Google Drive* was ever tapped fetches nothing from
Google. The two documents carry that statement word for word, and both read *Last updated 28
September 2026*. Nothing the app does changed. Only the words did, including nineteen code comments
and harness labels that still described the narrower app. (WO-7.16 — harness green at 1572/1572; a
device that takes neither door makes no request to Google, measured on the network. Read off the
live `/privacy` at v144 after the push that also carried WO-7.9.)

### A new device can open the year you already have in Google Drive — 2026-09-28

A fresh install had no way into a year that was already in Drive: sync looks only for this device's
own year, and a fresh install starts a new one. Now, on a device with nothing on it yet, the home
screen's empty state offers two ways in under *Add your first class*. *Open from Google Drive* signs
in, lists the Planbook years in your Drive by year, device and date, with no class or student names,
and opens the one you pick. It is then ready to sync with the other device straight away, with no
spare conflict file. *Restore a backup file* opens the usual restore. Both appear only on a device
with nothing on it, and go away for good once you add anything. On the iPad the first tap may only
load Google's sign-in, so tap *Sign in to Google* once more. Sync is still not a backup. (WO-7.9 —
harness green at 1572/1572; a device that takes neither door makes no request to Google, measured on
the network. Both doors read by the owner on the iPad at v144 on the deployed app.)

### A sync Google refused no longer looks like one that worked — 2026-09-28

When a sync found the Google sign-in had ended, either because the hour ran out or because Google
refused the sign-in, the header's sync button went back to the normal colour a successful sync
leaves. A teacher who tapped once and walked away had no reason to think her year had not reached
Drive. Now the button stays white with the crossed-out cloud, and its tooltip says *The last sync did not reach
Google Drive, because the Google sign-in had ended*. One tap signs in again and syncs, and the button
returns to its normal reading. (WO-7.15 — harness green at 1555/1555; the two new checks were red
against the old code and red again with the fix switched off. Read by the owner on the laptop at
v142 on the deployed app.)

### A sign-in Google has refused signs you out instead of refusing every tap — 2026-09-27

If Google withdrew Planbook's access partway through the hour, for instance because it was removed
under your Google account's third-party access, the app still believed it was signed in. Every tap
of the sync button went to Google, was refused, and tried again the same way next time, and About
kept saying *Connected*. Now the first refusal clears the sign-in on this device, so the next tap
opens Google's sign-in window and About offers *Connect Google Drive*. A sync that fails for any
other reason leaves the sign-in alone. (WO-7.14 — harness green at 1553/1553; red with the fix
removed, and red again when every failure was treated as a refusal. Read by the owner on the laptop
at v141 on the deployed app.)

### The check for a lapsed Google sign-in stops tripping over itself — 2026-09-27

Housekeeping, no visible change: nothing under `src/` moved. The harness check for a sign-in that
has run out disconnected while Google's sign-in request was still pending, then read the panel before
it had settled. It now waits, for a bounded time and never a fixed sleep, for that request to finish
before disconnecting. If the wait runs out, the check skips and names the pending request rather than
failing at random. WO-7.13's check now also asserts that it starts from *Connected*, the premise it
had never checked. (WO-7.12 — harness green at 1551/1551 on three verifier runs and twenty implementer
runs, 0 skipped. With the wait removed, the new skip fires and names the pending request.)

### About stops saying Connected once the Google sign-in has run out — 2026-09-27

If About was open when the hour-long Google sign-in ran out, tapping *Sync this year now* still
showed "Connected" and kept the Connect button hidden. The sync correctly refused to run, but only
half of the panel was redrawn. Now every sync redraws the sign-in half as well, so the Connect button
comes back as soon as it is needed. (WO-7.13 — harness green at 1551/1551 and red with the fix
removed; mutation-proved. Read by the owner on the laptop at v140 after the token lapsed.)

### A harness section that fails no longer changes how later ones run — 2026-09-27

Housekeeping, no visible change: nothing under `src/` moved. The date-field checks turn off the
harness's touchscreen pretence to type, and turn it back on at the end. If one of them failed in
between, every later section ran as a laptop instead of a touchscreen, with no sign that anything had
changed. The switch back now happens however the section ends. An audit of the other sections found
the same shape in 21 more, left for a decision rather than fixed piecemeal. (WO-1.56 —
harness green at 1550/1550, and removing the switch-back while forcing a failure left the next
section on the wrong pointer.)

### The date-field checks are green again — 2026-09-27

Housekeeping, no visible change: nothing under `src/` moved. Since the evening of 2026-09-26, three
harness checks on typed dates had failed on every run. The browser had changed and the app had not.
Edge 154 accepts keystrokes into a date field while the harness is pretending to be a touchscreen
and does nothing with them. Those checks now type on a keyboard, as a laptop does, and a new check
tells a browser that ignores keys apart from an app that has gone wrong. (WO-1.55 — harness green at
1550/1550, and putting WO-1.47's defect back turned all three red with the classroom symptom.)

### Sync can be switched off without signing in first — 2026-09-27

Since every launch now starts signed out, a device that had opted into Drive sync could only be
switched off by signing in to Google first, just to press Disconnect. About now shows **Stop syncing
on this device** beside Connect whenever this device is opted in. One tap switches sync off and the
header's sync button goes away, with no Google window and no network needed. When you are signed in,
the tap still signs you out of Google as Disconnect did. The privacy policy says so. (WO-7.11 —
verified in the harness, and drawing the control only when signed in turned it red. Four harness
checks are red, and they are red on the previous commit too. Read by the owner on the iPad at v139.)

### Google Drive no longer asks to sign you in by itself — 2026-09-26

On a device that syncs, Planbook used to try to renew the Google sign-in every time it opened or came
back onto the screen. Google has no way to do that without opening a window. On the iPad, that window
appeared over the app at every launch and blocked taps and updates; on the laptop, it left a red
"blocked" line in About. Now nothing is asked of Google until you tap. The sync button in the header
still shows how fresh this device's copy is, and when you are not signed in, one tap signs you in and
syncs. The privacy policy says so. (WO-7.10 — harness green at 1543/1543, and putting the launch
request back turned it red. Read by the owner on the iPad and laptop at v138, and the next deploy's
update read landing cleanly at v139.)

### A restore closes an open outreach draft once, not twice — 2026-09-26

Housekeeping: a restore (and a Drive download, which runs the same chain) now closes an open
outreach draft once rather than twice. No visible change. (WO-5.16 — harness green at 1538/1538. No
check yet opens a draft and then restores, so the run proves nothing broke rather than that the
draft still closes.)

### An update that did not finish no longer leaves the old version running — 2026-09-26

An update that did not finish no longer leaves Planbook serving the old version. Planbook now reads
only from the current copy stored on the device, and every launch tidies away older copies — so an
iPad whose About screen named two copies should settle to one on the next relaunch, with no trip
through Safari. Only Planbook's own copies are ever removed, and never one newer than the running
version. (WO-8.18 — read on the stuck iPad at v136, one copy. On that iPad the update installed only once
the Google sign-in pop-up at launch was blocked; that is WO-7.10's to fix.)

### An open app now notices a new version when you come back to it — 2026-09-26

Until now an open Planbook only looked for a newer version when it loaded a page. On an iPad that
resumes the app from the background without loading anything, that meant a deploy could go unseen
until a force-quit. The app now checks when it comes back on screen, at most once every five
minutes. When a newer version has taken over, a thin amber strip under the header says *A newer
version of Planbook is ready*, with a **Reload** button. Nothing reloads on its own: the strip waits
for the tap, and the tap saves any pending work before it reloads. The strip carries no student data,
but it hides in presentation mode so it doesn't sit on a projector, and it comes back when
presentation mode is turned off. (WO-8.17 — verified in the harness, and read by the owner on the iPad
and a laptop app window against the v135 deploy.)

### The sync button's "yesterday" check no longer depends on the hour it runs — 2026-09-26

The browser harness checks that the header's sync button calls a sync stale once a calendar day has
passed, not once 24 hours have gone by. The old check planted its last-sync time relative to
whenever the harness happened to run, so after 15:12 it could no longer tell the two rules apart.
The button could have regressed to "24 hours" and every afternoon run would have stayed green. Both
checks now run against a pinned local clock: a sync at 11:30 PM read at 12:30 AM must say stale
("Last synced yesterday at 11:30 PM"), and a sync at 12:30 AM read at 11:30 PM the same day must
not. A 24-hour rule and a 12-hour rule were each planted in the app and each turned one check red.
The app itself is unchanged; only the harness moved. (WO-7.8 — harness only, nothing to read on a
device.)

### The privacy policy says when Google's sign-in library loads — 2026-09-26

The privacy policy and `docs/FERPA.md` said nothing is fetched from Google until Connect is tapped.
Since the header's sync button, that is no longer the whole story: on a device that has connected,
the app renews its sign-in at launch and when it comes back on screen, and it loads Google's sign-in
library to do so. Both documents now say that the library loads first when Connect is tapped, then
each time the app opens on a device that has connected, until Disconnect. A device where Connect was
never tapped still contacts Google not at all. The two documents carry the same sentence, word for
word. The app itself does exactly what it did before; only the words changed. (WO-7.6 — deployed,
and the live `/privacy` page read after the push.)

### A sync that brings changes down now shows them — 2026-09-26

Until now, a sync that downloaded a newer gradebook from Drive replaced the data under the screen
without redrawing it, so the score grid or register you were looking at kept showing the version it
had just replaced until you left and came back. Now, when a sync brings changes down, the open screen
redraws. That works from the header's sync button and from **Sync this year now** in About. A sync
that only uploads, finds nothing to change, or fails leaves the screen exactly as it was, so nothing
blinks under a teacher who is working. Screens still do not redraw on every save, which would redraw
under someone typing. The redraw follows a download the same way it already followed a restore or a
year switch. The browser harness clicks the real button and checks both halves. (WO-7.7 — deployed, and
read on the laptop and the iPad in both directions.)

### The header says how fresh this device's sync is — 2026-09-26

A device that has connected Google Drive now shows a sync button in the header, last before About.
It shows whether sync is current, not whether you are signed in. It stays quiet when this device matches
Drive, and turns amber with a dot when there are changes that are not in Drive yet or the last sync
was on an earlier day. It shows a white fill when the Google sign-in has ended, and a red outline when
the last sync did not finish. Tapping it does what that state needs: it syncs, it reconnects (opening
Google's window straight from the tap, so Safari's pop-up blocker allows it), or it opens About at the
Drive section. It is never green, because a standing green light reads as *your gradebook is safe in
the cloud*, and sync is not a backup. On a phone-width screen there is no room for a fifth button, so
About carries the badge instead. A device that has never connected looks exactly as before and still
contacts Google not at all. Connecting is now remembered on the device (a yes/no, never the sign-in
itself), and a connected device quietly renews its sign-in when the app opens or comes back on screen.
(WO-7.5 — deployed, and read on the laptop and the iPad.)

### The deployed app can connect Google Drive — 2026-09-26

Until now the Google Drive section in About appeared only on a development machine, so the live app
had no sign-in for Google's reviewer to find. It now appears at `planbook.hwgteach.com` too; the
iPad's local-network address still does not draw it. Google's sign-in library is not loaded until a
teacher taps **Connect**, and a signed-out page contacts Google not at all — the browser harness
records the page's network traffic to prove both. While Google's review is pending, a line above
Connect says the app is in Google's testing mode, so a teacher who is not on the test list knows why
the consent screen turns her away. The privacy policy and the administrators' FERPA guide now say
*no third-party code unless a teacher connects Google Drive*, in the same words, and About no longer
claims Drive sync is part of this build. `drive.file` is still the only permission asked for. The
harness's teardown also closes the local server's open connections, so a finished run exits
promptly. (WO-7.4 — deployed, and read on the laptop and the iPad.)

### A front page at /about, for Google's reviewer and for anyone new — 2026-09-25

Nothing changes inside the app. Opened cold, the bare domain is the app with nothing in it: *No
classes yet.*, with no word about what Planbook is and the privacy link tucked inside About. That is
the page the Google verification form was going to name as the homepage, and a homepage is read for
exactly those two things. `about.html` now says what Planbook does, gives the privacy position in
three lines with links to the policy and the administrators' guide, explains how to install it on an
iPad and in Chrome or Edge — and why an iPad should be installed before real grades go in — and
opens the app. It is plain prose like the privacy policy: no script, not precached, and nothing an
installed app ever loads. Both WO-3.18 runbooks now give `/about` as the homepage, and WO-3.18 waits
on this page being live. The browser harness checks that the page is not precached, carries no
script, leaks no internal notes onto the screen, and is fetched over the network. `verify-deploy.mjs`
checks that the live `/about` is this page and not the app. A second work order, WO-8.16, is booked
to show the same front door to a first-time visitor who types the bare domain. (WO-8.15)
The page's Google Drive line now also says why Planbook would ask for Drive at all — to keep one
gradebook the same on a teacher's laptop and iPad — and that the app works fully without it, both in
the privacy policy's own words.

### Starting a work order shows how much of the five-hour usage window is spent — 2026-09-25

Nothing a teacher sees. Dispatches have been killed by the account's five-hour usage limit several
times, and the only warning was a guess made by feel. `node tools/wo-cost.mjs --window` now adds up
the usage recorded in session transcripts over the last five hours, across every project on the
machine rather than just this one. It prints that total beside the typical size of a dispatch and the
sizes at which dispatches have died. The figure is labelled an estimate wherever it prints, because
it is built from transcripts rather than from the limit itself. A missing or empty transcript folder
is an error, not a reading of zero, so "no data" and "nothing used" look different.
`--swapped` records an account swap so the count starts over. `wo-gate.mjs --start` now prints the
line too, as advice only: a start is never refused on it. (WO-1.39)

### The send flow's other block heading is checked — 2026-09-24

Nothing a teacher sees. When a draft can't be sent, the strip above it has two headings: one for an
undefined merge field, and a plainer *This draft cannot be sent* for the other three reasons — no
address for the recipient, no message chosen, or *Copy me* with nowhere to copy to. Only the first had
ever been checked, because every blocked draft in the test harness had a bad field in it. So a change
that told a teacher whose only problem was a missing guardian address that her draft had an undefined
field would have passed. The harness now builds a draft blocked only by its recipient and checks that
the strip says *This draft cannot be sent*, gives the right count, and does not tell her to fix a
field. Deliberately breaking the heading now makes the new check fail, while WO-5.5's two checks
still pass. (WO-1.37)

### The sweep checks what the planning documents say about work orders — 2026-09-24

Nothing a teacher sees. The runbooks under `plans/` state work orders' statuses in their bands and
dependency strips, and until now nothing checked them: a runbook could say a work order was still
locked, or not started, long after it had landed. The sweep now reads the status claims in those
documents and compares each one with the tracker, and a claim that disagrees is reported for a
person to review, with the file, the line and both values. A passage that records what used to be
true is left alone. The first run found four out-of-date strips in two runbooks, repaired in the same
sitting. (WO-1.52)

### The sweep notices if the browser harness stops containing its sections — 2026-09-24

Nothing a teacher sees. Since WO-1.44, a section of `verify-shell.mjs` that throws is contained by
`runSection()` instead of taking the rest of the run with it — but only as long as every section is
actually run through it, and a green run cannot tell. The sweep now fails if the harness goes back to
calling sections directly. It checks the shape of the loop, not that containment works: a planted
throw is still the only proof of that, and whoever edits `runSection()`, `recoverPage()` or the loop
owes one. The paragraph in `tools/README.md` that still said nothing wraps a section was rewritten in
the same sitting. (WO-1.45)

### The fence between paired pipeline files says what it is actually checking — 2026-09-23

Nothing a teacher sees. The sweep's check that holds the pipeline's paired files to each other now
says when an excuse has lost the passage it depends on, including on a result a person is asked to
review, where it used to say nothing. It also counts occurrences per claim instead of in one total,
so a claim that has stopped checking anything shows as a zero. A zero stays green. The first run
found one: `.claude/commands/wo.md` no longer contains the phrase its first claim looks for.
(WO-1.43)

### A tapped day on the calendar opens on that day — 2026-09-23

Tapping a class's recorded day on the calendar opens that class's register on that day, with its
marks, instead of on today. It lands there directly, with no flash of today on the way. The day opens
read-only, as any past day does, and `Today` brings you back. A day in a term that has ended opens
with that term selected; a day between terms opens on itself, and the band says where it is. Opening
the register any other way still lands on today. (WO-6.5)

### The three document links in About are measured — 2026-09-22

Nothing a teacher sees. The About modal's three document rows — the privacy policy, the guide for
administrators, and the licence — depend on a `min-height: 44px` under `(pointer: coarse)` that no
tool had ever measured; every modal sweep selects `button, input`, and a `.doc-link` is an `<a>`.
Deleting that one declaration left every check green and put three sub-thumb targets in the modal a
teacher opens to find the privacy policy. The harness now measures all three on a coarse pointer and
names each row with its own link, so a missing floor reddens the line instead of passing silently.
Proved by deleting the declaration: exactly one check went red, with all three rows at 33px. (WO-8.14)

### The four printable sheets print as sheets — 2026-09-21

The attendance record, the grade sheet, a student's report and the calendar month now come off the
printer looking like documents rather than like screenshots of the app. Each opens with a band
naming what the sheet is, the class, the term with its dates, and the date you printed it; the
grade sheet's band carries the letter scale in force, because that is read off the page while
re-keying into the SIS. No button, tab or toolbar prints on any of them. Where the app forces a
second page — the attendance record's day-by-day grid, the grade sheet's later slices — that page
opens with one thin line naming the sheet again. The month prints landscape on a laptop; on the
iPad, Safari ignores the instruction, so turn the preview sideways by hand.

**No printout carries accommodation, medical or plan data — in either mode, from any screen.**
Presentation mode does not have to be on: a support dot, an open supports panel and a review count
are hidden on paper unconditionally, including on a plain Ctrl+P of a screen that is not a print
surface. A printout left on a desk is the same disclosure as a projected screen, and there is no
setting to remember.

The grade sheet also stopped printing its heading alone on page one, so a class whose whole term
fits one slice now comes out on one sheet. Two things this did not change, named so they are not
read as gaps: a student's report still prints the hall-pass card as it draws on screen, and a
Ctrl+P of the home page or the concern list still prints the names those screens are showing.
(WO-8.4)

### About says what licence the app is released under — 2026-09-21

About already linked the privacy policy and the FERPA document. It now names the third one: a
**Source and licence** heading with a single row under it, *Released under the Apache License 2.0*,
which opens the licence on GitHub and leaves Planbook where you left it. It sits under a heading of
its own rather than under *Privacy and student data*, because a licence filed beside the student-data
documents reads as a term about student data.

The row says the licence's name and nothing else — no copyright line, no version, and no summary of
what the licence permits. A summary would be a licence term this project did not write and cannot
honour, and the one place the copyright holder is stated stays `LICENSE.md`. (WO-8.13)

### A contact to several people is filed under all of them — 2026-09-20

The entry written to the contact log when a message leaves used to name one audience — whoever the
draft was addressed to — so a note to both guardians and the counselor read as a note to a guardian.
It now records every drawer it reached, primary first, and the history card shows one chip per
drawer. The sentence on a signal card that says *you wrote to their guardian about this on Sep 6*
names all of them too. The cooldown reads neither field: a message silences only the rule it was
about, exactly as before. Entries written by earlier builds read back unchanged, and nothing already
in your log has been rewritten — the log still has no way to edit or delete anything. This closes
the thing the entry below said was not yet done. (WO-5.15)

### One draft can go to several people, and one of them is primary — 2026-09-20

A message to both guardians, or to a guardian and the counselor, used to be the same draft written
twice. Now you pick as many of them as you want from the same list, and mark one **primary**: the
primary is who the message is addressed to and who `{{guardian.name}}` and every other merge field
resolves against, and everyone else rides in Cc, with your own copy last. The row asking *which of
them is it written to* only appears once two people are on the message — with one person the
question has a single answer, and the line under the list already names her.

**Someone with no address on file can no longer be chosen at all.** She is still drawn, still says
what is missing, but the tap is declined where your thumb is rather than taken and then blocking the
whole draft. That was the right behaviour when a draft went to exactly one person — choosing her was
a question, and the dead draft was the answer — and it is the wrong one over a finished message to
two other people. The app still never opens a mail window with an empty To field, and it still never
quietly drops a recipient to make a draft work.

Putting somebody on or off the copy list leaves what you have typed alone. Changing who the message
is *written to* still asks first, as it has since the draft learned to survive a change of mind. One
thing not yet done: the contact log still records the primary's audience alone, so a note to two
guardians and the counselor is filed under the primary — incomplete rather than wrong, and booked.
(WO-5.8)

### Every compose door can carry several addresses — 2026-09-20

Nothing a teacher sees yet. The three compose doors — the default mail client, Gmail and Outlook
— and the copied draft now each take a list of addresses rather than one, encoded as RFC 6068's
comma-separated list rather than a single escaped string. Nothing on screen changes: the app still
addresses one person until the recipient picker lands. Everyone after the first rides in **Cc**,
never Bcc — a message that must not join two people is two messages, and Bcc would make that
mistake invisible rather than impossible — and the disclosure argument is written where the code
picks the header. The length warning counts every address and still warns rather than truncates, so
no recipient is ever dropped to fit. (WO-5.14)

### Every template, whatever the recipient — 2026-09-20

The draft window used to show only the templates written for whoever the message was going to, so
a good note about missing work had to be written again for the counselor. Now every template you
have saved in that tone is on the list, and the one you picked stays picked when you change who it
goes to — it is just re-addressed. Concern and praise are still kept apart: a concern template is
never offered for a praise draft. (WO-5.13)

### The signal engine can say a rule is early rather than silent — 2026-09-20

Nothing a teacher sees yet. A concern column that is thin in week one and a concern column that is
thin because a rule was never built read exactly the same on screen, and the engine could only
speak to the second: `inertRules()` answers *which rules are not built*, and has answered an empty
list since the last unbuilt rule landed in August. `notYetRules()` now answers the other question —
which rules cannot fire because the term has not yet produced enough of the thing they measure —
and it is a second reader rather than a widened one, because a list mixing *not built* with *not
yet* is a list a teacher cannot act on. Ten of the fourteen rules carry their own reading of
*enough*; each is handed its own measured numbers and nothing else, no document reaches a rule, and
nothing re-runs the rules to find out. No screen wears the sentence yet — which surface should, if
any, is a room argument still to be had. (WO-4.6)

### The last fixture that guessed a date off the calendar now derives it — 2026-09-20

Nothing a teacher sees. The four verification fixtures WO-1.44 left guessing a future date off the
calendar are settled. The one that authored an event — the WO-2.52 day off, the twin of the `today + 9`
that cost 766 checks — now derives its date from the document over a record the fixture plants on
purpose, and asserts the walk at the site on every run. The other three plant term edges, which no
per-class gate reads against a neighbour's record; each says so at its own line. The walk itself
lives once, in `lib-dates.mjs`, with a sixty-day ceiling. Green on four days, one of them a real
weekend; a mutation that stopped the walk reddened exactly the line built to catch it. (WO-1.46)

### The harness stops going red for a week every September — 2026-09-19

Nothing a teacher sees. The verification harness plants one attendance record on purpose and leaves
it behind — later sections use it to catch a screen writing onto the wrong date, or reading the
whole attendance array without filtering by class. It sat on a hard-coded September 9th, and the
register's ◀ Earlier page reached back far enough to touch it from the 17th through the 24th: for
eight days every September the run went red in a block that had never heard of the fixture, fifteen
checks lost to a throw, with the app innocent throughout. The record's date is now worked out from
the harness's own clock — three pages of ◀ Earlier back, the far side of a page nothing draws — and
the attendance section asserts at its first read that it is still there, still on a class you can
see, and still out of reach of every page the run pages to. The window it collides with was left
exactly where it was; it was never the side free to move. (WO-1.53)

### The review count's tap lands on a page that says where the window ends — 2026-09-19

Tapping *N review coming up* on the home screen opened this month's calendar, and when the grades
lead window ran into next month the review it counted was one page on, with nothing saying so. The
tap still lands on this month — the landing the home button already has — and when the window's far
edge lies past the page on screen, a sentence under the grid names that edge and points at the →
arrow. It follows you to the week view, reworded for a shorter page, and disappears on its own when
you page to the month that holds it. The sentence is about the lead time you set, never about a
review: the row still carries no name, no date of a review and no kind, and under the projector row
and sentence both go. Read on the iPad the day it closed, along with the glance page's own two
readings — the praise column is on the page and not buried, and the page is up inside a second —
which close **WO-6.4, the glance page**, and with it the roadmap's box for it.

### The home screen shows who needs you — 2026-09-16

**The glance page's fourth panel is drawn**, between *Waiting to be graded* and *Closing in*: two
columns, concern and praise, ranked exactly as the *Who needs you* screen ranks them — the praise
side by delta, never by level. Each column shows **four** students, the owner's number, then *and
N more ›*; a column the engine held rows out of on cooldown says so in a foot. Every row is a door:
tapping a student opens her card on the signals screen and closing it returns focus to the row she
was tapped from, in the column she was tapped in. *The full list* and *The quiet middle · N* open the
same screen at the head and at its held rows. The cards' *N need you* chips now count the same
reading the panel draws, so the signal pass runs once per class per render instead of twice, and the
home screen can no longer disagree with itself about the count.

**Under the projector the panel shuts rather than hides**: no columns, no names, no foot — the
header stays with the count kept, *8 students are flagged and 2 are climbing*, and nothing says what
was withheld. Not one support field reaches the page in either mode; the only supports-derived read
on the glance page is the review count, already reduced to a number.

Two readings are owed to an iPad before the work order closes: whether the praise column is reachable
without scrolling past the week and the queue, and whether the page draws in under a second on a
full year. Shell cache is v119.

### The week, the grading queue, and what is closing in — 2026-09-16

**The glance page draws three of its panels now**, under the class grid and in the order a teacher
needs them. **Today and this week** lists what is scheduled from today through six days on — an event
opens the calendar's week on that day, a due date opens the assignment's editor, and a term edge opens
that class's term editor, exactly where the month grid's chips already go. **Waiting to be graded** is
one row per assignment with ungraded work in the open term, headed with a count that is the sum of the
cards' *N to grade* chips, and a row opens that assignment's column. **Closing in** carries grades-due
dates inside their lead time, approaching term edges, and IEP/504 reviews **as a count** — *1 review
coming up*, with no name, no date and no kind. Under the projector that row is absent, and nothing says
anything was hidden.

**Two rulings shaped it, both the owner's, both made at dispatch.** A grades-due date appears **only**
under *Closing in*, never under *Today and this week* — so a deadline outside its lead time appears
nowhere on the glance page until its warning starts, and is on the calendar the whole time. The quiet
panel's first chip changed its word to match: *Nothing scheduled through Sat*, because *nothing on the
calendar* was false on a week whose only entry is a deadline not yet due a warning. And **all three
kinds share one window**, the lead time set for grades, with the panel's head saying so in words. A
review therefore gets the notice chosen for re-keying grades; that cost is accepted rather than
hidden, and a second lead time would be a second setting nobody typed.

One known edge is booked rather than fixed: the review count opens the calendar on this month, so a
review early next month is counted on the glance page and not on the page the tap opens. It is
WO-6.9. (WO-6.8)

### A quiet day says so, in one panel — 2026-09-15

**The home screen has a stack now, and the class grid is its first panel — unchanged.** Under it,
on a day with nothing due, nothing waiting to be graded, nobody needing attention and nothing
closing in, sits **one** panel that says so, with four chips naming what was looked at: the week
that was read, the classes whose queues were checked, the students both signal columns were run
over, and the lead time the teacher herself set. The other four panels are **absent from the page**,
not hidden — a source with nothing draws no panel at all, so "five empty panels" is not one dropped
class away.

**The panels it is the empty state of do not exist yet, and that is the order on purpose.** WO-6.4
was cut in three the same day; this is its first third. `src/glance.js` holds one reader per source —
the week, the grading queue, the attention hits, what is closing in, and the quiet middle — and each
is a call into an engine that already exists, handing back that engine's own array. **No arithmetic
lives in the file**: no percentage, no threshold, no rule, no date compared to another date. So the
four panels arrive filled rather than the quiet rule being rewritten to notice them, and the three
numbers a teacher can see at once — the card's *2 to grade*, the queue, the hits — move together
because one reader feeds each.

**The quiet panel carries a door.** *The quiet middle · N* lands on the signals screen scrolled to
its quiet-middle panel, with the same N on both sides from the same function — the students who are
neither in trouble nor being praised, which on a quiet day is the most useful list on the screen.

No view was added; the page is still the home screen, and a reload still lands on it. One cost is
named rather than hidden: a genuinely quiet morning runs the signals pass once more per class than
before, once for the cards and once for the page. (WO-6.7)

### The status line empties with the rest of the form — 2026-09-15

**Outreach: the status line now empties with the rest of the form under the projector**, so a
rebuilt-for-guardian note or a handoff sentence no longer sits inside the hidden form. It was the
one field the projector branch hid rather than emptied — never on the glass, but one dropped
`hidden` class from being read, which is the difference the flow's own rule draws. The fix is on the
model, not the paint: the projected model carries an empty status, and the paint keeps drawing
whatever the model says. When the projector goes off the sentence is redrawn beside everything else
the same flip brings back, which is the owner's ruling rather than an omission (WO-5.10).

### Where your mail lives — 2026-09-14

**Outreach now asks where your mail lives, and `mailto:` is one of three answers rather than the
only one.** Three chips in the draft modal — *Default mail app*, *Gmail in the browser*, *Outlook on
the web*. Under the default nothing has changed: *Open in my mail app* hands the draft to the mail
client exactly as before, which is what the iPad wants and what it still gets. Under either webmail
the draft opens instead as a filled compose page in a new browser tab, so an installed Planbook is
never navigated away from itself by a `mailto:` handler — the defect that struck WO-5.11, where
Gmail-as-handler either swallowed the app or left a blank tab, and the app could not even tell the
teacher which, because a browser's protocol-handler table is not something a page can read.

**This buys no permission and costs none.** A compose URL is a link to a web page the teacher is
already signed in to, not an API call — no mail scope, no Google script fetched, no `window.open()`.
The preference is a `planbook_` browser key and never reaches the year document. The privacy policy
and `docs/FERPA.md` say what the handoff sends and where, in the same words.

Read on hardware by the owner 2026-09-14: the installed PWA and a plain Chrome tab both open Gmail
compose filled with paragraph breaks intact and leave the app on the draft, and the iPad is
unchanged. Outlook ships behind that reading for want of an account to test it with, and its
Acceptance line says so rather than being ticked. (WO-5.12)

### Copy the draft — 2026-09-12

**An email draft has a second way out.** *Copy the draft* sits beside *Open in my mail app* and
puts the recipient, the subject and the message on the clipboard as plain text, ready to paste into
Gmail or any other webmail — for the teacher whose real mail lives in a browser tab and whose
`mailto:` default opens nothing she uses. It costs no new permission: Planbook still sends nothing
and asks Google for nothing. A blocked draft cannot be copied, presentation mode disables the
control with the rest of the flow, and copying writes nothing to the document — `wo-sweep.mjs` § 24
asserts that structurally. The clipboard gets LF where the `mailto:` gets CRLF, on purpose: handing
the clipboard CRLF is how a bare `` reaches a compose window and draws a second paragraph break,
and a check that only read the clipboard back would have passed over it. Read on hardware by the
owner the same day — iPad Mail and a laptop Gmail compose, paragraphs intact on both. (WO-5.7)

### A `🔒 GATED` work order has to say what it is gated on — 2026-09-12

**`🔒 GATED` was always two halves, and only one of them was enforced.** *Do not start it* has been a
single line in the gate report since WO-2.14. *What it is gated **on** is the work order's to say* was
an obligation on the document that **nothing read** — so a lock could outlive its reason silently, and
one did: WO-7.2 wore one for seventeen days after WO-3.10 had demolished the reasoning behind it for
the whole of Phase 7, went circular against WO-3.18's demo video, and was found by a human reading an
unrelated runbook.

`wo-gate.mjs` now refuses a bare `🔒 GATED` twice — as a second problem on the work order's own gate
report, under the refusal the lock already earns, and **directory-wide in `--audit`**, which is the
half that matters: a lock is the one status that guarantees nobody runs a gate report on it. The
status line prints **as typed** on a refusal now, because the reader being turned away is the one
person who needs to know what the wait is. `--self-check` gains a fortieth plant, walking three
states — bare, stated, and `🚧 BLOCKED` staying outside the rule.

Both live locks gained a suffix copied from the sentence already in their own bodies: WO-G3 waits on
four weeks of a real term's grades and attendance, WO-7.3 on Google's verdict on a submission nobody
has made yet. `plans/work-orders/README.md` § "Header fields" gains a **Status**, specifically row
recording which four statuses take a suffix and that **nothing parses it** — it is prose for a person,
and a reader that expected a date would make the sentence unwriteable.

**The check found a live instance on its first run, which is what a plant is for.** WO-3.18's lock was
stated, and its stated gate — *"put it back to `⬜` when WO-7.2 lands"* — had been discharged on
2026-09-07 and sat on the row for five days after. It came off by hand, ratified afterwards, because
the check reads whether a gate is **stated** and never whether it is still **live**; no grep reads the
second. A green `--audit` is not a claim that every lock is still earning its glyph.

*Nothing a teacher sees: `src/`, `index.html`, `sw.js`, `privacy.html`, `manifest.json` and `icons/`
are untouched, and no `CACHE` bump is owed.* (WO-1.31)

### A `Depends on` that names no work order is refused, unless it says so in one of six ways — 2026-09-08

**WO-G4 — the 1.0.0 call — cleared its own gate.** Its `**Depends on**` read `every work order`: a
true English sentence naming no id, and a value that parses to zero ids is indistinguishable from
every dependency satisfied. The gate printed a `NOTE` for a human nobody reads, then `PASS`. WO-8.1's
`every phase` had done the same until August. The field is now refused when it holds no `WO-` id
**and** is not one of this directory's ways of saying *no dependencies* — `—`, `-`, `–`, `none`,
`nothing`, or `nothing` with a reason after it. WO-G4's field names WO-8.1 and keeps the clause after
it, so the report reads `FAIL | dependency WO-8.1 is ⬜ NOT STARTED, not ✅ DONE` — a refusal a reader
can check.

**This is the sibling of the entry below and its answer is deliberately not the same one.** `Owes` is
acted on, so a value there that parses to zero ids is illegitimate in every case and is refused
flatly. `Depends on` is reported, and a zero-id value is legitimate **forty-one times out of
forty-two** — twenty-one work orders write `—` and mean it. The shared predicate over both fields
that these two rows keep suggesting reddens thirteen of the self-check plants; the sentinel arm is
what buys those thirteen back, and it was landed and measured green over all forty-one **before** the
refusal arm was written.

**What changed was measured rather than asserted.** All 169 gate reports were captured before and
after and diffed: **27 changed, 142 byte-identical**, and 26 of the 27 are work orders losing exactly
the spurious prose `NOTE` this row removes. The twenty-seventh is WO-G4. `--audit` is byte-identical —
it does not read this field — and `--self-check` goes 37 → 39, one plant per arm, with the naive fix
reddening five of them. (WO-1.30)

### An Owes field that names no work order is refused, and the audit prints every row it counts — 2026-09-07

**`**Owes**` is the one header field the tool acts on rather than reports**, and WO-4.3 had carried
a true English sentence in it since August — a re-homing described in words, naming no work order.
`--audit` counted the work order, printed no row for it, and reported `0 problem(s)`: a cross-check
that could not fail on the input it was written for, because both of its loops were handed an empty
list. A value that parses to zero work-order IDs is now refused at `--audit` and at `--tick`, and the
section prints a row for every work order it counts — so the rows and the tally can never again
disagree in silence. WO-4.3's field is gone; what it said moved into that work order's body beside
the 📆 line that already carries the same fact where a tool can see it.

**The refusal is deliberately not extended to `**Depends on**`**, which is reported rather than acted
on and legitimately names nothing in about thirty work orders. The tempting shared predicate over
both fields was written and measured rather than argued about: it reddens thirteen of the
thirty-seven self-check plants. Two new plants hold the refusal, and the whole of the pre-WO-1.29
script, run under `--self-check --against`, reproduces the original defect verbatim.

### A work-order header field's value is read by position, not by name — 2026-09-07

**`wo-gate.mjs` applied the § "Header fields" position rule when scanning field names but not when
extracting values**, so a field name written in prose inside a header block was read as a real
field — WO-6.3's italic note produced a phantom **Owes** that surfaced on two unrelated work orders,
neither of which has an **Owes** field or ever had one. One predicate now serves both halves, and a
field-shaped token in a non-field position draws a NOTE naming its line. **Found one live instance in
the tree while building it**: WO-2.52 had written `**Takes from WO-2.51**` mid-sentence, which the
position rule correctly declines to read as a field, so the field moved to a line start rather than
the parser loosening to accept it.

### A comment that counted the listeners under it stops counting — 2026-09-06

**`src/shell.js` opens with a paragraph introducing the app's event delegation, and it counted the
document-level listeners below it.** The figure said three. There were twelve the day the row was
booked and eleven the day it was built. It had not moved while `beforeinput`, `change`, `focusin`
and the drag listeners arrived underneath it, and nothing in the repository noticed any of them —
the same shape WO-1.40, WO-1.42 and WO-1.45 each found somewhere else: a hand-typed number in prose
that nothing reads.

**The count is gone rather than corrected.** The row offered two repairs and this is the first of
them. The paragraph now names the three listeners it is actually about — `submit`, `input` and
`keydown` — and states no figure of any kind, so there is nothing left in it to drift. The census
moved to one command, `grep -n '^document.addEventListener' src/shell.js`, which cannot go stale.

**The second repair was refused on the sweep's own test.** Writing the true figure and fencing it at
runtime is what `wo-sweep.mjs` § 22 does for this repository's check count, and § 22 earns its keep
because the number it guards is load-bearing for a recovery procedure other documents send a reader
to. Nothing anywhere acts on this one — the names carry everything a reader of the paragraph needs
and the figure carried only the risk. A fence would also have had to rule, in as many words, on
whether `DOMContentLoaded` counts, since it is a boot hook and not a gesture, or fail on its first
honest disagreement and teach its next reader to disbelieve it. The conditions for re-opening that
choice are written at the line.

**The dates are the evidence.** The row was booked against a census taken on the afternoon of
2026-09-06, and WO-1.48 landed that same evening, took the `focusout` listener back out and moved
the figure before the repair was written. A number typed here on the day it was booked would already
have been wrong on the day it was built.

**The replacement command was wrong on its first draft, in this row's own way.** Unanchored,
`grep -n document.addEventListener src/shell.js` matches the sentence advertising it and returns
twelve — one more than the file holds, and the exact wrong figure this row is named after, arriving
by a second route inside the command written to replace it. Verification caught it. The pattern is
anchored to column 0 now, every real listener is there, and the anchor says so at the line so nobody
tidies it away. (WO-1.49)

### Every date field has a Clear — 2026-09-06

Assignment dates, term dates, the plan review date, the days-off range and the three dates on the
calendar-events form each have a **Clear** button beside them. Tapping it empties the field, and on
the iPad the date picker forgets what it was holding — so the day you just cleared can be picked
again on the first tap, instead of needing a detour through a neighbouring day that writes a date
you never wanted.

Underneath, this removes a guess. A date field reports "empty" both while you are still typing a
date and when you have deliberately cleared one, and it never says which. Every earlier version of
this had to guess — and last week’s guess is what emptied a due date the moment you typed a leading
zero. Nothing guesses now: the button is you saying which one you meant.

### A read-only viewer for the stored year document — 2026-09-06

**There was no way to look at the data except by opening a backup in a text editor**, and a year
document is a few megabytes of JSON keyed by ids that mean nothing to a reader — `s_7f2c` tells you
which student only if you go and look it up, four collections at a time. The occasion was a class
reading *1 unconfirmed* on the day header while every student on the grid showed present: a
disagreement a person can only settle by reading the file, and reading the file was the part nobody
could do.

`tools/data-viewer.html` is that reading. Drop a backup on it from anywhere — it opens straight off
the filesystem, no server — or, served from the app's own origin, have it read that origin's stored
years directly. It draws the document as a tree you open a node at a time, **annotates every id with
the name it belongs to**, searches keys and values for a string, and shows the raw JSON of whatever
is selected with its full path.

**It interprets nothing.** No count is recomputed, no rule is checked, nothing is called wrong — an
absent key is drawn as absent, because in this document an absent key is often the correct state. It
applies no migration, so an older file is shown as stored rather than as repaired. **And it never
writes:** the store is opened read-only, and where the browser cannot say whether a database exists,
the empty one that asking creates is deleted rather than left behind. IEP and 504 supports,
guardians and a student's own contact details are masked until asked for, since these screens get
projected and screenshots get pasted into bug reports.

### A date field no longer empties itself when you type a zero — 2026-09-06

**Typing a due date that starts with `0` used to blank the field, throw away the date already in it
and drop the cursor**, so everything you typed after that first keystroke went nowhere and the
assignment was left with no due date at all — silently. That is every day from the 1st to the 9th,
and every month from January to September. It was reported from the classroom on the second day of
the term.

**All five date fields in the app are fixed** — assignments, term dates, the roster's support review
dates, days off and calendar events. `0` is not a valid month or day on its own, so the browser
blanks the segment and waits for the second digit; for that one keystroke the field reads as empty,
and the app treated that as *you cleared this* and rebuilt the field from scratch, taking the element
out from under the cursor. The rebuild now happens when you **leave** the field, where there is no
cursor to take.

**One thing this trades, said plainly rather than left to be discovered.** On the iPad, clearing a
date and immediately tapping the same day again still does nothing — you have to leave the field and
come back first. That was working before and it is not any more; it is the smaller of the two
problems and it loses no data. **An explicit Clear button is coming**, which removes the guesswork
underneath both. (WO-1.47)

### The harness stops at the first section that throws, and 766 checks never run — 2026-08-31

**`node tools/verify-shell.mjs` died at check 518 of 1,284 and printed no summary.** An uncaught
throw in the days-off flow — `nothing to click for #daysOffList [data-dayoff-remove="undefined"]` —
took the process with it, so grades, signals, outreach and everything else registered after
attendance **had not executed on any run since 2026-08-30**, while the output still showed 513 green
lines above the stack trace. **A harness that goes red has reported; a harness that stops has
stopped reporting**, and nothing on screen told the two apart.

**The app was innocent, and proving that came first.** `git diff 703af0a HEAD` was empty over `src/`,
`index.html`, `sw.js`, `privacy.html`, `manifest.json` and `icons/` — the bytes running red were the
bytes that had run green — and two runs on 2026-08-31 gave identical results, so it was deterministic
rather than flaky. All five failures were diagnosed **fixture, in writing, before either side was
edited**: `tools/verify/classes-terms.mjs:641` plants an attendance record dated `2026-09-09` that
survives its own section, and `attendance-passes.mjs` computed its pre-drop day as *today + 9* — the
same date on exactly one day of the year. **The snow-day confirm that appeared to undercount periods
was right all along.**

**`runSection()` contains a throw.** The section is reported and counted, its remaining checks are
named as lost, and every later section still runs. **A swallowed throw would be the worse bug**, so
the run still exits non-zero and still refuses a clean summary — the change is to the blast radius,
not to the strictness. One unsatisfied selector cost 766 unrelated checks; it now costs its own
section.

**`--today=YYYY-MM-DD` moves the harness's clock**, because a failure that appears on one date cannot
be chased without being reproducible on demand. Seven `new Date()` sites across six section files
route through `nodeNow()`; the default is the real clock and a shifted run announces itself twice. A
malformed date throws before the browser launches.

**The fixture's date is now derived rather than guessed.** `preDropDayFrom()` walks forward past any
day already holding a record — capped at 60 days rather than a `while (true)` — and the section
**asserts its own precondition**, so the next cross-section collision goes red with a reason instead
of cascading into a crash. Driven green on five weekdays: 2026-08-31 real-clock, and 09-01, 09-02,
09-03 and 09-04 shifted, all `1284 · 1284 · 0 · 0`.

### The sweep's own check count is checked by the sweep — 2026-08-31

**`tools/README.md` records how many checks `wo-sweep.mjs` runs, and a person typed that number.**
WO-1.40's verification found it reading `33` against a tool that ran `34` — stale *before* that work
order touched it — and WO-1.41 moved it to `38` later the same day with the same nothing watching. A
stale count there is not cosmetic: it is the tell that betrayed the dead dispatches on WO-3.26 and
WO-4.4, and `plans/dispatch-retro.md` calls it the cheapest single thing to look at. A tell that
drifts on its own has quietly stopped reporting while the recovery procedure still points at it.

**`wo-sweep.mjs` § 22 is § 11's census turned on the sweep itself.** It reads the number out of the
row at the head of `tools/README.md` and holds it against `results.length` — what this run actually
pushed — so a drifted count is a **red** run, not a `REVIEW`: the comparison is settled arithmetic
and there is nothing for a person to judge. The failure names the one edit to make and says there is
no second figure inside the tool to keep in step with it.

**There is no hard-coded total anywhere in the check**, which is the whole point — a literal that had
to be edited whenever the count changed would be one more hand-maintained figure policing a
hand-maintained figure, failing the same way and a build later. The single integer in the section is
a `+ 1` for the census's own not-yet-pushed result, and **a second check pays for it**: an ordering
fixture asserts the census is the last of the file's 72 result-pushing call sites, so reading the
total early reports its own position rather than the total. The sweep runs **40 checks**.

**Two things it deliberately does not do.** The recorded number describes a healthy tree, so a run
already red elsewhere can emit a different count and be red here as a consequence rather than a
cause — read the other failures first. And it watches that one number, not every figure on the page;
widening it to a general census of `tools/README.md` is a different work order with a different
argument.

### The two files that must never drift apart are held together by something — 2026-08-30

**`CLAUDE.md` said *"a rule changed here is changed there in the same sitting"* in bold, and nothing
enforced it.** A grep over `tools/*.mjs` found two mentions of `AGENTS.md`, neither a check. It is the
same defect WO-1.40 fenced on the pipeline's own files, on a surface an order of magnitude larger —
627 lines against 207, with the shared rules deliberately worded differently in each.

**`wo-sweep.mjs` § 21 takes a second pair.** `AGENTS.md` against `CLAUDE.md`, on four hand-maintained
claims: no merge field resolves accommodation data, `localStorage` holds UI preferences and never
student data, `late`/`missing` are teacher-marked and never inferred from a date, and a green harness
closes no 👤 line. It checks for **contradiction, not symmetry** — omitting most of `CLAUDE.md` is
`AGENTS.md`'s whole job, so absent is green, and only a positive instruction the reference forbids is
reported, as a `REVIEW` for a person rather than a verdict. The sweep runs **38 checks**.

**The change is +88 lines, every one of them inside the `DRIFT_PAIRS` array literal.** WO-1.40 built
that list to take a second entry and it did; the comparison engine below is byte-untouched, so the
first pair's four green states are not standing on anything this work order moved.

**The claim list is a fourth thing that has to be kept in step** — after `CLAUDE.md`, `AGENTS.md` and
the map row in `plans/work-orders/README.md` — so it is short on purpose and every addition costs
something. The set kept is where a contradiction is paid for by a student's privacy or a teacher's
grades *and* where the code-side check is a `REVIEW` a person must read rather than a `FAIL`. The
rules left out are named in the comment with their reasons, the mutation-revert procedure among them:
it is a procedure rather than a prohibition, and its correct statement reads to a negation test
exactly like its reversal.

**Two stale sentences were repaired alongside it** — the file a human types no longer says nothing
checks it, and the WO-1.40 row reads in the past tense. **Two more were made false by this landing
and neither is catchable by what it built:** `AGENTS.md`'s *"nothing enforces that sentence yet"* is
an italic parenthetical the engine skips by construction, and `CLAUDE.md` is the reference half,
searched for anchors and never scanned for contradiction. Both were repaired by hand in the same
sitting, and both files now say so at the point where a reader would otherwise trust a green § 21
further than its four claims.

### The file a human types is inside a fence now — 2026-08-30

**WO-1.38 changed the pipeline in six files, wrote five, and the sixth went on giving a person the
wrong instruction for two days.** `.claude/commands/wo.md` kept telling its caller to relay an
Acceptance list from the one stop that now deliberately returns none — and the only material for
obeying that is the implementer's own self-claims, which is the defect the split was built to
prevent, arriving in the file with no agent between it and a person. Nothing had been watching:
`.claude/` is in the sweep's `IGNORE_DIRS`, `--audit` never reads it, and `.claude/commands/` was
named nowhere in the work-order system.

**The check is a contradiction test, not a symmetry test, and that distinction is the whole design.**
`wo-sweep.mjs` § 21 holds `DRIFT_PAIRS` — a list, so WO-1.41 adds an entry rather than a rewrite —
and runs two checks per pair: `FAIL` where a grep settles it (does the claim list still match the
file it is maintained against), `REVIEW` where prose needs a person. A line-count assertion was
rejected in the work order's own Traps as an instrument that cries wolf, and the built thing holds
that line: a legitimate wholesale rewrite of the verifier section — heading reworded, region anchor
lost — still passes, because two independent excuses cover the same sentences. Asymmetry is legal;
only disagreement is not.

**It reaches the file by path and leaves the walk alone.** `.claude` stays in `IGNORE_DIRS`, §21
opens its three files with `path.join(REPO, …)`, and the diff is 255 insertions with **zero
deletions** — there is no `-` line anywhere in `wo-sweep.mjs`, so `walk()`, `ALL`, `CODE`, `STYLE`
and `isCode` are provably untouched. Move the file and both checks fail loudly by name rather than
going quiet.

**Two honest limits, recorded because the green line does not show them.** Green means *no unexcused
occurrence*, not *no contradiction* — a contradiction written into a sentence containing "not" or
"verifier" is filtered by the allowlist and passes. And claim 1 is disarmed by its own `unless` while
today's `wo.md` names the second invocation, so the line reads `3 shared claim(s)` with 2 live. The
mechanical half is what stops that rotting into a green-from-a-distance pass: orphan a claim by
rewording the orchestrator's anchor and it fails, naming the claim and saying the comparison is
running one short.

**`plans/work-orders/README.md` gained § "The pipeline's own files"** — five rows naming what watches
each, two of them reading "Nothing" so the gaps stay visible. It took a `##` and not a `###` because
`wo-gate.mjs:1483` scans § The files to the next `##`; a sub-heading would have pulled the row into
the phase-file audit and broken `--audit`. Found by reading the parser first.

*(The verifier died twice at the handoff before a third reported — two more at the seam WO-1.38 was
written for. The tree it finally graded was byte-identical to the implementer's, all six lines
re-derived rather than confirmed, and one of them closed on a different reading than it was written
with; see the note on the work order.)*

### The verifier gets its own session, and the file that starts a dispatch gets told — 2026-08-30

**Ten dispatches have died at a handoff and six of them at the same seam** — the orchestrator's
first API call after the implementer has spent the window, carrying the largest context it will
ever hold. The verifier is now a fresh session on every work order, uniformly rather than by
size, because `Size` predicts nothing: Size S has run 6.8–13.3M units and Size M 7.2–15.7M.
A planned cold start is strictly better than the accidental one the quota has imposed ten times,
and WO-5.2 and WO-5.4 both proved the verifier survives it — one of them finding a defect nobody
else had.

**This needed a state the trackers could not express**: a row whose implementer has returned and
whose verifier is owed. It read as an abandoned claim, and `--release` on it would have put a
complete, unverified tree back to `⬜ NOT STARTED` where `next` offers it as unstarted work.
`🔍 AWAITING VERDICT` is that state — `--release` refuses it and names the result file it would
orphan, `next` names it as the one skip where the work is finished, and `--tick` is the only way out.

**The pipeline changed in six files and five of them were written.** `.claude/commands/wo.md` —
the file a human types — went on telling its caller to relay "the Acceptance list with each item
marked verified / failed / needs-a-human" from the one stop that now deliberately returns none.
The only material for satisfying that instruction is the implementer's own self-claims, which is
the defect this pipeline was built out of, arriving one level above the orchestrator in the file
with no agent between it and a person. Corrected the same day. **Nothing had been watching it:**
`.claude/commands/` is named nowhere in the work-order system, `--audit` never reads it, and
`.claude` sits in the sweep's `IGNORE_DIRS` — right for app code, and not a reason for no check at
all. WO-1.40 is booked for the fence, and **WO-1.41 for the same gap one size up** — `AGENTS.md`
and `CLAUDE.md` carry the same never-drift rule, stated in bold, with nothing enforcing it either.
It is booked before WO-1.40 is built on purpose: knowing a second pair is coming is what makes the
first one build a comparison that takes a pair rather than hard-coding one.

### The contact log's two halves are introduced to each other — 2026-08-30

**Write home about a student no rule has flagged, and nothing had ever proved the app writes it down
correctly.** `recordHandoff()` records an empty rule id when there is no signal behind the message,
and the harness had never walked that branch — both contacts the fixture presses belong to a student
who trips two concern rules, so the guard was true every time it was read. The branch is not an edge
case: the student record's door opens the send flow for **any** student, so a teacher writing home
about a child nothing flagged takes it on her first use of the feature.

**The reader was proved and the writer never was.** A separate check already showed that a contact
carrying no rule id silences nothing — but off a record its own fixture hand-writes. That proves the
reader tolerates absence; nothing proved the writer produces it. Two halves of one contract, each
tested against a hand-made counterpart and never introduced to each other, which is the shape of gap
that survives a green run indefinitely. The new check asks the cooldown with the id **the writer
actually produced**, on a record **the app itself wrote**, and drives the record's own button to get
there rather than calling the flow through a seam — that door threw a `ReferenceError` once already.
The premise is measured rather than assumed: the engine is asked for her hits and prints the answer
whether the check passes or fails, which is WO-1.33's lesson applied before it could bite again.

**Two regressions that used to pass now go red, in opposite directions.** Dropping the guard loses
the entry altogether — and the mail app still opens, so the teacher writes and sends and nothing is
logged, a silent loss the evidence line now names. Inventing a rule id instead writes a contact that
would silence a rule nobody wrote about. Both were run for real and reverted by hand. A handoff made
from the student record is also asserted to appear on that screen immediately, which had been reached
by an earlier work order and never checked. (WO-5.9)

### The app remembers who you have written to — 2026-08-29

**Hand a message to your mail app and Planbook writes it down.** Who it went to, the subject, the
day, and which signal prompted it — on the student's record and on the signal card you wrote from,
immediately, without a reload. It is a card of its own, sitting next to *What you have written down*
rather than inside it, because your notes to yourself and the messages you actually sent are two
different questions and the note card promises those notes go nowhere.

**This is what makes the concern list stop repeating itself.** Write home about a student's missing
work and that rule goes quiet for a fortnight — while every *other* rule she trips stays on the
list, because the app remembers what the message was about and not just who it was to.

**It is honest about what it knows.** A `mailto:` hands your message to your mail app and the
handover is the last thing Planbook can see, so the card says it records what you wrote and when —
not proof you sent it. Entries are never edited or deleted; a second message is a second entry. And
a projected screen shows no contact at all, reading exactly as it does for a student nobody has ever
written to.

### The app now says the two things it was keeping to itself — 2026-08-29

**Open one of the eight starter templates and the editor tells you, right there, that it is not on
offer when you write a message until you save it.** The rule has always been that a Save is what
makes a starter yours — it is the one keystroke between a shipped sentence and a hundred guardians
reading it in the same words — and until now the only place you met it was an empty picker two
screens later. The rule was right and its silence was the bug.

**And a draft with a merge field still in it no longer just refuses.** It used to say *"This draft
cannot be sent"*, which is true and no help at all. It now says *This draft has at least one
undefined field*, and tells you that removing the field or typing what it should say over it will
unblock the draft — a sentence about the box, which no per-field message can write. It describes the
state rather than announcing a refusal, which is the whole of why it is better. A draft held up by
something that is *not* a field — a guardian with no address on file, or no message chosen yet —
still reads as it did, because heading that one *undefined field* would be the app telling you
something untrue about your own draft.

**And the two screens that draw that strip cannot drift apart any more.** The template preview and
the send flow had been keeping the heading as two hand-written strings that happened to agree, so a
change of wording had to remember to land twice. It is one sentence in one file now, beside the rule
that already kept the strip's appearance in one place. What the two screens must *not* say alike is
written down there too: they count different things, and they go on counting them.

### A draft survives a change of mind — 2026-08-29

**Changing the template, the tone or the recipient used to throw away whatever you had typed — no
warning, no undo, and then a line telling you it had.** It went wrong at exactly the moment you were
most likely to be mid-sentence: two lines of your own written, then the realisation that the concern
template was the wrong one. Re-resolving the draft on those three changes is deliberate — the
alternative re-resolves on every keystroke and overwrites you continuously, which is worse — but it
never asked what should happen to work already done.

**It asks now.** A change that would discard text you have written puts a question up, names what it
is about to replace and **which of the two boxes you wrote in** — the subject counts as much as the
message — and does nothing until you say so. *Cancel* leaves everything as it was, including the
template picker, which had already moved. Confirm and it rebuilds from the new template exactly as
before, and the line underneath says which of the two just happened rather than always reading like
a near miss.

**A draft you have not touched still rebuilds on the tap, in silence.** The test is a comparison
against what the resolver produced, not a flag tripped by the first keystroke, so a character typed
and deleted again counts as nothing. A dialog on every tap is a dialog nobody reads.

Two smaller things that follow from the rules this app already keeps: the question **names a
position and never a person** — *Guardian 1*, not the guardian — because it is an overlay inside the
panel presentation mode empties, and switching the projector on while it is up closes the question
with it. No stylesheet was opened for any of this; every control in the panel is one the shell
already owns, and the 44px floor under a coarse pointer was measured rather than assumed. (WO-5.6)

### The message actually leaves — pick who it goes to, edit it, hand it to your own mail app — 2026-08-29

**From a student who needs a conversation to a draft sitting in your mail client, without leaving
the app and without granting anything.** Open a signal card or a student's record, tap *Draft an
email*, and choose who it goes to — either guardian, the counselor, the administrator or the student
herself, read straight off the roster. Pick one of your saved templates, and the whole message
arrives resolved against that student: her name, her grade, what she is missing, why she surfaced.
Then **you edit it**, because a message going out unread is the thing that ends trust in a feature
like this. *Open in my mail app* hands the finished text to whatever you already use.

**It asks Google for nothing, and it never will.** Sending mail on your behalf would mean a
permission screen reading "Send email as you," which is not a thing to ask a teacher to click. The
message leaves from your own client instead — which also means **your sent folder is your record**,
which is what a school asks for when it asks. Copy-to-self is on by default for the same reason.

**A draft with a hole in it cannot be sent, and not by being told off.** If a field did not resolve
— a guardian with no name on file, say — the message keeps the `{{field}}` visibly intact and the
handoff link **is not a link at all**: nothing to tap, nothing focusable, no address behind it. Type
over the field and it comes back. A message that quietly dropped the broken part would read fine and
go out wrong, which is the failure this is written against.

**Projecting closes the whole thing.** Every part of a draft is one child's business — the title, the
picker, the subject, the body, a guardian's email address — so there is no half of it worth keeping
on screen, and presentation mode empties the boxes rather than hiding them.

**A long message warns instead of being cut.** Past about 2,000 characters some mail clients — the
Windows ones, mostly — truncate a handoff silently. The app tells you before you tap, names the
number, and **shortens nothing**, because a message trimmed on your behalf is a message you send
without knowing what came off.

**And the template screen has a way out again.** It was the one full screen in the app the header's
class buttons did not appear over, so it showed a dead *Your classes* caption above a panel headed
*Message templates* and left the panel's own back button doing the work alone. The class tabs and
the *All classes* door are on it now — no tab lit, because you are not in a class while you are
writing a template.

*(**Six more things came out of the first real sitting with this and are booked rather than folded
in.** Being able to write to several people at once, a copy-to-clipboard door for anyone whose mail
is a browser tab, a confirm before a changed template throws away what you typed, and clearer words
in two places. They are WO-5.5 through WO-5.8 in `plans/work-orders/phase-5-outreach.md`. Sending
mail from inside the app is a **2.0** question, not a 1.0 one.)*

### Message templates, with a preview that resolves against a real student before anyone is written to — 2026-08-28

**Write what a message says before it says it about anybody.** Concern and praise are written
separately, because a good praise message reads nothing like a good concern one, and both live under
the new envelope icon in the header. The sixteen fields a message can fill in are a palette you tap
to drop in at the cursor — and the preview beside it resolves the whole thing against a real student
as you type, so a field with nothing behind it turns up **there** instead of in somebody's inbox.
Eight templates ship with the app, two for each of the four people you write to; opening one fills
the editor and nothing is yours until you save it.

**Nothing on a student's supports block can be merged, and the palette says so out loud.** The
sixteen chips are the whole of what a template can ask for — no accommodation, no medical need, no
behavior plan, no case manager — and the fence under them states the rule in words as well as by
omission. **The preview goes quiet while you are projecting**: presentation mode resolves nothing at
all rather than resolving a draft and then hiding it, and the student picker is emptied rather than
greyed, because an element that is `display: none` is still one a screenshot can reach.

**There is no way to send anything yet, and that is the next work order.** The draft is composed,
resolved and shown, and then it stops — no mail client opens, no copy button, no handoff. The
`mailto:` half is WO-5.3.

**The one thing this cost elsewhere: the header row is now full at phone width.** A fourth icon put
the page into horizontal overflow at 390px and reddened five sideways-scroll checks on four screens
that had nothing to do with templates. It was paid for by hiding the divider and dropping the term
navigation's floor — 49px, not the 41px a first attempt bought, which failed the class-tab check by a
single pixel. A fifth cross-class icon has nowhere left to go without taking room off the class tab
strip, which is the one thing in that row that cannot give it.

**One reading is owed to a human and was deliberately not taken**: whether a palette chip is
reachable on a phone while the software keyboard is up. The owner waived it for this build and the
gap is recorded rather than closed — in the work order, in `TESTING.md`, and in a comment at
`insertField()`. Everything checkable from a desk checks out; what is left is a thumb.

### A row can now say it is a ride-along, and the tracker stops offering it as the next thing to build — 2026-08-28

**Some work orders are not an hour to schedule, they are an hour to fold into a sitting that is
already open** — a link in the About modal, while somebody is in `index.html` anyway. The running
order had said that in prose for a week, in a column no tool reads, and the only thing keeping such a
row out of `next`'s way was its *position* at the foot of a table. Position is undone by the rows
above it succeeding: on 2026-08-28 three of them cleared and `next` began answering with the one row
that spends a paragraph arguing it should not be answered with. 🎒 in the `Suggested` column now says
it in a form the tool can read.

**`next` steps over a marked row, names it, says what it rides with, and prints the command that
starts it anyway** — because a row that vanishes from the report is a row nobody remembers, which is
the same defect upside down. `--audit` says when the shelf above a ride-along has emptied, as a note
rather than a failure, because *re-place it*, *start it* and *take the mark off* are all correct
answers and only a person can pick. The mark changes ordering and nothing else: it closes no box,
opens no gate, satisfies no dependency, and naming the work order by ID produces exactly the gate
report it always did.

**One Acceptance line was wrong when it was written, and re-cutting it was the owner's call rather
than the pipeline's.** The line predicted `next` would return WO-5.2 once the two live ride-alongs
wore the mark; the implementer and the verifier walked the table separately and both landed on
WO-1.27, six `⬜` rows short of it — and reaching WO-5.2 needs every one of those marked, which the
work order's own fourth trap forbids for a row whose note is a date rather than a fold-it-in
argument. A correction round would have spent a build arriving back at the same place. The
mis-derivation is recorded at the line it broke. (WO-1.35)

### § 20's claim 5 now reads the whole file, and the header stopped overclaiming — twice — 2026-08-28

**The check that forbids a dynamic property read in the merge-field resolver scanned member position
one line at a time, and three spellings walked around it.** A subscript reached through `?.`, a
computed key in an object literal, and a `root` on one line with `[name]` on the next — the last of
which put nothing at all in front of the `[` for a scanner reading one trimmed line at a time. None
is a shape anybody writes here by accident, so this was never a live hole the way WO-5.1's was.
Widening the check for those three was the easy half.

**The instructive half was the sentence above it.** `src/merge-fields.js` claimed the greps prove
nothing there could resolve a support field **on any input**, and the first fix retired that phrase
only to re-pitch it one size smaller — *wherever in the file the `[` sits*. Two more spellings walked
through the smaller claim: a newline inside the brackets, and a `[` after `}`. Its own verifier found
them and failed the work order on it. Both are closed now, and the header no longer claims a
universal at all: it lists the spellings the check covers and names the ones a grep over a crude
comment strip cannot see — `Object.entries(root).find(([k]) => k === name)[1]` is the honest example,
and it passes. **A universal with an exception hung off the end is not a narrower claim; it is the
same claim with a footnote, and a reader believes the sentence.**

**None of this ever touched the fence.** The fence is the whitelist — sixteen names matched by exact
string — and these greps are only what stops it being walked around quietly. `src/merge-fields.js`
has a header-comment diff and no code line changed in either round.

**A ride-along, verified by the sweep but not by WO-1.34's verifier.** § 20's opening banner in
`tools/wo-sweep.mjs` still carried the retired universal eighty-odd lines above the new paragraph
denying it in capitals — the same overclaim the work order existed to kill, alive in the file the
check lives in. Retired in the same landing, since it is a comment in a tooling file that changes no
check outcome; re-run of the sweep, `--self-check` and `--audit` after it is what stands behind it.

### A dropped `studentId` filter now names the leak instead of failing a string compare — 2026-08-28

**Plant a signal hit on the merge-field harness's second fixture student.** `{{signals.list}}` filters
its hits to the student the draft is about, and that filter could not be proved by the instrument
watching it: cutting it changed the output only enough to fail a joined-string comparison whose
failure detail read `{"matches":false}` — no leak named, no sentence, no student. Three new
`check()` sites in the existing WO-5.1 section close it, and they name the sentences, the surname and
the field that carried them. Found by WO-5.1's verifier, which had to test the filter by hand
because the harness could not.

**The work order's premise was wrong, and the correction is worth more than the fix.** WO-1.33 was
booked on *"the second fixture student fires no rules at all."* Nobody had run it. He fired two
already — `no-missing` and `attendance-window`, both praise, both a consequence of nine clean scores
and ten meetings he was present at — so the old instrument was **narrow, not vacuous**, and the
mutation turns four checks red rather than three: the three new ones and a pre-existing WO-5.1 check
whose `matches` goes false. That fourth red is this work order's own premise failing in front of it.
The title was left standing with a note saying so rather than quietly rewritten. `src/` has a
zero-line diff; the mutation went in and came back out by name.

**Two pieces of documentation maintenance came with it.** The call-site ledger in `tools/README.md`
had an unexplained step — WO-5.1 moved it 1160 → 1179 and wrote no paragraph, the one gap in a chain
of fifty-one — which now has its entry, with its run figures marked as recovered rather than measured
at the time. And `design/mockups/proposed-phase6.css` § CALENDAR carries an amendment: WO-6.3 renamed
every class in it (`cal-` → `calendar-`), which `wo-sweep.mjs` § 22 reports as a re-derivation because
comparing names is all it can do. It was a lift — the shapes and six of seven colours came across —
and the banner now says so, so the standing REVIEW reads as a note rather than an open question.

### The sweep proves the resolver's shape, not just its names — 2026-08-28

**The standing check over the merge-field resolver could not see the defect that actually shipped.**
`wo-sweep.mjs` § 20 made four claims about `src/merge-fields.js`, and the structural one — no support
identifier anywhere in the code — checks **names**. A path expression names nothing. WO-5.1's
dispatch was killed by a quota holding an unreverted mutation proof, and the tree it left behind
resolved `{{student.supports.medical}}` and every other support field to the roster string, unblocked
and with no error code, while § 20, `--self-check`, `--audit` and all thirty-four checks stayed green
over it. What found it was a human reading the file.

**§ 20 now carries a fifth claim: no dynamic property read anywhere in that file.** No bracket
subscript whose key is not an integer literal, no split, no fold, no `eval(`, no `new Function(`, no
`Reflect.get(`. WO-5.1's own mutation, pasted back in, turns the section red and names the line, the
incident and what it disclosed; the three one-liners each fail on their own; and the file as it
stands passes with its seven `…filter(…)[0]` lookups intact. **Claims 2 and 5 are two halves of one
sentence** — one says the file never names a support field, the other says it could not read one if
it did. A whitelist that can be walked around is not a whitelist.

**Two smaller things came with it.** A block comment is now blanked line for line rather than
collapsed to a space, so a line number the section prints is the line number of the file you are
about to open — in a file that is two thirds comment, every number it could have printed before was
hundreds of lines short, and a fault that names the wrong line teaches its reader to distrust the
next one. And the subscript scanner carries its own non-vacuity anchor: finding **zero** subscripts
is itself a fault, because the file has several.

**The claim is narrow, and the file says so rather than claiming the limit away.** The scanner reads
member position, one line at a time, so `?.[name]`, a computed destructuring, and a `[` that opens
its own line would pass — no spelling this codebase uses, and all three are booked as **WO-1.34**.
It changes nothing about the recovery rule the incident wrote: claim 5 is about one file,
deliberately, because every other module here indexes by computed keys legitimately — so a mutation
anywhere else still names nothing a grep is looking for, and `grep -rn MUTATION` is still the first
move on a dead dispatch. (WO-1.32)

### The machinery that writes home, and the door it cannot open — 2026-08-28

**A template becomes an email one student at a time, and sixteen fields is the whole of what it can
say.** Name, guardian, class, your name, the current grade and letter, how far it moved, missing work
and what it is, attendance and absences and times late, why the student surfaced, and your last few
behavior entries. Every number comes out of the screen that already shows it — the grade is the
gradebook's, the delta is the one on the praise row — because two grade implementations disagree
eventually and the email is the copy that goes home wrong.

**It cannot resolve an accommodation, a medical need, a behavior plan, a case manager or a review
date — and not because a filter catches them.** There is no list of forbidden paths standing between
a template and the roster. There is a list of the sixteen things that work, matched by exact name,
and everything else is refused for the same reason a typo is: it is not on the list. A support field
added to the data model next year is refused on the day it is added, by code nobody edits.

**A field that cannot be filled leaves your own typing on the page and stops the send.** `Dear
{{guardian.name}},` for a student with no guardian on file stays exactly that — it does not quietly
become `Dear ,` — and the draft comes back naming the field and the student. The same is true of a
refused field and of a name that does not exist: three different reasons, three named errors, and in
every one of them what you see is the text you wrote rather than a sentence that reads finished and
is wrong.

**No screen yet.** The template editor and the `mailto:` handoff are the next two work orders; this
is the part underneath them, and it is the part that had to be impossible to get wrong.

### The list stops repeating itself, and the students nobody flags — 2026-08-27

**A signal a teacher has already acted on stops asking.** Write to a guardian about a student's
missing work and that student comes off that signal for fourteen days — off **that** signal, and off
no other. The same student's attendance rule keeps its row, because a conversation about missing work
is not a conversation about absence, and collapsing the two is how a list starts lying about what it
has covered.

**The cooldown reads the outreach log and stores nothing.** There is no suppression table, no
`suppressedUntil` field, no second truth to be kept in step — `src/signals.js` gained no writer, the
year document is byte-identical either side of a pass, and the cooldowns therefore survive a backup
round trip for free, because the log that produced them is in the backup. Restore a file written by
an earlier build and it still opens.

**Suppressed hits are hidden, never dropped.** Each column's foot carries the count in both states,
and one tap opens a muted row per suppressed hit naming who was contacted and when the student comes
back. Every one of those rows carries its own *Write anyway* — three deliberate acts deep, so the
cooldown can never be the reason a teacher failed to reach a student she meant to reach, and the
empty state cannot claim "nobody is flagged" over a column the cooldown itself has emptied.

**The quiet middle is the other half of the same insight.** Students neither flagged, nor praised,
nor contacted all term — the ones a busy teacher genuinely loses track of, because no threshold will
ever surface someone who is fine. Listed per class with how long it has been.

**One box is open and cannot be closed by building.** *Two consecutive weekly runs on real data
produce visibly different concern lists* wants a week of a real term to pass with a real message sent
inside it; the mechanism under it is measured — the same document at `cooldownDays` 0, 14 and 30
returns three different lists — but a threshold moved by hand is not a week going by. It carries 📆
and is re-run against the owner's own classes in the term.

Three thumb readings on the iPad closed 2026-08-28: the cooldown foot, *Write anyway* on a muted row,
and the class card carrying both chips across five classes. A fourth — whether the quiet middle is
useful or a wall at real length — was read on an empty term, answered *"a wall this early"*, and
deliberately left open: the panel is at its longest exactly when it has least to sort by, which
inverts as the term fills. Watched rather than acted on.

### A line can now say it is waiting on the calendar — 2026-08-26

**A work order can say that an Acceptance line is waiting on the calendar, and stop blocking work
that is ready to build.** WO-4.3's praise column shipped on 24 August with one Acceptance line open
that no amount of building can close — it wants a fortnight of a real term. The gate tool read that
as *unfinished* and refused WO-4.5, which needs nothing from WO-4.3 but its praise rules.

An Acceptance line can now carry `📆`, the way it has always been able to carry `👤`: **👤 means *no
headless browser can close this*, 📆 means *no build can close this*.** A dependency whose every open
line is 📆 reports as **code-complete** and stops gating the work orders that only need its code.

**It closes nothing.** The box stays open, the work order stays 🔨 IN PROGRESS, `--tick` refuses the
line, and the Ship 3 **gate** refuses the work order outright — because the gate is where the wait is
actually paid, and a mark that could open one would have eaten the only check that reads these lines
on the far side of the wait. Every hop of a chain is named out loud, so a two-hop wait cannot report
as a one-hop pass. The mark is defined in `plans/work-orders/README.md` § "Acceptance-line marks",
which is also the first place 👤 is written down; the reasoning for enforcing it in the tool rather
than stating it in a table is in `plans/verification-tooling.md`. `--self-check` went 18 plants to
**24**. (WO-1.28)

### The harness stops being one file — 2026-08-25

`tools/verify-shell.mjs` had reached **32,853 lines**, about three quarters the size of everything
ever added under `src/`, and agents had measurably stopped reading it: **616 `Edit`/`Write` calls**
against that one path across every dispatch this repository has run, **511 shell-outs** to read
thirty-line windows of it, and only **59 of 142 implementer runs** ever seeing a `0 failed` summary
line. The checks now live in **58 section files under `tools/verify/`**, one per surface, plus
`lib-dates.mjs` and the far half of attendance. The entry file keeps the arguments, the server, the
browser, the seeded document, the shared helpers, two ordered lists and the summary — **738 lines**.

**The check count is the contract and it did not move.** Pre-split, clean tree: 1,156 checks, 1,156
passed, 0 failed, 0 skipped, 394s. Post-split, same machine: **1,156 · 1,156 passed · 0 failed ·
0 skipped**, 382s, exit 0. Zero `SKIP` lines either side, no module fails to import, and the full
multiset of `check()` call-site names is byte-identical across the move — nothing was added, deleted
or reworded. No app file was touched.

**The import list is explicit, and a directory scan is what it exists instead of.** Globbing
`tools/verify/*.mjs` would make the count depend on what happens to be on disk, which is precisely
the property that lets a section vanish and still print green. `wo-sweep.mjs` reads the same
`STATIC_SECTIONS` and `BROWSER_SECTIONS` rows, so the set counted is the set run. One process, one
browser, one server, one seeded document — a per-module browser launch turns a 380-second run into
something nobody waits for. Nothing wraps `run(h)` in a `try/catch`: catching would turn a section
that broke into a section that quietly did not happen.

Lines-per-check is now summed across the whole harness rather than the entry file — measuring only
the entry would report ~700 lines over 1,156 checks, which is not a smaller number, it is a false
one. The reasoning is `plans/verification-tooling.md` § "Splitting the harness"; where a new check
goes is `tools/README.md` § "Driving a browser over CDP". **A green harness still closes no 👤 item.** (WO-1.26)

### Praise, beside concern, ranked by how far someone came — 2026-08-24

*Who needs you* has a second column. It is the same width as the first, it is drawn **first** on a
phone, and it is ordered by **biggest climb** — the student who came up sixteen points leads the
student sitting at 96%, and the current grade is not on the row at all. Five rules: a grade that
rose, a run of strong scores, nothing missing across recent work, attendance over a window, and
**coming off the concern list**.

**Ranking by change rather than by level is the whole point, and it is structural.** The rules are
banded before anything is compared, so a rule that can only ever fire for high achievers — a run of
top scores — can never head a column that has a climber in it. A student with a perfect record and no
improvement still appears; she just does not lead. "Top of the class" names the same four students
every week and is worth nothing.

**Nothing remembers that a student was ever flagged.** The turnaround is worked out fresh every time
from what the register and the log already say — there is no "was flagged" field in your year file
and there never will be one. The cost of that is honest and is worth knowing: the rule checks once,
at the far edge of its window, so a student who was flagged ten days ago and has been clear since is
not caught. It under-fires rather than over-claims, because praise that goes unsent is a missed
opportunity and praise for coming off a list you were never on is what stops the column being
trusted.

**A student can be on both columns at once**, and her card shows both halves rather than only the
half you tapped. Under a projector the screen still closes entirely — both columns — because a ranked
list of named students is the one surface initials cannot protect.

### Behavior and notes, two taps from the roster — 2026-08-24

A teacher can write down what just happened without leaving the roster. The ✎ on a roster row opens a
sheet with six pre-written entries — *Off task · Phone out · Disruptive · Showing improvement · Great
contribution · Helped someone* — and one tap on any of them writes a complete record: the kind, the
subject, the student, the time. Two taps, start to finish. The two fields underneath are there when
there is more to say and are never required.

**Both directions are in the sheet, and the good ones are not at the bottom.** *Showing improvement*
sits fourth, the first slot after the conduct entries and the one a thumb reaches without reading to
the end. This app ranks by change rather than by level everywhere else; a log that made praise the
long way round would have taught the opposite habit at the one moment a teacher is in a hurry.

**Nothing in the log can be deleted, and that is deliberate.** A correction is an ordinary later entry
that says so — there is no edit, no strikethrough, and no rule about which of two entries to believe,
because the reader believes the newest. The door that ruling leaves open had to be nailed shut twice:
the entries are sorted newest-first by their timestamp, and the clock only records whole seconds, so
two entries written in the same sitting used to come back in **write** order — which is oldest first,
the exact opposite of the heading on the card. A correction written seconds after the entry it
corrects sorted underneath it. The tie is now broken toward the newer entry.

**The log is on the student record**, newest first, with the four most recent drawn and the rest one
tap away — including entries too old for any rule to count, because a log that hid what it no longer
counts is a log nobody can read in a meeting.

**Under a projector, behavior entries and notes part company.** Behavior entries are not drawn at all —
not redacted, not counted, not present — while notes to self stay, because they are the teacher's
working memory and have nothing to do with conduct. There is no *"2 hidden"* line: a count is the
disclosure. The card's empty sentence is the same sentence either way, so a card whose every entry is
suppressed cannot be told from one that never had any. The log is also **the one card on the student
record that does not go home on paper**, and it is not in the CSV export either.

**The behavior signal rule works now.** *N behavior log entries within N days* had nothing to read
since it shipped, and the signals screen said so in words; that notice is gone, and it went because
the rule started counting rather than because a screen stopped drawing it.

**And marking a student absent can now surface what their plan says about absence.** A new free-text
field on the roster — beside medical needs and behavior plans — holds what an IEP or 504 says about
this student's attendance. Marking the *N*th absence raises a discreet box naming the count, with the
clause itself behind one deliberate tap. **It uses the attendance signal's own N** rather than a
threshold of its own, so a teacher who loosens that signal loosens this prompt with it and the two can
never disagree about what *too many* means. A student with nothing on file gets no box at all — a
prompt announcing that the app had looked would be the disclosure it exists to prevent — and with a
projector on it is refused by the module rather than by the absence of a button. The new field is
named in `docs/FERPA.md`, in the privacy policy and on the backup panel, in the same sitting it
landed.

### A Google Drive sign-in, and nothing uploaded yet — 2026-08-24

Planbook can sign in to Google Drive. The About modal has a new **Google Drive sync** section with one
control — **Connect Google Drive** — which signs in, reports the time the sign-in lasts, and offers
**Disconnect**. That is the whole of it: **nothing is uploaded**, and the panel says so in as many
words, because a teacher who connects and assumes her gradebook is now in Drive would stop
downloading backups. The backup file is still the backup.

**Google asks for one permission, and it was read on the screen rather than promised.** The consent
screen lists exactly one line — *"See, edit, create and delete only the specific Google Drive files
that you use with this app"* — confirmed on the laptop on 2026-08-24. Google prints one line per
scope requested, so the harness holds the screen honest from the other side: it asserts that the
`drive.file` scope string occurs **exactly once across the 54 files the app runs**, and that it is the
only Google scope of any kind in any of them. A second scope cannot reach that screen without turning
the run red. The *"Google hasn't verified this app"* warning is still there and is expected — the
OAuth client sits in Testing mode until the verification submission (WO-3.18), which this unblocks by
finally giving it a sign-in to film.

**The sign-in is switched off everywhere but the author's own laptop, and that is the flag rather than
an oversight.** The section draws only on a loopback origin, because the OAuth client's single
authorized JavaScript origin is `https://localhost:8443`. So the deployed app — and the iPad, and the
LAN address — show the About modal exactly as they did yesterday, fetch no Google script, and contact
Google not at all, which is what keeps the privacy policy's *"no third-party code of any kind"* true
word for word. WO-7.3 widens that one function, which is all that is left of the pair: the client has carried the deployed origin beside the loopback one since 2026-08-21.

**Close Planbook and you are signed out.** The token lives in memory and only in memory. A browser
sign-in has no refresh token, so storing the token could preserve the tail of one hour at most — and
a bearer credential in the browser's storage outlives the tab and survives a laptop handed to a
substitute. Nothing about the sign-in reaches `localStorage`, and nothing about it touches the year
document: signing out leaves the document byte-for-byte as it was.

**Signed out, the app is unchanged, and that is measured rather than assumed.** All 1,116 checks in
`verify-shell.mjs` run with nobody signed in, and `src/shell.js` is the only file in the app that
imports the new `src/auth.js` — so no screen, report or signal can observe a sign-in and behave
differently. A teacher whose Workspace admin blocks third-party apps loses nothing.

**The hour was sat through rather than reasoned about.** A real token was left to lapse at its full
~3,600s on 2026-08-24: the panel then reported *not connected* rather than an hour it no longer had,
and reconnecting did not ask for consent a second time. The iPad was read the same day and the
expected nothing was there — no Drive section, no Google anything — which is the reading worth taking
precisely because a flag failing *open* on a device that cannot complete a handshake is the one way
this lands badly.

**Still to come:** uploading and downloading the year document, the `rev` comparison that decides
which side is ahead, and the conflict that keeps both copies rather than discarding one — all of that
is WO-7.2, and none of it is in this build.

**Deploy note.** `sw.js` is at `planbook-shell-v95` and `index.html` changed, so **force-quit
Planbook from the app switcher** after deploying — a reload draws the old document under a build line
that is reporting honestly. *(It was v94 until a comment sweep the same day touched two `SHELL` files;
v94 never reached the origin, which was still serving v93, so no device ever held it.)*

### The project has a licence — 2026-08-21

`LICENSE.md` holds the Apache License 2.0, owner-added. Until now this repository was public with no
licence on it, which in copyright terms is not *"help yourself"* but **all rights reserved with the
source visible** — a teacher or a district that wanted to keep its own copy of the code a teacher was
using had no permission to take one.

**It is permissive, and that is worth stating rather than discovering.** Anyone may fork Planbook,
sell it, and keep their own changes closed; what they owe is attribution, the licence text, and a
note of what they changed. Read that beside "marketable to other teachers" rather than apart from it.

**The two public documents that said the source was public now say under what.** `privacy.html`'s
footer and the *"The source is public"* bullet in `docs/FERPA.md` each gained one sentence naming the
licence and linking the file — changed in the same sitting, because those two are kept in step by
hand and a fact added to one is added to the other. Neither restates the licence; both link it. The
policy is not in `sw.js`'s `SHELL`, so there is no `CACHE` bump to make and no installed app to
update — but **the deployed policy carries the old footer until the next deploy**.

**The copyright holder is named, once.** The Apache appendix ships its notice as
`Copyright [yyyy] [name of copyright owner]`, and the placeholders are filled: **`Copyright 2026 Bill
Toomey`**, at the foot of `LICENSE.md` and nowhere else. Every later file that has to state it — the
README, whenever WO-8.5 is built — quotes that line instead of composing a second one, which is the
same rule the policy and the FERPA document already live under.

**No per-file Apache header, and none is coming.** The licence covers the work without one, and a
nineteen-line banner above this repository's file headers would bury the thing those headers exist to
say. **The app does not say it either, yet**: About links the policy and the administrators' guide and
names no licence, which is booked as **WO-8.13** — a row in § After Ship 3, an S, and nothing depends
on it. Apache §4 is already satisfied without it: Pages serves `/LICENSE.md` and GitHub holds the
same file, so the licence reaches everyone who receives the work. That row is for the reader who
wonders whether they may fork this, not for compliance.

### A privacy policy, a FERPA document, and a way to reach them — 2026-08-21

Planbook now says in public what it does with student information, in two documents for two readers.
The **privacy policy** at `/privacy` is the page a teacher or a principal lands on and the URL Google
fetches during verification; **`docs/FERPA.md`** is the longer argument for a principal or a district
IT director deciding whether a teacher may put student data in this. They carry the same data-flow
statement word for word and divide everything else, because two documents that paraphrase each other
drift, and the one that gets read is whichever was found first.

**What they claim is what the code does, and four sentences were cut for failing that test** — the
merge-field refusal, the `mailto:` hand-off and Drive sync are all unbuilt, and the outreach record
is a field nothing writes to. There is no encryption claim, because nothing here is encrypted; no
retention promise the app cannot keep; and no *"we do not sell your data"*, which is a sentence about
a vendor that receives data and reads as an admission that one does. The honest position is stronger
than the reassuring one: no server of ours ever receives student information, because there is no
endpoint to send it to.

**The document that matters most here is the one about accommodations.** A Planbook backup contains
IEP and 504 details, accommodations, case managers, review dates, medical needs and behavior plans in
plain readable text. The app has said so on the screen where you save one since Ship 1; now the FERPA
document says it too, which is the half of that obligation `docs/data-model.md` has been recording as
missing.

**The service worker no longer answers the policy URL with the gradebook.** Its navigate branch used
to serve the cached shell for *every* navigation without looking at the path — fine while the app was
the only document at this origin, and wrong the moment a second one arrived. The failure was invisible
from exactly where it would have been tested: a reviewer fetching cold has no worker and sees the
policy; an installed iPad has one and does not.

**And both documents are reachable from inside the app**, which they were not when they landed. About
carries a *Privacy and student data* section now, with a row for each. An installed PWA has no address
bar, so a document that exists only at a URL does not exist for a teacher — and the gap surfaced as an
inability to check the policy the way a teacher would. Both rows open out to the browser on purpose:
iOS runs an installed app in a window with no chrome and no back button, and a legal page you cannot
navigate back from is a trap with the app switcher as its only exit. These are the first two links in
an app whose every other control is a button.

### Who needs you — the concern list, and the first screen that refuses — 2026-08-20

Nine concern rules and the screen that ranks them. A class's switcher carries a fifth segment now:
**Signals**, a list a teacher works down rather than a task she dismisses, with one row per student,
the rule's own sentence under the name, and every other rule that caught them carried beside it as a
tag. Tapping a row opens the card behind it — each rule over the numbers that fired it, with the
threshold named as the teacher's own rather than as a constant.

**Attendance bands ahead of everything else**, which is the ruling the phase turns on: a student who
is not in the room is the more urgent problem, and the second is often a symptom of the first. That
ordering is a property of what the engine returns, so WO-6.4's glance panel and Phase 5's send flow
both inherit it rather than re-deriving it. The list re-sorts and filters by which rule fired; neither
control is written to a preference, and neither is the class filter — arriving from a class arrives
filtered to it, a door recomputed on arrival rather than a memory.

**It closes under a projector instead of redacting.** This is the first screen in the app that refuses
rather than hides, and it is a deliberate departure from how the roster, the calendar and the student
detail all behave: initials protect nobody in a room of thirty who know each other's initials, and
this is the only surface whose entire content is a ranked list of named students in trouble. Nothing
is evaluated at all while the mode is on — a list that exists in memory is a list a later screen can
render — and what is drawn instead names the header control that undoes it, so it reads as refused
rather than broken.

Two smaller things that will matter later. The strip became **five segments and wraps to two rows at
390px**, which reverses a refusal written into `src/assignments.css` at WO-6.6 — the refusal is kept
above the reversal, because the reversal is only readable against it. And the behaviour rule cannot
fire until WO-4.4 exists, so the screen **says so in words**, written from `inertRules()` so that it
disappears of its own accord the day that work order lands rather than needing to be found.

*The dispatch that built this was killed mid-flight by an API error, with its writes on disk and none
of its claims made — and it had rewritten one harness comment to describe an assertion it never wrote,
which is the shape `plans/dispatch-retro.md` warns about. Ten checks were red on the recovered tree;
nine were strips and fixtures that had hardcoded four segments or a hit count, and the tenth was the
one that mattered: the new screen was in no `VIEW_PLAN`, so nothing measured it. It has its own
section now — nineteen checks against a fixture built for it, including a dropped day in the middle of
an absence run — and the run reads `1086 checks · 1086 passed · 0 failed`.*

### Phase 4's screens are settled — 2026-08-20

Twelve questions were drawn in amber the day before; eleven are answered and written into the work
orders that have to honour them. The list bands **attendance ahead of grade drops** — a student who
is not in the room is the more urgent problem, and it is the one that changes what the engine returns
rather than what a screen draws. It **closes rather than redacts under a projector**, the first
surface in the app that refuses instead of hiding, on the grounds that initials protect nobody in a
room of thirty. It re-sorts and filters by which rule fired, with the ruled order as the default. The
switcher carries five segments and wraps to two rows at 390px instead of scrolling one silently.
*Write anyway* survives on a suppressed row, quiet and three deliberate acts deep, so the cooldown
suggests rather than locks. The behavior sheet's six quick entries ship pre-written with one rule
keeping the door open for custom ones later — a chip writes a subject and never a code — and
*Showing improvement* takes the fourth slot, because both directions belong in a sheet a teacher
opens mid-class. Under a projector the two kinds part company: behavior entries are not built, notes
stay, because a teacher's own working memory is not the app's to hide from her.

**One ruling went back and came out the other way.** "Don't worry about corrections — you can just
delete and re-enter" would have reversed WO-4.4's deliverable, its acceptance line, and
`docs/data-model.md` § log in a single move, all three of which exist because Roll Call!'s hall passes
proved that matching rows by name and time is fragile. Put back the same day and settled as
append-only: nothing in the log is deletable, and a correction is an ordinary later entry that says
so — no pointer, no strikethrough, no schema change. The one question still open is a field rather
than a screen: `students[].supports` has no attendance clause for the absence prompt to read.

### The privacy policy and the FERPA document get one work order — 2026-08-20

WO-3.18 has said since 2026-08-10 that its privacy policy and `docs/FERPA.md` say overlapping things
to different readers, and that the answer is to write them together or write them twice — and then left
it at "whoever reaches this first should expect to draft both," which names nobody. The two documents
sat in work orders on opposite sides of the board with nothing making them one sitting.

WO-8.12 is that sitting. `docs/FERPA.md` came out of WO-8.5 with the roadmap box that names it, the
data-flow statement and the accommodation clause; WO-8.5 keeps the README and dropped M → S. The split
is WO-8.7's shape — one part blocked something five phases away and the rest did not. It leads the new
§ After Ship 3 because it is the only row there that nothing blocks: WO-8.7 settled its one dependency
on 2026-08-12, while WO-7.1 is an M of code and WO-3.18 waits on WO-7.1. WO-3.18's first Acceptance line
is re-homed to it, so the policy is asserted once, in the work order that publishes it.

Two traps found while writing it. `sw.js:156` answers every navigation out of the cache — `INDEX` is
the app shell and the request path is never read — so the policy URL renders the gradebook on any device
with the worker installed. That fails invisibly from the place it will be tested: Google's reviewer
fetches cold and sees the policy, the owner's iPad has a worker and does not. And a public policy needs
a contact, which WO-8.7 rules is a spam and phishing target in a public file; that is the owner's call,
not an implementer's, and the work order says so rather than leaving an address to be invented.

### `next` answered with a gate nobody could work — 2026-08-20

Taking WO-3.18 out of § Ship 2 promoted WO-G2 into row #78, and `next` walks the running order in
document order and stops at the first `⬜`. All eleven of WO-G2's dependencies are `✅ DONE`, so it
reported `PASS` — on a checklist whose boxes want a real class's real grades, which do not exist until
Sep 2. It hid seven `⬜` work orders behind it: the rest of Phase 4, plus WO-8.12, WO-7.1 and WO-3.18.
WO-3.18 had been standing in that slot and was a real answer, which is why nothing had surfaced this
before.

WO-G2 is `🔒 GATED` now — the word the vocabulary already carried, whose gate report reads *do not
start it*, and which `next` skips. It goes back to `⬜` when there are grades to run it against;
`--tick` refuses the status, so the gate cannot be closed while wearing it. This widens `🔒` from
*waiting on OAuth verification* — its only meaning here until now — to *waiting on anything a work
order names, the calendar included*; neither vocabulary line ever bound it to OAuth, and
`work-orders/README.md` § Status vocabulary now defines it rather than leaving two agreeing examples
to imply it. Teaching `next` to skip a gate by reading its `**Target**` was the alternative and was
refused: it would have taught the tool to walk past WO-G1.

Also corrected here: the § Dashboard table had gone stale in the undercounting direction — Phase 2 read
`50 | 49` against a true `52 | 51` after WO-2.53 and WO-2.54 landed. That table is `--tick`'s to
write and `--audit` checks the roadmap's rather than this one, so nothing was watching it.

### The OAuth paperwork was blocked on a sign-in nobody had built — 2026-08-20

WO-3.18 owes Google a demo video *showing the scope in use*, and nothing in the app uses the scope:
`accounts.google`, `drive.file`, `gapi` and `oauth` return zero hits across `src/` and
`index.html`. Its header named the client and the domain and never named the thing that exercises
them, so both gates read clear on a work order that could not produce its own second deliverable —
the fifth ordering constraint found somewhere other than a `Depends on` line, and the first that ran
backwards into the phase it is the stated gate for.

The token flow is WO-7.1, which was wearing Phase 7's `🔒` — so the paperwork was blocked on a
sign-in and the sign-in was marked *do not start it*, with no way in from either end. WO-7.1's glyph
was false in the direction that costs: the phase header says in as many words that the gate is on
public launch and not on building, and the Testing-mode client issues real `drive.file` tokens today.
It is `⬜ NOT STARTED` now, buildable on the laptop, and carries a `**Blocks**` field saying what
waits on it.

WO-3.18 gained WO-7.1 as a third dependency and left Ship 2 for `**Ship** —`. The argument is WO-G2's
own, from 2026-08-10: Ship 2 is first grades and contains no sync, and keeping the row would have put
an M of token flow inside it to protect one checkbox. WO-G2's eighth box took the hatch it has named
since it was written — moved deliberately rather than waived — and now points at WO-3.18's own third
Acceptance line, with `--tick` holding the pointer. What gates the promise is WO-7.3, which has
depended on WO-3.18 since Phase 7 was cut. § Ship 2 holds nothing but its gate, both new rows live in
a new **§ After Ship 3**, and `next` returns WO-G2 — which is the tool reporting an empty build queue,
not offering a dispatchable row.

### Phase 4 is drawn before it is built — 2026-08-20

The signal engine landed on the 19th with no screen at all, and the concern list is due to start on
the 24th, so the phase was drawn first: `design/mockups/signals.html` and `behavior.html` — concern
and praise at equal billing and ranked by change rather than by level, the signal card with the
arithmetic under every sentence, the cooldown opened so a suppressed student is named rather than
counted, the quiet middle, the log sheet two taps from a roster, and the log on the student record
absent rather than redacted while projecting. Nine questions are drawn in amber and left open, and
the phase file now carries the four a work order has to answer — including the one nothing anywhere
defines, which is what makes one concern worse than another.

### Drawing a screen has a written procedure now — 2026-08-20

The rules the mockups were made by existed only as prose about the drawings that already existed,
and the one that matters — a drawing may not style a class the app already styles — was a selector
diff run by hand, once per round, in a directory no harness looked at.
`design/mockups/PROTOCOL.md` is the procedure and `tools/wo-sweep.mjs` § 19 is the six checks that
hold it. It is scoped to sections whose target stylesheet does not exist yet, because a section that
has been lifted is *supposed* to share its names with `src/`; its first run found that the calendar
drawing's twenty-eight `.cal-*` classes never reached `src/calendar-view.css`, which shipped twenty
`.calendar-*` of its own — re-derived rather than lifted, and nothing had recorded it.

### `Today` goes to today again, and takes the term with it — 2026-08-20

**With a term other than the current one open, `Today` took you to *that* term's first day.** Quarter 4
up on an August afternoon, press `Today`, and you landed on the following April — reported off the
deployed app. And in the state that needed the button most, it was **greyed out**: nothing on the screen
could get you back, and the way home was to work out for yourself which term holds today and tap its tab.

**`Today` moves the term now.** It selects the term that holds today, or, when no term does, the term
**nearest** today, and it says which term it landed in. The strip anchors on that term's near edge, which
is the rule that was already there — what was wrong was which term it was being asked about.

**Arriving at the register does the same, which is the half that was quietly worse.** The old rollover
gave up whenever no term contained today: every day between two terms, every day after the last one, and
every day of the fortnight before a school year starts. The register opened on whichever tab you last
touched, months away, and called it correct. It now opens on the term nearest today — so through the
setup fortnight it opens on Quarter 1, on the first day of the year.

**Browsing back to a finished term still sticks.** A term tab moves nothing but the tab, nothing moves
while the screen is open, and a class whose terms have no dates is untouched. The term moves on an
arrival and on a press of `Today`, and nowhere else — both are something you did on purpose.

### The ⋯ on a registry row goes to the student now — 2026-08-20

**The ⋯ at the end of a name is a `›`, and it goes straight to that student's grade detail.** One tap
from the attendance registry to everything you have on them. It used to be two, back through the home
screen — and the thing the ⋯ *did* open was a panel that told you what the row already said.

**That panel is gone, and it was hollow exactly when you had it open.** Both of its controls — the note
field and the un-confirm — only appeared on a mark you had already confirmed. On the state every row is
in at the start of a period, before you have marked anybody, what was left was the student's name, the
date, and counts that were already on the screen. Five classes of that is twenty-six taps to be told
nothing.

**The note on a mark and the un-confirm moved into that student's attendance history**, into one block
at the top of it, about the one day the registry is accepting writes on — and the block names that day,
so you always know what you are writing on. Tap the name to get there, the way you always have.

**Nothing about what they write changed.** Same note, on the same mark, reached through the same
writers. A note on a past mark still wants that column's ✏ first, and `late` and `missing` are still
only ever what you marked them. Typing in the note field no longer risks the caret: the dialog
deliberately does not redraw itself while you are in that field.

**The trade, stated plainly.** The old panel opened *in* the row and never over it, so it never cost
you your place in a long roster. The history dialog opens over the grid. That was the one thing worth
weighing here, and it was rehearsed mid-period on the iPad before this landed rather than reasoned
about from a desk.

### The calendar is a place you can get to, and get out of — 2026-08-20

**The calendar is now a tab on every class screen.** Attendance · Assignments · Scores · **Calendar**
— four segments instead of three. You no longer have to go back to the home screen to look at the
month, and you no longer arrive somewhere you cannot leave.

**Tapping it from inside a class opens the month on today, already filtered to that class**, with that
class's meeting ledger drawn. It is the class you were just looking at, so that is the class the grid
is about. The home screen's *Calendar* button still opens on every class showing, the way it always did.

**Your class tabs stay with you.** Arriving at the calendar used to replace the whole row of class tabs
with the word *Calendar* — a screen with one button out of it, buried in a panel header. Now the tabs
are right where they always are, and tapping another class while the month is up **keeps you on the
month** and moves the grid to that class. It is the only screen in the app where tapping a class tab
does not take you to Attendance, and that is deliberate: you asked for a different class, not a
different screen.

**Two controls, two questions, and they no longer argue.** The tabs across the top answer *which class
am I in*. The filter on the calendar's own toolbar answers *what is this grid about* — and it keeps
**All classes**, which is the one thing a row of class tabs cannot say. Tapping *All classes* shows
everything while the tab for the class you are in stays lit.

**Days off and Events moved to the calendar**, which is where you were going to look for them anyway.
They sit in the calendar's own panel header beside *Print*, and an event you write there is on the grid
the moment the panel closes — no reload, no second tap. The home screen's title row is just *Calendar*
now. The 📅 in the head of a covered column still opens Days off with that day already in it, and the
calendar's empty state still leads to both.

**The filter is not remembered on purpose.** Every arrival recomputes it from the door you came
through. A calendar that remembered a filter from last Tuesday is a month quietly hiding four fifths of
your school year from you, and you would have no reason to suspect it.

**Reloading while the month is up puts you back on Attendance** for the class that was open, headed
with that class's name — the same as it has always done. The calendar is a place you go, not a place
you get left.

### A month you can actually look at — 2026-08-19

**The calendar.** Open it from the home screen, beside *Days off* and *Events*. A month at a glance
or a week up close, holding both the things you typed in and the things Planbook already knew:
what is due, when a term starts and ends, which classes met and which you dropped, when grades are
due, and whose IEP or 504 review is coming up.

**Everything on it taps through to the thing that changes it.** A break opens Days off. A grades-due
date opens Events with that row already in the form. A due date opens the assignment. A term edge
opens that class's terms, a class's day opens its register, a review opens that student. Nothing on
this screen is a dead label you have to go and find the real version of somewhere else.

**Filter it to one class** and the filter reaches the computed items too, not just the ones you typed
— so a term edge and a due date belong to their class the way you would expect. School-wide things
stay put in every filter, because they were never about one class.

**A quiet month says so** and points at the two panels that fill it, instead of looking broken.

**A review date is still a date and a name.** No plan type, nothing medical, nothing from a behavior
plan — not on screen, not on a printout, and with presentation mode on it is not there at all.
Printing a month never emits one even with presentation mode off, which is the one rule on this
screen that does not ask what mode you are in.

**One deliberate trade, in case it reads as a bug.** Seven columns of a portrait iPad is about a
hundred pixels of cell, and four thumb-sized chips plus the date is a cell twice that — which is a
month you scroll through twice, which is no longer a month. So the chips in the **month** are smaller
than everything else in this app is allowed to be, and the **week** is where every one of them is a
full-sized target. The month is the survey; the week is the surface you touch.

**A day you did not write anything down about is still blank** — not amber, not *not taken yet*.
Planbook has not learned which classes are supposed to meet on a Tuesday, and drawing a month was
the moment that would have been tempting.

Two small things while we were in there: the caption over the calendar said *Your classes*, and the
roster's review-date hint said nothing read that date yet. Both are true again.

### The calendar starts reading what is already there — 2026-08-19

Nothing on screen changes yet. Under it, the calendar learned to answer four questions out of things
you have already typed somewhere else: what is due, when a term starts and ends, which classes met
and which were dropped, and whose IEP or 504 review is coming up.

**None of it is copied.** Change an assignment's due date and the calendar has nothing to go and fix,
because it never kept a second copy to get out of step. That is the whole reason this landed as its
own step rather than inside the month view.

**A day you did not write anything down about stays empty.** Not amber, not *not taken yet* — blank.
Planbook still has no idea which classes are *supposed* to meet on a Tuesday, and it is not going to
learn: the schedule rotates and then changes on the morning announcements, and a second opinion about
it would only ever be wrong in a way you had to go and correct.

**A review date is a date and a name.** No plan type, no accommodation, nothing medical, nothing from
a behavior plan — and with presentation mode on it is not there at all, rather than blanked out or
shown as a nameless dot. A dot on a Tuesday still tells a room that somebody has something on file.

The month view that draws all of this is next.

### The dates you would rather not carry in your head — 2026-08-19

**Events** joins **Days off** on the home screen: when grades have to be in, the conferences, the
meetings, the trips, the early releases, and anything else worth seeing coming. One day or a range,
about the whole year or about named classes, and about a student if it is about a student.

**A repeat writes real entries, not a rule.** *Repeat weekly until December 19* puts a separate line
on each of those weeks. Move one and only that one moves; delete one and the rest stay. When you want
the lot gone, one button takes them all and says how many it is about to take before you press it.
The holiday in the middle of the run gets a line like every other week, and you delete that one row —
Planbook does not try to guess which weeks your classes meet, because that guess is wrong by first
period.

**Days off and drops keep their own screen, and nothing here can close a class.** The two are
deliberately apart: a holiday changes what your attendance says and a faculty meeting does not.
Neither screen can write the other'''s dates.

Grades-due dates carry a lead time — how many days ahead you want to start seeing them. It is stored
with the year rather than with the browser, so it follows you to the iPad. Where it shows up is the
glance page, which is still being built.

**One thing it does not do yet.** A day off or a dropped class can be added and removed but not
edited; a mistyped snow day is deleted and re-added. Everything on the new Events screen edits in
place.

Under the surface: the rules that refuse an impossible event — a drop naming no class, an end date
before its start, a date that does not read as a date — moved out of the days-off screen and into the
calendar itself, so both screens refuse the same things in the same words.

### The home screen says how much is left to grade — 2026-08-19

Every class card on the home screen now carries the work still waiting on it — **3 to grade** — for
the term that class is open on. The card's own tap lands on the grid holding those blanks.

**It counts work, not blanks.** An assignment nobody has been graded on yet is one piece of work
waiting, not thirty. *Three assignments waiting* is a sentence you can act on where *forty-one empty
cells* is a number you have to divide first — and the score grid still counts both, because that is
the screen where the dividing gets done.

**A class with nothing waiting says nothing at all.** Not a zero and not a dash: a zero is a datum
you have to read in order to learn there is nothing to read. The card does not change height when a
count appears or goes away either, so a page of five classes does not reshuffle underneath you as you
grade.

**It never moves because a date rolled over.** Blank means ungraded and affects nothing; `late` and
`missing` are yours to mark, and the one place in Planbook allowed to read a due date against an empty
cell is the past-due prompt, which *asks* and writes only what you accept. A count that climbed at
midnight would be that rule broken on the first screen you open.

**What it leaves out.** An excused column, a late that carries a score, a zero you typed, and an
assignment you marked missing are none of them ungraded. Zero-point bonus work is ungraded and is not
work *owed*, so it is not in the number either.

### Planbook can tell you who needs you, in both directions — 2026-08-19

The engine underneath the concern and praise lists. It reads a class and a term and hands back
*hits* — each one a student, a direction, the numbers that produced it, and a sentence built from
those numbers. **One pass returns both directions**, so a student who is failing while attending
every class comes back twice, with two different sentences, and neither hit knows it has a twin.
That is information rather than a bug: it is exactly the student a teacher wants to see on both
lists.

**Every threshold is yours to set.** Twenty-two of them — nine concern, five praise, the windows
they count over, and the contact cooldown — live in *Class manager → Signal thresholds*, each
pre-filled with the value Planbook ships with. They are stored in the year document rather than on
the device, so they survive a device change, travel through a backup, and come back with a restore.
**Put every threshold back** returns the lot to the shipped values in one press.

**Windows count meetings, never days.** A class that goes a week without meeting has not had a bad
week — "4 absences in the last 20 days" is nonsense on a rotating schedule, so every window is
expressed in recorded meetings and a class six meetings into the term says *six* rather than being
padded up to the twenty it asked for.

**No explanation can drift from the arithmetic behind it**, because a rule is handed its own
measured numbers and nothing else — not the document, not the clock, not even the threshold it
just crossed. It cannot print a figure the hit does not carry. It also cannot reach accommodation,
medical or plan data by construction, which matters because these sentences are what Phase 5 puts
into a message home. And a grade of 64.9985% against a 65% line prints **64.999%**, not the
"65.00%, below 65%" that two decimals would round it into and that a parent would be right to
query.

The lists themselves, and twelve of the fourteen rules, are still to come.

### Verification — the signal engine is now falsifiable

Twelve new checks in the browser harness, covering the four things neither a click nor a tidy
fixture can reach: a student who is failing while attending every class, a grade sitting inside a
hundredth of a percent of the line it crossed, a class six meetings into the term and a class that
has never been marked, and what *Put every threshold back* actually writes into the year — a
deletion, not twenty-two copies of today's numbers, which is what lets a re-tuned default reach a
teacher who once pressed it. Each check was proved able to fail before it was trusted.


### The register opens on the term you are in, not on today — 2026-08-19

A fortnight before your first term started, the attendance screen drew six days that were every one
of them outside it — greyed end to end, nothing to tap, no way in but the door to the term editor.
Every part of that was working as designed and the result was a screen with nothing on it.

The grid now opens on the term rather than on the clock. Before a term starts it stands on the
term's own first day, with a line above it reading *Quarter 1 opens in 14 days*; a term you browse
back to in February stands on its last day and the line reads *Quarter 1 ended on October 31, 2026*.
Terms are named from your own labels throughout, so trimesters and semesters read correctly with
nothing to configure.

**A day inside one of your terms can now be marked before it happens.** A day outside every term
still cannot, which is every future day of a class whose term dates you have not typed — the feature
is paid for by typing the dates, and a class without them behaves exactly as it did. The day the
screen opens on is live straight away; any other day ahead of today carries a ✏ and takes marks only
once you press it. **Marking a day early records it**, so it counts as a meeting from that moment —
in the term percentage, in the year total and in both reports — for a class that has not met yet.
That is what marking a day means here, and it is the reason the early marking is limited to days you
have said are school days.

The term is a soft wall rather than a hard one. *◀ Earlier* still walks out of the term into the
greyed days behind it, exactly as before. *Later ▶* now runs to the end of the term as well as to the
last day off on your calendar, and says which of the two stopped it.

**Nothing switches by itself while you are working** — the rule the band above added on 2026-08-18,
narrowed here at the one moment it protects nothing. When today has moved into a new term, *opening
the class* moves the tab with it. Not while the screen is open, not part-way through entering the
last week of a quarter, and choosing a term by hand still sticks for the rest of that session.


### The registry says so when today is in a term you do not have open — 2026-08-18

Planbook never moved you from one quarter to the next. The term tab stayed where you left it in
August, and every figure on the attendance screen and in both reports — the counts, the percentage,
the meeting totals — is scoped to that tab. A week into Quarter 2 with the Quarter 1 tab still up,
every mark landed correctly and every number above it described a term that had ended. Nothing broke
and nothing said anything.

On a day that belongs to a term other than the one you have open, the register now carries a band
above the grid: *Today is in Quarter 2 — you are still on Quarter 1*, with one button on it reading
**Switch to Quarter 2**. There is nothing to dismiss. It goes when you switch, or when it stops
being true, and not before.

Nothing switches by itself. The open term is yours, held per class and per device, and the band
waits for the tap rather than moving you part-way through entering the last week of a quarter.

It reads your own terms back to you. A class on trimesters is told about Trimester 2 and a class on
semesters about its semester — the words come from the labels you typed, and there is no quarter
vocabulary anywhere in the app's output.

One band at a time. Paged back to an earlier day, the strip still says *you are not on today*, which
is the more immediate fact, and this one is back the moment you return to today. On a day outside
every term the screen says that instead — the message that landed the same day, one work order
earlier.

### The About screen admits when you are looking at an old Planbook — 2026-08-18

After an update lands while the app is open, the screen in front of you was drawn from the copy that
came before it — every pixel of it — even though the new copy is already stored on the device. The
build line used to report the stored copy and be perfectly, uselessly right.

It now says the screen is out of date and tells you the one thing that clears it: quit Planbook from
the app switcher and open it again. Pulling down to refresh does not do it, and the line says so.

Every other launch, which is almost all of them, reads exactly as it did before — including the
first one after you install, which is not an update and does not get warned about.

### Attendance can only be marked on days inside a term — 2026-08-18

The register used to offer every past day and today, whether or not the class existed yet. Ten days
before the first term of the year, tapping a cell recorded a real meeting — one that sits in the
year total and in the backup, and in no term's percentage.

A day outside **every** term a class has now draws greyed, with nothing to tap, no drop control, and
a line saying which side of which term it falls on and a button straight to that class's term dates.
The home card says the same thing in the same words, quietly, instead of the amber "Not taken yet".

Any term of the class opens a day, never just the one whose tab is up — so a week that spans the end
of Q1 and the start of Q2 can be marked without switching tabs. Term start and end dates are both
inclusive. A class whose terms carry no dates, or a term with only one date typed, behaves exactly
as before: nothing locks.

**A day that already has attendance on it stays fully editable** — marks can be changed and a drop
can be undone — including days recorded outside a term before this change. Nothing was moved or
deleted.

### The contact list imports itself — 2026-08-18

**A second door beside the paste box.** Roster & contacts now offers *Import contacts from a file*
next to *Paste a list of names*: choose the `.csv` your school system exports for a section and
Planbook reads the whole of it — the student's name, email and phone, the advisor, and one or two
parents with two phone numbers and an email each. That is roughly nine fields a student, twenty-five
students a section, five sections, all of it already sitting in a file. This is the afternoon it
replaces.

**It shows you the whole import before it writes a word.** Every student it found, with the name
split into two fields you can correct, the contacts it read beside them, and a line per row saying
exactly what importing that row would change. Toggle a row off and it writes nothing at all.

**Importing the same file twice is not importing twice.** A student already in the school year is
recognised and linked into this class rather than duplicated, and a guardian already on file is
updated in place rather than added a second time — matched on name, or on email when the name is
what changed. So a corrected export a week later fixes what changed and leaves the rest alone. An
empty cell never clears a field you typed by hand: the file being silent about a number is not the
file asking you to delete it.

**Nothing in the file reaches accommodations, plans or medical needs.** They are not in the export,
and the importer has no path to them — every field it writes comes from a fixed list of names, so no
column the school system adds later can address that block by name. A student who already carries an
IEP, a behaviour plan or medical text comes through an import with that block identical, field for
field.

**Students and guardians can now hold two phone numbers**, which is what the export carries and what
the student editor and the guardian card now show. (WO-1.23)

### A score cell takes a score — 2026-08-18

**Nothing changes until you type something a score is not.** The cell still takes `87`, `87.25`,
`-5`, and `300` on an assignment worth 10. What it no longer takes is `1e3`, `0x1f`, `0b101`, `0o17`
and `+7` — which are numbers to JavaScript and were being stored as **1000**, **31**, **5**, **15**
and **7** — or a third digit after the decimal point. Two decimal places, because the SIS carries
two and every one of these numbers is re-keyed into it by hand.

**A refusal is about notation and never about a value.** Nothing clamps and nothing rounds. A score
above the points possible is extra credit and is stored exactly as typed; a negative is a penalty
you meant. Scores already in a document are **not** migrated — a `12.3456789` entered before this
still renders as typed and can be edited down, just not extended. Retro-rounding a number a teacher
already typed would be the same failure this fixes, wearing a fix's clothes.

**The half that mattered most was invisible.** Typing `8a` used to leave `8a` sitting in the cell
while the document quietly kept the previous number — no blur handler, no change handler, nothing
anywhere to reconcile the screen with the store until something forced a redraw. The grade was
computed off a number that was not the one on screen. That gap is closed from both ends: the
keystroke is refused before it lands, and if a keyboard ever slips one past — some soft keyboards
report an edit that cannot be cancelled — the field is put back to what the document holds.

**Read on the iPad on 2026-08-18, where it turned up something the work order had ruled out.** The
plan said this was a laptop-only problem because the decimal keypad has no letter on it. True of the
keypad, and false the moment an external keyboard is attached — so letters were typed at the guard
on the iPad itself and refused. Entering, correcting and clearing scores down a column is no slower,
nothing the keypad offers is rejected, and Enter-down-the-column and arrows-across-the-row still
work.

**One note for anyone reading the trackers rather than the app.** Ticking this work order turned up
a fault in the tool that does the ticking: a work order file saved with Windows line endings parsed
as having *no* acceptance criteria at all, and the gate reported that nothing was holding it open.
It would have marked the work done over a list with an open item on it. The file was repaired, the
tool was not — that is booked as its own work order, because a gate that silently repairs what it
reads stops being able to report on it.

### Copy a class — 2026-08-17

**Every active row of the class manager gains a `Copy` button, between `Categories` and `Rename` —
the two things it duplicates.** It makes a new class beside the one it came from, carrying that
class's term structure and its weighted categories, and it lands with its name already selected for
overtyping. Five sections that share a school calendar and a grading scheme are now set up once
instead of five times.

**What does not come across is as much the feature as what does.** Not the roster — a copy is a way
to start the next section, not a way to move students. Not attendance, assignments, scores or hall
passes. Not the per-class letter-scale override, which has its own door in the letter-scale panel and
did not need a second one. Every term and category in the copy gets a **fresh id**, so editing one
class never reaches into the other, and a category removal in one can never count or delete work in
another — the same guard WO-3.3 put on duplicate-to-another-class, approached from the other end.

**It was booked an hour after the fresh-year setup it was meant to speed up had already been done.**
The work order argued in as many words that its value was spent if it landed second, and it landed
second; the reasoning and the correction are both left standing in `plans/work-orders/README.md`
§ Ship 2. What was lost is one keying of one year's setup. The case for the button never rested on
that ordering. (WO-1.22)

### The term opened in a fresh year — 2026-08-17

**The rehearsal's one open note is closed, and not the way it was written.** The roster arrived,
and the term year was created at `https://planbook.hwgteach.com/` — made the working year, rosters
entered fresh rather than carried across, then read back in the year picker on that origin and
checked in the app to hold no meeting the owner did not record. A backup went off-device before the
first class.

**Half of what the note asked for could not be done, because the thing it wanted quarantined was
already gone.** The plan was a fresh year "with the test data left in one labelled unmistakably."
By 2026-08-15 there was no test data on any device — a clean slate, deleted by other means and
found when this work order's premise was re-checked. So there was nothing to label. The iPad still
got a year called `2030-2031`, created on the device itself, and it holds nothing: the label is the
deliverable, not what is in it. `gates.md`'s rule is why — restore is keyed by the year label, and
two devices sharing one is the single arrangement in which a wrong-direction restore is silent and
total.

**The devices now differ by origin as well as by label**, which was not true when the note was
written. The deployed origin became the device of record on 2026-08-17; the iPad keeps its LAN
origin because it has to test builds that have not shipped. A backup file crosses origins freely,
so the label is still what does the guarding.

**One thing this does not close, and it is worth naming rather than letting it pass with the
note.** The attendance-arithmetic check was run and observed on 2026-08-08, but against the
backfilled data — which is now gone. The tick stands on what was seen that day and can no longer be
re-derived from stored data. `gates.md`'s week-one re-check against a live roster is now the only
path to confirming that arithmetic.

### Ship 1 rehearsed — 2026-08-08

**The go-live rehearsal ran clean, two weeks early.** A full simulated school day in a throwaway
year — five classes, one dropped, one marked late, one left untaken, one marked for yesterday —
then the year deleted and the live ledger confirmed untouched. A mark survives a reload and a
force-quit. A full class marks in airplane mode and loses nothing on reconnect. Browser storage was
wiped to the floor and every mark, student and class came back from the backup file — which also
re-proved the install path, since clearing site data takes the service worker with it. Installed on
the teaching iPad (iPadOS 26.5.2), launching without browser chrome. Roll Call! is still deployed
and stays deployed.

**What is verified and what is not.** The attendance arithmetic agrees with a hand count — but
against backfilled test data, because no real class exists before the term. That check re-runs in
week one against a live roster, and until it does, the tick is about the formula rather than about
the term.

**One thing the rehearsal could not close, recorded here so it is not lost.** The backfilled test
data is still in the live year. The rehearsal was designed so it could not contaminate the ledger,
and it did not — but the ledger was already carrying fabricated meetings before the sitting began,
and in this data model a fabricated meeting *is* a meeting: it sits in the denominator of every
percentage and in the recorded-meetings count, indistinguishable from a real one. The term should
open in a fresh year, with the test data left in one labelled unmistakably.

### Fixed

- **WO-1.25 — Phase 6 was cut against a model this app decided against on day one.** Nothing here is
  visible to a teacher and no app code moved. A read-only audit read the four calendar-and-glance work
  orders against the tree they will actually land in and sent back eleven findings. Two mattered.
  **WO-6.1's month grid quietly invited the schedule model** — a rotation, a meeting pattern, a
  prediction of which classes meet — that `plans/rotating-schedule.md` records being designed and
  removed the same day, 2026-08-03, because the owner's rotation changes at random and a model that
  guesses is a second source of truth wrong by first period. The phase now carries a third governing
  rule, and WO-6.2 a `**Traps**` block naming that decision record twice. **And WO-6.2's acceptance
  could not be checked until the work order after it existed** — it computes an IEP/504 review date
  that WO-6.3 draws — so the debt is written down in both directions: `**Owes** WO-6.3`, with a
  pointer landing on exactly one still-open box, which `--audit` resolves on every run. Four smaller
  things came with it: the review date moved to the work order that computes it, the glance page will
  say *1 review coming up* and keep the student's name one tap away rather than printing it on a
  screen that gets projected at a wall, the calendar got its own print gate (`data-calendar-print`)
  rather than sharing the month control's, and five Acceptance lines that need a real iPad now say so
  with 👤. **WO-3.26 — the ungraded count on the home screen — was booked out of the same audit and
  rowed into Ship 2 ahead of WO-3.18 and the gate**, because the home screen accretes: `src/home.js`
  has appended an empty `.class-card-signals` since 2026-08-04 with `WO-3.x — ungraded work` written
  in the file as its owner, and the string `home screen` appeared in no Phase 3 work order at all.
  Phase 3 would have closed with the slot unfilled and WO-6.4 carrying the debt unmarked.
- **WO-1.24 — the ships past 2 had no running order, and one work order was in the wrong one.**
  Nothing here is visible to a teacher. Ship 2's build queue emptied on 2026-08-19: every row in
  `plans/work-orders/README.md` § Ship 2 was `✅ DONE` except WO-3.18 and the gate, and **WO-G2 is
  calendar-bound by construction** — four of its nine boxes want a real class's real grades. So `next`
  was one work order from having no rows left to read, which is the exact cliff § Ship 2 was written
  the day after Ship 1 closed to avoid. **§ Ship 3 — signals** now exists: six rows, WO-4.1 through
  WO-G3, dated against a term that begins Sep 2 rather than the ~Aug 24 § Ship 2 was planned around.
  Three things it turned up that a table alone would not have:
  - **WO-8.4 moved from `**Ship** —` to Ship 2, and moved back an hour later.** The argument was that
    its fourth Acceptance box and WO-G2's fifth are the same check — the gradebook printout ordered to
    match the SIS entry screen — and that the SIS having no export makes that check a hand re-key of
    five classes, so a late WO-8.4 would cost a second one. **The check was already closed.** WO-3.9 is
    where the ordering was decided: the owner answered it on 2026-08-12 and confirmed the printed sheet
    against the live SIS on 2026-08-13. WO-8.4 reorders nothing. It also cannot close yet — one of its
    four surfaces is a calendar month WO-6.3 has not built — so the move would have put a work order
    that cannot finish into a ship, to protect a box already ticked. **Both places keep the record
    rather than erasing the row**, and the withdrawn argument sits under a correction heading in
    WO-1.24, § Ship 2 and `ROADMAP.md`. `**Ship** 2` stood for one commit, `d4eeafb`.
  - **WO-G3 reported `PASS` with all five work orders it waits on unwritten.** Its `Depends on` read
    `Phase 4` — prose, not a token — so `depsOf()` found nothing and `next` would have routed a
    dispatch straight at a gate that cannot run until October. **This is WO-G2's own 2026-08-09 bug,
    unfixed one gate later**, and it got the same repair: the five ids written out. WO-8.1 and WO-G4
    still report the same vacuous pass on *"every phase"* and *"every work order"*; both are named in
    WO-1.24 rather than fixed, because both are genuinely about everything.
  - **WO-3.18 carried `**Ship** —` while sitting at row 76 of the Ship 2 table**, with WO-G2's eighth
    box unable to tick until it is submitted. The field disagreed with both the table carrying it and
    the gate testing it — the 2026-08-09 header rot surviving *inside* the sitting that fixed it,
    found by the scripted inventory the last Acceptance box demanded rather than by reading.

  **Two Acceptance lines carried dependencies their headers did not**, which is why § Ship 3's order is
  not the phase order: WO-4.4 reads on WO-4.2's behavior rule and WO-4.2 says that rule is inert until
  WO-4.4 exists, so the two are cut to land in that order. And WO-4.3 and WO-4.5 each want two
  consecutive runs on **real data** — a fortnight of term, not of calendar — so they are rowed to be
  built before Sep 2 and to close after it. A table built from `Depends on` alone would have promised
  two ticks in August that no amount of work could earn.

  `CLAUDE.md`'s go-live date was corrected in the same sitting, per step 5 of the maintenance
  protocol: it read *"late August 2026"* while the term had moved to Aug 28 (WO-2.50) and then **Sep 2**
  (WO-2.52). `AGENTS.md` carries no date line, so there was nothing to mirror.

- **WO-2.49 — a work order whose lines ended in
 `\r\n` read as having no Acceptance boxes at all.**
  `parseFile()` split on `"\n"` alone, so every line of a CRLF tracker kept a trailing carriage return,
  and JavaScript's `.` does not match one: `(.+)$` could not reach the end of a line that ended in it.
  `--tick WO-3.25` reported *"all 0 Acceptance lines are ticked"* over ten open boxes, and *"no
  **Closes roadmap** line"* over a work order that has one — one keystroke from writing ✅ DONE across an
  open list. The only thing that stopped it was a human reading the diffstat.

  Fixed at the one place that decides what a line is: the split is now `/\r?\n/`, so every parse
  downstream is fixed at once rather than regex by regex. It was never one regex — the two failures had
  two different causes, the second being `fieldRe()`'s `(.*?)` run over a header paragraph joined with a
  space. The writers still join on `'\n'`, so a file keeps the terminators it arrived with. Nothing here
  converts anything.

  An `**Acceptance**` heading whose list parses **empty** is now a refusal that names the file and
  writes nothing, because "all 0 lines are ticked" is true in exactly the way that makes it dangerous.
  The eighteenth `--self-check` plant writes `\r\n` in its own bytes and asserts them — a plant that
  wrote LF could never fail this. The run's closing note narrows rather than closes: the Acceptance
  parser is covered for **one fault**, not generally, because one terminator is one way a reader can go
  blind and not the class of them.

- **WO-2.46 — three more readings in the harness waited on something other than what they checked.**
  The bathroom-pass block asked three questions of the app — did the alert escalate at 41 minutes, at
  five, at ten — and each check read two things: the flag on the pass record, and the sentence the
  screen reader was given. But the waits in front of them only ever watched one. `said41` rode a poll
  that exits when the elapsed *figure* moves, which is a proxy for the escalation and not the
  escalation; the other two used a fixed 250 ms sleep. `announce()` defers its write by 30 ms so a
  repeated message arrives as a change, while the record is marked synchronously — two tasks, and a
  poll can land between them. A 220 ms margin was the entire defence, and a margin is what the rule
  these three broke says is not one.

  All three now exit on the flag **and** the sentence, sampled together in one iteration and handed
  back as the pair the loop exited on. The two sleeps are gone rather than lengthened, and no cap was
  raised. `waitForPassAlert()` takes the level as an argument with **no default**, because two of the
  three want 2 and the ten-minute caller's pass is already sitting at 1 — a defaulted 1 would spin the
  cap and hand back a green off a six-second sleep. A fourth site in the same fixture was looked at and
  deliberately left: its check reads no announcement at all, and a poll on the figure would have
  measured *less* than the sleep does.

  **The fix is measured rather than asserted.** With `announce()`'s defer temporarily raised to 3000 ms
  the three checks go red on the old code and green on the new, and past the cap at 30000 ms the new
  waits go red again naming the announcement that never arrived — a wait that cannot fail is a sleep
  that has learned to poll. `src/live-region.js` came back byte-identical to its committed blob, not
  merely to a hash quoted before the mutation, which is the difference WO-2.42's scar asked for. The
  harness adds no checks: 812 `check()` call sites before and after, and two clean runs at 824 of 824.

- **WO-2.45 — a Codex dispatch is no longer held inside the call that started it.** The pipeline gave a
  dispatch twenty minutes and then ran it inside a call that could only ever last ten, so a slow work
  order was approved by the very guard meant to refuse it: `--budget 9` plus a ten-minute reserve
  compared 19 minutes against `INVOKE_TIMEOUT_MS` and passed, inside a ceiling half that size. And when
  the time ran out it was the **reporter** that got killed, not the child — leaving a bare timeout where
  the explanation should have been: no verdict, no diagnosis, and a half-finished change possibly still
  sitting in the project. The exit-3 branch that exists to say *this was interrupted, go and read what
  it left behind* printed nothing at all whenever the outer call was the binding constraint.

  `codex-invoke.mjs` now dispatches with `--detach` and is checked on with `--status [--wait]` rather
  than held. The launcher exits **4** — started, nothing judged — which can never be misread as success,
  and a poll that answers 4 is not a result. `bindingCap()` makes `--budget` compare against whichever
  constraint actually binds and name it, so every refusal has an honest number behind it. **No constant
  changed value**; what changed is which one the arithmetic consults.

  **The alternative was worked out on paper and rejected in writing** (`plans/verification-tooling.md`).
  Shrinking the twenty minutes to fit the ten needs the cap near eight minutes; the reserve left at ten
  then admits nothing at all, and halved to five it leaves a three-minute budget ceiling against a
  harness run that takes four and a half — quietly closing the Codex route to every work order that has
  to prove itself by running the checks. That is exactly the invisible exclusion WO-2.37 exists to have
  made visible.

  **Detach-and-poll is the shape the work order's own Traps line warned about** — a dispatch nobody
  holds is a dispatch nobody notices dying — so what reads the corpse is written down and driven, not
  assumed: `--status` distinguishes a supervisor that is gone from one alive past its cap from one still
  running, with a control beside each so "everything is a corpse" cannot pass. Exit 3 was reproduced by
  hand **across two separate shell calls**, the launcher returning in 173 ms and the full diagnosis
  arriving ten seconds after the call that made it had exited. `--self-check` is 26 of 26 and
  non-vacuous: restoring the old arithmetic turns exactly the two foreground cases red, and the
  pre-WO-2.45 file fails 11 of 26. Two residues are named rather than papered over — `--self-check`
  cannot tell a supervisor that outlives its parent process from one that outlives the whole shell call,
  and a recycled pid reads as alive (the elapsed arm covers it).

- **WO-2.44 — `wo-gate.mjs --self-check`'s guard against writing inside the repository was case-blind
  to the one thing it guards.** With `TMP` pointed into the tree, the harness copied the whole of
  `plans/` in there, planted seventeen deliberately corrupted tracker files against the copy, printed
  `PASS | 17 of 17 plants were caught` and exited **0**. The guard compared two absolute paths with
  `startsWith` on a filesystem that does not care about case, and its two sides come from different
  sources — `import.meta.url` for the repository root, `os.tmpdir()` for the sandbox — which on Windows
  disagree about the case of the drive letter. So `"C:\dev\planbook\…".startsWith("c:\dev\planbook\")`
  is `false`, and the one check whose entire job is refusing paths inside the repository reported that a
  path inside the repository was outside it. Both sides are now folded on win32, and the sandbox itself
  goes through the guard rather than only the paths written under it, so the refusal lands before the
  copy is made instead of one write into it.

  **Measured both ways rather than reasoned about**, which is what the row asked for: the unfixed script
  was run first and its escape reported. A `git status --short` polled *while that run was in flight*
  reads `?? .guard-probe/` and afterwards reads clean, because the cleanup deletes the evidence along
  with the sandbox — which is why the acceptance asserts the **absence** of writes rather than the
  presence of a pass.

  **The work order's own premise was false, and the shape of that error is worth more than the
  correction.** It said win32 yields a *lowercase* drive letter. It yields whatever case launched node,
  and the repository root was observed answering both spellings on one machine inside a single sitting.
  So the guard was not reliably broken here — it was **correct by coincidence of invocation**, which is
  worse than always-broken: the first run of the unfixed script can refuse correctly and read exactly
  like a pass. The correction is in `tools/README.md`, where a reader lands.

  Same fix `codex-invoke.mjs` has carried since WO-2.40, **copied rather than shared** — no script in
  `tools/` imports another, which is the suite's no-dependencies rule reaching into its own toolchain.
  `wo-sweep.mjs` derives the repository root identically and was deliberately left alone: it writes
  nowhere, and the only thing it ever compares against that root is `path.relative()`, which win32
  answers case-insensitively. **Nothing standing protects any of this.** The guard is silent when it
  works and silent when it fails, so a regression would be as quiet as the original defect — WO-2.47 is
  booked for exactly that, and until it lands the only guard is prose.

- **WO-3.23 — on the score grid, a held `Shift` belonged to the grid instead of to the number.**
  `Shift`+`←` over a score you have just arrived at now shrinks the selection where it used to jump
  you to the previous assignment, and `Shift`+`↑`/`↓` select to the start and end of the number
  instead of changing student. At the edges of a number, where the browser itself would do nothing,
  nothing happens. Unmodified arrows are exactly what they were, and no new key combination was
  bound — this only takes keys away from the screen.

  **The seam was the defect, not the grid.** The keyboard listener handed the grid a key *name* and
  nothing else, so `Shift`+`→` and `→` arrived as the same string and were answered — and swallowed —
  the same way. It now passes a small record of the four modifier flags beside the name, and
  deliberately **not** the event itself: that listener is the one place in the app that decides
  whether a keystroke is swallowed, every branch under it answers a boolean and comes back for the
  `preventDefault()`, and handing a module the event hands it `preventDefault` and `stopPropagation`
  too. Every other key the grid answers to was judged in the same sitting and written down at the
  code — `L`, `M` and `X` must **not** refuse a modifier, because `Shift` is how the capital is typed.

  **The work order was wrong about the scale of it, which is worth recording.** It named all four
  modifiers as reaching the grid; only `Shift` ever did, because the listener returns on Alt, Ctrl and
  Meta thirty-three lines above the score-cell branch. So one of the five acceptance lines was already
  true before the fix and its check is green on the unfixed tree — said so at the check, in the test
  notes and in the tick, rather than letting a green run imply otherwise. What the fix buys there is
  that the answer no longer depends on a guard some later work order may want to move.

- **WO-3.22 — the ⌨ Keys card on the score grid now lists `↑ ↓`.** The pair has moved up and down a
  column since the grid shipped, and the hint underneath the grid always said so — but the card a
  teacher opens *to learn the keys* did not carry them. WO-3.16 then added a `← →` row one line above
  where the missing one belonged, which turned a quiet omission into a card enumerating three arrow
  directions out of four. The wording was written to agree with the hint rather than the other way
  round: the hint was already right and is untouched.

  **The row is not the point of the work; the check is.** Nothing in this project compared that card
  against the keys the grid actually answers to, so the next key added could go undocumented exactly
  the same way. The harness now reads both documents and fails in either direction — a bound key with
  no row, or a row whose key is no longer bound — with `⇥` excepted by name, because Tab is the
  browser's own tab order and the grid deliberately leaves it alone.

  **It shipped that comparison half-blind and was corrected the same day, which is worth recording.**
  The reverse direction asked a table *inside the harness* whether a legend row was still bound, and
  that table does not move when the app moves, so the answer was yes forever: deleting the `ArrowUp`
  binding while leaving `↑` on the card passed green. Three pieces of prose claimed otherwise, the
  worst of them in `tools/README.md`. The fix is one identifier, and the mutation that proved the hole
  now reads red.

- **WO-2.30 — archiving a class handed its open hall passes to a different class's clock.**
  Archiving takes the class off the tab bar, and the app *resolves* which class is open rather than
  trusting a stored id — so from the next tick the elapsed-pass clock walked the first **surviving**
  class's passes instead. Nothing stopped and nothing errored: the clock went on working perfectly
  on somebody else's room while the student still out of this one was never alerted on again. A
  feature that stops is visible; a feature aimed at the wrong class is not. Archiving is now refused
  while anybody is out of the room, and the class manager says how many have to come back first.

  **Closing the passes automatically was considered and is worse.** Neither verb in `src/passes.js`
  means "the room was put away" — returning writes a `back` stamp and a minute count for a return
  nobody saw, and cancelling says the trip never happened at all. One invents a fact about a student
  and the other deletes one, and which of them is true is exactly what the teacher knows and the app
  does not. She is two taps from saying so, and the refusal sends her there.

  **Deleting a class was deliberately left alone**, and `src/classes.js` carries the reasoning:
  delete is offered on an archived row only, so after this change no sequence of taps in the app
  reaches it with an open pass to destroy. Refusing there as well would trap the teacher on a class
  that is off the bar with no Return button left to tap. What stays open — **proposed, not booked** —
  is a document that *arrives* already holding an open pass on an archived class, from a restore or
  a hand edit.

- **WO-1.18 — a section header in the verification harness claimed seven checks over eight.** The
  header was right when it was written and stale before its own commit landed; the fix is one word.
  Nothing the harness runs changed, and nothing it runs could have caught this — the sentence lives
  inside a block comment, so `verify-shell.mjs` reports every check passing whether the header says
  seven, eight or nineteen.

  **Why the sweep is not extended to catch the next one is written down in `tools/README.md`.**
  Section headers count what their checks *are* rather than how many call sites follow, and a section
  has no machine-readable end — so a grep-based comparison would have demanded the one header in the
  file that is most careful about its own arithmetic be changed, and would have gotten the header it
  was written for wrong in the other direction. Giving sections a parseable end marker would work and
  was rejected on retrofit cost against a defect that has happened once. What stays uncovered is said
  out loud there rather than left to be assumed closed.

- **WO-1.17 — the backup reminder could not see a year whose only content was grades or hall
  passes.** It counted classes, students, assignments, attendance, notes, calendar events and
  templates, and stopped there — so a document holding nothing but score cells, or nothing but a
  hall pass, read as empty and said nothing while a week's grades sat on one device with no copy of
  them anywhere. A brand-new year still stays silent, which is the whole point of the rule and was
  re-proved rather than assumed.

  **The list is no longer written from memory.** `hasSomethingToLose()` now carries two lists: the
  collections that count as something a teacher typed, each paired with the counter its documented
  shape needs, and every other top-level key with the reason it is *not* content. The sweep
  reconciles both against the document sketch in `docs/data-model.md` in both directions — a
  collection in the sketch and in neither list is red, a list entry that is not in the sketch is red,
  and a collection counted with the wrong counter for its shape is red, because that last one is an
  edit that looks correct and measures nothing.

  **It would have caught this on the day it was made.** The two pass collections were added to the
  data model on 2026-08-06 and to nothing else; the sweep goes red on that exact tree, naming them.
  What it cannot catch is a wrong decision — a key parked in the not-content list with a plausible
  sentence beside it passes — so the sentences are in the code where they can be argued with rather
  than in a commit message. `teacher` is the one worth a second opinion: a name, a school and two
  addresses are typed by a teacher, and they are excluded because they are re-typed from memory in a
  minute while a term of scores is not.

  **One thing the fix does not reach, recorded here so it is not lost.** The reminder answers about
  the year that is open. A second year on the device holding nothing but scores stays silent until
  the teacher switches to it. The backup panel names that year by label, so it is not a hole — but it
  is the same shape of problem one screen over, and it belongs to the panel rather than to the strip.

### Added

- **WO-2.34 — nothing compared the marking screen's ⌨ Keys legend with the keys it answers to, and
  now something does.** `#attendanceKeysModal` documents `↓ ↑`, `P`, `T`, `A`, `E`, `D`, `Esc` and
  `?`; the `keydown` listener in `src/shell.js` holds `MARK_KEYS` beside its arrow, `Escape` and `?`
  branches. The two agreed, and had never been held against each other — **799 → 800** checks, call
  sites **802 → 803**. This is WO-3.22 one screen over: that work order existed because the score
  grid's card documented three arrow directions out of four, and the reason nobody caught it was that
  nothing compared the card with the code. **No defect was found on either side here.** What was
  missing is the check that would notice the next one, on the screen a teacher is on while students
  walk in.

  **Both directions are proved by mutation, which is the lesson of WO-3.22's correction round rather
  than a house style.** Taking `D` out of `MARK_KEYS` with its row left on the card goes red naming
  the row; deleting the Tardy row with `T` still bound goes red naming the key; renaming the modal id
  reads the legend as empty and reports nine missing keys instead of passing on two empty lists that
  agree. And the reverse direction asks `bound` — the keys read out of `src/shell.js` — never the
  harness's own glyph table, which is the exact defect WO-3.22 shipped and had to correct: a table
  this repository maintains answers "still bound" forever.

  **Kept as two checks rather than one, and the reasoning is in the harness where the next reader
  hits it.** The attendance legend is a `<dl>` of rows that each close their own `<div>`, its glyphs
  live in `<dt>` and repeat inside `<dd>` prose, its modal id lives in two files, and its listener
  delegates the whole score grid from above the class-view guard. A helper covering both shapes would
  take a slicing strategy, a glyph source and an id source as parameters — three more decisions than
  either check makes today — to save a few lines, while putting an already-corrected block at risk.

  **Two limits were found in the checking and booked rather than papered over.** Both blocks learn
  what the code binds by grepping for a literal `=== '…'`, so a key added through a `switch` or an
  `includes()` is bound and invisible — and the score-grid comment cites its own asserted count as
  the reason that is tolerable, which is false, because such a key leaves the count exactly where it
  was (WO-2.35). And both floor themselves against a vacuous pass with the counts of the day they
  were written, so retiring a key on both sides at once — an edit leaving the two in perfect
  agreement — turns them red on a correct tree (WO-2.36).

- **WO-8.10 — the About screen says which copy of Planbook this device is running.** After a deploy,
  the only way to learn whether the installed iPad had actually taken the new shell was Safari Web
  Inspector over USB from a Mac — a procedure nobody runs in September, which is how the question
  stopped being asked. The last line of the About modal now answers it, generated from `caches.keys()`
  every time the panel opens and never from a string typed into the markup: a constant would read
  `v65` while the browser held `v64`, which is the exact failure this exists to catch.

  **The useful question turned out not to be "which version".** `sw.js` uses `skipWaiting` +
  `clients.claim`, so `activate` deletes every cache that is not the current one — one cache is the
  healthy state, and more than one means the activation did not finish and the app may be serving a
  mix. So the line says the number out loud before it lists the names, in the same caution amber the
  install banner and the backup nag wear, and tells the teacher to quit from the app switcher and
  send the screen on if it happens again. Where Cache Storage cannot be read at all — a non-secure
  origin, a private window — it says which failure that was, because a blank line reads as "no
  caches", which is a different fact and a wrong one.

  `verify-shell.mjs` plants the second cache itself and clears it again, **766 → 778** checks: a
  display that has only ever shown one name has proved nothing about the case it exists for. Six
  mutation runs, and the fourth caught a check of its own that passed a build with the warning
  sentence deleted — the line ends by saying "if this line still names more than one", so the phrase
  was in the string either way. It now asserts the count is said *before* the names are listed.

  **It found something on its first day, before it ever reached a device.** The live origin was
  serving `planbook-shell-v63` while the repository had carried `v64` since WO-1.17 — a committed
  shell that never reached anyone, and the only way to notice was to go looking. The deploy carrying
  this work order took the origin to `v65`, and the installed iPad then confirmed `v65`, one stored
  copy.

- **WO-8.9 — `_headers` can no longer be deleted with every check green.** `wo-sweep.mjs` gains a
  check on it, **18 → 19**: the file has to exist, and `/sw.js`, `/index.html` and `/` each have to
  be pinned to `no-cache` by a live stanza. The sweep gates the files it reads on a regex an
  extensionless root file matches neither half of, so it had never held an opinion about the one file
  standing between an installed app and a stale shell. This is the smaller half of WO-8.7's finding,
  which WO-8.8 declined on purpose — the larger half was that the deployment was invisible at all.

  **The failure text says what a green here does not mean**, because that is the whole hazard of
  reading a header off the disk: it proves the file asks for the right thing and nothing whatever
  about whether the host honours it. The check names `verify-deploy.mjs` (WO-8.8) as what reads the
  answer off the wire. It makes no network request and the sweep still runs on a plane.

  It is comment-aware, and that was proved rather than assumed — a commented-out stanza, a commented
  path with a live header beneath it, a decoy comment above a live bad pin, directive lists,
  whitespace and case, and CRLF. None of the seven talked it into a false green.

- **A stale service-worker cache, recorded here because it was recorded nowhere else.** `sw.js`'s
  `CACHE` sat at `planbook-shell-v62` while `f63792f` changed `src/scores.css` and `src/scores.js`
  after it, which is a shell an installed iPad would have kept serving from the old cache. **The
  changes were comments only** — prose re-pointing two WO-3.13 references from pending to struck — so
  nothing would have behaved differently, and that is exactly how it survived being read twice.
  Bumped to `v63`.

  The check that caught it cannot tell a comment from a statement and should not learn to. A rule
  that adjudicates whether a diff was *really* behavioural is a rule you argue with instead of one
  you obey, and the next stale cache will not be comments.

- **The score grid answers both axes.** `←` and `→` move one assignment along the row, and step
  aside for the caret when you are correcting a number.

- **A new assignment can be made from the score grid.** The quiz you just gave gets its column
  without leaving the screen: **+ New assignment** sits above the grid beside **⌨ Keys** and opens
  the same editor the assignment list opens — same fields, same rules, no second set of them — with
  the new column appearing in the grid the moment you are done. No repaint, no navigating back. It
  replaces a four-step trip out to Assignments and home again.

  **Cancel now does what it says, on both doors.** The editor writes the assignment first so every
  field can save as you type, which meant backing out of a create used to leave an *Untitled*
  assignment behind. There is now an explicit Cancel that removes it and its empty column, and
  because it belongs to the shared create flow rather than to the new button, the assignment list
  gained the same way out. Close, Escape and a tap outside still leave your typing where it is —
  those are interruptions, not decisions.

- **Overdue hall passes now make a sound.** A student five minutes out gets a steady double beep;
  ten minutes gets a faster, rising one, so the two are tellable apart without counting. The alert
  follows you off the registry — it reaches you on the score grid or a student's detail, where it
  was silent before. The spoken announcement and the colour on the pass card are unchanged, and a
  new speaker button in the header silences the sound in one tap for a test, showing a slash through
  itself while it is off. The announcement and the card colour stay either way, so silencing the
  room does not silence the alert.

  The tones are the ones Roll Call! has used for a year — the same frequencies, note counts and
  gains — because they were tuned against an occupied classroom and re-deriving them would be
  guessing at an answer somebody already has.

  **This shipped inaudible on the iPad and had to be corrected the same day, which is worth
  recording rather than quietly fixing.** The first build created a new audio context each time an
  alert came due, which is what the source app does. On current WebKit an audio context created
  outside a user gesture reports itself healthy and plays to nothing: it says it is running, its
  clock advances, its notes are scheduled, and no sound leaves the device. It was audible on the
  laptop throughout, which is exactly how it passed. The app now holds a single audio context from
  the teacher's first touch and plays every later tone through it.

  **No automated check could have caught it, and none can.** The harness can confirm that notes were
  scheduled on a context that claims to be running — which is precisely what the silent build
  reported. Whether a room hears anything is a question only a person in a room can answer, and it
  took two sittings on the teaching iPad: one that found it, one that confirmed the fix.

### Changed

- **WO-2.48 — the sweep's list of guarded scripts is derived now instead of trusted.** WO-2.47 checked
  that both copies of the repo-write guard still fold; nothing checked that *two* was still the right
  number. It was true by observation and not by construction — the guard declared exactly twice, in
  exactly the two scripts that build a sandbox out of `os.tmpdir()`, two facts agreeing with nothing
  standing behind either. § 15 now derives the set itself, from two signals over every `tools/*.mjs`: a
  top-level `function assertOutsideRepo(` finds a third **copy** of the guard, and a temp-dir sandbox
  finds a third script that sandboxed and **forgot** one — which is the dangerous direction, and the one
  a scan for the guard's own name is blind to by construction. It diffs that against two written lists
  and fails in **both** directions, because the cheapest way to silence a red check is to delete a file
  from the array. The sweep is 22 checks. Not a new plant: `--self-check` is still seventeen.

  **The third script was already here.** `verify-shell.mjs` builds a browser profile directory out of
  `os.tmpdir()` and recursively force-deletes it at the end of the run, with no guard anywhere near it —
  found the day after this row was booked, by asking whether the row was pressing or merely following
  precedent, and the row's first draft had asserted the scan would find nothing. It is carried as a
  written **exemption** rather than guarded, with its reason beside its name in the file: `mkdtemp()`
  gives a fresh unique directory and the only removal targets that same directory, so the worst it can do
  is leave a stray folder behind. A row that builds an alarm does not also do what the alarm asks. The
  reason is void the moment that removal is pointed at a path the harness did not itself create, and the
  reason string is where a reader will look.

  **It narrows the unwatched set; it does not close it**, and that is written at the check rather than
  left to be inferred — a guard under another name, a sandbox spelled some third way, anything below the
  top level of `tools/`. An entry parked in the exempt list with a plausible sentence beside it passes.
  What the check forces is that the decision be made and written down, not that it be right.

- **WO-2.47 — the repo-write guard is checked now instead of merely commented.** The guard is what keeps
  `--self-check`'s seventeen deliberately corrupted tracker fixtures out of the repository, and until this
  row the only thing standing behind it was the paragraph WO-2.44 wrote saying so. `wo-gate.mjs` now
  asserts its own `assertOutsideRepo()` **before it makes a sandbox** — a path inside the repository is
  refused, the same path with the drive letter's case flipped is refused, a path genuinely outside is not
  — and the standing sweep asserts that both copies of that guard, here and in `codex-invoke.mjs`, still
  fold on win32. The sweep is 21 checks. Neither is a new plant: `--self-check` is still seventeen.

  **The two copies stay two copies.** No script in `tools/` imports another, so the guard is duplicated on
  purpose and the sweep watches both rather than a shared helper watching neither. What the sweep greps
  for is the fold, and an empty grep **fails** rather than passing quietly — a missing file and a real file
  with no guard both go red, because the failure this whole row exists to prevent is a check that finds
  nothing and calls it fine.

  **WO-2.44's premise was demonstrated rather than argued, by accident.** Implementer and verifier happened
  to invoke node with opposite drive-letter cases, so the deleted-fold mutation was watched going red under
  both spellings of the repository root on one machine — which is the "correct by coincidence of
  invocation" correction, observed instead of reasoned about. One gap is left standing and named: the list
  of files the sweep checks is hardcoded at two, with nothing asserting it is complete. Exactly two
  `assertOutsideRepo` definitions exist repo-wide, in exactly the two scripts that call `mkdirSync`, so it
  cannot bite today — but a third script growing its own guard would go unwatched, and that is the same
  silence this row just closed.

- **WO-2.43 — the last three line-number pointers in `tools/README.md` are anchored to their target's
  own text.** The grade engine's `classId`/`termId` filters and `scoreCell()`'s `studentId` lookup are
  now found by a single-hit grep rather than by a number nine and ten lines off, and the file's
  self-reference to its own `check()`-count sentence is anchored to the pattern `wo-sweep.mjs` § 11
  already greps for — so that one is maintained by a standing check instead of by whoever notices.
  Each retired number survives as a dated note; nothing a reader wanted was deleted. The self-reference
  had drifted from a 47-line miss to 111 **in a single day**, by two unrelated work orders inserting
  prose above it — the argument for text anchors made by the file itself while the fix sat unstarted.
  The nine historical numbers beside them are still untouched, and still say in their own paragraph
  that they measure another tree.

  **The row's own helper note is what sent the dispatch at the wrong sentence.** The brief cited `:847`,
  taken from the work order's `grep -n "made almost none"` measurement — but that sentence is where the
  broken pointer *lands*, not what it should name. The implementer caught it, and the verifier settled
  it from `git show a942526` rather than from either agent's reading: the pointer was born at WO-3.21
  naming the `check()`-count sentence while it sat at `:783`. The row's table had been right the whole
  time. A number recorded as a *measurement* and then read as a *pointer* is this row's own thesis
  arriving one level up, inside the document that was booked to fix it.

  **And the obvious way to write a same-file anchor breaks the sweep.** No earlier row had needed one.
  Quoting § 11's pattern literally makes the anchor match § 11's own regex, the sweep sees the call-site
  count stated twice, and its two-hit arm goes red — which would have failed two Acceptance lines
  together. Measured on a scratchpad copy at verification rather than argued about. The anchor that
  landed is a transliteration (`[0-9]+` for `(\d+)`, `.` for each backtick), and since that spelling is
  now the only thing keeping the sweep green, the sentence carries the warning not to tidy it.

- **WO-2.41 — the scar behind the exit-3 rule now lives in the retro instead of in a file that asks to
  be deleted.** `plans/dispatch-retro.md` § Codex carries the 2026-08-14 WO-3.15 kill: a dispatch that
  wrote all seven of its files between 19:18 and 19:23, put its result file down at 19:23:50, then
  failed to exit, was SIGTERMed at the twenty-minute cap at 19:33, and reported `spawnSync codex
  ETIMEDOUT` — *"codex exec could not be run"* — and **exit 2, over 206 insertions still sitting in the
  working tree.** The mislabel cost nothing that day because WO-3.15 was a button and its seven files
  were finished work; the rows this cap actually excludes are the *mutate · run · revert* ones, where
  the same message means a deliberate mutation is in `src/` and the only reader has been told the tree
  is untouched. The entry states the codes as they stand — exit 3 for started-then-killed, exit 2
  re-scoped to never-started, 0 and 1 unmoved — so exit 3 is legible without opening another file.

  **The stale sentence was kept as history rather than corrected in place.** The 2026-08-06 paragraph
  saying *"exit 1 is a runner verdict, exit 2 is a harness bug"* sits above its own "Verified
  2026-08-06" line and is an account of what shipped that week; a dated narrative silently edited to
  describe today stops being either history or contract. It now carries a dated parenthetical naming
  the re-scope and pointing at the new entry, and the new entry points back.

  **And where the account lived for three days is the smaller second scar.** `.claude/dispatch/WO-3.15-status.md`
  was the only record of it, while its own third line instructed the reader to delete it once the result
  file existed — which it had, since 19:23:50 that afternoon. The dispatch folder is designed to be
  cleaned up and says so in its own files, so the account was one tidy-up away from the bin. The file is
  deleted, on that instruction, now that the entry exists; `git show c279498:.claude/dispatch/WO-3.15-status.md`
  is the whole of it and the only commit it ever appeared in, which is where WO-2.37's `:20-25` pointers
  still resolve.

- **WO-2.46 booked — three more readings in the same block sit behind waits that do not assert them.**
  WO-2.42's audit ran twice inside one dispatch and came back different: the first answer said no other
  *named helper* waits on a proxy, which was true and was not the question. The correction round found
  three **inline** readings, one of them the closest structural analogue in the file to the bug that row
  had just fixed. None has ever been seen red, and the row is booked on the mechanism rather than on a
  failure — with an acceptance that measures the difference (raise `announce()`'s defer to three seconds;
  the three checks must go red unfixed and green fixed) rather than asserting it.

- **WO-2.42 — a harness wait that reddened a correct app about one run in three now waits on the thing
  its checks read.** `verify-shell.mjs` went 824 · **823** · 824 across three runs on a tree whose
  `git diff --stat -- src/` was empty, and the failing check was the WO-2.30 hall-pass one. Nothing was
  wrong with the app. `waitForPassAlert()` exited on the `alerted` flag alone while all three of its
  callers assert the flag **and** the sentence the live region carries — so on the tick where the flag
  flipped it handed back whatever the announcement happened to be at that instant and never looked again.

  **The mechanism is a 30ms defer, and it is why this is a race rather than an ordering nobody can
  observe.** `paintPassElapsed()` marks the record synchronously; `announce()` in `src/live-region.js`
  defers its `textContent` write so that a repeated message reaches assistive tech as a *change*. Two
  writes, two tasks, and a poll between CDP round-trips can land in the gap — flag 1, live region still
  holding the sentinel written to prove nothing stale was read. The loop now exits when both are true of
  the **same pair of samples** and hands that pair to the caller; the pattern is one shared const passed
  in by each call site and tested by each check, so what the wait waits for and what the check asserts
  cannot drift apart. **The cap stays at 24 × 250ms and nothing sleeps** — a longer clock makes this
  rarer and leaves it in, which is `tools/README.md` trap 5, and trap 5 is this row's own subject. Trap 5
  now carries the second half of its rule: *wait on the condition the check asserts, and return what you
  tested.*

  **It was proved able to go red for the reason it exists**, by removing `archiveClass()`'s open-pass
  refusal — the WO-2.30 defect — and the print is the one that distinguishes a real failure from the
  flake it replaces: wrong room, `alerted = undefined`, sentinel announcement, against the flake's right
  room, `alerted = 1`. The new condition is strictly stronger than the old, so it can mask nothing the
  old one caught.

  **And the row turned up an older discrepancy it could not close, which is recorded rather than
  explained away.** `src/classes.js` was restored byte-identically here, md5 taken on both sides. The
  hash WO-2.30 recorded for the same file matches **no blob in that file's history** — the file has not
  moved since WO-2.30's own commit, and line endings do not account for it. The first draft of the
  close-out wrote that the file had "legitimately moved since"; it had not, and a wrong answer in the
  place where an open question belongs is worse than the question. **WO-2.30's proof-of-revert is
  unverifiable**, its entry is left exactly as written, and both documents now say so in as many words.

- **WO-2.40 — the two guards on the Codex dispatch plumbing can now prove they still work.** Both exist
  for things nobody sees on a good day: a work order refused before it starts because its checks cannot
  fit in the time, and a dispatch killed halfway saying so instead of claiming it never ran. Both had
  been proved exactly once, by hand, in a throwaway repo, **with the real file's timeout constants
  temporarily rewritten** — mutate · run · revert, on the one file whose own comment warns what an
  interrupted mutation costs — and the proof was thrown away with the scratch directory.
  `codex-invoke.mjs --self-check` makes it permanent: **17 cases in 2.3 seconds, no Codex process
  spawned, no constant edited, and nothing written anywhere near the app.** Every caller-side refusal is
  asserted on its exit code *and* on a phrase of its message, most of them also on a phrase that must be
  **absent**; a four-variable seam replaces the command and the cap, so the run returns before it ever
  looks up `codex` on `PATH`. The started-then-killed exit 3 is driven twice — a sleeping child killed at
  a seamed cap, and a 25 MB writer overrunning the 16 MB buffer — because one kill case cannot express
  the claim: a copy keyed on the error's *name* rather than on `signal` passes the timeout perfectly and
  still reports the overrun as never-started. That is the WO-3.15 scar's exact shape, and it is now a red
  line rather than an afternoon.

  **The check found a bug in itself, which is the only reason anyone knows about it.** Every write goes
  through one guard that refuses any path inside the repository — including the sandbox directory, since
  `mkdtemp` reads an environment variable this file does not control. The first cut of that guard
  compared paths case-sensitively: `import.meta.url` gives `c:\dev\planbook`, `mkdtempSync` answers
  `C:\dev\planbook\…`, one drive letter differs in case, and a guard whose entire job is refusing paths
  inside the repository waved a whole fixture into it. **It is silent when it works and silent when it
  does not** — no green run would ever have shown it. Found by pointing `TMP` into the tree and watching,
  fixed, and the guard is now shown firing rather than assumed. Fourteen mutants of the file — ten the
  implementer wrote, four more the verifier added — each go red on the case aimed at them and on nothing
  else, and the mutations live in a scratchpad copy so none ever entered `tools/`.

  **Two questions the row left open were answered in writing rather than in code, so no exit code moved.**
  An **externally** killed child is still reported as exit 1, because the state it would be recognised by
  is not producible here: measured twice, `taskkill /F` and a self-sent `SIGTERM` both give
  `status 1 · signal null · error undefined` on win32, byte-identical to codex exiting 1 and not separable
  by anything `spawnSync` reports. The residue is named at the branch, with instructions for whoever
  runs this on POSIX one day. And **the second finding turned out to be factually backwards** — the
  directory-creating call it worried about already ran below both refusals, so the work order's own
  Deliverable was wrong and now carries a note saying so; a finding inherited from another row's verifier
  had been booked without the file being re-read. **Who runs the check is on the record with its cost
  admitted:** the orchestrator at step 2b, before the probe — not the sweep, which promises text searches
  only, and not "by hand at the next change," which is the opt-in guard against rot that this whole
  thread exists to argue against. Two seconds against a twenty-minute dispatch, check the instrument then
  take the reading. The honest gap: if the Codex route is never taken, the check never runs.

- **WO-2.39 — five pointers into the verification harness are now anchored to the code's own words
  instead of to a line number.** Four sat in `tools/README.md`, off by up to 3,807 lines and inherited
  across three work orders; the fifth, in `verify-shell.mjs`'s own block comment, had never been right.
  A pointer that misses by three thousand lines does not read as stale, it reads as a pointer — the
  reader follows it into unrelated code and concludes they have misread the document. Each one now
  carries a single-hit grep (`else check(` is one hit in 22,000 lines) plus a dated note of the number
  it used to be, so nothing a reader wanted was deleted; what changed is the currency. The insertions
  this row made moved three of its own references by nine lines within the hour, which is the argument
  making itself.

  **The two unresolved ones came out opposite to the way the row predicted, and that is the useful
  half.** `:1869` was expected to point at something gone. It did not: it named the WO-1.15 block's
  banner, was correct the day it was typed, and had simply fallen 920 lines behind — confirmed against
  the dispatch record that wrote it. The genuinely unrecoverable one was the harness comment's
  `markKeys` read, and worse than the row knew: `:611` was wrong on the day it was typed under every
  reading, proved from the commit that wrote the sentence, and under the harness-relative reading it
  landed on `guardAnchor` — **the listener-slice read the sentence exists to contrast itself against**,
  inside a paragraph whose subject is that a mitigation cited for a case it does not cover is worse
  than none. The comment now names both things it contrasts and cites no number at all.

  **Whether to police this mechanically was asked and answered no**, with the reasoning written into
  `plans/verification-tooling.md` rather than left as a habit. A resolver can only assert that the
  named line exists, and every one of the five wrong pointers named a line that did — a green-looking
  wrong answer, which is `wo-sweep.mjs`'s own oldest failure shape. That is also what separates this
  from the cross-file count the sweep already asserts: a count cannot be satisfied by a plausible
  value, a line number can be satisfied by nothing else. And the non-vacuous version defeats itself —
  to check that a pointer lands, the document must state the text it expects there, at which point the
  number is redundant. A spot-check sized the rest of the debt honestly rather than by assumption:
  twelve further references, of which four land, six do not, and two say in their own sentence that
  they are historical. Two of the six are booked; the nine that are a record of what one tree measured
  are now marked as such, because a number that records a reading is not a pointer and should not be
  "fixed."

- **WO-2.38 — the anti-vacuity guard on the two ⌨ Keys checks was itself never run.** WO-2.36 took out
  six hardcoded floors and put nineteen anchors asserted by name in their place — the modal id, the key
  constant, the slice, the row regex having matched at all — each with a red line saying which anchor
  went missing. On a healthy tree, not one of those nineteen arms had ever fired. They were the same
  kind of dead code the floors had been: a guard that agrees with everything because nothing ever
  exercises it, sitting inside a green run and free to rot there. The fix is not another assertion but
  a seam. Each block's read is now a function taking the documents **as text** — `readScoresKeys(html,
  scoresSrc)` and `readMarkingKeys(html, shellSrc)`, text in and facts out, no file access anywhere in
  them — so the ordinary run can hand each arm a mutated copy in memory and watch it trip. All nineteen
  do. A correctly retired key, the edit WO-2.36 exists to permit, still trips none of them, checked
  both ways round at 9-against-7 and 8-against-7. And the arm count is asserted against the case count,
  so a twentieth arm cannot arrive unexercised the way the first nineteen did. **Nothing is ever written
  to `index.html` or `src/`** — the mutation lives and dies in a string, which is what lets this ride
  the everyday run instead of standing behind a flag. **805 → 808** call sites in the ledger, three of
  them driving twenty-two printed results; 824 checks in the full run, all passing.

  **Where a self-test lives is now a decision on the record rather than a habit**, in
  `plans/verification-tooling.md`, because the next work order in this thread is booked to copy
  whichever way this one went. It goes **in the file it tests** — never a sibling file, never behind an
  export — riding that file's ordinary run when it is cheap and side-effect-free, and standing behind a
  flag only when it must write, spawn or wait. That is why `wo-gate.mjs` keeps its `--self-check` flag
  and this does not: the gate plants files in a temp copy of `plans/`, which is a difference in subject,
  not in taste. The standing "do not write a second harness" rule survives intact — this adds no runner.

  **The proof that the checks go red was rebuilt from scratch during verification, and that is worth
  recording.** The line that matters here is not "the arms fire" but "deleting an arm or inverting a
  condition turns something red" — and the implementer had proved it on scratch probes it then deleted,
  leaving the claim standing on nothing an inspector could re-read. Four independent mutations, two per
  block, in a scratch copy with the repo tree never written to: deleting an arm gives two red lines
  including `NO ARM FIRED, and the guard therefore passed on emptiness`, and inverting a single
  comparison gives ten, led by the real check. The fixtures were then made to prove three doors closed,
  which nobody had asked for: a mutation needle matching nothing goes red instead of quietly proving
  nothing, an arm with no case written for it goes red, and a retirement fixture that removes nothing
  goes red. A test harness that cannot fail is the defect this whole thread is about, one level up.

- **WO-2.37 — routing now asks what it costs to *prove* a work order, not only what the work is.**
  A Codex dispatch is capped at twenty minutes end to end, and every question the routing rubric asked
  was about the work — is the spec complete, is there a precedent, is the acceptance mechanical. None
  of them asked how long proving it takes, so the cap quietly excluded every work order whose
  acceptance needs several full harness runs, and it did it invisibly: the constraint appeared, or
  failed to appear, depending on whether the person routing thought of it unprompted. It had already
  been done by hand three times in two days. `ROUTING.md` now asks for the multiplication — harness
  runtime × the runs the acceptance demands, against the cap — as a sixth condition in the Codex
  column, with the three routes it was invented for worked underneath it. **The budget can take Codex
  off the table; it never decides which Claude**, so a work order that is Claude's on its own merits
  stays at the higher tier.

  **The cap itself was examined and deliberately left at twenty minutes**, with the reasoning written
  where the next reader hits it. Raising it to fit today's slowest acceptance is the wrong shape of
  fix — four harness runs fit inside forty minutes and five do not, and the next slow acceptance is a
  bigger number again — and it is not even the binding constraint, since the orchestrator runs the
  script inside a ten-minute call. `codex-invoke.mjs --budget <minutes>` now refuses a dispatch that
  cannot fit *before* anything is spawned, prints its arithmetic either way, and says which route to
  take instead.

  **What the cap does to the working tree is the sharp end, and it now has its own exit code.** The
  timeout is a SIGTERM: nothing rolls the tree back, and the work orders this cap excludes are exactly
  the ones whose method is mutate · run · revert — so the run most likely to be killed is the one
  holding a deliberate mutation in `index.html` or `src/` at the moment it dies. That is not a failed
  check to re-run; it is a broken app with nobody watching. **The first draft of this work made it
  worse before it made it better**, and the verifier caught it: the new header claimed exit 2 meant
  the tree was untouched, while a killed dispatch also exited 2 — telling the one reader who could
  catch a half-applied mutation that there was nothing to look at. The mislabel had already bitten
  once, on 2026-08-14, when a dispatch wrote all seven of its files, was killed at the cap, and was
  reported as never having run over 206 insertions sitting in the tree. A kill is now **exit 3,
  "started, then killed"**, which says the one true thing: no verdict either way, go and read the diff.

- **WO-2.36 — retiring a keyboard shortcut correctly used to turn both ⌨ Keys checks red.** Each check
  floored itself against a vacuous pass with counts taken from the tree the day it was written — at
  least eight bound keys, at least seven legend rows. The floors were there for a real reason, since
  an empty list agrees with everything and a renamed modal id would otherwise compare two nothings and
  pass. But they also fired on the one edit that is entirely correct: take a key out of the binding
  *and* delete its legend row, leaving the two sides in perfect agreement, and the counts drop below
  the floor and the check objects to a tree that is right.

  **A floor that gets edited every time it fires is a floor nobody defends.** The next reader has
  already been taught it is a formality — and the vacuous pass it guards against is precisely the one
  that arrives looking like a formality. So the counts are gone rather than made cleverer: each block
  now asserts its **anchors** found by name — the modal id, the key constant, the slice, the row regex
  having matched at all — and a red line says which anchor went missing instead of quoting a number
  somebody is expected to move. Deriving the floor from the list it guards was the tempting fix and it
  is the vacuity arriving through the door of the repair.

  **Proved by mutation, both directions, on both blocks.** Retiring `D` on both sides at once now
  leaves the check green at 8 keys and 7 rows — the exact pair the old floor rejected. A renamed modal
  id and a requoted row class take both blocks red at zero legend rows, each naming its own anchor;
  renaming the key constant produces **one** failure in a run of 802 at counts unchanged from green,
  which is the case the old floor passed and the named anchor catches. Every mutation reverted and
  confirmed with `git diff` before the next.

- **WO-2.35 — a key bound any way but a literal comparison was invisible to both ⌨ Keys checks, and
  a comment said otherwise.** The two checks that keep each key card honest — the marking screen's
  and the score grid's — read the listener with a regex over `e.key === '…'` comparisons. A key bound
  through a `switch`, or through a list, or through anything else was simply not seen, so the card
  could lose a row or gain a binding and the check would go green over it. Nothing here changes what
  a teacher sees; the app is untouched.

  **The comment claiming a mitigation is the half worth recording.** WO-3.22's block said a
  comparison written any other way "is the honest limit of a static read and the reason the count
  below is asserted rather than assumed" — and the second half of that sentence was false.
  `bound.length >= 8` is a *floor*. A key bound through a `switch` does not lower it: the count stays
  where it was, every key the regex can still see is still on the legend, and the check passes over a
  card that has just lost a row. A floor catches a regex that stopped matching everything and cannot
  catch one that misses only the new thing. That sentence is withdrawn at the code, quoted so the next
  reader can see what was claimed, with which half was false written beside it — deleted rather than
  surrounded, because a false claim left standing next to its correction is still there to be read
  first.

  **The read is widened once and the rest is asserted absent.** It now also finds a key list declared
  `const NAME = ['…']` and membership-tested in the slice — the form `src/shell.js`'s listener already
  uses for `MARK_KEYS`, found by shape now instead of by that one name, so a *second* such list is
  visible. The forms it still cannot read turn one new check per block red, naming themselves:
  `switch`, `startsWith` and `.includes(` appear nowhere in `src/`, which is what makes refusing them
  cheap and reading them a guess. **`e.code` is refused by name and never read** — it is a different
  property with different values (`KeyP` where `e.key` is `P`, `Slash` where `?` is), so widening to
  it would demand a legend row for a key nobody presses, and `.code` is this app's attendance-mark
  field besides.

  **Both new checks were proved by mutation rather than argued for.** A key list the old regexes could
  not see took the marking check from 9 bound keys to 10 and named it; a `switch` inside
  `handleScoreKey()` left that same check reading its usual 10 and *passing*, and turned the new
  refusal check red instead. The pass on one line beside the fail on the next is the finding itself,
  on one screen. Both mutations reverted, and the existing regression set still bites in both
  directions on both blocks.

- **WO-3.24 — the ⌨ Keys legend is measured for spill now, and the first run found one.** Every row
  on the score grid's key card is measured at 390px and 1024px under a coarse pointer, with the panel
  opened through its own button rather than unhidden. `.scores-key` is `white-space: nowrap`, so a row
  wider than the panel pushes through the panel's own border instead of wrapping, and nothing in this
  repository had ever opened `#scoresKeys` to look. It was booked with **no defect known** — the owner
  had read that exact panel on the installed iPad two days earlier and nothing spilled. That is still
  true. At 390px, a width no iPad reaches, WO-3.16's `← →` row measured `470/304`.

  **So the row was reworded, twice.** It now reads *"across the row when the caret runs out"*, where
  it used to read *"across the row, once the caret runs out of number in that direction"*. The first
  attempt kept WO-3.16's asymmetry — *"→ end, ← start"* — measured fine and read badly: sitting one
  line under *"⇥ next assignment, across the row"*, a bare *"→ end"* reads as a destination, when the
  key clamps one step and only once the number is exhausted. The wording that shipped names no
  direction, which is silent about the asymmetry rather than wrong about it. **No teacher ever saw the
  spill** — no iPad is 390px wide — but nothing had ever pointed an instrument at that panel, and the
  row that shipped has three pixels of headroom at the narrowest width measured, which the harness now
  watches.

  **What the measurement cost to confirm on glass is the part worth keeping.** The installed app
  served a document from its previous cache while the About modal, reading `caches.keys()` live,
  correctly named the new one — the build line said v72 and the screen was v71, at the same time, for
  exactly one launch. Two readings went to the wrong string before a force-quit and cold relaunch
  produced the right one. WO-8.10 built that line to answer *how many caches are stored*, which it
  does; what it cannot answer is *which one the open window was built from*. Booked as WO-8.11.

- **WO-1.21 — the tracker had no word for work that is not coming, so it counted it forever.**
  `wo-gate.mjs` knew four statuses and none of them meant *this is not happening*. Two work orders
  were in that state and both sat in `⬜ NOT STARTED`, the one status actively false about them:
  WO-3.13 (paste a column of scores) was struck on 2026-08-15 because scores arrive on paper, and
  WO-2.7 (the Roll Call! importer) was deferred on 2026-08-09 because no live data is coming across.
  Both had been pulled from the running order and from every dependency line, so nothing was blocked
  — the residue was arithmetic, which is why nobody caught it. Phase 3 could never read 23/23, the
  roadmap's Phase 2 row could never read 16/16, and the 15/16 sitting in that dashboard was a gap
  nobody was working on. **A completion percentage with a floor below 100% teaches everyone to stop
  reading it.**

  **Two statuses rather than one, because the difference is the only thing anybody wants from
  either later.** `🚫 STRUCK` is a *whether* — do not build it, and the roadmap box it closes stops
  being a promise. `⏳ DEFERRED` is a *when* — not now, the box stands, and it comes back the first
  time somebody wants the thing. Collapsing them would have been simpler and would have destroyed a
  distinction both work orders were careful to draw in their own notes.

  **The count drops and the file says what dropped out.** A box belonging to one of them keeps its
  place wearing its glyph straight after the checkbox, and both dashboards carry a "Not coming"
  column naming where each went — a number that rises because something was hidden is worse than
  the number it replaced. `--audit` now holds every marker against the work order behind it in both
  directions, so a box cannot quietly leave the count and a status cannot quietly stop matching its
  box. Neither status can be `--start`-ed, `--tick`-ed or `--release`-d, and neither will ever
  satisfy a dependency: the gate says so in those words rather than reporting a wait that can never
  end. Both are hand edits, because both are the owner's decision.

  **Three smaller pieces of the same defect, folded in.** `README.md` § The files claimed
  `phase-1-shell-store-roster.md` held `WO-1.1 … WO-1.19` when it held WO-1.21 — fixed as a table
  and now checked by `--audit`, since the next phase to gain a work order breaks it again otherwise.
  `CLAUDE.md` said `verify-shell.mjs` "cannot run in a sandboxed agent" while `AGENTS.md` said
  "usually cannot"; both dispatches on 2026-08-16 ran it to completion, so the flat *cannot* was
  wrong in the direction that teaches a reader to disbelieve a true report. **The rule underneath is
  untouched: a dispatch's green harness still closes no box.** And WO-2.32's open 👤 line was sending
  a tester to `planbook-shell-v69`, a build `sw.js` left behind at WO-3.23 — repointed, and worded to
  name the shell `sw.js` currently names so the next `CACHE` bump dates the note instead of breaking
  the instruction. A version inside a *ticked* 👤 line is the opposite case and none were touched:
  there it is a record of what was tested, and rewriting one falsifies a result.

- **WO-1.20 — the retired phase-branch rule was written in six files, not two. It is gone from all
  of them.** WO-1.19 made the call and rewrote the two documents it knew about; the convention
  turned out to be spelled out in `plans/ROADMAP.md` § Cross-cutting rules, in the `TESTING.md`
  gate — in both of its copies — in a Cloudflare note in `phase-8-packaging.md`, and in a `Branch:`
  header at the top of all eight phase files. A rule that half the repository still states is not
  retired; it is ambiguous, which is worse than either answer.

  **The `TESTING.md` gate now names something that can happen.** It said "run this before merging
  any phase branch," an event that no longer occurs. The obvious replacement — "before every
  deploy" — was drafted and thrown out: with `main` as the Pages production branch every push
  deploys, so that rule would demand the full sheet several times a week and nobody would run it,
  which is precisely the decay this pair of work orders exists to end. It now names the two
  cadences both documents already describe between them: a work order's own lines when it lands,
  the whole sheet before a ship.

  **One sentence had inverted rather than gone stale.** The Cloudflare note in
  `phase-8-packaging.md` read "nothing deploys while the work is sitting on a phase branch" — a
  reassurance. With `main` as the production branch the true sentence is a warning, and it now says
  so: every push to `main` is a production deploy, and there is no branch to stage on.

  **The eight `Branch:` headers were removed rather than rewritten, once.** No single tense fitted
  them — Phases 1–3 named branches that existed and were deleted, Phases 4–8 named branches never
  cut, so for five of them there is no past tense to move to and "work landed on `phase/5-outreach`"
  would be a new false sentence. And the answer is now identical for every phase: writing it eight
  times would guarantee a third round of this the day Ship 3 settles branching. The reasoning lives
  in `plans/work-orders/README.md` § How to use one, step 3, and nowhere else.

  Nothing about the 2026-08-15 decision was reopened, and no historical note describing work that
  did land on a phase branch was touched — the retirement notes, WO-1.1's ticked checks, and this
  changelog's own account all stand as written.

- **WO-2.32 — the overdue-pass alert no longer makes a sound, on any device. The colour still
  changes.** Four testing sittings on the teaching iPad across three days could not make the tone
  sound reliably: it survived being rebuilt around a single held audio context (WO-2.29), it
  survived a recovery path for interruptions that never background the app (WO-2.31), and it still
  failed its acceptance line — silent at both thresholds after a phone call, with the card tinting
  correctly the whole time. Late in the last sitting the behaviour turned erratic in a way nothing
  has yet explained. So the tone is switched off by default rather than left as a channel a teacher
  might come to rely on and be let down by. **Nothing else about the alert moved**: the card still
  tints at five and ten minutes, the screen reader still says how long the student has been gone,
  and the level is still recorded on the pass. The speaker button in the header still turns the
  sound on for one device, so this is a withdrawal rather than a removal — the machinery is intact
  and one tap away, and the diagnosis is still open. What the sittings *did* settle is that the
  design is not the problem: two new probes proved that a context created inside a tap and held
  stays audible on that iPad minutes later, which is exactly what the app does.

  *(**Confirmed on the teaching iPad 2026-08-16, on `planbook-shell-v71`**, which closes the last
  line of this work order. A pass crossing both thresholds tinted at five and ten minutes and made
  no sound; the header speaker read OFF on a device that had never touched it, read ON after one
  tap, and stayed ON across a relaunch. The check waited a day on a pointer, not on the app — it
  had been aimed at a shell version nobody could still be running until WO-1.21 repointed it.)*

- **One date formatter instead of five, and no two functions named `shortDate` that answer
  differently.** (WO-3.20) The duplication was the boring half. The trap was the name: `src/attendance.js`
  **exported** a `shortDate` producing `9/4`, while three other files defined their own producing
  `Sep 4` and a fifth produced `Thu, Sep 4`. Any future gradebook screen reaching for a date
  formatter would find the export first, in good faith, and render `9/4` in a column beside one
  saying `Sep 4` — and nothing in the harness or the sweep would fail, because both are correct
  dates. `src/attendance-report.js` already argues this case for the printed page: *a printout that
  has left the building and disagrees with the screen* is the failure. The same argument applied one
  file over and had not been applied.

  The `Mon D` formatter now lives once in `src/date-text.js` — a leaf that imports nothing and reads
  no clock, so every screen can wear it without a load-time cycle in a suite with no bundler. The
  other two formats were good for their own reasons and survive under names that say what they
  produce: `weekdayShortDate()` and `numericDate()`.

  **No date on any screen changed**, which is the acceptance criterion rather than a caveat: proved
  against 1,118 inputs — every day of 2025–2027 plus empty, malformed, `null`, `{}`, `NaN` — across
  all five old implementations and the three new ones, and by a before-and-after run of the whole
  harness diffed line for line.

  What an unreadable date produces is now decided once, at the definition rather than implied by
  three call sites: the shared formatter returns `''` and the caller chooses what that looks like on
  its own screen — `—` on the assignment list, the raw value on the past-due prompt so a half-typed
  date stays findable, no due line at all on the score grid. The two renamed formatters still echo
  their input when they cannot read it, left standing deliberately: changing that would change a
  screen, which this work order forbids.

- **Phase branches are retired. There is one branch, `main`.** The convention was dead for the whole
  August sprint and still written down in two files every session reads.
  `phase/1-shell-store-roster`, `phase/2-attendance` and `phase/3-gradebook` sat 138, 101 and 50
  commits behind `main` with **zero** commits of their own — strictly behind, nothing to merge,
  nothing at risk. The rule had already been rewritten twice to describe its own decay rather than
  end it.

  The owner's call was to retire rather than revive (WO-1.19). The deciding argument is one the work
  order did not contain: the eighteen commits before the retirement interleave Phases 1, 2, 3 and 8.
  **A dispatch stream that hops phases between consecutive work orders cannot sit on one phase
  branch** without constant switching and merging back, for isolation nothing has needed since
  Ship 1.

  What is lost is the per-phase history view, and it had already stopped being one — the branches
  were fast-forwards, so `git log phase/2-attendance` was never Phase 2's story but `main`'s history
  truncated at Aug 8. The phase files and this changelog answer the same question better. All three
  survive on `origin`, untouched.

  **This does not settle branching.** When Ship 3 opens, development should be deliberate about
  happening on branches rather than straight on `main` — what shape that takes is a decision for
  then, deliberately not written down in advance.

- **Hall-pass overdue alerts are computed from the year document rather than from the banner's cards,
  so leaving the registry no longer delays them.** One guard, in the code that ticks the pass clock
  once a second, had been written for the empty-banner case and was switching off the alert as well
  as the on-screen figure. The practical effect: a student who has been out twenty minutes is
  announced while you are entering scores, and an iPad that iOS suspended mid-period alerts on the
  way back in rather than waiting for you to return to the attendance screen. The delay this removes
  had no upper bound — it lasted as long as you stayed off that one screen.

  **What it does not do, stated because the distinction is easy to lose.** This fixes who the alert
  is *computed* for, not who can *perceive* it. The announcement goes to a region that is deliberately
  invisible, so away from the registry a sighted teacher is still told nothing. Restoring the sound
  that Roll Call! has always had is the next work order, not this one.

  **A second bug was found on the way and deliberately not fixed here.** Archiving a class while a
  student is out on a pass silently re-points the alert at a different class's passes — the student
  in the archived room is simply never alerted on again. It has its own cause, in how the app
  resolves which class is open, and no check in the project can currently reach it. It is booked
  rather than folded in, because a fix smuggled into an unrelated work order is a fix nobody reviews.

- **Nothing you can see, and one thing you can now trust.** Four comments in the hall-pass code were
  saying things the code beside them did not do, and two checks in the harness were passing over
  behaviour that could have been deleted without turning them red. Both are fixed. The one that
  matters is a new standing check: `src/shell.js` keeps a list of every hook in the app, that list
  had been quietly seven rows short across two work orders, and a missing one now turns the sweep red
  instead of waiting for somebody to notice.

  **The work order got its own diagnosis wrong, and that is the part worth recording.** WO-2.27 was
  booked to pay comment debt and opened by asserting that the pass clock keeps ticking pointlessly
  after you leave the attendance screen. It does keep ticking — the ticks are not pointless. They are
  what fires the overdue alert when a student has been gone twenty minutes, and stopping them, which
  is what the work order asked for in as many words, would have silenced that alert on every screen
  but one. The implementer declined and wrote the argument down; the verifier failed the line anyway,
  on the grounds that reading the code right is not the same as delivering what was asked. Both were
  right, and what they had actually found was a decision nobody had taken.

  So the line was re-cut to what the work really delivered, and the question — *how far should the
  overdue alert follow you off the registry?* — went to a work order of its own. Asking it turned up
  two things nobody had noticed, and they are not the same kind of thing.

  **One is a plain bug, and it is booked as WO-2.28.** Switch class while you are anywhere but the
  attendance screen and the overdue alert goes quiet for *both* classes until you go back to it. One
  guard, written for an empty banner, was stopping the alert as well as the clock face.

  **The other turned out to be a missing half of the feature, and it is booked as WO-2.29.** Off the
  attendance screen the alert only ever reaches a screen reader: the card that changes colour is on a
  banner you are not looking at, and the spoken sentence goes to a region that is invisible by
  design. Roll Call! is where this alert was lifted from, and over there the thing that gets your
  attention is **a sound** — the spoken sentence sits beside it as the version for a teacher who
  cannot hear it. Planbook took the second half and left the first, and then a comment was written
  claiming the second half was the whole alert. The sound is being brought across, with an off switch
  for test days. Neither of these is a regression; both have been true since the alert shipped.

- **The briefing layer is true again, and now inside the maintenance protocol.** `CLAUDE.md` told
  every session and every dispatched agent that this project was *"pre-code… no app code exists yet"*
  and that git was *"not yet initialized"* — through 133 commits, 25.5k lines of app, a live
  deployment, and roughly fifty dispatches. Its Commands table read *"No code yet, so nothing to build
  or test"* while ten scripts sat in `tools/`, including the two an implementer reaches for first.
  `AGENTS.md` was accurate the whole time and opens by pointing at `CLAUDE.md` as "the real briefing,"
  so every Codex run was routed by a current document into a stale one.

  **Nothing caught it, and that is the part worth recording.** The roadmap boxes, the dashboard, the
  work-order status lines and this file all stayed accurate to the commit across those nine days, and
  `wo-gate.mjs --audit` checks three of the four against each other on every run. `CLAUDE.md` was
  simply not a member of any set anything iterated over. **A protocol that lists its artifacts by name
  silently exempts every artifact added after it was written** — which is now `ROADMAP.md`'s
  maintenance **step 5**: if the work changed what a cold reader needs to know, `CLAUDE.md` and
  `AGENTS.md` move in the same sitting, both or neither.

  **What the file says now.** Ship 1 delivered and Ship 2 in flight, the deploy origin, a real
  Commands table, and a short pointer section naming the orchestrator → implementer → verifier
  pipeline without restating its rules. No progress count is written into it at all — the file now
  says to take those from the dashboard, because a number kept in two places is a number that rots in
  one. The phase-branch convention is restated as standing, with its August drift recorded rather than
  quietly ratified: WO-3.9 and the eight commits before it landed straight on `main`.

  **Two operating rules reached `AGENTS.md`** that had never been written down anywhere: a sandboxed
  agent that cannot start `verify-shell.mjs` reports *"could not run"* as an environment, not a
  result — a pass is never inferred from a harness that did not execute — and no agent ever ticks a
  👤 line. The five-document briefing layer this exposes (~1,400 lines across `CLAUDE.md`,
  `AGENTS.md`, the three agent definitions, and two `plans/` files, split under cost pressure and
  never designed) is written up in `plans/dispatch-retro.md` as a question for the Ship 2 pipeline
  audit, not answered here.

- **WO-3.14 — grade percentages now read to two decimal places.** The screen and the school's SIS
  disagreed in precision — the SIS carries two decimals and this app showed one — so every grade
  re-keyed into it went through a rounding step done in the teacher's head, at every row of a class
  of twenty-five. That is the one place a transcription error costs a student a grade, and it is
  silent, because converting a number looks exactly like reading one. The re-keying tax is the tax
  this app cannot remove (the SIS has no import), so the one thing it can do is make the number on
  the screen the number that goes in the box.

  **Rounded, not truncated.** A grade of 86.7272… reads `86.73`, not `86.72`. One function formats
  every percentage, so the grade column, the class average and the summary moved together or not at
  all — a grid at two decimals beside a summary at one would be worse than the mismatch this fixes.

  **Two things deliberately did not move.** The attendance percentage still reads as it did: it is
  not re-keyed into anything, so precision there buys nothing and costs a digit of glanceability.
  And `Weights total 100%` stays whole beside a `87.00%` average, which looks like mixed precision
  and is not the same kind of number — a weight is typed by the teacher, never transcribed out.

  **Letter grades are untouched**, and still computed from the unrounded percentage. A boundary of
  89.5 is decided by the real value, not by what the screen happens to display, which is the rule
  WO-3.2 set and this change was careful to leave standing.

### Added

- **WO-2.26 — the hall passes are on the student's page now.** Open a student from the score grid — or
  from *Grades for …* on their attendance — and the trips they took **this term** sit on the page
  beside the grade and the attendance: the day, the time out, the time back, the minutes, and whatever
  was typed on the pass. It prints with the sheet. The attendance history dialog still says how many
  trips and how many minutes while you are marking attendance, and that number is the same number,
  because it is the same count over the same term. Presentation mode takes both of them off the screen.

  **Two decisions worth knowing.** The count is **term-scoped on both surfaces**, which the class-wide
  **🚪 Passes** dialog is not — that one stays the year-wide view it has always been, and the date
  window telling them apart lives in `src/passes.js` alone rather than in either screen, so three
  callers ask one question. And the breakdown has **one home**: the first cut of this work order put a
  🚪 Every trip door on the attendance history dialog, one screen upstream of where a teacher actually
  talks about a student. The door was deleted and the trips became a card on the page itself, which is
  where Roll Call! has always carried them.

- **WO-2.9 — a hall pass says how long, and the record says how often.** The pass card now carries the
  elapsed time, counted from the moment the student left rather than by a timer running — so it is
  still right after the iPad has spent ten minutes in a bag. The card turns amber at five minutes and
  red at ten, and says so once each rather than once a second. And **🚪 Passes** in the registry
  toolbar opens the record: who has been out of this room, how often and for how long, and one tap
  further in, one student's own trips with their times, their minutes and any note typed on the card.
  Names on that screen disappear in presentation mode — the first surface in the app where what the
  switch hides is a **name** rather than a support field.

  **Two decisions worth knowing.** Whether an alert has fired is a field on the pass itself
  (`alerted: 1|2`) rather than a variable in a module — the same inversion WO-2.8 made about the pass —
  so "fires once" survives a repaint, a reload and a force-quit, and a trip that crossed both
  thresholds while the app was shut announces once at the level it actually reached rather than twice
  on the way up. And the history is its own file, `src/pass-history.js`, rather than a section of the
  attendance report: that module's header promises it never imports `src/supports.js`, and this surface
  has to ask about presentation mode. Two files, two promises, both true — **at the cost of two dialogs
  where Roll Call! gives one page.** The owner found that the same afternoon, asking where the record
  of a hall pass was; WO-2.26 is booked to join them without either file breaking its promise.

- **WO-3.19 — the score grid says *which* columns are past due, in one colour.** A column head whose
  work the past-due prompt is asking about prints its due date in `#8a6d1a` instead of `#a0aab8` — the
  same amber the assignment list's dates have always worn for the same fact, and the same the banner is
  written in. The banner says *"6 blanks are past due"*; the tint says which columns, without opening
  the review. It writes nothing and marks nobody, and it goes as soon as the blanks are filled or marked.

  **The comments were the deliverable; the pixel was the smaller half.** Nineteen comment sites across
  eight files named WO-3.6 as the owner of every rule about a past due date on the score grid, and
  WO-3.6 closed ✅ DONE without the tint — correctly, since it was never in its Deliverables. That left
  prose pointing the next reader at a *closed* work order for work nobody was going to do, on the two
  files (`src/scores.css`, `src/scores.js`) that WO-3.13, WO-3.15 and WO-3.16 each open on their way in.
  `src/scores.css` carried a paragraph explaining why the rule was *absent*; it now explains what the
  rule is, with the old paragraph preserved verbatim under a dated heading rather than deleted. Six
  comments were rewritten, four gained a clause, nine were left exactly as they stood — because WO-3.6
  really does own the prompt, and a blanket rewrite would have destroyed true provenance, which is this
  work order's own failure pointed the other way.

  **One reader of the clock, and the check that proves it.** `src/scores.js` still contains no
  comparison against a date and imports no `todayISO()`. `columnHead()` asks `src/past-due.js`'s new
  `pastDueAsksAbout()`, a read of the same `previewed` set the sentence and the review are drawn from a
  few lines earlier in the same render — so the amber heads and the sentence *cannot* name different
  work, by construction rather than by two comparisons happening to agree. Mutation-tested: a build
  whose tint answers its own `due < today` off the document reddens exactly one check, and it is the
  one that matters — the heads stay amber after **Mark them missing**. The first three acceptance lines
  stay green under that mutation, which is why the fourth exists.

- **WO-3.21 — the harness now proves the accommodation prompt counts students, not rows.** WO-3.8's
  prompt says *"3 students have extended time"*, and `groupsFor()` keeps that true by deduping on
  student id. Nothing tested that it did: the WO-3.8 fixture never gave one student two rows of the
  same kind, so **the `seen` Set could be deleted outright and all 710 checks stayed green** —
  measured at that work order's own verification rather than assumed. `wo38-s1` Ashdown now carries a
  second real `extended-time` row scoped `['unit tests']` beside the original scoped `['tests']`,
  both matching **Tests** through the same lean-toward-showing match rule the prompt already relies
  on, so a row being ignored as unreal is not what the check is measuring.

  **Five red, and which five is the whole point.** With the dedupe gone the run reads `710 checks ·
  705 passed · 5 failed`, exit 1: the sentence becomes *"4 students have extended time"*, the reveal
  puts six chips on screen with Ashdown named twice, and both readings fail again on the round trip
  back from Homework and on each edge of the presentation-mode flip. Nothing in attendance,
  categories or backup moved. **Nothing reddening would have meant the fixture proves nothing;
  everything reddening would have meant it is coupled to something it should not be.** The failure
  text for each of the five is tabulated in `tools/README.md` § WO-3.21.

  **No check was added, and that is the result rather than a shortfall.** The work order asked for a
  new one only if the existing checks did not already carry the case, and the mutation showed they
  did — so `verify-shell.mjs` still holds 713 call sites and still executes 710 of them, and the
  count in `tools/README.md:783` that `wo-sweep.mjs` greps for correctly did not move. The single
  edit is the fixture row. `src/accommodation-prompt.js` was reverted and confirmed byte-identical to
  `HEAD` by hash, twice — once by the implementer and once independently.

- **WO-3.8 — accommodations announce themselves where the work is written down.** Create an
  assignment and, if anyone on that roster has an accommodation that applies to the category you
  picked, the editor says so: *"3 students have extended time, 2 need a separate setting."* Beside it,
  **Show which students** — and nothing else. Change the category to one nothing applies to and the box
  goes; change it back and the sentence returns.

  **It exists because a list nobody opens protects nobody.** A teacher is legally obligated to
  implement an accommodation, and a roster field you have to remember to open is a field you open in
  September and not in March. So the prompt goes where the decision is actually made — in the dialog
  where a test is written down, at the moment its category is chosen — and it says *how many*, not
  *who*, until you ask.

  **Counts are the default and names are a deliberate tap, and the names do not stay.** They re-hide on
  every repaint: a category change, a re-opened dialog, a presentation-mode flip. A panel that sprang
  back open by itself would be putting a student's file on screen without the tap the rule asks for.
  The box also says where the counts came from — *"They apply to work in 'Tests', which is where this
  assignment counts"* — because a count with no scope on it is a count you have to guess at, and it
  states in the same breath that this is on screen only: never printed, never exported, never put in a
  draft.

  **In presentation mode there is nothing at all — not even the count.** No greyed-out version, no
  collapsed box with a number in it, nothing that only looks absent. *"3 students have extended time"*
  on a projected screen, in a room of thirty, beside a roster on the wall, narrows to individuals. So
  the box is gone from the page rather than hidden on it, and the reveal cannot be reached even by
  someone who goes looking for it — the guard is in the code that writes the names, not in the absence
  of a button. Deliberately there is **no placeholder** where the box was: any "something is hidden
  here" sentence announces that this class has accommodations on it, which is the disclosure being
  prevented.

  **The match leans toward showing, on purpose.** What an accommodation applies to and what a category
  is called are both prose you typed, months apart — so `tests` covers `Unit Tests`, `unit tests`
  covers `Tests`, and case, spacing and plurals do not matter. Under-firing is the failure that counts:
  a prompt that does not appear is a legal obligation not surfaced, and it is invisible. A prompt that
  appears when it needn't is one extra line in a dialog.

  **It counts students, not rows.** Two extended-time notes on one student is one student who needs
  extended time. A number larger than the room is the kind of number that makes you stop believing the
  prompt.

  **Checked on the hardware on 2026-08-13.** "Show which students" reads as a disclosure rather than a
  "more" link and is not caught while reaching for the buttons below it; the box reads as a fact about
  students rather than as a warning, wearing the roster's own subdued support card rather than the
  past-due amber twenty lines up the same stylesheet; turning presentation mode on with the editor open
  reads as the box having gone rather than as the assignment having lost something; and the screen
  comes up offline from the precache.

  **What is not here.** An accommodation with an attendance clause — *"call home on the third
  absence"* — does not surface anywhere yet. It waits on Phase 4, and for a narrower reason than it
  first looked: attendance marking and its counts have shipped, so the behaviour log was never the
  blocker. What is missing is the clause itself. There is no field to hold it, and guessing at one out
  of the free-text behaviour plan would be this app inventing a teacher's intent about a child.

- **WO-3.6 — the past-due prompt.** Open a class's scores or its assignment list and, if work whose
  due date has gone by still has blank cells, a banner asks: *"6 blanks are past due — mark them
  missing?"* **Review the 6** lists exactly which cells it means, student by student. **Mark them
  missing** writes them all at once. **Not now** writes nothing and stops the prompt asking about that
  work on this device.

  **It is a prompt and it is never arithmetic.** An earlier draft of this app computed `missing` from
  the due date — blank plus past-due equalled zero — which meant a teacher who hadn't finished grading
  was failing half the class by Sunday. No grade in Planbook has ever changed because a date rolled
  over, and none does now: nothing is written until you tap the button that says in words what it will
  do. Work due *today* has not gone by, and work with no due date can never be past due.

  **What the prompt will not touch is the safety of the feature.** A cell it offers to fill is one
  carrying *nothing at all*. A cell you marked `excused` is a decision, and sweeping it into `missing`
  would turn that decision into a zero — the most expensive mistake this feature could make. A `late`
  with no score yet records that the work *arrived*; marking it missing would record that it never did.
  Both are left alone. So this count and the grid's own "N blanks" summary can legitimately differ on
  screen at once — they answer two different questions, and this one is allowed to be the smaller.

  **A dismissal is a preference, not part of your year.** It lives beside the other UI settings as an
  assignment id and nothing else — no name, no date, no student, no score. The year document was the
  other candidate and is the wrong home: it syncs and is restored from backup, so a restore would
  resurrect or destroy dismissals along with the grades, making a nudge part of the record of a school
  year. The accepted cost, stated rather than hidden: **dismiss on the laptop and the iPad still asks
  once.** For a prompt whose whole job is to ask, that is the right way round — accepting on either
  device writes the same cells.

  **It is a banner, not a dialog, and that was the decision most likely to go wrong.** A dialog on
  arrival would put a focus trap between you and the first cell of the column you came to type, and
  would break WO-3.5's shipped guarantee that `Esc` mid-column closes nothing. So it is the same inline
  notice the no-grade banner beside it is, in the overdue tint's own amber, with the review expanding
  inline underneath. Checked on the hardware on 2026-08-13: the three controls are separately tappable,
  **"Mark them missing" is not caught while reaching for "Not now"**, the banner reads as an offer
  rather than an error above a grid, and the screen comes up offline from the precache.

  **What the desk check could not have caught on its own.** Three of the four acceptance criteria are
  satisfied perfectly by a build that draws no prompt at all, so every "nothing moved" reading is taken
  beside an accept that proves the screen *can* move — one row from 68.00% to 50.00% on the same cells
  the checks above assert are still. Two deliberate breakages confirmed the set is the part under test:
  reusing the score grid's own idea of "ungraded" turns the excused cell into a zero and goes 8 red,
  and counting today as past due goes 9 red.

- **WO-3.9 — grade sheets you can print and re-key from.** A class's whole term on one page.
  **🖨 Grade sheet** on the Scores screen opens the sheet in the order the SIS is typed in: students
  down the page by last name as `Last, First`, assignments across by due date, each column carrying
  its due date and what it is out of, and the grade and letter at the right. The same sheet downloads
  as a CSV in the same order. Your marks print as your marks — a late score keeps its number *and* its
  `L`, missing is `M`, excused is `Ex` — and an ungraded cell prints as nothing, because a blank is
  not a zero. **Nothing from a student's support details is on either one, in either mode.**

  **The order is the whole value of this, and it was answered rather than guessed.** The SIS has no
  import, so every grade in it is typed by hand off a sheet of paper, five classes at a time. A
  student-major grid was chosen against a drawn mock-up of the alternative — one section per
  assignment with the roster repeated inside each — which reads straight down while typing but never
  puts a student's whole term in one place and costs several times the paper. Confirmed against a real
  re-key on 2026-08-12: the order matches.

  **Nothing here computes a grade.** Every percentage and letter comes from the one grade engine, and
  what a cell holds is asked of the score grid the sheet is printed from — two implementations of one
  arithmetic is exactly how a sheet comes to disagree with the screen it came off. The printed page
  and the CSV take every cell string from the same function, so *"the printout and the file must not
  disagree"* is a fact rather than a promise.

  **Fixed before it left the desk: the second print came out as the whole app.** The Print button
  worked exactly once per sitting. Chrome refuses a repeated `window.print()` with *"This website has
  been blocked from automatically printing"* — and a refused `print()` does not block, so the 500ms
  timer that cleared the print gate had run by the time you pressed Allow, and the print that finally
  happened was ungated. Turning the preview from portrait to landscape did the same thing by the other
  road: the preview re-generates from the live page, also after the timer. One mistake, not two — the
  gate was *set* when the app asked to print and *read* when the browser actually printed, and the gap
  between those is however long you look at a preview. **It is now answered at the moment the browser
  serialises the page**, by asking whether the grade sheet is what is on screen, which is
  self-correcting rather than balanced: a print you block outright leaves the gate on, costing nothing
  because only `@media print` reads it, and the next print of anything clears it.

  **The check that was watching this went green through the whole bug.** It asserted the gate was off
  again 700ms after the tap — measuring the release timer rather than what comes out of the printer,
  and the timer *was* the bug. It is gone, replaced by four that fail on the build that shipped, plus
  a fifth that settles what the timer never could: one tap calls `window.print()` exactly once, so the
  message Chrome still shows on a second tap is the browser's own repeat-print policy and not a
  handler firing twice. That one is left alone — nothing on the page can suppress it.

  ⚠️ **The same timer is still in the attendance record and the per-student detail sheet**, lifted
  there first and copied here from them, so both of those print surfaces still have this bug. Left for
  a decision of its own rather than folded in here.

- **WO-8.8 — a check that reads the deployment instead of the repository.** `tools/verify-deploy.mjs`
  makes one pass of HTTP requests against the live origin and reports what came back: status,
  `Cache-Control` and the redirect chain for the shell and the service worker, every path in the
  deployed `sw.js`'s precache list resolved without following a redirect, and the deployed `CACHE`
  string compared against the working tree's so *"I forgot to push"* stops looking like *"the fix
  didn't work"*. Run it by hand after a deploy, and after any change to `_headers`, the `SHELL` list,
  or the Cloudflare zone's caching settings.

  **It exists because the first deployment shipped two faults and every check in this repository was
  green through both of them** — 628 of 628 before, 628 of 628 after, the same number both times.
  One fault was the host's routing and one was a setting in a dashboard; neither is a fact that
  exists in these files, so nothing that reads these files could have found either. What found them
  was a single request against the live origin, typed by hand during a support conversation. This is
  that request, written down.

  **It reads the deployed `sw.js`, never the local one**, which is the whole point: sourcing both
  sides from the working tree would compare the repository with itself and pass forever. It follows
  no redirects, because a followed 308 is indistinguishable from a 200 and that is exactly how
  WO-1.14 stayed invisible. And it does not retry — a flaky result is information, and a retry that
  smooths it over turns this into the confident pass over nothing that is worse than no check.

  **An origin it cannot reach reports as unreachable, not as a failure.** This is the first check
  here that needs a network, so it is useless on a plane and will misbehave on bad hotel wifi; a
  network error dressed up as a failed assertion would be worse than having no check at all. It has
  its own exit code for that case, distinct from a red check, including when the connection dies
  partway through — *"nothing was asserted after 7 check(s)."*

  **Each check was proved against the defect it is named for**, on throwaway origins built to fail:
  the zone rewriting `Cache-Control` on `/sw.js`, a shell path answering with a redirect, and a
  precache entry that exists only on the wire — the last of which a repository-reading tool cannot
  fail by construction. **It gates nothing**: no hook, no CI, referenced by no other script, and the
  app ships without it.

- **WO-8.7 — Planbook has an address: `planbook.hwgteach.com`.** The app is on the internet, over
  HTTPS, installing to a home screen. The distribution story is one sentence and no store is in it:
  *a teacher hears about Planbook from another teacher, types the URL, and taps Add to Home Screen —
  no store, no download, no account, and nothing to sign into before she marks her first class.*

  **That sentence ends at the home screen on purpose.** iOS evicts a non-installed site's storage
  after about a week of non-use, and installed PWAs are exempt — so *Add to Home Screen* is not the
  polish at the end of the distribution story, it is the step that makes the app safe to keep a term
  of grades in. A version of the sentence that stops at "types the URL" is describing a way to lose
  them.

  **Its own subdomain, not the apex, and that choice is about storage rather than tidiness.**
  IndexedDB and service worker scope are per-origin. Sharing an origin with anything else on
  `hwgteach.com` would mean sharing a storage namespace with it, and this app keeps a year of grades
  in there.

  **Cloudflare Pages, chosen on a property rather than on price.** With no `functions/` directory
  there is nowhere for server-side code to run, so "no vendor server ever touches student data" is a
  checked fact about the deployment instead of a promise about our future behaviour. Confirmed in the
  build log and the dashboard, not assumed. `_headers` pins the shell and the service worker to
  `no-cache` so a deploy actually reaches a teacher who already has the app.

  **`hwgteach.com` is verified with Google**, which is what unblocks Drive sync reaching a second
  device. Nothing about sync ships yet, and the app works fully signed-out as it always has.

### Fixed

- **WO-2.25 — the second print of a sitting came out wrong, and dismissing the browser's warning
  made the app unusable.** Printing the attendance record or a student's grade detail twice without
  leaving the screen, or turning a preview to landscape, could put **the whole app** on the paper
  instead of the sheet asked for. Chrome refuses a repeated `print()` with *"This website has been
  blocked from automatically printing"* — and a refused `print()` does not block, it returns at
  once, so the half-second timer that un-marked the page had long since run by the time **Allow**
  was pressed. Rotating a preview does the same thing by a different road: the sheet is re-drawn
  from the live page, and by then the mark was gone too.

  **The page is now marked at the moment the browser prints it, not half a second after the tap.**
  Both failures were one mistake — the question was answered when we asked to print and read when
  the browser actually printed, and the gap between those is however long a teacher looks at a
  preview. All three print surfaces share one mechanism for it, so the next printable screen
  inherits the fix instead of copying the bug; it had already been copied twice.

  **The fix's own regression, found at the printer and fixed the same day.** Pressing **Ignore**
  rather than Allow deliberately leaves the page marked — harmless by design, since only the print
  stylesheet was supposed to read that mark. The detail screen's Print button carried the *same
  name* as the mark, so afterwards **every click anywhere on screen re-opened the print dialog**,
  which is an app a teacher cannot use until reload. The button was renamed; the two other surfaces
  had escaped by luck of naming and are now guarded by the same check, which asks all three rather
  than the one that broke.

  **What a teacher should notice.** Chrome still shows the block on the second print — that is the
  browser's own repeat-print policy and nothing on the page can suppress it. What changed is what
  comes out **after** Allow, and what happens after Ignore. Verified at a real printer on
  2026-08-13, including Share → Print on the iPad, which is that device's only route to the same
  guarantee.

- **WO-1.15 — the restore confirmation could not see what it was about to delete.** It compared the
  two documents by roster: which year, how many classes, how many students, when each was saved. A
  roster barely changes across a term, so a file saved in week one and a device holding ten weeks of
  marks looked *the same* on that screen — same year, same twenty-five names — and the only honest
  thing on it was a date the teacher had no reason to read as a warning. Pressing **Replace** was
  the correct-looking act that destroyed the term.

  **The confirm now counts the record on both sides** — recorded meetings, attendance marks,
  assignments and score cells — and when the year on this device holds more of it than the file
  does, a red line says so in words, naming what would be lost before the button is reachable. The
  numbers in that sentence are the **subtraction**, not the stored totals: a file holding one of
  each against a device holding three meetings, three marks, two assignments and three scores reads
  *loses 2 recorded meetings, 2 attendance marks, 1 assignment and 2 scores*.

  **It is silent whenever the act is safe**, and that is the point rather than an omission.
  Restoring a year from its own backup, or from a fuller one, or adding a year this device has
  nothing for, says nothing extra — a red panel a teacher meets on every ordinary restore is one she
  learns to tap through before the day it matters. The test is an excess, not a difference.

  **Nothing sensitive is counted.** No accommodation, medical or plan data appears on the panel in
  either presentation mode, not even as a bare number — the four record counts are the whole of it,
  deliberately.

  **What this is and is not.** The year label remains the primary guard, and opening the term in a
  fresh year (WO-1.16) remains the primary fix; this is defence in depth for the case where both
  devices carry the same label, which is the case today. Worth recording alongside it: the 628
  existing automated checks were green over the whole of this defect and stayed green through every
  mutation of it — the eight checks added here are the only ones that ever saw it. A check can only
  see what it was pointed at.

- **WO-1.14 — the app loaded once and then refused to load again.** On the first real deployment,
  Planbook came up, and every navigation after that failed. Safari said *"the response served by the
  service worker has redirections"*; on a home-screen icon that is a white screen where a term of
  grades used to be.

  The service worker precached `index.html`, the host answers that path with a redirect to `/`, and
  the cached copy carried the redirect with it — which a browser is not allowed to serve to a page
  navigation. The worker now caches and serves `/`, the same bytes without the redirect, and the
  cache version was bumped so the bad copy is deleted rather than inherited. **Anyone who loaded the
  broken version is fixed by opening the app again**; no reinstall, and nothing stored was ever at
  risk — the failure was in delivering the app, not in the data it holds.

  **Worth saying plainly: every automated check passed the whole time.** All 628 of them, before the
  deploy and after the fix, with the same number both times. The redirect belongs to the host and
  does not exist anywhere in this repository, so nothing that reads the repository could have seen
  it. The first deployment was the instrument, which is the argument for having done one three weeks
  before the term rather than three days.

- **WO-8.7 — the service worker was being cached for four hours despite the rule that said not to.**
  `_headers` asked for `no-cache` and was correct; the Cloudflare zone's own four-hour browser cache
  setting rewrote it on the way out. The shell document escaped only because HTML is not edge-cached,
  so the one file the pinning exists for was the one file it failed on, and the page it protects
  looked fine. Fixed by setting the zone to respect existing headers, and read back off the wire
  rather than off the file.

### Added

- **WO-3.7 — a student's whole grade, on one screen you can hand across a desk.** Tap a student's
  name on the score grid — or the new *Grades for…* button inside their attendance history — and
  their grade opens as its own screen: where the number comes from category by category, what is
  still missing and what it is worth, what score on the outstanding work would reach the next
  letter, and their attendance for the same term. The student's name sits in the class switcher
  while you are in it and leaves when you go.

  **It prints, and it downloads as a CSV** — one student, the sheet a guardian takes away from a
  conference. Neither carries anything from a student's support details, in either presentation
  mode. That is not a filter that could be switched off: `src/detail.js` has no path to that data
  at all, so the question is trivially true rather than conditionally true. The check that matters
  is the one run with presentation mode **off** and a plan, a case manager, a review date, an
  accommodation, a medical line and a behavior plan all planted on the student first and asserted
  present in the document — a build that merely gated the screen on the toggle would pass the
  mode-on pass and fail this one.

  **The "what it would take to move" figure rounds up, never to nearest**, and the code argues it
  at the site: a rate rounded down reads as reaching the next band and does not. Missing work and
  zero-point bonus work each get their own line rather than being folded into the main figure,
  because a percentage of nothing is nothing. A student with nothing outstanding is told so in
  words instead of shown an empty number.

  **The contribution column is rounded so that it adds up to the total printed under it.** On a
  student where rounding each row on its own gives 36.71 + 25.00 + 21.18 = 82.89 under a total of
  82.88, the screen prints 36.70 + 25.00 + 21.18. A column that does not sum is the one thing a
  parent will check by hand.

  **One defect is worth recording, because three green runs missed it.** The sheet shipped printing
  in a single column — "two pages of half-empty paper" — and no run of the harness could see it.
  Under print media a `max-width` query resolves against the **page box**, not the viewport, and
  Letter at a 10mm margin is ≈740 CSS px, so a tablet-portrait `@media (max-width: 1024px)` rule
  was live on paper and beating the print block's two-column grid. The harness snapshots at 1280px,
  where that rule is dormant. It was found by rendering to an actual PDF, fixed by restating the
  grid inside the gate, and then generalised: a check now requires **every** `max-width` rule that
  touches this sheet to be restated inside the print gate (`0 unpinned`), which turned up two more
  dormant instances of the same defect. Both new checks were watched failing against the pre-fix
  stylesheet before being accepted green.

  **The BOM is asserted useful rather than merely present**, which is the hole WO-2.6 left open:
  both fixture surnames leave ASCII, and the same bytes decoded as Windows-1252 read
  `Ã‘uÃ±ez-Ã–ztÃ¼rk` — the failure the BOM prevents, demonstrated rather than described. The paper
  and the spreadsheet were then confirmed by hand, on a real printer and in the spreadsheet the
  teacher actually uses, because bytes are not Excel and no emulator has paper.

  This also settles the half of WO-3.3 that could never be demonstrated when it was built: there
  was no per-student screen to enter or leave, so the breadcrumb name was never drawable. Both
  directions are now shown, against each of the three tabs in turn rather than the one somebody
  tested.

- **WO-2.24 — the harness now notices if the shared date reset is deleted.** WO-2.23 put a single
  `input[type="date"] { -webkit-appearance: none; appearance: none; }` in `src/shell.css`, and seven
  date fields on four screens depend on it. Two of them — the assignment editor's — keep an identical
  copy in `src/assignments.css` on purpose and were the only ones anything had ever read a style off.
  **The other five could lose the shared rule and every check in the repo stayed green.** Three new
  checks read the computed `appearance` on the term editor's dates, the days-off *From* and *To*, and
  the plan *Review date*, each at a point in the run where that dialog is already open for other
  reasons — and each asserting the dialog *is* open and the fields matched, because a `display: none`
  node cannot answer a style question either. **595 → 598 executed checks**, 599 call sites.

  **Deleting the rule turns exactly those three red and nothing else** — `598 checks · 595 passed ·
  3 failed`, exit 1, each detail reading `appearance auto, -webkit-appearance auto` and naming the
  sheet the rule belongs in. The 595 that stayed green are the reason the work order existed.

  **The work order's premise was re-measured rather than inherited, and half of it had gone stale.**
  It says these five fields live behind dialogs the harness never opens — true when written, and no
  longer: WO-2.21 landed in between and its coarse sweep opens all three of them and asserts 44px on
  every control, date fields named in the messages. That does not close the hole; it *is* the hole.
  On the deleted-rule run those three sweeps stayed **green** — *"measured 22; under = []"* and its
  two siblings — while the three new checks went red. So WO-2.23's Trap is no longer an argument
  about what a height check would do here. It is a measurement of what the height checks already in
  this harness *did* do, on the broken tree, in the same run.

  **This is a claim about the cascade and never about the box, deliberately.** Desktop Chrome honours
  an author's `min-height` on a date input with the reset and without it, so a height check is green
  on the broken tree — which is the check WO-2.23's Traps forbid. `appearance` is the value that
  actually moves between the two trees, which is what makes a guard out of it. No height, width or
  touch-target assertion was added to any date field, and the reader prints no box dimensions at all
  so that a number in a detail line cannot drift into the claim. **The rendered field stays owed to
  the iPad** under `TESTING.md` § WO-2.23's existing 👤 lines, which this work did not touch.

- **WO-3.12 — the grade engine's checks now exercise the three arguments it actually takes.** The
  arithmetic was already right and still is; what was missing was the check that would notice if it
  stopped being. WO-3.4's twelve worked cases are all one class, one term, one student — so an engine
  that ignored `classId`, `termId` or `studentId` **entirely** passed all thirteen checks. Confirmed
  by mutation rather than by reading: three separate mutants dropping those filters all stayed green.
  A grade is the answer to *this student, in this class, in this term*, and none of those three words
  was under test.

  **A decimal-weight case catches the float the old fixture could not express.** The only unbalanced
  fixture in the suite was `50 / 30 / 15` — integers, which is precisely the shape where the bug that
  was fixed last week cannot appear. With `40.1 / 34.7 / 20` the banner and the engine had disagreed
  about the same class on the same screen, `94.8%` against `94.80000000000001%`. Reverting that fix
  left all thirteen checks green. It now turns one red. A fixture whose values cannot express the
  failure is the shape this project has recorded three times.

  **One proof came back messier than the work order predicted, and it is written down that way.**
  Each new check had to be proved by breaking the thing it watches and confirming it — and only it —
  goes red. Three of the four did exactly that. The fourth, dropping the student lookup, reddens
  **five** checks: the new case, and four of WO-3.5's, whose 25-student grid reaches the same lookup
  through the screen. That is not a coupled fixture. All four extras fail on the same wrong number,
  and the check that exists to catch the screen and the engine disagreeing fails with both halves in
  perfect agreement and both wrong — one defect propagating, watched from a second path. No faithful
  version of that mutation can avoid it: an engine ignoring `studentId` corrupts every cell in any
  document holding two or more students. The acceptance line asked for something the defect cannot
  produce, so **the line was amended and the reason recorded**, rather than the result being trimmed
  to fit it.

  **No app code changed** — `src/` is byte-identical to where WO-3.4 left it, confirmed after every
  mutation's revert — and nothing here is visible to a teacher. The suite stands at 595 checks.

- **WO-2.6 — attendance you can hand to somebody.** Tap a student's name in the registry to see every
  day the class met, what they were marked, and what their attendance percentage was after each one.
  The new **🖨 Record** button in the toolbar opens the whole class's term — counts and percentage per
  student, then the term day by day — ready to print, or to save as a CSV that opens in any
  spreadsheet with the dates as columns. Both are read-only: nothing on either one can be edited, and
  neither carries anything from a student's support details, in either presentation mode.

  **The history and the percentage cannot disagree**, because they are not two calculations. Every
  row and every number on both surfaces comes off one walk over one set of records, so a day that
  counts in the percentage is a day in the list and there is no third place for the two to drift
  apart. A dropped class and a day outside the term are absent from both.

  **What "fits a class on a page" turned out to mean.** A class fits *down* a page. It is the term's
  meetings that do not fit *across* one, so the day-by-day table is cut into slices of 24 date
  columns, each starting a new page with the student column repeated, and the summary table above
  them — every student's counts and percentage — always fits on its own. That summary is the page a
  conference actually wants. What is on screen is what prints, page breaks included, so the dialog is
  a preview rather than an approximation. Printed on real paper from a term of 42 meetings before
  this went in.

  **Printing is gated deliberately.** Ctrl+P anywhere else in the app still prints the page in front
  of you, because Planbook has no default print surface — its registry is a six-day window rather
  than a term, so an ungated print rule would have handed you a blank sheet from any other screen.

- **WO-3.17 — the Assigned and Due dates.** A new assignment now starts with **both dates on today**,
  which is the day you are almost always writing it down on. Type over either one, or clear it and
  leave it blank — a date is still never required, and clearing one leaves it empty rather than
  filling itself back in. **An assignment you already have is untouched**: the default is applied when
  the assignment is created, not when the editor opens, so a blank *Due* from last month opens blank.
  A duplicate still carries its original's dates across, because the copy dialog tells you in words
  that the dates come across as they are, and a copy that re-dated itself would be doing the thing
  this work order is fixing the hint for.

  **Nothing schedule-shaped fills these fields, and nothing is going to.** Planbook has no timetable
  and is not getting one, so there is no "next meeting" to advance a due date to — today is a fact
  rather than a guess, which is why this could change while the reasoning under it did not. The hint
  that used to promise *"Neither date fills itself in"* now says what the app actually does, and so
  does the note inside the editor, which had the same sentence sitting an inch from the field.

  **And on the iPad the two date fields no longer overlap.** They were drawing at about half the
  height of *Name* and *Points*, running into each other, with *Due* clipped by the edge of the panel
  — in both orientations, and not reproducible at a desk in either. iOS Safari paints a date field as
  a native control at its own intrinsic size no matter what the layout asks for, so the box shrank and
  the widget did not; every symptom falls out of that one fact, including the 44px touch target it was
  already being given and ignoring. It is told not to now, in one line of CSS, with no width tuned
  anywhere. Confirmed on the teaching iPad on 2026-08-10 — portrait, landscape, and again with both
  dates cleared — and the native date picker still opens and commits. **The same squatness on
  *Classes & terms* and *Days off & drops* is a separate fix and is still open.**

- **WO-3.5 — the score entry grid.** Students down, assignments across, one column per assignment,
  reached from a third segment on the class strip beside Attendance and Assignments. **Type a score,
  press `Enter`, and the caret drops to the next student in the same assignment** — a class of
  twenty-five is twenty-five numbers and no mouse. At the bottom of a column it stops rather than
  wrapping, holds the caret where it is, and says *"that is the last student. 25 of 25 entered"*,
  because a key that does nothing and says nothing reads as a key that was not received.

  **`L`, `M` and `X` mark late, missing and excused from the keyboard**, and each shows in the cell
  two ways — the fill and a corner letter — because a score that silently is not what you typed is
  the worst thing a gradebook can do. Blank still means ungraded and affects nothing; `missing` is
  still the only flag that scores zero, and it is still marked by the teacher rather than inferred
  from a date. **Clearing a cell deletes the score** rather than storing an empty one, so nothing is
  left behind for a later reader to interpret.

  **Every grade beside every name is live**, recomputed on the keystroke from WO-3.4's arithmetic —
  including when an assignment moves to another category, which now moves every displayed grade in
  the class rather than only the number underneath. **And there is no grade at all until the category
  weights total 100%**, in either direction: the grades go the moment the weights leave 100 and come
  back the moment they reach it, with a banner standing where the number would have been naming what
  the weights actually come to. Nothing is blocked meanwhile — every score field stays live behind
  the banner.

  **`Escape` does nothing here, deliberately.** The grid is a screen rather than a dialog, which is
  the whole reason it is one: `Escape` is the key nearest a hand typing a column of numbers, and on a
  dialog it would throw the screen away mid-column. There is no `Escape` binding in the file at all,
  which is what makes that true rather than merely intended.

  **Verified on the teaching iPad on 2026-08-10**, in landscape, on real grades: the frozen name and
  grade columns hold under momentum scroll without shearing, the flag fills read from the back of a
  room under a projector, and the grid launches offline from the precache. Two things came back from
  that sitting. iPadOS offers the full keyboard on its number pane rather than the compact decimal
  keypad the drawing asked for — accepted, since the digits are under the thumb either way. And **the
  school's SIS carries percentages to two decimal places where this screen shows one**, which turns
  every re-keyed row into a rounding step done in the teacher's head; that is booked as WO-3.14 rather
  than left as a surprise.

  **A note for whoever adds the next screen.** The standing 44px touch-target sweep had been walking
  past this one and reporting green: it skips anything computing to `display: none`, and every view
  but the one on screen is `.hidden`. Roughly 250 score cells were never measured. The checks that
  cover this grid open it through the real navigation segment first and assert the cells are there
  before measuring — but **that fix is this screen's, by hand.** The next new view arrives with the
  same hole until the sweep itself is generalised.

- **WO-2.18 — the term-switch checks now cover all three surfaces a term change repaints, not two.**
  WO-2.17 made a term change repaint the screen it lands on, and the checks that came with it watched
  the class line and the row line. The open detail panel — the one a teacher opens *because* she wants
  the detail behind a number — had nothing on it: deleting the line that repaints it left every
  existing term-switch check green.

  **The check reads the panel out of the screen, not out of the arithmetic.** Re-reading the totals
  the paint was computed from would go green whether or not anything reached the panel, which is a
  check that proves the test rather than the app. So the ⋯ is tapped open before the term changes and
  the figures are read from the panel's own cells afterwards, with the *year* half holding still while
  the *term* half moves — the pair is what makes it a claim about the term rather than about the panel
  merely having been redrawn.

  **`selectTerm()`'s refusal of a term id belonging to another class is driven now rather than read.**
  The guard is two lines and obviously right, which is exactly the condition under which a guard gets
  refactored away by someone who is sure. Cutting it turns the new check red and nothing else in the
  whole run — the measurement of how much coverage that guard had, which was none.

  **Both checks were proved able to fail, because a check that has never failed is not evidence that
  it can.** Counts quoted before, during and after each mutation; `src/` byte-identical to where it
  started. One thing the mutation corrected about this work order's own premise: deleting the repaint
  turns **two** checks red, not one — WO-2.13 was already watching that line from the *mark* path. The
  gap was real but narrower than stated, and it is written down that way in `tools/README.md` and
  `TESTING.md` rather than trimmed to fit.

  **No app code changed**, and nothing here is visible to a teacher. Also corrected in passing: the
  running check count in `tools/README.md` was stale by thirteen — WO-3.4 added checks without
  updating it, the second time that has been missed. It now reads the measured 537.

- **WO-3.4 — grades add up.** Weighted category math, computed from the assignments and scores a
  teacher has actually recorded. **A category with no graded work drops out and its weight is shared
  across the categories that do have work**, so a grade is right in week one rather than wrong until
  every category has something in it.

  **Extra credit is simply an assignment worth 0 points** — there is no extra-credit flag, field or
  category type, and there is not going to be one. A 0-point assignment scored `5` adds 5 to what a
  student earned and nothing to what was possible, which is what carries 13/20 in Quizzes to 18/20.
  **Nothing is capped at 100%**, not the category and not the overall grade: a cap would quietly
  throw away points the teacher chose to award. A category holding *only* extra credit has no
  percentage at all and steps aside like any other empty one, rather than reading as a perfect score.

  **A class whose category weights do not total 100 shows no grade, and says what the total is.** Not
  a provisional figure and not a best guess — a weighted average over weights that do not add up is
  arithmetic nobody asked for, and a number on screen would be believed. The same holds for a class
  with no categories yet, and for a class where nothing has been graded: the answer is an honest
  "no grade yet", never `0%`.

  `late` still changes no arithmetic — it is a record of what happened, not a penalty — and a blank
  cell means ungraded and affects nothing, exactly as an absent cell does. `missing` is the only flag
  that scores zero, and it is marked by the teacher, never inferred from a date rolling over.

  **No screen changes yet**; this is the arithmetic underneath, and the score grid that shows it
  comes next. It is verified against twelve hand-computed cases in `docs/grade-math-cases.md` that a
  teacher can check with a calculator and no JavaScript — the standard the 1.0 criteria set for the
  one part of this app that has to be right.

- **WO-3.3 — a class has an assignment list.** Name, points, category, and assigned and due dates,
  created and edited in Class → Assignments: the spine the rest of the gradebook hangs off. Create,
  edit, reorder within a category, and delete — the delete warns first and counts the scores it takes
  with it. **Nothing schedule-shaped fills these dates in**, because Planbook has no timetable and is
  not getting one, and a date here still marks nobody and changes no grade. *(As WO-3.3 shipped it,
  both dates also arrived empty; WO-3.17 later made a new assignment start on today, which is a fact
  rather than a guess at a schedule. The half of this sentence that changed is noted here so the two
  entries do not contradict each other.)*

  **Duplicate to another class**, for teaching the same content to more than one section. The copy
  arrives with no scores on it, and it lands in the *target* class's own term and category — matched
  by name rather than carried across, which is the difference between a copy and a booby trap. Where
  the other class has no category of that name, the dialog **asks** rather than quietly showing you
  its first one: the category box reads *— choose a category —*, and the copy is filed under nothing
  until you pick.

  **The term buttons repaint the list.** The assignment list is a term at a time, so tapping
  *Quarter 2* changes the work on screen and the line above it, not just the highlighted button.

  **Worth 0 points is how you give extra credit.** Type `0` and it stays `0`; the row says **Extra
  credit** in words. A 0-point assignment scored 5 will add 5 to what a student earned and nothing to
  what was possible, once there is a grade to add it to.

  **A switcher between a class's screens** — Attendance · Assignments · Scores — sitting on the white
  panel under the title rather than up in the navy header, where a fourth control puts the page into
  horizontal overflow at 390px. **A class always opens on Attendance, every time, including after a
  reload**: marking at the door is the flow that has to be fast, and a per-class memory of where you
  were last is a thing nobody asked for. It is built so the preference cannot even hold the other
  screens — every class screen is written down as `class`, so there is no stale value to restore.

  **A guard was widened past this work order's own code, deliberately.** Category removal used to
  find the work it destroys by category alone, which was safe only while no assignment could exist in
  two classes at once — and duplicate-to-another-class ends that. Guarding only the new queries would
  have covered documents this build wrote while leaving a restored or hand-edited one able to produce
  the dangerous shape: a teacher agreeing to destroy work in a class the dialog does not name.
  `src/categories.js` is class-scoped now too, and the harness plants that document.

  **Read on the teaching iPad on 2026-08-09** — offline launch with `assignments.js`,
  `screen-nav.js` and `assignments.css` from the precache, iPadOS's numeric keypad taking `0` into the
  points field, the date picker's **Clear** working on both date fields, a thumb on all five controls
  of an assignment row with Delete not shoulder to shoulder with Edit, the amber and red category
  notes legible from the back of a room on a projector, and the switcher in both orientations without
  pushing the panel title off the top. The same sitting closed a line WO-3.1 had been owed since it
  shipped: **the removal warning's counted form** — *"9 assignments and 214 scores"* — had never been
  read against real assignments, because until this work order there were none to count.

  **Two acceptance lines could not close here and now point at the work orders that will close them.**
  Both name a **grade**, and nothing in this app renders one yet: the arithmetic is WO-3.4's on
  purpose, so that it lands together with the document that checks it. What was built and verified is
  the half that is real today — `0` survives in the points field, and an assignment moves between
  categories.

- **WO-3.11 — the tracker can now say "landed, with lines owed."** Nothing here is visible to a
  teacher, and this is the one Ship 2 item that buys nothing that is. It is about the tools that
  decide what to build next telling the truth about what is finished.

  **`🔨 IN PROGRESS` was carrying two unrelated facts, and no tool could tell them apart** — *a
  dispatch is building this right now* and *this landed, and some acceptance lines are open on
  purpose because they name something no work order has built yet.* WO-3.1 was the second and read as
  the first for a day. `next` stepped over finished work, WO-3.3's dependency gate failed on a
  deliverable that had actually shipped, and `--release` — the way back for a dispatch that died —
  could not be run at all, because releasing the second kind writes `⬜ NOT STARTED` over completed
  work and hands it to the next run as unstarted. A claim is `🤖 CLAIMED — <dispatch>` now. `🔨`
  keeps only the honest meaning: part-built, nobody in flight.

  **Landed-with-lines-owed is `✅ DONE` plus a new `**Owes**` field, and it is the one header field
  that is acted on rather than only reported.** A line that names work another work order will
  actually do stays `- [ ]`, gains a `→ WO-x.y` marker and a quotation of the box that carries it
  now, and stops holding its own work order open — **but only while the pointer still lands on an
  open box.** Reword the target and the tick is held; delete it and the tick is held. `--audit`
  resolves every pointer in the directory on every run.

  **The migration was the proof, and it is why the field is shaped this way.** WO-3.1's two owed
  lines were `- [x]` for a day, each with a paragraph underneath explaining that ☑ meant *resolved on
  this work order, not verified* — a mark that needs a paragraph to stop it meaning "verified" is the
  wrong mark, and the paragraph sat in a place no check reads. They are open boxes pointing at WO-3.5
  now, checkable from both ends. **The debt ends when WO-3.5 ticks them:** `--audit` then fails on the
  pointer, which is the signal to tick at the source on that evidence and drop the field. Exactly two
  lines converted; the two beside them were genuinely done and were left alone.

  **`--self-check` goes 9 plants to 13**, and the four new ones were mutation-tested rather than
  believed: breaking the pointer resolver reddens the two plants that name it and leaves the
  positive-path plant green, which is the only thing that catches a resolver that says no to
  everything. Against the pre-change script, 11 of 13 go red.

  **One correction found by the verifier, in this work order's own subject matter.** Five files were
  updated to the new vocabulary and a sixth was missed — the orchestrator's own operating
  instructions, which still promised that claiming a work order writes `🔨 IN PROGRESS`. A human
  reading a stale document is misinformed; an agent reading one acts on it. That is precisely the
  gap between what the tools do and what the record says they do that this work order exists to
  close, reappearing inside it.

  **The dispatch that built this was killed mid-flight by an API session limit**, and left seven
  ticked acceptance boxes behind with no report to justify them. They were treated as claims from a
  run that did not survive to make them, and every one was re-checked from scratch — four of them
  against the real work-order text rather than the synthetic fixture, because the fixture cannot
  express strikethrough, wrapped boxes, or a marker written inside backticks that must not be read as
  a marker. All seven held.

- **WO-3.2 — letter scales are the teacher's, not the app's.** The bands that turn a percentage into
  a letter are now edited in Class manager → Letter scale, document-wide or per class, and each band
  shows the range it actually covers. Setting an A boundary of 89.5 makes 89.5 an A — which is the
  whole of the rounding rule, because there isn't a second one to disagree with the SIS about. A band
  the scale can never reach says so, in place, without blocking anything.

  **Read on the teaching iPad on 2026-08-09** — offline launch with `letter-scale.js` from the
  precache, iPadOS's numeric keypad accepting `89.5` into the boundary field, a thumb on every control
  of a band row, the amber "never reached" chip legible from the back of a room on a projector, and
  twelve bands in both orientations without a row spilling sideways.

  **The prohibition that has no UI: there is no "round to nearest whole percent" option, and there
  must never be one.** It is the second, disagreeing rule this design exists to delete. That was
  stated in three places and enforced in none — and worse, `tools/verify-shell.mjs` recorded that the
  check "is a grep, made in `tools/wo-sweep.mjs`" when the sweep had no rounding check at all. The
  acceptance line had been read by hand once, during the dispatch, and the comment promoted that
  reading into a standing guard nobody was standing. `wo-sweep.mjs` gains it for real, **12 → 15
  checks**: the option identifier is a hard failure in either word order, `src/letter-scale.js`
  rounding anything at all is a hard failure, and rounding elsewhere on the mapping path is handed to
  a human undecided — because WO-3.4's grade engine will legitimately round to draw "87%", and a check
  that failed on that would be switched off within a work order. Verified by mutation, including one
  that adds the option with no rounding call anywhere near it: the feature can be added a whole work
  order before anything actually rounds.

  **A cross-reference between the two harnesses is a claim, not a check** — neither can see the
  other's absence, so "this is checked over there" is exactly as unverified as any other comment.
  Written up in `tools/README.md` beside the WO-1.10 `CACHE` miss it rhymes with: that was a rule
  nobody enforced, this was a rule the record said was enforced.

- **WO-3.1 — every class carries its own grading categories, and what each one is worth.** Tests,
  quizzes, homework, whatever you actually put in the book. A new class arrives with four that
  already total 100%, and all of it is yours to rename, reweight, reorder or throw away. A category
  you add starts at 0%, because any other guess would silently reweight the ones already there.

  **The weights are watched rather than policed.** If they come to 95% instead of 100%, Planbook
  says so — in the editor, and on the class-manager row behind it, so a class left half-finished is
  visible without opening five panels to find it. Then it gets out of the way: nothing is blocked,
  no field is disabled, no number is repaired. You are told the total, and told that any grade
  worked out from it is provisional until it adds up. Half-finished is the normal state of a class
  in August.

  **Removing a category is the one thing here that destroys anything, so it counts first.** The
  confirm names the assignments filed under it and the scores they hold, and offers the other answer
  while it has your attention — set the weight to 0 and the category stops counting without losing
  the work. A category holding nothing goes on a single tap. This deliberately departs from the term
  editor next door, which refuses the same move: a removed term would leave assignments pointing at
  an id that no longer exists, still looking like work and counted by nothing, where a category
  removal that takes its assignments with it leaves no orphan at all. The argument is written at the
  point of departure in `src/categories.js`, not only here.

  **Weights are stored exactly as typed** — nothing clamps, rounds or repairs, per the data model's
  own rule that a number which silently isn't what you typed is the worst thing a gradebook can do.
  The one tolerance is 0.005, which exists solely so binary floating point cannot call
  40.1 + 34.7 + 25.2 wrong; it is half the smallest gap a two-decimal field can express, so it
  cannot hide a real one. 33.33 × 3 = 99.99 still warns, correctly.

  **Read on the teaching iPad on 2026-08-09** — the editor is thumbable including the 58px weight
  field, iPadOS offers the numeric keypad, the amber banner and the row badge carry to the back of a
  room on a projector, both orientations read correctly, and the app launches with the network off
  with `categories.js` served from the precache.

  **Two of the work order's four acceptance lines are still open, on purpose, and WO-3.1 stays
  🔨 IN PROGRESS because of it.** Both name a *displayed grade*, and nothing in this app renders a
  percentage yet — the grade engine is WO-3.4 and the score grid WO-3.5. Building the arithmetic
  here would have landed it without the hand-computed cases WO-3.4 names as its only test suite, so
  it was left alone and the boxes were left open rather than ticked against a half-measure.
  `weightTotal()` and `isProvisional()` ship as pure functions for those work orders to read, and
  the editor already says the word *provisional* in the meantime. One further check is owed to
  WO-3.3 rather than to a device: the removal confirm's counted form has only ever been read against
  fixtures, because nothing creates an assignment yet.

  **Superseded the same day, and left standing rather than rewritten.** Hours after this landed the
  owner settled the rule it was written against: **there is no grade at all until the weights total
  100** — not a provisional figure, not a figure with a label on it. So the two paragraphs above are
  an accurate record of what shipped and a misleading guide to where the app is going, which is
  exactly the kind of entry worth annotating instead of quietly editing. What actually changes:
  `isProvisional()` keeps its signature and its truth value but now means *"this class has no
  grade"*, and the sentences built on it — in the categories editor and on the class-manager row —
  are owed a correction that is folded into WO-3.5. Nothing shows a grade before then, so no teacher
  reads a false claim about a number she can see. The reasoning is in `docs/data-model.md` § Grade
  math.

- **WO-2.15 — `wo-gate.mjs` now checks itself, and reads the fragments it has been trusting.**
  Two new read-only verbs, `--self-check` and `--audit`, plus the nine rotted header fragments the
  first `--audit` run found.

  **`--self-check` plants nine known violations in a throwaway copy of `plans/` and fails if any one
  of them stops being caught.** The gate is the control that keeps the trackers honest, and until now
  nothing kept the gate honest: every guard it prints was believed because it printed. The plants
  cover the guards that matter — a tick over an open Acceptance list, `--start` against a status that
  forbids it, a fully ticked order closing its roadmap box and both dashboards. It writes nothing
  inside the repository and leaves no temp directory behind on either exit path, including the
  failing one.

  **A plant that cannot fail proves nothing, so each one was proved able to fail.** Two of the nine
  do not go red against the pre-WO-2.14 script — they were proved by mutation instead, each mutation
  reddening only the plants that name that behaviour and no others. That gap was disclosed rather
  than papered over, which is the whole risk this work order was written against: a self-check passes
  green forever the moment a plant is caught for a reason unrelated to the guard it is meant to test.

  **`--audit` reads every work order's `Closes roadmap` fragment and every roadmap dashboard row and
  reports drift without writing.** A fragment that matches no roadmap box now holds the tick at
  `HELD` instead of noting it and passing — a fragment that closes nothing is a broken link, not a
  style choice, and passing on it is how a work order gets ticked while the roadmap it was supposed
  to close stays open.

  **Nine fragments had already rotted.** The worst was WO-2.8's, whose entire `Closes roadmap` line
  sat one blank line below the header paragraph — outside the header every script parses, so it was
  invisible to all of them. `--tick` would have closed nothing there and said so quietly.

  **One thing to know before running it:** `--self-check` copies the live `plans/`, so it needs the
  trackers already clean and goes red when they are not — the failure it prints blames the plants
  rather than the drift. Fails loud, which is the safe direction, but the message points the wrong
  way.

- **WO-2.5 — a class is marked from the keyboard, one keystroke per student.** `↓` lands on the
  first name, then one letter each — `P` present, `T` tardy, `A` absent, `E` event, `D` dismissed —
  and the selection moves down the list on its own. A class of thirty is thirty keystrokes and the
  mouse is never touched. `Esc` stops. The keys are behind a **⌨ Keys** button beside search and
  sort, and behind `?` for a hand already on the keyboard.

  **A letter sets the mark; it does not cycle.** That is the whole design, and it is a deliberate
  departure from Roll Call!, where the same keys step through the codes. Cycling makes one absence
  cost up to five keystrokes and makes the count depend on what the cell already said — which means
  looking at the screen. The standard this was built to is marking a class at the door while it
  walks in, so `A` means absent from wherever the cell was reading. The tap keeps its own cycling
  writer, untouched.

  **The selected row is a real focus, not a painted highlight.** It wears Roll Call!'s indigo wash
  and 3px rail, copied by value, but the focus ring stays on the cell your next letter writes into —
  including at the bottom of the list, where it used to be dropped, and after `Esc`, which removes
  the target and leaves the focus where your eyes last were. The rail is reserved transparent on
  every row, so selecting a name does not step it 3px sideways thirty times down a class.

  **The keys go quiet exactly where a thumb is refused.** Every letter writes through the same
  `setMark()` a tap does, so a locked past column, a dropped day, a covered day, a date after today,
  and a window paged off the day being edited all refuse a keystroke — one writer, one set of rules.
  A held modifier, an open dialog, focus in a text field, or any view but the class one is ignored.
  `Enter` is deliberately unbound: the selected cell is focused, so binding it would fire the cell
  *and* move the row.

  **The 44px touch pass was re-run across the whole attendance screen**, measured on a coarse
  pointer rather than read off the stylesheet — every control on the registry, the days-off panel,
  and the new ⌨ button, which is also checked for the label spill that the first iPad sitting found
  on "Days off". Reading the sheet alongside the measurement turned up six `.attendance-*` selectors
  with no rule in any coarse block, three of which were cited elsewhere in the file as the precedent
  for being there; none is a control, and all six are now declared with their base values restated
  rather than changed.

  **Confirmed by hand on both the laptop and the iPad on 2026-08-08.** What is still owed is the
  doorway itself — a live class walking in — which `TESTING.md` § WO-2.5 keeps open.

### Fixed

- **WO-2.22 — a vanished harness now turns the sweep red, and "one `check()` per line" stops being
  something nobody had checked.** `wo-sweep.mjs` §11 has compared `tools/README.md`'s recorded
  call-site count against `verify-shell.mjs` since WO-2.19, and it did two things quietly wrong. If
  either file was **missing** it printed a `REVIEW` and **exited 0** — but this file's own header
  defines `REVIEW` as *greppable evidence that needs a human decision*, and a harness that is not
  there is not a decision anybody is being asked to make; it is the one condition under which every
  claim the section makes is void. A run that exits green over a file that does not exist reads
  correct from a distance and is not. It **FAILs** both ways now, naming which file went, proved by
  moving each one out of the repo: exit 1, `16 checks · 14 passed · 1 failed · 1 to review` — sixteen
  rather than seventeen, because the new check beside it cannot read a file that is gone, which its
  own detail line says.

  **And the count is a count of *lines*, which was true, load-bearing, and written down nowhere.**
  The sweep pushes one entry per line holding a call, so it equals the number of calls only while no
  line holds two — meaning a second `check()` appended to a line that already had one is the single
  edit that moves nothing: no new line, so the number does not budge, the comparison passes, and the
  sentence in `tools/README.md` goes silently wrong. A seventeenth check asserts it and names the
  line. The proof is deliberately non-vacuous rather than merely red: with a second call packed onto
  `tools/verify-shell.mjs:495` the file stayed at 14,295 lines, the count clause stayed **green at
  596**, and the new clause was the only thing failing — which is the whole point, since an append
  adds no line. **16 → 17 checks.** WO-2.19 named both of these gaps in its own changelog entry and
  left them; this closes them.

  **The obvious fix was refused, and it was refused on a measurement.** Counting occurrences per
  line instead of lines looks like the correct repair and is the wrong one: `check(` also appears in
  trailing comments and inside the harness's own quoted prose, and the comment filter drops whole
  comment lines rather than trailing ones — so occurrence counting trades a hypothetical undercount
  for a plausible overcount and a false red. Before the clause was written, the sweep's own pattern
  was run over the harness to check the shape rather than assume it: **zero** call-site lines hold a
  second occurrence and **zero** non-comment lines mention `check(` in a trailing comment. The clause
  is green today for a reason, not by luck. The recorded count itself is untouched, for the same
  reason — nothing here adds or removes a call site.

  **Two numbers are left unguarded on purpose, and the reasoning is now in the file so the next
  reader does not re-propose it.** `verify-shell.mjs` still does not assert its own summary against
  `tools/README.md`, the eight-line follow-up WO-2.19's implementer suggested. First, a red harness
  run means *the app is broken*; in week one of a live term that signal has to stay clean enough to
  drop everything for, and making it also mean *a sentence in a README is stale* spends the one alarm
  that must not be second-guessed. Second, the hole is already mostly shut sideways: §11's failure
  text tells the reader to fix the executed count from a run rather than by arithmetic, so every
  check added or removed trips the sweep and hands over both numbers. What is left over is somebody
  mis-editing the executed count while touching no check at all, which is not the failure that has
  happened three times. And the sweep's own **17 checks** stays unguarded because the asymmetry cuts
  the other way there: the sweep prints its true figure on its summary line in about a second, in
  front of the only reader who would care, who is by definition already running it — where the
  harness's count costs a three-minute browser run nobody spends to settle a README sentence, which
  is exactly how that line went stale at WO-1.5, WO-2.18 and WO-3.5.

  **Nothing a teacher can see changed, and nothing a run prints changed.** `src/`, `index.html`,
  `sw.js` and `verify-shell.mjs` are byte-identical to HEAD by hash, so no `verify-shell.mjs` run was
  spent settling that — 177 seconds buys no claim a hash does not already make. The whole-run diff of
  the sweep is two hunks: one added PASS line and the summary count. No new `REVIEW`.

  *A practice ruling was settled on this dispatch and belongs beside the work, not inside it.* An
  implementer reports evidence **beside** an Acceptance line, never **into** it: measured counts,
  mutation results and failure text go in `TESTING.md` and `tools/README.md`, the criterion's own
  words change only by the owner's ruling, and any amendment says on its face that it happened and
  why. The scar is WO-3.12, which folded its measured counts into five of the lines it was being
  judged against — an implementer editing the bar it is graded on, which is not a documentation
  slip but a broken instrument. It held here: the work order file's diff is six checkbox characters
  and a status line, and Acceptance 2's figures — stale *by design*, as a trap — are untouched.
  Nothing mechanical enforces this; `wo-sweep.mjs` cannot tell a criterion from a note about one.

- **WO-2.21 — the touch-target sweep now measures every screen, not whichever one happened to be
  open.** It enumerates every view in `<main>` off the document, opens each one the way a teacher
  does — the card, the "All classes" door, the switcher segments — and measures it there, with a
  floor per view so that a screen which opens empty fails instead of passing quietly. A screen added
  to `index.html` and not to the harness now turns a check red rather than going unmeasured. That is
  how roughly 250 score inputs came to be walked past by a green run.

  **Opened through the app's own navigation, not by un-hiding.** The cheap version of this — strip
  `.hidden` and measure what appears — would have gone green over the exact defect that produced the
  work order: `#scoresView` shipped with its only segment disabled, so un-hiding measures a grid no
  teacher could reach. A view that exists but cannot be opened now **fails by name** instead of being
  quietly skipped, which is the whole difference between a harness that checks the app and one that
  checks the document.

  *A limit recorded rather than papered over.* The general sweep runs before the score-grid fixture
  exists, on a document where every assignment has been deleted, so the assignments and scores views
  are in their empty states and their floors equal their static chrome. What the mechanism guarantees
  is therefore *this screen is reachable and its chrome is thumb-sized* — **not** *its content was
  measured*. That is precisely why WO-3.5's by-hand block survives rather than being folded in: with
  the grid genuinely open it measures 259 controls where the general mechanism sees 4. A screen
  registered later with a chrome-level floor inherits the same limit, and it must not be mistaken for
  coverage.

- **WO-2.23 — every date field in the app now takes the 44px touch target it was already declared.**
  The assignment editor's *Assigned* and *Due*, the term editor's *Starts* and *Ends*, the days-off
  *From* and *To*, and the plan *Review date* on the student editor — seven fields across four
  screens, all of them about half the height of the text boxes beside them, and all of them declared
  44px in a rule that was never wrong.

  iOS Safari paints `<input type="date">` as a native control, and while it is doing that, the
  author's box model is advisory: `min-height` does nothing on the date field and everything on the
  text field 10px away. `-webkit-appearance: none` is the switch that hands the box back, and the app
  had never used it anywhere. One rule now does, keyed to the element rather than to the four date
  classes, so every date field added after this one is covered without anybody remembering to.

  **Confirmed on the iPad on 2026-08-10**: full height in both orientations, the iPadOS picker still
  opens from all seven fields and the date still lands, an empty field still reads as a field, and
  the days-off dates still clear after an add. The date sits centred in the taller box — which
  nobody knew, because no harness can ask.

  *Two limits recorded rather than papered over.* Neither harness can see this defect: desktop
  Chrome under an emulated coarse pointer honours `min-height` on a date input and reports a
  compliant 44px on the broken tree, so a check written for it would have gone green and told the
  next reader the rule was guarded. And the width floor that the reset makes necessary — a reset
  date input has no intrinsic width, and iOS draws no placeholder to hold an empty one open — is
  reasoned from the box model rather than measured. `TESTING.md` § WO-2.23 says both in writing.

- **WO-2.20 — the orchestrator now waits for its implementer before reporting.** On 2026-08-10 a
  dispatch on WO-3.5 returned a complete, confident report sixty seconds in: the route with its
  reasoning, the claim written, the brief written, and *"the implementer is in the background. Expect
  20 to 40 minutes."* Every word was true except the tense. It had **spawned** the implementer and
  returned, having observed no work at all.

  **A report written at spawn time is indistinguishable from one written at completion**, and
  everything downstream follows from a reader being unable to tell those apart. A finished-shaped
  report read against a status file frozen at the dispatch line said the child had never launched, so
  it was re-dispatched. It had launched. It was reading — **21 minutes between spawn and first write**
  on that work order, and for all of it the status file does not grow, no result file appears and
  `git status` is unchanged. Those are the three signals a watcher naturally reaches for, all blind,
  and blind longest on the largest work orders, which are exactly the ones a duplicate hurts most. Two
  implementers then built WO-3.5 concurrently for nineteen minutes; the tree survived because both
  lifted the same mockup and surfaces document rather than inventing, which is luck resting on a
  shared brief and not a property of the system. It still cost the two defects the verifier found.

  **The fix is to stop producing the ambiguous report**, not to build the instrument that would let a
  reader see through it — no heartbeat, no liveness protocol, deliberately out of scope. The
  orchestrator waits for its child, says *spawned, awaiting return* at dispatch and gives the duration
  only in words that read as a prediction, writes down that an implementer's first write is not its
  start, and refuses to re-dispatch over a live `🤖 CLAIMED` line. `--release` is the one way a live
  claim is cleared and it is a deliberate, named act; a silent second spawn is not.
  `work-order-verifier` and `work-order-implementer` carry no `Agent` tool and so cannot have this
  defect — each was read and fixed anyway for the one shape available to it, a backgrounded shell call
  written up before it exited.

  **Nothing mechanically guards any of this.** `wo-sweep.mjs` ignores `.claude`, so someone trimming
  these paragraphs for length would trip no check — and a check asserting the file contains the word
  *wait* would pass happily over a file rewritten to say the opposite. No app code changed; nothing
  here is visible to a teacher. The last acceptance line could not be checked at a desk and was
  deliberately last: it closed on the next real dispatch producing a report that arrived when the
  work did. **That was WO-2.19, on 2026-08-10** — one line at dispatch, then the full graded report
  31 minutes later, the report itself made of the verifier's own measurements, which is the content
  the sixty-second WO-3.5 report had none of.

- **WO-2.19 — the standing sweep now checks the harness's own size.** `tools/README.md` has recorded
  how many checks `verify-shell.mjs` runs since WO-1.3, maintained by whoever landed a work order
  remembering to update it, and it had gone stale three times: 79 where the tree held 82 at WO-1.5,
  522 where it held 535 at WO-2.18, and 537 where it holds 554 now, WO-3.5's seventeen never having
  reached the file. `node tools/wo-sweep.mjs` counts the `check()` call sites and goes red when that
  line disagrees, in **either** direction — the growth case and the loss case were both proved by
  mutation, because a check that only noticed a check being added would have passed happily over one
  being deleted. **15 → 16 checks.** The third miss had already happened; this work order caught it
  rather than prevented it.

  **What the count is, exactly, is now written down instead of assumed, and the work order's own
  arithmetic was wrong.** It asked for the four call sites a run does not reach to be named, off
  *"roughly 541 call sites against 537 executed"*. There is no fixed gap and there never will be: on
  this tree 560 call sites yield 554 results, and the 6 between them is two unrelated corrections
  cancelling. **Twenty-eight call sites never fire at all** — every one of them the failure arm of a
  fixture guard, so a run in which one fires is a run in which something is wrong — and **ten more sit
  inside loops** and fire once per viewport, per orientation, per note code, one of them ten times.
  532 distinct sites plus 22 extra results is 554. That was measured rather than reasoned, by
  instrumenting a throwaway copy of the harness with `new Error().stack` inside `check()` and diffing
  the executed line numbers against the same grep the sweep uses; the method is recorded so the next
  reader can re-derive it in one run instead of reasoning to another wrong four.

  **So the sweep asserts the number a grep can hold, and the run's own number sits beside it in
  prose** — still measured by hand, labelled as such, with `tools/README.md` saying which quantity is
  which rather than letting the next reader assume they are the same. No check compares the two, and
  none passes on "close": the alternative was a tolerance, and a tolerance is how 522 + 2 = 524 nearly
  read as a green run. The sentence the sweep greps is ordinary prose rather than a marker comment, so
  rewording it turns the sweep **red with the wording it expected**, not off.

  **Nothing a teacher can see changed, and two gaps are left open on purpose.** The executed count is
  still the one number in this system that nothing watches — closing it means either opening a browser
  from a tool that is deliberately all greps, or changing what `verify-shell.mjs` prints, and it would
  make a full run red for a documentation edit, which is a different bargain from the one the sweep
  makes. That wants a decision, so it is proposed rather than smuggled in here. And the sweep's own
  count — *16 checks*, in the same file — is now the unguarded number one level up: the same defect
  class, one turn of the screw smaller. The new check also counts *lines* holding a call, so a second
  `check()` appended to a line already holding one would be invisible; harmless today, since all 561
  occurrences sit on distinct lines, and worth knowing before someone packs two onto one.

- **WO-2.17 — switching term on the attendance registry now brings the counts under the term nav
  with it.** Tapping *Quarter 2* moved the highlight and said the term out loud, then left Quarter 1's
  recorded meetings and percentages sitting on the screen, with nothing to say which term the numbers
  belonged to. They corrected themselves on the next repaint from any other cause — mark one student
  and the figures jump — which is what kept this invisible: the jump reads as the mark landing rather
  than as the term finally arriving.

  **The repaint now belongs to the term change itself**, the way the category controls already work,
  rather than being something each screen remembers to ask for. The assignment list, which already
  behaved, keeps behaving; the screens still to come inherit it instead of arriving with this same
  bug again. A term change still repaints only the screen that is up — the registry paints a grid of
  students × days and the score grid will be larger still, so repainting everything is a cost on the
  flow the whole app is measured by.

- **WO-2.16 — a header field the gate had never heard of was being swallowed by the field above it,
  and that made the sprint's one hard ordering constraint point backwards.** `**Blocks**` is the
  opposite of a dependency, and the gate was reading the `WO-` tokens off it as dependencies. So
  WO-1.5 — the backup work order the whole sprint is ordered around, the one the *no feature that
  writes student data lands before backup and restore* rule is about — was reported as **depending
  on WO-1.6**, which in fact waits on it. Both were already `✅ DONE`, so nothing was ever gated
  wrongly. That was luck: the same line between two open work orders is a cycle, and the gate would
  have called the ordering satisfied while pointing the wrong way down it.

  **The fix is to the class of defect, not to the field.** The boundary between one header field and
  the next is now a *position* — the start of a header line, or a `·` — rather than a closed list of
  names. Previously any field the script had never heard of was absorbed into whatever field was
  written above it, silently changing what that field meant. `**Blocks**` and `**Target**` are now
  fields in their own right, reported to the reader and acted on by nothing. And a field with **no
  row in the field table** is named by the gate as unread, instead of quietly editing its neighbour.
  That last control is why this is a fix and not a patch: three fields — `**Amends roadmap**`,
  `**Blocks**`, `**Target**` — were each invented by a hand, absorbed in silence, and then found one
  at a time by a human reading the gate's output and thinking it looked odd. The fourth will announce
  itself.

- **WO-2.16 — `--self-check` states its precondition and checks it first, and a failing plant no
  longer loses its reason at 160 characters.** The self-check copies the trackers, and tracker drift
  is exactly what `--tick` refuses over — so a dirty tree meant two healthy plants were reported as
  failures. It now stops before planting anything, with the drift named. When a plant does fail, the
  subject's own `HELD` line and its cause survive into the output rather than being clipped.

  **The `next` plant no longer depends on what the live running order happens to contain** — its
  fixture row sits above every real row. It had been red since the Ship 2 table was written, for a
  reason that was never a defect in `next`, which is the failure mode a self-check is most vulnerable
  to: a control that goes red for a reason the reader learns to dismiss is worse than no control.

- **WO-2.13 — the totals are computed once per render, and a stale row nobody had reported is
  gone.** The registry recomputed every student's counts inside the per-row loop: `attendanceTotals()`
  walked the whole `doc.attendance` array once per name, and `meetingDates()` rebuilt the class's
  meeting list twenty-seven times to answer one question. It now runs as a single shared pass per
  `renderAttendance()`, folded over the roster, and `meetingDates()` is called **twice** — counted at
  runtime, not read off the source.

  **Measured on the owner's machine, same harness and same fixture both sides** — 875 records, 175
  meetings, 27 rows, median of nine consecutive renders. Before **40.10 ms** and **32.80 ms** across
  two runs; after **9.20 ms** both runs; **3.6–4.4×**. The before column came from a detached `HEAD`
  worktree with this branch's `verify-shell.mjs` copied into it, so the only thing differing between
  the two numbers is `src/attendance.js`. Two before-runs are recorded because that column carries
  real spread and the after column does not. The 76 ms this work order was written against does not
  reproduce here — a shifted baseline, not a discrepancy, and the pair above replaces it.

  **The speed is not what this work order proved.** Run against the pre-refactor tree the new
  regression goes red, and what it catches is a filtered-out row reading `Quarter 1 · P 87 · T 1 ·
  A 2 · E 0 · D 0 · 98%` both before *and after* a mark — stale — while the detail panel beside it
  repaints correctly. That defect was already shipping. It is invisible at `filterCode === 'all'`,
  which is the only configuration the first implementation round was ever checked in, and it takes an
  ordinary teacher action to reach: filter to one mark, open a student's detail, change that
  student's mark. Acceptance asked the detail panel and the class line to stay byte-identical, and
  they do; the row was never inside that sentence. **A pure refactor that fixes something was not
  reviewing itself honestly** — the fix is real and welcome, and it is also evidence that the
  original code path had no coverage under an active filter.

  **`stateOf()` is still the only meeting predicate and `readingOf()` still the only cell reader.**
  The fold calls them; it does not reimplement them. A hand-rolled loop testing `record.exception`
  directly would have been quicker to write and would have put the precedence rule in a second
  place — which is the arrangement WO-2.4 exists to hold together.

  `tools/verify-shell.mjs` 400 → **405** checks, zero skipped, and the five new ones were proved by
  running them against the pre-refactor tree rather than by reading them. One soft spot is recorded
  at the assertion itself: the call-count check is `calls === null || calls === 2`, so it would go
  quietly green if the counting exports were ever dropped. It measured `2` here, so it is not vacuous
  today.

  **`sw.js` cache stayed at `v30`, which this work order did not notice and the next entry fixes.**
  `src/attendance.js` is in `SHELL`, and the rule written at the top of `sw.js` is to bump `CACHE` in
  the same commit that changes any file in it. WO-2.4 broke it first; this work order broke it again.

- **Three shell files had drifted past the service worker's cache name, and the installed app would
  have kept the old ones.** `sw.js` says it in its own header — *"bump `CACHE` in the same commit"* —
  because `activate` deletes every cache that is **not** the current one. The name is the version, so
  an unchanged name is not a stale deploy that eventually catches up; it is a deploy that never
  happens. `CACHE` had sat at `planbook-shell-v30` since WO-2.3 while `index.html`,
  `src/attendance.css` and `src/attendance.js` all changed underneath it, across WO-2.4 and WO-2.13.
  Now `v31`.

  **What an installed iPad on `v30` was actually holding was the pre-WO-2.4 app** — no counts, no
  attendance percentage, and none of WO-2.13's fix. That is the device Ship 1 goes live on, and it
  would have gone into WO-G1's rehearsal serving code from two work orders ago. A rehearsal against
  the wrong build passes or fails for reasons that have nothing to do with the app.

  **Neither existing tool could see it, for the same reason.** `verify-shell.mjs` drives a real
  browser over a live local server, where the newest file on disk is always the file served — the
  service worker's cache is the one layer a live-network harness is structurally unable to observe.
  `wo-sweep.mjs` never asked. So the miss survived two work orders, two verifier passes and a green
  405-check run, and was found by writing a changelog entry and going to look up the version number.

  `tools/wo-sweep.mjs` gains the check: **since the commit that introduced the `CACHE` string sw.js
  carries right now, has any file in `SHELL` changed?** It asks git across commits rather than only
  the working tree — a working-tree check would have gone green on the very defect that prompted it,
  both offences having already been committed, which is the failure this repo keeps re-learning. It
  reads `SHELL` by the single-quoted-string parse `sw.js` documents, honouring the apostrophe warning
  in that header rather than re-deriving it. A `CACHE` value in no commit at all is a bump sitting
  uncommitted ahead of the commit that will carry it, and passes. Proved by running it against the
  committed `v30` tree, where it names all three files and exits non-zero, rather than by reading it.

  `tools/wo-sweep.mjs` 11 → **12 checks**. It stays a grep-shaped check in the grep-shaped tool, per
  `plans/verification-tooling.md`: the browser cannot answer this one, and git can.

- **The accommodations-in-storage check went red about the clock, roughly one run in ten.**
  `tools/verify-shell.mjs` asserts that nothing sensitive reaches `localStorage`, and part of that is
  searching a JSON dump of every stored value for the three plan words — `IEP`, `504`, `ELL`. `504`
  is three digits, and every epoch-millisecond stamp we write is thirteen of them; on 2026-08-08
  `planbook_lastBackupAt` held `{"2026-2027":1786195504308,…}` and the check failed on a timestamp.

  **The reason this was worth stopping to fix is what the failure teaches.** It is not a flake in a
  cosmetic check — it is a red on the single check whose subject is accommodation data leaking into
  storage, and the remedy that works is to run it again. A control that goes red for a reason the
  reader learns to dismiss is worse than no control, because the dismissal is what survives; the next
  time it means something, the response is already trained.

  The three plan words are now matched with a word boundary, **in the storage check only.** A real
  leak arrives there as JSON, where a plan value is always delimited — `"504"`, `"plan":"504"`,
  `has a 504 plan` — so the boundary cannot hide one; a thirteen-digit number has word characters on
  both sides and no longer matches. The screen checks keep plain substring matching on purpose:
  `innerText` runs adjacent nodes together, so a real leak can land as `504Smith` with no boundary at
  all, and tightening there would have been a way to miss one. Substring on screen, boundary in the
  store, and the difference is written down at the matcher.

  Checked against nine cases rather than a green run — the two collisions that used to fire, and six
  shapes a real leak takes, all still caught. A passing harness run proves nothing here, since the
  bug only appears when the clock cooperates.

### Added

- **WO-2.14 — a work order can now be claimed, and a tick can be refused.** `tools/wo-gate.mjs`
  grew `--start` and `--release`, and `--tick` grew a conscience.

  **A dispatch claims its work order before the brief is written.** That is what finally arms the
  "already 🔨 IN PROGRESS" guard the gate report has printed since the beginning and has never once
  been able to fire — WO-2.4 ran two Codex rounds, a correction and two verifier passes while the
  tracker said nobody had started it. A claim writes one status line and moves no dashboard, because
  a claim is not progress; the dashboards count `✅ DONE` and nothing else. `--release` puts it back
  when a dispatch dies, and `next` names every claimed row it steps over — with the command to
  release it — so an abandoned claim cannot quietly delete a work order from the running order.

  **`--tick` now reads the work order's own Acceptance list before it writes anything.** One box
  still open and it writes `🔨 IN PROGRESS` instead of `✅ DONE`, names the lines that held it open
  by file and line number, and leaves the roadmap boxes and both dashboards alone — an unfinished
  work order closes nothing. It exits non-zero under a third verb, `HELD`: nothing failed, the tool
  wrote what was true, but the caller asked to close a work order and it is not closed.

  **Landing at 🔨 with 👤 lines owed is what this project actually does** — WO-2.1, WO-2.11, WO-2.12
  — and until now that status was hand-edited every time, because the tool could only write done. At
  WO-2.4 the offered maintenance would have stamped `✅ DONE` on a go-live blocker with two lines
  still owed to the owner. That was caught by reading the source, which is not a control. The old
  script was run against the same planted state to confirm it: it stamps done over an open box,
  closes the roadmap line, moves both dashboards, and exits 0.

- **WO-2.4 — the counts, and a percentage that agrees with the app it replaces.** Under every name
  on the registry, and on a line above the grid: how many meetings the class has actually recorded,
  each student's P / T / A / E / D, and a rate. Per term where the term has dates, and per year
  always.

  **The formula was not ours to choose.** `(P + T + E + D) / (P + T + A + E + D)` — excused absences
  and dismissals sit in the *numerator*, so being out sick with a note does not damage a student's
  rate. The owner reads both apps' numbers this year and they have to agree, which makes this a
  compatibility requirement rather than a design decision. It was checked against Roll Call!'s
  per-quarter sheet formula at `src/bridge.gs:625-626` — against the source, not against this
  project's description of the source, which is a distinction that earned itself below.

  **The denominator is recorded meetings of that class, never calendar days.** A class met if it has
  an attendance record with no exception, asked through the one predicate every count already runs
  through. Dropped days, school-wide days off, and days nobody has taken yet are absent from both
  halves of the fraction. A denominator built from dates looks right in September and diverges by
  November.

  **Unconfirmed folds into absent — here and nowhere else.** `U` is not a sixth mark, never appears
  in a displayed count, and a finished class contains none of it. But in this percentage every `U`
  sits in the denominator beside the absences, because the alternative is a rate that flatters a
  class nobody finished taking. The consequence is worth knowing before anyone hand-counts:
  mid-marking, every student not yet reached reads as an absence.

  **A student with no recorded meetings says so.** `percent` is `null`, not zero, and the line reads
  "No recorded meetings" — because week one is exactly when a confident `0%` would be read as a
  fact about a child rather than about an empty ledger. Terms ship with blank start and end dates,
  which is a valid state for a teacher setting up in August, and the line is honest about that too
  rather than labelling a whole year "Quarter 1".

  **Roll Call! turned out to disagree with itself, and the divergence is its.** Its per-quarter sheet
  formula is the one above; its year roll-up at `src/dashboard.html:4058-4073` computes
  `(P+T)/(P+T+A+E)` — `E` dropped from the numerator, `D` gone entirely. So Planbook's year figure
  matches Roll Call!'s *quarters summed*, not its year badge, and the comparison to run is quarter
  against quarter. Found by reading the reference implementation while verifying, not by anything
  failing. It is recorded in `TESTING.md` as a permanent fact about the old app rather than a
  one-time setup note, because the next person to compare the two will otherwise find a bug that
  isn't there.

  *And then there is what the harness did.* This work order failed verification twice, both times in
  its own fixtures rather than its arithmetic, and in opposite directions: first an assertion that
  demanded a percentage be simultaneously 100 and 90.9, which could never pass; then a guard added
  to fix it that skipped all ten checks on a fixture that had no terms, which could never run and
  reported exit 0 for it. **A check that cannot fail and a check that cannot run are the same defect,
  and only one of them shows up in a summary line.** The fixes went in with the close: the front door
  is a real check rather than a silent return, and the meeting window asks for ten days rather than
  three — at three it never reached the dropped day, so a function that ignored dropped days would
  have passed a check named for counting meetings rather than days.

  The owner ran the hand count against a real class and a completed Roll Call! quarter on
  2026-08-08. The two agreed.

- **WO-2.3 — days off and planned drops, typed in once, ahead of time.** A **Days off** panel —
  reachable from the class grid's header, from the 📅 in any covered column, and from the action row
  of the class screen itself — where a holiday, a break or a planned drop goes in as one entry. Two
  kinds: **No school**, which covers every class, and **a planned drop**, which names the classes an
  assembly is stopping from meeting. A date, an optional second date, and a title. Thanksgiving is
  one line, not fifteen.

  **Nothing typed on that panel is written into attendance, and that is the whole design.** The
  registry *reads* the calendar when it paints; it never copies an exception onto a record. Copying
  is the obvious implementation — five classes across a three-day break is fifteen rows and the
  marking screen would have needed no changes at all — and it is the one thing this shape exists to
  prevent, because the copy is a second source of truth. Shorten the break by a day and the stale
  rows survive it, each one asserting that a class did not meet on a day it did. Because there is no
  copy, **deleting a holiday puts every day it covered straight back to "not taken yet"** — there is
  nothing to go and unpick.

  **A day with attendance actually recorded on it stays a meeting.** A snow day is added the morning
  after, retroactively, over dates that may already hold a real period. The predicate answers the
  record *before* it consults the calendar, so nothing the panel can write is able to void a mark —
  the protection is structural rather than a check somebody has to remember. What the teacher gets is
  the other half: a dialog naming every period that keeps its marks, raised only when there is
  something to protect, because a dialog that appears every time is a dialog that gets tapped
  through. It warns rather than refuses, deliberately — Monday and Wednesday of that snow week are
  still legitimately closed, and an app that will not record a two-day closure because one period was
  marked in the middle of it is an app she works around.

  **A covered day says a fourth word.** Not "Didn't meet" — the teacher's own title, shortened to
  what a 72px column holds — and it is drawn in the dropped column's quiet grey made **solid**
  instead of dashed. The two mean the same thing about the class and different things about where
  the undo lives, and the undo is what she is reading that chip to find: a dropped day is taken back
  with the ↩ on the registry, a covered day is taken back on the panel that authored it. So a covered
  column's control is a **door rather than an undo** — removing the event affects every class on
  every date of its range, which is far too much to hang on a glyph in one class's column head.

  *And then it met a classroom.* Every acceptance line passed on the desk and again on the owner's
  iPad, and the sitting still sent back **five defects that nothing green had caught** — then a sixth,
  against the fix for the largest of them. Worth naming because of what kinds of thing they were: two
  were layout under a real coarse pointer, one was the software keyboard, one was a design rule that
  only looks wrong once a thumb is doing the work, and one was a hole nobody had noticed because the
  feature that opened it had shipped the day before.

  **Future days off could be set and not looked at.** The registry's window ended at today — there
  was no index that could even name tomorrow — so a break entered in September could not be checked
  by going and looking at it. The grid now pages **forward** as far as the last thing on the
  calendar, and stops there rather than running on into empty weeks: past the last holiday there is
  nothing to see, and a screen that pages forever is one where the teacher cannot tell the end from a
  hang. With nothing scheduled it stops at today, exactly as it always did. A day ahead of today
  draws locked cells, no unlock, and says **"Ahead"** in neutral grey rather than "Not taken" in the
  alarm amber — reading next week is not five jobs you forgot. **What did not move is the write.**
  Every writer still refuses a date after today outright, which is precisely why the columns could be
  opened up at all: the block was never in the rendering.

  *That change then broke a rule it had no obvious connection to, and it is worth the sentence.*
  `Later ▶` was disabled by one test — *are you at the forward end* — and for as long as the forward
  end was today, that test also answered *are you in portrait*, because portrait pins the screen to
  today. Once the end could be next week the two questions came apart, and the button lit up on the
  one screen that refuses to page: live, tappable, and discarded by the pager. **A control with two
  independent reasons to be off needs both of them written down**, which is the general form of it,
  and the one above it — `Earlier` — had only ever needed the one. Caught on the iPad within the
  hour and fixed the same day.

  **"Days off" spilled out through its own border on the iPad**, and nowhere on the laptop. The touch
  pass gives every action button `min-width: 44px`, which *replaces* the `min-width: auto` a flex
  item gets for free — and that auto was the only thing stopping a `nowrap` button from being made
  narrower than its own label. A shrunk nowrap button does not reflow; it overflows. Every 44px check
  in the harness stayed green through it, because the button really was 44px and really was wrong,
  which is why the new check measures content against box rather than measuring the box.

  **The form now empties itself after an add**, and the iPadOS trap that was the original reason for
  leaving the dates in place is answered rather than avoided: the field is discarded and rebuilt, the
  same fix the term dates already use, so the day just used can be picked again on the first tap.
  **Picking a start date carries the end date with it** — the second date is almost always the first
  one. And **focus goes to the button rather than back into the title field**: focusing a text input
  summons the software keyboard, which comes up over the bottom half of the screen, which is where
  the list the add just changed lives.

  **The way to the calendar is now on the class screen too**, past the controls that write. It was
  reachable only from a covered day — the one day you have no reason to go there, because the thing
  is already done — while the tap that actually wants it is *"we are off next Thursday"*, made
  standing in the room with a class open. It sits at the far end of the action row, held away from
  the three controls a teacher aims at with students walking in; it writes nothing and acts on no
  day, so it is not one of them.

  **One consequence stated rather than discovered:** a covered day is read-only, so a class that
  genuinely met on a school-wide day off cannot be recorded from the registry. The escape is the
  calendar — narrow the range, or change the kind to a drop that names classes. That was chosen over
  leaving the cells live, which would let one mis-tap invent a meeting on Thanksgiving.

  **Two sittings on one day**, and that is the shape of this work order rather than an accident of
  it. The first found five things behind a harness that was entirely green, and the fix for the
  largest of them introduced the sixth — a change that opens a new axis on a screen re-opens every
  rule that was phrased against the old one. The second closed all eight checks over all six.

  `tools/verify-shell.mjs` 366 → **389** checks, zero skipped — thirteen with the work order and ten
  more with the punch list — and `sw.js` cache v28 → v30. Nine mutation proofs. The one that earns
  its keep is copying the event onto attendance records inside the writer: **ten of the twelve new
  checks go red and nothing visible changes at all.** The columns still go grey, the cards still say
  "No school"; the only thing that gives it away is `doc.attendance` no longer matching itself.

- **WO-2.12 — portrait shows today; landscape shows the week.** The registry now draws **one day
  column in portrait — today's** — and six in landscape. Held at the classroom door the screen is for
  marking the period walking in; the six-day window is something you read at a desk, and you turn the
  iPad for it. Turning it repaints straight away: no reload, no tap, and the mark you just made stays
  where you put it.

  This replaces the width budget WO-2.8's hall-pass column forced on the grid, which had been quietly
  taking day columns away — four on a 768pt iPad, five on an 11″. With only today's column to pay for,
  the name column stops competing for width and full surnames fit without an ellipsis.

  **The orientation is the signal and nothing else is.** A browser window dragged narrow is still
  landscape and still shows its week, because a teacher at that window is at a desk reading days. There
  is no toggle and there will not be one — a preference to override this is a setting nobody finds and
  everybody has to maintain.

  The cost, stated rather than discovered: **backfilling a past day needs a day column, so correcting
  last Tuesday means turning the iPad.** *Earlier* and *Later* are greyed out in portrait and their
  tooltip says so — the rotation is the route, and now the screen tells you that rather than leaving
  it in a work order.

  *One defect this opened and closed in the same pass.* Which day you are editing is module state and
  survives a repaint, so unlocking Tuesday in landscape and turning the iPad upright left the screen
  editing a day that was no longer drawn: every cell in today's column read-only, under a banner naming
  a day that is not there. A teacher at the door could not mark anybody, and nothing about it would
  have looked like a rotation bug. A turn now takes the same exit a page-away already took — the strip
  saying which day you are editing is only honest while that day is on screen.

  *And then the turn itself had to be re-cut, hours after it shipped.* On the owner's own iPad the
  first turn worked and the second did not; a reload restored the week, and the next turn did nothing.
  The arithmetic was never wrong — 359 desk checks were green over a build that failed at the door —
  and the **trigger** was, in two ways no headless Chrome can produce. A media-query listener whose
  query object nothing holds a reference to can be garbage-collected on WebKit, taking the listener
  with it, which is exactly "worked once, then never again"; and iOS reports the pre-turn window size
  while the change event is being delivered, so the repaint measures the orientation the device just
  left and redraws what is already there. The trigger is now the media query **plus** `resize` **plus**
  `orientationchange`, each looking three times — now, next frame, and once more after the rotation
  settles — and the cost of listening to all of them is paid by a guard that compares the count it
  would draw against the count on screen and touches nothing when they match. That guard also answers
  the original argument against `resize`: a window dragged across the whole budget repaints on the few
  widths where the answer changes and does nothing on the rest. It falls out of that fix that a laptop
  window dragged narrower now redraws the grid where before it needed a reload.

  *And paging was re-anchored, on a second report the same day.* Page back three windows in landscape,
  turn the iPad, and the screen showed **the 4th** rather than today. Where you are in the past was
  counted in *windows* — so the number standing for your position got multiplied by however many
  columns were on screen, and a window is six weekdays wide in landscape and one in portrait. Three
  taps back meant eighteen weekdays in one orientation and three in the other, and turning the iPad
  silently moved you four weeks. It is counted in **weekdays** now, while *Earlier* still steps a whole
  window at a time — so "two taps is two weeks back" is unchanged and nothing moves under you when the
  width changes. The quiet version of the same bug is gone with it: a browser window dragged from six
  columns to five used to slide you two weekdays sideways, and now it just shows fewer days of the
  same stretch. **Portrait no longer pages at all** — it shows today, which is the whole point of it,
  and turning the iPad is how you reach anything else.

  `tools/verify-shell.mjs` 349 → **366** checks, zero skipped, with nine mutation proofs behind the
  new ones; `sw.js` cache v25 → v28.

- **WO-2.11 — the pass banner, and cancelling a pass issued by mistake.** A band above the registry
  grid carries one card per student who is out of **this** room: their name, the type, the time they
  left, `✓ Return`, `✕ Cancel`, and a note field. Before this, the only way out of a mis-tapped pass
  was Return — which appended a trip that never happened to a log that is append-only by rule and
  read by Phase 4 as a signal. WO-2.8 shipped naming that as a go-live blocker; this closes it.

  **Cancel writes nothing.** Not a zero-minute trip, not a corrected entry — nothing. The student
  never left, so there is no trip to record: `passes` is byte-identical after the tap and the slot
  against the per-class cap of three frees immediately. This is the one exception being carved into
  the append-only rule and it must not become two, so `cancelPass()` is addressed by class and
  student and **never names the history array at all** — it cannot reach a pass that has already
  been returned even if asked by that entry's own id. Correcting a finished trip stays a job for the
  history view.

  **Cancel lives on the card and nowhere else.** The Passes column is 160px and already holds three
  targets; a fourth beside Return is how a thumb aiming at Return destroys a real trip's minutes.
  Roll Call! puts cancel on the card for that reason and Planbook does the same. Both Returns — the
  card's and the row's — call one writer, and the two surfaces repaint together.

  **A pass can carry a note**, typed on the card: *went on to the counsellor*, *third time today*.
  It rides onto the log entry when they return, and goes wherever the pass goes — nowhere — if the
  pass is cancelled. No note means no `note` key at all, the same shape rule a mark cell's note
  follows.

  The banner is scoped to **the class on screen**. A pass left open in period 2 is not hidden by
  that — its own row in period 2 still shows a Return and the time out — but it is not noise on the
  screen you are standing in front of, naming students from a room you are not in. The band sits
  above the grid rather than beside it, so it costs the registry no day columns; the portrait width
  budget is already tight and WO-2.12 is about to spend it.

  *The card was then re-cut against Roll Call!'s own.* The first build kept the predecessor's card
  **shape** and re-derived everything else — a light amber card where the original is a dark band
  with an orange edge, no avatar, the name sharing one line with the type chip and the clock, and no
  place held for the elapsed count. The owner caught it against the running app on 2026-08-07. Both
  apps are hers; re-deriving a layout that a year of classroom use had already tuned is retreading a
  settled decision, not designing. The card now takes `dashboard.html`'s structure, measurements and
  colours: avatar, name over a quiet meta line, the elapsed clock's slot, then filled-green Return
  and outline Cancel, note field beneath. One rule deliberately not copied — Roll Call!'s note input
  suppresses its focus ring, and this project forbids that anywhere; the departure is commented where
  it happens. The general rule is now in `CLAUDE.md` under Reference implementation.

  *And then the card was made to fit its one row on a thumb.* A second iPad sitting found three open
  passes drawing **two rows of buttons in landscape and three in portrait**, while the desktop
  layout — same markup — was already correct. The cause was entirely in `@media (pointer: coarse)`:
  the info block pinned to full width leaves the buttons nowhere to go but downward, and a Return set
  to grow then takes the rest of the line and puts Cancel on a third row. Both rules removed. Two
  things bought back the width that made them seem necessary: **the type chip lost its emoji** — the
  row's three pass buttons carry glyphs because they lost their words to a 160px column, but this
  chip kept its word, so the glyph was saying the same thing twice — and the two buttons went to
  equal, tighter padding. The 10px between Return and Cancel did not give; that gap is the one this
  work order exists to protect, and it is now asserted rather than assumed.

  **What is still missing on purpose:** the elapsed counter itself. Its place on the card is held
  open, but a clock that ticks is the thing iOS stops ticking when it suspends a backgrounded PWA,
  and that trap belongs to WO-2.9 along with overdue alerts and pass history — cut to Ship 2.

  `tools/verify-shell.mjs` 330 → 349 checks, zero skipped; `sw.js` cache v22 → v25. Seven mutation
  proofs, including the two the work order named as traps — cancel written as Return with
  `minutes: 0`, and a `cancelPass()` general enough to delete a returned entry — go red as designed.
  An eighth was added with the one-row fix: putting the two wrap rules back turns the new check red
  at 139px against a 47px tallest child, which is the three-row card exactly as it was reported.

- **WO-2.8 — hall passes: one tap out, one tap back, and the app does not forget who is out.** The
  registry has a **Passes** column between the name and the day columns. 🚽 Bath · 🏥 Nurse · ⚡ Quick
  sends a student out and records the time they left; **Return** brings them back and writes down how
  long they were gone. Three students at a time **per class**, and at that limit the buttons grey out
  and the screen says why in a sentence — a greyed control with no explanation is a dead control.

  **An open pass is stored, not remembered.** Close the app, drop the iPad, force-quit it from the
  app switcher, come back after lunch: whoever is out is still out, with the time they left beside
  their name. This is the one place the feature deliberately does **not** copy Roll Call!, where
  active passes live in a module variable and vanish on reload. Here the pass is in the year document
  and reaches IndexedDB on the same save as everything else. It is a safety property, not a
  convenience — an app that loses track of a child who is physically out of the room cannot say so,
  because it no longer knows.

  **A pass never changes anybody's attendance.** A student at the nurse was present. The single
  exception is a dismissal: marking someone **D** while they are out closes their pass, and taking
  the **D** back opens it again with the original time. Both halves only apply to today — a `D` typed
  onto last Tuesday says nothing about who is in the corridor now.

  Passes are their own two collections rather than entries in the existing `log`, and the reason is
  disclosure rather than tidiness: `log` is the outreach record that Phase 4's cooldown and Phase 5's
  templates read, and a bathroom trip sitting in it is one missing filter away from going home to a
  guardian. `openPasses` holds what is happening now, `passes` is the append-only history, and both
  are keyed by student id, so renaming a student neither orphans their passes nor attaches somebody
  else's. `MIGRATIONS[2]` takes documents from schema 2 to 3 by seeding the two collections empty;
  running it twice is byte-identical.

  *Two things to know.* **There is no way to cancel a pass issued by mistake** — the only exit is
  Return, which records a trip that did not happen. That is booked as WO-2.11 and is a go-live
  blocker. And **the new column costs the portrait grid a day column**: an 11″ iPad held upright now
  shows five days instead of six, a 10.2″ shows four, and landscape and every laptop still show six.
  Turn it sideways for the full week. WO-2.12 replaces that trade with a better one — portrait shows
  today, landscape shows the week.

  `tools/verify-shell.mjs` 314 → 330 checks, zero skipped; `sw.js` cache v21 → v22.

### Added

- **WO-1.13 — `<main>` holds views now, and the header row that always looked like navigation
  finally is.** `selectClass()` wrote the `openClassId` preference and repainted the tab strip, and
  that was all it did, because there was nowhere in `<main>` to go: one panel, "Your classes", that
  nothing ever swapped. WO-1.6's own note in `index.html` had called the header class row "the app's
  navigation rather than a styled strip" — it was never navigation, and no work order between them
  noticed.

  `<main>` now holds sibling views toggled by `.hidden` (`src/views.js`, 88 lines — not a router and
  not a framework), which is the shape Roll Call! has used all along. The home grid became
  `#homeView`, one view among several rather than the only thing there is, and **WO-2.1's attendance
  grid moved out of `attendanceModal` into a main-area view, rendering unchanged** — a re-parenting,
  not a redesign.

  **The cost landed a phase later, which is what makes this a defect and not a taste.** Attendance
  needed somewhere to live, the only established pattern was `openModal()`, so the marking screen
  opened as a dialog *on top of* the class cards it had just made irrelevant — and the app carried
  **two** class selectors, the header tabs and the home cards, both feeding one invisible variable
  and neither one going anywhere. The owner found it immediately and asked why the panel was not the
  screen. We had lifted Roll Call!'s modal components and its visual language and left its view
  architecture behind; `CLAUDE.md` says to lift from Roll Call! rather than hand-design, and this was
  the second defect in a single day traceable to not having done that.

  **The owner's call, recorded because it is a product decision and not a build one: cards enter,
  tabs switch.** The class tab strip is not drawn on the home view at all — there, the cards are how
  you enter a class and a tab row duplicating them *is* the defect. On the class view the strip is
  the fast switcher between classes, the job it can do that the cards cannot, because the cards are
  not on screen then. The two are never visible at once meaning the same thing.

  *The first pass answered a third way*, recasting cards-and-tabs as "two renderings of one control"
  by analogy with `data-class-manage`'s three doors, and then ticked its own box on it. The analogy
  is where it went wrong: three doors onto a modal are three ways to reach one **task**, while cards
  and tabs were two ways to reach one **place**, both on screen simultaneously. The verifier failed
  the line and referred it up rather than accepting it, which is the behaviour that was supposed to
  happen and did.

  `sw.js` cache v15 → v16, with `src/views.js` added to `SHELL` in the same commit that created it.

  *Entered 2026-08-08, two days after the work landed.* The standing obligation is that a changelog
  entry goes in as the work lands; this one did not, and the omission was invisible until WO-G1's
  "`CHANGELOG.md` current" gate was actually checked against the file rather than assumed.

### Changed

- **WO-2.10 — an unmarked student now reads as absent, and the first tap means "present".** The
  registry's mark model was backwards for how the owner stands in a room, and two complaints on
  2026-08-06 said so: a cell started on `?` and the first tap jumped to `A`, so confirming a student
  *present* cost four taps round the cycle; and tapping one student took the whole class, flipping
  every other `?` to `P` at once, so there was no way to tell who had actually been looked at.

  A new code **`U` — unconfirmed** is written for every student when a class is first touched and
  deleted as each student is confirmed, so the count of people still to account for is real and on
  the home card. One tap now moves **one** cell and no other. The cycle reads `P → A → E → T → D` and
  returns to `P`, never back to `?` — un-confirming is a deliberate act with its own control, not a
  place the cycle lands. Underneath all of it: a teacher pulled out mid-period leaves an honest
  record that says "I had not accounted for these students", instead of a silent room full of `P`.

  **A class nobody has touched still has no record at all.** Initialization is an act, not a side
  effect of arriving on the screen — otherwise every class the teacher merely *looked* at would
  become a meeting that happened, and "did the class not meet, or did I forget?" is the question this
  screen exists to answer.

  **Every `marks` cell is an object now** — `{ code, at, note }` — where it used to be a bare code
  string. That is what buys the other half of the work order: tardies and dismissals carry an `at`
  timestamp stamped by the app, drawn under the glyph as `8:14a` and spoken in full, with no report
  anywhere that resolves it. Notes attach per mark, per student, per date. Times are stored with a
  real UTC offset and never as `Z`, because a mark read back in a different offset must still say the
  minute the student walked in.

  **The two changes are folded into one work order on purpose.** Both rewrite every reader and writer
  of `marks`, and shipping them in sequence would have migrated live student data twice — the second
  time over a real term, weeks after go-live. `MIGRATIONS[1]` takes documents from schema 1 to 2:
  bare strings become objects with their codes intact, no `at` is invented for a mark that never had
  one, empty-string cells are dropped, and applying it once, twice or three times is byte-identical,
  so a re-run cannot produce `{ code: { code: 'A' } }`. It runs on restore as well as on open, which
  matters because every backup already on the teacher's disk is a schema-1 document.

  `tools/verify-shell.mjs` 282 → 299 checks, zero skipped; `sw.js` cache v19 → v20.

- **The 720px cap was lifted from the wrong half of the stylesheet, and the iPad kept it for three
  hours.** `.attendance-panel`'s dialog-era width had already been overruled and removed from the
  base rule — with a comment saying not to put it back — but an identical `width: 720px` was still
  sitting in `src/attendance.css`'s `@media (pointer: coarse)` block. A fine pointer never reads that
  block, so the change landed on the laptop and **never reached the only device it was for**.

  What it cost was the new note panel. The grid's own columns want 711px — a 279px name column plus
  six day columns at 72px — against 680px of panel body, so the wrap's `overflow-x` safety valve
  engaged and the note field sat **16px past the right edge**. Identically in both orientations,
  because a fixed panel width makes the geometry the same whichever way the iPad is held: rotating to
  landscape left 288px of screen unused and changed nothing. Present, absent and at-an-event were the
  worst of it; tardy and dismissed escaped only because their longer mark chip ("Tardy at 8:14a")
  wrapped the field onto a line of its own.

  Two rules fix it and they are not interchangeable. `.attendance-panel { width: 100% }` in the
  coarse block gives landscape the room outright. `.attendance-name { max-width: 256px }` is what
  clears portrait, where even the whole screen is 8px short: the cell is `nowrap`, so its min-content
  is the entire name laid flat, and a table cell's min-content is a floor the browser widens the
  whole *table* to honour. 256px is the arithmetic — 688px of body less six 72px columns. The cap
  truncates nothing on its own; it releases the floor, and the column still takes 512px in landscape
  where there is room.

  **The trigger was name length, which is why no fixture had ever caught it.** The harness types
  short names; "Delacroix-Nguyen, Xiomara" is 279px and real rosters are full of them. The first
  regression check written for this passed with the fix fully reverted — it was measuring a screen the
  defect had never been on. It now writes the long name in deliberately, asserts that precondition,
  and renders *after* each resize, because `dayColumnCount()` reads `window.innerWidth` when the grid
  is painted rather than when it is read, and a grid painted at the previous section's 390px keeps
  three columns at 768px. Reverting either rule now turns it red.

  Two things a reader of that file should know. The name column truncates in portrait for the first
  time — the ellipsis and the full name on the row's `title` were built for this moment and nothing
  had ever made them engage. And the coarse block's `.attendance-day { width: 54px }` is a dead rule:
  the base `min-width: 72px` beats it, so the column is 72px, and doing the arithmetic with 54 is
  what made the cap look safe in a comment that confidently claimed six columns were 324px.

  `tools/verify-shell.mjs` 299 → 314 checks, zero skipped; `sw.js` cache v20 → v21.

- **Four Codex failures were one missing directory, and Codex is back in the rotation.** WO-1.4,
  WO-1.6 and WO-1.7 all died at exec time on `codex-windows-sandbox-setup.exe: program not found`,
  and the WO-1.12 probe made it four. Every one of them named the same file, and nobody had gone
  looking for it *as a file*: it lives in `codex-resources\`, a directory sitting beside `bin\` in
  every installed standalone release, and that directory was never on `PATH`. `codex.exe` resolving
  from its own separate launcher install proved nothing about whether its helper spawns could find
  each other by name — which is exactly what "helper failures across read, `apply_patch`, and exec"
  had been describing four times over, in a vocabulary that read as *the runner is down again*.

  **The fix is set inline in the same command as every `codex exec` call, not persisted.** A
  registry-level `SetEnvironmentVariable` write was tried first: it lands correctly and then does
  nothing, because a session already running when it was written has already built its environment
  block and does not re-read the registry for child processes. A dispatch cannot tell from the
  inside whether its own session postdates the change, so the persisted form is not safe to depend
  on and the inline one is. The `current` junction under `~\.codex\packages\standalone\` is used
  rather than a version string, so the fix does not go stale the next time Codex updates itself —
  the same silent staleness this repo keeps cataloguing everywhere else.

  The probe went **2 for 2 immediately after 0 for 4**, which is the exit condition
  `plans/work-orders/ROUTING.md` had already written down for the suspension, so WO-2.2, WO-2.3 and
  WO-2.4 return to Codex. The Because column is untouched in both directions: the rubric was never
  what failed, and the record of why those routes were right is worth more than a table that always
  agrees with the current state of the runner.

- **"Claude" was one destination where it should have been two, and Phase 1 paid for it.** The cost
  audit that prompted the hunt above put a number on the other half: WO-1.4, WO-1.6 and WO-1.7
  landed in the Claude column *by fallback rather than by rubric* — every one classified Codex on
  its own merits, moved only because the runner was down — and ran on Opus anyway, because the
  fallback had exactly one address. That is **433,460 output tokens, 36% of the phase's
  implementation**, spent at the top tier on work `ROUTING.md` had already judged not to need it.

  The route is now two questions: who, and then which tier. A Codex row that falls back goes to
  **Sonnet**; a row that earned the Claude column on its own merits — sensitive surface, convention,
  design lift, teacher-facing prose, a judgment trap, size `L` — still gets **Opus**. A fallback is
  explicitly *not* a re-rubricing: the reasoning stays in the Because column exactly as the ⏸ marks
  kept it, and a Sonnet fallback that fails the verifier twice is the signal to re-read the work
  order rather than to quietly raise the tier and run it again.

  **The verifier stays Opus, and is not a saving to go looking for.** It is 23% of pipeline output
  and looks like box-ticking, which is precisely what makes it the tempting cut and the wrong one:
  it is the only role asked to notice what is *absent*, and this pipeline's documented failure mode
  is a confident pass over nothing. Three defects escaped a green run in Phase 1 with Opus already
  reading them. The tier is a spawn-time override rather than an edit to the agent frontmatter, so
  every downgrade stays a deliberate act in one dispatch instead of a default somebody forgets to
  raise back.

- **WO-1.12 closed the two harness blind spots WO-1.10's verifier found, and corrected a claim
  about the harness that turned out to be wrong.** `tools/wo-sweep.mjs`'s coarse-block check now
  reads `git ls-files --others` alongside `git diff HEAD`, so an untracked stylesheet — the exact
  shape `src/home.css` took at WO-1.10 — is read in full instead of silently skipped. `verify-shell.mjs`
  gains a `homeVsDoc()` helper driven after all eleven `afterClassChange()` call sites — create,
  rename, reorder (up/down), archive, restore-from-archive, delete — 224 → 231 checks, zero skips.
  Six of the eleven were genuinely uncovered before this work order; three were already caught by
  existing checks, and the eleventh (delete) is offered only on an archived class already off the
  grid, so no `#homeGrid` read can tell the difference. `tools/README.md` had claimed a dropped call
  site "left every check in here green," which overstated the gap this closes, and is corrected to
  name the six branches instead.

  Both proofs were independently re-driven by the verifier rather than trusted from the
  implementer's report: a planted untracked CSS fixture with an uncovered coarse selector is now
  caught, and was not before; deleting each call site one at a time turns seven of eight drivable
  branches red, and the eighth was confirmed undrivable rather than assumed so.

  `afterRestore()` (`src/shell.js`) is not covered by the new checks — the restore fixture and the
  document it replaces hold the same single class, so a dropped redraw there is invisible to
  `homeVsDoc()` too. Left as a follow-up rather than folded in, since this work order's scope was
  the two blind spots named at WO-1.10, not a general audit.

### Added

- **WO-1.11 — back up every year on the device in one tap, not just the open one.** A second
  control on the backup panel, shown only when there's more than one year, downloads a single
  `.zip` holding one JSON file per school year — hand-written zip writer (`src/zip.js`), no
  dependency. Each year gets its own `lastBackupAt` stamp, so backing up one year no longer
  silences the nag for another. A year a newer Planbook build wrote gets no file, no stamp, and is
  named on screen with the reason instead of failing silently. The single-year download stays the
  fast path for the common case and is untouched. **Shipped as a zip, not the original design.**
  The first build downloaded one file per year in sequence; it failed completely on a real
  installed iPad, because iOS's native "Open in…" sheet is a context switch the page's JS does not
  resume after, so a download loop can never reach its second file. The single-hand-off zip design
  survived the same hardware test the sequential version failed.

### Changed

- **`plans/verification-tooling.md` corrected two claims WO-1.10 proved wrong, in place rather than
  deleted.** The document predicted that deleting the WO-1.2 component shelf would take
  `#aboutModal`, `[data-modal-open]`, and the `window.planbook` seam with it. None of the three
  lived in the shelf: the About modal and its `data-modal-open` hook were header markup all along,
  and `window.planbook` was kept on purpose — `src/shell.js` now carries that reasoning at the seam
  itself. Both wrong passages are marked "Superseded" with the correction beside them and the
  original prediction kept intact below, the same pattern the retired line cap already uses in this
  file. A decision record that is wrong about the architecture it describes is worse than silence
  about it.

### Added

- **WO-1.12 opened: two harness blind spots the WO-1.10 verifier found, neither an app defect.**
  `tools/wo-sweep.mjs`'s coarse-block check reads `git diff -U0 HEAD -- src\*.css`, which cannot see
  an untracked file — it missed all nine selectors in the new `src/home.css` at WO-1.10 and reported
  a pass based on `shell.css` alone, true about the wrong file. And `verify-shell.mjs` only re-reads
  `#homeGrid` after one of the eight `afterClassChange()` call sites, so a future missed wire-up on
  delete, reorder, create or rename would leave every check green while a screen goes stale. Neither
  is an app defect today; WO-1.12 exists so the gap is a plan rather than a memory.

- **The home screen — every class in one tap, and a frame built to be grown rather than rebuilt.**
  All classes on one screen as cards, six of them fitting an iPad portrait screen with 548px to
  spare, each one tap from the class it names. This is the owner's founding requirement and the
  screen that becomes Phase 6's glance page, which is why it is built now and grown: build the
  glance page before the things it glances at and you build it twice.

  **The cards are deliberately unfinished, and that is the deliverable.** Each one reserves 42px
  of empty space for Phase 2's today-state, Phase 3's ungraded count and Phase 4's attention
  count — no dash, no zero, no skeleton, nothing that looks like data that isn't there. The
  reserved *height* is the load-bearing part: a slot with no height reflows the grid the day it is
  filled, and the six-cards-in-portrait promise quietly stops being true in a work order that
  never touches this file. One renderer, `classCard()`, is the only place a card is built.

  A tap makes that class the open class through the header tab row's own hook, so the cards and
  the tabs are two views of one selection and cannot disagree about which class is open. A fresh
  document gets a real empty state that leads to the first class, not five blank cards — a grid
  that renders nothing and an empty state that says nothing are the same picture to a teacher on
  day one. The header gained the teacher's name in place of the strapline, which is the only one
  of its five required items that was actually missing; the other four were already there, and
  the save chip moved out of the deleted shelf rather than being added twice.

### Changed

- **`verify-shell.mjs` is re-pointed off the WO-1.2 component shelf, and the count went up rather
  than down.** Replacing `<main>` deleted the shelf that the modal, focus-trap and live-region
  checks were anchored to. Re-pointed at `#classesModal` driven through the real header control,
  201 → 209 checks with **zero skips** — the number that mattered was not the passes but the
  skips, because a run that degrades to announced skips is honest and still worthless. The
  `window.planbook` seam was kept rather than deleted: without it the harness has to keep its own
  copy of the id resolution, the parser and the visibility rule, which is a second truth to
  maintain against the first.

### Added

- **The roster — paste a class list, and keep the contacts that outreach will need.** The school's
  SIS has no usable export, so a roster arrives as text on a clipboard. That is the supported path
  rather than a fallback, and the paste box is built for what real paste sources actually contain:
  `Last, First` and `First Last` mixed in one list, tabs, ragged whitespace, trailing blank lines.
  The format is detected **per line**, not per paste.

  **The preview is the feature, not a confirmation step.** A per-line guess between `Van Dyke, Mary`
  and `Mary Van Dyke` is going to be wrong sometimes — both are real names and both are real
  formats — so the preview shows the split it chose as separate, editable first and last values.
  A wrong guess is caught before it commits, by the one person who knows which is the surname. Any
  row can be swapped with a single control, or typed over, or skipped. A count alone would have
  looked like it implemented this and would have caught nothing.

  **Re-pasting last week's list is a no-op, not a doubled roster.** Every preview row is one of
  three things and says which: new to the year, already in the year but not this class, or already
  on this class's roster. The third is off by default. The middle one is the case that matters
  structurally — a student already in the document is *linked* to the second class rather than
  copied into it, so a student in two classes stays one record with one set of contacts, and
  removing them from one class leaves the other untouched. That is a property of how students are
  stored, not a de-duplication pass afterwards.

  Each student carries nickname, graduation year, email and notes; repeatable guardians with
  relation, email, phone, language and a *contact first* flag; and a counselor. Phase 5's audience
  picker reads all of it from here, which is why it lives on the roster rather than waiting for the
  phase that sends the mail. Teacher settings — name, school, email, admin email, default-cc —
  land alongside it.

  Accommodations are deliberately **absent rather than stubbed**, and WO-1.8 adds them. A stub for
  the most sensitive data in the app is a shape someone later has to migrate, and a placeholder is
  exactly the kind of thing that gets wired to a merge field by accident.

- **Accommodations, medical needs, and behavior plans — on the roster, and discreet by
  construction.** A `supports` block per student: plan (IEP/504/ELL), a case manager, a review
  date, repeatable accommodation cards, medical needs, and a behavior plan. None of it shows on a
  list view without a deliberate tap — the roster carries a single generic dot for "something is on
  file" and nothing else, the same dot for every plan and every student, because a class roster
  gets projected onto a classroom wall and a color-coded plan indicator would turn that wall into a
  legible chart of who has what. The student editor's panel opens shut every time, including via
  Edit, and its fields are emptied rather than hidden while shut — a `display: none` block still
  full of data is readable from the DOM and the accessibility tree, which is the same disclosure
  with the painting turned off. One function, `supportsVisible()`, is the single choke point every
  read and write path consults; WO-1.9's presentation mode changes that function alone. The backup
  file and its UI now name this data as present, truthfully — it was always going to be backed up,
  and the notice said so before it was true.

- **Presentation mode — one toggle in the header, hit before the projector goes on, that
  suppresses every `supports` field app-wide.** Teachers project attendance and gradebook screens
  onto classroom walls; IEP status on that wall is a disclosure to thirty students, and remembering
  which screens are safe is not a plan. The toggle is obviously on when it's on — a filled button,
  `aria-pressed`, and a purple strip naming the mode, all readable from arm's length without
  reading the strip text. It changes exactly one function, `supportsVisible()` (the choke point
  WO-1.8 built), so every screen suppresses at the render helper rather than by a per-screen
  conditional — a roster opened while the mode is on shows no dots, no support text, and refuses to
  let the panel open at all, and none of the underlying data is touched by any of it. The state is
  a bare `planbook_presentationMode` boolean, nothing more, and it survives both a reload and a real
  app relaunch on iPad — installed, toggled on, force-quit from the app switcher, relaunched from
  the home screen icon, verified 2026-08-05.

  **The inheritance is real but not unconditional.** A screen that doesn't exist yet gets
  suppression for free the moment it asks `supportsVisible()`, which is the whole point of the
  render-helper approach. But a screen already on the glass when the toggle is flipped is redrawn
  by a short, hand-maintained call list in `flipPresentationMode()`, not by the render helper
  itself — so a screen Phase 4 adds needs its own line in that list, or a signal card quoting a
  behavior note stays on screen after the switch is hit. Re-check this the moment Phase 4 puts
  something on screen; the acceptance line was written expecting exactly this trap.

### Changed

- **Codex is 0 for 3, and its pending work orders are suspended to Claude until one run lands.**
  WO-1.4, WO-1.6 and WO-1.7 all routed to Codex correctly by the rubric in
  `plans/work-orders/ROUTING.md`, and all three died at exec time on the same missing sandbox
  helper. The WO-1.7 failure was the worst-behaved of the three: **`codex exec` exited zero having
  written nothing**, which is a runner that failed and then reported success. The rows are marked
  suspended and keep the reasoning that put them in the Codex column, because the rubric is not what
  failed and editing it to match a broken runner would lose the only record of why those routes were
  right. The orchestrator still probes every dispatch, so the suspension lifts itself the first time
  a probe writes a file.

- **The Codex smoke probe was itself broken, and would have condemned a healthy runner forever.**
  It created a bare temp directory and ran `codex exec` in it — but Codex refuses to run outside a
  trusted directory, so it died with `Not inside a trusted directory` before exec was reached and
  reported `SMOKE FAILED` for a runner it had never actually tested. Its output was
  indistinguishable from the three real failures above. The probe now runs `git init` first. This is
  the third variant of this failure mode in `plans/dispatch-retro.md`, and the general form is worth
  keeping: **a gate that cannot pass is worse than no gate, because it produces confident wrong
  answers instead of obvious silence.**

- **`verify-shell.mjs`'s ~950-line soft cap is retired, and two metrics that can actually bind
  replace it.** The conversation that `plans/verification-tooling.md` had owed since WO-1.4 was
  finally held, and its outcome is not a second raise: the number goes away entirely.

  Measuring settled it. The file is 2,938 lines across 164 checks — **17.9 lines per check**, against
  17.2 at WO-1.6. It is not bloating; it is accreting at constant density, growing because the app's
  surface grows, with no grep-shaped work smuggled in. **A total-line cap on a file that grows
  linearly with coverage is structurally guaranteed to bind every work order and lose every one** —
  raised once at WO-1.4, then ignored at WO-1.5, WO-1.6 and WO-1.7. That is not a neglected control,
  it is a disproved one, and keeping it meant writing "recorded rather than decided" into this file
  at every work order until 1.0.0.

  The cap was aimed at a real risk: a harness so large that checks rot, duplicate, or go vacuous.
  Line count was a proxy for it, and the proxy broke — the file passed three times the cap while its
  density held and its checks stayed honest. What replaces it is **lines per check** (~17.9; catches
  400 lines buying five checks, ignores 700 buying forty) and **wall-clock runtime** (58s; a harness
  that stops being run before a commit is how one actually dies, which the line count never
  modelled). Both fall out of a run, so neither costs anything to check.

  Recorded against the decision, not argued away: retiring a control because it never binds is also
  how a control quietly disappears. If both replacements sit flat for three work orders while the
  file doubles again, that is the signal to reopen this — and the document says so in the place
  someone would look.

  **The trim itself happens at WO-1.10**, which deletes the WO-1.2 component shelf and must re-point
  the harness regardless — every check bound to `#aboutModal`, `[data-modal-open]` or the
  `window.planbook` seam degrades to an announced `SKIP` if nobody does. That is the first occasion
  the file gets read end to end, and doing it sooner would be a refactor for its own sake, which is
  the thing the one-file rule exists to prevent.

- **The two `verify-shell.mjs` localStorage checks had their strict assertion put back, after WO-1.9
  dropped it once.** Two runs at WO-1.9 went red on `shopifySelectors` and `debug` — keys nothing in
  this repo could have written, since `src/prefs.js` is the only door to `localStorage` and prefixes
  everything. The first response dropped the assertion that every key present starts with
  `planbook_`, on the reasoning that a check going red about the browser's own noise can't be made
  green by fixing the app — which is trap 5's shape but the wrong lesson from it. Trap 7 in
  `tools/README.md` is the actual precedent, and it says the opposite: dropping a sensitive-feeling
  assertion because the harness looks unreliable leaves the check measuring almost nothing, and it
  goes green whether or not a leak is present. The fix belongs in the environment — the
  `--disable-extensions` flags already on the launch line — not in the assertion, so the strict check
  is back in both places it was removed from, `tools/README.md` trap 8 now records the reversal and
  why, and `tools/wo-sweep.mjs`'s static grep was widened at the same time to catch bracket-access
  `localStorage['x']`, which the dot-anchored pattern had been letting through unseen. Both tools
  reran clean with the stricter checks live: 201/201 and 9 passed/0 failed/2 review, unchanged.

### Fixed

- **A save inside a modal was invisible, so the app answered "did that save?" with silence.** Every
  student and guardian edit happens in a modal; modals sit at `z-index: 1000` and the save indicator
  sat at `999` — and its only live mount was inside the WO-1.2 component shelf, never the real
  header. Change a guardian's email, close the panel with the ✕, and nothing anywhere confirmed it
  landed.

  Nothing was ever at risk: the store debounces and then flushes a pending edit when the page stops
  being visible, and the desk half proves it on disk within 3ms of that, with 800ms still left on
  the debounce. But an app a teacher trusts with a term of grades cannot be silent about it, and
  "probably saved" is a thing she would reasonably check by re-opening the panel every time.

  The live indicator now floats above the modal layer at `1050`, with `pointer-events: none` — at
  rest it is a fully transparent chip occupying a screen corner, and without that it would have
  silently eaten taps there. This is a rung Roll Call!'s shared z-index ladder does not have, and it
  is marked in the stylesheet as a deliberate divergence so a later sync reads it as intent rather
  than drift. **WO-1.10 still owns giving the indicator a real home in the header**; this fixes the
  stacking, not the mount. Found on the WO-1.7 iPad sitting, by using the app rather than by testing
  it.

- **Four defects in the class bar and the term editor, found by the first iPad sitting and by the
  checks written for it.** Two were visible on the tablet; two were not, and came out of checks
  added for the first pair.

  **A term date, once cleared, would not accept the same date again.** The iPadOS date popover keeps
  its own selection separate from the field's value, so clearing a field holding 9/4 leaves the
  calendar still showing the 4th selected — and tapping it again changes nothing the picker will
  report. The workaround a teacher finds is to tap the 3rd and come back, which is worse than an
  annoyance: it writes a date she never chose into the year document on the way past. A cleared date
  field is now discarded and rebuilt, since a fresh element carries no picker state. The rebuild is
  bound to `change` rather than `input`, because a date field reads as empty while a date is being
  typed and rebuilding there would replace the element under the caret — there is a check for each
  half, and each fails without its fix.

  **Class tabs were squeezed narrower than their own labels**, which then wrapped across the rounded
  background and past its edge. They are ordinary flex items in a strip that scrolls, and a flex
  item shrinks by default; at 390px this was an 85px label inside a 44px button. They no longer
  shrink, so the overflow goes where it was always meant to — the strip's own scroll — and a
  `max-width` with an ellipsis stops one very long class name from pushing every other tab out of
  reach.

  **The open class was never scrolled back into view.** Replacing a scroller's children resets
  `scrollLeft`, and the bar is rebuilt on every change, so a teacher whose class was fifth of six
  got a header scrolled to the left with no tab on it looking selected — which reads as the app
  having forgotten which class she was in. The strip's own `scrollLeft` is corrected after each
  rebuild, rather than `scrollIntoView`, which would also be free to scroll every ancestor.

  **At 390px the class strip measured zero pixels wide** — the entire bar, tabs and all. `flex: 1`
  means a flex-basis of 0, and an over-full flex row distributes shrinking in proportion to basis,
  so a strip with basis 0 beside a term nav sized from its content shrank by nothing and simply
  stayed at nothing. Both strips are now sized from their content with a floor under each. This one
  shipped in the work order as delivered and was **not findable on the hardware it affects**: an
  iPad in portrait is wider than the width where it happens.

  `verify-shell.mjs` is 130 of 130, up from a baseline of 82 — a number the phase file and
  `TESTING.md` both recorded as 79 until it was re-counted by extracting `HEAD` into a scratch tree
  and running there. A remembered count is not a count.

- **The backup nag no longer goes quiet for a year that was never backed up.** `lastBackupAt` was
  one timestamp for the whole browser, so downloading the open year marked every other year on the
  device as backed up too. A teacher part-way through a rollover — 2027-2028 started, 2026-2027 kept
  for reporting she has not finished — could download one, watch the strip disappear, and reasonably
  read that as "Planbook is backed up." The strip is the only thing standing between a set-aside year
  and silence, and a warning that silences itself for the year you did not save is worse than no
  warning, because it also answers the question.

  The preference is now a map of year to timestamp, the nag asks about the **open** year and names
  it, and a year switch joins boot, backup and restore as a moment the answer is re-evaluated. Still
  per-browser underneath: a file downloaded on the laptop does nothing for the iPad whose storage
  iOS will evict. A device holding the old bare-number value reads as "no year has been backed up",
  which nags once too often rather than once too few — the only direction a data-safety default may
  round.

  The backup panel also names any year on the device that has never been downloaded, because the nag
  only fires on the year that is open: a teacher who never switches back was otherwise never told.
  Backing every year up in one tap is WO-1.11; this is the half that stops the gap from being
  silent, which is the half that matters.

  `verify-shell.mjs` gains the check that would have caught it — one year is exactly the case where
  this bug is invisible, so it drives two — and is now 82 of 82.

### Added

- **Four scripts for the dispatch pipeline, and a measurement that says why they exist.** Six work
  orders have gone through the orchestrator → implementer → verifier chain, and the transcripts put
  a number on what that costs: **549,554 output tokens of implementation, 100,472 of orchestration,
  178,902 of verification** — a 51% premium over implementation alone. Most of the premium buys
  something real. One prevented a bricked install: WO-1.4's verifier caught two new modules missing
  from `sw.js`'s precache, which would have meant an installed iPad that could not open offline and
  would never receive the build. Thirteen sessions have run with zero compactions, because the
  implementer's context is discarded rather than accumulated into the conversation.

  But three parts of it were waste, and all three were the same kind: **work that was re-derived
  from prose every single run.** `tools/wo-gate.mjs` parses the work order header line — status,
  size, `Depends on`, the `🔒 GATED` and WO-1.5-before-WO-1.6 checks — which the orchestrator was
  doing in eight to thirteen tool calls plus the reasoning to interpret them. `tools/wo-brief.mjs`
  assembles the verbatim two-thirds of a brief: the work order, the constraints block from
  `ROUTING.md`, the referenced files, the acceptance list restated. WO-1.5's brief was 15 KB of
  largely-existing text against 14,629 output tokens spent producing it. `tools/wo-sweep.mjs` runs
  the standing sweep as greps, **with its allowlists written down** — WO-1.2's verifier had to
  reason out from scratch that every `prefers-color-scheme` hit in the repo was documentation
  stating the prohibition, and every verifier since would have had to do it again.

  `tools/wo-cost.mjs` is the fourth, and it is the one that names the pattern. The analysis above
  was rebuilt from scratch four times in one afternoon, in a scratchpad, and thrown away each time —
  which is exactly how two throwaway browser harnesses preceded `verify-shell.mjs`. It prints
  orchestration output per dispatch as a trend, because that is the number that grows on its own:
  **6,965 → 15,561 → 11,985 → 20,507 → 14,629 → 30,825**. WO-1.6's orchestration cost more than the
  entire WO-1.1 dispatch.

  **`wo-gate.mjs --tick` is the only one that writes**, and only into `plans/`. It sets the work
  order status, ticks the roadmap boxes named in `Closes roadmap`, and **recomputes** the dashboard
  counts and progress bar from the phase files rather than trusting the number already sitting
  there. It refuses a work order that is not open, refuses to run without an explicit ID, prints the
  exact diff under `--dry-run`, and never touches a 👤 line or `CHANGELOG.md` — those stay owed to a
  human, which is the whole reason the mark exists.

  The sweep adds a third state beside pass and fail: **`REVIEW`, for greppable evidence that needs a
  human decision.** Whether a mention of `supports` in a file actually *emits* accommodation data is
  a reading question, and a check that guessed would either cry wolf on the roster editor or wave
  through the one line that matters. A `REVIEW` never fails the run; it narrows what the verifier
  must read instead of pretending to have decided it.

- **The scars moved out of the agent definitions** into `plans/dispatch-retro.md`, read when a step
  fails rather than on every dispatch. `work-order-orchestrator.md` had grown 169 → 274 lines in a
  single day, one retrospective paragraph at a time, and every dispatch paid to read all of them.
  The rule for the move: **the imperative stays, only the narrative goes.** "`--summary` is a boolean
  and takes no value" is an instruction and stayed put; the three paragraphs on how that was
  discovered are now next door. It came to 201 lines, not the ~120 aimed for — what is left is
  procedure, and cutting further would have meant cutting instructions to hit a number.

- **The Codex probe is a real write now, not a health report.** `codex doctor` reported
  `16 ok · 0 fail · sandbox ✓` six minutes before WO-1.6's `codex exec` exited **zero** having
  written nothing — `codex-windows-sandbox-setup.exe: program not found`, 31 helper failures. Doctor
  reports *installation* health; a dispatch depends on *exec-time helper* health, and only the second
  one matters. So the gate is a `codex exec` that creates a file in a temp directory under the real
  sandbox flags, checked for existence. It exercises helper spawn and `apply_patch`, which is what
  failed both times.

  **Codex is 0 for 2** — WO-1.4 and WO-1.6, both routed correctly by the rubric, both dead at exec
  time, neither producing a line of code. `ROUTING.md` records that as a transient condition rather
  than a standing fact about the machine, because doctor was healthy afterwards both times. If a
  third fails, the orchestrator proposes moving the pre-routed table to Claude until one run lands.
  The smoke test itself is **unexercised**: it needs a working sandbox, and the sandbox is the broken
  thing.

- **The verifier now has to name the fixture assumption.** For each surface a work order adds:
  *what would have to be true of the test fixture for a bug here to be invisible, and does the
  harness break it?* This is the question that would have caught all three defects that escaped a
  green run. The backup nag shipped with `lastBackupAt` as one browser-wide timestamp against a
  fixture holding **one year** — precisely the case where that bug cannot manifest, with 79 checks
  green. A green run over a fixture that cannot express the failure is not evidence.

  The same discipline was applied to the sweep's own checks while writing them. The coarse-block
  check first reported an empty block on a stylesheet with fifty rules in it, because `findIndex`
  matched a header comment discussing `` `@media (pointer: coarse)` `` in backticks twenty lines in
  — a green-looking wrong answer. Every check was then run against a planted violation and confirmed
  to fail, including inside an inline `<style>` block, and against a control (`<!--note: x-->`)
  confirming it does not fire on markup that only looks like CSS.

- **Classes and terms — the first screen that writes to a year document.** Create, rename, reorder,
  archive and delete classes; give each its own term structure. The class tabs and the term nav in
  the header are live, and every later screen reads which class and which term are open from here.

  **Reorder is explicit up/down arrows, not drag.** The tab strip scrolls, and a drag handle on a
  scrolling strip fights the scroll on a tablet — the gesture that reorders and the gesture that
  scrolls are the same one. Arrows are also measurable by the 44px pass, and they carry `min-width`
  as well as `min-height`, because a one-glyph button 44px tall and 30px wide is half a touch
  target.

  **Archive and delete are different operations, and delete is offered only on an archived row.**
  Archiving keeps every attendance record, assignment and score and only takes the class off the
  bar; deleting destroys them. So getting a class out of the way is one tap that costs nothing, and
  destroying a term of attendance is two taps and a dialog that counts what goes — read off the open
  document, never from a specimen. Cancelling leaves `rev` unmoved, which is the check that proves
  nothing was written.

  **Term dates are labels on a range and nothing else.** They are never sorted, never repaired,
  never checked for gaps or overlaps, never used to decide which term is current, and an empty date
  is valid — a teacher setting up in August has not been given the school calendar yet, and a term
  she cannot create until she has it is a term she creates wrong. There is no `min`, no `max`, no
  `required`, no `.sort(` and no `new Date` in `src/classes.js`, and a check asserts that absence.
  This is `plans/rotating-schedule.md` staying deleted: the moment anything validates these into a
  contiguous calendar, the app has a schedule model again.

  Term ids are opaque (`tm_…`) and no code anywhere reads meaning out of a term label. Seed
  structures use whole words a teacher edits — "Quarter 1", not `Q1` — and a check sweeps the source
  for the literal.

- **The teacher can get the year back out, and back in** (WO-1.5). One tap downloads the open year
  as plain JSON, named for the year and the date; a file input and a drop target read one back.
  This is the gate the whole phase was ordered around — *no feature that writes student data lands
  before the path that gets it back out* — and it is open. WO-1.6 onward may now create data.

  **A file the teacher holds is the only recovery path that survives everything.** Not the browser,
  which iOS empties after about a week of an uninstalled site; not the laptop; and specifically not
  sync, because Drive holds one live copy that sync will happily overwrite. Sync is not a backup and
  never becomes one, which is why this shipped in Phase 1 rather than as a Phase 8 formality.

  **The restore confirm names both documents before anything is replaced** — the year, the class and
  student counts, and when each was last saved, outgoing beside incoming. The outgoing side is read
  raw off disk rather than from the open document, so it can also describe a document `boot()`
  refuses; the whole point of that path is that the app could not open the thing being replaced. A
  restore replaces the year named in the file rather than the year on screen, and says so in a
  separate line whenever those differ, because renaming the incoming document to the open year would
  fold two years of grades into one record.

  **Nothing is written until a validated document exists in memory.** The migration ladder runs
  first — so an older backup is legitimately allowed to be missing whatever a later version added —
  then the shape check, then the swap. Six kinds of bad file were driven through it: empty,
  truncated, a shopping list, a newer `schemaVersion`, a document with its `students` deleted, and
  one with `students` as a string. Each is refused by its own fault rather than a generic message,
  and each says *"Nothing on this device has been changed."* A restore that fails halfway is worse
  than no restore.

  **`rev` continues this device's count instead of reverting to the file's.** A restored document
  takes `max(this device's rev for that year, the file's rev) + 1`, so `rev` never moves backwards
  for a year on a device and Phase 7 can never compare against a version that existed nowhere. The
  consequence is deliberate: restoring a two-week-old file legitimately supersedes the Drive copy
  rather than quietly losing to it. Everything the teacher typed, `docId` included, comes back
  exactly.

  **The nag appears after seven days and goes down when a backup is taken** — and does not appear at
  all for a document holding nothing the teacher typed. Nagging about an empty gradebook on day one
  is how a warning becomes wallpaper, and this one has no snooze, because the way to clear it is the
  button beside it and a snooze here is a snooze on the only copy of a term of grades.

  **The backup panel says what is in the file, in the teacher's words.** Accommodations, IEP and 504
  plans, medical needs, behavior plans — named, plus that the file is plain text and should be kept
  like a paper folder rather than emailed. The file is genuinely unfiltered, and there is now a check
  asserting the sensitive fields are still in the downloaded bytes, so no later work order can
  quietly strip them "for safety" and leave a backup that does not bring the gradebook back.

  **The boot-failure screen has an exit.** WO-1.4 made `boot()` hold the loading screen up rather
  than reveal a gradebook it cannot write to, which was right and left the teacher nowhere to go.
  Restore *is* the way out, so it is reachable from that screen — over the top of it — and the
  download button beside it reads "Nothing open to back up" and is disabled, because a button that
  fails on tap is worse than one that says why it can't.

  The file is pretty-printed at some cost in size. It is the artifact a teacher opens when everything
  else has gone wrong, sometimes in a text editor to prove her students are still in there, and one
  four-megabyte line proves nothing.

  Verified on iPadOS 26.5.2 on an iPad (A16), installed to the home screen: the download lands in
  Files → On My iPad and opens readable with the roster in it, the JSON is selectable in the picker
  rather than greyed out, a drag out of Files in Split View reaches the confirm, a cancel leaves the
  year alone, and the boot-failure screen's restore button was staged and tapped on a real screen.
  `tools/verify-shell.mjs` is now 79 of 79.

- **The app holds a year of work, and gives it back after the app is closed** (WO-1.4). One JSON
  document per school year in IndexedDB — classes, roster, attendance and grades together — loaded
  when the app opens and written back on a debounce as the teacher works. This is the first work
  order where Planbook keeps anything, and everything after it depends on the document being there
  when the app comes back.

  **One object store, keyed by year, one record per document.** Splitting it across stores would
  read as the efficient choice and would quietly delete the property that makes whole-document
  last-writer-wins sync correct later. The shape is the sync design, not a storage detail.

  **`rev` advances exactly once per save, and is put back when a write never lands.** That second
  half is the part worth stating plainly: a `rev` that moved on a save storage never saw would
  leave memory claiming a version that exists nowhere, and the backup in WO-1.5 and the sync in
  Phase 7 both compare against it. A retry of a failed write is the same save and does not bump
  again.

  **Saves are debounced, and flushed on both `visibilitychange` and `pagehide`.** iOS kills
  backgrounded tabs without warning, and a debounce timer that has not fired dies with the tab —
  a period of grades the teacher already typed, gone with no error and nothing on screen to
  suggest it. Both events are wired because they fire in different situations, and the write lands
  in one to two milliseconds against an eight-hundred-millisecond debounce.

  **A save failure says so.** The indicator from WO-1.2 is wired to real state, and the error names
  the year, says the last change is only in memory, and offers the two causes a teacher can act on
  — storage full, or a private browsing window. Silence was the alternative, and silence here means
  a teacher who believes the grades are saved.

  **Years are switchable, and switching refuses while a change is unsaved.** The roster turns over
  every year and nothing may assume a fixed class list, so creating, listing and opening years is
  in from the start. The picker is its own module (`src/year-picker.js`), keeping `store.js` free
  of the DOM. A migration ladder keyed on `schemaVersion` is present and empty: it refuses a
  document from a newer build and refuses a gap, so adding a step later is not a refactor.

  **If the store cannot open, the loading screen stays up and explains itself** rather than
  revealing a shell that looks like a working gradebook it cannot write to. Showing the teacher a
  gradebook that silently discards what they enter is the worse of the two lies available.

  Verified on iPadOS 26.5.2 on an iPad (A16), installed to the home screen: a year created through
  the picker survived a force-quit and relaunch, and then survived it again with Wi-Fi fully off —
  where a new year could still be created with no network at all, which is the difference between
  a cached shell and a store that genuinely does not need the network.

- **The app installs, and warns the teacher who hasn't installed it** (WO-1.3). A real
  `manifest.webmanifest` — standalone display, palette theme colors, and five committed PNG icons
  drawn by `tools/make-icons.mjs` in the sizes iOS actually reaches for. A service worker that
  precaches the shell under a versioned cache name, serves it cache-first, and deletes every older
  cache on `activate`. The app runs with the network off once it is on the home screen.

  `src/install-banner.js` detects an uninstalled launch through `display-mode: standalone` and
  `navigator.standalone` — the second for the older iPads a school still has in a cart — and
  reveals a banner that says what can be lost and exactly which taps prevent it. The copy lives in
  `index.html` rather than a template literal, because it is the part a teacher actually reads.
  Neither `minimal-ui` nor `fullscreen` counts as installed: a false "you're installed" stops the
  warning and is discovered at the end of a holiday.

  **The banner is dismissible but returns after three days,** and the number is derived rather
  than chosen. It has to be strictly under half the ~7-day eviction window so at least one warning
  always falls between a dismissal and the earliest moment data could be erased. Seven days is the
  intuitive number and exactly the wrong one — the banner would come back the week after the
  grades were already gone.

  `index.html` finally carries `viewport-fit=cover`, with `apple-mobile-web-app-status-bar-style`
  set to `black-translucent`. Until this, the ten `env(safe-area-inset-*)` declarations in
  `src/shell.css` resolved to `0` on iOS and the padding WO-1.2 shipped was inert — WO-1.2's iPad
  tick passed because there were no insets to sit under. `tools/verify-shell.mjs` is now 28 of 28;
  the check that failed by design was this precondition.

  Verified on iPadOS 26.5.2 on an iPad (A16), installed to the home screen: launches without browser
  chrome, opens with the radios off after being swiped out of the app switcher, and the banner
  appears uninstalled and is absent installed. One line is still open — that nothing sits under a
  now-non-zero safe-area inset, which needs a sweep of the edges rather than the status-bar check
  that was run.

- **A local HTTPS server, because `localhost` is a secure context and a LAN address is not.**
  `tools/make-cert.mjs` mints a local CA and a server certificate; `tools/serve-https.mjs` serves
  the repo under it. Both are bare-Node `.mjs` with no dependencies, and `certs/` is gitignored —
  the one thing `tools/` writes that is not committed, because it holds private keys.

  This is not convenience. WO-1.2's iPad pass ran on `http://192.168.50.142:8000`, where a service
  worker cannot register at all — and the failure is invisible, because **Safari's own HTTP cache
  re-serves the pages once the Wi-Fi is off.** The offline check passes and proves only that
  Safari has a cache. The server sends `no-store` on everything so the worker is the only thing
  left that can answer, and it refuses to serve the app over its plain-HTTP port at all: that port
  carries the certificate and the setup page and nothing else, since a working HTTP copy beside
  the HTTPS one is how the wrong port gets tested at nine at night.

  `tools/README.md` documents the four ways this fails closed while saying nothing useful —
  chiefly that installing a root on iOS is not trusting it, and that Safari will let you past the
  interstitial to read a page but never to register a service worker.

- **A verification script, and a fence around it.** `tools/verify-shell.mjs` drives the real page
  in headless Edge or Chrome and measures 28 things a stylesheet review gets wrong — rendered
  geometry, resolved styles, focus movement under dispatched input, runtime storage state. It came
  out of a retrospective on WO-1.2 rather than from a Deliverable, after two agents independently
  built the same throwaway harness and discarded it. Zero dependencies, one `.mjs` run by hand,
  per `tools/README.md`.

  It found one thing immediately: eight rules declare `env(safe-area-inset-*)` while `index.html`
  carries no `viewport-fit=cover`, without which iOS resolves every one of them to `0`. That check
  fails on purpose until WO-1.3 owns the fix. Both the implementer and the verifier had marked
  that acceptance line "needs a real iPad" and stopped there, so the iPad pass succeeded by having
  nothing to test.

  `plans/verification-tooling.md` records why it exists and the rules that keep it a script rather
  than a test framework — one file, no config, gates nothing, closes no checklist box and no 👤
  item ever. `tools/README.md` documents four CDP traps that all present as app defects, two of
  which were diagnosed twice by two different agents before being written down.

- **App shell and design frame** (WO-1.2). The suite's visual language, lifted from Roll Call!'s
  `design/starter-template.html` and `design/portable-components.md` rather than designed again:
  two-row navy-gradient header, `#f0f2f5` page, white 14px-radius panels, the wash/strong chip
  grammar, ten-color avatar palette, and the inset toolbar. The modal system — scrim, gradient
  header, `srIn` entrance, Escape and backdrop close, focus trapped and returned to whichever
  control opened it. The save-indicator chip with its five states (saving · saved · error ·
  syncing · retry), driven by a stub until WO-1.4 gives it a store. An `announce()` helper into a
  single `aria-live` region, and the `.sr-only` utility. The `@media (pointer: coarse)` touch pass
  with its 44px floor, plus the 1024px and 640px breakpoints in the order `design/style-guide.md`
  §6 declares them. iOS chrome: viewport `maximum-scale=1.0`, `apple-mobile-web-app-capable`,
  `env(safe-area-inset-*)` padding, `overscroll-behavior-y: contain`, and
  `touch-action: manipulation` on every tappable class.

  `src/` gets its first code: `shell.css`, and the modules `shell.js`, `modal.js`,
  `save-indicator.js`, `live-region.js`, `prefs.js`. Handlers are delegated from declarative
  `data-*` hooks rather than inline `onclick` — an inline attribute evaluates in global scope and
  cannot see an ES module's exports, so Roll Call!'s idiom would throw at click time here.
  `prefs.js` is the only code permitted to touch `localStorage`; it owns the `planbook_` prefix and
  refuses any key not declared as a UI preference, which is what keeps student data in IndexedDB by
  construction rather than by discipline. It declares no keys yet.

  `modal.js` takes its opener explicitly instead of reading `document.activeElement`, because
  Safari — desktop and iPadOS both — does not focus a `<button>` when you tap it, so the inferred
  opener is `<body>` and focus returns nowhere. Roll Call! infers it and gets away with it on
  desktop Chrome. The iPad is the device that decides go-live.

  Roll Call!'s sixth save state, `queued`, is deliberately absent: it means "waiting on the Apps
  Script outbox", and Planbook writes to the device it runs on, so a write that has not landed has
  failed rather than queued.

  Verified on iPadOS 26.5.2, installed to the home screen. One gap found and left for WO-1.3: the
  `env(safe-area-inset-*)` padding is declared but inert, because `index.html` carries no
  `viewport-fit=cover` and iOS resolves every inset to `0` without it.

  `<main>` holds a component shelf rather than a screen — every piece of the frame, so it can be
  seen and touched before there is data. Nothing on it is wired to anything and WO-1.10 replaces it.
  Still deliberately absent: the manifest link and service-worker registration (WO-1.3), IndexedDB
  and the year document (WO-1.4).

- **Repo skeleton and docs spine** (WO-1.1). `git init` with integration branch `main` and the
  first phase branch `phase/1-shell-store-roster` cut from the initial commit. The flat,
  buildless file layout: `index.html`, `sw.js`, and `manifest.webmanifest` at the root, plus
  `src/` and `tools/` beside the existing `design/`, `docs/`, and `plans/`. `TESTING.md`, keyed
  to the roadmap's eight phases with an environment header naming desktop and iPad Safari and a
  slot for the iPadOS version. This changelog. A `.gitignore` covering OS cruft and local
  scratch and nothing from a build, because there is no build — and deliberately *not* ignoring
  `package.json` or `node_modules/`, so that one appearing shows up in `git status` instead of
  being hidden.

  `index.html`, `sw.js`, and `manifest.webmanifest` are placeholders that say so in their own
  first lines: WO-1.2 builds the app shell, WO-1.3 the installable offline app. `src/README.md`
  and `tools/README.md` document what belongs in each directory and set the conventions the rest
  of the repo copies — ES modules with relative paths in `src/`, bare-Node `.mjs` scripts in
  `tools/`, no `package.json` in either.

  No app code and no styling ship with this entry. It is the container.
