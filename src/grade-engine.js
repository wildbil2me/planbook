/*
  Grade arithmetic — the pure, shared answer to what one student's recorded work means.

  WHY THIS IS ITS OWN FILE. Scores are written by the grid, displayed by several later screens,
  and reused by signals and merge fields. If any of those consumers sums cells for itself, the
  first blank, excused score or empty category makes two parts of the app disagree. This module
  reads a document and returns numbers; it has no store, DOM or clock.

  IT SAID "NUMBERS ONLY" UNTIL WO-3.7, and now says "numbers", because two of that work order's
  three additions answer with something that is not one: openWork() returns assignment IDS with a
  state per row, and nextBandFor() returns the letter of the band above. Both are still answers to
  arithmetic questions — which work is unfinished, and which boundary is next — and neither carries
  a student's name or an assignment's; the band letter is the one string here a teacher typed, and
  it comes back out of the scale unaltered exactly as letterFromPercentage()'s does. What has not
  moved is the rule underneath: no consumer of this module may sum a cell, resolve a band, or
  decide for itself what "not graded yet" means.

  A CELL IS ALWAYS AN OBJECT. There is deliberately no compatibility branch for bare numbers:
  accepting two shapes here would preserve malformed data and make every later grade depend on
  which path wrote the cell. A missing key and `{ v: null }` are both ungraded; only the explicit
  `missing` flag turns a null value into zero.

  EXTRA CREDIT HAS NO SPECIAL CASE. A scored zero-point assignment adds to earned while adding
  nothing to possible. Summing before dividing therefore permits category and class percentages
  above 100, while a category whose total possible is zero has no percentage and redistributes.
*/

import { categoriesOf, formatWeight, isBalanced, weightTotal } from './categories.js';
import { bandRanges, letterFor, scaleForClass } from './letter-scale.js';

function arrayOf(value) { return Array.isArray(value) ? value : []; }

/* A malformed numeric field becomes an honest zero instead of allowing NaN to poison every
   category after it. No value is clamped: negative or above-possible scores remain what was
   recorded, just as extra-credit scores do. */
function numberOrZero(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0;
}

/*
  A HELD COLUMN (WO-3.52) — one the teacher has asked to keep out of the grade until she commits it,
  the way the SIS makes a grade wait. `held: true` on the assignment while it is held; ABSENT MEANS
  LIVE, so every assignment written by every earlier build is live and no backup needs migrating.
  Only `true` holds: a malformed `held` is not a teacher's request, and the safe reading of a value
  nobody wrote on purpose is the one that leaves the grade as it was before this key existed.

  THIS IS THE ONE PLACE THAT READS `.held`. Every screen, writer and reader that needs to know asks
  here, so a later change to what "held" means is one edit. Nothing about a held column is stored on
  its cells — a cell does not know its column is held — so the column is the unit and there is no
  second truth for a restore, a copy or the past-due sweep to write one half of.
*/
export function isHeld(assignment) {
  return !!assignment && typeof assignment === 'object' && assignment.held === true;
}

/* A held column counts toward nothing, and this is one of the two choke points that make it so
   (WO-3.52): every category percentage, class grade, letter, points share, projection and openWork()
   row is built on this walk or on looseAssignments() below. Filtering here and nowhere else in the
   engine is the point — a second filter is a second opinion about what "held" excludes. openWork()
   loses held columns as a side effect, which is right for a grade; WO-3.47 answered the queue with
   heldWork() below rather than by working around this. */
function assignmentsFor(doc, cls, termId, categoryId) {
  return categoryColumns(doc, cls, termId, categoryId).filter((assignment) => !isHeld(assignment));
}

/* The held half of the same category (WO-3.47), for heldWork() and nothing else. Both halves are cut
   from ONE walk with the one asker, so a column is in exactly one of them by construction — the
   property that makes a commit move a queue row from one source to the other without counting it
   twice or dropping it. */
function heldColumnsFor(doc, cls, termId, categoryId) {
  return categoryColumns(doc, cls, termId, categoryId).filter((assignment) => isHeld(assignment));
}

function categoryColumns(doc, cls, termId, categoryId) {
  const classId = cls && cls.id;
  return arrayOf(doc && doc.assignments).filter((assignment) => assignment
    && assignment.classId === classId
    && assignment.termId === termId
    && assignment.categoryId === categoryId);
}

function scoreCell(doc, assignmentId, studentId) {
  const byAssignment = doc && doc.scores && doc.scores[assignmentId];
  if (!byAssignment || !Object.prototype.hasOwnProperty.call(byAssignment, studentId)) return null;
  const cell = byAssignment[studentId];
  return cell && typeof cell === 'object' && !Array.isArray(cell) ? cell : null;
}

/*
  WORK FILED UNDER NO CATEGORY THIS CLASS HAS (WO-3.30) — the same test src/assignments.js draws its
  red "Not in a category" group by: the assignment's categoryId is none of this class's category
  ids, which covers a blank one and one left behind by a deleted category alike. assignmentsFor()
  above can never return these, which is right for a weighted grade — the work carries no weight,
  so it counts toward nothing — and is why a points grade needs its own walk for them.

  The second of the two choke points for a held column (WO-3.52): uncategorized work that is held
  counts toward no points grade either, for the reason assignmentsFor() gives above.
*/
function looseAssignments(doc, cls, termId) {
  return looseColumns(doc, cls, termId).filter((assignment) => !isHeld(assignment));
}

/* The held half of the same pile (WO-3.80), for heldWork() and heldExcusedWork() and nothing else —
   heldColumnsFor()'s twin, and cut the same way: both halves come from ONE walk with the one asker,
   so an uncategorized column is in exactly one of them by construction, and a commit moves its rows
   from the held readers to uncategorizedWork() and excusedWork() without counting them twice. */
function heldLooseColumns(doc, cls, termId) {
  return looseColumns(doc, cls, termId).filter((assignment) => isHeld(assignment));
}

function looseColumns(doc, cls, termId) {
  const classId = cls && cls.id;
  const filed = categoriesOf(cls).map((category) => category && category.id);
  return arrayOf(doc && doc.assignments).filter((assignment) => assignment
    && assignment.classId === classId
    && assignment.termId === termId
    && filed.indexOf(assignment.categoryId) === -1);
}

/* The cell rule, once. categoryResult() sums a category's work through it and a points grade sums
   the uncategorized work through it, so "what a cell does to the math" (docs/data-model.md) has one
   definition however many piles it is applied to. The accumulation order is the one this file has
   always used, which is what keeps every existing grade the same float to the last digit. */
function tally(doc, assignments, studentId) {
  let earned = 0;
  let possible = 0;

  assignments.forEach((assignment) => {
    const cell = scoreCell(doc, assignment.id, studentId);
    if (!cell || cell.flag === 'excused') return;

    if (cell.flag === 'missing') {
      possible += numberOrZero(assignment.points);
      return;
    }

    if (cell.v === null || cell.v === undefined) return;
    earned += numberOrZero(cell.v);
    possible += numberOrZero(assignment.points);
  });

  return {
    earned,
    possible,
    percentage: possible === 0 ? null : earned / possible * 100,
  };
}

/*
  DROP EACH STUDENT'S LOWEST N (WO-3.69, the owner's rulings of 2026-10-22). A category may carry
  `dropLowest`, a whole number — or, since WO-3.83, a count per term in `dropLowestByTerm`, read by
  dropCountOf() below; ABSENT MEANS NOTHING IS DROPPED, the rule an absent threshold key
  follows, so every category written by every earlier build drops nothing and no backup migrates.
  Only a whole number above zero drops anything: a malformed value is not a teacher's request, and
  the safe reading of one nobody wrote on purpose is the grade as it was before the key existed —
  isHeld()'s posture, for the same reason.

  WORKED OUT, NEVER WRITTEN. Nothing is stored on a cell. The drop is decided here, at read time,
  from the cells as they stand, so a later and lower score takes the drop over by itself and the one
  it displaces counts again; an `excused` flag written in its place could do neither.

  THE CANDIDATES ARE NARROW, AND EVERY EXCLUSION IS A RULING. Only a SCORED cell can be dropped: not
  `missing` (ruling 1 — a marked zero is the teacher's decision and always counts), not `excused`
  (already out), not blank (ungraded), and never zero-point work (ruling 6 — extra credit has no
  percentage to rank by; its points still add to earned exactly as before). A held column is not in
  `assignments` at all — assignmentsFor() has already taken it out — so it can neither be dropped
  nor count toward N. Work under no category has no setting, so none of it is dropped (ruling 3);
  this is only ever called for a category the class has.

  RANKED BY PERCENTAGE OF THE ASSIGNMENT'S POINTS, lowest first. A tie goes to the EARLIER DUE DATE
  (ruling 2), then to the column further left — the document's order, which is the order the score
  grid draws its columns in — so the same document always drops the same cell. A due date is an ISO
  string and compares as one; a piece with no due date sorts after one with, rather than before
  every dated piece as an empty string would.

  NEVER EMPTIES A CATEGORY (ruling 4): at most every candidate but one is dropped, and the one kept
  is the best. So a drop can never turn a category with a percentage into one without, and never
  redistributes that category's weight.

  ONE ANSWER, READ TWICE. categoryResult() leaves these ids out of the walk it grades with, and
  isDropped() below answers from the very same call, so the grid's mark and the grade beside it
  cannot disagree about a tie. Ids only, never a name.
*/
/*
  PER TERM SINCE WO-3.83 (the owner, 2026-11-26: "some quarters we might do 1, some we might do 2 or
  more"). The count may live in `dropLowestByTerm`, a map of term id to count, and THE MAP GOVERNS
  WHEREVER IT IS: a term with no key in it drops nothing, whatever else the category carries. Only on
  a category with no map does the legacy `dropLowest` number apply, and then to every term — what it
  has meant since WO-3.69, so nothing migrates on load and no grade moves on upgrade. The two keys
  never coexist from this build on (src/categories.js converts in one update()); a hand-edited
  category carrying both is read by the map. WO-3.71's malformed-value rule holds per key — a 1.5, a
  '2' or a -1 under a term reads as absent — and a map that is not a plain object reads as no map at
  all, so the category grades by its legacy number as though the map key had never been written.

  Kept in step BY HAND with src/categories.js's honouredDrop(), which that file's comment explains;
  change the rule in one and change it in the other in the same sitting.
*/
function dropMapOf(category) {
  const map = category && category.dropLowestByTerm;
  return map && typeof map === 'object' && !Array.isArray(map) ? map : null;
}

function dropCountOf(category, termId) {
  const map = dropMapOf(category);
  const n = map
    ? (Object.prototype.hasOwnProperty.call(map, termId) ? map[termId] : 0)
    : category && category.dropLowest;
  return typeof n === 'number' && Number.isInteger(n) && n > 0 ? n : 0;
}

function categoryOf(cls, categoryId) {
  return categoriesOf(cls).filter((category) => category && category.id === categoryId)[0] || null;
}

function dueOrder(a, b) {
  if (a === b) return 0;
  if (!a) return 1;
  if (!b) return -1;
  return a < b ? -1 : 1;
}

function droppedIds(doc, assignments, studentId, n) {
  if (!n) return [];
  const candidates = [];
  assignments.forEach((assignment, column) => {
    const points = numberOrZero(assignment.points);
    if (!(points > 0)) return;
    const cell = scoreCell(doc, assignment.id, studentId);
    if (!cell || cell.flag === 'excused' || cell.flag === 'missing') return;
    if (cell.v === null || cell.v === undefined) return;
    candidates.push({ id: assignment.id, share: numberOrZero(cell.v) / points,
      due: String(assignment.due || ''), column: column });
  });
  const count = Math.min(n, candidates.length - 1);
  if (count <= 0) return [];
  candidates.sort((a, b) => (a.share - b.share) || dueOrder(a.due, b.due) || (a.column - b.column));
  return candidates.slice(0, count).map((candidate) => candidate.id);
}

/* The live work of one category, and which of it this student has dropped — the pair both readers
   below are cut from. */
function categoryWalk(doc, cls, termId, categoryId, studentId) {
  const assignments = assignmentsFor(doc, cls, termId, categoryId);
  const dropped = droppedIds(doc, assignments, studentId, dropCountOf(categoryOf(cls, categoryId), termId));
  return { assignments: assignments, dropped: dropped };
}

/*
  IS THIS CELL DROPPED (WO-3.69) — the only way any screen learns it, the arrangement isHeld() has
  for a held column. A screen that picked the lowest N for itself would be the second opinion that
  lets the grid and the grade disagree. False for anything that is not a live column of this class
  and term filed under one of its categories.

  RULING 5 CUTS THE OTHER WAY: the *A run of low scores* rule in src/signals.js reads raw scores and
  does NOT ask this — a string of low scores is worth noticing whatever the grading policy does with
  one of them. The rules that read the grade see the drop through classGrade(), and ask nothing.
*/
export function isDropped(doc, cls, termId, studentId, assignmentId) {
  const classId = cls && cls.id;
  const assignment = arrayOf(doc && doc.assignments).filter((a) => a && a.id === assignmentId
    && a.classId === classId && a.termId === termId)[0];
  if (!assignment || isHeld(assignment) || !categoryOf(cls, assignment.categoryId)) return false;
  return categoryWalk(doc, cls, termId, assignment.categoryId, studentId).dropped
    .indexOf(assignmentId) !== -1;
}

/* The full fraction is exported because later detail screens need to show arithmetic, while
   categoryPercentage() remains the small numeric answer most consumers want. Since WO-3.69 it is
   the fraction after this student's dropped scores are left out; with nothing dropped the filter
   keeps every column in order, so the sum is the same float to the last digit it always was. */
export function categoryResult(doc, cls, termId, categoryId, studentId) {
  const walk = categoryWalk(doc, cls, termId, categoryId, studentId);
  return tally(doc, walk.assignments.filter((a) => walk.dropped.indexOf(a.id) === -1), studentId);
}

export function categoryPercentage(doc, cls, termId, categoryId, studentId) {
  return categoryResult(doc, cls, termId, categoryId, studentId).percentage;
}

/* The mapping stays in letter-scale.js. Routing through scaleForClass() preserves an explicitly
   empty per-class override instead of silently falling back to the document-wide bands. */
export function letterFromPercentage(doc, cls, percentage) {
  return letterFor(percentage, scaleForClass(doc, cls));
}

/*
  THE NEXT BAND UP, which is the target every "what it would take to move" figure is solved against
  (WO-3.7). Same shape as letterFromPercentage() above and here for the same reason: the class's own
  bands beat the document's, and a screen that resolved that for itself would be the second copy of
  the override rule.

  The lowest reachable boundary STRICTLY above the percentage, or null when there is nothing above
  it. Reachability comes out of letter-scale.js's own pass rather than from a comparison here — a
  band nobody can reach (A 93, B+ 95) is not a band a student can be told to aim for, and the module
  that decides which those are is the one that draws the ranges in the editor.
*/
export function nextBandFor(doc, cls, percentage) {
  const n = Number(percentage);
  if (!Number.isFinite(n)) return null;
  const scale = scaleForClass(doc, cls);
  const ranges = bandRanges(scale);
  let best = null;
  ranges.forEach((range, i) => {
    if (!range.reachable || range.from === null || !(range.from > n)) return;
    if (best === null || range.from < best.min) {
      best = { letter: String((scale[i] && scale[i].letter) || ''), min: range.from };
    }
  });
  return best;
}

/* ────────────────────────────── what is still open ──────────────────────────────

   ONE STUDENT'S UNFINISHED WORK, and it is here rather than on the screen that asks for it because
   the test for "not graded yet" is the same branch categoryResult() above grades by: no cell at
   all, or a cell whose value is null with no flag on it. A second copy of that branch on a detail
   screen is how a page comes to disagree with the grade printed an inch above it the first time a
   `late` blank turns up.

   THREE STATES, and the third is why bonus work needs a line of its own:

     `missing`  is GRADED — a zero out of the full points, already in the grade, and only ever there
                because the teacher marked it (CLAUDE.md; nothing here reads a date).
     `open`     is ungraded work worth points. This is the only state a "score X% on what is left"
                figure can be computed over.
     `bonus`    is ungraded work worth ZERO points, which is how extra credit is written down here.
                75% of nothing is nothing, so folding it into that figure would put a piece of work
                in the arithmetic that cannot move it — design/mockups/README.md's tenth open
                question, answered by keeping it out and naming it separately.

   `excused` work is in none of them: it is out of the grade entirely, in both directions, so it is
   neither owed nor outstanding.

   A DROPPED SCORE IS IN NONE OF THEM EITHER, and that is the whole of how this function takes the
   drop into account (WO-3.69): only a scored cell can be dropped, and a scored cell is never open
   work. `missing` rows stay `missing` because ruling 1 never drops a marked zero.

   Ids and points, never names — a name is the screen's business, and this module has no strings in
   it that a teacher typed. */
export function openWork(doc, cls, termId, studentId) {
  const rows = [];
  categoriesOf(cls).forEach((category) => {
    const categoryId = category && category.id;
    workRows(doc, assignmentsFor(doc, cls, termId, categoryId), studentId, categoryId, rows);
  });
  return rows;
}

/*
  THE HELD COLUMNS' UNFINISHED WORK (WO-3.47) — the same question openWork() answers, asked of the
  columns a teacher is holding out of the grade, so the queue and student detail can show work that
  is still being reconciled.

  A SIBLING, NOT A NEW STATE IN openWork(), and the reason is the projection. openWork() feeds
  planned() through categoryRows(), and planned() sums its `open` and `missing` rows into every
  "what it would take to move" figure; a held row put back into that array under either state would
  put a column that counts toward nothing into a projection of the grade. A new state (`held`) that
  planned() happened to ignore was the other shape and was refused: it erases the open / missing /
  bonus distinction a held column still has, and every reader of openWork() that tests `!==` rather
  than `===` — src/detail.js's CSV wording is one — would quietly start describing held work as
  live. So openWork() returns exactly what it always did, and this is a second array.

  THE SAME BRANCH DECIDES THE STATE. Each row comes out of workRows(), the one test for "not graded
  yet", so a held blank and a live blank cannot disagree about which they are — and a commit, which
  moves the column from heldColumnsFor() to assignmentsFor(), hands the same rows with the same
  states to openWork().

  AND THE WORK FILED UNDER NO CATEGORY, AFTER THE CLASS'S OWN CATEGORIES (WO-3.80, the owner's ruling
  of 2026-11-01). Until then this walked categories only, as openWork() does, so a held uncategorized
  column was in no reader at all — not open, because looseAssignments() leaves held columns out, and
  not held, because this did not look — and a teacher who held one while re-keying it watched it
  vanish from the card, the queue, student detail and the file. Counting toward nothing is not the
  same as hidden (WO-3.47). THIS FUNCTION WAS WIDENED rather than given a held twin of
  uncategorizedWork(), and the choice is deliberate: there is one held card, one *· N held* line and
  one held marker on a queue row, and every reader of held work already asks here, so a fifth array
  would have been four call sites (src/home.js, src/glance.js, src/detail.js twice) each owing the
  same extra concatenation — and the first one that forgot it would have the hero's count and the
  held card disagree. Widened here, every one of them is right without being touched. The scope now
  matches the PAIR of live readers: openWork() plus uncategorizedWork() on one side of a commit,
  this on the other, so nothing is counted on one side of a commit and not the other. openWork() is
  NOT widened — every projection is built on it. The pile's rows carry `categoryId: null`, as
  uncategorizedWork()'s do, and LOOSE_NAME is what the screens call it.

  EACH ROW CARRIES `column: 'held'`, which is the engine supplying the marker so that no reader
  has to ask the assignment again (src/glance.js forwards it onto its queue row). openWork()'s rows
  carry no `column`; absent means live, as it does on the assignment itself. Ids, points and states,
  never names — the rule above.
*/
export const HELD_COLUMN = 'held';

export function heldWork(doc, cls, termId, studentId) {
  const rows = [];
  categoriesOf(cls).forEach((category) => {
    const categoryId = category && category.id;
    workRows(doc, heldColumnsFor(doc, cls, termId, categoryId), studentId, categoryId, rows);
  });
  workRows(doc, heldLooseColumns(doc, cls, termId), studentId, null, rows);
  rows.forEach((row) => { row.column = HELD_COLUMN; });
  return rows;
}

/*
  THE UNCATEGORIZED PILE'S UNFINISHED WORK (WO-3.73) — openWork()'s question asked of the work filed
  under no category this class has, live columns only, for the Record dialog's empty-boxes line.

  A SIBLING, NOT A WIDENING OF openWork(), for heldWork()'s reason above and one of its own.
  openWork() feeds planned() through categoryRows(), and every "what it would take to move" figure is
  built on it; in a weighted class uncategorized work counts toward nothing, so a row of it in that
  array would put work with no weight into a weighted projection. And in points mode the projection
  already walks this pile on its own (points() above hands looseAssignments() to workRows()), so the
  same rows folded into openWork() as well would count it twice. So openWork() returns exactly what it
  always did and this is a third array. The owner's ruling of 2026-10-23 (plans/closing-a-quarter.md,
  the drawing's answer 2) is that an empty box is an empty box IN EITHER GRADING MODE, which is why
  this answers whatever the class's mode — whether the work counts is a different question.

  THE SAME BRANCH DECIDES THE STATE (workRows()), over the same pile the points grade and its
  projection read (looseAssignments(), held columns out), so a blank here and a blank in the points
  projection cannot disagree about which they are. Each row's `categoryId` is null — the pile has no
  category, and LOOSE_NAME is what the screens call it. Ids, points and states, never names.
*/
export function uncategorizedWork(doc, cls, termId, studentId) {
  return workRows(doc, looseAssignments(doc, cls, termId), studentId, null, []);
}

/*
  THE UNCATEGORIZED PILE'S SCORED WORK (WO-3.73) — one row per live uncategorized column in which
  this student's cell holds a score, `{ id, categoryId: null, points, state: 'scored' }`. The other
  half of what the Record dialog says about that pile: in a WEIGHTED class a score filed under no
  category is in no grade — it has no weight to sit under, and the engine does not give it one (the
  owner, 2026-10-23) — so the dialog names it in a line of its own, as it names a held column.

  "Holds a score" is tally()'s own test for a scored cell: a cell, not excused, not marked missing,
  with a value. A missing mark is a graded zero and is uncategorizedWork()'s `missing` row, so the
  two readers never answer for the same cell. This reads no mode: whether the work is outside the
  grade is the caller's question, asked of gradingModeOf().
*/
export function uncategorizedScores(doc, cls, termId, studentId) {
  return looseAssignments(doc, cls, termId).filter((assignment) => {
    const cell = scoreCell(doc, assignment.id, studentId);
    return !!cell && cell.flag !== 'excused' && cell.flag !== 'missing'
      && cell.v !== null && cell.v !== undefined;
  }).map((assignment) => ({ id: assignment.id, categoryId: null,
    points: numberOrZero(assignment.points), state: 'scored' }));
}

/*
  THE EXCUSED PIECES (WO-3.70) — one row per LIVE column of the term in which this student's cell is
  excused, `{ id, categoryId, points, state: 'excused', kept }`, for the student report and nothing
  else. `kept` is the score the cell still holds (WO-3.68) or null for an excused blank; it is a
  number the grade does not use, handed out so that a reader can print it beside the mark that says
  so, and read only AFTER the flag, the order every reader of a cell owes since WO-3.68.

  A THIRD SIBLING, NOT A WIDENING OF openWork(), for heldWork()'s reason word for word. openWork()
  feeds planned() through categoryRows(), and planned() sums its rows into every "what it would take
  to move" figure; an excused row in that array would put a piece that moves nothing into a
  projection of the grade. And it is not a fourth state there that planned() happens to ignore: every
  reader of openWork() that tests `!==` rather than `===` — src/detail.js's CSV wording is one — would
  start describing excused work as outstanding. So openWork() returns exactly what it always did, and
  workRows() above still drops an excused cell before it reads anything else.

  LIVE COLUMNS ONLY. A held column's excused cell is the held reader's (heldExcusedWork() below), so a
  piece is listed once, as held work, and a commit moves it from that list to this one. Categorized
  work first, in category order, then the work filed under no category this class has
  (looseAssignments(), the points grade's own pile) — an excused piece is excused wherever it is
  filed, and "each excused piece in the term" includes that pile. A DROPPED SCORE IS NEVER HERE: a
  drop is worked out and never flagged (WO-3.69), and isDropped() never answers yes for an excused
  cell. Ids, points, states and the kept number, never names.
*/
export function excusedWork(doc, cls, termId, studentId) {
  const rows = [];
  categoriesOf(cls).forEach((category) => {
    const categoryId = category && category.id;
    excusedRows(doc, assignmentsFor(doc, cls, termId, categoryId), studentId, categoryId, rows);
  });
  return excusedRows(doc, looseAssignments(doc, cls, termId), studentId, null, rows);
}

/* The held columns' excused cells (WO-3.70) — heldWork()'s scope exactly, so the held card is the one
   place such a cell is listed: categorized work in category order, then the work filed under no
   category (WO-3.80, widened with heldWork() and for its reason — excusedWork() above already takes
   the live half of that pile, so without this a held uncategorized column's excused cell was on
   neither list). Kept apart from heldWork() rather than folded into it as a fourth state: heldWork()
   feeds the home card's `N to grade` and the glance queue, and an excused cell is not work to grade.
   Each row carries `column: 'held'`, as heldWork()'s do. */
export function heldExcusedWork(doc, cls, termId, studentId) {
  const rows = [];
  categoriesOf(cls).forEach((category) => {
    const categoryId = category && category.id;
    excusedRows(doc, heldColumnsFor(doc, cls, termId, categoryId), studentId, categoryId, rows);
  });
  excusedRows(doc, heldLooseColumns(doc, cls, termId), studentId, null, rows);
  rows.forEach((row) => { row.column = HELD_COLUMN; });
  return rows;
}

/* One walk for both excused readers, so a live and a held excused cell cannot disagree about what was
   kept. The flag is tested first; `kept` is the cell's value when it is a finite number, else null —
   src/scores.js's valueOf() rule, so the report prints the number the grid strikes through. */
function excusedRows(doc, assignments, studentId, categoryId, rows) {
  assignments.forEach((assignment) => {
    const cell = scoreCell(doc, assignment.id, studentId);
    if (!cell || cell.flag !== 'excused') return;
    const value = cell.v === null || cell.v === undefined ? NaN : Number(cell.v);
    rows.push({ id: assignment.id, categoryId: categoryId, points: numberOrZero(assignment.points),
      state: 'excused', kept: Number.isFinite(value) ? value : null });
  });
  return rows;
}

/* openWork()'s per-assignment branch, shared with the points projection's walk over uncategorized
   work (WO-3.30) so the two cannot disagree about which state a cell is in. openWork() itself still
   walks categories only: what it returns is unchanged, and so is every screen that lists from it. */
function workRows(doc, assignments, studentId, categoryId, rows) {
  assignments.forEach((assignment) => {
    const cell = scoreCell(doc, assignment.id, studentId);
    const points = numberOrZero(assignment.points);
    if (cell && cell.flag === 'excused') return;
    if (cell && cell.flag === 'missing') {
      rows.push({ id: assignment.id, categoryId: categoryId, points: points, state: 'missing' });
      return;
    }
    if (cell && cell.v !== null && cell.v !== undefined) return;
    rows.push({ id: assignment.id, categoryId: categoryId, points: points,
      state: points === 0 ? 'bonus' : 'open' });
  });
  return rows;
}

function pointsOfState(rows, categoryId, state) {
  return rows.filter((row) => row.categoryId === categoryId && row.state === state)
    .reduce((sum, row) => sum + row.points, 0);
}

function noGrade(reason, message, total, categories) {
  return { percentage: null, letter: null, reason, message, weightTotal: total, categories };
}

/* A projection's adjustment to one pile of work — a category's, or (in points mode) the
   uncategorized pile's. `open` is that pile's own openWork-shaped rows and `id` picks them out. */
function planned(earned, possible, plan, open, id) {
  if (plan) {
    /* Outstanding work scored at `outstanding` adds to BOTH sides: it is work that has not been
       handed in, so its points are not yet in the denominator either. */
    if (plan.outstanding !== null && plan.outstanding !== undefined) {
      const owed = pointsOfState(open, id, 'open');
      earned += numberOrZero(plan.outstanding) * owed;
      possible += owed;
    }
    /* Work already marked missing adds to the NUMERATOR only. Its points are in `possible`
       already — that is what marking it missing did — so counting them twice would make handing
       work in look like it dilutes the grade. */
    if (plan.missing !== null && plan.missing !== undefined) {
      earned += numberOrZero(plan.missing) * pointsOfState(open, id, 'missing');
    }
  }
  return { earned, possible };
}

/* One row per category the class has, in the class's order, with the fraction filled in and the two
   class-level columns left for the formula to fill. Both formulas start here, so the rows a detail
   screen draws are the same rows whichever way the class is graded. */
function categoryRows(doc, cls, termId, studentId, plan) {
  const open = plan ? openWork(doc, cls, termId, studentId) : null;
  return categoriesOf(cls).map((category) => {
    const result = categoryResult(doc, cls, termId, category && category.id, studentId);
    const sums = planned(result.earned, result.possible, plan, open, category && category.id);
    return {
      id: category && category.id,
      name: category && category.name,
      weight: numberOrZero(category && category.weight),
      earned: sums.earned,
      possible: sums.possible,
      percentage: sums.possible === 0 ? null : sums.earned / sums.possible * 100,
      effectiveWeight: null,
      contribution: null,
    };
  });
}

/* Empty categories redistribute because the weighted sum is divided by the weights of categories
   with a real percentage, not by 100. That calculation is allowed only after isBalanced() agrees
   with the category editor; duplicating its equality rule here would eventually make the banner
   and the grade disagree for decimal weights.

   `plan` is null for the real grade and an object for a projection — see projectedClassGrade()
   below. It is one function rather than two because a projection that walked its own categories
   would be a second weighted average, and the whole point of the figure is that it is the same
   arithmetic with different numbers in it.

   A CLASS WITH NO CATEGORIES AT ALL IS STILL UNBALANCED, AND IS TOLD WHY IN ITS OWN WORDS (WO-3.41).
   It totals 0%, so it lands here, and "The category weights total 0%" was true and was not the
   reason a teacher would recognise: the class has not been set up. Only the sentence differs. The
   `reason` stays `weights-unbalanced` because src/detail.js, src/scores.js and src/grades-report.js
   branch on it, and the test order stays as it is — this is a choice of words INSIDE the refusal,
   never a test ahead of it, and never `no-graded-work`: work filed under no category in a weighted
   class counts for nothing, so "no graded work" would be false over a scored piece (WO-3.37). The
   wording is the score grid banner's own clause for the same state (src/scores.js), so the two
   screens say one thing; every reader prints this message rather than composing its own. */
const NO_CATEGORIES_MESSAGE = 'This class has no grading categories yet, so there is nothing for a '
  + 'grade to be an average of.';

function weighted(doc, cls, termId, studentId, plan) {
  const total = weightTotal(cls);
  if (!isBalanced(cls)) {
    return noGrade('weights-unbalanced', categoriesOf(cls).length
      ? 'The category weights total ' + formatWeight(total) + '%, so there is no grade yet.'
      : NO_CATEGORIES_MESSAGE, total, []);
  }

  const categories = categoryRows(doc, cls, termId, studentId, plan);
  const active = categories.filter((category) => category.percentage !== null);
  const activeWeight = active.reduce((sum, category) => sum + category.weight, 0);
  if (!active.length || activeWeight === 0) {
    return noGrade('no-graded-work', 'There is no graded work yet.', total, categories);
  }

  let percentage = 0;
  active.forEach((category) => {
    category.effectiveWeight = category.weight / activeWeight * 100;
    category.contribution = category.percentage * category.weight / activeWeight;
    percentage += category.contribution;
  });

  return {
    percentage,
    letter: letterFromPercentage(doc, cls, percentage),
    reason: null,
    message: null,
    weightTotal: total,
    categories,
  };
}

/*
  THE SECOND FORMULA — total points (WO-3.30). Everything earned over everything possible, weights
  ignored. The categories are kept: they still file the work, carry their own percentage and drive
  the grid's filter, and they are the rows a detail screen takes the grade apart into.

  THE SAME SHAPE AS weighted() RETURNS, so no caller branches on the mode. A category's
  `effectiveWeight` is its share of the total `possible` — what it actually counts at, which is the
  question that column answers in weighted mode too — and its `contribution` is its `earned` over
  the total `possible`, x100, so the contributions still add up to the grade a detail screen prints
  above them. A category with nothing graded in it has neither, exactly as in weighted mode.

  THE WEIGHTS-TOTAL-100 REFUSAL DOES NOT APPLY: there are no weights in this formula to be wrong, so
  a points class has a grade as soon as anything worth points is graded. `weightTotal` is still
  reported, because it is a fact about the class rather than about the formula. What still refuses
  is "no graded work": a total possible of zero is n/0 here exactly as it is inside one category,
  which includes a student whose only graded work is extra credit.

  UNCATEGORIZED WORK COUNTS HERE (the owner's ruling, 2026-10-02) and in weighted mode it never has —
  it carries no weight, and in this formula there is no weight for it to lack. It arrives as ONE
  MORE ROW at the foot of `categories`, `id: null`, named "no category" in the words the score grid
  and the grade sheet already print beside such work, with a weight of 0. A row rather than a
  silent addition to the totals, because "the contributions add up to the grade" is a promise the
  detail screen prints in words, and points with no row to stand in would break it there. The row is
  present only when that work has something graded in it, so a points class with nothing loose
  draws exactly the rows its categories are, and a weighted class never sees it at all.

  `percentage` is the definition — total earned / total possible x100 — rather than the running sum
  of the contributions, so the grade is the fraction a teacher would work on paper; the
  contributions agree with it to the last float digit or so, and src/detail.js's cent allocation
  already reconciles a printed column to the printed total.
*/
export const LOOSE_NAME = 'no category';

function points(doc, cls, termId, studentId, plan) {
  const total = weightTotal(cls);
  const categories = categoryRows(doc, cls, termId, studentId, plan);

  const loose = looseAssignments(doc, cls, termId);
  if (loose.length) {
    const result = tally(doc, loose, studentId);
    const open = plan ? workRows(doc, loose, studentId, null, []) : null;
    const sums = planned(result.earned, result.possible, plan, open, null);
    if (sums.earned !== 0 || sums.possible !== 0) {
      categories.push({
        id: null,
        name: LOOSE_NAME,
        weight: 0,
        earned: sums.earned,
        possible: sums.possible,
        percentage: sums.possible === 0 ? null : sums.earned / sums.possible * 100,
        effectiveWeight: null,
        contribution: null,
      });
    }
  }

  let earned = 0;
  let possible = 0;
  categories.forEach((category) => {
    earned += category.earned;
    possible += category.possible;
  });
  if (possible === 0) {
    /* THE SAME REFUSAL, SAID TRUTHFULLY (WO-3.35). Points earned over nothing possible is a student
       whose only graded work is extra credit, and "There is no graded work yet" is false about her —
       the to-move card and the hero's label print this sentence on student detail. Only the words
       differ: the reason stays `no-graded-work`, so every reader that branches on it still does. */
    return noGrade('no-graded-work', earned !== 0
      ? 'The only work graded so far is extra credit, so there is no grade yet for it to add to.'
      : 'There is no graded work yet.', total, categories);
  }

  categories.forEach((category) => {
    if (category.earned === 0 && category.possible === 0) return;
    category.effectiveWeight = category.possible / possible * 100;
    category.contribution = category.earned / possible * 100;
  });
  const percentage = earned / possible * 100;

  return {
    percentage,
    letter: letterFromPercentage(doc, cls, percentage),
    reason: null,
    message: null,
    weightTotal: total,
    categories,
  };
}

/* HOW A CLASS IS GRADED, and an absent key IS the default — the rule thresholdsOf() follows. The
   only value ever stored is "points"; going back to weighted deletes the key rather than writing
   "weighted", so nothing is seeded and every backup from every earlier build still restores
   (CLAUDE.md § Data, the WO-6.1 scar). Anything that is not exactly "points" reads as weighted. */
export function gradingModeOf(cls) {
  return cls && cls.gradingMode === 'points' ? 'points' : 'weighted';
}

function formulaFor(cls) {
  return gradingModeOf(cls) === 'points' ? points : weighted;
}

/*
  THE CLASS GRADE — the one function every screen, rule and merge field asks (WO-3.30). It replaced
  the weighted-only entry point WO-3.4 shipped, which was removed rather than kept beside it: two
  names for one answer is how a screen comes to disagree with the one next to it, and wo-sweep.mjs
  keeps the old name out of src/ entirely — not even a comment may spell it.
*/
export function classGrade(doc, cls, termId, studentId) {
  return formulaFor(cls)(doc, cls, termId, studentId, null);
}

/*
  EACH CATEGORY'S SHARE OF THE POINTS ASSIGNED IN THE TERM SO FAR — what a points class's categories
  editor shows where a weighted class shows weights (WO-3.30 exports it; WO-3.31 draws it and does
  no arithmetic of its own). A property of the assignments, not of any student: every assignment
  in the class and term counts at its full points, graded or not, because the question is how the
  term's work is divided up rather than how any one student did. "So far" is whatever has been
  created — this module reads no clock, and a share must not move because a date rolled over.

  One row per category in the class's order, `{ id, name, points, share }`, then a `{ id: null,
  name: "no category" }` row when uncategorized work holds points — the same row classGrade() adds,
  for the same reason: in points mode that work counts, so the shares only add up to 100 with it.
  `share` is a percentage, or null for every row while the term holds no points at all.
*/
export function pointsShare(doc, cls, termId) {
  const sum = (list) => list.reduce((n, assignment) => n + numberOrZero(assignment.points), 0);
  const rows = categoriesOf(cls).map((category) => ({
    id: category && category.id,
    name: category && category.name,
    points: sum(assignmentsFor(doc, cls, termId, category && category.id)),
    share: null,
  }));
  const loosePoints = sum(looseAssignments(doc, cls, termId));
  if (loosePoints !== 0) rows.push({ id: null, name: LOOSE_NAME, points: loosePoints, share: null });
  const total = rows.reduce((n, row) => n + row.points, 0);
  if (total !== 0) rows.forEach((row) => { row.share = row.points / total * 100; });
  return rows;
}

/*
  THE SAME GRADE WITH DIFFERENT NUMBERS IN IT — what this student would have if the work that is
  still open were scored at a given rate, and what they would have if the work marked missing were
  handed in (WO-3.7).

  `plan` carries two rates, each 0..1, and each one may be null meaning "leave that half alone":

    { outstanding: 0.75 }   score 75% on everything not yet graded
    { missing: 1 }          hand in every piece marked missing and score it in full

  IT IS LINEAR IN EITHER RATE, and that is what makes WO-3.7's third acceptance line — "the figure
  is reproducible by hand" — something a guardian can check with a calculator rather than take on
  trust. Each category's percentage becomes (earned + rate x owed) / (possible + owed), which is a
  straight line in `rate` because `owed` does not depend on it, and the weighted average of straight
  lines is a straight line. So the score needed to reach a band is solved rather than searched for:
  take the grade at 0 and the grade at 1, and the answer is where the line between them crosses.

  WHICH CATEGORIES COUNT DOES NOT MOVE WITH THE RATE either, which is the other half of the same
  fact: a category with outstanding work has a denominator whether the rate is 0 or 1, so the
  redistribution above is settled before the line is drawn.

  IN POINTS MODE THE SAME ARGUMENT HOLDS, more simply (WO-3.30): the grade is (E + rate x owed) /
  (P + owed) over the whole class, and `owed` does not depend on the rate, so it is a straight line
  and the band is still solved rather than searched. It takes the same branch classGrade() does,
  and in points mode it projects the uncategorized pile too, because that pile is in the grade.
  One honest limit: openWork() lists categorized work only, so a screen listing the open pieces
  does not name an uncategorized one the projection has counted — src/assignments.js's red
  "Not in a category" group is where that work is asked to be re-filed.

  THE DROP IS TAKEN AS IT STANDS (WO-3.69). Each category's earned and possible come out of
  categoryResult(), so the scores dropped today are out of the projection exactly as they are out of
  the grade. The outstanding work is added on top and is never a drop candidate — it has no score
  yet — so the set dropped does not move with the rate, and the line stays straight and solved. The
  limit that buys: a projection at a low rate does not show that piece of work, once scored, taking
  the drop over from today's lowest. Where that would happen, the projection counts the new low
  score and leaves out today's dropped one, which is higher — so the figure errs LOW, and a "score
  X% to reach the next band" solved against it asks for a little more than the policy would, never
  less. That is the direction the to-move card already rounds in (src/detail.js).
*/
export function projectedClassGrade(doc, cls, termId, studentId, plan) {
  return formulaFor(cls)(doc, cls, termId, studentId, plan || {});
}
