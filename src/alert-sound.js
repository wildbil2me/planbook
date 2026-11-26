/*
  The overdue alert's PRIMARY channel: two tones, the iOS unlock that makes them audible, and the
  one switch that silences them.

  WHY THIS FILE EXISTS (WO-2.29). WO-2.9 shipped the overdue alert as a colour on the pass card and
  a sentence into `#srLive`. `#srLive` is inside `.sr-only` and is visually hidden by design
  (src/live-region.js), so off the registry a sighted teacher was told nothing at all — while the
  alert was spent all the same, because src/passes.js's `alerted` had been written and
  `level > alertedLevel(pass)` is false ever after. Roll Call! has had the missing half for a year:
  its tick plays a tone AND announces, and the comment beside its announce() names the announcement
  as the accessible mirror ("so the alarm isn't sound-only — WCAG 1.4.1 / deaf & hard-of-hearing
  users") rather than as the alert. Planbook lifted the mirror and left the primary channel behind.

  A SOUND, AND NOT A VISIBLE OFF-REGISTRY INDICATOR, and the reason is this app's rule rather than
  Roll Call!'s: a tone follows the teacher across every screen at no cost because it is not a
  screen, and it NAMES NOBODY. The other candidate surface would have to put a student's name or a
  count onto whatever is being projected onto a classroom wall, which is the presentation-mode rule
  in CLAUDE.md. A tone does not go near it. (An indicator is a defensible feature and it needs its
  own work order, not a corner of this one.)

  WHAT THE TONE IS (WO-2.64). A soft triangle-wave "ba-dum", the LOW PULSE: three pairs at 440 Hz
  for the 5-minute mark, four quicker pairs at 523.25 Hz and a touch louder for the 10-minute one.
  THE OWNER CHOSE IT ON 2026-11-05, from seven candidates auditioned on tools/tone-audition.html
  (the ruling is in plans/overdue-tone.md), after the two-week trial of the old tone passed and the
  sound itself did not: it was Roll Call!'s square-wave pairs at 660 Hz and 700 Hz-and-rising, and
  the owner found the buzz grating. The note lists below are copied from that page's `pulse` entry,
  not re-derived, and "for now" was the owner's own phrase — a change of mind is a new thread, not
  a reason to tune these in passing. What the two levels must still do is differ on all three axes
  a person can hear without counting (note count, first pitch, peak gain), which the harness
  asserts. The two builders below stay two functions for that reason: one parameterised call would
  lose the fact that the patterns are meant to be distinguishable by ear.

  WHAT WAS LIFTED, AND IS STILL LIFTED: Roll Call!'s src/dashboard.html:3464–3508 —
  playToneSequence()'s scheduling loop, line for line. Until WO-2.64 the two patterns came across
  with it, frequencies, note counts, durations and gains, as a year of classroom use had settled
  them. That half is history now; the loop is not, and it gained exactly one thing, a per-note
  `type` and `attack` that default to the lifted values.

  WHAT IS NOT LIFTED IS THE UNLOCK (:3449–3462), and that is a correction rather than a preference:
  the iPad falsified it on 2026-08-14 with this file already shipped. The evidence, and the four
  rules that replace it, are at the unlock block below — read that before touching anything here
  that constructs, resumes or closes an AudioContext.

  WHAT THIS FILE OWNS AND WHAT IT DELIBERATELY DOES NOT. It owns the tones, the unlock, the
  `soundsOn` preference and the control that flips it — the header button until WO-1.71, the Sound
  alerts switch inside Settings since. It owns NO part of when an alert is
  due: src/passes.js decides what `alerted` means and src/attendance.js decides that a threshold was
  crossed, and this module is asked for a tone at a level. The pass code should ask for an alert, not
  own an oscillator, which is the whole reason this is a file rather than twenty lines in
  src/attendance.js.

  The preference, the tone and the control are one feature with one off switch, so they are one
  module — unlike presentation mode, which is split because the RULE it enforces (src/supports.js)
  is asked by four other screens. Nothing else asks anything about sound.

  NOTHING HERE TOUCHES A STUDENT. The tone is a level, not a name; the log below carries note counts,
  oscillator counts, an audio clock and no identifier of any kind. That is deliberate — a log line is
  one of the four surfaces CLAUDE.md forbids accommodation, medical or plan data from reaching, and
  the simplest way to keep that true forever is for this module never to be handed a student at all.
*/

import { getPref, setPref } from './prefs.js';
import { announce } from './live-region.js';

/* The Sound alerts switch in Settings (WO-1.71) — a checkbox inside Roll Call!'s `.toggle-switch`,
   CHECKED MEANS THE SOUND IS ON. It replaced a header button that carried the state three ways — a
   speaker icon that gained a slash, the on-dark fill, and `aria-pressed` with a label that said the
   state and the tap — and a switch carries it in one: `checked`, which a screen reader reads out and
   the track draws. Its name is the row's own <label> text in index.html, so there is no label here
   to keep in step with it. */
const SWITCH_ID = 'soundsSwitch';

/* ── THE PREFERENCE ──

   A UI preference and therefore legal in localStorage (CLAUDE.md, Conventions): what is stored is a
   switch position on this browser, which says nothing about any student. It is emphatically NOT a
   field in the year document — that document syncs and is restored from backup, so a teacher who
   silenced her iPad during a test would silence the laptop too, and a restore would carry the
   silence along with the grades. src/prefs.js holds the default and the reasoning beside it.

   It differs per device on purpose, like `presentationMode`: the iPad in the teacher's hand is the
   one that has to make a noise, and the laptop wired to the projector may well be the one that must
   not.

   ON BY DEFAULT, AND THAT IS WO-2.57 (2026-11-24) PUTTING BACK WHAT 2026-08-16 TOOK AWAY. The owner
   withdrew the tone from every device that day, after four 👤 sittings failed to make it sound
   reliably on the teaching iPad (TESTING.md § WO-2.31), and moved the key from `soundsOn` to
   `alertSoundOn` so a stored `true` could not outlive the withdrawal. It came back on after a
   two-week classroom trial on that same iPad in which every overdue pass chimed at its thresholds
   (plans/overdue-tone.md), and src/prefs.js holds the default and the reasoning beside it. A
   browser that has never touched the switch reads the default — the tone plays — and a browser
   whose teacher switched it off reads its stored `false` and stays silent: the key was kept through
   the flip so that choice survives it.

   THE READ IS STILL `=== true`, AND UNDER AN ON DEFAULT IT DECIDES LESS THAN IT USED TO. getPref()
   hands back the default — now `true` — for an absent key, for a stored string that is not JSON,
   and when localStorage itself throws (Safari's private window), so all three of those now CHIME
   where until WO-2.57 they were silent. What still reaches the comparison as something other than
   a boolean is stored JSON that parses to one — `1`, `"yes"` — which nothing in the app writes, and
   that reads as off; the Settings switch is painted from this same function, so the glass and the
   room agree either way. The private-window case is worth knowing: a tap off there cannot be
   stored, so the switch goes back to on (refreshSoundChrome() below reads the preference, not the
   tap), which is honest about a silence it cannot keep. A stale `planbook_soundsOn` from before the rename is left behind rather than deleted: src/prefs.js
   owns the prefix, the value is a boolean about a speaker, and a removePref() written for one orphan
   is more surface than the orphan costs.

   NOTHING ELSE ABOUT THE ALERT HANGS ON THIS. The tint, the announcement and the level written on the
   pass are all upstream of it and are exactly the same with the sound off — the check at
   tools/verify/attendance-passes.mjs's "with the sound off the tone is not played" is the one that
   says so. The Sound alerts switch in Settings (the header's speaker until WO-1.71) turns it off for
   one device and back on again. */
export function soundsOn() {
  return getPref('alertSoundOn') === true;
}

export function setSoundsOn(on) {
  setPref('alertSoundOn', !!on);
  return soundsOn();
}

/* ── THE iOS UNLOCK, WHICH IS THE WHOLE RISK — AND WHERE THE LIFT STOPS BEING FAITHFUL ──

   THE PREMISE THIS FILE FIRST SHIPPED ON WAS FALSIFIED ON THE TEACHING iPAD, 2026-08-14. It said
   what Roll Call! says (src/dashboard.html:3449–3462): prime a context inside a one-shot
   `touchstart`, throw it away, and WebKit thereafter treats the DOCUMENT as one whose audio was
   started by a gesture, so any later context may sound. Four probes on the device say otherwise —
   the table is in TESTING.md § WO-2.29, "👤 RUN 2026-08-14 — FAILED":

     1. a context built INSIDE the tap                → created suspended, resume() resolved, AUDIBLE
     2. the same code, a context built 8 s after one  → identical log, SILENT
     3. primer first, then a context 8 s later        → resume() never settled, currentTime 0.00
     4. an <audio> element inside the tap             → audible, which is what rules out Silent Mode

   READ 1 AGAINST 2: identical logs, opposite outcomes. On current WebKit a context created outside
   a gesture reports `running`, advances `currentTime`, and starts its oscillators ONTO NO OUTPUT.
   WHAT CARRIES IS THE CONTEXT, NOT THE DOCUMENT — so the silent primer buffer bought nothing, and
   the first shape of this file, which minted a fresh context per alert five minutes after any
   touch, COULD NEVER HAVE SOUNDED ON iOS. Probe 3 is the second defect: iOS caps concurrent
   AudioContexts, and a build that mints one per alert and another per resume spends that budget in
   an ordinary period, after which resume() does not even fail — it hangs.

   SO THE LIFT DEPARTS HERE, and this paragraph exists rather than a silent rewrite because
   CLAUDE.md requires a departure to name the evidence that beats the Roll Call! rule: the evidence
   is the probe table above, run on the device this ships to. (Roll Call! is the live classroom
   fallback and its 5- and 10-minute tones are very likely failing the same way on iPad, masked by
   its visual banner. That is its own to look at, not this work order's.) playToneSequence()'s
   scheduling loop below is still line for line (the tuned half of the lift was replaced by
   WO-2.64, at the head of this file). It is only the unlock that changes.

   WHAT REPLACES IT. Five rules, each load-bearing — four from the correction, and the fifth from
   WO-2.31, which is the door the correction left open rather than a fault in it:

     ONE CONTEXT, BORN IN A GESTURE. The first touch, click or keypress constructs it, and
     unlockAudio() is the only place in this file that constructs one at all.
     HELD FOR THE LIFE OF THE PAGE AND NEVER close()d. Every later tone is scheduled on it. The
     close()-on-a-timeout that came across with the lift is gone: it is what spent the iOS budget,
     and a closed context cannot be the one the next alert needs.
     NOTHING IS CONSTRUCTED OUTSIDE A GESTURE, EVER. An alert that arrives before the first touch
     schedules nothing and records `state: 'locked'`. Minting one there would be silent anyway
     (probe 2) and would cost a slot (probe 3); the arm is still on, so the next touch fixes it. In
     this app that gap is close to hypothetical — sending a student out is a tap, and the pass must
     be five minutes old before anything asks for a tone.
     A RESUME ON THE WAY BACK, AND AN UNCONDITIONAL RE-ARM. `visibilitychange → visible` resumes THE
     ONE context; it does not mint another, which is the defect probe 3 found. The re-arm is
     unconditional — not conditional on the state looking wrong — because `state` is not evidence of
     output on WebKit, which is this whole file's scar: a context reading `running` after an
     interruption is exactly the thing that cannot be trusted, and the cheapest correction available
     is the teacher's next touch resuming it from inside a gesture.
     AND A WAY BACK FROM THE INTERRUPTIONS `visibilitychange` NEVER SEES (WO-2.31). That event is
     the right hook for a suspend and the only one the correction had; an iOS interruption that
     leaves the app FOREGROUNDED fires it not at all. So the context's own `statechange` re-arms
     and resumes as well, and any tone asked for on a context that is not `running` re-arms before
     it schedules. contextStateChanged() below argues both, and neither of them makes the re-arm
     above conditional — that rule is untouched.

   THE EVENTS: `touchstart` (the iPad, and Roll Call!'s own), `pointerdown` (the laptop, where there
   is no touchstart), and `keydown` (a teacher driving the app from the keyboard would otherwise
   never unlock it at all). Roll Call! listens for touchstart alone because it is an iPad app in
   practice. */
const GESTURE_EVENTS = ['touchstart', 'pointerdown', 'keydown'];

let audioCtx = null;
/* How many contexts this page has EVER constructed. It must reach 1 and stop, and the harness
   asserts exactly that — see alertAudioState() below for what that number is worth and what it is
   not. */
let contextsMade = 0;
let contextOrigin = 'none';
let armed = false;

/* WO-2.31's three counters, and they are COUNTS RATHER THAN FLAGS because what a check has to be
   able to say is that a state change HAPPENED, not that one is in progress: an interruption this
   module recovers from in twenty milliseconds leaves nothing behind in `state`, and a fixture that
   could only read `state` would be asserting against a window it has to win a race to see.

     `interruptions` — times the held context has been seen leaving `running`.
     `recoveries`    — times it has come back to `running` after one of those. It does NOT say who
                       resumed it: this module's own try, the teacher's next touch and the wake-up
                       below all land here, and `wakeResumes` and `armed` are how they are told
                       apart.
     `wakeResumes`   — resumes attempted from `visibilitychange`, which is the one path this work
                       order is about NOT needing. A check that wants to prove a recovery happened
                       without the app being backgrounded and returned proves it by watching this
                       number stand still. */
let interruptions = 0;
let recoveries = 0;
let wakeResumes = 0;
let interruptedSince = false;

/* THE ONLY CONSTRUCTOR CALL IN THIS FILE, and it runs from a user-input listener or not at all.
   Idempotent on purpose: one touch fires pointerdown and touchstart both, and a page that has
   already unlocked should get a resume out of this rather than a second context. */
function unlockAudio() {
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      contextsMade += 1;
      contextOrigin = 'gesture';
      /* WO-2.31, and it is registered HERE because this is the only place a context comes into
         existence — one context, one listener, and no way for a second registration to arrive. */
      if (audioCtx.addEventListener) audioCtx.addEventListener('statechange', contextStateChanged);
    }
    if (audioCtx.state === 'running') { disarm(); return; }
    /* Not awaited, and it does not need to be: the tones are scheduled on the context's own clock,
       and a resume() that hangs (probe 3's shape, on a context this file will never create) costs
       nothing but a promise nobody is holding. */
    if (audioCtx.resume) {
      audioCtx.resume().then(() => {
        if (audioCtx && audioCtx.state === 'running') disarm();
      }, () => {});
    }
  } catch (e) { /* An unlock that cannot run is not a reason to take the app down. */ }
}

/* Armed until the context is actually running, rather than one-shot the way the lift is: a first
   gesture whose resume() did not take would otherwise leave the page with no second chance. */
function arm() {
  if (armed) return;
  armed = true;
  GESTURE_EVENTS.forEach((type) => {
    document.addEventListener(type, unlockAudio, { passive: true });
  });
}

function disarm() {
  if (!armed) return;
  armed = false;
  GESTURE_EVENTS.forEach((type) => {
    document.removeEventListener(type, unlockAudio);
  });
}

/* ── THE INTERRUPTION `visibilitychange` CANNOT SEE (WO-2.31) ──

   THE DOOR THE CORRECTION ABOVE LEFT OPEN, and it is the failure WO-2.29 was written to fix
   arriving by another route. `visibilitychange → visible` is the right hook for a SUSPEND: the app
   went away and came back. AN iOS AUDIO INTERRUPTION THAT LEAVES THE APP FOREGROUNDED FIRES NO
   `visibilitychange` AT ALL — an incoming call, a FaceTime request, an alarm. The session is taken
   away, the held context is left interrupted, and with the page never hidden nothing re-arms and
   nothing resumes. The next overdue alert schedules its oscillators onto a dead context and the
   room hears nothing. It does not self-heal either: the audio stays dead until the app is
   backgrounded and returned, or reloaded.

   WHY THE CONTEXT'S OWN `statechange`, WHICH IS A CHOICE THE WORK ORDER LEFT OPEN. It named three
   candidates — this, `focus`/`blur` on the window, and re-arming at alert time — and the third is
   below in playToneSequence() because the work order requires it to exist whatever else does. This
   is the first because it is the event the platform emits FOR this: WebKit moves the context to
   `interrupted` and fires it on the object that changed, so the signal is exactly as wide as the
   thing being watched. `focus`/`blur` fires for a dozen things that are not audio — a tap in the
   address bar, a share sheet, a passcode screen — and is not guaranteed for an interruption banner
   that never takes focus away, so it would be both noisier and less accurate.

   AND IT NEEDS NO ORDERING GUARANTEE, which the two `visibilitychange` listeners below and in
   src/attendance.js do. This one is registered on the CONTEXT and shares its target with nothing
   in the app, so there is no registration order to get right and no import order that can silently
   reverse it.

   IT ARMS FIRST AND RESUMES SECOND, and that order is the load-bearing part. The re-arm is the
   half that is certain to work — the teacher's next touch anywhere resumes the context from inside
   a gesture, which is the only kind of resume this device has been seen to settle (probe 1 against
   probe 3) — and the resume() is the cheap optimistic try that costs a promise nobody is holding
   if it hangs the way probe 3's did.

   AND IT STAYS ARMED AFTERWARDS, EVEN WHEN THE RESUME SAYS IT WORKED. That reads like a missing
   disarm() and it is the fourth rule of the unlock block applied here: `running` is not evidence
   of output on WebKit, and a context reading `running` after an interruption is precisely the
   thing this file has learned not to trust. The arm costs three passive listeners and the next
   touch clears it through unlockAudio(); trusting the state costs the room an alert. */
function contextStateChanged() {
  if (!audioCtx) return;
  if (audioCtx.state !== 'running') {
    interruptions += 1;
    interruptedSince = true;
    arm();
    if (audioCtx.resume) {
      try { audioCtx.resume().then(() => {}, () => {}); } catch (e) {}
    }
    return;
  }
  if (interruptedSince) { interruptedSince = false; recoveries += 1; }
}

arm();

/* THE WAY BACK FROM A SUSPEND. It resumes the one context and re-arms; it constructs nothing, which
   is the whole of what changed here — the shipped version primed (and closed) a context on every
   resume, and that is the second half of what spent iOS's budget.

   IT RUNS BEFORE src/attendance.js's LISTENER, AND THAT ORDERING IS LOAD-BEARING RATHER THAN LUCKY.
   That module imports this one at its top, so this file's body — and this addEventListener — runs
   first, and listeners on the same target fire in registration order. So on the way back from a
   suspend the context is resumed BEFORE paintPassElapsed() computes the alert that the same event
   is about to fire, which is exactly the case Acceptance line 6 goes to the iPad to try. Moving this
   listener into a function called later, or importing the other way round, quietly reverses it. */
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState !== 'visible') return;
  if (audioCtx && audioCtx.state !== 'running' && audioCtx.resume) {
    /* WO-2.31: counted, and counted HERE rather than at the resume, so that a check can prove a
       recovery happened WITHOUT this path by watching the number stand still. */
    wakeResumes += 1;
    try { audioCtx.resume().then(() => {}, () => {}); } catch (e) {}
  }
  arm();
});

/* ── THE SEAM THE HARNESS READS, AND THE HONEST LIMIT OF IT ──

   A headless browser cannot hear anything, so what it is given instead is a record of what the
   AUDIO PATH DID rather than of what the caller meant to do: an entry is written after the
   oscillators have been constructed, connected and started, and it carries how many of them there
   were and what state the context was in. A build whose tone throws records the error and a short
   count; a build that stopped asking records nothing at all.

   WHAT THIS SEAM CANNOT DO IS TELL AUDIBLE FROM INAUDIBLE, and that is not a caveat, it is the
   defect that shipped: through the whole of the 2026-08-14 failure these entries read
   `played: true, oscillators: 10, state: "running"` on an iPad that made no sound, because
   `running` is exactly what silent probe 2 reported. No browser automation can close that gap; the
   👤 line is the only thing that can, and it is the only thing that did.

   WHAT IT CAN NEWLY ASSERT is the MECHANISM the fix turns on, which is machine-checkable in a way
   audibility is not: that exactly one AudioContext was ever constructed, that it was constructed in
   a gesture, that no alert and no resume constructed another, and that it is still open. Each entry
   therefore carries `ctx` — how many contexts existed when this tone was scheduled — and `ctxTime`,
   the context's own clock at that moment. A per-alert context reads a `ctxTime` of ~0 and pushes
   `ctx` up by one each time; a held one reads its whole age in seconds and never moves the count.
   That is the fingerprint of the falsified build, and it is what alertAudioState() is read against.

   AND SINCE WO-2.31 EACH ENTRY CARRIES `rearmed`, which is the one thing that separates two silences
   that look identical from outside: a tone scheduled onto a context that is not `running` with the
   gesture listener re-armed is WAITING FOR A TOUCH, and the same tone with nothing re-armed is DEAD.
   alertAudioState() carries the other half — `interruptions`, `recoveries` and `wakeResumes`, so
   that a recovery which happened without the app being backgrounded and returned can be told from
   one that only happened because it was.

   Capped, and read-only from outside. Nothing in the app reads it — src/shell.js's window.planbook
   entry says why a seam is allowed to exist here at all. */
const LOG_CAP = 12;
const soundLog = [];

export function alertSoundLog() {
  /* A nested `heard` list (WO-2.65) is copied with its objects, so a caller holding the result
     cannot edit what the log says it heard. */
  return soundLog.map((e) => Object.assign({}, e, {
    heard: (e.heard || []).map((h) => Object.assign({}, h)),
  }));
}

/* The context itself, described rather than handed over — a harness holding the real object could
   resume or close it and change the thing it is measuring. `state` is read live, so a build that
   went back to closing the context after the last note reports `closed` here. */
export function alertAudioState() {
  return {
    contexts: contextsMade,
    origin: contextOrigin,
    state: audioCtx ? audioCtx.state : 'none',
    currentTime: audioCtx ? Math.round(audioCtx.currentTime * 1000) / 1000 : 0,
    armed: armed,
    /* WO-2.31. Three counts of things that have already happened, kept because a state that was
       restored twenty milliseconds ago reads identically to one that was never disturbed — see
       where they are declared for what each one does and does not claim. */
    interruptions: interruptions,
    recoveries: recoveries,
    wakeResumes: wakeResumes,
  };
}

function record(entry) {
  soundLog.push(entry);
  while (soundLog.length > LOG_CAP) soundLog.shift();
  return entry;
}

/*
  Schedule a list of {f, t, dur, gain?, type?, attack?} notes ON THE HELD CONTEXT. AudioContext-only
  — NO AUDIO ASSETS, which is what keeps the no-dependencies rule: an oscillator is a browser API,
  not a library, and nothing is fetched. Each note gets a short attack so the repeated beeps stay
  crisp and attention-grabbing. `type` defaults to 'square' and `attack` to 0.015 s (WO-2.64), so a
  note without them plays exactly as it did when every note was Roll Call!'s.

  THE SCHEDULING LOOP IS ROLL CALL!'s src/dashboard.html:3467–3485, LINE FOR LINE. What is not
  lifted is the frame around it, and the unlock block above is the argument: that version made its
  own context per sequence and closed it on a timeout after the last note, and on iOS that is a
  context born five minutes after the last touch — silent by construction, and one slot of a capped
  budget. So this one is handed the context, never makes one, and never closes it.

  NO CONTEXT MEANS NO TONE AND NO CONSTRUCTION — the alert arrived before the page was ever touched.
  It is recorded as `locked` rather than swallowed, so the seam can tell it from a build that has
  stopped asking. The arm is still on and the next touch will unlock; nothing here needs to retry.
*/
/* EXPORTED FOR THE HARNESS ONLY (WO-2.64): the default-type/default-attack claim needs a note list
   with no `type` and no `attack`, and neither builder returns one any more. Nothing in the app
   calls it from outside this file; window.planbook.alertSound is how verify-shell reaches it. */
export function playToneSequence(notes) {
  let made = 0;
  let rearmed = false;
  /* WO-2.65: what the loop SET ON THE NODES, collected as it goes — the type and frequency read
     back off the oscillator, the offset, duration, peak and attack being the very values handed to
     the scheduling calls (defaults applied). Copying the input list here would be the gap this
     closes, one level down. */
  const heard = [];
  const ctx = audioCtx;
  if (!ctx) {
    return { oscillators: 0, state: 'locked', ctx: contextsMade, ctxTime: 0, rearmed: false, error: '',
      notes: [] };
  }
  try {
    /* THE CHEAP FALLBACK, AND IT IS THE ONE WO-2.31 REQUIRES TO EXIST WHATEVER ELSE DOES. Whatever
       left the context in this state — an interruption whose `statechange` never arrived, a
       resume() that hung the way probe 3's did, a platform with neither — a tone asked for on a
       context that is not `running` RE-ARMS THE GESTURE LISTENER, so the teacher's next touch
       anywhere resumes it from inside a gesture. THE COST OF THAT IS ONE MISSED ALERT RATHER THAN
       A DEAD FEATURE: this tone may well go onto no output, and the next one will not.

       AND THE RE-ARM IS RECORDED RATHER THAN ONLY DONE. A silent alert has two causes a room
       cannot tell apart and a log must — `rearmed: true` beside a state that is not `running` says
       "waiting for a touch", and its absence says "dead". That is the distinction this entry
       already draws between `silenced` and `locked`, asked of a third case.

       The resume() below is unchanged and still cheap and unawaited, on a context that was born in
       a gesture — the one kind whose resume() the device has been seen to settle (probe 1 against
       probe 3). It is the optimistic half; the arm is the half that cannot fail. */
    if (ctx.state !== 'running') {
      arm();
      rearmed = true;
      if (ctx.resume) { try { ctx.resume().then(() => {}, () => {}); } catch (e) {} }
    }
    const t0 = ctx.currentTime;
    notes.forEach((n) => {
      const start = t0 + n.t, end = start + n.dur, peak = n.gain || 0.32;
      const attack = n.attack || 0.015;
      const osc = ctx.createOscillator(), g = ctx.createGain();
      osc.connect(g); g.connect(ctx.destination);
      osc.frequency.value = n.f; osc.type = n.type || 'square';
      g.gain.setValueAtTime(0.0001, start);
      g.gain.exponentialRampToValueAtTime(peak, start + attack);
      g.gain.exponentialRampToValueAtTime(0.0001, end);
      osc.start(start); osc.stop(end + 0.02);
      made += 1;
      heard.push({ f: osc.frequency.value, type: osc.type, t: start - t0, dur: end - start,
        peak: peak, attack: attack });
    });
    return { oscillators: made, state: ctx.state, ctx: contextsMade,
      ctxTime: Math.round(t0 * 1000) / 1000, rearmed: rearmed, error: '', notes: heard };
  } catch (e) {
    /* `rearmed` rides the error arm too: a context that threw on createOscillator() is the deadest
       shape there is, and whether the next touch has been given a way to fix it is exactly what a
       reader of this entry needs to know. */
    return { oscillators: made, state: 'unavailable', ctx: contextsMade, ctxTime: 0,
      rearmed: rearmed, error: (e && e.name) || 'Error', notes: heard };
  }
}

/* 5-minute alert (WO-2.64, the low pulse): three soft triangle "ba-dum" pairs at A4, 0.9 s apart —
   six notes. `t` is absolute from the start of the tone, as it was before. */
function playAlertFive() {
  const notes = [];
  let t = 0;
  for (let i = 0; i < 3; i++) {
    notes.push({ f: 440, t: t,        dur: 0.16, type: 'triangle', gain: 0.6, attack: 0.01 });
    notes.push({ f: 440, t: t + 0.19, dur: 0.20, type: 'triangle', gain: 0.5, attack: 0.01 });
    t += 0.9;
  }
  return notes;
}

/* 10-minute alert: higher (C5), quicker and a touch louder — four pairs 0.6 s apart, eight notes. */
function playAlertTen() {
  const notes = [];
  let t = 0;
  for (let i = 0; i < 4; i++) {
    notes.push({ f: 523.25, t: t,        dur: 0.14, type: 'triangle', gain: 0.62, attack: 0.01 });
    notes.push({ f: 523.25, t: t + 0.16, dur: 0.17, type: 'triangle', gain: 0.52, attack: 0.01 });
    t += 0.6;
  }
  return notes;
}

/*
  THE ONE THING src/attendance.js CALLS. A level, and nothing else: no student, no class, no pass.

  ONE TONE PER TICK EVEN WHEN TWO STUDENTS CROSS TOGETHER, at the worse of the levels — the same
  shape as the single sentence beside it, and for a sharper reason. Two sequences started in the
  same millisecond are not two alerts, they are one three-second smear a teacher cannot count or
  identify, and the second tone would be the one that told her less. src/attendance.js's caller is
  where the maximum is taken.

  A SILENCED ALERT IS STILL RECORDED, with `played: false` and no oscillators. That is what lets a
  check tell "the preference silenced it" apart from "nothing asked for it any more", which are the
  same absence to anyone listening. `played: true` means this module TRIED — it is not a claim that
  a room heard anything, and on a page nobody has touched yet it sits beside `state: 'locked'` and a
  count of zero.
*/
export function playOverdueAlert(level) {
  const want = level >= 2 ? 2 : 1;
  const notes = want === 2 ? playAlertTen() : playAlertFive();
  /* The three things that make the two patterns tellable apart, carried into the record so that a
     check can assert it without ears: how many notes, what the first one is, and how loud. */
  const shape = { level: want, notes: notes.length, first: notes[0].f, peak: notes[0].gain || 0.32 };
  if (!soundsOn()) {
    /* `rearmed: false` and not the live `armed`, which are two different facts: this says THIS
       ALERT did not have to reach for the listener, and a muted one never does — it never asks the
       context for anything. alertAudioState() is where the live arm is read. */
    record(Object.assign(shape, { played: false, oscillators: 0, state: 'silenced',
      ctx: contextsMade, ctxTime: 0, rearmed: false, error: '', heard: [] }));
    return false;
  }
  const ran = playToneSequence(notes);
  record(Object.assign(shape, { played: true, oscillators: ran.oscillators,
    state: ran.state, ctx: ran.ctx, ctxTime: ran.ctxTime, rearmed: ran.rearmed,
    error: ran.error, heard: ran.notes }));
  return !ran.error && ran.oscillators > 0;
}

/*
  ── THE CONTROL ──

  Painted from the preference at boot — which is what makes a silence survive a reload and an app
  relaunch — and after every flip.

  Read back from soundsOn() rather than from the value just written, which is this feature's whole
  error path and is src/presentation.js's rule applied to the opposite failure: localStorage can
  refuse a write (Safari in a private window throws on access), and a switch that showed itself off
  anyway would promise a silence the next alert would break. Refused, the switch goes back to where
  the preference is — and since WO-1.71 that is load-bearing in a way it was not for a button: a
  checkbox flips ITSELF on the tap, before this runs, so writing `checked` from the preference here
  is what undoes a flip that did not take.

  NO STRIP UNDER THE HEADER, which presentation mode has and this deliberately does not. That strip
  exists because the cost of forgetting presentation mode is a disclosure to a room; the cost of
  forgetting this one is a missed tone on a screen that is still tinted and a sentence that is still
  announced. A second permanent band across every screen is more than that is worth.

  THAT ARGUMENT USED TO END "and the muted icon is on the glass either way", AND FROM WO-1.71 IT IS
  NOT. The switch is behind the gear, so a silenced device shows nothing in the header at all. What
  remains on the glass is the tinted card and the announced sentence — which is the half of the alert
  that was never a preference — and the owner's call (2026-10-09) is that this is enough: the sound
  is set and forgotten, not flipped mid-period. Recorded here, where the premise used to be, so the
  next reader does not restore a header icon on the strength of the old sentence.
*/
export function refreshSoundChrome() {
  const on = soundsOn();
  const input = document.getElementById(SWITCH_ID);
  if (!input) return;
  input.checked = on;
}

/*
  Flip it. Announced, like every other switch here, and what is announced is the state — a teacher
  who has just turned the sound off is entitled to hear that the sentence and the card colour are
  still there, because that is the difference between a quieter alert and no alert.

  It plays no confirmation tone. A beep on the tap would be useful feedback and it is also a beep in
  a silent room during the exact minute a teacher reaches for this control, so it is the owner's
  call rather than this work order's.
*/
export function toggleAlertSounds() {
  const on = setSoundsOn(!soundsOn());
  refreshSoundChrome();
  announce(on
    ? 'Alert sounds are on. An overdue hall pass will sound as well as being announced.'
    : 'Alert sounds are off. An overdue hall pass is still announced and still colours its card.');
  return on;
}
