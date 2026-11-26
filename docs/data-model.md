# Planbook data model

Local-first. One JSON document per school year is the whole database. It lives in the browser's
own storage; Google Drive, when connected, holds a copy of that same document and nothing else.

## Why one document instead of rows in a database

The whole year is small — roughly 600 assignments, ~15k scores, ~22k attendance marks, call it
3–6 MB. It loads into memory in well under a second, which means every query the app needs is a
plain array operation and there is no query layer to build.

It also makes sync tractable. The teacher edits on the laptop or the iPad, never both at once, so
whole-document last-writer-wins is correct rather than a compromise (see [sync.md](sync.md)).

## Storage

| Layer | What | Why |
|---|---|---|
| IndexedDB | The year documents, one record per year | Survives reload, works offline, no permissions |
| `localStorage` | UI prefs only, prefix `planbook_` | Never student data — it's synchronous and size-capped |
| Drive (opt-in) | A copy of the year document, app-created | `drive.file` only; see [sync.md](sync.md) |

**The iOS eviction hazard.** Safari evicts IndexedDB after ~7 days of non-use for ordinary
websites. **Home-screen-installed PWAs are exempt.** A teacher who bookmarks Planbook instead of
installing it can lose a term of grades over a school holiday. Therefore: the install prompt is
not a nicety, it is data safety; the app must detect it isn't installed and say so plainly, and
automatic file backups are mandatory, not optional.

## Backups

Every save writes to IndexedDB. Additionally the app offers a one-click download of the year
document (plain JSON) and nags if the last download is more than a week old. A file the teacher
holds is the only recovery path that survives eviction, a wiped browser, and a dead laptop.

**The nag only fires on a document that holds something a teacher typed** — a fresh year has a
letter scale and nothing else, and a warning on day one is wallpaper by October. Which collections
count is `hasSomethingToLose()` in `src/backup.js`, and every top-level key of the sketch below is
either counted there or listed with the reason it is not. **Adding a collection to that sketch and
nowhere else turns `tools/wo-sweep.mjs` red** (§ 14) until it is classified, because the last two
collections added — WO-2.8's `openPasses` and `passes` — reached the document and never reached the
nag, and nothing noticed until a verifier read the line for another reason.

## The document

```jsonc
{
  "schemaVersion": 1,
  "docId": "…",              // stable across the year; identifies this doc to sync
  "year": "2026-2027",
  "rev": 41,                  // increments on every save — the sync ordering key
  "deviceId": "…",
  "updatedAt": "2026-08-03T19:40:00Z",

  "teacher": { "name": "", "school": "", "email": "",
               "adminEmail": "", "defaultCc": true },

  /* No schedule object, by design — see plans/rotating-schedule.md */

  "classes": [{
    "id": "c_…",
    "name": "Period 3 — Biology",
    "archived": false,        // true = keeps everything, leaves the class tab bar
    // The term id is OPAQUE — `tm_…`, never "Q1". The label is the only place a quarter is
    // named, and a teacher edits it. See the shape decisions under this sketch; these two lines
    // read "Q1" until WO-1.6 shipped and the sketch was caught contradicting the code it
    // documents. A sketch that disagrees with the code undoes the rule in good faith.
    "terms": [{ "id": "tm_…", "label": "Quarter 1", "start": "…", "end": "…" }],
    "categories": [{ "id": "k_…", "name": "Tests", "weight": 40 }],
    // { …, "dropLowest": 1 }  // WO-3.69. A whole number: each student's lowest N scored cells in
    //                         // this category leave the grade. ABSENT = nothing dropped, and absent
    //                         // is the only other state: blank or 0 in the editor DELETES the key.
    //                         // Never seeded, no SCHEMA_VERSION bump, every earlier backup restores.
    //                         // Which cells it drops is worked out at read time and never written
    //                         // — see § Dropping each student's lowest N.
    // { …, "dropLowestByTerm": { "tm_…": 1, "tm_…": 2 } }  // WO-3.83. The count PER TERM, keyed by
    //                         // term id. Wherever it is present it governs: a term with no key
    //                         // drops nothing. Only whole numbers above 0 are written; blank or 0
    //                         // DELETES the term's key, and an empty map DELETES the map. A
    //                         // category with no map still reads the legacy "dropLowest" above,
    //                         // for every term — nothing migrates on load. The first per-term edit
    //                         // converts a legacy category in one save, and from then on the two
    //                         // keys never coexist.
    // "gradingMode": "points",  // WO-3.30. ABSENT = weighted, and absent is the only other state:
    //                           // "points" is the one value ever stored, and going back to
    //                           // weighted DELETES the key rather than writing "weighted" — the
    //                           // thresholdsOf() rule. Never seeded, so every earlier backup restores.
    //                           // Read it through gradingModeOf() in src/grade-engine.js.
    //                           // Written by one control only: the categories editor's mode pills
    //                           // (WO-3.31, src/grading-mode.js), through a confirmation, in one
    //                           // update(). The weights are never touched by the switch.
    "letterScale": null,      // null = use the document default below
    "roster": ["s_…"]
    // Copy (WO-1.22, src/classes.js's copyClass()): terms and categories come across, each with a
    // fresh id; name gets a "(copy)" suffix; archived, letterScale and roster do not come across —
    // a copy is a new class in every other respect, roster: [] always. gradingMode comes across
    // when it is "points" (WO-3.34) — how a class is graded is kept like its weights are — and a
    // weighted source writes no key on its copy, because absent IS weighted.
  }],

  "letterScale": [            // document-wide default, editable in Settings
    { "letter": "A",  "min": 93 }, { "letter": "A-", "min": 90 },
    { "letter": "B+", "min": 87 }, { "letter": "B",  "min": 83 }
    /* … down to F at 0 */
  ],

  "students": [{
    "id": "s_…", "first": "", "last": "", "nickname": "", "gradYear": "",
    // Two numbers, on the student and on the guardian both (WO-1.23). One export writes both
    // columns, so one splitting rule reads them: a cell holding "(508) 234-5678 (M), (508)
    // 345-6789 (H)" is one person's two numbers, and a third in the same cell is appended to
    // `phone2` rather than dropped. The (M)/(H) markers are stored verbatim — nothing in this app
    // branches on a phone number, and they are what the teacher reads at a glance.
    "email": "", "phone": "", "phone2": "",
    "guardians": [{ "name": "", "relation": "", "email": "", "phone": "", "phone2": "",
                    "language": "en", "preferred": true }],
    "counselor": { "name": "", "email": "" },
    "notes": "",

    "supports": {                       // sensitive — see Accommodations below
      "plan": "IEP|504|ELL|none",
      "caseManager": { "name": "", "email": "" },
      "reviewDate": "2027-02-11",
      "accommodations": [{
        "kind": "extended-time|separate-setting|read-aloud|calculator|reference-sheet|
                 preferential-seating|breaks|scribe|large-print|chunked|check-ins|other",
                 // "" = not yet chosen; a fresh card is never seeded to a real value
        "detail": "1.5× on tests and quizzes",
        "appliesTo": ["tests","quizzes"]  // empty = everything
      }],
      "medical": "",                     // allergy, seizure protocol, diabetes …
      "behaviorPlan": "",
      // What the plan says about ATTENDANCE, free text, added 2026-08-24 (WO-4.4). Absent in every
      // document written before that build and read as empty, the same tolerance every field in
      // this block already has — no migration and no schemaVersion bump, because it is nested
      // inside `students[]` and parseBackup() validates the TOP-LEVEL keys of newYearDocument().
      // See the shape decision under this sketch for why it is a field and not a 13th accommodation
      // kind.
      "attendanceClause": ""
    }
  }],

  "assignments": [{
    "id": "a_…", "classId": "c_…", "termId": "tm_…", "categoryId": "k_…",
    "name": "", "points": 100, "assigned": "2026-09-02", "due": "2026-09-09",
    "held": true,                              // only while held out of the grade; absent = live
    "heldAt": "2026-10-07T08:40:00-04:00",     // the last hold; absent = held before any score was typed
    "committedAt": "2026-10-07T09:02:00-04:00" // the last commit of a held column; absent if never held
  }],

  "scores": {
    "a_…": {
      "s_…": { "v": 87 },                    // scored
      "s_…": { "v": 78, "flag": "late" },     // scored, turned in late
      "s_…": { "v": null, "flag": "missing" },// not turned in → counts as zero
      "s_…": { "v": null, "flag": "excused" },// leaves the denominator
      "s_…": { "v": 62, "flag": "excused" },  // excused, the score it had kept — still in neither total
      "s_…": { "v": 92, "note": "revised essay" }, // any cell may carry a note; the math never reads it
      "s_…": { "v": 88, "at": "2026-10-01T14:02:11-04:00", // every write stamps `at`
               "was": [{ "v": null, "flag": "missing", "at": "2026-09-14T09:10:00-04:00" },
                       { "v": 70, "flag": "late", "at": "2026-09-20T15:31:40-04:00" }] }
               // what the cell was, oldest first; the math never reads it
      /* no key at all = not graded yet, no effect on anything */
    }
  },

  "attendance": [
    { "classId": "c_…", "date": "2026-09-09",
      "marks": { "s_1": { "code": "T", "at": "2026-09-09T08:14:00-04:00", "note": "missed the bus" },
                 "s_2": { "code": "A" },
                 "s_3": { "code": "U" } } },
    { "classId": "c_…", "date": "2026-09-09", "exception": "dropped" }
    /* exception absent = the class met. No record at all = not taken yet. */
  ],

  "log": [{ "id": "l_…", "studentId": "s_…", "at": "…",
            "kind": "behavior|contact|note",
            "audience": "guardian|counselor|admin|student",
            "audiences": ["guardian", "counselor"],  // `contact` only — every drawer it reached,
                                                     //   the `audience` above first. See § log
            "subject": "", "body": "",
            "ruleId": "" }],   // `contact` only — which signal prompted it. See § log below.

  /* Hall passes, in two collections — state and history. See the shape decision below.
     `note` is optional on both and absent where unused, the same rule as a mark cell's. */
  "openPasses": [{ "id": "p_…", "studentId": "s_…", "classId": "c_…",
                   "type": "bathroom|nurse|quick",
                   "out": "2026-09-09T09:12:00-04:00",
                   "alerted": 1,                    // 1 or 2, absent until an overdue alert fires
                   "note": "went on to the counsellor" }],
  "passes": [{ "id": "p_…", "studentId": "s_…", "classId": "c_…",
               "type": "bathroom|nurse|quick",
               "out": "2026-09-09T09:12:00-04:00",
               "back": "2026-09-09T09:20:00-04:00",
               "minutes": 8,
               "endedBy": "return|dismissed",
               "note": "went on to the counsellor" }],

  "events": [{ "id": "e_…", "date": "2026-11-26", "endDate": "2026-11-28",
               "kind": "no-school|dropped|early-release|grades-due|conference|meeting|trip|reminder",
               "title": "Thanksgiving break",
               "classIds": [],        // empty = school-wide; named = just those classes
               "studentId": "", "notes": "",
               "seriesId": "" }],     // "" unless this was materialized by a repeat — see Events

  "templates": [{ "id": "t_…", "name": "", "audience": "guardian",
                  "tone": "concern|praise", "subject": "", "body": "" }],

  /* Recorded quarters (WO-3.72) — the grades the teacher keyed into the SIS, one entry per
     recording, appended and never edited; the newest for a class and term wins. The key is ABSENT
     until the first recording — never seeded. See § Recording a quarter's grades. */
  "termRecords": [{ "id": "tr_…", "classId": "c_…", "termId": "tm_…",
                    "at": "2026-11-02T15:10:00-05:00",
                    "grades": [{ "studentId": "s_…", "percentage": 88.41666666666667,
                                 "letter": "B+" }] }],

  "signals": { /* thresholds, both directions — see below */ },

  /* The calendar's own settings. The BLOCK and the key are both absent until a teacher tunes the
     lead time — absent IS the default, the same rule `signals` follows above, and `newYearDocument()`
     deliberately does not seed this one. See § Events. */
  "calendar": { "gradesDueLeadDays": 3 }
}
```

Seven shape decisions that matter:

- **Term ids are opaque.** `tm_…`, generated, unique, and never derived from a label — the same
  rule as `c_`, `s_`, `a_` and `k_`. No code anywhere compares a term id to a literal, switches on
  one, or parses meaning out of one, and `"Q1"` appears nowhere in `src/`; a check sweeps for it.
  A term's **label** is the only place a quarter is named, it is seeded as a whole word a teacher
  edits ("Quarter 1"), and renaming it changes nothing but the word. This matters because a
  hardcoded `Q1`–`Q4` is unsellable to a teacher on semesters or trimesters, and because an id that
  means something is an id someone eventually parses.
- **`archived` keeps a class and hides it.** An archived class keeps every attendance record,
  assignment and score and only leaves the tab bar. It is not deletion and it is not a soft delete
  pending cleanup — nothing ever collects it. Deletion is a separate, explicit operation offered
  only on an archived class, which is what keeps "get this out of my way" one cheap tap and
  "destroy a term of attendance" a dialog that counts what goes.
- **`scores` is keyed by assignment, then student**, so adding an assignment touches one key and
  entering a column of grades is one object.
- **A score cell is always an object**, never a bare number. Polymorphic cells (`87` here,
  `{v:87}` there) are where grade bugs live. **`v` carries at most two decimal places**, and the
  score cell takes nothing else — an optional leading `-`, digits, at most one `.`, at most two
  digits after it. *(Added 2026-08-17, WO-3.25.)* Two decimals because **the SIS carries two and
  this number is re-keyed into it by hand**, and because `toFixed(2)` is already how every
  percentage in this app is printed. **It is a rule about NOTATION and never about a value**: a
  score above the assignment's points is extra credit and is stored unchanged, `-5` is a penalty the
  teacher meant and is stored as `-5`, and nothing here clamps or rounds. What it refuses is the set
  of strings `Number()` reads and a gradebook does not — until that work order `1e3` stored `1000`,
  `0x1f` stored `31` and `+7` stored `7`, all measured rather than supposed. **Cells written before
  it are not migrated**: a `12.3456789` already in a document stays, renders as typed, and can be
  edited down but not extended, because retro-rounding a number a teacher already typed is the
  silent wrong number this rule exists to prevent, wearing a fix's clothes.
  **Any score cell may carry a `note`** *(added 2026-10-04, WO-3.32)*, on the mark cell's terms below:
  optional, absent where unused, stored as typed, and an empty or whitespace-only field deletes the
  key rather than storing `""`. It may sit on a blank, so `{ "v": null, "note": "…" }` is a cell —
  still ungraded, and clearing its note deletes the whole key. **Nothing reads it but the two places
  that draw it** (the score grid and student detail): not the grade engine, not the past-due prompt,
  not a signal, not a merge field, not the printed sheet. Changing a score or a flag keeps the note;
  only the note's own field takes it off. **It lives in the cell and nowhere else** — no `log` entry
  mirrors it, for the reason a tardy's time is not mirrored. And it is **absent under presentation
  mode** on every screen that draws it, whatever a mark's note does (the owner, 2026-10-02).
  **Every write to a score cell stamps `at`, and a changed cell keeps what it was in `was`**
  *(added 2026-10-04, WO-3.33)*. `at` is the mark cell's form — a local ISO timestamp with its
  offset, never a `Z`, written by `localStamp()` in `src/log.js` — and a cell written before that
  build has none, which is valid. Overwriting a cell pushes the cell **as it was** onto `was`, oldest
  first: its `v`, its `flag`, its `note` and its `at`, each only where it was there, and never a
  `was` of its own. So the history is of the whole cell and not of the score — *Missing → Late, 70 →
  88* is one list. `was` is absent until the first change. Four rules, all in `reviseCell()` in
  `src/score-history.js`, the one function every score write goes through:
  **a write within five minutes of the cell's `at` replaces it and pushes nothing** (a typo, or the
  second digit of a score — the grid writes on every keystroke), and **a cell with no `at` always
  pushes** (the owner, 2026-10-02); **a write that changes nothing — same value, flag and note — is
  not a write**, so nothing is pushed and nothing is restamped; **a write inside the five minutes
  that puts the cell back to the version that burst pushed takes the push back**, `at` and all, so a
  score retyped as it stood leaves no *72 → 72*; and **a cleared cell with a past is kept** as
  `{ "v": null, "at": "…", "was": [ … ] }` — blank, ungraded, still carrying its history — where a
  cleared cell with no past still deletes its key. **Only the current fields count toward any grade,
  and nothing reads `was` but student detail** — and, since WO-3.75, the Record dialog's *What
  changed*, which is handed one version of a cell (its value and flag at the recording, beside its
  value and flag now) and never the trail: not the grade engine, not a signal, not a merge field,
  not the printed sheet, not the CSV. What a dated score should mean for the praise rules is parked in
  `plans/future-features.md` § Gradebook as the owner's ruling to make. The score grid marks a cell
  that has a past and student detail lists the trail, and both are **absent under presentation mode**
  (the owner, 2026-10-04). No `SCHEMA_VERSION` bump: both keys are optional, so every backup written
  by an earlier build restores unchanged.
  **A hold and a commit are version boundaries** *(added 2026-10-07, WO-3.52; the owner's rulings 1
  and 2, both as amended 2026-10-08 — see* Held columns *under the grade math for the principle they
  come from)*. **The score a cell carried when its column was held** — a value or a flag, last
  written at or before the column's `heldAt` — counted, so **the first held write pushes it onto
  `was`**, however soon after its own `at`, with the stored `was` kept beneath it exactly as stored;
  a blank as that first write keeps the cell as `{ v: null, at, was }`. **Every other held write
  replaces and pushes nothing**, however long since the last one: a version typed while held counted
  toward nothing, so a cell first typed while held keeps no history until the commit. A cell holding
  only a note, or a blank kept for its past, counted toward nothing and pushes nothing; its trail is
  frozen as it stands and resumes on the next commit. **After a commit, the commit is a version
  boundary**: a cell last written at or before the column's `committedAt` is the committed version,
  and the first change after the commit pushes it whatever its `at` says — type 72 while held, commit
  at 9:02, change it to 75 at 9:03, and the 72 is on the trail, where measuring five minutes from when
  it was *typed* would have dropped it. A write after the commit opens an ordinary five-minute window
  from its own `at`. **A recording is the third boundary** *(WO-3.79)*: a cell last written at or
  before the newest recording of its class and term is the version that recording saw, and the first
  live write after the recording pushes it however soon, so a typo fixed a minute after recording
  cannot swallow what was keyed into the SIS — see § Recording a quarter's grades. A held write
  ignores it, as it ignores the five minutes. At all three boundaries **the same second counts as before** (stamps are
  second-granular, and a spare trail entry is cheaper than a lost score that counted), **a cell with
  no `at` counts as before**, and **a held column with no `heldAt` is read as held from before any
  score was typed**, so nothing is pushed for it. All of it is `reviseCell()`'s: the two score
  writers tell it whether the column is held and when it was held and committed, built from
  `isHeld()` and the assignment's own `heldAt` and `committedAt` — and, since WO-3.79, the
  document's `termRecords` with the assignment's `classId` and `termId` — and decide nothing with the
  answer.
  **A cell does not know its column is held** — there is no marker on the cells, so a restore, a copy
  or the past-due sweep cannot write one half of it.
- **Attendance stores only exceptions.** Present is the absence of a mark. A class of 25 with two
  absences is two entries, not 25 — which is also why marking attendance is fast.
- **`U` means unconfirmed, and it is temporary.** Writing the first mark in a class also writes `U`
  for every student in it; confirming a student present deletes their entry. So a class you are
  part-way through holds a `U` for everyone you have not reached, and a class you have finished
  holds none — the rule above still describes the document at rest. **A `U` counts as an absence**
  wherever attendance is counted. *(Added 2026-08-06, WO-2.10. The owner's reasoning: an unmarked
  student should read as absent rather than present, so that a class interrupted mid-period records
  "I had not accounted for these students" instead of a silent room full of `P`. `U` never appears
  on a button, in a total, or in a report — it is scaffolding the finished record does not contain.)*
- **A class with no record at all is not a class of absences.** It is *not taken yet*, and it counts
  toward nothing. The `U`-is-absent rule applies only inside a class someone has started taking.
- **A mark cell is always an object**, never a bare code string — the same rule as a score cell, and
  for the same reason. `T` and `D` carry `at`, the moment the mark settled, from the device clock;
  any mark may carry a `note`. Both are simply absent where they do not apply. *(Added 2026-08-06,
  WO-2.10. Planbook recorded that a student was tardy and never when — never specified, so nothing
  could have caught it. Twenty minutes late and two minutes late are different conversations with a
  guardian, and Phase 5's templates want the difference.)* **The time lives in the cell and nowhere
  else** — a mirrored `log` entry would make one event into two records.
  Three details that follow, all settled in `src/attendance.js`:
  **`at` is a local ISO timestamp with its offset** (`2026-09-09T08:14:00-04:00`, never a `Z`), so
  the hour read back is the hour the teacher's clock showed.
  **The tap stamps `at` only on today's column**: the device clock is not evidence about a class two
  weeks ago, and a wrong arrival time beside a student's name is worse than none — a mark tapped onto
  a past day is `{ "code": "T" }` and no more. **The teacher may type a time on any writable
  day** *(WO-2.55, 2026-09-28)*, in the history dialog beside the note, for a `T` or a `D`: a tardy
  caught ten minutes late today, or one entered after the fact. A typed time is stored in exactly the
  shape a stamped one is — same field, same local-with-offset form, no flag saying which it was — and
  **its offset is the mark's own date's**, so an October tardy typed in November reads `-04:00`. An
  emptied field deletes `at`. A `D` carrying a `passId` is the exception: the pass closed on that
  same stamp, so only the tap ever writes its time.
  **A `U` carries nothing but its code.** No time, no note; it means nobody has looked at that
  student yet, and its whole entry is deleted the moment somebody does.
  **And a `D` may carry one field more — `passId`** *(added 2026-08-06, WO-2.8)*, the hall pass that
  dismissal closed, present only when there was one to close and never on any other code. It is on
  the cell because the link has to die at exactly the moment the `D` does, and the cell is the only
  record in the document whose lifetime is exactly the dismissal's; finding the pass by matching
  student and time instead would be the `name + time` join that made Roll Call!'s rows fragile.
  **The link is live only on today's column, in both directions** *(corrected 2026-08-07)*: a `D`
  typed onto a past day closes nothing, and editing a past-dated `D` reopens nothing. Yesterday's
  cell still carries yesterday's `passId`, and a past column is unlockable — so an ungated reopen
  would push a finished pass back into `openPasses` with yesterday's time out and delete a real
  dismissal out of the append-only history. A past-dated edit drops the field with the cell instead:
  the pass stays in `passes` as the honest record of a trip that did happen, and stops being
  undoable, which is the same accepted loss as the two class-level resets that wipe `marks`.
- **There is no schedule model.** A class met if it has an attendance record without an
  `exception`. Three distinct states — *met* · *dropped* · *not taken yet* — and the third is not
  the second. See [`../plans/rotating-schedule.md`](../plans/rotating-schedule.md).
- **`log` is append-only.** Roll Call! made hall passes append-only after matching rows by
  `name + time` proved fragile. Same reasoning, same answer. **There is no correction mechanism and
  that is a ruling rather than a gap** *(the owner, 2026-08-20, after a round trip; built at
  WO-4.4)*: a correction is **an ordinary later entry that says so** — no `correctsId`, no
  strikethrough, no delete, and no rule about which of two entries a reader should believe. The
  ruling first arrived as *"you can just delete and re-enter"*, which would have reversed this line,
  WO-4.4's Append-only deliverable and its acceptance line in one move; it was put back the same day
  and settled the other way. **Nothing in the log is deletable.** `src/log.js` is the only writer and
  the only thing it does to the document is `push`.
- **Three kinds share `log[]`, and the `kind` filter is the whole of the firewall between them.**
  `behavior` and `note` are written by WO-4.4's sheet off a roster row; `contact` is written by
  WO-5.4's handoff — the click on `Open in my mail app` — and is the record of outreach that
  actually left the building, which the cooldown reads and which `{{behavior.recent}}` does **not**
  render into an email: that field asks `src/log.js` for `behavior` by name and can never be handed
  a contact or a note. A behavior note is one missing filter away from going home in a message, so
  every reader in `src/log.js` names the kinds it wants and **there is no exported reader that hands
  back the whole array**. The second half of that firewall is `audience`: an entry written by the
  teacher for herself carries `audience: ""` — it went to nobody, which is the truth — rather than a
  value the cooldown could count as outreach.
- **A `contact` records TWO audience fields under several recipients, and the second is an addition
  rather than a widening** *(WO-5.15, 2026-09-20)*. A draft goes to several people since WO-5.8 —
  both guardians, or a guardian and the counselor — and has no single drawer, so the record carries
  **`audience`, the primary's**, which is the one the words were written for and every merge field
  resolved against, and **`audiences`, every drawer the message reached, that one first**. The
  scalar keeps its type, its meaning and its three readers; nothing in the app rewrites an entry,
  and one written by an earlier build has no `audiences` at all, so `src/log.js`'s
  `contactAudiences()` reads it back as `[audience]` — the truth about a message that went to one
  drawer. **The list counts drawers and never people**: both guardians are the `guardian` audience,
  so a draft to the two of them records `["guardian"]` where a draft to a guardian and the counselor
  records two, and the duplicate is taken out on the write. Every `contact` carries the field,
  including a single-recipient one, so no reader has to ask which build wrote a row; a `note` or a
  `behavior` entry carries `""` and `[]`, which is the emptiness rule above read on both halves.
  **Neither field is ever part of the cooldown's key** — that is `studentId + ruleId`, so a message
  to three people silences exactly what a message to one would, and both fields cross out of
  `src/log.js` for a sentence and for nothing else.
- **`ruleId` is on a `contact` entry and on nothing else, and it is what makes the cooldown
  possible** *(named WO-4.5, 2026-08-27; written by WO-5.4, 2026-08-29 — this line said WO-5.3
  until that day, and that work order built the flow without writing anything at all)*. It carries `src/signals.js`'s own
  `hit.ruleId` unchanged — `grade-fell`, `absence-run`, `grade-rose` — so the two vocabularies are
  one and nothing has to map between them. **The cooldown keys on `studentId + ruleId`**, which is
  that work order's stated trap: keyed on the student alone it hides a NEW problem because you
  emailed about an OLD one, so a student written home about for a grade fall on Monday is still on
  Tuesday's list for four missing assignments.

  **Only the contact writer writes one.** `newLogEntry()` writes the seven fields above for the two
  kinds the sheet authors and was not touched when WO-5.4 landed — a `ruleId: ""` on every behavior
  note would be an eighth field that never means anything, paid for by every document, for a kind
  Phase 5 owns — so `newContactEntry()` beside it is a second record builder rather than an eighth
  argument. The value written is `hitFor(tone)`'s own `hit.ruleId`, which is the signal the DRAFT
  spoke from, so the message and the suppression are about the same rule by construction. So **the
  reader tolerates its absence and a contact without one silences nothing** — it is about no signal
  anybody can name, which is the state a draft opened from the student record about a student
  nothing has fired for actually reaches. That under-fires rather than over-claims, which is the same posture the turnaround rule
  takes: a duplicate email costs a teacher a minute, and a contact of unknown subject silencing
  every signal is this work order's trap arriving through a missing field.

  **The cooldown is therefore class-blind, because the record is** (see the bullet below). An email
  about a grade fall silences that student's grade-fall row in every section she is in, since
  `log[]` cannot say which one it was about. **WO-5.4 wrote the first one and did not decide
  otherwise**: the handoff records the student, the audience, the words and the rule, and no class —
  not even the one the draft was opened from, which is on the modal's own subtitle and was deliberately
  not copied into the record. Inferring it would be a join on something the document does not store.
- **A log entry carries no `classId`, and that is the shape rather than an omission.** It is a
  record about a child, so "two behavior notes in the last 30 days" counts across every class she is
  in, and the concern rule fires in both sections of a student the teacher has twice. Inferring a
  class from whichever roster the entry was written on would be a join on something the document
  does not store.
- **Hall passes are two collections, and neither of them is `log`.** *(Added 2026-08-06, WO-2.8.)*
  `openPasses` is **state** — who is out of the room right now — and `passes` is **history**, one
  entry appended per pass that ended and never edited afterward. An open pass is in the document
  rather than in a module variable because that is the entire point of that work order: Roll Call!
  keeps `activePasses` in memory, and on an iPad PWA that iOS suspends and force-quits, that means
  losing track of a child who is physically out of the building. `passes` is not folded into `log`
  under a fourth `kind`, even though `log`'s append-only rule above cites hall passes as its
  precedent: `log` is the **outreach** record that Phase 4's cooldown reads and Phase 5's
  `{{behavior.recent}}` renders into an email, the two record shapes share no fields, and a pass in
  there is one missing `kind` filter away from a bathroom trip going home in a message. A pass is
  keyed by `studentId` and `classId` and holds no name, so renaming a student neither orphans nor
  re-attaches their passes. `minutes` is computed on return from the two stamps and stored, because
  it is the number a history view reads and it must not change if a clock does. The **local date**
  of a pass is the first ten characters of `out` and is deliberately not a second field.
  **A pass never touches attendance.** The one coupling runs one way: a `D` on today's column closes
  the student's open pass and records `endedBy: "dismissed"`, and taking that `D` back retracts that
  one entry by its id and puts the pass out again. That retraction is the only removal from
  `passes` there is, and it exists so that a mis-tap does not leave a trip in the history that never
  happened. The id it retracts by is on the `D` mark cell — see the cell rule above.
  **A pass may carry a `note`**, optional and absent where unused, exactly like a mark cell's
  *(added 2026-08-07, WO-2.11)*. It is typed on the banner card while the student is out, so it
  lives on the `openPasses` entry, and `closePass()` copies it onto the `passes` entry on the way
  past — a note that died on the return would be a note nothing could ever render. An empty or
  whitespace-only field deletes the key rather than storing `""`.
  **An OPEN pass may also carry `alerted`** *(added 2026-08-13, WO-2.9)*, `1` or `2`: the highest
  overdue alert this trip has already produced, at five and ten minutes out. It is absent until the
  first one fires and it exists so that "each alert fires once" survives a repaint, a reload and a
  force-quit — the same reason the pass itself is a record rather than a module variable, since the
  screen that decides to alert re-renders every second. **It is the one pass field that does not
  cross into history**: `closePass()` builds its entry field by field and this is not one of them,
  so a finished trip records how long it took and not what the app said about it while it was
  happening. Nothing resets it, because nothing has to — the record it lives on is gone the moment
  the student is back, and a student sent out again gets a new pass with no `alerted` on it. The
  **elapsed** time a card shows is not stored anywhere at all: it is `now` minus `out`, computed at
  every paint, because iOS suspends timers in a backgrounded PWA and a stored count would come back
  wrong without saying so.
- **Cancelling a pass removes it from `openPasses` and writes nothing at all.** *(Added 2026-08-07,
  WO-2.11.)* A pass issued by mis-tap is not a trip: the student never left the room, so there is no
  history to append and `passes` is not read, written, or reached by `cancelPass()` — which is
  addressed by class and student and can only ever find an OPEN pass. **This is not a second
  exception to the rule above.** The retraction of a dismissal remains the only removal from
  `passes` there is. The alternative — cancelling as a return with `minutes: 0` — was rejected
  explicitly: it is the smaller change and it writes the phantom trip that cancelling exists to
  prevent, permanently, into the record Phase 4 reads as a signal. A note typed on a cancelled pass
  goes where the pass goes, which is nowhere.

## Grade math — weighted categories

*(The default, and since WO-3.30 one of two formulas — the second, total points, is under its own
heading below, before *Extra credit*.)*

Per category, `earned / possible` over that category's graded work. The final grade is the
weighted average of those, **with the weights of empty categories redistributed** — otherwise
every grade is wrong until each category has an assignment.

What each cell does to the math:

| Cell | Earned | Possible |
|---|---|---|
| `{ v: 87 }` | 87 | full points |
| `{ v: 78, flag: "late" }` | 78 | full points — **`late` is a record, not a penalty** |
| `{ v: null, flag: "missing" }` | 0 | full points |
| `{ v: null, flag: "excused" }` | — | — (drops out entirely) |
| `{ v: 62, flag: "excused" }` | — | — (drops out entirely; the 62 is kept, not counted) |
| no key | — | — (ungraded; invisible to the math) |

**Excused keeps the score it had, and it still counts toward nothing** *(WO-3.68, the owner's ruling of
2026-10-21)*. Excused means *this counts toward nothing*, not *this is gone*: marking a scored cell
excused keeps its `v`, and the engine, which returns on the flag before it reads `v`, puts it in neither
earned nor possible exactly as it does an excused blank, in both grading modes. Until then the score grid
erased the number when a cell was excused, on the argument that a number shown in a cell the grade is not
using is a silent wrong number; the grid now draws that number **struck through** instead, so it is shown
and plainly not counted. Typing into an excused cell changes the kept score and leaves it excused;
emptying the field clears the score and keeps the flag; taking the flag off lets the kept score count.
**Every reader of a cell asks the flag before the value** — an excused cell's number is a record, never a
score. `missing` is unchanged and still holds no number. An old `{ v: null, flag: "excused" }` cell is still
valid and draws as it always did, so there is no `SCHEMA_VERSION` bump — and a score erased by an earlier
build is not recovered, because nothing kept it.

**Missing is marked, never inferred.** An earlier draft computed it from the due date — blank plus
past-due equalled zero. Explicit marking is better and it's what the owner asked for: the grade
never changes because a date rolled over, and a teacher who hasn't finished grading isn't
accidentally failing half the class. The due date is still useful, but only as a *prompt*: "6
blanks are past due — mark them missing?" A suggestion the teacher accepts, not arithmetic that
happens to them.

*(Built at WO-3.6, 2026-08-13, and the paragraph above is its specification word for word.* `src/past-due.js`
*owns it: a banner above the score grid and the assignment list, a review of the exact cells it means, and
one write of* `{ "v": null, "flag": "missing" }` *to those cells and no others. Three things it decided that
this paragraph did not say. **The set is narrower than "the cell is empty"**: a cell carrying no key at all,
or neither value nor flag — so an* `excused` *student is never swept (that would turn a decision into a
zero) and neither is a* `late` *with no score yet (that flag records that the work arrived). **A due date
that is today has not gone by**, and an empty one can never be past due. And **the dismissal is not in this
document**: it is* `planbook_pastDueDismissed` *in* `localStorage` — *an assignment id and* `true`, *nothing
from inside a year — because this file would otherwise have to carry a field, and a restore would resurrect
or destroy a UI nudge along with the grades.)*

`late` carries no penalty. If a penalty is ever wanted it becomes a per-category setting, and it
must be visible in the cell — a score that silently isn't what you typed is the worst thing a
gradebook can do.

**Category weights do not have to total 100 while a class is being set up, and nothing is blocked
while they don't.** A class halfway through totals 85; a class the teacher has not opened yet has no
categories at all. Neither is an error state and neither is refused — the editor says what the
weights come to and lets her carry on, because the alternative is an app that blocks setup until it
is perfect. Scores can still be entered the whole time. Weights are stored exactly as typed —
decimals included, and `0` is a real weight, which is how a teacher stops a category counting
without destroying the work filed under it.

**But there is no grade at all until they total 100.** *(Owner's decision, 2026-08-09.)* Not a
provisional figure, not a figure with a label on it, not a best guess — **no number.** Screens that
show a grade show its absence and the reason: *the weights come to 95%, so there is no grade yet.*
A class with no categories is the same case for the same reason — and since WO-3.41 it is told so
in its own words, *this class has no grading categories yet*, rather than that its weights come to
0%; the engine's reason is the same either way.

This **replaces** the paragraph WO-3.1 added here on the morning of the same day, which said the
engine should divide by the actual total so "a class at 85 still produces a sensible weighted average
and only the label changes." That was written by the work order that shipped the categories editor,
which flagged it in its own result file as the thing to cut if it had legislated into WO-3.4's
territory. It had, and the legislation was wrong. **The scar worth keeping:** a weighted average over
weights that do not add up is arithmetic nobody asked for, dressed as an answer — and a teacher
mid-setup would have been shown a number, told it was provisional, and had no way to tell how far off
it was. Refusing to print one is both simpler and truer, and it deletes the whole question of what to
divide by.

`src/categories.js` owns the determination: `weightTotal(cls)` and `isProvisional(cls)`, both pure
functions of a class. **`isProvisional()` now means "this class has no grade", not "this grade is
provisional".** Its name and its copy are owed a correction — see the note in WO-3.1.

### The second formula — total points *(WO-3.30, 2026-10-02)*

**A class with `gradingMode: "points"` is graded on everything earned over everything possible,
weights ignored.** Its categories are kept — they still file work, carry their own percentage and
drive the score grid's category filter — and only the class grade's formula changes. The cell table
above is unchanged: a missing cell is still zero out of the full points, an excused one is still in
neither total, a zero-point assignment is still extra credit.

- **One function answers both.** `classGrade(doc, cls, termId, studentId)` in `src/grade-engine.js`
  branches on the mode, and every screen, signal rule and merge field calls it. The weighted-only
  function it replaced was removed rather than kept beside it, and `tools/wo-sweep.mjs` § 27 keeps
  its name out of `src/`. `projectedClassGrade()` takes the same branch, and the *solved, not
  searched* argument holds unchanged: `(E + rate × owed) / (P + owed)` is a straight line in the rate.
- **The same shape either way, so no caller branches.** Each category's `effectiveWeight` is its share
  of the total `possible`, and its `contribution` is its `earned` over the total `possible`, × 100,
  so a detail screen's contributions column still adds up to the grade printed above it.
  `percentage` is the fraction itself — total earned ÷ total possible — rather than the running sum
  of contributions.
- **The weights-total-100 refusal does not apply**: there are no weights in the formula to be wrong,
  so a points class has a grade as soon as anything worth points is graded. `no-graded-work` still
  applies — a total possible of zero is `n/0`, which includes a student whose only graded work is
  extra credit.
- **Work filed under no category counts toward a points grade** *(the owner's ruling, 2026-10-02)*.
  It carries no weight, so it counts toward nothing in weighted mode, and that has not changed; in
  points mode there is no weight for it to lack. "No category" means a `categoryId` that is none of
  the class's category ids — blank, or an id from a document or build that did not clear it — the
  same test the assignment list's *Not in a category* group draws by. **Removing a category is the
  usual way in** *(WO-3.43, the owner, 2026-10-04)*: a removal deletes the category and nothing
  else, and each assignment filed under it in that class has its `categoryId` set to `''` — the value
  an assignment created in a class with no categories already carries — with its score column
  untouched. So in weighted mode that work stops counting until it is filed again, and the remaining
  weights keep what was typed, so the class totals less than 100 until the teacher sets them; in
  points mode it goes on counting, in this row, and no grade moves. *(Until WO-3.43 a removal took
  the assignments and their scores with it — WO-3.1's third deliverable, reversed.)* It arrives as
  **one more row at the foot
  of `categories`**, `id: null`, named `no category` (the score grid's and the grade sheet's own
  words for such work), weight 0, present only when that work has something graded in it. A row
  rather than a silent addition to the totals, so that the contributions still add up on screen.
  `openWork()` does not list it — it walks categories only, as before — so a screen listing
  outstanding pieces does not name an uncategorized one; the projection counts it anyway, because
  it is in the grade.
- **`pointsShare(doc, cls, termId)`** is each category's share of the points assigned in the term
  so far — every assignment at its full points, graded or not, with the `no category` row when
  loose work holds points. It is what WO-3.31's editor draws in place of weights, and it reads no
  clock: "so far" is whatever has been created.
- **A row whose only graded work is extra credit still contributes** *(WO-3.34)*. In points mode a
  category — or the `no category` row — holding only zero-point work scored above zero has no
  `percentage` (`n/0`) and does have a `contribution`: its earned points over the class's total
  possible. Student detail decides a row is empty only when it has **neither**, the same test its
  cent allocation keys on, so that row draws its earned points over 0, a dash for its percentage,
  a 0% share and its cents, and the column still adds up to the Overall. In weighted mode such a
  category has neither and still draws as empty, as before.

### Held columns *(WO-3.52, 2026-10-07)*

**A held column counts toward nothing.** An assignment carrying `held: true` is skipped by the grade
engine before any cell is read: its scores, its `missing` flags and its `excused` flags move no category
percentage, class grade, letter, points share, projection or `openWork()` row, in either grading
mode and whether or not it is filed under a category. The cell table above is unchanged; it simply
never sees the column. The rule lives at the engine's two walks over a class's work —
`assignmentsFor()` and `looseAssignments()` in `src/grade-engine.js` — and nowhere else, and
`isHeld(assignment)`, exported beside them, is the one reader of the key: only `true` holds.

- **Absent means live.** Every assignment written by every earlier build is live, every backup
  restores unchanged, and there is no `SCHEMA_VERSION` bump — the rule an absent threshold key and an
  unseeded settings block already follow.
- **`heldAt`** is a local stamp (the `at` form, from `localStamp()`) written when a column is held or
  created held, and overwritten by a later hold. It stays after a commit and means something only
  while `held` is set. A held column without one is read as held from before any score was typed.
  *(Added 2026-10-08, the owner's amendment to ruling 2, which cannot be kept without knowing which
  versions of a cell were there before the hold.)*
- **`committedAt`** is a local stamp written when a held column is committed, overwritten by a later
  commit, and absent on a column that was never held. Nothing in the grade reads it, nor `heldAt`;
  both exist for the history rule under *score cells* above.
- **One principle, the owner's own, is what both history rulings derive from: every score that
  counted toward a grade appears in the trail, and versions that never counted do not.** A hold is a
  boundary because the score before it counted; edits while held replace one another because none of
  them counted; a commit is a boundary because the committed score is about to count. **The one
  deliberate exception is WO-3.33's five-minute correction window**: a typo fixed inside it counted
  for a moment and is still not kept, because a trail of *8 → 88* is noise a teacher would stop
  reading. A future rule about the trail is checked against this sentence first.
- **`excused` is not a way to hold a column.** It is a decision about one student and is already in
  the math; a held column is the teacher's decision about a whole piece of work.
- **`openWork()` loses a held column** as a side effect of the walk. That is correct for a grade, and
  since WO-3.47 the screens that list outstanding work ask a **sibling**, `heldWork(doc, cls, termId,
  studentId)`: the same rows from the same per-cell branch (`open`, `missing`, `bonus`), over the held
  columns of the class's categories and then, since WO-3.80, the held columns filed under no category
  (`categoryId: null`, *no category*) — so a held column is listed however it was filed — each stamped
  `column: 'held'` (`HELD_COLUMN`). `heldExcusedWork()` has the same scope. It is a
  second array rather than a new state in `openWork()`, because `openWork()` feeds the projection —
  `planned()` sums its `open` and `missing` rows — and a held row there would put a column that counts
  toward nothing into *what it would take to move*. The two sources are cut from one walk by the one
  asker, so a column is in exactly one of them and a commit moves it across without counting it twice.

**Holding and committing** *(WO-3.46, 2026-10-08)*. A teacher holds a column with *Hold* on its
score-grid head, or with *Hold out of the grade* in the assignment editor, and commits it with
*Commit* on the same head, or by unticking that box. `src/held-column.js` holds the only two writers:

- **Hold** is one `update()`: `held: true` and a fresh `heldAt` (`localStamp()`), overwriting an
  earlier one. A column created held gets both.
- **Commit** is one `update()`: `held` deleted and a fresh `committedAt`, overwriting an earlier one.
  `heldAt` stays.
- **Neither touches a score cell**, and each refuses rather than writes when it would change nothing
  (holding a held column, committing a live one), so `rev` never moves for a no-op.
- **A new column is live.** The editor's box starts unticked, and a copy is live whatever its source
  is (`confirmCopy()` builds a copy from named fields, so `held` cannot ride across).

**Every hold and every commit is one tap behind a confirm that shows what moves** (the owner's ruling
3). The confirm names each student whose class grade in the column's term changes, in the grid's
order, with the grid's figures, before and after — *"Reed, Jordan — 84.00% B → 78.00% C+"* — and
says so in words when none does. **Both figures are `classGrade()`'s**, asked once on the document and
once on a shallow clone with that one column's `held` flipped; the confirm has no arithmetic of its
own, which is what stops it disagreeing with the grid behind it. Declining — its second button, the
✕, Escape or the backdrop — writes nothing. The editor's box opens the same confirm **on the tap,
never at the close**, so it cannot stack with WO-3.50's scored-move confirm at Done. The one tap that
writes without it is a column the editor's create flow has only just written, with nothing entered:
nothing on it can move a grade.

**Every reader outside the engine, and what it does with a held column** *(the owner's table of
2026-10-07, started by WO-3.53 on 2026-10-08 and completed by WO-3.47)*. Each reader that needs to
know asks `isHeld()`; **no file in `src/` outside `src/grade-engine.js` reads the key**, which
`tools/wo-sweep.mjs` § 30 asserts — with two named exceptions that are not an assignment's key, a
`reviseCell()` descriptor and the cooldown list's own word, and the writer: `src/held-column.js`, and
only as `.held = true` or `delete ….held` — a read of the key there is still a read. Since WO-3.46 the
sweep also refuses `held` named in a destructured parameter, `({ held }) => …`. A reader that follows the engine through `classGrade()` or `openWork()` holds no
test of its own, because a second filter over a list already filtered is a second opinion about what
*held* excludes.

| Reader | With a held column | Built |
|---|---|---|
| `src/signals.js` — the per-class `sequence`, so `countedWork()`, `scorePercents()`, `termWork()` and every rule fed from them | **Skips it.** A signal built from a score the grade does not count contradicts the grade on screen. `grade()` / `gradeWithout()` are `classGrade()` and `missingWork()` is `openWork()` with `uncategorizedWork()` (since WO-3.81), so they follow the engine with no test of their own. A held column also does not count toward a rule's *not yet* minimum | WO-3.53 |
| `src/past-due.js` — the set the prompt offers | **Not offered.** A held column is work in progress, and the prompt asks about work that is finished and late. The sentence, the review, the column-head tint and accept lose it together; once live it is asked about like any other | WO-3.53 |
| `src/graded-pieces.js` | **Skips it**: a category whose only work is held has no counted work, and the screen says the engine's own sentence | WO-3.53 |
| `src/merge-fields.js` — `{{missing.count}}`, `{{missing.list}}`, `{{grade.percent}}`, `{{grade.letter}}` | **Follows the engine**, by construction: the four are `openWork()` and `classGrade()` — the two missing fields with `uncategorizedWork()`'s `missing` rows since WO-3.81, which hands back no held column either. A guardian is never told about a held column's zero | WO-3.53 *(no filter of its own)* |
| `src/glance.js` `queueRows()` and the home card's *N to grade* | **Counted as waiting**: `heldWork()`'s `open` rows join `openWork()`'s, under the same `open`-only rule — a held cell marked missing, or a zero-point blank, is no more "to grade" than on a live column. The queue row forwards the engine's `column` marker and its line reads *· held*. Neither reader asks whether a column is held | WO-3.47 |
| `src/detail.js` — open work and projections | Open work **lists it, marked *held***: a card of its own, *Held out of the grade*, under the missing work, in the engine's three states and the score grid's indigo `Held`; the hero line adds *· N held*; the student CSV's Work section carries the same rows, its State cell reading *held — …*. **Projections leave it out**: the to-move card is fed `openWork()` alone, and the missing card's *already in the grade* sentence never lists a held row | WO-3.47 |
| `src/grades-report.js` — the grade sheet and CSV | **Includes it, marked held** — a *held* line in the printed column head (and a fifth key entry when any column is held), and `(held)` after the name in the CSV's header cell and its column key, both asked of `isHeld()`. The class grade beside it is `classGrade()`'s and does not count it | WO-3.47 |
| `src/calendar-derived.js` — due dates | **Unchanged.** A due date is a date whether or not the column counts | Nobody |
| `src/score-history.js` `scoreHistoryCard()`, `src/score-notes.js` `scoreNotesCard()` | **Unchanged.** Both cards are about the cell, not the grade | Nobody |

### Dropping each student's lowest N *(WO-3.69, the owner's rulings of 2026-10-22)*

**A category may carry `dropLowest`, a whole number, and the grade engine leaves each student's lowest
N scores in it out of that category's earned and possible.** An absent key drops nothing — the rule an
absent threshold key follows — and only a whole number above zero drops anything; a malformed value
reads as absent. The categories editor's *Drop lowest* field writes it, and blank or `0` there
**deletes** the key. `newYearDocument()` gains nothing and there is no `SCHEMA_VERSION` bump, so every
backup written before this build restores and grades exactly as it did.

**The count is set per quarter** *(WO-3.83, the owner, 2026-11-26: "some quarters we might do 1, some
we might do 2 or more")*. The engine always **dropped** per term — `categoryResult()` and `isDropped()`
take a `termId`, so each quarter drops its own lowest N — and what was year-wide was **N itself**. So
a category may carry `dropLowestByTerm`, `{ [termId]: n }`, and `dropCountOf(category, termId)` reads
it:

- **Wherever the map is present it governs.** A term with no key in it drops nothing, whatever else
  the category carries — so a hand-edited category holding both keys is read by its map. WO-3.71's
  malformed-value rule holds **per key**: a `1.5`, a `'2'` or a `-1` under a term reads as absent. A
  map that is not a plain object reads as no map.
- **The legacy `dropLowest` number keeps meaning what it meant**: on a category with no map it applies
  to **every** term. Nothing migrates on load, there is no `SCHEMA_VERSION` bump, and no grade moves on
  upgrade. The editor shows a legacy value in every term's field.
- **The editor writes the map, one field per term.** The categories editor draws a second line under
  each category, *drop lowest* and one small field per term of the class, behind the term's short name
  (`shortTermName()`, `src/term-name.js` — the name the Record bar uses). Only whole numbers above 0 are
  written; blank or `0` **deletes that term's key**, and an empty map **deletes the map** — the
  settings-block rule. A fraction or a negative writes nothing and says why, naming the term.
- **The first per-term edit converts a legacy category, in one `update()`**: the legacy N is written
  under every current term's id, the edit is applied, and `dropLowest` is deleted. Setting Q2 to 2 on a
  category that dropped 1 leaves Q1 at 1, so Q1's recorded grade does not move. Typing the number a
  field already shows writes nothing and converts nothing. From this build on the two keys never
  coexist on a category.
- **Copying a class carries the counts quarter for quarter**, under the copy's own term ids — the
  old-id → new-id pairs `copyClass()` already has. A key whose term is gone is not copied, and a legacy
  number copies as a legacy number.
- **A term removed or added needs no cleanup.** An orphan key is read by nothing; a new term has no key
  and drops nothing — unless the category is still on a legacy number, which covers every term.
- **No mark on a recorded quarter** *(the owner, 2026-11-26)*. A quarter that has ended or been recorded
  draws its field like the others: the record bar (WO-3.72) already says when a recorded quarter's
  grades move, and a locked field would get in the way of a deliberate fix.
- **An earlier build reading a converted category drops nothing**, because it does not know the map —
  so a document opened by an older build after a per-term edit grades every quarter of that category
  with no drop until the newer build reads it again. **Accepted, not repaired**: both of the owner's
  devices update together, and a fallback key written for an older build would be the second truth the
  map exists to replace.

**A dropped score is worked out, not written.** Nothing is stored on a cell. The engine decides at read
time, inside `categoryResult()`, so a later and lower score takes the drop over by itself and the one it
displaced counts again — an `excused` flag written in its place could do neither. `isDropped(doc, cls,
termId, studentId, assignmentId)` in `src/grade-engine.js` is the **only** way a screen learns which
cells are dropped, and it answers from the same walk the grade is summed from, so a tie cannot be
broken one way by the grade and the other by the mark.

The rulings, each of which is a line in the engine:

1. **A `missing` zero is never dropped.** It is the teacher's decision and always counts. The drop
   chooses from **scored** cells only — never `missing`, never `excused`, never blank, and never a cell in
   a held column, which the engine has already left out before the drop is chosen.
2. **Lowest by percentage of the assignment's points**, so 10/20 (50%) is lower than 6/10 (60%). **A tie
   drops the earlier due date**, and equal due dates drop the column further left (the document's
   order, which is the score grid's). A piece with no due date sorts after one with.
3. **Points mode works the same way.** Work filed under no category has no setting, so none of it is
   dropped.
4. **A drop never empties a category.** At most every scored cell but one is dropped, and the one kept
   is the best — so a drop never redistributes a category's weight.
5. **A dropped score still counts toward *A run of low scores*.** That rule reads raw scores and does
   not ask `isDropped()`; every rule that reads the grade sees the drop through `classGrade()`.
6. **Zero-point work is never dropped and does not count toward N.** It has no percentage to rank by;
   its points still add to earned as they always have.

`openWork()` is unchanged by construction — a dropped cell is scored, and scored work is never open.
`projectedClassGrade()` takes the drop as it stands: the outstanding work it adds is never a candidate,
so the set dropped does not move with the rate and the projection stays a straight line. The cost is
stated at the function: where a low projected score would in fact take the drop over, the projection
errs low.

| Reader | With a dropped score |
|---|---|
| The score grid (`src/scores.js`) | **Struck through** by WO-3.68's rule and tagged `dropped` at the cell's bottom-left corner; the accessible name says it. Repainted with the grade on every keystroke, so the mark moves when the drop does |
| The grade sheet and its CSV (`src/grades-report.js`) | **`Dr (62)`** — or `Dr (18 L)` — from the one `markText()` both surfaces print, and a key entry when any cell on the sheet is dropped |
| Student detail and its CSV (`src/detail.js`) | **A card of its own**, *Dropped from the grade*, under the held work, and the same rows in the CSV's Work section, its State cell reading *dropped — scored 6 of 10, not counted* |
| `src/signals.js` | Grade rules **follow the engine** through `classGrade()`; *A run of low scores* **counts it** (ruling 5) |
| `src/merge-fields.js` — `{{grade.percent}}`, `{{grade.letter}}` | **Follows the engine** through `classGrade()`, with no test of its own |

### Extra credit

**A zero-point assignment is the extra-credit mechanism.** *(Owner's decision, 2026-08-09.)* It
follows from `earned / possible` being summed over the category rather than averaged across
assignments: an assignment worth 0 points scored `5` adds 5 to that category's `earned` and 0 to its
`possible`. A student at 13/20 in Quizzes who earns 5 points of extra credit is at 18/20 — 90% — and
nothing special happened in the arithmetic.

Three consequences:

- **A category can exceed 100%, and so can the overall grade.** Nothing caps either. A cap would
  silently discard points the teacher deliberately awarded, which is the same failure as a score
  that isn't what you typed.
- **A category whose `possible` sums to zero has no percentage** — it is `n/0`, not `100%` and not
  `0%`. This happens when a category holds nothing but zero-point assignments. Treat it exactly like
  an empty category: its weight redistributes. **This is the one edge case that will crash a naive
  engine**, and it is reachable by a teacher who makes an "Extra credit" category and puts only
  extra credit in it.
- **No separate extra-credit flag, field, or category type exists**, and none should be added. The
  feature is the absence of a special case.

### Recording a quarter's grades *(WO-3.72, the owner's rulings of 2026-10-23)*

**Grades are re-keyed into Blackbaud by hand, and once a quarter is keyed, a later change here leaves
two grades for one student.** So a class's term can be *recorded*: one entry appended to
`termRecords[]` holding every graded student's percentage and letter, stamped. The design thread is
[`plans/closing-a-quarter.md`](../plans/closing-a-quarter.md); the module is `src/term-record.js`.

```jsonc
{ "id": "tr_…", "classId": "c_…", "termId": "tm_…",
  "at": "2026-11-02T15:10:00-05:00",           // localStamp() — local, with its offset, never a Z
  "grades": [{ "studentId": "s_…",
               "percentage": 88.41666666666667,  // classGrade()'s own float, unrounded
               "letter": "B+" }] }               // classGrade()'s own letter
```

- **No lock.** A recorded quarter stays editable, always. Grade changes after a quarter ends are
  normal for about two weeks; the answer is a record and a reminder.
- **Created by its first write, never seeded** (WO-6.1's rule). `newYearDocument()` has no
  `termRecords` key and `SCHEMA_VERSION` did not move, so every earlier backup restores — and an
  absent key reads as *unrecorded* through every reader.
- **A recording appends, like the log, and the newest wins.** `recordTerm()` is the one writer and
  does one thing — a `push` inside one `update()`. Nothing in the app edits or deletes a record. A
  second recording is a second entry; the newest by `at` wins, and a tie goes to the later write
  (`at` is second-granular — the log's rule). **The history is kept and no screen reads it**:
  `newestRecord()` is the only reader of a record, and it hands back the newest and nothing older.
  Revisit at year end ([`future-features.md`](../plans/future-features.md) § 6).
- **Who is in a recording**: every student on the class's roster whose `classGrade()` has a
  percentage, in roster order. Each figure is the engine's own, never a second computation. A class
  with nothing graded records an empty `grades` — the truth about what was keyed.
- **Whether a quarter still matches is derived at read time, never stored.** No edit path writes a
  "changed" bit, so none can forget to. `noLongerMatching()` walks the class's **current roster**,
  asks `classGrade()` for each student, and compares against the newest record. A student is
  reported — `{ studentId, recorded, live }` — when she has a grade now and was not in the record
  (`recorded: null`), or was in it and her live percentage or letter differs, **including a grade that
  has gone** (`live` with a null percentage — Blackbaud still holds what was keyed). With no record it
  answers `null`, which is not the same answer as `[]`.
- **Both the percentage and the letter are compared**, and a percentage that moves inside one letter
  is a change. **Percentages are compared at the two decimals the screens print**, through
  `formatPercent()`, so a float that prints the same is never a change.
- **A student who has left the class's roster is left out** *(the owner, 2026-10-23, at WO-3.72's
  start)* — not reported as changed, not counted, not listed, even if she is in the newest record and
  her grade has since moved. A withdrawal is Blackbaud's business, and a reminder that cannot be
  cleared is worse than none. That is why the comparison walks the roster and never walks a record's
  own `grades[]` looking for people.
- **The term's end is read against the clock** — `termEnded()` (strictly after the end date) and
  `termEndsToday()` — which is why this module is not part of `src/grade-engine.js`, which reads no
  clock. The import runs one way: the module imports the engine, and nothing in the engine imports it.
- **Empty boxes**: `emptyBoxes()` counts the cells in a live column of the term, across the roster,
  with no score and not flagged `excused` or `missing` — so a `late` mark with no score **is** empty
  and a dropped cell never is (it always holds a score). It asks the engine's `openWork()` for them
  rather than testing a cell itself, so the line and the queue cannot disagree. It returns the count
  and the categories they are in, for *There are 7 empty boxes in Q1, across Exams and Projects.*
  **A held column's cells are not empty boxes**; `heldColumns()` names the held columns of the term
  on a line of their own.
- **Work filed under no category is counted as empty boxes too, in either grading mode** *(the
  owner, 2026-10-23, built at WO-3.73)*, named last, as *no category* (`id: null`), after the class's
  own categories. The engine answers it with a sibling of `openWork()` — `uncategorizedWork()` —
  rather than a wider `openWork()`, which feeds every projection; no projection's figures move. **In a
  weighted class, scored uncategorized work is in no grade** — it has no weight to sit under, and the
  engine does not give it one — so the Record dialog says so on a line of its own:
  `looseWorkOutOfGrade()` counts the live uncategorized columns holding a score or a missing mark,
  from the engine's `uncategorizedScores()` and `uncategorizedWork()`, and answers 0 in a points
  class, where that work is in the grade.
- **The bar and the dialog read one answer** *(WO-3.73, made a list at WO-3.77)*.
  `termsNeedingRecord()` names **every** one of a class's terms that wants recording, as
  `{ termId, state, count, at }` — `ends-today` on its end date, `unrecorded` after it, or `changed`
  with the count of `noLongerMatching()` — **unrecorded (and `ends-today`) before `changed`, then
  newest first by the term's place in `cls.terms`** (the owner, 2026-10-29), never by its label or
  its dates. The bar draws one line per entry in that order, and the dialog lists
  `noLongerMatching()`'s rows, each carrying `letterChanged` so the screen compares nothing. The
  single-term `termNeedingRecord()` it replaced is **retired**, not kept as the list's head: it
  answered the earliest term only, so an unrecorded Q1 hid every later quarter on a bar with no ✕.
  `gradesToRecord()` is the writer's own list, shared with the dialog's first form.
- **Grading settings stay per class**, not per term — **except the drop count, which is per term since
  WO-3.83** (§ Dropping each student's lowest N). The weights and the letter scale still apply to every
  quarter, so a weight or letter-scale change made after a quarter is keyed moves its grades; a drop
  count changed for one quarter moves that quarter's alone, and converting a legacy year-wide count
  keeps every other quarter's. Either way the comparison reports exactly the students whose figures
  moved.
- **What changed is read from each cell's own history** *(WO-3.75)*. `whatChanged()` answers, for
  each of `noLongerMatching()`'s students, every live score cell of the term written since the newest
  recording's `at`, as `{ then, now }` — each `{ v, flag }` — from `src/score-history.js`'s
  `scoreChangeSince()`, which is what reads the history. **The value at the recording is the cell's
  latest version at or before it**, the stamps compared as instants (a local stamp carries its
  offset, and two either side of a daylight-saving change sort wrongly as strings). **The reader
  trusts the trail across a recording** *(WO-3.79, the owner's ruling of 2026-10-31)*: since a
  recording is a version boundary (next bullet), the first write after it always keeps the version
  the recording saw, so `then` is the latest version at or before the recording however soon after
  it the edit came — type 4, record, fix it to 9 a minute later, and the line reads *4 → 9*, whether
  the 4 was typed two minutes or twenty days before. A cell with **no** version at or before the
  recording held nothing then, and `then` is blank. *(Until WO-3.79 `then` was `null` — not known —
  whenever the first version after the recording was stamped within five minutes of it, because
  without the seal a write inside the window could have replaced what the recording saw.)* **The one
  exception, accepted rather than closed:** a cell an earlier build replaced inside the five minutes
  after a recording is byte for byte a cell this build writes honestly, so it names the version
  before the swallowed one — a 6 at R−1min overwritten by an 8 at R+2min over a 5 from weeks before
  reads *5 → 8* where the recording saw 6. Record shipped on 2026-10-29 (WO-3.73), so only edits from
  the days before WO-3.79 deployed can carry it. `then` is still `null` for every cell written since
  in a column **committed** since the recording, because a held write replaces however long since.
  A cell back where it began is no change; **a held column is never listed**, counting toward
  neither grade. A student with no score that moved is answered
  with an empty list, and the dialog says *something else did* — weights, the letter scale, drop
  lowest, or an assignment's points, category or term, or one held or deleted *(WO-3.79; until then
  it named the first three only, and sent a teacher whose grade moved because work was deleted to
  her class settings)*. None of those keeps history, so the line cannot say which.
- **A recording is a version boundary** *(WO-3.79, the owner's ruling of 2026-10-31: fix the store,
  not the wording)*. A score cell last written at or before the newest recording of its class and
  term holds the version that recording saw, so **the first write after the recording pushes it onto
  `was`, however soon** — the commit's rule (§ score history), extended, and the same `sealed` test in
  `reviseCell()`. Only the ordinary branch: a held write still replaces however long since. The two
  score writers hand `reviseCell()` the document's `termRecords` and the column's class and term,
  and it works out the newest recording itself — handed rather than imported, because `src/term-record.js`
  imports `src/scores.js`. **Newest means the latest instant**, in the seal and in `newestRecord()`
  alike, never the larger string, with a tie going to the later write. Nothing is rewritten in a cell
  already stored; a cell an earlier build wrote is read as it stands (the exception above).
- **Names and grades never show under a projector.** The readers hand back ids and figures; the
  screens that draw them (WO-3.73's `src/term-record-view.js`, and WO-3.74) name classes and counts
  only on their bars, and refuse the list in presentation mode.

## Accommodations — the most sensitive data in the app

`supports` holds IEP and 504 accommodations, medical needs, and behavior plans. A teacher is
legally obligated to implement accommodations, which is exactly why "always prepared" means the
app has to surface them *at the moment of use* rather than filing them somewhere.

It also means this is the data that carries real consequences if it leaks. Four rules:

**1. Never visible by default on a screen that might be projected.** Teachers project attendance
and gradebooks onto classroom walls. IEP status on that wall is a disclosure to thirty students.
So: a discreet indicator only (a dot beside the name), details on deliberate tap, and a global
**presentation mode** that suppresses every sensitive field at once. The default state of any list
view is *not showing it*.

**2. Never in an outreach draft.** No merge field resolves accommodation, medical, or plan data —
not `{{signals.list}}`, not `{{behavior.recent}}`, nothing. An email to an administrator that
happens to quote a 504 plan is a disclosure incident, and a template system makes that a
one-keystroke mistake unless it's impossible by construction. **The merge-field resolver refuses
these paths rather than rendering them.** It is `src/merge-fields.js` since WO-5.1, and *how* it
refuses is the part worth carrying: it holds a **whitelist** of the sixteen names § Outreach
templates tabulates and matches a token against it by exact string, so a path into this block is
refused because it is not on a list rather than because it is on one. A blacklist of forbidden
paths would fail open the day a field is added to this block; a whitelist fails closed. `{{signals.list}}`
and `{{behavior.recent}}` are argued field by field in that section, including the one limit the
code cannot close.

**3. Surfaced where the work happens.** Creating a test prompts *"3 students have extended time,
2 need a separate setting."* Marking a student absent for the fourth time shows their plan has an
attendance clause. A list nobody opens protects nobody.

**4. It raises the stakes on backups.** The downloadable JSON now contains IEP and medical data. It
is the teacher's file on the teacher's disk — which is the correct posture, and the same one a
paper folder has — but the backup UI must say what's in it, and `docs/FERPA.md` must address this
directly rather than only discussing grades.

`reviewDate` earns its place by feeding the calendar: an annual review or a triennial re-evaluation
is a date teachers are expected to prepare for and routinely learn about a week out.

### The attendance clause — the field WO-4.4 had to shape *(2026-08-24)*

`supports.attendanceClause` is free text holding what the plan says about a student's **attendance**:
excused absences, a late arrival the plan allows, a re-entry routine. It is the second half of rule 3
above — *"marking a student absent for the fourth time shows their plan has an attendance clause"* —
which WO-3.8 built the assignment-editor half of and could not build this half of, because there was
no field to read.

**It is a field beside `medical` and `behaviorPlan`, and not a thirteenth accommodation kind.** That
was the alternative and it is the wrong shape twice over. An accommodation row is scoped by
`appliesTo`, which names **kinds of work** — tests, quizzes, homework — and attendance is not one, so
the field would be meaningless on the row; worse, its documented default (*empty means everything*)
would make every such row fire the assignment editor's accommodation prompt on every assignment in
the year. Stopping that would take a rule about one kind, living in a second file, asked by a prompt
that has nothing to do with attendance. The plainer reading is the true one: an attendance clause is
a clause of a plan, like a behavior plan, not an adjustment to a piece of work.

The name is `attendanceClause` rather than `attendance` because this app already has attendance —
a ledger, a dozen readers — and `supports.attendance` in a grep for that word is a name that will be
misread; and rather than `attendancePlan`, which reads as a separate document that does not exist.

**Where it surfaces, and nowhere else.** Marking a student absent on the registry when that trips the
`absence-window` signal rule — *N absences within the last N meetings*, the teacher's own numbers,
**with no new threshold key** (the owner, 2026-08-20) — raises the prompt, and the clause itself is
behind one deliberate tap. Rules 1, 2 and 4 above cover it unchanged: absent from the DOM in
presentation mode, in no merge field, on no printout or export, and in the backup, which
[`FERPA.md`](FERPA.md) and [`../privacy.html`](../privacy.html) name it in.

## Letter grades

`letterScale` is an ordered list of bands, document-wide with an optional per-class override. The
teacher defines the boundaries; the app never hardcodes 90/80/70. A percentage maps to the first
band whose `min` it meets.

This subsumes rounding: if 89.5 should be an A, the boundary is 89.5. There is no separate
rounding rule to disagree with the SIS about.

**A band has no id, and its upper bound is derived.** *(Written down at WO-3.2, which built the
editor and had to decide what "a gap" could mean for this shape.)* A band runs from its own `min` up
to — but not including — the lowest `min` above it in the list, so the bands are contiguous by
construction and **an interior gap is not expressible**: there is no second number to disagree with
the next band's. Two failures are, and `src/letter-scale.js` checks exactly those two, in the editor:

- **A band nothing can reach.** "First band whose `min` it meets" makes a band reachable only if its
  `min` is strictly below every `min` above it. An A at 89.5 sitting above an A− at 90 silently skips
  the A−. This is the "overlap" case, and it is why nothing sorts the list — sorting would repair a
  scale the teacher can see is wrong and hand her a letter she did not define.
- **A gap at the bottom.** The lowest reachable `min` above 0 leaves every percentage below it with no
  letter at all, which is why the seed puts F at 0. `letterFor()` answers "no letter" there rather
  than falling back to one.

The band is `{ letter, min }` with no id because nothing references a band — a category needs one
because assignments are filed under it; a band is only ever read positionally by the mapping.

## Signal thresholds

All configurable, stored in the document (not `localStorage` — they are the teacher's settings and
must survive a device change). One evaluator produces both lists; a student can appear on both at
once, and that is information rather than a bug.

### Concern

| Rule | Default |
|---|---|
| Current grade below | 65% |
| Fell N points across the last N assignments | 10 pts / 4 |
| N consecutive scores under N% | 3 / 60% |
| N missing assignments | 3 |
| Attendance below N% | 90% |
| N absences within the last N **meetings** | 4 / 20 |
| N consecutive absences | 3 |
| N tardies | 5 |
| N behavior log entries within N days | 2 / 30 |

### Praise

| Rule | Default |
|---|---|
| Rose N points across the last N assignments | 8 pts / 4 |
| N consecutive scores at or above N% | 3 / 90% |
| Came off the concern list (turnaround) | within 21 days |
| No missing work across the last N assignments | 8 |
| Attendance at or above N% over the last N meetings | 100% / 20 |

**Praise ranks by delta, not by level.** "Top of the class" surfaces the same four students every
week and is worth nothing; "up 14 points since October" surfaces a different student each time and
is the message that actually lands at home. A rule that can only ever fire for high achievers is
the wrong rule.

**The turnaround is derived, and nothing in the document remembers who was on a list** (WO-4.3).
"Came off the concern list" is answered by running the same evaluator over the same document with
`through` set back to the far edge of the window — a *prior evaluation*, not a stored bit. A bit
would go stale the moment a threshold moved, and it would be a second truth about who was flagged,
sitting beside the rules that decide it. **There is no `wasFlagged` field, and there must never be
one.** Two consequences follow and both are honest limits rather than defects. The rule is asked
**once**, at the edge of the window, not once per day inside it: walking the window costs twenty-one
full passes per student per class, so a student flagged ten days ago and clear since is not caught.
And only the rules whose facts are **dated** can differ across the gap — the attendance ledger and
the log are dated, a score is not, and no window here is taken by due date (§ Grade math, and
`src/assignments.js`'s refusal to sort by one). **A grade recovery on its own therefore produces no
turnaround**; it produces "rose N points across the last N assignments", which is the better
sentence for it. The reasoning is at `src/signals.js`'s `turnaround`.

**Windows count meetings, not days.** A class may go a week without meeting; "4 absences in the
last 20 days" would be nonsense. A meeting is an attendance record without an `exception`.

**Attendance % matches Roll Call!'s formula:** `(P+T+E+D) / (P+T+A+E+D)`. Excused absences and
dismissals sit in the numerator, so an excused absence doesn't damage a student's rate. The owner
reads both apps' numbers this year and they have to agree. See
[`../plans/rotating-schedule.md`](../plans/rotating-schedule.md).

### Cooldown

Every signal carries a cooldown read from the outreach `log`: a student contacted about the same
signal within N days (default 14) is suppressed. Without it the list is identical every week, the
teacher stops reading it, and the feature is dead — quietly, and without anyone deciding to kill it.

**It is derived at read time and there is no suppression store** *(WO-4.5)*. `src/signals.js`'s
`applyCooldown()` reads `log[]` and `cooldownDays` and returns two arrays — what the column draws,
and what it took out — and it writes nothing. `newYearDocument()` gained no field, the document is
byte-identical either side of a pass, and **restoring a backup restores the cooldowns** because the
log that produced them is in the backup. A `suppressedUntil` on a hit would be a second truth about
who is on the list, sitting beside the log that decides it, going stale the first time a threshold
moved — the same argument `wasFlagged` loses under § Praise above.

**The window is inclusive and counted off the day being asked about**, exactly as the behavior
window is: `cooldownDays` of 14 covers the day the contact went out and the thirteen after it, and
the student is back on the fourteenth. A suppressed row on the list **names the contact that
silenced it and the date it comes back** — "3 suppressed" with no names is indistinguishable from a
list that has quietly lost three students — and carries *Write anyway*, because the cooldown
suggests and does not hold the door shut *(the owner, 2026-08-20)*.

### The quiet middle

Students who are **neither flagged, nor praised, nor contacted this term**, listed per class and
ranked by **how long it has been** since anything was written down, said, or sent about them.
`src/signals.js`'s `quietMiddle()` is the one answer: it is the list the signals screen's third
panel draws and the count WO-6.4's `The quiet middle · N` opens onto, so the two cannot be a
student apart.

Three rulings in it are decisions rather than plumbing:

- **A note to self is not an exclusion, it is the clock.** "Flagged, praised, or contacted" is the
  whole of what takes a student off this list; a teacher who wrote *ask about the science fair* has
  not been in touch with anybody. What the note does is move her down the ranking, which is the
  right place for her rather than off the page.
- **It is a third list and not a third column.** The concern and praise columns share a ranking —
  how much changed — and this one does not. Drawing it beside them would say it shares theirs.
- **It costs one grade per quiet student and nothing else.** The sentence names the grade because
  that is the fact that answers *why did I lose track of her*; it does not say "and steady", or
  "no missing work, no absences", because each of those is a rule the engine already has, run a
  second time outside the pass that owns it, to report that it did not fire.

### Not enough term yet

**A rule that cannot fire *yet* is a different sentence from a rule that is not built** *(WO-4.6)*.
`src/signals.js`'s `inertRules()` answers the second — registered, and the code behind it does not
exist — and has answered `[]` since WO-4.4. `notYetRules(doc, cls, termId, { through })` answers
the first: the rules whose own thresholds ask for more assignments, recorded meetings or days of
dated record than **this class and term** hold on that date, so a thin column in week one can be
told apart from a column nobody qualified for. Both return the same shape — `{ id, direction, text,
why }` — and the second adds the measured `have`, `want` and `unit` its `why` was built from. They
are two functions on purpose and no rule carries an `inert` string to mean "early".

Three rulings inside it:

- **It is about the term, not about a student.** It counts what the class has produced — the
  term's assignments, the class's recorded meetings, how far back anything dated reaches — and
  those counts bound what any one student can have. So a rule it names is one `evaluate()` cannot
  return a hit for that morning, for anybody, and it **under-names rather than over-claims**: a rule
  that could fire and has not is "nobody qualified", which the column already says by being short.
- **Ten rules can be early and four cannot**, read off each rule's own null arms and written down
  beside them. The two level rules (`grade-below`, `attendance-below`) fire on the first graded
  cell or the first recorded meeting; `attendance-window` fires on any non-empty window; and the
  behavior window is days over the log rather than term data — two entries on day two fire it.
  A rule is listed because the data it wants cannot exist yet, never because its unit is a window.
- **The turnaround's bound is the dated record, not the term's age.** `absence-window` is not
  term-bounded, so in the first week of a second term a student absent at the end of the first
  and present since *is* a turnaround. What the rule cannot do is fire while nothing dated — no
  recorded meeting of the class, no behavior entry about anyone on its roster — reaches back
  `turnaroundDays`, and that is the distance it measures.

It does not simulate: no day of the term is walked to find when a window fills, and the pass is
not re-run to learn what it already said. It reads through the same context and the same helpers
the pass does and, like everything else in that file, writes nothing.

## Outreach templates

A template is subject + body with **merge fields**, resolved against one student at send time.

| Field | Resolves to |
|---|---|
| `{{student.first}}` `{{student.last}}` `{{student.nickname}}` | Name parts |
| `{{guardian.name}}` | The recipient guardian |
| `{{class.name}}` `{{teacher.name}}` | Context |
| `{{grade.percent}}` `{{grade.letter}}` | Current class grade — weighted or total points, whichever the class uses |
| `{{grade.delta}}` | Change over the signal's window — the praise workhorse |
| `{{missing.count}}` `{{missing.list}}` | Missing work |
| `{{attendance.percent}}` `{{attendance.absences}}` `{{attendance.tardies}}` | Term totals |
| `{{signals.list}}` | Why this student surfaced, in plain sentences |
| `{{behavior.recent}}` | Recent behavior log entries |

**An unresolved field must never render blank.** "Dear ," going home is worse than sending
nothing. Unresolved fields render visibly (`{{guardian.name}}` intact) and block the send with a
named error. Every draft is editable before it goes, always.

**`src/merge-fields.js` is the one resolver** *(WO-5.1)*, and **that table is its whitelist** — a
flat list of exactly those sixteen names, each with the function that answers it, matched by exact
string and by nothing else. There is no path expression anywhere in the file and no walk from the
document root, which is the difference this phase turns on: a blacklist of forbidden paths fails
open the moment a field is added to this document, and a whitelist fails closed. `tools/wo-sweep.mjs`
§ 20 reconciles the table above against that list name for name and in both directions, and asserts
separately that no support identifier appears in the module's code at all — only inside string
literals and prose — and, since WO-1.32, that there is no dynamic property read in it either: no
bracket subscript whose key is not an integer literal, no split, no fold, no `eval`, no
`new Function`, no `Reflect.get`. The two are the name and the shape, and the second was added
because a path expression names nothing the first is looking for. **Change a row of that table and
change the module in the same sitting**; the sweep says which way it went.

Five rulings inside it are decisions rather than plumbing:

- **A refused path, an unknown name and an unresolvable field are three outcomes**, named
  `refused-field`, `unknown-field` and `unresolved-field`. All three block, and **all three leave
  the token on the page exactly as the teacher typed it** — including the refused one, which is the
  safe reading of *"it does not render"*: a literal `{{supports.medical}}` in a body carries no
  student's data and cannot be mistaken for a finished sentence, where a dropped or blanked token
  produces a draft that reads clean and could be sent.
- **The empty string is not an answer.** A resolver hands back a string or `null`, and a blank is
  rounded to `null` at one choke point rather than in sixteen places. That is the rule above made
  structural.
- **A count resolves at zero and a list does not.** `{{missing.count}}` answers `0`, which is a true
  sentence; `{{missing.list}}` with nothing in it is *"he is missing: "* going home.
- **`{{signals.list}}` is safe by construction and is not re-filtered.** A signal rule is handed its
  own measured numbers and a small object of names, so an explanation is arithmetic and two names —
  see § Signal thresholds and `src/signals.js`'s own header. A substring filter over it here would
  go green forever while teaching the next reader that the engine is untrusted. If a rule is ever
  found putting a string it was handed into a sentence, that is a defect in `src/signals.js`.
- **`{{behavior.recent}}` carries a date and a `subject`, three entries, newest first — never a
  `body`, and only the `behavior` kind.** The body is the long free-text half and the place a plan
  reference would actually be written; the kind is asked for by name, so a note to self and a
  `contact` cannot arrive through a widened default. **The limit this cannot close is stated rather
  than glossed:** a subject is still free text, and a teacher who types a plan reference into one
  will see it in her draft. That is the same open edge § Accommodations records for a note under a
  projector. **Presentation mode is deliberately not asked** — it is the *screen's* suppression and
  an email to a guardian is not a projector, so the obligation lands on the live preview
  (WO-5.2), which asks `src/supports.js` before it draws a resolved body.

### Where a template is written, and where the eight come from

**`src/templates.js` owns the record and `src/templates-view.js` is the screen over it** *(WO-5.2)*.
The model holds what a record is, the two vocabularies it is filed under, three writers, and
`templatesFor(doc, tone, audience)`, which filters on **both** — what makes "a concern template and
a praise template for the same audience are offered separately" a property of the collection rather
than of a screen. The editor is reached from the **fourth icon
in the header**, not from the class switcher: a template is about no class at all, and
`{{class.name}}` resolves per draft at send time.

**That function is no longer the question the SEND FLOW asks, and the change is the owner's**
*(WO-5.13, 2026-09-20)*. This paragraph read "the question the send flow asks" until that day,
when *"all templates should be available regardless of recipient"* took the audience argument out
of all four call sites in `src/outreach-view.js`: the draft picker now reads
`templatesFor(doc, tone, '')`, so **every template a teacher has saved is offered whatever the
recipient is**, and the one she has chosen survives a switch from a guardian to the counselor
rather than being replaced. **The tone half stands** — a concern template is never offered for a
praise draft. **Nothing about the record or the collection changed**: `templatesFor()` keeps its
signature, `audience` is still a field on every template, the editor still lists by it, and the
`contact` entry the handoff writes is still filed under the audience of the person it went to. The
filter had to go before WO-5.8 in any case, because a draft addressed to several recipients at once
has no single audience to filter on.

Four rulings there are decisions rather than plumbing:

- **The eight starter templates are shipped TEXT, not document rows.** Both tones for each of the
  four audiences, written out in full, offered in the list — and **written into `templates[]` only
  by a Save**. `newYearDocument()` gains nothing, so no backup written by an earlier build is
  refused, and a teacher who deletes all eight does not get them back on the next restore. The
  editor opens **empty**; auto-loading one would put identical sentences one keystroke away from a
  hundred guardians (the owner, 2026-08-28).
- **Every `{{token}}` in those eight is on the whitelist**, and it is reconciled against
  `mergeFieldNames()` by `tools/verify/templates.mjs` rather than against a second list. They are
  the app's own prose going into a teacher's document, so a starter naming a support field would be
  *this app* suggesting the disclosure — a red run, not a draft that merely refuses to send.
- **The preview asks `presentationMode()` and suppresses ONE COLUMN.** This is the obligation the
  bullet above lands on WO-5.2, discharged. It is narrower than `src/signals-view.js`'s refusal on
  purpose: the list, the editor and the palette are the teacher's own writing and name nobody, while
  a resolved draft names a child. Nothing is resolved at all while the mode is on, and the student
  picker is emptied rather than merely hidden.
- **The block strip is permanent** — green when nothing is wrong, amber when something is — because
  a strip that appears only on failure is read as an error banner and one that is always there is a
  report. WO-5.3 reads the same `blocked` flag off the same call to decide whether its send button
  is live.

### Where a draft is sent from, and what leaves the app

**`src/outreach.js` owns who a draft can go to and `src/outreach-view.js` is the modal over it**
*(WO-5.3)*. The flow is reached from the signal card and from the student record, resolves one
template against one student through `src/merge-fields.js`, and ends at an
`<a href="mailto:…">` — **the app sends nothing, ever, in any form**. That is CLAUDE.md's
architecture rather than this screen's preference: a mail scope reads "Send email as you" on the
consent screen, and the teacher's own sent-mail record only stays intact if the message leaves from
her own client.

**It writes exactly one thing, and only on the handoff** *(WO-5.4)*. Drafting is a read: picking a
recipient, switching the tone, typing in either box, cycling the projector and changing your mind
about a rebuild leave the document byte-identical, and `newYearDocument()` gained nothing. **The
click on the `mailto:` link appends one `contact` to `log[]`** — the audience the words were
written for, every audience the message reaches, the subject, the body and the `ruleId` the cooldown
keys on — through `src/log.js`'s `writeContact()`, and nothing
in the app calls `preventDefault()` on that click: the navigation stays the browser's, because iOS
opens a link more reliably than a scripted one. **A blocked draft has no `href` and writes
nothing.**

**And the record is read back on two screens** — `src/contact-history.js`, a card on the student
record and a section on the signal card, both newest first. It is a **second** card rather than a
widening of *"What you have written down"*: that card promises the teacher nothing on it was sent
anywhere, which stops being true the moment a message she sent appears under it. A row shows the
audience — one chip per drawer since WO-5.15, primary first — the subject, the day and the rule;
**it does not show the body**, which is in the record
and in the backup but would put four full emails on a card a guardian may be sitting beside. Both
surfaces read the contacts through `logKindVisible()`, so **presentation mode empties them** — the
list arrives short, there is no *"N hidden"* line, and the empty sentence is the same sentence a
student with no contacts at all gets.

Five rulings there are decisions rather than plumbing:

- **A RECIPIENT is a person with an address; an AUDIENCE is the drawer a template is filed under.**
  `students[].guardians[]` is an array and the picker offers one chip per guardian, by POSITION —
  *Guardian 1*, *Guardian 2* — plus the counselor, the administrator from `teacher.adminEmail`, and
  the student herself. All of them map onto the four `AUDIENCES` values, both guardians onto
  `guardian`, and **that enum is not widened**: what makes a message personal is
  `{{guardian.name}}`, which resolves to the guardian the teacher picked rather than to the
  preferred one. The `contact` the handoff writes files the DRAWERS and not the people — see the
  two audience fields in § log — so a message to both guardians records one audience, and no name
  and no address ever reaches `log[]`.
- **`students[].counselor` is a roster contact and `supports.caseManager` is not.** They are two
  different people in this schema and one of them is behind the fence in § Accommodations. Nothing
  in the send flow reads a support block, and there is no path from the picker to one.
- **A recipient with no email address is offered and blocks.** Left off the list he reads as a
  missing feature; on it with a named reason he reads as a missing address. The app never opens a
  mail window with an empty To field.
- **The draft is resolved once and is the teacher's from the first keystroke.** Editable before
  sending, always. After the resolve, what blocks the handoff is any `{{…}}` still in the boxes —
  the resolver's own sentence, *"until it is corrected or removed"*, answered at the end that can
  see the correction. Nothing re-resolves her edits: that would either overwrite what she typed or
  call a literal `{{grade.percent}}` resolved on its way out.
- **`mailto:` has a practical ceiling of about 2,000 characters** of assembled, percent-encoded URL,
  and the binding constraint is the Windows desktop — `ShellExecute` caps at 2,083 and Outlook's
  handler cuts at ~2,048, where macOS and iOS Mail carry several thousand. **Planbook truncates
  nothing**: it warns before the fact and hands the whole URL over. `src/outreach.js`'s
  `MAILTO_CEILING` carries the number and the working.

## Events: only what can't be derived

`events` holds what the teacher types in — conferences, meetings, grades-due deadlines, breaks,
field trips. Everything else on the calendar is **computed at render** from data that already
exists:

| Shown on the calendar | Read from |
|---|---|
| Assignment due dates | `assignments[].due` |
| Term start and end | `classes[].terms[]` |
| Which classes met, and which were dropped | `attendance[]` |
| IEP/504 review dates | `students[].supports.reviewDate` |

Holidays and planned drops go the other way: they are **authored** as `no-school` / `dropped`
events and **read** by the attendance layer, never copied into attendance records. Delete the
holiday and every class follows. Precedence and the one rule protecting recorded history are in
[`../plans/rotating-schedule.md`](../plans/rotating-schedule.md).

**`src/calendar-derived.js` is the one reader of that table** *(WO-6.2)*, and it has no writer in
it: one exported function per row, plus `derivedItemsIn()` which returns all four in date order.
It is a third module rather than more of `src/calendar.js` for a mechanical reason — it reads the
attendance ledger through `src/attendance.js`, which imports `src/calendar.js`, so the derived half
living in the model would close an import loop. Three of its rulings are decisions rather than
plumbing and are stated here because a later reader will otherwise re-derive them:

- **A weekday with no attendance record and no authored exception over it yields nothing at all** —
  not `NOT_TAKEN`, which is `stateOf()`'s *did-I-forget* answer and is a fact about the ledger
  rather than about the class. Nothing in that module enumerates weekdays or asks which classes were
  expected to meet; `plans/rotating-schedule.md` is why.
- **A school-wide `no-school` produces no per-class row either.** It names no class, and expanding it
  into one row per class would be the calendar deciding what a shut school implies about five of
  them. The event is authored, so the calendar already draws it in its own right.
- **A review date reaches the calendar as `{ date, studentId, name }` and nothing else**, and as
  nothing at all while presentation mode is on — suppressed rather than redacted, because an
  unlabelled marker still says *this student has something on file* to a projected room. That is
  rule 1 of § Accommodations, asked through `supportsVisible()` at the point the datum is produced
  rather than at the point it is drawn.

**`src/calendar-view.js` is the screen over that table** *(WO-6.3)* — the month and the week, and
the sixth view in `<main>`. It computes no row of its own and holds no cache: what it decides is
which of those rows a given screen SHOWS, and three of those decisions are rulings rather than
plumbing:

- **A per-class meeting state is drawn on a week, or on a month filtered to one class, and not
  otherwise.** Five classes across twenty weekdays is a hundred `Taken` chips — the wall of amber
  the bullet above refuses, in the reassuring colour. With every class showing, a month says what is
  *on* the calendar; picking a class is one tap. The screen says so in words under the grid, because
  an absence and a bug look identical.
- **A review date follows its student through the class filter** — shown for a class that student is
  on the roster of, and not for one they are not. This is the question `src/calendar-derived.js`
  deliberately declined to answer on the screen's behalf. It is a plain roster read and touches
  nothing in `supports`.
- **No printout of a calendar emits a review date, whatever presentation mode says.** The mode is
  the *screen's* suppression and a teacher can legitimately have it off; a sheet that has left the
  building cannot be taken back. `src/calendar-view.css` removes the chip under the print gate and
  again in one deliberately ungated rule — the only rule in that file outside a gate, because it can
  only ever subtract, and rounding an unanswerable question toward hiding is `src/supports.js`'s own
  rule for exactly this data.

### The record, field for field

Nine fields, and **`newEvent()` in `src/calendar.js` writes every one of them on every event** —
including the ones the surface that authored it had nothing to put in. One shape means the calendar
never has to ask which build, or which of the two authoring screens, wrote a row.

| Field | | |
|---|---|---|
| `id` | `e_…` | opaque, like every id here |
| `date` | `2026-11-26` | ISO, and compared as a string everywhere |
| `endDate` | `2026-11-28` | always written; equals `date` on a one-day event |
| `kind` | one of the eight above | |
| `title` | `Thanksgiving break` | may be empty — see below |
| `classIds` | `[]` | empty = school-wide; named = just those classes |
| `studentId` | `""` | optional; the student a conference or a reminder is about |
| `notes` | `""` | optional; the teacher's own line |
| `seriesId` | `""` | `es_…` on every instance of one materialized repeat, `""` otherwise |

**The `seriesId` is a label, not a rule.** It stores nothing about the recurrence — not the
interval, not the end date, not which instance this is — and nothing is ever recomputed from it.
It exists so that *delete the whole series* can find the rows, and the alternative it replaces is
matching on title and kind, which also deletes the second *Faculty meeting* the teacher typed by
hand. See the materialization rule at the foot of this section.

### The grades-due lead time

`calendar.gradesDueLeadDays` — a whole-document setting, **not** a field on an event. How many days
before a `grades-due` date the deadline starts appearing on the glance page's *Deadlines closing
in* (WO-6.4). Default **3**, which is the shortest warning that always covers a weekend.

It lives in the document rather than under `planbook_` for the reason § Signal thresholds gives:
it is the teacher's setting, not this browser's, so it has to survive a device change and travel
with the year. And **an absent key IS the default** — the same rule as a signal threshold, and for
the same reason. Every document written before WO-6.1 is missing it, a reader has to answer for
that anyway, and a stored copy of today's number would pin a teacher who never opened the field to
a default that can never be re-tuned. Read it through `leadDaysOf()`, never off `doc.calendar`.

One warning surface, not two: the lead time is *stored and validated* by the event model and
*shown* by the glance page. A banner of the authoring screen's own would be a second answer to one
question.

### The two details settled when the first two kinds shipped

*(WO-2.3, 2026-08-07 — `src/calendar.js` owns the model and `src/days-off.js` is the only writer of
the two kinds attendance reads; since WO-6.1 `src/events.js` writes the other six, and the rules
protecting the array are the model's rather than either screen's.)*

- **`endDate` is always written, and equals `date` on a one-day event.** A break is one entry with a
  range, never one entry per day — but the covering test is then `date <= on && on <= endDate` for
  every event, rather than a comparison that has to decide what an absent field meant. A reader
  still tolerates a missing `endDate` and treats it as a single day, which is the only thing it
  could honestly mean in a hand-edited or restored document.
- **`title` may be empty, and the screens say the kind's own word where it is.** It is the *reason*
  a covered column shows a teacher — "No school · Thanksgiving break" — so a required field with a
  default would print "No school · No school" for everybody who skipped it.

**Never copy a derived event into `events`.** Move an assignment's due date and the calendar has
to follow by itself; a stored copy creates two truths, and the one the teacher isn't looking at is
the one that's wrong.

Recurring events **materialize** into individual entries ("repeat weekly until 2026-12-19")
rather than storing a recurrence rule. Flat, hand-editable, and a single instance can be moved
without reasoning about exceptions to a rule. *RRULE is V2, if ever.*

Three things follow, all of them settled by WO-6.1 in `src/calendar.js`'s `newSeries()`:

- **The instances are independent from the moment they are written.** Each carries its own `id`,
  its own dates and its own everything else. Moving the third one moves the third one; there is no
  rule for it to become an exception to.
- **They share a `seriesId`, and that is the whole of what "the series" means afterwards.** Delete
  it and every instance goes; nothing recomputes, because nothing was stored to recompute from.
- **A repeat skips nothing** — not weekends, not holidays, and above all not "the days that class
  doesn't meet". The last of those would need to know which classes are expected to meet on a date,
  which is the cycle model [`../plans/rotating-schedule.md`](../plans/rotating-schedule.md) removed
  on the day it was designed. Every seventh day gets an entry and the teacher deletes the one she
  doesn't want. There is a ceiling of 60 instances so that a mistyped year cannot fill a document.

## Importing from Roll Call!

One-time, zero permissions: the teacher exports a class spreadsheet from Drive as `.csv`/`.xlsx`
and drops it on a file input. The importer reads the `Raw Input` roster (Full Name, Nickname,
Student Email, Guardian 1/2 Name & Email, Counselor Name & Email, Graduation Year, Notes) and the
term tabs (students from row 6, dates from row 5, marks from column L). See Roll Call!'s
`CLAUDE.md` for the exact layout.

This is an import, not an integration — nothing stays coupled afterward.

## Importing the SIS contact list

**How this differs from the one above:** that one is a **one-time migration** off the predecessor
app, still `⏳ DEFERRED` (WO-2.7), and it carries a whole year — roster *and* attendance marks. This
one is **live and per class**, run whenever the section's contacts change, and it carries contacts
only. Two importers, two files, two shapes; they share nothing but a file input.

The school system exports one `.csv` per section, eight comma-delimited columns with RFC-4180
quoting and no reliable header row: **Student Name · Student Email · Student Phone · Advisor ·
Advisor Email · Parents · Parent Phone · Parent Email**. A student's second guardian is on a
*continuation row* underneath them with the first five columns empty, so **column 1 is the grouping
key** — a row with a name starts a student, a row without one adds a guardian to the student above,
and the all-empty spacer row means nothing. `src/roster-import.js` reads it; the preview shows every
student before anything is written.

The mapping, which is the owner's and not the importer's to revisit:

| Column | Lands on | Note |
|---|---|---|
| Student Name | `first`, `last`, `nickname`, `gradYear` | `Last, First (Nickname) 'YY`; `'28` stores as `"2028"`, a string |
| Student Email / Phone | `email`, `phone`, `phone2` | a cell with two numbers splits |
| Advisor / Advisor Email | `counselor.name`, `counselor.email` | the SIS's word for the same person; `Smith, Mike` is stored **flipped**, as `Mike Smith`, because that string renders into an outreach sentence |
| Parents / Parent Phone / Parent Email | one `guardians[]` entry | `relation` is left **empty** — `Mr.`/`Mrs.` is a title, not a relationship, and `{{guardian.relation}}` reaches an email |

Two writing rules make a re-import safe: **a non-empty imported value wins**, because the SIS is the
official record; **an empty cell never clears anything**, so a column the export omitted cannot
delete a number the teacher typed. A student already in the year is *linked* into the class rather
than copied, a guardian is matched on email and then on name rather than stacked, and **nobody is
ever removed** by an import.

**Nothing under `supports` is reachable from this file.** Accommodations, plans, medical needs and
case managers are not in the export and never will be — they arrive per student through a different
channel — so a contacts CSV in iCloud Drive is not a disclosure, which is the position § Accommodations
takes about what may leave the app. A future column called `Notes` or `Alerts` does not change that:
mapping one there is a new work order and an owner decision.
