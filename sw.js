/*
  Planbook service worker — the app shell, cached, so an installed Planbook opens with the
  network off.

  Two rules govern everything below, and the second one is the one that gets broken by
  accident from three work orders away:

    1. The cache owns the shell; IndexedDB owns the data. Never cache the year document, and
       never cache a response from anywhere but this origin. A stale copy of a teacher's
       grades is worse than no copy (docs/data-model.md), and a catch-all fetch handler is how
       a Drive response full of student data ends up sitting in the Cache Storage of a shared
       laptop. The origin test in `fetch` below is that rule, written as code.

    2. SHELL is a hand-maintained list and CACHE is a hand-bumped string. Add a file to src/
       and it will work fine in every test you run — a live network serves it — and then be
       missing the first time a teacher opens the app on a plane. Add the file to SHELL and
       bump CACHE in the same commit that creates it.

       That goes for STYLESHEETS too, not just modules, and the stylesheet is the one that gets
       missed: tools/verify-shell.mjs walks the module graph transitively and would catch a
       forgotten .js, and it does not read the <link> tags at all. A per-screen sheet left out of
       this list is an app that opens offline, works, and is unstyled from the panel down.

       WRITE NO APOSTROPHE INSIDE THE ARRAY BELOW, comments included. That check reads SHELL by
       matching single-quoted strings out of the array text, so one apostrophe in a comment pairs
       with the next one and swallows every real entry between them — and what it reports is every
       module in the app suddenly missing from the precache. Found the honest way, at WO-1.10, by
       writing this very note in the wrong place.

  A service worker will not register from `file://`. Run a static server locally; that is the
  only reason the "no build step" repo needs a server at all.
*/

/* Bump on every deploy that changes any file in SHELL. The name is the version: every lookup
   below reads this cache and no other, and every older copy under SHELL_PREFIX is deleted — in
   `activate`, and again on each launch (clearOldShells) — which is what makes a deploy replace
   the shell rather than layer on top of it. */
const CACHE = 'planbook-shell-v214';

/* Every cache this worker has ever made is SHELL_PREFIX plus a version. Nothing outside the prefix
   is ever deleted: another cache at this origin is not ours to judge, and IndexedDB, where the
   grades live, is not a cache at all. src/shell.js reads the same prefix for the About line. */
const SHELL_PREFIX = 'planbook-shell-';

/* Relative to this file, which is why sw.js lives at the repo root: a service worker can only
   control pages at or below its own directory (src/README.md). Kept relative rather than
   absolute so the app still works served from a subdirectory. */
/* `./index.html` is deliberately NOT on this list, and putting it back breaks the app on the
   first navigation. Cloudflare Pages answers `/index.html` with a 308 to `/`. `addAll` follows
   that redirect and stores a response whose `redirected` flag is set; serving one of those to a
   navigation is a spec violation, and Safari refuses it outright with "the response served by
   the service worker has redirections" — a white screen on the home-screen icon, which on this
   app reads as a term of grades gone. The scar: WO-8.7's first deploy, 2026-08-12, found on the
   owner's iPad within minutes of the domain going live. Nothing local could have caught it —
   the redirect is the host's, so it does not exist until the app is on Pages.
   `./` is the same bytes without the redirect, and it is what a teacher's URL asks for anyway. */
/* `./privacy.html` is deliberately NOT on this list either, and the reasoning is a different one
   (WO-8.12, trap 2). It is not shell: it is a legal document read once, online, by a reviewer
   during OAuth verification or by somebody who tapped a link. Precaching it adds a hand-maintained
   entry to the list whose own rule 2 above says the forgotten entry is the one nobody thinks of,
   and buys an offline reading of a page nobody reads offline. THE CONSEQUENCE IS REAL AND IS
   ACCEPTED: tapping a link to the policy with no network gives the browser's error page rather
   than the policy. If a later work order decides that is wrong, it is one line here and one CACHE
   bump — and it should record why, because this ruling is the reason the line is not there. What
   that work order must NOT do is reach for the navigate branch below to solve it: answering the
   policy URL out of the app's cache is the defect that branch was fixed to stop. */
const SHELL = [
  './',
  './manifest.webmanifest',
  './src/shell.css',
  './src/home.css',
  './src/attendance.css',
  './src/assignments.css',
  './src/scores.css',
  './src/detail.css',
  './src/calendar-view.css',
  './src/signals-view.css',
  './src/templates.css',
  /* WO-6.7. The glance page: the stack under the class grid and the quiet panel. A stylesheet is
     the entry rule 2 above says gets missed, and this one is worn by the home view — the first
     screen every launch draws — so an offline launch without it is a home screen unstyled from
     the grid down. */
  './src/glance.css',
  /* WO-8.16. The front door, worn only by a visitor who is not installed and has no year stored.
     Precached anyway: it is linked from index.html, and rule 2 above is about exactly that. */
  './src/front-door.css',
  './src/shell.js',
  './src/home.js',
  /* WO-6.7. Imported by src/home.js and by src/shell.js and reached no other way, which is exactly
     as absent offline as a file named in index.html (tools/verify/precache.mjs). */
  './src/glance.js',
  './src/attendance.js',
  './src/attendance-report.js',
  './src/passes.js',
  './src/pass-history.js',
  './src/calendar.js',
  './src/days-off.js',
  './src/events.js',
  './src/calendar-derived.js',
  './src/calendar-view.js',
  './src/modal.js',
  './src/live-region.js',
  './src/save-indicator.js',
  './src/prefs.js',
  './src/install-banner.js',
  /* WO-8.16. Imported by src/shell.js and reached no other way; asked on every launch before the
     store opens, so an installed launch offline needs it as much as the store itself. */
  './src/front-door.js',
  './src/store.js',
  './src/year-picker.js',
  './src/backup.js',
  './src/zip.js',
  './src/classes.js',
  './src/categories.js',
  './src/grade-engine.js',
  /* WO-3.42. What is graded, asked of the cells, and the no-grade sentence. Imported by src/detail.js,
     src/scores.js and src/grades-report.js and reached no other way, which is exactly as absent
     offline as a module named in index.html. */
  './src/graded-pieces.js',
  /* WO-3.31. How a class is graded, said over the categories editor, and the confirmation. Imported
     by src/shell.js and reached no other way, which is exactly as absent offline as a file named in
     index.html (tools/verify/precache.mjs). */
  './src/grading-mode.js',
  './src/letter-scale.js',
  './src/signals.js',
  './src/signal-settings.js',
  './src/signals-view.js',
  './src/log.js',
  './src/log-sheet.js',
  /* WO-5.4. The contact history: the card on the student record and the section on the signal card.
     Imported by src/detail.js, src/signals-view.js and src/shell.js and reached no other way, which
     is exactly as absent offline as a file named in index.html (tools/verify/precache.mjs). */
  './src/contact-history.js',
  /* WO-3.32. A note on a score cell: the one asker of presentation mode for it, and the card on the
     student record. Imported by src/scores.js and src/detail.js and reached no other way, which is
     exactly as absent offline as a file named in index.html (tools/verify/precache.mjs). */
  './src/score-notes.js',
  /* WO-3.33. What a changed score cell was: the rule every score write goes through, the one asker
     of presentation mode for it, and the card on the student record. Imported by src/scores.js,
     src/past-due.js and src/detail.js and reached no other way (tools/verify/precache.mjs). */
  './src/score-history.js',
  /* WO-3.46. Holding a score column out of the grade: the two writers, the preview and the confirm.
     Imported by src/shell.js and src/assignments.js and reached no other way, which is exactly as
     absent offline as a file named in index.html (tools/verify/precache.mjs). */
  './src/held-column.js',
  /* WO-3.72. The recorded grades of a quarter, and the readers that say when they stop matching.
     Imported by src/term-record-view.js (WO-3.73) and by src/shell.js for the read seam, so it is in
     the module graph and belongs on this list (tools/verify/precache.mjs). */
  './src/term-record.js',
  /* WO-3.73. The Record bar and the Record dialog over those readers. Reached only through an import
     from src/shell.js, which is exactly as absent offline as a file named in index.html
     (tools/verify/precache.mjs). */
  './src/term-record-view.js',
  /* WO-3.83. The short name of a term, "Quarter 1" to "Q1", moved out of src/term-record-view.js
     so the drop-lowest line in the categories editor can label its fields with it too. Imported by
     both and reached no other way (tools/verify/precache.mjs). */
  './src/term-name.js',
  /* WO-5.1. The merge-field resolver. No screen imports it yet — the template editor is WO-5.2
     — but src/shell.js pulls it in for the read seam, so it is in the module graph and belongs on
     this list: a module reached only through an import is exactly as absent offline as one named
     in index.html, and easier to forget (tools/verify/precache.mjs). */
  './src/merge-fields.js',
  /* WO-5.2. The template editor: the model and the screen over it. Both are reached only through an
     import from src/shell.js — a module reached that way is exactly as absent offline as one named
     in index.html, and easier to forget (tools/verify/precache.mjs). */
  './src/templates.js',
  './src/templates-view.js',
  /* WO-5.3. The send flow: the model and the modal over it. Reached only through an import from
     src/shell.js, which is exactly as absent offline as one named in index.html and easier to
     forget (tools/verify/precache.mjs). */
  './src/outreach.js',
  './src/outreach-view.js',
  /* WO-5.5. The two sentences the block strip says on both of those screens, in one place because
     the pixels already were (src/shell.css, the UNRESOLVED section). Imported by
     src/templates-view.js and by src/outreach-view.js and reached no other way, which is exactly
     as absent offline as a file named in index.html (tools/verify/precache.mjs). */
  './src/block-strip.js',
  './src/roster.js',
  './src/roster-import.js',
  './src/supports.js',
  './src/presentation.js',
  './src/alert-sound.js',
  './src/teacher.js',
  './src/views.js',
  './src/screen-nav.js',
  './src/assignments.js',
  './src/scores.js',
  './src/past-due.js',
  /* WO-3.66. The note over the assignment list — the moved-work line and the nameless warning — and
     the one paint that draws it there and on the score grid. Imported by src/assignments.js and
     src/scores.js and reached no other way (tools/verify/precache.mjs). */
  './src/list-note.js',
  './src/accommodation-prompt.js',
  './src/detail.js',
  './src/grades-report.js',
  './src/print-gate.js',
  './src/date-text.js',
  /* WO-7.1. The Drive sign-in module. The Google Identity Services script it fetches is NOT
     here and never will be: this list is same-origin by rule, the fetch handler below returns
     early for anything else, and the library is fetched on demand: on a tap of Connect in About
     or of Open from Google Drive on an untouched device's first screen (WO-7.9), and at launch
     on a device that has opted into sync (WO-7.5 — a bare preload that asks Google nothing since
     WO-7.10), where the header's sync button can also fetch it on its tap if that preload failed.
     Never from this cache, by any of those ways. */
  './src/auth.js',
  /* WO-7.2. The Drive transfer. Reached only through an import from src/shell.js, which is
     exactly as absent offline as one named in index.html and easier to forget
     (tools/verify/precache.mjs). The googleapis.com hosts it talks to are NOT here, for the
     reason the line above gives about the sign-in script and one more: caching an answer from
     Drive would put a second copy of a gradebook in Cache Storage, where nothing in this app
     knows to look for one or to clear it. */
  './src/drive-sync.js',
  /* WO-7.5. The sync button in the header. Reached only through an import from src/shell.js, which is
     exactly as absent offline as one named in index.html and easier to forget
     (tools/verify/precache.mjs) — and it is the module that paints the header on every launch of a
     device that has opted into sync, offline launches included. */
  './src/sync-button.js',
  /* WO-7.9. The first-run doors and their Drive dialog. Reached only through imports from
     src/home.js and src/shell.js — the same shape as the two above, and the same reason to name it:
     the first launch of a fresh install, offline, has to draw the backup door. */
  './src/first-run.js',
  './icons/icon-152.png',
  './icons/icon-167.png',
  './icons/icon-180.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
];

/* The shell's cache key, and it must stay the same string the precache stored — `./`, not
   `./index.html`. See the note on SHELL: the second one is a redirect on Pages. */
const INDEX = new URL('./', self.location).href;
const SHELL_PATHS = new Set(SHELL.map((p) => new URL(p, self.location).pathname));

/* The paths that ARE this app's document, and the reason the `navigate` branch below asks. Both
   resolve to the same bytes; see that branch, and the `_headers` note that pins no-cache on both
   for the same reason. Anything else navigable at this origin — the privacy policy is the first —
   is somebody else's document and the worker must not answer it out of the app's cache. */
const APP_DOCUMENT = new Set([
  new URL('./', self.location).pathname,
  new URL('./index.html', self.location).pathname,
]);

self.addEventListener('install', (event) => {
  /* `reload` defeats the HTTP cache during precache. Without it a deploy can precache the
     browser-cached copy of the file it is supposed to be replacing — the cache name changes,
     the bytes do not, and the update silently does nothing. */
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(SHELL.map((url) => new Request(url, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

/*
  WO-8.18. WHICH CACHES MAY GO, and the rule is narrower than "not this one" on two sides.

  Under SHELL_PREFIX only — see the prefix above. And NEVER A NEWER ONE. The cleanup below also runs
  from the fetch handler, which is to say from the worker that is active RIGHT NOW, and that worker
  is still the active one while its successor installs: `install` opens the next CACHE and fills it
  for a second or two before skipWaiting hands over. An old worker that deleted every shell cache but
  its own would delete the cache its successor is filling, and the successor would activate over an
  empty cache — fine online, a white screen on the first offline launch. CACHE only ever goes up, so
  a copy whose number is higher than ours belongs to a worker newer than this one and is left for
  THAT worker's `activate` to judge. A name under the prefix whose version does not parse is not
  one this file wrote, and is treated as old.

  WHY `activate` DID NOT FINISH ON iOS IS STILL NOT KNOWN, and nothing here depends on the answer.
  One fact from the stuck iPad is worth keeping for whoever looks next: About named v132 and v134,
  and NOT v133, which was deployed between them the same day. Two readings fit, neither proven:
  the device never saw v133, and v134's `activate` was cut off before any delete landed; or it did
  see v133, a delete removed it, and v132 survived every delete aimed at it — which is what WebKit
  declining or deferring the delete of a cache IN USE would look like, and while lookups searched
  every cache the oldest copy was the one every launch read from, so the survivor was always the one
  being served. The scoped lookup below ends that loop if it is the real one.
*/
function shellVersion(name) {
  const m = /^planbook-shell-v(\d+)$/.exec(name);
  return m ? Number(m[1]) : null;
}
const THIS_VERSION = shellVersion(CACHE);

function isOldShell(name) {
  if (name.indexOf(SHELL_PREFIX) !== 0 || name === CACHE) return false;
  const v = shellVersion(name);
  return !(v !== null && THIS_VERSION !== null && v > THIS_VERSION);
}

function clearOldShells() {
  return caches.keys()
    .then((names) => Promise.all(names.filter(isOldShell).map((n) => caches.delete(n))));
}

/* The one read of the shell, and it opens CACHE by name (WO-8.18). `caches.match()` with no cache
   name searches EVERY cache in the order they were made, so the OLDEST copy answers first, and one
   surviving old cache meant every launch served the old build whichever worker was running — the
   update downloaded, stored, reported correctly in About, and never used. Opening by name rather
   than passing `{ cacheName }` to `caches.match` is deliberate: it is one meaning in every engine,
   and the engine this was found on is the one nobody here can step through. */
function fromCurrent(key) {
  return caches.open(CACHE).then((cache) => cache.match(key));
}

self.addEventListener('activate', (event) => {
  event.waitUntil(
    clearOldShells()
      .then(() => self.clients.claim())
  );
});

/*
  skipWaiting + claim means a new worker takes over immediately rather than waiting for every
  window to close. That is the right trade *while this condition holds*: every shell module is
  a static import resolved at boot, so a running page never fetches a file later and can never
  be handed a v2 module by a v1 page. The first dynamic import(), lazily-fetched template, or
  on-demand stylesheet breaks that, and then an immediate takeover can mix two versions inside
  one running app. If you add one, drop skipWaiting and tell the teacher an update is ready
  instead — do not leave both.
*/

self.addEventListener('fetch', (event) => {
  const req = event.request;

  /* Anything that is not a plain same-origin GET goes to the network untouched and unstored.
     Phase 7's Drive traffic is the case this exists for. */
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  /* A navigation TO THE APP has to land on the cached shell — otherwise a home-screen launch with
     the network off shows the browser's offline page and looks like data loss to someone whose
     grades are in there.

     THE PATH TEST IS THE WHOLE OF WO-8.12'S FIRST TRAP, and this branch is where it was. It used
     to answer EVERY navigation out of the cache without looking at the path, which is fine while
     the app is the only document at this origin and wrong the moment one is added: `/privacy` — the
     policy Google fetches during OAuth verification — rendered the gradebook on every device with
     this worker installed. It is invisible from exactly the place it gets tested, because a
     reviewer's cold fetch has no worker and sees the policy; the owner's iPad has one and does not.

     So: the app's own document is answered from the cache, and anything else at this origin falls
     through to the network untouched. `respondWith` is not called on that path at all — the browser
     does what it would have done with no worker here, which for the policy is fetch it, and offline
     is the browser's own error page. That consequence is accepted and is written down at SHELL
     above: a legal page nobody reads offline does not earn a hand-maintained precache entry.

     TWO PATHS, not one, for `_headers`' reason: this host answers `/index.html` with a 308 to `/`,
     but a teacher can still have bookmarked it, and a bookmark that works online and not offline is
     the failure this branch exists to prevent. Both are the same document. */
  if (req.mode === 'navigate') {
    if (APP_DOCUMENT.has(url.pathname)) {
      const served = fromCurrent(INDEX).then((hit) => hit || fetch(req));
      event.respondWith(served);
      /* WO-8.18. EVERY LAUNCH TIDIES UP, because `activate` runs once per worker and on iOS it has
         been seen not to finish — twice, on the owner's iPad, with About naming two copies through
         three force-quits. Nothing ever runs a worker's `activate` again, so a cleanup that lives
         only there is a cleanup that, once missed, is missed for the life of that build.

         WHY THIS POINT QUALIFIES AS "ONLY ONCE THIS WORKER IS THE ACTIVE ONE": fetch events are
         dispatched to a registration's ACTIVE worker and to no other — an installing or waiting
         worker never receives one — so nothing here can run from `install`, and the cache being
         served from is never the one deleted. A navigation to the app's own document is a launch, a
         force-quit relaunch, or the WO-8.17 strip's Reload, which is exactly the set of moments the
         👤 line relaunches through.

         CHAINED AFTER THE RESPONSE SETTLES, NEVER IN FRONT OF IT. The launch is not delayed by a
         `caches.keys()` round trip, and no delete is ever in flight while this navigation's own
         lookup is — which also keeps the harness's reading of that lookup deterministic. A failed
         delete breaks nothing: the lookup above no longer cares what else is stored, so a surviving
         old copy is wasted space and a line in About, and the next launch tries again. */
      event.waitUntil(served.catch(() => {}).then(clearOldShells).catch(() => {}));
    }
    return;
  }

  /* Cache-first, and only for the shell. Nothing else is intercepted at all: a URL that is
     not on the list is not the shell, and a response the app did not precache is not ours to
     keep. There is no network-first path because there is nothing on a network to be first
     about — Planbook has no backend. */
  if (!SHELL_PATHS.has(url.pathname)) return;
  event.respondWith(fromCurrent(req).then((hit) => hit || fetch(req)));
});
