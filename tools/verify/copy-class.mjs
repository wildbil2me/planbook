/* copy-class.mjs — copying a class, terms and categories only (WO-1.22)
 *
 * WO-1.26 moved these lines out of tools/verify-shell.mjs. They are copied verbatim —
 * same text, same indentation, no re-wrapping — so that the split is a move and nothing else,
 * and so that a body written at the top level of a 32,000-line script still reads the way its
 * author left it. Nothing here launches a browser, a server or a document of its own: the entry
 * file owns all three and hands them over on `h`. `tools/README.md` § "Driving a browser over
 * CDP" says where a new check goes.
 *
 * Since WO-3.48 (2026-10-05) the file holds the OTHER copy too: one assignment into several classes
 * in one dialog, in its own block at the foot — rewritten by WO-3.49 (2026-10-06) for the list that
 * replaced the pills and cards, where each copy's due date picks its term. It plants seven classes
 * of its own, reloads at its head and its foot, takes them back out, and hands the page back at
 * 1280x900 with touch off — the state print-sheets.mjs set and this section received.
 */

import { measureIn } from './touch-targets.mjs';
/* Node's today — moved by `--today` with the page's — for the create door's copy, which is dated today
   and so goes into whichever of the fixture's quarters holds it (WO-3.49). */
import { nodeToday } from './lib-dates.mjs';
/* WO-3.63's reader of where the editor's messages draw, and the refusal's shipped red — defined once,
   beside the term-note checks, so the refusal here and the note there are measured the same way. */
import { READ_EDITOR_MESSAGES, EDITOR_RED } from './assignments.mjs';

export async function run(h) {
const { check, skip, send, evalJs, has, clickSel, KILL_ANIM, mustBoot, seam, openSettingsDoor } = h;

/*
  ══════════ COPYING A CLASS, TERMS AND CATEGORIES ONLY (WO-1.22) ══════════

  Reloaded first, for the reason every other section that plants a fixture does: a clean DOM with
  every overlay closed, rather than whatever the WO-8.10 section above left the page in.

  Three fixture classes, prefixed `c_wo122_` so nothing here can be mistaken for a class another
  section left behind: an unbalanced source (95%, four terms, four categories, and a roster,
  attendance record, assignment-with-a-score, and both a hall pass in progress and one in history —
  everything the work order's Out-of-scope line says a copy must NOT carry), a balanced source
  (100%, for the other half of acceptance line 8), and an archived class (for the negative half of
  acceptance line 1 — a row nothing else in this run put there).

  WHAT IS NOT HERE AND IS OWED TO A HUMAN: acceptance line 10 in full — whether a seven-action row
  actually WRAPS on a physical iPad rather than merely measuring 44px per control (this file's
  classes-manager sweep, extended for the new button by construction, already covers the 44px
  half), whether Copy is hittable with a thumb, and whether the rename field it opens takes the
  software keyboard. TESTING.md carries that line; nothing below closes it.
*/
console.log('\n--- copying a class, terms and categories only (WO-1.22) ---');
{
  await send('Page.reload');
  await new Promise((r) => setTimeout(r, 600));
  await mustBoot();
  await evalJs(KILL_ANIM);

  const seam122 = await evalJs("!!(window.planbook && window.planbook.store"
    + " && window.planbook.classes && typeof window.planbook.classes.getSelectedClassId === 'function')");
  if (!seam122) {
    check('the class manager and its window.planbook seam exist to plant a fixture behind',
      false, 'window.planbook.classes is missing');
    skip('the rest of WO-1.22 — the Copy control, the deep copy, the independence of the two '
      + 'arrays, the empty roster, the duplicate naming, the tab bar and home grid, and the '
      + 'weights note',
      'there is no seam to plant a fixture behind or read the result through');
  } else {
    const plant122 = await evalJs(`(function(){
      var s = window.planbook.store;
      var d = s.getDoc();
      if (!d) return { ok:false, why:'no year document is open' };
      /* THE OPEN PASS WENT OUT TWO MINUTES AGO, BY THE CLOCK, AND NOT AT A WRITTEN-DOWN HOUR. It read
         out:'2026-09-15T09:00:00-04:00' until 2026-09-15, and on that date exactly it became a pass
         676 minutes overdue the moment the class was opened: src/attendance.js announced it, the live
         region held that sentence instead of the copy's, and the announce() check below went red
         on a build in which nothing about copying a class had changed. Every day before it the stamp
         was in the FUTURE and alerted nothing, which is why it was green for a fortnight. Two minutes
         is under the five the first alert level wants, so the card draws and nothing fires. Written
         in the app's own local-offset shape (src/passes.js), the way cooldown-quiet.mjs stamps its
         log entries. Found by WO-6.7's first run, 2026-09-15 — the one-date collision WO-1.44 added
         --today to reproduce. No backticks in this comment. */
      var outAt = (function(){
        var t = new Date(Date.now() - 2 * 60000);
        var p = function(n){ return (n < 10 ? '0' : '') + n; };
        var o = -t.getTimezoneOffset();
        var off = (o < 0 ? '-' : '+') + p(Math.floor(Math.abs(o) / 60)) + ':' + p(Math.abs(o) % 60);
        return t.getFullYear() + '-' + p(t.getMonth() + 1) + '-' + p(t.getDate()) + 'T'
          + p(t.getHours()) + ':' + p(t.getMinutes()) + ':' + p(t.getSeconds()) + off;
      })();
      s.update(function(doc){
        doc.classes.push({ id:'c_wo122_src', name:'WO-1.22 Copy Source', archived:false,
          terms:[
            { id:'tm_wo122_1', label:'Term A', start:'2026-08-01', end:'2026-10-01' },
            { id:'tm_wo122_2', label:'Term B', start:'2026-10-02', end:'2026-12-01' },
            { id:'tm_wo122_3', label:'Term C', start:'', end:'' },
            { id:'tm_wo122_4', label:'Term D', start:'2027-03-02', end:'2027-06-01' }
          ],
          categories:[
            /* WO-3.71: Quizzes drops its lowest 2, Tests carries no key at all, and Homework and
               Classwork carry values the engine reads as "drop nothing" — a fraction and a string —
               so the copy check below can tell a carried drop from a carried key. */
            { id:'k_wo122_1', name:'Tests', weight:40 },
            { id:'k_wo122_2', name:'Quizzes', weight:25, dropLowest:2 },
            { id:'k_wo122_3', name:'Homework', weight:20, dropLowest:1.5 },
            { id:'k_wo122_4', name:'Classwork', weight:10, dropLowest:'2',
              /* WO-3.83: per-term counts beside the stray legacy '2' — the map governs. Term A at 1 and
                 Term D at 3 copy; Term B's 1.5 is not honoured and an orphan key's term is gone, so
                 neither does. */
              dropLowestByTerm:{ tm_wo122_1:1, tm_wo122_2:1.5, tm_wo122_4:3, tm_wo122_gone:2 } }
          ],
          letterScale:null, roster:['wo122-s1','wo122-s2'] });
        doc.classes.push({ id:'c_wo122_bal', name:'WO-1.22 Balanced Source', archived:false,
          terms:[{ id:'tm_wo122_bal', label:'Full year', start:'', end:'' }],
          categories:[{ id:'k_wo122_bal', name:'Everything', weight:100 }],
          letterScale:null, roster:[] });
        doc.classes.push({ id:'c_wo122_arch', name:'WO-1.22 Archived', archived:true,
          terms:[{ id:'tm_wo122_arch', label:'Term', start:'', end:'' }],
          categories:[{ id:'k_wo122_arch', name:'Everything', weight:100 }],
          letterScale:null, roster:[] });
        function person(id, last){
          return { id:id, first:'Wo122', last:last, nickname:'', gradYear:'', email:'',
            guardians:[], counselor:{ name:'', email:'' }, notes:'',
            supports:{ plan:'none', caseManager:{ name:'', email:'' }, reviewDate:'',
              accommodations:[], medical:'', behaviorPlan:'' } };
        }
        doc.students.push(person('wo122-s1', 'Ashgrove'));
        doc.students.push(person('wo122-s2', 'Bellweather'));
        doc.attendance.push({ classId:'c_wo122_src', date:'2026-09-15',
          marks:{ 'wo122-s1':{ code:'T' }, 'wo122-s2':{ code:'A' } } });
        doc.assignments.push({ id:'a_wo122', classId:'c_wo122_src', termId:'tm_wo122_1',
          categoryId:'k_wo122_1', name:'WO-1.22 Test', points:100, assigned:'', due:'' });
        doc.scores['a_wo122'] = { 'wo122-s1': { v:90 } };
        doc.openPasses.push({ id:'p_wo122_open', studentId:'wo122-s1', classId:'c_wo122_src',
          type:'bathroom', out:outAt });
        doc.passes.push({ id:'p_wo122_hist', studentId:'wo122-s2', classId:'c_wo122_src',
          type:'nurse', out:'2026-09-14T09:00:00-04:00', back:'2026-09-14T09:10:00-04:00',
          minutes:10, endedBy:'return' });
      });
      var made = s.getDoc();
      return { ok:true,
        classes: made.classes.filter(function(x){ return /^c_wo122_/.test(x.id); }).length,
        students: made.students.filter(function(x){ return /^wo122-/.test(x.id); }).length };
    })()`);
    check('the WO-1.22 fixture planted cleanly — three classes and two students, none of them '
      + 'here before',
      plant122.ok === true && plant122.classes === 3 && plant122.students === 2,
      JSON.stringify(plant122));

    await openSettingsDoor('[data-class-manage]');
    await new Promise((r) => setTimeout(r, 300));

    /* ACCEPTANCE LINE 1 — scoped to the three fixture classes AND asked of the whole panel, so a
       row that failed to render at all (which would make the scoped half vacuously true) cannot
       hide behind it. */
    const rowState = await evalJs(`(function(){
      function info(id){
        return { hasCopy: !!document.querySelector('[data-class-copy="' + id + '"]'),
          hasRestore: !!document.querySelector('[data-class-restore="' + id + '"]') };
      }
      var all = Array.prototype.slice.call(document.querySelectorAll('#classesModal .class-row'));
      var active = all.filter(function(r){ return !r.classList.contains('archived'); });
      var archived = all.filter(function(r){ return r.classList.contains('archived'); });
      return {
        src: info('c_wo122_src'), bal: info('c_wo122_bal'), arch: info('c_wo122_arch'),
        activeCount: active.length,
        activeWithCopy: active.filter(function(r){
          return !!r.querySelector('[data-class-copy]'); }).length,
        archivedCount: archived.length,
        archivedWithCopy: archived.filter(function(r){
          return !!r.querySelector('[data-class-copy]'); }).length
      };
    })()`);
    check('the class manager shows a Copy control on every active class row and on no archived '
      + 'row',
      rowState.src.hasCopy && rowState.bal.hasCopy && !rowState.arch.hasCopy
        && rowState.arch.hasRestore
        && rowState.activeCount > 0 && rowState.activeWithCopy === rowState.activeCount
        && rowState.archivedCount > 0 && rowState.archivedWithCopy === 0,
      JSON.stringify(rowState));

    const order = await evalJs(`(function(){
      var row = document.querySelector('[data-class-copy="c_wo122_src"]').closest('.class-row');
      return Array.prototype.map.call(row.querySelectorAll('.class-row-actions > *'), function(e){
        if (e.hasAttribute('data-class-move-up')) return 'Up';
        if (e.hasAttribute('data-class-move-down')) return 'Down';
        if (e.hasAttribute('data-term-manage')) return 'Terms';
        if (e.hasAttribute('data-category-manage')) return 'Categories';
        if (e.hasAttribute('data-class-copy')) return 'Copy';
        if (e.hasAttribute('data-class-rename')) return 'Rename';
        if (e.hasAttribute('data-class-archive')) return 'Archive';
        return e.textContent;
      });
    })()`);
    check('Copy sits directly after Categories and before Rename on the row — the two things it '
      + 'duplicates',
      JSON.stringify(order)
        === JSON.stringify(['Up', 'Down', 'Terms', 'Categories', 'Copy', 'Rename', 'Archive']),
      JSON.stringify(order));

    /* The open class, set deliberately to the source BEFORE the copy — "the open class does not
       change" is only a claim worth making against a class that was actually open. */
    await evalJs("window.planbook.classes.selectClass('c_wo122_src'); 1");
    const before122 = await evalJs(`(function(){
      var d = window.planbook.store.getDoc();
      return {
        ids: d.classes.map(function(c){ return c.id; }),
        termIds: [].concat.apply([], d.classes.map(function(c){
          return (c.terms || []).map(function(t){ return t.id; }); })),
        catIds: [].concat.apply([], d.classes.map(function(c){
          return (c.categories || []).map(function(k){ return k.id; }); })),
        openClassId: window.planbook.classes.getSelectedClassId()
      };
    })()`);

    await clickSel('[data-class-copy="c_wo122_src"]');
    await new Promise((r) => setTimeout(r, 250));

    const after122 = await evalJs(`(function(){
      var d = window.planbook.store.getDoc();
      var src = d.classes.filter(function(c){ return c.id === 'c_wo122_src'; })[0];
      var idx = d.classes.indexOf(src);
      var copy = d.classes[idx + 1] || null;
      var input = document.querySelector('#classList .rename-input');
      var live = document.querySelector('[aria-live]');
      return {
        ids: d.classes.map(function(c){ return c.id; }),
        idxSrc: idx, copy: copy,
        rename: input ? { value: input.value, focused: input === document.activeElement,
          selStart: input.selectionStart, selEnd: input.selectionEnd } : null,
        liveText: live ? live.textContent : '',
        attendanceRefs: d.attendance.filter(function(r){
          return copy && r.classId === copy.id; }).length,
        assignmentRefs: d.assignments.filter(function(a){
          return copy && a.classId === copy.id; }).length,
        openPassRefs: d.openPasses.filter(function(p){
          return copy && p.classId === copy.id; }).length,
        passRefs: d.passes.filter(function(p){
          return copy && p.classId === copy.id; }).length,
        openClassId: window.planbook.classes.getSelectedClassId(),
        tabIds: Array.prototype.slice.call(document.querySelectorAll('#classTabBar [data-class-tab]'))
          .map(function(b){ return b.getAttribute('data-class-tab'); }),
        homeIds: Array.prototype.slice.call(
          document.querySelectorAll('#homeGrid .class-card .class-card-open'))
          .map(function(b){ return b.getAttribute('data-class-tab'); })
      };
    })()`);
    const copy = after122.copy;

    check('copying a class with four terms and four categories produces exactly one new class, '
      + 'named "… (copy)", sitting directly after its source in the document',
      after122.ids.length === before122.ids.length + 1
        && after122.idxSrc === before122.ids.indexOf('c_wo122_src')
        && !!copy && copy.name === 'WO-1.22 Copy Source (copy)',
      'ids before/after = ' + before122.ids.length + '/' + after122.ids.length
        + ', source at ' + after122.idxSrc + ', copy = ' + JSON.stringify(copy && copy.name));

    const srcTermLabels = ['Term A', 'Term B', 'Term C', 'Term D'];
    const srcTermDates = [['2026-08-01', '2026-10-01'], ['2026-10-02', '2026-12-01'],
      ['', ''], ['2027-03-02', '2027-06-01']];
    const srcCatNames = ['Tests', 'Quizzes', 'Homework', 'Classwork'];
    const srcCatWeights = [40, 25, 20, 10];
    check('its term labels and dates match the source\'s, in order',
      !!copy && copy.terms.length === 4
        && JSON.stringify(copy.terms.map((t) => t.label)) === JSON.stringify(srcTermLabels)
        && JSON.stringify(copy.terms.map((t) => [t.start, t.end])) === JSON.stringify(srcTermDates),
      JSON.stringify(copy && copy.terms));
    check('its category names and weights match the source\'s, in order',
      !!copy && copy.categories.length === 4
        && JSON.stringify(copy.categories.map((k) => k.name)) === JSON.stringify(srcCatNames)
        && JSON.stringify(copy.categories.map((k) => k.weight)) === JSON.stringify(srcCatWeights),
      JSON.stringify(copy && copy.categories));

    const copyTermIds = copy ? copy.terms.map((t) => t.id) : [];
    const copyCatIds = copy ? copy.categories.map((k) => k.id) : [];
    check('every id in the copy is new: its class id, every term id and every category id are '
      + 'absent from the source and from every other class in the document',
      !!copy && before122.ids.indexOf(copy.id) === -1
        && copyTermIds.every((id) => before122.termIds.indexOf(id) === -1)
        && copyCatIds.every((id) => before122.catIds.indexOf(id) === -1)
        && new Set(copyTermIds).size === copyTermIds.length
        && new Set(copyCatIds).size === copyCatIds.length,
      'copy id = ' + (copy && copy.id) + ', term ids = ' + JSON.stringify(copyTermIds)
        + ', category ids = ' + JSON.stringify(copyCatIds));

    check('the copy\'s roster is empty, its letterScale is null and it is not archived, and no '
      + 'attendance record, assignment, score or hall pass in the document refers to it — asserted '
      + 'against a source that has all four (scores are keyed by assignment, and the copy carries '
      + 'zero assignments, so a leaked score is impossible without a leaked assignment)',
      !!copy && copy.roster.length === 0 && copy.letterScale === null && copy.archived === false
        && after122.attendanceRefs === 0 && after122.assignmentRefs === 0
        && after122.openPassRefs === 0 && after122.passRefs === 0,
      JSON.stringify({ roster: copy && copy.roster, letterScale: copy && copy.letterScale,
        archived: copy && copy.archived, attendanceRefs: after122.attendanceRefs,
        assignmentRefs: after122.assignmentRefs, openPassRefs: after122.openPassRefs,
        passRefs: after122.passRefs }));

    /* WO-3.34: the copy carries how its source is graded, and a weighted source — this one has no
       `gradingMode` key, which is what weighted IS — writes no key onto its copy. An absent key is
       the default, and a "weighted" seeded here would be the seeded default the data model refuses.
       The points half is in points-grade.mjs, beside the points fixture it copies. The copy came back
       through JSON, so an absent key is absent here too rather than undefined-and-present. */
    check('WO-3.34: copying a weighted class writes no gradingMode key onto the copy',
      !!copy && !Object.prototype.hasOwnProperty.call(copy, 'gradingMode'),
      JSON.stringify(copy && Object.keys(copy)));

    /* WO-3.71: the copy carries each category's drop lowest when the engine would honour it, and
       writes no key when it would not. Quizzes (2) arrives dropping 2; Tests (no key) arrives with no
       key — not a 0, the seeded default CLAUDE.md's settings-block rule refuses; Homework (1.5) and
       Classwork ('2') arrive with no key, because the engine reads both as "drop nothing" and a
       carried value would be one nobody can see on screen. As above, the copy came back through
       JSON, so absent is absent. */
    const dropKeys = copy ? copy.categories.map((k) =>
      Object.prototype.hasOwnProperty.call(k, 'dropLowest') ? k.dropLowest : '(no key)') : [];
    check('WO-3.71: a copied category keeps its drop lowest — the copy\'s Quizzes drops its lowest 2, '
      + 'as the source\'s does',
      !!copy && copy.categories.length === 4 && copy.categories[1].name === 'Quizzes'
        && copy.categories[1].dropLowest === 2,
      'copy dropLowest by category = ' + JSON.stringify(dropKeys));
    check('WO-3.71: a category with no drop copies with no dropLowest key — neither one absent on the '
      + 'source (Tests) nor one the engine would not honour (Homework 1.5, Classwork \'2\') — and '
      + 'every copied category holds exactly id, name and weight besides it (and, since WO-3.83, '
      + 'Classwork its per-term map)',
      !!copy && copy.categories.length === 4
        && [0, 2, 3].every((i) => !Object.prototype.hasOwnProperty.call(copy.categories[i], 'dropLowest'))
        && copy.categories.every((k) => JSON.stringify(Object.keys(k)
          .filter((x) => x !== 'dropLowest' && x !== 'dropLowestByTerm'))
          === JSON.stringify(['id', 'name', 'weight'])),
      'copy dropLowest by category = ' + JSON.stringify(dropKeys)
        + ', keys = ' + JSON.stringify(copy && copy.categories.map((k) => Object.keys(k))));

    /* WO-3.83: per-term counts copy quarter for quarter, under the COPY's term ids. Classwork's map
       names Term A at 1 and Term D at 3, a 1.5 under Term B and a key whose term is gone; the copy's
       map is exactly { its own Term A: 1, its own Term D: 3 } — no source id, no orphan, no 1.5, and
       the stray legacy '2' beside the source's map not carried, because the map governs. Quizzes, on
       the legacy number, carries the legacy number and no map. Keys compared in term order, which is
       the order copyCategories() writes them. */
    const mapWant = copy && copy.terms.length === 4
      ? JSON.stringify({ [copy.terms[0].id]: 1, [copy.terms[3].id]: 3 }) : '(no copy)';
    const mapKeys = copy ? copy.categories.map((k) =>
      Object.prototype.hasOwnProperty.call(k, 'dropLowestByTerm') ? k.dropLowestByTerm : '(no map)') : [];
    check('WO-3.83: copying a class carries each quarter\'s drop count to the copy\'s matching quarter under '
      + 'the copy\'s own term ids — Classwork\'s Term A 1 and Term D 3, and nothing for a 1.5 or a term '
      + 'that is gone — and carries Quizzes\' legacy 2 as a legacy 2 with no map',
      !!copy && JSON.stringify(copy.categories[3].dropLowestByTerm) === mapWant
        && !Object.prototype.hasOwnProperty.call(copy.categories[3], 'dropLowest')
        && copy.categories[1].dropLowest === 2
        && !Object.prototype.hasOwnProperty.call(copy.categories[1], 'dropLowestByTerm')
        && [0, 2].every((i) => !Object.prototype.hasOwnProperty.call(copy.categories[i], 'dropLowestByTerm')),
      'want Classwork ' + mapWant + ', copy maps by category = ' + JSON.stringify(mapKeys)
        + ', legacy = ' + JSON.stringify(dropKeys));

    check('the open class does not change: it is still the one that was open before the copy',
      after122.openClassId === before122.openClassId && after122.openClassId === 'c_wo122_src',
      'before = ' + before122.openClassId + ', after = ' + after122.openClassId);

    const srcTabIdx = after122.tabIds.indexOf('c_wo122_src');
    const copyTabIdx = copy ? after122.tabIds.indexOf(copy.id) : -1;
    check('the copy is on the class tab bar directly after its source, and in the home grid, '
      + 'without a reload',
      srcTabIdx >= 0 && copyTabIdx === srcTabIdx + 1
        && !!copy && after122.homeIds.indexOf(copy.id) >= 0,
      JSON.stringify({ tabIds: after122.tabIds, homeIds: after122.homeIds, copyId: copy && copy.id }));

    check('the new row lands in the manager with its rename field open and its text selected — '
      + 'the existing startRename() path',
      !!after122.rename && !!copy && after122.rename.value === copy.name && after122.rename.focused
        && after122.rename.selStart === 0 && after122.rename.selEnd === copy.name.length,
      JSON.stringify(after122.rename) + ' against copy name ' + JSON.stringify(copy && copy.name));

    check('announce() says what came across and what did not, naming both counts in one sentence',
      /Copied WO-1\.22 Copy Source to WO-1\.22 Copy Source \(copy\)/.test(after122.liveText)
        && /4 terms/.test(after122.liveText) && /4 categories/.test(after122.liveText)
        && /roster did not come across/.test(after122.liveText),
      JSON.stringify(after122.liveText));

    /* Rename cancelled — copy() already wrote the final name, so cancelling merely returns the row
       to its normal display and does not touch the document. */
    await clickSel('[data-class-rename-cancel]');
    await new Promise((r) => setTimeout(r, 150));

    /* ACCEPTANCE LINE 6, IN FULL — a second copy of the same source, while the first copy's own
       (unedited) name is still on the document exactly as copyClass() wrote it. */
    await clickSel('[data-class-copy="c_wo122_src"]');
    await new Promise((r) => setTimeout(r, 250));
    await clickSel('[data-class-rename-cancel]');
    await new Promise((r) => setTimeout(r, 150));
    const dupe122 = await evalJs(`(function(){
      var d = window.planbook.store.getDoc();
      var wo = d.classes.filter(function(c){
        return c.name.indexOf('WO-1.22 Copy Source') === 0; });
      var allNames = d.classes.map(function(c){ return c.name; });
      return { names: wo.map(function(c){ return c.name; }), count: wo.length,
        uniqueAllNames: new Set(allNames).size === allNames.length };
    })()`);
    check('copying the same class twice produces two classes with different names, and neither '
      + 'name collides with a class already in the document',
      dupe122.count === 3 && dupe122.uniqueAllNames === true
        && dupe122.names.indexOf('WO-1.22 Copy Source') >= 0
        && dupe122.names.indexOf('WO-1.22 Copy Source (copy)') >= 0
        && dupe122.names.indexOf('WO-1.22 Copy Source (copy 2)') >= 0,
      JSON.stringify(dupe122));

    /* ACCEPTANCE LINE 8, ASKED WHILE THE WEIGHTS ARE STILL PRISTINE — the independence edits below
       change a weight on purpose, so the note is read here, before either fixture's total moves. */
    await clickSel('[data-class-copy="c_wo122_bal"]');
    await new Promise((r) => setTimeout(r, 250));
    await clickSel('[data-class-rename-cancel]');
    await new Promise((r) => setTimeout(r, 150));
    const weightsCheck = await evalJs(`(function(){
      var d = window.planbook.store.getDoc();
      function rowWarn(classId){
        var anchor = document.querySelector('[data-term-manage="' + classId + '"]');
        var row = anchor ? anchor.closest('.class-row') : null;
        var w = row ? row.querySelector('.class-row-warn') : null;
        return w ? w.textContent : '';
      }
      function byName(name){ return d.classes.filter(function(c){ return c.name === name; })[0]; }
      var src = d.classes.filter(function(c){ return c.id === 'c_wo122_src'; })[0];
      var bal = d.classes.filter(function(c){ return c.id === 'c_wo122_bal'; })[0];
      var copy1 = byName('WO-1.22 Copy Source (copy)');
      var copy2 = byName('WO-1.22 Copy Source (copy 2)');
      var balCopy = byName('WO-1.22 Balanced Source (copy)');
      return {
        srcWarn: rowWarn(src.id), copy1Warn: copy1 ? rowWarn(copy1.id) : null,
        copy2Warn: copy2 ? rowWarn(copy2.id) : null, balWarn: rowWarn(bal.id),
        balCopyWarn: balCopy ? rowWarn(balCopy.id) : null,
        copy1Found: !!copy1, copy2Found: !!copy2, balCopyFound: !!balCopy,
        copy1Id: copy1 && copy1.id
      };
    })()`);
    check('the copy\'s weights note reads what the source\'s reads: a source at 95% copies to a '
      + 'row saying "weights 95%", and a source that totals 100 copies to a row with no note',
      weightsCheck.copy1Found && weightsCheck.copy2Found && weightsCheck.balCopyFound
        && weightsCheck.srcWarn === 'weights 95%' && weightsCheck.copy1Warn === 'weights 95%'
        && weightsCheck.copy2Warn === 'weights 95%'
        && weightsCheck.balWarn === '' && weightsCheck.balCopyWarn === '',
      JSON.stringify(weightsCheck));

    /* ACCEPTANCE LINE 4 — the check a spread copy would pass every line above and fail here.
       copy1 (the first copy made above) against its source, a term label each way and a category
       weight each way, read off the document immediately after each edit — update() mutates the
       live document synchronously, so there is nothing to wait for between a keystroke and a read. */
    const copy1Id = weightsCheck.copy1Id;
    await clickSel('[data-term-manage="' + copy1Id + '"]');
    await new Promise((r) => setTimeout(r, 200));
    await evalJs('(function(){ var f = document.querySelector('
      + '\'.term-label-input[data-term-id="' + copyTermIds[0] + '"]\'); '
      + 'f.value = "WO-1.22 Copy Term Edited"; '
      + 'f.dispatchEvent(new Event("input", { bubbles: true })); return 1; })()');
    await new Promise((r) => setTimeout(r, 150));
    const termIso1 = await evalJs('(function(){ var d = window.planbook.store.getDoc();'
      + ' function label(cid, tid){ var c = d.classes.filter(function(x){ return x.id === cid; })[0];'
      + '   var t = (c && c.terms || []).filter(function(x){ return x.id === tid; })[0];'
      + '   return t ? t.label : null; }'
      + ' return { copyLabel: label(' + JSON.stringify(copy1Id) + ', ' + JSON.stringify(copyTermIds[0])
      + '), srcLabel: label("c_wo122_src", "tm_wo122_1") }; })()');
    await clickSel('#termsModal [data-modal-close]');
    await new Promise((r) => setTimeout(r, 150));
    await clickSel('[data-term-manage="c_wo122_src"]');
    await new Promise((r) => setTimeout(r, 200));
    await evalJs('(function(){ var f = document.querySelector('
      + '\'.term-label-input[data-term-id="tm_wo122_1"]\'); '
      + 'f.value = "WO-1.22 Source Term Edited"; '
      + 'f.dispatchEvent(new Event("input", { bubbles: true })); return 1; })()');
    await new Promise((r) => setTimeout(r, 150));
    const termIso2 = await evalJs('(function(){ var d = window.planbook.store.getDoc();'
      + ' function label(cid, tid){ var c = d.classes.filter(function(x){ return x.id === cid; })[0];'
      + '   var t = (c && c.terms || []).filter(function(x){ return x.id === tid; })[0];'
      + '   return t ? t.label : null; }'
      + ' return { copyLabel: label(' + JSON.stringify(copy1Id) + ', ' + JSON.stringify(copyTermIds[0])
      + '), srcLabel: label("c_wo122_src", "tm_wo122_1") }; })()');
    await clickSel('#termsModal [data-modal-close]');
    await new Promise((r) => setTimeout(r, 150));

    check('editing a term label IN THE COPY leaves the source\'s unchanged, and editing it IN THE '
      + 'SOURCE leaves the copy\'s unchanged',
      termIso1.copyLabel === 'WO-1.22 Copy Term Edited' && termIso1.srcLabel === 'Term A'
        && termIso2.srcLabel === 'WO-1.22 Source Term Edited'
        && termIso2.copyLabel === 'WO-1.22 Copy Term Edited',
      'after editing the copy: ' + JSON.stringify(termIso1) + '; after editing the source: '
        + JSON.stringify(termIso2));

    await clickSel('[data-category-manage="' + copy1Id + '"]');
    await new Promise((r) => setTimeout(r, 200));
    await evalJs('(function(){ var f = document.querySelector('
      + '\'.category-weight[data-category-id="' + copyCatIds[0] + '"]\'); f.value = "77"; '
      + 'f.dispatchEvent(new Event("input", { bubbles: true })); return 1; })()');
    await new Promise((r) => setTimeout(r, 150));
    const catIso1 = await evalJs('(function(){ var d = window.planbook.store.getDoc();'
      + ' function weight(cid, kid){ var c = d.classes.filter(function(x){ return x.id === cid; })[0];'
      + '   var k = (c && c.categories || []).filter(function(x){ return x.id === kid; })[0];'
      + '   return k ? k.weight : null; }'
      + ' return { copyWeight: weight(' + JSON.stringify(copy1Id) + ', ' + JSON.stringify(copyCatIds[0])
      + '), srcWeight: weight("c_wo122_src", "k_wo122_1") }; })()');
    await clickSel('#categoriesModal [data-modal-close]');
    await new Promise((r) => setTimeout(r, 150));
    await clickSel('[data-category-manage="c_wo122_src"]');
    await new Promise((r) => setTimeout(r, 200));
    await evalJs('(function(){ var f = document.querySelector('
      + '\'.category-weight[data-category-id="k_wo122_1"]\'); f.value = "55"; '
      + 'f.dispatchEvent(new Event("input", { bubbles: true })); return 1; })()');
    await new Promise((r) => setTimeout(r, 150));
    const catIso2 = await evalJs('(function(){ var d = window.planbook.store.getDoc();'
      + ' function weight(cid, kid){ var c = d.classes.filter(function(x){ return x.id === cid; })[0];'
      + '   var k = (c && c.categories || []).filter(function(x){ return x.id === kid; })[0];'
      + '   return k ? k.weight : null; }'
      + ' return { copyWeight: weight(' + JSON.stringify(copy1Id) + ', ' + JSON.stringify(copyCatIds[0])
      + '), srcWeight: weight("c_wo122_src", "k_wo122_1") }; })()');
    await clickSel('#categoriesModal [data-modal-close]');
    await new Promise((r) => setTimeout(r, 150));

    check('editing a category weight IN THE COPY leaves the source\'s unchanged, and editing it '
      + 'IN THE SOURCE leaves the copy\'s unchanged — the check that catches a shared array; a '
      + 'spread copy passes every line above this one',
      catIso1.copyWeight === 77 && catIso1.srcWeight === 40
        && catIso2.srcWeight === 55 && catIso2.copyWeight === 77,
      'after editing the copy: ' + JSON.stringify(catIso1) + '; after editing the source: '
        + JSON.stringify(catIso2));

    await evalJs("window.planbook.closeModal('classesModal'); 1");
  }
}

/*
  ══════════ ONE ASSIGNMENT INTO SEVERAL CLASSES, ONE LINE PER CLASS (WO-3.48, WO-3.49) ══════════

  Here rather than in verify/assignments.mjs, beside the class copy, because this block needs a
  fixture that file cannot build out of the classes the run happens to leave. WO-3.48 wrote it for
  the pills-and-cards dialog; WO-3.49 rewrote it for the list that replaced them, in which the due
  date picks each copy's term. Its seven classes are prefixed `c_wo349_` and all of them come back
  out at the foot. Every dated class has a Quarter 1 and a Quarter 2 — 2026-08-24 to 2026-10-31 and
  2026-11-01 to 2027-01-22 — and the source assignment is due in Quarter 2, because that is the case
  v167's firstTermId() got wrong and the case WO-3.49's first Acceptance line names:
    · P1, the source (Essays, Quizzes).
    · P2, a section of the same course: a category of the source's name under another id and
      another spelling (" essays "), dated Q1 and Q2 — the copy must land in Q2.
    · P4, the same terms, categories but none of that name.
    · P6, one dated year-long term and no categories.
    · P5, no terms at all. P3, terms with no dates. P7, a gap between its quarters (Nov 1 to 15).
  The four ways a line can be blocked are each one of those classes rather than one of them hoped for.

  WHAT IS DRIVEN, ALL THROUGH THE CONTROLS A TEACHER TOUCHES: a row's Duplicate, each class's tick,
  each line's category select and both its dates (typed, picked and Cleared), the source line's three
  fields and — since WO-3.51 — its two Clears, the confirm, Cancel, the close button, Escape, the editor's + New assignment, its name
  field, its Copy into other classes…, and its Cancel. The window.planbook seam plants the fixture,
  reads the document, and archives the other classes for the one-class case.

  THE CLOCK. The create door's copy is dated today (WO-3.17), so its term is the one holding today:
  Quarter 1 on a real-clock run in October, Quarter 2 under `--today=2026-11-10`. The expected term
  is worked out here from the fixture's own dates and nodeToday, never asked of the app.

  WHAT IS NOT HERE AND IS OWED TO A HUMAN: WO-3.49's last Acceptance line — three sections, one a day
  behind, a slip fixed on the source line, read on each class's own list on a real iPad after a
  force-quit, in both orientations, and whether two dates and two Clears fit a portrait line under a
  thumb. The coarse pass below measures every control in the open dialog at 820px and that the lines
  fold; it cannot hold a native date picker or a select wheel, and its date field is Edge's.
*/
console.log('\n--- one assignment into several classes, one line per class (WO-3.48, WO-3.49) ---');
{
  const { INSTALL_WALKER } = h;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const flush = () => evalJs('(async function(){ await window.planbook.store.flush(); return 1; })()');
  const SRC = 'c_wo349_src', P2 = 'c_wo349_p2', P3 = 'c_wo349_p3', P4 = 'c_wo349_p4',
    P5 = 'c_wo349_p5', P6 = 'c_wo349_p6', P7 = 'c_wo349_p7';
  const NAMES = { [SRC]: 'WO-3.49 English I P1', [P2]: 'WO-3.49 English I P2',
    [P3]: 'WO-3.49 English IV P3', [P4]: 'WO-3.49 English I P4', [P5]: 'WO-3.49 English III P5',
    [P6]: 'WO-3.49 English I P6', [P7]: 'WO-3.49 AP Lit P7' };
  const ESSAY = 'a349_essay', BLANK = 'a349_blank';
  const SRC_ESSAYS = 'k349_src_essays', P2_ESSAYS = 'k349_p2_essays', P2_QUIZ = 'k349_p2_quiz',
    P7_ESSAYS = 'k349_p7_essays';
  const Q1 = ['2026-08-24', '2026-10-31'], Q2 = ['2026-11-01', '2027-01-22'];

  await flush();
  await send('Emulation.setDeviceMetricsOverride',
    { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });
  await send('Emulation.setTouchEmulationEnabled', { enabled: false });
  await send('Page.reload');
  await sleep(600);
  await mustBoot();
  await evalJs(KILL_ANIM);
  await evalJs(INSTALL_WALKER);

  const plant349 = await evalJs(`(async function(){
    var s = window.planbook.store, c = window.planbook.classes;
    if (!s || !c || !s.getDoc()) return { ok:false, why:'no seam or no open year' };
    var Q1 = ${JSON.stringify(Q1)}, Q2 = ${JSON.stringify(Q2)};
    function q(id, label, d){ return { id:id, label:label, start:d[0], end:d[1] }; }
    s.update(function(doc){
      if (!Array.isArray(doc.assignments)) doc.assignments = [];
      if (!doc.scores) doc.scores = {};
      doc.students.push({ id:'wo349-s1', first:'Odette', last:'Ashby' });
      function cls(id, name, terms, cats, roster){
        doc.classes.push({ id:id, name:name, archived:false, letterScale:null, roster:roster || [],
          terms:terms, categories:cats });
      }
      cls('${SRC}', ${JSON.stringify(NAMES[SRC])},
        [q('tm349_src1', 'Q1', Q1), q('tm349_src2', 'Q2', Q2)],
        [{ id:'${SRC_ESSAYS}', name:'Essays', weight:60 }, { id:'k349_src_quiz', name:'Quizzes', weight:40 }],
        ['wo349-s1']);
      /* Essays SECOND and spelt differently: a match by position, or by exact string, would miss it. */
      cls('${P2}', ${JSON.stringify(NAMES[P2])},
        [q('tm349_p2a', 'Q1', Q1), q('tm349_p2b', 'Q2', Q2)],
        [{ id:'${P2_QUIZ}', name:'Quizzes', weight:30 }, { id:'${P2_ESSAYS}', name:' essays ', weight:70 }]);
      cls('${P3}', ${JSON.stringify(NAMES[P3])},
        [{ id:'tm349_p3', label:'Q1', start:'', end:'' }],
        [{ id:'k349_p3_essays', name:'Essays', weight:100 }]);
      cls('${P4}', ${JSON.stringify(NAMES[P4])},
        [q('tm349_p4a', 'Q1', Q1), q('tm349_p4b', 'Q2', Q2)],
        [{ id:'k349_p4_hw', name:'Homework', weight:100 }]);
      cls('${P5}', ${JSON.stringify(NAMES[P5])}, [],
        [{ id:'k349_p5_essays', name:'Essays', weight:100 }]);
      cls('${P6}', ${JSON.stringify(NAMES[P6])},
        [q('tm349_p6', 'Year', ['2026-08-24', '2027-06-15'])], []);
      cls('${P7}', ${JSON.stringify(NAMES[P7])},
        [q('tm349_p7a', 'Q1', Q1), q('tm349_p7b', 'Q2', ['2026-11-16', '2027-01-22'])],
        [{ id:'${P7_ESSAYS}', name:'Essays', weight:100 }]);
      doc.assignments.push({ id:'${ESSAY}', classId:'${SRC}', termId:'tm349_src2',
        categoryId:'${SRC_ESSAYS}', name:'WO-3.49 Personal narrative', points:50,
        assigned:'2026-11-05', due:'2026-11-12' });
      doc.assignments.push({ id:'${BLANK}', classId:'${SRC}', termId:'tm349_src2',
        categoryId:'k349_src_quiz', name:'WO-3.49 Quiz 1', points:10,
        assigned:'2026-11-03', due:'' });
      doc.scores['${ESSAY}'] = { 'wo349-s1': { v:44 } };
    });
    c.selectClass('${SRC}'); c.selectTerm('tm349_src2'); c.refreshClassBar();
    await s.flush();
    return { ok:true, classes: s.getDoc().classes.filter(function(x){ return /^c_wo349_/.test(x.id); }).length };
  })()`);
  check('WO-3.49: the fixture planted cleanly — a source due in Quarter 2 and six targets that differ in '
    + 'exactly the ways the list has to speak to',
    plant349.ok === true && plant349.classes === 7, JSON.stringify(plant349));

  /* Onto the source class's assignment list through its home card and the switcher. */
  const toSourceList = async () => {
    const nth = await evalJs(`(function(){ var all = document.querySelectorAll('[data-view-home]');
      for (var i = 0; i < all.length; i++) { var r = all[i].getBoundingClientRect();
        if (r.width > 0 && r.height > 0) return i; } return -1; })()`);
    if (nth >= 0) { await clickSel('[data-view-home]', nth); await sleep(250); }
    await clickSel('#homeGrid [data-class-tab="' + SRC + '"]');
    await sleep(250);
    await clickSel('#classView [data-class-screen="assignments"]');
    await sleep(250);
    /* Opening a class through its card goes to the term nearest today (WO-2.54), which on a real
       October clock is Q1 — and both fixture assignments are in Q2. So Q2 is chosen on the term
       strip, the way a teacher would, before any row's Duplicate is looked for. */
    await clickSel('#termNav [data-term-select="tm349_src2"]');
    await sleep(200);
  };
  await toSourceList();

  /* Everything a check below reads off the dialog, in one round trip: the source line, every other
     line (its tick, the term named under it, its category select's value AND the option actually
     displayed, both dates, its amber lines), every select in the dialog, the note and the confirm. */
  const READ349 = `(function(){
    var modal = document.getElementById('assignmentCopyModal');
    var list = document.getElementById('assignmentCopyList');
    function shown(sel){ if (!sel || sel.selectedIndex < 0) return null; return sel.options[sel.selectedIndex].value; }
    function flags(line){ return Array.prototype.map.call(line.querySelectorAll('[data-assignment-copy-flag]'),
      function(f){ return f.textContent.replace(/\\s+/g, ' '); }).join(' | '); }
    var kids = list ? Array.prototype.slice.call(list.children) : [];
    var srcLine = list ? list.querySelector('[data-assignment-copy-source-line]') : null;
    var source = srcLine ? {
      index: kids.indexOf(srcLine), id: srcLine.getAttribute('data-assignment-copy-line'),
      text: (srcLine.querySelector('.assign-copy-ref') || {}).textContent,
      sub: (srcLine.querySelector('.assign-copy-sub') || {}).textContent,
      ticks: srcLine.querySelectorAll('[data-assignment-copy-class], [aria-pressed]').length,
      cat: (srcLine.querySelector('[data-assignment-copy-source="categoryId"]') || {}).value,
      assigned: (srcLine.querySelector('[data-assignment-copy-source="assigned"]') || {}).value,
      due: (srcLine.querySelector('[data-assignment-copy-source="due"]') || {}).value } : null;
    var lines = Array.prototype.map.call(list ? list.querySelectorAll('[data-assignment-copy-line]:not([data-assignment-copy-source-line])') : [],
      function(l){
        var id = l.getAttribute('data-assignment-copy-line');
        var tick = l.querySelector('[data-assignment-copy-class]');
        var cat = l.querySelector('[data-assignment-copy-category]');
        var as = l.querySelector('[data-assignment-copy-assigned]');
        var due = l.querySelector('[data-assignment-copy-due]');
        var sub = l.querySelector('[data-assignment-copy-sub]');
        return { id: id, on: l.classList.contains('on'), pressed: tick ? tick.getAttribute('aria-pressed') : null,
          tickFor: tick ? tick.getAttribute('data-assignment-copy-class') : null,
          sub: sub ? sub.textContent : null,
          skip: (l.querySelector('.assign-copy-skip') || {}).textContent || '',
          cat: cat ? cat.value : null, catShown: shown(cat), catDisabled: cat ? cat.disabled : null,
          catLabel: cat && cat.selectedIndex >= 0 ? cat.options[cat.selectedIndex].textContent : null,
          assigned: as ? as.value : null, due: due ? due.value : null, flag: flags(l) };
      });
    var selects = Array.prototype.map.call(modal.querySelectorAll('select'), function(s){
      return s.hasAttribute('data-assignment-copy-category') ? 'line'
        : s.getAttribute('data-assignment-copy-source') === 'categoryId' ? 'source' : 'other'; });
    var btn = document.getElementById('assignmentCopyBtn');
    return { open: !!modal && !modal.classList.contains('hidden'),
      editorOpen: !document.getElementById('assignmentModal').classList.contains('hidden'),
      title: (document.getElementById('assignmentCopyTitle') || {}).textContent,
      lead: (document.getElementById('assignmentCopyLead') || {}).textContent.replace(/\\s+/g, ' '),
      note: (document.getElementById('assignmentCopyNote') || {}).textContent.replace(/\\s+/g, ' '),
      name: (document.querySelector('[data-assignment-copy-name]') || {}).value,
      headsFirst: !!kids[0] && kids[0].classList.contains('assign-copy-heads'),
      heads: kids[0] ? kids[0].textContent : '',
      source: source, lines: lines, selects: selects,
      termControls: modal.querySelectorAll('[data-assignment-copy-term]').length,
      button: btn ? btn.textContent : null, disabled: btn ? btn.disabled : null };
  })()`;
  const DOC349 = `(function(){ var d = window.planbook.store.getDoc();
    return { rev: d.rev,
      assignments: d.assignments.map(function(a){ return JSON.parse(JSON.stringify(a)); }),
      essay: JSON.stringify(d.assignments.filter(function(a){ return a.id === '${ESSAY}'; })[0]),
      scoreKeys: Object.keys(d.scores || {}), essayScores: JSON.stringify((d.scores || {})['${ESSAY}']),
      active: window.planbook.classes.getActiveClasses().map(function(c){ return c.id; }) }; })()`;
  /* A field set the way a keystroke or a picker sets it: `.value`, then the event src/shell.js reads. */
  const pick = async (sel, value, ev) => {
    const ok = await evalJs(`(function(){ var s = document.querySelector(${JSON.stringify(sel)}); if (!s) return 0;
      s.value = ${JSON.stringify(String(value))};
      s.dispatchEvent(new Event(${JSON.stringify(ev || 'change')}, { bubbles: true })); return 1; })()`);
    await sleep(150);
    return ok;
  };
  const tick = async (id) => { await clickSel('#assignmentCopyList [data-assignment-copy-class="' + id + '"]'); };
  const clearOn = async (sel) => {
    await clickSel(`#assignmentCopyList [data-date-field]:has(${sel}) [data-date-clear]`);
  };
  const liveSays = async (re) => {
    let said = '';
    for (let i = 0; i < 20; i++) {
      said = await evalJs("(document.getElementById('srLive') || {}).textContent || ''");
      if (re.test(said)) break;
      await sleep(50);
    }
    return said;
  };
  /* The classes in the order the list draws them, the way the announcement names them. */
  const listed = (ids) => { const names = ids.slice().sort((a, b) => offered.indexOf(a) - offered.indexOf(b))
    .map((id) => NAMES[id]); return names.slice(0, -1).join(', ') + ' and ' + names[names.length - 1]; };
  const lineOf = (st, id) => st.lines.filter((l) => l.id === id)[0] || null;
  const closeIfOpen349 = () => evalJs("['assignmentCopyModal','assignmentModal']"
    + ".forEach(function(m){ window.planbook.closeModal(m); }); 1");
  const SAVE = 'Save ' + NAMES[SRC] + ' and ';

  /* ── FROM DUPLICATE: THE SOURCE HEADS THE LIST, AND NOTHING IS TICKED ── */
  const docBefore349 = await evalJs(DOC349);
  await clickSel('#assignmentsView [data-assignment-duplicate="' + ESSAY + '"]');
  await sleep(150);
  const opened = await evalJs(READ349);
  const offered = docBefore349.active.filter((id) => id !== SRC);
  check('WO-3.49: from Duplicate, the source heads the list under the column heads — its own class, '
    + '"this assignment · Q2", and no tick — and every other active class follows in the class manager\'s '
    + 'order, none ticked; the source\'s own class is not offered as a copy',
    opened.open && opened.title === 'Duplicate this assignment' && opened.headsFirst
      && /Class · term/.test(opened.heads) && /Category/.test(opened.heads) && /Assigned/.test(opened.heads)
      && !!opened.source && opened.source.index === 1 && opened.source.id === SRC
      && opened.source.ticks === 0 && opened.source.sub === 'this assignment · Q2'
      && opened.source.cat === SRC_ESSAYS && opened.source.assigned === '2026-11-05'
      && opened.source.due === '2026-11-12'
      && JSON.stringify(opened.lines.map((l) => l.id)) === JSON.stringify(offered)
      && opened.lines.every((l) => l.tickFor === l.id && l.pressed === 'false' && !l.on
        && l.skip === 'Not copied' && l.sub === null)
      && opened.lines.every((l) => l.id !== SRC),
    JSON.stringify({ source: opened.source, lines: opened.lines.map((l) => l.id), offered,
      heads: opened.heads }));
  check('WO-3.49: no term control exists anywhere in the dialog — the one select open with nothing ticked '
    + 'is the source\'s category — and the confirm is disabled, reading "Copy into other classes"',
    opened.termControls === 0 && JSON.stringify(opened.selects) === '["source"]'
      && opened.disabled === true && opened.button === 'Copy into other classes'
      && /Tick the classes to copy it into/.test(opened.note),
    JSON.stringify({ selects: opened.selects, button: opened.button, disabled: opened.disabled }));

  /* ── THREE TICKS, AND WHAT EACH LINE PROPOSES ──
     Ticked in the order P6, P2, P4 on purpose: a single value the last tick overwrote would leave the
     other two lines showing P4's, and the per-line checks below go red. */
  await tick(P6); await tick(P2); await tick(P4);
  const three = await evalJs(READ349);
  const l2 = lineOf(three, P2), l4 = lineOf(three, P4), l6 = lineOf(three, P6);
  check('WO-3.49: three ticks turn three lines on, in place and in list order, each tick reading '
    + 'aria-pressed="true", and each ticked line names the term its due date picks under the class — '
    + 'P2 and P4 "Q2, from its due date" (due 2026-11-12), P6 "Year, from its due date"',
    three.lines.filter((l) => l.on).map((l) => l.id).join() === [P2, P4, P6].sort((a, b) =>
      offered.indexOf(a) - offered.indexOf(b)).join()
      && [l2, l4, l6].every((l) => !!l && l.on && l.pressed === 'true')
      && l2.sub === 'Q2, from its due date' && l4.sub === 'Q2, from its due date'
      && l6.sub === 'Year, from its due date'
      && three.termControls === 0
      && three.selects.filter((s) => s === 'line').length === 3 && three.selects.indexOf('other') === -1,
    JSON.stringify([l2, l4, l6].map((l) => l && { id: l.id, on: l.on, sub: l.sub })));
  check('WO-3.49: every line\'s category select shows the value that will be written — P2 its own id for the '
    + 'matched " essays ", P4 the "choose a category" placeholder, P6 a disabled "no categories" select — '
    + 'and P4 and P6 say why on their own amber line while P2 says nothing',
    l2.cat === P2_ESSAYS && l2.catShown === P2_ESSAYS && l2.flag === ''
      && l4.cat === '' && l4.catShown === '' && /choose a category/i.test(l4.catLabel || '')
      && l4.catDisabled === false && /Nothing here is called “Essays”/.test(l4.flag)
      && l6.cat === '' && l6.catDisabled === true && /has no categories/.test(l6.catLabel || '')
      && /WO-3\.49 English I P6 has no grading categories yet/.test(l6.flag),
    JSON.stringify([l2, l4, l6].map((l) => l && { id: l.id, cat: l.cat, shown: l.catShown, flag: l.flag })));
  check('WO-3.49: both dates on every ticked line start on the source\'s (assigned 2026-11-05, due '
    + '2026-11-12), the name is one field above the list, the note says each copy\'s dates start on this '
    + 'one\'s and nothing is re-dated to today, and the confirm reads "Copy into 3 classes"',
    three.lines.filter((l) => l.on).every((l) => l.assigned === '2026-11-05' && l.due === '2026-11-12')
      && three.name === 'WO-3.49 Personal narrative'
      && /Each copy’s dates start on this one’s/.test(three.note) && /Nothing is re-dated to today/.test(three.note)
      && !/come across as/.test(three.note)
      && three.button === 'Copy into 3 classes' && three.disabled === false,
    JSON.stringify({ dates: three.lines.filter((l) => l.on).map((l) => [l.assigned, l.due]),
      note: three.note, button: three.button }));

  /* ── EACH LINE'S DATES ARE ITS OWN (Acceptance 3) ── P4 is a section a day behind: its assigned date
     typed first and read before anything else moves, then its due date picked. P6's assigned typed. */
  await pick('[data-assignment-copy-assigned="' + P4 + '"]', '2026-11-06', 'input');
  const p4Assigned = await evalJs(READ349);
  await pick('[data-assignment-copy-due="' + P4 + '"]', '2026-11-13', 'change');
  await pick('[data-assignment-copy-assigned="' + P6 + '"]', '2026-11-04', 'input');
  const perLine = await evalJs(READ349);
  const a4 = lineOf(p4Assigned, P4), b2 = lineOf(perLine, P2), b4 = lineOf(perLine, P4), b6 = lineOf(perLine, P6);
  check('WO-3.49: changing P4\'s assigned date leaves P4\'s due date where it was; each line\'s dates are its '
    + 'own — P4 2026-11-06 / 2026-11-13, P6 2026-11-04 / 2026-11-12, P2 still on the source\'s — and the '
    + 'source line has not moved',
    !!a4 && a4.assigned === '2026-11-06' && a4.due === '2026-11-12'
      && b4.assigned === '2026-11-06' && b4.due === '2026-11-13'
      && b6.assigned === '2026-11-04' && b6.due === '2026-11-12'
      && b2.assigned === '2026-11-05' && b2.due === '2026-11-12'
      && perLine.source.assigned === '2026-11-05' && perLine.source.due === '2026-11-12'
      && perLine.button === 'Copy into 3 classes',
    JSON.stringify({ afterAssigned: a4 && [a4.assigned, a4.due],
      lines: [b2, b4, b6].map((l) => l && [l.id, l.assigned, l.due]), source: perLine.source }));

  /* ── THE SOURCE LINE: HELD, FOLLOWED, AND NAMED ON THE CONFIRM (Acceptance 4, 5, 6) ── */
  await pick('[data-assignment-copy-source="due"]', '2026-11-19', 'input');
  await flush();
  const dueMoved = await evalJs(READ349);
  const docDueMoved = await evalJs(DOC349);
  check('WO-3.49: changing the source\'s due date moves every line still on the old date (P2, P6) and not '
    + 'the line whose due date was changed by hand (P4), and moves no assigned date',
    lineOf(dueMoved, P2).due === '2026-11-19' && lineOf(dueMoved, P6).due === '2026-11-19'
      && lineOf(dueMoved, P4).due === '2026-11-13'
      && lineOf(dueMoved, P2).assigned === '2026-11-05' && lineOf(dueMoved, P4).assigned === '2026-11-06'
      && lineOf(dueMoved, P6).assigned === '2026-11-04'
      && lineOf(dueMoved, P2).sub === 'Q2, from its due date',
    JSON.stringify(dueMoved.lines.filter((l) => l.on).map((l) => [l.id, l.assigned, l.due])));
  check('WO-3.49: a source edit is held, not written — `rev` unmoved and the source byte-identical after a '
    + 'flush — and the confirm now reads "Save WO-3.49 English I P1 and copy into 3 classes"',
    docDueMoved.rev === docBefore349.rev && docDueMoved.essay === docBefore349.essay
      && dueMoved.button === SAVE + 'copy into 3 classes' && dueMoved.disabled === false,
    'rev ' + docBefore349.rev + ' -> ' + docDueMoved.rev + ', button ' + JSON.stringify(dueMoved.button));
  await pick('[data-assignment-copy-source="assigned"]', '2026-11-02', 'input');
  const asMoved = await evalJs(READ349);
  check('WO-3.49: changing the source\'s assigned date moves every line still on the old one (P2) and not '
    + 'the lines whose assigned date was changed by hand (P4, P6), and moves no due date',
    lineOf(asMoved, P2).assigned === '2026-11-02' && lineOf(asMoved, P4).assigned === '2026-11-06'
      && lineOf(asMoved, P6).assigned === '2026-11-04'
      && lineOf(asMoved, P2).due === '2026-11-19' && lineOf(asMoved, P4).due === '2026-11-13',
    JSON.stringify(asMoved.lines.filter((l) => l.on).map((l) => [l.id, l.assigned, l.due])));
  /* "Exactly when the source has changed": both dates put back, and the confirm goes back with them. */
  await pick('[data-assignment-copy-source="assigned"]', '2026-11-05', 'input');
  await pick('[data-assignment-copy-source="due"]', '2026-11-12', 'change');
  const putBack = await evalJs(READ349);
  await pick('[data-assignment-copy-source="due"]', '2026-11-19', 'input');
  const again = await evalJs(READ349);
  check('WO-3.49: the confirm says it saves the source exactly when the source has changed — with both '
    + 'dates put back it reads "Copy into 3 classes" again, and the following lines came back with them',
    putBack.button === 'Copy into 3 classes' && lineOf(putBack, P2).assigned === '2026-11-05'
      && lineOf(putBack, P2).due === '2026-11-12'
      && again.button === SAVE + 'copy into 3 classes' && lineOf(again, P2).due === '2026-11-19',
    JSON.stringify({ putBack: putBack.button, again: again.button }));

  /* ── BLOCKED LINES (Acceptance 2) ── */
  await tick(P5); await tick(P3); await tick(P7);
  await pick('[data-assignment-copy-due="' + P7 + '"]', '2026-11-10', 'input');
  const blocked = await evalJs(READ349);
  const k5 = lineOf(blocked, P5), k3 = lineOf(blocked, P3), k7 = lineOf(blocked, P7);
  check('WO-3.49: a line no date can place is blocked and says why on its own amber line — P5 has no terms, '
    + 'P3\'s terms have no dates, P7\'s due date (Nov 10) falls between its Q1 and Q2 — and the confirm is '
    + 'disabled while any of them is ticked',
    k5.sub === 'no terms yet' && /WO-3\.49 English III P5 has no terms/.test(k5.flag) && /untick it/.test(k5.flag)
      && k3.sub === 'no term dates yet' && /terms has its dates typed in/.test(k3.flag)
      && k7.sub === 'no term holds its due date'
      && /Its due date, Nov 10, falls between Q1 and Q2/.test(k7.flag) && /Change the date/.test(k7.flag)
      && blocked.disabled === true && blocked.button === SAVE + 'copy into 6 classes',
    JSON.stringify([k5, k3, k7].map((l) => l && { id: l.id, sub: l.sub, flag: l.flag.slice(0, 90) })
      .concat([{ button: blocked.button, disabled: blocked.disabled }])));
  await clickSel('#assignmentCopyBtn');
  await flush();
  const refused = await evalJs(DOC349);
  const stillOpen = await evalJs(READ349);
  check('WO-3.49: pressing the confirm while a blocked line is ticked writes nothing — no copy and no '
    + 'source edit, `rev` unmoved after a flush — and leaves the dialog open',
    refused.rev === docBefore349.rev && refused.assignments.length === docBefore349.assignments.length
      && refused.essay === docBefore349.essay && stillOpen.open,
    'rev ' + docBefore349.rev + ' -> ' + refused.rev);
  /* P7 with no due date falls back to its assigned date — in the gap too, then with no date at all,
     then placed by an assigned date inside its Q2. */
  await clearOn('[data-assignment-copy-due="' + P7 + '"]');
  const byAssigned = await evalJs(READ349);
  await clearOn('[data-assignment-copy-assigned="' + P7 + '"]');
  const noDate = await evalJs(READ349);
  await pick('[data-assignment-copy-assigned="' + P7 + '"]', '2026-11-17', 'input');
  const placed7 = await evalJs(READ349);
  check('WO-3.49: a blank due date is placed by the assigned date — P7 Cleared falls back to its assigned '
    + 'Nov 5, still in the gap and saying so; with no date at all it says nothing places it; with an '
    + 'assigned date of Nov 17 it reads "Q2, from its assigned date" and its amber line is gone',
    lineOf(byAssigned, P7).due === '' && lineOf(byAssigned, P7).sub === 'no term holds its assigned date'
      && /It has no due date, and its assigned date, Nov 5, falls between Q1 and Q2/.test(lineOf(byAssigned, P7).flag)
      && lineOf(noDate, P7).sub === 'no date to place it'
      && /no due date and no assigned date/.test(lineOf(noDate, P7).flag)
      && lineOf(placed7, P7).sub === 'Q2, from its assigned date' && lineOf(placed7, P7).flag === ''
      && lineOf(placed7, P7).due === '' && lineOf(placed7, P7).cat === P7_ESSAYS,
    JSON.stringify([byAssigned, noDate, placed7].map((s) => { const l = lineOf(s, P7);
      return { sub: l.sub, due: l.due, assigned: l.assigned, flag: l.flag.slice(0, 70) }; })));
  await tick(P5); await tick(P3);
  const unblocked = await evalJs(READ349);
  check('WO-3.49: unticking the two blocked classes turns their lines back into "Not copied" and enables the '
    + 'confirm — "Save WO-3.49 English I P1 and copy into 4 classes" — with every other line\'s edits kept',
    !lineOf(unblocked, P5).on && lineOf(unblocked, P5).skip === 'Not copied' && !lineOf(unblocked, P3).on
      && unblocked.disabled === false && unblocked.button === SAVE + 'copy into 4 classes'
      && lineOf(unblocked, P4).due === '2026-11-13' && lineOf(unblocked, P7).assigned === '2026-11-17',
    JSON.stringify({ button: unblocked.button, disabled: unblocked.disabled }));

  /* ── THE WRITE ── */
  await clickSel('#assignmentCopyBtn');
  const said349 = await liveSays(/^Saved /);
  await flush();
  const afterCopy = await evalJs(DOC349);
  const beforeIds = docBefore349.assignments.map((a) => a.id);
  const made = afterCopy.assignments.filter((a) => beforeIds.indexOf(a.id) === -1);
  const madeIn = (id) => made.filter((a) => a.classId === id)[0] || null;
  const m2 = madeIn(P2), m4 = madeIn(P4), m6 = madeIn(P6), m7 = madeIn(P7);
  const closed349 = await evalJs(READ349);
  check('WO-3.49: a copy\'s termId is the target\'s term holding its due date — the source is due in Q2 '
    + '(2026-11-19), and the copy into P2, which has a dated Q1 and Q2, lands in Q2 (tm349_p2b), as do P4\'s; '
    + 'P6\'s lands in its one year-long term, and P7\'s, with no due date, in the Q2 holding its assigned date',
    !!m2 && m2.termId === 'tm349_p2b' && !!m4 && m4.termId === 'tm349_p4b'
      && !!m6 && m6.termId === 'tm349_p6' && !!m7 && m7.termId === 'tm349_p7b',
    JSON.stringify(made.map((a) => ({ classId: a.classId, termId: a.termId, assigned: a.assigned, due: a.due }))));
  check('WO-3.49: confirming writes exactly four copies, one per ticked line, each a new id with no scores '
    + 'entry, and each line\'s assigned and due written to that copy only — P2 2026-11-05 / 2026-11-19, P4 '
    + '2026-11-06 / 2026-11-13, P6 2026-11-04 / 2026-11-19, P7 2026-11-17 / blank — none for an unticked class',
    made.length === 4 && new Set(made.map((a) => a.id)).size === 4 && made.every((a) => a.id !== ESSAY)
      && m2.assigned === '2026-11-05' && m2.due === '2026-11-19'
      && m4.assigned === '2026-11-06' && m4.due === '2026-11-13'
      && m6.assigned === '2026-11-04' && m6.due === '2026-11-19'
      && m7.assigned === '2026-11-17' && m7.due === ''
      && made.every((a) => afterCopy.scoreKeys.indexOf(a.id) === -1)
      && made.every((a) => [P3, P5].indexOf(a.classId) === -1)
      && afterCopy.essayScores === docBefore349.essayScores && !closed349.open,
    JSON.stringify(made.map((a) => ({ classId: a.classId, assigned: a.assigned, due: a.due }))));
  check('WO-3.49: the copy into P2 is filed under P2\'s OWN id for "Essays", P7\'s under P7\'s, P4\'s and P6\'s '
    + 'under no category, no copy carries the source\'s categoryId, and each holds exactly the eight fields '
    + 'an assignment has, with the source\'s points and the one name',
    m2.categoryId === P2_ESSAYS && m7.categoryId === P7_ESSAYS && m4.categoryId === '' && m6.categoryId === ''
      && made.every((a) => a.categoryId !== SRC_ESSAYS)
      && made.every((a) => a.points === 50 && a.name === 'WO-3.49 Personal narrative'
        && Object.keys(a).sort().join() === 'assigned,categoryId,classId,due,id,name,points,termId'),
    JSON.stringify(made.map((a) => ({ classId: a.classId, categoryId: a.categoryId, keys: Object.keys(a).length }))));
  const essayAfter = JSON.parse(afterCopy.essay);
  const essayBefore = JSON.parse(docBefore349.essay);
  check('WO-3.49: the source\'s held edit is written on confirm in the SAME update() as the copies — `rev` '
    + 'moved by exactly one — its due date now 2026-11-19, everything else as it was, its termId kept (Q2 '
    + 'already holds that date; WO-3.50 moves a source whose due date leaves its term)',
    afterCopy.rev === docBefore349.rev + 1 && essayAfter.due === '2026-11-19'
      && JSON.stringify(Object.assign({}, essayAfter, { due: essayBefore.due })) === docBefore349.essay
      && essayAfter.termId === 'tm349_src2',
    'rev ' + docBefore349.rev + ' -> ' + afterCopy.rev + ', source ' + afterCopy.essay);
  check('WO-3.49: it announces once, naming the source because it was saved: "Saved WO-3.49 Personal '
    + 'narrative in WO-3.49 English I P1, and copied … into P2, P4, P6 and P7 with no scores on them."',
    said349 === 'Saved WO-3.49 Personal narrative in ' + NAMES[SRC] + ', and copied WO-3.49 Personal narrative into '
      + listed([P2, P4, P6, P7]) + ' with no scores on them.',
    JSON.stringify(said349));

  /* ── A BLANK SOURCE DUE: EVERY LINE BLANK, PLACED BY THE ASSIGNED DATE ── */
  await clickSel('#assignmentsView [data-assignment-duplicate="' + BLANK + '"]');
  await sleep(150);
  await tick(P2);
  const blank = await evalJs(READ349);
  const docPreBlank = await evalJs(DOC349);
  await clickSel('#assignmentCopyBtn');
  const saidBlank = await liveSays(/^Copied /);
  await flush();
  const afterBlank = await evalJs(DOC349);
  const madeBlank = afterBlank.assignments.filter((a) => docPreBlank.assignments.every((b) => b.id !== a.id));
  check('WO-3.49: duplicating an assignment with no due date starts the line blank and places it by the '
    + 'assigned date — "Q2, from its assigned date" — and the copy is written into P2\'s Q2 with no due date; '
    + 'an untouched source writes nothing of its own and the announcement does not say it was saved',
    lineOf(blank, P2).due === '' && lineOf(blank, P2).assigned === '2026-11-03'
      && lineOf(blank, P2).sub === 'Q2, from its assigned date'
      && blank.button === 'Copy into ' + NAMES[P2]
      && madeBlank.length === 1 && madeBlank[0].classId === P2 && madeBlank[0].termId === 'tm349_p2b'
      && madeBlank[0].due === '' && madeBlank[0].assigned === '2026-11-03'
      && afterBlank.rev === docPreBlank.rev + 1
      && JSON.stringify(afterBlank.assignments.filter((a) => a.id === BLANK))
        === JSON.stringify(docPreBlank.assignments.filter((a) => a.id === BLANK))
      && /^Copied WO-3\.49 Quiz 1 into /.test(saidBlank),
    JSON.stringify({ line: lineOf(blank, P2), made: madeBlank, said: saidBlank }));

  /* ── CANCEL, CLOSE AND ESCAPE DROP THE SOURCE'S HELD EDITS (Acceptance 4, 5) ── each after an edit to
     all three of the source's fields and a ticked line, each read after a flush, because update() only
     schedules a save (WO-5.3's harness). Each reopening must show the source as the document has it. */
  const docPreDismiss = await evalJs(DOC349);
  const dismissals = [];
  let follows = null;
  for (const how of ['Cancel', 'Close', 'Escape']) {
    await closeIfOpen349();
    await clickSel('#assignmentsView [data-assignment-duplicate="' + ESSAY + '"]');
    await sleep(150);
    const fresh = await evalJs(READ349);
    await pick('[data-assignment-copy-source="due"]', '2026-12-01', 'input');
    await pick('[data-assignment-copy-source="assigned"]', '2026-11-30', 'input');
    const untickedSave = await evalJs(READ349);
    await tick(P2);
    await pick('[data-assignment-copy-source="categoryId"]', 'k349_src_quiz', 'change');
    const withCat = await evalJs(READ349);
    if (how === 'Cancel') follows = { cat: lineOf(withCat, P2).cat, due: lineOf(withCat, P2).due };
    if (how === 'Cancel') await clickSel('[data-assignment-copy-cancel]');
    else if (how === 'Close') await clickSel('#assignmentCopyModal [data-modal-close]');
    else {
      await evalJs("document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); 1");
      await sleep(150);
    }
    await flush();
    const after = await evalJs(DOC349);
    const st = await evalJs(READ349);
    dismissals.push({ how, freshSource: fresh.source && [fresh.source.cat, fresh.source.assigned, fresh.source.due],
      freshTicked: fresh.lines.filter((l) => l.on).length,
      untickedButton: untickedSave.button, untickedDisabled: untickedSave.disabled,
      catButton: withCat.button, rev: after.rev, count: after.assignments.length,
      essaySame: after.essay === docPreDismiss.essay, open: st.open });
  }
  const docSource = JSON.parse(docPreDismiss.essay);
  check('WO-3.49: with nothing ticked the confirm stays disabled even though the source has changed, and '
    + 'reads "Save WO-3.49 English I P1 and copy into other classes"; ticking one makes it "… copy into '
    + 'WO-3.49 English I P2"',
    dismissals.length === 3 && dismissals.every((d) => d.untickedDisabled === true
      && d.untickedButton === SAVE + 'copy into other classes'
      && d.catButton === SAVE + 'copy into ' + NAMES[P2]),
    JSON.stringify(dismissals.map((d) => [d.untickedButton, d.untickedDisabled, d.catButton])));
  check('WO-3.49: Cancel, the close button and Escape each leave the source byte-identical after three held '
    + 'edits — `rev` and the assignment count unmoved after a flush — and each reopening shows the source '
    + 'as the document has it, with nothing ticked',
    dismissals.every((d) => d.rev === docPreDismiss.rev && d.count === docPreDismiss.assignments.length
      && d.essaySame && d.open === false && d.freshTicked === 0
      && JSON.stringify(d.freshSource) === JSON.stringify([docSource.categoryId, docSource.assigned, docSource.due])),
    JSON.stringify(dismissals.map((d) => ({ how: d.how, rev: d.rev, same: d.essaySame, src: d.freshSource })))
      + ' against rev ' + docPreDismiss.rev);
  check('WO-3.49: an untouched line follows the source\'s category by NAME — P2, ticked before the source moved '
    + 'to Quizzes, moves to P2\'s own Quizzes id — and was proposed on the source\'s held due date',
    !!follows && follows.cat === P2_QUIZ && follows.due === '2026-12-01', JSON.stringify(follows));

  /* ── THE SOURCE LINE'S TWO CLEARS, PRESSED (WO-3.51) ── WO-3.49 drew them and this block only ever
     measured them for fit; nothing pressed one. Each press is a click on the source line's own
     `[data-date-clear]`, the way clearOn() presses P7's — never `.value = ''` and an event, the path
     WO-1.47 and WO-1.48 ruled out. A source assignment of its own, so the ESSAY and BLANK rows the
     blocks either side read are left exactly as they were; planted through the seam and drawn by going
     back onto the list, because no screen repaints on a store write. Two lines ticked, each touched in
     the OTHER field — P2's assigned typed, P6's due typed — so each Clear has one line that follows it
     and one that keeps its own date. What term a blank-due SOURCE falls back to is WO-3.50's ruling and
     is asserted nowhere here; this fences the path, not what is behind it. */
  const A351 = 'a351_reading';
  await closeIfOpen349();
  await evalJs(`(async function(){ var s = window.planbook.store;
    s.update(function(doc){ doc.assignments.push({ id:'${A351}', classId:'${SRC}', termId:'tm349_src2',
      categoryId:'${SRC_ESSAYS}', name:'WO-3.51 Close reading', points:20,
      assigned:'2026-11-05', due:'2026-11-12' }); });
    await s.flush(); return 1; })()`);
  await toSourceList();
  const src351 = (d) => JSON.stringify(d.assignments.filter((a) => a.id === A351)[0]);
  const WHOLE351 = 'JSON.stringify(window.planbook.store.getDoc())';
  const docPre351 = await evalJs(DOC349);
  const wholePre351 = await evalJs(WHOLE351);
  await clickSel('#assignmentsView [data-assignment-duplicate="' + A351 + '"]');
  await sleep(150);
  await tick(P2); await tick(P6);
  await pick('[data-assignment-copy-assigned="' + P2 + '"]', '2026-11-06', 'input');
  await pick('[data-assignment-copy-due="' + P6 + '"]', '2026-11-20', 'input');
  const pre351 = await evalJs(READ349);
  await clearOn('[data-assignment-copy-source="due"]');
  await sleep(150);
  const dueCleared = await evalJs(READ349);
  await flush();
  const docDueCleared = await evalJs(DOC349);
  await clearOn('[data-assignment-copy-source="assigned"]');
  await sleep(150);
  const asCleared = await evalJs(READ349);
  await flush();
  const docAsCleared = await evalJs(DOC349);
  const dates351 = (st) => ({ source: st.source && [st.source.cat, st.source.assigned, st.source.due],
    lines: st.lines.filter((l) => l.on).map((l) => [l.id, l.assigned, l.due]), button: st.button });
  check('WO-3.51: the source\'s due Clear, pressed, empties the source\'s due field and only that field — '
    + 'its assigned date and category stay — and the untouched due date on P2 follows it to blank while P6, '
    + 'whose due date was changed by hand, keeps 2026-11-20; no assigned date moves',
    !!pre351.source && pre351.source.due === '2026-11-12' && lineOf(pre351, P2).due === '2026-11-12'
      && !!dueCleared.source && dueCleared.source.due === ''
      && dueCleared.source.assigned === '2026-11-05' && dueCleared.source.cat === SRC_ESSAYS
      && lineOf(dueCleared, P2).due === '' && lineOf(dueCleared, P6).due === '2026-11-20'
      && lineOf(dueCleared, P2).assigned === '2026-11-06' && lineOf(dueCleared, P6).assigned === '2026-11-05',
    JSON.stringify({ before: dates351(pre351), after: dates351(dueCleared) }));
  check('WO-3.51: the source\'s assigned Clear, pressed, empties the source\'s assigned field and only that '
    + 'field — its due date stays blank and its category stays — and the untouched assigned date on P6 '
    + 'follows it to blank while P2, whose assigned date was changed by hand, keeps 2026-11-06; no due date moves',
    !!asCleared.source && asCleared.source.assigned === '' && asCleared.source.due === ''
      && asCleared.source.cat === SRC_ESSAYS
      && lineOf(asCleared, P6).assigned === '' && lineOf(asCleared, P2).assigned === '2026-11-06'
      && lineOf(asCleared, P2).due === '' && lineOf(asCleared, P6).due === '2026-11-20',
    JSON.stringify(dates351(asCleared)));
  check('WO-3.51: neither source Clear writes — after each press and a flush `rev` is unmoved and the source '
    + 'in the document is byte-identical — and both are held edits the confirm names: "Save WO-3.49 '
    + 'English I P1 and copy into 2 classes"',
    docDueCleared.rev === docPre351.rev && docAsCleared.rev === docPre351.rev
      && src351(docDueCleared) === src351(docPre351) && src351(docAsCleared) === src351(docPre351)
      && pre351.button === 'Copy into 2 classes'
      && dueCleared.button === SAVE + 'copy into 2 classes' && asCleared.button === SAVE + 'copy into 2 classes',
    'rev ' + docPre351.rev + ' -> ' + docDueCleared.rev + ' -> ' + docAsCleared.rev + ', buttons '
      + JSON.stringify([pre351.button, dueCleared.button, asCleared.button]));
  await clickSel('[data-assignment-copy-cancel]');
  await sleep(150);
  await flush();
  const wholeCancel351 = await evalJs(WHOLE351);
  const cancelled351 = await evalJs(READ349);
  await clickSel('#assignmentsView [data-assignment-duplicate="' + A351 + '"]');
  await sleep(150);
  const reopened351 = await evalJs(READ349);
  check('WO-3.51: after both source Clears, Cancel leaves the whole document byte-identical to before the '
    + 'dialog opened, after a flush, and reopening shows the source\'s stored dates (2026-11-05 / '
    + '2026-11-12) with nothing ticked',
    !cancelled351.open && wholeCancel351 === wholePre351
      && reopened351.open && !!reopened351.source && reopened351.source.assigned === '2026-11-05'
      && reopened351.source.due === '2026-11-12' && reopened351.source.cat === SRC_ESSAYS
      && reopened351.lines.every((l) => !l.on),
    JSON.stringify({ same: wholeCancel351 === wholePre351, lengths: [wholePre351.length, wholeCancel351.length],
      reopened: reopened351.source && [reopened351.source.assigned, reopened351.source.due] }));
  /* The confirm after a source Clear: the due date only, both lines untouched, so each follows to a
     blank due date and is placed by the assigned date it still shares with the source. The SOURCE does
     not keep its blank since WO-3.50: its ruling 3 has a blank due date take the assigned date when it
     is saved, and ruling 6 holds the source line to the editor's rule — so the confirm writes 2026-11-05
     into the source's due date, which places it in Q2, where it already is. The copies are WO-3.49's and
     keep theirs blank. This check asserted the blank until then; it was rewritten for the ruling, not
     for a defect. */
  await tick(P2); await tick(P6);
  await clearOn('[data-assignment-copy-source="due"]');
  await sleep(150);
  const toSave351 = await evalJs(READ349);
  const docPreSave351 = await evalJs(DOC349);
  await clickSel('#assignmentCopyBtn');
  await flush();
  const docSaved351 = await evalJs(DOC349);
  const saved351 = await evalJs(READ349);
  const before351 = JSON.parse(src351(docPreSave351));
  const after351 = JSON.parse(src351(docSaved351) || 'null');
  const made351 = docSaved351.assignments.filter((a) => docPreSave351.assignments.every((b) => b.id !== a.id));
  check('WO-3.51: after the source\'s due Clear the confirm reads "Save WO-3.49 English I P1 and copy into 2 '
    + 'classes" and saves the source with its assigned date, 2026-11-05, as its due date (WO-3.50 ruling 3) '
    + 'and nothing else changed — its term still Q2 — in the SAME update() as the two copies — `rev` +1 — each '
    + 'copy following to a blank due date on 2026-11-05',
    toSave351.button === SAVE + 'copy into 2 classes' && toSave351.disabled === false
      && docPreSave351.rev === docPre351.rev && docSaved351.rev === docPreSave351.rev + 1
      && !!after351 && after351.due === '2026-11-05' && after351.termId === 'tm349_src2'
      && JSON.stringify(Object.assign({}, after351, { due: before351.due, termId: before351.termId }))
        === JSON.stringify(before351)
      && made351.length === 2 && made351.map((a) => a.classId).sort().join() === [P2, P6].sort().join()
      && made351.every((a) => a.due === '' && a.assigned === '2026-11-05' && a.name === 'WO-3.51 Close reading')
      && !saved351.open,
    JSON.stringify({ button: toSave351.button, rev: [docPre351.rev, docPreSave351.rev, docSaved351.rev],
      source: after351, copies: made351.map((a) => [a.classId, a.assigned, a.due]) }));

  /* ── THE SOURCE'S CATEGORY AND ASSIGNED DATE REACH THE DOCUMENT ON CONFIRM TOO ── the write above
     carried a due date only. Here the other two fields are changed on the source line and confirmed. */
  await closeIfOpen349();
  await clickSel('#assignmentsView [data-assignment-duplicate="' + BLANK + '"]');
  await sleep(150);
  await tick(P2);
  await pick('[data-assignment-copy-source="categoryId"]', SRC_ESSAYS, 'change');
  await pick('[data-assignment-copy-source="assigned"]', '2026-11-04', 'input');
  const docPreSave = await evalJs(DOC349);
  const preSaveLine = await evalJs(READ349);
  await clickSel('#assignmentCopyBtn');
  await flush();
  const afterSave = await evalJs(DOC349);
  const blankBefore = docPreSave.assignments.filter((a) => a.id === BLANK)[0];
  const blankAfter = afterSave.assignments.filter((a) => a.id === BLANK)[0];
  const savedCopy = afterSave.assignments.filter((a) => docPreSave.assignments.every((b) => b.id !== a.id));
  /* The source here has no due date, so since WO-3.50 the confirm also writes its new assigned date into
     its due date (that work order's ruling 3; ruling 6 holds the source line to it) — 2026-11-04, in Q2,
     where it already is. Until then this check asserted the due date stayed blank. */
  check('WO-3.49: a change to the source\'s category and assigned date is held until the confirm and written '
    + 'by it, in the same update() as the copy — `rev` +1 — the blank due date taking the new assigned date '
    + '(WO-3.50) and the termId untouched; the untouched P2 line followed both',
    preSaveLine.button === SAVE + 'copy into ' + NAMES[P2] && docPreSave.rev === afterSave.rev - 1
      && JSON.stringify(blankBefore) === JSON.stringify(docPreBlank.assignments.filter((a) => a.id === BLANK)[0])
      && blankAfter.categoryId === SRC_ESSAYS && blankAfter.assigned === '2026-11-04'
      && blankAfter.due === '2026-11-04' && blankAfter.termId === 'tm349_src2'
      && savedCopy.length === 1 && savedCopy[0].classId === P2 && savedCopy[0].categoryId === P2_ESSAYS
      && savedCopy[0].assigned === '2026-11-04' && savedCopy[0].termId === 'tm349_p2b',
    JSON.stringify({ button: preSaveLine.button, rev: [docPreSave.rev, afterSave.rev], source: blankAfter,
      copy: savedCopy }));

  /* ── THE CREATE DOOR ── */
  await closeIfOpen349();
  await clickSel('#assignmentsView [data-assignment-new]');
  await sleep(150);
  const doorShown = await evalJs(`(function(){ var b = document.getElementById('assignmentCopyDoor');
    return { exists: !!b, hidden: b ? b.classList.contains('hidden') : null,
      w: b ? b.getBoundingClientRect().width : 0, text: b ? b.textContent : '',
      editorOpen: !document.getElementById('assignmentModal').classList.contains('hidden'),
      cancelShown: !document.getElementById('assignmentCreateCancel').classList.contains('hidden') }; })()`);
  await evalJs(`(function(){ var f = document.querySelector('#assignmentFields [data-assignment-field="name"]');
    f.value = 'WO-3.49 Essay 3'; f.dispatchEvent(new Event('input', { bubbles: true })); return 1; })()`);
  await sleep(150);
  const created = await evalJs(`(function(){ var d = window.planbook.store.getDoc();
    var a = d.assignments.filter(function(x){ return x.classId === '${SRC}' && x.name === 'WO-3.49 Essay 3'; });
    return a.length === 1 ? JSON.parse(JSON.stringify(a[0])) : null; })()`);
  await clickSel('#assignmentCopyDoor');
  await sleep(150);
  const fromCreate = await evalJs(READ349);
  check('WO-3.48: during a create, with other active classes, the editor shows "Copy into other classes…" '
    + 'beside Done, alongside Cancel',
    doorShown.exists && doorShown.hidden === false && doorShown.w > 0 && doorShown.editorOpen
      && doorShown.cancelShown && doorShown.text === 'Copy into other classes…',
    JSON.stringify(doorShown));
  check('WO-3.49: the create door closes the editor and opens the list on the NEW assignment — its name, the '
    + 'lead saying each copy stays as it is if this one changes — with the source heading the list and no '
    + 'tick on it, nothing ticked, and the source\'s own class not offered',
    !!created && fromCreate.open && !fromCreate.editorOpen && fromCreate.title === 'Copy into other classes'
      && fromCreate.name === 'WO-3.49 Essay 3' && /“WO-3\.49 Essay 3”/.test(fromCreate.lead)
      && /stays as it is if you change this one later/.test(fromCreate.lead)
      && !!fromCreate.source && fromCreate.source.index === 1 && fromCreate.source.id === SRC
      && fromCreate.source.ticks === 0
      && fromCreate.lines.every((l) => l.id !== SRC && !l.on && l.pressed === 'false')
      && fromCreate.lines.length === offered.length && fromCreate.disabled === true,
    JSON.stringify({ created: !!created, title: fromCreate.title, name: fromCreate.name,
      source: fromCreate.source, lead: fromCreate.lead.slice(0, 120) }));
  /* The new assignment is dated today (WO-3.17), so its copy's term is the one holding TODAY in P2:
     Q1 on a real-clock run in October, Q2 under --today=2026-11-10. Worked out from the fixture's dates
     here, not asked of the app. Outside both quarters the line must say no term holds it. */
  const wantTerm = nodeToday >= Q1[0] && nodeToday <= Q1[1] ? { id: 'tm349_p2a', label: 'Q1' }
    : nodeToday >= Q2[0] && nodeToday <= Q2[1] ? { id: 'tm349_p2b', label: 'Q2' } : null;
  await tick(P2);
  const createLine = await evalJs(READ349);
  await clickSel('#assignmentCopyBtn');
  await flush();
  const createCopy = await evalJs(`(function(){ var d = window.planbook.store.getDoc();
    return { src: d.assignments.filter(function(a){ return a.id === ${JSON.stringify(created && created.id)}; }).length,
      p2: d.assignments.filter(function(a){ return a.classId === '${P2}' && a.name === 'WO-3.49 Essay 3'; })
        .map(function(a){ return JSON.parse(JSON.stringify(a)); }) }; })()`);
  check('WO-3.49: from the create door, a copy dated today goes into the term of P2 that holds today ('
    + (wantTerm ? wantTerm.label : 'none') + ' on ' + nodeToday + ') — its line said so before the tap — and '
    + 'the new assignment itself is kept: the door is not the editor\'s Cancel',
    !!created && created.due === nodeToday && created.assigned === nodeToday
      && (wantTerm
        ? lineOf(createLine, P2).sub === wantTerm.label + ', from its due date'
          && createCopy.src === 1 && createCopy.p2.length === 1 && createCopy.p2[0].id !== created.id
          && createCopy.p2[0].termId === wantTerm.id && createCopy.p2[0].due === nodeToday
          && createCopy.p2[0].categoryId === P2_ESSAYS
        : lineOf(createLine, P2).sub === 'no term holds its due date' && createCopy.p2.length === 0),
    JSON.stringify({ today: nodeToday, created: created && [created.assigned, created.due],
      sub: lineOf(createLine, P2).sub, copies: createCopy.p2.map((a) => [a.termId, a.due]) }));
  await closeIfOpen349();
  /* Since WO-3.50 the create above filed the new assignment under the term holding today and took the
     list with it — Q1 on a real October clock — and ESSAY is in Q2. Back onto Q2 the way a teacher gets
     there before its row is looked for. */
  await toSourceList();
  await clickSel('#assignmentsView [data-assignment-edit="' + ESSAY + '"]');
  await sleep(150);
  const onEdit = await evalJs(`(function(){ var b = document.getElementById('assignmentCopyDoor');
    return { editorOpen: !document.getElementById('assignmentModal').classList.contains('hidden'),
      hidden: b ? b.classList.contains('hidden') : null, w: b ? b.getBoundingClientRect().width : -1 }; })()`);
  check('WO-3.48: opening an existing row through Edit does not show "Copy into other classes…"',
    onEdit.editorOpen && onEdit.hidden === true && onEdit.w === 0, JSON.stringify(onEdit));
  await closeIfOpen349();

  /* ── ONE ACTIVE CLASS: NO DOOR, AND DUPLICATE HAS NOTHING TO OFFER ── every other active class is put
     away through the seam, and put back exactly as it was. */
  const parked = await evalJs(`(function(){ var s = window.planbook.store; var ids = [];
    s.update(function(doc){ doc.classes.forEach(function(c){
      if (c.id !== '${SRC}' && !c.archived) { c.archived = true; ids.push(c.id); } }); });
    window.planbook.classes.refreshClassBar(); return ids; })()`);
  await clickSel('#assignmentsView [data-assignment-new]');
  await sleep(150);
  const lone = await evalJs(`(function(){ var b = document.getElementById('assignmentCopyDoor');
    return { active: window.planbook.classes.getActiveClasses().length,
      editorOpen: !document.getElementById('assignmentModal').classList.contains('hidden'),
      cancelShown: !document.getElementById('assignmentCreateCancel').classList.contains('hidden'),
      hidden: b ? b.classList.contains('hidden') : null }; })()`);
  await clickSel('[data-assignment-create-cancel]');
  await clickSel('#assignmentsView [data-assignment-duplicate="' + ESSAY + '"]');
  await sleep(150);
  const loneDup = await evalJs(READ349);
  await clickSel('[data-assignment-copy-cancel]');
  await evalJs(`(function(){ var s = window.planbook.store; var ids = ${JSON.stringify(parked)};
    s.update(function(doc){ doc.classes.forEach(function(c){ if (ids.indexOf(c.id) >= 0) c.archived = false; }); });
    window.planbook.classes.refreshClassBar(); return 1; })()`);
  check('WO-3.48: with one active class, a create shows Cancel and no "Copy into other classes…"',
    parked.length >= 6 && lone.active === 1 && lone.editorOpen && lone.cancelShown && lone.hidden === true,
    JSON.stringify({ parked: parked.length, lone }));
  check('WO-3.49: with one active class, Duplicate shows the source line alone, says there is no other class '
    + 'and that a second copy in this class is made with New, and its confirm is disabled',
    loneDup.open && !!loneDup.source && loneDup.lines.length === 0 && loneDup.disabled === true
      && /no other class to copy this into/.test(loneDup.note) && /made with New/.test(loneDup.note),
    JSON.stringify({ lines: loneDup.lines.length, note: loneDup.note, disabled: loneDup.disabled }));

  /*
    ── AN ASSIGNMENT NEEDS A NAME, AND AN UNNAMED ONE TAKES ONE WHEN IT IS OPENED (WO-3.56) ──

    On this section's fixture, because both doors into the copy dialog are already driven here. Four
    assignments of its own in the source's Q2: two never named (one for the editor, one for Duplicate),
    one named that a teacher clears and closes, and one whose due date moves it, for the indigo note.
    Every document read follows a flush — update() only schedules a save, and `rev` moves when it lands.
    The note's colours are read off getComputedStyle, never off the live region: announce() draws
    nothing, and a warning nobody can see is the defect the work order's Deliverables name.

    WHAT IS NOT HERE AND IS OWED TO A HUMAN: Acceptance 7 — whether Done's refusal reads readably on
    the teaching iPad, and whether the amber note is noticed after a Close. TESTING.md carries it.
  */
  const UNTITLED = 'Untitled assignment';
  const NAMELESS = '“Untitled assignment” was saved without a name. Edit it to give it a name.';
  const NONAME = 'a356_noname', DUPE = 'a356_dupe', NAMED = 'a356_named', MOVER = 'a356_mover';
  await closeIfOpen349();
  await evalJs(`(async function(){ var s = window.planbook.store;
    s.update(function(doc){
      function a(id, name){ doc.assignments.push({ id:id, classId:'${SRC}', termId:'tm349_src2',
        categoryId:'${SRC_ESSAYS}', name:name, points:10, assigned:'2026-11-05', due:'2026-11-12' }); }
      a('${NONAME}', ''); a('${DUPE}', ''); a('${NAMED}', 'WO-3.56 Named'); a('${MOVER}', 'WO-3.56 Mover');
    });
    await s.flush(); return 1; })()`);
  await toSourceList();
  const READ356 = `(function(){ var d = window.planbook.store.getDoc();
    function byId(id){ var a = d.assignments.filter(function(x){ return x.id === id; })[0];
      return a ? JSON.parse(JSON.stringify(a)) : null; }
    var note = document.getElementById('assignmentsMoved');
    var cs = note ? getComputedStyle(note) : null;
    var err = document.getElementById('assignmentError');
    var field = document.querySelector('#assignmentFields [data-assignment-field="name"]');
    return { rev: d.rev, noname: byId('${NONAME}'), dupe: byId('${DUPE}'), named: byId('${NAMED}'),
      mover: byId('${MOVER}'),
      fresh: d.assignments.filter(function(x){ return x.classId === '${SRC}' && !/^a3(49|56)_/.test(x.id); })
        .map(function(x){ return JSON.parse(JSON.stringify(x)); }),
      all: JSON.stringify(d.assignments),
      editorOpen: !document.getElementById('assignmentModal').classList.contains('hidden'),
      fieldValue: field ? field.value : null, fieldFocused: !!field && document.activeElement === field,
      error: err && !err.classList.contains('hidden') ? err.textContent : '',
      note: note && !note.classList.contains('hidden') ? note.textContent.replace(/\\s+/g, ' ').trim() : '',
      amber: !!note && note.classList.contains('assign-moved-nameless'),
      color: cs ? cs.color : '', bg: cs ? cs.backgroundColor : '', left: cs ? cs.borderLeftColor : '',
      top: cs ? cs.borderTopColor : '' }; })()`;
  const read356 = async () => { await flush(); return evalJs(READ356); };
  const typeName = async (sel, value) => pick(sel, value, 'input');
  const EDITOR_NAME = '#assignmentFields [data-assignment-field="name"]';
  const COPY_NAME = '[data-assignment-copy-name]';
  const xClose = async () => { await clickSel('#assignmentModal .modal-header [data-modal-close]'); await sleep(200); };
  const doneBtn = async () => { await clickSel('#assignmentModal [data-assignment-done]'); await sleep(200); };
  const escape356 = async () => {
    await evalJs("document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); 1");
    await sleep(200);
  };
  const backdrop356 = async () => {
    await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: 8, y: 450, button: 'left', clickCount: 1 });
    await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: 8, y: 450, button: 'left', clickCount: 1 });
    await sleep(200);
  };
  const backToQ2 = async () => { await clickSel('#termNav [data-term-select="tm349_src2"]'); await sleep(200); };
  /* The name field typed the four ways ruling 1 cares about, the dialog read after each. */
  const nameRound = async () => {
    const r = {};
    r.ticked = await evalJs(READ349);
    await typeName(COPY_NAME, ''); r.empty = await evalJs(READ349);
    await typeName(COPY_NAME, '   '); r.spaces = await evalJs(READ349);
    await typeName(COPY_NAME, 'WO-3.56 Retyped'); r.typed = await evalJs(READ349);
    return r;
  };
  const roundOk = (r) => r.ticked.disabled === false
    && r.empty.disabled === true && /^The copy needs a name\./.test(r.empty.note)
    && r.spaces.disabled === true && /^The copy needs a name\./.test(r.spaces.note)
    && r.typed.disabled === false && !/needs a name/.test(r.typed.note);
  const roundSaid = (r) => JSON.stringify(['ticked', 'empty', 'spaces', 'typed'].map((k) =>
    [k, r[k].disabled, r[k].note.slice(0, 60)]));

  /* ── Acceptance 1, from Duplicate ── */
  const pre356dup = await read356();
  await clickSel('#assignmentsView [data-assignment-duplicate="' + ESSAY + '"]');
  await sleep(150);
  await tick(P2);
  const dupRound = await nameRound();
  await clickSel('[data-assignment-copy-cancel]');
  await sleep(150);
  const post356dup = await read356();
  /* ── and from the create door ── */
  await clickSel('#assignmentsView [data-assignment-new]');
  await sleep(150);
  await typeName(EDITOR_NAME, 'WO-3.56 Door');
  await clickSel('#assignmentCopyDoor');
  await sleep(150);
  await tick(P2);
  const doorRound = await nameRound();
  await clickSel('[data-assignment-copy-cancel]');
  await sleep(150);
  check('WO-3.56: with a class ticked, clearing the copy dialog\'s name disables the copy button and the foot '
    + 'note says the copy needs a name; typing a name enables it with no other input; a name of only spaces '
    + 'stays disabled — from Duplicate and from the create door alike, and Duplicate\'s Cancel wrote nothing',
    roundOk(dupRound) && roundOk(doorRound) && post356dup.rev === pre356dup.rev
      && post356dup.all === pre356dup.all,
    JSON.stringify({ dup: roundSaid(dupRound), door: roundSaid(doorRound),
      rev: [pre356dup.rev, post356dup.rev] }));
  await backToQ2();

  /* ── Acceptance 2: the editor names an unnamed row once, and a named one not at all ── */
  const pre356edit = await read356();
  await clickSel('#assignmentsView [data-assignment-edit="' + NONAME + '"]');
  await sleep(150);
  const opened356 = await read356();
  await xClose();
  const closed356 = await read356();
  await clickSel('#assignmentsView [data-assignment-edit="' + NONAME + '"]');
  await sleep(150);
  const reopened356 = await read356();
  await xClose();
  await clickSel('#assignmentsView [data-assignment-edit="' + NAMED + '"]');
  await sleep(150);
  const namedOpen = await read356();
  await xClose();
  const namedClosed = await read356();
  check('WO-3.56: opening the editor on an assignment with an empty stored name writes "Untitled assignment" '
    + 'once — `rev` +1, the field showing it — and opening it again, or opening a named one, writes nothing',
    pre356edit.noname.name === '' && opened356.editorOpen && opened356.noname.name === UNTITLED
      && opened356.fieldValue === UNTITLED && opened356.rev === pre356edit.rev + 1
      && closed356.rev === opened356.rev && reopened356.rev === opened356.rev
      && reopened356.noname.name === UNTITLED
      && namedOpen.editorOpen && namedOpen.fieldValue === 'WO-3.56 Named' && namedOpen.rev === reopened356.rev
      && namedClosed.rev === reopened356.rev && namedClosed.all === reopened356.all,
    JSON.stringify({ rev: [pre356edit.rev, opened356.rev, closed356.rev, reopened356.rev, namedOpen.rev,
      namedClosed.rev], name: opened356.noname.name, field: opened356.fieldValue }));

  /* ── Acceptance 3: a brand-new assignment is not affected ── */
  const pre356new = await read356();
  await clickSel('#assignmentsView [data-assignment-new]');
  await sleep(150);
  const new356 = await read356();
  await clickSel('#assignmentModal [data-assignment-create-cancel]');
  await sleep(150);
  const cancel356 = await read356();
  check('WO-3.56: + New assignment still opens the editor on an empty name field over an empty stored name, '
    + 'and Cancel still removes the row and leaves every other assignment as it was',
    new356.editorOpen && new356.fieldValue === '' && new356.fresh.length === pre356new.fresh.length + 1
      && new356.fresh.some((a) => a.name === '') && !cancel356.editorOpen
      && cancel356.all === pre356new.all,
    JSON.stringify({ field: new356.fieldValue, fresh: [pre356new.fresh.length, new356.fresh.length,
      cancel356.fresh.length], same: cancel356.all === pre356new.all }));
  await backToQ2();

  /* ── Acceptance 4: Duplicate on an unnamed row — a proposal until the button ── */
  const pre356d = await read356();
  await clickSel('#assignmentsView [data-assignment-duplicate="' + DUPE + '"]');
  await sleep(150);
  const dupOpen = await evalJs(READ349);
  await tick(P2);
  const dupTicked = await evalJs(READ349);
  await clickSel('[data-assignment-copy-cancel]');
  await sleep(150);
  const dupCancelled = await read356();
  await clickSel('#assignmentsView [data-assignment-duplicate="' + DUPE + '"]');
  await sleep(150);
  await tick(P2); await tick(P4);
  await clickSel('#assignmentCopyBtn');
  const dupCopied = await read356();
  const dupCopies = await evalJs(`(function(){ var d = window.planbook.store.getDoc();
    return d.assignments.filter(function(a){ return (a.classId === '${P2}' || a.classId === '${P4}')
      && a.points === 10 && a.assigned === '2026-11-05'; }).map(function(a){ return { classId:a.classId, name:a.name }; }); })()`);
  check('WO-3.56: Duplicate on an unnamed assignment shows "Untitled assignment" in the name field and enables '
    + 'once a class is ticked; Cancel writes nothing (`rev` unmoved, the source still unnamed); copying gives '
    + 'both copies that name and the source too, `rev` +1',
    dupOpen.open && dupOpen.name === UNTITLED && dupOpen.disabled === true && dupTicked.disabled === false
      && dupCancelled.rev === pre356d.rev && dupCancelled.all === pre356d.all && dupCancelled.dupe.name === ''
      && dupCopied.rev === pre356d.rev + 1 && dupCopied.dupe.name === UNTITLED
      && dupCopies.length === 2 && dupCopies.every((c) => c.name === UNTITLED)
      && dupCopies.some((c) => c.classId === P2) && dupCopies.some((c) => c.classId === P4),
    JSON.stringify({ name: dupOpen.name, disabled: [dupOpen.disabled, dupTicked.disabled],
      rev: [pre356d.rev, dupCancelled.rev, dupCopied.rev], source: dupCopied.dupe.name, copies: dupCopies }));
  await backToQ2();

  /* ── Acceptance 5: Done refuses a blank name; a typed name closes; Cancel still removes ── */
  await clickSel('#assignmentsView [data-assignment-new]');
  await sleep(150);
  const fieldBefore = await read356();
  await doneBtn();
  const refused356 = await read356();
  const refusedGeo = await evalJs(READ_EDITOR_MESSAGES);
  await typeName(EDITOR_NAME, '   ');
  await doneBtn();
  const refusedSpaces = await read356();
  await typeName(EDITOR_NAME, 'WO-3.56 Named on Done');
  const typedErr = await read356();
  await doneBtn();
  const doneOk = await read356();
  await backToQ2();
  await clickSel('#assignmentsView [data-assignment-new]');
  await sleep(150);
  const preCancel5 = await read356();
  await doneBtn();
  await clickSel('#assignmentModal [data-assignment-create-cancel]');
  await sleep(150);
  const cancel5 = await read356();
  check('WO-3.56: with the name blank, Done does not close — the editor says the assignment needs a name and '
    + 'the caret is in the name field, for spaces too; typing a name and pressing Done closes it as before; '
    + 'Cancel during a create with a blank name still removes the row',
    fieldBefore.editorOpen && fieldBefore.fieldValue === ''
      && refused356.editorOpen && /needs a name/.test(refused356.error) && refused356.fieldFocused
      && refusedSpaces.editorOpen && /needs a name/.test(refusedSpaces.error) && refusedSpaces.fieldFocused
      && typedErr.error === ''
      && !doneOk.editorOpen && doneOk.fresh.some((a) => a.name === 'WO-3.56 Named on Done')
      && !doneOk.fresh.some((a) => a.name === UNTITLED || a.name === '')
      && preCancel5.editorOpen && !cancel5.editorOpen
      && cancel5.fresh.length === preCancel5.fresh.length - 1 && !cancel5.fresh.some((a) => a.name === ''),
    JSON.stringify({ refused: [refused356.editorOpen, refused356.error, refused356.fieldFocused],
      spaces: [refusedSpaces.editorOpen, refusedSpaces.fieldFocused], afterType: typedErr.error,
      done: doneOk.editorOpen, fresh: [preCancel5.fresh.length, cancel5.fresh.length] }));

  /*
    ── WO-3.63: THE REFUSAL DRAWS DIRECTLY ABOVE THE EDITOR'S BUTTONS, FROM EITHER DOOR ──

    Beside WO-3.56's refusal check because it is the same refusal, now in its new place. Measured from
    the drawn boxes (READ_EDITOR_MESSAGES, tools/verify/assignments.mjs), not from DOM order: its bottom
    above the actions row's top, nothing drawn between them, nothing drawn below the row and nothing
    after it in the markup. This fixture's quarters are dated, so the term note is not showing and the
    refusal is the only message — the case with both is read beside WO-3.50's checks. Done's reading is
    the one taken above; the copy door's is taken here, on a create of its own, then Cancelled.
  */
  await backToQ2();
  await clickSel('#assignmentsView [data-assignment-new]');
  await sleep(150);
  const preDoor363 = await read356();
  await clickSel('#assignmentCopyDoor');
  await sleep(200);
  const doorGeo = await evalJs(READ_EDITOR_MESSAGES);
  const doorCopyOpen = await evalJs("!document.getElementById('assignmentCopyModal').classList.contains('hidden')");
  await clickSel('#assignmentModal [data-assignment-create-cancel]');
  await sleep(150);
  const postDoor363 = await read356();
  const refusalPlaced = (g) => g.open && !!g.err && !g.note && g.errAbove
    && Array.isArray(g.toActions) && g.toActions.length === 0
    && g.below.length === 0 && g.domAfter.length === 0 && g.focused && g.said === g.errText
    && !!g.errLook && g.errLook.color === EDITOR_RED.color && g.errLook.bg === EDITOR_RED.bg;
  check('WO-3.63: with the name blank, Done shows the refusal directly above the editor\'s buttons — its bottom '
    + 'above the actions row\'s top, nothing drawn between, nothing drawn after .modal-actions — in its red, '
    + 'spoken by the live region, the caret in the Name field; the same from Copy into other classes…, which '
    + 'opens no copy dialog, and that create\'s Cancel still removes it',
    refusalPlaced(refusedGeo)
      && refusedGeo.errText === 'This assignment needs a name. Type one in the Name field, then press Done.'
      && refusalPlaced(doorGeo) && !doorCopyOpen
      && doorGeo.errText === 'This assignment needs a name before it is copied. Type one in the Name field, '
        + 'and every copy starts from it.'
      && preDoor363.editorOpen && !postDoor363.editorOpen
      && postDoor363.fresh.length === preDoor363.fresh.length - 1,
    JSON.stringify({ done: [refusedGeo.err, refusedGeo.actions, refusedGeo.toActions, refusedGeo.below,
      refusedGeo.domAfter, refusedGeo.focused, refusedGeo.said.slice(0, 40), refusedGeo.errLook],
      door: [doorGeo.err, doorGeo.actions, doorGeo.toActions, doorGeo.below, doorGeo.domAfter, doorGeo.focused,
        doorGeo.said.slice(0, 40), doorCopyOpen] }));

  /* ── Acceptance 6: the ✕, Escape and the backdrop each close a blank name, and it takes one ── */
  const AMBER = { color: 'rgb(138, 109, 26)', bg: 'rgb(255, 248, 230)', left: 'rgb(224, 168, 0)',
    top: 'rgb(240, 223, 168)' };
  const INDIGO = { color: 'rgb(61, 79, 158)', bg: 'rgb(238, 242, 255)', left: 'rgb(91, 111, 204)',
    top: 'rgb(213, 220, 245)' };
  const isAmber = (r) => r.amber && r.note.indexOf(NAMELESS) === 0 && r.color === AMBER.color
    && r.bg === AMBER.bg && r.left === AMBER.left && r.top === AMBER.top;
  const closeBlank = async (how) => {
    await backToQ2();
    await clickSel('#assignmentsView [data-assignment-new]');
    await sleep(150);
    const before = await read356();
    await how();
    const after = await read356();
    const made = after.fresh.filter((a) => !before.fresh.some((b) => b.id === a.id));
    const mine = after.fresh.filter((a) => before.fresh.some((b) => b.id === a.id && b.name === ''
      && a.name === UNTITLED));
    return { ok: before.editorOpen && !after.editorOpen && made.length === 0 && mine.length === 1
      && isAmber(after), said: [after.editorOpen, after.note.slice(0, 90), after.color, after.bg, after.left,
      mine.length] };
  };
  const byX = await closeBlank(xClose);
  const byEsc = await closeBlank(escape356);
  const byBack = await closeBlank(backdrop356);
  /* An existing assignment whose name the teacher clears, then closes. */
  await backToQ2();
  await clickSel('#assignmentsView [data-assignment-edit="' + NAMED + '"]');
  await sleep(150);
  await typeName(EDITOR_NAME, '');
  const clearedPre = await read356();
  await xClose();
  const clearedPost = await read356();
  check('WO-3.56: with the name blank, the ✕, Escape and the backdrop each close the editor; the assignment\'s '
    + 'stored name is then "Untitled assignment" and the list\'s note reads the owner\'s sentence in amber '
    + '(the DOM and computed style); the same when an existing assignment\'s name is cleared and closed',
    byX.ok && byEsc.ok && byBack.ok
      && clearedPre.editorOpen && clearedPre.named.name === '' && !clearedPost.editorOpen
      && clearedPost.named.name === UNTITLED && isAmber(clearedPost) && clearedPost.note === NAMELESS,
    JSON.stringify({ x: byX.said, esc: byEsc.said, back: byBack.said,
      cleared: [clearedPost.editorOpen, clearedPost.named && clearedPost.named.name, clearedPost.note,
        clearedPost.color] }));
  /* The moved-work note on its own, drawn straight after an amber one: the modifier must come off. */
  await clickSel('#assignmentsView [data-assignment-edit="' + MOVER + '"]');
  await sleep(150);
  await typeName('#assignmentFields [data-assignment-field="due"]', '2026-10-20');
  await doneBtn();
  const moved356 = await read356();
  check('WO-3.56: the moved-work note on its own, drawn after the amber warning, is still indigo — no amber '
    + 'modifier, `.assign-moved`\'s own computed colours',
    !moved356.editorOpen && moved356.mover.termId === 'tm349_src1' && /moved here from/.test(moved356.note)
      && moved356.note.indexOf(NAMELESS) === -1 && !moved356.amber && moved356.color === INDIGO.color
      && moved356.bg === INDIGO.bg && moved356.left === INDIGO.left && moved356.top === INDIGO.top,
    JSON.stringify({ term: moved356.mover.termId, note: moved356.note.slice(0, 80), amber: moved356.amber,
      color: moved356.color, bg: moved356.bg, left: moved356.left }));
  await backToQ2();

  /*
    ── THE CALENDAR'S DOOR INTO THE EDITOR TAKES THE LIST TO THE ASSIGNMENT'S TERM (WO-3.57) ──

    Beside WO-3.56's checks because they are the other two doors: the name on a list row (the cleared-
    and-closed check above) and + New assignment (`byX` above). This is the third — a due date on the
    calendar — reached the way a teacher reaches it: the source's list put on one term by its tab, the
    class's own Calendar pill, the real pager to November, and the chip for that assignment.

    Three assignments of its own. CAL is filed in Q2 and due in Q2, for the arrival note and the
    stored term. CLEAR is the same shape, for a blank close. FILED is filed in Q1 with a due date in Q2
    — an old row the due-date rule has not re-filed yet (WO-3.50's no-migration) — for the Traps line:
    the list must go to Q1, where the row IS, and never to Q2, where its date is.

    THE CLOCK. openClassOn()'s arrival moves the open term to the one nearest today (WO-2.54) before the
    editor opens, so on a real October clock it lands on Q1 and under --today in November on Q2. Every
    case below is built to pass either way, because the note is judged against the term the teacher had
    open before the tap and the stored term is read after it.
  */
  const CAL = 'a357_cal', CLEAR = 'a357_clear', FILED = 'a357_filed';
  await evalJs(`(async function(){ var s = window.planbook.store;
    s.update(function(doc){
      function a(id, termId, name, due){ doc.assignments.push({ id:id, classId:'${SRC}', termId:termId,
        categoryId:'${SRC_ESSAYS}', name:name, points:10, assigned:'2026-11-16', due:due }); }
      a('${CAL}', 'tm349_src2', 'WO-3.57 Persuasive essay', '2026-11-18');
      a('${CLEAR}', 'tm349_src2', 'WO-3.57 To clear', '2026-11-19');
      a('${FILED}', 'tm349_src1', 'WO-3.57 Filed early', '2026-11-20');
    });
    await s.flush(); return 1; })()`);
  const monthIndex357 = (iso) => Number(iso.slice(0, 4)) * 12 + Number(iso.slice(5, 7));
  /* Through the real pager, capped — calendar-drawn.mjs's pageToMonth(), for the reason it gives. */
  const pageTo357 = async (iso) => {
    for (let i = 0; i < 30; i++) {
      const from = await evalJs('window.planbook.calendarView.calendarModel().from');
      const delta = monthIndex357(iso) - monthIndex357(from);
      if (delta === 0) return true;
      await clickSel('#calendarView [data-calendar-page="' + (delta < 0 ? 'earlier' : 'later') + '"]');
      await sleep(80);
    }
    return false;
  };
  const READ357 = `(function(){ var r = (${READ356});
    var tabs = Array.prototype.slice.call(document.querySelectorAll('#termNav [data-term-select]'));
    var raw = localStorage.getItem('planbook_openTermIds');
    r.view = (function(){ var e = document.querySelector('main > :not(.hidden)'); return e ? e.id : ''; })();
    r.stored = raw ? (JSON.parse(raw)['${SRC}'] || '') : '';
    r.clearName = (window.planbook.store.getDoc().assignments.filter(function(x){ return x.id === '${CLEAR}'; })[0] || {}).name;
    r.open = window.planbook.classes.getSelectedTermId();
    r.tab = tabs.filter(function(b){ return b.classList.contains('active'); })
      .map(function(b){ return b.getAttribute('data-term-select'); }).join(',');
    r.editing = (document.querySelector('#assignmentModal [data-assignment-id]') || { getAttribute: function(){ return ''; } })
      .getAttribute('data-assignment-id');
    r.rows = Array.prototype.map.call(document.querySelectorAll('#assignmentsView [data-assignment-edit]'),
      function(b){ return b.getAttribute('data-assignment-edit'); });
    return r; })()`;
  const read357 = async () => { await flush(); return evalJs(READ357); };
  /* The source's list on `termId` by its own tab, then its Calendar pill, then the chip. */
  const fromCalendar = async (termId, assignmentId) => {
    await closeIfOpen349();
    await toSourceList();
    await clickSel('#termNav [data-term-select="' + termId + '"]');
    await sleep(200);
    const before = await read357();
    await clickSel('#assignmentsView [data-screen-nav] [data-class-screen="calendar"]');
    await sleep(250);
    const reached = await pageTo357('2026-11-01');
    const chips = await evalJs(`document.querySelectorAll('#calendarGrid .calendar-chip[data-calendar-kind="assignment-due"]'
      + '[data-calendar-ref="${assignmentId}"]').length`);
    await clickSel('#calendarGrid .calendar-chip[data-calendar-kind="assignment-due"][data-calendar-ref="'
      + assignmentId + '"]');
    await sleep(250);
    const after = await read357();
    return { before, after, reached, chips };
  };
  const arrival = (name, term, verb) => 'This list has moved to ' + term + ', the term “' + name + '” is '
    + verb + ' in.';
  const isIndigo = (r) => !r.amber && r.color === INDIGO.color && r.bg === INDIGO.bg && r.left === INDIGO.left
    && r.top === INDIGO.top;
  const said357 = (t) => ({ reached: t.reached, chips: t.chips,
    before: [t.before.stored, t.before.tab], after: [t.after.view, t.after.stored, t.after.open, t.after.tab,
      t.after.editorOpen, t.after.editing], note: t.after.note, amber: t.after.amber, color: t.after.color });

  /* ── Acceptance 2: from another term, the list moves, the term is stored, and the note says so ── */
  const moveIn = await fromCalendar('tm349_src1', CAL);
  const plainClose = async () => { await xClose(); return read357(); };
  const moveClosed = await plainClose();
  check('WO-3.57: opening an assignment from the calendar while its class\'s list is open on another term '
    + 'moves the list to the assignment\'s term, stores that term as the class\'s open term '
    + '(planbook_openTermIds), and the indigo note says the list moved — the editor up on that row, and the '
    + 'row on the list behind it; a plain close leaves the note',
    moveIn.reached && moveIn.chips === 1 && moveIn.before.stored === 'tm349_src1'
      && moveIn.after.view === 'assignmentsView' && moveIn.after.editorOpen && moveIn.after.editing === CAL
      && moveIn.after.stored === 'tm349_src2' && moveIn.after.open === 'tm349_src2'
      && moveIn.after.tab === 'tm349_src2' && moveIn.after.rows.indexOf(CAL) !== -1
      && moveIn.after.note === arrival('WO-3.57 Persuasive essay', 'Q2', 'due') && isIndigo(moveIn.after)
      && !moveClosed.editorOpen && moveClosed.note === moveIn.after.note && isIndigo(moveClosed)
      && moveClosed.rev === moveIn.after.rev,
    JSON.stringify({ in: said357(moveIn), closed: [moveClosed.note, moveClosed.rev, moveIn.after.rev] }));

  /* ── and from the same term: no note, and the stored term is where it was ── */
  const stayIn = await fromCalendar('tm349_src2', CAL);
  await xClose();
  check('WO-3.57: when the list was already on the assignment\'s term, the calendar door draws no note and '
    + 'the stored term is unchanged — whatever term the arrival nearest today passed through on the way',
    stayIn.reached && stayIn.chips === 1 && stayIn.before.stored === 'tm349_src2'
      && stayIn.after.editorOpen && stayIn.after.editing === CAL
      && stayIn.after.stored === 'tm349_src2' && stayIn.after.tab === 'tm349_src2' && stayIn.after.note === '',
    JSON.stringify(said357(stayIn)));

  /* ── the Traps: the term it is FILED in, never the term its date falls in ── */
  const filedIn = await fromCalendar('tm349_src2', FILED);
  await xClose();
  check('WO-3.57: an assignment filed in Q1 with its due date in Q2 takes the list to Q1, where its row is, '
    + 'not to Q2 where its date is — and the note says "is filed in", because "is due in" would be false',
    filedIn.reached && filedIn.chips === 1 && filedIn.before.stored === 'tm349_src2'
      && filedIn.after.editorOpen && filedIn.after.editing === FILED
      && filedIn.after.stored === 'tm349_src1' && filedIn.after.tab === 'tm349_src1'
      && filedIn.after.rows.indexOf(FILED) !== -1
      && filedIn.after.note === arrival('WO-3.57 Filed early', 'Q1', 'filed') && isIndigo(filedIn.after),
    JSON.stringify(said357(filedIn)));

  /* ── Acceptance 3: a blank close from the calendar door, the list starting on another term ── */
  const blankIn = await fromCalendar('tm349_src1', CLEAR);
  await typeName(EDITOR_NAME, '');
  const blankTyped = await read357();
  await xClose();
  const blankOut = await read357();
  const clearArrival = arrival('WO-3.57 To clear', 'Q2', 'due');
  check('WO-3.57: a blank close from each door leaves the owner\'s sentence, in amber, on the list behind the '
    + 'editor — the row name and + New assignment (WO-3.56\'s checks above, re-read here) and the calendar, '
    + 'started on another term, where the arrival note follows the warning on the same line (the DOM and '
    + 'computed style, not the live region)',
    byX.ok && isAmber(clearedPost) && clearedPost.note === NAMELESS
      && blankIn.reached && blankIn.chips === 1 && blankIn.before.stored === 'tm349_src1'
      && blankIn.after.note === clearArrival && blankTyped.editorOpen && blankTyped.fieldValue === ''
      && !blankOut.editorOpen && blankOut.view === 'assignmentsView' && blankOut.tab === 'tm349_src2'
      && blankOut.rows.indexOf(CLEAR) !== -1
      && blankOut.clearName === UNTITLED
      && blankOut.note === NAMELESS + ' ' + clearArrival && isAmber(blankOut),
    JSON.stringify({ calendar: said357(blankIn), out: [blankOut.editorOpen, blankOut.tab, blankOut.note,
      blankOut.color, blankOut.bg, blankOut.left], name: blankOut.clearName }));
  await closeIfOpen349();
  await backToQ2();

  /*
    ── THE SCORES SCREEN DRAWS THE LIST'S NOTE TOO (WO-3.66) ──

    Beside WO-3.57's doors because it is the fourth: + New assignment on the Scores screen, which until
    WO-3.66 set the amber warning on a list the teacher was not looking at. The owner's ruling S1 puts
    the same line on Scores, between the past-due prompt and #scoresTop, read from the one note
    src/list-note.js keeps. Every reading below is the Scores host's DOM and computed style — never
    the live region, which draws nothing — and its place is read twice: in the markup (after
    #scoresPastDue, before #scoresTop, and not inside it) and in the drawn boxes.

    THE CLOCK. A create files under the term holding today (WO-3.50): Q1 on a real October clock, Q2
    under --today in November. HERE is that term, worked out from the fixture's dates and nodeToday
    and never asked of the app; a Scores screen opened on HERE draws the amber line alone, and one
    opened on the other term draws the warning ahead of the indigo create note (Acceptance 2). With
    no term holding today a create moves nothing, and that check says so rather than pretending.

    Two past-due assignments of its own, one in each quarter with Odette's cell blank, so the prompt
    is up for the ordering reading whenever its date has gone by; the reading says whether it was.

    WHAT IS NOT HERE AND IS OWED TO A HUMAN: Acceptance 7 — whether the line is NOTICED on Scores,
    upright on the teaching iPad after a force-quit. TESTING.md § WO-3.66 carries it.
  */
  const HERE366 = nodeToday >= Q1[0] && nodeToday <= Q1[1] ? 'tm349_src1'
    : nodeToday >= Q2[0] && nodeToday <= Q2[1] ? 'tm349_src2' : '';
  const START366 = HERE366 || 'tm349_src2';
  const THERE366 = START366 === 'tm349_src1' ? 'tm349_src2' : 'tm349_src1';
  const P2_START366 = START366 === 'tm349_src1' ? 'tm349_p2a' : 'tm349_p2b';
  const LABEL366 = { tm349_src1: 'Q1', tm349_src2: 'Q2' };
  await evalJs(`(async function(){ var s = window.planbook.store;
    s.update(function(doc){
      function a(id, termId, due){ doc.assignments.push({ id:id, classId:'${SRC}', termId:termId,
        categoryId:'${SRC_ESSAYS}', name:'WO-3.66 Past due', points:10, assigned:due, due:due }); }
      a('a366_pd1', 'tm349_src1', '2026-09-01'); a('a366_pd2', 'tm349_src2', '2026-11-02');
    });
    await s.flush(); return 1; })()`);
  const READ366 = `(function(){
    function look(id){ var e = document.getElementById(id); if (!e) return null;
      var cs = getComputedStyle(e), r = e.getBoundingClientRect();
      return { note: e.classList.contains('hidden') ? '' : e.textContent.replace(/\\s+/g, ' ').trim(),
        amber: e.classList.contains('assign-moved-nameless'), color: cs.color, bg: cs.backgroundColor,
        left: cs.borderLeftColor, top: cs.borderTopColor, h: r.height, t: r.top, b: r.bottom }; }
    var host = document.getElementById('scoresMoved'), pd = document.getElementById('scoresPastDue'),
      top = document.getElementById('scoresTop'), empty = document.getElementById('scoresEmpty');
    var pr = pd.getBoundingClientRect(), tr = top.getBoundingClientRect();
    var d = window.planbook.store.getDoc();
    return { view: (function(){ var e = document.querySelector('main > :not(.hidden)'); return e ? e.id : ''; })(),
      cls: window.planbook.classes.getSelectedClassId(), open: window.planbook.classes.getSelectedTermId(),
      editorOpen: !document.getElementById('assignmentModal').classList.contains('hidden'),
      scores: look('scoresMoved'), list: look('assignmentsMoved'),
      order: !!(pd.compareDocumentPosition(host) & 4) && !!(host.compareDocumentPosition(top) & 4)
        && !top.contains(host) && host.parentNode === top.parentNode,
      pastDue: { shown: !pd.classList.contains('hidden') && pr.height > 0, b: pr.bottom },
      topRow: { hidden: top.classList.contains('hidden'), h: tr.height, t: tr.top },
      empty: empty && !empty.classList.contains('hidden') ? empty.textContent : '',
      untitled: d.assignments.filter(function(a){ return a.name === 'Untitled assignment'; })
        .map(function(a){ return a.id + '|' + a.classId + '|' + a.termId; }) }; })()`;
  const read366 = async () => { await flush(); return evalJs(READ366); };
  const scoresPill = async () => {
    await clickSel('#assignmentsView [data-screen-nav] [data-class-screen="scores"]'); await sleep(250); };
  const listPill = async () => {
    await clickSel('#scoresView [data-screen-nav] [data-class-screen="assignments"]'); await sleep(250); };
  const toScores366 = async (termId) => {
    await closeIfOpen349();
    await toSourceList();
    await clickSel('#termNav [data-term-select="' + termId + '"]');
    await sleep(200);
    await scoresPill();
  };
  /* + New assignment on the Scores screen, then the ✕ with the name left blank. */
  const blankFromScores = async () => {
    const before = await read366();
    await clickSel('#scoresView [data-assignment-new]');
    await sleep(200);
    const opened = await read366();
    await xClose();
    const after = await read366();
    const made = after.untitled.filter((u) => before.untitled.indexOf(u) === -1);
    return { before, opened, after, made, id: made.length === 1 ? made[0].split('|')[0] : '' };
  };
  /* The S1 place: in the markup, and in the drawn boxes — under the prompt when it is up, above the
     summary row when that is up. */
  const placed366 = (r) => r.order && r.scores.h > 0
    && (!r.pastDue.shown || r.pastDue.b <= r.scores.t + 0.5)
    && (r.topRow.hidden || r.scores.b <= r.topRow.t + 0.5);
  const said366 = (r) => ({ view: r.view, open: r.open, scores: [r.scores.note.slice(0, 120), r.scores.amber,
    r.scores.color, r.scores.bg, r.scores.left, r.scores.h], list: [r.list.note.slice(0, 120), r.list.amber],
    order: r.order, pastDue: r.pastDue, top: r.topRow });

  /* ── Acceptance 1: the amber line on Scores, in its place, and the same note on the list ── */
  await toScores366(START366);
  const s1 = await blankFromScores();
  await listPill();
  const s1list = await read366();
  await scoresPill();
  const s1back = await read366();
  check('WO-3.66: a blank close from the Scores screen\'s + New assignment leaves the owner\'s sentence, in '
    + 'amber, on the Scores screen (the DOM and computed style, not the live region) — between the past-due '
    + 'prompt and the summary row, in the markup and drawn — and the list shows the same note for the same '
    + 'class and term',
    s1.before.view === 'scoresView' && s1.before.open === START366 && s1.opened.editorOpen
      && s1.made.length === 1 && s1.made[0].split('|')[2] === START366
      && !s1.after.editorOpen && s1.after.view === 'scoresView' && s1.after.open === START366
      && s1.after.scores.note === NAMELESS && isAmber(s1.after.scores) && placed366(s1.after)
      && s1.after.pastDue.shown === (nodeToday > (START366 === 'tm349_src1' ? '2026-09-01' : '2026-11-02'))
      && s1list.view === 'assignmentsView' && s1list.open === START366
      && s1list.list.note === s1.after.scores.note && isAmber(s1list.list)
      && s1back.view === 'scoresView' && s1back.scores.note === NAMELESS && isAmber(s1back.scores),
    JSON.stringify({ today: nodeToday, made: s1.made, after: said366(s1.after), list: s1list.list.note,
      back: s1back.scores.note }));

  /* ── Acceptance 3: opening the editor again takes it down on both screens ── */
  await clickSel('#scoresView [data-assignment-edit="' + s1.id + '"]');
  await sleep(200);
  const s3open = await read366();
  await xClose();
  const s3closed = await read366();
  /* ── and another term, or another class, does not draw it ── */
  const s3t = await blankFromScores();
  await clickSel('#termNav [data-term-select="' + THERE366 + '"]');
  await sleep(250);
  const s3there = await read366();
  await clickSel('#termNav [data-term-select="' + START366 + '"]');
  await sleep(250);
  const s3backTerm = await read366();
  const s3c = await blankFromScores();
  await clickSel('#classTabBar [data-class-tab="' + P4 + '"]');
  await sleep(300);
  const s3other = await read366();
  check('WO-3.66: opening the editor again clears the note from both screens — on the Scores host and the '
    + 'list\'s, with the editor still up and after it closes — and another term or another class does not '
    + 'draw it: the Scores screen on the other term, back on the first, and on another class are all bare',
    !!s1.id && s3open.editorOpen && s3open.view === 'scoresView'
      && s3open.scores.note === '' && s3open.scores.h === 0 && s3open.list.note === ''
      && !s3closed.editorOpen && s3closed.scores.note === '' && s3closed.list.note === ''
      && s3t.after.scores.note === NAMELESS && isAmber(s3t.after.scores)
      && s3there.view === 'scoresView' && s3there.open === THERE366 && s3there.scores.note === ''
      && s3there.list.note === ''
      && s3backTerm.open === START366 && s3backTerm.scores.note === '' && s3backTerm.list.note === ''
      && s3c.after.scores.note === NAMELESS && isAmber(s3c.after.scores)
      && s3other.view === 'scoresView' && s3other.cls === P4 && s3other.scores.note === ''
      && s3other.list.note === '',
    JSON.stringify({ open: [s3open.editorOpen, s3open.scores.note, s3open.list.note],
      closed: [s3closed.scores.note, s3closed.list.note], term: [s3t.after.scores.note.slice(0, 40),
        s3there.open, s3there.scores.note, s3backTerm.open, s3backTerm.scores.note],
      cls: [s3c.after.scores.note.slice(0, 40), s3other.view, s3other.cls, s3other.scores.note] }));

  /* ── Acceptance 2: a create from Scores filed under another term — indigo, then amber ahead of it ── */
  await toScores366(THERE366);
  const s2pre = await read366();
  await clickSel('#scoresView [data-assignment-new]');
  await sleep(200);
  const s2open = await read366();
  await xClose();
  const s2out = await read366();
  const createNote = HERE366 ? 'The new assignment is in ' + LABEL366[HERE366] + ', not ' + LABEL366[THERE366]
    + ': a new assignment is due today, today is in ' + LABEL366[HERE366] + ', and the due date picks the '
    + 'term. This list has moved to ' + LABEL366[HERE366] + ' with it.' : '';
  await listPill();
  const s2list = await read366();
  check('WO-3.66: a create from Scores filed under another term draws the indigo moved note on Scores, from the '
    + 'same note — and a blank close then draws the whole note, the amber warning ahead of the indigo '
    + 'sentence on one line, on Scores and on the list alike'
    + (HERE366 ? '' : ' (NOT EXERCISED: no fixture term holds ' + nodeToday + ', so a create moves nothing — '
      + 'read here as no move and no indigo)'),
    HERE366
      ? s2pre.open === THERE366 && s2open.editorOpen && s2open.view === 'scoresView' && s2open.open === HERE366
        && s2open.scores.note === createNote && isIndigo(s2open.scores) && s2open.list.note === createNote
        && !s2out.editorOpen && s2out.view === 'scoresView' && s2out.open === HERE366
        && s2out.scores.note === NAMELESS + ' ' + createNote && isAmber(s2out.scores) && placed366(s2out)
        && s2list.view === 'assignmentsView' && s2list.list.note === s2out.scores.note && isAmber(s2list.list)
      : s2open.open === THERE366 && s2open.scores.note === '' && s2out.scores.note === NAMELESS,
    JSON.stringify({ here: HERE366, open: said366(s2open), out: said366(s2out), list: s2list.list.note }));

  /* ── Acceptance 4: a class with no roster — #scoresTop hidden, and the note drawn all the same ── */
  await closeIfOpen349();
  const nth366 = await evalJs(`(function(){ var all = document.querySelectorAll('[data-view-home]');
    for (var i = 0; i < all.length; i++) { var r = all[i].getBoundingClientRect();
      if (r.width > 0 && r.height > 0) return i; } return -1; })()`);
  if (nth366 >= 0) { await clickSel('[data-view-home]', nth366); await sleep(250); }
  await clickSel('#homeGrid [data-class-tab="' + P2 + '"]');
  await sleep(250);
  await clickSel('#classView [data-class-screen="assignments"]');
  await sleep(250);
  await clickSel('#termNav [data-term-select="' + P2_START366 + '"]');
  await sleep(200);
  await clickSel('#assignmentsView [data-assignment-new]');
  await sleep(200);
  await xClose();
  const s4list = await read366();
  /* THE SCORES HOST EMPTIED BY HAND, AND SCORES REACHED WITHOUT A LIST (WO-3.67). The list's render
     above has already filled BOTH hosts from src/list-note.js, so a Scores pill from here would find
     the line drawn before Scores rendered at all — WO-3.66's verifier deleted Scores' paintListNote()
     and this check stayed green. So the fixture blanks #scoresMoved itself, a test-only write to a
     view element that adds no door to src/, and then walks home → P2's card → Attendance → the Scores
     pill, a route that renders no assignment list on the way. The note is still alive in the module
     and the host is empty, so only Scores' own paint can refill it.
     NOT A DETOUR THROUGH ANOTHER CLASS OR TERM, and that is ruled rather than overlooked: a Scores
     or list render on another class or term DROPS the note (src/list-note.js § "When it is
     dropped"), so that route empties the host by deleting what it was meant to test — the first
     dispatch of WO-3.67 went red that way with nothing mutated. And there is no + New assignment to
     use instead: it lives in #scoresTop, which a no-roster class hides. */
  const s4blank = await evalJs(`(function(){ var e = document.getElementById('scoresMoved');
    e.textContent = ''; e.classList.add('hidden'); e.classList.remove('assign-moved-nameless'); return 1; })()`);
  const s4emptied = await read366();
  const nth367 = await evalJs(`(function(){ var all = document.querySelectorAll('[data-view-home]');
    for (var i = 0; i < all.length; i++) { var r = all[i].getBoundingClientRect();
      if (r.width > 0 && r.height > 0) return i; } return -1; })()`);
  if (nth367 >= 0) { await clickSel('[data-view-home]', nth367); await sleep(250); }
  const s4home = await read366();
  await clickSel('#homeGrid [data-class-tab="' + P2 + '"]');
  await sleep(250);
  const s4card = await read366();
  await clickSel('#classView [data-class-screen="scores"]');
  await sleep(250);
  const s4 = await read366();
  check('WO-3.66: on a class with no roster, the note still draws on Scores — #scoresTop hidden (its class and '
    + 'no height), the empty line saying there are no students, and the amber line drawn above where that '
    + 'row sits, outside it — reached from home with the Scores host emptied by the fixture and no list '
    + 'rendered after it (WO-3.67), so the line on Scores is Scores\' own paint',
    s4list.view === 'assignmentsView' && s4list.cls === P2 && s4list.list.note === NAMELESS
      && s4blank === 1 && s4emptied.scores.note === '' && s4emptied.scores.h === 0
      && s4emptied.list.note === NAMELESS
      && s4home.view === 'homeView' && s4home.scores.note === ''
      && s4card.view === 'classView' && s4card.cls === P2 && s4card.scores.note === ''
      && s4.view === 'scoresView' && s4.cls === P2 && s4.open === P2_START366
      && s4.topRow.hidden && s4.topRow.h === 0 && /has no students yet/.test(s4.empty)
      && s4.scores.note === NAMELESS && isAmber(s4.scores) && s4.scores.h > 0 && s4.order,
    JSON.stringify(Object.assign(said366(s4), { empty: s4.empty.slice(0, 60),
      emptied: [s4blank, s4emptied.view, s4emptied.scores.note, s4emptied.scores.h, s4emptied.list.note.slice(0, 40)],
      route: [s4home.view, s4home.scores.note, s4card.view, s4card.cls, s4card.scores.note] })));
  await closeIfOpen349();
  await toSourceList();

  /* ── THE WIDE LIST (Acceptance 8) ── at 1280px under a fine pointer, and either side of the measured
     919/920 breakpoint src/assignments.css records. Read with the source and three classes on. */
  const LAYOUT349 = `(function(){
    var panel = document.querySelector('#assignmentCopyModal .modal-panel');
    var body = document.querySelector('#assignmentCopyModal .modal-body');
    var list = document.getElementById('assignmentCopyList');
    var heads = list.querySelector('.assign-copy-heads');
    function box(e){ var r = e.getBoundingClientRect(); return { l: r.left, r: r.right, t: r.top, b: r.bottom }; }
    var lines = Array.prototype.map.call(list.querySelectorAll('.assign-copy-line.on, .assign-copy-line.source'), function(l){
      var first = box(l.querySelector('.assign-copy-tick, .assign-copy-ref'));
      var cells = Array.prototype.map.call(l.querySelectorAll('.assign-copy-cell'), function(c){
        var cb = box(c), clear = c.querySelector('[data-date-clear]'), input = c.querySelector('input[type="date"]');
        return { t: cb.t, fits: !clear || (box(clear).r <= cb.r + 0.5 && box(input).r <= box(clear).l + 0.5),
          cue: getComputedStyle(c.querySelector('.assign-copy-cue')).display !== 'none' };
      });
      return { id: l.getAttribute('data-assignment-copy-line'), first: first, cells: cells };
    });
    var off = Array.prototype.map.call(list.querySelectorAll('.assign-copy-line.off'), function(l){
      return l.getBoundingClientRect().height; });
    return { width: innerWidth, coarse: matchMedia('(pointer: coarse)').matches,
      heads: getComputedStyle(heads).display !== 'none', lines: lines, offHeights: off,
      oneRow: lines.every(function(l){ return l.cells.length === 3 && l.cells.every(function(c){
        return Math.abs(c.t - l.first.t) < 12 && !c.cue; }); }),
      folded: lines.every(function(l){ return l.cells.length === 3 && l.cells.every(function(c){
        return c.t >= l.first.b - 0.5 && Math.abs(c.t - l.cells[0].t) < 4 && c.cue; }); }),
      fits: lines.every(function(l){ return l.cells.every(function(c){ return c.fits; }); }),
      scroll: [panel.scrollWidth - panel.clientWidth, body.scrollWidth - body.clientWidth,
        list.scrollWidth - list.clientWidth,
        document.documentElement.scrollWidth - document.documentElement.clientWidth] };
  })()`;
  await clickSel('#assignmentsView [data-assignment-duplicate="' + ESSAY + '"]');
  await sleep(150);
  await tick(P2); await tick(P4); await tick(P6);
  const wide = await evalJs(LAYOUT349);
  await send('Emulation.setDeviceMetricsOverride', { width: 920, height: 900, deviceScaleFactor: 1, mobile: false });
  await sleep(200);
  const at920 = await evalJs(LAYOUT349);
  await send('Emulation.setDeviceMetricsOverride', { width: 919, height: 900, deviceScaleFactor: 1, mobile: false });
  await sleep(200);
  const at919 = await evalJs(LAYOUT349);
  await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });
  await sleep(200);
  check('WO-3.49: at 1280px under a fine pointer, the source and every ticked class are each one line — the '
    + 'name and its three fields side by side under the column heads — every date and its Clear inside its '
    + 'cell, and nothing scrolls sideways',
    wide.width === 1280 && wide.coarse === false && wide.heads && wide.lines.length === 4 && wide.oneRow
      && wide.fits && wide.scroll.every((n) => n <= 0),
    JSON.stringify({ width: wide.width, heads: wide.heads, oneRow: wide.oneRow, fits: wide.fits, scroll: wide.scroll,
      first: wide.lines[1] }));
  check('WO-3.49: the measured breakpoint holds on both sides — at 920px the list is still one line a class '
    + 'with every Clear inside its cell, and at 919px it has folded',
    at920.width === 920 && at920.heads && at920.oneRow && at920.fits && at920.scroll.every((n) => n <= 0)
      && at919.width === 919 && !at919.heads && at919.folded && at919.scroll.every((n) => n <= 0),
    JSON.stringify({ at920: { heads: at920.heads, oneRow: at920.oneRow, fits: at920.fits, scroll: at920.scroll },
      at919: { heads: at919.heads, folded: at919.folded, scroll: at919.scroll } }));
  await clickSel('[data-assignment-copy-cancel]');

  /* ── THE COARSE PASS, AT A PORTRAIT iPAD'S 820px ── */
  await flush();
  await send('Emulation.setDeviceMetricsOverride',
    { width: 820, height: 1180, deviceScaleFactor: 2, mobile: true });
  await send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
  await send('Page.reload');
  await sleep(700);
  await mustBoot();
  await evalJs(KILL_ANIM);
  await evalJs(INSTALL_WALKER);
  const coarse349 = await evalJs("matchMedia('(pointer: coarse)').matches && innerWidth === 820");
  await evalJs("window.planbook.classes.selectClass('" + SRC + "'); window.planbook.classes.selectTerm('tm349_src2'); 1");
  await toSourceList();
  await clickSel('#assignmentsView [data-assignment-duplicate="' + ESSAY + '"]');
  await sleep(150);
  await tick(P2); await tick(P4); await tick(P6);
  const touch349 = await evalJs(measureIn('#assignmentCopyModal'));
  const under349 = touch349.filter((m) => m.h < 44 || m.w < 44);
  const narrow = await evalJs(LAYOUT349);
  check('WO-3.49: under a coarse pointer at 820px, every control in the open dialog measures >=44px both ways '
    + '— every tick, the name, every category select, every date field and every Clear, the confirm and Cancel',
    coarse349 === true && touch349.length >= offered.length + 1 + 4 * 5 + 2 && under349.length === 0,
    'coarse = ' + coarse349 + ', measured ' + touch349.length + '; under = '
      + JSON.stringify(under349.slice(0, 6)));
  check('WO-3.49: at 820px each class folds to two rows — the name, then category, assigned and due side by '
    + 'side with a cue each — the column heads are gone, an unticked class is one row, and nothing scrolls '
    + 'sideways; in this browser two dates and two Clears fit a portrait line',
    narrow.coarse && !narrow.heads && narrow.lines.length === 4 && narrow.folded && narrow.fits
      && narrow.offHeights.length > 0 && narrow.offHeights.every((h) => h < 70)
      && narrow.scroll.every((n) => n <= 0),
    JSON.stringify({ heads: narrow.heads, folded: narrow.folded, fits: narrow.fits, off: narrow.offHeights,
      scroll: narrow.scroll }));
  await clickSel('[data-assignment-copy-cancel]');
  await clickSel('#assignmentsView [data-assignment-new]');
  await sleep(150);
  const door44 = await evalJs(`(function(){ var b = document.getElementById('assignmentCopyDoor');
    var r = b.getBoundingClientRect(); return { w: r.width, h: r.height }; })()`);
  await clickSel('[data-assignment-create-cancel]');
  check('WO-3.48: the create door measures >=44px both ways under a coarse pointer',
    door44.w >= 44 && door44.h >= 44, JSON.stringify(door44));

  /* ── THE FIXTURE COMES BACK OUT, and the page goes back to what this section received ── */
  await closeIfOpen349();
  await evalJs(`(async function(){ var s = window.planbook.store;
    s.update(function(doc){
      var ids = doc.assignments.filter(function(a){ return /^c_wo349_/.test(a.classId); })
        .map(function(a){ return a.id; });
      ids.forEach(function(id){ delete doc.scores[id]; });
      doc.assignments = doc.assignments.filter(function(a){ return !/^c_wo349_/.test(a.classId); });
      doc.classes = doc.classes.filter(function(c){ return !/^c_wo349_/.test(c.id); });
      doc.students = doc.students.filter(function(x){ return x.id !== 'wo349-s1'; });
    });
    await s.flush(); return 1; })()`);
  await send('Emulation.setDeviceMetricsOverride',
    { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });
  await send('Emulation.setTouchEmulationEnabled', { enabled: false });
  await send('Page.reload');
  await sleep(600);
  await mustBoot();
  await evalJs(KILL_ANIM);
  const gone349 = await evalJs(`(function(){ var d = window.planbook.store.getDoc();
    return d.classes.filter(function(c){ return /^c_wo349_/.test(c.id); }).length
      + d.assignments.filter(function(a){ return /^c_wo349_/.test(a.classId); }).length; })()`);
  check('WO-3.49: the fixture is gone again — no c_wo349_ class and no assignment in one',
    gone349 === 0, gone349 + ' left');
}
}
