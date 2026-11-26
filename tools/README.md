# `tools/` — scripts, run by hand

| Script | What it does |
|---|---|
| `verify-shell.mjs` | Drives the real app in headless Edge/Chrome and **measures** what a stylesheet review can only assert. `node tools/verify-shell.mjs` |
| `verify-deploy.mjs` | Reads the **deployed** origin off the wire — status, `Cache-Control`, redirects, and the precache list as the deployment declares it. Run by hand after a deploy. `node tools/verify-deploy.mjs` |
| `make-icons.mjs` | Draws the home-screen icons and writes them as PNGs into `icons/`, using `node:zlib` and nothing else. `node tools/make-icons.mjs` |
| `make-cert.mjs` | Mints a local CA and a server certificate into `certs/`, so the LAN address is a secure context. `node tools/make-cert.mjs` |
| `serve-https.mjs` | Serves the repo over HTTPS for a device sitting, plus a plain-HTTP page that hands the iPad the CA. `node tools/serve-https.mjs` |
| `wo-sweep.mjs` | The verifier's 52-check standing sweep as greps — the checks a `grep` settles correctly, with their allowlists written down, including the three active `no-cache` stanzas in `_headers`, the backup nag's collection list against `docs/data-model.md`, and both copies of the repo-write guard — plus, since WO-2.48, the list of guarded scripts itself, derived and diffed against what § 15 declares, and since 2026-08-20 the drawings in `design/mockups/` — § 19, which is the machine-run half of `design/mockups/PROTOCOL.md`, and which since WO-1.69 (2026-10-10) also fails its collision check **per sheet** when a `proposed*.css` that declares a class parses to zero body sections, or when a section its header index names (`§ NAME → …`, read only inside the opening comment) has no body banner — the shape `proposed-attendance.css` was first written in, one-line `/* ══ § … ══ */` banners, which the old all-sheets-empty guard let through unread — and, since WO-1.75 the same day, when any line of a `proposed*.css` carries both a `§` and a run of `═` — a one-line banner, named by sheet and line wherever it sits, with no header index needed, which closes the gap WO-1.69 left open: a sheet with no index and one good banner box used to pass with a one-liner in it and read its rules into whatever sat above. The parser's banner shape is not widened; the one-liner is refused, never read as a section — and since 2026-08-30 the two files the pipeline is typed and dispatched from, § 21, which reaches `.claude/commands/wo.md` and `.claude/agents/work-order-orchestrator.md` **by naming their paths** because `.claude` is in `IGNORE_DIRS` and stays there — and, since WO-1.41 the same day, `AGENTS.md` against `CLAUDE.md` as § 21's **second pair**, on four claims about the rules both files carry, which needs no path trick (the walk already reaches the repository root) and is named all the same, because a pair is a hand-maintained list rather than a directory scan — and, since WO-1.42 on 2026-08-31, the count at the head of this very row, § 22, which is held against the number of results the run emits and against no figure written down inside the tool — and, since WO-5.7 on 2026-09-12, § 24, the second door out of an outreach draft: `src/outreach.js` calls none of the writer names on its `WRITERS` list and holds no document mutation in the spellings § 17's `MUTATES` reads, and `copyDraft()` in its neighbour holds neither — a fence, not a reading, whose passing families (writes through an alias, destructuring, borrowed mutators and the rest) are named at the section and in `TESTING.md` § WO-1.87 — which is § 17's division of labour over a file whose neighbour legitimately DOES write, plus the one claim the browser harness said it could not make, that nothing asynchronous sits between that function's gate and its `writeText(` — the clipboard API is refused outside a user gesture, the harness has to grant the permission in order to press the control at all, and a granted permission is exactly what stops the activation rule applying — and, since WO-1.45 on 2026-09-24, § 25, which reads `verify-shell.mjs` for the **shape** of WO-1.44's section containment: both section lists handed to `runSection()`, no `.run(` anywhere outside its body, the one inside it awaited between a `try` and a `catch` that records a `check(…, false, …)` with no `return` or `throw` in front of it. **It is a tripwire on the text and not a proof of the behaviour, and a green § 25 does not mean the containment works:** it cannot see whether a throw actually reaches that catch (a section's un-awaited promise or a CDP callback escapes it at runtime), what the FAIL records (a wrong count or a record in a dead branch passes), whether `recoverPage()` tells the truth, an aliased `run` call, or the exit code. Only a `verify-shell.mjs` run with a throw planted in a section proves those, and whoever edits `runSection()`, `recoverPage()` or the browser loop owes that run again — see *A section that throws* under § "Driving a browser over CDP" — and, since WO-1.52 on 2026-09-24, § 26, which holds every **status claim in a planning document** — the `.html` directly in `plans/` and in `plans/runbooks/`, plus `data-viewer.html` here, **reached by path**, with `IGNORE_DIRS` and `--audit`'s walk both untouched — against what `wo-gate.mjs --list` says `parseFile()` read out of the tracker, which is the **reference half** and is never learned the other way. It reports a contradicted claim **in a live voice** as a `REVIEW`, not a `FAIL`, because a planning document is allowed to be historical: an `<em>(…)</em>` note, a `class="was"` passage, a sentence dated `until YYYY-MM-DD`, a document on its dated list (`plans/return-brief.html`, by its own words) and a past-tense, denied, hypothetical or other-clause claim are all excused, and **silence is the green state**. It reads a claim two ways: **as a sentence**, an id followed by a status before the next id, and **as a card**, an id cell and a later status cell of one `div`/`span`/table row, however much prose — full stops and all — sits in the cells between (added by WO-1.52's first correction round, after `plans/runbooks/wo-3-18-runbook.html`'s dependency strip read as zero claims because a description cell ended the sentence before the status). Its mechanical half is a second check that does fail, and it asks **per document** that at least one claim was read, so a named document yielding nothing goes red by name rather than passing beside one that yielded plenty; `data-viewer.html` states no status and is excused by its own words. `--claims-in=<file>` points it at a file out of git history instead — `git show 06bfa06:plans/wo-3-18-video-runbook.html` into a scratch file reports the four statements `a16b87c` repaired, and the same at `a16b87c` is clean. The same flag is how **WO-1.54** proved the card reader's *an id cell reached first ends the search* line, which no planning document exercises because every strip in them holds one id: a scratch strip of two id cells with the state beside the second reads as one claim, and as two with the line deleted. The fixture and both expected readings are in the comment above `cards()`, and whoever edits that loop owes the run again. **It cannot see itself:** it reads none of this row, its own banner, WO-1.52 or `CLAUDE.md`, every one of which quotes a false status on purpose to explain it. And since WO-3.33 on 2026-10-04, § 28: a score cell's `was` — what it held before it was changed — is read by no code line in `src/` outside `src/score-history.js` (no `.was`, no `'was'` literal, no destructured `was`, comments stripped), that file exports exactly its named answers — five until WO-3.75 added a sixth, `scoreChangeSince()`, one cell's value and flag at a moment beside its value and flag now — and the three that carry a trail, a `was` or a past value are imported only by `src/detail.js`, by the two score writers and by `src/term-record.js` respectively — the read-side fence the harness's *grades are byte-identical with every `was` removed* cannot be on its own. And since WO-1.50 the same day, § 29: `data-viewer.html` asks *is this masked* in **one** place — one `masked()`, no `'supports'`/`'guardians'` literal or member read outside its body, no `JSON.stringify` replacer anywhere, no external script — read off the page's inline script with comments blanked, and proved against the 2026-09-06 key-name replacer put back on purpose. **A fence on the file's text, never a read of a year document**: it proves one place asks, and nothing about whether that place asks rightly, and a new reader that prints values without asking at all passes it. And since WO-3.53 on 2026-10-08, § 30: an assignment's `held` is read by no code line in `src/` outside `isHeld()` in `src/grade-engine.js` — no `.held` member read, no `['held']`, no `'held' in`, no `hasOwnProperty('held')`, no destructured `held`, comments blanked and strings left in — with **two named (file, receiver) exceptions**, `column.held` in `src/score-history.js` (reviseCell()'s descriptor, built from `isHeld()`) and `pass.held` in `src/signals-view.js` (the cooldown list, an unrelated word), each FAILing if it goes unused; and `src/signals.js`, `src/past-due.js` and `src/graded-pieces.js` must each still import and call `isHeld()`. A bare `'held'` string is not fenced, because `data-signals-open="held"` is a different word. Proved against a `.held` read planted in each of the four readers in turn. And since WO-3.46 the same day, two more things in § 30: **the writer**, `src/held-column.js`, let through by file and by **shape** — only `.held = true` and `delete ….held`, so a read of the key in the writer's own file still goes red, and the exception FAILs as stale if the file writes the key nowhere — and **`held` named in a destructured parameter**, `({ held }) => !held` or `function f({ held })`, read off the whole file so a list broken over lines is one list, and nothing wider: a bare `held` local and a call argument such as `{ held: true }` stay green. Proved against five parameter shapes and three negatives planted in a copy of one file, and four plants against the writer exception (`TESTING.md` § WO-3.46). And since WO-1.65 on 2026-10-09, § 31: `src/glance.js` — **that one file and no other**, because every other module computes legitimately — holds no arithmetic of its own, read with comments and string/template text blanked and every `${…}` body kept as code: no `Math.`, `%`, `*`, `/`, operator `-`, relational, bitwise, numeric conversion, `++`, numeric `+=`, `Date`, `localeCompare` or `.sort(`; no member read of `.scores`, `.v`, `.flag`, `.was`, `.signals` or `.leadDays`; and none of 33 engine names that answer with a number or do date arithmetic in use (`leadDaysOf`, `thresholdsOf`, `isHeld` and the rest, listed and argued in the section's header). **Three named allowances**, one site each and each FAILing if unused — `open += 1` in `queueRows()`, `shiftDays(today, WEEK_DAYS_AHEAD)` in `weekWindow()`, `daysBetween(w.from, w.to)` in `leadShown()` — and two anchors that must be found, `.length` and `+` building a string, so a scanner that ate the code goes red. **A fence, not a reading: it cannot see a sum written with `+`** (unfenced on purpose — the file is mostly string building, and a false red teaches disbelief), **nor arithmetic moved into a helper whose name is not on its list**; `tools/verify/glance-quiet.mjs` is the behavioural half. Proved against shapes planted one at a time in `src/glance.js` and reverted (`.claude/dispatch/WO-1.65-result.md`). And since WO-1.80 on 2026-10-12, § 32: the harness's prose names **no count of its own files** in the two places WO-1.79 took one out of — the comment opening `── the sections, in run order` in `verify-shell.mjs`, and the one sentence further down that says what § 11's call-site count spans (it opens on *Since WO-1.26*), read to its first full stop and **not one character further**, which is what leaves this file's dated ledger (*"moves to seventy-five"*, *"plus sixty files under `tools/verify/`"*) alone without editing it. It refuses a number in digits or words followed by *file(s)*, *module(s)* or *section(s)*, directly or past one word that is not *of* — so *"Two of them are not sections"* in the header passes — and it refuses a count that happens to match § 11's figure too, because WO-1.79 ruled no number better than a checked one. Either anchor reworded, moved, doubled or unclosed is a FAIL that names it. **A fence, not a reading:** a size stated without a number word beside the noun, or a count written anywhere else in either file, passes. Proved against seven plants, reverted (`TESTING.md` § WO-1.80). And since WO-1.81 the same day, § 33: **no import loop among the modules in `src/`** — the rule this repo had refused to break at least six times, each time held only by one work order's Acceptance line and a verifier's throwaway script. Every `.js` file directly in `src/` is read through the scanner § 31 already used, lifted out of § 31 into `scanScript()` and given a mode that **keeps string text**, because an import specifier is a string and the § 31 mode would read every `from './x.js'` as empty; comments are still blanked, so the import lines this repo's headers quote in prose are not edges, and a `//` inside a string is not a comment. An edge is a relative specifier in a static `import … from`, a side-effect `import '…'`, an `export … from`, or a dynamic `import()` whose whole argument is a string literal; a specifier landing outside the set is printed, not dropped. On a loop it names **every module in order, closed** — `a.js → b.js → c.js → a.js`, started at its alphabetically first module and reported once — with the `file:line` of each import in it, so the reader sees where to cut; it finds every elementary loop in each strongly connected component, so a two-module loop is one finding and a component holding two loops names both. **It starts green with no allowlist.** It prints how many modules, edges and statements it read on every run, and **no module or edge count is written here or in its banner** for § 32's reason. Zero modules, zero edges, or a file whose scan ends inside a string, template, comment or `${` are FAIL branches of the one check — an empty read never passes. **`tools/` is not read**: the harness files import each other for reasons nobody has ruled on. **A fence, not a reading:** it parses import statements as text, so a specifier built at runtime escapes it, and a module outside `src/`'s top level is not a node. Proved against a two-module loop, a three-module loop along WO-3.66's path (which also turned up a four-module one nobody had named), a self-import, a loop written only in comments (green), a regex literal holding a backtick for the derailment arm, and three plants in the section itself for the empty-read arms, all reverted (`TESTING.md` § WO-1.81). `node tools/wo-sweep.mjs` |
| `wo-gate.mjs` | Work order gates, "what's next", claiming a work order for a dispatch, handing it to the verifier at the implementer's return (`--handoff`, WO-1.38), the maintenance ticks with a recomputed dashboard — refusing ✅ DONE, since WO-1.66, to a work order with no `TESTING.md` section — and — since WO-2.15 — a read-only `--audit` of both trackers and a `--self-check` that plants its own violations. `node tools/wo-gate.mjs next` |
| `wo-brief.mjs` | Assembles the verbatim parts of a dispatch brief — and, since WO-1.66, the line in its § 5 that makes the work order's `TESTING.md` section a deliverable, naming the `### WO-x.y — <title>` heading and the phase section it goes under (every work order but a gate). `node tools/wo-brief.mjs WO-1.7 > .claude/dispatch/WO-1.7-brief.md` |
| `wo-cost.mjs` | What each dispatch cost, from the session transcripts. `node tools/wo-cost.mjs` — and, since WO-1.39 on 2026-09-24, **what the usage window has spent**: `--window` sums the last five hours across **every** directory under `~/.claude/projects/` (the window is the account's, and a project-scoped reading under-reads) in a **proxy** unit — output ×5, cache-write ×1.25, input ×1, cache-read ×0.1, the unit `plans/session-limits.md` defines and measured its reference points in — and prints it beside those points: the median dispatch (6.0M) and the death cluster (16.4M p25, 20.3M median). **It is calibration, not a ceiling**, and the line says *proxy* where the number is. It counts every transcript line carrying usage, duplicates included, because that is what the calibration counted — a deduplicated sum reads WO-5.5 at 3.6M where the table says 6.8, and would under-read by half against its own reference points. A missing, unreadable or empty root, or a root that is one project's directory, **exits 1 and prints no figure**; a genuinely quiet window is said in words, and no path prints `0.0M`. `--swapped` records an account swap in `wo-cost-swap.json` **beside** the root (so `~/.claude/`, never this repository), and the sum starts there instead of five hours ago until the marker ages out by itself. `--root <dir>` moves the whole thing, marker included, which is the seam `wo-gate.mjs --start --window-root` and `--self-check` use. `wo-gate.mjs --start` prints its one-line form, `--line`, and **clears on any figure and on none** — advisory, never refusing. `node tools/wo-cost.mjs --window` |
| `codex-invoke.mjs` | The Codex exec-time probe and the real dispatch, one file so the `codex-resources\` `PATH` fix can't drift between copies — and, since WO-2.40, a `--self-check` that drives its own refusals against a stand-in child. Since WO-2.45 the dispatch is **detached and polled**, because the caller's own timeout used to kill it first. `node tools/codex-invoke.mjs --probe` / `--brief <path> --out <path> [--budget <minutes>] --detach` / `--status <path> [--wait <seconds>]` / `--self-check` |
| `data-viewer.html` | **Not a script** — a page, opened in a browser. A read-only viewer for one year document: drop a backup `.json` on it anywhere, or, served from the app's own origin, read that origin's IndexedDB. A collapsible tree with every opaque id annotated with the name it belongs to, a substring search over keys and values, and the raw JSON of whatever is selected. **The tree interprets nothing** — no count is recomputed, no rule is checked, an absent key is drawn as absent. `supports`, `guardians` and a student's own contact fields are masked until asked for (`CLAUDE.md` § Accommodations rule 1 has no `tools/` carve-out), by one predicate, `masked()`, which `wo-sweep.mjs` § 29 holds to being the only answer in the file. It never writes: the store is opened `readonly`, and where `indexedDB.databases()` is unavailable it deletes the empty shell `open()` makes rather than leaving a database for the app to find. Serving it from the app's origin works because WO-8.12 narrowed `sw.js`'s navigate branch to `APP_DOCUMENT` — before that, every path at that origin was answered with the cached shell. |
| `data-viewer.html` › Checks | The **checking panel**, built by [WO-1.50](../plans/work-orders/phase-1-shell-store-roster.md#wo-150--a-document-you-can-read-is-not-a-document-anything-checks) into the viewer's own page — one loader, one `masked()`, one id map, and the reason it is one page rather than a module is at the top of the file (a module is refused over `file://`). It runs on every load, unasked, because nobody opens a viewer about a class that looks fine. **Three questions, each with a report behind it** (`plans/known-bugs.md` § 2): a mark keyed outside its class's drawn roster, a day whose header tally and grid tally disagree, and two records for one class and date. Each card names the `src/attendance.js` function it mirrors, and **the both-ways count says on its own card that it re-derives the app's arithmetic** — it is a second copy of `countsFor()` and `readingOf()`, and can go on reading *agree* after `src/` changes. Findings are **readings, not verdicts**, and the panel says so. A finding names a path and a count; every value it prints goes through `masked()`. *Copy as a known-bugs row* gives Markdown with the reproduction, the paths and the counts, student **ids** and never names, and no diagnosis. **No repair is offered**, not even a snippet. **Reachable from the deployed origin, decided 2026-10-04**: it is the viewer's page, which already is, it fetches nothing, and reading the teaching iPad without a file round-trip is the reason to have it; nothing in the app links to it. The drawing it was built from, `inspector-mockup.html`, stays beside it for the panels not built — Compare belongs to WO-7.2 — and its § 19 departure is argued at its top. |
| `audio-probe.html` | **Not a script** — a page, opened on the device. Tells iOS Silent Mode apart from an AudioContext that will not start outside a gesture, which are the same silence otherwise. See below; it has a way to be served wrong that looks like nothing being wrong. |

***That count was hand-maintained and nothing checked it until 2026-08-31.*** *It read `33` from
WO-5.1's § 20 on 2026-08-28 until WO-1.40 corrected it on 2026-08-30, which is one section's worth of
rot in two days — and WO-1.41 moved it from `36` to `38` later that same day, two checks for one new
pair in § 21, by the same hand and with the same nothing watching. A reader's only recourse was the
`N checks ·` line the run itself prints, and a* `wo-sweep.mjs` *§ 21 that had been asked to also count
its own siblings would have been a second subject in a work order that had one.* **WO-1.42 ended
that.** *§ 22 reads the number out of the row above and holds it against `results.length` — what this
run actually pushed — so a drifted count is now a red run rather than something a reader has to
happen to notice. It is the last section in the file out of necessity, and the check beside it
asserts exactly that, because a census reading the total from anywhere earlier reports its own
position instead.* **The one edit, when the sweep gains or loses a check, is the number in the row
above**; *there is no second figure inside the tool to keep in step with it. Two things it still does
not do: the recorded number describes a healthy tree, so a run already red elsewhere can emit a
different number and be red here as a consequence rather than a cause — read the other failures
first; and it watches that* **one** *number and not every figure on this page.* `wo-sweep.mjs` *§ 11
checks the call-site count recorded for* `verify-shell.mjs`*, and everything else here is still typed
by a person with nothing reading it.*

The four `wo-*.mjs` scripts and `codex-invoke.mjs` are **dispatch plumbing**, not app tooling — they
read `plans/` and the agent transcripts, and none of them touches `src/`. They exist because the
pipeline was re-deriving the same work every run: gate parsing, brief assembly, sweep allowlists, and
a cost analysis that was rebuilt from scratch four times in one afternoon and thrown away each time.
Same failure mode as the two throwaway browser harnesses that became `verify-shell.mjs`.
`wo-gate.mjs` is the only one that writes to the repo, and only ever to `plans/`: `--start`,
`--release` and `--handoff` write one status line, `--tick` writes the status, the roadmap boxes and
the dashboard — and all four refuse to touch a 👤 line or `CHANGELOG.md`. Since WO-2.14 `--tick` reads the work
order's own Acceptance list first and writes `🔨 IN PROGRESS` rather than `✅ DONE` when a line is
still open, because the one script that edits the tracker is the one nothing else checks.

**Since WO-3.11 the statuses it writes are three different facts rather than two.** `--start` writes
`🤖 CLAIMED — <dispatch>` (the date, unless `--dispatch <label>` says otherwise) and `--release` is the
way back out of it — and out of nothing else, so a caller who is wrong gets a refusal instead of a
finished work order set back to `⬜ NOT STARTED`. `🔨 IN PROGRESS` now means only what `--tick` writes:
part-built, nobody in flight. A work order that **landed** carrying Acceptance lines another work order
will close is `✅ DONE` with a `**Owes**` field, and those lines stay `- [ ]` with a `→ WO-x.y` marker.
`--tick` honours a marker **only while it can find the matching open box under the named target** —
resolve or hold, because a marker taken on trust is a `- [x]` spelled with an arrow, and the hand-ticked
version with a paragraph under it explaining that ☑ did not mean "verified" is what WO-3.11 replaced.

**Since WO-1.38 there is a fourth, and it exists because of how the pipeline dies rather than how a
work order goes.** The verifier is now dispatched from a **fresh session on every work order** — ten
dispatches carry a session-limit death and every one died at a handoff, six at the implementer/verifier
seam — so a row spends real time claimed with nothing in flight and a *finished* implementer behind it.
`--handoff` writes `🔍 AWAITING VERDICT — <dispatch>` over the claim at the implementer's return, and
**`--release` refuses that status and names the result file it would orphan**: from the running order
it looks exactly like the abandoned claim `--release` exists to clear, and releasing it would put a
complete unverified tree back to `⬜ NOT STARTED`. `--tick` accepts it — the tick *is* the verdict path,
and a status the tick refused would end every dispatch at a hand edit — and a dependent's gate still
refuses it, because built is not verified. `--audit` says nothing about it, deliberately: `--audit`
reports two documents disagreeing, and a status word is one document's own fact.

**Since WO-2.15 it also refuses, writing nothing at all, when the trackers are wrong about
themselves** — a `**Closes roadmap**` fragment that closes no box, or a `ROADMAP.md` dashboard row
that disagrees with the boxes under its own heading. An open Acceptance line means the *work* is
unfinished and `🔨 IN PROGRESS` is the true thing to write; these two mean the *tracker* is wrong,
and there is no status that makes that true. **`--tick` still never writes `ROADMAP.md`'s progress
dashboard** — that is the roadmap's own maintenance step 3 and stays a hand edit; the run prints the
row it just made stale so the edit is a copy out of the output.

**Since WO-2.49 there is a third, and it was found the expensive way**: an `**Acceptance**` heading
whose list parses **empty**. `all 0 Acceptance lines are ticked — nothing holds this open` is true in
exactly the way that makes it dangerous, and it is what this tool printed over WO-3.25's ten boxes
after a dispatch rewrote `phase-3-gradebook.md` from LF to **CRLF** — a checkbox on a line ending in
`\r` is invisible to `(.+)$`, because JavaScript's `.` may not match a line terminator, and the same
file printed *"no **Closes roadmap** line"* over a work order that has one. The reader is fixed at the
one place that decides what a line is: `parseFile()` splits on `/\r?\n/`, and the writers still split
and join on `'\n'`, so a file keeps whatever terminators it arrived with — **nothing here converts
anything**, and a gate that silently repaired its inputs would stop reporting on them. The refusal is
the fence for the next way a list comes back empty: it names the file and writes nothing at all. A
work order with no heading at all is a different fact — `gates.md` keeps its boxes elsewhere — and
keeps the NOTE it always had.

**Since WO-1.66 there is a fourth: no `TESTING.md` section, no ✅ DONE.** With every Acceptance line
`[x]` and no `#`-level heading in `TESTING.md` naming the id, `--tick` refuses, writes nothing — not
even `🔨 IN PROGRESS`, because a missing section is a missing *record* of finished work and not
part-built work — and names the heading it looked for (`### WO-x.y — <title>`) and the `## Phase N`
section it belongs under, taken from the work order's **file**. `--dry-run` prints the same refusal.
The id is matched as a **whole token**, so `### WO-1.65` does not satisfy WO-1.6, and a heading naming
two work orders satisfies both; an id in body text satisfies nothing. Three limits, all on purpose:
**the section's contents are not read** (whether its lines are the Acceptance list verbatim is the
verifier's reading, and a grep comparing them breaks on the first italic note); **the gates are
outside it** (`isGateWorkOrder()` — WO-G1 … WO-G4 keep their boxes in `gates.md`); and **`--audit`
does not report the past gaps** — 58 work orders read ✅ DONE with no section on 2026-10-09, and a
check red on the day it lands for work nobody can now reconstruct teaches its reader to ignore it.
The one moment it is asked is the tick. A held tick over an open line also says, as a NOTE, that the
section is missing, because that is the run with time left to write it.

Two flags that write nothing anywhere:

```
node tools/wo-gate.mjs --audit         every **Closes roadmap** fragment against ROADMAP.md's boxes,
                                       every box against the work orders claiming it (WO-1.67),
                                       every **Owes** pointer against the box it names, every 🚫/⏳
                                       work order against the box it takes out of the count,
                                       `README.md` § The files against the work orders each file
                                       actually holds, ROADMAP.md's dashboard against its own
                                       box counts, and — as a NOTE, never a problem — every 🎒
                                       ride-along row whose shelf has emptied
node tools/wo-gate.mjs --self-check    plant every violation this script is supposed to catch, in a
                                       temp copy of plans/, and fail if one stops being caught
```

`--self-check` copies `plans/` to a temp directory, writes four **synthetic** work orders into the copy,
plants fifty-three violations against them, runs the script over the copy, and deletes the directory on
both exit paths. *(Thirteen until 2026-08-16; WO-1.21 added four, for the two statuses that mean the
work is not coming and for the § The files index. WO-2.49 added the eighteenth on 2026-08-18, and it
is the first that is about the **reader** rather than about a refusal — a fixture written CRLF in its
own bytes, because the other seventeen are written into the copy by this script in LF and so can
never carry the defect. **WO-1.28 added six on 2026-08-26**, all about 📆 — the mark an Acceptance
line wears when no build can close it — and they are the first plants here to exercise `gate()`'s
dependency walk at all, which the run's closing summary had listed as uncovered since WO-2.14. They
brought two more synthetic work orders with them: a **gate** fixture that must refuse what the other
dependent accepts, and a **chain** fixture so a two-hop defer has a second hop to name. **WO-1.35
added three on 2026-08-28**, all about 🎒 — the mark a running-order ROW wears when it is not work to
schedule but an hour to fold into a sitting that is already open — and they are the first plants here
to read a `Suggested` cell and the first to write into a `README.md` table row rather than into a work
order. They brought no fixture with them: step 2b has put both fixture rows above every real row since
WO-2.16, which is already the pair a 🎒 plant needs — one row with an empty shelf above it, and the row
below it with a shelf. **WO-1.38 added four on 2026-08-30**, all about `🔍 AWAITING VERDICT` — the
status a row wears between the implementer's return and the verifier's verdict, now that the verifier
is a fresh session on every work order. They are the first plants here to write outside `plans/` in the
sandbox: one of them puts a `<WO>-result.md` in the copy's `.claude/dispatch/`, because the `--release`
refusal names the file it would orphan and a plant with no such file would be asserting against a path
rather than against a report. That is why they run **last** in the array — a gate report run after them
would carry a `dispatch result` line no earlier plant has ever seen. **WO-1.27 added four on
2026-09-06**, the first here about **where a field is written** rather than about what it says: a
field name in prose draws no field and a NOTE naming its line; bold prose inside a value stays in the
value, asserted from both sides — a header line opening with bold that is not field-shaped, and
field-shaped bold mid-value ahead of the quoted fragment — and neither draws the NOTE, because prose
naming no field this script reads must draw nothing; a `**Takes from WO-x.y**` field parses with the
id inside its asterisks; and the four fields that share one line after a `·` all parse. They brought
no fixture with them and three new **shapes** for the one there is — `afterStatus`, `closesProse` and
`trailer` on `fixtureBlock()`, each a real header block out of `plans/work-orders/` with the ids
changed. They run **before** WO-1.38's four, deliberately: three of them read a gate report line by
line, and a run after those four carries the `dispatch result` line the sentence above describes.
**WO-1.29 added two on 2026-09-07**, about what a found field is allowed to **contain** where
WO-1.27's four are about where it is written: a `**Owes**` field holding prose with no work-order id
is refused by `--audit` and holds `--tick`, and the section prints a row for every work order it
counts, so its rows and its `N work order(s)` tally are about the same set. The second is a
**positive control** and not a spare — a field naming a work order still passes, a work order with
neither field nor marker is still skipped, and a `**Depends on**` that parses to zero ids is
untouched, which is the one that stops the refusal being lifted into a shared predicate over both
fields. They
brought no fixture with them and no new shape: the value goes into `fixtureBlock()`'s existing `owes`
option, because this class of defect is about a value rather than about a header. They run **after**
WO-3.11's four, whose neighbourhood they are in, and before WO-1.21's.
**WO-1.30 added two on 2026-09-07**, immediately after them and about the field one over — one per
**arm**, which is the whole shape of that work order. The sentinel arm: `—`, `-`, `–`, `none`,
`nothing` and `nothing — <reason>` are read as *no dependencies*, drawing neither a problem nor the
prose `NOTE`, asserted over eight values in one plant because **the naive fix passes a plant that
only proves the refusal fires** — and refuses 41 of this directory's 169 work orders on the way. The
refusal arm: a value with no id in it that is none of those is a `FAIL` and not a note beside a
`PASS`, with the two cases that must survive it beside it — ids and prose together still gate on the
ids and still draw the NOTE, and a bare id draws neither. They brought no fixture and no new shape;
the values go into `fixtureBlock()`'s existing `depends` option. **They also moved two older plants,
which is worth reading before assuming a fixture is arbitrary**: WO-1.29's control now writes
`nothing — <reason>` where it wrote a clause with no id, because *untouched* on that field means the
markers now, and WO-1.27's bold-prose plant now writes `WO-9.7` ahead of its bold, which is WO-1.11's
real shape and is the line that plant reads its value off — a `nothing` there stopped echoing the
value the moment `nothing` became a marker.
**WO-1.31 added one on 2026-09-12**, the fortieth, about the half of `🔒 GATED` that was on the
document and on nothing else: a bare lock is refused a SECOND time, by name and by the rule it
breaks, and a `🔒 GATED — <what it waits for>` is refused once, for being a lock. It is **one plant
over three states** — bare, stated, and `🚧 BLOCKED`, which must stay out of the rule — because they
are one claim about one status line and a plant per state would have three fixtures asserting about
each other. It brought no fixture and no new shape; the value goes into `fixtureBlock()`'s existing
`status` option, and the suffix it writes is the one two older plants have written since WO-2.14
(*waiting on a fixture*), which is why the parser needed nothing. **It is the first plant here to
read an `--audit` section AND that run's verdict**, and the reason is in the mutation table: its
first cut asserted the BAD row and not the count, and a mutation that printed the row and dropped
it from the total was green on all forty. It runs **after** WO-1.30's two, whose neighbourhood it
is in, and before WO-1.21's four.
**WO-1.39 added three on 2026-09-24**, the first here to run a **second script** and the first to write
something that is not a tracker: a transcript tree in the sandbox, handed to `--start` through
`--window-root`. `--start` prints the window line and still claims at **25.0M**, past the death
cluster, summing two project directories and refusing a line seven hours old that sits in a freshly
written file; a window it cannot read — no `wo-cost.mjs`, a root that does not exist, a root with no
transcript — reads `window  unavailable — <reason>` and still claims, while `--window` on its own
exits 1, and neither prints `0.0M`; and `--swapped` restarts the count, writes its marker beside the
root it was given, and stops mattering five hours later. `wo-cost.mjs` is copied into the sandbox for
those three and removed after each, so every earlier plant's `--start` reads the quiet *unavailable*
path. Proved against the pre-WO-1.39 script with `--against` (3 red of 43) and by nine mutations of
scratch copies of `tools/`, each reddening the plant named after it. **No plant reads the real
`~/.claude/projects`**, deliberately — the figures are asserted to the decimal — and none asks
whether 6.0M and 20.3M are still true.
**WO-1.51 added one on 2026-10-01**, the forty-fourth, beside WO-1.30's sentinel plant and about the
one character of that arm nothing asserted: the `\b` in `/^nothing\b/i`. `nothings`, `nothingness`
and `nothing_but_a_hunch` are each a `FAIL` quoting the value as prose and never `depends nothing`.
**It is a plant of its own rather than three more values in the sentinel plant**, because every
assertion there says its value IS a sentinel and these want the opposite — appended, they would
assert the defect — and because its own name is what lets a widened boundary name the arm it broke.
It brought no fixture and no new shape; the values go into `fixtureBlock()`'s existing `depends`
option.
**WO-1.36 added two on 2026-10-01**, the forty-fifth and forty-sixth, each separating two behaviours
that sat behind one check with no fixture between them. **The first is about the 🎒 shelf's keying,
and it corrects the sentence above that calls step 2b's pair "already the pair a 🎒 plant needs"**:
for *empty shelf* against *shelf* it is, but both rows sit in one table, so a per-section `Map` and
a single counter passed WO-1.35's three plants alike. The keying was **ruled global** at
`rideAlongReport()` — the shelf is every `⬜` row above the 🎒 one in the running order, whatever
heading it is under, because the NOTE's *"`next` steps over it"* is a claim about `next`, which
ignores headings — and the plant lifts both fixture rows onto **two headings it writes itself**,
directly above the first real table's heading, so no real section is borrowed and the fixture is
still the first row `next` reads. `⬜` on the earlier shelf keeps the 🎒 row `ok` while `next`
answers the open row; the same shelves with that row claimed make the 🎒 row a NOTE, and `next`
steps over it. **The second is the missing-result-file arm of `--release`'s 🔍 refusal**, which no
plant reached because WO-1.38's release plant writes the file first: with no
`.claude/dispatch/<ID>-result.md` the refusal says *there is no such file*, with one it does not, and
the two refusals are asserted to differ. That plant writes and removes the file itself, so its place
in the array is free; it sits beside the shelf plant, after WO-1.35's three. Neither brought a
fixture or a new shape.
**WO-1.66 added one on 2026-10-09**, the forty-seventh, and it is the first here to write **outside
`plans/` on every reset**: since a tick to ✅ DONE now wants a `TESTING.md` heading, the sandbox gets a
**synthetic** `TESTING.md` at its root naming the three numbered fixtures, rewritten by `reset()` so
the one plant that edits it cannot leak into the next. That plant removes the fixture's heading and
leaves `WO-9.99`, `WO-9.9x`, `WO-9.9.1` and the bare id in prose in its place — the same shape as
WO-1.65 against WO-1.6 — and asserts the refusal on `--dry-run` and on the real run alike, identical,
naming the heading and the phase section, with nothing written; then one heading naming WO-9.8 and
WO-9.9 ticks both; then the gate fixture is not asked for a section. Proved against the pre-WO-1.66
script with `--against` (1 red of 47) and by five mutations of scratch copies — no lookahead on the
token, any line rather than a heading, a write before the refusal, the gate exemption deleted, and a
start-of-heading match — each reddening this plant and no other.
**WO-1.67 added two on 2026-10-09**, the forty-eighth and forty-ninth, both about a **Closes roadmap**
line that quotes a box in order to disown it — WO-8.16's *(no box. … "Onboarding: install → …", and
WO-8.6 closes that one.)*, which `--tick` ticked at `ROADMAP.md:712`. The first ticks the fixture from
`🔍 AWAITING VERDICT` under three spellings of a *(no box* opening, with a wrapped second header line
naming the owner, and asserts `ROADMAP.md` unwritten, the box `[ ]` and *quotes no box* printed; its
control ticks the same quotation with no such opening and with `no box` mid-line, both of which must
still close the box. The second gives the target fixture a **Closes roadmap** line of its own through
a new `targetCloses` option on `fixtureBlock()`: quoting the fixture's box, `--audit` names the box's
line and both ids and counts **one** more problem than a baseline run of the same copy; behind a
*(no box* opening, no row and no extra problem. Proved against the pre-WO-1.67 script with `--against`
(2 red of 49) and by four mutations of scratch copies: the opening test widened to anywhere on the
line (1 red — the control); `closesFragments()` returning nothing (10 red, this pair among them);
the two-claims problems dropped from the verdict (1 red — the second); and the two-claims walk reading
raw quotations instead of `closesFragments()` (4 red — the second, plus three plants that expect a
clean `--audit` over the real tree, because WO-8.16 against WO-8.6 is a live double claim under that
mutation). *(Until WO-1.68 this paragraph said **`SHARED_BOXES` is not planted** — its one excuse
was read against the real tree only, and its stale-excuse report had been proved on a scratch copy by
hand.)*
**WO-1.68 added three on 2026-10-09**, the fiftieth to fifty-second, all about `SHARED_BOXES` — and it
changed the match they test: an excuse is now the box's **whole line** with its checkbox taken off,
compared with `===` after `norm()`, where it had been `.includes()` of a fragment while the comment
above it said *exact*. Each plant runs `--audit` through a **second copy of the sandbox's script**
with one synthetic excuse — the fixture's box, for WO-9.9 and WO-9.8 — put in front of the real ones
(`runExcused()`); being made from the sandbox copy, it carries an `--against` mutation with it, and the
script itself gains no flag. The first gives the chain fixture a **Closes roadmap** line through a new
`chainCloses` option, so the excused box has a third claimant: a `BAD` row naming all three and
*which is not this set*, one more problem than the excused pair. The second leaves the box with one
claimant: the excuse is reported as stale, one more problem than the same run without it. The third
appends a clause to the fixture box's line after the quoted words: both claims still find the box,
and it reports as claimed twice **and** the excuse as stale, two more problems. Each carries the
excused case as its control. Proved against the pre-WO-1.68 script with `--against` (1 red of 52 — the
reworded-box plant, which is the defect) and by four mutations of scratch copies: the claimant-subset
test replaced with `true` (1 red — the third-claimant plant); the stale-excuse loop disabled (2 red —
the stale plant, and the reworded-box plant's stale assertion); the match put back to `.includes()`
(1 red — the reworded-box plant); and the excused branch never taken (5 red — the third-claimant and
reworded-box controls, plus three plants that expect a clean `--audit` over the real tree, whose
WO-2.1 / WO-2.10 box loses its excuse).
**WO-1.70 added one on 2026-10-10**, the fifty-third, and it is the half of WO-1.68's set test that
nothing proved: an excuse is honoured only when its `ids` and the box's claimants are the **same
set**, tested as two conjuncts — every claimant is named, and every named work order claims the box
(`ex.ids.every(id => set.has(id))`). The third-claimant plant above proves the first; WO-1.68's
verifier deleted the second on a scratch copy and all fifty-two stayed green. This plant keeps the
fixture pair as the claimants and runs `--audit` through `runExcused()` with an excuse naming them
**and** the chain fixture, which exists in the copy and claims nothing there: a `BAD` row for the
box, claimed by 2, naming the excuse — the chain id included — as *which is not this set*; no
stale-excuse row, because the excuse's box matched and it is still used; one more problem than the
exact excuse, which is its control and must read as excused. Proved by one mutation of a scratch
copy, through `--against`: that conjunct deleted, 1 red of 53 — this plant — and the other
fifty-two green. It went green against the script as it stood, so the check was right and only the
proof was missing.
`53 plants, 53 caught, 0 missed` / `PASS | 53 of 53 plants were caught`, read
off the run and not added up. The counts further down are readings from dated
runs against older copies of the script and stay at the number that was true then.)* Two things about it are load-bearing. **Every plant path — and, since WO-2.44, the
sandbox that holds them — goes through a guard that
refuses anything inside the repository** — WO-2.15 was itself `🔨 IN PROGRESS` while it was being
written, so a plant that escaped would have corrupted a live work order and looked hand-written
afterwards. And **the fixture is synthetic on purpose**: WO-2.15's own acceptance list had to be
re-cut twice because it named real work orders as fixtures and both were spent within the week.
`--against <path>` runs the plants over a *different* copy of the script, which is how each plant is
proved able to fail — `git show 7973a42:tools/wo-gate.mjs` into a temp file and seven of the nine go
red. **A green run is not coverage**, and the run says so in its own output.

**That guard was case-blind until WO-2.44, and it is the one defect the sentence above could not see —
a case-sensitive compare against a case-insensitive filesystem.** `REPO` is derived from
`import.meta.url` and the sandbox from `os.tmpdir()`, and on Windows the two disagree about the *case
of the drive letter*: `c:\dev\planbook` against `C:\dev\planbook\…`. `startsWith` answers **false** for
a path plainly inside the repository, so a guard whose only job is refusing those reported that one was
outside. **Neither side's spelling is stable enough to reason from**: `REPO` was observed answering both
`c:\dev\planbook` and `C:\dev\planbook` on the same machine within one sitting, decided by how node was
launched — so before the fix the guard was correct only by coincidence of spelling, which is the same
thing as not being a guard. **Measured on 2026-08-17 rather than reasoned about, both ways.** With `TMP` and `TEMP`
at `C:\dev\planbook\.guard-probe`, the unfixed script copied the whole of `plans/` in there, planted its
corrupted trackers against the copy, printed `PASS | 17 of 17 plants were caught` and exited **0**; a
`git status --short` polled *while the run was in flight* reads `?? .guard-probe/`, and afterwards reads
clean, because the `finally` deletes the evidence along with the sandbox. That is why the acceptance for
it asserts the *absence* of writes and a throw, and not a pass. The fixed script refuses from
`assertOutsideRepo()` on the sandbox itself — before the copy exists — at either spelling. The fix is
case-folding both sides on win32 only, and it is **duplicated** from `codex-invoke.mjs`'s copy of the
same guard (which hit this first, at WO-2.40) rather than shared with it: no script in `tools/` imports
another. `wo-sweep.mjs` derives `REPO` identically and needs nothing — it writes nowhere, and the only
thing it ever compares against `REPO` is `path.relative()`, which win32 answers case-insensitively.

**Since WO-2.47 that fix is watched from two sides, because until then it was held by a comment.**
`--self-check` asserts the guard *before it makes a sandbox*: `path.join(REPO, '.probe')` is refused,
the same path with the drive letter's case **flipped** is refused on win32, and a path that really is
outside is **not** — three facts, because the first alone passes with the fold deleted and the third is
what tells "the fold is gone" apart from "it throws at everything." It is a **precondition and not a
plant**: the plants are about tracker rot, the count above did not move for it — it read seventeen
then, and WO-2.44's acceptance says seventeen because that was the figure on the day — and the run
says so on its own line. *(It read "not an eighteenth plant" until WO-2.49 wrote an eighteenth; the
ordinal was never the claim, and it rots the first time the array grows.)* The other side is `wo-sweep.mjs`, which asserts
that **both** copies still fold — this script's and `codex-invoke.mjs`'s, the second of which no
behavioural check anywhere reaches — and it is a text search, so it sees a deletion and not a fold
applied to the wrong side.

**And since WO-2.48 that list of two is itself derived rather than trusted.** "Both copies" was true
by observation and not by construction: the guard was declared exactly twice, in exactly the two
scripts that build a sandbox out of `os.tmpdir()`, with nothing standing behind either fact. So § 15
now scans every `tools/*.mjs` for a top-level `function assertOutsideRepo(` **or** a temp-dir sandbox
and FAILs on any file its two declared lists do not name — in either direction, and on a scan that
matches nothing. The second signal is the one that matters: a scan for the guard's own name cannot
see a script that sandboxes and **forgot** it. That is not hypothetical — `verify-shell.mjs` is such
a script, found on 2026-08-17, and it is carried as a written **exemption** rather than guarded,
because its `mkdtemp()` directory is fresh and unique and the only removal targets that same
directory. The reason is in `EXEMPT` beside the file name, and it is void the moment that removal is
pointed at a path the harness did not itself create. It is **not a plant** either — the plants are
about tracker rot, and this is a grep in the other file.

**WO-3.11's four plants were proved the same way and then again more narrowly**, because the broad
run proves less than it looks like it does: against `git show 128d6f4:tools/wo-gate.mjs`, eleven of the
thirteen go red — but most of them go red because that script has never heard of `🤖 CLAIMED` and
refuses the tick, which says nothing about whether a pointer plant can see a pointer defect. So each
was also run against a copy of the *current* script with one behaviour mutated, and the interesting
part is what did **not** go red beside it:

| Mutation | Result |
|---|---|
| `resolveRehome()` returns `null` always — the marker is taken on trust | **2 red**: the deleted/reworded plant and the unresolvable-`**Owes**` plant. The resolving plant stays green, which is the point — a resolver that says yes to everything passes it |
| a re-homed line still counts as holding the work order open | **2 red**: the resolving plant, and `next` still hiding the dependent |
| `--release` refuses only `⬜ NOT STARTED` | **1 red**: the release plant, on `✅ DONE` and `🔨 IN PROGRESS` |
| a target box that is already `[x]` resolves anyway | **1 red**: the unresolvable-`**Owes**` plant, on that case alone |
| `**Owes**` and the `→` markers need not agree | **1 red**: same plant, on the orphaned-field case |
| the win32 fold deleted from `assertOutsideRepo()` — WO-2.47, **and the mutation is of the real file, not of a copy** | **0 plants run**: the guard precondition refuses before the sandbox exists, naming `C:\dev\planbook\.probe` as the path it should have refused and printing `0 plants made`. Every plant stays green on the fixed tree, because a precondition is not a plant |
| the split at `parseFile()` back to `'\n'` — WO-2.49, driven with `--against` over a copy in `TMP`, so the file in the tree was never edited | **1 red**: the CRLF plant, on its open-line half — *"--tick read a CRLF work order's Acceptance list as empty"*, *"the run did not name the open line of a CRLF file"*, *"left the status at 🤖 CLAIMED — 2026-01-01, not 🔨 IN PROGRESS"*. Its empty-list half stays **green**, and that is exactly why both halves are there: a CRLF file parses empty either way, so the refusal fires for the wrong reason, and only the CRLF file with a real list can tell the two apart |
| the empty-**Acceptance** refusal deleted from `applyTick()` — WO-2.49, same method | **1 red**: the same plant, on its other half — `--tick` exits 0, says *"all 0 Acceptance lines are ticked"*, and writes `ROADMAP.md`, the phase file and the dashboard over a list it could not read. Nothing else moves |
| the gate arm deleted from `gate()`'s 📆 branch, so a gate work order accepts a deferral — WO-1.28, `--against` over a copy in the scratchpad | **1 red**: the paired plant, on its gate half only — *"WO-G9 is a gate work order and it opened on a 📆 dependency — the mark has eaten the gate"*. Its non-gate half stays green, which is the pair working: one tree, two dependents, two answers |
| `calendarHold()`'s `open.every(a => a.calendar)` weakened to `open.some(…)` — WO-1.28, same method | **1 red**: the mixed-boxes plant. Nothing else — every other 📆 plant marks its whole list, so `some` and `every` agree on all of them, which is exactly why the mixed fixture had to exist |
| `calendarHold()`'s 🔨 fence inverted to "anything but ✅ DONE" — WO-1.28, same method | **1 red**: the four-status plant, on all four of ⬜, 🤖, 🚫 and ⏳ at once, including the two that lose WO-1.21's *"will never be ✅ DONE"* wording |
| `calendarHold()`'s empty-list fence dropped, so a 🔨 work order with nothing open defers — WO-1.28, same method | **1 red**: the vacuous-truth plant. The other five stay green: every one of them has at least one open line, so the fence never fires in them |
| `applyTick()`'s open-line filter taught to skip 📆, so the mark closes the box it describes — WO-1.28, same method | **1 red**: the tick plant, on all of it — `--tick` exits 0, writes `✅ DONE` over a `- [ ]` line, and ticks the roadmap box. This is the mutation that matters most of the five: it is the mark becoming a `- [x]` spelled with a calendar, which is the thing 👤 has spent three weeks not being |
| the 🎒 skip deleted from `next()`, so a ride-along row is offered like any other — WO-1.35, `--against` over a copy in `TMP` | **1 red**: the `next` plant. Nothing else, including the two `--audit` plants beside it — the mark is read in exactly one place in `next()` and the audit reads the rows for itself |
| `gate()` taught to refuse a marked row — WO-1.35, same method | **1 red**: the ordering plant, on its whole-report compare. This is the mutation that matters most of the three: it is 🎒 becoming 🔒 GATED under a new name, which is the line between *deprioritised* and *forbidden* |
| `rideAlongReport()`'s `if (above)` forced true, so no row is ever reported as having run out of shelf — WO-1.35, same method | **1 red**: the audit plant, on its first case. Its second and third cases stay green — a report that says `ok` to everything passes both of those, which is why the first case exists |
| **`rideAlongReport()`'s single counter put back to the per-section `Map` WO-1.35 shipped** — `openAbove.get(row.section)` / `.set(row.section, …)`, the keying WO-1.36 ruled against — `--against` over a copy in the scratchpad, 2026-10-01 | **1 red of 46**: WO-1.36's shelf plant, on its ruled case — *"--audit called WO-9.8's shelf empty with WO-9.9 ⬜ above it under an earlier heading"* and *"did not report WO-9.8 as a ride-along with exactly one open row above it in the running order"*. Its control stays green, and so do all three of WO-1.35's plants: **that is the defect WO-1.36 was booked for, reproduced** — the two keyings agree on every fixture that keeps both rows in one table. The same plants `--against` the pre-WO-1.36 script read **1 red of 46**, the same plant, plus the NOTE-wording assertion |
| `--release`'s fence widened to accept `🔍 AWAITING VERDICT` as well as `🤖 CLAIMED` — WO-1.38, `--against` over a copy in the scratchpad | **1 red**: the release plant. **This is the mutation that matters most of WO-1.38's twelve** — it is a finished, unverified tree being set back to `⬜ NOT STARTED` where `next` hands it to somebody as unstarted, which is the entire reason the status exists. Nothing else moves, including the three plants beside it |
| the `--release` refusal stops naming the result file it would orphan — WO-1.38, same method | **1 red**: the same plant, on that assertion alone. The refusal itself stays **green**, which is why the two assertions are separate — a refusal nobody can act on is how a reader ends up hand-editing the status line instead |
| **the missing-file arm made unreachable** — `applyRelease()`'s `fs.existsSync(result) ? '' : ' — and there is no such file…'` forced to `''` — WO-1.36, `--against` over a copy in the scratchpad, 2026-10-01 | **1 red of 46**: WO-1.36's release plant, on *"with no result file behind the row, the refusal did not say there is no such file"* and *"the two arms printed the same refusal byte for byte"*. **WO-1.38's release plant stays green under it**, and that is the gap the plant closes: it writes the file before it runs the refusal, so it only ever saw the arm this mutation keeps |
| **the missing-file arm made unconditional** — the same ternary forced to the *no such file* sentence — WO-1.36, same method | **1 red of 46**: the same plant, on its present-file half — *"with the result file present, the refusal still said there is no such file"*, the orphaned-file name no longer followed by its full stop, and the two refusals identical. WO-1.38's release plant stays green here too: it asserts the file is NAMED, and a refusal that names a file and then calls it missing still names it |
| `--handoff`'s "only `🤖 CLAIMED`" fence dropped — WO-1.38, same method | **1 red**: the handoff plant, on all eight refused statuses at once, `⬜ NOT STARTED` included — a handoff over `⬜` records a build that never happened. Nothing else: no other plant runs `--handoff` |
| the `🔍` branch removed from `reportSkips()`, so the row falls through to 🔨's sentence — WO-1.38, same method | **1 red**: the `next` plant. The row is still skipped and still named, and it now reads *"part-built work, not a claim"* over work that is finished — which is why that plant asserts the **wording** and not just the skip |
| `gate()`'s `ok` widened to `✅ DONE` **or** `🔍 AWAITING VERDICT` — WO-1.38, same method | **1 red**: the dependency plant. This is the one defect none of WO-1.38's own Acceptance lines names — a new status that silently satisfies a dependency hands unchecked code to whatever is built on top of it, and every other report stays green |
| `applyTick()` taught to write `✅ DONE` over an open Acceptance line when the status is `🔍` — WO-1.38, same method | **1 red**: the same plant, on its held-tick half. The handoff records who is holding the work, never whether it is finished, and the tick's own refusal has to survive the new status arriving in front of it |
| the 🎒 NOTE counted into `--audit`'s problem total — WO-1.35, same method | **3 red**, and the two unintended ones are the argument for reporting rather than refusing: the audit plant's *"--audit failed over an empty shelf"*, plus WO-1.21's `--audit` plant and the § The files plant, both of which assert that `--audit` exits 0 on a healthy fixture. The sandbox is a copy of the real `plans/`, so a live NOTE in the running order would be a live `FAIL` inside every plant that runs `--audit` |
| **the whole of `tools/wo-gate.mjs` as it stood before WO-1.27** — `--against` over `git show HEAD:tools/wo-gate.mjs`, so nothing in the tree was mutated at all | **1 red**: the prose-field plant, on all four of its assertions at once, printing WO-6.3's phantom verbatim — `owes    ` then the tail of an italic note, then `0 re-homed line(s) resolving`. The other three of WO-1.27's four stay **green**, which is the shape to expect: one of the four reproduces the defect and the rest are fences against the fix being over-tightened later |
| the position prefix deleted from `FIELD_TOKEN`, so a value ends at the next `**` wherever it sits — WO-1.27, `--against` over a copy in the scratchpad | **2 red**: the prose-field plant (the phantom comes back) and the bold-prose plant, on the half that matters — *"the **Closes roadmap** fragment was cut off by the field-shaped bold written ahead of it — --tick found no box to tick"*. This is the mutation that matters most of WO-1.27's four: it is the cleverer regex the work order's Traps line forbids, and what it costs is a **silent** no-op at tick time |
| the `WO-` id clause deleted from `FIELD_TOKEN` — "capitalised words only, no digits" — WO-1.27, same method | **1 red**: the `**Takes from WO-x.y**` plant, on both arms. The field is swallowed into **Depends on**, whose `WO-` token then becomes a **dependency the gate reports on**, and the same token draws the not-positional NOTE. Nothing else: no other fixture writes an id inside a field's asterisks |
| `FIELD_TOKEN`'s position prefix narrowed to a line-start anchor, dropping the `·` arm — position-aware read as line-start-only — WO-1.27, same method | **33 red of 35**, and the breadth is the finding: every fixture here writes four fields on one line, so **Status**, **Size**, **Depends on** and **Owes** all vanish at once and the status reads `(none)`. The plant aimed at it names the three it can see — *"the report printed ship — size —"*, *"status (none)"*, *"owes (no **Owes** field)"* — which is what a reader needs when thirty-three lines go red together |
| **the whole of `tools/wo-gate.mjs` as it stood before WO-1.29** — `--against` over `git show HEAD:tools/wo-gate.mjs`, so nothing in the tree was mutated at all | **1 red**: the zero-id plant, on all ten of its assertions at once, and two of them are the defect verbatim — *"--tick exited 0 on a `**Owes**` field that names no work order"*, which then wrote `ROADMAP.md`, the phase file and `README.md`; and *"the `**Owes**` section printed rows for 3 work order(s) and its tally says 4"*. The positive control beside it stays **green**, which is the shape to expect and the reason it is a pair: a control never reddens against the absence of the thing it guards |
| the refusal widened to `**Depends on**` as well — one shared "value parses to zero ids" predicate over both fields, which WO-1.29's Traps line forbids in as many words — `--against` over a copy in the scratchpad | **13 red of 37**, and the breadth is the finding rather than noise: the fixture's own `**Depends on** nothing` parses to zero ids, so every plant that expects a clean run over a healthy fixture reddens at once. The plant aimed at it names two of its three cases — the well-formed `**Owes**` refused, and the prose `**Depends on**` reported as a problem beside a field and a marker that agree. **This is the mutation that matters most of WO-1.29's four**: it is the tempting factoring, and what it costs is about thirty correct work orders |
| the refusal widened to every `**Owes**` field, however well formed — WO-1.29, same method | **6 red of 37**: the positive control on all three of its cases, plus four plants that tick or audit a fixture carrying a field that resolves. The zero-id plant stays **green**, which is exactly why the control exists — a refusal that says no to everything passes the plant named after the defect |
| the `if (!wo.owesRaw && !marks.length) continue` skip deleted from `--audit`'s `**Owes**` section — WO-1.29, same method | **1 red**: the positive control, on its skipped-work-order case alone. It is also the only run in which the floor row this work order added is observed firing — 169 rows where the healthy tree prints 3, each reading `counted here and nothing above is about it — **Owes** (blank), no marker` |
| **the sentinel arm dropped from `depsOf()`** — `unresolvedClause` set to `!ids.length && !!raw.trim()`, which is *zero ids plus prose is a refusal*, the naive fix WO-1.30's Traps line forbids — `--against` over a copy in the scratchpad | **5 red of 39**: the sentinel plant on all eight of its values, and four others — WO-1.29's control, the 🎒 ordering plant, the prose-field plant and the `**Takes from**` plant — because every fixture that writes `nothing` in that field is now refused. **This is the mutation that matters most of WO-1.30's two**, and the breadth is the finding: it is what a plant proving only that the refusal fires would have waved through, and what it costs is 41 of the 169 work orders in the directory, including the three written to repair this family |
| the refusal arm never firing — `unresolvedClause: false`, so a zero-id clause draws WO-1.27-era prose `NOTE` again — WO-1.30, same method | **1 red**: the refusal plant, on the two assertions that are the defect verbatim — *"the gate exited 0 on a **Depends on** naming no work order"* and *"the refusal is not a FAIL — a NOTE beside a PASS reads as a footnote"*. Nothing else moves, which is the point of the pair: the sentinel plant is green under this one and red under the one above it |
| the `nothing` prefix test narrowed back to the whole-value `/^nothing$/i` it replaced — WO-1.30, same method | **2 red of 39**: the sentinel plant on its two `nothing <reason>` values only, and WO-1.29's control, whose value is one of them. This is the arm the five real work orders that write down WHY they wait on nothing rest on — WO-2.19, WO-2.20, WO-2.37, WO-3.10 and WO-8.7 — and under it all five are refused outright rather than merely noted |
| **the `nothing` prefix test WIDENED — `/^nothing\b/i` to `/^nothing/i`, the word boundary dropped** — WO-1.51, `--against` over a copy in the scratchpad, 2026-10-01 | **1 red of 44**: WO-1.51's boundary plant, on every assertion for all three of its values — `nothings`, `nothingness` and `nothing_but_a_hunch` each exit 0, draw no refusal and print `depends nothing`. **Before that plant existed the same mutation was green**: `PASS \| 43 of 43` with HEAD's plants over HEAD's script widened the same way, and `PASS \| 39 of 39` when WO-1.30's verification first measured it on 2026-09-08. It is the only one of the three mutations of this prefix that a hand makes — a boundary reads as noise to somebody tidying a regex — and the only one that was silent. The sentinel plant stays **green** under it, and WO-1.51's plant stays green under the two rows above, which is the pair's shape again: each mutation of the prefix reddens one side. **Re-measured the same day at the new total**: the sentinel arm dropped reads **5 red of 44** and the narrowing **2 red of 44**, the same plants as their rows record. A hyphen-joined `nothing-<word>` is not among the plant's values on purpose — `-` is a non-word character, so the boundary reads it as a sentinel under the rule as WO-1.30 wrote it |
| the shared "value parses to zero ids" predicate over both fields — the WO-1.29 row above that read **13 red of 37** — **re-measured after WO-1.30** — `--against` over a copy in the scratchpad, 2026-09-07 | **12 red of 39**, where the same mutation read 13 of 37 an hour earlier. The two WO-1.30 plants are **not** among them and that is the honest reading rather than a gap: this mutation lives in `rehomesOf()`, on the `--tick` and `--audit` paths, and those two plants read gate reports. The claim the Traps line makes — that one predicate over both fields is expensive — survives the re-measure at very nearly the same number |
| **the second refusal deleted from `gate()`** — the `🔒 GATED` branch left with the one problem it has always pushed — WO-1.31, `--against` over a copy in the scratchpad, 2026-09-12 | **1 red of 40**: the lock plant, on the two assertions that are the defect verbatim — *"a 🔒 naming no gate drew no second refusal"* and *"the second refusal does not name the § Header fields rule it breaks"*. Nothing else moves; the lock is still refused for being a lock, which is the whole shape of the change |
| **`gateUnstated()` reading the NORMALISED `wo.status` instead of `statusRaw`** — WO-1.31, same method | **4 red of 40**, and the breadth is the finding rather than noise. `parseFile()` stores the STATUSES entry a status starts with, so under this mutation **every** lock reads as unstated, including the two real ones the sandbox copies in — `--audit` fails for the whole run and three plants that expect a clean one redden with it. **This is the mutation that matters most of WO-1.31's five**: the wrong field is green on a healthy tree and wrong on every input, and the version of this check that reads `wo.status` is the one somebody writes next time |
| **the rule widened to `🚧 BLOCKED` as well** — the widening WO-1.31's Traps line forbids in as many words — WO-1.31, same method | **1 red of 40**: the lock plant, on the one assertion aimed at it — *"🚧 BLOCKED was pulled into the 🔒 rule"*. It is the cheapest edit in this family to make by accident: both statuses refuse in the same branch of the same report, four lines apart |
| **`--audit`'s new section printed and dropped from the problem total** — `gl.problems.length` off the sum, so the BAD rows appear above a `PASS` — WO-1.31, same method | **1 red of 40**: the lock plant, on its two verdict assertions. **It is the row worth reading of the five**, because it was measured twice: against the plant's first cut, which asserted the BAD ROW and not the count, this mutation was **green on all forty** — WO-1.29's counted-and-silent defect arriving in a new section. The plant gained the two assertions before anything was ticked |
| **the whole section deleted** — `gatedProblems()` stubbed to an empty result, so `--audit` walks no lock at all — WO-1.31, same method | **1 red of 40**: the lock plant, on four assertions at once — the missing BAD row, both verdict assertions, and the stated lock no longer counted as sound. The per-work-order half stays green under it, which is the point of having both: a gate report only fires when somebody names the ID, and nobody names a work order marked do-not-start |

**And the pre-WO-1.28 script is the broad run for those six**, with the same caveat the WO-3.11
paragraph above states: `--self-check --against <the script as of c6a1a4b>` reddens **2 of the 6** —
the two that assert the new *acceptance* — and leaves the four that assert a *refusal* green, because
the old script refuses too, for a different reason. That is why the four one-line mutations above
exist rather than the broad run standing alone.

Thirty-five mutations, all reverted or driven over a copy, and every one of them red on the plant it
was aimed at. **Twenty-nine touched nothing else; the six that did are findings rather than
failures and each says so in its own cell** — the 🎒-NOTE row, two of WO-1.27's four, two of
WO-1.29's four, and one of WO-1.31's five, where the breadth is the point in three different ways. A
header block's fields are
read by everything here, so a position rule read wrongly reddens most of the board at once; a
refusal aimed at one field's value reddens most of it too the moment it is widened to a second field
or to a second value, because every fixture in the array carries a healthy header and expects a clean
run over it; and a reader pointed at the wrong half of a parsed field — the normalised status rather
than the status as typed — reddens the three plants that expect a clean `--audit`, because the
sandbox copies the real directory's own work orders in and they are what it then misreads. *(WO-1.38's six are six of **twelve**
run against its four plants, all with `--against` over a copy in the scratchpad, so the tree was never
mutated. The six not tabulated are the same shapes one fence over — `--handoff` writing on `--dry-run`
or moving a dashboard, `next` not skipping the status at all, the "abandoned claim" sentence deleted
from the refusal, the claim's skip losing its pointer at the handoff, `--tick` refusing the status
outright — and each reddened exactly the one plant it was aimed at and nothing else.)* **The sixth row is a
different kind of thing and says so in its own cell.** The guard precondition WO-2.47 added runs in the
**invoking** script rather than in the subject, because the invoking script is the one that makes the
sandbox and writes the plants — so it is the one whose `assertOutsideRepo()` is actually protecting the
repository. `--self-check --against <a copy from before WO-2.44>` therefore **passes** that precondition
while driving the buggy guard, which is correct rather than a hole: the old copy is not holding the pen.
The consequence is that `--against`, the method every other row in this table uses, cannot prove this
one — so it was proved by mutating `tools/wo-gate.mjs` itself, with the md5 taken first and the revert
proved by re-taking it, and the same asymmetry is written at the function in the file. The textual half
of the claim — that **both** copies still fold, this one and `codex-invoke.mjs`'s — is `wo-sweep.mjs`'s
new check, because two files duplicated on purpose cannot assert anything about each other.

**It has a precondition, and since WO-2.16 it states it and checks it first: the trackers must already
be clean.** The copy inherits whatever drift `plans/` is carrying, drift is what `--tick` refuses over,
and a refusal is indistinguishable from a plant that broke — so a dirty tree used to be announced as
two unrelated plants going red, neither of which had done anything wrong. `--audit`'s own two readers
now run over the copy before anything is planted, and a dirty copy stops the run with the drift named
and `0 plants made`. Only what can earn a `HELD` counts: `ROADMAP.md` dashboard drift, and a
`**Closes roadmap**` fragment matching no box. Drift in *this* directory's dashboard does not, because
`--tick` recomputes that table itself. **A plant failure means a plant failed**, and when one does the
subject's own `HELD` and its reason are printed under it rather than clipped off at 160 characters,
which is how the same morning was spent twice.

`codex-invoke.mjs` writes outside the repo (a temp dir for
`--probe`, another for `--self-check`, the dispatch result file for `--brief`/`--out`) and exists because the `codex-resources\`
`PATH` fix was re-derived and re-typed at two call sites inside `work-order-orchestrator.md` — one
file means the fix can only be right or wrong in one place. Full saga in
[`../plans/dispatch-retro.md`](../plans/dispatch-retro.md) § Codex.

**Its cap decides routes, so since WO-2.37 it can be asked before it fires.** `INVOKE_TIMEOUT_MS` is
twenty minutes for a whole dispatch and `spawnSync` **SIGTERMs** the child at it, leaving whatever
the run had already written in the tree — which on a *mutate · run · revert* work order is a
deliberate mutation in `index.html` or `src/`. That kill reports as **exit 3**, on its own, because
exit 2 means *codex never started and the tree is untouched* and a killed dispatch wearing that code
is how a half-applied mutation goes unlooked-for (WO-3.15, 2026-08-14: seven files written, killed at
the cap, reported as "could not be run"). `--budget <minutes>` states the harness time the
Acceptance will need (runtime × runs) and refuses in one line, exit **2**, before anything spawns:
nothing ran, the tree is untouched, and the work order is routed to Claude instead. It buys no time
and raises no cap — the constant is deliberately left where it is, with the reasoning at its
declaration, and [`../plans/work-orders/ROUTING.md`](../plans/work-orders/ROUTING.md) § "Route to
Codex" asks the same multiplication at routing time, which is the half that matters.

**And until WO-2.45 that cap was a promise nothing could keep.** The orchestrator ran this script
from a Bash call it was told to give **600000 ms** — ten minutes against the twenty, and a *ceiling*
rather than a preference, since the tool caps its own `timeout` argument there. So the `--budget`
gate approved up to ten minutes of harness runs on the arithmetic *"10 + 10 fits inside 20"* and
printed it to the router, while the call holding the dispatch died at ten. **Worse than an unguarded
cap: a guard that clears the exact dispatch it exists to refuse.** And when the outer deadline fired
it killed *the script*, not the child — so `runInvoke()` never reached its started-then-killed
branch, the exit-3 diagnosis was never printed, and the caller was left with a bare timeout over a
tree that might be holding a half-applied mutation. Measured both ways before it was changed: with
an outer deadline shorter than the inner cap the run printed **nothing** and ended on `SIGTERM`; left
alone, the same run printed the whole diagnosis and exited 3.

**The fix moves the dispatch out of the call rather than shrinking it to fit** — the two shapes, and
why the shrink was rejected on its arithmetic, are in
[`../plans/verification-tooling.md`](../plans/verification-tooling.md) § "The Codex dispatch is
detached and polled". `--detach` makes every caller-side refusal in the caller's own process, hands
the run to a supervisor that outlives it, and exits **4** — *started, nothing judged, and never 0,
because a launcher exiting 0 is WO-2.20's spawn-reported-as-a-run with a new mechanism under it*.
`--status <record> [--wait <seconds>]` answers the dispatch's own code once it is terminal, **4**
while it is still working, and **3 — `ABANDONED`** for a supervisor that is gone leaving no verdict:
the same fact exit 3 already carries, so it is not a code of its own. Two arms decide that last one —
pid liveness, and elapsed against the record's own cap plus two minutes of grace, because a recycled
pid reads as alive forever. `--wait` is capped at 540 s so one poll fits inside the 600000 ms call
holding it, which is the original defect one level up. The record is
`.claude/dispatch/<WO-ID>-result.dispatch.json`, beside the brief and the result — though **not** in
`wo-gate.mjs`'s "which dispatch files exist" line, which hardcodes `${id}-${name}.md`.

Since the same row, `--budget` compares against **whichever constraint binds this invocation** and
names it: 20 min `INVOKE_TIMEOUT_MS` under `--detach`, 10 min `OUTER_CALL_CEILING_MS` in the
foreground — where the ten-minute reserve alone fills the ceiling, so **no stated budget fits there
at all** and the refusal says to pass `--detach`. That is the arithmetic being done against the
number that was actually killing dispatches, not a new restriction.

**And since WO-2.40 it can prove those two gates still bite.** `--self-check` copies this script to a
temp directory and drives twenty-six cases against **stand-in children** — a sleeping
`process.execPath` for the kill at the cap, a 25 MB writer for the `maxBuffer` overrun, a path that
does not exist for the never-started case — and, since WO-2.45, five **planted dispatch records**,
asserting each one on **both** its exit code and a phrase of its message. *(Seventeen until WO-2.45,
which added nine for the detached path and moved the two `--budget` boundary cases onto the
constraint that binds them; the run takes ~7 s rather than ~2 s now, and most of the difference is
one detached dispatch being watched die at its own cap.)*
Nothing written anywhere near `tools/`, and **no Codex process at all**:
a seam of four `CODEX_INVOKE_SELFCHECK_*` environment variables stands in for the command, the cap
and `codex-resources\`, so the run reads the same on a machine with no runner installed — which is
the machine where the runner is the thing being routed around. The `--budget` gate is deliberately
**outside** that seam, so the boundary it asserts is the one this file ships — since WO-2.45 that is
two boundaries rather than one, 10 fits and 10.1 does not **under `--detach`**, and 10 *and* 0.1 both
refused in the foreground, which is the pair that would have read "fits inside the 20 min cap" before
that row. And the seam is what makes the check safe rather than merely convenient: a subject that
does not read it would resolve the never-started case's nonexistent command to the real `codex.exe`
and dispatch a brief to it, so the run **refuses to drive a single case** against one rather than
planting. A copy from before WO-2.40 lands exactly there.

**Both gates are behaviour nobody sees on a normal run**, which is why they needed this. Delete the
`refuseIfBudgetDoesNotFit()` call and every dispatch in this project still passes; regress the
started-then-killed split and a killed dispatch goes back to reporting exit 2 over work still sitting
in the tree, which *is* the WO-3.15 mislabel. WO-2.37 drove both by hand, once, in a scratchpad, with
`INVOKE_TIMEOUT_MS` **edited in the real file and restored** — on the one file whose own header
explains what an interrupted mutation costs. `--against <path>` is what replaces that method: ten
mutants written into a scratchpad copy, never into `tools/`, each one red on the case aimed at it and
on nothing else.

| Mutation of the copy | Result |
|---|---|
| the `refuseIfBudgetDoesNotFit()` call deleted | **4 red** — both boundaries, the non-numeric budget and the zero |
| that call moved below the spawn | **2 red**, and *why* is the interesting part: the boundary that must not fit still exits 2 with the right words, and goes red because the refusal **created the output directory**. The exit code alone cannot see that move |
| the budget comparison inverted (`<` for `>`) | **1 red** — the boundary that must not fit |
| the started-then-killed branch removed | **2 red** — both kill cases |
| that branch keyed on `error.code === 'ETIMEDOUT'` rather than on `signal` | **1 red** — the `maxBuffer` overrun alone, which is the whole reason there are two kill cases and not one |
| the never-started check moved above it — the WO-3.15 regression itself | **2 red**, reading *"exited 2, expected 3"* and *"the run said 'could not be run', which belongs to a different exit code"* |
| the unrecognized-flag refusal dropped · the `--probe --budget` guard dropped · a zero exit with no output taken as a pass · the brief-not-found check dropped | **1 red each** |

**WO-2.45's nine new cases were proved the same way**, nine more mutants into the scratchpad, and
the first row is the one that matters — it is this row's own regression, and it goes red on exactly
the two cases written for it while every detached case stays green:

| Mutation of the copy | Result |
|---|---|
| `bindingCap()` answers `INVOKE_TIMEOUT_MS` unconditionally — the pre-WO-2.45 arithmetic | **2 red** — both foreground boundaries, and neither `--detach` one |
| `--detach` quietly runs in the foreground | **3 red** — both detached boundaries and the detached kill, that last one on *"the launcher took 4062 ms, which is its own dispatch's whole cap — this did not detach, it waited"*. That clause is why the case times the launcher: the mutant prints a correct exit-3 report, and only the clock can tell it apart from a dispatch that was handed on |
| the supervisor never writes its verdict back into the record | **1 red** — the detached kill, because `--status` answers 4 forever over a dispatch that finished |
| `abandonedReason()` never finds a corpse | **2 red** — both `ABANDONED` arms, and the RUNNING control stays green, which is the point |
| `abandonedReason()` calls everything a corpse | **3 red** — the RUNNING control, the elapsed arm reporting the wrong reason, and the detached kill |
| `--status` prints the record's verdict and exits 0 anyway | **1 red** — the detached kill |
| `--wait` accepts any length | **1 red** — the cap that keeps one poll inside the caller's own call |
| the detached refusal moved below the record write | **2 red** — both detached boundaries |
| the record's `version` stamp written but not read | **1 red** — the record from a version this script does not know |

And the committed **pre-WO-2.45** file, `--against` it: **11 of 26 red**, which is every new and
moved case and nothing else. It does not stop at the precondition — it reads all four seam variables,
so the fixture can drive it — it simply has no `--detach` and no `--status` to drive.

**Who runs it and when: the orchestrator, at step 2b, before the probe.** Decided at WO-2.40 out of
the three candidates that row named. Not `wo-sweep.mjs`, whose own header promises that every check in
it is a text search, and which every dispatch pays for including the ones that never go near Codex.
Not "by hand at the next change to the file", which is
[`../plans/verification-tooling.md`](../plans/verification-tooling.md)'s own argument against an
opt-in guard against rot — nobody passes the flag, and the gates rot behind a green run exactly as
before. Step 2b is the moment the gates are about to be relied on, and the Codex route is the only
one that ever runs this script, so **that single call site covers every occasion the gates matter**:
six seconds against a twenty-minute dispatch — and since WO-2.45 that twenty minutes is a cap the
dispatch actually gets, rather than the ten its caller used to allow. Check the instrument, then take
the reading.

The demo build lands in Phase 8 (WO-8.2), modelled on Roll Call!'s `tools/build-demo.mjs`.

## The rule

**Anything scripted is a `.mjs` file here, run under bare Node, with zero dependencies.**

```
node tools/build-demo.mjs
```

That is the whole invocation. There is no `npm run`, because there is no `package.json` — and
there is not going to be one, not even "just for scripts." A `package.json` is how a bundler
arrives six weeks later; it has been proposed and rejected before (see `CLAUDE.md`, and
`plans/b-hygiene.md` in Roll Call!).

- **`.mjs`, not `.js`.** Without a `package.json` declaring `"type": "module"`, Node reads `.js`
  as CommonJS. The extension is what makes `import` work here — it isn't a style preference.
- **Node's standard library only.** `node:fs`, `node:path`, `node:url`. If a script needs a
  dependency, the script is doing too much.
- **No script may be required to run the app.** Everything in `tools/` builds something
  optional — a demo, a report, a fixture. `index.html` and `src/` are served as they sit on
  disk, and a teacher's laptop never runs Node. `make-icons.mjs` is the shape to copy if a
  future asset needs generating: its **output is committed**, it is run by hand when the
  drawing changes, and no deploy, server, or page load ever invokes it. A script whose output
  has to be regenerated to serve the app is a build step by another name.
- **Exit non-zero on failure and say what failed.** These get run once every few months by
  someone who has forgotten how they work.

## `audio-probe.html` — the one thing here that is not a `.mjs`

It is a page rather than a script because the question it asks can only be asked from inside a
tap on the device itself, and Node cannot make a sound. The rule above is about how scripts get
**run** — no `npm run`, no bash, no `package.json` — and a hand-opened diagnostic page does not
put a crack in it. It still meets every other line: optional, run by a human, gates nothing, and
no deploy, server or page load ever reaches it.

**What it is for.** The overdue-pass alert (WO-2.29) is silent on the teaching iPad, and silence
has two causes a log cannot tell apart — Silent Mode, and an AudioContext that reports `running`
and produces nothing because it was not born in a gesture. The page runs
`playToneSequence()`'s exact note pattern from `src/alert-sound.js` four ways; probe 1 against
probe 2 is the discrimination, and probe 4 (`<audio>` element) separates the audio-session
category from Web Audio proper.

**It has to be served from an origin the service worker does not control.** `sw.js` answers
*every* navigation with the cached shell, whatever path was asked for — the offline clause, and
correct — so both the deployed origin and `serve-https.mjs`'s 8443 hand back the Planbook app
instead of this page on any device that has installed the worker. The 2026-08-14 sitting reached
it on a second port for that reason. **The symptom of getting this wrong is the app opening and
looking fine**, which is why it is written here and in the file's own header rather than left to
be rediscovered: nothing errors, and the tool you came for is simply not the thing on screen.

**It is kept for good, the owner's call on 2026-09-30.** Its first header said "delete when done",
and then it was kept on a condition: the overdue tone's 👤 line was still failing, and the page was
to go when that line closed. WO-2.33 closed it that day, and the owner kept the page anyway, because
it had answered the first question of every sitting. It is now **the first thing to run if the tone
goes quiet again**, before any theory. The row above and this section stay with it.

## Testing on the iPad — `make-cert.mjs` and `serve-https.mjs`

```
node tools/make-cert.mjs      # once per machine, and again if the LAN address changes
node tools/serve-https.mjs    # every sitting
```

Then open **`http://<address>:8080/`** on the iPad — the setup page — and work down it. The app
itself is on **8443, over HTTPS**.

**Why not the static server `TESTING.md` used for WO-1.2.** A service worker requires a secure
context. `localhost` is specially exempted from that rule; a LAN address is not. So
`http://192.168.50.142:8000` cannot register `sw.js` at all — and the failure does not look like
one, because **Safari's own HTTP cache will re-serve the pages after the Wi-Fi goes off**. The
offline walk passes, the tick goes in, and what was actually proven is that Safari has a cache.
This is the WO-1.2 safe-area miss in a new place: a check that reports green while measuring
nothing. `serve-https.mjs` sends `no-store` on everything for exactly that reason, leaving only
the service worker able to answer. (`no-store` does not affect the precache — Cache Storage is
explicit and ignores `Cache-Control`.)

These do not break the no-script-required rule above. A teacher's tablet loads the deployed site
over ordinary HTTPS; this is scaffolding for testing that on hardware before there is a deploy.

**`certs/` is gitignored, and is the one thing `tools/` writes that is not committed.** It holds
two private keys, one of them a CA root that a machine has been told to trust. Regenerating costs
one command.

### Four things that fail closed and say nothing useful

1. **Installing the root is not trusting it.** iOS puts a newly installed root in a disabled
   state. Settings → General → About → **Certificate Trust Settings**, switch it on. Until that
   toggle is flipped nothing changes, and the symptom is a generic certificate warning that
   looks like the certificate is wrong rather than untrusted.
2. **There is no click-through for a service worker.** Safari will let you past the interstitial
   to *read* a page over an untrusted certificate, and still silently refuse to register a
   worker behind it. The app looks broken, or worse, looks fine until the network goes off.
3. **iOS ignores Common Name entirely**, and needs `IP:` in `subjectAltName` for an
   address-based URL, plus ≤398 days, `serverAuth`, and EC P-256 / RSA-2048 upward.
   `make-cert.mjs` sets all of it; the list is in its header because a hand-rolled replacement
   will get one of them wrong.
4. **A DHCP lease that moved leaves a valid certificate for the wrong host.** Signed, unexpired,
   and refused — reported identically to every other certificate problem. `serve-https.mjs`
   compares the certificate's addresses against the machine's on startup and says so.

And one that is not a certificate problem at all: **Windows Defender prompts on first bind**, and
a dismissed prompt — or a network typed Public — leaves the port open here and invisible from the
tablet. Symptom is "Safari cannot open the page", same as a wrong address. Load the HTTPS URL in
this laptop's browser first; if it works here and not there, it is the firewall.

## `verify-deploy.mjs` — the only check here that reads the deployment

```
node tools/verify-deploy.mjs                          the production origin
node tools/verify-deploy.mjs https://foo.pages.dev     any other one
```

**When to run it: by hand, straight after a deploy** — and again after any change to `_headers`, to
`sw.js`'s `SHELL` list, or to the Cloudflare zone's caching settings, because those are the three
inputs whose effect exists only at the origin. It is the mirror image of `verify-shell.mjs`, which is
run *before* a deploy: that one drives the app on `localhost`, this one reads what the host actually
served and asserts nothing about behaviour at all.

**It exists because WO-8.7's first deploy shipped two faults and every check in this repository was
green through both** — 628 of 628 before and 628 of 628 after the fix, the same number, because
neither fault is in the repository. `sw.js` precached `./index.html`, Cloudflare Pages answers that
path with a 308, `cache.addAll` followed it, and Safari then refused to serve the stored response to
a navigation: a white screen on the home-screen icon (WO-1.14). And `_headers` pinned
`Cache-Control: no-cache` on `/sw.js`, spelled correctly, and did not bind — the zone's own
four-hour Browser Cache TTL rewrote it to `max-age=14400`. One is the host's routing and one is a
setting in a dashboard. **What found both was a single HTTP request against the live origin.**

Seventeen checks, in six blocks: the shell document (200, HTML, `no-cache`), **the privacy policy**,
`/sw.js` (200, JavaScript, `no-cache`), the precache list read **out of the deployed worker** and
walked entry by entry, the deployed `CACHE` string against the working tree's, and the four paths
that would carry server-side code. Every request is printed with its status, content type,
`Cache-Control` and byte count, so a run is evidence a human can read rather than a row of ticks.

**The policy block is six of those, and it is the one to read before adding a check here** — every
one of the six exists because a status code could not see the thing it is about. This host answers
an unknown path with the app shell at **200**, so *"is the policy deployed"* is a question about the
document and not about the response: the block reads the `<title>` and the absence of the app's
`#homeView`. The three claim regexes match a **whitespace-normalised** copy, because the raw body
carries the source file's line wraps and a claim sentence that wrapped was reported missing while
sitting in the page in those words. And two checks are about the contact rather than one: the
placeholder token being **gone** is not the same fact as an address being **there**, and the way
the address went missing was Cloudflare rewriting it in flight — nothing in this repository moved.

**Three things in it look like oversights and are the work order.** The `SHELL` list is read out of
the **deployed** `sw.js` and never the local one — sourcing both sides from the working tree
compares a file with itself and passes forever, including against a deploy that never landed. Every
request is `redirect: 'manual'`, because `fetch` follows redirects by default and a followed 308 is
indistinguishable from a 200: measured on the live origin, `/index.html` reads `308 → /` with the
flag and `200` without it, which is exactly how the defect stayed invisible. And **there is no
retry**: a flaky answer is information, and a loop that hides one turns this into the confident pass
over nothing that `plans/dispatch-retro.md` keeps naming as worse than no check at all.

**An unreachable origin is not a red check.** This is the first thing in `tools/` that needs a
network, so a transport failure at any point — DNS, TLS, refused, timed out, or a socket dropped
half way through the walk — stops the run under a `COULD NOT REACH THE ORIGIN` banner, adds no
check, prints no summary, and exits **2** rather than 1. A network error reported as a failed
assertion says the deployment is broken when what is broken is the hotel wifi, and it spends the
credibility of the next red run. Exit codes: **0** all green, **1** a check failed, **2** could not
reach.

**Two things the host does that the checks are shaped around, both measured 2026-08-12.** This
deployment answers *any* unknown path with the shell document at **200 `text/html`** —
`/nope-does-not-exist` comes back byte-identical to `/` — so a status alone cannot see a file that
was never deployed, and the walk asserts that each entry's content type matches what its name
implies. That is also why the `_worker.js` / `_routes.json` / `/functions/` block asks whether those
paths answer **as a script** rather than whether they answer at all. What that block cannot do is
prove no worker is running: a live `_worker.js` intercepts every path including its own. The
repository half of that claim is WO-8.7's, checked in the tree and in the dashboard.

**Every one of the twelve was watched failing against the defect it is named for**, on a throwaway
fixture origin, before this section was written: `/sw.js` answering `max-age=14400` (the zone fault,
1 red), a `SHELL` carrying `./index.html` against a host that 308s it (the WO-1.14 fault, 2 red), a
deployed `CACHE` of `v45` against a working tree at `v46` (1 red), a precached stylesheet answering
the shell document at 200 (1 red), `/_worker.js` answering `application/javascript` (1 red), an
apostrophe inside the deployed `SHELL` array (4 red — the parse floor, and the three walk checks
reported *"not run"* rather than green over an empty list), a `SHELL` entry that exists only in the
deployment and 404s (1 red, which is the proof the list is read off the wire), `/sw.js` served as
HTML (6 red), `/` redirecting (4 red), `/` served as JSON (2 red), and the control fixture green at
12 of 12. Plus the three unreachable shapes — refused, `ENOTFOUND`, and the fixture killed mid-walk,
which stopped at *"nothing was asserted after 7 check(s)"* with **no** red check and exit 2.

**And one finding that is not about the deployment at all: `process.exit()` after a `fetch` aborts
the process on Windows.** Two of five runs on Node v24.16.0 exited `0xC0000409` — bash reports 127 —
with the full, correct output already on the terminal. A tool whose entire product is an exit status
handing back a random one is the worst defect available to it, so the exit code is **set**
(`process.exitCode`) and the process ends naturally; that measured 3 of 3 correct and costs nothing,
since the sockets are unref'd and the run still ends in about half a second. Worth knowing before
anyone "tidies" it back.

**The other scripts here were then looked at rather than left to a someday.** Only two of them can
hold a socket at exit: this one, and `verify-shell.mjs`, whose CDP connection is a global
`WebSocket` — which is undici, the same library. The rest (`wo-sweep.mjs`, `wo-gate.mjs`,
`wo-brief.mjs`, `wo-cost.mjs`) read files and cannot be exposed, so they were left alone rather than
converted on suspicion. `verify-shell.mjs` was converted to `process.exitCode` and measured three
runs before and four after: **exit 0 every time, ~200s each, no abort and no hang.** The
before-runs matter as much as the after-runs — they are why the conversion is not credited with
fixing anything observable, and why it is the *hang* that was being watched for. The hang is the risk
— that file kills a browser, closes a server and removes a profile directory before it ends, and if
any of those ever stops releasing its handle the run will sit there forever instead of exiting. That
would be a teardown bug, not an exit-code bug, and the comment at the bottom of the file says so.
No abort was ever *observed* in `verify-shell.mjs`; the change was made because the exposure is the
same and the cost is nothing, which is a different and weaker claim than the one above it.

**It gates nothing**, like everything else in this directory: no hook, no CI, no schedule, no other
script calls it, and the app ships whether or not it has ever been run. It closes no 👤 line either
— it reads headers, and whether the app *works* on a teacher's iPad is `TESTING.md`'s question.

## `verify-shell.mjs` — and why it is not a test framework

It is one `.mjs` under `tools/`, zero dependencies, run by hand. `CLAUDE.md` and Roll Call!'s
`plans/b-hygiene.md` rule out linters and test frameworks; Roll Call!'s
`design/execution-guide.md` §7 already says to verify by driving the built demo in headless
Edge over CDP. This is that, written down. **`TESTING.md` is still the gate** — nothing here
closes a 👤 item, because no emulator has a thumb or a safe-area inset.

It exists because WO-1.2 shipped `.search-box { min-height: 44px }` around a **19px input**.
The wrapper measured 44px, the input did not, and tapping above the text did nothing. A
stylesheet review calls that line compliant. Measuring it does not.

**It went green at WO-1.3**, 28 of 28. The one check that used to fail by design — the
`viewport-fit=cover` precondition, without which iOS resolves every `env(safe-area-inset-*)` to
`0` and the padding is inert — passes now that WO-1.3 set the meta value. That the run is green
still closes no 👤 item: it drives a page, not an installed app, and it has never seen a service
worker.

### It takes one argument, and it is a date — `--today` (WO-1.44, 2026-08-31)

```
node tools/verify-shell.mjs                    # the real clock, and this is the run that counts
node tools/verify-shell.mjs --today=2026-11-10 # the same run, taken as if today were that Tuesday
```

*(The example read `--today=2026-09-03` until WO-1.63, which made that date one the flag refuses —
see the floor below.)*

**The default is the real clock and that is a rule rather than a convenience.** A harness whose
ordinary run stopped measuring the day the teacher is actually in would have traded one blind spot
for another. Without the flag `SHIFT_DAYS` is 0, the page is handed nothing, and every value is what
it was before this existed.

**It moves BOTH clocks, and that is the whole of why it works.** `tools/verify/lib-dates.mjs` is the
one place this harness answers *what day is it* — `nodeToday`, the column walkers, `nodeNow()` for
the five sections that cut a fixture window out of "now", and `nodeNowMs()` for the three that ask
whether a stamp is fresh. The entry file takes the same offset and shifts the PAGE's `Date` with a
`Proxy`, installed on every new document, so `src/attendance.js` believes the same day Node does.
The attendance section's *"the date it will write is today in LOCAL time — the same day Node reads
off this machine"* check is what holds the two together, and it is asserted on a shifted run exactly
as it is on a real one.

**It shifts, it does not freeze.** `Date.now()` is the real clock plus a constant on both sides, so
every elapsed-time measurement in the run — the hall-pass clock, the overdue alerts, the render-cost
timings — goes on measuring what it measured. Only the zero-argument construction and `Date.now()`
move: `new Date('2026-09-08')`, `Date.parse` and `Date.UTC` forward untouched, so every ISO literal
in a fixture still means the day it says.

**What it is for, and what it is not.** It exists so that a date-coupled failure can be *reproduced
and then disproved* rather than argued about in a comment — WO-1.44's whole third acceptance line is
"proved on at least three different weekdays", and there is no other way to take that reading before
Thursday arrives. It is **not** a way to make an inconvenient check go away, and a run taken with it
says so twice, once above the first check and once in the summary: *"this run believed today was X …
it is evidence about that day, not about today."* A figure quoted out of a shifted run without that
sentence beside it is a figure about a day nobody was on.

**A typo throws rather than defaulting.** `--today=tuesday` stops the run with a message; silently
falling back to the real clock would produce a green run somebody would then cite as proof of a day
it never saw. **So does a date that does not exist** (WO-1.64): `--today=2026-13-40` and
`--today=2026-02-30` pass the `YYYY-MM-DD` shape, and the `Date` constructor rolls them over without a
word to 2027-02-09 and 2026-03-02 — so the parse refuses any date that does not come back out as the
string that went in, with the typo's own message.

**And a date before 2026-07-01 is refused, by ruling** (WO-1.63, 2026-10-07; floor lowered by
WO-1.64 the same day). The fixtures are built in the 2026-27 school year, and several sections type
dates in calendar 2026 that they assume today is already past: `verify/term-nav.mjs` (February and
March), `verify/log-entries.mjs` (June 1–10) and, latest, `verify/concern-list.mjs` (a term of
2026-06-01 … 2026-06-30, *in the past on purpose*, its header says) — **that June term sets the
floor.** Before the refusal existed, `--today=2026-01-20` — January of the year *before* the
fixtures' — ran thirteen minutes and ended in red lines that were not defects (`TESTING.md` § WO-1.62
names each). The ruling is that such dates are out of range, not that the fixtures are broken, so they
are refused rather than re-fixtured: the run exits 1 within a second, before a server or Edge is
started, naming the floor and suggesting `--today=2027-01-20`, the fixtures' own Quarter 3, which is
green. The floor is `TODAY_FLOOR`, beside the parse in `tools/verify/lib-dates.mjs`, with a comment
naming the fixture that sets it — **a fixture that types a later date it assumes is past moves it**,
and the run at the new floor is recorded. Only an explicit `--today` is checked; the real-clock run is
never refused. There is no upper bound, and none has been probed.

*(**The floor sat at 2026-09-19 for one work order, and what held it there was a check rather than a
fixture.** `verify/score-grid.mjs`'s WO-3.27 laptop-viewport check compared the box's top to 0
exactly; `scrollIntoView` lands on a whole pixel, so the top sat at −0.12px with nothing above the
grid, and only the past-due banner that fixture's* Unit test *(due 2026-09-18) draws from the 19th
moved it to +0.38. WO-1.64 gave the check the `- 0.5` its neighbours already used, mutation-proved
that a real overflow still turns it red, and brought the floor back to the June term — which gives
back the first eighteen days of the fixtures' September, where WO-1.44 and WO-1.53 took their
readings. `TESTING.md` § WO-1.63 and § WO-1.64.)*

**It grows with each work order: 28 at WO-1.3, 54 at WO-1.4, 82 at WO-1.5, 130 at WO-1.6, 162 at
WO-1.7, 164 once the line cap was retired and its two replacement measurements went in, 184 at
WO-1.8, 201 at WO-1.9, 222 at WO-1.11, 224 once WO-1.11's correction round added the fixture that
would have caught its one defect — fifteen of those last are WO-1.11's own, and the rest came
with WO-1.10, whose own figure was never written down here. Still 224 after WO-1.11's *second*
correction round on 2026-08-05, and that flat number is the interesting part: the iPad rejected
one-download-per-year outright, so "Back up all N years" was rebuilt on a hand-written zip
(`src/zip.js`) and six of those fifteen checks were rewritten around the new mechanism —
same claims, same count, different evidence, including a minimal ZIP reader in this harness
because Node has none and this repo will not take a dependency to get one. 231 at WO-1.12, and
those seven are one check repeated after seven class mutations: the home screen's cards are the
tab bar's second view and only the bar redraws itself, so until this work order, dropping one of
`src/shell.js`'s eleven `afterClassChange()` call sites left six of the eight drivable branches
green — three sites were already caught by existing checks, and the eighth (delete, offered only
on archived classes already off the grid) cannot be driven red at all. 260 at WO-2.1, measured on
the shipped tree — twenty-six of those twenty-nine are the attendance section, and the other
three are in the touch block: a home card that stopped being one button and became a container
with two, the marking screen's own coarse-pointer sweep, and the row that must not spill sideways
at 44px a mark. Three of the attendance checks assert an ABSENCE — no `P` anywhere in the
document, no control that commits anything, and focus that must not end up on the body — so each
was proved non-vacuous by mutation before the count went in here: storing `P` instead of deleting
it turns five checks red, repainting the dropped state in the untaken palette turns the
three-state comparison red, and handing the modal the detached opener sends focus to `<body>`.
274 at WO-2.1's rebuild, and the fourteen is a net figure rather than a count of additions: that
work order replaced the one-day marking screen with a six-day registry, so the attendance section
was rewritten rather than extended and three of its old checks had nothing left to ask. Two of the
new ones are worth knowing about. The column window is compared against a list this harness derives
from the CALENDAR in Node — the same "two runtimes, one clock, one answer" posture the local-date
check already used — because a window built from the records that exist would pass any check that
asked the app which dates it had picked, and omitting a forgotten day is the one failure that
screen exists to prevent. And the future-date refusal is the only place in this file that WRITES
through the `window.planbook` seam: there is no control to click, by construction, which is the
claim. Four mutations, all reverted: storing `P` turns seven red, painting an untaken cell in the
taken palette turns the three-state comparison red, dropping the `<= today` clause turns two red,
and dropping the past-column unlock takes tappable-cells-per-row from one to five. 280 at WO-1.13,
and six is a small number for a work order that moved a whole screen because ten checks were
RE-POINTED rather than added: the registry became a view in `<main>`, so everything that used to
open `attendanceModal` now drives `#classView` through a card, a header tab, or one of the two "All
classes" doors. Seven were added and one retired, which is where the net six comes from. The seven:
a card tap swapping what is in `<main>` with "no dialog opened" as its own clause, the way back
through the panel's door, the way back through the header's, a reload coming back to the class
rather than to the grid, the view carrying no dialog semantics at all, the registry carrying no
support data in either presentation mode, and the three states told apart ON A CARD rather than only
in a column head — that last one revived `window.__look`, which had been dead since WO-2.1 and was
still naming a hook that no longer exists. The one retired is the focus-return check: it asserted
that closing the dialog handed focus back to the card that opened it, and there is no dialog and no
close to hand it back from. The two "way back" checks are what stand in its place. Three mutations, all reverted: dropping
`showView` from `selectClass()` turns six red, leaving `role="dialog"` on the view turns one red, and
booting to the grid instead of the saved view turns one red. 282 at WO-1.13's correction, and the two
are the acceptance line that work order failed the first time: the class tab strip is no longer drawn
on the home view at all, so the added pair counts the controls a teacher could tap RIGHT NOW in each
view — visible ones, by `offsetParent`, because both sets live in the DOM at all times and a count of
the markup would report the same number from either screen. Nothing was deleted for it: five checks
in the classes section now take their reading of the strip from the class view, arriving through a
card the way a teacher does, and the year-switch check moved one clause onto the cards while keeping
the term nav as its proof that `refreshClassBar()` ran. Two mutations, both reverted: drawing the
tabs on the home view again turns two red, and blanking the caption that replaced them turns one
red. 299 at WO-2.10, and seventeen is a net figure over a section that was mostly RE-POINTED: a cell
became an object and a tap on a `?` came to mean "present", so nearly every existing attendance
check was reading a shape or a sequence that no longer exists. The reader changed with them —
glyphs come off `.attendance-cell` rather than off the `<td>`, because a `<td>` can now hold the
time caption too and `"T8:14a"` breaks every comparison against a string of letters. Three of the
new ones are worth knowing about: "one tap changes no other cell" reads all twenty-six cells before
and after, because the build this work order replaces would have passed a check that read the tapped
one; "every cell is an object" is asked of the whole document with the object count printed beside
the zero, since an empty document answers it just as happily; and the pre-WO-2.10 restore goes in
through `restoreFromText()` and the real confirm, because that path is the only thing standing
between a teacher and the backup already on her disk. Four mutations, all reverted and tabulated in
`TESTING.md` § WO-2.10. 330 at WO-2.8, and sixteen of those are hall passes — the reload check
among them reads the open pass straight out of IndexedDB rather than asking the app, because that
is the only question a desk can answer about "survives a force-quit". 344 at WO-2.11, and the
fourteen are the pass banner and cancel. Four of them are worth knowing about: the byte-identical
claim is asserted against `JSON.stringify` of the whole log rather than against a count, because
cancel-as-a-zero-minute-return keeps a count honest and is exactly the defect; the cancelled note is
searched for across the **whole serialised document** rather than in the two arrays a check might
think to look in; and the gate — cancelPass() refusing a pass that has already been returned — is
the one thing in this section driven through the seam rather than through a control, because a
finished pass has no card and therefore no button. And the fourth is the desk half of a 👤 line
rather than the line itself: Return and Cancel are measured as different SHAPES (filled against
outline) because "they cannot be confused at speed" is the owner's call, but "they are drawn
identically" is a thing a refactor can do by accident and a computed style can catch. Seven
mutations, all reverted and tabulated in `TESTING.md` § WO-2.11. 359 at WO-2.12, and **ten** of
those are portrait showing today — but the tree WO-2.12 arrived on measures **349**, not the 344
this line recorded at WO-2.11. That figure was five short of what shipped, and the correction is
arithmetic rather than a re-run: `git diff` against the WO-2.11 commit adds exactly ten `check()`
calls and re-points one, so 359 − 10 = 349 is the number the previous tree really had. The footnote
below already describes this happening once; it has now happened twice, both times the same way —
checks added after the count was written down. Three of the ten are worth knowing about. **The
rotation is not simulated**: nothing between the two orientations calls `renderAttendance()`, because
"landscape still draws six, with no reload" is a claim about a media-query listener and a harness
that repainted the screen by hand would go green against a build with no listener in it — which is
precisely what every other section of this file does, and why the defect could exist unnoticed. And
the long-name check in the WO-2.10 note-panel block **changed sides** rather than being deleted: it
used to assert that a long name in portrait wants MORE than the other columns leave (the cap being
load-bearing was the precondition that made the note-panel measurement non-vacuous), and one day
column reverses that arithmetic, so it now asserts the thing WO-2.12 promised in its place — the
name is drawn in full and the ellipsis never engages. The third is the only check in that section
that is nobody's acceptance line: an unlocked past column is module state, a rotation walks straight
past it, and turning the iPad upright with Tuesday unlocked left today's cells read-only under a
banner naming a day that was no longer drawn — so the check drives the ✏ in landscape and reads the
screen after the turn. Five mutations, all reverted and tabulated in `TESTING.md` § WO-2.12.
**361 after the rotation trigger was re-cut the same day**, and the two added checks are the ones the
shipped build would have failed: the owner's iPad turned once, worked, and then stopped answering, so
the section now turns the device **four more times** and asserts a count on each. The other change is
a subtraction — the narrow-laptop-window checks no longer call `renderAttendance()` by hand, because
the repaint hangs off `resize` now as well and a hand render would hide the loss of it a second time.
Everything above about the rotation not being simulated still holds and now covers three signals
rather than one. **366 after the paging anchor**, five checks later the same day: the owner paged back
three windows, turned to portrait and landed on the 4th rather than on today. Four of the five turn
the device; the fifth deliberately does not — a laptop window dragged from six columns to five is the
same defect with the rotation taken out, and it is the only one of the five that catches the window
arithmetic on its own once portrait is pinned to today.** **379 at WO-2.3**, and the thirteen are
days off and pre-drops: twelve at the end of the attendance section, one in the coarse sweep. Four
are worth knowing about. **Every one of the twelve carries `doc.attendance` serialised byte for
byte**, beside whatever else it is asserting — that work order's Traps line is a copy appearing in
that array, and a build that made the copy would pass every *visible* claim in the section: the
columns go grey, the cards say "No school", and the only thing that gives it away is the array being
compared to itself. Proved by mutation, and it is the largest single mutation result in this file so
far — copying the event onto records turns **ten** of the twelve red. **The range is five weekdays of
a six-weekday window and the sixth is dropped by hand first**, which is two precautions in one
fixture: the day outside the range is what stops a covering test that ignored its dates from passing
(mutating `coversDate()` to `return true` turns one red), and it puts a covered column and a dropped
column side by side on one screen, because those are the two quiet greys in this palette and "they
are still two colours" is a claim a refactor breaks by accident (painting covered in the dropped
palette turns one red). **The future pre-drop is asked of the predicate rather than of the screen**,
and that is not a shortcut: the honest question about "a *future* dropped event naming two classes"
is what `stateOf()` answers on that date for all six classes. *(When this was written the registry
also had no column after today, so there was no rendering to read either. Since 2026-08-08 there is —
the punch-list block below reads it.)* And **the snow-day check is arithmetic over
three groups, not two** — taught, dropped-from-its-own-record, and nothing recorded — which is the
precedence rule in full; it was written over two groups first and went red against a correct build,
because a class that dropped today from its own ledger stays `dropped` and does not become
`covered`. Six mutations, all reverted and tabulated in `TESTING.md` § WO-2.3. **One trap re-paid on
the way**: the coarse-sweep check navigates to the home view to reach the days-off door, and the
class tab strip is drawn on the class view only — so leaving the run there made the roster block
below read an empty tab list and fail four checks about panels it never opened. It goes back into a
class through a card before it hands on.

**The punch-list block at the end of that section (2026-08-08) is a different kind of thing, and
worth naming as such: it is what the first iPad sitting sent back after every acceptance line above
had already passed.** Nine checks, plus one in the coarse sweep. Six of them are about the
registry paging FORWARD, which is the hole the sitting found — a day off could be set ahead and not
looked at ahead. The one to keep is *"reading a week that has not happened yet wrote nothing"*: the
change that opened those columns is a rendering change, and the only reason it was safe is that the
refusal to write tomorrow lives in the writer, so the check asserts `doc.attendance` byte-identical
across the whole forward walk exactly as the block above it does. The coarse-sweep one is the other
lesson: **"Days off" spilled through its own border on the iPad with every 44px check green**, because
a `nowrap` button can clear 44px in both directions and still be narrower than its own label — so
that check measures `scrollWidth` against `clientWidth`, which is the defect itself rather than a
proxy for it, and asks it of every button in that header row.

**405 on the tree WO-2.5 arrived on, and 428 when it left** — and the first of those two numbers is
measured rather than carried forward, because the line above stops at 379 + the ten-check punch-list
block and the tree really had 405. That is the footnote below happening a third time; the run was
made before a line of this work order was written, so the twenty-three are a count of additions and
not an arithmetic difference. Twenty-two of them are the keyboard section, which runs on a FINE
pointer and before the coarse sweep on purpose — the keyboard path is the laptop's, and since
2026-08-08 the laptop is the device of record. The twenty-third is in the coarse sweep: the new ⌨
door measured for `scrollWidth` against `clientWidth`, which is the "Days off" spill from the first
iPad sitting asked of the next button of the same shape rather than left to be rediscovered.

Five of the twenty-two are worth knowing about. **The walk dispatches exactly one ArrowDown and
then one letter per student and nothing else** — no arrow between the letters — because a check that
pressed ↓ to move on would go green against a build where a letter marked but did not advance, and
that build passes the acceptance line and still fails the term. **Two of the three "this keystroke
writes nothing" checks were VACUOUS when first written**, and were caught by the mutation runs
rather than by review: setMark() refuses a no-op, so a letter that happens to match the mark already
on the cell leaves `doc.attendance` byte-identical whether the guard is there or not — they now read
the cell first and press a letter that would change it. **The focus check asks the element
`:focus-visible` rather than reading the rule off the stylesheet**, because the global rule being
present and the ring being drawn are two different facts and it is the second one acceptance line 3
is about. And **Enter-on-a-cell is a check of its own**, because the keyboard walk re-focuses through
selectStudent() and would paper over the loss: removing paintColumn()'s hand-off to the replacement
cell leaves every other check green and only that one red. And the fifth is the only one in the
section that is not about the keyboard at all: **the screen-reader deliverable was already met by
WO-2.1 and had nothing watching it**, so the check asks the whole class view what that deliverable
asks — every button has an accessible name, and every button whose visible text is one glyph carries
both an `aria-label` and a `title`. 150 buttons, 55 of them one glyph. Eight mutations, all reverted
and tabulated in `TESTING.md` § WO-2.5.

**449 at WO-3.1**, and twenty-one of the twenty-two is a new section; the twenty-second is a
RE-POINT rather than an addition, which is why the arithmetic reads 428 + 21. The re-pointed one had
asserted that a new class arrives with `categories` EMPTY — true, deliberate, and documented in
`src/classes.js` in a comment naming WO-3.1 as the condition it was waiting for — and now asserts
the starter set and that its weights total 100. Three of the twenty-one are worth knowing about.
**The float-tolerance check was vacuous when first written and was caught by its own mutation
run**: it used 12.5 + 87.5, which sums to exactly 100 in binary, so it went green against a build
where `isBalanced()` compared with `===`; the set it uses now (40.1 + 34.7 + 25.2 = 100.00000000000001)
was found by search, and it is the only check in the section that can tell the tolerance from a
strict equality. **The total is asserted as a SUBSTRING of the sentence a teacher reads** — "95%" —
rather than as a boolean about the banner being amber, because "these weights are invalid" satisfies
every other clause in that check and is precisely what the work order forbids; mutating the copy to
say exactly that turns three red. And **every claim about the total is made twice, once on the
banner in the editor and once on the badge on the class-manager row behind it**, because those are
two renderings of one number drawn by two modules — dropping the repaint chain in `src/shell.js`
leaves the banner right and the row a keystroke behind, which is a defect only a check that reads
both can see. Five mutations, all reverted and tabulated in `TESTING.md` § WO-3.1.

**473 at WO-3.2**, and twenty-four is a count of additions: twenty-two in a new letter-grades section
and two in the coarse sweep. Three of them are worth knowing about. **The mapping is read through the
seam and driven through the fields**, because nothing in this app displays a grade — no engine, no
grid — and that work order forbids building a preview over student data to demonstrate one; so a
boundary is typed into the real `<input>` and `letterFor()` is then asked what it makes of a
percentage, which is the only way to tell a build whose ranges come out of the exported mapping from
one whose panel does its own arithmetic. **No boundary is written down in this file except the ones it
types on purpose** — the seeded scale is compared against what came out of the document, because
90/80/70 belongs in seed data and a harness asserting `93` would be a second copy of a school's
grading policy living in a tool. And the third is a fixture that proved nothing until a mutation said
so, which is the WO-3.1 float-tolerance footnote happening again in a new place: **the check that a
scale is never sorted behind the teacher probed 89.4 and 89.6, and a `letterFor()` mutated to sort
descending answers both of them identically** — reordering an A at 89.5 above an A− at 90 changes
nothing below 90. It went green against the defect it exists for. The probe that catches it is 92,
where the list says A and a sorted list says A−. Four mutations, all reverted and tabulated in
`TESTING.md` § WO-3.2.

**515 at WO-3.3**, and forty-two is a count of additions in one new section: the assignment list, the
three-tab screen switcher, and the two dialogs that write one assignment. Five of them are worth
knowing about. **The trap check is asserted from both ends and only one end has a control.** WO-3.3
forbids a duplicate carrying its source's `categoryId` into another class, so one check reads the copy
the real dialog wrote and asserts it wears the TARGET's category or none; the other plants an
assignment in class B wearing class A's category id — the shape a restore or a hand edit can produce,
which no button can — and asserts it is absent from A's list **and** absent from the count in A's
category-removal confirm. The second is the expensive half: an unguarded count is what a teacher agrees
to destroy. **The always-opens-on-Attendance line is driven the way the work order asks for it and not
the way a desk would reach for.** It leaves one class on Assignments, opens a second, and comes back,
because a per-class memory is invisible until the second class; then it does the same thing across a
reload and asserts `planbook_openView` never held anything but `class`, which is the cross-reload form
of the same defect. **The coverage bar needed a roster and the run does not leave one where it can be
used** — the only class carrying students is the one restored from a pre-WO-3.1 backup, which has
neither terms nor categories and so cannot hold an assignment at all — so this section adds two
students through the real roster form and takes them out again at the end. Deliberately not added to
the class that already has 26: the attendance section asserts that number, and a fixture that quietly
changes another section's arithmetic is worse than no fixture. And **one check is honest about being
unable to demonstrate its line**: WO-3.3's seventh acceptance line says a student's name leaves the
strip when you switch away from their detail, and there is no detail screen in this build to leave —
so what is asserted is the rule's safe direction, that a name set through `setDetailBreadcrumb()` with
no detail open is drawn on neither strip. The line is re-homed to WO-3.7 rather than ticked. And
**the duplicate's fixture had to be built in both directions, which it was not at first.** The check
that says a copy wears the target's own category id "or none" was written against a document in which
no two classes shared a category name, so only the *no match* path was ever taken and a
`matchCategory()` returning `''` unconditionally would have passed the whole section — the verifier
found it by asking what would have to be true of the fixture for the bug to be invisible, and the
answer was the fixture. It now renames the source's category through the real name field to a name no
other class has, drives the dialog against that, then adds a category of that same name to the target
through the real manager and drives it again: the refusal and the match, each asserted, with the
fixture itself asserted before both. Seven mutations, all reverted and tabulated in `TESTING.md`
§ WO-3.3.

**522 at WO-2.17**, and the seven are one new section directly under the assignments one, which is
where that section's own comment had left the registry's term-totals gap "to whoever owns it". Three
things about it are worth knowing. **The three checks that carry the acceptance line were written and
run RED first**, against the unfixed tree — `519 passed · 3 failed` — because this work order asks for
the pre-fix failure in as many words, and a check written after a fix has never demonstrated that it
can fail. **The fixture is two dated terms over records the block plants, three meetings in one window
and five in the other**, so the claim is a number that has to move rather than a repaint that has to
happen: a check that read the term LABEL at the front of the totals line would go green against a
build that redrew that line out of the same stale totals. And **the Traps line is measured with a
sentinel attribute rather than argued from the diff** — `data-wo217-sentinel` on one row of the grid
survives a repaint of the figures and does not survive `renderAttendance()`, which empties tbody, so
the blanket fix this work order forbids turns exactly one check red while leaving the two "the figures
moved" checks green. The totals element is overwritten by hand before every term tap made from a
screen that is *not* the registry, which is how "a screen that does not read the term is not
repainted" is asserted as text still sitting there afterwards. Two mutations, both reverted and
tabulated in `TESTING.md` § WO-2.17.

**537 at WO-2.18**, and only two of the fifteen are that work order's: the tree it arrived on
measured **535**, because WO-3.4's thirteen grade-engine checks landed without reaching this line.
Measured on the tree, not carried forward — which is the footnote below happening for the third time,
and the reason it is worth thirty seconds is that the arithmetic 522 + 2 would have read as a green
run of 524 for as long as anyone believed this line. **Both of the two hang off WO-2.17's fixture
rather than standing up a second one**, which is what the work order asks for and also what makes the
first of them cheap: the two dated terms, the planted student and the three-meetings-against-five are
already there, and all the check adds is the ⋯ tapped before the term is. **The first was the third
surface `paintRenderedTotals()` paints.** Its header comment named three — the class line, one line
per row, and the open row detail panel — and WO-2.17's seven asserted the first two, so a check that
asserts two of three painted surfaces licenses the third to be deleted. It was read out of the DOM,
from the text in the panel's own totals line, and never from the totals map: a figure recomputed
correctly and never painted is the whole bug, and re-reading the map is how a check goes green
against exactly that. *One correction to that reasoning, found by running the mutation rather than
arguing it: deleting the call turned **two** red, not one — WO-2.13's filtered-out-row check was
already watching that same line from the MARK path. So the harness was not blind to the deletion; it
was blind to it on the term-switch path, which is the one WO-2.17 shipped and the one where nothing
else would have moved the figures back.* **Both of those checks are past tense from WO-2.53**, which
deleted the panel and the third surface with it: what that function paints is the class line, the row
lines and WO-2.51's band, all three asserted. The rule outlived the checks and is why this paragraph
stays — a painted surface nobody asserts is one a later work order deletes for free. **The
second drives `selectTerm()` with a term id borrowed from another class
in the same document**, which no control can do — the nav only ever draws the open class's terms —
and asserts the absence of all three of its writes: the preference serialised byte for byte, the
nav's own active mark, and the live region, pre-filled with a sentence of the harness's own so that
silence is text still sitting there rather than an empty string that was always empty. It catches the
throw rather than letting it fly, and asserts on that too, because a build whose guard is gone
reaches `term.label` on a term the class does not have and dies **before** it can write a preference
or announce — so the three absence claims would all have been satisfied by a screen that had just
broken. Two mutations, both reverted and tabulated in `TESTING.md` § WO-2.18.

Update this line when you add checks — a stale count here reads as "the harness has not been touched since
WO-1.3", which is the opposite of true and makes a green run look smaller than it is.

*(This line said 79 for WO-1.5 and the real number was 82: the three checks added with the per-year
backup fix on 2026-08-04 never reached it. Measured, not guessed — `git stash` and a run on the
WO-1.5 tree. A count that is nearly right is the same problem as a stale one, so it is worth the
thirty seconds.)*

**554 at WO-3.5, and the line above stops at 537 — the third miss, and the reason WO-2.19 exists.**
WO-3.5's seventeen are counted in `TESTING.md` § WO-3.5 (*"554 of 554 with zero skips, 17 checks added
in one new section"*) and never reached here, which is WO-3.4's thirteen happening again one work
order later. Measured on `1f5217c` on 2026-08-10, not carried forward: `554 checks · 554 passed ·
0 failed · 0 skipped`, 13,150 lines, 23.7 lines per check, 177s. **That number is still maintained by
hand and there is no honest way to make it otherwise** — it is `results.length` at the end of a
177-second browser run, and the sweep that guards the line below opens no browser by design.

**563 at WO-3.17**, measured the same way: `563 checks · 563 passed · 0 failed · 0 skipped`, 13,558
lines, 24.1 lines per check, 182s. Nine of the ten call sites added are a new section at the foot of
the file — the Assigned and Due fields — and the arithmetic 554 + 10 = 564 does not hold because one
existing check was RE-POINTED rather than added, while the tenth new site is a fixture guard's
failure arm that a green run never reaches. WO-3.3's
*"no date field auto-populates: a new assignment arrives with both dates empty"* asserted the exact
behaviour the owner overruled on 2026-08-10, so it now asserts that both dates arrive on today and
that nothing schedule-shaped fills them, which is the half of that line that never changed. Four
things about the new section are worth knowing.

**It runs at two widths, and the split was forced by an artifact that reads exactly like an app
defect.** Written as one 390px pass, two of its checks failed reporting the values of a dialog that
had never opened: at 390 the page reports `document.documentElement.clientWidth` 390 and
`window.innerWidth` 524, and `95vw` resolves to 370.5px — the layout viewport is 390, the visual one
is 524, and the page is at a scale of about 0.74. `getBoundingClientRect` answers in layout
coordinates and `Input.dispatchMouseEvent` takes visual ones, so a click at the left edge lands and
one aimed at a row control near the right edge misses by about a third of the screen. Changing the
device scale factor from 3 to 2 did not fix it, which is how that suspicion was eliminated. So
everything that clicks a control runs at 1024x768 and only the geometry runs at 390, reached with the
one control at the top of the panel. It is **not** in the numbered trap list below, because that
list's rule is two independent diagnoses and this has one; it is written up at the point in the
harness where it bit, and a check now asserts the two viewports are equal before anything is clicked.

**The fields are measured EMPTY, and after this work order that is a state a teacher reaches only by
clearing a date.** Part two puts today in both dates on creation, so a block that opened a new
assignment and measured what it found would be measuring boxes with values holding them open — while
the owner's screenshots are of empty ones. The section therefore creates an assignment, clears both
dates through the real fields, and measures what is left; the emptiness is asserted **inside** the
same check as the geometry, so a build that stopped clearing cannot quietly turn it into a
measurement of two filled boxes. Proved by mutation: applying the default on OPEN rather than on
creation turns that check red along with three others.

**One check is honest about measuring the mechanism only as far as a laptop can see it.** The iPad
symptom is WebKit painting the native date widget over the box the stylesheet sized; headless
Chromium honours the box already, so it can demonstrate neither the defect nor the fix. What is
asserted instead is that the `appearance` reset is live on both fields as a **computed style** — it
says the declaration reaches the right element, not that iOS obeys it, and it exists so the one line
the whole fix rests on cannot be tidied away without something going red. The 👤 line stays owed.

**And the prose check reads two surfaces rather than the one the work order names.** The bold
promise that had become false was copied in the editor dialog as well as under the list, and a
rewrite that fixed one would have left the dialog contradicting itself an inch from the field.
Reverting only the editor's copy turns that check red with the list hint still correct. Four
mutations, all reverted and tabulated in `TESTING.md` § WO-3.17.

**582 at WO-2.6**, measured the same way: `582 checks · 582 passed · 0 failed · 0 skipped`, 14,038
lines, 24.1 lines per check, 185s. Eighteen call sites added — seventeen in a new section at the foot
of the file for the history dialog, the printed record and the CSV, plus one in the coarse sweep for
the 🖨 door and the student's name, which became a control at this work order. Four things about the
new section are worth knowing.

**The fixture is built so that a second walk over the ledger cannot survive it.** Inside the open
term there are six recorded meetings and, beside them, two records that must appear nowhere: one
carrying an `exception`, and one outside the term's dates. Both are what a hand-rolled filter gets
wrong, and both are why acceptance line 1 is written as *"the two agree"* — a history built from its
own walk would list eight rows over a percentage computed from six and nothing on screen would look
broken. The dates are written down in the harness and compared **as a list**, never counted. Proved:
giving `attendanceHistory()` its own filter with no `stateOf()` in it turns three red, and the
detail line reads `last row "5 of 7 · 71%", badge "67%"` — which is the acceptance line failing in
its own words.

**Acceptance line 4 is asserted in BOTH presentation modes, and the mode-off pass is the one that
matters.** Support data is planted on the student first — a plan, a case manager, an accommodation,
a medical line and a behavior plan, each with a sentinel — and its presence in the serialised
document is asserted before either surface is read, because an absence check over a student with
nothing on file proves nothing. Then the history, the record and the CSV **text** are searched for
every sentinel with the toggle off (support data visible everywhere else in the app) and again with
it on. The search covers `JSON.stringify(classRecord())` as well as the two rendered surfaces, which
is deliberate: the strongest form of this guarantee is that the data never reaches the shape the
surfaces are built from. Proved by the mutation the work order's brief predicts by name — carrying
`supports` onto the record shape and printing it behind the visibility switch turns **three** red,
including *both* mode passes, because the gated build still has the data in hand.

**The CSV is read as text through the seam and never as a downloaded file**, which is `src/backup.js`'s
own build-it/hand-it-over split reused: `recordCsv()` takes a record and returns bytes with no DOM in
it, so the BOM, the CRLF endings, the column order and the quoting are asserted character by
character. A student called `O"Brien, Jr` is in the fixture for one clause alone — a `join(',')` with
no quoting turns that row into two extra columns, silently, in a file the teacher opens weeks later.
Proved: removing the quoting turns two red, on a row that parses to width 1.

**And the section never calls `printRecord()`.** *(True until WO-2.25, which taught it WO-3.7's stub
and drove the real 🖨 Print button — see that block below. Everything else in this paragraph still
holds, including what stays owed to a human with a printer.)* `window.print()` in a headless browser prints
nothing and can block, and no emulator has a sheet of paper, so *"the print view fits a class on a
page"* stays owed to a human with a printer. What is measured instead is the two halves a laptop can
see — the header carries the class, the term, the range and the meeting count, and a term of thirty
meetings comes out as **two** slices of 24 and 6 rather than one table nobody could print (mutating
the slice size to 100 turns one red) — plus the gate: every `@media print` rule touching this surface
is selected under `body[data-attendance-print]`, and `<body>` carries no such attribute at rest, which
is what keeps a Ctrl+P made anywhere else in the app from printing a blank sheet. Six mutations, all
reverted and tabulated in `TESTING.md` § WO-2.6 — and one of the six is tabulated as a **failed
mutation run** rather than as a result, because its edit never applied and the green run it produced
meant nothing until it was re-run.

**591 at WO-2.21**, measured the same way: `591 checks · 591 passed · 0 failed · 0 skipped`, 14,230
lines, 24.1 lines per check, 193s. Nine results out of **three** call sites, and that ratio is the
work order: the sweep now opens every view in `<main>` and measures each one, so two of the three
sites fire once per view. **The nine exist because the old sweep measured one screen and sounded like
it had measured the app** — `.hidden` is `display: none !important`, the sweep skips anything that
computes to `display: none`, and every view but the one on screen is `.hidden`. WO-3.5's ~250 score
inputs went through that gap and this harness reported green over all of them. Three things about it
are worth knowing.

**The views are enumerated from the document and opened through the real navigation, and the second
half of that is the decision.** `<main>`'s element children *are* the view list (src/views.js's
header), so a screen added to `index.html` and not to the harness's `VIEW_PLAN` turns a check red and
names itself rather than being silently unmeasured. Un-hiding each view in turn would have been
cheaper and would have gone **green over the defect that produced this work order**: `#scoresView`
shipped with its only segment disabled, so the view existed and was drawn and no teacher could reach
it — un-hiding measures a beautiful grid there, and clicking the door cannot. A view whose door is
missing or disabled therefore fails by name here instead of being skipped.

**Every view carries its own floor, and the floors are small on purpose.** Zero controls measured and
zero controls undersized are the same green, so each view asserts a count before it asserts a
measurement — 7 · 27 · 5 · 4 on this tree, floors 3 · 20 · 5 · 4. They are that low because of what
the run's document holds by then: the assignments section has deleted every assignment and the class
left open has no roster, so `#assignmentsView` and `#scoresView` are in their empty states and what
is left on them is panel chrome. **That is also why WO-3.5's by-hand block stays**, which is the one
sentence its work order asks for: the general mechanism can reach that screen and cannot reach a
*full* one, and 250 cells is what WO-3.5's acceptance line is about. Proved rather than argued —
deleting that block outright leaves `588 checks · 588 passed`, with `#scoresView` still opened and
measured by the general mechanism at **4 controls** instead of the **259** the block itself prints on
a real run (`measured 259 visible control(s) with the grid open`, 250 of them score cells). What is
no longer duplicated is the measurement itself: one `measureIn()` builds it, and the two skips and
the definition of "a control" are written down once.

**Two mutations, both reverted.** Planting an empty view that is a real class screen (`index.html`,
`src/views.js` and `src/screen-nav.js`, plus its `VIEW_PLAN` entry) turns its two checks red on the
floor — *"0 control(s) measured"* — rather than passing for having nothing to complain about; planting
a second view that the harness has never heard of turns the enumeration check red naming
`wo221UnknownView`. The same run also caught something a desk review would not: the restore that puts
the page back for the sections below depended on the last view opened having a switcher in it, which
an empty one does not. It now goes out to the grid and back in through the class's own card, which is
the route a teacher has when a screen has no door onward.

**674 at WO-2.25**, measured the same way: `674 checks · 674 passed · 0 failed · 0 skipped`, 16,921
lines, 25.1 lines per check, 206s. Thirteen call sites added and one deleted, all literal, none in a
loop and none a fixture-guard arm — so the executed count moves by the same twelve, 662 → 674. The
work order is one module (`src/print-gate.js`) replacing three copies of a print gate, and the
harness half of it is that **all three print surfaces now make the same five readings**, where two of
them made almost none. Three things about it are worth knowing.

**The check that was deleted is the reason the work order exists.** *"and the attribute comes back
off, so the next Ctrl+P is the browser's business again"* asserted that `data-detail-print` was gone
700ms after the tap. It passed on every run and the surface was broken anyway — it measured the
release timer, and the timer was the bug. The grade sheet's equivalent had already gone the same way
at WO-3.9; this is the second and last of them. **What a gate is 700ms after a tap is not what it is
when the browser prints.**

**The attendance section drives `printRecord()` for the first time.** Its header used to say it never
could — `window.print()` blocks in a headless browser — and WO-3.7's answer, stubbing `window.print`
and taking the reading inside the stub, is what it now borrows. Until this work order the only thing
measured about that gate was that `<body>` carried no attribute **at rest**, which is green on a
build that prints the whole app on the second tap of a sitting.

**Four of the thirteen fail on the tree as it stands, and the other nine were watched failing under
mutation instead**, which is the honest version of the acceptance line that asks for all of them.
Thirteen is the denominator and not twelve: twelve is the net after the deleted check, and a check
that no longer exists is not one anybody can watch fail. Against the unfixed
`src/attendance-report.js` and `src/detail.js` — the timer, verbatim, as shipped — the run is `674
checks · 670 passed · 4 failed`, and the four are *"the gate is still on"* and *"a print the browser
refused and the teacher then allowed re-gates itself"* on **both** surfaces. Of the nine that passed
there, four are shaped as absences the buggy build also satisfies — the timer had already cleared the
attribute, so *"`afterprint` clears it"* and *"a Ctrl+P made when the surface is NOT up clears it"*
pass for the wrong reason — and they went red on mutating `src/print-gate.js`'s `afterprint` listener
and `syncAll()`. The other five are not absence-shaped at all: the two one-tap readings and the three
isolation readings, four of them red under a doubled `print()` with the gates shared, the fifth under
`src/attendance-report.js` gating on `data-detail-print`. Four plus four plus four plus one — the
table under `TESTING.md` § WO-2.25 has each mutation, with the failure text.

**677 at WO-2.25's second correction round**, and it is the first section in this file whose subject
is not a screen: `677 checks · 677 passed · 0 failed · 0 skipped`, 17,011 lines, 25.1 lines per check,
214s. **A gate attribute is not a click hook**, asked of all three gates, at the foot of the file after
the WO-3.9 teardown because it depends on no fixture. The owner found the bug it covers on her own
machine the day the work order passed: pressing **Ignore** on Chrome's *"blocked from automatically
printing"* leaves the gate on `<body>` — which is the fix behaving correctly — and the detail screen's
Print button was named `data-detail-print`, the same string as its gate, so `src/shell.js`'s delegated
`closest()` walked up to `<body>` and matched **every click anywhere on screen**. Every click re-opened
the print dialog. The deleted 500ms timer had been hiding it for a year of copies; **the fix that made
the gate self-correcting is what made the collision reachable**, which is why there was no check for it
anywhere in this file. The check sets each gate on `<body>` in turn, clicks three things that are not
controls — `<body>` itself, the header's own box, `<main>` — and counts `window.print()`. On the
unfixed tree it reads `{"body":1,"header.header":1,"main":1}`. **It asks all three surfaces on
purpose:** the other two are safe by luck of naming (`data-attendance-record-print` against
`data-attendance-print`), so a detail-only check would have re-asserted an accident, and the fourth
print surface Phase 4 and Phase 6 want is the one this is really for.

**The harness holds 2216 `check()` call sites**, and that is the number `tools/wo-sweep.mjs`
asserts on every run — the sentence you are reading is the one it greps for, so rewording it turns the
sweep red rather than turning the check off. **Recompute it with the sweep, never by arithmetic:**
`node tools/wo-sweep.mjs | grep 'call-site'` prints the count it just took, and the executed count in
the paragraph below it comes from a `node tools/verify-shell.mjs` run and from nothing else. (Both
numbers went stale together once — WO-3.26's dead dispatch left the call-site line behind and turned
the sweep red for a run that had never happened.) **Since WO-1.26 the count spans `tools/verify-shell.mjs`
and the files under `tools/verify/` that it names**, and the sweep reads the entry file's own
`STATIC_SECTIONS` and `BROWSER_SECTIONS` rows to know which those are rather than scanning the
directory — the set counted is the set run. The split moved 1141 to 1141: the modules'
`const { check, … } = h;` lines are not call sites, because the pattern wants a `(` after the name.
WO-4.5 moved it from 1141 to 1160: nineteen literal call sites in one new section at the foot of
the run order (`verify/cooldown-quiet.mjs`), none of them inside a loop and none of them a failure
arm — so the section contributes nineteen executed results to a green run. Its two guards are
`skip()` calls rather than `check()` calls (no `window.planbook`, and a fixture that did not
install), which is why they move this number by nothing and show up in the run's own skip
accounting instead.

**WO-5.1 moved it from 1160 to 1179**: nineteen literal call sites, the whole of
`verify/merge-fields.mjs` — a file that work order created — none of them inside a loop and none a
failure arm, so the section contributes nineteen executed results to a green run. Its two guards are
`skip()` calls again (no `window.planbook`, and a fixture that did not install), on the WO-4.5
pattern directly above; the harness's two `else check(` sites are in `verify/touch-targets.mjs` and not
here. **This entry was written three work orders late, at WO-1.33, and its run figures are recovered
rather than measured at the time**: `1194 checks · 1194 passed · 0 failed · 0 skipped`, 407s, exit 0
— WO-1.33's before-run, which is this harness unchanged, since 1179 is what the sweep asserted on
every run between the two and nothing in between touched `tools/verify/`. **Its printed LINE figure
is the one that cannot be trusted**; the honest length is 35,593, taken out of `git`, and the trap is
written up under WO-1.33 below. The gap between sites and results sits at −15 here too.
*(Why it was missed, because the reason generalises: WO-5.1's dispatch was killed by a quota at the
implementer's return, and the recovery went looking for the live mutation it had left in `src/` —
correctly, that being the dangerous half — rather than for the paragraph it had not yet written.*
**A dead dispatch loses its bookkeeping as well as its claims**, *and the bookkeeping is the half
nothing turns red over: the sweep asserts the count at the top of this section, never that a count
which moved was explained.)*

**WO-1.33 moved it from 1179 to 1182**: three literal call sites, none of them inside a loop and
none a fixture-guard arm, added *inside* the existing § *"the merge-field resolver (WO-5.1)"* rather
than as a section of its own — it is a fixture change and an assertion, not a new surface — so the
block contributes three executed results and **the run prints 1197**:
`1197 checks · 1197 passed · 0 failed · 0 skipped`, 35,697 lines, 29.8 lines per check, 408s,
exit 0, measured 2026-08-28 on the delivered tree. **The gap between sites and results stays
at −15.** *(1179 itself arrived with WO-5.1's nineteen sites and no paragraph of its own; this is the
first entry to say where it came from.)*

**WO-5.2 moved it from 1182 to 1208**: twenty-six literal call sites, the whole of
`verify/templates.mjs` — a file that work order created — none of them inside a loop and none a
failure arm, so the section contributes twenty-six executed results to a green run. Its two guards
are `skip()` calls again (no `window.planbook`, and a fixture that did not install), on the WO-4.5
and WO-5.1 pattern directly above, which is why they move this number by nothing. **The run prints
1223**: `1223 checks · 1223 passed · 0 failed · 0 skipped`, 36,525 lines, 29.9 lines per check, 413s, exit 0, measured
2026-08-28 on the delivered tree. The gap between sites and results stays at −15. *(That section is
also the fourth `byHand` in `verify/touch-targets.mjs`'s `VIEW_PLAN`, and the first one that is
there because the LOOP HAS NO DOOR to the screen rather than because the document is empty by then:
`openView()` knows the "All classes" door and a `data-class-screen` segment, and the template editor
is reached from a header icon and is not a class screen.)*

**WO-5.3 moved it from 1208 to 1236**: twenty-eight literal call sites, the whole of
`verify/outreach.mjs` — a file that work order created — none of them inside a loop and none a
failure arm, so the section contributes twenty-eight executed results to a green run. Its two guards
are `skip()` calls again (no `window.planbook`, and a fixture that did not install), on the WO-4.5,
WO-5.1 and WO-5.2 pattern directly above, which is why they move this number by nothing.
**The run prints
1252**: `1252 checks · 1252 passed · 0 failed · 0 skipped`, 37,502 lines, 30.0 lines per check,
432s, exit 0, measured 2026-08-29. The gap between sites and results stays at
−15. *(**1251 of those are WO-5.3's; the 1252nd belongs to WO-5.2 and arrived a day late.** The
template editor had no way out of it — see `plans/work-orders/phase-5-outreach.md` § WO-5.2 — and
the fix landed with this harness printing **the same 1251 either side of it**, which proved it broke
nothing and proved nothing whatever about the fix. `verify/templates.mjs` now asserts the header
strip over that view carries the *All classes* door and one tab per class **with none marked
active**. It is counted here rather than in WO-5.3's paragraph below because it is not WO-5.3's
check.)* *(The figure read 37,455 / 410s for most of that day and was written by a dispatch that died
mid-mutation-proof with five mutations still in the tree — so it was a reading taken before them,
honest when written and describing a tree that no longer existed. The eleven lines between the two
are the comment on the `flush()` this section's `rev` check gained when the mutation round was
re-run: `update()` only SCHEDULES a save, so the check could not see a write made in the last 800ms
of the flow — which is where the copy-to-self toggle sits. It is green above and red under a no-op
`update()` planted in `toggleOutreachCopy`, which it was not before.)* *(That section adds no `byHand` row to
`verify/touch-targets.mjs`'s `VIEW_PLAN`, and the reason is worth knowing before somebody looks for
one: the send flow is a MODAL over two different screens rather than a view in `<main>`, and that
loop walks views. Its controls are measured inside its own section instead, at 390px under a coarse
pointer, with the panel open on a real draft — which is the only state in which the handoff link
exists to be measured at all, because a blocked draft's link has no `href` and is therefore not a
control.)*

**WO-5.6 moved it from 1237 to 1248**: eleven literal call sites, added *inside* the existing
§ *"the send flow (WO-5.3)"* rather than as a section of its own — it is a confirm dialog over a
surface that already has a section and a fixture, not a new surface — so the block contributes
eleven executed results to a green run and adds no fixture guard, because it stands on the guard
that section already has. **The run prints 1263**: `1263 checks · 1263 passed · 0 failed ·
0 skipped`, 37,943 lines, 30.0 lines per check, 421s, exit 0, measured 2026-08-29 on the delivered
tree. The gap between sites and results stays at −15. *(It adds no `byHand` row to
`verify/touch-targets.mjs`'s `VIEW_PLAN` for the reason WO-5.3 does not: this is a modal over a
modal over two different screens, and that loop walks views in `<main>`. Its three controls are
measured in the same block at 390px under a coarse pointer, with the panel **open on an edited
draft** — the only state in which it exists to be measured, since an untouched draft rebuilds
without it. **That measurement is the whole 44px pass for this work order**, because the panel added
no CSS rule of any kind: two `.class-action-btn`s and a `.modal-close`, all three already inside the
coarse block's shared selector, which is a floor worth measuring precisely because it is inherited
rather than written.)*

**Its mutation round is one line and it reddens ten checks, and the interesting number is that four
of them are WO-5.3's.** `draftEdited()` in `src/outreach-view.js` cut to `return false` — the app
never asks, which is the behaviour this work order exists to end — reads
`1263 checks · 1253 passed · 10 failed`, exit 1. Six are the new ones and go red the obvious way. The
other four are **`agree()`'s two assertions inside the WO-5.3 checks and the two readings that follow
them**, and they are the reason that helper hands back whether the dialog appeared instead of
swallowing it: a build that stopped asking over an edited draft would otherwise have been absorbed by
the very helper added to accommodate the asking. *(**One of the six was found red before the
mutation, on the delivered tree's first run, and it was right to be.** The touch pass sets up its own
dialog by tapping a tone pill, and the pill it tapped was the tone the flow was already on — every
one of the three doors returns early on a value it already holds, so the panel never opened and the
check measured **0 controls, 0 of them under 44px**: a clean pass over an empty set, this file's own
first trap wearing new clothes. It asserts the panel is open now, and the setup taps the other
pill.)* Reverted by name — `git checkout -- src/outreach-view.js`, never `git checkout .`, and with
the rest of the work order staged first — before a word of this paragraph was written.

**WO-5.5 moved it from 1248 to 1250**: two literal call sites, one *inside* § *"message templates
(WO-5.2)"* and one *inside* § *"the send flow (WO-5.3)"* — a heading and two sentences over two
surfaces that already have sections and fixtures, not a new surface — so the pair contributes two
executed results to a green run and adds no fixture guard, standing on the two those sections
already have. **The run prints 1265**: `1265 checks · 1265 passed · 0 failed · 0 skipped`,
38,000 lines, 30.0 lines per check, 421s, exit 0, measured 2026-08-29 on the delivered tree. The gap
between sites and results stays at −15. *(Two existing assertions were rewritten rather than added
to the count: both sections tested the old head with a substring — `/cannot be sent/` and
`/cannot be sent/i` — and both now test the new one* **whole**, *anchored `^…$` over the sentence and
the count together, with every other conjunct kept. That is the WO-5.6 sitting's rule applied a
second time: a check that goes red on new copy is strengthened to the new copy, never relaxed to fit
it.)* *(Two DETAIL strings changed with them, for a reason worth knowing before writing a check that
prints `reasons[0]`: the strip grew an instruction line at the TOP, so a detail that took whatever
came first began quoting this screen's own sentence under a check about the resolver's. Both pick
their row out by name now. Nothing they assert moved.)* *(It adds no `byHand` row to
`verify/touch-targets.mjs`'s `VIEW_PLAN` and no 44px measurement of any kind, because it adds no
control: the instruction is a `.mf-reason`, the class the strip's ready-state sentence already
wears, and the editor's line is text in a `<p>` that was already there. No stylesheet was opened and
`index.html` was not edited.)*

**Its mutation round is three lines in `src/` and it reddens four checks, two of which are on the
other screen from the line that broke them.** `UNDEFINED_FIELD_HEAD` put back to
`'This draft cannot be sent'`, `FIELD_FIX_SENTENCE` cut to `'The draft is blocked.'`, and the
editor's starter line put back to *"Saving makes it yours"* — WO-5.5 undone at the three points it
exists — reads `1265 checks · 1261 passed · 4 failed`, exit 1. **The head is the one to read**: one
constant in `src/block-strip.js` turns the template editor's head check AND the send flow's head
check red together, which is the whole claim `src/block-strip.js` was created to make. Before it,
the same edit would have reddened one screen and left the other quietly saying something else, which
is the shape of the defect the work order's Traps line names.

*(**Two clauses correctly did not fire, and both are absences.** The send flow's *typing over the
field unblocks it* check carries a clause asserting the instruction row is GONE once the draft is
clear, and the editor's head check carries one asserting that sentence never appears on the preview
at all. Neither can fail when the sentence is merely emptied — what would break them is a strip that
printed the instruction over a clean draft, or the editor growing a line it is ruled out of. A
mutation that cannot express a failure is not evidence about it, which is why they are named here
rather than counted.)* Reverted by name — `git checkout -- src/block-strip.js src/templates-view.js`
with both staged first, per the standing note about a revert eating unstaged work in the same file —
and `grep -rn MUTATION src/` was run after, not before, the revert.

**And the round above could not see the head's other arm, which WO-1.37 paid for on 2026-09-24.**
Every blocked draft `verify/outreach.mjs` built carried a merge field, so `fields` was true on every
strip it read and an unconditional head was green at 1265. WO-1.37 added a field-free blocked draft
(see its count entry below) and proved it with two single-run mutations of `src/outreach-view.js`'s
`paintBlock()`, each marked `MUTATION`, each restored by copying the pre-mutation file back:

| Mutation | Result |
|---|---|
| the head made unconditional — `blockHead(UNDEFINED_FIELD_HEAD, …)` for every blocked draft, the edit the work order names | `1478 checks · 1477 passed · 1 failed`, exit 1: **one red**, the new head check, reading `"This draft has at least one undefined field · 1 thing to fix" over 1 reason(s)`. **WO-5.5's two head checks stay green** — the refused draft's in this file and the template preview's in `verify/templates.mjs` — because both read the true arm, which this edit leaves as it was. The instruction-row check stays green too, correctly: the instruction is appended under its own `if (fields)`, which this edit does not touch |
| the boolean itself — `const fields = true` — so the head and the instruction row both go unconditional | `1478 checks · 1476 passed · 2 failed`, exit 1: **two red**, the head check and the instruction-row check, the one mutation paying for both claims as the work order's Traps line says it can. WO-5.5's two head checks and the new block's own precondition check stay green |

`git diff --stat src/` was empty after each restore, and `grep -rn MUTATION src/ tools/` read only
prose — the fifteen hits `git grep` finds at `HEAD`, and after this paragraph was written its own two.

**WO-5.9 moved it from 1267 to 1269**: two literal call sites, added *inside* the existing
§ *"the contact log and the history over it (WO-5.4)"* rather than as a section of its own — it is a
branch of a writer that section already drives, on a fixture that section already installs, not a
new surface — so the block contributes two executed results to a green run and adds no fixture
guard, standing on the one that section already has. **The run prints 1284**:
`1284 checks · 1284 passed · 0 failed · 0 skipped`, 38,923 lines, 30.3 lines per check, 429s,
exit 0, measured 2026-08-30 on the delivered tree; the before-run on the same machine printed
`1282 checks · 1282 passed · 0 failed · 0 skipped`, 38,751 lines, 429s. The gap between sites and
results stays at −15. *(**1267 itself arrived with WO-5.4's seventeen sites and no paragraph of its
own** — the count line was moved and the entry was never written, which is WO-5.1's omission a
second time and for a related reason: that dispatch died too. Nothing turns red over a count that
moved and was not explained, so this is the second entry to say where its own starting number came
from.)* *(It adds no `byHand` row to `tools/verify/touch-targets.mjs`'s `VIEW_PLAN` and makes no
44px measurement, because WO-5.9 adds no control to any screen and opens no stylesheet: it is two
checks and one more student in a fixture. The third student is Cara — Ben plus a guardian with an
address, so a draft about her becomes ready and no rule fires for her — and she carries the
`s_wo54` id prefix on purpose, because the section's cleanup sweeps students, scores and log
entries by exactly that string.)*

**Its mutation round is one line in `src/outreach-view.js`, run twice, in opposite directions, and
each direction reddens a different number of checks.** `recordHandoff()`'s
`ruleId: hit ? hit.ruleId : ''` is the whole of what WO-5.9 exists to pin. **Dropping the guard** —
`ruleId: hit.ruleId` — reads `1284 checks · 1282 passed · 2 failed`, exit 1: `hitFor()` hands back
`orderHits(…)[0] || null`, so the handler throws on a student with no hit, and **both** new checks
go red at once — `0 entr(y/ies) written … rev 278 → 278` on the first and an empty row list on the
second. The evidence line is worth reading for what it does *not* say: `pressed.had` is still true
and the anchor still carried its `href`, which is the silent loss in one reading — the mail app
opens, the teacher writes and sends, and nothing was logged. **Inventing an id** —
`ruleId: hit ? hit.ruleId : 'manual'` — reads `1284 checks · 1283 passed · 1 failed`, exit 1, and
**two conjuncts of the one check catch it, and the one worth having is not the string comparison.**
`entry.ruleId === ''` reddens on `'manual'` exactly as it reddens on a typo, and says only that the
write was not what was written down. `lastContactAbout()`, asked with the id the writer actually
produced, hands back `{"on":"2026-08-30","audience":"guardian"}` where a correct build hands back
`null` — a contact that would silence a rule nobody wrote about, caught on a record the app itself
wrote rather than on a planted one. *(This paragraph read "the conjunct that catches it is not the
string comparison" until 2026-08-30, which was false as written on a check whose conjuncts are*
`&&`*-joined: both catch it. The distinction is which one names the cost.)* That is the half `cooldown-quiet.mjs`
structurally cannot ask. Each mutation was reverted **by hand, immediately, before a word of this
paragraph was written** — never `git checkout`, with the rest of the work order staged first — and
`grep -rn MUTATION` was run over the tree after the second revert, not before it.

**WO-1.44 moved it from 1269 to 1271, and both of the two never fire on a green run.** They are the
failure arms of the section containment described at the head of `verify-shell.mjs` — one for a
section that throws, one for a run that had to stop because the page would not come back — so the
gap between sites and results widens from −15 to −13 and the executed count does not move at all.
**The run prints 1284**: `1284 checks · 1284 passed · 0 failed · 0 skipped`, 39,242 lines, 30.6 lines
per check, 421s, exit 0, measured 2026-08-31 on the delivered tree. **The count is the same 1284 the
last green run before it printed**, which is the claim worth making: this work order added no check
and removed none, it only stopped the run dying at 518 of them.

*(**What it was.** `preDropDay` in the attendance section was `today + 9` off the machine clock, and
on 2026-08-31 that landed on **2026-09-09** — the date `tools/verify/classes-terms.mjs` hard-codes a
surviving attendance record on, for the very class the pre-drop names. The app then did exactly what
it is built to do: it raised the retroactive-meeting confirm and wrote nothing. Five checks read the
wreckage, `clickSel` was handed `[data-dayoff-remove="undefined"]`, and **766 checks in the sections
after attendance did not run, with no summary line to say so.** *Nothing in `src/` was touched and*
**all five went green** *— including the snow-day confirm, which names four periods against four
recorded, so the app was right about the one thing on that list a teacher meets. The two future dates
that section authors on are now walked forward off the document until they land on a day nothing has
a record on, and the fixture check asserts it rather than trusting it.)*

*(**The second site was found by `--today` rather than by reading**, and that is the flag's whole
argument in one line. The Thursday run of the three the acceptance line asks for came back red in the
punch-list block: `nodeWeekdayAhead(4)` from 2026-09-03 is **2026-09-09** as well, the same residue
reached by different arithmetic, on a date the first repair did not cover. The first site cost 766
checks and a day of diagnosis; the second cost one run. **The containment is what let that run report
it** — three sections threw, the summary printed, and the log named all three.)*

*(**Its planted round is two missing selectors in one run, and the point is the summary line rather
than the failures.** `verify/modal.mjs` was given `#thereIsNoSuchControlAnywhereInThisApp` — a section
unrelated to the crash, so the claim is about the mechanism — and `verify/attendance-passes.mjs` was
given back the literal `[data-dayoff-remove="undefined"]` of 2026-08-31. The run read **`1260 checks ·
1248 passed · 12 failed · 0 skipped`, exit 1**, and **it reached its summary**, where the same tree
before this work order died at 518 with no summary at all. Three sections threw — the two planted and
`verify/log-entries.mjs`, which wants a fixture the attendance section died before installing — each
one a FAIL line naming the file, the throw and how many of that section's checks had run first (`0`,
`152`, `19`). The other nine failures are collateral from the attendance section dying with a *Snow
day* still on the document, and they are **red rather than absent**, which is the difference this
change is about. Both plants carried a `MUTATION` comment, both were reverted with
`git checkout --` against a fully staged tree, and `grep -rn MUTATION tools/ src/` was read after.)*

**WO-1.47 moved it from 1271 to 1278**: six literal call sites in `verify/date-zero-key.mjs` — a
file that work order created — plus one in `verify/classes-terms.mjs`, and **the executed count moves
from 1284 to 1290, which is six and not seven.** One of the seven is the failure arm of
`date-zero-key.mjs`'s fixture guard and never fires while the fixture installs, so the gap between
sites and results widens from −13 to −14. None of the six that fire is inside a loop. That section's
other guard is a `skip()` call (no `window.planbook`), on the WO-4.5 and WO-5.1 pattern above, which
is why it moves this number by nothing.

*(**The seventh site is in an older section and is the more interesting one.**
`verify/classes-terms.mjs`'s cleared-term-date check had *cleared* as its premise where the app now
wants *cleared and left*, so it went red on the first run after the hook moved — correctly. Rather
than move the assertion, the block was split: one new check that the field survives the empty
`change`, and the existing one re-asked after a `blur()`. The check beside it that had only ever
dispatched `input` now dispatches `change` too, which is the clause that had no teeth on the build
this work order repaired.)*

*(The sentence two paragraphs up said* **sixty-four**
*files under `tools/verify/` and was already stale by one before this work order — the entry file
named sixty-five at `3acc086`. It reads* **sixty-seven** *now, WO-1.48 having added a sixty-seventh.
Nothing asserts that figure; the sweep greps the count sentence only, so this one is maintained by
whoever notices.)*

**WO-1.48 moved it from 1278 to 1288, and the executed count from 1290 to 1299 — nine sites and nine
results, which do not correspond one to one.** Nine of the ten new sites are `verify/date-clear.mjs`,
a file that work order created; the tenth is a third check in `verify/classes-terms.mjs`'s
cleared-term-date block. One of the ten never fires — `date-clear.mjs`'s fixture-guard failure arm —
so the gap between sites and results widens from −14 to −15, and it is a coincidence that the count
of new sites and the count of new results are both nine. None of the nine that fire is inside a loop.
That section's other guard is **eight** `skip()` calls in one arm (no `window.planbook`), which is
the WO-4.5 and WO-5.1 pattern above and is why they move this number by nothing — eight rather than
the usual one or two because the section carries eight checks and a run without the seam should say
which eight it did not take rather than being quietly shorter.

*(**The tenth site is the interesting one again, and it is the same check as last time.**
`verify/classes-terms.mjs`'s cleared-term-date block has now been re-cut by two consecutive work
orders, and both times the check was right and its premise had moved under it. WO-1.47 split it
because the premise went from *cleared* to *cleared and left*; WO-1.48 split it again because the
rebuild came off `focusout` too, so "cleared and left" is now a **survival** clause and the rebuild
is asserted by pressing the field's own Clear. Three clauses, three checks, each failing for its own
reason — a rebuild back on `change` is data loss, a rebuild back on `focusout` is the iPad case
broken where nobody can see it, and no rebuild at all is the reset deleted. Its `label` read also
moved from the wrapper's whole `textContent` to the caption element, because the wrapper now holds
the Clear's own label too.)*

**The pre-change reading was `1194 checks · 1194 passed · 0 failed · 0 skipped`, 407s, exit 0 — and
its LINE figure is not a pre-change figure.** `ownLines` is read off the disk in the summary, after
the last check has run, so a "before" run left going while the fixture is being edited reports the
*edited* file's length: that run printed the same 35,697 the run after it did, and the honest
pre-change number is 35,593. **The check count is unharmed** — the modules are imported at process
start, so what ran is the tree as it was — but the length is not, and the two numbers on that line
are measured at opposite ends of the run. Take a before-and-after length out of `git`, or take it
before you start typing.

**The mutation that proves those three sites is the whole of WO-1.33's second acceptance line.**
`{{signals.list}}`'s `studentId` filter in `src/merge-fields.js` cut to
`ctx.hits.filter((h) => h)` reads `1197 checks · 1193 passed · 4 failed`, exit 1, and **which
four is the part worth keeping**: the three new sites, and the pre-existing *"`{{signals.list}}` …
emits no plan reference"* check, whose `matches` goes false. **That fourth one is this work order's
own premise failing.** WO-1.33 was booked on *"the second fixture student fires no rules at all"*,
and he fired two before anything was planted — `no-missing` and `attendance-window`, both praise,
both a consequence of nine clean scores and ten meetings he was present at, printed in the
`firedBefore` half of the first new check's detail line. So the instrument was never quite
vacuous. What it could not do was **say what it was proving**: a check that goes red because a joined
string stopped matching names no leak, and the three new ones name the sentences, the surname and the
field that carried them. Reverted by name — `git checkout -- src/merge-fields.js`, never
`git checkout .` — before a word of this paragraph was written.

**WO-7.2's correction round moved it from 1320 to 1324, and the executed count from 1331 to 1334 —
four sites, three results.** WO-7.2 itself moved the number from 1288 to 1320 and left no entry here;
this is that entry as well as its own. Three of the four are the repair: one static, in
`verify/drive-sync.mjs`'s Node half, asserting that both of the branches in `src/shell.js` that flip a
Google sign-in also repaint the sync half of the Drive panel; and two driven at the foot of the same
section, which tap Disconnect and then Connect **with the About modal never closed**. The fourth is
the connect check's failure arm — an `else check(…, false, …)` that never fires on a green run — so
the gap between sites and results widens by one. That check's third arm is a `skip()`, for a machine
whose sign-in attempt is still out at Google when the six-second bound runs out, and a `skip` is not a
`check(`: it moves this number by nothing. **The delivered tree was green over the defect** —
`1331 checks · 1331 passed · 0 failed · 0 skipped`, 41,286 lines, 437s, exit 0 — because every
existing check that asserts the Sync button is visible closes and reopens About immediately before it
looks, which is the one path that painted it. **After the repair**:
`1334 checks · 1334 passed · 0 failed · 0 skipped`, 41,335 lines, 31.0 lines per check, 451s, exit 0,
measured 2026-09-07 on the delivered tree. *(The three mutation runs below were taken at 41,328
lines — the seven-line difference is a comment added to the harness afterwards, recording the
coupling the third mutation found, and it moves no check.)*

**Three mutations, one per run, each reverted by name before anything else was written.**
*Overwrite-then-preserve* — the create of the conflict copy moved below the overwrite of the live
file in `keepBoth()` — reads `1334 checks · 1333 passed · 1 failed`, exit 1, and **the one that
reddens is the ordering check**, detail `["GET api:list","GET api:read","PATCH upload","POST upload"]`.
It is the mutation this work order most needed and had not had: keep-both still keeps both under it,
both files still exist with the right bytes in each, and **only the order is destroyed** — which is
why every other conflict check stays green and why this one exists at all. *The Connect branch put
back the way it was delivered* (`auth.connect(); return;`) reads `1332 passed · 2 failed`: the static
check, naming which branch (`connect chains it on both arms of the promise = false`), and the driven
one, which takes its **failure** arm rather than its skip arm — *"the tap settled … and the Sync
button is still not on the screen 6099ms later"*, which is the delivered defect reproduced and named.
*The Disconnect branch put back* reads `1331 passed · 3 failed`, and **the third is the interesting
one**: the two driven checks are chained, so with the sign-out repaint gone the connect check fails on
its own non-vacuity clause — the button it needs to see hidden is still on the screen. A build that
breaks only the sign-out half therefore turns both red, which is recorded at the checks themselves so
that a future red run is read correctly rather than chased twice.

**WO-5.7 moved it from 1324 to 1332, and the executed count from 1334 to 1342 — eight sites, eight
results.** All eight are literal call sites inside the existing § *"the send flow (WO-5.3)"*, none in
a loop and none a failure arm, standing on that section's own fixture guard: the clipboard copy is
the same draft through a second control, so it rides the WO-5.3 fixture rather than planting one of
its own. **A ninth was considered and not written**: the copy control is measured in that section's
existing touch pass, because it stands in the same `.modal-actions` row as the handoff and what a
third control costs is a property of the ROW — the check gained a conjunct naming it by id rather
than a site of its own, so the count moved by eight and the coverage by nine. On the delivered tree:
`1342 checks · 1342 passed · 0 failed · 0 skipped`, 41,737 lines, 31.1 lines per check, 449s, exit 0,
measured 2026-09-12.

*(**One thing from its mutation round belongs here rather than only in `TESTING.md`, because it is
about how to write a clipboard check anywhere in this harness.** The check that presses the control
reads the clipboard back AND spies on the write, and the spy is not belt-and-braces. With the body
normalised to CRLF — the `mailto:` answer applied at the clipboard door, which is WO-5.3's own
mangled-paragraph defect — the run reads* `handed matches = false, read back matches = true`*: the
platform normalises a clipboard's line endings away on the way out, so a read-back alone is blind to
exactly the defect the check exists for. The spy WRAPS the real `writeText` and delegates, so the
platform still receives the string and the two readings stay independent.)*

*(**And a second thing, about mutation rounds generally.** That round's first attempt at the
"copying writes nothing" mutation planted `writeContact({ studentId: '', … })` and the harness stayed
green at 1342 of 1342 — because `writeContact()` returns `null` on a falsy `studentId` and nothing
was ever written. **A green harness under a mutation is two claims, not one**: the check is vacuous,
or the mutation is. Only reading what the mutated code actually does tells them apart. With the real
`subject.studentId` it reads `1338 passed · 4 failed` — one here and three in
`verify/contact-log.mjs`, which reads the log a spurious `contact` pollutes.)*

**WO-5.11 moved it from 1332 to 1333, and the executed count from 1342 to 1343 — one site, one
result — and the site survived the work order being struck, with its assertion turned inside out.**
One literal call site inside the existing § *"the send flow (WO-5.3)"*, directly after the
three-check `href` trilogy on the ready draft, not in a loop and not a failure arm, standing on that
section's own fixture guard. It reads `target` and `rel` off `#outreachOpen` — two fields added to
that section's `drawn()` snapshot — and as delivered it asserted `target === '_blank'` and `rel`
containing `noopener`, the attribute pair the work order put on the anchor. **The laptop reading
reversed the work order the same day** (2026-09-12): with Gmail as Chrome's `mailto:` handler,
`_blank` opened a tab that sat blank on the `mailto:` URL and never reached the handler, from the
installed PWA and from a plain tab alike — so the attribute came out, and this check now asserts
**`target === null && rel === null`** on the ready draft, because `_blank` is the first thing the next
hand will reach for on hitting Gmail-in-the-PWA and a red line naming the reading is cheaper than a
second afternoon on hardware. On the blocked draft nothing is asserted here; its claim is still the
missing `href`, which the refused check already makes. **The mutation is `target="_blank"` put back
on the anchor in `index.html`**, and it turns exactly this check red — the delivered shape's mutation
was the same attribute removed, `1343 checks · 1342 passed · 1 failed`, 453s, so the two mutations
are the same edit read from either side. Nothing else in the run reads either attribute —
`verify/contact-log.mjs`'s handoff press stops the navigation with a listener of its own, and
`target` changes where a navigation lands rather than whether the click fires — so that run's one red
line is the whole of the difference. It touches no control's size: the anchor is the same element in
the same `.modal-actions` row, and the touch pass measuring it is unchanged.

**WO-5.12 moved it from 1333 to 1342, and the executed count from 1343 to 1352 — nine sites, nine
results.** All nine are literal call sites inside the existing § *"the send flow (WO-5.3)"*, none in a
loop and none a failure arm, standing on that section's own fixture guard; they sit in four places
rather than one, because each reads a state the section already builds. **Five directly after the
WO-5.11 check** — which is byte-identical and still green, and whose own comment's *"the ONLY check in
the run that reads `target` or `rel`"* is now history rather than fact, corrected in a note beside it
rather than inside it: the ready draft with *Gmail in the browser* tapped (an https `href` on
`mail.google.com` carrying `to`, `su`, `body`; `target="_blank"`; `rel` containing `noopener`; the
chip pressed; `planbook_mailDoor` read back as `"gmail"` through the seam), its LF round trip, the
document byte-identical either side of the tap, *Outlook on the web* likewise, and *Default mail app*
putting the `mailto:` back with neither attribute — plus the setter refusing a fourth word rather
than rounding it. **One on the refused draft**: no `href`, no `target`, no `rel` under each of the
three doors in turn. **One on the long draft**: under Gmail the warning names no ceiling and says
Planbook cannot know. **Two at the foot, after every `rev` reading in the file**: the handoff pressed
under Gmail with `verify/contact-log.mjs`'s capture-phase stop — exactly one `contact` appended, the
status line naming Gmail — and the three chips measured at 390px under a coarse pointer, with the
preference put back to the default so every later section reads the `mailto:` shape. The cleanup
check gained a conjunct (the one contact taken off the log, the preference read back as default)
and is the only pre-existing check whose text moved. The run prints **1352**: `1352 checks · 1352
passed · 0 failed · 0 skipped`, 42,102 lines, 31.1 lines per check, 452s — summary printed, then the
teardown hang § WO-5.11 records, killed by PID. **There is no exit code for this run and the green
is the summary line, not the status**: a process killed by PID does not exit 0, and this sentence
claimed both until 2026-09-14. Mutations are tabulated in `TESTING.md` § WO-5.12.

**WO-5.10 moved it from 1342 to 1344, and the executed count from 1352 to 1354 — two sites, two
results.** Both are literal call sites inside the existing § *"the send flow (WO-5.3)"*, neither in a
loop and neither a failure arm, standing on that section's own fixture guard, and they sit
immediately after the two projector checks — which are byte-identical and still green. **The first is
the work order's own**: a recipient switched so the status line holds `applyRecipient()`'s sentence,
that sentence read off the glass *before* the flip, and then the projector, with `#outreachStatus`,
its `hidden` class, `outreachModel().status` and `#outreachModal.textContent` all read after it.
**The ordering is the whole of what it adds.** The check above it flips before anything has written
a sentence naming a person — what it reaches the flip holding is `applyTemplate()`'s *rebuilt from
"WO-5.3 long…"*, which names a TEMPLATE — so it passes honestly and cannot express this failure, and
it was left alone rather than widened. **The second puts the recipient back** where every later check
in the section expects it, the way the Gmail ceiling check above restores the mail door; it asserts
the restore and *prints, without asserting*, what the status line held on the way back out of
presentation mode — the reading WO-5.10's second Acceptance line is about, left open. The run prints
**1354**: `1354 checks · 1354 passed · 0 failed · 0 skipped`, 42,182 lines, 31.2 lines per check,
440s, exit 0 — no teardown hang on this one. Mutations are tabulated in `TESTING.md` § WO-5.10.

**WO-6.7 moved it from 1344 to 1364, and the executed count from 1354 to 1373 — twenty sites,
nineteen results.** Nineteen are literal call sites in one new section, `verify/glance-quiet.mjs` —
a file that work order created — and the twentieth is that section's fixture-guard failure arm,
which never fires while the fixture installs, so the gap between sites and results widens from −15
to −16. None of the nineteen is inside a loop. The section's other guard is a `skip()` call (no
`window.planbook`), on the WO-4.5 pattern, which is why it moves this number by nothing. **The run
prints 1373**: `1373 checks · 1373 passed · 0 failed · 0 skipped`, 42,801 lines, 31.2 lines per check, 452s, exit 0, measured 2026-09-15 on the delivered tree.

*(**It was not green on the first run, and two of the three reds were the harness's.** The first
was `verify/copy-class.mjs`, untouched by this work order: its fixture plants an open hall pass at
the written-down stamp `2026-09-15T09:00:00-04:00`, which was a FUTURE instant on every day the
harness had run until 2026-09-15 — and on that date became a pass 676 minutes overdue the moment its
class was opened, so `src/attendance.js` announced it and the live region held that sentence where
the copy's own should have been. WO-1.44's one-date collision, in a fourth section; the stamp is now
two minutes before the page's clock, under the first alert level. The second was this section's own
fixture: two students planted on `cooldown-quiet.mjs`'s Ben-and-Cal shape carried TWO hits each and
not one — three zeros then three 85s leaves two zeros outside the four-assignment window, a `before`
of 0% and a rise of 77 points, so `grade-rose` fires beside `missing-count`, which is why that
section counts eight hits over four students. One scored task instead of three makes the whole
graded history the window, `before` is null, and the rule cannot fire; the check now asserts the
rule ids as well as the count. The third was a helper of this section throwing on a view it was
already on. The app was not touched between the two runs.)*

**WO-6.8 moved it from 1364 to 1378, and the executed count from 1373 to 1387 — fourteen sites,
fourteen results.** All fourteen are literal call sites in a new block at the foot of
`verify/glance-quiet.mjs`'s fixture branch, *"the glance page: today and this week, waiting to be
graded, closing in (WO-6.8)"*, standing on that section's own fixture guard; none is inside a loop —
the one loop in the block walks the days of the lead time and checks once, after it — and none is a
failure arm, so the gap between sites and results stays at −16. **Three pre-existing checks in the
same file changed what they assert, and none moves the count**: the quiet chips now read *Nothing
scheduled through …*; the grades-due probe asserts the owner's 2026-09-16 ruling (never a week item)
where it asserted the opposite; and two checks that read *"this row draws nothing in its place"* now
assert the one list panel whose reader is non-empty. The run prints **1387**: `1387 checks · 1387
passed · 0 failed · 0 skipped`, 43,229 lines, 31.2 lines per check, 475s, exit 0, measured 2026-09-16
on the delivered tree. Mutations are tabulated in `TESTING.md` § WO-6.8.

**WO-6.4 moved it from 1378 to 1391, and the executed count from 1387 to 1400 — thirteen sites,
thirteen results.** All thirteen are literal call sites in a new block at the foot of
`verify/glance-quiet.mjs`'s fixture branch, *"the glance page: who needs you, and the page as a whole
(WO-6.4)"*, standing on that section's own fixture guard; the one loop in the block taps the six drawn
rows and checks once, after it, and none is a failure arm — so the gap
between sites and results stays at −16. **Two pre-existing checks in the same file changed what they
assert, and neither moves the count**: the busy-day check now wants `queue,attention` where it wanted
`queue`, and WO-6.8's attention-only check wants panel 4 standing alone where it wanted the grid
alone — both because panel 4 is what this work order draws on those days. The run prints **1400**:
`1400 checks · 1400 passed · 0 failed · 0 skipped`, 43,708 lines, 31.2 lines per check, 486s, exit 0,
measured 2026-09-16 on the delivered tree. Mutations are tabulated in `TESTING.md` § WO-6.4.

**WO-6.9 moved it from 1391 to 1402, and the executed count from 1400 to 1411 — eleven sites, eleven
results.** All eleven are literal call sites in a new block inside `verify/glance-quiet.mjs`'s fixture
branch, *"the glance page: the review count opens a page that shows the review (WO-6.9)"*, placed
between WO-6.8's attention-only check and WO-6.4's block because it wants the state the first leaves
and must leave the state the second expects; standing on that section's own fixture guard, none in a
loop and none a failure arm, so the gap between sites and results stays at −16. **The fixture makes
the window cross the month edge on every day of the year rather than on a date**: the lead is set to
`daysBetween(today, first of next month) + 8`, so the window's far edge is the 9th of next month on
the 1st, the 31st and every day between, and past the end of any week drawn on today. One
pre-existing reader changed without moving the count: `PAGE`'s row reader now also returns
`data-calendar-through` and the row's `outerHTML`, which is what lets the third Acceptance line be
read as *every ISO date in the markup equals the window's edge* rather than as a list of fields
somebody remembered to look at. **One check in the block reads the tree rather than the browser** —
`reviewDatesIn(` and `presentationMode(` call sites under `src/`, comments stripped — and it sits in
this section rather than in a static one because it is the fourth Acceptance line of the surface
this section drives; the file imports `node:fs` and `node:path` for it, as `attendance-passes.mjs`
does. The run prints **1411**: `1411 checks · 1411 passed · 0 failed · 0 skipped`, 43,961 lines, 31.2
lines per check, 503s, exit 0, measured 2026-09-16 on the delivered tree — green on the first run.
Mutations are tabulated in `TESTING.md` § WO-6.9.

**WO-1.53 moved it from 1402 to 1403, and the executed count from 1411 to 1412 — one site, one
result.** One literal call site in `verify/attendance.mjs`, directly under the section's first
precondition and before its first *attendance* write — the section creates a class through the UI
ahead of it and marks nothing: *the residue the class manager left is still in the
document at this section's first read*. It asserts the one attendance record `classes-terms.mjs`
leaves behind on purpose is present once, byte for byte as planted, on a class that is on the bar, on
a day that is not today, and older than every column of the register's earlier page — which is the
Acceptance line that wanted a check rather than a comment. **Nothing else in the count moved, and
the thing that moved is a date, not a check**: the four fixture records in `classes-terms.mjs`'s
archive-then-delete block were hard-coded on 2026-09-09, -10 and -11, and are derived off
`lib-dates.mjs` now — `nodeColumns(6, 3)`, the oldest three columns three taps of ◀ Earlier back —
because the surviving one met `attendance-passes.mjs`'s WO-2.3 range, `nodeColumns(6, 1)`, for eight
days every September and the day-of precondition for a ninth. The reading travels on the harness
object as `h.residue`, a fourth alongside `seam`, `classesBooted` and `classSeam`, so the attendance
section re-derives nothing. The run prints **1412**: `1412 checks · 1412 passed · 0 failed · 0
skipped`, 44,090 lines, 31.2 lines per check, 494s, exit 0, measured 2026-09-19 with
`--today=2026-09-17` — the first day of the window, on which the untouched tree read
`1396 · 1391 · 5 failed` with fifteen checks lost. The other four dates and the mutation are
tabulated in `TESTING.md` § WO-1.53.

**WO-1.46 moved it from 1403 to 1405, and the executed count from 1412 to 1414 — two sites, two
results.** Both are literal call sites in `verify/register-opens-on-term.mjs`, inside its fixture
branch, neither in a loop and neither a failure arm, so the gap between sites and results stays at
−16. The first sits above phase A and is the work order's whole first Acceptance line as a
check: *the WO-2.52 day off is derived from the document rather than guessed* — a neighbour's record
is planted on the weekday `nodeWeekdayAhead(9)` would have chosen, the date is walked forward off
`doc.attendance` through `lib-dates.mjs`'s `firstClearDayFrom()`, and the check asserts the walk
stepped past the plant onto a later weekday, in the future, holding no record of any class. The
second is the teardown's: the guessed day holds exactly what it held before the plant and the day
off is off the calendar, so the proof leaves no residue for the sections after it — which is the
class of defect the work order is about, one file on. **The helper is the thing that moved rather
than the count**: `preDropDayFrom()` and the `aheadDay` walk in `verify/attendance-passes.mjs`, two
inline copies WO-1.44 wrote, are one exported function now, walking calendar days or weekdays as
the site says, with the sixty-day ceiling kept and the precondition still asserted at each site.
The three cousins — `term-edges-marking.mjs`, `term-ended.mjs`, `today-goes-to-term.mjs` — are
**left as guesses on purpose**, each with the ruling at its own line: they plant term *edges*, every
gate that reads an edge is per-class and record-first, nothing in them authors onto the day, and a
term edge walked past a neighbour's record would assert something the app does not require of a
term. The run prints **1414**: `1414 checks · 1414 passed · 0 failed · 0 skipped`, 44,287 lines,
31.3 lines per check, 494s, exit 0, measured 2026-09-19 on the real clock, a Saturday. The three
weekdays and the mutation are tabulated in `TESTING.md` § WO-1.46.

**WO-4.6 moved it from 1405 to 1413, and the executed count from 1414 to 1422 — eight sites, eight
results.** All eight are literal call sites in a new block at the foot of `verify/signal-engine.mjs`,
inside the existing `if (signalSeam)` branch, none in a loop and none a failure arm, so the gap
between sites and results stays at −16. The block drives `window.planbook.signals.notYetRules()` —
the engine's second answer beside `inertRules()`, *built and cannot fire yet* as against *not built*
— over four planted classes and takes them back off: a **thin** term four days old that must name
exactly six rules with literal have/want figures and literal sentences, and whose one student trips
four concern rules so that the title's claim is asserted against the pass itself (no named rule is a
fired rule, and two of the fired rules sit at exactly their threshold, which is what a `<=` in the
comparison would get wrong); a **full** term that must return `[]` beside an `inertRules()` that is
still `[]` and a registry wearing no `inert` string; an **empty** dated term that must name all ten
window-shaped rules and take the turnaround's *nothing dated yet* arm; and a **reach** class whose
turnaround stops being early the moment one roster student gains a behavior entry twenty-five days
old, which is the log probe and the reason the turnaround's bound is the dated record rather than
the term's age. The eighth is the no-writer line, a byte comparison of the fixture-bearing document
either side of the four calls. `THROUGH` is a literal date, so the block reads the same in any
month. The run prints **1422**: `1422 checks · 1422 passed · 0 failed · 0 skipped`, 44,517 lines,
31.3 lines per check, 496s, exit 0, measured 2026-09-20 on the real clock. The two mutations are
tabulated in `TESTING.md` § WO-4.6.

**WO-5.14 moved it from 1413 to 1419, and the executed count from 1422 to 1428 — six sites, six
results.** All six are literal call sites inside the existing § *"the send flow (WO-5.3)"*, directly
after the `draftText()` edge fixture, none in a loop and none a failure arm, standing on that section's
own fixture guard, so the gap between sites and results stays at −9. **None of them drives the
screen**: nothing on it can address a draft to two people until WO-5.8 builds the picker, so each
hands the builders a hand-built draft through `window.planbook.outreach` — which is the work order's
own design (*it lands invisibly*) and what `wo-sweep.mjs` § 24 makes honest, the module reading no
store. The six: `mailtoUrl()` with two addresses in `to` and two in `cc`, each encoded on its own and
joined by a **literal** comma (a `+` arrives as `%2B` inside, no `%2C` anywhere, every `@` literal,
each part decoding back to the fixture list, the body still CRLF); both compose doors carrying the
same two lists with the body LF; a blank inside a list dropped and a list of blanks producing no header
on any door, with an absent `cc` the same as an empty one and no `Cc:` line on the clipboard; a
**string** handed to any of the four builders refused with a `TypeError` naming the field and nothing
produced; `draftText()` writing `Name <primary>, other` and `Cc: a, b`, with the admin row's second
address beside her; and the ceiling — a body at 1,962 encoded with one recipient, 2,433 with six long
addresses and nothing else changed, `overCeiling()` true, all six still on the URL at the `mailto:` and
at Gmail, and `ceilingFor()` still `null` for both webmail doors. The one pre-existing fixture that
hands in a draft — the `draftText()` edge case — moved from `to:'a@b.test'` to `to:['a@b.test']` and
`cc:''` to `cc:[]`; **every DOM-read check in the section is byte-identical**, because a one-element
list serialises to the string the screen carried before. The run prints **1428**: `1428 checks · 1428
passed · 0 failed · 0 skipped`, 44,769 lines, 31.4 lines per check, 504s, exit 0, measured 2026-09-20
on the real clock. The mutations are tabulated in `TESTING.md` § WO-5.14.

**WO-5.8 moved it from 1419 to 1426, and the executed count from 1428 to 1435 — seven sites, seven
results.** All seven are literal call sites inside the existing § *"the send flow (WO-5.3)"*, none in
a loop and none a failure arm, standing on that section's own fixture guard, so the gap between sites
and results stays at −9. Six of them sit in one block directly after the picker is first read —
several recipients chosen with the draft not moving; the whole selection reaching `cc=` in the
picker's order; the primary promoted and every merge field re-resolving against her; WO-5.6's confirm
asked by row two and not by row one over the same edited draft; both chip rows measured at 390px; and
the block putting the flow back where it found it, with the primary's own chip refused on the way
out. **The seventh runs last, at the foot of the section, and exists because this work order could
otherwise have deleted a check's subject without deleting the check**: the `kind: 'recipient'` block
reason was reachable only through the tap that is now refused at the door, so the last check opens a
draft for a student with nobody addressable — `teacher.adminEmail` blanked first, or the *Admin* row
has an address and the draft is ready and the check asserts nothing. **Six existing checks were
rewritten rather than added to the count**, and three of those are the WO-5.5 rule applied again — a
check that goes red on a behaviour change is rewritten to the new behaviour, never relaxed to fit it.
The addressless check reads the refusal instead of the block, and does it over an **edited** draft,
which is a claim the new block cannot make; three checks that drove `[data-outreach-to]` to change
who a draft was written to now drive `[data-outreach-primary]`, because row one is a membership
toggle and a `[data-outreach-to]` in front of a `confirmPanel()` would assert a dialog over a control
with no reason to raise one; the picker is six rows rather than five in three places, the fixture
having gained a third guardian with an address; and WO-5.10's projector check gained a claim for
free — the second chip row is drawn and naming a guardian at the moment the mode goes on, so its
emptying is asserted by a check that already searched the whole modal's text. The run prints
**1435**: `1435 checks · 1435 passed · 0 failed · 0 skipped`, 45,265 lines, 31.5 lines per check,
496s, exit 0, measured 2026-09-20 on the real clock, on the delivered tree. *(An earlier green run of
the same 1435 printed 506s over a tree one no-op line different — a `removeAttribute()` on an element
that had just been created. The figure quoted is the one taken after that came out, because a run
quoted about a tree is a run of that tree.)* The mutations are tabulated in `TESTING.md`
§ WO-5.8. *(It adds one `byHand`-free 44px measurement of its own rather than a row in
`verify/touch-targets.mjs`'s `VIEW_PLAN`, for the reason the pass above it gives: this is a modal
over two screens and that loop walks views in `<main>`. It is measured separately from the existing
modal-wide pass because that pass runs over a draft with ONE recipient on it, which is exactly when
the second row is not drawn — it would have counted four chips that were not there and passed. The
one new stylesheet rule is `.toggle-btn[aria-disabled='true']` in `src/shell.css`, which changes a
border and a colour and touches no dimension, so the 44px floor in the coarse block still reaches
it — asserted rather than read.)*

**A defect this file should record, because it cost a whole harness run and is invisible to a syntax
check.** The first run of WO-5.8's harness died at `ReferenceError: data is not defined`, 49 checks
into a section of 63, with 14 checks lost and counted as lost (WO-1.44 containment working exactly as
designed). The cause was a **pair** of backticks inside an `evalJs()` template literal — a comment
reading ``a `[data-outreach-to]` chip``. This file already warns about backticks in that position
three times, and every one of those warnings says *one would close it* — which is true and is the
easy case, because one backtick is an unterminated template and a parse error. **Two is the case
nobody wrote down**: the literal closes at the first and reopens at the second, the file parses
cleanly, `node --check` is happy, and the text between them is evaluated as an expression. Scanning
for running backtick parity over the file finds it in a second and finds nothing else; a syntax check
finds nothing at all.

**WO-5.15 moved it from 1426 to 1432, and the executed count from 1435 to 1441 — six sites, six
results.** All six are literal call sites, none in a loop and none a failure arm, standing on their
sections' own fixture guards, so the gap between sites and results stays at −9. **Five of them are a
new block at the foot of § *"the contact log and the history over it (WO-5.4)"***, running after
WO-5.9's for that block's own stated reason: three checks above it count contacts rather than name
them, so a third contact of Ada's written any earlier would move numbers that belong to other claims.
They plant one contact in the PRE-WO-5.15 shape and assert it is that shape; then drive a draft to a
guardian AND the counselor through the picker's own `[data-outreach-to]` toggle and read back the
record (the scalar unmoved, the list carrying both drawers in picker order, the nine fields in
`docs/data-model.md`'s order), the history card (one chip per drawer on the newest row, one on the
two under it, and the planted row drawing its drawer off the scalar alone), what the cooldown
silenced (her second rule and nothing else, with the hitless student still held by nothing), and the
sentence on the suppressed row. **The sixth is in § *"the cooldown and the quiet middle (WO-4.5)"***,
on a PLANTED record, and the pairing is the point: Ada's planted contact deliberately has no
`audiences` key at all — the shape of every entry in a document older than this row, which nothing in
the app rewrites — and Ben's has one, so the same expanded list proves the fallback and the list in
one reading. **One existing check was rewritten rather than added to the count**: the eight-field
key-order assertion in `verify/contact-log.mjs` is now nine, with `audiences` between `audience` and
`subject`, which is WO-5.5's rule applied again — a check that goes red on a shape change is rewritten
to the new shape, never relaxed to fit it. The fixture gained one field, a counselor with an address
on Ada, because a draft cannot reach two audiences unless two recipients have one; it moves no
assertion above it, since the picker opens with the first recipient chosen and the first recipient is
still *Guardian 1*. The run prints **1441**: `1441 checks · 1441 passed · 0 failed · 0 skipped`,
45,511 lines, 31.6 lines per check, 498s, exit 0, measured 2026-09-20 on the real clock, on the
delivered tree. This work order adds **no control**, so it declares no 44px rule and adds no
touch-target measurement. The mutations are tabulated in `TESTING.md` § WO-5.15.

*(Two things about it worth keeping. **A run before the green one died at check 18 of this section**
on `nothing to click for #signalsList [data-signal-row="s_wo54ada"]`: `data-signal-row` carries the
signal ROW key — `student|rule|class`, `src/signals-view.js:598` — and not a student id, so the
selector wants a `^=` prefix match. WO-1.44's containment did its job: the section was reported and
counted, its remaining checks were named as lost, and every later section still ran.* **And the
planted pre-WO-5.15 contact exists because a mutation round said it had to.** *M2 — the old-entry
fallback taken out of `contactAudiences()` — ran GREEN the first time, on a delivered tree whose
back-compat claim nothing asserted: every contact the harness can DRIVE is written by this build and
carries the field, and `cooldownWhy()` had a second `|| AUDIENCE_TEXT[row.audience]` behind the list
that covered for the emptied reader. The fallback now lives in exactly one place, the plant gives the
harness a row only an earlier build could have written, and M2 reddens three checks. A mutation that
passes is worth more than one that fails when what it finds is a claim nobody was making.)*

**WO-8.13 moved it from 1432 to 1437, and the executed count from 1441 to 1446 — five sites, five
results.** All five are literal call sites inside § *"which build this device is running
(WO-8.10)"* in `verify/build-line.mjs`, on the first About open that section already makes — not a
new section and not a second open — so none is in a loop, none is a failure arm, and no fixture
guard is added; the gap between sites and results stays at −9. They read every `.doc-link` in the
modal and assert the set: three rows at three hrefs in document order (the licence on GitHub, not a
`.md` off this origin), `target="_blank"` and a `rel` carrying `noopener` on all three, the licence
row's text naming *Apache License 2.0*, the row sitting under a label of its own above `#drivePanel`
that is not *Privacy and student data*, and that label following an `<a>` and still measuring a
computed 16px `margin-top` — the second selector on `src/shell.css`'s adjacency rule, read as a
number rather than off the sheet. The two rows that landed on 2026-08-21 outside a work order were
asserted nowhere before this; the same check covers them now. The run prints **1446**:
`1446 checks · 1446 passed · 0 failed · 0 skipped`, 45,579 lines, 31.5 lines per check, 509s, exit
0, measured 2026-09-20 on the real clock, on the delivered tree. This work order adds **one control**
— an `<a class="doc-link">` — and declares no new 44px rule for it, because `.modal-body .doc-link`'s
entry in the coarse block already covers the class; it adds no touch-target measurement, and the
modal sweep in `verify/touch-targets.mjs` selects `button, input` and so does not measure any of the
three rows — named in TESTING.md § WO-8.13 as a gap that predates this row rather than one it opened.
The mutation — the licence row deleted for one run, its label left in place — reads
`1446 checks · 1441 passed · 5 failed · 0 skipped`, exit 1: **all five go red**, the fifth because it
finds the label through the row and a missing row leaves it nothing to measure. Restored by hand
immediately, and `grep -rn MUTATION` over the changed files was read after.

**WO-8.4 moved it from 1437 to 1450, and the executed count from 1446 to 1461 — thirteen sites,
fifteen results.** All thirteen are in one new section, `verify/print-sheets.mjs`, run directly after
`verify/print-gate.mjs`: the four printed sheets under the one shared `#printHeader`, in both
presentation modes, plus the named landscape page, the calendar band's filter-in-words rule and the
ungated belt in `src/shell.css`. **Two of the thirteen are not one-for-one**: the fixture guard's
failure arm never fires on a green run, and the Acceptance-1 check is one call site inside a loop
over the four surfaces, which fires four times — so thirteen sites give fifteen results and the gap
between sites and results moves from −9 to −11. Its one guard for a missing seam is a `skip()` and
moves nothing; the PDF check has a `skip()` alternative for an engine without `Page.printToPDF`,
which does not fire in Edge. **Three existing checks were rewritten rather than added to the
count**, because WO-8.4 moved what titles a sheet: the grade sheet's print snapshot in
`verify/grade-sheet.mjs` and the student report's in `verify/grade-detail.mjs` now exclude
`#printHeader` from their "nothing outside the sheet has a box" sweeps by name and read the class,
term and date off it — with the dialog's own head asserted to have NO box — and
`verify/calendar-drawn.mjs`'s review-chip check reads the band where it read `#calendarPrintStamp`,
which is deleted. Each is rewritten to the new shape, never relaxed: the head that used to be
asserted drawn is now asserted absent. The run prints **1461**:
`1461 checks · 1461 passed · 0 failed · 0 skipped`, 46,181 lines, 31.6 lines per check, 528s, exit
0, measured 2026-09-21 on the real clock, on the delivered tree. This work order adds **no control**,
so it declares no 44px rule and adds no touch-target measurement; `wo-sweep.mjs` raises its new
`.print-header*` classes and the belt's `.supports-panel` as a REVIEW, and none of them is a touch
target. The mutations are tabulated in `TESTING.md` § WO-8.4 — four, each red on the check written
for it, each reverted by hand before a word of this entry.

**WO-8.14 moved it from 1450 to 1451, and the executed count from 1461 to 1462 — one site, one
result.** It is a literal call site inside the About-modal block of `verify/touch-targets.mjs`, on
the `[data-modal-open]` click that block already makes — not a new section and not a second open, so
it is in no loop and is no failure arm, and the gap between sites and results stays at −11. What it
measures is the one thing the paragraph two above says this file could not: the three `.doc-link`
rows under an emulated coarse pointer, named one by one in the evidence rather than counted —
`"Privacy policy →" (./privacy.html) 440x44`, the administrators' guide `440x44`, the licence
`440x44`. It **counts nothing and asserts no href**: that the rows are exactly three, in order, with
`target` and `rel` on each, is `verify/build-line.mjs`'s question and is asked there only. The run
prints **1462**: `1462 checks · 1462 passed · 0 failed · 0 skipped`, 46,234 lines, 31.6 lines per
check, 527s, exit 0, measured 2026-09-22 on the real clock, on the delivered tree. This work order
adds **no control** — it measures three that were already there and that no sweep in this file could
see, because every modal sweep selects `button, input` and a `.doc-link` is an `<a>`. The mutation is
the one the work order named: `min-height: 44px` deleted from `.modal-body .doc-link` in
`src/shell.css`'s `(pointer: coarse)` block for exactly one run, which reads
`1462 checks · 1461 passed · 1 failed · 0 skipped`, exit 1 — **one red, and the evidence line names
all three rows at `440x33`**, which is the rows' natural line box with the floor taken away.
Restored by hand immediately, before a word of this entry; `git diff src/shell.css` is empty and
`grep -rn MUTATION` over both changed files reads nothing.

**WO-6.5 moved it from 1451 to 1464, and the executed count from 1462 to 1475 — thirteen sites,
thirteen results.** All thirteen are in one new section, `verify/calendar-opens-on-day.mjs`, run
directly after `verify/calendar-drawn.mjs`, whose tap-through line could prove a recorded day lands on
the register and could not prove the day. None is inside a loop and none is a failure arm, so the gap
between sites and results stays at −11; its one guard for a missing seam is a `skip()` and moves
nothing. Every tap in it is a real click on a meeting chip reached through the class's own Calendar
pill and the month pager, and what it reads is the newest column, the marks in it, the term tab over
it, and every day-column head ADDED during the tap — a MutationObserver's list, which is what makes
*no flash through today* a measurement rather than a hope. The run prints **1475**:
`1475 checks · 1475 passed · 0 failed · 0 skipped`, 46,563 lines, 31.6 lines per check, 543s, exit
0, measured 2026-09-23 on the real clock, on the delivered tree. This work order adds **no control**,
so it declares no 44px rule. The mutations are tabulated in `TESTING.md` § WO-6.5 — five, over three
runs, each red on the check written for it, each reverted by copying the pre-mutation file back
before a word of this entry.

**WO-1.37 moved it from 1464 to 1467, and the executed count from 1475 to 1478 — three sites, three
results.** All three are literal call sites at the foot of `verify/outreach.mjs`'s send-flow section,
directly after WO-5.8's *nobody addressable* check and before the teardown, none in a loop and none a
failure arm, so the gap between sites and results stays at −11. They assert the **false** arm of the
send flow's block-strip head for the first time: a draft blocked with no `kind: 'field'` reason reads
*This draft cannot be sent · N thing(s) to fix*, whole and anchored with N equal to the reason count,
and carries neither `UNDEFINED_FIELD_HEAD`'s sentence nor `FIELD_FIX_SENTENCE` anywhere in the strip —
both sentences read out of `src/block-strip.js` by an in-page `import()` of the module the app is
running, so a reworded constant cannot turn an absence check off by ceasing to match. **The route is
the recipient with no address, and it was not field-free as the work order assumed**: Cal's draft
reads `["recipient","field"]` on the unchanged tree, because the template it opens on begins *Dear
{{guardian.name}}* and Cal has no guardian. So the block types every `{{…}}` left in the subject and
body out through the real input path — one, `guardian.name` — and its first check asserts no `field`
reason survives, which is the precondition the other two stand on. It plants nothing in the document,
so the section's existing teardown check covers it unchanged. The run prints **1478**:
`1478 checks · 1478 passed · 0 failed · 0 skipped`, 46,662 lines, 31.6 lines per check, 540s, exit 0,
measured 2026-09-24 on the real clock. This work order adds **no control** and touches nothing under
`src/`. Its mutations are recorded under WO-5.5's mutation round above, where the head and
`FIELD_FIX_SENTENCE` are already named.

**WO-8.15 moved it from 1467 to 1474, and the executed count from 1478 to 1485 — seven sites, seven
results.** All seven are literal call sites in one new section, `verify/about-page.mjs`, registered
directly after `verify/policy-url.mjs` because it asks that section's questions of a second document:
`about.html` is not in `SHELL`, carries no script, manifest link or worker registration, leaks no
repository vocabulary onto the page, links the policy and the app, and — on a page `sw.js` controls —
is fetched over the network rather than answered with the gradebook, with the teardown asserted at
its foot. None in a loop and none a failure arm, so the gap between sites and results stays at −11.
The file count this ledger's head names is **seventy-two**. The run prints **1485**:
`1485 checks · 1485 passed · 0 failed · 0 skipped`, 46,803 lines, 31.5 lines per check, 542s, exit 0,
measured 2026-09-25 on the real clock. It touches nothing under `src/` and bumps no `CACHE`.

**WO-7.4 moved it from 1474 to 1477, and the executed count from 1485 to 1488 — three sites, three
results.** All three are literal call sites in `verify/drive-sign-in.mjs`, none in a loop and none a
failure arm: the Drive panel's Testing-mode line (`TESTING_MODE_NOTE`, drawn above Connect while
signed out), and the two halves of the wire — zero requests to `accounts.google.com` from a reload
with the Network domain on up to the Connect tap, and at least one, for `/gsi/client`, after it. The
truth-table check was rewritten in place rather than added to (fourteen hosts, the deployed one now
`true`), so it moves nothing here. To watch the wire the entry file gained a `netLog` on `h`, filled
from `Network.requestWillBeSent` and switched on by that one section only. Mutation round in
`TESTING.md` § WO-7.4: the host check widened to a suffix match and Google's library loaded at boot,
one run, four reds. The run prints **1488**:
`1488 checks · 1488 passed · 0 failed · 0 skipped`, 46,915 lines, 31.5 lines per check, 531s,
exit 0, measured 2026-09-25 on the real clock. The same work order added
`server.closeAllConnections()` to the teardown — see the comment there for the socket that held a
finished run open for ten minutes.

**WO-7.5 moved it from 1477 to 1502, and the executed count from 1488 to 1513 — twenty-five sites,
twenty-five results.** All twenty-five are literal call sites in one new section,
`verify/sync-button.mjs`, registered directly after `verify/drive-sync.mjs`; none in a loop and none
a failure arm, so the gap between sites and results stays at −11. The file count this ledger's head
names is **seventy-three**. Two existing checks were rewritten in place rather than added to, so
they move nothing here: `verify/drive-sign-in.mjs`'s importer allowlist gained `src/sync-button.js`
(three Phase 7 files, still red for a fourth), and `verify/drive-sync.mjs`'s "PREF_DEFAULTS gained
nothing" became "exactly one sync-shaped key, the boolean opt-in, defaulting to `false`". The
section stands Google's library in with a page-start script (`Page.addScriptToEvaluateOnNewDocument`,
inert unless its sessionStorage key is set) and records, per request, whether it was silent and
**whether it was made in the click listener's own stack** — read off `new Error().stack`, because
`window.event` is still the click inside a microtask the listener queued, which the mutation round
proved by passing a one-`.then`-late reconnect straight through it. The run prints **1513**:
`1513 checks · 1513 passed · 0 failed · 0 skipped`, 47,660 lines, 31.5 lines per check, 573s, exit
0, measured 2026-09-26 on the real clock. Mutation round in `TESTING.md` § WO-7.5.

**WO-7.7 moved it from 1502 to 1506, and the executed count from 1513 to 1517 — four sites, four
results.** All four are literal call sites in `verify/sync-button.mjs`, in one block before LAPSED;
none in a loop and none a failure arm, so the gap stays at −11 and the file count stays at
seventy-three. The block taps both doors — the header button and About's Sync — against the Drive
that section already stands up, with the fullest class's register open, and reads a student's name
planted in the Drive copy off the page with no navigation between. Whether the screen was redrawn at
all is read with a sentinel rather than a mutation count: the leaf elements carrying the name are
held before the tap and asked `isConnected` after, and the two download checks are its positive
control. The run prints **1517**: `1517 checks · 1517 passed · 0 failed · 0 skipped`, 47,843 lines, 31.5 lines per check,
571s, exit 0, measured 2026-09-26 on the real clock. Mutation round in `TESTING.md` § WO-7.7.

**WO-7.8 moves the count by nothing — two checks in `verify/sync-button.mjs` were rewritten in
place, not added to, so the call-site total stays 1506 and the executed total stays 1517.** The two
checks it touches were both blind for part of the day: the planted "yesterday at 15:12" bookmark
read less than 24 hours old before 15:12 and more than 24 hours old after it, so a calendar-day rule
and a 24-hour rule agreed either way, and the SHIFT check moved the page clock exactly 24 hours past
a bookmark written "a moment ago," which is the one point where the two rules can never disagree at
all. Both are now pinned to an absolute local moment with a page-start script (`FIXED_CLOCK`, the
same composition `tools/verify-shell.mjs`'s own `SHIFT_PAGE_CLOCK` uses for `--today`, with a fixed
base plus elapsed real time rather than a frozen `Date.now()`) and a bookmark planted at an explicit
{y, month, day, hour, minute} (`PLANT_AT`) rather than an offset from "now": a sync at 23:30
yesterday read at 00:30 today (one hour apart, across midnight) must read stale, and a sync at 00:30
today read at 23:30 today (23 hours apart, one calendar day) must read current — the two directions
Acceptance 2 mutation-proves. The run prints **1517**: `1517 checks · 1517 passed · 0 failed ·
0 skipped`, 47,910 lines, 31.6 lines per check, 564s, exit 0, measured 2026-09-26 on the real clock,
and again with `--today` moved. Mutation round in `TESTING.md` § WO-7.8.

**WO-8.17 moved it from 1506 to 1517, and the executed count from 1517 to 1528 — eleven sites,
eleven results.** All eleven are literal call sites added to `verify/worker-takeover.mjs`, inside the
section WO-8.11 wrote, because the update strip is the second reader of that section's flag and the
section already drives the two states it must tell apart with a real worker: a replacement and a
first install. None is in a loop and none a failure arm, so the gap stays at −11 and the file count
stays at seventy-three. Three things in it are worth lifting. **`registration.update()` is counted
with a stub on `ServiceWorkerRegistration.prototype`**, and the throttle is crossed by shifting
`Date.now` rather than by waiting — the window is read out of `src/shell.js`'s own
`UPDATE_CHECK_EVERY_MS`, guarded against a vacuous read, and three returns are driven because two
cannot tell a throttle from a listener that fires once. **The barrier after each return is the
browser's, not a sleep**: the block asks `getRegistration()` itself, and the answers come back in the
order they were asked. **And `location.reload()` is not stubbed, because in Chromium it cannot be** —
`location` is unforgeable — so the Reload is tapped for real and the order is read off a log in
`sessionStorage`, which a reload of the same tab keeps: `click`, then a save transaction's `complete`,
then `pagehide`. The run prints **1528**: `1528 checks · 1528 passed · 0 failed · 0 skipped`, 48,106
lines, 31.5 lines per check, 574s, exit 0, measured 2026-09-26 on the real clock. Mutation round in
`TESTING.md` § WO-8.17.

**WO-8.18 moved it from 1517 to 1527, and the executed count from 1528 to 1538 — ten sites, ten
results.** All ten are literal call sites in one new section, `verify/stuck-update.mjs`, registered
directly after `verify/worker-takeover.mjs`; none in a loop and none a failure arm, so the gap stays at
−11 and the file count this ledger's head names moves to **seventy-four**. Three are static, in Node
(no unscoped `caches.match(` in `sw.js`'s code, one `caches.delete(` over the prefix filter, and
`skipWaiting`/`clients.claim` once each at the end of the chains they were in); seven are driven.
**It is the first block here that builds Cache Storage in a particular ORDER**, and the order is the
whole of the defect: an unscoped `caches.match()` searches caches in the order they were made, so
the plant reads the current cache out, deletes it, makes the old one, and puts every entry back —
and then asks an unscoped match *from the page* to find the planted copy first, which is what stops
the two driven tag readings being true of a scoped and an unscoped lookup alike. The two entries
under test are re-stored with a `current` tag (a header on the module, a `<meta>` in the document,
because an iframe's headers cannot be read), so *came from `CACHE`* is told apart from *fell through
to the network*, which from the page are the same bytes. The navigation is policy-url.mjs's iframe,
**sandboxed to `allow-same-origin`** so the document still goes through the worker and no second app
boots in it. The run prints **1538**: `1538 checks · 1538 passed · 0 failed · 0 skipped`, 48,369
lines, 31.4 lines per check, 567s, exit 0, measured 2026-09-26 on the real clock. Mutation round in
`TESTING.md` § WO-8.18.

**WO-7.10 moved it from 1527 to 1532, and the executed count from 1538 to 1543 — five sites, five
results.** All in `verify/sync-button.mjs`, all literal, none in a loop and none a failure arm, so the
gap stays at −11 and the file count does not move. Two WO-7.5 checks were rewritten in place rather
than added (the opted-in launch now reads freshness, not `lapsed`, and the reload now makes zero
token requests rather than one silent one); the five new sites are the About panel read after that
launch, and four in the replay of the red-line sequence (a no-token sync asks nothing, a blocked tap
draws `lapsed` with About in red, the tapped success clears both halves, and the Connect door clears
the sync half). The run prints **1543**: `1543 checks · 1543 passed · 0 failed · 0 skipped`, 48,531
lines, 31.5 lines per check, 571s, exit 0, measured 2026-09-26 on the real clock. Mutation round in
`TESTING.md` § WO-7.10.

**WO-7.11 moved it from 1532 to 1538, and the executed count from 1543 to 1549 — seven sites added and
one taken out, six results net.** All in `verify/sync-button.mjs`, all literal, none in a loop and none
a failure arm, so the gap stays at −11 and the file count does not move. The one removed is WO-7.5's
*"Disconnect clears it"*, which connected first because the switch-off was not drawn signed out; the
seven are the switch-off measured under a thumb at 390 and 834 beside Connect, the four Acceptance
readings (signed out at the stand-in, the wire after a reload, offline, signed in), the reload after
the signed-in tap, and the section's own hand-back, which now switches sync off through the control
rather than only if a sign-in happened to be standing. The run prints **1549**: `1549 checks · 1546
passed · 3 failed · 0 skipped`, 576s, exit 1, measured 2026-09-26 at ~22:40 EDT on the real clock —
**the three failures are `verify/date-zero-key.mjs`'s, and they fail identically on the unmodified
`HEAD`** (`1543 checks · 1540 passed · 3 failed`, run from a `git worktree` of `8ef1b81` at ~22:15
EDT the same evening), so they are not this work order's and are recorded in its result file rather
than repaired here. Mutation round in `TESTING.md` § WO-7.11.

**WO-1.55 moved it from 1538 to 1539, and the executed count from 1549 to 1550 — one site, one
result.** In `verify/date-zero-key.mjs`, literal, not in a loop and not a failure arm, so the gap
stays at −11 and the file count does not move. It is a canary: a bare date input the harness plants
beside the assignment editor and types `0` `9` into, so a browser that stops taking keystrokes in a
date field goes red on its own line instead of on the three WO-1.47 checks below it. Those three were
the red in WO-7.11's run above, and the cause was the browser — Edge 154 ignores keys into a date
field under touch emulation; the section now types on a fine pointer. The run prints **1550**:
`1550 checks · 1550 passed · 0 failed · 0 skipped`, 582s, exit 0, measured 2026-09-27 at ~06:35 EDT on
the real clock. Diagnosis and mutation round in `TESTING.md` § WO-1.55.

**WO-7.13 moved it from 1539 to 1540, and the executed count from 1550 to 1551. That is one site and
one result**, in `verify/drive-sync.mjs`: literal, not in a loop and not a failure arm, so the gap
stays at −11 and the file count does not move. It is the About-open lapse: a real tap on Sync with
the modal held open across the token running out. It asserts that the auth half of the panel was
repainted **in the same MutationObserver batch** as the sync settling, so a late paint from
drive-sign-in's leftover `connect()` cannot turn it green on a build without the repaint. The run
prints **1551**: `1551 checks · 1551 passed · 0 failed · 0 skipped`, 585s, exit 0, measured
2026-09-27 on the real clock. The same count was red 3 of 3 on `HEAD`'s `src/` (`1551 · 1549 · 2
failed`). Runs and mutation are in `TESTING.md` § WO-7.13.

**WO-7.14 moved it from 1540 to 1542, and the executed count from 1551 to 1553. That is two sites and
two results**, both in `verify/drive-sync.mjs`, both literal, neither in a loop nor a failure arm, so
the gap stays at −11 and the file count does not move. One is the refusal with About open: a token
fresh by the clock, a Drive that answers 401, a real tap on Sync, and `authState().signedIn` read off
the module afterwards, so its red on `HEAD` does not depend on a paint. The other is the negative:
a network failure and a two-files Drive refusal each keep the sign-in. The run prints **1553**:
`1553 checks · 1553 passed · 0 failed · 0 skipped`, 592s, exit 0, measured 2026-09-27 on the real
clock. The same count on `HEAD`'s `src/` read `1553 · 1551 passed · 2 failed`. Runs, mutation, and
the one existing clause that changed are in `TESTING.md` § WO-7.14.

**WO-7.15 moved it from 1542 to 1544** (its own entry is in `TESTING.md` § WO-7.15, which records the
move; this ledger did not), **and WO-7.9 moved it from 1544 to 1561, and the executed count from 1555
to 1572 — seventeen sites, seventeen results.** All seventeen are literal call sites in one new
section, `verify/first-run.mjs`, registered directly after `verify/sync-button.mjs`; none in a loop
and none a failure arm, so the gap between sites and results stays at −11, and the file count this
ledger's head names moves to **seventy-five**. Two existing checks were rewritten in place rather than
added to, so they move nothing here: `verify/drive-sign-in.mjs`'s importer allowlist gained
`src/first-run.js` (four Phase 7 files, still red for a fifth), and `verify/drive-sync.mjs`'s "no
merge" check went from one parse and one adopt in the module to one of each **per path** — the
download and the first-run pull — with none in the keep-both path. **The section drives a second
origin**, `http://localhost:<port>`, because a first-run door is only drawn on a device holding
nothing and the run's fixture at 127.0.0.1 holds a thousand checks' worth: a different origin is a
different IndexedDB, so it is another device as far as the app can tell. It wipes that origin with
`Storage.clearDataForOrigin` from `about:blank` between arms, and hands the page back through
`load()` with the fixture asserted untouched. The run prints **1572**: `1572 checks · 1572 passed · 0
failed · 0 skipped`, 49,955 lines, 31.8 lines per check, 613s, exit 0, measured 2026-09-28 on the real
clock. Mutation round in `TESTING.md` § WO-7.9.

**WO-2.56 moved it from 1561 to 1573, and the executed count from 1572 to 1588 — twelve sites,
sixteen results.** All twelve are in one new section, `verify/strip-holds-still.mjs`, registered
directly after `verify/calendar-opens-on-day.mjs`, and the file count this ledger's head names moves
to **seventy-six**. **Two of the twelve sit inside a loop** over the three sizes the fence runs at —
the "the actions happened" check and the "nothing moved" check, once per size — so they are two sites
and six results, and **the gap between sites and results widens from −11 to −15**. None is a failure
arm. The section drives the register at 1280×800, 1024×768 and 768×1024 under touch emulation for the
two iPad sizes, records the document rects of the three pager buttons and the first grid row once per
size, and compares every later reading with `===`; it hands the viewport back at 1280×900 with touch
off from a `finally`, so a throw inside it cannot leave the next section on a coarse pointer. Ten
existing checks in four files were rewritten in place and move nothing here —
`verify/attendance.mjs` (four: the *count as absent* clause, the paged and unlocked readings and
the way back, plus a teardown click on the band's retired *Back to today*),
`verify/calendar-opens-on-day.mjs` (three), `verify/portrait-landscape.mjs` (one) and
`verify/term-ended.mjs`'s Phase D (two), whose precedence claim is the one WO-2.56 reversed.
The run prints **1588**: `1588 checks · 1588 passed · 0 failed · 0 skipped`, 50,451 lines, 31.8
lines per check, 645s, exit 0, measured 2026-09-28 on the real clock. Mutation round in `TESTING.md`
§ WO-2.56.

**WO-2.55 moved it from 1573 to 1582, and the executed count from 1588 to 1596 — nine sites, eight
results.** All nine are one new block at the foot of `verify/history-dialog-write.mjs`, so the file
count does not move. **One of the nine is a failure arm** — the fixture check written a second time
under `if (!plant.ok)`, which runs only when no weekday within 400 days of today sits across a
daylight-saving change — so the block contributes eight executed results to a green run and **the
gap between sites and results narrows from −15 to −14**. None is inside a loop: the A · E · P · U
refusals are read in a loop and asserted by one check after it. The block pins the page's zone to
`America/New_York` with `Emulation.setTimezoneOverride` for its own length and releases it at the
foot, so the past day it picks is across a DST change from today on any machine. The run prints
**1596**: `1596 checks · 1596 passed · 0 failed · 0 skipped`, 50,699 lines, 31.8 lines per check,
638s, exit 0, measured 2026-09-28 on the real clock. Mutation round in `TESTING.md` § WO-2.55.

**WO-5.17 moved it from 1582 to 1584, and the executed count from 1596 to 1598 — two sites, two
results.** One is a new block at the foot of `verify/outreach.mjs`, just before its fixture comes
off. It is a real restore under an open draft, through `restoreFromText()` and the confirm button. The
other is a new block in `verify/sync-button.mjs`, directly after WO-7.7's. It is a sync that downloads
while a draft is open, with the Drive stand-in holding the transfer so the draft can be opened during
it. Neither sits in a loop and neither is a failure arm, so the gap between sites and results stays at
−14, and the file count does not move. The run prints **1598**: `1598 checks · 1598 passed · 0 failed
· 0 skipped`, 50,923 lines, 31.9 lines per check, 653s, exit 0, measured 2026-09-29 on the real clock.
Mutation round in `TESTING.md` § WO-5.17.

**WO-7.17 moved it from 1584 to 1586, and the executed count from 1598 to 1600 — two sites, two
results.** Both are in `verify/first-run.mjs`, so the file count does not move. One sits directly
after the Drive door’s granted tap in the Acceptance 4 block and reads every sentence `#srLive` was
given from the tap to the list, through a `MutationObserver` installed before the click — a read
after the fact would see only the last sentence, and src/live-region.js clears the region before a
repeat. The other sits after the Acceptance 2 checks: the same device, now opted in, reloaded so the
token is gone, and the header’s `#syncBtn` tapped. Neither sits in a loop and neither is a failure
arm, so the gap between sites and results stays at −14. The run prints **1600**: `1600 checks ·
1600 passed · 0 failed · 0 skipped`, 51,064 lines, 31.9 lines per check, 657s, exit 0, measured
2026-09-30 on the real clock. The same count on `HEAD`’s `src/` read `1600 · 1599 passed · 1
failed`. Runs and mutation in `TESTING.md` § WO-7.17.

**WO-3.27 moved it from 1586 to 1598, and the executed count from 1600 to 1612 — twelve sites,
twelve results.** Eleven are in `verify/score-grid.mjs`, inside the existing WO-3.5 block: one
declaration check beside the frozen pair's (the box's `scroll-padding-left` is the name width plus
the grade width, base and coarse), and per pointer the stuck head, Shift+Tab, `←` and Enter into a
covered cell — plus, on the fine pointer only, `revealScoreColumn()` from a box left far right and
down, and the 1280x800 fit. The twelfth is in `verify/glance-quiet.mjs`, directly after WO-6.8's
queue-row tap, reading the same landing against the frozen pair and the stuck head. None sits in a
loop and none is a failure arm, so the gap between sites and results stays at −14 and the file count
does not move. The run prints **1612**: `1612 checks · 1612 passed · 0 failed · 0 skipped`, 51,411
lines, 31.9 lines per check, 661s, exit 0, measured 2026-10-01 on the real clock. Mutation round in
`TESTING.md` § WO-3.27.

**WO-3.29 moved it from 1598 to 1612, and the executed count from 1612 to 1624 — fourteen sites,
twelve results, and the file count moves by one.** All fourteen are in a new section,
`verify/score-search.mjs`, straight after `verify/score-grid.mjs` in `BROWSER_SECTIONS`, which is
the seventy-seventh file. Twelve run on a green tree: one read off disk (one exported matcher, both
screens importing and calling it, neither carrying a name test of its own), then the four names, the
"Last, First" form and the nickname, the empty line with no head, the registry's answers compared set
for set over eight queries, the figures under every query, the caret after each of seven keystrokes,
Escape, the edges of a narrowed column, the arrival, the 44px, and the fixture's teardown. **The other
two are failure arms** (a fixture that did not plant, a Scores door that is not there), so the gap
between sites and results moves from −14 to −12. None sits in a loop. The run prints **1624**:
`1624 checks · 1624 passed · 0 failed · 0 skipped`, 51,783 lines, 31.9 lines per check, 668s, exit 0,
measured 2026-10-02 on the real clock. Mutation round in `TESTING.md` § WO-3.29.

**WO-3.28 moved it from 1612 to 1627, and the executed count from 1624 to 1639 — fifteen sites,
fifteen results, and the file count does not move.** Seven are in `verify/score-grid.mjs`, inside
the WO-3.5 block: one declaration check beside WO-3.27's padding check (the third frozen column's
`left` is name + grade and the filtered padding is that plus its width, base and coarse), and per
pointer WO-3.27's Shift+Tab, `←` and Enter re-run with the Tests pill on. Eight are in
`verify/score-search.mjs`, which WO-3.28 shares for the combination: the pills drawn, only the
category's columns in the DOM, the third column and the summary against `categoryPercentage()`,
the whole-class figures with the pill on, the keyboard edges, the two filters together, the
arrival, and the pills at 44px. None sits in a loop and none is a failure arm, so the gap between
sites and results stays at −12. The run prints **1639**: `1639 checks · 1639 passed · 0 failed · 0 skipped`,
52,135 lines, 31.8 lines per check, 678s, exit 0, measured 2026-10-02 on the real clock. Mutation
round in `TESTING.md` § WO-3.28.

**WO-3.28's correction round moved it from 1627 to 1631, and the executed count from 1639 to
1643 — four sites, four results, all in `verify/score-search.mjs`.** One is the letter under each
student's category figure (its own letter, on the grade letter's line, none on the summary's class
figure). Three are the frozen widths measured with the widest contents planted: coarse at the iPad's
portrait 768, coarse again with every glyph in the grid widened by 4px (the face this desk does not
have), and fine at 1024. None sits in a loop and none is a failure arm, so the gap stays at −12. The
run prints **1643**: `1643 checks · 1643 passed · 0 failed · 0 skipped`, 52,318 lines, 31.8 lines per check,
685s, exit 0, measured 2026-10-02 on the real clock. Mutation round in `TESTING.md` § WO-3.28, correction round 1.

**WO-3.30 moved it from 1631 to 1648, and the executed count from 1643 to 1659 — seventeen sites,
sixteen results, and the file count moves by one.** Eleven are in `verify/grade-engine.mjs`, a
points-mode block at the foot of the worked cases: the lopsided points grade, the shape, both modes'
contributions with the excused piece out, the 75-weight weighted refusal, the uncategorized piece,
the projection, the straight-line solve, an open uncategorized piece in the projection,
`no-graded-work`, `pointsShare()`, and `gradingModeOf()`. Six are in a new section,
`verify/points-grade.mjs`, straight after `verify/grade-sheet.mjs` in `BROWSER_SECTIONS`, which is the
seventy-eighth file: the fixture, the five-screen agreement, the banners and the detail's `no category`
row, the older backup, and the points round trip through the real restore. **The sixth is a failure
arm** (a fixture that did not plant), so the gap between sites and results moves from −12 to −11. None
sits in a loop. The run prints **1659**: `1659 checks · 1659 passed · 0 failed · 0 skipped`, 52,845
lines, 31.9 lines per check, 674s, exit 0, measured 2026-10-02 on the real clock. Mutation round in
`TESTING.md` § WO-3.30.

**WO-3.34 moved it from 1648 to 1654, and the executed count from 1659 to 1665 — six sites, six
results, and no new file.** Five are a second block at the foot of `verify/points-grade.mjs`, on a
class of its own so that WO-3.30's figures above it do not move: an extra-credit-only category on
student detail, a `no category` row whose only work is extra credit, the breakdown's points-mode
headings and wording, the assignments screen's wording in a points class, and a points class copied
through the real Copy button. The sixth is in `verify/copy-class.mjs`: copying a weighted class
writes no `gradingMode` key. None sits in a loop and none is a failure arm, so the gap stays at −11.
Mutation round in `TESTING.md` § WO-3.34.

**WO-3.35 moved it from 1654 to 1660, and the executed count from 1665 to 1671 — six sites, six
results, and no new file.** Five are in WO-3.34's block in `verify/points-grade.mjs`, which gained a
third student whose only graded work is extra credit: the points-class CSV's Contributes column
summing to its Overall grade with an extra-credit category in it, the same with a `no category`
row, the file's points-mode columns with no weight word in it, the file's Contributes cells matching
the screen's, and the extra-credit-only student told nowhere that nothing is graded. The sixth is in
`verify/grade-detail.mjs`: a weighted class's CSV pinned byte for byte, for both WO-3.7 students,
against text captured on the tree before the change. None sits in a loop and none is a failure arm,
so the gap stays at −11. The run prints `1671 checks · 1671 passed · 0 failed · 0 skipped`, 53,270
lines, 31.9 lines per check, 686s, exit 0, 2026-10-03 on the real clock. Mutation round in
`TESTING.md` § WO-3.35.

**WO-3.36 moved it from 1660 to 1665, and the executed count from 1671 to 1676 — five sites, five
results, and no new file.** All five are in `verify/points-grade.mjs`. Three sit in the WO-3.30 block,
whose class has weights totalling 75 and so is the fixture a weight-speaking screen fails on: no word
of weight and no weight figure on the score grid outside its two static help paragraphs, those
paragraphs mentioning weights only conditionally, and no word of weight in the grade sheet dialog or
its CSV. Two sit in the WO-3.34 block: a 0% category's chip drawn as a plain name, and the *Not in a
category* notice painted amber in a points class and red in the same class made weighted. None sits in
a loop and none is a failure arm, so the gap stays at −11. The run prints `1676 checks · 1676 passed ·
0 failed · 0 skipped`, 53,385 lines, 31.9 lines per check, 698s, exit 0, 2026-10-03 on the real clock. Mutation round in `TESTING.md` § WO-3.36.

**WO-3.37 moved it from 1665 to 1667, and the executed count from 1676 to 1678 — two sites, two
results, and no new file.** Both are in WO-3.34's block in `verify/points-grade.mjs`, straight after
the extra-credit-only CSV check: the quiet list's row for the extra-credit-only student, read off
`signalsModel()`, saying *has no grade* and carrying the engine's own extra-credit sentence; and the
same class handed to `quietMiddle()` as a plain weighted copy whose weights total 90, never written to
the document, carrying *The category weights total 90%, so there is no grade yet.* None sits in a loop
and none is a failure arm, so the gap stays at −11. The run prints `1678 checks · 1678 passed · 0 failed · 0 skipped`, 53,427 lines, 31.8 lines per check, 698s, exit 0, 2026-10-03 on the real clock. Mutation round
in `TESTING.md` § WO-3.37.

**WO-3.38 moved it from 1667 to 1670, and the executed count from 1678 to 1681 — three sites, three
results, and no new file.** All three are in WO-3.34's block in `verify/points-grade.mjs`, straight after
the extra-credit-only CSV check, on five more students in the same class: a student whose only graded
work is a bonus graded at 0 (and one with the 0 on the unfiled piece) told nowhere, on screen or in the
CSV, that nothing is graded; a bonus graded at 0 beside a grade, worded and with no cents, the column
still summing to the Overall; and the two blanks — a Bonus cell with no score, an excused Bonus beside a
scoreless late — still reading *nothing graded*. None sits in a loop and none is a failure arm, so the
gap stays at −11. The run prints `1681 checks · 1681 passed · 0 failed · 0 skipped`, 53,513 lines, 31.8 lines per check, 710s, exit 0, 2026-10-03 on the real clock. Mutation round in `TESTING.md` § WO-3.38.

**WO-3.39 moved it from 1670 to 1671, and the executed count from 1681 to 1682 — one site gone, two
added, and no new file.** All three are in WO-3.30's block in `verify/points-grade.mjs`. Gone: WO-3.36's
check that the score grid's static help paragraphs mentioned weights only in sentences about a weighted
class — the carve-out it policed no longer exists, because a class now draws only its own mode's half
of the third paragraph and WO-3.36's grid check reads the help like every other word on the screen.
Added: a weighted sibling class's help reading word for word as before, and the help drawing the right
block across points → weighted → points through the header's class tabs. None sits in a loop and none
is a failure arm, so the gap stays at −11. The run prints `1682 checks · 1682 passed · 0 failed · 0 skipped`, 53,585 lines, 31.9 lines per check, 710s, exit 0, 2026-10-03 on the real clock. Mutation round in `TESTING.md` § WO-3.39.

**WO-3.41 moved it from 1671 to 1676, and the executed count from 1682 to 1687 — five sites added, and
no new file.** Two are case 8's fourth direction in `verify/grade-engine.mjs`: a class with no
categories keeps `weights-unbalanced` at 0 and says it has no categories, and a class whose categories
all weigh 0 keeps the weights sentence. Three are a block of their own at the foot of
`verify/points-grade.mjs`: the engine's answer for a planted weighted class with `categories: []`, its
student detail banner and hero label, and its two quiet-list rows. None sits in a loop and none is a
failure arm, so the gap stays at −11. The run prints `1687 checks · 1687 passed · 0 failed · 0 skipped`, 53,747 lines, 31.9 lines per check, 729s, exit 0, 2026-10-03 on the real clock. Mutation round in `TESTING.md` § WO-3.41.

**WO-3.42 moved it from 1676 to 1679, and the executed count from 1687 to 1690 — three sites added, and
no new file.** All three are in `verify/points-grade.mjs`, after WO-3.37's quiet-list checks in the
WO-3.34 fixture: the score grid's and the grade sheet's em-dash accessible name for the two students
whose only graded work is extra credit graded at 0 (Fi filed, Iz unfiled), the same two names for the
two blanks (Gus, Hal), and both screens on the same class with its `gradingMode` key taken off, matching
the engine's own sentence student by student. None sits in a loop and none is a failure arm, so the gap
stays at −11. The run prints `1690 checks · 1690 passed · 0 failed · 0 skipped`, 53,826 lines, 31.8 lines per check, 748s, exit 0, 2026-10-04 on the real clock. Mutation round in `TESTING.md` § WO-3.42.

**WO-3.31 moved it from 1679 to 1699, and the executed count from 1690 to 1709 — twenty sites added, in
one new file.** `verify/grading-mode.mjs` drives the categories editor's mode control on three planted
classes: the editor in both modes, the confirmation's averages, letter list and other-term lines held
against the engine asked directly and against the score grid's own summary, Cancel's unchanged `rev`,
the round trip's weights and absent key, a points term with no work, and the 44px pills and buttons
under a coarse pointer. None sits in a loop. One is a failure arm — the fixture guard, which records a
FAIL and returns when the plant did not take — and never fires on a green run, so the gap moves from
−11 to −10. The run prints `1709 checks · 1709 passed · 0 failed · 0 skipped`, 54,350 lines, 31.8 lines per check, 721s, exit 0, 2026-10-04 on the real clock. Mutation round in `TESTING.md` § WO-3.31.

**WO-3.43 moved it from 1699 to 1711, and the executed count from 1709 to 1720 — twelve sites added, in
one new file.** `verify/category-removal.mjs` removes a category that holds work in a planted weighted
class and a planted points class: the document on either side (moved assignments at `categoryId ''`,
every score column byte-identical, a planted assignment in a third class untouched), the grade on
either side in each mode against the engine asked directly, the confirm's words in each mode, the four
announcements read off a `MutationObserver` on `#srLive`, and the work found again under *Not in a
category* on each class's assignment list. None sits in a loop. One is a failure arm — the fixture
guard — and never fires on a green run, so the gap moves from −10 to −9. Two checks in
`verify/categories-weights.mjs` that asserted the old cascade were re-pointed at the new ruling, which
moves neither number. The run prints `1720 checks · 1720 passed · 0 failed · 0 skipped`, 54,800 lines, 31.9 lines per check, 738s, exit 0, 2026-10-04 on the real clock. Mutation round in `TESTING.md` § WO-3.43.

**WO-3.43's amendment (owner, 2026-10-04) moved it from 1711 to 1712, and the executed count from 1720
to 1721** — one site added to `verify/category-removal.mjs`, not in a loop and not a failure arm, so
the gap stays at −9. It reads the categories editor's visible hints in each mode and wants neither to
claim a removal takes the work. The run prints `1721 checks · 1721 passed · 0 failed · 0 skipped`, 54,817 lines, 31.9 lines per check, 739s, exit 0, 2026-10-04 on the real clock.

**WO-3.32 moved it from 1712 to 1737, and the executed count from 1721 to 1745 — twenty-five sites,
twenty-four results, and the file count moves by one.** All twenty-five are in a new section,
`verify/score-notes.mjs`, straight after `verify/category-removal.mjs` in `BROWSER_SECTIONS`, which is
the eightieth file. It plants one weighted class of three and adds every note through the controls a
teacher touches — a cell, the flag bar's *Note*, the panel's field, *Done*, *Remove note* — and reads
back: the round trip and the key's removal (an emptied field, and *Remove note* on a blank deleting the
cell and its column), the grade unmoved on the grid, its summary, the engine asked directly, the grade
sheet's record and the assignment list's entered count, the mark and the detail card, the CSV, both
presentation-mode absences **flipped from the header with the panel open**, the mode switched back to
show the absences were the mode, the keyboard walk across noted cells (Enter, the arrows, Tab, Escape,
L, ⌫, X, M, N) and *Clear*, nineteen merge-field paths into a cell, the grade sheet's dialog, record and
CSV, the log, the pre-note backup and a noted one through `parseBackup()` and then the real restore read
off IndexedDB, and the four controls at 44px under a coarse pointer. **The note strings occur nowhere
else in the repository**, so "is a note on this surface" is a search over what was produced. None sits
in a loop. **One is a failure arm** (the fixture guard), so the gap between sites and results moves
from −9 to −8. The run prints `1745 checks · 1745 passed · 0 failed · 0 skipped`, 55,472 lines, 31.8
lines per check, 761s, exit 0, 2026-10-04 on the real clock. Mutation round in `TESTING.md` § WO-3.32.

**WO-3.33 moved it from 1737 to 1753, and the executed count from 1745 to 1760 — sixteen sites, fifteen
results, and the file count moves by one.** All sixteen are in a new section, `verify/score-history.mjs`,
straight after `verify/score-notes.mjs` in `BROWSER_SECTIONS`, which is the eighty-first file. It plants
one weighted class of three, **lays a movable clock over the page's `Date`** — the shape of the entry
file's `--today` proxy, layered over it and taken off at the section's foot — and types every revision at
the grid: the push on a cell with no `at`, a note's push, *Missing → Late, 7 → Late, 9*, both sides of
the five-minute boundary (4m55s replaces, 5m05s pushes), the no-op and the retyped burst leaving the cell
byte-identical, the ring on exactly the three changed cells and told apart from the note corner on the
cell that has both, the trail on student detail and its absence where nothing changed, the CSV, the
projector absence flipped from the header and back, every grade with and without `was`, and the backup
both ways through `parseBackup()` and the real restore. None sits in a loop. **One is a failure arm** (the
fixture guard), so the gap between sites and results moves from −8 to −7. Three existing sections changed
how they read a cell and gained no site — `verify/score-grid.mjs`, `verify/past-due.mjs` and
`verify/ungraded-count.mjs` now take the new `at` off before comparing and assert it was there, and
`verify/score-notes.mjs` plants its cells stamped *now*. The run prints `1760 checks · 1760 passed · 0 failed · 0 skipped`, 56,045 lines, 31.8 lines per check, 784s, exit 0, 2026-10-04 on the real clock. Mutation round in
`TESTING.md` § WO-3.33.

**WO-3.45 moved it from 1753 to 1763, and the executed count from 1760 to 1769 — ten sites, nine
results, and the file count moves by one.** Nine are in a new section, `verify/class-tab-keeps-screen.mjs`,
straight after `verify/score-search.mjs` in `BROWSER_SECTIONS`, which is the eighty-second file. It plants
two English classes that share no student, term, category or assignment, and taps the real controls: the
assignment list across two header taps, the score grid across one with a search typed, a category pill
pressed and a score typed into a cell immediately before the tap, a student's detail across one, and a
reload from the grid. None sits in a loop. **One is a failure arm** (the fixture guard), so the gap between
sites and results moves from −7 to −6. The tenth is in `verify/assignments.mjs`, whose
two WO-3.3 checks that asserted Attendance after a header tab were rewritten in place to assert the second
class's Assignments and the first's on the way back, and a third added beside them for the half of WO-3.3's
line that survives: leave a class on Scores, go home, open another from its card, and it lands on
Attendance. The run prints `1769 checks · 1769 passed · 0 failed · 0 skipped`, 56,411 lines, 31.9 lines per
check, 789s, exit 0, 2026-10-04 on the real clock. Mutation round in `TESTING.md` § WO-3.45.

**WO-3.48 moved it from 1763 to 1790, and the executed count from 1769 to 1796 — twenty-seven sites,
twenty-seven results, and the file count stays where it was.** All twenty-seven are in a new block at the
foot of `verify/copy-class.mjs`, the file that already held the other copy, rather than in a section of
their own. It plants five English classes — a source and four targets that differ in exactly the ways the
dialog has to speak to (a category of the source's name under another id and spelling, categories with
no such name, no categories, no terms) — and drives the multi-target duplicate dialog through its real
controls: the pills, each row's two selects and its date field, the confirm, Cancel, the close button,
Escape, and the editor's *Copy into other classes…*. It archives every other class for one create to
reach the one-active-class case and puts them back, takes a coarse pass at 768px, takes its classes back
out, and hands the page back at 1280x900 with touch off — what it received. None sits in a loop and none
is a failure arm, so the gap between sites and results stays at −6. `verify/assignments.mjs` changed
three checks in place and gained no site: the no-match sentence is read from the ticked row's own note,
and the dates note is asserted NOT to say *"The dates come across as they are"*. The run prints
`1796 checks · 1796 passed · 0 failed · 0 skipped`, 56,956 lines, 31.7 lines per check, 789s, exit 0,
2026-10-05 on the real clock. Mutation round in `TESTING.md` § WO-3.48.

**WO-3.49 moved it from 1790 to 1800, and the executed count from 1796 to 1806 — ten sites, ten
results, and the file count stays where it was.** The WO-3.48 block at the foot of `verify/copy-class.mjs`
was rewritten in place for the list that replaced the pills and cards: twenty-seven sites became
thirty-seven. It plants seven English classes instead of five, with dated quarters and a source due in Q2
— the case v167's first-term default filed wrongly — and drives the source line's held fields, the follow
rule, the four ways a line is blocked, the measured breakpoint at 920 and 919px without a reload,
and a coarse pass at 820px. It reads `nodeToday` from `lib-dates.mjs` for the create door's copy, which
is dated today and so lands in whichever quarter holds it. None sits in a loop and none is a failure arm,
so the gap between sites and results stays at −6. `verify/assignments.mjs` changed four checks in place
and gained no site: its duplicate fixture now gives the target a term holding the copy's due date (and
hands the dates back), and it reads the term off the line's sub-line rather than a select. The run prints
`1806 checks · 1806 passed · 0 failed · 0 skipped`, 57,257 lines, 31.7 lines per check, 792s, exit 0,
2026-10-06 on the real clock. Mutation round in `TESTING.md` § WO-3.49.

**WO-3.51 moved it from 1800 to 1805, and the executed count from 1806 to 1811 — five sites, five
results, and the file count stays where it was.** Five checks in the WO-3.49 block of
`verify/copy-class.mjs`, after its dismissals check, that press the copy dialog's source-line Clears
through `clearOn()` — the button, never `.value` and an event — on a source assignment of their own,
and read the follow rule, the held edit, Cancel and the confirm. None sits in a loop and none is a
failure arm, so the gap between sites and results stays at −6. The run prints
`1811 checks · 1811 passed · 0 failed · 0 skipped`, 57,367 lines, 31.7 lines per check, 813s, exit 0,
2026-10-06 on the real clock. Mutation round in `TESTING.md` § WO-3.51.

**WO-3.50 moved it from 1805 to 1826, and the executed count from 1811 to 1832 — twenty-one sites,
twenty-one results, and the file count stays where it was.** All twenty-one are in a new block at the
foot of `verify/assignments.mjs`, labelled `WO-3.50:`, after the WO-3.3 section rather than in a section
of their own. It reloads, plants three English classes (two with dated Q1 and Q2, one whose term has no
dates) and eleven assignments, and drives the editor's close through every gesture that makes one —
Done, the ✕, Escape, a mouse press on the backdrop, and opening another row through the module's own
opener — plus *+ New assignment* from the quarter that does not hold today, the date Clears, the
scored-move confirm's two buttons and its Escape, the copy dialog's source line, and one real restore of
the run's own document through `backup.restoreFromText()` and a reload. It reads `nodeToday` from
`lib-dates.mjs` for the create, which lands in whichever quarter holds it. It takes its classes back out
and hands the page back reloaded at 1280x900 with touch off. None sits in a loop and none is a failure
arm, so the gap between sites and results stays at −6. `verify/copy-class.mjs` changed three checks in
place and gained no site: two that confirmed a source with a blank due date now assert WO-3.50's ruling 3
(the assigned date written into it), and the create door's block goes back to Q2 before its next Edit,
because the create now takes the list to the quarter holding today. The WO-3.3 section of
`verify/assignments.mjs` changed in place and gained no site: the dates it types for *Unit 1 test* are
read off the term the first new assignment went into, because a fixed 2026-09-18 on a `--today` run in
Quarter 2 is now moved back to Quarter 1 at Done — correctly — and five of its checks then read one
assignment where they expected two (the first `--today=2026-11-10` run of this tree said so, and threw
before the WO-3.50 block). The run prints
`1832 checks · 1832 passed · 0 failed · 0 skipped`, 57,962 lines, 31.6 lines per check, 852s, exit 0,
2026-10-07 on the real clock. Mutation round in `TESTING.md` § WO-3.50.

**WO-3.52 moved it from 1826 to 1835, and the executed count from 1832 to 1841 — nine sites, nine
results, and the file count stays where it was.** Four at the foot of `verify/grade-engine.mjs`, labelled
`WO-3.52:`, pure through the `gradeEngine` seam: a held column in a weighted class, a points class and a
points class's uncategorized work, each asked as written and with `held` deleted, and `isHeld()`'s truth
table. Five in `verify/score-history.mjs`, after its earlier-shape restore: one reads the restored
document for a `held` key, and four ask `reviseCell()` directly through a dynamic `import()` of the
module the page already loaded — the first harness checks here to reach a module that way rather than
through `window.planbook`, because § 28 allows `reviseCell` exactly two importers in `src/` and a seam in
`src/shell.js` would have been a third. None sits in a loop and none is a failure arm, so the gap between
sites and results stays at −6. WO-3.33's fifteen checks are unedited. The run prints
`1841 checks · 1841 passed · 0 failed · 0 skipped`, 58,262 lines, 31.6 lines per check, 835s, exit 0,
2026-10-07 on the real clock. Mutation round in `TESTING.md` § WO-3.52.
*Correction round 1, 2026-10-08, moved it from 1835 to 1836 and the executed count from 1841 to 1842:*
the owner amended ruling 2 so that a hold is a version boundary, `verify/score-history.mjs`'s Ruling 2
check was rewritten in place for the amended line, and one site was added beside it for the boundary's
edges (the same second, a missing `at`, a missing `heldAt`, a flag with no number, a note alone, and
the commit's same second). The run prints `1842 checks · 1842 passed · 0 failed · 0 skipped`, 58,319
lines, 31.7 lines per check, 854s, exit 0, 2026-10-08 on the real clock.

**WO-3.53 moved it from 1836 to 1841, and the executed count from 1842 to 1846 — five sites, four
results, and the file count moves by one.** All five are in a new section, `verify/held-readers.mjs`,
straight after `verify/past-due.mjs` in `BROWSER_SECTIONS`. It plants one points class through the
store with four held columns, selects it, filters the concern list to it, and reads four readers twice —
held, then with every `held` deleted and a `committedAt` stamped: the concern list through
`signalsModel()` and `evaluate()`, the past-due prompt and `pastDueAsksAbout()`, `gradedPieces()`, and
`{{missing.list}}` / `{{missing.count}}`. The two modules with no `window.planbook` seam,
`src/past-due.js` and `src/graded-pieces.js`, are reached by a dynamic `import()` of the URL the page
already loaded, WO-3.52's precedent. None sits in a loop. **One is a failure arm** (the fixture guard),
so the gap between sites and results moves from −6 to −5. It puts the class, the selection and both
concern-list filters back. The run prints `1846 checks · 1846 passed · 0 failed · 0 skipped`, 58,548
lines, 31.7 lines per check, 849s, exit 0, 2026-10-08 on the real clock. Mutation round in `TESTING.md`
§ WO-3.53.

**WO-3.46 moved it from 1841 to 1854, and the executed count from 1846 to 1858 — thirteen sites,
twelve results, and the file count stays where it was.** Eleven at the foot of
`verify/held-readers.mjs`, in a second block, `heldWriters()`, which plants a weighted and a points
class through the store and then holds and commits columns through the app: the grid's Hold / Commit
on a column head, the confirm it opens, and the assignment editor's box. Scores are typed through the
grid's cells as keystrokes, so they reach `reviseCell()` through `putCell()`, and the past-due accept is
driven through `acceptPastDue()`. It brings a column into the grid's scroll box with
`revealScoreColumn()` before clicking its head control — the head is sticky inside an `overflow: auto`
box and `clickSel()`'s `scrollIntoView` did not scroll it sideways, so the first run's clicks on every
column right of the fold landed on the page beside the grid. **One is a failure arm** (the fixture
guard), so the gap between sites and results moves from −5 to −4. One in `verify/score-grid.mjs`'s
coarse pass: the ten head controls and the hold confirm's controls at 44px, the confirm opened and
declined. One in `verify/assigned-and-due.mjs` at 390px: the editor's box at 44px. The first block puts
both classes back out and leaves the page on the home view. The run prints `1858 checks · 1858 passed · 0 failed · 0 skipped`, 59,161 lines, 31.8 lines per
check, 882s, exit 0, 2026-10-08 on the real clock. Mutation round in `TESTING.md` § WO-3.46.

**WO-3.47 moved it from 1854 to 1860, and the executed count from 1858 to 1863 — six sites, five
results, and the file count stays where it was.** All six are at the foot of
`verify/held-readers.mjs`, in a third block, `heldShown()`, called after `heldWriters()`. It plants one
weighted class through the store with two held columns (one of them zero-point), reads the home card's
chip and the glance queue — repainted by walking to the calendar and back — then two students' detail
through `renderDetail()`, `detailModel()` and `studentCsv()`, then the grade sheet through
`gradesRecord()`, `openGrades()` and `gradesCsv()`, and finally commits one column through
`commitColumn()` and fills a blank. The CSV's lines are cut out in Node, not inside the page: a `\r\n`
inside an `evalJs` template literal is spliced into the page's source as two real characters, and the
first draft's regex literal threw on it — the section's containment reported the throw and the rest of
the run went on, which is the WO-1.44 behaviour doing its job. None sits in a loop. **One is a failure
arm** (the fixture guard), so the gap between sites and results moves from −4 to −3. It takes the class
back out, closes the sheet, puts the open class back and leaves the page on the home view. The run
prints `1863 checks · 1863 passed · 0 failed · 0 skipped`, 59,453 lines, 31.9 lines per check, 873s,
exit 0, 2026-10-08 on the real clock. Mutation round in `TESTING.md` § WO-3.47.

**WO-8.16 moved it from 1860 to 1878, and the executed count from 1863 to 1881 — eighteen sites,
eighteen results, and the file count moves by one.** All eighteen are in a new section,
`verify/front-door.mjs`, straight after `verify/first-run.mjs` in `BROWSER_SECTIONS`. **It is the one
section that navigates without `?door=skip`**, which `load()` now carries on every run because the
harness is a cold visitor and would otherwise land on the front door — and `Page.reload` keeps the
query, which is how every other section's own reloads keep it too. `verify/first-run.mjs`'s fresh
device carries the flag for the same reason. The section drives first-run's second origin,
`http://localhost:<port>`, wiped from `about:blank` before each arm: the pure halves (the
loopback-only flag and the door per browser), two read off disk (the worker untaught and both new
files precached; the probe opening nothing and asked before `store.boot()`), then the cold door, the
nothing-written reading, the words against about.html, the 44px, the tap to the home screen with
Restore on it, a reload of a device holding a year, the preference asked first, the database alone,
an installed launch answered from Cache Storage, a cold installed launch, the three doubts, the flag,
the iPad and Firefox doors, and the fixture's teardown. Stand-ins are page-start scripts, each
removed before the next arm, and one page-start observer records whether the door or the bare app
was ever on the glass at a task boundary. None sits in a loop and none is a failure arm (its guard
is a `skip()`), so the gap between sites and results stays at −3. Mutation round in `TESTING.md`
§ WO-8.16.

**WO-2.58 moved it from 1878 to 1895, and the executed count from 1881 to 1898 — seventeen sites,
seventeen results, and the file count moves by one.** Fourteen are in a new section,
`verify/attendance-header.mjs`, straight after `verify/strip-holds-still.mjs` in `BROWSER_SECTIONS`:
the strip on one line at 820 and 1180 under a coarse pointer with the grid's first row held still,
the action row in its five states, the totals inside the state line across every write and a term
change, the toolbar's lines at both widths, the sort toggle and the three doors' names. Three are in
`verify/score-search.mjs`, beside the two search boxes they are about: the ✕ on the registry's box,
the ✕ on the grid's, and both at 44px under a coarse pointer. None sits in a loop and none is a
failure arm (the section's guard is a `skip()`), so the gap between sites and results stays at −3.
Reads in eleven existing sections moved with the ids — the day's words are `#attendanceStateText`
and the totals `#attendanceStateTotals` — and moved no count. Full run: `1898 checks · 1898 passed · 0 failed · 0 skipped`, 60,411 lines, 31.8 lines per check, 886s, exit 0, 2026-10-09 on the real clock. Mutation round
in `TESTING.md` § WO-2.58.

**WO-2.59 moved it from 1895 to 1907, and the executed count from 1898 to 1911 — twelve sites,
thirteen results, and no new file.** Ten are in `verify/attendance-history.mjs`: the Record's first
tab, each tab's own part, the reopen, the continuation line's place and words on a thirty-meeting
term, the CSV byte-identical to v174 through the real button from either tab, and the four dialogs'
widths at 1280, 820 and 1194 under a coarse pointer. One is in `verify/grade-sheet.mjs` (the Grade
sheet's width at the same three), and one in `verify/print-sheets.mjs` (which part prints from which
tab). The thirteenth result is `print-sheets.mjs`'s `EXPECT` loop reading a fifth sheet, the Record's
*Day by day* tab, so the gap between sites and results moves from −3 to −4. None is a failure arm.
Full run: `1911 checks · 1911 passed · 0 failed · 0 skipped`, 60,703 lines, 31.8 lines per check,
907s, exit 0, 2026-10-09 on the real clock. Mutation round in `TESTING.md` § WO-2.59.

**WO-2.60 moved it from 1907 to 1911, and the executed count from 1911 to 1915 — four sites, four
results, and no new file.** The name tap's dialog stopped holding the term table and day by day, so
the checks that read them there were re-aimed rather than added: in `verify/attendance-history.mjs`
the six dates, the running figure and the `U` fold are read off the student page's attendance card
(newest first), and two sites are new — the card's door lands on the page with day by day closed, and
the term table's three rows cell by cell. One is new in `verify/history-dialog-write.mjs`: the old
"five surfaces in one paint" check split into the card's repaint with focus inside it and the page's
figures behind the door; its dropped and locked cases now assert the read-only card. One is new in
`verify/print-sheets.mjs`: day by day prints only when it is open. `verify/attendance-passes.mjs`'s
three dialog-count checks were re-cut in place to assert the count is gone. **One thing a reader of
the new checks needs**: a closed `<details>` in current Chromium keeps its content laid out under
`content-visibility: hidden`, so its table reports a height (231px) while nothing is drawn — the check
asks `checkVisibility()` and the disclosure's own height, and the first run, which asked the table's
height, went red on a build that was behaving. None is a failure arm. Full run:
`1915 checks · 1915 passed · 0 failed · 0 skipped`, 60,894 lines, 31.8 lines per check, 920s, exit 0,
2026-10-09 on the real clock. Mutation round in `TESTING.md` § WO-2.60.

**WO-2.61 moved it from 1911 to 1914, and the executed count from 1915 to 1918 — three sites, three
results, and no new file.** All three are in `verify/score-search.mjs`, beside the WO-2.58 checks on
the same two boxes, and all three read one `GEOM` measurement taken with the field focused by a real
press and holding a string longer than the field: on a fine pointer, the focused `<input>` is the
bordered, rounded box — the wrapper draws no border or padding and has exactly the field's rect, the
🔍 and the ✕ lie inside it, and a hit test on the 🔍 finds the field; on a fine pointer, the field's
text area starts right of the 🔍 and ends left of the ✕ with the string scrolled to its end; and both
again under a coarse pointer, with the ✕'s whole 44px square and the field's 44px height. None is a
failure arm. Full run: `1918 checks · 1918 passed · 0 failed · 0 skipped`, 60,979 lines, 31.8 lines
per check, 922s, exit 0, 2026-10-10 on the real clock. Mutation rounds in `TESTING.md` § WO-2.61.

**WO-1.71 moved it from 1914 to 1923, and the executed count from 1918 to 1927 — nine sites, nine
results, and one new file.** All nine are `verify/settings-hub.mjs`, registered after
`verify/horizontal-overflow.mjs`: the header's two rows, the orange rule on the home view and every
class screen the switcher reaches, no rule on a dialog, the roster door's class from inside a class,
from All classes and from a stale preference, the other three doors, the Sound alerts switch through
two reloads, and the 390×844 coarse measurement. None is a failure arm, and the section's one guard
is a `skip()`. The re-pointing of eighteen other sections onto `openSettingsDoor()` and the rewritten
assertions in `verify/sync-button.mjs`, `verify/attendance-passes.mjs`, `verify/modal.mjs` and
`verify/classes-terms.mjs` changed no count. Full run: `1927 checks · 1927 passed · 0 failed · 0
skipped`, 61,366 lines, 31.8 lines per check, 934s, exit 0, 2026-10-10 on the real clock.

**WO-1.72 moved it from 1923 to 1931, and the executed count from 1927 to 1935 — eight sites, eight
results, and one new file.** All eight are `verify/settings-back.mjs`, registered straight after
`verify/settings-hub.mjs`: "‹ Settings" drawn on the three dialogs the hub opens, back reopening the
hub with focus on the door used, the reopened hub still opened by the gear, ✕ and Done closing all the
way, no button on any other opening (the + tab, a script's click on a shut hub's door, `openModal()`
itself), the flag forgotten across ✕, Escape, the backdrop and back and then a second door, first
level only over Edit student and Categories, and the 390×844 coarse measurement. None is a failure
arm, and the section's one guard is a `skip()`. `touch-targets.mjs`'s roster block now measures one
more control (95, the button drawn because it walks through the door) and changed no count. Full run:
`1935 checks · 1935 passed · 0 failed · 0 skipped`, 61,714 lines, 31.9 lines per check, 988s, exit 0,
2026-10-10 on the real clock. Mutation round in `TESTING.md` § WO-1.72.

**WO-1.73 moved it from 1931 to 1933, and the executed count from 1935 to 1937 — two sites, two
results, no new file.** Both are in `verify/sync-button.mjs`, directly after the phone-width check of
the widths block: the top row's slack at 390×844 on an opted-in device, measured with the title
stepped aside and printed on a `MEASURE |` line beside what the sync button and its gap would cost,
and a tripwire holding WO-7.5's ruling 2 — red when the room left over reaches the 8px fit margin,
which means the row has gained room and the ruling is to be re-made, not that the app is broken.
Neither is a failure arm. Full run: `1937 checks · 1937 passed · 0 failed · 0 skipped`, 61,761
lines, 31.9 lines per check, 967s, exit 0, 2026-10-10 on the real clock. The margin is argued in
`TESTING.md` § WO-1.73.

**WO-1.74 moved it from 1933 to 1938, and the executed count from 1937 to 1942 — five sites, five
results, and one new file.** All five are `verify/roster-who.mjs`, registered straight after
`verify/settings-back.mjs`: at the stock 480px panel a three-class row is a one-class row's height
with the note under the name and the actions on the name's line; no empty `.roster-row-note` on the
roster or under *Not in any class*; the row's order, with the support dot only where a plan is on
file; the name a line tall inside the column while `.roster-row-name`'s own rule still reads
`1 1 140px`; and the same row under presentation mode with the dot absent from the DOM. None is a
failure arm, and the section's one guard is a `skip()`. Full run: `1942 checks · 1942 passed · 0 failed · 0 skipped`, 61,993
lines, 31.9 lines per check, 970s, exit 0, 2026-10-10 on the real clock. Mutation round in
`TESTING.md` § WO-1.74.

**WO-1.76 moved it from 1938 to 1946, and the executed count from 1942 to 1950 — eight sites, eight
results, and one new file.** All eight are `verify/roster-width.mjs`, registered straight after
`verify/roster-who.mjs`: the roster panel at 640 in a 1280px window; the long row at 640 one line tall
with its note under the name and ✎ · Edit · Remove on it; the support dot where WO-1.74 left it, with
its distance from the name printed on a `MEASURE |` line rather than ruled on; 640 on an iPad upright
and lying down under a coarse pointer; within 95vw at 390×844 with nothing scrolling sideways; the dot
absent under presentation mode at 640; and every other dialog at 480, through five real doors and
across every stock `.modal-panel` in the document, at 1280 and on the iPad lying down. None is a
failure arm, and the section's one guard is a `skip()`. `roster-who.mjs` gained no check — its read
now pins the panel at 480 so the wider panel cannot make WO-1.74's measurement pass for the wrong
reason. Full run: `1950 checks · 1950 passed · 0 failed · 0 skipped`, 62,335 lines, 32.0 lines per
check, 1015s, exit 0, 2026-10-10 on the real clock. Mutation round in `TESTING.md` § WO-1.76.

**WO-3.56 moved it from 1946 to 1953, and the executed count from 1950 to 1957 — seven sites, seven
results, and no new file.** All seven are in `verify/copy-class.mjs`, after the WO-3.49 block: the copy
dialog's button disabled on a blank or all-spaces name from both doors; an unnamed assignment named
once on open, and a named one not written; `+ New assignment` still blank and still undone by Cancel;
Duplicate on an unnamed source pre-named, its Cancel writing nothing and its copy naming the source in
the same save; Done refusing a blank name; the ✕, Escape and the backdrop each closing and leaving the
amber warning; and the moved-work note still indigo on its own. None is a failure arm. One existing
check moved without a new site: WO-3.50's *Done on that new assignment* in `verify/assignments.mjs` now
types a name before Done, because Done refuses a blank one. Full run: `1957 checks · 1957 passed · 0
failed · 0 skipped`, 62,614 lines, 32.0 lines per check, 1025s, exit 0, 2026-10-11 on the real clock.

**WO-1.77 moved it from 1953 to 1962, and the executed count from 1957 to 1966 — eleven sites added,
two moved out, and one new file.** The eleven are `verify/dialog-kinds.mjs`, registered straight after
`verify/roster-width.mjs`: every `.modal-panel` in index.html's source with exactly one kind; the same
of the live document, with as many panels as the source; every dialog the kind the owner ruled; every
panel its kind's width (or the Grade sheet's 980 override) at 1280 fine; the fallback, every panel
stripped of its classes at 480; eight real doors at 1280 and again on an iPad lying down; the census
on the iPad lying down; the census and the eight doors at 390×844; and every panel added to the
document while the section drove its doors. None is a failure arm, and the section's one guard is a
`skip()`. The two that left are `verify/roster-width.mjs`'s Acceptance 3 — every other dialog at 480,
at 1280 and on the iPad — which went false on purpose and moved into the new file, as its header says.
Four checks in `verify/attendance-history.mjs` changed their number without a new site: the history
dialog is a form now, 640 rather than 480. Full run: `1966 checks · 1966 passed · 0 failed · 0
skipped`, 62,950 lines, 32.0 lines per check, 1032s, exit 0, 2026-10-11 on the real clock. Planted
faults in `TESTING.md` § WO-1.77.

**WO-3.54 moved it from 1962 to 1976, and the executed count from 1966 to 1980 — fourteen sites,
fourteen results, and one new file.** The fourteen are `verify/assignment-list-tidy.mjs`, registered
straight after `verify/dialog-kinds.mjs` and shaped like it — two classes, one student and seven
assignments of its own, planted at its head and taken back out at its foot: the title row ending in
← All classes in the Scores row's own markup; + New last in the body's first row, right-aligned; no
Edit button and every name a button carrying `data-assignment-edit`; a real tap on a name opening the
editor; the two icon buttons and their labels and hooks; both at 44px square under a coarse pointer;
the three empty-category headings, word for word; the weighted and points-class *Not in a category*
headings; no bar left; and the hint in both grading modes. None is a failure arm, and the section's
one guard is a `skip()`. It also prints a `MEASURE |` line — the page's sideways scroll at 390×844 —
for WO-3.59, asserting nothing. Three existing sections moved to the new headings without a new site:
`verify/assignments.mjs` (the empty-category sentences and *4 controls per row*),
`verify/points-grade.mjs` (WO-3.34's and WO-3.36's notice reads, now the heading's hidden sentence and
its painted cell) and `verify/category-removal.mjs` (the re-filed work's notice). Full run:
`1980 checks · 1980 passed · 0 failed · 0 skipped`, 63,328 lines, 32.0 lines per check, 1023s, exit 0,
2026-10-11 on the real clock. Planted faults in `TESTING.md` § WO-3.54.

**WO-3.59 moved it from 1976 to 1978, and the executed count from 1980 to 1982 — two sites, two
results, no new file.** Both are at the foot of `verify/horizontal-overflow.mjs`, in a block that plants
one class, two students and four assignments of its own and takes them back out with the open-class
preference: the assignment list at 390×844 under a coarse pointer does not scroll the page sideways,
and still does not with a button carrying an `.sr-only` name planted in the Actions heading. Neither is
a failure arm, and the block's one guard is a `skip()`. It also prints two `MEASURE |` lines — the
cause with the fix taken off in the page, and the same class's Attendance and Scores at phone width —
asserting nothing. Full run: `1982 checks · 1982 passed · 0 failed · 0 skipped`, 63,562 lines, 32.1
lines per check, 1042s, exit 0, 2026-10-11 on the real clock. The planted fault is in `TESTING.md`
§ WO-3.59.

**WO-3.55 moved it from 1978 to 1996, and the executed count from 1982 to 2008 — eighteen sites,
twenty-six results, and one new file.** The new file is `verify/assignment-sort.mjs`, registered
straight after `verify/assignment-list-tidy.mjs` and shaped like it — two classes, three students and
eleven assignments of its own, planted at its head and taken back out at its foot. Sixteen of its
eighteen sites run once; the other two sit in a loop over the five sortable columns and run five
times each: each column's three taps and `aria-sort`, and each column's resting arrows and ↺ Your
order. The rest: the starting state, the hint, the write-nothing line (stored record and `rev` after
`flush()`, the open document and its array order, after twenty taps), no `planbook_` key written,
the Scores grid's column order, natural names, blank dates last, ties, a held column under Entered,
the three resets, the coarse floor with the table drawn, the arrows still moving a row, and the order
held while the editor is open in two cases. None is a failure arm, and the section's one guard is a
`skip()`. `verify/horizontal-overflow.mjs`'s WO-3.59 block swapped its planted stand-in for a real
sort tap — one site out, one in. Full run: `2008 checks · 2008 passed · 0 failed · 0 skipped`, 64,109
lines, 31.9 lines per check, 1067s, exit 0, 2026-10-11 on the real clock. The two planted faults are
in `TESTING.md` § WO-3.55.

**WO-3.57 moved it from 1996 to 2000, and the executed count from 2008 to 2012 — four sites, four
results, no new file.** All four are literal call sites in `verify/copy-class.mjs`, straight after
WO-3.56's nameless-warning checks and on the same fixture: the calendar door from another term (the
list moves, `planbook_openTermIds` stores it, the indigo note), from the same term (no note, the stored
term unchanged), the Traps case (a row filed in Q1 and due in Q2 takes the list to Q1), and a blank
close from each door. None is in a loop and none is a failure arm. Full run: `2012 checks · 2012
passed · 0 failed · 0 skipped`, 64,252 lines, 31.9 lines per check, 1081s, exit 0, 2026-10-11 on the
real clock. The planted faults are in `TESTING.md` § WO-3.57.

**WO-3.60 moved it from 2000 to 2012, and the executed count from 2012 to 2023 — twelve sites,
eleven results, one new file.** All twelve are in `verify/score-sort.mjs`, straight after
`verify/class-tab-keeps-screen.mjs` in `BROWSER_SECTIONS`. One is the fixture guard's failure arm, a
`check(…, false, …)` that runs only when the three planted classes did not install, which is why the
results move by eleven. The other eleven run once each: the top row, the tools group and its two
wordless doors, the flag bar over the grid (with the key strip and the note panel), the sort toggle's
two readings, ↵ and ↓ under either sort, the grade sheet under either sort, the reset on a class
switch with no `planbook_` key written, the empty state, the search row at 1180px and at 820px under a
coarse pointer, and the three tools' 44px. `verify/score-grid.mjs` changed six selectors from
`#scoresActions` to `#scoresTop` and no site. Full run: `2023 checks · 2023 passed · 0 failed · 0 skipped`, 64,621
lines, 31.9 lines per check, 1078s, exit 0, 2026-10-11 on the real clock. The planted fault is in
`TESTING.md` § WO-3.60.

**WO-3.61 moved it from 2012 to 2021, and the executed count from 2023 to 2033 — nine sites, ten
results, no new file.** Eight are literal call sites in a new block in `verify/score-notes.mjs`, on its
noted fixture straight after the WO-3.32 Clear check: the flag bar's words and the first hint
paragraph, `?` in a cell, `?` on the sort toggle, Ctrl+C and Ctrl+N measured, C/c against Clear, N/n
against Note, the Escape-and-Enter finding held against the dialog's N row, and N under presentation
mode. One is in `verify/score-grid.mjs`, whose WO-3.24 strip block became the dialog block — four
sites kept (opens through ⌨, fits at 1024, coarse at 390, fits at 390) and one added (Escape hands
back to ⌨). The tenth result is a loop iteration, not a site: `verify/keys-legend-guards.mjs`'s
`ARMS` gained a case for the score read's new `<dl>` arm, so the arms-against-cases count reads
twenty and twenty. `verify/score-sort.mjs` and `verify/dialog-kinds.mjs` changed in place and no
site. None is a failure arm. Full run: `2033 checks · 2033 passed · 0 failed · 0 skipped`, 64,908
lines, 31.9 lines per check, 1083s, exit 0, 2026-10-12 on the real clock. The planted faults are in
`TESTING.md` § WO-3.61.

**WO-3.62 moved it from 2021 to 2032, and the executed count from 2033 to 2044 — eleven sites,
eleven results, no new file.** Nine are in `verify/score-grid.mjs`'s WO-3.5 block: the column name
tapped open (fine) and again under the coarse pointer, the head's four lines in order on each pointer,
the wrap on each pointer, the stuck head's measured height against its top padding on each pointer,
and the name buttons' 44px. One is in `verify/past-due.mjs` (the overdue tint inside the meta line)
and one in `verify/held-readers.mjs` (the hold line under the chip on every column). The three
frozen-width declaration checks were rewritten in place for one set of numbers on both pointers —
they had asserted the coarse block DIFFERED — and the coarse pin check now asserts the same measured
width rather than a narrower one; none of those moved a site. None is a failure arm. Full run:
`2044 checks · 2044 passed · 0 failed · 0 skipped`, 65,118 lines, 31.9 lines per check, 1077s, exit
0, 2026-10-12 on the real clock. The planted faults are in `TESTING.md` § WO-3.62.

**WO-3.63 moved it from 2032 to 2035, and the executed count from 2044 to 2047 — three sites, three
results, no new file.** Two are in `verify/assignments.mjs`'s WO-3.50 block, beside its term-note
checks: the note alone above the editor's buttons (on a close that stops and on an undated class's
open), and the note and the refusal together, in that order. One is in `verify/copy-class.mjs`'s
WO-3.56 block, beside its refusal check: the refusal alone above the buttons, from Done and from
*Copy into other classes…*. All three read one exported reader, `READ_EDITOR_MESSAGES` in
`verify/assignments.mjs`, which measures from `getBoundingClientRect()`. None is a failure arm. Full
run: `2047 checks · 2047 passed · 0 failed · 0 skipped`, 65,281 lines, 31.9 lines per check, 1108s,
exit 0, 2026-10-12 on the real clock.

**WO-3.64 moved it from 2035 to 2037, and the executed count from 2047 to 2049 — two sites, two
results, no new file.** One is in `verify/assignments.mjs`'s WO-3.50 block, beside the check that
opens the move confirm: its note above the buttons, read from `getBoundingClientRect()` in the
WO-3.63 shape, with the three margins the Trap names. One is in `verify/categories-weights.mjs`,
beside the *a wrong total blocks nothing* check: `#categoryError` between `#categoryTotal` and the
Add row, read from the markup because the line is hidden and has no box. None is a failure arm. Full
run: `2049 checks · 2049 passed · 0 failed · 0 skipped`, 65,336 lines, 31.9 lines per check, 1099s,
exit 0, 2026-10-12 on the real clock.

**WO-3.65 moved it from 2037 to 2045, and the executed count from 2049 to 2057 — eight sites, eight
results, no new file.** Seven are in `verify/grade-sheet.mjs`, between acceptance line 4's two-mode
pass and the coarse pass: the Grade sheet opened seven times through the seam — balanced, weights at
95, 95 with nothing assigned, nothing assigned, an empty roster, no class open, and balanced again —
each read off the boxes in the WO-3.63 shape (the host's place, what is in it, the lowest message's
bottom against Print's and Download CSV's tops, and what is left in `#gradesRecordBody`). The order is
chosen so that each open would inherit a stale message from the one before if the host were not
emptied. One is in `verify/print-sheets.mjs`, before the belt: the banner on paper at 95 — first
thing the dialog draws, under `#printHeader`, in the print block's dress — and the empty host with no
box at 100. **Its first run went red on two harness errors, not app ones, both worth knowing:** an
expected sentence copied short of its last clause, and **`innerText` applies `text-transform`**, so
the sheet's label reads `GRADES BY STUDENT` on paper and a mixed-case `indexOf` finds nothing. Full
run: `2057 checks · 2057 passed · 0 failed · 0 skipped`, 65,595 lines, 31.9 lines per check, 1088s,
exit 0, 2026-10-12 on the real clock.

**WO-3.66 moved it from 2045 to 2049, and the executed count from 2057 to 2061 — four sites, four
results, no new file.** All four are in `verify/copy-class.mjs`, after WO-3.57's door checks: the
Scores screen's `+ New assignment` closed blank, read off `#scoresMoved`'s DOM and computed colours
and its place (after `#scoresPastDue`, before and outside `#scoresTop`, in the markup and in the drawn
boxes); the editor reopened from the grid's column head and the note gone from both hosts, then
another term and another class bare; a create from the other term, indigo and then amber ahead of
it; and a class with no roster, `#scoresTop` hidden with the note still drawn. The create-term case
reads the clock through `nodeToday` and says so in its name when no fixture term holds today. None is
a failure arm. **Its first run went red on the precache check, an app error the harness caught:** a
comment added inside `sw.js`'s `SHELL` array carried an apostrophe (*list's*), and
`verify/precache.mjs` reads that array's quoted strings, so every entry after it read as missing.
Full run: `2061 checks · 2061 passed · 0 failed · 0 skipped`, 65,797 lines, 31.9 lines per check,
1101s, exit 0, 2026-10-12 on the real clock.

**WO-3.68 moved it from 2049 to 2069, and the executed count from 2061 to 2080 — twenty sites,
nineteen results, one new file.** All twenty are `verify/excused-kept.mjs`, run directly after
`verify/past-due.mjs`. Three sites do not map one to one: the engine check sits in a two-mode loop
(one site, two results), and two are failure arms that a green run never reaches — the fixture
guard at the head, and the coarse-pointer `if (!coarse)` arm beside the measurement it stands in
for. So twenty sites give twenty-one, minus two, nineteen results. WO-3.67 added no site (it widened
one check), which is why this entry follows WO-3.66's figures directly. Full run:
`2080 checks · 2080 passed · 0 failed · 0 skipped`, 66,396 lines, 31.9 lines per check, 1148s,
exit 0, 2026-10-22 on the real clock.

**WO-3.69 moved it from 2069 to 2089, and the executed count from 2080 to 2101 — twenty sites,
twenty-one results, one new file.** All twenty are `verify/drop-lowest.mjs`, run directly after
`verify/excused-kept.mjs`. Three sites do not map one to one: the engine check sits in a two-mode,
two-drop loop (one site, four results), and two are failure arms a green run never reaches — the
fixture guard at the head, and the coarse-pointer `if (!coarse)` arm. So twenty sites give
twenty-three, minus two, twenty-one results. `verify/categories-weights.mjs` gained no site: its
*every field still live* check now counts nine fields on three rows rather than six, because each
category row has a *Drop lowest* field. Full run: `2101 checks · 2101 passed · 0 failed · 0 skipped`,
66,998 lines, 31.9 lines per check, 1161s, exit 0, 2026-10-22 on the real clock.

**WO-3.72 moved it from 2089 to 2106, and the executed count from 2101 to 2117 — seventeen sites,
sixteen results, one new file.** All seventeen are `verify/term-record.mjs`, run directly after
`verify/held-readers.mjs`. One site does not map one to one: the fixture guard at the head is a
failure arm a green run never reaches. None sits in a loop. **Its mutation run went red once on the
harness rather than the app**, worth knowing for the next structural check: the planted copy of
`src/term-record.js` was written back with Windows line endings, and the check that cuts the writer
out at `\n}\n` found none — it normalises `\r\n` first now. Full run: `2117 checks · 2117 passed ·
0 failed · 0 skipped`, 67,485 lines, 31.9 lines per check, 1142s, exit 0, 2026-10-23 on the real
clock.

**WO-3.73 moved it from 2106 to 2118, and the executed count from 2117 to 2128 — twelve sites,
eleven results, one new file.** All twelve are `verify/term-record-bar.mjs`, run directly after
`verify/term-record.mjs`. One site does not map one to one: the fixture guard at the head is a
failure arm a green run never reaches. None sits in a loop. `verify/term-record.mjs` gained no site:
its one-writer check now expects three more exported readers. The twelfth site came in the work
order's first correction round — an uncategorized column holding only a missing mark — and the
full run after it read `2128 checks · 2128 passed · 0 failed · 0 skipped`, 68,399 lines, 32.1 lines
per check, 1183s, exit 0, 2026-10-27 on the real clock.

**WO-3.77 moved it from 2118 to 2125, and the executed count from 2128 to 2135 — seven sites,
seven results, no new file.** All seven are at the foot of `verify/term-record-bar.mjs`, inside its
existing `try`, before the fixture comes back out: four bar orders, the two recordings that take a
line and then the bar away, presentation mode over two lines, and one check reading the bar's code
in `src/term-record-view.js`. None sits in a loop and none is a failure arm. `verify/term-record.mjs`
gained no site: its one-writer check expects `termsNeedingRecord` where `termNeedingRecord` stood.
**The structural check first counted as six, not seven, and the reason generalises:** it held the
string `'/* ── the dialog'` as an anchor, the sweep's comment-line reader took that `/*` inside a
string for the start of a block comment, and the next `check(` line was read as prose. The anchor is
`'export function termRecordModel('` now. A `/*` in a harness string costs a site from this count
without a word — though the run still executed it, which is why the executed count moved by seven
both times. Full run: `2135 checks · 2135 passed · 0 failed · 0 skipped`, 68,670 lines, 32.2 lines
per check, 1163s, exit 0, 2026-10-29 on the real clock.

**WO-3.78 moved it from 2125 to 2127, and the executed count from 2135 to 2137 — two sites, two
results, no new file.** Both are at the foot of `verify/term-record-bar.mjs`, after WO-3.77's, inside
the same `try`: three ended quarters whose list, label and end-date orders agree, then the same three
planted over the store so that all three orders disagree. Neither sits in a loop and neither is a
failure arm. Full run: `2137 checks · 2137 passed · 0 failed · 0 skipped`, 68,747 lines, 32.2 lines
per check, 1184s, exit 0, 2026-10-30 on the real clock.

**WO-3.74 moved it from 2127 to 2138, and the executed count from 2137 to 2147 — eleven sites, ten
results, one new file.** `verify/term-record-notice.mjs`, registered directly after
`verify/term-record-bar.mjs`: eight checks on the notice and the home bar, one structural check over
`src/glance.js`, `src/home.js` and the foot of `src/term-record-view.js`, and the fixture's removal. The
eleventh site is the fixture-guard arm, which a run that plants cleanly never reaches — hence ten
executed. None sits in a loop. `verify/term-record.mjs` gained no site: its one-writer check's export
list names `newestNeedOf` now. Full run: `2147 checks · 2147 passed · 0 failed · 0 skipped`, 69,238
lines, 32.2 lines per check, 1215s, exit 0, 2026-10-31 on the real clock.

**WO-3.75 moved it from 2138 to 2149, and the executed count from 2147 to 2157 — eleven sites, ten
results, one new file.** `verify/term-record-cause.mjs`, registered directly after
`verify/term-record-notice.mjs`: nine checks on the changed form's *What changed* box — the three
Acceptance lines, the four traps the brief named (instants across the end of daylight saving, a write
straddling the recording, a cell back where it began, a held column), the refusal under a projector and
the first form after a re-recording — and the fixture's removal. The eleventh site is the fixture-guard
arm, which a run that plants cleanly never reaches — hence ten executed. None sits in a loop.
`verify/term-record.mjs` gained no site: its one-writer check's export list names `whatChanged` now.
Full run: `2157 checks · 2157 passed · 0 failed · 0 skipped`, 69,597 lines, 32.3 lines per check,
1203s, exit 0, 2026-10-31 on the real clock.

**WO-3.79 moved it from 2149 to 2156, and the executed count from 2157 to 2163 — seven sites, six
results, no new file.** Six are at the foot of `verify/term-record-cause.mjs`, in a second fixture
class planted after WO-3.75's is gone: the deleted-assignment setting line, the typo fixed a minute
after recording (*4 → 9*), the honest limit beside it, `newestRecord()` and the seal across the end
of daylight saving, the fixture's removal, and a fixture-guard arm that a run planting cleanly never
reaches — hence six executed there. The seventh is in `verify/score-history.mjs`, before its fixture
comes out: a 9 typed at the grid over a 4 a minute old, after a recording, keeps the 4 — the proof
that `src/scores.js` hands `reviseCell()` the recordings. None sits in a loop. Full run: `2163 checks
· 2163 passed · 0 failed · 0 skipped`, 69,832 lines, 32.3 lines per check, 1219s, exit 0, 2026-10-31
on the real clock.

**WO-3.79's correction round moved it from 2156 to 2159, and the executed count from 2163 to 2166 —
three sites, three results, no new file.** One is in `verify/score-history.mjs`, beside the grid
check above: a recording of another term, and one of another class, typed against through the same
writer, seal nothing. Two are in `verify/term-record-cause.mjs`, in a third fixture class: the
past-due sweep's own writer, `acceptPastDue()`, sealed by a recording a minute before it, and that
fixture's removal. The round also re-pinned two existing sites rather than adding any — Dunn375 to
*5 → 8* as the earlier-build limit, and Hale379 to *4 → 9* — because the owner ruled that the reader
trusts the trail across a recording. None sits in a loop. Full run: `2166 checks · 2166 passed · 0
failed · 0 skipped`, 70,019 lines, 32.3 lines per check, 1220s, exit 0, 2026-10-31 on the real clock.

**WO-3.70 moved it from 2159 to 2171, and the executed count from 2166 to 2176 — twelve sites, ten
results, one new file.** `verify/excused-report.mjs`, registered directly after `verify/drop-lowest.mjs`:
the student report's excused rows on screen and in the CSV, the engine reader's rows, the grade and
to-move card unchanged, a held column's excused cell listed once as held work, a no-excused student's
report text and CSV byte-identical to a golden captured from the build before the change, presentation
mode, the card opened by the real path, and the fixture's removal. The two sites a green run never
reaches are the fixture-guard arm and the capture branch, which fires only while its `GOLDEN` is
`null` — the branch the golden was taken with, kept so the capture can be re-taken. None sits in a
loop. Three existing checks that asserted the report listed no excused piece were re-pinned rather
than added: `verify/grade-detail.mjs`'s missing-list read skips the excused card's rows, its WO-3.35
pinned weighted files gained the excused rows and nothing else, and `verify/excused-kept.mjs`'s
student-CSV check now says the two files differ by Cy's one State cell. Full run: `2176 checks · 2176
passed · 0 failed · 0 skipped`, 70,393 lines, 32.3 lines per check, 1212s, exit 0, 2026-11-01 on the
real clock.

**WO-1.89 moved neither number — no site, no result, no new file.** `verify/cooldown-quiet.mjs` stopped
sleeping between its fixture's reload and its first card click, which threw `nothing to click` on two
of three runs of one tree in WO-3.70's verdict: its two reloads now wait until the marked old document
is gone and the new one has booted, and every card click waits for the card's box in `#homeGrid`.
Both waits throw at their deadline, so a missing card still ends the section loudly. Three
consecutive full runs on one tree: `2176 checks · 2176 passed · 0 failed · 0 skipped`, 70,459 lines,
32.4 lines per check, 1201s, 1223s and 1227s, exit 0 each, 2026-11-01 on the real clock.

**WO-3.76 moved it from 2171 to 2178, and the executed count from 2176 to 2182 — seven sites, six
results, one new file.** `verify/uncategorized-to-grade.mjs`, registered directly after
`verify/ungraded-count.mjs`: a weighted and a points class, each with one empty uncategorized
assignment, read off the card's *N to grade*, `queueRows()` and its panel, the Record dialog's
`emptyBoxes()` and `heldColumns()`, and one student's projections — the card and queue taking the
uncategorized work in, the panel naming it *no category*, the three agreeing, no projection moving, a
held uncategorized column open nowhere until committed — and the fixture's removal. The seventh site is
the fixture-guard arm, which a run that plants cleanly never reaches — hence six executed. None sits in
a loop. Full run: `2182 checks · 2182 passed · 0 failed · 0 skipped`, 70,702 lines, 32.4 lines per
check, 1203s, exit 0, 2026-11-01 on the real clock.

**WO-3.80 moved it from 2178 to 2185, and the executed count from 2182 to 2188 — seven sites, six
results, no new file.** A second block, `heldLoose()`, at the foot of `verify/uncategorized-to-grade.mjs`
and called from its `run()`: a weighted and a points class, each with a categorized and an
uncategorized column held through `holdColumn()` and committed through `commitColumn()`, read off
student detail's held card, hero and CSV, the engine's five work readers, the card, `queueRows()` and
its panel, and two students' projections — the held uncategorized column listed on the card and in
the file in both modes, no cell answered by a held and a live reader at once, the card and queue
showing it held with *N to grade* unmoved by the hold, no projection moving, the commit moving it
back as the categorized column moves, and the fixture's removal. The seventh site is the
fixture-guard arm. WO-3.76's own block kept its six sites and turned its held-column assertions
around (`wo376-ph` is a held queue row; P's card reads 3 either side of the commit). Full run:
`2188 checks · 2188 passed · 0 failed · 0 skipped`, 71,069 lines, 32.5 lines per check, 1221s, exit
0, 2026-11-01 on the real clock.

**WO-3.81 moved it from 2185 to 2191, and the executed count from 2188 to 2193 — six sites, five
results, no new file.** A third block, `missingLoose()`, at the foot of
`verify/uncategorized-to-grade.mjs` and called from its `run()`: a weighted and a points class, each
with one categorized and two uncategorized `missing` marks for one student, read off student detail's
*Missing work* card, hero and CSV, `{{missing.list}}` / `{{missing.count}}`, the `missing-count` rule
and two students' projections — listed under *no category* in both modes, counted by the field and
the rule in both, never said to cost points in the weighted class, no projection moving, and the
fixture's removal (four results; the fifth site is the fixture-guard arm). The sixth site, and fifth
result, is in `heldLoose()`: WO-3.80's verifier gap of a student with a categorized and an
uncategorized held blank, whose held card lists the categorized row first. `heldLoose()` also gained
that student in its fixture and now compares the queue in draw order, with no new site. Full run:
`2193 checks · 2193 passed · 0 failed · 0 skipped`, 71,349 lines, 32.5 lines per check, 1222s, exit
0, 2026-11-01 on the real clock.

**WO-2.62 moved it from 2191 to 2199, and the executed count from 2193 to 2205 — eight sites, twelve
results, one new file.** `verify/report-alignment.mjs`, registered directly after `verify/print-sheets.mjs`:
one class on two terms, the record's *By student* summary, the student page's term table and day by
day, the hall-pass dialog's per-student counts and both trip tables, and the grade sheet, each read
for the computed `text-align` of every head against every cell under it and against what the column
is for, on screen and under each of the three print attributes; a CSSOM check that no rule aligns one
half of a grade-sheet column without the other or aligns a column class under a table part; the dash
and its accessible name, read from the accessibility tree, on the record and the term table; and the
fixture's removal. The per-table check is one site in a six-pass loop — hence six results from it —
and the eighth site is the fixture-guard arm, which a run that plants cleanly never reaches.
`verify/excused-report.mjs`'s golden text had its two term-table percentage cells edited to `—`, with
no new site. Full run: `2205 checks · 2205 passed · 0 failed · 0 skipped`, 71,830 lines, 32.6 lines
per check, 1233s, exit 0, 2026-11-01 on the real clock.

**WO-1.90 moved neither number. It added no check site, no result and no file.** `verify/front-door.mjs`
stopped sleeping after its navigations. Before, it slept 250ms before a wipe and 400ms before each
`settle()`. Now every navigation marks the document it leaves, and `settle()` reads nothing off a
marked page. A failed boot answers `failed` at once instead of reading `timeout` 12s later. The
installed cold-launch check's detail now says how far the page got: the trail, `readyState`, whether
the modules ran, whether a document is open, and the boot error. That check timed out once in
WO-1.89's verdict, and the cause was not reproduced in 315 scripted launches (`TESTING.md`
§ WO-1.90). `settle()`'s 12000ms budget is unchanged. Three
consecutive full runs on one tree: `2205 checks · 2205 passed · 0 failed · 0 skipped`, 71,874 lines,
32.6 lines per check, 1229s, 1233s and 1228s, exit 0 each, 2026-11-01 on the real clock.

**WO-1.91 moved neither number. It added no check site, no result and no file.** The harness's own
`load()` stopped sleeping 800ms after `Page.navigate` and stopped throwing away `waitForBoot()`'s
`false`. It marks the document it leaves and polls one reading until the mark is gone and the loading
screen is down, and it throws at a 10s deadline, or at once on a failed boot, naming every state it
passed through, the URL, `readyState`, whether the modules ran, and any uncaught exception or
error-level browser log entry the page reported since the navigation (the run now sends `Log.enable`
for that, and keeps both kinds in `pageErrors`, read by `load()` alone). The thrown-away `false` is what
`verify/sync-button.mjs`'s six recorded `reading 'driveSync'` throws needed; reading the page being
left was not reproduced in any shape (`TESTING.md` § WO-1.91). `waitForBoot()` and the two local waits
WO-1.89 and WO-1.90 added are unchanged. The three full runs are quoted in `TESTING.md` § WO-1.91
rather than here, so that this file was not written to while they ran.

**WO-1.93 moved neither number. It added no check site, no result and no file.** The 101 section
reloads that called `waitForBoot()` and threw its `false` away now call `mustBoot()`, a new helper on
`h`: one line per site changed and every reload and sleep left as it was. It waits through
`waitForBoot()` with the same 8s budget, returns nothing, and on `false` throws at the reload. The
message names the state the page reached, whether the modules ran, `readyState`, any boot error, and
the page's own errors since that document's navigation, in the words `load()` uses: the two now share
one reading (`BOOT_READING`) and one error tail (`saidSince()`), and `pageErrors` is read by that
alone. `verify/first-run.mjs`'s `goFresh()` does the same for the ten callers that discarded its
answer, and keeps it for the one that asserts it. `verify/cooldown-quiet.mjs`'s `reload45()` now
reloads through `h.load()` after its own flush and fixture check, so its failure says what `load()`'s
says. The 19 sites that read `waitForBoot()`'s answer were not touched. None of them expects `false`:
the sections that prove a failed boot poll `#loadingError` themselves. The survey, the probe and the
three full runs are in `TESTING.md` § WO-1.93.

**WO-1.92 moved neither number. It added no check site, no result and no file.** `load()`'s throw and
`mustBoot()`'s throw now end with what the failed document was actually handed, module by module:
`whatItReceived()` reads the page's Resource Timing for every `src/*.js` (status, size, whether the
worker answered it and out of what) and compares it with the module list this run's first load
received (`moduleBaseline`, read once after that load), then names the worker's controller, its
registration and the shell caches. It exists for the one failed-graph shape `saidSince()` cannot
name: a request that got no response reports no exception and no log entry, and it still gets a
Resource Timing entry with status 0 and no bytes. On a run where every page boots it costs that one
baseline reading and nothing else, and it changes neither when a throw happens nor the 8s and 10s budgets. The occurrences, the probe
and the full runs are in `TESTING.md` § WO-1.92.

**WO-3.71 moved it from 2199 to 2201, and the executed count from 2205 to 2207 — two sites, two
results, no new file.** `verify/copy-class.mjs`, beside WO-3.34's `gradingMode` check: the copied
*Quizzes* keeps its `dropLowest: 2`, and *Tests* (no key), *Homework* (`1.5`) and *Classwork* (`'2'`)
copy with no key, every copied category holding exactly `id`, `name` and `weight` besides it. The
WO-1.22 fixture's source categories gained those three values, with no other site changed. Full run:
`2207 checks · 2206 passed · 0 failed · 1 skipped`, 72,099 lines, 32.7 lines per check, 1207s, exit
0, 2026-11-03 on the real clock — the skip is the Connect check waiting on accounts.google.com.

**WO-2.63 moved it from 2201 to 2202, and the executed count from 2207 to 2208 — one site, one
result, no new file.** `verify/report-alignment.mjs`, after the record's *By student* reading: the
same fixture's *Day by day* tab, read under the same four conditions, every `th.attendance-report-day`
and `td.attendance-report-cell` held to `center` and the *Student* head and every row head to `left`
— absolute values, not head against cell, because both falling left together is the defect — with
the count read (three date heads, six cells, two row heads) asserted so an empty grid cannot pass.
Full run: `2208 checks · 2208 passed · 0 failed · 0 skipped`, 72,166 lines, 32.7 lines per check,
1194s, exit 0, 2026-11-03 on the real clock.

**WO-2.64 moved it from 2202 to 2203, and the executed count from 2208 to 2209 — one site, one
result, no new file.** `verify/attendance-passes.mjs`, straight after the WO-2.29 tone check: a note
with no `type` and no `attack` handed to `playToneSequence()` (exported for this and nothing else) on
the context the harness caught at construction, read through two instance-level wrappers on the node
factories, plays as a `square` with a 0.015 s attack — and a typed note beside it plays as a
`triangle` at 0.01, so a build that ignores the keys cannot pass. The four existing tone assertions
moved to the low pulse's figures and add no site.

**WO-2.65 moved it from 2203 to 2204** (one site: all fourteen notes of both tones against WO-2.64's
table — its record is `TESTING.md` § WO-2.65; this line was not written at the time and is added
here so the series has no gap). **WO-2.57 moved it from 2204 to 2205 — one site, one result, no new
file.** `verify/attendance-passes.mjs`, at the head of the WO-2.29 sound block: the old *"a browser
that has never touched the speaker is SILENT"* became *"… PLAYS"* — no stored key, `soundsOn()`
true, the switch painted on at boot, and a level-1 alert recorded `played` with the low pulse's six
oscillators — and the new site beside it writes the raw string `'false'` into localStorage and asserts
the same call records `silenced`. Neither touches `#soundsSwitch`. The fixture's one-tap "turn it on"
became `setPref('alertSoundOn', true)`, because under an on default the tap turns it off. Full run,
2026-11-24 on the real clock, Edge 158: `2211 checks · 2210 passed · 1 failed · 0 skipped`, exit 1 —
the one failure is WO-3.54's right-alignment check reading `justify-content` as `flow-end` where
`src/assignments.css` writes `flex-end`, with the button's right edge measured on the row's edge
(`gapRight: 0`); nothing WO-2.57 touched, and the last green run (2026-11-06) predates the Edge
update of 2026-11-21. Recorded in `TESTING.md` § WO-2.57 and not repaired there. **WO-3.82 repaired
it** (`c2da31a`), and the verifier's run of 2026-11-26 over WO-2.57's tree finished `2211 checks ·
2211 passed · 0 failed`, exit 0 — 2205 call sites, 2211 executed.

**WO-3.83 moved it from 2205 to 2216, and the executed count from 2211 to 2221 — eleven sites, ten
results, no new file.** Ten sites are in `verify/drop-lowest.mjs`, in a block after WO-3.69's
points-mode check and in the coarse-pointer section: Q1 at 1 and Q2 at 2 graded per term, the legacy
number across both terms, both keys and malformed keys, a legacy backup restored through the real
confirm, the fields' short names and accessible names, the conversion in one save, blank and 0 deleting
keys and the map, the refusal of 1.5 and -1, and a four-quarter line measured at 1024 landscape and 768
portrait — that last an `if (!coarse)` / `else` pair, so two sites and one result. The eleventh is in
`verify/copy-class.mjs`, beside WO-3.71's checks: a per-term map copied quarter for quarter under the
copy's term ids. Three existing sites changed without moving the count: WO-3.69's editor check reads
the map its field now writes, WO-3.71's key check allows `dropLowestByTerm`, and
`verify/categories-weights.mjs`'s *a wrong total blocks nothing* works its field count out from the
class's terms instead of the literal 9. Full run: `2221 checks · 2221 passed · 0 failed · 0 skipped`,
72,627 lines, 32.7 lines per check, 1215s, exit 0, 2026-11-26 on the real clock.

Its allowlist is written down at the check: the definition of `check()` in the entry file is not a
call, the `else check(` sites in the harness — grep them, there are exactly two, both in
`verify/touch-targets.mjs`'s About-modal block, where a `skip()` stands in when the modal never
opened — are why the pattern is not line-anchored, and comment lines are excluded because the
harness quotes call names in its prose constantly. *(It read "the one `else check(` … there is
exactly one" until WO-8.14 added the second beside the first, in the same `if (!mm.length)` shape
and for the same reason. A count in prose that invites a grep is a count that has to be re-taken
when the thing it counts moves.)* WO-3.12 moved it from 592 to 596, four literal
call sites (case 8's third
direction and cases 13-15) added to the grade-engine block, none inside a loop; WO-2.24 moved it from
596 to 599, three literal call sites in three different sections, likewise none inside a loop; WO-3.7
moved it from 599 to 627, twenty-eight in one new section at the foot of the file, of which one is a
fixture-guard failure arm and one sits inside a two-pass loop, and then to 629 on its correction
round — two more in the same section, both about the page box (see the WO-3.7 block below); WO-1.15
moved it from 629 to 637, eight literal call sites inside the existing `backup & restore` section,
none of them in a loop and none of them a failure arm — its own two-pass presentation-mode loop is in
Node, around one call site that fires once; WO-3.9 moved it from 637 to 659, twenty-two in one new
section at the foot of the file, of which one is a fixture-guard failure arm that never fires on a
green run and one sits inside a two-pass presentation-mode loop that fires twice — so the section
contributes twenty-two executed results to the 636 the tree already ran, and the run prints 658; then
WO-3.9's print-gate fix moved it from 659 to 662, a net three in that same section — one call site
deleted and four added, all literal and none in a loop — and the run prints 661. **The deleted one is
the reason this entry is worth reading.** It asserted that the print gate was off again 700ms after
the tap, it passed on every run, and the surface was broken anyway: it was measuring the release
timer rather than what the browser prints, and the timer was the bug. Two of the four that replaced
it fail on the build that shipped. Then 662 to 663 on the re-test: **a counter the section had
collected since it was written and never asserted**, promoted to a check the day the owner reported
Chrome still showing "blocked from automatically printing" after the fix. One tap calls
`window.print()` once, so the throttle is the browser's policy and not a delegated handler firing
twice — which is the difference between a bug and a browser, and there was no reading that told them
apart until this one. **WO-2.25 moved it from 663 to 675**: thirteen added and one deleted, all
literal and none in a loop — six in the attendance section, which had never driven `printRecord()` at
all; six in the detail section; and one in the grade sheet's, so that each of the three surfaces
asserts on its own that a print carries its own attribute and neither of the other two. The deleted
one is the detail section's *"the attribute comes back off"*, which is the paragraph above happening
a second time on a second surface — same lifted idiom, same timer, same check green over it. **Its
second correction round moved it from 675 to 676**, and that one site is the first this file has added
inside a loop since WO-2.21: one `check()` over the three gate attributes, three results, which is why
the gap below is negative for the first time. **WO-3.6 moved it from 676 to 695**: nineteen literal
call sites in one new section at the foot of the file, none of them inside a loop, of which **two are
fixture-guard failure arms** that never fire on a green run — one for a build with no `[data-past-due]`
host to paint into, one for a fixture that could not be planted — so the section contributes seventeen
executed results. **WO-3.8 moved it from 695 to 713**: eighteen literal call sites in one new section
at the foot of the file, ahead of the print-gate block, none of them inside a loop, of which **two are
fixture-guard failure arms** that never fire on a green run — one for a build with no
`[data-accommodation-prompt]` host, one for a fixture that could not be planted — so the section
contributes sixteen executed results and the run prints 710. **WO-3.19 moved it from 713 to 717**:
four literal call sites, none in a loop and none a failure arm, added *inside* the existing WO-3.6
section rather than in a new one — the tint's third acceptance line is an identity with the past-due
prompt's own set, and two fixtures could only ever have been compared for agreeing with each other.
Its own reading rides on the same `READ` block, which is why the section's other checks are unchanged
and its executed count goes up by exactly four. **WO-2.9 moved it from 717 to 734**: seventeen call
sites, **sixteen of them a new section** at the foot of the hall-pass block — the elapsed clock, the
two overdue alerts and the pass history — none inside a loop and none a failure arm, plus a
`skip()` beside one of them for the run in which no trip in the log carries a note (a `skip` is not
a `check(` and is not in this count). The seventeenth is **one call site inside the existing
two-orientation loop** in the pass-card sweep, so it prints twice: the section contributes eighteen
executed results and the run prints **732**. That loop is where the elapsed figure had to be measured
rather than in the new section — it arrived into a card row whose single-line property was paid for
with two iPad sittings, and the reading beside it is `scrollWidth` against `clientWidth`, which is the
"Days off" spill asked of the element that grew. **WO-2.26 moved it from 734 to 748**: fourteen call
sites, none inside a loop and none a failure arm, added *inside* that same hall-pass section rather
than in a new one — the join between the pass log and the Student Report screen is only checkable
against a log that already has trips in it, and this section spends forty checks filling one. A block
of its own beside WO-2.6's would have had to plant the fixture it then read back. So the run prints
**746**, and the section's own reader (`reportPasses()`) is a second reader beside `readHistory()`
rather than a change to it: they read two different dialogs, and `detailCard()` beside them reads a
screen rather than either. **The number went 734 → 742 → 748 inside one day, and the middle figure is
the part worth reading.** That was the work order's first cut, aimed at a 🚪 Every trip door on the
attendance history dialog; the owner re-cut the work order the same day against the running build and
the door was deleted, so those eight checks were asserting a control that no longer exists. They were
not re-run — a green harness against the wrong target is not evidence — and the crash they left
behind is why this entry is here at all: the first check clicked the deleted door, `clickSel` threw,
and **the run died before WO-2.3 and everything under it**, with no summary printed. A failing check
is a red line in a report; a `clickSel` on a hook that has gone is the whole rest of the file not
running. The replacement asks for every door with `has()` before it clicks one, and a fixture that
does not land now FAILS one check and SKIPS the rest by name. *(One check outside this section moved
with it and is not in the count: WO-2.6's "every print rule is gated" now sorts rules by WHICH
surface's attribute gates them, because `src/attendance.css` grew a second arm under
`data-detail-print` for the trip table WO-2.26 draws onto the Student Report card. Ungated is still a
failure; the borrowed arm is counted so that losing it goes red rather than reading as a tidier
stylesheet.)* **WO-2.27 moved it from 748 to 750**: two call sites, neither in a loop and neither a
failure arm, and they sit in two different sections because they answer two different work orders'
gaps — one in the hall-pass block, driving the early-return path out of `paintPassBanner()` and
watching the elapsed interval through wrappers on `setInterval`/`clearInterval`, and one inside
WO-3.7's section, asserting that WO-2.26's hall-pass card is on the Student Report screen when that
screen is reached from `#scoresBody [data-student-detail="…"]` rather than only from the door in the
attendance history dialog. So the run prints **748**. *(That work order also planted a third trip in
WO-2.26's fixture, dated sixty days after `term.end`, which adds no call site and changes what four
existing ones assert: until then every trip in the fixture fell on or before the term's end, so
`passesForStudentInTerm()` reduced to its `from` bound alone passed the whole suite. It now fails
seven of them, 741 of 748, in the copy of the tree that proved it — the count is in `TESTING.md`
beside the work order.)* **WO-2.28 moved it from 750 to 754**: four literal call sites inside the
existing WO-2.9 hall-pass block, none in a loop and none a failure arm — the first drives Scores,
the next two assert the missing-banner-node fixture and its document-driven alert, and the fourth
asserts the state and screen restoration. **The run prints 752** — measured on the delivered tree
rather than derived, `752 checks · 752 passed · 0 failed · 0 skipped`, the gap to 754 being the two
allowlisted non-calls rather than anything that failed to fire. **WO-2.29 moved it from 754 to 758**:
four literal call sites in that same WO-2.9 hall-pass block, none in a loop and none a failure arm —
one reading the two tones the escalation walk's own winds asked for, and three around the header mute
(the switch and its preference, a threshold crossed with the sound off, and the same threshold
crossed again with it back on). **The run prints 756**, measured on the delivered tree:
`756 checks · 756 passed · 0 failed · 0 skipped`, 254s. *(That work order also upgraded an existing
clause rather than adding a site — the missing-node fixture guard's bare `!!beforeMissingNodePass`
now asserts the saved record carries no `alerted` key, which is a precondition for the alert check
below it and deliberately not a new claim.)* **Its correction round moved it from 758 to 759**: one
literal call site beside the tone reading in the same block, not in a loop and not a failure arm, and
it is there because the four before it went green through a device failure — it asserts the
*mechanism* the corrected iOS unlock turns on (one AudioContext for the life of the page, born in a
gesture, still open, carrying both tones) rather than the audio path, which reports the same numbers
whether or not a sound leaves the device. **The run prints 757**, measured on the corrected tree:
`757 checks · 757 passed · 0 failed · 0 skipped`, 243s. **WO-3.15 moved it from 759 to 760**: its
first round added one literal behavior check inside the existing WO-3.5 score-grid block and
inadvertently deleted WO-3.14's standalone precision check while folding those assertions into the
case-1 check. The correction restores that pre-existing call site under its original name, including
the `docs/grade-math-cases.md` reference, and removes the folded assertions, so WO-3.15's final
inventory is one added and none deleted. **The run prints 758**, measured on the corrected tree:
`758 checks · 758 passed · 0 failed · 0 skipped`, 252s. **WO-3.16 moved it from 760 to 763**: three
literal call sites, none in a loop and none a failure arm, added at the FOOT of that same WO-3.5
score-grid block — the horizontal pair needs twenty-five rows and ten drawn columns to move across,
and a second fixture would have been this one retyped. They go last in the section on purpose: the
third of them types a correction into a cell in order to press `←` inside it, and every arithmetic
claim above it is made against case 1's row. **The run prints 761**, measured on the delivered tree:
`761 checks · 761 passed · 0 failed · 0 skipped`, 253s. **Its correction round moved it from 763 to
764**: one literal call site in that same block, not in a loop and not a failure arm, pressing the
RIGHT edge — the three checks it joins walked left to the clamp and never right, so *"that is the
last assignment"*, which the work order's Deliverables name by hand, lived only as the `step > 0`
arm of a ternary that no keystroke reached. The correction itself was two visible strings in
`index.html` that described `←` backwards; the check is here because the string the strings got
wrong was one nothing asserted. **The run prints 762**, measured on the corrected tree:
`762 checks · 762 passed · 0 failed · 0 skipped`, 246s. **WO-1.17 moved it from 764 to 769**: five
literal call sites in a new block at the foot of the existing `backup & restore` section, none of them
inside a loop, of which **one is a fixture-guard failure arm** that never fires on a green run — it
reports a fixture that threw rather than letting it end the run, which is the WO-2.26 shape two
paragraphs up. So the block contributes four executed results and **the run prints 766**, measured on
the delivered tree: `766 checks · 766 passed · 0 failed · 0 skipped`, 246s. *(Those four were run
against the unfixed `hasSomethingToLose()` first, on the same tree, and two of them are red there:
`766 checks · 764 passed · 2 failed`. A check that would have passed against the build the work order
replaces is not evidence, and for a defect this well masked — a score cell cannot exist without an
assignment, and the assignment is what the old enumeration saw — it is the only way to tell the two
builds apart.)* **WO-8.10 moved it from 769 to 781**: twelve literal call sites in a new section at
the very foot of the file, none inside a loop and none a failure arm, so the section contributes
twelve executed results and **the run prints 778**, measured on the delivered tree:
`778 checks · 778 passed · 0 failed · 0 skipped`, 20,570 lines, 26.4 lines per check, 254s. The gap
below does not move. **It is the first block in this file that reads a service worker's work**, and
the sentence at the head of this section — *"it drives a page, not an installed app, and it has
never seen a service worker"* — is still true as written: nothing installs an app, inspects a
registration or asserts anything about `fetch` interception. What the block reads is Cache Storage,
which is a window API like `localStorage`, and which the worker happens to be the only writer of.
That it works at all was measured before it was relied on — `http://127.0.0.1:<port>` is a secure
context, so `sw.js` registers, activates and precaches within about a second and a half of a run's
first navigation, and this block runs three minutes later. **Two of the twelve are worth knowing
about.** The second cache is PLANTED by the harness (`caches.open('planbook-shell-v1')`) and cleared
in a `finally` along with two `window.caches` overrides, because a display that has only ever shown
one name has proved nothing about the case it exists for — and a stray cache would make every later
reading of that line report a broken app. And one clause is STATIC, in Node: no file the browser
loads may contain a versioned cache name, `sw.js` excepted. That is WO-8.10's Traps line as a grep,
and it sits here rather than in `wo-sweep.mjs` because it is half of one claim — nothing types the
name, and the thing that reads it moves when Cache Storage moves. *(The
`else check(` the allowlist names is no longer cited by line in either file. The citation went `:10570`,
then `:10773`, and then stopped moving while the call site kept going — `:10838` before WO-2.24,
`:10941` after, and thousands of lines past that by the time WO-2.39 looked. The number was
illustration rather than something either tool resolves, and it
sat in two files that had to be corrected in step or read as disagreeing — so both name the text now,
and there are two `else check(` sites in the harness for a grep to find. Noted here so the next reader
who misses the number does not think the allowlist has stopped applying.)* **WO-3.20 moved it from 781
to 783**:
two literal call sites in a new static block beside the precache one near the head of the file,
neither inside a loop and neither a failure arm, so the block contributes two executed results and
**the run prints 780**, measured on the delivered tree: `780 checks · 780 passed · 0 failed · 0
skipped`, 20,624 lines, 26.4 lines per check, 247s. Both read source rather than a page, for the
reason that work order exists: five functions in `src/` were called `shortDate` and returned three
different formats, and **no run of this harness could tell**, because every one of them returns a
correct date. So what is asserted is the NAME — one definition, in `src/date-text.js`, and no module
binding that name to anything else — plus the leaf rule that keeps a shared formatter out of an
import cycle. The alias case (`import { numericDate as shortDate }`) is caught by the binding rather
than by the format, since the format is the part a check cannot judge. **WO-2.30 moved it from 783 to
788**: five literal call sites inside the existing WO-2.9 hall-pass block, none in a loop and none a
failure arm, so the block contributes five executed results and **the run prints 785**, measured on
the delivered tree: `785 checks · 785 passed · 0 failed · 0 skipped`, 20,776 lines, 26.5 lines per
check, 250s. **They are the first checks in this file that archive a class through the manager with a
pass open**, which is the whole reason that work order exists: the defect was not in the banner and
not in `paintPassElapsed()`, it was `getSelectedClassId()` resolving the open class to the first
SURVIVING one — so the clock went on ticking, correctly, over a different room. Nothing was missing
and nothing returned early, and every check in this file was green over it. Two things about the
block are worth knowing. **The second active class is a precondition and it is asserted**: with one
class in the document, archiving it makes `paintPassElapsed()`'s `!cls` guard fire instead, which is
the rare tail of the case and would have proved the opposite. And **the reading that carries it is
the alert, not the tab bar** — "the class is still on the bar" is what the refusal looks like, while
"the student is announced five minutes later" is what it is for. Run against the unfixed
`archiveClass()` on the same tree, two of the five go red — `785 checks · 783 passed · 2 failed` —
and the second one's detail line is the bug in its own words: *the open class is
`c_2b2z71075k`, the pass belongs to `c_b1` and records `alerted = undefined`; the announcement was
"nothing has been announced since this sentinel was written"*. That id is the one the fixture check
named as *"the one archiving would fall to"* one check earlier, which is the misdirection measured
rather than described. **The other three stay green on the unfixed build and are meant to**: the
fixture is the same either way, and the two after it drive a class that the defensive restore arm has
just put back — check 4 reads `archived = true` on both builds, for opposite reasons. A block where
all five went red would be a block asserting one thing five times.

**WO-2.31 moved it from 788 to 791**: three literal call sites inside that same WO-2.9 hall-pass
block, none in a loop and none a failure arm, so the block contributes three executed results and
**the run prints 788**, measured on the delivered tree: `788 checks · 788 passed · 0 failed · 0
skipped`, 21,003 lines, 26.7 lines per check, 258s. **They are the first checks in this file that
drive an alert with neither a `visibilitychange` nor a click in front of it**, and that refusal is
the block rather than a detail of it: every other wind in the section arrives through `wakeUp()`,
which is the path WO-2.29's correction already covered, and a click is a gesture that would recover
the context through the unlock. What is left to drive the tick is `src/attendance.js`'s own
one-second pass clock, polled for. **The interruption is real and it is delivered from outside the
app.** `src/alert-sound.js` describes its context rather than handing it over — deliberately, so
that a harness cannot resume or close the thing it is measuring — so the object is caught where it
is made instead, by a `Proxy` on `window.AudioContext` installed with
`Page.addScriptToEvaluateOnNewDocument` before the first navigation. The module reads the same
global, calls the same constructor and gets back a context it made itself; nothing in `src/` knows
the proxy exists, and the checks assert the two halves hold the SAME object rather than assuming it
— the module's own `interruptions` count has to move when the harness suspends it. **The second leg
reproduces the device's own worst case rather than a convenient one**: on the iPad, `resume()` on an
interrupted context neither resolved nor rejected (`TESTING.md` § WO-2.29, probe 3), so the leg
replaces the instance's `resume()` with a promise that never settles and the context stays down
deterministically instead of for the twenty milliseconds a laptop takes to recover. That is what
makes *"the tone was scheduled onto a context that is not running, and the listener was re-armed"* a
reading rather than a race. **The fixture costs the section nothing**: the student is cancelled back
in rather than returned, so `passes` is byte-identical across the block and the history checks below
read the log they always read — asserted, not assumed.

**WO-2.32 moved it from 791 to 792**: one literal call site, not in a loop and not a failure arm,
added inside that same WO-2.9 hall-pass block, so it contributes one executed result and **the run
prints 789**, measured on the delivered tree: `789 checks · 789 passed · 0 failed · 0 skipped`,
21,033 lines, 26.7 lines per check, 258s. **The one check is a default, and the tap beside it is
why the other nine did not quietly stop measuring.** The owner withdrew the overdue tone on every
device on 2026-08-16 (`TESTING.md` § WO-2.31), so `src/prefs.js` defaults `alertSoundOn` to false
and `src/alert-sound.js` reads it as `=== true`. Left alone, that default would have taken the
seven checks in this block that assert `played: true` and a count of oscillators and turned every
one of them green against `"state":"silenced"` — an absence passing, which is the failure this
whole file is written against. **It was watched happening**: the run before the fixture tap read
`789 checks · 781 passed · 7 failed`, and all seven reported `silenced`. So the fixture asserts the
default first, on a browser that has not been touched, and then taps the speaker on — the machinery
is still shipped, still has to work the moment a teacher turns it on, and is still measured here.
The assertion has to come before the tap for the obvious reason: afterwards there is nothing in this
section that could tell a withdrawn default from a restored one. *(**History as of WO-2.57,
2026-11-24:** `src/prefs.js` defaults `alertSoundOn` to `true` again, after the owner's two-week
classroom trial, and the key stayed `alertSoundOn` so a stored `false` survives the flip. The one
default check became two — a never-touched browser plays, a stored `false` silences, both with no
tap on the switch — and the fixture now sets the sound on with `setPref` rather than a tap, because
under an on default the old tap turns it OFF and the seven checks this paragraph counts would read
`silenced` again. Read "defaults `alertSoundOn` to false" above as what was true from 2026-08-16 to
2026-11-24.)*

**WO-3.22 moved it from 792 to 793**: one literal call site, not in a loop and not a failure arm, in
a new static block beside WO-3.20's near the head of the file, so it contributes one executed result
and **the run prints 790**, measured on the delivered tree: `790 checks · 790 passed · 0 failed · 0
skipped`, 21,115 lines, 26.7 lines per check, 259s. **It is the first check in this file that compares
two documents against each other** — `handleScoreKey()` in `src/scores.js`, which is the authority on
what the score grid answers to, against the ⌨ Keys panel in `index.html`, which is what a teacher
opens to learn it. The `↑ ↓` pair had been bound since WO-3.5 and promised by the hint under the grid,
and the legend did not carry it; nothing compared the two, so nothing could say so. **It is static
because there is no candidate universe to press.** A driven version would have to type every key a
keyboard has at a score cell and watch which were swallowed, and the defect is the key nobody thought
of — so the list of keys to try would be the legend itself, and the check would be comparing the panel
with itself. **Neither direction of the comparison is naive**, and the block says so at length: two
bindings (`Backspace` and `Delete`) share one row, because a teacher has one "clear this" key in mind
whichever her keyboard calls it, so a map from key name to glyph stands between the sides and a bound
key missing from that map is a FAIL rather than a skip — that is the clause that makes the next key
noisy. Coming back the other way, `⇥` is on the legend and deliberately not bound (`src/scores.js` §
WHAT IS DELIBERATELY NOT BOUND: Tab already means "the next assignment" natively), so it is excepted
**by name** rather than by loosening the direction, which leaves the reverse still able to catch a row
left behind by a binding that was removed. **The mutation was run rather than reasoned**, and it is
the pre-WO-3.22 build exactly: delete the `↑ ↓` row from `index.html` and the same tree reads
`790 checks · 789 passed · 1 failed · 0 skipped`, 259s, with the failing line naming the pair —
*"10 key(s) bound by handleScoreKey() … against 7 legend row(s) carrying [↵ ⇥ ← → L M X ⌫]; BOUND AND
NOT ON THE LEGEND: ArrowDown (↓), ArrowUp (↑)"*. Both guards are floors rather than exact counts (at
least eight bound keys, eight glyphs, seven rows), so the mutation goes red on the comparison and not
on a guard, which was checked in that same run.

**Its correction round moved no count and repaired the half of that sentence which was not true.** The
reverse direction shipped computed against `GLYPH_OF` — the map three lines above it, maintained here
in this file — instead of against the keys read out of `handleScoreKey()`. So *"still able to catch a
row left behind by a binding that was removed"* was a statement about the harness's own table, which
never changes when `src/scores.js` does, and the direction could not go red at all. **The verifier
caught it by running the case the sentence describes**, and the correction round ran it again on the
whole harness: delete `if (key === 'ArrowUp')` from `handleScoreKey()` and leave the `↑` row on the
legend, and the shipped check read `stray []` and passed. One identifier is the entire fix —
`bound.some(k => GLYPH_OF[k] === g)` for `Object.keys(GLYPH_OF).some(...)` — and the same mutation now
reads `790 checks · 788 passed · 2 failed · 0 skipped`, 252s, the WO-3.22 line among them naming it:
*"9 key(s) bound by handleScoreKey() … ON THE LEGEND AND NOT BOUND: ↑"*. **The second failure in that
run is the mutation being a real one**, and it is the difference between the two proofs: deleting a
legend row changes no behaviour, so the first mutation moved exactly one check, while deleting a
binding takes `↑` away from the grid and the score-clearing section that presses it goes red too.
Reverted, and `git diff --stat -- src/` is empty. **The lesson is narrower than "check your
conditions": both lists were in scope on that line, both were arrays of key names, and the wrong one
turns a comparison of the app against its own card into a comparison of the harness against itself.**
The forward direction was never affected — it reads `glyphs`, which is the panel — and the four
mutations the verifier had already watched go red (the `↑ ↓`, `L` and `⌫` rows deleted, and a `Home`
binding added) are all still red after the fix, as are both vacuity probes and, staying green,
`⇥`: on the card, deliberately unbound, and excepted by name in either direction. Those seven were
re-run the cheap way rather than at 252s each — this block sliced out of this file by its own text
and executed with `fs.readFile` handed mutated copies in memory, nothing written to the tree — so
they are the real code answering, on inputs the disk never saw. The `ArrowUp` case is the one that
was worth the full run, because it is the one that had been green.

**WO-3.23 moved it from 793 to 798**: five literal call sites, none in a loop and none a failure
arm, added at the foot of the existing WO-3.16 group inside the score-grid section, so the section
contributes five executed results and **the run prints 795**, measured on the delivered tree: `795
checks · 795 passed · 0 failed · 0 skipped`, 21,302 lines, 26.8 lines per check, 263s. **They are
the first checks in this file that hold a modifier down.** `sk()` grew a fifth argument carrying
`Input.dispatchKeyEvent`'s own bitmask — Alt 1, Ctrl 2, Meta 4, Shift 8 — defaulted to 0 so that
every press written before this work order still dispatches a bare key, and `skHeld(mods, dir)` is
the one caller. That is the whole of the evidence rather than a detail of it: the defect WO-3.23
fixes is that only the key NAME crossed `src/shell.js`'s seam into `handleScoreKey()`, so a check
calling `handleScoreKey('ArrowRight', cell)` would have been re-typing the defect and would read
green on the broken build and the fixed one alike. **All five were watched failing**, which is the
one time this file has been able to run its own mutation without mutating anything: they went in
first, on the tree as it stood, and the run read `795 checks · 790 passed · 5 failed · 0 skipped`.

**Three things about the block are worth knowing before it is edited.** It walks back to column
index 1 **with the key and never with a click** — by the time it runs, the WO-3.16 walk has scrolled
the grid to its right-hand end, and at that offset a click at `wo35-a1`'s coordinates lands on the
frozen name column sitting over it. Found the honest way: the first draft clicked, focus went
nowhere, and the run died four checks later against a fixture it had navigated away from. **What the
browser itself does at each caret position was measured before the assertions were written**, on a
bare `<input value="100">` in the same headless build, because two of the five assert that NOTHING
moved and that is only correct if the browser's own answer at a collapsed edge is to do nothing:
`Shift`+`→` at the end of a value has no character to its right to extend over. The selection
growing IS asserted, twice, where the browser really does grow one — over the full selection a
keyboard arrival leaves behind, and on the vertical pair mid-number. And **`Alt`+arrow is not
pressed**, which is the best argument in the block for the work order it belongs to: `Alt`+`←` is
Back, it navigated the page out from under the run, `window.planbook` went undefined and the harness
died three checks later. The difference between that and a teacher losing her place is that the
harness printed a stack trace.

**The Ctrl and Cmd check is green on the pre-WO-3.23 tree**, and it says so at its own comment so
that nobody reads its green as proof of the fix. `src/shell.js`'s keydown listener opens
`if (e.altKey || e.ctrlKey || e.metaKey) return;` **above** the score-cell branch, so those three
modifiers have never reached `handleScoreKey()` at all — only `Shift` was ever the defect, because
`Shift` is deliberately not in that guard (it is how `?` is typed). That was measured rather than
read off the source — a development probe, not a check that survives in this file: a `keydown`
listener on `window` reading `defaultPrevented` after the app's own, where `Ctrl`+`←` and `Cmd`+`←`
over a full selection read **false** and did not change column, while the same press with `Shift`
read **true** and moved one. It is written up in `.claude/dispatch/WO-3.23-result.md`; what stands
here is the behaviour rather than the reading. What the check buys is that the
answer now holds in two places rather than one, so that moving the score branch above that guard —
which a work order wanting `Cmd`+`Z` would do — cannot quietly re-open it.

**WO-3.22's static legend check was re-proved rather than assumed**, because WO-3.23 changed the
signature that check finds by literal string. It still reads `10 key(s) bound by handleScoreKey()
[Enter ArrowDown ArrowUp ArrowRight ArrowLeft Backspace Delete L M X]`, character for character what
it read before, and the mutation was run again on the delivered tree: `if (key === 'ArrowUp')`
deleted from `handleScoreKey()` with `↑` left on the legend.

**WO-3.24 moved it from 798 to 802**: four literal call sites, none in a loop and none a failure
arm, added directly after the WO-3.5 fixture's coarse-pointer block (it reuses that block's already-
open, already-coarse score grid rather than planting a second fixture), so the section contributes
four executed results and **the run prints 799**, measured on the delivered tree: `799 checks · 799
passed · 0 failed · 0 skipped`, 21,410 lines, 26.8 lines per check, 263s. **This is the first check
in this file to open `#scoresKeys` at all** — WO-3.22's own legend check is static text comparison,
never a browser measurement, and nothing before this had clicked the ⌨ Keys button.

**The first draft of the per-row check was vacuous, and only the mutation proved it — reading the
markup again would not have.** `.scores-key` is an unconstrained `inline-flex` chip: nothing gives it
a width or a max-width, so it always grows to fit whatever it holds, `white-space: nowrap` or not. The
literal reading of the work order's own words — `scrollWidth` against `clientWidth` on each row — was
the first thing written, and it compares a row to itself, which can never disagree: a row stretched to
1678px inside a 942px panel measured `1678/1678` and the check stayed green,
`799 checks · 799 passed · 0 failed · 0 skipped`, no different from the untouched tree. **What a row
can actually fail to fit inside is the PANEL, not itself** — the work order's own *Why it exists* says
so in as many words, "pushes through its own border", and that border belongs to `#scoresKeys`, which
`.scores-key` does not have one of. The corrected comparison reads each row's `scrollWidth` against the
panel's available content width (`clientWidth` less its own left/right padding, since flex children
lay out inside the padding edge, not the border edge) — re-run against the same still-mutated tree,
that version read `799 checks · 797 passed · 2 failed · 0 skipped`, naming the mutated row at both
widths and, at 390px only, a second row beside it that nobody had touched.

**That second row was real, not an artifact of the first mutation, and finding it is why this file
took three intermediate runs instead of one.** Reverted to the clean tree (`git checkout --
index.html`, confirmed against `git diff`) and re-run with no artificial row anywhere: `799 checks ·
798 passed · 1 failed · 0 skipped`, the one failure naming `← → across the row, once the caret runs
out of number in that direction` — WO-3.16's row, which WO-3.22 was expressly forbidden to touch —
measuring `470/304` at 390px, the panel's content width at that size. The 2026-08-16 iPad sitting this
work order was booked out of found no spill on either orientation of an actual iPad, and no iPad is
390px wide; the two readings are not in conflict, they are claims about two different widths, and the
work order's own Acceptance line 1 names 390px as one of the two to measure. **The work order's own
words put this in scope** — "rewording the row that spills, the `← →` row from WO-3.16 included" —
and its own words say why it has to be paid rather than left: "a check that lands red with no remedy
in its own scope is a harness left failing." Reworded to `across the row — → end, ← start`, which
keeps `→` paired with the end and `←` with the start — the asymmetry WO-3.16's own comment says any
rewording must keep visible — while measuring 261px against 304 available at 390px and 918 at 1024px.
Re-run on the reworded tree: `799 checks · 799 passed · 0 failed · 0 skipped`, 21,410 lines, 263s,
identical to the delivered-tree figure above because it is the same tree. The comment beside the `↑ ↓`
row, which had named `← →` as "already the longest one here", is corrected rather than left stale:
`↑ ↓`'s own 297px is now the longest row in the panel, with 7px to spare at 390px.

**The container-level `scrollWidth`/`clientWidth` pair on `#scoresKeys` itself is kept in every detail
string as context and is never its own assertion**, exactly as the work order's Traps insist. It is not
inert — `flex-wrap` cannot shrink an item that overflows even alone on its own line, so the widest row
still drives the container's `scrollWidth` past its `clientWidth` in this one failure mode, which is
why the mutated run's container figures (`1690/942` at 1024px, `1690/328` at 390px) already hinted at
trouble before any row was named. What it cannot do is say WHICH row, and a defect built from several
only-moderately-long rows crowding one flex line rather than any single row individually overflowing
would move it without a single per-row check failing — which is the concrete shape of "close to
vacuous" the Traps line means, not "detects nothing ever".

**WO-2.34 moved it from 802 to 803**: one literal call site, not in a loop and not a failure arm, in
a new static block beside WO-3.22's, so it contributes one executed result and **the run prints 800**,
measured on the delivered tree: `800 checks · 800 passed · 0 failed · 0 skipped`, 21,531 lines, 26.9
lines per check, 261s. **It is WO-3.22's sibling on the marking screen and not the same check**, booked
out of that work order's own implementation the same day both sides were read and found in agreement —
there was no missing key to find, only the absent comparison. Four structural facts kept it from being
a copy-paste of the block beside it: the legend nests several `<div>` levels deep, so the row slice
reads a matching `</dl>` rather than the first `</div>`, which is only correct for a flat panel; a
glyph turns up a second time inside one row's own `<dd>` prose, so glyphs are read out of each row's
`<dt>` alone; the modal id is spelled twice in the tree (the attribute in `index.html` and `KEYS_MODAL`
in `src/shell.js`), and this check reads the id's value out of `src/shell.js` rather than typing it a
second time, so either side renamed alone leaves the other unable to find the legend; and the listener
delegates the score grid's entire binding set from inside itself, above the guard this check's slice
starts at, so that set is invisible here on purpose. **Both directions were run rather than reasoned.**
Removing `'D'` from `MARK_KEYS` while its row stays read `800 checks · 796 passed · 4 failed · 0
skipped`, 260s, naming the new check first — *"ON THE LEGEND AND NOT BOUND: D"* — and three more red
downstream, because unlike WO-3.22's `↑` a marking letter is load-bearing: the mutation did not just
untrain a check, it broke a key a teacher actually presses. Reverted and confirmed with `git diff`.
Deleting the Tardy row from `index.html` while `T` stayed in `MARK_KEYS` read `800 checks · 798 passed
· 2 failed · 0 skipped`, 261s, this check naming *"BOUND AND NOT ON THE LEGEND: T (T)"* and a second,
pre-existing check independently noticing the same row gone from the rendered modal. Reverted and
confirmed. Renaming the modal's `id` attribute in `index.html` alone — leaving `src/shell.js`'s
`KEYS_MODAL` unchanged — read `800 checks · 797 passed · 3 failed · 0 skipped`, 262s, this check
reading *"0 legend row(s) carrying []"* and naming all nine keys `BOUND AND NOT ON THE LEGEND` rather
than passing on an empty comparison; reverted and confirmed. Renaming the `MARK_KEYS` identifier itself
was checked against the same slicing and mapping logic run standalone rather than through a fourth full
harness pass — the routing budget was three mutation runs plus the clean one, already spent above — and
read the letters `stray` with zero of them `bound`, the shape the floor is built to catch; the reasoning
is recorded rather than the browser run, and is named as such in `.claude/dispatch/WO-2.34-result.md`.
**`stray` asks `bound`, not `Object.keys(GLYPH_OF)`** — the identical clause and the identical reason
WO-3.22 carries at `:370-376` (`:281-287` when this was written — WO-2.35, WO-2.36 and WO-2.38 all grew the
block above it), copied to a second legend rather than shared with it, for the reasoning
written into the block's own comment: the two legends' shapes differ enough (nesting depth, glyph
source, a second file read for the id, a listener slice bounded by a guard rather than a function's own
braces) that a helper covering both would trade a saved few lines for parameters neither check needs
alone, at the cost of WO-3.22's already-corrected block.

**WO-2.35 moved it from 803 to 805**: two literal call sites, one at the foot of each of the two key
blocks above, neither in a loop nor a failure arm, so they contribute two executed results and **the
run prints 802**, measured on the delivered tree: `802 checks · 802 passed · 0 failed · 0 skipped`,
21,688 lines, 27.0 lines per check, 258s. **802 is a collision, and it will read as a contradiction
to whoever hits it next.** It is the executed count here, and it was the *call-site* count three
entries above — WO-3.24 moved that from 798 to 802 — so this file now names two different quantities
with one number, two work orders apart. The gap paragraph below is what settles it: 805 − 802 = 3,
the same 3 it has been since WO-3.8, because the two sites this row adds are literal, outside any
loop and not failure arms, so both counts moved by two and the gap did not budge. Read a call-site
count and an executed count as the same number and the harness looks like it lost three checks it
never had. **It is a row about what the two blocks could not SEE, and
it exists because a comment claimed a mitigation that was not there.** WO-3.22's block said that a
comparison written any other way "is the honest limit of a static read and the reason the count below
is asserted rather than assumed" — and the second half is false. `bound.length >= 8` is a floor; a key
bound through a `switch` does not lower it, so `bound.length` stays where it was, every key the regex
can still see is still on the legend, and the check goes green over a card that has just lost a row.
The floors catch a regex that stopped matching everything and cannot catch one that misses only the
new thing. That sentence is withdrawn in the file, which is half the row. The other half is a decision
taken off this tree rather than off a list of what JavaScript can do: the read is **widened** to a key
list declared `const NAME = ['…']` and membership-tested in the slice — the form `src/shell.js`'s own
listener already uses for `MARK_KEYS`, now found by shape instead of by that one name, so a SECOND
such list is visible — and the forms it still cannot read are **asserted absent** by one new check per
block. `switch`, `startsWith` and `.includes(` appear nowhere in `src/`, which is exactly what makes
refusing them cheap and reading them a guess. **`e.code` is refused by name and never read**: it is a
different property with different values (`KeyP` where `e.key` is `P`, `Slash` where `?` is), so a
read widened to it would demand a legend row for a key nobody presses, and `.code` is this app's
attendance-mark field besides. **Both new checks were proved by mutation, in one run.** A key list the
pre-WO-2.35 regexes could not see — `const WO235_MUTATION_KEYS = ['S']`, membership-tested below the
class-view guard, no legend row added — took the marking check from 9 bound keys to 10 and named it
(*"BOUND AND UNKNOWN TO THIS CHECK: S"*), while a `switch (key) { case 'F': }` inside
`handleScoreKey()` left that check reading its usual **10 keys and passing** and turned the new
refusal check red instead (*"BOUND IN A FORM THIS READ CANNOT NAME: a `switch` on the key"*). That
pass on line 5 beside the fail on line 6 is the finding itself, on one screen: `802 checks · 800
passed · 2 failed · 0 skipped`, 254s. Reverted, `git diff --stat -- src/` empty. **The regression set
still bites**, both blocks, both directions, in a second run: `'D'` dropped from `MARK_KEYS` with its
row left on the card read *"ON THE LEGEND AND NOT BOUND: D"*, and the `↑ ↓` row deleted from
`#scoresKeys` with both keys still bound read *"BOUND AND NOT ON THE LEGEND: ArrowDown (↓), ArrowUp
(↑)"* — `802 checks · 797 passed · 5 failed · 0 skipped`, 254s, the other three red being the
marking-screen checks that a teacher's `D` really does stop working. Both reverted and confirmed.
**The floors themselves are untouched and stay WO-2.36's row**; the two new checks guard themselves
against a vacuous pass with a slice-length test instead, which is one of the alternatives that row
names.

**WO-2.36 moved it by nothing — 805 call sites before and after, and the run still prints 802.** It
is the rare row that deletes a guard and adds no check: the six hardcoded floor numbers are gone from
both key blocks and **nothing replaced them with another number.** The delivered tree reads `802
checks · 802 passed · 0 failed · 0 skipped`, 21,833 lines, 27.2 lines per check, 263s, with both key
checks reporting the same counts as the pre-work-order baseline measured the same morning (score grid
10 bound against 8 rows, marking screen 9 against 8; that baseline run was `802 · 802 · 0 · 0`, 262s).
**The floors were right about the danger and wrong about the measure.** Empty agrees with everything —
that has not changed — but a hardcoded count also fires on the one edit that is entirely correct.
Retire a key properly, letter out of `MARK_KEYS` and its row off the card, and `bound.length >= 9 &&
glyphs.length >= 9 && rows.length >= 8` objects at 8 and 7 while the two directions it exists to
police are both satisfied. The fix for that red is to edit the number down, and **a number edited
every time it fires has taught its next reader that it is a formality to step over** — which is the
shape the silent pass arrives in. **There was nowhere honest to source a count from, and that was
looked for rather than assumed:** the card's own row count is the thing under test and agrees with
itself at zero the moment the modal id goes missing; `Object.keys(GLYPH_OF)` is a table this harness
maintains, which is the exact mistake `stray` had to be corrected for at WO-3.22; a number parked in
`TESTING.md` is a second hand-maintained copy in a file nothing executes. **So the counts went and
nothing took their place, because the comparison was already doing the work they were credited
with.** A key that drops out of `bound` while its row stands comes back `stray`; a row that goes while
its key is bound comes back `missing`. Every *partial* loss **that reaches `bound` or the card** is
caught by name in one direction or the other — scoped that way because the flat claim is false on the
marking side, which WO-2.36's verification caught before commit: `markKeys` is read file-wide out of
`src/shell.js`, not out of the listener slice, so a `MARK_KEYS` left *declared* while the listener
stops testing it keeps all five letters in `bound` and reads 9 against 8, green, with keyboard marking
dead. That residue belongs to the refusal `check()` beside it and to WO-2.35's question of which
bindings the read can see at all — **the retired floor was equally green on that tree**, so it is a
known limit rather than anything these counts used to cover. The only case left is both sides reading
nothing — which is never a matter of degree, it is
an anchor gone: the panel id, the `</div>`, `KEYS_MODAL`, the id it names in `index.html`, the `<dl>`,
the class-view guard, `MARK_KEYS`, or a regex having matched at all. Each is asserted directly and
prints under `NOTHING TO COMPARE`, one reason per side, most upstream first. **Three mutations, three
full runs, each reverted and confirmed with `git diff` before the next.** `'D'` out of `MARK_KEYS`
*and* its row deleted — the case that was red before this row — read **`PASS … 8 key(s) … against 7
legend row(s)`**, `802 checks · 798 passed · 4 failed · 0 skipped`, 263s, the four red being the
keyboard-marking readings that a teacher's `D` really does stop working and the `?` list that names
five letters. The eight `<span class="scores-key">` rewritten with single quotes — valid HTML,
identical rendering, and the row regex matches nothing — plus the marking modal's `id` renamed in
`index.html` alone: both blocks red at **0 legend rows**, each naming its own anchor, `802 · 798 · 4`,
266s. `MARK_KEYS` renamed at both use sites to `MARKING_LETTERS`, an edit that leaves the app working:
**one failure in the whole run**, `802 · 801 · 1`, 265s — and its counts are 9 and 8, *unchanged from
the green tree*, which is the proof that the old floor never caught this mutation either. What went
red was `unmapped`, whose message told the reader to go and edit `GLYPH_OF` — the wrong file. The
renamed constant is now named on its own line for that reason. **`body.length < 200` is the one number
left in either block**, on a ~1.9 kB slice, and it separates "the anchor moved and this is the empty
string" from "the function is here"; deleting keys cannot come near it, so nobody is ever asked to
edit it. Both blocks were changed separately, in their own words — merging is `Out of scope` and
WO-2.34's reasoning stands.

**WO-2.38 moved it from 805 to 808, and the run from 802 to 824** — three call sites for twenty-two
executed results, which is the largest gap any one row has opened in this file and the reason to read
this entry before the paragraph below. Two of the three sit inside loops: one over a table of
**nineteen** mutation cases, one over **two** retirements. The third is the count that keeps the table
honest. The delivered tree reads `824 checks · 824 passed · 0 failed · 0 skipped`, 22,141 lines, 26.9
lines per check, 261s, exit 0. **What it added is the thing that executes WO-2.36's guard.** That row
replaced six floors with two `vacuity` arrays — nineteen arms between them, each asserting an anchor
found by name — and on a green tree **every one of them is dead code**: `vacuity` is empty, nothing
downstream of it evaluates, and the only thing that had ever run an arm was a hand mutation applied
twice on one afternoon and reverted both times. Rename `panelAt`, tighten a regex until an `else if`
goes unreachable, let an `indexOf` answer `0` where the code tests `< 0`, and nothing goes red while
the run still prints its usual total. So each block's read is now **one function taking the documents'
TEXT rather than their paths** — the ordinary run passes what is on disk, the new section passes
mutated copies in memory — and **no predicate was copied to do it**, because a replica that agrees on
the morning it is written is the second hand-maintained copy WO-2.36 refused for counts. Nothing
writes to the tree: `git diff --stat -- src/ index.html` is empty across the whole row, and a check
that edited `index.html` and reverted would be one crash from leaving the app broken (WO-2.37's
hazard). **Every mutation is asserted to have applied**, which is this section's own anti-vacuity
guard: a `replace()` whose needle has moved is a no-op, the read comes back exactly as the green
tree's, no arm fires, and the case would print `PASS` having proved nothing. **The set is one case per
arm, and that is a check rather than a habit** — the run counts the arms in this file against the cases
written for them, so an arm added without a case goes red on the next run. Proved by doing both halves
of the thing the row is about, on truncated scratch copies of the harness outside the run (deleted
afterwards; `git status` clean): **deleting** the glyph-regex arm from the scores block turned two
checks red — the case naming that anchor (*"NO ARM FIRED, and the guard therefore passed on
emptiness"*) and the arm count (*"18 arm(s) pushed … against 19 case(s)"*) — and **inverting** one
condition, `panelAt < 0` to `panelAt >= 0`, turned **ten** red at once, the real score-grid check
first: *"NOTHING TO COMPARE … index.html has no `id="scoresKeys"`"* on the untouched tree, with the
cases below it reading *"A DIFFERENT ARM FIRED"*. **Where these live is the decision the row was
booked for, and it is written out at the section and in `plans/verification-tooling.md`** § "The check
on `verify-shell.mjs`'s own guard rides the ordinary run": in the file it tests, never a sibling and
never behind an export, riding the ordinary run because it is cheap and writes nothing — a flag would
have made it opt-in, and an opt-in guard against rot is the fault it was built to fix. `wo-gate.mjs`
keeps its flag because it plants files in a temp copy of `plans/`; that is a difference in the subject,
not in taste, and WO-2.40 has the same question to answer about a tool that spawns.

**WO-1.22 moved it from 808 to 825**: seventeen literal call sites in one new section at the foot of
the file — copying a class's terms and categories while its roster, attendance, assignments, scores
and hall passes stay behind — none of them inside a loop, of which **one is a fixture-guard failure
arm** that never fires on a green run, for a build with no `window.planbook.classes` seam to plant the
fixture behind. So the section contributes sixteen executed results and the delivered tree reads
`840 checks · 840 passed · 0 failed · 0 skipped`, 22,698 lines, 27.0 lines per check, 269s, exit 0.

**WO-3.25 moved it from 825 to 835**: ten call sites in one new block inside the WO-3.5 section — what
a score cell will and will not take — of which **three sit inside loops**, over six typed notations,
five pasted ones and three legal prefixes. So the block contributes twenty-two executed results and
**the run prints 861**, measured on the delivered tree: `861 checks · 861 passed · 0 failed · 0
skipped`, 23,109 lines, 26.8 lines per check, 281s, exit 0. It reuses the 25-row fixture already
planted above it and types into three filler columns nothing else in the file reads.

**Two mechanisms arrive in this file with it, and both are worth knowing before the next work order
re-derives them.** A REAL PASTE: `Browser.grantPermissions` for `clipboardReadWrite` on the harness's
own origin — sent without the page session, because it is a browser-level permission — then
`navigator.clipboard.writeText` in the page and a dispatched `Ctrl`+`V`. That produces `beforeinput`
with `inputType: "insertFromPaste"` carrying the text in **`data`** and a null `dataTransfer`, which
is Blink's shape and not the spec's; it was measured rather than read, and `src/shell.js` reads both
places for the iPad's sake. AN UNCANCELABLE EDIT: `Input.imeSetComposition`, which arrives as
`beforeinput` with **`cancelable: false`** — the browser ignores `preventDefault` on it — so the
backstop in `editScore()` can be driven through the real path it exists for rather than through a
scripted event. Both are asserted from a two-listener trace installed in the **capture** phase, which
is load-bearing: `src/shell.js`'s own listeners are on `document` in the bubble phase, so a
bubble-phase probe reads the field only after the backstop has already put it back.

**The first draft of the typed and pasted checks would have passed with the guard deleted, and the
mutation is what said so.** Every clause they carried — the field never holds `e`, the store never
holds 1000, the two agree after every keystroke — is satisfied on a build with **no** `beforeinput`
guard at all, because `editScore()`'s backstop rewrites the field on the very next `input` and a read
taken after the keystroke sees the same reconciled value either way. That is WO-3.24's vacuity
lesson arriving in a second shape: not a row measured against itself, but two mechanisms where only
one is under test. The clause that separates them is the **absence of an `input` event** carrying the
refused text, read off the trace. With `e.preventDefault()` removed from the guard in `src/shell.js`
and everything else untouched, the run read `861 checks · 849 passed · 12 failed · 0 skipped`, 281s:
the six typed cases (each naming `{"ev":"input","value":"1e"}` and its siblings), the five pasted ones
(`{"ev":"input","type":"insertFromPaste","value":"1e3"}`, with the field back at 87 and the store
never wrong), and — the one nobody wrote a clause for — *"and it can be edited down but not
extended"*, where the `9` that the guard refuses landed and stored `12.3456789` again. Reverted, and
`git diff -- src/shell.js` carries no trace of it.

**One earlier red was the harness's own and is worth the sentence.** The block leaves the grid and
re-opens it to prove a pre-existing `12.3456789` renders after a render — and it first did that by
clicking `#classView [data-class-screen="assignments"]`. Every class screen carries its own
`<nav data-screen-nav>` (`index.html`), so while the grid is up **`#classView`'s** strip is
`display: none`, `getBoundingClientRect()` is all zeros, and `clickSel()` clicked 0,0 and re-rendered
nothing: the check read an empty field over a stored 12.3456789 and reported the app as broken. The
selectors are now the strips inside `#scoresView` and `#assignmentsView`, and **the leave and the
return are asserted** rather than assumed, so the same silent no-op cannot pass as a fixture again.

**WO-1.23 moved it from 835 to 869**: thirty-four call sites in two places — thirty-one in a new
section at the foot of the file (the SIS contact import: the six sample rows, the mapping, the
re-import, the guardian match, the two writing rules, the support block left untouched, the four
refusals and the preview) and three in the coarse-pointer sweep beside the paste preview's, where the
new dialog's file input and the native `::file-selector-button` inside it are measured separately.
**Two of the thirty-four are fixture-guard failure arms** that never fire on a green run — one for a
build with no `window.planbook.rosterImport` seam, one for a dialog that opened without a preview row
to measure — so the two blocks contribute thirty-two executed results and **the run prints 893**,
measured on the delivered tree: `893 checks · 893 passed · 0 failed · 0 skipped`, 23,732 lines, 26.6
lines per check, 289s, exit 0. **The mechanism worth knowing is the file input**, and it is
`src/backup.js`'s from WO-1.15 pointed at a second control: a page cannot be handed a `File` by a
script, but `input.files = dt.files` from a `DataTransfer` is what the picker delivers, so everything
from the dispatched `change` inward is the real path — the read, the refusals and the value clear. Two
bounds on that, both written into the section: it cannot prove the BROWSER re-fires `change` for a
file chosen twice (only that the value is cleared, which is what makes it), and it cannot open the
iPad's Files sheet at all. Both stay on the 👤 line.

**WO-2.50 moved it from 869 to 892**: twenty-three call sites in one new section between the
attendance block and the keyboard one, none of them inside a loop, of which **two are fixture-guard
failure arms** that never fire on a green run — one for a document with no class open to plant a
term on, one for a grid with no cell to hang the stale control on — so the section contributes
twenty-one executed results and **the run prints 914**, measured on the delivered tree:
`914 checks · 914 passed · 0 failed · 0 skipped`, 24,466 lines, 26.8 lines per check, 291s, exit 0.
**Every date in the section is derived from today rather than typed**, for the reason `nodeColumns()`
above it is: the fixture is two terms built AROUND the six columns on screen, one ending on the fourth
column back and one starting on the second, which puts an inclusive `end`, an inclusive `start` and a
gap between two named terms inside one window — and a fixture pinned to a literal August would stop
testing the bound the moment the calendar passed it.

**Two things in that section are worth reading before writing another like it.** The first draft made
all nine writer calls in a row and compared `doc.attendance` either side, which is a check that goes
green on the build with the gate and on the build without it: the nine calls UNDO EACH OTHER — setMark
takes the class, unconfirmAll empties it to `U`s, untakeClass then removes a record with nothing real
on it, dropClass writes an exception and undropClass takes it away. Net zero on any date, bound or
not. It was caught by its own control — the same nine calls on an in-term date, which are supposed to
LAND and did not — and the fix is a probe that calls one writer at a time and puts the ledger back
between them. And every control the section reaches for goes through a `clickIf()` rather than
`clickSel()`, because a build with the gate broken does not DRAW the ✏, the term door or the undo:
`clickSel` throws on a missing control, so the first mutation run reported three reds and a stack
trace where the point was to see which of twenty-one claims the mutation breaks. With the tolerant
click it reports eleven.

*(WO-2.50 also changed two things outside its own section, both of them a fixture whose premise the
work order broke rather than a check that was wrong. The WO-2.17 term-nav block planted two terms in
February and March, which left TODAY outside every term of that class — so the registry drew today's
column locked, offered no ⋯, and the block crashed clicking one on a correct app; its late term's end
is derived from the clock now and has to contain today, with a clause in its fixture check saying so.
And the attendance section clears the term dates off every class as its first act, stated there as a
premise the way the 1280px viewport above it is: everything in that section marks, takes and drops on
today, and the classes it inherits carry the "messy dates" fixture — term 1 starting 2026-08-26,
term 2 overlapping it, term 3 blank, term 4 backwards — which are exactly the dates an acceptance line
asks NOT to be repaired and which lock today for the eight days before term 1 begins.)*

**WO-8.11 moved it from 892 to 904**: twelve call sites in a new section immediately under the
WO-8.10 one, none of them inside a loop and none a fixture-guard failure arm, so the section
contributes twelve executed results and **the run prints 926**, measured on the delivered tree:
`926 checks · 926 passed · 0 failed · 0 skipped`, 24,754 lines, 26.7 lines per check, 295s, exit 0.
**It is the first section in this file that makes one service worker replace another**, and the
sentence at the head of this section reads exactly as it did for WO-8.10: nothing installs an APP,
inspects a registration for its own sake, or asserts anything about `fetch` interception. What it
does is register a second script at the same scope — `./sw.js?wo811=1`, which is the same bytes,
since this file's server strips the query — and a different script URL at an existing scope is a
real Update job, so `sw.js`'s own `skipWaiting` + `clients.claim` land a genuine
`controllerchange` on a page that is already up. **A `dispatchEvent` at `navigator.serviceWorker`
would have been one line and would have proved the wrong thing**: that the app's listener runs when
this file calls it, rather than that the browser ever calls it. The first-ever-load reading is
driven the same way round — every registration unregistered, then a reload, so the page genuinely
boots with no controller and the claim that follows is genuinely the first one.

**The boot reading goes in through `Page.addScriptToEvaluateOnNewDocument`**, not through an
`evalJs` after the reload, and that is a race rather than a preference: the claim can land within a
beat of `load`, so anything injected after a reload can arrive on the far side of the event it is
there to count. **The one red on the way in was trap 5's**, and it is worth the sentence because the
app was behaving perfectly: the first-load precondition also asserted that no `controllerchange` had
fired YET on the fresh document, and one had — `controller at document start = null,
controllerchange events since = 1`. The clause came out. What cannot race is what
`navigator.serviceWorker.controller` said at document start, which is the same reading
`src/shell.js` takes before it registers, and the count that matters is asserted by the check below
it instead.

**WO-2.51 moved it from 904 to 918**: fourteen call sites in a new section directly under the
WO-2.50 one, none of them inside a loop, of which **one is a fixture-guard failure arm** for a
document with no class open to arrange a term on — so the section contributes thirteen executed
results and **the run prints 939**, measured on the delivered tree: `939 checks · 939 passed ·
0 failed · 0 skipped`, 25,141 lines, 26.8 lines per check, 307s, exit 0. It is the sibling of the
section above it and it inherits both of that one's habits: every date is derived from today (two
terms built around the six drawn columns, contiguous rather than gapped, so that today sits three
columns inside the late one) and every control it reaches for goes through a tolerant `clickIf()`
rather than `clickSel()`.

**The tolerant click is what makes the broad mutation reportable rather than fatal**, and this
section needed it in a place WO-2.50's did not: the control being clicked is *the band's own
button*, so a build where the band never appears has nothing to click, and `clickSel` would abort
the block at its sixth check with a stack trace instead of reporting which of thirteen claims broke.
The first draft used `clickSel` there and the point only shows up under mutation.

**Two of this section's thirteen stay green under a mutation that deletes the whole feature, and
that is the design rather than a gap.** Both are absence claims — *nothing moved the selected term*
and *today in no term draws no band* — and a build that never noticed the rollover at all satisfies
both. That is exactly why each is written beside a presence: the preference check is paired with the
same string read again after the button is clicked, where it must have moved, and the no-term check
asserts WO-2.50's own state line is up on that day, so the silence is one screen yielding to another
rather than two screens with nothing to say.

**And the no-term fixture had to take today's record off, which was found by running it.** The first
draft left the planted record on today and asserted the state line read `Off term · between …`; it
read `Taken · all present`, because WO-2.50's decision 2 says a day that already carries attendance
is never out of term. The record wins, so the fixture that wants an out-of-term today has to be a
today with nothing on it — and the check now asserts the record count as well, so the premise cannot
go quiet.

**WO-2.52 moved it from 918 to 943**, and that is one work order in two halves. **Two** of the
twenty-five are inside the WO-2.50 and WO-2.51 sections above, where that work order broke their
premise and they were repaired against the new anchor rather than pinned to the old one — the strip
is built from `anchorDate()` now, so a fixture that puts today outside its own dated terms no longer
draws today, and seven `check()` lines in those two sections were rewritten to read the column the
strip is actually standing on. **Twenty-three** are this work order's own: twenty-two in a new
section directly under the WO-2.51 one, of which **one is a fixture-guard failure arm** that never
fires on a green run, and one inside the WO-2.50 section — the third member of its
`acceptedToday`/`acceptedPast` pair, asking the same nine writers about a date AHEAD of today and
inside a term, which is the side of today that gate had never had. So the tree contributes
twenty-two executed results and **the run prints 963**, measured on the delivered tree:
`963 checks · 963 passed · 0 failed · 0 skipped`, 25,927 lines, 26.9 lines per check, 306s, exit 0.

**One check in that section is worth reading before writing another like it, because it was red on a
correct app twice for two different reasons.** *The strip opens on the term* was first written as
"all six columns are inside the term", off the acceptance line's own words — *no August column is on
screen* — and a six-column window that ENDS on the term's first day cannot satisfy that: it walks
weekdays BACK from the day it is built from, so the last week of August sits behind September 2,
greyed and dead, which is decision 3's soft wall rather than a leak. The sentence is true on the
device it was written about, and it is asserted there instead — the section takes one portrait
reading at 834×1112, where the grid draws one column and it is the day the term opens. Then the same
check's second half asked for the tapped student's own key in the record and read back a record
holding only the OTHER student: a taken class stores what is not present, and the tapped student's
`P` is the default `cellFor()` fills in. What the check asserts now is the record landing on that
date and the column reading taken, which is what the acceptance line is about anyway.

**Two mutations, and the first is the one the work order asked for.** `writableDate()`'s new arm
forced to `return false` — the future-in-term branch deleted, the old "today or earlier" gate back —
reads `963 checks · 958 passed · 5 failed`, and the five are exactly the five claims about WRITING to
a day ahead of today: the anchor column live with nothing pressed, the upright reading beside it, the
in-term day behind its own ✏, the five-writer probe, and the WO-2.50 pair's new third member. Every
claim about what is DRAWN stays green through it — the anchor, the band, the soft wall, the forward
stop and the arrival jump — which is the separation this section exists to measure, seen from the
inside. The second reverts `paintBanner()`'s `anchorShown` to a test on today, which is the one
ordering mistake that deliverable names: `963 checks · 945 passed · 18 failed`, twelve of them in
WO-2.51's section. It is broader than it looks on paper because the off-anchor band does not merely
talk OVER the new message — on any screen anchored away from today it wins the strip outright, so the
rollover band and its button disappear with it.

**WO-4.1's harness round moved it from 943 to 955**: twelve literal call sites in one new section at
the foot of the file, none inside a loop and **none a fixture-guard failure arm** — the fixture guard
here is an ordinary check that fires green every run — so the section contributes twelve executed
results and **the run prints 975**, measured on the delivered tree: `975 checks · 975 passed ·
0 failed · 0 skipped`, 26,354 lines, 27.0 lines per check, 311s, exit 0. **The entry worth reading is
why the section exists at all.** WO-4.1 shipped `src/signals.js` and `src/signal-settings.js` and
this file did not change by one byte: 963 checks passed over a codebase in which nothing called
`evaluate()` even once, and `src/shell.js`'s comment over the `signals` / `signalSettings` seam
already argued at length that reading the module through that seam was the only way to tell one build
from another. The comment asserted a purpose the repository did not fulfil, which is the same shape
as the grade-engine block above and the same correction.

**Four mutations, run in full, and each was chosen so that its reds could be attributed.** They are
listed because two of the twelve checks cannot be reddened by any edit to the app that a screen would
show. *(1)* `gradeBelow.direction` flipped to `'praise'` and `resetThresholds()` rewritten to write
`defaultThreshold(key)` in place of `delete` — `975 checks · 973 passed · 2 failed`, exactly the
both-directions check and the delete-vs-write check. **Everything else about the reset stayed green
through that second half**, which is the entire argument for the check: all twenty-two still resolved
to their shipped numbers, `changedThresholds()` was still empty, the standing line still read *All 22
thresholds are at the values Planbook ships with*, and every field on screen still showed the shipped
figure. A build that writes the defaults in is indistinguishable from this one until the day a default
is re-tuned, and only `getDoc().signals` can see the difference. *(2)* `sayPercent()` forced to return
`formatPercent()` with no escalation — `973 passed · 2 failed`, and the detail lines print the defect
in full: *"is 65.00%, below 65%"* and *"is 85.71%, at or above 85.71%"*, two sentences a reader can
see are false about hits that are perfectly correct. Neither fires on a round fixture grade, which is
why 64.9985% has to be planted. *(3)* the praise sentence made to say `numbers.asked` instead of
`numbers.meetings`, and the no-window arm made to answer `percent: 100` instead of `null` —
`971 passed · 4 failed`: the partial-window check, the no-meetings check, the at-or-above sentence
(its fixture window is partial too, so a padding bug reaches it), and the sweep over every hit, whose
`allHits.length === 6` guard caught the seventh hit the second mutation invented. *(4)* `cooldownDays`
seeded at 15 and `editThreshold()` made to write a second key beside the one typed — `973 passed ·
2 failed`, the shipped-defaults check naming `cooldownDays=15 want 14` and the typing check printing
the extra key. The two modules were restored from a byte-for-byte copy afterwards and re-hashed
against it; nothing under `src/` is changed by this round.

**What the section could not be made to reach, and it is one thing.** The at-or-above arm of
`sayPercent()`'s escalation needs a threshold with more than two decimals on it, and the panel's own
field prints through `formatWeight()` — two decimals — so 85.714 is not a number a teacher can type.
It is planted directly in the document instead, which is a shape `thresholdOf()` is written for (a
restored or hand-edited file), and the sentence it produces reads *"85.714%, at or above 85.71%"*:
the measured figure keeps its third decimal, the line is written the way a teacher would have typed
it. That is not a rounded lie — the comparison in the sentence is true as printed, and it agrees with
what the panel shows — but it is the reason that one check's expected string looks lopsided.

**WO-3.26 moved it from 955 to 966**: eleven literal call sites in one new section at the foot of the
file, none inside a loop, of which **two are fixture-guard failure arms** that never fire on a green
run — one for a plant that did not take, one for an emulated pointer that did not come back coarse —
so the section contributes nine executed results and **the run prints 984**, measured on the
delivered tree: `984 checks · 984 passed · 0 failed · 0 skipped`, 26,741 lines, 27.2 lines per check,
315s, exit 0. **The entry worth reading is the height check, which had to be written backwards.** The
acceptance line is *"the card with no chip is the same height as the card beside it carrying one"*,
and the obvious reading — measure two cards, compare — asserts nothing at all: the home grid stretches
its cards to a common height, so that comparison passes whatever the chip's height happens to be, on
this build and on one whose chip is 80px tall. What settles it is taking the chip out of the tree and
watching the grid not move, which is what the section does: `grid 562px with the chip, 562px without
it; slot 24px either way; chip 21.19px inside a slot of 24px`. The same reading is taken a second time
under an emulated coarse pointer, where the slot reserves 26px and the chip measures 24.39px — the
coarse block gives it the font bump and not a 44px floor, because it is a line of text inside the
card's one button rather than a control.

**Three mutations, run in full on the picked-up tree, and each was chosen so that its reds could be
attributed.** *(1)* the `row.state === 'open'` filter in `ungradedCount()` deleted, so every row
`openWork()` returns is counted — `984 checks · 979 passed · 5 failed`, the card reading `5 to grade`
where it should read 3 and `4 to grade` where it should read 2. **Five of the nine redden on that one
line**, which is the section's core claim: the three states are the whole of what that function
decides. *(2)* `waiting.add(row.id)` changed to `waiting.add(row.id + '|' + studentId)` — a cell
counted per student instead of one assignment counted once — `979 passed · 5 failed`, the same five.
The two mutations are indistinguishable in *which* checks they redden and not in what those checks
print, which is the argument for the fixture carrying three students rather than one: a roster of one
makes a per-cell count and a per-assignment count the same number. *(3)* the `if (!n) return null`
guard removed, so a class with nothing waiting wears `0 to grade` — `980 passed · 4 failed`, and this
is **the entry worth reading.** Three of the four are the ones a reader would predict. The fourth is
**WO-1.10's own check, from a section written three weeks earlier**: *"every card carries today's
attendance state … and still reserves Phase 3 and 4's space"* went red because its six-class fixture
has no ungraded work, so every one of those cards grew a chip saying zero. That check was written to
assert an empty slot holds its height, and it turns out to double as the guard against a chip
appearing on a card that has nothing to say — which is why the count check that stayed green through
this mutation is not the whole of acceptance line 3. `src/home.js` was restored from a byte-for-byte
copy after each round and compared against it; nothing under `src/` is changed by this round.

**WO-6.1 moved it from 966 to 981**: fifteen call sites, **thirteen of them a new section** at the
foot of the file — the six event kinds authored through the real panel, the three model refusals, the
record's own nine fields, an edit, a deletion, a materialized weekly series and the move of one
instance inside it — of which **one is a fixture-guard failure arm** that never fires on a green run,
plus a `skip()` for a page with no `window.planbook` on it (a `skip` is not a `check(` and is not in
this count). The other two are inside the existing coarse-pointer block: one measuring every control
in the new panel and one guarding that the panel opened at all. So the section contributes fourteen
executed results and **the run prints 998**, measured on the delivered tree:
`998 checks · 998 passed · 0 failed · 0 skipped`, 27,204 lines, 27.3 lines per check, 326s, exit 0.

**The entry worth reading is what the first run reddened, because none of it was in the new section.**
Eight checks failed on a tree whose fourteen new ones were all green — seven in the backup block and
one in WO-2.3's. The backup seven were one line: `newYearDocument()` had been given a `calendar: {}`
settings block, and `parseBackup()` checks a restored file against the shape that function returns, so
every backup written by every earlier build was refused by name — *"is missing calendar, so Planbook
cannot treat it as a whole school year"*. The fix was to stop seeding it: the block's one key defaults
when absent, which is the rule it was designed under, so there was nothing for the document to hold
until a teacher tunes it. **A migration would have been the other answer and was refused** — a
`SCHEMA_VERSION` bump whose entire content is an empty object, in exchange for making this build's
documents unreadable to the previous one. The eighth is not a defect at all and is the reason WO-2.3's
block asserts a key list rather than a field count: `madeEvent.keys` read the eight-field record and
the record is nine fields now. Updating that string is the no-regression line being *checked* rather
than assumed, and it is asserted from the days-off panel on purpose, because the claim is that both
authoring surfaces write the same record.

**WO-6.2 moved it from 981 to 991**: ten call sites, all of them a new section at the foot of the
file, none inside a loop and one of them a fixture guard that never fires on a green run — the four
rows of the derived table answered by one call, the review record's six field names and a search of
the whole month for the five things that share a student record with it, the same month with
presentation mode on, a bare weekday and a school-wide closure that each produce nothing, a re-read
of `doc.events` after paging a month each way and reloading, the derived tokens against the authored
ones, an archived class, and the teardown. So the section contributes ten executed results and
**the run prints 1008**, measured on the delivered tree: `1008 checks · 1008 passed · 0 failed ·
0 skipped`, 27,618 lines, 27.4 lines per check, 319s, exit 0. **Green on the first run**, which is
worth one sentence rather than a paragraph: the module it drives has no DOM, no clock and no store
in it, so there was nothing for the four CDP traps to catch.

**What that section did have to route around is trap 8's shape, one level in.** Every exact count in
it is taken over ITS OWN fixture — the items whose `classId` or `studentId` is this block's — and the
unfiltered total is printed beside it. That is not caution: the run above reports *9 item(s) in the
month altogether* against the six the fixture seeded, because earlier sections leave dated terms
behind in 2027 and a month grid reads every class's terms. An exact-equality check over the whole
month would have gone red about the harness's own history on a correct build, which is the reading
that gets a sensitive assertion deleted next time. **The absence claims are deliberately NOT
filtered** — *no meeting state on the bare Wednesday, for any class* and *the string `not-taken`
nowhere in a year* are made over everything, because an absence cannot be manufactured by somebody
else's leftovers and a foreign row on that Wednesday is a thing this check should say out loud.

**WO-6.3 moved it from 991 to 1011**: twenty call sites, all of them a new section at the foot of
the file, none inside a loop and none a failure arm — the sixth view opened through the home
screen's own button, one month with every row of the derived table on the day it belongs to, the
wall of meeting states that is deliberately NOT drawn, the class filter read three ways, a review
following its student through it, the review chip's own text searched against the five neighbours,
presentation mode, the week's ledger, three touch measurements, the 390px overflow, the printed
sheet, a due date moving with no other action, six tap-throughs in two checks, the empty state in
both directions, and the teardown. **One call site elsewhere gains a result without being one:** the
stuck-gate loop's `GATES` array takes `data-calendar-print` as its fourth entry — which is the block
whose own comment says *"a fourth print surface … that names its button after its gate arrives here
red on the run that adds it"* being collected on. So twenty-one executed results, and **the run
prints 1029**, measured on the delivered tree: `1029 checks · 1029 passed · 0 failed · 0 skipped`,
28,375 lines, 27.6 lines per check, 346s, exit 0.

**It was NOT green on the first run, and both reds were the harness rather than the app** — worth
the paragraph, because one of them is trap-shaped and is not in the numbered list. The first was
`window.planbook.views`, which is not on the seam: the section asked `isClassScreen('calendar')`
through it, the eval threw, and **the run died where it stood with no summary printed**, which is
WO-2.26's shape (a `clickSel` on a door that had gone) arriving through a different door. The check
was rewritten to assert what a teacher would SEE instead — no class tabs over the view, no switcher
inside it, which is what not being a `CLASS_SCREENS` entry looks like on the glass — rather than
widening the seam for one reading.

**The second is trap 1's shape at the DOM level and it is worth adding to the list in spirit:
`clickSel('[data-view-home]')` is not one element.** Four screens carry that hook and the header's
own "All classes" tab carries a fifth, and which one is VISIBLE depends on the view —
`src/classes.js` draws that tab on class screens only. On the calendar, which is not a class screen,
the first match in document order is `#classView`'s, which is `.hidden`: `clickSel` measures it at
0x0 and clicks the top-left corner of the viewport instead. Two checks went red and **a third passed
by accident** — the navigation it thought it had done had not happened, and the screen it wanted was
already up. The fix is a `goHome()` that finds the visible one by index. The lesson is the one trap 7
teaches about hover: the artifact is indistinguishable from the defect, and a check that clicks a
hidden element is measuring the corner of the page.

*(That second red also found a real defect in the app, which is the part worth keeping: with the
calendar up, the navy header's caption read **"Your classes"** over a panel headed **Calendar**.
`src/classes.js`'s caption branch is reached by anything that is not a class screen, and it had been
a constant because until WO-6.3 only one view reached it. It is a two-entry lookup now, with the
condition under which a third view adds its line written beside it.)*

**WO-6.6 moved it from 1011 to 1022**: eleven call sites, all of them in the existing WO-6.3 section at
the foot of the file, none inside a loop and none a failure arm — the fourth pill on Attendance and the
month it opens filtered to that class, the `openView` preference read where the write happens, a real
reload from the calendar landing on Attendance, the per-class ledger the unfiltered month suppresses, a
header tab moving the lens instead of the screen, *All classes* moving the lens without moving the
selection, both authoring panels opened from the calendar's own header with the event they wrote read
off the grid behind them, the home screen's title row reduced to one door, and the four-segment strip
measured at 390px and at 834px. **The run prints 1040**, measured on the delivered tree:
`1040 checks · 1040 passed · 0 failed · 0 skipped`, 28,885 lines, 27.8 lines per check, 349s, exit 0.
The gap of 18 between sites and results is unchanged — this work order added nothing inside a loop and
removed nothing.

**WO-2.53 moved it from 1022 to 1034**: thirteen call sites in one new section — the history dialog's
write block and the row's door to the grade screen — of which **one is a fixture-guard failure arm**
that never fires on a green run, so the section contributes twelve executed results; and **two
deletions with one replacement**, all three outside any loop. The deletions are the two checks that
asserted the row detail panel's own figures across a term change (WO-2.18's third surface, and
WO-2.51's harder version of it across an anchor move): that panel is what this work order removed, so
the surface they guarded does not exist. The replacement is WO-2.51's, re-pointed at the class line and
the row line, which is what the tap it drives still owes. **The run prints 1051**, measured on the
delivered tree: `1051 checks · 1051 passed · 0 failed · 0 skipped`, 29,300 lines, 27.9 lines per check,
349s, exit 0. **The gap between sites and results narrows 18 → 17**, and the one is the new failure
arm — the only edit in this work order that adds a site nothing executes.

*Two of the thirteen were written wrong and the harness said so rather than the app being wrong, which
is worth the line because both mistakes are shapes this file warns about elsewhere. The first compared
a table row's `textContent` — which concatenates its cells with no separator, so five counts arrive as
one unreadable number — where the panel it replaced had laid the same figures out in one string with
its own separators. The rows are read as a LIST of cells now. The second read `record.marks` on a day
the class did not meet: a dropped record is class, date and exception and carries **no marks key at
all** (docs/data-model.md), so the read threw and took the run down at the drop case, on an app
behaving exactly as specified.*

**The preference is asserted TWICE and the pair is the point.** One check reads `planbook_openView`
while the calendar is on screen, which is the half a read-side fix cannot fake — `showView()` collapses
every class screen to `class` as it stores it, so nothing is ever sitting there to restore. The other
reloads from that screen for real and reads which view came back. A build that wrote `calendar` into
the key and also ignored it at boot passes the second and fails the first; a build that stored it
correctly and then restored a month passes the first and fails the second. This is WO-3.5's
"asserted here rather than after a reload" argument with the second half finally built, because
WO-6.6 is the work order where a restored view would have had to decide which month to come back on.

**Six existing checks asserted the opposite of this work order and were INVERTED rather than deleted.**
Five of them counted three tabs — the switcher's own label list, its hook list, the *Scores segment is
a live door* check's `class,assignments,scores`, the detail breadcrumb's four segments, and the walk
that leaves the detail by each tab in turn (which now walks four, because the calendar is a screen a
student's name can be left on) — and the sixth is *the calendar is the sixth VIEW and belongs to no
class … which is what not being a `CLASS_SCREENS` entry looks like*, whose own comment said a build
that added it to that list fails here. That build is this one. Inverting keeps the check honest in both
directions; deleting it would have left the reversal asserted by nothing, and a build that quietly went
back to no tabs and no strip would pass.

**The first run was 6 red of 1039 and five of those six were exactly that bookkeeping** — the tab
counts, found in the order the harness meets them, each one naming the strip it read. **The sixth was
the app, and it is the trap the work order names by name.** `.screen-nav` is `overflow-x: auto`, so at
390px the four-segment strip did not overflow the page — it measured **363 wide inside 330** and
SCROLLED, with the document reporting a clean `390 in 390` beside it. Every page-width check in this
file passes straight through that, and a teacher does not know that control scrolls: the fourth segment
was simply not there. The check that caught it measures the strip's own `scrollWidth` against its
`clientWidth` and prints both, which is the same shape as the *"Days off"* spill from the first iPad
sitting one level out. The fix is `.screen-nav-btn`'s horizontal padding, 14/16 down to **10px**, in
both the base rule and the coarse block of `src/assignments.css` — ~315 in 330, one row,
`min-height: 44px` untouched. **An iPad in portrait was never the failing width**: the same strip
measures 363 in 363 at 834px, which is a fit with no slack at all and the reason the 834 reading was
added beside the 390 one rather than instead of it.

**The second run was 1 red of 1039 and it is the entry worth having: the obvious fix trips a
different check in this file.** The first attempt put the narrowing in `src/assignments.css`'s
existing `@media (max-width: 640px)` block, which is where a phone-width rule belongs — and WO-3.7's
general-form check went red naming it eight times: *no responsive rule declares a property on this
sheet that the gated print block leaves unpinned.* `.screen-nav-btn` lives inside `#detailView`, so a
`max-width` rule touching it needs a `body[data-detail-print]` rule restating the same property, and
that pin would have to be written in whichever sheet owns the class — putting a print-gate rule for
the per-student sheet into the assignments stylesheet. **The check is right and the rule was wrong**:
an unconditional value has nothing to pin, so the padding is one number at every width now. What
this says about the check is that it prices a `max-width` rule at the cost of a pin, which is the
whole point of it — and it caught a rule that could never have reached paper (the strip is
`display: none` on that sheet) alongside the ones that could, because it models declarations rather
than specificity, and says so at its own definition.

**Ten `clickSel` sites moved with the doors, and the two `has()` guards among them are why the count
sentence above is machine-read.** Both authoring panels' 44px blocks in the coarse sweep were wrapped
in a guard on `#homeView [data-dayoff-panel]` — a button this work order deletes. A guard whose
selector stops matching does not fail: both blocks would have vanished from the run with **no FAIL and
no SKIP**, and a green 1037 would have read exactly like a green 1039. That is § *Two rules that
follow* at its most literal, so the guards now name the calendar's own door **and** carry `else skip()`
arms, which is a line a reader can see. The other eight sites are re-routed through one helper —
`openCalendarPanel()`, which shuts anything over the page, gets onto the calendar through the home
screen's Calendar button, and taps the door inside `.panel-title-actions`. Scoped to that wrapper on
purpose: the same two hooks are also inside `#calendarEmpty`, which is `.hidden` on any month with
something on it, so an unscoped selector would click a 0x0 element whenever the month was not empty —
trap 1 met a second way. And `clickVisible()` is now a module-level helper, because *"`[data-view-home]`
is not one element"* had been rediscovered twice.

The other half of WO-6.2's evidence is not here at all: `tools/wo-sweep.mjs` § 17 asserts
structurally that `src/calendar-derived.js` calls none of the writer names on its `WRITERS` list —
the two whole-document swaps, `restoreDocument(` and `adoptRemoteDocument(`, among them since
WO-1.87 — and holds no document mutation in the spellings `MUTATES` reads, and reconciles the review
record's object literal against the six names the acceptance line allows. `MUTATES` is shared byte
for byte with § 24 and was widened by WO-1.87: a chain off `doc` or `d`, dotted or bracketed, with
whitespace allowed at the dot, refused when it is assigned plainly, compoundly or logically, updated
with `++`/`--`, deleted, handed first to `Object.assign`/`Object.defineProperty`/`Reflect.set` and
their siblings, or has one of nine array mutators (`.copyWithin(` among them) called on it. The
harness proves what today's code paths wrote on today's fixture; the grep refuses those spellings
wherever they sit in the file, reached by a fixture or not, which is the difference that matters for
a cache somebody adds later "just for the month being drawn". **It is a fence, not a reading**
(WO-1.85; until then this paragraph claimed the grep proved the file unable to write at all):
`TESTING.md` § WO-1.87 re-ran WO-1.84's probe against the widened pattern, and what still passes is
a write through an alias of the document, a collection or an entry; a write after a call in the
chain (`doc.events.find(…).x = y`); destructuring assignment; a mutator named by a string or
borrowed from `Array.prototype`; a reflective call by another name or with the document not first;
a subscript nested more than one bracket deep; and anything between the parts of a chain that the
pattern does not allow there — a parenthesis, a block comment inside the write, or a line break inside it.

**WO-2.54 moved it from 1034 to 1051**: seventeen call sites in one new section directly under the
WO-2.52 one, none of them inside a loop, of which **one is a fixture-guard failure arm** that never
fires on a green run — so the section contributes sixteen executed results and **the run prints
1067**, measured on the delivered tree: `1067 checks · 1067 passed · 0 failed · 0 skipped`, 29,932
lines, 28.1 lines per check, 364s, exit 0. **The gap between sites and results narrows 17 → 16**, and
the one is that new failure arm.

**The entry worth reading is the eleven checks OUTSIDE the new section that this work order turned red
on a correct app**, in four sections, none of which adds or removes a call site. All eleven had
the same premise: that nothing moves the selected term. `Today` moves it now, and so does an arrival on a
day that no term holds — which is every day of the fortnight this file is being run in.
*(1)* Classes & terms' reload check read *"the open class and the open term survive the reload"*, and
a boot is an arrival, so the term it comes back on is the one nearest today rather than the one that
was tapped. It asserts the **rollover at a boot** now, against a nearest-term walk written out in Node
off `nodeToday` — which had to move up the file for it, one definition moved rather than copied, the
way WO-3.17 moved it once already. *(2)* WO-2.50's section pins its selected term to an **undated**
term so the anchor stays on today; re-entering the class from its home card is an arrival, the arrival
moved the tab to the nearest **dated** term, and six checks then reported columns that were no longer
drawn. That fixture states its premise out loud now — it had been relying on `getSelectedTermId()`'s
fallback to the first term — and restates it after the one control in the section that disturbs it.
*(3)* WO-2.51's band-precedence check pressed `Today` to get the rollover band back; `Today`
**resolves** that band now by moving the tab to the term it was asking for, so the check follows the
press with a real tap on the early term's tab and asserts three states where it used to assert two.
*(4)* WO-2.52's two fixture helpers and both teardowns used `pageDays('today')` as a paging reset
*after* choosing the tab, which walked straight out of the arrangement they were called to set up —
the reset comes first and the tap comes after it. **None of these is the harness being pinned to the
old build**: each one is the same claim re-pointed at what the app now does, which is the shape
WO-2.52 used on the two sections it broke.

**One mutation, and it is the one the work order asked for.** `termNearest()` cut back to the term
that CONTAINS today — the walk into the gap deleted, which is exactly the build this work order
replaces — reads `1067 checks · 1057 passed · 10 failed · 0 skipped`, exit 1, and **which ten is the whole of the
attribution**: nine of the new section's sixteen, plus the repaired reload check one level up. The six
that stay green are exactly the ones about a term that CONTAINS today — the ordinary day, the February
pair — and about a class with no dated terms, which is the build being mutated back to. So the section
is not merely sensitive to the walk, it is sensitive to it **in the half where the walk is new**, and a
reader can tell the two builds apart line by line rather than by a count.

**WO-4.2 moved it from 1051 to 1070**: nineteen call sites in one new section at the foot of the
file — § *"who needs you, drawn"* — none of them inside a loop and **none of them a failure arm**, so
the section contributes nineteen executed results and **the run prints 1086**, measured on the
delivered tree: `1086 checks · 1086 passed · 0 failed · 0 skipped`, 30,566 lines, 28.1 lines per
check, 374s, exit 0. **The gap between sites and results stays at 16**, which is the first entry in
this list to move neither number apart — the fixture-failure path there is a `skip()` rather than a
second `check()`, on the reasoning the sweep's own allowlist gives: a skip is not a pass, and it is
not a result either.

**The entry worth reading is that this section was written after the fact, by a different session
than the one that built the screen it measures.** The dispatch that implemented WO-4.2 was killed by
an API error with its writes on disk and none of its claims made, and the harness was the half it had
left unfinished — in the shape `plans/dispatch-retro.md` warns about rather than in the shape a
half-finished edit usually takes. **The comment had been rewritten and the code had not.** The block
over the class-switcher measurement described, in detail and correctly, a row-counting assertion that
replaced `scrollWidth <= clientWidth` because a wrapped flex container has nothing to overflow and the
old assertion had gone vacuous — and the assertion under it still read `segs.length === 4` and still
compared `scrollWidth` to `clientWidth`. Prose claiming what the code never did, sitting directly on
top of the code that did not do it.

**Ten checks were red on that tree and nine of them were nothing to do with the new screen**: five
strips that hardcoded four labels or four `data-class-screen` hooks, the student breadcrumb that
counted five segments and found the name at index 4, and three of WO-4.1's own engine fixtures whose
hit COUNTS moved when this work order's attendance rules reached them — Fixture B's student is 6 of 7
recorded meetings, which is 85.71% and below the 90% line this work order documents, so
`attendance-below` fires on a fixture written before it existed. Those three were re-cut to find their
hits **by rule id and by direction rather than by index**, because an index there had become a claim
about ordering that neither check was trying to make. **None of the nine was closed by loosening an
assertion**: the 390px reading counts distinct row offsets and proves every segment sits inside the
strip's own box, which is the claim `scrollWidth` was standing in for, and the 834px reading asserts
ONE row so the wrap is proved to be a phone answer rather than a squeeze that fires everywhere.

**The tenth was the one that mattered and it was left red on purpose for a while.** `signalsView` was
not in `VIEW_PLAN`, which is the check that exists precisely to refuse a view shipped without
coverage — and the harness diff for the whole work order was **comment-only**, so the new screen had
none. The cheap exit was a `byHand` entry, and it was refused: `byHand` means *measured in full
somewhere else*, `#detailView` and `#calendarView` earn theirs at the foot of this file, and this one
would have earned nothing. A red run naming missing coverage is worth more than a green one that
stopped asking. The section above is what closed it, and the `byHand` string it now carries points at
that section by name.

**WO-8.12 moved it from 1070 to 1077**: seven call sites in one new section at the foot of the file
— § *"the policy URL is not the app"* — none of them inside a loop and none a failure arm, so the
section contributes seven executed results and the run printed 1093 on the delivered tree:
`1093 checks · 1093 passed · 0 failed · 0 skipped`, 30,753 lines, 28.1 lines per check, 389s, exit 0.
**The gap between sites and results stays at 16.**

**An eighth call site joined that section later the same day and the run now prints 1094** —
*"the policy’s VISIBLE text is prose for a teacher"*, and it is the only check in this file that
asks what a page does NOT contain. It exists because `privacy.html`’s header comment escaped onto
the deployed policy: a literal closing marker written inside it ended the comment 55 lines early,
and 6,236 characters of work-order numbers and `plans/` paths rendered at the top of a public legal
page. **Every policy check written before it asks whether something is PRESENT**, and leaked comment
text adds without removing, so `verify-deploy.mjs` sat at 17/17 throughout and the owner found it in
a browser. Proved by mutation, and the mutation corrected the comment above it: reinstating the
defect leaves the delimiter counts BALANCED at 6 and 6 — the bad line writes an opener and a closer
both — so it is the marker list that goes red and not the count.

**It is the first block in this file that asserts anything about `fetch` interception**, so the
sentence at the head of this section — *"it drives a page, not an installed app, and it has never
seen a service worker"* — is narrowed for the third time rather than left to be read charitably.
WO-8.10 read Cache Storage, which is a window API. WO-8.11 registered a second worker and read the
`controllerchange` the browser delivered. This one navigates an **iframe** at this origin and asks
which document came back, which is the only way to see the defect it exists for: `sw.js` answered
every navigation out of the cache without looking at the path, so the privacy policy — a URL Google
fetches during OAuth verification — rendered the gradebook on every device with the worker installed.
Still nothing here installs an app.

**The instrument is this file's own static server, not the page**, and that is the part worth
lifting if a later block asks a similar question. Both navigations render a document, and from
inside the browser one served out of Cache Storage and one fetched over the network are the same
bytes and the same DOM — there is nothing to measure. So the server records every path it is asked
for (`SERVED`, declared beside it), and *"the policy went to the network"* and *"the app did NOT"*
are two readings of that one list. The second is what stops the block passing on a build that
deleted the navigate branch rather than fixing it, which is the mutation that proved it.

**Every navigation carries a unique query string, and that is not decoration.** The harness has
already loaded `/index.html` once by the time this block runs and this server sends no cache
headers, so a repeat of a URL the browser has seen can be answered out of its own memory cache —
which would have this block reporting "Cache Storage" about the wrong cache. A URL with a fresh
query has never been seen. The worker is unaffected: it compares `url.pathname`, and the server
strips the query before it looks for the file.

**Two mutations, on the tree the green run was measured on.** The pre-WO-8.12 branch — every
navigation answered from the cache — turns **2 of the 1,093 red** (`1093 checks · 1091 passed ·
2 failed`, exit 1), and the detail line is the defect in the teacher's own words: at the policy URL,
`title = "Planbook"`, `h1 = "Planbook"`, *the app's #homeView present in that document = true*,
`sections = 0`, and **0 requests for `/privacy.html`** reached the server. Deleting the navigate
branch outright — the fix that overshoots — turns a **different** one red and only that one
(`1093 checks · 1092 passed · 1 failed`): `1 request(s) for /index.html`, the app's own document
fetched over the network, which is the offline launch gone. **Both of the policy readings stay green
in that second run, and so does "the app's own navigation still lands on the app"** — online, with
nothing intercepting, everything works. That is precisely why the `SERVED` reading is in the block:
a section that could only see the first mutation would have called the second one a fix.

**WO-7.1 moved it from 1078 to 1100**: twenty-two call sites, none of them inside a loop and none a
failure arm, so the section contributes twenty-two executed results and the run prints 1116 on the
delivered tree: `1116 checks · 1116 passed · 0 failed · 0 skipped`, 31,394 lines, 28.1 lines per
check, 378s, exit 0 — re-measured 2026-08-24 after the wording fix below, and **the figures here are
the summary's own**: lines-per-check divides by the 1116 results, not the 1100 sites, which is a
distinction easy to lose and worth one clause. **The gap between sites and results stays at 16.**
**All twenty-two are in one new section at the foot of the file** — § *"the drive sign-in"*.

**One further check changed and is deliberately not in that twenty-two: the pre-existing "modal
controls measure >=44px on a coarse pointer" check was re-cut IN PLACE** — one call site before and
one after, with the three-way split carried inside its condition and its detail line, so it moved the
recorded number by nothing at all. *(This paragraph read "twenty-three call sites … and the
twenty-third is the pre-existing check, split in place" until 2026-08-24, and both halves of that
were wrong: the start was 1078 rather than 1077, and a re-cut in place is not a site. The arithmetic
is the check on the prose — 1078 + 22 = 1100, and a twenty-third addition would have made it 1101.)*
**WO-4.4 moved it from 1100 to 1126**: twenty-six call sites, all of them in one new section at the
foot of the file — § *"behaviour & note logging"* — and the run prints 1141 on the delivered tree:
`1141 checks · 1141 passed · 0 failed · 0 skipped`, 32,219 lines, 28.2 lines per check, 390s, exit 0,
measured 2026-08-24. Two of the twenty-six sit behind fixture guards that report `ok:false` through
the same call site rather than skipping it, so all twenty-six fire on a green run.

**The gap between sites and results moved 16 → 15, and the missing result is not in this section.**
1116 + 26 would print 1142; the tree prints 1141, so one result that fired on WO-7.1's tree does not
fire on this one, somewhere in the pre-existing file. **It is recorded here unexplained rather than
given a reason nobody measured** — the likeliest suspect is a pass that was conditional on the
behaviour rule still being inert, which is the one thing about the old tree this work order changed
out from under the rest of the file. Worth one grep the next time this file is opened; the number
above is the run's own either way.

**Two shipped checks were re-cut in place and neither moves the recorded count** — one call site
before and one after, the same posture WO-7.1's coarse-pointer check took. WO-4.2's *"the behavior
rule is inert until WO-4.4 and the screen says so in words"* now asserts that `inertRules()` is empty
and that the notice went **because the rule landed** rather than because a screen stopped drawing it —
deleting it would have retired the only reading that separates those two builds. WO-2.26's *"last in
the right-hand column"* moved because the log card is under the hall-pass card now.

**WO-4.3 moved it from 1126 to 1141**: fifteen call sites, all of them in one new section at the
foot of the file — § *"the praise column, drawn"* — none inside a loop and none a failure arm, so all
fifteen fire on a green run and **the tree prints 1156**:
`1156 checks · 1156 passed · 0 failed · 0 skipped`, 32,850 lines, 28.4 lines per check, 384s, exit 0,
measured 2026-08-24. **The gap between sites and results stays at 15** — 1141 + 15, the same offset
the block above ends on, so the unexplained result that went missing at WO-4.4 is still missing and
still not in either new section. The one grep that block asks for is still owed.

**Two mutations, both reverted, and they redden different halves of the section.** Ranking the praise
column by the current GRADE instead of by the delta — `orderPraise()` cut to a sort on `row.grade`,
which is the build `plans/ROADMAP.md` Phase 4 exists to refuse — reads `1156 checks · 1152 passed ·
4 failed`, exit 1, and **which four is the whole of the attribution**: the B−-outranks-an-A ordering,
the perfect-record student sorting last, the row's own children census, and the rule-chip check whose
expected names come out of that order. Sampling the turnaround at TODAY instead of at
`through − 21 days` — `shiftDays(through, 0)` inside `concernAsOf()`, which is a build that has the
rule registered and can never fire it — reads `1156 checks · 1151 passed · 5 failed`, exit 1: the
turnaround check itself, the sentence sweep (which names all five praise rules), the both-columns
card, the fortnight comparison, and the ordering check whose fifth row was the turnaround student.
**Neither was reverted with `git checkout` over unstaged work** — the tree was staged first, which is
the trap that has cost this repo an afternoon before.

**WO-1.26 moved it from 1141 to 1141**, and that is the entry: the harness was split into
`tools/verify-shell.mjs` plus sixty files under `tools/verify/`, and **the tree prints 1156**:
`1156 checks · 1156 passed · 0 failed · 0 skipped`, 34,066 lines, 29.5 lines per check, 383s, exit 0,
measured 2026-08-25 against a pre-split reading of `1156 checks · 1156 passed · 0 failed · 0 skipped`,
32,853 lines, 28.4 lines per check, 394s, exit 0 taken on the same machine an hour earlier. Not one
call site was added or deleted, the `SKIP` count is 0 on both, and the gap between sites and results
stays at 15. **The lines figure is the whole harness now** — the entry file plus every module the run
imports — because measuring only the entry after a split reports a smaller number that is not a truer
one; the summary sums the same explicit list it runs. The 1,213-line rise is the sixty file headers,
their `import` lines and their `const { … } = h;` lines, and nothing else. Where a new check goes is
§ "Driving a browser over CDP" above, first subsection; why the split happened is
`plans/verification-tooling.md` § "Splitting the harness, 2026-08-25 (WO-1.26)".

**Four shipped checks in § who needs you were re-cut in place and none of them moves the count.**
`signalsModel()` gained a second column, so `m.rows` is `m.concern.rows` in three of them; the fourth
is the rule-chip census, which now reads FIVE rules over that fixture rather than four — Lena and
Nils are present at all nine of its recorded meetings, which is a praise hit at 100%, and the chip
counts are asserted as an exact map rather than as *every count is one*, because that shape could not
tell a praise rule that fired twice from one that fired once.

*(**Four of this section's own checks were wrong when it was first written, and all four were caught
by running it.** Three were the harness's own bugs: a `.log =` remover token that went red on the
create-on-first-write guard CLAUDE.md mandates; a print check reading `textContent`, which cannot tell
a CSS-hidden card from a drawn one and so contradicted the 0px height measured beside it; and a CSV
check that stringified `studentCsv()`'s `{ name, text }` return, searching the fifteen characters of
`[object Object]` for a subject and finding none — a clean negative against an empty haystack, caught
only by the length floor that check carries for exactly that reason. **The fourth was a real defect in
`src/log.js`** and is the one worth keeping: see the tie-break note at `entriesOfKind()`.)*

That one is the entry worth reading, because it is the first time a modal in this
app has held a control that comes and goes with a state, and the check's premise had been *every
button inside an open overlay is on screen.* The About modal now draws **Connect** or **Disconnect**
and never both, so one of the two is always `.hidden` and measures 0x0 inside an overlay that is
open — which reads exactly like a failed touch target. **It went red on the first run of the delivered
tree, and it was right to**: the premise was gone, not the rule. Filtering on size alone would have
been trap 8 — a sensitive check quietly measuring less — so the set is split three ways and all three
are asserted: what is DRAWN clears 44, what is `.hidden` is **named in the detail line rather than
silently dropped**, and a 0x0 control carrying no `.hidden` class still FAILS as a collapsed layout.
`src/modal.js`'s own `focusablesIn()` draws the same line for the same reason. Nothing left the run:
both controls are measured in the state each is actually drawn in, by two of the new sites.

**The new section is shaped by one fact stated at its top: the success path of the handshake is
unreachable from this file and always will be.** No headless browser has a Google account, a Google
session or a consent screen, so *"a sign-in completes"* and *"the consent screen shows exactly one
scope"* are 👤 lines against `https://localhost:8443` — the only origin `hostAllowsSignIn()` accepted
until WO-7.4 added the deployed `planbook.hwgteach.com` on 2026-09-25 — and no
run here closes either. What the section does instead is take everything around them, and it is most
of the risk. **Five sites are static, in Node**: the scope string occurs exactly once in all 54 files
the app itself *runs* — `index.html`, `sw.js` and all of `src/`, which is not the same set as
"everything the browser loads": `privacy.html` is served, names the scope in prose, and carries no
script, so nothing on it can ask for anything — and it is the only `googleapis.com/auth/` string of
any kind in any of them (which is
what makes "one scope on the consent screen" a property of the code, since Google prints one line per
string requested); no served file *uses* `client_secret`, `refresh_token`, `access_type`,
`approval_prompt` or `grant_type`; `src/auth.js` reaches no storage that outlives the page and imports
exactly one module; the GIS library is in no precache list and in no `<script>` tag; and
`src/shell.js` is the only importer of `src/auth.js` anywhere in the app — which is the half of *"every
feature outside this phase works identically signed-out"* that a green run cannot give, because a run
proves the app works signed-out and says nothing about whether signing in would change anything.

**`acceptTokenResponse()` is the seam the rest of it goes through, and the argument is
`backup.restoreFromText()`'s exactly**: a page cannot be handed a real file, a page cannot be handed a
real Google token, and everything after the arrival is the same code either way. Through it: a token
is held as exactly three fields and is in no storage that survives the page — localStorage,
sessionStorage, cookies and the year document all searched for the live token; a response carrying a
refresh token, an id token and three extras leaves the session at those same three fields, **which is
the one edit that would break the sixth acceptance line and pass every grep in this file**; and a
grant of `spreadsheets` is refused outright rather than held.

**Token expiry is driven in three seconds rather than an hour**, and that is the shape of the fifth
acceptance line a desk can reach. `signedIn` is computed from the clock on every read and stored as no
flag anywhere, so a token seeded with 63 seconds of life reads as signed in and then — with no code
running, nothing dispatched and nothing polled by the app — reads as signed out the moment it crosses
the one-minute freshness margin. The panel opened on it says *not connected* rather than reporting an
hour it no longer has, and the document's fingerprint is identical across the whole thing. The real
hour, and the silent re-auth after it, stay 👤.

**Two sites are taps on the real buttons, and the second one is asserted as the union of two
outcomes on purpose.** Disconnect talks to nobody, so it is driven end to end: one tap, signed out,
document byte-identical. Connect talks to Google, and this run cannot know whether it can reach it —
so what is asserted is that the tap **left the resting line** (for either *"Waiting for Google…"* or a
sentence naming what went wrong) and signed nobody in. Demanding one particular message would be a
check that goes red about the network rather than about the app, which is trap 8 again. On the
delivered run the line read *"Waiting for Google…"* and one GIS `<script>` tag had appeared.

**That number is a count of lines, and since WO-2.22 that is a check rather than a premise.** The
sweep pushes one entry per *line* that holds a call, so what it asserts equals the number of calls
only while no line holds two — and a second call appended to a line that already has one is the one
edit that moves nothing: no new line, so the count does not budge, the comparison above passes, and
the sentence above goes quietly wrong. A second clause in the same section now asserts that no
call-site line holds a second occurrence, and names the line when one does —
*"tools/verify-shell.mjs:495 hold(s) more than one `check(`"*, from the mutation that proved it, with
the count clause still green in that same run at the 596 of the day, which is the proof it is not
vacuous: an append adds no line. Counting occurrences into the number itself is the wrong fix, refused:
`check(` also turns up in trailing comments and in the harness's own quoted prose, and the comment
filter excludes whole comment lines rather than trailing ones, so occurrence counting trades a
hypothetical undercount for a plausible overcount and a false red. **A missing `tools/verify-shell.mjs`
or `tools/README.md` is a `FAIL` there too, since WO-2.22** — it printed a `REVIEW` and exited 0 until
then, and a vanished harness is not a decision anybody is being asked to make; it is the one condition
under which every claim that section makes is void.

**Call sites and executed checks are permanently unequal, and the gap is not a list of things somebody
could go and name.** It is 808 − 824 = **−16** on this tree, and WO-2.38 is the whole of that sign:
three call sites, two of them loops — nineteen mutation cases and two retirements — so twenty-two
results came out of three lines, which is the second bullet below arriving in bulk. It was
713 − 710 = **3** when this paragraph was last brought up to date: WO-3.8's eighteen sites include two
fixture-guard failure arms a green run never reaches, which is the first bullet below and moved the
gap by two. It was 695 − 694 = 1 after WO-3.6 (nineteen sites, two arms, seventeen results — that
work order moved the gap by two as well, and this paragraph was not updated for it at the time; the
number below it was `676 − 677` for two work orders and is corrected here). **It was 676 − 677 =
−1 at WO-2.25's second correction round**, and that sign was the point: that round added **one** call
site producing **three** results — a single `check()` inside a loop over the three print gates — so
the executed count had overtaken the call sites for the first time in this file's history. A negative
gap is the second bullet below outrunning the first, and nothing more. It was 675 − 674 = 1 before
that round (WO-2.25's thirteen added and one deleted are
all literal sites outside any loop, so both numbers moved by the same twelve and the gap did not
budge for a sixth work order running; 659 − 658 = 1 at WO-3.9, and 637 − 636 = 1 before it — whose
twenty-two sites produced exactly twenty-two results, by the same coincidence WO-2.6's eighteen did
and for the same two reasons at once: one fixture-guard arm a green run never reaches, and one call
site inside a two-pass presentation-mode loop that fires twice — 629 − 628 = 1 before WO-1.15,
627 − 626 = 1 before WO-3.7's correction round,
599 − 598 = 1 immediately before WO-3.7,
596 − 595 = 1 before WO-2.24 and
592 − 591 = 1 before WO-3.12 — the four sites WO-3.12 added and the three WO-2.24 added each execute
exactly once, WO-3.7's twenty-eight produced exactly twenty-eight results by the same accident
WO-2.6's eighteen did, its correction round's two are two more literal sites outside any loop, and
WO-1.15's eight are eight more of the same — its presentation-mode loop is in the harness's own Node
half rather than around a `check()`, which is why eight sites made eight results — so
the gap itself has not moved in five work orders), it was
589 − 582 = 7 before WO-2.21, and it was
560 − 554 = 6 at WO-2.19; what
follows is the WO-2.19 instrumentation, which has **not** been re-run since, so treat the three
counts in it as the measurement of that tree rather than of this one. **WO-2.21 moved it by six in
one go**, which is the second bullet below arriving in bulk rather than anything new: two of its three
call sites sit inside a loop over the views enumerated from `<main>`, and four views turn two sites
into eight results. A gap of 1 is not a harness that has become tidier; it is two unrelated
quantities that happen to be passing each other. The gap moved by one at WO-3.17,
because that section added one fixture-guard failure arm — the first bullet below is the shape of it.
**It did not move at WO-2.6, and that is a coincidence of both mechanisms below firing at once**: that
section added one fixture-guard arm a green run never reaches AND one call site inside a two-pass loop
that fires twice, so the eighteen sites it added produced exactly eighteen results. Nothing about the
reasoning changed. 560 − 554 = 6 reads like six unreached branches; the work order that
booked this check reasoned its way to *"roughly 541 call sites against 537 executed — four sites that a
run does not reach"* on the same arithmetic, and both numbers are a coincidence of two unrelated
quantities. Measured by instrumenting a throwaway copy of the harness — `new Error().stack` inside
`check()`, executed line numbers diffed against the grep — a green run on this tree fires **532
distinct call sites**, of which **10 fire more than once** (22 extra results, one site 10×), and
**28 never fire at all**. 532 + 22 = 554. The two corrections cancel to 6 by accident.

- **The 28 that never fire are all one shape: the failure arm of a fixture guard.** `if (!plant.ok)
  check('the WO-3.5 fixture is real…', false, plant.why)` — grep the harness for `if (!plant.ok)`, or
  for that check's own name, `the WO-3.5 fixture is real: a class of 25 with case 1's three weighted
  categories` (cited as `tools/verify-shell.mjs:12532` until WO-2.39, by then thousands of lines
  short of it) — and `:4814`, `:6708`, `:10143`, `:12632` and the twenty-three like them, which are
  line numbers on the WO-2.19 tree this instrumentation was run against rather than on this one, per
  the paragraph above, and are not re-resolved here. They exist so that a fixture
  that did not arrive is announced as a red check rather than as a section that quietly did not run,
  which is this file's oldest rule. **A run in which one of them fires is a run in which something is
  wrong**, so "call sites a green run does not reach" is a description of the harness working.
- **The 10 that fire more than once are `check()` inside a loop** — once per viewport, per
  orientation, per note code: `:11557` runs ten times across the note-panel matrix, and `:11269`,
  `:11296`, `:11332` and `:11338` three times each across three window sizes. One call site there is
  ten lines of output, and no grep can see that.

So the sweep asserts the call sites and this paragraph states the executed count beside it, rather
than a check that passes when two different numbers are close. **If you add a check, both numbers
move and neither moves by the same amount**: the sweep will tell you the first one by name, and the
second one comes off the summary line of a run.

**`verify-shell.mjs` does not assert its own summary against this file, and that is a decision rather
than an omission.** WO-2.19's implementer proposed it as the obvious follow-up — eight lines at the
foot of a run, and the executed count is the one number in this system that nothing watches — and
WO-2.22 refused it on two grounds, written down here so the next reader who spots an unguarded number
does not re-propose it. **First, a red `verify-shell.mjs` run means the app is broken.** In week one
of a live term that signal has to stay clean enough to drop everything for, and making it also mean
*"a sentence in a README is stale"* spends the one alarm that must not be second-guessed. **Second,
the hole is already mostly closed, sideways.** §11's own failure text says in as many words to update
the recorded call-site count *and the executed-check count in the paragraph beside it*, from a run
rather than by arithmetic — so every event that makes the executed count stale, a check added or a
check removed, trips the sweep and hands the reader both numbers to go and fix. What is left uncovered
is somebody editing the executed count wrongly while touching no check at all, which is not the
failure that happened three times.

**Nor does the sweep check a SECTION header's count against the checks underneath it, and that is
WO-1.18's answer rather than its omission.** That work order fixed one — the **WO-1.15** block's own
header in `verify-shell.mjs`, which opened *"Seven checks, and the fixture is the whole argument"* over
eight, correct when it was written and stale before its own commit landed. (It reads *"Eight checks…"*
now, and grepping that phrase is how to find it. This sentence cited `tools/verify-shell.mjs:1869`
until WO-2.39 — the line WO-1.18 changed the one word on, right when it was written, and some nine
hundred lines above the header today: the reference outlived what it pointed at by four work orders,
which is the ordinary way one of these dies.) WO-1.18 then asked whether the drift is mechanically
catchable, since §11 already counts `check()` call sites per line. It is, in the sense that a grep can
produce a number; it is not, in the sense that the number would be right.

**Finding the two sentences is the easy half, and an early draft of this note spent its best argument
there.** The worry was decoys: 43 lines in the file mention a number of checks, and only two of them
are headers — the rest are relative references (*"the two checks above"*), scars (*"cost four checks in
the section below it"*), and summary lines quoted out of a run (*"766 checks · 764 passed · 2 failed"*).
But a check has no reason to read those lines. Anchored to the 50 banner lines and the three lines under
each, the candidate set is exactly two, measured 2026-08-15: the WO-1.15 block, and WO-1.17's. Recorded
because it is the measurement most likely to be re-proposed as the obstacle, and it is not one.

**What kills it is that a section has no machine-readable end, and that its header counts meaning
rather than syntax.** The WO-1.15 block is nested inside `backup & restore`, and what terminates it is
a check *named* *"the WO-1.15 fixture is put back byte for byte, so the sections below inherit
nothing"*. Banner to banner — the only boundary a grep has — that stretch contains 19 `check()` call
sites against the 8 the header is about, so the check's first act on the very defect it was written for
would be to demand seven be changed to nineteen. The second header shows the same fault from the other
side: WO-1.17's opens *"FOUR CHECKS AND A FIXTURE GUARD THAT NEVER FIRES ON A GREEN RUN"* over five
call sites and is precisely right, because it is counting what the checks *are* and saying so in its
own text. A call-site comparison scores the one header in the file most careful about its own arithmetic
as the wrong one. Both are the sweep's oldest failure shape, the one its header warns about twice: a
green-looking wrong answer, and a check that cries wolf and is turned off within a month.

**The escape exists and was rejected on cost, which is the honest reason rather than impossibility.**
Give sections a machine-readable end — a closing marker, or a declared count in parseable form — and
the inference problem becomes bookkeeping that works. It is also a convention retrofit across 50 banners
in a file with no build step and no parser, to catch a defect that has occurred once and cost one word
to fix. If that ratio ever changes, this is the design to reach for.

**Emitting a `REVIEW` instead of a `FAIL` was the near miss, and it was refused for what it costs the
channel.** The sweep's two standing REVIEWs are read and dismissed on every run, which is affordable
because there are two of them; a third, permanent, over two comment lines spends that. What is left
uncovered, said out loud so nobody over-trusts it: a section header that miscounts stays something only
a reader catches — the one known instance was found by the WO-1.15 verifier on 2026-08-12 while reading
the section for another reason, and the fix was a word. §11 goes on watching the number that has
actually rotted three times, which is the file's total and not a section's.

**A cross-reference between the two harnesses is a claim, and it can be false.** `wo-sweep.mjs` is
**22 checks** — the newest, WO-2.48's, sits in the same section as the one before it and asks the
question that section could not ask about itself: **who ought to be on the list.** It derives the set
of `tools/*.mjs` carrying either a top-level `function assertOutsideRepo(` or a temp-dir sandbox
(`mkdtemp`, or `mkdirSync` in a file that also reaches for `tmpdir()`), diffs it against the two
declared arrays, and FAILs in **both** directions and on a scan that matches nothing — because the
cheapest way to silence the check below is to delete a file from `COPIES`, which goes green while
removing the coverage. Two lists rather than one: the guarded set, and an `EXEMPT` set whose single
entry is `verify-shell.mjs` with the written reason it does not need a guard (`mkdtemp()` gives a
fresh unique directory and the only removal is of that same directory, so the worst case is a stray
folder rather than the deletion of something that existed first). **A file in neither list FAILs**,
which is what makes adding a fourth script a deliberate act — and the harness is exempt rather than
guarded because a check that raises an alarm should not also perform what the alarm asks; if that
removal is ever pointed at a path the harness did not create, the reason string is where a reader
will look. It narrows the unwatched set and does not close it, which is written out at the check:
a guard under another name, or a sandbox spelled some third way, is invisible to it. WO-2.47's check,
the one it feeds, asserts that both copies of `assertOutsideRepo()` still
case-fold on win32, in `wo-gate.mjs` and in `codex-invoke.mjs`. It lives here because the two copies
are duplicated on purpose and neither can make a claim about the other; it FAILs rather than REVIEWs on
a missing file, a renamed function or a pattern that has stopped matching; and it is **textual**, so
what it catches is the fold being deleted and not a fold applied wrongly — which is written out at the
check itself, because a reader who takes it for behavioural coverage of `codex-invoke.mjs` has taken it
for the one thing nothing in this repository does. It was **20 checks** after WO-1.17, whose own check
reconciles the backup nag's collection list against the
document sketch in `docs/data-model.md` — `hasSomethingToLose()` in `src/backup.js` now carries two
lists, `CONTENT_COLLECTIONS` (each key paired with the counter its documented shape needs) and
`NOT_CONTENT` (every other top-level key with the reason it is not something a teacher would miss),
and between them they must name exactly the sketch's top-level keys. It is the mechanism that half of
that work order asked for: the enumeration used to be a sum of `count()` calls kept in step with the
documentation by remembering, WO-2.8 added two collections that never reached it, and the nag went
silent on a document whose only content was grades or hall passes for six days before a verifier
happened to read the line. **What it catches is the omission; what it cannot catch is a wrong
decision** — an entry parked in `NOT_CONTENT` with a plausible sentence beside it passes, which is
the intended split and is written out at the check. It also asserts the counter against the
documented shape, because `count()` over the `scores` object answers 0 for a full gradebook and
"add `scores` to the sum" is the fix that looks right and changes nothing. The check before it reads
`_headers` directly and requires active `no-cache`
stanzas for `/sw.js`, `/index.html` and `/`, without widening either of the sweep's general file
gates. It proves only what the file asks for; `verify-deploy.mjs` is what proves the header actually
binds on the host. The three checks added at WO-3.2's follow-up exist because this file's sibling
had already written down that they did. The letter-grades section of `verify-shell.mjs` said its
fourth acceptance line — *there is no rounding code anywhere* — "is a grep, made in
`tools/wo-sweep.mjs`", at a point when the sweep had no rounding check of any kind. The line had been
settled by hand once, in the dispatch, and the comment quietly promoted that reading into a standing
guard. Nothing was measuring it, and the next person to propose a "round to nearest whole percent"
option would have been told by two files that something was watching.

The lesson generalises past this one comment: **the two harnesses can only point at each other for
checks that exist, and neither one can see the other's absence.** `verify-shell.mjs` cannot tell that
a grep it defers to was never written, and the sweep does not read the harness's prose. So a sentence
of the form "this is checked over there" is exactly as load-bearing as a check and exactly as
unverified as a comment — write it only after running the thing it names. This is the WO-1.10 CACHE
miss in a new register: not a rule nobody enforced, but a rule the record said was enforced.

**The 22 above is deliberately unguarded, and the asymmetry is the reason §11 was worth building for
the other file and is not worth building for this one.** Nothing greps this sentence the way §11 greps
the harness's count, and it does not need to: the sweep prints its own true figure on the summary line
of every run — `22 checks` on this tree — in about a second, in
front of the only reader who would care, who is by definition already running it. `verify-shell.mjs`'s
count is different in kind, because confirming it costs a three-minute browser run that nobody spends
to settle a sentence in a README, which is exactly how that line went stale three times (WO-1.5,
WO-2.18, WO-3.5). A stale figure here is corrected for free by the next person to run the sweep; a
stale one there survives until somebody instruments a copy of the harness. So when you add a check to
the sweep, **do not increment this number by arithmetic** — run it and copy the summary line, which is
the same instruction §11's own failure text gives about the two numbers it watches.

**Point into the harness by its own words, not by a line number — WO-2.39, and it is the third work
order in a row to pay for this.** Three of this file's `:NNN` pointers into `verify-shell.mjs` were
wrong by 3,522, 3,781 and 3,807 lines as WO-2.39 measured the tree it delivered, and a fourth by 920 —
all four having survived WO-2.35 re-pointing two and WO-2.36 re-pointing six. **A pointer that is off by
three thousand lines does not read as stale; it
reads as a pointer**, and the reader who follows it lands in unrelated code and concludes they have
misread this document. Worse, two of the three re-resolutions done by hand on the way in were *close
enough to look right* — eleven lines above the `check()` a reference named, and the `categories:` line
of a fixture rather than the student the reference was about — so even a careful correction lands the
reader in the neighbourhood instead of on the thing. So: **name the referent in the target file's own
text** — a unique identifier, a check's quoted name, a literal line of code — and let the reader
grep. `else check(` lands a grep on its two sites in 22,000 lines;
`doc.students.push(person('wo38-s1', 'Ashdown'`
occurs once. *(The first example read “occurs once” until WO-8.14 put a second `else check(`
beside the first. **The referent did not rot** — the grep still lands on the code it names — but the
count written beside it did, in the section arguing against counts. Name the text; do not number it.)*
Those cost a keystroke to follow and cannot rot with an insertion, and they fail *loudly* when the code
they quote is reworded: an empty grep says "this is gone, go and look", where a wrong number says
nothing at all. It is what several comments inside `verify-shell.mjs` already do — the marking-keys
read holds `guardAnchor`, a **string** carrying the line it looks for, and that comment has outlived
every number written near it. **A sweep clause was considered and refused**, because a check can only
assert that the named line exists, and all five references WO-2.39 fixed pointed at lines that do:
the reasoning, and the version of the check that would not be vacuous, are in
[`../plans/verification-tooling.md`](../plans/verification-tooling.md) § "The `:NNN` pointers into the
harness are anchored by text". Where a number is genuinely the subject — a quoted failure message from
a mutation run, a measurement of the tree as it was that day — it stays a number, because it is a
record of a reading and not an instruction to go and look.

**595 at WO-3.12**, measured the same way: `595 checks · 595 passed · 0 failed · 0 skipped`, 14,295
lines, 24.0 lines per check, 194s. Four checks land inside the grade engine block (WO-3.4)'s own
section — case 8's third direction, and cases 13 through 15 — closing the gap that section's own
header named as an explicit follow-up: cases 1-12 are all one class, one term, one student, so an
engine that dropped `classId`, `termId` or `studentId` entirely passed every one of them, and the
only unbalanced-weight fixture used integer weights, which cannot expose the `formatWeight()` bug
WO-3.4's correction round fixed. Four mutations, three of them isolating cleanly and the fourth not,
all reverted and tabulated in `TESTING.md` § WO-3.12.

**The `studentId` mutation is the honest exception, in the WO-2.18 shape.** Dropping the `classId`
and `termId` filters in `assignmentsFor()` (grep `src/grade-engine.js` for
`assignment.classId === classId` — one hit, the first of the two filter lines; cited as
`src/grade-engine.js:35-36` until WO-2.43, 2026-08-17, by then nine lines above them, on the tail of
a comment and `numberOrZero()`) each turned exactly one check red, because the WO-3.5 fixture this
harness already drives is one class and one term — nothing else in that document could spuriously
qualify once either guard came off. Dropping the `studentId` lookup in `scoreCell()` (grep the same
file for `hasOwnProperty.call(byAssignment, studentId)` — one hit; cited as `:41-42` until WO-2.43,
2026-08-17, by then ten lines above it and on `assignmentsFor()`'s own signature, which is the miss
this row was booked for: a pointer landing the reader on the *other* function this sentence names
reads as plausible rather than as broken) is different in kind: it corrupts every student's cell
in ANY multi-student document, and WO-3.5's own 25-student grid is exactly that, so the same mutation
that proves case 15 also reddens four of WO-3.5's own checks — the ones that already ask
`weightedClassGrade()` for one named student's grade on a real, rendered screen. That is not case 15
measuring nothing; the check goes red on the mutation it names. It is that the argument is load-bearing
enough that this harness was already watching it, from a different section, through the real grid
rather than through a hand-built fixture — five red, not one, recorded as five rather than smoothed
into "the proof worked," because a mutation that reddens more than its own check is not the clean
isolation the other three gave and the honest count is worth more than a tidy one.

**598 at WO-2.24**, measured the same way: `598 checks · 598 passed · 0 failed · 0 skipped`, 14,398
lines, 24.1 lines per check, 193s. Three call sites, three results, none of them in a loop — and they
are the first checks in this file to open the term editor, the days-off form and the student editor's
plan panel in order to read a computed *style* off a field rather than to drive it or measure its
box. Each asserts that the one
`input[type="date"]` reset in `src/shell.css`'s BASE section is live as a computed `appearance` on the
date fields that have no copy of that rule of their own: the term editor's *Starts* and *Ends*, the
days-off *From* and *To*, and the plan *Review date*. WO-3.17's pair keep an identical declaration in
`src/assignments.css` on purpose, so they were the only date fields anything here had ever read a
*style* off — which meant the shared rule could be deleted as a duplicate and all 595 checks stayed
green. Three things about them are worth knowing.

**They read a computed style and not a height, and this is where that stopped being an argument.**
The defect the rule fixes is a squat field on iOS, so a height is the obvious thing to measure — and
these fields have in fact been measured for 44px since WO-2.21, when the coarse sweep started opening
these three dialogs; two of those three check messages say *"date fields included"* in as many words.
It makes no difference, because the measurement cannot fail for this: the engine applies an author's
`min-height` to a date input whether or not anything has told WebKit to stop painting the control. On
the deleted-rule run those three sweeps were **green** — `measured 22 · 13 · 18; under = []` — in the
same run where the three checks below went red. `appearance` is the value that moves, `none` with the
rule in the cascade and `auto` without it, so it is what the guard hangs on. Nothing here claims the
field is the right size on glass; that stays a 👤 line in `TESTING.md` § WO-2.23 forever, and the
shared reader prints no box dimensions at all, so that a number in a detail line cannot quietly
become part of the claim.

**Being open is asserted rather than arranged for.** All five of those
fields sit inside `.hidden` dialogs at rest and `getComputedStyle` answers just as happily for a
`display: none` node, so each call carries its caller's own evidence that the surface is up — the
modal's `hidden` class for two of them, and `hidden` false with `aria-expanded` true for the support
panel — plus the element laying out a client rect and matching the expected field count. A selector
that stopped matching is a `FAIL` and never a vacuous `every()` over an empty list. The reader never
touches `.value` either: one of the three fields is the plan review date, and no detail line out of
`tools/` may carry what a teacher typed into it.

**The guard was watched failing before it was written down.** Deleting the rule from `src/shell.css`
and re-running turns exactly these three red and nothing else — `598 checks · 595 passed · 3 failed`,
exit 1, each detail reading `appearance auto, -webkit-appearance auto` and naming the sheet the rule
belongs in. The 595 that stayed green are the reason the work order existed. Tabulated in
`TESTING.md` § WO-2.24; the rule was restored and `git diff -- src/` is empty.

**628 at WO-3.7**, measured the same way: `628 checks · 628 passed · 0 failed · 0 skipped`, 15,480
lines, 24.6 lines per check, 207s — thirty call sites, thirty results, of which twenty-eight landed
on the first pass (`626 checks · 626 passed`, 15,311 lines, 205s) and two on the correction round
below. **The gap did not move — which is the WO-2.6 coincidence happening a second time** rather than
anything new: the section carries one fixture-guard failure arm a green run never reaches (`if
(!plant.ok) check('the WO-3.7 fixture is real…')`) and one call site inside the two-pass
presentation-mode loop that fires twice, so the two corrections cancel exactly. Worth knowing before
the next reader reads a gap of 1 as a harness that has become tidier.

**Two of those twenty-eight could not be made from a stylesheet review, and one of them is why.** The
printed sheet is measured by **stubbing `window.print()` and taking the snapshot inside the stub**,
under `Emulation.setEmulatedMedia: 'print'` — so the reading happens at the instant the app asks to
print, with no race against the 500ms attribute release. It reads **box heights as well as computed
`display`**, and that distinction is load-bearing: the computed display of an element inside a
`display: none` ancestor is its own value, not `none`, so asking the nav strip for its `display`
reports `flex` on a build that is behaving perfectly. What it does not have is a box. The stub also
**reports that it took**, because a `window.print` that was not writable would produce no snapshot at
all and the check would read *"the printed page is missing its header"* over a build whose printed
page is perfect.

**And that guard earned itself on the first correction round.** The Print button reached
`printDetail()` — `{"ok":true,"label":"🖨 Print this page"}` — and `printCalls` was still 0, because
the page threw `Cannot access 'detail' before initialization`: `src/shell.js` imports
`src/detail.js` as `detail`, and a `const detail = e.target.closest(…)` further down the *same*
delegated click listener put the whole arrow body inside that local's temporal dead zone. The two
hooks 100 lines above it threw before they could run. Without the `attrRightAfter` / `printCalls`
fork in the detail line, that reads as a CSS defect in a print block that is correct. The local was
renamed; the module keeps the name.

**And then the print pass was found measuring a width no printer has, which is trap 10 below and the
reason two more checks exist.** Everything above snapshots the sheet at the 1280px the section's own
`setDeviceMetricsOverride` set; `setEmulatedMedia: 'print'` switches the media *type* and relayouts
nothing, so every `max-width` query in the app was still resolving against 1280 while the sheet was
being read. A page box is narrower than that — Letter at `@page { margin: 10mm }` is about 740 CSS px,
landscape Letter about 981, A4 about 718 — and all three fall inside `src/detail.css`'s
`@media (max-width: 1024px)`, which drops the detail screen to one column. It shipped that way: the
gated print block set `gap` on `.detail-cols` and never restated `grid-template-columns`, so the
responsive rule won on paper and the sheet printed as one column under an acceptance line that says
one page. **Twenty-eight green checks said nothing about it**, because 1280 is the one width band in
which the stylesheet still looked like the design. The WO-3.7 verifier found it by rendering to PDF.
The two checks added on the correction round re-drive the real Print button at 740px and (a) assert
the grid still resolves to two tracks side by side **with `matchMedia('(max-width: 1024px)')` asserted
matching**, so a metrics override that silently failed cannot pass the check at 1280 for the wrong
reason, and (b) sweep every `max-width` rule in the app against the elements of the sheet and require
each declared property to be restated by a gated `body[data-detail-print]` rule — the general form of
the same defect. Watched failing before being written down: with the one line reverted the run is
`628 checks · 626 passed · 2 failed`, exit 1, the first reading `grid tracks ["740px"] over 2
column(s), side by side = false` and the second naming
`@media (max-width: 1024px) { .detail-cols { grid-template-columns } } unpinned on div.detail-cols`.
Everything else stayed green in that run, which is the escape restated as a measurement.

**636 at WO-1.15**, measured the same way: `636 checks · 636 passed · 0 failed · 0 skipped`, 15,750
lines, 24.8 lines per check, 206s. Eight call sites, eight results, and **all eight are inside the
existing `backup & restore` section rather than in a new one at the foot of the file** — that work
order said so in as many words, and it is the right call: everything they need is already standing up
there (a document with support data on it, a real backup file of it, the confirm driven through
`restoreFromText()`), and a second section would have rebuilt all of it two hundred lines later. Four
things about them are worth knowing.

**The fixture is the whole argument, and it is built by ADDING to the file rather than by writing a
second document.** `describe()` used to count `classes` and `students` and nothing else, so a term of
marks and an empty test document drew an identical panel — the pair `plans/work-orders/gates.md`
§ "The iPad stays in the rotation" exists to keep apart. A check written against a fixture whose
rosters *also* differed would go green against that build. So the planted document IS the run's own
backup file with a record dropped into it: same class, same two students, by construction rather than
by two lists somebody kept in step, and the first of the eight asserts exactly that before any of the
others reads a number.

**The record is planted straight into IndexedDB, because the surface under test is the disk.** The
compare's outgoing side is `readStoredDocument()` — a raw get that does not open the year and does not
migrate (`src/backup.js`) — so `s.update()` would have been measuring the wrong document. It is lifted
out first and put back byte for byte at the end, the poisoned-year fixture's own shape, and the
put-back is asserted rather than assumed: everything after this section reads that year, and one check
in it compares the record on disk against the file byte for byte in content.

**Three of the five files it feeds through the dialog must produce NO warning, and those three carry
the Traps line.** Replacing a year from its own backup is what backups are for, so an equal file, a
file holding *more* than the device, and a file for a year the device does not hold are each asserted
silent — a red panel on the safe case is one a teacher learns to tap through before she meets the case
that can destroy a term. The two that must warn are a zero-record file (the acceptance line's own
case) and a file holding *some* of the term, and the second exists for one reason: against a
zero-record file, a sentence naming the difference and a sentence reprinting the count on this device
are the same string. 1/1/1/1 against 3/3/2/3 is the only fixture that can tell them apart.

**And the counter's three deliberate exclusions are all in one four-record fixture**, which is what
makes `3 recorded meetings · 3 attendance marks · 2 assignments · 3 scores` a claim rather than a
number: one record carries `exception: 'dropped'` (not a meeting), one mark cell carries `U` (not a
mark — nobody has looked at that student yet), and `scores` is an object keyed by assignment then
student, which `count()` answers **0** for. A naive counter reads 4/4/2/0 on that document, and every
one of those three errors is in the direction that reports a full gradebook as nothing at stake. Five
mutations, all reverted and tabulated in `TESTING.md` § WO-1.15.

**658 at WO-3.9**, measured the same way: `658 checks · 658 passed · 0 failed · 0 skipped`, 16,628
lines, 25.3 lines per check, 205s. Twenty-two call sites in a new section at the foot of the file,
twenty-two results, and none anywhere else. Four things about them are worth knowing.

**WO-3.21 lands no call site at all — the mutation proved the existing checks already carry the
case, so the third deliverable's "add one only if it does not" resolved to adding nothing.**
`groupsFor()` counts students, not rows (`src/accommodation-prompt.js:186`'s `seen` Set), and the
WO-3.8 fixture never gave one student two rows of the same kind to prove that dedupe does anything —
measured at that work order's own verification: delete the `seen` Set and all 710 checks stay green.
The only change here is to the fixture itself: `wo38-s1` Ashdown (grep the harness for
`doc.students.push(person('wo38-s1', 'Ashdown'` — one hit; cited as `tools/verify-shell.mjs:17574`
until WO-2.39, by then thousands of lines short of it) now carries a second `extended-time` row scoped
`['unit tests']` beside the original scoped `['tests']` —
both rows real, both matching Tests (`wo38-s3` Corvane already proves `['unit tests']` fires), so
`isRealRow()` is not why the dedupe was never exercised. The 713 call sites in this file's own
`check()`-count sentence (`grep -nE 'holds [0-9]+ .check\(\). call sites' tools/README.md` — one hit,
and the pattern is a deliberate **transliteration** of `tools/wo-sweep.mjs` § 11's own `RECORDED`
regex — `[0-9]+` for its `(\d+)`, `.` for each of its backticks — so the sentence it finds is already
maintained by a standing check. **Do not tidy the pattern back to § 11's literal spelling.** Written
that way, this anchor matches `RECORDED` itself, the sweep sees the call-site count stated twice, and
its two-hit arm goes red naming this line — measured on a scratchpad copy at WO-2.43's verification,
where the literal form is what a careful implementer reaches for first; cited as
`tools/README.md:783` until WO-2.43, 2026-08-17, by then 111 lines short of it, having
been correct as a number the day it was typed — a hardcoded number in prose does not move with the
text above it, which is this row's whole case) and the 710 executed results beside it are both
unchanged by this work order — nothing here is a new `check(`.

**Before, unmutated, with the new fixture in place**: `710 checks · 710 passed · 0 failed · 0
skipped`, 18,135 lines, 25.5 lines per check, 227s. The sentence still reads *"3 students have
extended time, 2 need a separate setting."* and the reveal still lists five names with Ashdown named
once — Acceptance lines 1 and 2, unmoved by the second row.

**During, with the `seen` Set deleted** (`const seen = new Set();` and its two call sites at
`:190-191`): `710 checks · 705 passed · 5 failed · 0 skipped`, exit 1. Five of WO-3.8's own checks go
red and nothing else moves — every one of them a moment that reads the sentence or the reveal, not a
new assertion:

| Check | Failure detail |
|---|---|
| *"creating a test surfaces the counts … 3 students have extended time, 2 need a separate setting."* | category = "Tests — 60%", prompt says "4 students have extended time, 2 need a separate setting.", host hidden = false |
| *"one deliberate tap puts the five names on screen …"* | 6 chip(s): `["Ashdown, Wo38","Ashdown, Wo38","Braemore, Wo38","Corvane, Wo38","Dunmarrow, Wo38","Everleigh, Wo38"]` |
| *"and back to Tests recomputes the same sentence …"* | says "4 students have extended time, 2 need a separate setting.", aria-expanded = false, name chips = 0 |
| *"in presentation mode nothing appears at all …"* | names showing before the flip = 6; after: hidden = true, display = none, host text = "", reveal hooks = 0, kind phrases left on the page = [], names left in the dialog = [] |
| *"flipping presentation mode back off brings the same counts back …"* | says "4 students have extended time, 2 need a separate setting.", reveal hooks = 1, aria-expanded = false, name chips = 0 |

**Five red, not one and not seven-hundred-ten — the middle ground the work order's own Traps line
asks for.** Nothing had reddened means the fixture proves nothing; everything reddening means the
fixture is coupled to something it should not be. Five is exactly WO-3.8's own checks that read the
sentence or the reveal across the four moments it is asked for it — first paint, the round trip back
from Homework, and both edges of the presentation-mode flip — and nothing in attendance, categories,
backup or any other section moved. Reverted with `git checkout -- src/accommodation-prompt.js`;
`git hash-object src/accommodation-prompt.js` = `git rev-parse HEAD:src/accommodation-prompt.js` =
`30a6ef4b9cd4…`, and `git diff --stat src/` is empty.

**The fixture is built to fail a build that got the order right by accident**, because the whole of
this work order is an ORDER and an order is the easiest thing in the world to assert against itself.
The roster is stored in a third order — neither the answer nor its reverse — so a sheet that printed
what it was handed lands somewhere the check names; the ten assignments are stored out of due-date
order, two of them share a due date and one has none at all, which is the three cases the column rule
is made of. Proved rather than argued: `sheetOrder()` returning the list untouched turns **three**
checks red, and resolving the roster in stored order instead of through `src/scores.js`'s
`gridOrder()` turns **three** red.

**The sheet is compared to the SCREEN as well as to the arithmetic.** "Percentages and letters on the
printout match the app exactly" is a claim about two surfaces, so the check reads the score grid's own
`.scores-grade-num` and `.scores-grade-letter` for the same three students before the dialog is
opened, and asserts those, the engine's answers through the seam, and three hand-computed strings.
A sheet that agreed with itself and disagreed with the grid a teacher just came from is the failure the
work order names, and nothing that only read the sheet could see it.

**The CSV is compared to the printed page cell for cell, and that check cannot catch everything —
which is why the cell texts are also written down by hand.** Both surfaces take their strings from one
function in `src/grades-report.js`, deliberately, so a defect they SHARE keeps them in agreement:
making a blank print as `0` leaves the file/page comparison green and turns the hand-written cell
matrix red. The two checks are complementary rather than redundant, and the mutation is what
established that rather than a reading of the code.

**And the page box is read at 740px**, which is trap 10 obeyed rather than rediscovered: `.modal-panel`
is `width: 480px`, so without the restatement inside the gated block the whole grade sheet prints down
the left-hand third of the paper — and at the 1280px the rest of the section runs at, 480 of 1280
looks like a dialog rather than like a mistake. Three mutations, all reverted and tabulated in
`TESTING.md` § WO-3.9.

### Driving a browser over CDP — ten traps, all of which first look like app defects

Every one of these was hit and diagnosed twice, by two different agents, before it was written
down here. That is the entire reason this section exists.

#### Where a new check goes (WO-1.26)

The harness is `tools/verify-shell.mjs` **plus one file per section under `tools/verify/`**. The
entry file holds the argument handling, the static server, the browser, the page, the shared
helpers, the two ordered lists of sections and the summary — and nothing else. A check belongs in
the section file named after the surface it drives, so `ls tools/verify/` is the index: the score
grid's checks are in `score-grid.mjs`, the month grid's in `calendar-drawn.mjs`. If the surface is
genuinely new, adding it is three lines and a file:

1. Write `tools/verify/<surface>.mjs` exporting one `export async function run(h)`.
2. Add one `import { run as <surface> } from './verify/<surface>.mjs';` to the entry file.
3. Add one row to `BROWSER_SECTIONS` — or to `STATIC_SECTIONS`, if it never touches the browser and
   can report in two seconds instead of after a six-minute drive.

**That list is explicit rather than a directory scan, and the length is the point.** A runner that
globbed `tools/verify/*.mjs` would make the check count depend on what happens to be on disk, which
is exactly the property that lets a section disappear and still print green — the vacuous pass this
file's two rules are about, one level up. `tools/wo-sweep.mjs` § 11 reads the same rows to know
which files to count, so the set that is counted is the set that runs.

**What rides on `h`, and what is imported.** Anything that talks to the browser, the server or the
run's bookkeeping is on the harness object: `check`, `skip`, `evalJs`, `has`, `clickSel`,
`clickVisible`, `openCalendarPanel`, `send`, `load`, `waitForBoot`, `mustBoot`, `dateResetOn`, `KILL_ANIM`,
`INSTALL_WALKER`, `ROOT`, `PORT`, `SERVED`, `udd`, `consoleLog`, `results`, `SCHEMA_NOW`, and three
readings one section takes that later ones live on — `seam`, `classesBooted`, `classSeam`. Anything
that does **not** talk to the browser stays in the module that documents it and is imported by name:
`lib-dates.mjs`'s date helpers, `measureIn` out of `touch-targets.mjs`, `readScoresKeys` and
`readMarkingKeys` out of the two legend sections, the page-side reader strings out of
`classes-terms.mjs` and `roster-contacts.mjs`. One `import` line then tells a reader where a helper
lives. Neither the harness object nor a `lib-` file is a place to put a section's own working parts.

**Section bodies sit at their original indentation, and that is deliberate.** A body is at column
zero inside its `run(h)` rather than indented two spaces, so that the split was a pure move: every
line under `tools/verify/` is byte-for-byte the line it was in the 32,000-line file, and anyone
re-reading that diff reads a move rather than a re-wrap. Indenting would have rewritten the inside
of every page-side template literal in the harness for a cosmetic gain. Match it; do not tidy it.

**A section that throws no longer kills the run, and it is still loud** (WO-1.44). Every section is
run through `runSection()` in `verify-shell.mjs`, which turns a throw into a FAIL named after the
file, carrying the throw and how many of that section's checks had run, and then reloads the page for
the next one — so a throw costs its own section rather than every check after it, the run still exits
1, and a page that will not come back stops the run with the unrun sections named. **Before that
reload, the recovery puts back what the failed section changed that a reload does not undo**
(WO-1.57): its page-start scripts come off, and the viewport and touch emulation return to what that
section received. They are recorded inside `send` and not on `h`, so the harness's own helpers are
seen too. **Since WO-1.58 the same record follows the media type, the time zone and the blocked-URL
list** (`setEmulatedMedia`, `setTimezoneOverride`, `Network.setBlockedURLs`), and puts each back to
what the section received, and since WO-1.59 the network conditions
(`Network.emulateNetworkConditions`) too. `TESTING.md` § WO-1.57, § WO-1.58 and § WO-1.59 have the
record and its limits. *(This paragraph
said the opposite — "nothing wraps `run(h)` in a `try`/`catch`, on purpose" — from WO-1.26 until
WO-1.45 on 2026-09-24, four weeks after WO-1.44 had made it false. The reasoning it gave, that a quiet
catch is a silent skip, is why the containment records a FAIL rather than swallowing anything.)*
**`wo-sweep.mjs` § 25 fences the shape of that containment and not its behaviour**: it goes red if a
`.run(` appears outside `runSection()`, if either section list stops being handed to it, if the
`.run(` inside it stops being awaited or leaves the `try`, or if the catch stops recording a `false`,
returns before recording it, or rethrows. It cannot see whether a
throw reaches the catch at runtime, whether the recorded count is right, or whether `recoverPage()`
is honest. **A green § 25 is not evidence the containment works** — the planted-throw run described
under WO-1.44's count history above is, and anyone who edits `runSection()`, `recoverPage()` or the
browser loop owes that run again.

1. **A modern `CSSStyleRule` has its own empty-but-truthy `.cssRules`** (CSS nesting). So the
   obvious rule walk — `if (r.cssRules) { walk(r.cssRules); continue; }` — treats every
   ordinary style rule as a container, recurses into nothing, and skips it. A 123-rule
   stylesheet reports 3, every selector search returns empty, and **nothing throws**. It reads
   as a clean pass. Process the rule, *then* recurse into children. `window.__eachRule` in
   `verify-shell.mjs` is the fixed version; use it rather than writing a second walker.
2. **Headless Chromium with no visible frame never advances a transition or a keyframe.**
   `getComputedStyle` and `getBoundingClientRect` return start-of-animation values, so
   `.modal-close` measures 42.24px — which is 44 × 0.96, the `srIn` keyframe's opening scale —
   and reads exactly like a failed touch target. Inject
   `*,*::before,*::after{transition:none!important;animation:none!important}` before measuring,
   and again after every reload.
3. **`Emulation.setEmulatedMedia`'s `features` list does not reach `pointer`.** It needs
   `setTouchEmulationEnabled` plus `mobile: true` device metrics. Get it wrong and you measure
   the desktop pass and report green — so **assert `matchMedia('(pointer: coarse)').matches`
   before trusting any measurement below it**.
4. **A fixed `--remote-debugging-port` collides** with a previous run that did not shut down
   cleanly, and the failure reads as "the app broke." Pass `--remote-debugging-port=0` and read
   the chosen port from `<user-data-dir>/DevToolsActivePort` (line 1 is the port, line 2 is the
   websocket path).
5. **A fixed sleep before a measurement is a race, and it hides defects rather than only causing
   flakes.** Wait on the condition — poll for the state you expect, with a timeout — and where the
   state can be transient, require it to *hold* for a beat. A single sample cannot tell a finished
   operation from the gap between two attempts.

   The forced-save-failure check slept `setTimeout(150)` and then read the chip. It failed
   intermittently on a green build, was investigated once, and was written off as "a flaky check,
   not a store defect." That was half right. Replacing the sleep with a poll made it fail
   *consistently*, which is how the actual behavior surfaced: a stale max-wait timer restarts a
   permanently-failed write about five seconds later, and `MAX_WAIT_MS` is 5000, so the first
   poll deadline landed exactly on it. The 150 ms sleep had been sampling before the defect
   became visible.

   This is the same shape as the four traps above — a check that reports green while measuring
   nothing — except that here the check was *believed* to be the broken part, which bought the
   underlying behavior another round of not being looked at.

   **A poll can be the same mistake one level in, and WO-2.42 is the case.**
   `waitForPassAlert()` polled rather than slept, exactly as this trap says to, and still reddened a
   correct app about one run in three — because what it polled for was not what its callers assert.
   The three checks read the `alerted` flag **and** the live region; the loop exited on the flag
   alone and handed back whatever the announcement happened to be at that instant.
   `src/live-region.js` defers its write by 30ms (a repeated message has to arrive as a *change*)
   while `paintPassElapsed()` marks the record synchronously, so the two land in different tasks and
   a poll can sit between them. The fix was to fold the caller's own pattern into the exit condition
   and hand back the pair the loop exited on — **not** a larger cap, which is this trap wearing a
   poll's clothes. So the rule has a second half: **wait on the condition the check asserts, and
   return what you tested.** A wait that exits on a proxy for the real thing is a sleep with extra
   steps.
6. **`Page.reload` does not wait for a debounced write, and the loss reads as a store defect.**
   Every save in `src/store.js` is debounced, so an edit made a moment before a reload is still
   sitting on a timer when the page goes away — and the document that comes back is the one from
   before the edit. What that looks like from the check is "the class I just created did not
   persist", which is a persistence bug in every respect except being one.

   It cost three runs at WO-1.6 to see, because the shape is so convincing: the write path is
   exactly what is under test, so the first suspect is the code the check was written for. Call
   `await window.planbook.store.flush()` before **every** reload — `verify-shell.mjs` does, at each
   of its reload points — and treat an unflushed reload as a defect in the check rather than a
   timing quirk to retry.

   Note the difference from trap 5: sleeping longer would in fact fix this one, which is what makes
   it dangerous. A sleep that is long enough today is a race that fails on a slower machine, and the
   flush is a fact rather than a bet.

   **And the wait after the reload is `await mustBoot()`, never a bare `await waitForBoot()`**
   (WO-1.93). `waitForBoot()` answers `false` when the page never booted, and a call that throws the
   answer away carries on with a page whose modules never ran. The section then fails three reads
   later on a `TypeError` that names nothing. `mustBoot()` throws at the reload and says how far the
   page got. Call `waitForBoot()` only when the section asserts its answer in a check of its own.
7. **The pointer stays where you last clicked, so `getComputedStyle` reads a `:hover` rule.**
   `Input.dispatchMouseEvent` leaves the cursor at the release coordinates, and a check that
   measures the thing it just clicked measures it hovered. Every other element of the same class
   measures resting — so a comparison across several of them reports that one of them differs.

   Found at WO-1.8, by the check that compares the roster's support dots to each other to prove
   none of them encodes a plan type. It failed on its first run with two distinct colour sets, and
   the difference was real: the dot the harness had tapped a moment earlier was indigo, the other
   two were grey. That is *precisely* what a dot coded by plan would look like, which is what makes
   this worth a numbered entry — the artifact is indistinguishable from the defect the check exists
   for, so the answer is to park the pointer (`Input.dispatchMouseEvent` with `type: 'mouseMoved'`
   at a corner) rather than to drop the hover-sensitive properties from the comparison. Dropping
   them would have left the check measuring almost nothing, and it would have gone green.

8. **The browser can write into the page's `localStorage` too**, and the check that notices reads
   as "the app is storing student data under a key nobody declared." Two runs at WO-1.9 went red on
   `shopifySelectors` and `debug` — keys no line in this repo could have written, since
   `src/prefs.js` is the only door and it prefixes everything. Suspected to be Edge's, on a
   throwaway profile, on a page served from 127.0.0.1, appearing part-way through a 60-second run
   and never on a shorter probe of the same page.

   The first response dropped the assertion — the two localStorage checks stopped asserting
   *"every key here is ours"*, on the reasoning that a check going red about the environment
   cannot be made green by fixing the app. That was trap 5's shape but not its lesson: trap 7 is
   the actual precedent, and it says the opposite. Dropping a sensitive-feeling assertion because
   the harness looks unreliable leaves the check measuring almost nothing — it goes green whether
   or not a leak is present, same as trap 7's hover-sensitive properties would have. The fix
   belongs in the environment, not in the assertion: `--disable-extensions` and
   `--disable-component-extensions-with-background-pages` went on the launch line as the suspected
   source, and *that* is what makes the strict assertion trustworthy again. So the checks assert
   **every key present starts with `planbook_`**, kept alongside the half that was always about
   the app — every key and every value, ours or not, is searched for the fixture's own phrases,
   and a foreign key is printed rather than ignored, so a future red still shows what was in the
   store. If the strict assertion goes red again on a clean environment, that is real signal, not
   noise to route around a second time.

9. **A download check that diffs file NAMES reads a second run as a run that wrote nothing.** The
   backup file's name carries the year and the date, so tapping "Back up all 3 years" twice in one
   sitting writes the same three names — and whether the browser uniquifies them, overwrites them,
   or refuses a second burst of downloads from the same page is the browser's business. Found at
   WO-1.11: the check that proves an unreadable year is skipped ran the loop a second time and
   reported `0 file(s)` on a build whose status line, stamps and directory were all correct. Answer
   what "this run wrote it" means with a new name **or a moved mtime**, and keep the assertion on the
   file the app decided about — Chrome's own multiple-download blocking is the same class of behavior
   iPadOS is suspected of, and a check that requires the browser to cooperate twice is a check that
   goes red about the environment (trap 8).

   **It outlived the architecture that produced it.** That control now writes ONE zip file per tap
   rather than one .json per year, and the trap is unchanged: the archive's name carries the date
   too, so a second tap in the same sitting still writes the same name. What did get better is the
   second half — with one hand-off per tap, the browser only has to cooperate once, so the second
   run's check can assert what is *inside* the archive instead of narrowing itself to the one file
   the app decided about. Keep the mtime rule; the narrowing was a cost of the old shape.

10. **`Emulation.setEmulatedMedia: 'print'` changes the media TYPE and nothing else — the page is
    still laid out at the viewport width, so every `max-width` query answers about a window rather
    than about paper.** This is the one trap in the list that hides an app defect instead of
    imitating one: the harness looks perfect, the page it measured is not the page that comes out of
    the printer, and a green run says nothing about the difference. A page box is small — Letter at
    `@page { margin: 10mm }` is ≈740 CSS px, landscape Letter ≈981, A4 ≈718 — and this app's
    responsive blocks start at 1024, so a print snapshot taken at 1280 sits in the one band where a
    stylesheet with an unpinned responsive rule still looks right. It cost WO-3.7 a one-column sheet
    that twenty-eight green checks agreed was fine (see the WO-3.7 block above). **Set
    `setDeviceMetricsOverride` to the page box before you read a printed layout**, and then assert
    the narrow band actually MATCHES before believing what you measured — otherwise an override that
    quietly failed leaves you back at 1280, where the check passes for exactly the wrong reason
    (trap 3's rule, applied to width instead of pointer). Nothing in CDP relayouts at the page box
    on its own; `Page.printToPDF` renders one but hands back a PDF, which is bytes rather than a
    tree you can measure, so the width has to be set by hand.

### Two rules that follow from those

- **Guard every sweep against a vacuous pass.** Assert the walker saw a plausible number of
  rules, that the measurement found a plausible number of controls, that the emulated pointer
  really is coarse. An empty result set and a clean result set are the same value, and three of
  the four traps above produce an empty one silently.
- **A skip is announced, never silent.** When a fixture is missing — the WO-1.2 component shelf
  goes away at WO-1.10, and `window.planbook` with it — the check prints `SKIP` with a reason
  and is counted separately. A suite of 28 checks that quietly becomes a suite of 4 still
  prints green.
