/* drop-lowest.mjs — a category can drop each student's lowest N scores (WO-3.69), per quarter (WO-3.83)
 *
 * A category may carry `dropLowest`, and the grade engine leaves each student's lowest N scored cells
 * in it out of the grade. Nothing is written to a cell: the engine decides at read time, and
 * isDropped() in src/grade-engine.js is the one asker every screen uses. The owner's six rulings of
 * 2026-10-22 are the spine of this section, and the work order's Trap is why the reader checks are
 * SETS COMPARED TO A LITERAL: "no screen works out which cell is dropped", so the grid, the grade
 * sheet, its CSV, student detail and the student CSV are each read for the cells they mark, and each
 * must name exactly the cells written down below by hand.
 *
 * THE FIXTURE, AND THE HAND ARITHMETIC. One class, Quizzes 50% (dropLowest 1, then 2) and Tests 50%,
 * six students. Columns in document order — the test first, so the quizzes end every student's score
 * sequence — with due dates as day offsets from today:
 *
 *   t1 Test     100 pts  due +20   (Tests)
 *   q1 Quiz 1    10 pts  due +11        qx Bonus     0 pts  due +8   (extra credit)
 *   q2 Quiz 2    20 pts  due +10        q5 Quiz 5   10 pts  due +18
 *   q3 Quiz 3    10 pts  due +15        qh Held quiz 10 pts due +19   (held)
 *   q4 Quiz 4    10 pts  due +15
 *   lo Loose     10 pts  due +21  — filed under no category
 *
 *            q1        q2   q3  q4  qx  q5          qh  t1  lo   (t1 is first in the document)
 *   Ada       6        10    9   8   2  missing      1  80   1
 *   Ben   Ex(1 kept)    —    7   9   —  5            2  90   —
 *   Cy        7        14    9   9   —  —            —  70   —
 *   Dee       9        18    5   5   0  —            —  85   —
 *   Eve       6         —    8   —   —  missing      —  75   —
 *   Fred      9        18    5   4   —  3 late       —  40   —
 *
 * Candidates are scored cells worth points, outside a held column: never Ben's excused quiz, his blank,
 * a missing zero, the bonus, the held quiz or the loose work. Ranked by percentage of points:
 *
 *   drop 1   Ada q2 (10/20 = 50%, below q1's 6/10 = 60%: by percentage, not by points)
 *            Ben q5 (50%; his excused 1/10 and held 2/10 are lower and are not candidates)
 *            Cy  q2 (70%, tied with q1, and due a day EARLIER — ruling 2's first tiebreak)
 *            Dee q3 (50%, tied with q4 on the same due date — the column further left; her 0 on
 *                    the zero-point bonus is not a candidate, ruling 6)
 *            Eve q1 (60%; her missing q5 is never dropped, ruling 1)
 *            Fred q5 (3/10 late = 30%)
 *   drop 2   Ada q1 q2 · Ben q3 q5 · Cy q1 q2 · Dee q3 q4 · Eve q1 only (two candidates, and the best
 *            is kept — ruling 4) · Fred q4 q5
 *
 *   Ada, weighted (Quizzes / class):   none 35/60 = 58.333…% → 69.1666…%
 *                                      drop 1  25/40 = 62.5%  → 71.25%
 *                                      drop 2  19/30 = 63.333…% → 71.6666…%
 *   Ada, points (loose work counts there, 1/10, and is never dropped — ruling 3):
 *                                      none 116/170 = 68.2352…%
 *                                      drop 1  106/150 = 70.6666…%
 *                                      drop 2  100/140 = 71.4285…%
 *   Drop 1, weighted, the grid's figures: Ada 71.25 · Ben 85.00 · Cy 76.67 · Dee 82.50 · Eve 57.50 ·
 *   Fred 56.00. No drop: 69.17 · 80.00 · 74.00 · 79.50 · 60.83 · 52.50.
 *
 * Every expected value below is a literal copied from this table, never a formula — a check that
 * worked the drop out for itself would agree with a build that got it wrong the same way.
 *
 * The section plants its own class, reloads at its head, under a coarse pointer and at its foot,
 * restores this run's own year over itself once, takes the class back out, and hands the page back
 * at 1280x900 with touch off and presentation mode where it found it.
 *
 * SINCE WO-3.83 the count is per term. After the editor check the class gains *Quarter 2*, every
 * first-term assignment cloned into it with the same scores, so the table above holds for both terms:
 * a term dropping 1 is DROP1's, a term dropping 2 is DROP2's. That block grades Q1 at 1 and Q2 at 2,
 * the legacy number across both, both keys at once and malformed ones; restores a legacy backup;
 * converts it from the editor; refuses a fraction and a negative; and adds Quarters 3 and 4 so the
 * coarse-pointer section measures a four-quarter line, landscape and portrait.
 *
 * WHAT IS NOT HERE AND IS OWED TO A HUMAN: whether the *Drop lowest* field and a dropped cell READ
 * clearly on the iPad. Computed style proves the strike and the tag are drawn and the field is 44px;
 * no emulator has eyes.
 */

import { nodeDaysFromToday } from './lib-dates.mjs';

export async function run(h) {
const { check, skip, evalJs, clickSel, send, KILL_ANIM, INSTALL_WALKER, mustBoot } = h;

console.log('\n--- a category can drop each student\'s lowest N scores (WO-3.69) ---');
if (!(await evalJs("!!(window.planbook && window.planbook.scores && window.planbook.gradeEngine"
  + " && typeof window.planbook.gradeEngine.isDropped === 'function'"
  + " && window.planbook.gradesReport && window.planbook.backup && window.planbook.detail"
  + " && window.planbook.signals && window.planbook.mergeFields && window.planbook.categories"
  + " && window.planbook.supports)"))) {
  skip('a category can drop each student\'s lowest N scores (WO-3.69)', 'window.planbook is missing '
    + 'gradeEngine.isDropped or one of the readers, so the drop cannot be read back');
  return;
}

const CLS = 'c_wo369', TERM = 'tm369', QUIZ = 'k369q', TEST = 'k369t';
const S = { ada: 'wo369-ada', ben: 'wo369-ben', cy: 'wo369-cy', dee: 'wo369-dee', eve: 'wo369-eve',
  fred: 'wo369-fred' };
const A = { q1: 'a369-q1', q2: 'a369-q2', q3: 'a369-q3', q4: 'a369-q4', qx: 'a369-qx', q5: 'a369-q5',
  qh: 'a369-qh', t1: 'a369-t1', lo: 'a369-lo' };
const T_START = nodeDaysFromToday(-30), T_END = nodeDaysFromToday(60);

/* The hand-worked answers. A key is `assignment/student`, sorted, so two sets compare as strings. */
const key = (a, s) => A[a] + '/' + S[s];
const set = (list) => JSON.stringify(list.slice().sort());
const DROP1 = set([key('q2', 'ada'), key('q5', 'ben'), key('q2', 'cy'), key('q3', 'dee'), key('q1', 'eve'),
  key('q5', 'fred')]);
const DROP2 = set([key('q1', 'ada'), key('q2', 'ada'), key('q3', 'ben'), key('q5', 'ben'), key('q1', 'cy'),
  key('q2', 'cy'), key('q3', 'dee'), key('q4', 'dee'), key('q1', 'eve'), key('q4', 'fred'), key('q5', 'fred')]);
const GRID_DROP1 = { ada: '71.25%', ben: '85.00%', cy: '76.67%', dee: '82.50%', eve: '57.50%', fred: '56.00%' };
const GRID_NONE = { ada: '69.17%', ben: '80.00%', cy: '74.00%', dee: '79.50%', eve: '60.83%', fred: '52.50%' };
const near = (x, want) => typeof x === 'number' && Math.abs(x - want) < 1e-9;

const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const flush = () => evalJs('(async function(){ await window.planbook.store.flush(); return 1; })()');

await flush();
await send('Emulation.setDeviceMetricsOverride',
  { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });
await send('Emulation.setTouchEmulationEnabled', { enabled: false });
await send('Page.reload');
await sleep(600);
await mustBoot();
await evalJs(KILL_ANIM);
await evalJs(INSTALL_WALKER);

const plant = await evalJs(`(async function(){
  var s = window.planbook.store, c = window.planbook.classes;
  var d = s.getDoc();
  if (!d) return { ok:false, why:'no year document is open' };
  var was = c.getSelectedClassId();
  var mode = window.planbook.supports.presentationMode();
  window.planbook.supports.setPresentationMode(false);
  var S = ${JSON.stringify(S)}, A = ${JSON.stringify(A)};
  s.update(function(doc){
    if (!Array.isArray(doc.classes)) doc.classes = [];
    if (!Array.isArray(doc.students)) doc.students = [];
    if (!Array.isArray(doc.assignments)) doc.assignments = [];
    if (!doc.scores) doc.scores = {};
    doc.students.push({ id:S.ada, first:'Ada', last:'Apple' }, { id:S.ben, first:'Ben', last:'Birch' },
      { id:S.cy, first:'Cy', last:'Cole' }, { id:S.dee, first:'Dee', last:'Dunn' },
      { id:S.eve, first:'Eve', last:'Ebb' }, { id:S.fred, first:'Fred', last:'Fox' });
    doc.classes.push({ id:'${CLS}', name:'WO-3.69 Drop lowest', archived:false, letterScale:null,
      roster:[S.fred, S.ada, S.eve, S.ben, S.dee, S.cy],
      terms:[{ id:'${TERM}', label:'Q1', start:'${T_START}', end:'${T_END}' }],
      categories:[{ id:'${QUIZ}', name:'Quizzes', weight:50, dropLowest:1 },
                  { id:'${TEST}', name:'Tests', weight:50 }]});
    var add = function(id, cat, name, points, due, extra){
      var a = { id:id, classId:'${CLS}', termId:'${TERM}', categoryId:cat,
        name:name, points:points, assigned:'${T_START}', due:due };
      if (extra) a.held = true;
      doc.assignments.push(a);
    };
    /* The test FIRST in the document's order, so the quizzes are the last scores in Fred's sequence and
       ruling 5's run can be read off them alone — see the signals check. */
    add(A.t1, '${TEST}', 'WO-3.69 Test', 100, '${nodeDaysFromToday(20)}');
    add(A.q1, '${QUIZ}', 'WO-3.69 Quiz 1', 10, '${nodeDaysFromToday(11)}');
    add(A.q2, '${QUIZ}', 'WO-3.69 Quiz 2', 20, '${nodeDaysFromToday(10)}');
    add(A.q3, '${QUIZ}', 'WO-3.69 Quiz 3', 10, '${nodeDaysFromToday(15)}');
    add(A.q4, '${QUIZ}', 'WO-3.69 Quiz 4', 10, '${nodeDaysFromToday(15)}');
    add(A.qx, '${QUIZ}', 'WO-3.69 Bonus', 0, '${nodeDaysFromToday(8)}');
    add(A.q5, '${QUIZ}', 'WO-3.69 Quiz 5', 10, '${nodeDaysFromToday(18)}');
    add(A.qh, '${QUIZ}', 'WO-3.69 Held quiz', 10, '${nodeDaysFromToday(19)}', true);
    add(A.lo, '', 'WO-3.69 Loose', 10, '${nodeDaysFromToday(21)}');
    doc.scores[A.q1] = {}; doc.scores[A.q1][S.ada] = { v:6 }; doc.scores[A.q1][S.ben] = { v:1, flag:'excused' };
      doc.scores[A.q1][S.cy] = { v:7 }; doc.scores[A.q1][S.dee] = { v:9 }; doc.scores[A.q1][S.eve] = { v:6 };
      doc.scores[A.q1][S.fred] = { v:9 };
    doc.scores[A.q2] = {}; doc.scores[A.q2][S.ada] = { v:10 }; doc.scores[A.q2][S.cy] = { v:14 };
      doc.scores[A.q2][S.dee] = { v:18 }; doc.scores[A.q2][S.fred] = { v:18 };
    doc.scores[A.q3] = {}; doc.scores[A.q3][S.ada] = { v:9 }; doc.scores[A.q3][S.ben] = { v:7 };
      doc.scores[A.q3][S.cy] = { v:9 }; doc.scores[A.q3][S.dee] = { v:5 }; doc.scores[A.q3][S.eve] = { v:8 };
      doc.scores[A.q3][S.fred] = { v:5 };
    doc.scores[A.q4] = {}; doc.scores[A.q4][S.ada] = { v:8 }; doc.scores[A.q4][S.ben] = { v:9 };
      doc.scores[A.q4][S.cy] = { v:9 }; doc.scores[A.q4][S.dee] = { v:5 }; doc.scores[A.q4][S.fred] = { v:4 };
    doc.scores[A.qx] = {}; doc.scores[A.qx][S.ada] = { v:2 }; doc.scores[A.qx][S.dee] = { v:0 };
    doc.scores[A.q5] = {}; doc.scores[A.q5][S.ada] = { v:null, flag:'missing' }; doc.scores[A.q5][S.ben] = { v:5 };
      doc.scores[A.q5][S.eve] = { v:null, flag:'missing' }; doc.scores[A.q5][S.fred] = { v:3, flag:'late' };
    doc.scores[A.qh] = {}; doc.scores[A.qh][S.ada] = { v:1 }; doc.scores[A.qh][S.ben] = { v:2 };
    doc.scores[A.t1] = {}; doc.scores[A.t1][S.ada] = { v:80 }; doc.scores[A.t1][S.ben] = { v:90 };
      doc.scores[A.t1][S.cy] = { v:70 }; doc.scores[A.t1][S.dee] = { v:85 }; doc.scores[A.t1][S.eve] = { v:75 };
      doc.scores[A.t1][S.fred] = { v:40 };
    doc.scores[A.lo] = {}; doc.scores[A.lo][S.ada] = { v:1 };
  });
  c.selectClass('${CLS}'); c.selectTerm('${TERM}');
  c.refreshClassBar();
  await s.flush();
  return { ok:true, was: was, mode: mode, open: c.getOpenTermId('${CLS}') }; })()`);

if (!plant || !plant.ok || plant.open !== TERM) {
  check('the WO-3.69 fixture is real: one class of six, open on its term', false, JSON.stringify(plant));
  return;
}

/* The engine over a CLONE of the live document with the class's drop and mode set — so the engine
   claims are made before anything is pressed and the live document is never touched by them. */
const engine = (drop, mode) => evalJs(`(function(){
  var p = window.planbook, g = p.gradeEngine, d = JSON.parse(JSON.stringify(p.store.getDoc()));
  var cls = d.classes.filter(function(c){ return c.id === '${CLS}'; })[0];
  var quiz = cls.categories.filter(function(k){ return k.id === '${QUIZ}'; })[0];
  if (${JSON.stringify(drop)} === null) delete quiz.dropLowest; else quiz.dropLowest = ${JSON.stringify(drop)};
  if (${JSON.stringify(mode)} === 'points') cls.gradingMode = 'points'; else delete cls.gradingMode;
  var S = ${JSON.stringify(S)}, A = ${JSON.stringify(A)};
  var ada = g.classGrade(d, cls, '${TERM}', S.ada);
  var quizCat = ada.categories.filter(function(k){ return k.id === '${QUIZ}'; })[0];
  var looseRow = ada.categories.filter(function(k){ return k.id === null; })[0] || null;
  var dropped = [];
  Object.keys(S).forEach(function(s){ Object.keys(A).forEach(function(a){
    if (g.isDropped(d, cls, '${TERM}', S[s], A[a])) dropped.push(A[a] + '/' + S[s]); }); });
  var quizzes = {};
  Object.keys(S).forEach(function(s){
    var r = g.categoryResult(d, cls, '${TERM}', '${QUIZ}', S[s]); quizzes[s] = [r.earned, r.possible]; });
  return { mode: g.gradingModeOf(cls), pct: ada.percentage, quiz: quizCat ? [quizCat.earned, quizCat.possible] : null,
    loose: looseRow ? [looseRow.earned, looseRow.possible] : null,
    dropped: JSON.stringify(dropped.sort()), quizzes: quizzes,
    open: JSON.stringify(g.openWork(d, cls, '${TERM}', S.ada)) }; })()`);

/* ── ACCEPTANCE LINE 1: the hand-worked fixture, dropLowest 1 and 2, both grading modes ── */
const none = { weighted: await engine(null, 'weighted'), points: await engine(null, 'points') };
const WANT = {
  weighted: { 1: { pct: 71.25, quiz: [25, 40] }, 2: { pct: 71.66666666666667, quiz: [19, 30] } },
  points: { 1: { pct: 70.66666666666667, quiz: [25, 40] }, 2: { pct: 71.42857142857143, quiz: [19, 30] } },
};
check('WO-3.69: with no dropLowest key the engine drops nothing and grades Ada as the hand table says — '
  + 'weighted 69.1666…% on Quizzes 35/60, points 68.2352…% — so the drop below has something to move',
  none.weighted.dropped === '[]' && none.points.dropped === '[]' && near(none.weighted.pct, 69.16666666666667)
    && near(none.points.pct, 68.23529411764706) && JSON.stringify(none.weighted.quiz) === '[35,60]',
  JSON.stringify(none));
for (const mode of ['weighted', 'points']) {
  for (const drop of [1, 2]) {
    const e = await engine(drop, mode);
    check('WO-3.69: in a ' + mode + ' class with dropLowest ' + drop + ', Ada\'s Quizzes category and class '
      + 'grade match the hand-worked fixture — Quizzes ' + WANT[mode][drop].quiz.join('/') + ', class '
      + WANT[mode][drop].pct + '%' + (mode === 'points' ? ', the loose 1/10 still counted (ruling 3)' : ''),
      e.mode === mode && near(e.pct, WANT[mode][drop].pct)
        && JSON.stringify(e.quiz) === JSON.stringify(WANT[mode][drop].quiz)
        && (mode === 'weighted' ? e.loose === null : JSON.stringify(e.loose) === '[1,10]')
        && e.open === none[mode].open,
      JSON.stringify(e));
  }
}

/* ── ACCEPTANCE LINE 3: which cells are candidates, and the rulings ── */
const d1 = await engine(1, 'weighted');
const d2 = await engine(2, 'weighted');
const d5 = await engine(5, 'weighted');
const d1p = await engine(1, 'points');
check('WO-3.69: isDropped() names exactly the hand table\'s cells at dropLowest 1 — Ada q2 by percentage '
  + 'not points, Ben q5 (his excused 1, blank and held 2 never counted toward N), Cy q2 (the earlier due '
  + 'date of a 70% tie), Dee q3 (the left column of a same-due tie, her 0 on the bonus not a candidate), Eve '
  + 'q1 (her missing zero never dropped), Fred\'s late q5 — and the same in a points class, the loose work '
  + 'never named',
  d1.dropped === DROP1 && d1p.dropped === DROP1, JSON.stringify({ weighted: d1.dropped, points: d1p.dropped,
    want: DROP1 }));
check('WO-3.69: each student\'s Quizzes fraction at dropLowest 1 is the hand table\'s — Ada 25/40, Ben 16/20, '
  + 'Cy 25/30, Dee 32/40 (the bonus 0 adds 0 to both), Eve 8/20 (the missing zero still counts), Fred 36/50',
  JSON.stringify(d1.quizzes) === JSON.stringify({ ada: [25, 40], ben: [16, 20], cy: [25, 30], dee: [32, 40],
    eve: [8, 20], fred: [36, 50] }),
  JSON.stringify(d1.quizzes));
check('WO-3.69: at dropLowest 2 the hand table\'s eleven cells are dropped, and Eve — two scored quizzes — '
  + 'keeps her best (ruling 4); at dropLowest 5 she still keeps it and her Quizzes stay 8/20, never emptied',
  d2.dropped === DROP2 && JSON.stringify(d5.quizzes.eve) === '[8,20]'
    && d5.dropped.indexOf(A.q3 + '/' + S.eve) === -1 && d5.dropped.indexOf(A.q1 + '/' + S.eve) !== -1,
  JSON.stringify({ drop2: d2.dropped, want: DROP2, eveAt5: d5.quizzes.eve }));

/* ── THE GRID ── */
async function goHome() {
  const nth = await evalJs(`(function(){
    var all = document.querySelectorAll('[data-view-home]');
    for (var i = 0; i < all.length; i++) {
      var r = all[i].getBoundingClientRect();
      if (r.width > 0 && r.height > 0) return i;
    }
    return -1; })()`);
  if (nth >= 0) { await clickSel('[data-view-home]', nth); await sleep(250); }
}
async function openGrid() {
  await goHome();
  await clickSel('#homeGrid [data-class-tab="' + CLS + '"]');
  await sleep(250);
  await clickSel('#classView [data-class-screen="scores"]');
  await sleep(300);
}
const cellSel = (a, s) => '#scoresBody [data-score-cell="' + a + '"][data-score-student="' + s + '"]';
const sk = async (k, code, vk, text) => {
  const ev = { key: k, code: code, windowsVirtualKeyCode: vk, nativeVirtualKeyCode: vk, modifiers: 0 };
  if (text) ev.text = text;
  await send('Input.dispatchKeyEvent', Object.assign({ type: text ? 'keyDown' : 'rawKeyDown' }, ev));
  await send('Input.dispatchKeyEvent', Object.assign({ type: 'keyUp' }, ev));
  await sleep(45);
};
const typeOver = async (a, s, digits) => {
  await evalJs('(function(){ var i = document.querySelector(' + JSON.stringify(cellSel(a, s))
    + '); if (!i) return 0; i.focus(); i.select(); return 1; })()');
  for (const d of digits) await sk(d, 'Digit' + d, d.charCodeAt(0), d);
};
/* Every field the grid draws as dropped, as `assignment/student`, and the grade text per student. */
const gridRead = () => evalJs(`(function(){
  var S = ${JSON.stringify(S)}, out = [], grades = {};
  document.querySelectorAll('#scoresBody [data-score-cell].dropped').forEach(function(i){
    out.push(i.getAttribute('data-score-cell') + '/' + i.getAttribute('data-score-student')); });
  Object.keys(S).forEach(function(s){
    var row = document.querySelector('#scoresBody tr[data-score-row="' + S[s] + '"]');
    grades[s] = row ? ((row.querySelector('.scores-grade-num') || {}).textContent || '') : ''; });
  var tags = document.querySelectorAll('#scoresBody .scores-dropped').length;
  return { dropped: JSON.stringify(out.sort()), grades: grades, tags: tags }; })()`);
const drawn = (a, s) => evalJs(`(function(){
  var i = document.querySelector(${JSON.stringify(cellSel(a, s))});
  if (!i) return null;
  var st = getComputedStyle(i), tag = i.parentElement ? i.parentElement.querySelector('.scores-dropped') : null;
  var tr = tag ? tag.getBoundingClientRect() : null;
  return { value: i.value, dropped: i.classList.contains('dropped'), line: st.textDecorationLine,
    thick: st.textDecorationThickness, tag: tag ? tag.textContent : '', tagShown: !!tr && tr.width > 0 && tr.height > 0
      && getComputedStyle(tag).visibility !== 'hidden', label: i.getAttribute('aria-label') || '',
    h: i.getBoundingClientRect().height }; })()`);
const struck = (x) => !!x && /line-through/.test(x.line);
const DROP_SAYS = /, dropped as one of this student’s lowest in its category and not counted/;

await openGrid();
const grid1 = await gridRead();
const adaQ2 = await drawn(A.q2, S.ada), adaQ1 = await drawn(A.q1, S.ada), fredQ5 = await drawn(A.q5, S.fred);
check('WO-3.69: the grid marks exactly the hand table\'s cells as dropped at dropLowest 1, one tag each, and '
  + 'every student\'s grade is the hand table\'s figure — Ada 71.25%, Ben 85.00%, Cy 76.67%, Dee 82.50%, '
  + 'Eve 57.50%, Fred 56.00%',
  grid1.dropped === DROP1 && grid1.tags === 6 && JSON.stringify(grid1.grades) === JSON.stringify(GRID_DROP1),
  JSON.stringify(grid1));
check('WO-3.69: a dropped cell draws its score struck through (WO-3.68\'s 2px strike, read as computed style) '
  + 'with a visible `dropped` tag and an accessible name that says so — Ada\'s 10 and Fred\'s late 3 — while '
  + 'Ada\'s counted 6 beside them is neither struck nor tagged',
  !!adaQ2 && adaQ2.value === '10' && adaQ2.dropped && struck(adaQ2) && adaQ2.thick === '2px'
    && adaQ2.tag === 'dropped' && adaQ2.tagShown && DROP_SAYS.test(adaQ2.label)
    && !!fredQ5 && fredQ5.value === '3' && struck(fredQ5) && fredQ5.tag === 'dropped' && / — late/.test(fredQ5.label)
    && DROP_SAYS.test(fredQ5.label)
    && !!adaQ1 && !adaQ1.dropped && !struck(adaQ1) && adaQ1.tag === '' && !DROP_SAYS.test(adaQ1.label),
  JSON.stringify({ adaQ2: adaQ2, fredQ5: fredQ5, adaQ1: adaQ1 }));

/* ── ACCEPTANCE LINE 2: a new, lower score takes the drop over ──
   Ada's Quiz 4 is 8/10 (80%). Typed down to 3 (30%) it is now her lowest: the drop moves onto it and
   her Quiz 2 (10/20) counts again — Quizzes 6+10+9+2 = 27 over 10+20+10+10 = 50, 54%, class 67.00%.
   Typed back to 8, the drop goes back to Quiz 2 and the grade to 71.25%. */
await typeOver(A.q4, S.ada, '3');
await sleep(150);
const over = { q4: await drawn(A.q4, S.ada), q2: await drawn(A.q2, S.ada), grid: await gridRead(),
  quiz: await evalJs(`(function(){ var p = window.planbook, d = p.store.getDoc();
    var cls = d.classes.filter(function(c){ return c.id === '${CLS}'; })[0];
    var r = p.gradeEngine.categoryResult(d, cls, '${TERM}', '${QUIZ}', '${S.ada}'); return [r.earned, r.possible]; })()`) };
check('WO-3.69: typing 3 into Ada\'s Quiz 4 (80% → 30%) moves the drop onto it as she types — Quiz 4 struck '
  + 'and tagged, Quiz 2 unstruck and counted again, Quizzes 27/50 and her grade 67.00% — with nothing written '
  + 'to either cell but the 3',
  !!over.q4 && over.q4.value === '3' && over.q4.dropped && struck(over.q4) && over.q4.tag === 'dropped'
    && !!over.q2 && !over.q2.dropped && !struck(over.q2) && over.q2.tag === ''
    && JSON.stringify(over.quiz) === '[27,50]' && over.grid.grades.ada === '67.00%',
  JSON.stringify(over));
await typeOver(A.q4, S.ada, '8');
await sleep(150);
const back = { q4: await drawn(A.q4, S.ada), q2: await drawn(A.q2, S.ada), grid: await gridRead(),
  cells: await evalJs(`(async function(){ await window.planbook.store.flush(); var sc = window.planbook.store.getDoc().scores;
    var strip = function(c){ c = JSON.parse(JSON.stringify(c)); delete c.at; delete c.was; return JSON.stringify(c); };
    return [strip(sc['${A.q2}']['${S.ada}']), strip(sc['${A.q4}']['${S.ada}'])]; })()`) };
check('WO-3.69: typed back to 8, the drop returns to Quiz 2 and the grade to 71.25% — and neither cell holds '
  + 'anything but its score: no flag, no mark, nothing that says "dropped" in the document',
  !!back.q2 && back.q2.dropped && struck(back.q2) && !!back.q4 && !back.q4.dropped && !struck(back.q4)
    && back.grid.dropped === DROP1 && back.grid.grades.ada === '71.25%'
    && JSON.stringify(back.cells) === JSON.stringify(['{"v":10}', '{"v":8}']),
  JSON.stringify(back));

/* ── ACCEPTANCE LINE 4: every reader names the same cells ── */
const sheet = await evalJs(`(function(){
  var p = window.planbook, rec = p.gradesReport.gradesRecord();
  var ids = rec.assignments.map(function(a){ return a.id; });
  var fromRecord = [], texts = {};
  rec.students.forEach(function(st){ st.cells.forEach(function(m, i){
    if (/^Dr \\(/.test(m.text)) { fromRecord.push(ids[i] + '/' + st.id); texts[ids[i] + '/' + st.id] = m.text; } }); });
  var csv = p.gradesReport.gradesCsv(rec).text.split('\\r\\n');
  var head = csv.filter(function(l){ return l.indexOf('Student,') === 0; })[0] || '';
  var byName = {}; rec.students.forEach(function(st){ byName[st.name] = st.id; });
  var fromCsv = [];
  csv.forEach(function(line){
    var m = line.match(/^"([^"]*)",(.*)$/); if (!m || !byName[m[1]]) return;
    m[2].split(',').forEach(function(cell, i){ if (/^Dr \\(/.test(cell) && ids[i]) fromCsv.push(ids[i] + '/' + byName[m[1]]); }); });
  p.gradesReport.openGrades(null);
  var printed = [];
  document.querySelectorAll('#gradesRecordModal .grades-report-mark.dropped').forEach(function(n){ printed.push(n.textContent); });
  var keyItems = Array.prototype.map.call(document.querySelectorAll('#gradesRecordModal .grades-report-key-item'),
    function(n){ return n.textContent; });
  p.closeModal('gradesRecordModal');
  return { record: JSON.stringify(fromRecord.sort()), csv: JSON.stringify(fromCsv.sort()), texts: texts,
    printed: printed.sort(), key: keyItems.filter(function(k){ return /^Dr /.test(k); }), head: head.slice(0, 40) }; })()`);
check('WO-3.69: the grade sheet and its CSV mark the hand table\'s cells and no others — `Dr (10)` for Ada\'s '
  + 'Quiz 2, `Dr (3 L)` for Fred\'s late Quiz 5 — six marks on the printed sheet, and a `Dr` entry in its key',
  sheet.record === DROP1 && sheet.csv === DROP1 && sheet.texts[key('q2', 'ada')] === 'Dr (10)'
    && sheet.texts[key('q5', 'fred')] === 'Dr (3 L)' && sheet.printed.length === 6
    && sheet.key.length === 1 && /kept and shown and not counted/.test(sheet.key[0]),
  JSON.stringify(sheet));

const detailFor = async (s) => {
  await openGrid();
  await clickSel('#scoresBody [data-student-detail="' + S[s] + '"]');
  await sleep(300);
  return evalJs(`(function(){
    var p = window.planbook, v = document.getElementById('detailView');
    var rows = Array.prototype.map.call(v.querySelectorAll('[data-detail-dropped-row]'), function(r){
      return r.getAttribute('data-detail-dropped-row') + '/${S[s]}'; });
    var scores = Array.prototype.map.call(v.querySelectorAll('[data-detail-dropped-row] .detail-dropped-score'),
      function(n){ return n.textContent; });
    var names = {}; p.store.getDoc().assignments.forEach(function(a){ if (a.classId === '${CLS}') names[a.name] = a.id; });
    var csv = p.detail.studentCsv(p.detail.detailModel()).text.split('\\r\\n');
    var fromCsv = [], lines = [];
    csv.forEach(function(line){ if (/dropped — scored/.test(line)) { lines.push(line);
      var name = line.split(',')[0]; if (names[name]) fromCsv.push(names[name] + '/${S[s]}'); } });
    return { up: !v.classList.contains('hidden'), rows: rows, scores: scores, csv: fromCsv, lines: lines }; })()`);
};
const people = {};
for (const s of Object.keys(S)) people[s] = await detailFor(s);
const detailRows = set([].concat(...Object.values(people).map((x) => x.rows)));
const detailCsv = set([].concat(...Object.values(people).map((x) => x.csv)));
check('WO-3.69: student detail lists the hand table\'s cells on each student\'s *Dropped from the grade* card '
  + 'and in the Work section of each student\'s CSV, and no others — so grid, sheet, sheet CSV, detail and '
  + 'student CSV mark the same six cells',
  Object.values(people).every((x) => x.up) && detailRows === DROP1 && detailCsv === DROP1
    && JSON.stringify(people.ada.scores) === JSON.stringify(['10 of 20'])
    && JSON.stringify(people.fred.scores) === JSON.stringify(['3 of 10, late'])
    && people.ada.lines.length === 1 && /,"dropped — scored 10 of 20, not counted"$/.test(people.ada.lines[0]),
  JSON.stringify({ rows: detailRows, csv: detailCsv, ada: people.ada, fred: people.fred }));

/* ── ACCEPTANCE LINE 5: signals and merge fields read the grade the screens show ──
   Fred: 56.00% on the grid (Quiz 5 dropped), under the default 65% line, so *grade below* fires on the
   engine's figure. His scores in the document's order are 40 (the test, first), 90, 90, 50, 40, 30 —
   the 30 is the dropped Quiz 5 — so *A run of low scores* (3 in a row under 60, the defaults) fires on
   the last three, the dropped one included (ruling 5). A rule that asked isDropped() would read 40,
   90, 90, 50, 40: a run of two, and silent. */
const said = await evalJs(`(function(){
  var p = window.planbook, d = p.store.getDoc();
  var cls = d.classes.filter(function(c){ return c.id === '${CLS}'; })[0];
  var t = p.signals.thresholdsOf(d);
  var hits = p.signals.evaluate(d, cls, '${TERM}', { studentIds: ['${S.fred}', '${S.ada}'] });
  var pick = function(rule, sid){ return hits.filter(function(x){ return x.ruleId === rule && x.studentId === sid; })[0] || null; };
  var below = pick('grade-below', '${S.fred}'), run = pick('low-score-run', '${S.fred}');
  var merge = function(sid){ return p.mergeFields.resolveText('{{grade.percent}}',
    { doc: d, classId: '${CLS}', termId: '${TERM}', studentId: sid }).text; };
  return { t: [t.gradeBelow, t.lowScoreRun, t.lowScoreBelow],
    below: below ? p.scores.formatPercent(below.numbers.percentage) : null,
    run: run ? { run: run.numbers.run, scores: run.numbers.scores.map(function(x){ return Math.round(x); }) } : null,
    mergeFred: merge('${S.fred}'), mergeAda: merge('${S.ada}') }; })()`);
const gridNow = (await openGrid(), await gridRead());
check('WO-3.69: signals and merge fields read the grade the screen shows — *grade below* fires for Fred on '
  + '56.00% and `{{grade.percent}}` resolves to the grid\'s own figures, Fred 56.00% and Ada 71.25%',
  JSON.stringify(said.t) === '[65,3,60]' && said.below === '56.00%' && said.below === gridNow.grades.fred
    && said.mergeFred === gridNow.grades.fred && said.mergeAda === gridNow.grades.ada
    && said.mergeAda === '71.25%',
  JSON.stringify({ said: said, grid: gridNow.grades }));
check('WO-3.69, ruling 5: *A run of low scores* still counts Fred\'s dropped Quiz 5 — the run is 3, '
  + '50, 40 and 30, the 30 being the score the grade leaves out',
  !!said.run && said.run.run === 3 && JSON.stringify(said.run.scores) === '[50,40,30]',
  JSON.stringify(said.run));

/* ── THE EDITOR'S FIELD ── blank and 0 delete the key, a whole number writes it, anything else writes
   nothing and says why; and it stays live in a points class, where the weights grey out.
   SINCE WO-3.83 the field is one per term and writes the term's count into `dropLowestByTerm`, so on
   this one-term class the first whole number converts the legacy `dropLowest: 1` into a map holding
   only this term, and blank or 0 then empties the map and deletes it — leaving neither key. `cat()`
   reads both keys, so a build that left `dropLowest` behind beside the map cannot pass. */
const cat = () => evalJs(`(async function(){ await window.planbook.store.flush();
  var cls = window.planbook.store.getDoc().classes.filter(function(c){ return c.id === '${CLS}'; })[0];
  var q = cls.categories.filter(function(k){ return k.id === '${QUIZ}'; })[0];
  return JSON.stringify({ has: Object.prototype.hasOwnProperty.call(q, 'dropLowest'), n: q.dropLowest === undefined ? null : q.dropLowest,
    map: Object.prototype.hasOwnProperty.call(q, 'dropLowestByTerm') ? q.dropLowestByTerm : null }); })()`);
const typeDrop = (value) => evalJs(`(function(){
  var f = document.querySelector('#categoryList .category-drop[data-category-id="${QUIZ}"]');
  if (!f) return 0; f.value = ${JSON.stringify(value)}; f.dispatchEvent(new Event('input', { bubbles:true })); return 1; })()`);
/* Opened as src/shell.js's `data-category-manage` hook opens it: the editor, then the class's mode
   painted over it. */
const openEditor = () => evalJs(`(function(){ var p = window.planbook;
  p.categories.openCategoryEditor('${CLS}', null); p.gradingMode.paintEditor('${CLS}', '${TERM}'); return 1; })()`);
await openEditor();
await sleep(200);
const field0 = await evalJs(`(function(){
  var f = document.querySelector('#categoryList .category-drop[data-category-id="${QUIZ}"]');
  var g = document.querySelector('#categoryList .category-drop[data-category-id="${TEST}"]');
  return { quiz: f ? f.value : null, test: g ? g.value : null, placeholder: f ? f.placeholder : null,
    label: f ? f.getAttribute('aria-label') : '' }; })()`);
await typeDrop('2'); await sleep(120);
const at2 = { doc: await cat(), grid: await gridRead() };
await typeDrop(''); await sleep(120);
const atBlank = await cat();
await typeDrop('2'); await sleep(80);
await typeDrop('0'); await sleep(120);
const atZero = await cat();
await typeDrop('2'); await sleep(80);
await typeDrop('1.5'); await sleep(120);
const atHalf = { doc: await cat(), error: await evalJs("(document.getElementById('categoryError') || {}).textContent || ''") };
await typeDrop('1'); await sleep(120);
const at1 = await cat();
check('WO-3.69: the categories editor\'s *Drop lowest* field shows 1 on Quizzes and blank on Tests; typing 2 '
  + 'writes 2 and the grid behind it moves to the dropLowest-2 cells; blank and 0 DELETE the key; 1.5 writes '
  + 'nothing and says why; 1 writes 1 — since WO-3.83 as this term\'s key in `dropLowestByTerm`, the legacy '
  + '`dropLowest` gone from the first write, and blank or 0 deleting the emptied map too',
  field0.quiz === '1' && field0.test === '' && field0.placeholder === '0' && /lowest scores in Quizzes/.test(field0.label)
    && at2.doc === '{"has":false,"n":null,"map":{"' + TERM + '":2}}' && at2.grid.dropped === DROP2
    && atBlank === '{"has":false,"n":null,"map":null}' && atZero === '{"has":false,"n":null,"map":null}'
    && atHalf.doc === '{"has":false,"n":null,"map":{"' + TERM + '":2}}' && /whole number/.test(atHalf.error)
    && at1 === '{"has":false,"n":null,"map":{"' + TERM + '":1}}',
  JSON.stringify({ field0: field0, at2: at2, atBlank: atBlank, atZero: atZero, atHalf: atHalf, at1: at1 }));
await evalJs(`(async function(){ var p = window.planbook, s = p.store;
  p.closeModal('categoriesModal');
  s.update(function(doc){ doc.classes.forEach(function(c){ if (c.id === '${CLS}') c.gradingMode = 'points'; }); });
  await s.flush(); return 1; })()`);
await openEditor();
await sleep(200);
const pointsField = await evalJs(`(function(){
  var f = document.querySelector('#categoryList .category-drop[data-category-id="${QUIZ}"]');
  var w = document.querySelector('#categoryList .category-weight[data-category-id="${QUIZ}"]');
  return { drop: f ? f.disabled : null, weight: w ? w.disabled : null, value: f ? f.value : null }; })()`);
await evalJs(`(async function(){ var p = window.planbook, s = p.store;
  p.closeModal('categoriesModal');
  s.update(function(doc){ doc.classes.forEach(function(c){ if (c.id === '${CLS}') delete c.gradingMode; }); });
  await s.flush(); return 1; })()`);
check('WO-3.69, ruling 3: in a class graded on total points the *Drop lowest* field stays live while the '
  + 'weights grey out', pointsField.drop === false && pointsField.weight === true && pointsField.value === '1',
  JSON.stringify(pointsField));

/* ══ WO-3.83 — DROP LOWEST IS SET PER QUARTER ══
   The same class gains a second term, *Quarter 2* — which the editor shortens to "Q2" while the first
   term's label is already "Q1" — and every assignment of the first term is cloned into it with the same
   scores, ids `a369-2…` so the fixture's own clean-up takes them out. So the hand table above is the
   hand table for BOTH terms: wherever a term drops 1 its cells and figures are DROP1's, and wherever it
   drops 2 they are DROP2's. The Quizzes fractions at drop 2, worked from the same table (Ben keeps q4,
   Cy q3 and q4, Dee q1 and q2, Eve her best as at drop 1, Fred q1 q2 q3):
     Ada 19/30 · Ben 9/10 · Cy 18/20 · Dee 27/30 · Eve 8/20 · Fred 32/40
   Quizzes goes back to the legacy `dropLowest: 1` first — the editor check above left it a map. */
const TERM2 = 'tm383';
const A2 = {};
Object.keys(A).forEach((k) => { A2[k] = 'a369-2' + k; });
const QUIZ_AT1 = { ada: [25, 40], ben: [16, 20], cy: [25, 30], dee: [32, 40], eve: [8, 20], fred: [36, 50] };
const QUIZ_AT2 = { ada: [19, 30], ben: [9, 10], cy: [18, 20], dee: [27, 30], eve: [8, 20], fred: [32, 40] };
const plant383 = await evalJs(`(async function(){
  var s = window.planbook.store, A = ${JSON.stringify(A)}, A2 = ${JSON.stringify(A2)};
  s.update(function(doc){
    var cls = doc.classes.filter(function(c){ return c.id === '${CLS}'; })[0];
    cls.terms.push({ id:'${TERM2}', label:'Quarter 2', start:'${nodeDaysFromToday(61)}', end:'${nodeDaysFromToday(150)}' });
    var quiz = cls.categories.filter(function(k){ return k.id === '${QUIZ}'; })[0];
    delete quiz.dropLowestByTerm; quiz.dropLowest = 1;
    Object.keys(A).forEach(function(k){
      var a = doc.assignments.filter(function(x){ return x.id === A[k]; })[0];
      var b = JSON.parse(JSON.stringify(a)); b.id = A2[k]; b.termId = '${TERM2}';
      doc.assignments.push(b);
      if (doc.scores[A[k]]) doc.scores[A2[k]] = JSON.parse(JSON.stringify(doc.scores[A[k]]));
    });
  });
  await s.flush();
  var cls = s.getDoc().classes.filter(function(c){ return c.id === '${CLS}'; })[0];
  return { terms: cls.terms.length, work: s.getDoc().assignments.filter(function(a){ return a.termId === '${TERM2}'; }).length }; })()`);

/* The engine over a CLONE of the live document with Quizzes' two drop keys set as given (null deletes
   one; `asIs` leaves both exactly as the live document holds them) — both terms read, every dropped
   cell named by its first-term id so DROP1 and DROP2 compare. */
const engine383 = (legacy, map, asIs) => evalJs(`(function(){
  var p = window.planbook, g = p.gradeEngine, d = JSON.parse(JSON.stringify(p.store.getDoc()));
  var cls = d.classes.filter(function(c){ return c.id === '${CLS}'; })[0];
  var quiz = cls.categories.filter(function(k){ return k.id === '${QUIZ}'; })[0];
  if (!${asIs ? 'true' : 'false'}) { delete quiz.dropLowest; delete quiz.dropLowestByTerm; }
  if (${JSON.stringify(legacy)} !== null) quiz.dropLowest = ${JSON.stringify(legacy)};
  if (${JSON.stringify(map)} !== null) quiz.dropLowestByTerm = ${JSON.stringify(map)};
  var S = ${JSON.stringify(S)}, A = ${JSON.stringify(A)}, A2 = ${JSON.stringify(A2)}, out = {};
  ['${TERM}', '${TERM2}'].forEach(function(t){
    var ids = t === '${TERM}' ? A : A2, dropped = [], quizzes = {};
    Object.keys(S).forEach(function(s){ Object.keys(ids).forEach(function(a){
      if (g.isDropped(d, cls, t, S[s], ids[a])) dropped.push(A[a] + '/' + S[s]); });
      var r = g.categoryResult(d, cls, t, '${QUIZ}', S[s]); quizzes[s] = [r.earned, r.possible]; });
    out[t] = { pct: g.classGrade(d, cls, t, S.ada).percentage, dropped: JSON.stringify(dropped.sort()),
      quizzes: JSON.stringify(quizzes) };
  });
  return out; })()`);
const termIs = (r, dropped, quizzes, pct) => !!r && r.dropped === dropped && r.quizzes === JSON.stringify(quizzes)
  && near(r.pct, pct);

const perTerm = await engine383(null, { [TERM]: 1, [TERM2]: 2 });
check('WO-3.83: a category whose quarters carry different counts drops each quarter\'s own lowest N — with '
  + 'Q1 at 1 and Q2 at 2, isDropped() names the hand table\'s six cells in Q1 and its eleven in Q2, each '
  + 'student\'s Quizzes fraction leaves out one score in Q1 and two in Q2, and Ada\'s grade is 71.25% in Q1 '
  + 'and 71.6666…% in Q2',
  plant383.terms === 2 && plant383.work === Object.keys(A).length
    && termIs(perTerm[TERM], DROP1, QUIZ_AT1, 71.25) && termIs(perTerm[TERM2], DROP2, QUIZ_AT2, 71.66666666666667),
  JSON.stringify({ plant: plant383, q1: perTerm[TERM], q2: perTerm[TERM2] }));

const legacy383 = await engine383(1, null);
check('WO-3.83: a category on the legacy `dropLowest: 1` and no map drops one in EVERY term — the hand '
  + 'table\'s six cells and Ada at 71.25% in Q1 and in Q2 alike, as an earlier build graded it',
  termIs(legacy383[TERM], DROP1, QUIZ_AT1, 71.25) && termIs(legacy383[TERM2], DROP1, QUIZ_AT1, 71.25),
  JSON.stringify(legacy383));

const both383 = await engine383(1, { [TERM2]: 2, tm_gone: 3 });
const bad383 = await engine383(2, { [TERM]: 1.5, [TERM2]: '2' });
const notMap383 = await engine383(1, [2, 2]);
check('WO-3.83: where a category carries both keys the map governs — legacy 1 beside a map naming only Q2 '
  + 'at 2 drops nothing in Q1 (Ada 69.1666…%) and two in Q2, an orphan key is read by nothing; a 1.5 or a '
  + '\'2\' under a term drops nothing there (WO-3.71\'s rule per key, the legacy 2 beside them ignored); and a '
  + 'map that is not an object is no map, so the legacy 1 applies to both terms',
  !!both383[TERM] && both383[TERM].dropped === '[]' && near(both383[TERM].pct, 69.16666666666667)
    && termIs(both383[TERM2], DROP2, QUIZ_AT2, 71.66666666666667)
    && !!bad383[TERM] && bad383[TERM].dropped === '[]' && bad383[TERM2].dropped === '[]'
    && termIs(notMap383[TERM], DROP1, QUIZ_AT1, 71.25) && termIs(notMap383[TERM2], DROP1, QUIZ_AT1, 71.25),
  JSON.stringify({ both: both383, malformed: bad383, notMap: notMap383 }));

/* ── A document an earlier build wrote: legacy `dropLowest: 1`, two terms, through a backup ──
   The live year as it stands IS that document — the shape an earlier build writes, at the same
   SCHEMA_VERSION — so it is written by the backup module, restored through the real confirm, and read
   back: nothing migrated on load, both terms grade as before, and the editor shows 1 in both fields. */
const legacyFile = await evalJs(`(async function(){
  var b = window.planbook.backup, built = await b.buildBackup();
  return { text: built.text, legacy: /"dropLowest": ?1(?![0-9])/.test(built.text), map: built.text.indexOf('dropLowestByTerm') !== -1 }; })()`);
await evalJs(`(async function(){
  await window.planbook.backup.restoreFromText(${JSON.stringify(legacyFile.text)}, 'Planbook wo383.json'); return 1; })()`);
await clickSel('[data-backup-confirm]');
await sleep(600);
await evalJs(`(function(){ var c = window.planbook.classes; c.selectClass('${CLS}'); c.selectTerm('${TERM}');
  c.refreshClassBar(); return 1; })()`);
const afterRestore = await cat();
const restoredGrades = await engine383(null, null, true);
const liveGrades = await evalJs(`(function(){
  var p = window.planbook, g = p.gradeEngine, d = p.store.getDoc();
  var cls = d.classes.filter(function(c){ return c.id === '${CLS}'; })[0];
  return [g.classGrade(d, cls, '${TERM}', '${S.ada}').percentage, g.classGrade(d, cls, '${TERM2}', '${S.ada}').percentage]; })()`);
const fieldsRead = () => evalJs(`(function(){
  var out = {};
  document.querySelectorAll('#categoryList .category-drop').forEach(function(f){
    var pair = f.closest('.category-drop-term'), name = pair ? pair.querySelector('.category-drop-term-name') : null;
    out[f.getAttribute('data-category-id') + '@' + f.getAttribute('data-term-id')] = { value: f.value,
      name: name ? name.textContent : null, label: f.getAttribute('aria-label') || '',
      field: f.getAttribute('data-category-field'), mode: f.getAttribute('inputmode'), type: f.type };
  });
  return out; })()`);
await openEditor();
await sleep(200);
const fields383 = await fieldsRead();
const fq1 = fields383[QUIZ + '@' + TERM], fq2 = fields383[QUIZ + '@' + TERM2];
const ft1 = fields383[TEST + '@' + TERM], ft2 = fields383[TEST + '@' + TERM2];
check('WO-3.83: a backup holding the legacy `dropLowest: 1` and no map restores through the real confirm with '
  + 'the key exactly as it was — nothing migrated on load — grades Ada 71.25% in both terms, and the editor '
  + 'shows 1 in Quizzes\' Q1 and Q2 fields and blank in both of Tests\'',
  legacyFile.legacy && !legacyFile.map && afterRestore === '{"has":true,"n":1,"map":null}'
    && near(liveGrades[0], 71.25) && near(liveGrades[1], 71.25)
    && termIs(restoredGrades[TERM], DROP1, QUIZ_AT1, 71.25) && termIs(restoredGrades[TERM2], DROP1, QUIZ_AT1, 71.25)
    && Object.keys(fields383).length === 4 && !!fq1 && fq1.value === '1' && !!fq2 && fq2.value === '1'
    && !!ft1 && ft1.value === '' && !!ft2 && ft2.value === '',
  JSON.stringify({ file: { legacy: legacyFile.legacy, map: legacyFile.map }, afterRestore: afterRestore,
    liveGrades: liveGrades, fields: fields383 }));
check('WO-3.83: each term\'s field is labelled with the term\'s short name — "Q1" as typed, "Quarter 2" '
  + 'shortened to "Q2" — carries data-category-field="dropLowest" and its data-term-id, takes the numeric '
  + 'keypad, and its accessible name says the category, the term in full and the class',
  !!fq1 && fq1.name === 'Q1' && !!fq2 && fq2.name === 'Q2' && fq2.field === 'dropLowest'
    && fq2.mode === 'numeric' && fq2.type === 'number'
    && /lowest scores in Quizzes /.test(fq2.label) && / in Quarter 2 of WO-3\.69 Drop lowest /.test(fq2.label)
    && / in Q1 of WO-3\.69 Drop lowest /.test(fq1.label) && /lowest scores in Tests /.test(ft2.label),
  JSON.stringify({ q1: fq1, q2: fq2, t2: ft2 }));

/* ── THE CONVERSION ── typed into one term's field on the legacy category. */
const field383 = (catId, termId) => '#categoryList .category-drop[data-category-id="' + catId + '"][data-term-id="' + termId + '"]';
const typeTerm = (catId, termId, value) => evalJs(`(function(){
  var f = document.querySelector(${JSON.stringify(field383(catId, termId))});
  if (!f) return null; f.value = ${JSON.stringify(value)}; f.dispatchEvent(new Event('input', { bubbles:true }));
  var cls = window.planbook.store.getDoc().classes.filter(function(c){ return c.id === '${CLS}'; })[0];
  var q = cls.categories.filter(function(k){ return k.id === '${catId}'; })[0];
  return JSON.stringify({ has: Object.prototype.hasOwnProperty.call(q, 'dropLowest'), n: q.dropLowest === undefined ? null : q.dropLowest,
    map: Object.prototype.hasOwnProperty.call(q, 'dropLowestByTerm') ? q.dropLowestByTerm : null }); })()`);
const revNow = () => evalJs('(async function(){ await window.planbook.store.flush(); return window.planbook.store.getDoc().rev; })()');
const adaBoth = () => evalJs(`(function(){
  var p = window.planbook, g = p.gradeEngine, d = p.store.getDoc();
  var cls = d.classes.filter(function(c){ return c.id === '${CLS}'; })[0];
  return [g.classGrade(d, cls, '${TERM}', '${S.ada}').percentage, g.classGrade(d, cls, '${TERM2}', '${S.ada}').percentage]; })()`);

const revSame0 = await revNow();
const same = await typeTerm(QUIZ, TERM2, '1');
const revSame1 = await revNow();
const conv = { rev0: await revNow(), before: await adaBoth() };
conv.sync = await typeTerm(QUIZ, TERM2, '2');
conv.rev1 = await revNow();
conv.doc = await cat();
conv.after = await adaBoth();
conv.tests = await evalJs(`(function(){ var cls = window.planbook.store.getDoc().classes.filter(function(c){ return c.id === '${CLS}'; })[0];
  var t = cls.categories.filter(function(k){ return k.id === '${TEST}'; })[0]; return Object.keys(t).sort().join(','); })()`);
const q1q2 = JSON.stringify({ [TERM]: 1, [TERM2]: 2 });
check('WO-3.83: typing 2 into Quizzes\' Q2 field on the legacy category converts it in a single save — already '
  + 'whole when the input event returns, rev up by exactly one after the flush — writing Q1 at 1 and Q2 at 2 and '
  + 'removing `dropLowest`; Ada\'s Q1 grade stays 71.25% and her Q2 moves to 71.6666…%, and Tests is untouched. '
  + 'Typing the 1 it already showed wrote nothing at all, converting nothing',
  same === '{"has":true,"n":1,"map":null}' && revSame1 === revSame0
    && conv.sync === '{"has":false,"n":null,"map":' + q1q2 + '}' && conv.doc === conv.sync
    && conv.rev1 === conv.rev0 + 1
    && near(conv.before[0], 71.25) && near(conv.before[1], 71.25)
    && near(conv.after[0], 71.25) && near(conv.after[1], 71.66666666666667)
    && conv.tests === 'id,name,weight',
  JSON.stringify({ same: same, revSame: [revSame0, revSame1], conv: conv }));

await typeTerm(QUIZ, TERM2, ''); await sleep(60);
const clearQ2 = await cat();
await typeTerm(QUIZ, TERM, '0'); await sleep(60);
const clearQ1 = await cat();
const gradesClear = await adaBoth();
check('WO-3.83: blank in Q2 removes Q2\'s key and leaves Q1\'s, and 0 in Q1 then removes the last key and the '
  + 'map with it — no 0 written, no `dropLowest` put back — and both terms grade with nothing dropped, Ada at '
  + '69.1666…%',
  clearQ2 === '{"has":false,"n":null,"map":{"' + TERM + '":1}}' && clearQ1 === '{"has":false,"n":null,"map":null}'
    && near(gradesClear[0], 69.16666666666667) && near(gradesClear[1], 69.16666666666667),
  JSON.stringify({ clearQ2: clearQ2, clearQ1: clearQ1, grades: gradesClear }));

/* ── THE REFUSAL ── a fraction and a negative in a term's field. */
await typeTerm(QUIZ, TERM2, '2'); await sleep(60);
const before383 = await cat();
const errorNow = () => evalJs(`(function(){ var e = document.getElementById('categoryError');
  return e ? { text: e.textContent, shown: !e.classList.contains('hidden') } : null; })()`);
await typeTerm(QUIZ, TERM2, '1.5'); await sleep(60);
const half383 = { doc: await cat(), error: await errorNow() };
await typeTerm(QUIZ, TERM2, '2'); await sleep(60);
const cleared383 = await errorNow();
await typeTerm(QUIZ, TERM2, '-1'); await sleep(60);
const neg383 = { doc: await cat(), error: await errorNow() };
check('WO-3.83: 1.5 or -1 in Quizzes\' Q2 field writes nothing — the map still Q2 at 2 — and the panel\'s error '
  + 'line says a whole number is wanted, naming the category and the term: "in Quizzes in Q2"; a whole number '
  + 'typed between them clears the line',
  before383 === '{"has":false,"n":null,"map":{"' + TERM2 + '":2}}'
    && half383.doc === before383 && neg383.doc === before383
    && !!half383.error && half383.error.shown && /whole number/.test(half383.error.text)
    && /in Quizzes in Q2, 2 the lowest two/.test(half383.error.text)
    && !!neg383.error && neg383.error.shown && /in Quizzes in Q2/.test(neg383.error.text)
    && !!cleared383 && !cleared383.shown,
  JSON.stringify({ before: before383, half: half383, cleared: cleared383, neg: neg383 }));

/* Two more quarters for the coarse-pointer section below, so it measures a four-quarter line — and
   Quizzes back on the legacy `dropLowest: 1`, because that section's WO-3.69 check reads Ada's Quiz 2
   in the first term as dropped, and the refusal above left the first term with no key. */
await evalJs(`(async function(){ var p = window.planbook, s = p.store;
  p.closeModal('categoriesModal');
  s.update(function(doc){ var cls = doc.classes.filter(function(c){ return c.id === '${CLS}'; })[0];
    cls.terms.push({ id:'tm383c', label:'Quarter 3', start:'${nodeDaysFromToday(151)}', end:'${nodeDaysFromToday(240)}' },
      { id:'tm383d', label:'Quarter 4', start:'${nodeDaysFromToday(241)}', end:'${nodeDaysFromToday(330)}' });
    var quiz = cls.categories.filter(function(k){ return k.id === '${QUIZ}'; })[0];
    delete quiz.dropLowestByTerm; quiz.dropLowest = 1; });
  await s.flush(); return 1; })()`);

/* ── THE COARSE POINTER ── the field at 44px, and the dropped cell still struck and tagged. ── */
await flush();
await send('Emulation.setDeviceMetricsOverride', { width: 1024, height: 768, deviceScaleFactor: 2, mobile: true });
await send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
await send('Page.reload');
await sleep(600);
await mustBoot();
await evalJs(KILL_ANIM);
await evalJs(INSTALL_WALKER);
await evalJs(`(function(){ var c = window.planbook.classes; c.selectClass('${CLS}'); c.selectTerm('${TERM}');
  c.refreshClassBar(); return 1; })()`);
await openGrid();
const coarse = await evalJs("window.matchMedia('(pointer: coarse)').matches");
const bigCell = await drawn(A.q2, S.ada);
await openEditor();
await sleep(200);
const bigField = await evalJs(`(function(){
  var f = document.querySelector('#categoryList .category-drop[data-category-id="${QUIZ}"]');
  var r = f ? f.getBoundingClientRect() : null; return r ? { h: r.height, w: r.width } : null; })()`);
/* WO-3.83: the whole per-term line, measured rather than one field of it — every field of every row,
   each pair's short name on the same line as its field, the line under the row's first line, and
   nothing past the row's right edge. Read here at 1024 landscape and again below at 768 portrait. */
const LINE_READ = `(function(){
  var rows = document.querySelectorAll('#categoryList .category-row'), out = { rows: 0, fields: [], bad: [] };
  rows.forEach(function(row){
    var line = row.querySelector('.category-drop-terms'), name = row.querySelector('.category-name-input');
    if (!line || !name) { out.bad.push('a row with no drop line'); return; }
    out.rows += 1;
    var rr = row.getBoundingClientRect(), lr = line.getBoundingClientRect(), nr = name.getBoundingClientRect();
    if (lr.top < nr.bottom) out.bad.push('line not under the name: ' + lr.top + ' < ' + nr.bottom);
    var tops = {};
    line.querySelectorAll('.category-drop-term').forEach(function(pair){
      var f = pair.querySelector('.category-drop'), t = pair.querySelector('.category-drop-term-name');
      var fr = f.getBoundingClientRect(), tr = t.getBoundingClientRect(), mid = (tr.top + tr.bottom) / 2;
      out.fields.push({ h: fr.height, w: fr.width });
      tops[Math.round(fr.top)] = 1;
      if (mid < fr.top || mid > fr.bottom) out.bad.push(t.textContent + ' wrapped away from its field');
      if (fr.right > rr.right + 0.5) out.bad.push(t.textContent + ' past the row edge: ' + fr.right + ' > ' + rr.right);
    });
    out.lines = Math.max(out.lines || 0, Object.keys(tops).length);
  });
  return out; })()`;
const landscape383 = await evalJs(LINE_READ);
await evalJs("(function(){ window.planbook.closeModal('categoriesModal'); return 1; })()");
await send('Emulation.setDeviceMetricsOverride', { width: 768, height: 1024, deviceScaleFactor: 2, mobile: true });
await sleep(200);
await openEditor();
await sleep(200);
const portrait383 = await evalJs(LINE_READ);
await evalJs("(function(){ window.planbook.closeModal('categoriesModal'); return 1; })()");
const thumbs = (m) => !!m && m.rows === 2 && m.fields.length === 8 && m.bad.length === 0
  && m.fields.every((x) => x.h >= 44 && x.w >= 44);
if (!coarse) {
  check('WO-3.83: the per-term drop line under a coarse pointer', false,
    'the emulated pointer is not coarse, so nothing below it was measured (tools/README.md trap 3)');
} else {
  check('WO-3.83: under an emulated coarse pointer a four-quarter class\'s drop line holds all eight fields of its '
    + 'two categories at 44px or more, sits under each row\'s first line, keeps every short name on its field\'s '
    + 'line and runs past no row\'s edge — at 1024 landscape and at 768 portrait. Whether it READS cleanly on the '
    + 'iPad is TESTING.md\'s 👤 line',
    thumbs(landscape383) && thumbs(portrait383),
    JSON.stringify({ landscape: landscape383, portrait: portrait383 }));
}
if (!coarse) {
  check('WO-3.69: the drop field and the dropped cell under a coarse pointer', false,
    'the emulated pointer is not coarse, so nothing below it was measured (tools/README.md trap 3)');
} else {
  check('WO-3.69: under an emulated coarse pointer the *Drop lowest* field is at least 44px tall and wide, '
    + 'and Ada\'s dropped Quiz 2 in its 44px cell is still struck through and tagged',
    !!bigField && bigField.h >= 44 && bigField.w >= 44 && !!bigCell && bigCell.h >= 44 && struck(bigCell)
      && bigCell.tag === 'dropped' && bigCell.tagShown,
    JSON.stringify({ field: bigField, cell: bigCell }));
}
await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });
await send('Emulation.setTouchEmulationEnabled', { enabled: false });
await send('Page.reload');
await sleep(600);
await mustBoot();
await evalJs(KILL_ANIM);
await evalJs(INSTALL_WALKER);

/* ── ACCEPTANCE LINE 6: a backup with no dropLowest key anywhere ──
   The key comes off the class, this run's own year is written by the backup module, and the file is
   searched for the word: it must not be there at all. It parses, restores through the real confirm,
   and the grid grades every student exactly as the hand table's no-drop column, with nothing marked. */
await evalJs(`(async function(){ var s = window.planbook.store;
  s.update(function(doc){ doc.classes.forEach(function(c){ if (c.id === '${CLS}') (c.categories || []).forEach(function(k){ delete k.dropLowest; delete k.dropLowestByTerm; }); }); });
  await s.flush(); return 1; })()`);
const file = await evalJs(`(async function(){
  var b = window.planbook.backup, built = await b.buildBackup();
  var parsed = b.parseBackup(built.text, 'wo369.json');
  return { text: built.text, has: built.text.indexOf('dropLowest') !== -1, parsed: !!(parsed && parsed.doc),
    fresh: JSON.stringify(window.planbook.store.newYearDocument ? window.planbook.store.newYearDocument('2099-2100') : {}).indexOf('dropLowest') !== -1 }; })()`);
await evalJs(`(async function(){
  await window.planbook.backup.restoreFromText(${JSON.stringify(file.text)}, 'Planbook wo369.json'); return 1; })()`);
await clickSel('[data-backup-confirm]');
await sleep(600);
await evalJs(`(function(){ var c = window.planbook.classes; c.selectClass('${CLS}'); c.selectTerm('${TERM}');
  c.refreshClassBar(); return 1; })()`);
await openGrid();
const restored = await gridRead();
check('WO-3.69: a backup with no dropLowest key anywhere — the word is nowhere in the file — parses, restores '
  + 'through the real confirm, and grades every student as before: the hand table\'s no-drop figures, 69.17% '
  + 'to 52.50%, with no cell marked dropped',
  !file.has && file.parsed && !file.fresh && restored.dropped === '[]' && restored.tags === 0
    && JSON.stringify(restored.grades) === JSON.stringify(GRID_NONE),
  JSON.stringify({ inFile: file.has, parsed: file.parsed, freshHasKey: file.fresh, grid: restored }));

/* ── THE FIXTURE COMES BACK OUT ── */
await evalJs(`(async function(){
  var s = window.planbook.store, c = window.planbook.classes;
  s.update(function(doc){
    doc.classes = doc.classes.filter(function(x){ return x.id !== '${CLS}'; });
    doc.students = doc.students.filter(function(x){ return String(x.id).indexOf('wo369-') !== 0; });
    doc.assignments = doc.assignments.filter(function(a){ return a.classId !== '${CLS}'; });
    Object.keys(doc.scores || {}).forEach(function(k){ if (String(k).indexOf('a369-') === 0) delete doc.scores[k]; });
  });
  window.planbook.supports.setPresentationMode(${plant.mode ? 'true' : 'false'});
  var was = ${JSON.stringify(plant.was || '')};
  if (was) c.selectClass(was);
  c.refreshClassBar();
  await s.flush();
  return 1; })()`);
const gone = await evalJs(`(function(){ var d = window.planbook.store.getDoc();
  return { classes: d.classes.filter(function(x){ return x.id === '${CLS}'; }).length,
    work: d.assignments.filter(function(a){ return a.classId === '${CLS}'; }).length,
    scores: Object.keys(d.scores || {}).filter(function(k){ return String(k).indexOf('a369-') === 0; }).length,
    mode: window.planbook.supports.presentationMode() }; })()`);
check('the WO-3.69 fixture came back off the document, and presentation mode was left as it was found',
  gone.classes === 0 && gone.work === 0 && gone.scores === 0 && gone.mode === !!plant.mode,
  JSON.stringify(gone));
await send('Page.reload');
await sleep(600);
await mustBoot();
await evalJs(KILL_ANIM);
await evalJs(INSTALL_WALKER);
}
