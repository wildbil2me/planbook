/*
  A TERM'S SHORT NAME — "Quarter 1" → "Q1" — and this is the only place in the app that answers it.

  ── WHY THIS FILE EXISTS (WO-3.83) ──

  shortTermName() was written for the Record bar's *Record Q1 grades* button (WO-3.73, the owner's
  ruling 10) and lived in src/term-record-view.js. WO-3.83 gave the categories editor a *drop lowest*
  line with one field per term, each labelled with the same short name, and src/categories.js cannot
  import src/term-record-view.js: that file imports src/classes.js, which imports src/categories.js,
  so the import would close a loop (tools/wo-sweep.mjs § 33). The work order's answer is the one
  src/date-text.js was made for — move the helper into a module that imports nothing, so both can
  reach it — rather than a second copy that would let the bar say *Q1* and the editor say *Qtr 1*.

  THIS FILE IMPORTS NOTHING, and must not start to. Every module that names a term short may import
  it, and a module that imports nothing cannot be on the far side of a loop.

  ── THE RULE ──

  A term's label is the teacher's own text and is "Quarter 1" by default (src/classes.js's
  TERM_PRESETS), so a label of the shape WORD NUMBER shortens to its initial and the number —
  "Quarter 1" → "Q1", "Semester 2" → "S2" — and any other label is used whole: "Full year" stays
  "Full year", because it has no number to shorten to, and "Q1" is already short. An empty or missing
  label is ''; the caller decides what an unnamed term reads as on its own screen.

  A DISPLAY abbreviation only: nothing reads meaning out of it, and no term is found, compared or
  filed by it (src/classes.js's header, rule 1). The function moved here unchanged, byte for byte.
*/

export function shortTermName(term) {
  const label = term && typeof term.label === 'string' ? term.label.trim() : '';
  const shape = /^([A-Za-z])[A-Za-z]*\s+(\d+)$/.exec(label);
  if (shape) return shape[1].toUpperCase() + shape[2];
  return label;
}
