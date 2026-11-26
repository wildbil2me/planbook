/*
  Classes and terms — the tab bar at the top of the app, the manager behind it, and the term
  nav that every later screen asks "which term am I in?".

  WHY THE TWO LIVE IN ONE FILE. src/README.md says one concern per file, named for the thing it
  owns, and terms look like a second thing. They are not separable here: a term belongs to a
  class, so "which term is selected" is only answerable after "which class is selected", and the
  resolution of both — the pref names a class that was archived, or a term that was removed, so
  fall back to the first one that exists — has to happen in exactly one place or the tab bar and
  the term nav can disagree about what is open. Splitting them either duplicates that resolution
  or closes an import loop between the two modules, and shell.js:82-89 already records this repo
  refusing to close one. If terms grow their own screen, split then and keep the resolution here.

  SHAPED LIKE src/year-picker.js, which is the shape src/backup.js follows too: a shell feature
  in its own file, driven by the data-* hooks shell.js routes to it, rendering rows with
  createElement rather than innerHTML, and reporting its refusals into its own dialog rather than
  onto the save chip. The chip means "did a save land"; "type a name for this class" is not a save.

  THE READ POINT. getSelectedClass() and getSelectedTerm() below are what WO-2.x and WO-3.x
  import to find out which class and which term the teacher is looking at. Nothing else in the
  app should reach for the preference keys behind them.

  THREE THINGS THAT WILL LOOK LIKE OMISSIONS AND ARE DECISIONS:

  1. TERM IDS ARE OPAQUE. Every term id comes out of newId('tm'). docs/data-model.md line 54
     sketches `"terms": [{ "id": "Q1", … }]` and that is illustrative shorthand in a schema
     sketch — the work order's Traps line overrides it. Nothing here compares a term id against a
     literal, switches on one, or parses meaning out of one, and the string "Q1" appears nowhere
     in this file. Seed labels are whole words ("Quarter 1"), which are what a teacher edits.
     `t_` was already taken by template (src/store.js), hence `tm_`.

  2. TERM DATES ARE NOT A SCHEDULE. plans/rotating-schedule.md records a cycle model that was
     designed and deleted the same day, because the owner's rotation also changes at random and a
     second source of truth about which class meets when is worse than none. Term dates here are
     labels on a range and nothing else: they are never sorted, never repaired, never checked for
     gaps or overlaps, never used to decide which term is current, and an empty date is valid — a
     teacher who has not looked up the school calendar yet still needs the term to exist. The
     amount of validation in this file is deliberately close to none.

  3. ARCHIVE AND DELETE ARE DIFFERENT OPERATIONS. Archive keeps every attendance record,
     assignment and score and takes the class off the tab bar. Delete destroys them. So delete is
     offered only on an archived row: getting a class out of the way is one tap that costs
     nothing, and destroying a term of attendance is two taps and a dialog that counts what goes.
*/

import { getDoc, update, newId } from './store.js';
import { openModal, closeModal } from './modal.js';
import { announce } from './live-region.js';
import { getPref, setPref } from './prefs.js';
/* WO-3.1. Two things, both of them one-directional: the categories a new class is seeded with, and
   the arithmetic the row note below reports. src/categories.js imports nothing from this file — the
   resolution of "which class is open" stays here and shell.js hands that module an id — so this is
   a leaf import rather than the fifth loop this repo has refused. WO-1.22 adds a third: the category
   half of copyClass() below, called the same one-way direction starterCategories() already runs in. */
import { starterCategories, copyCategories, categoriesOf, weightTotal, isProvisional, formatWeight }
  from './categories.js';
/* WO-1.13. Selecting a class has to put that class's working surface in <main>, which is the half
   this module has been missing since WO-1.6 — see selectClass() at the bottom of this section.
   src/views.js imports nothing but src/prefs.js, precisely so that the modules which navigate can
   import it without closing a loop. */
import { showView, currentView, isClassScreen } from './views.js';
/* How a class is graded, asked of the one reader of the key, for copyClass() and nothing else
   (WO-3.34). src/grade-engine.js imports src/categories.js and nothing that reaches back here. */
import { gradingModeOf } from './grade-engine.js';
/* WO-2.30. One reader, and it is the model's own: who is out of this room right now. src/passes.js
   imports src/store.js and nothing else, so this is a leaf import like src/categories.js above it
   rather than the fifth loop this file's header records this repo refusing. Reading doc.openPasses
   here instead would be a second opinion about what "somebody is out" means, held by the module
   that has no business holding one. */
import { openPassesFor } from './passes.js';

const CLASS_MODAL_ID = 'classesModal';
const TERM_MODAL_ID = 'termsModal';
const DELETE_MODAL_ID = 'classDeleteModal';

const TAB_BAR_ID = 'classTabBar';
const TERM_NAV_ID = 'termNav';
const DIVIDER_ID = 'headerDivider';
const RIGHT_ID = 'headerRightControls';

const CLASS_LIST_ID = 'classList';
const ARCHIVED_SECTION_ID = 'classArchivedSection';
const ARCHIVED_LIST_ID = 'classArchivedList';
const NEW_INPUT_ID = 'classNewInput';
const CLASS_ERROR_ID = 'classError';

const TERM_LIST_ID = 'termList';
const TERM_CLASS_NAME_ID = 'termsClassName';
const TERM_ERROR_ID = 'termError';

const DELETE_LEAD_ID = 'classDeleteLead';
const DELETE_FACTS_ID = 'classDeleteFacts';
const DELETE_BTN_ID = 'classDeleteBtn';

/*
  The term structures a teacher can start from, and the only place in this app where a term label
  is written by a programmer. They are seed DATA: applying one writes four ordinary terms with
  ordinary ids, and every label, date and count is editable afterwards. Nothing anywhere reads
  these keys back off a document — a class does not remember that it was made from `quarters`,
  because the moment the teacher renames one term that fact would be a lie.

  Whole words rather than "Q1": the label is what a teacher reads in the header, and it is also
  the thing she is most likely to want to change. A four-character label looks like a code that
  belongs to the app.

  The keys are the `data-preset` and `data-term-preset` values in index.html, which is the one
  coupling here worth knowing about — a key renamed on one side is a preset that silently falls back
  to the default on the other.
*/
export const TERM_PRESETS = {
  quarters: { label: 'Quarters', terms: ['Quarter 1', 'Quarter 2', 'Quarter 3', 'Quarter 4'] },
  semesters: { label: 'Semesters', terms: ['Semester 1', 'Semester 2'] },
  trimesters: { label: 'Trimesters', terms: ['Trimester 1', 'Trimester 2', 'Trimester 3'] },
  fullYear: { label: 'One term', terms: ['Full year'] },
};

/* What a brand-new class gets when the teacher does not choose otherwise. Four quarters is the
   commonest shape in US secondary schools and it is one tap to replace — the requirement is that
   a class arrives usable, not that this guess is right for everybody. */
const DEFAULT_PRESET = 'quarters';

/* Which class row is being renamed in place, and which class the term editor is open for. Both
   are ids rather than objects: the document can be replaced underneath this module by a restore
   or a year switch, and an object held across that is a reference to a class that is no longer in
   any document. */
let renamingId = '';
let termClassId = '';
let pendingDeleteId = '';

/* ────────────────────────────── reading the document ────────────────────────────── */

function classesIn(doc) { return doc && Array.isArray(doc.classes) ? doc.classes : []; }

/* Every read of `terms` goes through here. A class object can legitimately arrive without the
   key — from a restored backup written by another build, or from a migration step that has not
   been written yet — and a screen that has to check before it iterates is a screen that will
   eventually forget to (src/store.js:102-104). */
function termsOf(cls) { return cls && Array.isArray(cls.terms) ? cls.terms : []; }

/* `archived` is absent on a class this build did not create, and absent means active. */
function isArchived(cls) { return !!(cls && cls.archived); }

function activeClasses(doc) { return classesIn(doc).filter((c) => !isArchived(c)); }
function archivedClasses(doc) { return classesIn(doc).filter(isArchived); }

function findClass(id) {
  return classesIn(getDoc()).filter((c) => c.id === id)[0] || null;
}

/* Part of the read surface below rather than a helper: a later screen asking "what terms does this
   class have?" must not reach into doc.classes itself, or the tolerance for a class with no `terms`
   key has to be written again in every screen that asks. */
export function getTerms(classId) { return termsOf(findClass(classId)); }

/* The classes on the tab bar, in tab order — the same list refreshClassBar() draws, exported at
   WO-1.7 for the same reason getTerms() is above it. The roster editor has to offer "which
   classes is this student in", and a screen that filtered doc.classes itself would be a second
   opinion about what `archived` means: an archived class is one the teacher has put away, and
   offering to file a student into one is offering to file them somewhere she cannot see. */
export function getActiveClasses() { return activeClasses(getDoc()); }

/*
  THE READ POINT — the two accessors every later screen imports.

  Which class and which term the teacher is looking at is a fact about this browser, not about a
  student: the iPad can sit on Period 1 while the laptop sits on Period 5 without either being
  wrong, exactly as they can sit on different years (src/prefs.js). So the answer is a `planbook_`
  preference holding an id, resolved against the open document on every read.

  Resolved, and never trusted: the preference can name a class that has since been archived or
  deleted, or a term that was removed, and in both cases the answer is the first one that exists
  rather than nothing. A header that goes blank because a stored id went stale reads as the app
  losing the class.
*/
export function getSelectedClassId() {
  const list = activeClasses(getDoc());
  if (!list.length) return '';
  const want = getPref('openClassId');
  return list.some((c) => c.id === want) ? want : list[0].id;
}

export function getSelectedClass() {
  const id = getSelectedClassId();
  return id ? findClass(id) : null;
}

/*
  WHICH TERM IS OPEN FOR ONE NAMED CLASS, resolved the same way and out of the same preference.

  It is exported and takes an id (WO-3.26) because `openTermIds` has always been a map — one
  remembered term PER CLASS — while the only reader of it was the one below, which asks about the
  class the teacher is standing in. The home screen asks about five classes at once and none of
  them is necessarily the selected one, so it needs the map read for a class it names. The
  alternative was for that screen to read the preference itself, which would be a second opinion
  about which term a class is open on: the count on a card and the grid it opens would then differ
  the first time a stale id resolves one way here and another way there.

  Resolved and never trusted, exactly as below: a stored id naming a term that has been removed
  answers with the class's first term rather than with nothing.
*/
export function getOpenTermId(classId) {
  const cls = findClass(classId);
  if (!cls) return '';
  const terms = termsOf(cls);
  if (!terms.length) return '';
  const map = getPref('openTermIds') || {};
  const want = map[cls.id];
  return terms.some((t) => t.id === want) ? want : terms[0].id;
}

/* The selected class's own answer, and nothing more: one resolution of "which term", asked about
   the class the read point above has just resolved. */
export function getSelectedTermId() {
  return getOpenTermId(getSelectedClassId());
}

export function getSelectedTerm() {
  const cls = getSelectedClass();
  const id = getSelectedTermId();
  if (!cls || !id) return null;
  return termsOf(cls).filter((t) => t.id === id)[0] || null;
}

/* ────────────────────────────── which term a DATE is in (WO-2.50) ──────────────────────────────

   THE READ POINT ABOVE ANSWERS "WHICH TERM IS THE TEACHER LOOKING AT". THIS ANSWERS "WHICH TERM IS
   THIS DAY IN", AND THE TWO MUST NEVER BE CONFUSED FOR EACH OTHER. getSelectedTerm() is a
   preference — a fact about this browser — and it decides what gets COUNTED: the totals line, the
   percentage, both reports. Nothing below reads it, and nothing that bounds WRITING ever may. The
   case that settles it is a term boundary mid-week: Q1 ends Friday, Q2 starts Monday, and the
   registry's six-day window spans both. Bound the writes by the selected term and half that grid
   locks according to which tab is up, and a teacher who has not switched tabs yet cannot mark today
   at all — a screen held up at the classroom door refusing the day it is being held up for. So a
   date is in term if ANY term of the class contains it. (Owner's call, 2026-08-18.)

   THE ACCEPTED COST OF THAT ANSWER: a gap left between two terms locks the days in it. That is the
   honest reading of the dates she typed, it is visible on the screen that refuses them, and it is
   fixed in one place — the editor below, which is where the registry's own door points.

   IT LIVES HERE BECAUSE THIS FILE OWNS `terms[]`. src/attendance.js is forbidden from growing a
   date predicate of its own (WO-2.50 Deliverables) for the reason src/date-text.js's header spends
   a thousand words on: five copies of one date function is a formatter waiting to disagree with
   itself, and a bound that disagrees with itself locks a day the teacher can mark on the screen
   next to it.

   NO `new Date()`, ANYWHERE NEAR THIS. Both comparisons are string compares on `YYYY-MM-DD`, which
   is what meetingRecords() and every other range read in this app already does, and what
   src/attendance.js's parseISO() carries the scar for: a bare date string parses as UTC midnight,
   which is one timezone away from being the day before, and a bound that is a day out is a bound
   that locks the first day of the term. */

/* The one shape this file will compare. Anything else is not a date and cannot bound anything. */
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

/*
  BOTH DATES TYPED, OR THE TERM BOUNDS NOTHING — and this is the half a teacher meets by accident.
  Half-typed dates are a state she passes through: she has the calendar for Q1 and not for Q2, and a
  term with a `start` and no `end` that sealed the rest of the year would be this app punishing her
  for being mid-keystroke. The header's rule 2 still holds — term dates are not a schedule, are never
  sorted and are never repaired — this only decides whether there is a range here to read at all.

  IT IS EXPORTED, AND src/attendance.js's PRIVATE `termHasDates()` IS GONE INTO IT (WO-2.50). That
  copy said `Boolean(term && term.start && term.end)` and decided whether classRecord() scopes the
  printed report to the term's range or falls back to its first and last meeting — the same rule
  about the same field, in a second home, which is what src/date-text.js's header is about. The one
  behavioural difference is deliberate and is an improvement: the shape is checked, so a term
  carrying `start: "sometime"` is no longer "dated". Under the old test that term scoped a report to
  a range nothing could match and printed an empty page; under this one it bounds nothing and the
  report falls back, which is also what keeps such a term from locking a whole year of the register.
*/
export function termIsDated(term) {
  return !!term && ISO_DATE.test(String(term.start)) && ISO_DATE.test(String(term.end));
}

function datedTerms(classId) { return getTerms(classId).filter(termIsDated); }

/* INCLUSIVE AT BOTH ENDS. The first day of a term and its last day are days the class meets, and an
   exclusive end would lock the last day of the year with nothing on screen to explain it. */
function containing(terms, on) {
  return terms.filter((t) => t.start <= on && on <= t.end)[0] || null;
}

/*
  WHICH TERM OF THIS CLASS CONTAINS THIS DATE, or null. The predicate itself, and the thing WO-2.51
  will ask about today: null here does NOT mean "outside the terms" — a class with no dated terms
  answers null for every date and is unbounded — so a caller that wants the bound wants the function
  below, not this one.
*/
export function termContaining(classId, date) {
  const on = String(date);
  if (!ISO_DATE.test(on)) return null;
  return containing(datedTerms(classId), on);
}

/*
  THE SAME QUESTION FROM THE OTHER SIDE, WITH THE REASON ATTACHED — null when this date is in a term,
  and null when the class has no dated terms at all, so the ONE test a caller needs is the truthiness
  of this. `{ before, after }` names the two terms the date sits between, either of which is null at
  the ends of the year: before the first term, after the last, or between two it names. That is what
  the register turns into a sentence, because "you cannot mark this" without "and here is which side
  of what" is a greyed-out screen a teacher has to guess at with a class walking in.

  A CLASS WITH NO DATED TERMS IS UNBOUNDED, EXACTLY AS IT WAS BEFORE THIS EXISTED (owner's decision 3,
  2026-08-18). A teacher part-way through typing her terms must not find the year sealed shut behind
  her, and that is the same tolerance the header's rule 2 already states about dates in general.

  The two ends are found by walking rather than by sorting, because the header's rule 2 says these
  are never sorted: `before` is the dated term with the LATEST end still earlier than this date, and
  `after` is the one with the EARLIEST start still later. Terms may overlap and may be written out of
  order — both are stated on the editor's own screen — and neither can mislead this walk.
*/
export function outOfTermGap(classId, date) {
  const on = String(date);
  if (!ISO_DATE.test(on)) return null;
  const terms = datedTerms(classId);
  if (!terms.length || containing(terms, on)) return null;
  let before = null;
  let after = null;
  terms.forEach((term) => {
    if (term.end < on && (!before || term.end > before.end)) before = term;
    if (term.start > on && (!after || term.start < after.start)) after = term;
  });
  return { before: before, after: after };
}

/*
  WHICH TERM OF THIS CLASS IS NEAREST A DATE (WO-2.54) — the term that CONTAINS it if there is one,
  else the nearer of the two the gap above names, else null. It is the read half of the writer at the
  foot of this section, and it is exported because `Today` on the register has to ask the same
  question in order to know whether it has anywhere to go: a second walk over there could disagree
  with this one about which term the button lands on, which is a control that greys itself out on a
  screen it would in fact have moved.

  THE TWO NULLS OUT OF outOfTermGap() ARE DIFFERENT AND THE ORDER HERE TELLS THEM APART. It answers
  null for a date INSIDE a term — asked first, above, and answered with that term — and null again
  for a class with no dated terms at all, which is the case that must not read as a gap with no
  sides. A class part way through having its dates typed is unbounded everywhere else in this app and
  is unbounded here: nothing is nearest to anything, and the caller does nothing.

  FORWARD WINS A TIE (the owner's decision, 2026-08-20). A teacher opening her register in the gap
  between two terms is getting ready for what comes next rather than revisiting what ended, so an
  equal number of days either side goes to the term that has not started.

  THE ACCEPTANCE LINE THIS DEPARTS FROM, SAID OUT LOUD. WO-2.54's fifth acceptance line illustrates
  the gap with "one day past a term's end and two before the next's start" and calls the forward side
  the nearer one; on those numbers it is the FURTHER side by a day, and the same work order's
  Deliverables state the measurement — `after.start - today` against `today - before.end`, forward
  winning a tie — which only means anything if nearest is what decides. So nearest is what decides,
  and the harness drives the gap from BOTH sides plus the tie rather than from the one date the
  illustration picked. If that is ever reversed, it is reversed here: nowhere else in the app has an
  opinion about which term is nearest.
*/
export function termNearest(classId, date) {
  const holds = termContaining(classId, date);
  if (holds) return holds;
  const gap = outOfTermGap(classId, date);
  if (!gap) return null;
  if (!gap.after) return gap.before;
  if (!gap.before) return gap.after;
  const on = dayIndex(date);
  return dayIndex(gap.after.start) - on <= on - dayIndex(gap.before.end) ? gap.after : gap.before;
}

/*
  A DATE AS A WHOLE NUMBER OF DAYS, so that two spans can be compared. Private, and it is the one
  piece of arithmetic in this file.

  IT IS NOT THE `new Date()` THE SECTION HEADER FORBIDS, and the difference is the whole of why that
  rule exists: nothing here parses a date STRING — three numbers go into Date.UTC(), which is the
  same instant in every timezone — and nothing here bounds anything. Every bound in this file is
  still a string compare on `YYYY-MM-DD`. What a string compare cannot express is the LENGTH of two
  spans against each other, which is what "nearest" is.

  IT IS NOT src/attendance.js's daysUntil() EITHER, and not because that function is wrong. This file
  imports nothing from that one — the loop src/attendance.js's own header records this repo refusing
  four times — and the two answer different questions anyway: that one is rounded off LOCAL midnight
  because it prints a number a teacher reads on a band ("Quarter 1 opens in 14 days") and a 23-hour
  day must not turn 14 into 13. This one is never printed, never read and never stored; it exists for
  one comparison, where an exact integer is the honest answer and rounding is a thing that could go
  wrong. src/calendar.js has the same UTC walk behind shiftDays(), private there for the same reason
  it is private here: one caller.
*/
function dayIndex(iso) {
  const p = String(iso).split('-');
  return Date.UTC(Number(p[0]), Number(p[1]) - 1, Number(p[2])) / 86400000;
}

/* A term's name for a sentence a teacher reads. The label is hers and may be anything, including
   nothing at all — newTerm() seeds one but removeTerm/editTermField let her empty it — and "before "
   with nothing after it is worse than a placeholder. */
export function termName(term) {
  const label = term && typeof term.label === 'string' ? term.label.trim() : '';
  return label || 'an unnamed term';
}

/* ────────────────────────────── writing ────────────────────────────── */

/*
  A new class, carrying the whole shape docs/data-model.md settles, with every collection present
  and empty rather than absent — the reason is at src/store.js:102-104.

  `categories` WAS EMPTY UNTIL WO-3.1, and the note that used to sit here said why: weights were
  out of scope, and "a category seeded now would be a weight nobody chose sitting in the grade math
  the moment WO-3.1 lands." WO-3.1 has landed, and the condition that comment was waiting for is
  the thing that has changed — the weights are now visible, editable and reported on, so a starter
  set is a starting point a teacher can see rather than a hidden assumption. The seed lives in
  src/categories.js beside the rest of the category rules; it totals 100 deliberately, so a fresh
  class arrives with the warning OFF and the first thing a teacher meets is not a complaint.

  `archived: false` is the one field not in that document's sketch. The work order asks for
  archiving, archiving has to survive a save, and a boolean on the class is the whole of it.
*/
function newClass(name, presetKey) {
  return {
    id: newId('c'),
    name: name,
    archived: false,
    terms: presetTerms(presetKey),
    categories: starterCategories(),
    letterScale: null,
    roster: [],
  };
}

function presetTerms(presetKey) {
  const preset = TERM_PRESETS[presetKey] || TERM_PRESETS[DEFAULT_PRESET];
  return preset.terms.map((label) => newTerm(label));
}

/* Dates start empty and that is a valid term. See the header comment: a teacher setting up in
   August has not been given the calendar yet, and a term she cannot create until she has it is a
   term she creates wrong. */
function newTerm(label) {
  return { id: newId('tm'), label: label, start: '', end: '' };
}

/* WO-1.22. A term carried into a copy: the source's label and dates, a fresh id. NEVER the
   source's own object — that is the whole of the work order's Traps line, and it matters for the
   reason WO-3.3's classId guard exists on the category side of this same feature (see
   src/categories.js's copyCategories()): an id is opaque only for as long as it cannot appear
   attached to two classes at once. */
function copyTerm(t) {
  return { id: newId('tm'), label: t.label, start: t.start, end: t.end };
}

/* ────────────────────────────── the header ────────────────────────────── */

/*
  The class tab row and the term nav, redrawn from the open document. Called at boot, after every
  change made in this module, and — chained from shell.js rather than from a store subscription —
  after a year switch and after a restore, both of which replace the document wholesale.

  Not subscribed to the store: a subscriber fires on every save, and redrawing the header while a
  teacher is typing into the manager would take focus out of whatever she was typing into. The
  four moments the answer can change are all known.
*/
export function refreshClassBar() {
  const bar = document.getElementById(TAB_BAR_ID);
  const nav = document.getElementById(TERM_NAV_ID);
  const divider = document.getElementById(DIVIDER_ID);
  const right = document.getElementById(RIGHT_ID);
  if (!bar) return;

  const doc = getDoc();
  const list = activeClasses(doc);
  const selectedId = getSelectedClassId();
  /*
    CARDS ENTER, TABS SWITCH — the owner's call on WO-1.13's "retire the redundant selector", and
    the reason this strip is drawn differently on each view.

    The class tabs are NOT DRAWN AT ALL on the home view. There, the cards ARE how you enter a
    class, and a tab row beside them saying the same thing in smaller type is the defect the owner
    reported: two controls, on screen together, setting one variable. On the class view the cards
    are not on screen, so the strip is the fast switcher between classes — the job it can do that
    they cannot — and that is the whole of what it is for.

    (The first pass answered a third way: keep both and call them "two renderings of one control",
    by analogy with the class manager's three doors. The analogy fails because three doors reach one
    TASK, while cards and tabs reach one PLACE and were on screen at the same time.)

    So on the class view exactly one tab is active and it means "this is what is in <main>", which
    is what makes the row navigation rather than a styled strip. Which class is open is still true
    and still visible while the grid is showing: it is the card wearing `.class-card.open`, and the
    term nav, the roster button and the gear beside it all go on describing it. The preference is
    untouched by which view is up, and so is `openClassId`.

    Repainted on every view change because src/shell.js and selectClass() below both call this
    after showView(), which is also why showView comes first at both call sites.

    SINCE WO-3.3 A CLASS HAS SEVERAL SCREENS, and the question this line asks is "are we inside a
    class", not "are we on the attendance one". The strip belongs to all of them: a teacher on the
    assignment list needs the same fast switch between classes she has on the registry, and the
    "All classes" door at the head of the row is the way out of any of them. Asked of src/views.js's
    isClassScreen() rather than by comparing against a list here, so that WO-3.5 adding the score
    grid changes one line in that file and none in this one.

    AND WO-6.6 IS THAT PROMISE BEING PAID BY A SCREEN NOBODY EXPECTED. The calendar joined
    `CLASS_SCREENS` on 2026-08-19 and this function needed no edit for it at all: the tabs and the
    *All classes* door are over the month because the list says the month is inside a class, which is
    the whole fix for the strip the calendar used to take over and hand nothing back from. The one
    thing to know when reading the two together is that the tab marked active there means "this is
    the class I am in", NOT "this is the class the grid is drawing" — the toolbar's own filter answers
    that second question and keeps *All classes*, which a tab row cannot say.
  */
  const view = currentView();
  const onClassView = isClassScreen(view);
  /*
    ONE VIEW CARRIES THIS STRIP WITHOUT BEING IN A CLASS, and it is the third kind the branch below
    said would turn up (the owner, 2026-08-29, reading WO-5.2's editor on hardware: "there's no way
    out of the message template screen").

    The template editor is not a class screen and must not become one — templates are written once
    and offered to every class, `templatesFor(doc, tone, audience)` takes no `classId`, and putting
    it in `CLASS_SCREENS` would also hand it a segment on the class switcher (src/screen-nav.js) and
    a paintClassScreen() branch it has no use for. So it takes the TABS without taking the KIND.

    What it was doing instead was landing in the caption branch below and drawing a dead
    `<span>Your classes</span>` over a panel headed *Message templates* — word for word the defect
    WO-6.6 fixed for the calendar, arriving again the day WO-5.2 added a `<div>` and no line here.
    A caption that reads like a control and answers no tap is worse than an empty strip, which is
    why the way out could not be found: the panel's own `data-view-home` button was the only one,
    and at 390px it is the second door index.html says is never enough on its own.

    NO TAB IS MARKED ACTIVE HERE, and that is the honest half. On a class screen the active tab
    means "this is the class I am in"; on this screen there is no such class, and lighting up
    whichever one was open last would say so falsely over a panel that is about none of them. What
    the row is for here is the *All classes* door and five ways into a class — navigation, not a
    statement about where you are.
  */
  const carriesTabs = onClassView || view === 'templates';

  bar.textContent = '';
  if (!list.length) {
    /* A blank navy strip reads as a bug; "No classes yet." is the truth, and the button beside it
       is the first thing a teacher on a fresh install has to be able to find. */
    const empty = document.createElement('span');
    empty.className = 'hdr-empty';
    empty.textContent = doc ? 'No classes yet.' : 'No school year open.';
    bar.append(empty);
    if (doc) bar.append(addClassTab('Add a class'));
  } else if (!carriesTabs) {
    /*
      THE HOME VIEW, WHERE THIS STRIP HAS NO CLASSES ON IT AND MUST STILL NOT LOOK BROKEN.

      What it carries instead is a caption in the same `.hdr-empty` idiom as "No classes yet." —
      because this row already has one way of saying "there is nothing to select here", and a sixth
      on-dark treatment in a 48px strip is a thing to learn rather than a thing to read. It is a
      <span>: not a control, nothing to tap, nothing that could be mistaken for a disabled tab's
      twin. The words are the home panel's own title, so the header names the screen that is up and
      the panel below it agrees — which is the same job the active tab does on the class view.

      Short on purpose. At 390px this strip measures ~109px with a term nav beside it
      (tools/verify-shell.mjs measures it on every run), and a caption that scrolls out of its own
      strip is worse than no caption. `.hdr-empty` carries `white-space: nowrap` for the same
      reason — a second line here would push the header down over the screen.

      NOT the row collapsed to nothing, and not the strip hidden: the divider, the term nav and the
      three icon buttons on the right of this row belong to both views, and hiding the strip would
      let them slide out of the corner they live in. A control that moves between views is worse
      than an empty patch of navy.
    */
    const here = document.createElement('span');
    here.className = 'hdr-empty';
    /* ONE VIEW REACHES THIS BRANCH AGAIN, AND THE LOOKUP THAT HELD THE SECOND ONE IS GONE
       (WO-6.6, 2026-08-19). Between WO-6.3 and this work order there were two: the grid and the
       calendar, which was not a class screen and so landed here — and the header said *Your classes*
       over a panel headed *Calendar* until a two-entry `CAPTIONS` lookup fixed it. The calendar is a
       class screen now (src/views.js's CLASS_SCREENS, and the owner's reversal of *THREE TABS, NOT
       FOUR* on the date above), so it takes the `else` below with the class tabs on it and never
       reaches this line. The lookup came out WITH it rather than being left to hold one entry: a
       one-key map of the only screen that cannot reach it is a thing to read and disbelieve. The
       constant is back, and it is the home panel's own title. A third view that belongs to neither
       kind would put the lookup back in the same sitting that adds its `<div>`.

       THAT SENTENCE WAS WRONG FOR NINE DAYS AND IS TRUE AGAIN (2026-08-29). WO-5.2 added
       `#templatesView` on 2026-08-28 and no line here, so the third view arrived, took this branch
       and drew *Your classes* over a panel headed *Message templates* — the calendar's own bug, in
       the sitting that was told how to avoid it. The answer was not the lookup after all: the owner
       read it on hardware and asked for the class buttons, so the editor takes the `else` below
       instead and this branch is the home view's alone again. Read `carriesTabs` above before
       adding a fourth view — a screen that is genuinely captionable still wants the lookup. */
    here.textContent = 'Your classes';
    bar.append(here);
  } else {
    /* The way back to the class grid, at the head of the row a teacher navigates with, and never
       on the home view — there it would be a way back to where you already are. Since 2026-08-29
       this row is also drawn on the template editor, which is the one screen that reaches it
       without being in a class; the door is the whole reason it does.
       The class view's own panel header carries the second door onto this same hook — see
       index.html for why "always reachable" needs two at 390px, and why two doors onto one route
       is not two controls. */
    bar.append(homeTab());
    list.forEach((cls) => {
      /* `onClassView` and not `carriesTabs`: the template editor draws this row to navigate WITH,
         and is in no class to mark. See the note over `carriesTabs`. */
      const isOpen = onClassView && cls.id === selectedId;
      const tab = document.createElement('button');
      tab.type = 'button';
      tab.className = 'cls-tab' + (isOpen ? ' active' : '');
      tab.setAttribute('data-class-tab', cls.id);
      if (isOpen) tab.setAttribute('aria-current', 'true');
      /* textContent, not innerHTML, and this is the file where that stops being hypothetical:
         the string below is typed by a teacher and pasted from a school system, and a class
         called "Bio <3" has to be a class called "Bio <3" rather than markup. */
      tab.textContent = cls.name;
      /* The tab is capped at 40vw and ellipsised (src/shell.css), so a long name can be cut on
         screen. `title` is where the whole one stays reachable; the class manager is the other
         place it is always shown in full. */
      tab.title = cls.name;
      bar.append(tab);
    });
    bar.append(addClassTab('+'));
  }

  /* The right-hand half only exists when there is a class to be in a term of. An empty divider
     and an empty nav on a fresh install are two pieces of furniture explaining nothing. */
  const showTerms = list.length > 0;
  if (divider) divider.classList.toggle('hidden', !showTerms);
  if (right) right.classList.toggle('hidden', !doc);

  if (!nav) return;
  nav.textContent = '';
  if (!showTerms) return;

  const cls = getSelectedClass();
  const terms = termsOf(cls);
  const selectedTermId = getSelectedTermId();

  if (!terms.length) {
    /* A class with no terms is reachable — a restored document from another build, or a teacher
       who removed the last one — and the nav is the shortest path back to fixing it. */
    const add = document.createElement('button');
    add.type = 'button';
    add.className = 'q-btn';
    add.setAttribute('data-term-manage', '');
    add.textContent = 'Add terms';
    nav.append(add);
    return;
  }

  terms.forEach((term) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'q-btn' + (term.id === selectedTermId ? ' active' : '');
    btn.setAttribute('data-term-select', term.id);
    if (term.id === selectedTermId) btn.setAttribute('aria-current', 'true');
    btn.textContent = term.label || 'Untitled term';
    btn.title = btn.textContent;
    nav.append(btn);
  });

  keepInView(bar, bar.querySelector('.cls-tab.active'));
  keepInView(nav, nav.querySelector('.q-btn.active'));
}

/*
  Scroll the selected tab back into its own strip, which became necessary the moment those strips
  started scrolling instead of squeezing (shell.css, `.cls-tab`). Rebuilding a scroller's children
  resets its `scrollLeft` to 0, and this function rebuilds both strips on every call — so with six
  classes at full width on a 390px screen, a teacher whose open class is the fifth one gets a header
  scrolled to the left with nothing on it looking selected. Both halves of that read as "Planbook
  forgot which class I was in", and only one of them is even about scrolling.

  The strip's own `scrollLeft` and nothing else: `scrollIntoView` would be shorter and would also be
  allowed to scroll every ancestor, which on a header inside a page is how the whole document ends
  up nudged sideways to reveal a tab.
*/
function keepInView(strip, el) {
  if (!strip || !el) return;
  const s = strip.getBoundingClientRect();
  const e = el.getBoundingClientRect();
  /* A hidden or not-yet-laid-out strip measures zero, and the arithmetic below would be noise. */
  if (!s.width) return;
  if (e.left < s.left) strip.scrollLeft -= (s.left - e.left) + 8;
  else if (e.right > s.right) strip.scrollLeft += (e.right - s.right) + 8;
}

/*
  "All classes" — the way back to the home grid, and the first tab on the row (WO-1.13).

  It wears `.cls-tab` because it is one of the places this row can take you, and `.cls-tab-home`
  adds nothing but the gap that separates the view from the classes in it. It never takes `.active`:
  it is drawn only on the class view, where the active tab is the class in <main> and this is the
  way out of it. (It did take `.active` on the home view until the owner's call above took the whole
  strip off that screen — there is nothing left there for it to be active among.)

  The words are the point. Acceptance line 3 asks that the control which means something OTHER than
  "work on this class now" be tellable apart from those in words, and "All classes" beside "Period 3
  — Biology" is that — where an icon of a grid would be a second thing to learn.
*/
function homeTab() {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'cls-tab cls-tab-home';
  btn.setAttribute('data-view-home', '');
  btn.textContent = 'All classes';
  btn.title = 'Every class, on one screen';
  return btn;
}

function addClassTab(label) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'cls-tab cls-tab-add';
  btn.setAttribute('data-class-manage', '');
  btn.setAttribute('aria-haspopup', 'dialog');
  btn.setAttribute('title', 'Manage classes and terms');
  if (label === '+') btn.setAttribute('aria-label', 'Add a class');
  btn.textContent = label;
  return btn;
}

/*
  SELECTING A CLASS IS NAVIGATION SINCE WO-1.13, and that is the one line in this file that work
  order was written for. It used to write the preference, repaint the strip, and stop — on an app
  where <main> held one panel and nothing ever swapped it, so the header row was navigation in name
  only and attendance had to open as a dialog over the cards.

  The preference is unchanged and is still the thing that survives a reload; what is added is the
  repaint it was always implying. `showView` comes BEFORE `refreshClassBar` because the strip's own
  active mark is read off which view is up (see refreshClassBar), so painting it first would paint
  it from the view being left.

  WHAT THIS DELIBERATELY DOES NOT DO is render the class view's contents. That is src/attendance.js
  today and a gradebook tomorrow, and this module knows about neither: src/shell.js chains the paint,
  the way it chains every other order-of-operations question in this app. It is also why a caller
  that only wants the preference moved — the harness restoring a selection between sections — gets a
  view that follows along rather than a header that disagrees with the screen.

  Said out loud, because selecting a class changes two words in the header and a screen a
  screen-reader user cannot see change.

  WITH THE CALENDAR UP IT MOVES THE LENS AND NOT THE SCREEN (WO-6.6, the owner's ruling of
  2026-08-19). Every other class screen lands on Attendance when the class changes — that is
  src/views.js's REMEMBERED_AS rule said in the one place it has to be said out of a preference, and
  it is right for a screen OF a class: a teacher tapping Period 3 while looking at Period 2's score
  grid is going to Period 3, not to a column of Period 3's scores she did not ask for. The calendar
  is not a screen of a class, it is a screen ABOUT one, so the honest answer to the same tap is to
  stay where she is and re-aim the grid.
  (WO-3.45, 2026-10-04: the owner has since ruled the other way about the score grid and the
  assignment list — the sentence about Period 2's scores above is the reasoning that ruling
  reversed, kept as the record of what was reversed. Student detail still goes to Attendance, for
  a reason of its own. See staysUp below.)

  THE TEST IS ON THE VIEW THAT IS UP, AND IT IS ONE LINE HERE RATHER THAN A SECOND WRITER SOMEWHERE
  ELSE. `openClassId` is written in exactly one place in this app and this is that place; a hook that
  wanted the calendar to keep its view would otherwise have had to write the preference itself and
  then repaint, which is two answers to "which class is open" the first time one of them is edited.
  What this function will not do is move the calendar's class FILTER: that value lives in
  src/calendar-view.js, importing it here would close the loop that module's own header names (it
  imports getActiveClasses from this file), and the order of operations belongs to src/shell.js.
  Three files, three jobs.
*/
export function selectClass(id) {
  if (!findClass(id)) return;
  setPref('openClassId', id);
  /* FOUR SCREENS KEEP THEMSELVES ON A CLASS TAP AND EVERY OTHER ONE GOES BACK TO THE REGISTRY. (This
     said TWO until WO-3.45; the second paragraph says which two joined and why.) The
     calendar was the first (WO-6.6) and the concern list is the second (WO-4.2) — both are screens
     ABOUT a class rather than OF one, and on both the tap means "same screen, different class"
     rather than "take me to that class". The list of them is here because this is the one place
     `openClassId` is written; what neither of them gets from this function is their own FILTER
     moved, which is src/shell.js's order-of-operations answer for the reason the paragraph above
     gives about import loops.

     AND THE ASSIGNMENT LIST AND THE SCORE GRID JOINED THEM ON 2026-10-04 (WO-3.45, the owner's
     ruling), which reverses the sentence about Period 2's score grid in the comment above this
     function for those two screens and no others. The owner's own use found the tap meaning "same
     screen, different class" on the calendar and the concern list and then meaning "Attendance" on
     the two screens a teacher grades from, and ruled the other way: Assignments goes to the next
     class's Assignments, Scores to its Scores. They are screens OF a class, not about one, so they
     have no filter to move — src/shell.js repaints them for the new class through the arrival path
     instead, which is the difference from the first two and the reason the list is one list
     anyway: the question here is only "does the screen stay up", and for all four the answer is yes.
     `detail` IS LEFT OFF ON PURPOSE (the same ruling): a student's detail is one student in one
     class, and the class she has just tapped does not have that student, so there is no "same
     screen" over there to land on — the tap goes to Attendance as it always did. Nor is this a
     per-class memory of the last screen: a card on the home grid and a reload still land on
     Attendance (src/views.js's REMEMBERED_AS is untouched), because only a class SWITCH keeps the
     screen, and a switch is made from a screen that is already up. */
  const view = currentView();
  const staysUp = view === 'calendar' || view === 'signals'
    || view === 'assignments' || view === 'scores';
  showView(staysUp ? view : 'class');
  refreshClassBar();
  const cls = findClass(id);
  const term = getSelectedTerm();
  announce(cls.name + (term ? ', ' + (term.label || 'untitled term') : '') + ' is open.');
}

export function selectTerm(termId) {
  const cls = getSelectedClass();
  if (!cls || !termsOf(cls).some((t) => t.id === termId)) return;
  /* Per class, keyed by class id — the same shape and the same reason as PREF_DEFAULTS.
     lastBackupAt. Term ids are unique to their class, so one id for the whole browser would be
     wrong for every class except the one it came from, and switching class would silently answer
     "which term" with a term that class does not have. */
  const map = Object.assign({}, getPref('openTermIds') || {});
  map[cls.id] = termId;
  setPref('openTermIds', map);
  refreshClassBar();
  const term = termsOf(cls).filter((t) => t.id === termId)[0];
  announce((term.label || 'Untitled term') + ' is open in ' + cls.name + '.');
}

/*
  THE ONE THING THAT MOVES THE SELECTED TERM WITHOUT A TAP (WO-2.52), and it is narrow on purpose.

  WO-2.51 ruled that nothing switches by itself, and this overturns that ruling ON A DELIBERATE ACT
  AND NOWHERE ELSE. Read what that ruling was protecting before widening this: the sentence it was
  argued with is *an app that moves it for her is an app that moved it while she was part way
  through entering the last week of Quarter 1* — and neither of the two moments below can be true of
  that. One is arrival, where nothing is part way through anything on a screen that is being opened;
  the other is a press of `Today`, which is a button the teacher has just put her thumb on. So the
  callers are src/attendance.js's resetRegistry(), which is THE arrival function on this screen and
  already resets five other things for the same reason, and the `'today'` arm of pageDays().
  NOTHING MOVES ON A REPAINT, AND NOTHING MOVES ON A TERM TAP.

  IT WAS NAMED FOR THE TERM THAT HOLDS TODAY, AND ANSWERED ONLY FROM INSIDE ONE (WO-2.54). It gave
  up when termContaining() answered null — which is every day in the gap between two terms, every day
  after the last one, and every day of the fortnight this app was readied in — so the register opened
  on whatever tab was last touched, six months from today, and called it correct. The rename is the
  point rather than decoration: a function promising *for today* that answers Quarter 1 in August is
  the kind of name WO-3.20 spent a work order removing. What it answers now is termNearest(), which
  is the same question with the gap included.

  IT WRITES ONLY. No refreshClassBar(), no announcement, no render: this file's other writer of
  this preference — selectTerm() — is a control the teacher pressed and says so out loud, and this
  is a fact about the calendar that she has not asked about. The caller decides what to repaint,
  which is also where the knowledge of what is on screen lives.

  TODAY COMES IN AS AN ARGUMENT, and that is not squeamishness about `new Date()`. Nothing in this
  file has ever asked what day it is; the one answer to that question in this app is
  src/attendance.js's todayISO(), and importing it here would close the loop that module's own
  header records this repo refusing four times. A second answer to "what day is it" is the defect
  this project spends src/date-text.js's whole header warning about.

  Answers true when it MOVED the preference, so a caller can repaint the strip that reads it and
  leave every ordinary arrival — which is all of them but a handful of mornings a year — costing
  nothing at all.
*/
export function openTermNearToday(today) {
  const cls = getSelectedClass();
  if (!cls) return false;
  /* The whole of the walk, and it is one call: the term that holds today, else the nearer side of
     the gap it falls in. A class with no dated terms answers null and is left exactly as it is —
     nothing is nearest to anything, and the screen has its own things to say about that day. */
  const near = termNearest(cls.id, today);
  if (!near || near.id === getSelectedTermId()) return false;
  const map = Object.assign({}, getPref('openTermIds') || {});
  map[cls.id] = near.id;
  setPref('openTermIds', map);
  return true;
}

/* ────────────────────────────── the manager ────────────────────────────── */

function showClassError(message) {
  const el = document.getElementById(CLASS_ERROR_ID);
  if (!el) return;
  el.textContent = message || '';
  el.classList.toggle('hidden', !message);
  /* Also spoken: it lands in a corner of a dialog a screen-reader user has no reason to move to,
     and there is exactly one aria-live region in this app (src/live-region.js). */
  if (message) announce(message);
}

function plural(n, one, many) { return n + ' ' + (n === 1 ? one : many); }

/* Initials for the row avatar. "Period 3 — Biology" reads as P3, which is what the teacher calls
   it; a single letter for every "Period n" class would make all five look alike.

   Exported at WO-1.10 for src/home.js, and that is not a convenience: the card and the manager row
   are two pictures of one class, and a class that reads "P3" on one and "PE" on the other is a
   class the teacher has to look at twice. src/roster.js keeps its OWN pair of these functions and
   the comment there says why — it reads a student's first and last name off a different shape over
   a different id space. Same shape and same id space here, so one copy. */
export function initials(name) {
  const words = String(name || '').trim().split(/[\s—–_/-]+/).filter(Boolean);
  if (!words.length) return '?';
  const second = words.length > 1 ? words[1][0] : (words[0][1] || '');
  return (words[0][0] + second).toUpperCase();
}

/* The ten avatar colors are assigned by `id % 10` in Roll Call!, where a class id is a number.
   Planbook's ids are base36 strings (src/store.js), so the same ten are picked by summing the
   characters: stable for the life of the class, identical on every device, and stored nowhere.
   Exported at WO-1.10 alongside initials() above, for the reason given there — the colour is part
   of how a teacher recognises a class, so there is one answer per class and not one per screen. */
export function avatarClass(id) {
  let sum = 0;
  for (let i = 0; i < id.length; i++) sum += id.charCodeAt(i);
  return 'av' + (sum % 10);
}

function actionButton(label, hook, value, extraClass) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'class-action-btn' + (extraClass ? ' ' + extraClass : '');
  btn.setAttribute(hook, value);
  btn.textContent = label;
  return btn;
}

/*
  One row per class. Built with createElement for the reason year-picker.js:58-62 gives and this
  file makes real: the name is teacher-typed and SIS-pasted text.

  The row shows the term count rather than the roster count. Rosters arrive at WO-1.7; a "0
  students" on every row today would be a number that means "not built yet".
*/
function classRow(cls, index, siblings) {
  const row = document.createElement('div');
  row.className = 'class-row' + (isArchived(cls) ? ' archived' : '');

  const avatar = document.createElement('div');
  avatar.className = 'avatar ' + avatarClass(cls.id);
  avatar.setAttribute('aria-hidden', 'true');
  avatar.textContent = initials(cls.name);
  row.append(avatar);

  const actions = document.createElement('div');
  actions.className = 'class-row-actions';

  if (cls.id === renamingId) {
    /* A <form> rather than a button with a keydown handler, for the reason shell.js:117-119
       gives: Enter-to-submit and the iPad's software "go" key come free with it and with nothing
       else. Escape is not bound here — modal.js owns Escape and closes the dialog with it, and
       two meanings for one key inside one panel is worse than a Cancel button. */
    const form = document.createElement('form');
    form.className = 'class-rename-form';
    form.setAttribute('data-class-rename-save', cls.id);

    const input = document.createElement('input');
    input.className = 'rename-input';
    input.type = 'text';
    input.value = cls.name;
    input.setAttribute('aria-label', 'New name for ' + cls.name);
    input.setAttribute('autocomplete', 'off');
    form.append(input);
    row.append(form);

    const save = document.createElement('button');
    save.type = 'submit';
    save.className = 'class-action-btn primary';
    save.textContent = 'Save';
    form.append(save);
    actions.append(actionButton('Cancel', 'data-class-rename-cancel', ''));
  } else {
    const name = document.createElement('span');
    name.className = 'class-row-name';
    name.textContent = cls.name;
    row.append(name);

    const note = document.createElement('span');
    note.className = 'class-row-note';
    const terms = termsOf(cls);
    note.textContent = terms.length ? plural(terms.length, 'term', 'terms') : 'No terms yet';
    row.append(note);

    /*
      WHERE WO-3.1's WARNING IS PERSISTENT RATHER THAN MERELY UNDISMISSABLE. The banner inside the
      categories editor says the total while the teacher is in there; this is the same fact on the
      screen she sets five classes up from, so "which one did I not finish?" is a thing she can see
      without opening five panels. The number is named here too, for the same reason it is named
      there — "weights 95%" is actionable and "weights wrong" is not.

      ACTIVE ROWS ONLY. An archived class is one the teacher has put away, and an amber note about
      the weights of a class that is not on the bar is a complaint about a decision she has already
      made.
    */
    if (!isArchived(cls) && isProvisional(cls)) {
      const warn = document.createElement('span');
      warn.className = 'class-row-warn';
      warn.textContent = categoriesOf(cls).length
        ? 'weights ' + formatWeight(weightTotal(cls)) + '%'
        : 'no categories';
      warn.title = 'The grading weights in this class do not add up to 100%, so any grade in it '
        + 'is provisional. Open Categories to set them.';
      row.append(warn);
    }

    if (isArchived(cls)) {
      actions.append(actionButton('Restore', 'data-class-restore', cls.id, 'restore'));
      const del = actionButton('Delete', 'data-class-delete', cls.id, 'delete');
      del.setAttribute('aria-haspopup', 'dialog');
      actions.append(del);
    } else {
      /* Explicit up/down rather than drag. HTML5 drag-and-drop does not fire for touch on
         iPadOS at all, so a dragged row is a laptop-only affordance — and the acceptance line
         says "by drag OR by explicit up/down controls". These work with a thumb, with a
         keyboard, and with a screen reader, which drag does with none of. */
      const up = actionButton('↑', 'data-class-move-up', cls.id, 'move');
      up.setAttribute('aria-label', 'Move ' + cls.name + ' earlier');
      up.disabled = index === 0;
      const down = actionButton('↓', 'data-class-move-down', cls.id, 'move');
      down.setAttribute('aria-label', 'Move ' + cls.name + ' later');
      down.disabled = index === siblings - 1;
      actions.append(up, down);

      const termsBtn = actionButton('Terms', 'data-term-manage', cls.id);
      termsBtn.setAttribute('aria-haspopup', 'dialog');
      actions.append(termsBtn);
      /* WO-3.1's one door, beside the one it copies. The class manager is where a class is set up,
         which is where the work order says weights get set — "the first thing to set up in a new
         class". Deliberately NOT a fourth icon in the header: index.html measures that row at 390px
         and records that a fourth control there puts the page into horizontal overflow. */
      const catsBtn = actionButton('Categories', 'data-category-manage', cls.id);
      catsBtn.setAttribute('aria-haspopup', 'dialog');
      actions.append(catsBtn);
      /* WO-1.22, directly after Categories and before Rename on purpose: those two are the
         things this one duplicates, and a reader should not have to be told what it copies. No
         `aria-haspopup` — copyClass() writes and lands the row with its rename field already
         open, the same as a freshly created class, rather than opening a dialog first. */
      actions.append(actionButton('Copy', 'data-class-copy', cls.id));
      actions.append(actionButton('Rename', 'data-class-rename', cls.id));
      actions.append(actionButton('Archive', 'data-class-archive', cls.id, 'archive'));
    }
  }

  row.append(actions);
  return row;
}

/*
  Exported at WO-3.1, and it is the only mutator-adjacent function in this file with a caller
  outside it. The row note now carries the weights total (see classRow above), and weights are
  edited in a panel this module knows nothing about — so when src/categories.js writes one, the
  manager sitting underneath it is describing a class as it was. src/shell.js chains this, exactly
  as it chains afterClassChange() for the home screen's cards: the second view of a fact redrawn
  from the file where this app states the order things happen in, rather than by an import that
  would close a loop.
*/
export function refreshClassList() { renderClassList(); }

function renderClassList() {
  const doc = getDoc();
  const list = document.getElementById(CLASS_LIST_ID);
  const archivedList = document.getElementById(ARCHIVED_LIST_ID);
  const archivedSection = document.getElementById(ARCHIVED_SECTION_ID);
  if (!list) return;

  const active = activeClasses(doc);
  list.textContent = '';
  if (!active.length) {
    const empty = document.createElement('div');
    empty.className = 'class-empty';
    empty.textContent = 'No classes yet. Add your first one below.';
    list.append(empty);
  } else {
    active.forEach((cls, i) => list.append(classRow(cls, i, active.length)));
  }

  const archived = archivedClasses(doc);
  if (archivedSection) archivedSection.classList.toggle('hidden', archived.length === 0);
  if (archivedList) {
    archivedList.textContent = '';
    archived.forEach((cls, i) => archivedList.append(classRow(cls, i, archived.length)));
  }

  /* The focus goes to the rename field after the list is in the document, not before: an input
     that is not yet in the page cannot take focus, and on iPadOS a focus() that misses is a
     software keyboard that never appears. */
  if (renamingId) {
    const input = list.querySelector('[data-class-rename-save="' + cssId(renamingId) + '"] .rename-input');
    if (input) { input.focus(); input.select(); }
  }
}

/* Ids are generated by newId() — base36 and `_` — so this is belt and braces rather than a
   sanitizer. It is here because the day an id comes from somewhere else, a selector built by
   concatenation is an injection point rather than a bug. */
function cssId(id) { return String(id).replace(/["\\\]]/g, ''); }

export function openClassManager(opener) {
  showClassError('');
  renamingId = '';
  renderClassList();
  const input = document.getElementById(NEW_INPUT_ID);
  if (input) input.value = '';
  /* Opened through its own hook rather than data-modal-open, for the reason year-picker.js
     gives: the panel is filled from the document, and a modal that opens and then fills in is a
     modal that flickers. */
  openModal(CLASS_MODAL_ID, opener);
}

export function createClassFromForm() {
  const input = document.getElementById(NEW_INPUT_ID);
  if (!input) return;
  const name = input.value.trim();
  if (!name) {
    showClassError('Give the class a name first — whatever you call it out loud is the right '
      + 'answer, and you can change it later.');
    input.focus();
    return;
  }
  if (!getDoc()) {
    showClassError('There is no school year open, so there is nowhere to put a class yet.');
    return;
  }

  /* Which term structure the new class starts with: the active pill in the create form. The
     pills are a `data-pill-group`, which shell.js already single-selects — reusing that is why
     there is no fourth hook here, and why the choice is a row of touch targets rather than a
     <select>, which on an iPad is a spinning wheel over the whole screen. */
  const chosen = document.querySelector('#classNewPresets .pill.active');
  const presetKey = chosen ? chosen.getAttribute('data-preset') : DEFAULT_PRESET;

  const cls = newClass(name, presetKey);
  update((doc) => { classesIn(doc).push(cls); });
  input.value = '';
  showClassError('');
  renamingId = '';

  /* A first class becomes the open one, because the alternative is a teacher who has just made a
     class looking at a header that says nothing is selected. Later ones do not steal the
     selection out from under whatever she was doing. */
  if (activeClasses(getDoc()).length === 1) setPref('openClassId', cls.id);

  renderClassList();
  refreshClassBar();
  announce('Added ' + cls.name + ' with ' + plural(termsOf(cls).length, 'term', 'terms') + '.');
  input.focus();
}

/*
  WO-1.22 — a class, copied. Terms and categories come across because they are what makes setting
  up five sections ninety percent of a re-typing chore (see the work order's Why-it-exists);
  nothing else does, because a copy that carried its roster would be the one shape of this feature
  that touches student data at all.

  WHAT THE COPY HOLDS, key by key, stated here so a key added to newClass() later is a decision
  made at this door too rather than one that quietly reaches — or quietly does not reach — the
  copy:
    - id           fresh, newId('c')
    - name         the source's, suffixed — see uniqueCopyName() below
    - archived     false — a copy is never made OF an archived row (the guard below, and the
                   button is absent from that row in classRow()) and never starts archived either
    - terms        every term's label, start and end, in order, each carrying a fresh tm_ id —
                   copyTerm() above, never the source's own term objects
    - categories   every category's name and weight, in order, each carrying a fresh k_ id —
                   src/categories.js's copyCategories(), the one-way direction starterCategories()
                   already runs in — with each one's drop lowest (WO-3.71): a year-wide number as a
                   year-wide number, and per-term counts quarter for quarter under the copy's own
                   term ids (WO-3.83)
    - letterScale  null — the every-class bands, which is what a fresh class gets too. The work
                   order's own accepted cost: a class with its OWN bands copies onto the every-
                   class bands rather than its source's, and that is the owner's call, not a defect
    - roster       [] — always, and never anything carried "just as ids". A class roster is a list
                   of students and Copy is not a way to move them
    - gradingMode  "points" when the source is graded on total points, and ABSENT otherwise
                   (WO-3.34). How a class is graded is a decision about the class, like the weights
                   the copy already keeps, so a copied points class stays a points class. A weighted
                   source writes no key at all: an absent key IS weighted (gradingModeOf()), and a
                   "weighted" written onto the copy would be the seeded default CLAUDE.md § Data
                   refuses. It goes through gradingModeOf() rather than copying the source's value,
                   so a stray value that reads as weighted cannot ride across either

  BUILT KEY BY KEY, NOT BY SPREADING `cls`. A `{ ...cls }` or Object.assign shares `terms` and
  `categories` — the two arrays this whole work order exists to duplicate — so editing a term
  label in the copy would edit it in the source, and it would carry any future key onto the copy
  silently, which is the exact failure docs/data-model.md opens by naming (WO-2.8's `openPasses`
  and `passes` reaching the document and never reaching the backup nag).
*/
export function copyClass(id) {
  const doc = getDoc();
  const cls = findClass(id);
  /* Refused, not merely unoffered: the button is absent from an archived row, but a stale hook
     value reaching here anyway must not act on it. Archive is a class the teacher has put away,
     and every other action left on that row is about ending that state, not extending it. */
  if (!doc || !cls || isArchived(cls)) return;

  const name = uniqueCopyName(cls.name, doc);
  const terms = termsOf(cls).map(copyTerm);
  /* The source's term id → the copy's, by position: copyTerm() mints one fresh id per term, in order,
     so the two lists pair up index for index. A category's per-term drop counts (WO-3.83) travel by
     this, quarter for quarter, onto the copy's own ids. */
  const termIds = {};
  termsOf(cls).forEach((t, i) => { termIds[t.id] = terms[i].id; });
  const categories = copyCategories(cls, termIds);
  const copy = {
    id: newId('c'),
    name: name,
    archived: false,
    terms: terms,
    categories: categories,
    letterScale: null,
    roster: [],
  };
  if (gradingModeOf(cls) === 'points') copy.gradingMode = 'points';

  update((d) => {
    const all = classesIn(d);
    /* Directly after its source — moveClass()'s comment states the array IS the tab order, so
       this is the whole of what "beside Period 1" means. `cls` is the same object every other
       read in this module holds, so indexOf against it finds the source inside the very array
       being spliced. */
    all.splice(all.indexOf(cls) + 1, 0, copy);
  });

  /* The rename field, open and selected, on the new row — the existing startRename() path and no
     new affordance: "(copy)" is a placeholder for the name the teacher is about to type, and
     leaving her to find Rename on a row she cannot yet tell from its neighbour is four fifths of
     the job. startRename() also clears any error banner and redraws the list; openClassId is
     untouched, the rule createClassFromForm() above follows for every class after the first. */
  startRename(copy.id);
  refreshClassBar();
  announce('Copied ' + cls.name + ' to ' + name + ' with ' + plural(terms.length, 'term', 'terms')
    + ' and ' + plural(categories.length, 'category', 'categories')
    + '. The roster did not come across.');
}

/* "<name> (copy)", then "(copy 2)", "(copy 3)"… counted against every class in the document,
   ARCHIVED INCLUDED, because an archived class can come back. Duplicate class names are not
   refused anywhere in this app and this does not start refusing them; it only avoids PRODUCING
   two rows a teacher cannot tell apart the moment the copy lands. */
function uniqueCopyName(name, doc) {
  const used = classesIn(doc).map((c) => c.name);
  let n = 1;
  let candidate = name + ' (copy)';
  while (used.indexOf(candidate) !== -1) {
    n += 1;
    candidate = name + ' (copy ' + n + ')';
  }
  return candidate;
}

export function startRename(id) {
  if (!findClass(id)) return;
  showClassError('');
  renamingId = id;
  renderClassList();
}

export function cancelRename() {
  renamingId = '';
  showClassError('');
  renderClassList();
}

export function saveRename(id) {
  const row = document.querySelector('[data-class-rename-save="' + cssId(id) + '"] .rename-input');
  const cls = findClass(id);
  if (!row || !cls) return;
  const name = row.value.trim();
  if (!name) {
    showClassError('A class needs a name. Cancel the rename if you want to keep “' + cls.name + '”.');
    row.focus();
    return;
  }
  const was = cls.name;
  update(() => { cls.name = name; });
  renamingId = '';
  showClassError('');
  renderClassList();
  refreshClassBar();
  announce('Renamed ' + was + ' to ' + name + '.');
}

/*
  Reorder. The array IS the order — there is no `order` field, because two ways to say where a
  class sits is one way for them to disagree, and the tab bar renders doc.classes in order.

  A move swaps with the next class of the same kind, active with active and archived with
  archived, so the arrows move a row past the row above or below it on screen even when the
  document interleaves the two.
*/
function moveClass(id, delta) {
  const doc = getDoc();
  const cls = findClass(id);
  if (!doc || !cls) return;
  const all = classesIn(doc);
  const siblings = all.filter((c) => isArchived(c) === isArchived(cls));
  const at = siblings.indexOf(cls);
  const swapWith = siblings[at + delta];
  if (!swapWith) return;

  const a = all.indexOf(cls);
  const b = all.indexOf(swapWith);
  update(() => { all[a] = swapWith; all[b] = cls; });

  renderClassList();
  refreshClassBar();
  /* Spoken with its new position, because reordering a list is a change a screen-reader user
     cannot see happen and cannot infer from focus staying where it was. */
  const now = classesIn(getDoc()).filter((c) => isArchived(c) === isArchived(cls)).indexOf(cls) + 1;
  announce(cls.name + ' is now ' + now + ' of ' + siblings.length + '.');
}

export function moveClassUp(id) { moveClass(id, -1); }
export function moveClassDown(id) { moveClass(id, 1); }

/*
  Archive keeps everything and takes the class off the tab bar. Nothing is deleted, nothing is
  copied, and restoring puts it back exactly where it was in the order.

  AND IT IS REFUSED WHILE SOMEBODY IS STILL OUT OF THE ROOM (WO-2.30). Taking the class off the bar
  is what makes getSelectedClassId() above answer with a different class — it resolves rather than
  trusts, deliberately — so from the next tick on, src/attendance.js's pass clock walks the first
  SURVIVING class's open passes. It does not stop, nothing returns early, and no guard fires: it
  goes on working perfectly on somebody else's room while the student out on a pass from this one is
  never alerted on again. A feature that stopped is visible; a feature aimed at the wrong class is
  not.

  SO THE FIX IS AT THIS DOOR AND NOWHERE ELSE. The fallback above is right — a header that goes
  blank because a stored id went stale reads as the app losing the class — and scoping the clock to
  the class on screen is right too, and refused on the record three times (src/attendance.js, the
  SCOPED TO THE CLASS ON SCREEN block). What was missing is anything that noticed a pass had been
  left behind by them, and the cheapest place to notice is the one act that leaves it.

  CLOSING THE PASSES INSTEAD WAS CONSIDERED AND IS WORSE, and src/passes.js's header carries the
  argument: neither of its two verbs means "archived", so the app would be either inventing a return
  that nobody saw or deleting a trip that happened. The teacher knows which it was, and she is two
  taps from saying so.

  IT COUNTS RATHER THAN NAMES, which is not squeamishness: naming the student here would mean
  importing src/roster.js, and that module already imports this one. The count and the class name
  get her to the banner, where the name, the time out and both buttons already are.

  REFUSED, NOT DISABLED. The Archive button stays live and answers with a sentence, the way the
  registry's pass column answers with a note rather than three dead buttons — a control that has
  quietly stopped working is a question the teacher has no way to ask.
*/
export function archiveClass(id) {
  const cls = findClass(id);
  if (!cls) return;

  const out = openPassesFor(getDoc(), id).length;
  if (out) {
    /* TWO NUMBERS AGREE HERE, NOT ONE. plural() carries the verb; the pass noun has to move with
       it or two students share one hall pass, and the closing clause says "somebody" rather than
       "a student" for the same reason. The sentence is also SPOKEN in full (showClassError above),
       so every word costs a screen-reader user time standing at a door that will not open. */
    showClassError(plural(out, 'student is', 'students are') + ' still out on '
      + (out === 1 ? 'a hall pass' : 'hall passes') + ' from ' + cls.name
      + '. Open the class and tap Return — or Cancel, if the trip never happened — and then '
      + 'archive. Archiving now would put the class away with somebody still out of the room and '
      + 'nothing watching the clock.');
    return;
  }

  update(() => { cls.archived = true; });
  renamingId = '';
  showClassError('');
  renderClassList();
  refreshClassBar();
  announce(cls.name + ' is archived. Everything in it is kept — restore it here any time.');
}

export function restoreClass(id) {
  const cls = findClass(id);
  if (!cls) return;
  update(() => { cls.archived = false; });
  showClassError('');
  renderClassList();
  refreshClassBar();
  announce(cls.name + ' is back on the class bar.');
}

/* ────────────────────────────── delete, and what it costs ────────────────────────────── */

/*
  Everything the delete would destroy, counted off the open document rather than estimated. These
  are the numbers the confirm dialog prints, and they are the whole reason it is a dialog and not
  a `confirm()`: "OK to delete Period 3?" is a question a tired teacher answers yes to, and
  "attendance for 46 recorded meetings, 31 assignments, 620 scores" is one she reads.

  Meetings are counted as RECORDED MEETINGS — attendance records without an exception — which is
  what everything in this app counts (plans/rotating-schedule.md). Days marked as not meeting are
  named separately, because they are also destroyed and they are not meetings.
*/
function deletionCounts(doc, cls) {
  const records = (Array.isArray(doc.attendance) ? doc.attendance : [])
    .filter((r) => r.classId === cls.id);
  const meetings = records.filter((r) => !r.exception).length;
  const assignments = (Array.isArray(doc.assignments) ? doc.assignments : [])
    .filter((a) => a.classId === cls.id);
  /* Scores are keyed by assignment, then student (docs/data-model.md), so the count is the
     number of cells in the columns belonging to this class's assignments. A key that is not
     there means ungraded and is not a score. */
  const scores = assignments.reduce((n, a) => {
    const column = doc.scores && doc.scores[a.id];
    return n + (column ? Object.keys(column).length : 0);
  }, 0);
  return {
    records: records.length,
    meetings: meetings,
    notMeeting: records.length - meetings,
    assignments: assignments.length,
    scores: scores,
    roster: Array.isArray(cls.roster) ? cls.roster.length : 0,
    terms: termsOf(cls).length,
  };
}

function factLine(parent, text) {
  const el = document.createElement('div');
  el.className = 'class-delete-line';
  el.textContent = text;
  parent.append(el);
}

export function openDeleteConfirm(id, opener) {
  const doc = getDoc();
  const cls = findClass(id);
  if (!doc || !cls) return;
  /* Set here and read only by confirmDelete(), which only the button inside the dialog calls — so a
     value left behind by a teacher who closed the dialog with the ✕ can do nothing on its own, and
     the next open replaces it. Same shape and same reasoning as src/backup.js's `pending`. */
  pendingDeleteId = id;

  const counts = deletionCounts(doc, cls);
  const lead = document.getElementById(DELETE_LEAD_ID);
  if (lead) {
    lead.textContent = 'Deleting ' + cls.name + ' removes the class and everything recorded in '
      + 'it. This cannot be undone, and a backup file is the only way back. If you only want it '
      + 'out of the way, leave it archived instead.';
  }

  const facts = document.getElementById(DELETE_FACTS_ID);
  if (facts) {
    facts.textContent = '';
    /* Named in the order a teacher would miss them. The zero cases are printed too — "nothing
       has been recorded in it yet" is the sentence that makes deleting a class created by
       mistake feel safe, and hiding the line would leave her guessing. */
    if (counts.records) {
      factLine(facts, 'Attendance for ' + plural(counts.meetings, 'recorded meeting', 'recorded meetings')
        + (counts.notMeeting ? ', and ' + plural(counts.notMeeting, 'day', 'days') + ' marked as not meeting' : ''));
    }
    if (counts.assignments) {
      factLine(facts, plural(counts.assignments, 'assignment', 'assignments') + ' and '
        + plural(counts.scores, 'score', 'scores'));
    }
    if (counts.terms) factLine(facts, plural(counts.terms, 'term', 'terms'));
    if (counts.roster) {
      factLine(facts, plural(counts.roster, 'student', 'students') + ' on its roster — the '
        + 'students themselves stay in the school year, because a student belongs to the year '
        + 'rather than to one class');
    }
    if (!counts.records && !counts.assignments && !counts.roster) {
      factLine(facts, 'Nothing has been recorded in this class yet — no attendance, no '
        + 'assignments, no students.');
    }
  }

  const button = document.getElementById(DELETE_BTN_ID);
  if (button) button.textContent = 'Delete ' + cls.name;

  openModal(DELETE_MODAL_ID, opener);
}

/*
  Yes. The only line in this module that destroys anything, and it destroys exactly what the
  dialog listed: the class, its attendance records, its assignments, and the score columns
  belonging to those assignments.

  What it deliberately leaves alone:
    - STUDENTS. A student belongs to the school year and can be in two classes (WO-1.7), so
      deleting a class deletes a roster list, never a person's record.
    - CALENDAR EVENTS AND THE LOG. An event names classIds, and an EMPTY classIds means
      school-wide (docs/data-model.md) — so pruning a deleted class out of a two-class event
      eventually empties one and silently promotes it to the whole school. A dangling id matches
      no class and shows up nowhere, which is the harmless failure. The log is append-only for
      the reason docs/data-model.md gives, and rewriting history to tidy it is the opposite.
    - HALL PASSES, OPEN OR FINISHED (WO-2.30). The finished trips in `passes` stay for the LOG's
      reason above: history about a room that is gone is still true. The OPEN ones are not
      destroyed here either, and that is a decision rather than an omission — delete is offered on
      an archived row only, archiveClass() above now refuses to archive a class with anybody out of
      it, and so no sequence of taps in this app can reach this line with an open pass to destroy.
      A document that arrives already in that state (a restore, a hand edit) leaves one entry
      naming a class that no longer exists, which is the same harmless dangling id as the event
      above; what it does NOT leave is the student un-alerted, because that was already true of
      that document before anybody deleted anything. Refusing the delete instead would trap the
      teacher: an archived class is off the tab bar, so there is no screen left on which to tap
      Return, and a refusal she cannot satisfy is a class she can never delete.
*/
export function confirmDelete() {
  const doc = getDoc();
  const cls = findClass(pendingDeleteId);
  pendingDeleteId = '';
  if (!doc || !cls) { closeModal(DELETE_MODAL_ID); return; }

  const name = cls.name;
  const counts = deletionCounts(doc, cls);

  update((d) => {
    const gone = (Array.isArray(d.assignments) ? d.assignments : [])
      .filter((a) => a.classId === cls.id).map((a) => a.id);
    gone.forEach((assignmentId) => { if (d.scores) delete d.scores[assignmentId]; });
    d.assignments = (Array.isArray(d.assignments) ? d.assignments : [])
      .filter((a) => a.classId !== cls.id);
    d.attendance = (Array.isArray(d.attendance) ? d.attendance : [])
      .filter((r) => r.classId !== cls.id);
    d.classes = classesIn(d).filter((c) => c.id !== cls.id);
  });

  closeModal(DELETE_MODAL_ID);
  renamingId = '';
  renderClassList();
  refreshClassBar();
  announce('Deleted ' + name + ', with ' + plural(counts.records, 'attendance record', 'attendance records')
    + ' and ' + plural(counts.assignments, 'assignment', 'assignments') + '.');
}

/* No. Nothing has been written, so there is nothing to undo — which is the point of counting
   before the dialog rather than after it. */
export function cancelDelete() {
  pendingDeleteId = '';
  closeModal(DELETE_MODAL_ID);
  announce('Nothing was deleted.');
}

/* ────────────────────────────── terms ────────────────────────────── */

function showTermError(message) {
  const el = document.getElementById(TERM_ERROR_ID);
  if (!el) return;
  el.textContent = message || '';
  el.classList.toggle('hidden', !message);
  if (message) announce(message);
}

/* Assignments in a term, which is the one question this module asks about grade data and the one
   thing that makes removing a term destructive. There is no assignment screen yet — WO-3.x owns
   that — so this is zero for every class today, and it is written now because the term editor is
   what will still be removing terms when it is not. */
function assignmentsInTerm(doc, termId) {
  return (Array.isArray(doc.assignments) ? doc.assignments : [])
    .filter((a) => a.termId === termId).length;
}

function termRow(cls, term, index) {
  const row = document.createElement('div');
  row.className = 'term-row';

  const label = document.createElement('input');
  label.className = 'term-label-input';
  label.type = 'text';
  label.value = term.label || '';
  label.setAttribute('data-term-field', 'label');
  label.setAttribute('data-term-id', term.id);
  label.setAttribute('aria-label', 'Name of term ' + (index + 1) + ' in ' + cls.name);
  label.setAttribute('autocomplete', 'off');
  row.append(label);

  const dates = document.createElement('div');
  dates.className = 'term-dates';
  dates.append(dateField(cls, term, 'start'), dateField(cls, term, 'end'));
  row.append(dates);

  const remove = actionButton('Remove', 'data-term-remove', term.id, 'delete');
  remove.setAttribute('aria-label', 'Remove ' + (term.label || 'this term') + ' from ' + cls.name);
  row.append(remove);
  return row;
}

/* One truth for the two captions, read by the field itself and by the Clear beside it. The second
   map is the same two fields said as a NOUN, because "Clear the starts date" is not a sentence. */
const DATE_LABELS = { start: 'Starts', end: 'Ends' };
const DATE_NOUNS = { start: 'start', end: 'end' };

/* The ELEMENT, apart from the wrapper and the Clear beside it (WO-1.48). Split out because the reset
   the Clear performs replaces the input and nothing else: replacing the whole wrapper would take
   away the button that was just tapped, with the focus on it. */
function dateInput(cls, term, field) {
  const labelText = DATE_LABELS[field] || '';
  const input = document.createElement('input');
  input.className = 'term-date';
  /* A real date input, so iPadOS gives the teacher its own picker rather than a text field she
     has to type an ISO string into. Empty is allowed and stays empty — there is no min, no max,
     and nothing comparing this field to the other one. See the header comment: these dates are
     labels on a range, and the moment anything validates them into a calendar this app has the
     schedule model plans/rotating-schedule.md deleted. */
  input.type = 'date';
  input.value = typeof term[field] === 'string' ? term[field] : '';
  input.setAttribute('data-term-field', field);
  input.setAttribute('data-term-id', term.id);
  input.setAttribute('aria-label', labelText + ' — ' + (term.label || 'term') + ' in ' + cls.name);
  return input;
}

function dateField(cls, term, field) {
  const labelText = DATE_LABELS[field] || '';
  const wrap = document.createElement('div');
  wrap.className = 'term-date-field';
  /* A <div> rather than the <label> this was until WO-1.48: a <button> is a labelable element, so
     the Clear below cannot sit inside a <label> that already wraps an input without making that
     label's own "which control am I for" question ambiguous. The accessible name of this field has
     always come from its own `aria-label`, so nothing is lost. index.html makes the same swap at
     the six static date fields. */

  const caption = document.createElement('span');
  caption.className = 'term-date-label';
  caption.textContent = labelText;
  wrap.append(caption);
  wrap.setAttribute('data-date-field', '');
  wrap.append(dateInput(cls, term, field));

  /* THE CLEAR (WO-1.48). The reset below hangs off this button and off no event at all, because a
     native date input reports `''` both while a date is half typed and when it has been deliberately
     emptied. src/shell.js routes it; termDateCleared() below is the long version of why. */
  const clear = document.createElement('button');
  clear.type = 'button';
  clear.className = 'class-action-btn date-clear';
  clear.setAttribute('data-date-clear', '');
  clear.setAttribute('aria-label', 'Clear the ' + (DATE_NOUNS[field] || '') + ' date — '
    + (term.label || 'term') + ' in ' + cls.name);
  clear.textContent = 'Clear';
  wrap.append(clear);
  return wrap;
}

/*
  A TERM DATE COMMITTED EMPTY — the write, and nothing else since WO-1.47.

  Written here as well as in editTermField(), for the browser that commits a picker change without
  an `input` event first: the document is what the rebuilt field reads its value from, and a cleared
  date that never reached the store would come back holding the old one.

  THE REBUILD USED TO LIVE HERE AND NOW LIVES IN termDateCleared() BELOW, WHICH NO EVENT REACHES.
  `change` was the wrong event to throw an element away on and so is every other one: Chromium fires
  `input` AND `change` on the momentarily-empty read a date field reports while a `0` is being typed
  into the month or the day, so the rebuild landed under the caret and took the date with it
  (WO-1.47), and `focusout` only moved that hazard rather than removing it (WO-1.48). The long
  version of both halves — the iPadOS quirk the rebuild exists for, and why the answer turned out to
  be a button rather than a better event — is on that function.

  The write stays on `change`. It is about the DOCUMENT, it is idempotent, and it fires on the
  picker's own Clear, which is where the browsers that never send an `input` event need it. The
  condition is what keeps it from saving the document over an identical copy of itself and bumping
  `rev` for a term date that was already empty (docs/sync.md). It is a WRITE and not a REBUILD, and
  that is the whole of why it may read an empty value when nothing else may: storing what the field
  says is not the same as deciding what the teacher meant by it.
*/
export function termDateCommitted(input) {
  const cls = findClass(termClassId);
  const termId = input.getAttribute('data-term-id');
  const field = input.getAttribute('data-term-field');
  if (!cls || !termId) return;
  if (field !== 'start' && field !== 'end') return;
  if (input.value) return;
  const term = termsOf(cls).filter((t) => t.id === termId)[0];
  if (!term) return;

  if (term[field]) update(() => { term[field] = ''; });
}

/*
  THE CLEAR, AND THE LONG VERSION OF WHY THERE IS ONE (WO-1.48).

  THIS IS THE LONG VERSION for all ten date fields in the app — src/assignments.js, src/roster.js,
  src/days-off.js and src/events.js each point at this paragraph rather than holding a copy of it.

  ── THE QUIRK THE RESET IS FOR, which is a WebKit fact found on the hardware rather than here ──

  The date popover keeps its OWN selection, separate from the input's value. Clear a field that
  held 2026-09-04 and the calendar still has September 4th highlighted — so tapping September 4th
  again changes nothing from the picker's point of view, no `input` event fires, and the field stays
  empty. The teacher's workaround is to tap a neighbouring day and come back, which is worse than an
  annoyance: it writes a date she never wanted into the year document on the way past.

  So a cleared field is thrown away and rebuilt. A fresh element has no picker state, and the next
  tap opens a calendar with nothing selected, where every date — including the one just cleared —
  registers on the first tap.

  ── AND WHY IT HANGS OFF A BUTTON, WHICH IS THE PART TWO WORK ORDERS GOT WRONG BEFORE THIS ONE ──

  A native `<input type="date">` reports `value === ''` for TWO different states — *mid-typing, not
  yet a complete date* and *deliberately emptied* — and offers the page nothing at all to tell them
  apart. Every version of this reset that hung off an EVENT was therefore guessing.

  The first guess was `change`, on the reasoning that it "fires when a value is committed … and never
  mid-typing". The first half is true and the second is not: `0` is not a valid month or a valid day
  on its own, so Chromium blanks the segment, waits for the second digit, and fires `input` AND
  `change` on that empty read — measured 2026-09-03 in headed Edge 152. The rebuild ran on the first
  keystroke of `09/03`, replaced the element under the caret, sent the focus to `BODY`, and every
  digit after it went nowhere, leaving the assignment with no due date and saying nothing. It was
  reported from the classroom on the second day of the live term; `plans/known-bugs.md` § 1 carries
  the measurement.

  The second guess was `focusout` (WO-1.47), which cannot replace an element under a caret BY
  CONSTRUCTION — the field has been left, so there is no caret in it to take. That was a real guard
  and it was deliberately the smaller repair: it bought the days this one needed. What it could not
  buy is the case the reset exists for in the first place — clearing a date and tapping the same day
  again WITHOUT leaving the field — because the rebuild then arrives after the tap that needed it.
  The owner read that failing on hardware on 2026-09-06, on purpose, so this row had a baseline.

  THE BUTTON REMOVES THE QUESTION RATHER THAN ANSWERING IT BETTER. The teacher says which of the two
  empty states she meant by pressing Clear; focus is on the button, so there is no caret anywhere
  near the element being discarded; and the reset lands at the moment of clearing, so the next tap on
  the same day is already on a fresh element. **No code path in this app infers a clear from a value
  being empty.** Putting a rebuild back on `change`, `input` or `focusout` re-opens both defects at
  once, and `tools/wo-sweep.mjs` § 23 is the fence that says so.
*/
export function termDateCleared(input) {
  const cls = findClass(termClassId);
  const termId = input.getAttribute('data-term-id');
  const field = input.getAttribute('data-term-field');
  if (!cls || !termId) return;
  if (field !== 'start' && field !== 'end') return;
  const term = termsOf(cls).filter((t) => t.id === termId)[0];
  if (!term) return;

  /* Conditional on the STORED value only, and never on the field's — the write above's reason,
     which is not saving the document over an identical copy of itself. The rebuild below is
     unconditional: a teacher who taps Clear on a field she has already emptied by hand is a teacher
     whose picker still has the old day highlighted, which is exactly the state being discarded.

     It replaces the INPUT and not the wrapper, because the wrapper holds the Clear that was just
     tapped and the focus is on it. */
  if (term[field]) update(() => { term[field] = ''; });
  input.replaceWith(dateInput(cls, term, field));
}

function renderTermList() {
  const cls = findClass(termClassId);
  const list = document.getElementById(TERM_LIST_ID);
  const name = document.getElementById(TERM_CLASS_NAME_ID);
  if (name) name.textContent = cls ? cls.name : '';
  if (!list) return;

  list.textContent = '';
  if (!cls) return;
  const terms = termsOf(cls);
  if (!terms.length) {
    const empty = document.createElement('div');
    empty.className = 'class-empty';
    empty.textContent = 'This class has no terms yet. Start from one of the structures above, or '
      + 'add them one at a time.';
    list.append(empty);
    return;
  }
  /* Rendered in the order the document holds them, and never sorted by date. A teacher who
     writes her terms out of order sees them in the order she wrote them, which is the only order
     this app knows anything about. */
  terms.forEach((term, i) => list.append(termRow(cls, term, i)));
}

export function openTermEditor(classId, opener) {
  const id = classId || getSelectedClassId();
  if (!findClass(id)) return;
  termClassId = id;
  showTermError('');
  renderTermList();
  openModal(TERM_MODAL_ID, opener);
}

export function addTerm() {
  const cls = findClass(termClassId);
  if (!cls) return;
  const terms = termsOf(cls);
  /* Numbered by how many there are, which is a starting point and not a promise: rename it and
     nothing anywhere notices, because no code reads a number out of a label. */
  const term = newTerm('Term ' + (terms.length + 1));
  update(() => {
    if (!Array.isArray(cls.terms)) cls.terms = [];
    cls.terms.push(term);
  });
  showTermError('');
  renderTermList();
  renderClassList();
  refreshClassBar();
  announce('Added ' + term.label + ' to ' + cls.name + '.');
}

export function removeTerm(termId) {
  const doc = getDoc();
  const cls = findClass(termClassId);
  if (!doc || !cls) return;
  const term = termsOf(cls).filter((t) => t.id === termId)[0];
  if (!term) return;

  const held = assignmentsInTerm(doc, termId);
  if (held) {
    /* Refused rather than cascaded. Removing the term an assignment lives in would leave that
       assignment pointing at nothing, and a grade that quietly stops counting is the worst
       failure this app has. WO-3.x owns moving an assignment between terms; until then the
       honest answer is to say what is in the way. */
    const those = held === 1 ? 'it' : 'them';
    showTermError('“' + (term.label || 'That term') + '” still holds '
      + plural(held, 'assignment', 'assignments') + ', so it has not been removed. Move '
      + those + ' to another term, or delete ' + those + ', first.');
    return;
  }

  update(() => { cls.terms = termsOf(cls).filter((t) => t.id !== termId); });
  showTermError('');
  renderTermList();
  renderClassList();
  refreshClassBar();
  announce('Removed ' + (term.label || 'the term') + ' from ' + cls.name + '.');
}

/*
  Apply a starting structure, which REPLACES the term list. Refused if any of the terms it would
  replace holds an assignment, for the reason removeTerm() gives — a preset is a shortcut for
  setting a class up, not a way to lose a quarter of grades.
*/
export function applyPreset(presetKey) {
  const doc = getDoc();
  const cls = findClass(termClassId);
  const preset = TERM_PRESETS[presetKey];
  if (!doc || !cls || !preset) return;

  const held = termsOf(cls).reduce((n, t) => n + assignmentsInTerm(doc, t.id), 0);
  if (held) {
    showTermError('This class already holds ' + plural(held, 'assignment', 'assignments')
      + ' in its terms, so the structure has not been replaced. Rename the terms you have, or add '
      + 'and remove them one at a time.');
    return;
  }

  update(() => { cls.terms = presetTerms(presetKey); });
  showTermError('');
  renderTermList();
  renderClassList();
  refreshClassBar();
  announce(cls.name + ' now has ' + plural(termsOf(cls).length, 'term', 'terms') + '.');
}

/*
  A label or a date being typed. Called from shell.js's `input` listener, so it fires per
  keystroke and the store's debounce is what turns that into one save (src/store.js).

  The row is NOT re-rendered — replacing the input the teacher is typing into would take the
  caret with it — but the header nav is, so the tab she is naming updates as she names it.
*/
export function editTermField(input) {
  const cls = findClass(termClassId);
  const termId = input.getAttribute('data-term-id');
  const field = input.getAttribute('data-term-field');
  if (!cls || !termId || !field) return;
  const term = termsOf(cls).filter((t) => t.id === termId)[0];
  if (!term) return;
  if (field !== 'label' && field !== 'start' && field !== 'end') return;

  const value = input.value;
  update(() => { term[field] = value; });
  showTermError('');
  if (field === 'label') {
    refreshClassBar();
  }
}
