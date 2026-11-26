/*
  Boot, and the wiring for everything in the app shell.

  This is the only module index.html loads directly; everything else it imports. Keeping one
  entry point means the load order is stated in one place rather than in five <script> tags.

  A convention this file sets, because WO-1.2 is the first code and every later work order
  will copy whatever it finds here:

    Handlers are attached by delegation, from declarative `data-*` hooks in the markup —
    never `onclick="..."` attributes. Roll Call! uses inline onclick everywhere and it works
    there, because that app is one file with everything on `window`. Planbook is ES modules,
    where an inline attribute is evaluated in global scope and cannot see a module's
    exports; `onclick="openModal('x')"` would throw "openModal is not defined" and it would
    throw at click time rather than at load time, which is the worst place to find out.

    The hooks, all handled by the one listener below:
      data-modal-open="<overlayId>"   opens that overlay. `aboutModal` is the one exception and it
                                      is handled in the listener rather than here: its last line is
                                      written from Cache Storage before the panel is shown (WO-8.10)
      data-modal-close                closes the overlay it sits inside, asking its close guard first
                                      if it has one (the assignment editor, WO-3.50)
      data-pill-group                 on a container: its .pill children single-select
      data-install-dismiss            snoozes the install banner
      data-update-reload              the update strip's Reload (WO-8.17): saves, then reloads onto
                                      the newer build. Nothing but a tap ever reloads
      data-presentation-toggle        turns presentation mode on or off — on the header button and
                                      on the strip's own "Turn it off", which are the same flip
      data-sounds-toggle              silences the overdue-pass tone, or lets it sound again
                                      (WO-2.29). The Sound alerts switch inside Settings since
                                      WO-1.71, which moved it out of the header: the owner's test is
                                      used in class or set and forget, and the sound is a preference.
                                      It silences the TONE only: the announcement and the card
                                      colour are not a preference and are never taken away
      data-settings-open              the header's gear (WO-1.71): names the open class on the
                                      roster door, then opens Settings. A door inside that dialog
                                      carries the hook its header icon carried and is routed below
                                      exactly as the icon was, after leaveSettings()
      data-settings-back              "‹ Settings" in the header of Roster, Classes and terms and
                                      Your details (WO-1.72). Drawn only when the hub opened that
                                      dialog, forgotten on every close; closes the dialog, reopens
                                      Settings and puts focus on the door that was used
      data-year-picker                renders the year list, then opens the year modal
      data-year-switch="<year>"       opens that year document
      data-year-create                on a <form>: creates the year typed into it
      data-backup-panel               fills the backup panel, then opens it
      data-backup-download            downloads the open year document as a file
      data-backup-download-all        downloads every year on the device, in one zip file
      data-backup-file                on an <input type=file>: reads the chosen backup
      data-backup-drop                on a container: accepts a dropped backup file
      data-backup-confirm             carries out the restore the confirm dialog describes
      data-backup-cancel              abandons it, having written nothing
      data-class-manage               fills the classes panel, then opens it
      data-view-home                  puts the class grid back in <main> — the way back, carried by
                                      the "All classes" tab at the head of the class row and by the
                                      class view's own panel header, which are two doors onto one
                                      route rather than two controls
      data-class-tab="<classId>"      makes that class the open one AND puts its working surface in
                                      <main> — carried by the home screen's cards, which is how you
                                      ENTER a class, and by the header's tab row, which is how you
                                      SWITCH between them. The two are never on screen together:
                                      the tab row is drawn on the class view only (src/classes.js).
                                      ON THE CALENDAR IT MOVES THE LENS AND NOT THE SCREEN (WO-6.6):
                                      the calendar is a screen ABOUT a class rather than of one, so
                                      the tap keeps the month up and re-aims it at the class just
                                      chosen. Which class is open still moves, in the same one
                                      function that has always written it. The concern list does
                                      the same (WO-4.2), and the assignment list and the score grid
                                      stay up too since WO-3.45, repainted for the new class
      data-class-create              on a <form>: creates the class typed into it
      data-class-copy="<classId>"     duplicates that class's terms and categories into a fresh
                                      class, right beside it — the roster, attendance, assignments,
                                      scores and passes stay behind. Active rows only (WO-1.22)
      data-class-rename="<classId>"   turns that row into a rename field
      data-class-rename-save="<id>"   on a <form>: saves the name typed into that row
      data-class-rename-cancel        abandons the rename
      data-class-move-up="<classId>"  moves that class one place earlier in the tab order
      data-class-move-down="<id>"     one place later
      data-class-archive="<classId>"  takes it off the tab bar, keeping everything in it
      data-class-restore="<classId>"  puts an archived class back
      data-class-delete="<classId>"   opens the confirm that counts what deleting destroys
      data-class-delete-confirm       carries out that deletion
      data-class-delete-cancel        abandons it, having written nothing
      data-term-manage="<classId>"    opens the term editor for that class (empty = the open one)
      data-term-select="<termId>"     makes that term the open one in the open class
      data-term-add                   adds a term to the class the editor is open for
      data-term-remove="<termId>"     removes it, unless it holds an assignment
      data-term-preset="<key>"        replaces the term list with a starting structure
      data-term-field="label|start|end" + data-term-id: an input; edits that field as it is typed,
                                      and on `change` writes a date committed empty. NO EVENT
                                      REBUILDS IT (WO-1.48): the rebuild is on the Clear beside the
                                      field — `data-date-clear` below — and on nothing else
      data-date-field                 on the wrapper a date input and its Clear share; how the
                                      button below finds the field it is about, which is what lets
                                      one route serve all ten fields including the four with no id
      data-date-clear                 the Clear beside every one of the ten date fields, on all five
                                      surfaces. It empties the field, writes the empty value where
                                      there is a document to write to, and throws the element away
                                      so iPadOS's picker forgets the day it is still holding
                                      selected. **The only path that resets a date field** — a
                                      native date input reports the same empty value for a date
                                      half typed and a date deliberately emptied, so an event
                                      cannot tell them apart and this button does not have to
                                      (WO-1.48; clearDateField() carries the reasoning)
      data-category-manage="<classId>" opens the grading categories for that class
      data-category-add               adds a category to the class the editor is open for, at 0%
      data-category-move-up="<id>"    moves that category one place earlier in the list
      data-category-move-down="<id>"  one place later
      data-category-remove="<id>"     removes it — on the tap when nothing is filed under it, and
                                      through a confirm that counts the assignments and scores when
                                      something is
      data-category-remove-confirm    carries out that removal
      data-category-remove-cancel     abandons it, having written nothing
      data-category-field="name|weight|dropLowest" + data-category-id: an input; edits that field
                                      as it is typed, and redraws the running weights total beside
                                      it. dropLowest (WO-3.69) is how many of each student's lowest
                                      scores the category leaves out; blank or 0 deletes the key.
                                      Since WO-3.83 there is one dropLowest field per term, each also
                                      carrying data-term-id="<termId>", and it writes that term's count
                                      in dropLowestByTerm — the first edit on a category still on the
                                      year-wide number converts it, in the same update()
      data-grading-mode="weighted|points" the categories editor's mode control (WO-3.31). The pill
                                      that is the class's current mode does nothing; the other one
                                      opens the confirmation, which writes nothing until its button
      data-grading-mode-confirm       carries out the switch the confirmation describes — one
                                      update() writing the key, or deleting it on the way back
      data-grading-mode-cancel        abandons it, having written nothing
      data-letter-scale               opens the letter-grade bands. One door, and it is document-
                                      level: the per-class override is reached from the subject row
                                      inside that panel, because the class-manager row is full
      data-scale-subject="<classId>"  which scale the panel is showing; empty means the year's own
      data-scale-override-on="<id>"   gives that class its own bands, copied from the year's
      data-scale-override-off="<id>"  puts it back on the year's bands, discarding its own
      data-band-add                   adds a band to the scale the panel is showing, at 0%
      data-band-move-up="<index>"     moves that band higher in the list; the list order IS the
                                      order a percentage is read against
      data-band-move-down="<index>"   one lower
      data-band-remove="<index>"      removes it, on the tap — nothing is filed under a band
      data-band-field="letter|min" + data-band-index: an input; edits that band as it is typed, and
                                      redraws the derived range beside every row below it
      data-signal-panel               fills the signal-threshold panel, then opens it. THREE doors
                                      onto it since WO-4.2 — the class manager, the concern list's
                                      own panel header, and that list's signal card — and one hook,
                                      because they are one route and not three. It is document-level
                                      for the reason data-letter-scale is: these are year-wide
                                      settings and the class-manager row is full
      data-signal-threshold="<key>"   an input; edits that threshold as it is typed, redraws the
                                      line counting how many differ from their defaults, and since
                                      WO-4.2 redraws the concern list behind the panel on the
                                      keystroke — that work order's fifth acceptance line
      data-signal-reset               puts every threshold this build names back to its default,
                                      which DELETES the keys rather than writing the numbers in —
                                      src/signal-settings.js argues why at the function
      data-signals-filter="<classId>"  which classes the concern list is about; an empty value is
                                      every class (WO-4.2). A LENS and not a selection, like the
                                      calendar's: it changes nothing about which class is open, and
                                      it is not remembered. The ARRIVAL sets it from the door — every
                                      class from the home screen, the open class from the pill — and
                                      a tap on a class TAB moves it rather than moving the screen
      data-signals-rule="<ruleId>"    which rule the list is filtered to; an empty value is every
                                      rule. Drawn only for rules that actually fired, and it moves
                                      the LEAD sentence on a row as well as choosing the rows.
                                      Recomputed on arrival and stored nowhere, like the filter above
      data-signals-sort               on a <select>: how the list is ordered. Read on `change` rather
                                      than `input`, like the other two <select>s in this file. Its
                                      default is the owner's ruled order and every arrival returns
                                      to it — what protects the phase's argument is which option the
                                      list OPENS on, not which options are absent
      data-signal-row="<id>|<class>"  opens the signal card for that row — one student, every rule
                                      she tripped, and the numbers under each sentence. A modal over
                                      the list rather than a seventh view, so the list is still
                                      scrolled where she left it (plans/gradebook-surfaces.md)
      data-signal-card-detail         from the card to that student's grade detail. It is the one
                                      hook on this screen that navigates, and WHERE it goes is
                                      resolved in the listener because the row may be about a class
                                      that is not the open one: the class is selected first
      data-signals-hidden="<dir>"     opens or closes one column's cooldown rows (WO-4.5). The count
                                      of them is on the button in both states, because a suppressed
                                      hit is COUNTED as well as recoverable and a control that
                                      stopped saying how many once you opened it would be a number
                                      you had to close the thing to read
      data-signal-undo="<key>"        *Write anyway* — one suppressed row put back on the list for
                                      this arrival (the owner, 2026-08-20). It writes NOTHING: the
                                      cooldown suggests and does not hold the door shut, and a
                                      decision recorded in the year document would be a suppression
                                      a teacher could not find to undo. The key is
                                      `student|rule|class`, which is the cooldown's own key plus the
                                      class, because the same student in two sections is two rows
                                      and two conversations
      data-signal-quiet="<id>|<cls>"  a quiet-middle row, and it is the only row on this screen that
                                      does NOT open the signal card: the card answers "why is she on
                                      the list" and the whole of what is true about a quiet student
                                      is that she is on none. It goes to her record, resolved here
                                      for data-signal-card-detail's reason
      data-class-screen="<view>"      moves between the open class's screens — Attendance ·
                                      Assignments · Scores · Calendar (WO-6.6) · Signals (WO-4.2).
                                      Drawn by src/screen-nav.js on every one of them, and it never
                                      changes WHICH class is open, only which screen of it. A class
                                      always opens on Attendance, so nothing here writes down which
                                      screen was left (src/views.js). The last two are the ones that
                                      are not screens OF the class: arriving on either resets what it
                                      holds — the month to today, the list to the ruled order — and
                                      both filter to the class you came from
      data-assignment-new             adds an assignment to the open class and term, and opens the
                                      editor on it
      data-assignment-create-cancel   removes the assignment written by that still-open create flow
      data-assignment-edit="<id>"     opens the editor for that assignment — worn by the name on the
                                      assignment list (WO-3.54) and on a score-grid column head
                                      (WO-3.62), one handler for both
      data-assignment-move-up="<id>"  moves it one place earlier inside its own category group
      data-assignment-move-down="<id>"  one place later
      data-assignment-sort="name|points|assigned|due|entered"  a column heading of the list (WO-3.55):
                                      sorts what is under each category — first tap the useful
                                      direction, second the reverse, third the teacher's order. A
                                      view, and it WRITES NOTHING, so it chains nothing
      data-assignment-sort-reset      ↺ Your order, in the Actions heading while a sort is on: back to
                                      the order the arrows set, and the arrows with it. Writes nothing
      data-assignment-duplicate="<id>"  opens the copy dialog — into other sections of the course
      data-assignment-copy-door       the editor's Copy into other classes…, shown during a create:
                                      settles the editor's dates (WO-3.50), closes it, and opens the
                                      copy dialog on the new one
      data-assignment-move-confirm    the scored-move confirm's Move it to <term> (WO-3.50): files the
                                      assignment under the term its due date is in, scores and all,
                                      and closes it and the editor behind it
      data-assignment-move-keep       its Keep it in <term>: closes both, having written nothing
      data-assignment-hold="<id>"     the editor's "Hold out of the grade" box (WO-3.46): opens the
                                      hold confirm over the editor on the tap — never at the close —
                                      except on a column the open create flow has only just written
                                      with nothing entered, which it holds or commits on the tap
      data-assignment-copy-class="<id>"  the tick on one class's line of the copy dialog (WO-3.48, a
                                      line since WO-3.49); a tick matches that class's category BY
                                      NAME, never by carrying an id across, and starts both dates on
                                      the source line's
      data-assignment-copy-confirm    writes one copy per ticked class, each with a new id, the term
                                      its own dates pick and no scores, and the source line's held
                                      edits — with the term its due date then picks (WO-3.50) — all
                                      in one update()
      data-assignment-copy-cancel     abandons it, having written nothing
      data-assignment-delete="<id>"   opens the confirm that counts the scores it takes with it —
                                      empty on the editor's own Delete…, meaning "the open one"
      data-assignment-delete-confirm  carries out that deletion
      data-assignment-delete-cancel   abandons it, having written nothing
      data-assignment-field="name|points|assigned|due" + data-assignment-id: an input; edits that
                                      field as it is typed, and on `change` writes a date committed
                                      empty. THIS IS THE PAIR WO-1.47 WAS REPORTED AGAINST: the
                                      rebuild was on `change` until then and ate the field a due
                                      date was being typed into. It is on no event at all now —
                                      `data-date-clear` above, the same answer data-term-field
                                      takes (WO-1.48). `points` stores what was typed, INCLUDING 0
      data-assignment-category="<id>" a <select>; files that assignment under another category of
                                      the same class, on `change` rather than on `input`
      data-assignment-copy-category="<classId>"  a <select> on one line of the copy dialog; which of
                                      THAT class's categories it lands in. There is no term control:
                                      the dates pick the term (WO-3.49)
      data-assignment-copy-assigned="<classId>"  a date input; that class's copy's assigned date
      data-assignment-copy-due="<classId>"  a date input; that class's copy's due date. Both are
                                      proposals on `input` and `change` alike, emptied by the Clear
                                      beside each
      data-assignment-copy-source="categoryId|assigned|due"  a field on the source's own line of the
                                      copy dialog; HELD, not written as typed — the confirm saves it
                                      with the copies, and Cancel, the ✕ and Escape drop it
      data-assignment-copy-name       an input; the copy's name, held as a proposal until confirmed.
                                      Each keystroke repaints the dialog's foot, so the confirm
                                      disables while the name is blank (WO-3.56)
      data-assignment-done            the editor's Done, which also carries data-modal-close: the one
                                      close that may refuse a blank name (WO-3.56, ruling 4), so it
                                      is answered ahead of the generic close and asks the guard's
                                      question itself, saying which gesture it is
      data-accommodation-prompt       on a container inside the assignment editor: the host
                                      src/accommodation-prompt.js paints the summary into. Markup,
                                      never a click target
      data-accommodation-names        the one control in that prompt; shows or hides WHICH students
                                      the counts are about. Refused while presentation mode is on,
                                      by the module rather than here — this file states no part of
                                      that rule (src/supports.js owns all of it)
      data-absence-prompt             not a control: the empty host on the REGISTRY that the second
                                      prompt in that same module paints into (WO-4.4). One element,
                                      the same contract [data-past-due] has
      data-absence-clause             the one control in THAT prompt; shows or hides what the
                                      student's plan says about attendance. Refused while
                                      presentation mode is on, by the module, for the reason above
      data-score-cell="<assignmentId>" + data-score-student="<id>": ONE SCORE. It is FIVE hooks in
                                      one element since WO-3.25, which nothing else in this file is:
                                      a beforeinput target that refuses any character a score cannot
                                      contain (`1e3` and `0x1f` are numbers to Number() and not to a
                                      gradebook), an input that saves as it is typed, a keydown
                                      target (Enter down the column, L M X for the flags, C to clear
                                      and N for the note since WO-3.61, ⌫ on an empty cell to clear
                                      it, `?` for the keys dialog), and a focusin target so the flag bar
                                      knows which cell it is pointed at. An empty field with no flag
                                      DELETES the key rather than storing a null — blank means
                                      ungraded (docs/data-model.md)
      data-score-flag="late|missing|excused|clear"  the flag bar; marks the cell the teacher is in and
                                      hands focus back to it. It exists because a decimal keypad has
                                      no letters on it, so the keyboard path above is unreachable on
                                      an iPad
      data-score-note-open            the flag bar's Note button (WO-3.32): opens the note panel on
                                      the cell the teacher is in, as N in a score cell does since
                                      WO-3.61. Hidden while presentation mode is on, when N does
                                      nothing
      data-score-note                 on the note panel's <input>: saves the note as it is typed; an
                                      empty field deletes the key rather than storing ""
      data-score-note-done            shuts the note panel and hands focus back to its cell
      data-score-note-remove          takes the note off the cell and shuts the panel
      data-scores-sort="first|last"   the score grid's sort toggle (WO-3.60): redraws the rows in
                                      that order. A view — never remembered, back to last on every
                                      arrival, and never the grade sheet's order
      data-scores-search              on an <input>: narrows the score grid's rows as it is typed,
                                      by the registry's own rule (WO-3.29); Escape in it empties
                                      it. Remembered nowhere, and emptied on every arrival
      data-scores-search-clear        the ✕ beside it (WO-2.58): empties it, shows every row and
                                      blurs the field. Drawn only while the field holds text
      data-scores-category="<catId>"  the score grid's category pills (WO-3.28): only that
                                      category's assignment columns are built, with its average
                                      as a third frozen column; an empty value is All. Remembered
                                      nowhere, and back to All on every arrival
      data-score-hold="<id>"          Hold or Commit on a score-grid column head (WO-3.46): opens the
                                      confirm naming every grade the flip would move, which writes
                                      nothing until its button. The direction is the column's state
      data-hold-confirm               that confirm's Hold it / Commit it: one update() flips the
                                      column and touches no score, and the screens behind it redraw
      data-hold-cancel                its other button: closes it, having written nothing
      data-term-record-open="<termId>" the Record bar's button (WO-3.73): opens Record Q1 grades for
                                      the class in its data-term-record-class and that term — the
                                      first form, the changed form, or the refusal under a projector.
                                      Opening writes nothing
      data-term-record-confirm        that dialog's Record Q1 grades: appends one recording of the
                                      whole class's term, and the bar is repainted
      data-term-record-cancel         its Not now / Not yet / Close: closes it, having written nothing
      data-term-record-home="<classId>" a class's button on the All classes bar (WO-3.74): opens that
                                      class on the Scores of the term in its data-term-record-term —
                                      the class's newest waiting term, the engine's answer — with the
                                      Record dialog open over it. Opening writes nothing
      data-past-due                   not a control: the empty host each screen carries for the
                                      past-due prompt, painted by src/past-due.js. Two of them, on
                                      the score grid and on the assignment list
      data-past-due-review            shows or hides the list of blanks the prompt is about, inline
                                      under it. A disclosure and not a preference, like the key
                                      legend above; and inline rather than a dialog because the
                                      score grid has no dialog in it by acceptance line
      data-past-due-accept            writes `{ v: null, flag: "missing" }` to exactly the cells the
                                      review listed, in one update, and redraws the screen under it.
                                      THE ONLY PLACE IN THIS APP A FLAG IS WRITTEN ONTO A CELL THE
                                      TEACHER DID NOT POINT AT — it is a suggestion she accepted,
                                      and nothing infers it from a date (docs/data-model.md)
      data-past-due-dismiss           "Not now". Writes no cell and moves no grade; it records the
                                      assignment id in `planbook_pastDueDismissed` so the prompt
                                      stops asking about that work on this browser
      data-grades-record              opens the class's grade sheet for the open term — the print
                                      surface and the CSV, one dialog, built from the document at
                                      open time. Students down the page by last name, assignments
                                      across by DUE DATE, which is the order the SIS is typed in
      data-grades-record-print        prints that sheet. Like the detail button below, it only ASKS:
                                      `data-grades-print` — the attribute src/scores.css's @media
                                      print block is selected under — is answered by
                                      src/print-gate.js at `beforeprint` and taken off by nothing
                                      here. The hook and the gate are different strings, which this
                                      one had by accident and the one below now has on purpose
      data-grades-record-csv          downloads the same sheet as a CSV
      data-student-detail="<id>"      opens that student's grade detail — the category breakdown,
                                      what is missing, and what it would take to move. Carried by
                                      the student's own NAME in the score grid, by the door on the
                                      card their name opens on the registry ("Attendance history and
                                      grades →" since WO-2.60), and since WO-2.53 by the › at the end of
                                      their name on the attendance registry — three elements, one
                                      hook, one route, because that screen owns no navigation target
                                      of its own: you arrive there from a name and never from the
                                      switcher, which is why there is no `data-class-screen="detail"`
                                      anywhere in this app
      data-detail-sheet-print         prints the detail screen. It ASKS to print and nothing more:
                                      src/print-gate.js answers `data-detail-print` on <body> — the
                                      attribute src/detail.css's @media print block is selected
                                      under — from a `beforeprint` listener, at the moment the
                                      browser serialises the page, and no timer takes it off.
                                      THE `-sheet-` IS LOAD-BEARING and this line is where it is
                                      written down: `closest()` walks up to <body>, so a hook named
                                      for the gate matches EVERY click on screen for as long as the
                                      gate is on — and a print the teacher blocks leaves it on by
                                      design. The button was `data-detail-print` until 2026-08-13
                                      and every click re-opened the print dialog. A gate attribute
                                      and a click hook never share a string; the other two print
                                      surfaces have that only by luck of naming (WO-2.25)
      data-detail-csv                 downloads that one student's detail as a CSV
      data-attendance-cell="<id>" + data-attendance-date="<iso>": cycles that student's mark on
                                      that day — P → A → E → T → D → P, entered at P from a
                                      question mark. `P` is a step and is still never STORED:
                                      landing on it deletes the entry, which is what present is
      data-attendance-take="<iso>"    records the open class as met on that day, everyone present —
                                      the one control allowed to change every row at once
      data-attendance-untake="<iso>"  takes that back — offered only while nothing is marked
      data-attendance-unconfirm-all="<iso>"  the class reset: every student back to a question mark
      data-attendance-unconfirm="<id>"       one student back to a question mark, from the block
                                      their name opens (their own row until WO-2.53, which deleted
                                      the panel it sat in)
      data-attendance-note="<id>" + data-attendance-note-date="<iso>": an input; writes the note on
                                      that student's mark as it is typed. In that same block, on the
                                      one day the registry accepts writes on
      data-attendance-time="<id>" + data-attendance-time-date="<iso>": a time input beside that
                                      note, on a `T` or a `D` with no pass (WO-2.55); writes the
                                      mark's `at` on `input` and again on `change`
      data-attendance-history="<id>"  opens that student's card for the day the registry is on —
                                      the mark, its time and note and the un-confirm, or the mark
                                      read-only and why — and one door to their page. It held their
                                      term table, day by day and pass count until WO-2.60 moved those
                                      to the student page. Carried by the name in the registry row
      data-attendance-record          opens the class's attendance record for the open term: the
                                      printed page and the CSV, one dialog, built at open time
      data-attendance-record-print    prints that record. Like the two other print doors it only
                                      ASKS — src/print-gate.js answers `data-attendance-print` on
                                      <body> at `beforeprint`, and the hook and the gate are
                                      different strings, which this pair has by luck of naming
                                      rather than on purpose (WO-2.25)
      data-attendance-record-csv      downloads the same record as a CSV — both parts, whichever
                                      tab is showing (WO-2.59)
      data-attendance-record-part="<part>": one of the record's two tabs, `students` or `days`;
                                      draws that part in place of the other (WO-2.59). A hook, not
                                      a gate — print-gate.js's invariant holds
                                      (These five reach src/attendance-report.js rather than
                                      src/attendance.js, for the reason that module's header gives:
                                      they are read-only surfaces over the same ledger, and nothing
                                      about a printed page belongs in the flow that runs while
                                      students walk in)
      data-dayoff-panel               fills the days-off panel, then opens it — carried by the
                                      calendar's own panel header, by its empty state, and by the
                                      📅 in a covered column's head on the registry: three doors
                                      onto one route. THE ROUTE WAS RE-HOMED AND NOT NARROWED
                                      (WO-6.6): it was the home screen's header, the attendance
                                      action row and that same 📅 until 2026-08-19, and the buttons
                                      that put things on the calendar now live on the calendar
      data-dayoff-kind="no-school|dropped"   which kind the form is about; the class picker below
                                      appears for the second and not for the first
      data-dayoff-class="<classId>"   adds or removes that class from the drop being authored
      data-dayoff-create              on a <form>: adds the day off or drop typed into it, or opens
                                      the warning first when the range already holds real attendance
      data-dayoff-confirm             adds it anyway, having read what keeps its marks
      data-dayoff-cancel              abandons it, having written nothing
      data-dayoff-remove="<eventId>"  takes it off the calendar; every day it covered goes straight
                                      back to not taken yet, because nothing was ever copied onto a
                                      record to have to unpick
      data-dayoff-date="from|to"      a date field in that form; on `change` it carries the end date
                                      along with the start, and that is the whole of what an event
                                      does to it. The rebuild is on the field's own Clear —
                                      `data-date-clear` above (WO-1.48). Nothing on this form
                                      writes to the document: it is a form, and the submit writes
      data-events-panel               fills the calendar-events panel, then opens it — the second
                                      door onto `doc.events`, beside the days-off one on the
                                      CALENDAR's panel header since WO-6.6 and on the home screen's
                                      before it. It authors the six kinds attendance does NOT read,
                                      and cannot write a day off (WO-6.1)
      data-event-kind="early-release|grades-due|conference|meeting|trip|reminder"  which kind that
                                      form is about; the lead-time field appears for the second and
                                      for none of the others
      data-event-class="<classId>"    adds or removes that class from the event being authored
      data-event-create               on a <form>: adds the event typed into it, saves the one being
                                      edited, or materializes a weekly repeat into N whole entries
      data-event-edit="<eventId>"     loads that row back into the form above it
      data-event-cancel-edit          leaves that row exactly as it was
      data-event-remove="<eventId>"   takes it off the calendar. No confirm: an event is a line the
                                      teacher typed and it destroys nothing on the way out
      data-event-remove-series="<seriesId>"  takes every instance of one materialized repeat off at
                                      once, by the label rather than by matching title and kind —
                                      which would also take the one she typed by hand. Drawn only on
                                      a row that has siblings
      data-event-date="from|to|until"  a date field in that form; the same carry on `change` and the
                                      same Clear as `data-dayoff-date`, over three fields rather
                                      than two. `until` is the repeat and carries nothing along
                                      with it
      data-event-lead                 on an <input>: how many days ahead a grades-due date starts
                                      showing, written as it is typed. It is a setting about the
                                      YEAR rather than about the entry being typed, and WHERE it
                                      warns is WO-6.4's glance page and not this panel
      data-calendar-open              puts the month grid in <main> — the sixth view (WO-6.3), and
                                      since WO-6.6 one of the open class's screens rather than a
                                      view that belongs to no class. Carried by the ONE button left
                                      on the home screen's title row, which is the door out of every
                                      class at once and so opens with every class showing; the other
                                      door is the Calendar segment on the class-screen switcher,
                                      which is `data-class-screen` and opens filtered to the class
                                      you were in. It navigates rather than opening a dialog, which
                                      is why it has no aria-haspopup. A VALUE is a day (WO-6.8): the
                                      glance page's event rows carry `data-calendar-open="<iso>"`
                                      and land on that day's WEEK; no value is the month and today.
                                      The review count under *Closing in* carries it empty, and
                                      beside it `data-calendar-through="<iso>"` (WO-6.9) — a
                                      value-carrying companion, never routed on its own: the far
                                      edge of the lead window the count was read over, handed to
                                      resetCalendar() as its third argument so the month can say
                                      when that window runs past the page. The window's date and
                                      never a review's — src/glance.js's header says why
      data-scores-open="<assignmentId>" + data-scores-class="<classId>"  a row under the glance
                                      page's *Waiting to be graded* (WO-6.8): makes that class the
                                      open one, shows its score grid, and brings that assignment's
                                      column into view with the caret in its first cell. Routed by
                                      openScoreColumn() through openClassOn(), the calendar chip's
                                      own way into a class
      data-signals-open="quiet"       puts the concern list in <main> with every class showing — the
                                      calendar door's shape one screen over (WO-6.7), and the second
                                      door onto that screen after the Signals segment on the
                                      class-screen switcher, which opens filtered to the class you
                                      were in. The value says where on the screen to land: `quiet`
                                      scrolls WO-4.5's quiet-middle panel into view and moves focus
                                      to its heading. Carried by `The quiet middle · N` on the glance
                                      page's quiet panel (src/glance.js); WO-6.4 puts the same door
                                      in panel 4's header on a busy day, never both at once. It
                                      navigates rather than opening a dialog, so no aria-haspopup.
                                      WO-6.4's *Who needs you* panel writes four more values, each
                                      with `data-signals-column="concern|praise"` beside it: `list`
                                      (the screen's top), `card` + `data-signals-key="<student>|
                                      <class>"` (that row, with its signal card open over it),
                                      `more` + the key of the first row the panel did not draw
                                      (that row, focused), and `held` (that column's cooldown rows
                                      open, focus on its foot). Routed by showSignals()
      data-calendar-scale="month|week"  how much of the calendar is on screen. The anchor is kept
                                      across the switch: a teacher who paged to the week of the
                                      14th and then asked for the month means the month that week
                                      is in
      data-calendar-page="earlier|later|today"  moves the window one month or one week; `today`
                                      comes back to the day the screen opens on
      data-calendar-filter="<classId>"  which class the grid is about; an empty value is every
                                      class. It is a LENS and not a selection — it changes nothing
                                      about which class is open, and it is not remembered, for the
                                      reason src/calendar-view.js gives: a filter that survived a
                                      week would be a month quietly hiding four fifths of itself.
                                      Since WO-6.6 the ARRIVAL sets it from the door — every class
                                      from the home screen's button, the open class from the pill —
                                      which is recomputed each time and still stored nowhere
      data-calendar-item              on every chip on the grid, with four companions that say what
                                      it is: data-calendar-kind (an authored kind or one of
                                      src/calendar-derived.js's five), data-calendar-ref (the id of
                                      the event, assignment, term or student behind it),
                                      data-calendar-class and data-calendar-date. WHERE a tap goes
                                      is resolved in the listener below, because it is an order of
                                      operations — select a class, swap the view, open a panel —
                                      and this file is where every other one in this app lives
      data-calendar-month-print       prints the month or week on screen. Like the three print
                                      doors above it, it only ASKS: `data-calendar-print` — the
                                      attribute src/calendar-view.css's @media print block is
                                      selected under — is answered by src/print-gate.js at
                                      `beforeprint` and taken off by nothing here. THE `-month-` IS
                                      LOAD-BEARING, for the reason spelled out at
                                      `data-detail-sheet-print` above: `closest()` walks up to
                                      <body>, so a hook named for its own gate matches every click
                                      on screen for as long as the gate is on. This pair is
                                      separate on purpose rather than by luck of naming (WO-6.3)
      data-attendance-drop="<iso>"    one tap: the class did not meet that day
      data-attendance-undrop="<iso>"  one tap back, leaving the day not taken yet
      data-attendance-edit="<iso>"    the deliberate unlock on a column, one column at a time — a
                                      past day, or since WO-2.52 a day ahead inside a term
      data-attendance-lock            closes it again and puts the screen back on its anchor
      data-attendance-page="earlier|later|today"  moves the six-weekday window; `later` is disabled
                                      at the furthest of the last calendar day off and the selected
                                      term's end (WO-2.52), and says which of the two stopped it.
                                      `today` returns to the day the strip opened on, which is the
                                      term's first day when today is before the term
      data-attendance-filter="all|P|T|A|E|D"      shows only students with that mark on the day
                                      being edited. There is no pill for `U` — it is not a code a
                                      teacher marks, and the count is on the column head instead
      data-attendance-sort="first|last"           sorts the rows by that name. Since WO-2.58 it is
                                      ONE toggle whose value is the order a tap changes to, rewritten
                                      by paintToolbar() after every sort
      data-attendance-search          on an <input>: narrows the rows as it is typed; Escape in it
                                      empties it (WO-2.58)
      data-attendance-search-clear    the ✕ beside it (WO-2.58): empties it, shows every row and
                                      blurs the field. Drawn only while the field holds text
      data-pass-issue="<studentId>" + data-pass-type="bathroom|nurse|quick": sends that student out
                                      of the room and records the time. Three at once per class,
                                      after which these are disabled and the reason is above the grid
      data-pass-return="<studentId>"  one tap back: computes the minutes and appends one entry to
                                      the pass log. On the row AND on the banner card — one hook,
                                      one writer, two surfaces
      data-pass-cancel="<studentId>"  the pass was a mis-tap: the student stops being out and
                                      NOTHING is written. On the card only, never on the row
      data-pass-note="<studentId>"    on an <input>: a note on that student's open pass, written as
                                      it is typed and carried into the log entry on return.
                                      None of these four touches attendance
      data-pass-history               the 🚪 door in the registry's toolbar: the class's whole pass
                                      log, year-wide, one row per student (WO-2.9)
      data-pass-history-student="<id>"  one student's trips inside that dialog. In presentation mode
                                      that view is REFUSED outright rather than drawn with the name
                                      blanked, which src/pass-history.js argues at the point it
                                      does it
      data-pass-history-all           the way back from that student to the whole class. Three taps
                                      onto one dialog, all reaching src/pass-history.js, and none of
                                      them chains anything: opening a dialog over the registry
                                      changes nothing behind it
      data-roster-manage              fills the roster panel for the open class, then opens it
      data-roster-create              on a <form>: adds the student typed into it
      data-roster-import              opens the contact import over the roster panel (WO-1.23)
      data-roster-import-file         on an <input type=file>: reads the chosen SIS contact CSV and
                                      fills the preview. Read on `change`, like data-backup-file
      data-import-include="<index>"   imports or skips that preview row
      data-import-field="first|last" + data-import-index: an input; edits that preview row's name
      data-roster-import-commit       writes the students and contacts the preview lists
      data-roster-paste               opens the paste box over the roster panel
      data-roster-preview             reads the paste box into the preview list
      data-roster-paste-back          back from the preview to the paste box
      data-roster-commit              adds the students the preview lists
      data-paste-include="<index>"    adds or skips that preview row
      data-paste-swap="<index>"       swaps first and last on that row
      data-paste-swap-all             swaps first and last on every row
      data-paste-field="first|last" + data-paste-index: an input; edits that preview row
      data-log-open="<id>"            the ✎ on a roster row: opens the log sheet for that student
                                      (WO-4.4). Tap one of two, and it is on the ROSTER rather than
                                      on the registry because that row is the critical path and a
                                      fourth control on it competes with the tap that marks a
                                      student present
      data-log-kind="behavior|note"   which kind the sheet is about. It is chosen BEFORE the words,
                                      because the log is append-only and a wrong kind can only be
                                      annotated afterwards
      data-log-quick="<subject>"      tap two: writes a complete entry and closes the sheet. THE
                                      VALUE IS THE SUBJECT AND NEVER A CODE — that one constraint is
                                      what keeps a per-teacher list later a settings block rather
                                      than a migration (src/log.js)
      data-log-write                  the same write from the two optional fields under the chips
      data-log-more                   shows or hides the older entries on the student record's log
                                      card. A disclosure and not a preference, like the key legend
                                      on the score grid; it goes back to closed on every repaint
      data-student-edit="<id>"        opens the editor for that student
      data-student-remove="<id>"      takes that student off the open class's roster
      data-student-add-to-class="<id>" puts a student who is in no class onto the open one
      data-student-delete="<id>"      opens the confirm that counts what deleting destroys
      data-student-delete-confirm     carries out that deletion
      data-student-delete-cancel      abandons it, having written nothing
      data-student-class="<classId>"  puts the open student into that class, or takes them out
      data-student-field="<path>" + data-guardian-index: an input; edits that field as it is typed
      data-guardian-add               adds a guardian to the open student
      data-guardian-remove="<index>"  removes one
      data-guardian-preferred="<i>"   makes that guardian the one to contact first
      data-supports-open="<id>"       the roster row's support dot: opens that student's editor
                                      with the support panel already showing
      data-supports-reveal            shows or hides the support panel inside the open editor
      data-support-plan="<value>"     sets the open student's plan — IEP, 504, ELL or none
      data-accommodation-add          adds an accommodation to the open student
      data-accommodation-remove="<i>" removes one
      data-support-kind + data-accommodation-index: a <select>; sets that accommodation's kind on
                                      `change` rather than on `input`, which is what a <select> is
      data-support-date               on the review-date input: on `change` writes a date committed
                                      empty and re-draws the roster's support dot. The rebuild is on
                                      the field's own Clear — `data-date-clear` above — which is the
                                      fifth of the five surfaces and the one that is accommodation-
                                      adjacent: the button says `Clear` and nothing else, and
                                      presentation mode does not draw that panel at all (WO-1.48)
      data-teacher-panel              fills the teacher's own details, then opens them
      data-teacher-field="<name>"     an input; edits that field as it is typed
      data-teacher-cc                 toggles whether outreach drafts copy the teacher
      data-templates-open             puts the message-template editor in <main>. It is a door in
                                      Settings since WO-1.71 (the header's fourth icon until then)
                                      and the one door onto that screen: a template is about no class
                                      at all, so it is not on the class switcher (WO-6.6 ruled
                                      against a sixth segment twice) and it is not a class screen
                                      (src/views.js)
      data-templates-tone="<tone>"    which tone the template list is filtered to; an empty value is
                                      every template. A filter rather than a mode, recomputed on
                                      arrival and stored nowhere, like every other filter in this app
      data-template-pick="<id>"       opens that saved template in the editor
      data-template-starter="<key>"   opens one of the eight Planbook ships with, as an UNSAVED
                                      draft. The record is written by the Save and by nothing else,
                                      which is the one keystroke between a shipped sentence and a
                                      hundred guardians reading it in the same words
      data-template-new               empties the editor for a new one
      data-template-save              writes the editor into `templates[]` — an add when it is new,
                                      a replace when it is not. The one refusal is a missing name
      data-template-duplicate         copies the open template and opens the copy, which is the short
                                      path to the same words in the other tone
      data-template-delete            removes the open template, with no confirm — src/events.js's
                                      test, applied rather than re-argued: it destroys nothing on the
                                      way out and putting it back costs one Save
      data-template-field="name|subject|body"  an input; edits the DRAFT as it is typed and writes
                                      NOTHING to the document. This editor has a Save button, which
                                      is a departure from every other field in this app and is
                                      argued at src/templates-view.js's own header. The `focusin`
                                      listener reads the same hook, which is how a palette chip
                                      knows where the caret was
      data-template-meta="tone|audience"  a <select>; the two enums, on `change` rather than on
                                      `input`, for the reason `data-support-kind` is
      data-template-insert="<field>"  a palette chip: drops `{{field}}` in at the cursor. The name
                                      comes off mergeFieldPalette(), which carries no resolver —
                                      this hook moves text and resolves nothing
      data-template-student           a <select>; which student the live preview resolves against
      data-template-another           steps the preview to the next student on the roster
      data-template-jump="subject|body"  from one line of the block strip to the half of the template
                                      the field that failed is in
      data-signal-card-draft          the signal card's third action, and the door WO-4.2 drew
                                      disabled so the card's shape would not change when outreach
                                      landed (WO-5.3). It does NOT select the class first, unlike
                                      `data-signal-card-detail` beside it: a draft carries the class
                                      and the term it was opened from, so nothing on screen has to
                                      move to make one
      data-outreach-draft             the same door on the student record. Same modal, same student,
                                      and the signals it speaks from are the open class's — run once
                                      here, at the tap, and never again behind the draft
      data-outreach-tone="<tone>"     concern or praise: which of the teacher's two lists of
                                      templates the draft is built from. It REBUILDS the draft and
                                      says so, because a tone is not a filter over a message that
                                      has already been written
      data-outreach-to="<key>"        who the message goes to — one guardian, another guardian, the
                                      counselor, the administrator or the student. A recipient is a
                                      person with an address; the AUDIENCE a template is filed under
                                      is a different list and src/outreach.js maps one to the other.
                                      SEVERAL AT ONCE SINCE WO-5.8, so this is a membership toggle
                                      and rebuilds nothing — it never raises the confirm, because
                                      the draft resolved against the primary and the primary has
                                      not moved. It can REFUSE a tap: a recipient with no address,
                                      and the primary herself
      data-outreach-primary="<key>"   which of the chosen recipients the draft is WRITTEN to
                                      (WO-5.8). Every merge field resolves against that one and the
                                      rest ride in Cc, so this IS a rebuild and goes through the
                                      same confirm the tone and the template do. The row is drawn
                                      only when two or more are on the message
      data-outreach-copy              whether this draft copies the teacher. It starts from
                                      `teacher.defaultCc` and writes nothing back: a change here is
                                      about this message, and *Your details* is where the default
                                      lives
      data-outreach-field="subject|body"  an input; edits the DRAFT as it is typed and writes
                                      nothing to the document. Every draft is editable before it
                                      goes, always — WO-5.3's Deliverables — and what the keystroke
                                      repaints is the block strip and the link, never the box
      data-outreach-jump="subject|body"  from one line of the block strip to the half of the draft
                                      the merge field still sitting on the page is in
      data-outreach-template          a <select>; which of the templates offered for this tone and
                                      this audience the draft is built from. Read on `change` for
                                      `data-support-kind`'s reason
      data-outreach-rebuild-confirm   yes, rebuild the draft and replace what I typed (WO-5.6).
                                      The three controls above ASK before they rebuild an EDITED
                                      draft and go straight through on an untouched one, so this
                                      is the only path by which a teacher's own words are
                                      replaced. Nothing has moved when the dialog is up: the
                                      change is held as a proposal and this is what applies it
      data-outreach-rebuild-cancel    no. There is nothing to undo — the screen was put back when
                                      the question was asked — so this closes the panel and says
                                      so. Escape and the ✕ take the same outcome through
                                      src/modal.js without coming through here
      data-outreach-mail="<door>"     default, gmail or outlook: where THIS BROWSER's mail lives
                                      (WO-5.12). Writes `planbook_mailDoor` — the one preference
                                      the send flow touches, a fact about the device and never
                                      about a student — and repaints the handoff link's `href`
                                      from it: a `mailto:` for the default, an https compose page
                                      for the other two. Rebuilds nothing and asks nothing
      data-outreach-handoff           #outreachOpen, which is an `<a href="mailto:...">` — or,
                                      under a webmail door, an `<a href="https://mail.google.com/…">`
                                      with `target="_blank"`; same anchor, same hook. The hook
                                      LOGS the contact (WO-5.4) and the navigation stays the
                                      browser's: nothing here calls preventDefault(), because iOS
                                      opens a link more reliably than a scripted navigation and that
                                      is the device that decides go-live. A blocked draft's link has
                                      no `href` at all, so "a blocked draft cannot reach the
                                      handoff" is still a property of the markup — and the writer
                                      asks the model as well, rather than trusting the element it
                                      was clicked on, and never reads the `href`
      data-outreach-clipboard         #outreachCopy, the SECOND door out of a draft (WO-5.7): the
                                      recipient, the subject and the message as one block of plain
                                      text, for a teacher whose real mail is webmail and whose
                                      `mailto:` default opens nothing she uses. It WRITES NOTHING —
                                      no log entry, no preference, no byte of the document — where
                                      the handoff above writes one, because Planbook cannot tell
                                      whether a copied string was ever pasted anywhere. The
                                      clipboard call happens inside this gesture and must: the API
                                      is refused outside a user activation, and a copy fired from
                                      after an await fails on iOS and nowhere else. Not to be
                                      confused with `data-outreach-copy` eleven rows up, which is
                                      the copy-ME toggle; an attribute selector matches the whole
                                      name and never a prefix, so the two have never collided in a
                                      browser — the distinct name is for the reader
      data-drive-connect              signs in to Google Drive — silent first, a visible Google
                                      prompt when that fails (WO-7.1). It lives in the About
                                      modal and is HIDDEN on every origin but loopback and
                                      the deployed host (WO-7.4), which is the flag
                                      src/auth.js owns; the handler here still
                                      asks that module rather than trusting the markup
      data-drive-disconnect           signs out. Clears the in-memory token, asks Google to
                                      revoke it, and touches no year document — src/auth.js
                                      imports the store for nothing at all
      data-drive-sync                 moves the open school year to or from Drive, or keeps both
                                      copies when the two have diverged (WO-7.2). Beside the two
                                      above and hidden until there is a token — from Connect,
                                      the header's sync button or the first-run Drive door.
                                      A TAP AND NEVER A TIMER: a browser token flow has no
                                      refresh token, so nothing in this app may be built on sync
                                      happening while the teacher is not looking
      data-sync-button                the header's sync button (WO-7.5), drawn only on a device
                                      that has opted into sync. Its state decides the tap —
                                      sync now (signing in VISIBLY inside this gesture first
                                      when there is no token, WO-7.10), or open
                                      About at the Drive section — and src/sync-button.js owns
                                      that table. Still a tap and never a timer: it reports
                                      freshness, it does not sync on its own
      data-first-run-drive            the first-run Drive door in the home screen's empty state,
                                      and the Sign in button in its dialog (WO-7.9). Signs in
                                      INSIDE this gesture, then lists this account's Planbook
                                      years. Drawn only on a device whose one document is
                                      untouched, and only where src/auth.js's flag is open
      data-first-run-pick             a year row in that dialog — opens the confirm
      data-first-run-open             the confirm's "Open it": pulls that year onto this device,
                                      with its own docId and a sync bookmark at the remote's rev
      data-first-run-cancel           the confirm's Cancel; writes nothing
      data-front-door-enter           the front door's way in (WO-8.16) — "Use it in this browser",
                                      on every variant of the door. Lets the boot that is waiting
                                      behind the door go; writes nothing itself

    Delegation also means markup rendered later needs no re-binding, which is what makes it
    the right default for a screen whose rows come from the year document. The year rows are
    the first case of it: src/year-picker.js builds them fresh every time the modal opens and
    binds nothing.

    NOT EVERYTHING ON THIS SCREEN IS A CLICK. Other document-level listeners live further down, and
    the ones named here are named because the thing each of them carries has no control to hang a
    hook on: `submit` (forms), `input` (fields saved as they are typed), and since WO-2.5 `keydown`
    — the registry's marking keys, which are the path a live class is marked on now that the laptop
    is the device of record. That last one is the only listener in this file that reads
    document.activeElement to decide whether the event is for it, and its five guards are argued
    where it sits.

    THIS PARAGRAPH NAMES LISTENERS AND HOLDS NO COUNT OF THEM, WHICH IS WO-1.49's RULING AND NOT AN
    OMISSION. It used to open by counting them, and the figure did not move while `beforeinput`,
    `change`, `focusin` and the drag listeners arrived underneath it — nothing in the repository
    noticed any of them, which is the WO-1.40 / WO-1.42 / WO-1.45 shape a fourth time: a hand-typed
    number in prose that nothing reads. The row offered two repairs, and this is the first of them.
    The second was to write the true figure and fence it at runtime the way tools/wo-sweep.mjs § 22
    fences this repository's sweep-check count, and IT WAS REFUSED ON § 22's OWN TEST: that section
    earns its keep because the figure it guards is load-bearing for a recovery procedure other
    documents send a reader to, and nothing anywhere acts on this one. The names carry everything a
    reader of this paragraph needs; the figure carried only the risk. A fence would also have had to
    rule on whether `DOMContentLoaded` counts — it is a boot hook and not a gesture — in as many
    words on both sides, or it fails on its first honest disagreement and teaches its next reader to
    disbelieve it; and that ruling is precisely the census WO-1.47's correction round declined to
    turn this paragraph into. THE DATES ARE THE EVIDENCE. This row was booked on 2026-09-06 against
    a census taken that afternoon, and WO-1.48 landed the same evening, took the `focusout` listener
    back out and moved the figure before the repair was written: a number typed here on the day it
    was booked would have been wrong on the day it was built. `grep -n '^document.addEventListener'
    src/shell.js` is the census, it is one command, and it cannot go stale. THE ANCHOR IS
    LOAD-BEARING AND IS NOT TIDINESS: unanchored, the pattern matches this very sentence advertising
    it and returns one more than the file holds — the wrong figure this row is named after, arriving
    by a second route, in the command written to replace it. Every real listener is at column 0 and
    the anchor is what says so. Do not put a figure back without the fence, and read § 22's test
    before deciding the fence is worth it.

    THE TEN DATE FIELDS KEEP THEIR WRITE ON AN EVENT AND THEIR REBUILD ON A BUTTON (WO-1.48), and
    the entries above say which half is which rather than leaving a reader to assume one hook.
    `change` carries the WRITE — a date committed empty reaching the document, and on the two forms
    a `from` carrying a `to` along with it. `data-date-clear` carries the REBUILD, which throws a
    cleared `<input type="date">` away and builds a fresh one so that iPadOS's picker forgets the day
    it is still holding selected.

    IT IS A BUTTON BECAUSE NO EVENT CAN ANSWER THE QUESTION. A native date input reports
    `value === ''` for two different states — a date half typed, and a date deliberately emptied —
    and offers nothing to tell them apart. Chromium blanks a month or a day segment while a leading
    `0` is typed and fires `input` AND `change` on that empty read, so a rebuild hung on either
    replaced the element under the caret and the rest of the date went nowhere (WO-1.47, reported
    from the classroom); `focusout` could not do that but arrived after the tap it was needed for, so
    the iPad case it exists for stayed broken. The teacher pressing Clear is the one unambiguous
    signal, and there is no caret near a button. src/classes.js's termDateCleared() is the long
    version, plans/known-bugs.md § 1 is the measurement, and tools/wo-sweep.mjs § 23 is what stops a
    rebuild going back onto an event. Do not fold the two halves back together.

    `data-year-picker` is not `data-modal-open="yearModal"` because the list inside it has to
    be read out of IndexedDB before the panel is on screen — a modal that opens and then fills
    in is a modal that flickers.
*/

import { openModal, closeModal, dismissModal, setCloseGuard, setCloseHook, anyModalOpen } from './modal.js';
import { announce } from './live-region.js';
import { getPref, setPref } from './prefs.js';
import { refreshInstallBanner, dismissInstallBanner, isInstalled } from './install-banner.js';
import * as store from './store.js';
import { refreshYearButton, openYearPicker, switchYear, createYearFromForm } from './year-picker.js';
import * as backup from './backup.js';
import * as classes from './classes.js';
/* WO-3.1. Its own module rather than a third section of src/classes.js, and that file's header
   argues why; the import runs one way — classes.js imports the seed and the weight arithmetic from
   here, and this module imports nothing back, so "which class is open" is resolved below and
   handed down as an id. */
import * as categories from './categories.js';
import * as gradeEngine from './grade-engine.js';
/* WO-3.31. How a class is graded, said over the categories editor: the mode control, each
   category's share of the points, and the confirmation. Its own module because all three need the
   grade engine, and src/grade-engine.js imports src/categories.js — the editor importing the engine
   back would close a loop. So this file opens the editor, then hands the same class id and the
   class's OPEN term to this module, and chains its repaint after every category change. */
import * as gradingMode from './grading-mode.js';
/* WO-3.2. Its own module for the reason src/teacher.js declines to host it — a setting about the
   gradebook rather than about the teacher — and a leaf like categories.js: it imports the store, the
   modal system and the live region, and nothing imports it back. */
import * as letterScale from './letter-scale.js';
/* WO-4.1, and it is TWO modules rather than one for the reason src/attendance.js and
   src/attendance-report.js are two: `signals` is the engine — the thresholds, the rule registry and
   the one evaluator — which WO-4.2's and WO-4.3's rules and WO-5.1's `{{signals.list}}` resolver all
   import, and none of them wants a modal. `signalSettings` is the surface over it, and the import
   runs one way: it reads the table out of `signals` and `signals` imports nothing back. */
/* THREE SINCE WO-4.2, and the third is the one that draws. `signalsView` is to `signals` what
   `signalSettings` already is — a surface over the engine, importing it and imported back by
   nothing — and it is a separate module from the editor rather than more of it because one is a
   panel of number fields and the other is a screen in <main>. */
import * as signals from './signals.js';
import * as signalSettings from './signal-settings.js';
import * as signalsView from './signals-view.js';
/* WO-4.4's two, and they are two for the reason src/calendar.js and src/calendar-view.js are:
   `log` is the MODEL — the record's shape, the one append, and the readers — and `logSheet` is the
   pair of surfaces over it, the sheet off a roster row and the card on the student record. This file
   drives the second; the first is imported by src/signals.js for one count and by nothing else here,
   which is why it does not appear below. The import runs one way in both cases. */
import * as log from './log.js';
import * as logSheet from './log-sheet.js';
/* AND THE THIRD SURFACE OVER THE SAME RECORD (WO-5.4) — the contact history, drawn as a card on the
   student record and as a section on the signal card. It is a module of its own rather than more of
   `logSheet` because the two lists never meet: that file draws what the teacher wrote down and this
   one draws what she sent, and src/contact-history.js's head argues why folding them together would
   put an email's subject line under a heading that promises nothing on it was sent anywhere. This
   file imports it for ONE call — the repaint after a handoff — and the two screens that draw it
   import it themselves. */
import * as contactHistory from './contact-history.js';
/* WO-5.1's resolver, and it is imported HERE FOR THE SEAM AND FOR NOTHING ELSE — this build has no
   template editor (WO-5.2) and no send flow (WO-5.3), so there is no screen to dispatch to and no
   control below routes to it. Without this line the module would not be in the graph at all:
   tools/verify/precache.mjs walks index.html's imports, so an unreferenced file is neither
   precached nor loadable, and the sixteen fields it resolves could not be asked anything. */
import * as mergeFields from './merge-fields.js';
import * as home from './home.js';
/* WO-6.7's readers and the quiet panel. src/home.js imports it and calls its renderer, so the
   module is already in the graph; it is imported HERE for the read seam at the foot of this file
   and for nothing else — no chain below calls it directly, because refreshHome() is what draws the
   page and this module draws under it. */
import * as glance from './glance.js';
import * as attendance from './attendance.js';
/* WO-2.6's two read-only surfaces — a student's history, and the class's record as a printed page
   and a CSV. Its own module for the reason src/days-off.js is one: the registry is the flow that
   runs while students walk in, and neither of these is opened standing up. It imports the ledger
   from src/attendance.js one way and never writes through it. */
import * as attendanceReport from './attendance-report.js';
/* Imported here for the seam at the foot of this file and for nothing else — every control a hall
   pass has is on the registry, and src/attendance.js is what drives them. */
import * as passes from './passes.js';
/* WO-2.9's read-back of that log, and its own module for the reason attendanceReport above is one —
   plus a second that belongs to it alone: this is the surface that hides names in presentation
   mode, so it asks src/supports.js, which that module's header promises never to do. */
import * as passHistory from './pass-history.js';
/* WO-2.3's two halves, and they are two modules for the reason src/passes.js and
   src/attendance.js are: src/calendar.js is the MODEL — no DOM, no clock, no store — and
   src/days-off.js is the only screen that writes one. The registry reads the first and never the
   second, which is what keeps "is this class meeting" a question with one answer. */
import * as calendar from './calendar.js';
import * as daysOff from './days-off.js';
/* WO-6.1's second authoring surface over the SAME model. It writes the six kinds attendance never
   reads, src/days-off.js still writes the two it does, and neither can write the other's — the
   rules that refuse a bad event are src/calendar.js's now, asked for by both. Two doors onto one
   array, one place each rule lives. */
import * as events from './events.js';
/* WO-6.2's READ side of the same calendar, and it is a third module rather than more of
   src/calendar.js for a mechanical reason as well as a tidy one: it reads the attendance ledger
   through src/attendance.js, which imports src/calendar.js, so the derived half living in the model
   would close the import loop this repo has refused six times. It has no writer in it at all. */
import * as calendarDerived from './calendar-derived.js';
/* WO-6.3's SCREEN over both of those — the sixth view, and the first surface in Phase 6 with a DOM
   in it. It is a fourth calendar module rather than more of any of the three because it is a
   RENDERER: it imports the authored reader, the derived reader, the class list and the attendance
   state predicate, and none of them imports it back. It also imports src/views.js, for the one
   question the print gate has to ask — is this screen the thing on screen — which is src/detail.js's
   arrangement one view over. */
import * as calendarView from './calendar-view.js';
import * as roster from './roster.js';
/* WO-1.23's contact import, and the two modules run ONE WAY: this one imports src/roster.js for the
   name parser, the match key and the record constructors, and src/roster.js imports it for nothing
   at all. The open is dispatched from here, exactly as data-roster-paste is — which is how this app
   answers every other order-of-operations question, and what keeps the loop from closing. */
import * as rosterImport from './roster-import.js';
import * as supports from './supports.js';
import * as presentation from './presentation.js';
/* WO-2.29's overdue-pass tone, its iOS unlock and the header switch that silences it. Imported here
   for the control and the boot paint only: src/attendance.js imports the module directly for the
   one thing it wants from it, which is a tone at a level. A leaf — it imports src/prefs.js and
   src/live-region.js and nothing imports it back except src/attendance.js. */
import * as alertSound from './alert-sound.js';
import * as teacher from './teacher.js';
import * as views from './views.js';
/* WO-3.3, and two modules rather than one because they are two different things. src/screen-nav.js
   is the strip that switches between one class's screens — a leaf that imports src/views.js and
   nothing else, drawn on every class screen and belonging to none of them; src/assignments.js is
   one of those screens. The order below is the order they are wired: the switcher moves the view,
   this file paints whatever the switch landed on. */
import * as screenNav from './screen-nav.js';
import * as assignments from './assignments.js';
/* WO-3.8's prompt, imported here for one control and one redraw — the tap that shows which students
   the counts are about, and the flip below that takes the whole prompt off the glass. It is a leaf:
   it imports src/supports.js, src/roster.js and src/store.js and nothing imports it back except
   src/assignments.js, which paints it. */
import * as accommodationPrompt from './accommodation-prompt.js';
/* WO-3.5's score grid — the third screen of an open class, and the first thing in this app that
   draws a grade. It imports src/grade-engine.js and nothing in it computes one; the chains below are
   what make "live" true from more than one direction. */
import * as scores from './scores.js';
/* WO-3.46. Holding a score column out of the grade and committing it back: the two writers, the
   preview and the confirm. Imported here for the grid's Hold / Commit control and the confirm's two
   buttons; src/assignments.js imports it too, for the editor's checkbox. It paints only its own
   dialog and answers whether it wrote, so the repaint of whatever stands behind it is chained here,
   as every other "what has to be redrawn now" answer in this file is. */
import * as heldColumn from './held-column.js';
/* WO-3.72. A quarter's recorded grades: the one writer and the readers that say whether the
   quarter has ended, whether it still matches its newest record, and how many boxes are empty. Since
   WO-3.73 src/term-record-view.js imports it for the bar and the dialog; it is still imported here
   for the read seam below, which is how a check asks the readers directly. */
import * as termRecord from './term-record.js';
/* WO-3.73. The bar on a class's screens while one of its ended quarters wants recording, and the
   Record Q1 grades dialog its button opens. It reads src/term-record.js and computes nothing; it is
   not subscribed to the store, so this file repaints the bar wherever a screen, a class or the whole
   document changes — next to every refreshScreenNav() below, after a class tab, and after a
   recording — which is every moment its answer can change except a save, and a save is left out on
   purpose (src/term-record-view.js's header: a bar appearing mid-keystroke moves the grid). */
import * as termRecordView from './term-record-view.js';
/* WO-3.6's past-due prompt — the banner both of those two screens wear, and the one module in this
   app that reads a due date and offers to act on it. It is imported here for one hook only: accept
   writes score cells, and the screen standing under the banner has to be redrawn afterwards. That
   module imports neither screen — it paints its own hosts and answers whether it wrote — so the
   chain lives here, where every other "what has to be redrawn now" answer in this file lives. */
import * as pastDue from './past-due.js';
/* WO-3.7's per-student detail — the fourth screen of an open class, and the only one with no
   segment on the switcher: it is reached from a NAME, on the score grid or in a student's
   attendance history, and the strip shows that name as a breadcrumb while it is up. It imports the
   grade engine, the attendance readers and src/backup.js's file hand-off, and nothing imports it
   back. */
import * as detail from './detail.js';
/* WO-3.9's class grade sheet — the term as a page that prints and a file that opens in a
   spreadsheet, one dialog over the score grid. Its own module for the reason
   src/attendance-report.js is one beside src/attendance.js: the grid is the flow a teacher types
   in, and nothing about a printed sheet belongs in it. It reads the grade engine, the score grid's
   own order and cell reader, and src/backup.js's file hand-off; nothing imports it back. */
import * as gradesReport from './grades-report.js';
/* The Drive sign-in (WO-7.1). Imported for two calls and nothing more — the two controls in the
   About modal's Drive section, and the paint on the path that opens it. It is the ONE module here
   whose section is not drawn on every origin: src/auth.js decides from the page's own hostname
   (loopback and the deployed host since WO-7.4) whether the section exists at all, and that
   decision is not repeated here for
   src/supports.js's reason — one asker, so the screen cannot disagree with the rule. */
import * as auth from './auth.js';
/* The Drive transfer (WO-7.2). Imported for three calls: the Sync control in the same section,
   and the two paints on the path that opens it. It is hidden on exactly the devices src/auth.js
   is hidden on and for the same reason — it asks that module whether the flag is open rather than
   reading the hostname a second time, which is src/supports.js's rule about one asker per fact. */
import * as driveSync from './drive-sync.js';
/* The header's sync button (WO-7.5). Imported for its boot, its tap, the opt-in that About's Connect
   and (since WO-7.9) the first-run Drive door set and About's switch-off clears, and the repaint
   after a sync from the About panel's own button. It is
   drawn only on a device that has opted in, and it decides nothing about freshness itself — it asks
   the two modules above, which is the one-asker rule again. */
import * as syncButton from './sync-button.js';
/* The first-run doors (WO-7.9). Imported for the taps its dialog carries — the Drive door, a row, the
   confirm — and for the harness's reading of doorsFor(). It draws its own doors from src/home.js's
   paint; what lives here is the chain a pull ends in, afterPull(), because a pull replaces the whole
   document and every screen is this file's to repaint. */
import * as firstRun from './first-run.js';
/* The front door (WO-8.16). Asked once, at the head of boot and BEFORE store.boot(), whether this
   visitor is a stranger — not installed, no year stored — and if so it stands in front of the app
   until the way in is tapped. Its probe never opens IndexedDB, which is the reason it runs here and
   not after the store: boot() creates the database and saves a year. */
import * as frontDoor from './front-door.js';

/* WO-5.2, and it is TWO modules for the reason `signals` and `signalsView` are two: `templates` is
   the model — what a record is, which templates exist for a tone and an audience, and the eight the
   app ships with, all of which WO-5.3's send flow reads while standing on the signal card — and
   `templatesView` is the screen over it. The import runs one way. Neither of them resolves a merge
   field: that is src/merge-fields.js's and only its, and the editor asks it for a whole draft. */
import * as templates from './templates.js';
import * as templatesView from './templates-view.js';
/* WO-5.3's two, and they are two for the reason the pair above is: `outreach` is the MODEL — who a
   draft can be addressed to, the `mailto:` URL and how long one may be — and `outreachView` is the
   modal over it, opened from the signal card and from the student record. Neither sends anything
   and neither writes to the document; the URL is a string this file never assembles and never
   navigates to, because the control that carries it is a link. */
import * as outreach from './outreach.js';
import * as outreachView from './outreach-view.js';

/* Everything that is a fact about the open year rather than about a save, re-evaluated wherever the
   open year can change: the backup nag (src/backup.js explains why it is not on every save), the
   class bar and the home screen, both of which are describing another year's classes the instant
   the document underneath them is replaced, and the teacher's own name in the header, which lives
   in the year document rather than in this browser (src/teacher.js). Chained from the hooks below
   rather than called from inside year-picker.js, so that none of those modules has to import the
   others. */
function afterYearChange() {
  backup.refreshBackupNag();
  classes.refreshClassBar();
  /* AND THE TEMPLATE EDITOR IS EMPTIED (WO-5.2), which is the one thing on this chain that is not a
     repaint. `templates[]` is per year, so an editor left holding last year's record would be
     pointing at an id the new document does not have — and a Save would then quietly do nothing.
     The paint follows from afterClassChange() below, which has this view's line in it. */
  templatesView.resetTemplates();
  afterClassChange();
  teacher.refreshHeaderIdentity();
}

/*
  The home screen redrawn behind whatever just changed a class.

  THE CARDS AND THE TAB ROW ARE TWO VIEWS OF ONE LIST, and only one of them redraws itself.
  src/classes.js ends every mutation with its own refreshClassBar(), and it deliberately does not
  reach the home screen: src/home.js imports IT — for the read point its header comment exists to
  provide — and the reverse import would close a loop this repo has refused twice already
  (afterYearChange above, and src/classes.js's own header comment). So the second view is redrawn
  from here, which is where this app states the order things happen in.

  A CLASS MUTATION ADDED LATER ADDS ITS LINE HERE. The cost of forgetting is a home screen showing
  a class the teacher has just archived, sitting behind the dialog she archived it in — visible the
  moment she closes it, and invisible in a desk check of the module she edited.

  SINCE WO-1.13 IT ALSO REPAINTS THE MAIN AREA, and that is the same failure one view further in.
  The class view is drawn from the class src/classes.js resolves, so archiving the open class,
  deleting it, or renaming it leaves a registry describing a class that is gone — behind the dialog
  it was done in, and visible the moment that dialog closes. Repainted only when the class view is
  the thing on screen: from the home screen there is nothing to repaint, and painting a hidden
  screen is a hundred and fifty cells nobody is looking at.

  AND IT IS WHERE THE LAST CLASS GOING AWAY LANDS THE TEACHER SOMEWHERE. With no active class there
  is no working surface to be on — getSelectedClassId() answers '' — so the class grid is the only
  honest view, and it is also the one carrying the empty state that leads to a first class.
*/
function afterClassChange() {
  home.refreshHome();
  /*
    AND THE CALENDAR, WHEN THAT IS WHAT IS UP (WO-6.3). Archiving a class takes its due dates, its
    term edges and its meeting states off the grid — src/calendar-derived.js answers about active
    classes only — and deleting or renaming one moves the class filter under the teacher's thumb.

    IT IS AN `else if` CHAIN RATHER THAN A LINE BEFORE THE OTHERS, and that is the whole reason it
    is written here at length. The next branch is "with no active class there is no working surface
    to be on, so put her on the grid", which has been right for every view in this app because
    every view until now was a class's or was the grid. The calendar is neither: it draws the
    school's own events, and a document with no classes in it still has a Thanksgiving break on
    that month. Bouncing a teacher off this screen because she archived her last class would be
    that rule applied one view too far.

    WO-6.6 MADE THE CALENDAR A CLASS SCREEN AND THIS BRANCH STAYS EXACTLY WHERE IT IS. The third
    branch would now paint it — `isClassScreen('calendar')` answers true, and paintClassScreen() has
    its own `calendar` line — so this one looks redundant and is not: what it is really guarding is
    the SECOND branch, which would bounce a teacher who has just archived her last class off a month
    that is still perfectly true. The paragraph above is the argument and it did not change when the
    list did; the branch being first is what keeps it enforced.
  */
  /*
    AND THE TEMPLATE EDITOR, WHEN THAT IS WHAT IS UP (WO-5.2), for the calendar's reason above and
    one of its own. The reason above: this screen is not a class's and not the grid, so the branch
    below it — "with no active class there is no working surface to be on" — would bounce a teacher
    off a screen that is still perfectly true, and a document with no classes in it still holds her
    templates. Its own: the live preview resolves against a real student in a real class, so
    archiving one takes rows out of the picker under her thumb.
  */
  if (views.currentView() === 'templates') templatesView.renderTemplates();
  else if (views.currentView() === 'calendar') calendarView.renderCalendar();
  else if (!classes.getSelectedClassId()) showHome();
  else if (views.isClassScreen(views.currentView())) paintClassScreen(views.currentView());
  /* AND THE STRIP THAT SAYS WHICH SCREEN OF IT (WO-3.3). Cheap enough to repaint when nothing
     changed — it is eight elements — and the cost of leaving it out is a strip that survives a class
     going away, or one that is still empty on the first paint after boot. */
  screenNav.refreshScreenNav();
  termRecordView.refreshTermRecordBar();
}

/*
  WHICH OF THE OPEN CLASS'S SCREENS IS PAINTED, and the one place that mapping lives (WO-3.3).

  A class has five screens — Attendance, Assignments, Scores since WO-3.5, one student's detail since
  WO-3.7, and the calendar since WO-6.6 — and every caller above that used to say
  `attendance.renderAttendance()` was really saying "paint whatever screen of this class is up". Said
  once, here, because that is what this file is for: the day a fourth screen exists, the modules that
  navigate do not each learn about it. That day was WO-3.7 and this function is the only thing that
  changed for it; WO-6.6 is the second, and it is one line again.

  THE `calendar` BRANCH IS THE ONE THAT IS NOT A SCREEN OF THE OPEN CLASS. It is a screen about it
  (src/views.js's CLASS_SCREENS says why the owner put it on that list), so what it paints does not
  depend on which class is open — renderCalendar() draws whatever the toolbar's filter names, which
  the arrival set from the door and a header tab moves. Painting it from here is what makes the class
  tabs, the term nav and everything else that repaints a class screen leave the month correct behind
  them.
*/
function paintClassScreen(view) {
  /* AND THE ABSENCE PROMPT COMES OFF THE GLASS FIRST (WO-4.4). It is a sentence about ONE student,
     raised by one mark, and every path through here is a different screen, a different class or a
     different term — none of which the sentence is still about. Clearing it here rather than in
     src/attendance.js is what keeps that module one import away from a support block, which its own
     header and src/accommodation-prompt.js's both refuse. What is deliberately NOT cleared is a
     paged day column: "that is her 4th absence in the last 20 recorded meetings" names the class and
     the student and not the column, so it stays true while she looks back at last week. */
  accommodationPrompt.clearAbsencePrompt();
  if (view === 'assignments') assignments.renderAssignments();
  else if (view === 'scores') scores.renderScores();
  else if (view === 'detail') detail.renderDetail();
  else if (view === 'calendar') calendarView.renderCalendar();
  /* The sixth, and the second of the kind that is ABOUT a class rather than OF one (WO-4.2). What
     it paints does not depend on which class is open either — renderSignals() draws whatever the
     toolbar's filter names, which the arrival set from the door and which *All classes* widens. */
  else if (view === 'signals') signalsView.renderSignals();
  else attendance.renderAttendance();
}

/*
  OPENING ONE STUDENT'S DETAIL — the whole of what a tap on a name means (WO-3.7).

  Six calls, in this order and each for its own reason. The module is told whose screen this is,
  which is also what sets the breadcrumb (src/detail.js says why those two are one act). The view
  swaps. The class tab strip repaints, because it is drawn differently inside a class than on the
  grid and `detail` is inside a class (src/views.js's CLASS_SCREENS). The screen is painted BEFORE
  the switcher, and that ordering is the one thing here that is not arbitrary: renderDetail() re-sets
  the breadcrumb from what it actually drew, so a student who is no longer on this class's roster
  takes their name off the strip in the same pass — repaint the strip first and it would carry a name
  the screen below it does not.

  WHICH CLASS AND WHICH TERM ARE UNTOUCHED. This moves between screens of the class already open,
  and `openView` writes this one down as `class` like the other three, so a reload lands on
  Attendance (src/views.js's REMEMBERED_AS).

  FOCUS MOVES, WHICH NO OTHER SCREEN SWITCH IN THIS FILE DOES, and the reason is the door in the
  attendance history dialog: closing a modal hands focus back to whatever opened it, and what opened
  that one is a button on the registry that is `.hidden` by the time the hand-off happens — so focus
  would land on <body> and a keyboard user would be at the top of the document with no idea the
  screen had moved. The heading carries `tabindex="-1"` for it. Said out loud as well, for the
  reason selectClass() is: this is a screen a screen-reader user cannot see move.
*/
function showStudentDetail(studentId, opener) {
  if (!classes.getSelectedClassId()) { showHome(); return; }
  /* The dialog the door was in, if it was in one. Closed BEFORE the view swaps so the modal's own
     focus return happens while its opener is still on screen; the heading below then takes focus
     from wherever that left it. */
  const overlay = opener && opener.closest ? opener.closest('.modal-overlay') : null;
  if (overlay) closeModal(overlay);

  detail.openDetail(studentId);
  views.showView('detail');
  classes.refreshClassBar();
  detail.renderDetail();
  screenNav.refreshScreenNav();
  termRecordView.refreshTermRecordBar();

  const heading = document.getElementById('detailStudentName');
  if (heading && typeof heading.focus === 'function') heading.focus({ preventScroll: true });
  const who = detail.openDetailName();
  const cls = classes.getSelectedClass();
  announce(who
    ? 'Grade detail for ' + who + (cls ? ' in ' + cls.name : '') + '.'
    : 'That student is not on this class’s roster any more.');
}

/*
  MOVING BETWEEN ONE CLASS'S SCREENS — the control WO-3.3 builds, and the whole of what a tap on
  the strip does.

  Four calls, in this order and for four different reasons. The view swaps. The class tab strip
  repaints because it is drawn differently on a class screen than on the grid (src/classes.js's
  refreshClassBar reads which view is up, and its `onClassView` is now "any screen of a class").
  The switcher repaints because the active segment is which screen is showing. Then the screen
  itself is painted, because a view that is shown and not drawn is the class before last.

  WHICH CLASS IS OPEN IS UNTOUCHED, and so is every preference: this moves between screens of the
  class already open, and `openView` deliberately writes down every one of them as `class` so that
  a reload lands on Attendance (src/views.js's REMEMBERED_AS, and the owner's decision at
  plans/gradebook-surfaces.md). Said out loud for the reason selectClass() is: this is a screen a
  screen-reader user cannot see move.

  AND THE FOURTH SEGMENT IS AN ARRIVAL, WHICH IS THE ONE THING THAT IS NOT THE SAME FOR ALL OF THEM
  (WO-6.6). The other three screens are already drawn from the open class and the open term, so
  showing one is a paint. The calendar holds three values of its own — the anchor, the scale and the
  class filter — and this is the door it is entered by from inside a class, so it is RESET here and
  reset BEFORE the view swaps, for showCalendar()'s reason: the first paint is then already of the
  right month rather than of the one this browser was left on. What it is handed is the open class,
  which is what makes the Calendar pill inside Period 3 open on Period 3's month (the owner's ruling,
  2026-08-19). The home screen's own button is the other door and hands '' — showCalendar() below.
*/
function showClassScreen(name) {
  if (!classes.getSelectedClassId()) { showHome(); return; }
  const want = views.isClassScreen(name) ? name : 'class';
  if (want === 'calendar') calendarView.resetCalendar(classes.getSelectedClassId());
  /* AND THE FIFTH SEGMENT IS AN ARRIVAL FOR THE SAME REASON THE FOURTH IS (WO-4.2). The concern
     list holds three values of its own — the class filter, the sort and the rule filter — and this
     is the door it is entered by from inside a class, so all three are reset here and reset BEFORE
     the view swaps, so the first paint is already of the right list. What it is handed is the open
     class, which is what makes the Signals pill inside Period 3 open on Period 3's students; the
     toolbar's *All classes* is one tap away and is the whole reason this screen keeps a filter of
     its own. */
  if (want === 'signals') signalsView.resetSignals(classes.getSelectedClassId());
  /* AND THE SCORE GRID'S SEARCH BOX STARTS EMPTY ON EVERY ARRIVAL (WO-3.29), reset here and before
     the swap for the same two reasons: a grid that reopened narrowed to last period's "ma" would be
     a class of four with nothing to say why, and the first paint should already be the whole class.
     Every way onto the grid comes through here — the switcher's pill and openClassOn()'s *Waiting
     to be graded* row both do, and since WO-3.45 (2026-10-04) so does a class tab tapped while the
     grid is up, which used to leave the grid for Attendance and now repaints it for the next class
     by calling this function. That is the second door this comment once said did not exist, and it
     is reset by routing it HERE rather than by a second copy of these two lines. */
  if (want === 'scores') scores.resetScoreSearch();
  /* AND ITS CATEGORY PILL GOES BACK TO *ALL* (WO-3.28), here and for the same two reasons — the
     calendar's ruling that a filter is a door and not a preference. */
  if (want === 'scores') scores.resetScoreCategory();
  /* AND ITS SORT GOES BACK TO LAST NAME (WO-3.60, ruling 3), here and for the same two reasons —
     Attendance's sort is reset on its own arrival the same way, and a sort is a view she asked for
     on one visit. A class tab tapped while the grid is up comes through here, so this is the class
     switch's reset too. */
  if (want === 'scores') scores.resetScoreSort();
  /* AND THE ASSIGNMENT LIST'S SORT GOES BACK TO THE TEACHER'S ORDER (WO-3.55, ruling 6), here and
     for the same two reasons: a sort is a view she asked for on one visit, and every way onto the
     list comes through this function — the switcher's pill, openClassOn(), and a class tab tapped
     while the list is up — so clearing it on arrival is clearing it on every way back. A change of
     term on the list is the other reset, and src/assignments.js keys the sort by class and term for
     it, as it keys the moved-work note. */
  if (want === 'assignments') assignments.clearAssignmentSort();
  const view = views.showView(want);
  classes.refreshClassBar();
  screenNav.refreshScreenNav();
  termRecordView.refreshTermRecordBar();
  paintClassScreen(view);
  const cls = classes.getSelectedClass();
  announce((screenNav.screenLabel(view) || 'That screen')
    + (cls ? ' for ' + cls.name : '') + '.');
}

/*
  A grading category changed, and the screen underneath the panel redrawn.

  ONE CALL, AND IT IS THE SAME FAILURE afterClassChange() DESCRIBES ONE VIEW FURTHER IN. The class
  manager's rows now carry the weights total (src/classes.js's classRow), and the categories editor
  opens on top of that manager — so a teacher who fixes 95% to 100% and closes the panel would be
  looking at a row still saying "weights 95%", which reads as the app not having taken her change.
  src/categories.js cannot make that call itself: it would have to import src/classes.js, and the
  import between those two already runs the other way.

  NOT afterClassChange(). Nothing here changes which classes exist, their order, or which one is
  open, so the cards and the class view have nothing to redraw — and afterClassChange() also
  decides where the teacher should be standing, which is not a thing typing a weight should do.
*/
function afterCategoryChange() {
  /* THE EDITOR ITSELF FIRST (WO-3.31): src/categories.js has just redrawn its rows as a weighted
     editor draws them, and src/grading-mode.js says the class's mode over them — the weights greyed
     and the shares drawn in a points class — before anything paints. See that file's header for
     why it is a second pass and why it is chained from here. */
  gradingMode.repaintEditor();
  classes.refreshClassList();
  /* AND THE ASSIGNMENT LIST, WHEN THAT IS THE SCREEN BEHIND THE PANEL (WO-3.3). It is grouped by
     category, it prints each category's weight in a chip, and removing a category moves the work
     filed under it to "Not in a category" (WO-3.43) — so a teacher who opens Categories from the
     assignment list and renames, reweights or removes one would otherwise close the panel onto a
     list describing the class as it was, with that work still grouped under a heading that no
     longer exists. Painted only when it is up, for the reason
     afterClassChange() gives: painting a hidden screen is rows nobody is looking at. */
  if (views.currentView() === 'assignments') assignments.renderAssignments();
  /*
    AND THE SCORE GRID, WHICH IS WHERE THIS CHAIN STOPS BEING COSMETIC (WO-3.5). The assignment list
    goes stale in WORDS — a chip that still says 25%. The grid goes stale in NUMBERS: every grade in
    its frozen column is a weighted average over these weights, and the banner above it says whether
    there is a grade at all. So a teacher who opens Categories from this screen, walks the total from
    95 to 100 and back, is looking at both halves of WO-3.5's last acceptance line — the grades appear
    when the weights reach 100 and disappear when they leave it — and both halves happen behind the
    panel as she types, because this chain runs on the keystroke that changes the weight.

    renderScores() rather than paintDerived(): a category REMOVAL takes a category away and moves the
    assignments filed under it to "no category" (WO-3.43; it destroyed them before), which is whole
    columns changing group rather than figures, and the narrower paint would leave those columns
    under a category that no longer exists.
  */
  if (views.currentView() === 'scores') scores.renderScores();
  /* AND THE PER-STUDENT DETAIL (WO-3.7), the third screen a category is drawn on and the one where
     it is drawn as a ROW OF ARITHMETIC: one line per category, with its weight, what that weight
     actually counts at once the empty ones have redistributed, and what it contributes. Renaming a
     category behind this screen leaves a row labelled with the name before last; reweighting or
     removing one leaves a column that no longer adds up to the number in the hero an inch above it,
     which is this work order's first acceptance line going quietly false on a screen a guardian is
     reading. */
  if (views.currentView() === 'detail') detail.renderDetail();
}

/*
  AN ASSIGNMENT CHANGED, AND THE SCREEN WHOSE COLUMNS ARE ASSIGNMENTS REDRAWN (WO-3.5).

  THE SHAPE IS afterCategoryChange()'s, ONE FEATURE OVER, and so is the failure. The assignment list
  repaints itself after every write — src/assignments.js ends every mutation with renderAssignments(),
  which is why the eleven hooks below it chain nothing — and that was the whole story while it was the
  only screen an assignment was drawn on. The score grid is the second one, and on it an assignment is
  not a row, it is a COLUMN and a divisor: its points are the denominator of every cell under it, its
  category decides which weight the column counts at, and deleting it takes the column away. So an
  editor open over the grid changes numbers a teacher is looking at, and without this the grid goes on
  showing the arithmetic of the assignment as it was.

  THE CATEGORY MOVE IS WO-3.5's ACCEPTANCE LINE 8, and it is a box of its own because it is the one
  that can be got wrong while every other grade check passes: the weights do not move, the scores do
  not move, and the displayed grade has to change anyway because the column now counts at a different
  weight. WO-3.3 built the move and could not show it; this is where it shows. `points` is the loudest
  of the rest — one keystroke in that field changes every grade in the class — and rename, due date,
  reorder, duplicate and delete are all the same staleness in a quieter register.

  NOT afterClassChange() AND NOT afterCategoryChange(). Nothing here changes which classes exist,
  their order, which one is open, or a category — so the cards, the class bar and the class-manager
  row have nothing to redraw, and afterClassChange() would also decide where the teacher should be
  standing, which is not a thing renaming an assignment should do.

  renderScores() rather than a narrower paint, for the reason afterCategoryChange() gives one function
  up: a delete takes a whole column away and a create adds one, which is structure rather than figures,
  and the narrower paint would leave a column of live inputs for work that no longer exists. Nothing is
  being typed on the grid while these run — every one of them is a control inside a modal over it.
*/
function afterAssignmentChange() {
  if (views.currentView() === 'scores') scores.renderScores();
  /* AND THE PER-STUDENT DETAIL (WO-3.7), where an assignment is not a column either: it is a NAME in
     the missing-work list and a number in "what it would take to move". Renaming one leaves the old
     name in a sentence a teacher is reading out to a parent; changing its points changes how many
     points are at stake and the score needed to reach the next band; deleting it takes both away. */
  if (views.currentView() === 'detail') detail.renderDetail();
  /*
    AND THE CALENDAR, WHERE AN ASSIGNMENT IS A DAY (WO-6.3). Its DUE DATE is a chip on a cell, read
    out of `assignments[].due` every time the grid is drawn and copied nowhere — so moving the date
    moves the chip, and this line is what makes that true while the editor is open OVER the grid.

    IT IS NOT WHAT MAKES THE ACCEPTANCE LINE TRUE, and the difference is worth stating so that
    deleting this line does not read as deleting the feature. "Change the date on the assignment and
    the month grid shows it on the new day, with no other action" holds because nothing is stored:
    the grid recomputes on arrival, so walking to the calendar afterwards shows the new day whether
    or not this line exists. What this buys is the case where the teacher never walks anywhere —
    she reached the editor from a chip on this grid, and the grid behind the dialog would otherwise
    go on showing the day she has just moved the work off.
  */
  if (views.currentView() === 'calendar') calendarView.renderCalendar();
}

/*
  THE LETTER SCALE CHANGED, AND THE SCREEN THAT PRINTS A LETTER REDRAWN (WO-3.5).

  This is the chain the letter-grade block below promised: "the day a screen shows a letter (WO-3.5),
  it adds its line to a chain here, exactly as the categories did." That day is this one. The score
  grid prints a band under every percentage, the editor is a modal over whatever screen was up, and a
  teacher who moves the A boundary from 90 to 89.5 while the grid is behind the panel would otherwise
  close it onto a column of letters computed against the old bands.

  TWO BRANCHES SINCE WO-3.7, which is the second one this comment predicted by name. The per-student
  detail prints the letter in its hero AND the NEXT band up in the line under it — "D · next C− at
  70%" — and that second half is the target every "what it would take to move" figure on that screen
  is solved against. Moving a boundary behind it changes the answer as well as the label.

  renderScores() rather than a narrower paint, and that is src/scores.js's own decision rather than a
  choice made here: it exposes one paint for outside callers on purpose, because the two inside it
  differ by whether they may touch an <input> and a caller that had to choose would eventually choose
  wrong. Nothing is being typed while this panel is open — the editor is a modal over the grid — so the
  wide paint costs nothing that can be felt.
*/
function afterLetterScaleChange() {
  if (views.currentView() === 'scores') scores.renderScores();
  if (views.currentView() === 'detail') detail.renderDetail();
}

/*
  THE TERM CHANGED, AND THE SCREEN THE NAV IS SITTING ON TOP OF REDRAWN (WO-2.17).

  src/classes.js's selectTerm() writes the preference, repaints the class bar and says the new term
  out loud. It repaints nothing in <main>, which was right while the term nav sat over one screen
  that did not care — and stopped being right the moment a second one arrived. The registry's totals
  line has been term-scoped since WO-2.4, so tapping Quarter 2 moved the highlight in the header and
  left Quarter 1's percentages an inch below it, with nothing on screen saying which term the number
  belonged to. It corrected itself on the next repaint from any other cause, which is how it survived
  a phase: mark one student and the numbers jump, and the jump reads as the mark landing.

  WHICH IS WHY THIS IS A CHAIN AND NOT A LINE IN THE HANDLER. The term nav is a header control that
  every class screen sits underneath, and there are three of them the day WO-3.5's score grid lands —
  term-filtered by construction. Each new screen that reads getSelectedTerm() and does not repaint
  here is this same defect again, so the repaint is a property of the term change and the screen adds
  one line to this function rather than remembering to ask.

  PAINT WHAT IS UP, THE WAY afterCategoryChange() DOES, and each branch asks its own module for the
  narrowest repaint that makes its screen true. The assignment list is term-filtered top to bottom,
  headline included, so it is redrawn whole. The registry is not: its columns are a window of recent
  dates and do not move when the term does, so what changes is the three totals surfaces and
  paintRenderedTotals() is exactly those — where renderAttendance() would rebuild a grid of students
  × days to correct one line, on the flow this app is measured by (src/attendance.js's own history is
  one long argument about paint cost; WO-2.13 exists because the totals were folded once per student).

  AND NOTHING AT ALL FROM THE CLASS GRID. The nav is drawn there too, but the cards are today's
  attendance and no card reads a term — so the three class screens are named rather than left to an
  else, and a view that does not ask the question is not repainted for the answer.

  NOT paintClassScreen(): that maps a view to its whole-screen paint, which is what entering a screen
  needs and what a term change is one line short of. Two callers, two questions.

  THE SCORE GRID IS THE WIDE PAINT (WO-3.5), like the assignment list and unlike the registry: a term
  change replaces every column on it, because a column IS an assignment and assignments belong to one
  term. It is the third screen this chain's own comment predicted, and it is the one where forgetting
  the line would put Quarter 1's scores under a header saying Quarter 2, one keystroke from being
  overwritten.
*/
/*
  THE ASSIGNMENT EDITOR CLOSING, WHICH CAN NOW WRITE (WO-3.50). The due date picks an assignment's term
  when the editor closes, so the close is a write like any other in this file and owes the same
  repaint — and it is reached from four gestures, two of which never pass through this file's click
  handler at all (Escape and the backdrop live in src/modal.js). So the editor gets a CLOSE GUARD:
  src/modal.js asks it before any of the four closes the dialog, and this is where it is set, because
  this is where the screens an assignment is drawn on are known.

  `follows` is whether a term-filtered screen is up behind the dialog — the list or the score grid —
  which is when a moved row takes the open term with it. From the calendar or a student's page the
  open term is left alone; src/assignments.js says where the work went instead.

  The repaint is afterAssignmentChange(), which covers the grid, the detail and the calendar, plus the
  list, which that chain leaves out because src/assignments.js repaints its own screen after its own
  writes — and the guard's caller is src/modal.js, which repaints nothing.
*/
function editorFollows() {
  const view = views.currentView();
  return view === 'assignments' || view === 'scores';
}

/*
  A COLUMN WAS HELD OR COMMITTED (WO-3.46), from the grid's control or the editor's box. Every grade
  in the class can have moved, so the chain is afterAssignmentChange()'s — the grid, the detail and the
  calendar — plus the assignment list, whose past-due banner stops or starts asking about the column
  (WO-3.53), and the editor's box when the editor is the dialog the confirm sat over. The grid is
  rebuilt under the confirm, so the control it would hand focus back to is gone; its replacement
  takes the focus instead. `assignmentId` is '' when the write came from the editor, whose box was
  repainted in place and still has it.
*/
function afterHoldWrote(assignmentId) {
  afterAssignmentChange();
  if (views.currentView() === 'assignments') assignments.renderAssignments();
  assignments.paintEditorHold();
  if (assignmentId && views.currentView() === 'scores' && !anyModalOpen()) {
    scores.focusColumnHold(assignmentId);
  }
}

function afterEditorSettled(result) {
  if (!result || !result.wrote) return;
  afterAssignmentChange();
  if (views.currentView() === 'assignments') assignments.renderAssignments();
}

setCloseGuard('assignmentModal', () => {
  const result = assignments.settleEditor(editorFollows());
  afterEditorSettled(result);
  return result.close;
});

function afterTermChange() {
  const view = views.currentView();
  if (view === 'assignments') assignments.renderAssignments();
  else if (view === 'scores') scores.renderScores();
  /* THE PER-STUDENT DETAIL IS THE FOURTH SCREEN THIS CHAIN'S OWN COMMENT PREDICTED (WO-3.7), and it
     is the widest paint of the four: the grade, the breakdown, the outstanding work, the missing
     work AND the attendance summary are every one of them term-scoped, so a term change replaces the
     whole page rather than a line of it. It is also the screen where forgetting the line would be
     worst — a conference page carrying last quarter's grade under this quarter's heading. */
  else if (view === 'detail') detail.renderDetail();
  else if (view === 'class') attendance.paintRenderedTotals();
}

/*
  THE WAY BACK TO THE CLASS GRID. Both doors — the "All classes" tab at the head of the class row
  and the button in the class view's own panel header — land here, because they are one route.

  Three calls and each one is a fact about a different part of the screen: the view swaps, the tab
  strip repaints because it takes the class tabs OFF on the home view and puts a caption there
  instead (src/classes.js's refreshClassBar reads which view is up, and says why at length), and the
  cards redraw because the state line on each of them is today's attendance and the teacher has
  probably just changed one.

  Said out loud for the same reason selectClass() is: this moves a screen a screen-reader user
  cannot see move.
*/
function showHome() {
  views.showView('home');
  classes.refreshClassBar();
  /* The screen switcher goes empty here rather than being hidden: the class grid is not a screen
     OF a class, so there is nothing for it to switch between — and an empty strip keeps the panel
     header the same height between views, where a hidden one would make it jump. */
  screenNav.refreshScreenNav();
  termRecordView.refreshTermRecordBar();
  home.refreshHome();
  announce('Your classes.');
}

/*
  THE WAY ONTO THE CALENDAR FROM THE CLASS GRID (WO-6.3), and the shape is showHome()'s one view
  over. It is one of two doors since WO-6.6: this is the home screen's own button, and the other is
  the Calendar pill inside a class, which lands in showClassScreen() above.

  Four calls, each a fact about a different part of the screen. The screen is RESET first — every
  arrival starts on today and on the month (src/calendar-view.js says why neither is remembered) —
  and reset before the view swaps, so that the first paint is already of the right month rather than
  of the one this browser was left on. The view swaps. The tab strip repaints. The switcher repaints.

  IT HANDS '' AND THAT IS THE WHOLE OF WHAT THIS DOOR MEANS (WO-6.6, the owner's ruling of
  2026-08-19). A teacher on the class grid is not in a class, so the honest lens is every class —
  which is also the reading the hint under the grid explains, and the one arrival that still gets it.
  The pill inside a class hands that class instead. Nothing is remembered either way.

  THE TWO REPAINTS BELOW STOPPED BEING NO-OPS ON THE SAME DAY, and they are worth reading now rather
  than deleting later. Until WO-6.6 the tab strip took the class tabs OFF here and the switcher went
  empty, because the calendar was not a class screen; it is one now, so refreshClassBar() draws the
  class tabs and the *All classes* door over the month and refreshScreenNav() draws four segments
  with Calendar current. Same two calls, same order, opposite output — which is the fix for the strip
  this screen used to take over being a change to a list in src/views.js rather than a rule about
  this one view.

  WHICH CLASS IS OPEN IS UNTOUCHED, and so is every preference except `openView`, which src/views.js
  writes on any showView() and which writes this view down as `class`. The class filter in the
  toolbar is a LENS: it changes what this grid draws and nothing about which class a teacher goes
  back to.

  Said out loud for the reason selectClass() and showHome() are: this moves a screen a screen-reader
  user cannot see move. The month is named in the sentence, because "Calendar" alone leaves the one
  thing she needs — which month — to be discovered by arrowing into the grid.

  A DAY ON THE END OF THE DOOR (WO-6.8). The glance page's *Today and this week* opens an authored
  event onto the calendar's WEEK on that event's day, and it does so through this same door with the
  day as the hook's value — `data-calendar-open="<iso>"` — handed straight to resetCalendar() as an
  argument. The home screen's own button carries no value and still lands on the month and today.
  The day is not kept anywhere: it is an argument, and then it is the grid's own anchor, which the
  next arrival replaces. The sentence names the range either way, so it says the week when it is one.

  AND AN EDGE ON THE END OF IT (WO-6.9). The review count under *Closing in* is read over the lead
  window, which crosses a month edge whenever the lead reaches past the last day — so the month on
  today can be one page short of a review the count included. The row carries that window's far edge
  as `data-calendar-through="<iso>"`, handed here to resetCalendar() as its third argument exactly
  as the day is handed as its second: an argument, then the view's own, then forgotten. The calendar
  decides at render whether the edge lies past the page and paints a line under the grid if it does
  (src/calendar-view.js's throughText()); the sentence spoken here is that line read back off the
  DOM, the way the range is, so a screen-reader user hears what the sighted teacher reads. Every
  door that names no edge — the home button, an event row — lands and speaks exactly as before.
*/
function showCalendar(weekOf, throughDate) {
  calendarView.resetCalendar('', weekOf, throughDate);
  views.showView('calendar');
  classes.refreshClassBar();
  screenNav.refreshScreenNav();
  termRecordView.refreshTermRecordBar();
  calendarView.renderCalendar();
  const range = document.getElementById('calendarRange');
  const beyond = document.getElementById('calendarThrough');
  const said = beyond && !beyond.classList.contains('hidden') ? beyond.textContent : '';
  announce('Calendar' + (range && range.textContent ? ' — ' + range.textContent : '') + '.'
    + (said ? ' ' + said : ''));
}

/*
  THE WAY ONTO THE CONCERN LIST FROM THE GLANCE PAGE (WO-6.7), and the shape is showCalendar()'s
  exactly, one screen over. It is the second door onto that screen: the first is the Signals pill
  inside a class, which lands in showClassScreen() above and hands the open class. This one hands
  '' — a teacher on the class grid is not in a class, so the honest lens is every class — which is
  the very value src/signals-view.js's resetSignals() has reserved "from the home screen's door"
  since WO-4.2, with no such door existing until now.

  Four calls in showCalendar()'s order and for its reasons: RESET first and before the view swaps,
  so the first paint is already of every class on the ruled order rather than of whatever this
  browser was left on; the view; the two strips; the paint.

  THEN THE LANDING, WHICH IS THE ONE THING THIS DOOR HAS THAT THE OTHER DOES NOT. The control that
  opens it is `The quiet middle · N` — a door onto the panel WO-4.5 built at the FOOT of that
  screen, on the owner's 2026-08-20 ruling that the quiet middle is a panel there and not a
  surface of its own. A door that landed at the top of the screen would leave her looking at two
  columns of concern and praise on the day she pressed a button about the students nothing is
  wrong with; so `landing` names the panel and the screen is scrolled to it, and focus goes to its
  heading (tabindex="-1" in index.html) the way showStudentDetail() moves it, for the reason that
  one gives: this is a screen a screen-reader user cannot see move. The N on the door and the N on
  that heading come out of one engine function — src/signals.js's quietMiddle(), asked of every
  active class's open term by src/glance.js and by src/signals-view.js's collect() alike.

  WHICH CLASS IS OPEN IS UNTOUCHED, and so is every preference except `openView`, which
  src/views.js writes this view down as `class`, for the reason it gives at REMEMBERED_AS: a
  reload must never land on a ranked list of named students in trouble.
*/
/*
  AND FOUR MORE LANDINGS SINCE WO-6.4, one per kind of control in the glance page's *Who needs you*
  panel, each carrying the COLUMN it was drawn in (`concern` or `praise`) — because one student can
  be a row in both columns, and a landing that looked for her by key alone would find whichever came
  first in the markup:

    list   `The full list`. The screen, at its top — the arrival the Signals segment gives.
    card   a row. Her row in that column is scrolled into view and HER CARD OPENS over it, with the
           row as the opener so closing the card puts focus back on the list at her. "Every student
           taps through to that student's signal card on WO-4.2's screen" is this branch.
    more   `and N more ›`. The row the summary did not draw first — the key names it — scrolled to
           the top and focused, so the teacher picks up the list exactly where the panel stopped.
    held   a column's cooldown foot. That column's suppressed rows are open on arrival — the
           expansion the foot is a door onto rather than performs — and focus is on the foot.

  THE RESET STILL COMES FIRST AND STILL CLEARS EVERYTHING; the one thing a landing sets back is the
  held column's expansion, through src/signals-view.js's expandSuppressed(), before the one paint.
  A landing whose target is not on the screen — a stale key, a student who came off the list between
  the tap and the paint, or a projector that has closed the screen — falls through to the top, and
  the refusal is what the arrival reads.
*/
function showSignals(landing, column, key) {
  signalsView.resetSignals('');
  const side = column === 'praise' ? 'praise' : 'concern';
  if (landing === 'held') signalsView.expandSuppressed(side);
  views.showView('signals');
  classes.refreshClassBar();
  screenNav.refreshScreenNav();
  termRecordView.refreshTermRecordBar();
  signalsView.renderSignals();

  const listId = side === 'praise' ? 'signalsPraiseList' : 'signalsList';
  const row = (landing === 'card' || landing === 'more') && key
    ? Array.prototype.filter.call(document.querySelectorAll('#' + listId + ' [data-signal-row]'),
      (node) => node.getAttribute('data-signal-row') === key)[0] || null
    : null;
  if (row && landing === 'card') {
    row.scrollIntoView({ block: 'center' });
    if (signalsView.openSignalCard(key, row)) return;
  }
  if (row && landing === 'more') {
    row.scrollIntoView({ block: 'start' });
    if (typeof row.focus === 'function') row.focus({ preventScroll: true });
    announce('Who needs you — ' + side + ', from the first student the glance page did not show.');
    return;
  }
  const foot = landing === 'held'
    ? document.getElementById(side === 'praise' ? 'signalsPraiseHidden' : 'signalsConcernHidden')
    : null;
  if (foot && !foot.classList.contains('hidden')) {
    foot.scrollIntoView({ block: 'start' });
    if (typeof foot.focus === 'function') foot.focus({ preventScroll: true });
    announce('Who needs you — ' + foot.textContent + '.');
    return;
  }

  const quiet = landing === 'quiet' ? document.getElementById('signalsQuiet') : null;
  /* While projecting the screen is refused and the panel is not drawn (src/signals-view.js's
     paintQuiet() follows `model.blocked`), so there is nothing to scroll to and the refusal — which
     names the control that undoes it — is what the arrival reads. */
  if (quiet && !quiet.classList.contains('hidden')) {
    quiet.scrollIntoView({ block: 'start' });
    const head = document.getElementById('signalsQuietHead');
    if (head && typeof head.focus === 'function') head.focus({ preventScroll: true });
    announce('Who needs you — ' + (head && head.textContent ? head.textContent : 'the quiet middle')
      + '.');
    return;
  }
  announce('Who needs you.');
}

/*
  THE WAY ONTO THE TEMPLATE EDITOR (WO-5.2), and there is ONE door — the fourth icon in the header's
  right-hand cluster, which is on screen on every view. The shape is showCalendar()'s one view over.

  Five calls, each a fact about a different part of the screen. The screen is RESET first, and
  before the view swaps, so the first paint is already of an empty editor rather than of whatever
  this browser was left on: that is the owner's ruling about the eight starters arriving in the one
  place it can be enforced — the editor opens EMPTY with the eight in the list, never opened on one
  of them. The view swaps. The class tab strip repaints, because this is not a class screen and the
  strip carries a caption on those (src/classes.js's refreshClassBar reads which view is up). The
  switcher repaints, which empties it: a template is not a screen OF a class, so there is nothing
  for it to switch between. Then the screen itself is painted, because a view that is shown and not
  drawn is the last document's.

  WHICH CLASS IS OPEN IS UNTOUCHED, and so is every preference except `openView` — which src/views.js
  writes this view down as `home`, so a reload cannot land on a resolved draft about a named student.
  That line has its own paragraph there.

  Said out loud for the reason selectClass(), showHome() and showCalendar() are: this moves a screen
  a screen-reader user cannot see move.
*/
function showTemplates() {
  templatesView.resetTemplates();
  views.showView('templates');
  classes.refreshClassBar();
  screenNav.refreshScreenNav();
  termRecordView.refreshTermRecordBar();
  templatesView.renderTemplates();
  announce('Message templates.');
}

/*
  A TAP ON A CHIP, AND THE FIVE PLACES IT CAN LAND (WO-6.3's fourth acceptance line).

  "Every item taps through to its source" is one sentence about six kinds of item, and the six do
  not have one destination between them. What they have in common is the QUESTION — where is this
  thing changed? — and each answer is a route this app already has, reached through the same module
  the hook beside it reaches. Nothing new is opened here and nothing is written.

    an authored day off or planned drop   the days-off panel, which is the only place one is
                                          written and the only place one is deleted
    any of the six general kinds          the events panel, with that row loaded into its form, so
                                          the teacher lands on the entry she tapped rather than on a
                                          list to find it in
    an assignment's due date              that class's assignment list, with the assignment open —
                                          the due date is a field in that editor, which is the thing
                                          that moves the chip
    a term edge                           the term editor for that class, where the two dates are
    a class's day                         a COVERED one opens the days-off panel, because the undo
                                          for a covered day lives on the event rather than on the
                                          ledger (src/attendance.css says the same thing about the
                                          column head); a taken or dropped one opens that class's
                                          registry, which is the ledger itself
    a review date                         that student's editor with the support panel already
                                          showing — `data-supports-open`'s own route, reached
                                          through the same call, because a tap on a review chip is
                                          exactly the deliberate tap the roster dot is

  THE LAST ONE IS THE ONE TO READ TWICE. It hands `true` as the third argument, which is what opens
  the support panel rather than leaving it collapsed, and that is the same judgement WO-1.8 made
  about the dot: the tap IS the deliberate one docs/data-model.md's rule 1 asks for, so a second tap
  inside the dialog would be ceremony rather than protection. It cannot be reached in presentation
  mode at all, because the chip that carries it is not drawn — src/calendar-derived.js returns no
  review while the mode is on, and there is no other door here.

  A CLASS'S DAY OPENS ON THAT DAY (WO-6.5). This paragraph used to record the gap — the registry
  opened on TODAY, because nothing there could be anchored on a date from outside it — and the gap
  is gone the only way it could honestly go: the chip's date is handed to openClassOn() as an
  argument and from there to src/attendance.js's resetRegistry(), the one arrival function, which
  builds the strip from it before the first paint. Nothing is written on the way — not to the
  document, not to a preference, not to a `data-` attribute the register reads back — so there is
  exactly one place that knows which day the register is on, and it is the register. The day opens
  READ-ONLY when it is not today: a calendar tap is a reading gesture, and the ✏ on the column is
  where a write starts, exactly as it is for a day reached by paging (src/attendance.js's
  editDate() carries the argument).
*/
function openCalendarItem(button) {
  const item = calendarView.itemAt(button);
  if (!item) return;

  if (item.authored) {
    if (item.attendanceKind) { daysOff.openDaysOff(button); return; }
    events.openEvents(button);
    /* Opened first, then filled: openEvents() rebuilds the panel from the document, so loading the
       row before it would be loading it into a form the open is about to redraw. */
    if (item.ref) events.editEvent(item.ref);
    return;
  }

  if (item.kind === calendarDerived.REVIEW_DATE) {
    if (item.ref) roster.openStudentEditor(item.ref, button, true);
    return;
  }
  if (item.kind === calendarDerived.TERM_START || item.kind === calendarDerived.TERM_END) {
    classes.openTermEditor(item.classId, button);
    return;
  }
  if (item.kind === calendarDerived.ASSIGNMENT_DUE) {
    /* THE LIST GOES TO THE ASSIGNMENT'S TERM (WO-3.57), and the term selection is here, in this
       branch, and never in openClassOn(), whose other callers move no term. The open term is read
       BEFORE openClassOn(), because that call's arrival can already have moved it to the term nearest
       today, and whether the list "moved" is a question about where the teacher had it. Selecting the
       term, opening the editor and setting the note are one call into src/assignments.js, whose
       comment on openAssignmentFromCalendar() argues why: the editor's open clears the list's note, so
       the order of the three is that file's to keep. */
    const wasOnTermId = classes.getOpenTermId(item.classId);
    if (!openClassOn(item.classId, 'assignments')) return;
    if (item.ref) assignments.openAssignmentFromCalendar(item.ref, wasOnTermId, button);
    return;
  }
  if (item.kind === calendarDerived.MEETING_STATE) {
    if (item.ref) { daysOff.openDaysOff(button); return; }
    openClassOn(item.classId, 'class', item.date);
  }
}

/*
  A ROW UNDER *WAITING TO BE GRADED* (WO-6.8): that class open, on its score grid, with the row's
  assignment column brought into view — "a row opens that class's assignment column", the work
  order's second Acceptance line. openClassOn() below is the whole of the navigation, reached exactly
  as the calendar's due-date chip reaches the assignment list; the column is src/scores.js's to find.

  The term is not handed across and does not need to be: the row came out of src/glance.js's
  queueRows(), which reads each class's OPEN term through src/classes.js's getOpenTermId(), and the
  grid draws getSelectedTerm(), which is that same function asked about the class just opened.
*/
function openScoreColumn(button) {
  const classId = button.getAttribute('data-scores-class') || '';
  const assignmentId = button.getAttribute('data-scores-open') || '';
  if (!openClassOn(classId, 'scores')) return;
  scores.revealScoreColumn(assignmentId);
}

/*
  MAKE A CLASS THE OPEN ONE AND LAND ON ONE OF ITS SCREENS — the `data-class-tab` route with a
  destination on the end of it, and its only caller is the tap-through above.

  It is the same three acts that hook performs, in the same order and for the same reasons
  (selectClass writes the preference and swaps the view, resetRegistry puts the marking screen back
  to today BEFORE anything paints it), with showClassScreen() in place of afterClassChange()'s paint
  because the destination is known. home.refreshHome() is what afterClassChange() would have done
  for the cards, which have to follow the open class even though nobody is looking at them.

  Answers false for a class that is not there — a chip can outlive the class it names by exactly as
  long as it takes to archive one behind this screen — and the caller then opens nothing rather than
  navigating somewhere blank.

  `date` IS WO-6.5's, and additive: the day the registry is to open on, handed straight through to
  resetRegistry() — the arrival — so it is in place before showClassScreen() paints anything, and
  there is one paint, on the right day. Every caller that names no date lands on today, as before;
  the other screens ignore it, because resetRegistry() is the registry's reset and nothing else's.
*/
function openClassOn(classId, screen, date) {
  if (!classId || !classes.getActiveClasses().some((c) => c.id === classId)) return false;
  classes.selectClass(classId);
  attendance.resetRegistry(date);
  home.refreshHome();
  showClassScreen(screen);
  return true;
}

/*
  A CLASS'S BUTTON ON THE ALL CLASSES BAR (WO-3.74, frame E′): that class open, on its Scores, on the
  term the button names, with the Record dialog open over it — one tap from home to the dialog.

  openClassOn() is the navigation, as it is for a *Waiting to be graded* row, and it lands on the
  term nearest today (src/attendance.js's resetRegistry(), the arrival); the button's term is then
  selected through the same call a term tap makes, and the screen repainted through the same chain,
  so the grid under the dialog is the quarter the dialog is about. WHICH TERM is not decided here: it
  is the engine's newest waiting term for the class (src/term-record.js's newestNeedOf()), carried on
  the button by src/term-record-view.js.

  THE DIALOG'S OPENER IS THE CLASS BAR'S BUTTON FOR THAT TERM, not the home button that was tapped —
  that one is on a screen that is no longer showing, and closing the dialog hands focus back to its
  opener. Under a projector the dialog opens as its refusal, exactly as from the class bar.
*/
function openRecordFromHome(button) {
  const classId = button.getAttribute('data-term-record-home') || '';
  const termId = button.getAttribute('data-term-record-term') || '';
  if (!openClassOn(classId, 'scores')) return;
  if (classes.getSelectedTermId() !== termId) {
    classes.selectTerm(termId);
    afterTermChange();
  }
  const opener = Array.prototype.filter.call(
    document.querySelectorAll('#termRecordNag [data-term-record-open]'),
    (node) => node.getAttribute('data-term-record-open') === termId)[0] || null;
  termRecordView.openTermRecordDialog(classId, termId, opener);
}

/*
  Today's attendance changed, and the card behind the dialog redrawn.

  THE SAME SHAPE AS afterClassChange() ABOVE, AND THE SAME COST OF FORGETTING. src/attendance.js
  repaints its own screen after every write and deliberately does not reach the home screen: that
  module is imported BY src/home.js, for the state predicate the card's line is made of, and the
  reverse import would close a loop this repo has refused three times already. So the second view
  is redrawn from here, which is where this app states the order things happen in.

  A tap that changes what happened to a class today adds its line here. Every one of them is a
  hook in the listener below, and the cost of missing one is a teacher who marks a class taken,
  closes the dialog, and finds the card behind it still saying "Not taken yet" — the exact
  question this whole work order exists to answer, answered wrong.
*/
function afterAttendanceChange() {
  home.refreshHome();
  /* AND THE ABSENCE PROMPT IS TAKEN DOWN BEFORE ANYTHING PUTS ONE UP (WO-4.4). Every write on the
     registry lands here — one cell, a letter from the keyboard, "everyone's here", a class reset, a
     drop — and all but one of them make a standing prompt wrong. The one that does not is a mark
     landing on `A`, and afterMark() below runs immediately after this and paints it again. Two
     lines rather than one branch, because "clear, then decide" cannot leave a stale sentence up and
     a single conditional can. */
  accommodationPrompt.clearAbsencePrompt();
}

/*
  A MARK JUST LANDED ON ONE STUDENT (WO-4.4), and the question that follows is whether her plan says
  anything about attendance.

  IT IS HERE RATHER THAN IN src/attendance.js, and that is the whole shape of this feature. The
  prompt reads a support block; the registry must never be able to. So the marking module writes the
  mark, this file notices whose it was, and src/accommodation-prompt.js — the one place outside
  src/roster.js that may read `supports` — decides whether there is anything to say. Both marking
  paths call it: the tap on a cell, which knows the student from the element, and the keyboard
  letter, which knows it from the selection BEFORE markSelected() advances to the next row.

  N IS THE ATTENDANCE RULE'S OWN N (the owner, 2026-08-20) and no threshold is read here: that module
  runs one evaluate() pass and looks for the `absence-window` hit, so a teacher who loosens her
  attendance signal loosens this prompt with it and the two can never disagree about what "too many"
  means.
*/
function afterMark(studentId) {
  if (!studentId) return;
  accommodationPrompt.paintAbsencePrompt(classes.getSelectedClass(),
    (classes.getSelectedTerm() || {}).id || '', studentId);
}

/*
  AN ENTRY WAS WRITTEN INTO THE LOG (WO-4.4), and the two screens that read one redrawn.

  The card on the student record is the obvious one. The concern list is the one worth naming: the
  ninth concern rule counts behavior entries inside a window, and it stopped being inert the day this
  work order landed — so a teacher who writes a second entry about a student while that list is up
  behind the sheet has just changed what the list says. Guarded on the view like every other repaint
  in this file: painting a hidden screen is work nobody sees.
*/
function afterLogWrite() {
  if (views.currentView() === 'detail') detail.renderDetail();
  if (views.currentView() === 'signals') signalsView.renderSignals();
  home.refreshHome();
}

/*
  A CONTACT WAS LOGGED ON THE HANDOFF (WO-5.4), and the three surfaces that read one redrawn.

  IT IS A CHAIN OF ITS OWN RATHER THAN A CALL TO afterLogWrite(), and the difference is the third
  line. A behavior note is written from a sheet over a roster row with nothing else open; a contact
  is written from a modal standing OVER the signal card, and that card carries the same history the
  student record does. Its section would otherwise be stale in the one place a teacher is certain to
  look next — she closes the draft and is back on the card she opened it from.

  THE CARD IS PATCHED AND NOT REBUILT, which is src/contact-history.js's own note and the reason
  that function exists: the contact just written SILENCES the row the card was opened from, so by
  the time this runs `signalsModel()` may hold no row for that student at all, and re-opening the
  card would empty it exactly when the feature worked.

  THE LIST BEHIND IT IS REDRAWN IN FULL, and that is the cooldown becoming visible: the row moves
  out of the column and into the count at its foot, on the same screen, without a reload. Guarded on
  the view for the reason every repaint in this file is — painting a hidden screen is work nobody
  sees — and the home screen is asked because it counts what needs attention.
*/
function afterContactLogged() {
  contactHistory.refreshContactSection();
  if (views.currentView() === 'detail') detail.renderDetail();
  if (views.currentView() === 'signals') signalsView.renderSignals();
  home.refreshHome();
}

/*
  A calendar exception was added or removed, and everything that READS one redrawn.

  IT IS A THIRD CHAIN RATHER THAN A REUSE OF THE TWO ABOVE, and the difference is what each one
  knows. afterAttendanceChange() redraws the cards only, because the registry has already repainted
  its own column by the time it runs; afterClassChange() would also decide where the teacher should
  be standing, which is not a thing adding a holiday should do. An event changes what a whole WEEK
  of columns says about a class the teacher is looking at, and the paint that has to follow is the
  registry's, in full — a covered column has a different head, a different palette and inert cells,
  and none of that is one column's repaint.

  Both surfaces, every time, because an event is app-wide: the cards behind the dialog say what
  today is, and today is exactly the day a snow day added this morning is about.
*/
function afterCalendarChange() {
  home.refreshHome();
  if (views.currentView() === 'class') attendance.renderAttendance();
  /* AND THE GRID THAT DRAWS EVERY ONE OF THEM (WO-6.3) — the third surface this chain reaches, and
     the only one that shows all eight kinds rather than the two attendance reads. It is also the
     screen a teacher is most likely to be standing on when she authors one: the empty state's own
     two doors open those panels over this view. Guarded on the view being up, for the reason the
     other two lines are: painting a hidden screen is thirty-five cells nobody is looking at. */
  if (views.currentView() === 'calendar') calendarView.renderCalendar();
}

/* A restore replaces the whole document, so everything drawn from one is redrawn — the class bar
   and the term nav, the cards behind the dialog, and the teacher's name in the header, which is in
   the document rather than in this browser. Not the backup nag: src/backup.js re-evaluates that
   itself on the path that just wrote the file. */
function afterRestore() {
  classes.refreshClassBar();
  /* The template editor, emptied for afterYearChange()'s reason exactly: a restore replaces the
     document, so an open record's id belongs to the file that was just replaced. And an open draft
     is dropped and its modal closed, by the same argument: a draft is about a student in the
     document that has just been put away. Both run before afterClassChange() so the screen repaints
     with nothing stale behind it. */
  templatesView.resetTemplates();
  outreachView.resetOutreach();
  afterClassChange();
  teacher.refreshHeaderIdentity();
}

/*
  A SYNC THAT DOWNLOADED, and the screen redrawn from the document it brought (WO-7.7).

  NOTHING ELSE REDRAWS IT. No screen subscribes to the store, on purpose — src/classes.js,
  src/home.js, src/scores.js, src/detail.js, src/assignments.js and src/calendar-view.js each say
  why: a subscriber fires on every save and redraws under a teacher's thumb while she is typing. So
  store.adoptRemoteDocument()'s notify() reaches the header's sync button and nothing else, and
  until this landed a download left the open screen drawing the document it had just replaced, until
  a navigation or a relaunch happened to paint it again. The owner found it on the iPad, WO-7.5's
  reading of v131.

  IT IS afterRestore() WITH ONE LINE PUT BACK, rather than afterYearChange(), and the choice is about
  what a download IS. It replaces the whole document the way a restore does — same year, same
  docId, different contents — so it takes the restore's chain whole, and in particular its
  resetOutreach(): an open draft is about a student in the document that has just been put away,
  and afterYearChange() carries no such line. The line put back is the backup nag, which
  afterRestore() leaves out for a reason that does not hold here — "src/backup.js re-evaluates that
  itself on the path that just wrote the file" is true of a restore and false of a download, which
  reaches no line of src/backup.js, while the nag's answer reads the document (hasSomethingToLose).

  ONLY ON `downloaded`, AND ONLY ON THIS SYNC'S. It reads the value syncNow() resolved with and
  never syncState().outcome, which is the last SETTLED sync's kind and outlives it. Today the two
  cannot disagree when this runs: syncNow() clears its outcome as a transfer starts and settles
  before it returns on every path, its own catch included — the mutation round keyed this on the
  sticky field and the harness stayed green (TESTING.md § WO-7.7), which is that fact measured, not
  a hole. It reads the resolved value anyway so that "this sync downloaded" is true by construction
  here rather than by an ordering inside another module that a later edit to syncNow() could break
  without touching this file. A rejection repaints nothing. Every outcome but `downloaded` leaves
  this device's document exactly as it was, so the screen is already true and a redraw would be a
  flicker with no information in it.

  IT CANNOT THROW AWAY TYPING. src/drive-sync.js's planFor() downloads only when this device is
  unchanged since its last sync, so there is no unsaved work under a redraw to lose. And it is NOT a
  page reload, which is the other way to get a fresh screen: the token is memory-only (src/auth.js),
  so a reload would sign the teacher out on every download.

  Chained from both doors in the click listener below — About's Sync, and the header's button through
  the promise tapSyncButton() hands back — and not from inside src/drive-sync.js, for the reason
  afterRestore()'s own chain gives: that module would then import the screens.
*/
function afterDownload(result) {
  if (!result || result.kind !== 'downloaded') return;
  backup.refreshBackupNag();
  afterRestore();
}

/*
  A FIRST-RUN PULL LANDED (WO-7.9), and the screen redrawn from the year it brought.

  afterDownload() above with the year button put back, and the difference is what a pull can do that
  a download cannot: a year from Drive whose label differs from the empty one here OPENS BESIDE it, so
  the open year changes and the header's year button would go on naming the empty one — the one
  thing confirmRestore() in src/backup.js refreshes for itself and a pull reaches no line of. The nag
  is re-read for afterDownload()'s reason, and on a pulled year never downloaded on this device it
  goes up at once, which is the right first thing for a teacher who has just started relying on sync
  to see. ONLY ON `pulled`, the value this pull resolved with — a refusal left the device exactly as it
  was, so the screen is already true.
*/
function afterPull(result) {
  if (!result || result.kind !== 'pulled') return;
  refreshYearButton();
  backup.refreshBackupNag();
  afterRestore();
  syncButton.refreshSyncButton();
}

/*
  Presentation mode flipped, and everything on screen that could be holding support data redrawn
  behind it.

  THE REDRAW IS THE POINT, and it is the part of this feature that is easy to leave out and
  impossible to notice in a desk check. Suppression that only applies to the NEXT render leaves the
  roster the teacher is looking at full of indicator dots until something else happens to redraw
  it — and she flipped this switch precisely because she is about to plug in the projector, so the
  screen already in front of her is exactly the one that has to go quiet.

  Chained here rather than called from inside src/presentation.js, for the reason afterYearChange()
  above is: that module would then import src/roster.js, and shell.js is where this app states the
  order things happen in. A LATER SCREEN THAT CAN SHOW SUPPORT DATA ADDS ITS REDRAW TO THIS
  FUNCTION — and only its redraw. Whether it may show the data at all it already inherits, because
  it asks src/supports.js like everything else; this line is about what is on the glass right now.

  THAT INSTRUCTION HAS TWO OBEYERS AND ONE EXCEPTION, AND THE EXCEPTION IS GEOMETRY (WO-2.27).
  WO-2.9's hall-pass history is a third surface that draws names and goes quiet in this mode, and it
  is deliberately NOT redrawn here. It cannot need to be: that surface is a MODAL, and the two
  controls this function is wired to — `#presentationBtn` in the header and the strip's own "Turn it
  off" — are both behind the scrim while a modal is up. `.modal-overlay` is `position: fixed; inset: 0`
  at `z-index: 1000` (src/shell.css § MODAL, and the ladder comment above it), and the header is
  unpositioned normal flow with no z-index at all, so it does not merely lose the stacking contest —
  it is covered edge to edge, and a tap at its coordinates lands on the backdrop. The first tap
  closes the dialog and the second reaches the control, which the owner walked on the iPad on
  2026-08-14 and read as the sensible flow. THE GEOMETRY IS ALSO THE SAFER HALF: a flip that reached
  through an open dialog would repaint a list of student names in front of whoever is sitting on the
  other side of the screen, which is the disclosure this mode exists to prevent.

  So there is nothing to add here, and adding it would wire a repaint for a state that cannot
  occur. What would change that is the day one student's trips are drawn somewhere that is not a
  modal — which has already happened once, on the Student Report screen, and that surface DID take
  its line below.
*/
function flipPresentationMode() {
  presentation.togglePresentationMode();
  roster.refreshSupportSurfaces();
  /* AND THE ACCOMMODATION PROMPT IN THE ASSIGNMENT EDITOR (WO-3.8) — the second screen in the app
     that can be holding support data, and the first one added since this comment predicted it. The
     summary is inside a dialog, which makes the flip MORE urgent rather than less: a teacher who
     reaches for this switch with the editor open is a teacher whose iPad is about to face the room
     with that dialog still on it. It goes by not being drawn, exactly as the roster dot does —
     src/accommodation-prompt.js empties its host rather than styling it away, and asks
     src/supports.js the same one question rather than testing the preference itself. */
  assignments.refreshAccommodationPrompt();
  /* The CLASS CARDS are deliberately NOT in this list (the glance page under them is, since WO-6.8 —
     see below). Nothing on a class card comes out of a
     student's `supports` block — a class name and a colour are not a student's file — so there is
     nothing on it for the flip to suppress. src/home.js's header comment carries the same note and
     the condition under which it stops being true, because WO-4.x putting a behavior note into a
     card's signals slot is exactly how this list goes quietly out of date. */

  /*
    AND THE PER-STUDENT DETAIL IS ON THIS LIST NOW (WO-2.26), which is a correction to what stood
    here until 2026-08-14 rather than an addition beside it. This comment used to say that screen
    was deliberately absent, on the ground that it holds no support data — and that ground is still
    true, said in its own header and in src/scores.js's decision 5. What it did not anticipate is the
    other way a screen becomes mode-dependent: WO-2.26 put a hall-pass card on it, drawn by
    src/pass-history.js, which suppresses one student's trips while the mode is on for the reason
    WO-2.9's per-student view refuses outright. So there IS something on that screen for the flip to
    suppress, and suppression that only applies to the next render is the exact defect the paragraph
    above this function describes — worse here, because this is the screen most likely to be facing a
    room or a guardian when the switch is reached for.

    It was guarded on the view being the one on screen, like the four other renderDetail() calls in
    this file, until WO-3.32 put a notes card on that screen — a repaint of a hidden view is work
    nobody sees only while the hidden view holds nothing a projector must not carry; the line below
    says why it is unguarded now. The condition the old comment named still stands beside this one — a later work
    order putting the roster's INDICATOR here answers for the print surface and the CSV first.
  */
  /* UNGUARDED SINCE WO-3.32 — see the score grid's entry just below for the reason: a hidden detail
     view still holds the notes card's text until it is next drawn, and that is a DOM, not a picture
     nobody sees. Rendering it off-screen sets the breadcrumb src/screen-nav.js refuses to draw on any
     other screen, so it costs one cheap paint and changes nothing visible. */
  detail.renderDetail();
  /*
    AND THE SCORE GRID, SINCE WO-3.32 — the entry src/scores.js's decision 5 said this list would
    gain the day that screen drew something the mode takes away. It is a NOTE on a score cell rather
    than support data: free text about one student, on the screen most likely to be on the wall. The
    suppression is src/score-notes.js's visibleNoteOf(), which answers '' while projecting, so the
    next render draws no mark and no "has a note", and shuts and EMPTIES an open note panel. What this
    line buys is the word "next", as every entry here does. The student detail line above already
    covers that screen's note card, which is drawn by the same module.

    It rebuilds every cell, which is why nothing on the typing path may call it — and a flip is not on
    the typing path: the teacher's hand is on the header control, not in a column.

    IT IS NOT GUARDED ON THE VIEW, unlike every other entry here, and the reason is the note's text
    rather than its mark. A hidden grid is still a DOM: a teacher who flips the switch from student
    detail leaves the grid behind her holding each noted cell's `title` — the note, word for word —
    until her next arrival. "A repaint of a hidden view is work nobody sees" is true of a mark and
    false of a string a screenshot tool or an accessibility tree can still reach. One rebuild of one
    class's grid per flip is the cost. src/detail.js's line above is unguarded for the same reason
    since WO-3.32: its notes card is text too.
  */
  scores.renderScores();
  /*
    AND THE CALENDAR IS ON THIS LIST FROM THE DAY IT SHIPPED (WO-6.3), which is what the paragraph
    about src/home.js above predicts happens the first time a screen draws something out of a
    student's `supports` block. This one does: an IEP/504 review date is a chip on a cell, with a
    name on it.

    THE SUPPRESSION IS NOT THIS LINE'S. src/calendar-derived.js's reviewDatesIn() asks
    src/supports.js's one question and returns an empty list while the mode is on, so the chip is
    absent from the next render rather than styled away — src/calendar-view.js has no test of its
    own and must never grow one. What this line buys is the word "next": a teacher who reaches for
    this switch with the month already on the glass is a teacher whose iPad is about to face the
    room, and a suppression that only applies to the following render is the exact defect the
    paragraph at the top of this function describes.

    Guarded on the view, like the four other repaints in this file: every path onto this screen
    renders it on arrival, so a repaint of a hidden view is work nobody sees.
  */
  if (views.currentView() === 'calendar') calendarView.renderCalendar();
  /*
    AND THE GLANCE PAGE IS ON THIS LIST SINCE WO-6.8, which is the condition the paragraph about
    src/home.js above names arriving — not on a class card, which still carries nothing out of a
    student's `supports` block, but in the stack under the cards: *Closing in* draws the review COUNT,
    and a count of IEP/504 reviews is the one thing on that page the flip must take off the glass. It
    goes the calendar's way — src/calendar-derived.js's reviewDatesIn() answers [] while projecting,
    src/glance.js has no test of its own, and there is no "1 hidden" line — and this line buys the word
    "next" for the reason the calendar's does. renderGlance() is silent unless the home view is the
    one on screen, so it carries its own guard rather than one here.

    AND SINCE WO-6.4 IT IS ALSO WHAT SHUTS *WHO NEEDS YOU*, which is the heavier of its two reasons.
    Panel 4 is a list of named students in trouble — the concern list's own content, summarised — and
    src/glance.js asks presentationMode() at the point it would build the columns and builds the
    refusal instead, counts kept. Without this line a teacher who switches the projector on with the
    page up would put those names on the wall until her next arrival. Called with no reading, so the
    glance module takes its own: the class cards above it are not redrawn here and have nothing to
    hand it.
  */
  glance.renderGlance();
  /*
    AND THE CONCERN LIST IS ON THIS LIST FOR A REASON NO OTHER ENTRY HAS (WO-4.2): it is the one
    screen that CLOSES rather than hiding something. Every line above suppresses a field and leaves
    the screen working; this one takes the whole list off the glass and puts a lock and a sentence
    in its place, because it is the only surface in Planbook whose entire content is a ranked list
    of named students in trouble and initials protect nobody in a room of thirty who know each
    other's initials (the owner, 2026-08-20).

    WHICH MAKES THIS LINE THE MOST LOAD-BEARING OF THE FOUR. A teacher who reaches for this switch
    is a teacher whose iPad is about to face the room, and a suppression that only applied to the
    NEXT render would leave the list she is looking at exactly where it is — which is the defect
    the paragraph at the top of this function describes, on the screen where it costs the most.

    Guarded on the view like the others: every path onto this screen renders it on arrival, so a
    repaint of a hidden view is work nobody sees. The refusal is src/signals-view.js's own test of
    presentationMode() — the same switch through the accessor that matches the question, which is
    src/pass-history.js's distinction rather than a new one, and NOT supportsVisible(), because
    there is no support field anywhere on that screen to be visible.
  */
  if (views.currentView() === 'signals') signalsView.renderSignals();
  /*
    AND THE TEMPLATE EDITOR'S PREVIEW (WO-5.2), which is the sixth entry and the narrowest one.

    Every line above suppresses a field and leaves the screen working; the line before this one takes
    a whole screen off the glass. This one takes ONE COLUMN: the preview resolves a template against
    a named student and draws her grade, her missing work and what she has been marked, while the
    list, the editor and the palette are the teacher's own writing and name nobody. So the preview
    goes and the rest stays, which src/templates-view.js argues at its own header as a departure from
    the screen above.

    The refusal is that module's own test of presentationMode() — the same switch through the
    accessor that matches the question, which is src/pass-history.js's distinction rather than a new
    one — and what this line buys is the word "next": a teacher who reaches for this switch with a
    resolved draft on the glass is a teacher whose iPad is about to face the room.
  */
  if (views.currentView() === 'templates') templatesView.renderTemplates({ fields: false });
  /*
    AND THE SEND FLOW, WHICH IS THE SEVENTH ENTRY AND THE WIDEST OF THEM (WO-5.3). It is not guarded
    on a view, because it is not one: it is a modal that can be open over the signal card or over the
    student record, and what is in it is a named student, her guardians and their email addresses.
    So it takes the line above's screen-wide refusal rather than the line above THAT's one-column
    suppression — src/outreach-view.js argues the departure at its own header — and its own paint is
    what empties the two boxes rather than merely hiding them.

    Unconditional, like the absence prompt below: a repaint of a closed modal writes nothing to a
    screen anybody is looking at, and guarding it on "is it open" would be a second answer to a
    question the modal itself already holds.
  */
  outreachView.renderOutreach();
  /*
    AND THE ABSENCE PROMPT GOES, WHEREVER IT IS (WO-4.4). It is the fifth entry and the only one that
    is not guarded on a view, because it is not a view: it is a box on the registry that a mark put
    there, and a box carrying "this student's plan has something on file about attendance" is exactly
    what must not survive the flip a teacher makes as she turns the iPad toward the room. The module
    would draw nothing on its next paint anyway — supportsVisible() is asked inside it — and "its
    next paint" is the word this line buys, which is the defect the paragraph at the top of this
    function describes.

    The LOG CARD on the student record is not a line of its own: renderDetail() above already
    redraws it, and what changes inside it is decided by src/supports.js through src/log.js rather
    than by anything here.
  */
  accommodationPrompt.clearAbsencePrompt();
  /*
    AND THE UPDATE STRIP (WO-8.17), the one entry on this list that is NOT here for support data. It
    carries none — a sentence about a build and a Reload — and it goes while projecting because it is
    noise on a wall, the owner's ruling 2. It is chained here rather than repainted by
    src/presentation.js because that module repaints only its own two elements, and it comes back on
    the flip off because the newer build is still waiting.
  */
  refreshUpdateBanner();
}

/*
  A SIGNAL THRESHOLD MOVED, AND THE LIST BEHIND THE PANEL REDRAWN (WO-4.2's fifth acceptance line).

  This is the chain the threshold block in the click listener below promised and did not have:
  *"nothing behind this panel reads a threshold yet... the day a screen draws a signal it adds its
  line to a chain here, exactly as the categories and the bands did."* That day is this work order.

  It runs PER KEYSTROKE, for the reason the category weight's chain does: the number a teacher is
  typing is the number the list is computed from, and a list that lagged the field it comes out of
  is worse than no list — she would be tuning a threshold against last keystroke's answer. The
  panel opens over the screen from that screen's own Thresholds button, so the list is genuinely
  behind it and genuinely visible while she types.

  Guarded on the view, like every other repaint in this file. The other door onto that panel is in
  the class manager, where the screen underneath is not this one and there is nothing to redraw.
*/
function afterThresholdChange() {
  if (views.currentView() === 'signals') signalsView.renderSignals();
}

/*
  THE CLEAR BESIDE A DATE FIELD (WO-1.48) — ten fixed buttons on five surfaces, plus the copy
  dialog's (WO-3.48), whose count follows the ticks; one route, and the ONLY path in the app that
  empties a date field as a gesture.

  WHY IT IS A BUTTON AND NOT AN EVENT, in one paragraph, because this is the seam a later reader will
  be standing at. A native `<input type="date">` reports `value === ''` for two different states —
  *mid-typing, not yet a complete date* and *deliberately emptied* — and hands the page nothing to
  tell them apart. A rebuild hung off `change` or `input` therefore ate the element under the caret
  on the first keystroke of `09/03` (WO-1.47, reported from the classroom on the second day of the
  term); a rebuild hung off `focusout` could not do that, but it also arrived after the tap it was
  needed for, so clearing a date and re-picking the same day still failed on the iPad. This button is
  the teacher saying which of the two she meant. **Do not put a rebuild back on an event.**
  src/classes.js's termDateCleared() is the long version and `tools/wo-sweep.mjs` § 23 is the fence.

  IT FINDS THE FIELD THROUGH THE WRAPPER RATHER THAN THROUGH AN ID, because four of the ten are built
  in JavaScript and carry none, and neither does any in the copy dialog — `[data-date-field]` is on
  the wrapper each pair shares, in index.html for the six static fields and in src/assignments.js and
  src/classes.js for the dynamic ones. The copy dialog's are dynamic too: two on the source's line and
  two on every ticked line since WO-3.49, so their number is not fixed. One rule for every Clear,
  and a Clear that is somehow not inside one does nothing rather than clearing whichever field it
  happens to find first.

  THE FIVE MODULES ARE ROUTED BY THE HOOK THE INPUT ALREADY CARRIES, which is the same set of five
  attributes the `change` listener further down reads for the WRITE. This function is deliberately
  the only caller of any of them: a second call site is a second way to reach the reset, and the
  whole property being bought is that there is exactly one.
*/
function clearDateField(btn) {
  const wrap = btn.closest('[data-date-field]');
  const input = wrap ? wrap.querySelector('input[type="date"]') : null;
  if (!input) return;
  if (input.hasAttribute('data-term-field')) { classes.termDateCleared(input); return; }
  if (input.hasAttribute('data-support-date')) { roster.supportDateCleared(input); return; }
  if (input.hasAttribute('data-dayoff-date')) { daysOff.dateCleared(input); return; }
  if (input.hasAttribute('data-event-date')) { events.dateCleared(input); return; }
  /* A date in the copy dialog (WO-3.48; two on every ticked line and two on the source's since
     WO-3.49) is a proposal or a held edit, so there is nothing behind it to chain. */
  if (input.hasAttribute('data-assignment-copy-due') || input.hasAttribute('data-assignment-copy-assigned')
    || input.hasAttribute('data-assignment-copy-source')) {
    assignments.copyFieldCleared(input); return;
  }
  if (input.hasAttribute('data-assignment-field')) {
    /* The chain the assignment editor's `change` route runs for the same reason: a due date is
       printed on the column head of the score grid and on the student record, and a cleared one has
       to leave both. The other four surfaces have nothing behind them that reads the date they
       just emptied — two of them are forms that have not been submitted yet. */
    assignments.assignmentDateCleared(input); afterAssignmentChange();
  }
}

/*
  A SIGN-IN OR A SIGN-OUT CHANGED, SO THE OTHER HALF OF THE DRIVE PANEL IS REPAINTED (WO-7.2).

  The panel a teacher sees as one section is painted by two modules: src/auth.js owns the status
  line and the Connect/Disconnect pair, and src/drive-sync.js owns "Sync this year now" and the
  last-synced line under it. auth.js repaints its own half on every outcome including the failures,
  and it CANNOT repaint the other one — importing src/drive-sync.js from there would reverse the
  one-way dependency that module's fourth decision rests on (auth.js imports src/live-region.js and
  nothing else, so signing out cannot write, clear or reorder anything in IndexedDB). So the second
  half is chained from here, in the one listener that already carries every other cross-module
  consequence in this app: the year switch, the restore, the categories, the bands, the thresholds.

  THE OTHER ANSWER WAS A SUBSCRIBER LIST IN src/auth.js for the sync module to register with. It
  keeps the import pointing the right way too, and it was refused for what it costs: a
  general-purpose notification bus, in the file whose whole claim is that it reaches nothing, for
  two call sites that both live in this one function. `window.planbook` is "a one-way window for a
  tool, not a bus" for the same reason, and this file is where wiring is allowed to be wiring.

  BOTH CALLS, IN THIS ORDER, and it is the About-modal-open path's order for its reason:
  refreshSyncChrome() is synchronous and settles whether the button is on the screen at all, and
  primeSyncChrome() reads the sync bookmark out of IndexedDB and fills in the one line that needs
  it. The read is not awaited by either caller.
*/
function afterDriveAuthChange(connected) {
  driveSync.refreshSyncChrome();
  driveSync.primeSyncChrome();
  /* AND THE OPT-IN (WO-7.5), set on a sign-in tap's OWN ANSWER and on nothing else — connect()'s,
     from About's Connect, and since WO-7.9 the first-run Drive door's (reconnect()'s answer, or
     true when a sign-in already stands), passed in below as `ok === true`. Each promise hands that
     answer to this function, so `connected` is `true` only after one of those two doors has a
     sign-in behind it (the header's sync button never reaches here: it is drawn only on a device
     already opted in) — never after a refusal or a door tap cancelled at Google's window, never on
     the Disconnect branch (which calls this with nothing), and never because a session happened to be standing when a failed tap
     settled, which is what reading authState() here instead would have got wrong. Disconnect
     clears it in its own branch below. */
  if (connected === true) syncButton.rememberOptIn();
  /* And a sync outcome that said the sign-in had run out is false the moment one succeeds (WO-7.10)
     — without this the panel read "Connected to Google Drive" over that sentence in red. Cleared at
     its cause in src/drive-sync.js; see signedInAgain() for how the harness found it. */
  if (connected === true) driveSync.signedInAgain();
  syncButton.refreshSyncButton();
}

/*
  OPEN ABOUT, painted first — the one overlay with something to read before it is on screen. Lifted
  out of the click listener at WO-7.5 because a second control now opens it: the header sync
  button's tap on a failed sync, which has to arrive AT THE DRIVE SECTION rather than at the top.
  `atDrive` is that, and the About button itself asks for it when it is the one wearing the sync
  badge at phone width (ruling 2). The two paints and the build line are exactly as they were; the
  comments on them are in the listener, where they were written.
*/
function openAbout(opener, atDrive) {
  auth.refreshAuthChrome();
  driveSync.refreshSyncChrome();
  driveSync.primeSyncChrome();
  const land = () => {
    openModal('aboutModal', opener);
    if (atDrive) syncButton.revealDriveSection();
  };
  paintBuildLine().then(land, land);
}

/*
  SETTINGS, BEHIND THE HEADER'S GEAR (WO-1.71). Two functions and no module of their own: the dialog
  is four doors that route through hooks this file already handles and one switch src/alert-sound.js
  already owns, so there is nothing here to own but the two seams below.

  openSettings() paints before it opens, for the flicker reason `data-year-picker` gives. What it
  paints is the roster door's class, and it ASKS getSelectedClass() rather than resolving the
  preference itself — that is the function src/roster.js's dialog asks, so the door and the dialog
  name the same class by construction. A second resolution here is how they would come to name two
  (a stale `openClassId` resolves to the first class there; a hand-rolled read would say nothing, or
  the stale class). From All classes that is the last class visited, which is what the header icon
  opened on. With no class at all the door says what it opens and names nothing.
*/
const SETTINGS_MODAL_ID = 'settingsModal';

function openSettings(opener) {
  const cls = classes.getSelectedClass();
  const name = document.getElementById('settingsRosterClass');
  const sep = document.getElementById('settingsRosterSep');
  const words = document.getElementById('settingsRosterWords');
  if (name) name.textContent = cls ? cls.name : '';
  if (sep) sep.classList.toggle('hidden', !cls);
  if (words) words.textContent = cls ? 'students, guardians and supports' : 'Students, guardians and supports';
  alertSound.refreshSoundChrome();
  openModal(SETTINGS_MODAL_ID, opener);
}

/*
  THE STEP BEFORE A DOOR'S OWN ROUTE, and the only thing in the routing WO-1.71 added. A door inside
  Settings closes Settings first and hands the GEAR on as the opener of whatever it opens — the
  Traps line: `openModal(id, opener)` gives focus back to the opener it was given, and a door is a
  button inside a dialog that is now closed, so ✕ on the roster would put focus nowhere a teacher can
  see. closeModal() rather than dismissModal(): Settings has no close guard and the teacher has
  already decided. Anything outside Settings — the + tab, the empty state, a harness `.click()` on a
  hook — comes back unchanged, so every other door onto these dialogs routes exactly as before.
*/
function leaveSettings(door) {
  const hub = door.closest('#' + SETTINGS_MODAL_ID);
  if (!hub) return door;
  closeModal(hub);
  return document.getElementById('settingsBtn') || door;
}

/*
  "‹ SETTINGS" — THE WAY BACK FROM A DIALOG THE HUB OPENED (WO-1.72, the owner's rulings of
  2026-10-10). Three dialogs carry the button, hidden in the markup: the three the hub opens DIRECTLY.
  Message templates is a view, not a dialog, and its way out is the class tabs.

  WHERE THE DIALOG CAME FROM IS A FACT ABOUT THIS OPENING, NOT ABOUT THE DIALOG — the work order's
  Traps line. The + tab and the empty state's "Add your first class" open Classes and terms too, and
  from there the button would be a way back to somewhere the teacher never was. So the fact is
  written at the one point that already knows it — the door's route, where leaveSettings() has just
  answered "was this inside the hub" — and it is forgotten on EVERY close by a hook src/modal.js runs
  from closeModal(), which ✕, Done, Escape, the backdrop and back itself all reach. It is also
  rewritten on every opening through a route, both ways, so a close that somehow went unheard still
  cannot carry a stale button onto the next + tap.

  FIRST LEVEL ONLY, ruled at dispatch: the inner dialogs — Roster → Edit student, Classes and terms →
  Categories — stack OVER their parent rather than replacing it, carry no button, and already return
  to the dialog that opened them. The parent stays open underneath with its button still drawn,
  because nothing closed it; nothing has to outlive an inner dialog's open and close.

  `wayBack` holds the DOOR that was used, per dialog, because going back lands focus on it.
*/
const SETTINGS_BACK_DIALOGS = ['rosterModal', 'classesModal', 'teacherModal'];
const wayBack = new Map();

function showWayBack(overlayId, door) {
  const overlay = document.getElementById(overlayId);
  const button = overlay && overlay.querySelector('[data-settings-back]');
  if (!button) return;
  /* The route may not have opened anything — Your details opens nothing with no year document — and
     a button drawn on a closed dialog would be waiting for the next opening, whoever made it. */
  const drawn = !!door && !overlay.classList.contains('hidden');
  button.classList.toggle('hidden', !drawn);
  if (drawn) wayBack.set(overlayId, door);
  else wayBack.delete(overlayId);
}

SETTINGS_BACK_DIALOGS.forEach((id) => setCloseHook(id, () => showWayBack(id, null)));

/* A door's route: leave the hub if the door was in it, open the dialog, and draw the way back only
   when it was. `open` is the module's own opener, handed the gear or the door exactly as before.
   "In the hub" means the hub was ON SCREEN, not merely that the door lives inside its markup: a
   script's `.click()` on a door of a shut hub — fifteen-odd harness sections open these dialogs that
   way — is not a teacher who was ever in Settings, and gets no way back to it. */
function throughSettings(door, overlayId, open) {
  const hub = door.closest('#' + SETTINGS_MODAL_ID);
  const fromHub = !!hub && !hub.classList.contains('hidden');
  open(leaveSettings(door));
  showWayBack(overlayId, fromHub ? door : null);
}

/*
  Back is a CLOSE AND AN OPEN, never Settings over the dialog — src/modal.js keeps a stack, and a hub
  stacked on the roster would leave the roster open underneath it. dismissModal() rather than
  closeModal(): back is one of the teacher's ways out, like ✕, so it asks the dialog's guard if one is
  ever given (none of the three has one today), and does not reopen the hub if the dialog stayed up.

  FOCUS IS TWO STEPS, in this order. Closing gives focus back to the dialog's opener, the gear. Then
  the hub opens with the GEAR as its opener — so ✕ on the hub still returns focus to the gear, as it
  does from any other opening — and openModal() focuses the hub's first control; only after that does
  focus move to the door that was used, which is where a teacher going back is looking.
*/
function goBackToSettings(button) {
  const overlay = button.closest('.modal-overlay');
  if (!overlay) return;
  const door = wayBack.get(overlay.id);
  dismissModal(overlay);
  if (!overlay.classList.contains('hidden')) return;
  openSettings(document.getElementById('settingsBtn'));
  if (door && door.isConnected) door.focus({ preventScroll: true });
}

/* One click listener for the whole document. Order matters only in that the first hook to
   match wins, and no element carries two of them. */
document.addEventListener('click', (e) => {
  /* The opener is handed to openModal rather than left for it to infer: Safari does not
     focus a button when you tap it, so document.activeElement here is <body>. Without
     this argument the modal has nowhere to give focus back to on the iPad. */
  const open = e.target.closest('[data-modal-open]');
  if (open) {
    const overlayId = open.getAttribute('data-modal-open');
    /* The one overlay with something to read before it is on screen (WO-8.10). It keeps the plain
       hook rather than taking one of its own — the About button opens a panel of prose and nothing
       about that changed — so the exception is stated here, in the one listener, instead of in the
       markup. The read is awaited first for the reason `data-year-picker` exists: a modal that
       opens and then fills in is a modal that flickers. Both arms open it, because a panel that
       failed to say which build this is still has to say everything else. */
    if (overlayId === 'aboutModal') {
      /* The Drive section is painted in the same breath (WO-7.1), and synchronously: it reads a
         module variable rather than Cache Storage, so there is nothing to await, and a token's
         remaining hour is exactly the kind of fact that must not be drawn from a string typed into
         index.html. It is BEFORE the await for the flicker reason above — both halves of this panel
         are true the moment it appears — and outside the .then arms because it cannot fail: the
         module returns early when the section is not on the page or the flag is shut. */
      /* And the transfer's own half beside it (WO-7.2), in the same breath and for the same
         reason. Two calls rather than one because they answer at two speeds: refreshSyncChrome()
         is synchronous and paints the button state off a module variable, so the section is whole
         the moment it appears; primeSyncChrome() reads the sync bookmark out of IndexedDB and
         fills in the one line that needs it. THE SECOND IS NOT AWAITED, deliberately — a modal
         that waits on a database before appearing is a modal that hangs on a slow device, and the
         line it fills is a footnote rather than the panel's subject. It starts blank rather than
         guessing, so nothing false is ever on the glass while it lands.

         All three calls and the build line live in openAbout() since WO-7.5, which a second
         control reaches as well. The About button asks for the Drive section when it is the one
         wearing the sync badge, which only happens at phone width (ruling 2) — asked here, at tap
         time, of what is on the glass. */
      openAbout(open, syncButton.aboutOpensAtDrive());
      return;
    }
    openModal(overlayId, open);
    return;
  }

  /* THE EDITOR'S DONE (WO-3.56) is answered ahead of the generic close below, because it is the one
     gesture on that dialog allowed to refuse a blank name — the owner's ruling 4 — and the close guard
     src/modal.js asks cannot tell which gesture asked it. So Done settles the editor itself, naming
     itself as 'done', and closes with closeModal() on a yes: the guard's question has just been asked
     and answered, which is exactly the case closeModal() stays unguarded for. The button keeps
     data-modal-close so every reader that finds the dialog's ways out by that hook still finds it. */
  if (e.target.closest('[data-assignment-done]')) {
    const result = assignments.settleEditor(editorFollows(), 'done');
    afterEditorSettled(result);
    if (result.close) closeModal('assignmentModal');
    return;
  }

  const close = e.target.closest('[data-modal-close]');
  if (close) {
    const overlay = close.closest('.modal-overlay');
    /* dismissModal(), not closeModal(): the ✕ and Done are the teacher closing, and a dialog with a
       close guard — the assignment editor, since WO-3.50 — is asked first (src/modal.js says why). */
    if (overlay) dismissModal(overlay);
    return;
  }

  /* The front door's way in (WO-8.16). Nothing else on the page is live while it is up — the app
     behind it has not booted — so it is answered first among the page's own hooks. */
  if (e.target.closest('[data-front-door-enter]')) { frontDoor.enter(); return; }

  if (e.target.closest('[data-install-dismiss]')) { dismissInstallBanner(); return; }

  /* The update strip's one control (WO-8.17). This line is the only way a newer build reaches the
     screen — ruling 1 — so it stays a door and nothing else. */
  const updateReload = e.target.closest('[data-update-reload]');
  if (updateReload) { reloadForUpdate(updateReload); return; }

  /* The Clear beside a date field (WO-1.48), high in this listener because it is the one hook that
     appears on five different screens and inside four different dialogs — a route matched further
     down would have to be re-read against every block above it. clearDateField() carries the whole
     of the reasoning; this line is the door. */
  const dateClear = e.target.closest('[data-date-clear]');
  if (dateClear) { clearDateField(dateClear); return; }

  /* Both controls that carry this hook — the header button and the strip's "Turn it off" — flip
     the same switch, because the strip is only on screen while the mode is on and so its tap can
     only ever mean off. High in this listener rather than low: it is the control a teacher reaches
     for with a class already in the room. */
  if (e.target.closest('[data-presentation-toggle]')) { flipPresentationMode(); return; }

  /* Beside it in this listener as well as in the header, and for the same reason: it is a control a
     teacher reaches for with a class already in the room. Nothing is chained onto it — the flip
     changes what the NEXT alert does and touches no screen that is currently drawn, which is the
     opposite of the mode above, where the redraw is the point. */
  if (e.target.closest('[data-sounds-toggle]')) { alertSound.toggleAlertSounds(); return; }

  /* The header's gear (WO-1.71). Its doors are routed further down, each by the hook it carried as
     a header icon, after leaveSettings(). */
  const settingsOpen = e.target.closest('[data-settings-open]');
  if (settingsOpen) { openSettings(settingsOpen); return; }
  /* "‹ Settings" (WO-1.72), on a dialog one of those doors opened: closes it and reopens the hub. */
  const settingsBack = e.target.closest('[data-settings-back]');
  if (settingsBack) { goBackToSettings(settingsBack); return; }

  /* THE TWO DRIVE CONTROLS (WO-7.1), AND THE CHAIN THE COMMENT HERE SAID WO-7.2 WOULD ADD. It read
     "a sign-in changes no screen but that section, because this build moves no data — the day one
     does, it is WO-7.2 that adds the line, exactly as the categories, the bands and the thresholds
     each added theirs." This is that line, and afterDriveAuthChange() above carries the argument
     for why it is here rather than in src/auth.js.

     WITHOUT IT THE PANEL LIES IN BOTH DIRECTIONS. Connecting left "Sync this year now" hidden
     until About was closed and reopened, so the one modal session that turns the feature on was
     the one session that could not use it; disconnecting left that button and the last-synced line
     on the screen underneath the words "Not connected".

     connect() is ASYNC and the repaint belongs on the far end of it: whether the Sync button is
     drawn at all is whether there is a sign-in behind it, and that is not known until Google has
     answered. Both arms take the same chain, because a refusal has to repaint too — a connect that
     failed can leave an earlier session standing, and the panel describes what it finds rather than
     what the tap hoped for. disconnect() is synchronous and has already dropped the session by the
     time it returns, so its repaint is the next statement.

     Neither is awaited from here, exactly as before. */
  if (e.target.closest('[data-drive-connect]')) {
    auth.connect().then(afterDriveAuthChange, afterDriveAuthChange);
    return;
  }
  if (e.target.closest('[data-drive-disconnect]')) {
    auth.disconnect();
    /* The opt-in goes with it (WO-7.5) — Disconnect is the deliberate way to switch sync off, and a
       teacher who has done it must not keep seeing a button about it. It is the ONLY thing that
       clears it: a failed reconnect leaves her opted in, because she is.

       SIGNED OUT AS WELL AS SIGNED IN, SINCE WO-7.11. The same control is drawn on an opted-in
       device with no token — every launch since WO-7.10 — reading "Stop syncing on this device",
       and this is the same branch: disconnect() finds no sign-in and asks Google for nothing, and
       forgetOptIn() tells src/auth.js, which repaints the panel it had just painted with the opt-in
       still set. So the switch-off leaves the glass in this tap, not at the next About-open. */
    syncButton.forgetOptIn();
    afterDriveAuthChange();
    return;
  }
  /* AND THE LINE THE PARAGRAPH ABOVE SAID WO-7.2 WOULD ADD. It is not awaited either, for the
     same reason and one more of its own: a sync moves a document, so the screens behind this
     modal can change under it — and THIS CHAIN IS WHAT REPAINTS THEM (WO-7.7). No screen listens
     to the store's notify(): the header's sync button is its only subscriber, and every screen
     module says why it is not one. This comment said the opposite until 2026-09-26 — that notify()
     was "what every screen in this app already listens to" and a repaint here would race it — and
     that was false the day it was written, which is why a download left the screen showing the
     document it had replaced. afterDownload() above is the repaint, and it does nothing unless
     this sync's own outcome is `downloaded`. */
  if (e.target.closest('[data-drive-sync]')) {
    /* The header button follows a sync from this door too (WO-7.5): `syncing` while it runs, and
       whatever it settled into after. afterSync() is a repaint of that one button and nothing else. */
    const syncing = driveSync.syncNow();
    syncing.then(syncButton.afterSync, syncButton.afterSync);
    syncing.then(afterDownload, () => {});
    syncButton.refreshSyncButton();
    return;
  }

  /* THE HEADER'S SYNC BUTTON (WO-7.5). Its state decides the tap and src/sync-button.js owns that
     table; the one outcome it hands back here is About, because the path that paints About before
     it appears lives in this file. NOTHING IS AWAITED BEFORE THE TAP REACHES GOOGLE: with no
     sign-in — every launch since WO-7.10, which took the launch-time renewal out — tapSyncButton()
     calls src/auth.js's reconnect() in this same stack, which is the only way Safari lets the
     sign-in window open, and starts the sync only once a token is back. And when the tap went to
     Drive, the sync it started is handed back so the screen repaint a download needs hangs off it
     here, as it does off About's Sync above (WO-7.7) — src/sync-button.js repaints its own button
     and nothing else. On the sign-in door that promise resolves to null when the sign-in failed,
     and afterDownload() does nothing with a null. */
  const syncBtn = e.target.closest('[data-sync-button]');
  if (syncBtn) {
    const tap = syncButton.tapSyncButton();
    if (tap.door === 'about') openAbout(syncBtn, true);
    if (tap.syncing) tap.syncing.then(afterDownload, () => {});
    return;
  }

  /* THE FIRST-RUN DRIVE DOOR (WO-7.9), and the dialog's own Sign in button, which carries the same
     hook. NOTHING IS AWAITED BEFORE THE TAP REACHES GOOGLE: tapDriveDoor() calls src/auth.js's
     reconnect() in this stack before it opens the dialog, which is the header sync button's rule
     above for the same reason. A sign-in that succeeds takes About's Connect chain, whole —
     afterDriveAuthChange(true) sets the WO-7.5 opt-in and clears a stale signed-out outcome — and
     only then is the list asked for, so the opt-in is set before anything is read from Drive. */
  const firstRunDrive = e.target.closest('[data-first-run-drive]');
  if (firstRunDrive) {
    const asking = firstRun.tapDriveDoor(firstRunDrive);
    if (asking) {
      asking.then((ok) => {
        afterDriveAuthChange(ok === true);
        return firstRun.afterSignIn(ok === true);
      });
    }
    return;
  }
  const firstRunPick = e.target.closest('[data-first-run-pick]');
  if (firstRunPick) {
    firstRun.pickRow(firstRunPick.getAttribute('data-first-run-pick'), firstRunPick);
    return;
  }
  if (e.target.closest('[data-first-run-cancel]')) { firstRun.cancelPick(); return; }
  if (e.target.closest('[data-first-run-open]')) {
    /* Not awaited, like every other door here; the repaint hangs off the pull's own answer. */
    firstRun.confirmPick().then(afterPull, () => {});
    return;
  }

  const picker = e.target.closest('[data-year-picker]');
  if (picker) { openYearPicker(picker); return; }

  const yearRow = e.target.closest('[data-year-switch]');
  if (yearRow) {
    /* The nag is a fact about the open year (src/backup.js), so a year switch is one of the four
       moments its answer can change. Chained here rather than inside switchYear() because
       backup.js already imports year-picker.js for refreshYearButton, and the reverse import
       would close the loop. Refreshed whether or not the switch took: a refusal leaves the old
       year open, and re-asking about the year that is still open is the right answer anyway. */
    switchYear(yearRow.getAttribute('data-year-switch'))
      .then(afterYearChange, afterYearChange);
    return;
  }

  const backupPanel = e.target.closest('[data-backup-panel]');
  if (backupPanel) { backup.openBackupPanel(backupPanel); return; }

  if (e.target.closest('[data-backup-download]')) { backup.downloadBackup(); return; }
  /* Not awaited, like the one above it: it reports into the panel's own status line and disables
     its own control while it runs, and there is nothing here to chain onto the end of it —
     a backup writes a file and changes no screen but that panel. */
  if (e.target.closest('[data-backup-download-all]')) { backup.downloadAllBackups(); return; }
  if (e.target.closest('[data-backup-cancel]')) { backup.cancelRestore(); return; }
  if (e.target.closest('[data-backup-confirm]')) {
    /* A restore replaces the whole document, so the class bar and the term nav are describing a
       year that no longer exists the moment it lands. Chained here rather than called from inside
       backup.js for the reason the nag is chained onto a year switch above: backup.js would then
       import classes.js, classes.js imports the store, and the reverse import that would follow
       the first time a class needed the backup panel closes a loop this repo has already refused
       once. Refreshed whether or not the restore took — a refusal leaves the old document open,
       and re-describing the document that is still open is the right answer anyway. */
    backup.confirmRestore().then(afterRestore, afterRestore);
    return;
  }

  /* ── classes and terms ── */

  const classManage = e.target.closest('[data-class-manage]');
  if (classManage) { throughSettings(classManage, 'classesModal', classes.openClassManager); return; }

  /* The way back to the class grid. High here, beside the control that leaves it: these two are
     the app's navigation, and everything below them is something you do once you have arrived. */
  if (e.target.closest('[data-view-home]')) { showHome(); return; }

  /*
    "WORK ON THIS CLASS NOW", and since WO-1.13 it is navigation: the preference moves, the main
    area swaps to that class's working surface, and the strip's active mark follows.

    Two controls carry it and they are never on screen at the same time — cards enter, tabs switch
    (src/classes.js's refreshClassBar, and the work order's own decision record). A card is what a
    teacher taps to go INTO a class from the grid; a header tab is what she taps to move from the
    class she is in to the next one, which the cards cannot do because they are not on screen then.
    One hook, one route, one implementation, because it is one act either way.

    Three calls, in this order and for three different reasons. selectClass() writes the preference,
    swaps the view and repaints the strip. resetRegistry() puts the marking screen back to today,
    unpaged and unfiltered, BEFORE it is painted — the class is walking through the door, and
    finding the screen where it was left an hour ago costs the seconds this design is about.
    afterClassChange() then paints: the cards behind, and the registry itself.

    AND WITH THE CALENDAR UP THE SAME TAP MOVES THE LENS RATHER THAN THE SCREEN (WO-6.6, the owner's
    ruling of 2026-08-19). The two calls above still happen and mean what they meant: the preference
    moves, so the class she is IN is the one whose tab she tapped, and the registry is put back to
    today because the class walking through the door is the same act whichever screen is showing —
    the alternative is arriving at Attendance later on a window the last class was paged to.
    src/classes.js's selectClass() is what keeps the calendar on screen, in the one function that
    writes `openClassId`.

    WHAT IS DIFFERENT IS THE THIRD CALL, AND WHY IT IS NOT afterClassChange(). That function repaints
    the calendar when the calendar is up, which is right for a class being archived and one repaint
    short here: the grid also has to stop being about the class she has just left. So the filter is
    moved instead, through the module that owns it, and moving it renders — which is why there is no
    render on this line. The cards behind are refreshed for afterClassChange()'s own reason: they
    follow the open class whether or not anybody is looking at them.

    THE FILTER MOVE BELONGS HERE AND NOWHERE ELSE. src/classes.js may not reach it (importing
    src/calendar-view.js from there closes the loop that module's header names, since it imports
    getActiveClasses from that file), and src/calendar-view.js must not know how a class is opened.
    Three files, three jobs: the preference is src/classes.js's, the filter is
    src/calendar-view.js's, and the order they happen in is this file's, the way every other chain
    here is.

    THE CALENDAR AND THE CONCERN LIST ARE NO LONGER THE ONLY SCREENS A CLASS TAP KEEPS UP (WO-3.45,
    2026-10-04). They are still the only two whose third call moves a FILTER; the assignment list
    and the score grid now stay up as well, and their third call is an arrival rather than a lens —
    the branch for them, below the concern list's, says why it is not modelled on these. Student
    detail and every other screen still fall through to afterClassChange() on Attendance.
  */
  const classTab = e.target.closest('[data-class-tab]');
  if (classTab) {
    classes.selectClass(classTab.getAttribute('data-class-tab'));
    attendance.resetRegistry();
    /* The Record bar is about the class she is IN, so it follows the tab on every branch below —
       including the calendar's and the concern list's, which return before afterClassChange(). */
    termRecordView.refreshTermRecordBar();
    if (views.currentView() === 'calendar') {
      calendarView.setCalendarFilter(classes.getSelectedClassId());
      home.refreshHome();
      return;
    }
    /* AND THE CONCERN LIST IS THE SECOND SCREEN OF THAT KIND (WO-4.2), so it takes the same shape
       one paragraph down rather than a rule of its own: the tap moves the LENS, not the screen.
       src/classes.js's selectClass() keeps this view up for the same reason it keeps the calendar
       up, and the filter is moved through the module that owns it — moving it renders, which is
       why there is no render on this line either. The rule chips are deliberately NOT reset with
       it: "attendance trouble, in whichever class I am looking at" is one question a teacher is
       part-way through asking, and answering the class half should not throw the rule half away. */
    if (views.currentView() === 'signals') {
      signalsView.setSignalsFilter(classes.getSelectedClassId());
      home.refreshHome();
      return;
    }
    /* AND THE ASSIGNMENT LIST AND THE SCORE GRID STAY UP TOO (WO-3.45, the owner's ruling of
       2026-10-04), but they are NOT the calendar's kind and are not written in its shape. Those two
       are screens ABOUT a class with a filter of their own, so the tap moves a lens. These two are
       screens OF the open class and have no lens to move: what they need is the new class drawn, as
       if she had walked onto the screen through its own door. So the tap goes through that door —
       showClassScreen(), the same call the switcher's pill makes and openClassOn() ends with —
       rather than through a painter of its own, which is what makes "whatever a fresh arrival
       resets, the tap resets too" a fact about one function instead of a list kept in step by hand.
       On the score grid that is the search box emptied and the category pill put back to *All*: a
       pill is one class's category id and means nothing in the next, and last class's search would
       narrow this one to nobody. The cards behind are refreshed for afterClassChange()'s own reason,
       which is the line openClassOn() carries before the same call. resetRegistry() above has
       already run, for the reason the comment above this branch gives. */
    if (views.currentView() === 'assignments' || views.currentView() === 'scores') {
      home.refreshHome();
      showClassScreen(views.currentView());
      return;
    }
    afterClassChange();
    return;
  }

  /*
    "SHOW ME ANOTHER SCREEN OF THIS CLASS" (WO-3.3), directly under the control that opens one,
    because these two are the app's navigation and everything below them is something you do once
    you have arrived. The tab row above answers WHICH CLASS; this answers which screen of it.

    One hook for all three segments, and the strip is drawn on every class screen — so the same tap
    means the same thing whichever screen it is made from. A segment for a screen that does not
    exist yet is disabled in the markup src/screen-nav.js builds, so it never reaches this line.
  */
  const classScreen = e.target.closest('[data-class-screen]');
  if (classScreen) { showClassScreen(classScreen.getAttribute('data-class-screen')); return; }

  /* WO-1.22. A copy is a fresh class on the bar and on the home grid, so it redraws the second view
     exactly as the five below do — but it is its own mutator rather than one of the five sharing
     that comment, because it does not move or remove anything already on the bar. */
  const copyBtn = e.target.closest('[data-class-copy]');
  if (copyBtn) { classes.copyClass(copyBtn.getAttribute('data-class-copy')); afterClassChange(); return; }

  const rename = e.target.closest('[data-class-rename]');
  if (rename) { classes.startRename(rename.getAttribute('data-class-rename')); return; }
  if (e.target.closest('[data-class-rename-cancel]')) { classes.cancelRename(); return; }

  /* Each of the five below changes which classes are on the bar, or their order, so each redraws
     the second view as well — see afterClassChange(). Two lines apiece rather than this file's
     usual one, because the pair reads as one thing and a 110-character line hides the second
     half of it. */
  const moveUp = e.target.closest('[data-class-move-up]');
  if (moveUp) {
    classes.moveClassUp(moveUp.getAttribute('data-class-move-up')); afterClassChange(); return;
  }
  const moveDown = e.target.closest('[data-class-move-down]');
  if (moveDown) {
    classes.moveClassDown(moveDown.getAttribute('data-class-move-down')); afterClassChange(); return;
  }

  const archive = e.target.closest('[data-class-archive]');
  if (archive) {
    classes.archiveClass(archive.getAttribute('data-class-archive')); afterClassChange(); return;
  }
  const restore = e.target.closest('[data-class-restore]');
  if (restore) {
    classes.restoreClass(restore.getAttribute('data-class-restore')); afterClassChange(); return;
  }

  const del = e.target.closest('[data-class-delete]');
  if (del) { classes.openDeleteConfirm(del.getAttribute('data-class-delete'), del); return; }
  if (e.target.closest('[data-class-delete-confirm]')) {
    classes.confirmDelete(); afterClassChange(); return;
  }
  if (e.target.closest('[data-class-delete-cancel]')) { classes.cancelDelete(); return; }

  const termManage = e.target.closest('[data-term-manage]');
  if (termManage) {
    /* An empty value means "the class that is open", which is what the header's own button says
       and what the class row's button overrides with an id. */
    classes.openTermEditor(termManage.getAttribute('data-term-manage'), termManage);
    return;
  }
  const termSelect = e.target.closest('[data-term-select]');
  if (termSelect) {
    classes.selectTerm(termSelect.getAttribute('data-term-select'));
    /* AND THE SCREEN THE TERM NAV IS SITTING ON TOP OF (WO-3.3, correction round 1; made a chain at
       WO-2.17). classes.selectTerm() repaints the class bar and nothing in <main>, which was right
       while the term nav sat over one screen that did not care. It left the assignment list showing
       one term's work under another term's heading — that screen is term-filtered top to bottom —
       and it left the registry's totals line reporting the term the teacher had just left, which is
       the same defect one figure at a time and took a phase longer to see. Both belong to the term
       change rather than to this hook, so the order of operations is afterTermChange() above and the
       next class screen adds a line there rather than a branch here. */
    afterTermChange();
    /* AND A TERM TAP IS ONE OF THE THREE WAYS TO LEAVE A QUARTER (WO-3.74): if the quarter just left
       is recorded and no longer matches, its notice opens. Asked here because this tap repaints no
       bar — the bar is about the class's terms, not the one that is open — and src/term-record-view.js
       is where "left" is told from "stayed". */
    termRecordView.checkTermRecordNotice();
    return;
  }
  if (e.target.closest('[data-term-add]')) { classes.addTerm(); return; }
  const termRemove = e.target.closest('[data-term-remove]');
  if (termRemove) { classes.removeTerm(termRemove.getAttribute('data-term-remove')); return; }
  const termPreset = e.target.closest('[data-term-preset]');
  if (termPreset) { classes.applyPreset(termPreset.getAttribute('data-term-preset')); return; }

  /* ── grading categories & weights (WO-3.1) ──
     Directly under terms, because these are the same act: setting a class up. Every one of the six
     below chains afterCategoryChange(), including the two that may write nothing — a repaint of a
     five-row list that did not change costs a paint, and forgetting one on the path that DID write
     costs a teacher a row still reporting the total she has just fixed.

     The editor is opened with an id resolved HERE rather than inside src/categories.js: that module
     is deliberately a leaf (see the import at the top of this file), and "which class" is a
     question this file answers for every other module too. */
  const categoryManage = e.target.closest('[data-category-manage]');
  if (categoryManage) {
    const categoryClassId = categoryManage.getAttribute('data-category-manage')
      || classes.getSelectedClassId();
    categories.openCategoryEditor(categoryClassId, categoryManage);
    /* AND THE CLASS'S MODE OVER IT (WO-3.31), with the term resolved HERE for the reason the class
       is: one of this hook's doors is the class manager, which has no term in view, and the share of
       the points is a fact about one term. getOpenTermId() is the class's own open term — the one
       its score grid shows — whichever door was tapped. */
    gradingMode.paintEditor(categoryClassId, classes.getOpenTermId(categoryClassId));
    return;
  }
  /* The mode control and its confirmation (WO-3.31). The editor's open class and term are the
     module's own — set by paintEditor() above — so a pill carries only the mode it asks for. */
  const gradingModePill = e.target.closest('[data-grading-mode]');
  if (gradingModePill) {
    gradingMode.requestModeChange(gradingModePill.getAttribute('data-grading-mode'), gradingModePill);
    return;
  }
  if (e.target.closest('[data-grading-mode-confirm]')) {
    gradingMode.confirmModeChange(); afterCategoryChange(); return;
  }
  if (e.target.closest('[data-grading-mode-cancel]')) {
    gradingMode.cancelModeChange(); return;
  }
  if (e.target.closest('[data-category-add]')) {
    categories.addCategory(); afterCategoryChange(); return;
  }
  const categoryUp = e.target.closest('[data-category-move-up]');
  if (categoryUp) {
    categories.moveCategoryUp(categoryUp.getAttribute('data-category-move-up'));
    afterCategoryChange(); return;
  }
  const categoryDown = e.target.closest('[data-category-move-down]');
  if (categoryDown) {
    categories.moveCategoryDown(categoryDown.getAttribute('data-category-move-down'));
    afterCategoryChange(); return;
  }
  /* One hook for both halves of the removal, and the branch is in src/categories.js rather than
     here: whether a category holds assignments is a question about the document, and this file
     routes taps. The opener is passed for the case where it opens the confirm — src/modal.js needs
     somewhere to hand focus back to, and Safari does not focus a button when you tap it. */
  const categoryRemove = e.target.closest('[data-category-remove]');
  if (categoryRemove) {
    categories.removeCategory(categoryRemove.getAttribute('data-category-remove'), categoryRemove);
    afterCategoryChange(); return;
  }
  if (e.target.closest('[data-category-remove-confirm]')) {
    categories.confirmRemoveCategory(); afterCategoryChange(); return;
  }
  if (e.target.closest('[data-category-remove-cancel]')) {
    categories.cancelRemoveCategory(); return;
  }

  /* ── letter grades (WO-3.2) ──
     Directly under the categories, because these are the same act: setting the year up. Every hook
     that can change a BAND now chains afterLetterScaleChange(), and that is WO-3.5 paying the debt
     this block's own comment recorded: "the day a screen shows a letter (WO-3.5), it adds its line to
     a chain here, exactly as the categories did." Until then there was nothing behind this panel that
     said anything about the scale — no row badge, no card, no header — and the absence of a chain was
     correct. The score grid prints a band under every percentage, so a teacher who moves the A
     boundary from 90 to 89.5 with the grid behind the panel would otherwise close it onto a column of
     letters computed against the bands she has just replaced.

     The door and the subject row are NOT chained, and that is the same distinction the categories
     block makes: opening the panel and choosing whose scale you are looking at change no band.

     The editor is opened with no class: the door is a document-level control, and a panel that
     remembered the class it was last on would open showing one class's bands to a teacher who asked
     about all of them. Which class the two override hooks act on comes off the button, because the
     subject row is rendered from the document and the id is already on it. */
  const scaleDoor = e.target.closest('[data-letter-scale]');
  if (scaleDoor) { letterScale.openLetterScaleEditor(scaleDoor); return; }
  const scaleSubject = e.target.closest('[data-scale-subject]');
  if (scaleSubject) {
    letterScale.selectScaleSubject(scaleSubject.getAttribute('data-scale-subject'));
    return;
  }
  /* An override arriving or leaving swaps which scale a class is banded by, which is every letter in
     that class changing at once — the loudest of the six. */
  const overrideOn = e.target.closest('[data-scale-override-on]');
  if (overrideOn) {
    letterScale.enableOverride(overrideOn.getAttribute('data-scale-override-on'));
    afterLetterScaleChange(); return;
  }
  const overrideOff = e.target.closest('[data-scale-override-off]');
  if (overrideOff) {
    letterScale.disableOverride(overrideOff.getAttribute('data-scale-override-off'));
    afterLetterScaleChange(); return;
  }
  if (e.target.closest('[data-band-add]')) { letterScale.addBand(); afterLetterScaleChange(); return; }
  const bandUp = e.target.closest('[data-band-move-up]');
  if (bandUp) {
    letterScale.moveBandUp(bandUp.getAttribute('data-band-move-up'));
    afterLetterScaleChange(); return;
  }
  const bandDown = e.target.closest('[data-band-move-down]');
  if (bandDown) {
    letterScale.moveBandDown(bandDown.getAttribute('data-band-move-down'));
    afterLetterScaleChange(); return;
  }
  const bandRemove = e.target.closest('[data-band-remove]');
  if (bandRemove) {
    letterScale.removeBand(bandRemove.getAttribute('data-band-remove'));
    afterLetterScaleChange(); return;
  }

  /* ── signal thresholds (WO-4.1, and the chain since WO-4.2) ──
     Directly under the letter scale, because these are the same act as the two panels above it:
     setting the year up. NEITHER HOOK CHAINED ANYTHING UNTIL WO-4.2 — nothing behind this panel read
     a threshold, because the concern list did not exist — and the comment here promised that "the day
     a screen draws a signal it adds its line to a chain here, exactly as the categories and the bands
     did." That day was WO-4.2 and afterThresholdChange() is the line.

     THE DOOR IS TWO DOORS NOW and both land here: the one in the class manager, where the screen
     underneath is not the list, and the one in the concern list's own panel header, where it is.
     The chain is guarded on the view rather than on which door was used, so neither has to know. */
  const signalDoor = e.target.closest('[data-signal-panel]');
  if (signalDoor) { signalSettings.openSignalSettings(signalDoor); return; }
  if (e.target.closest('[data-signal-reset]')) {
    signalSettings.resetThresholds(); afterThresholdChange(); return;
  }

  /* ── the concern list (WO-4.2) ──
     Under the panel that holds its numbers, which is the order the screen is read in. None of the
     four writes anything: the first three change which rows are on screen — a fact about this
     browser and this minute, stored nowhere — and the fourth navigates.

     THE ROW OPENS THE CARD AND THE CARD OPENS THE STUDENT, in two taps and not one, which is
     plans/gradebook-surfaces.md's test applied twice: the list is the surface she works down, the
     card is the task she finishes, and the grade detail is a different screen she means to go to.
     Where the last one GOES is resolved here rather than in the renderer, like every other
     order-of-operations answer in this app: the row may be about a class that is not the open one,
     so the class is selected first and the detail opened after — and a renderer that knew how to
     open a class would have to import the navigation that imports it. */
  const signalsFilter = e.target.closest('[data-signals-filter]');
  if (signalsFilter) {
    signalsView.setSignalsFilter(signalsFilter.getAttribute('data-signals-filter'));
    return;
  }
  const signalsRule = e.target.closest('[data-signals-rule]');
  if (signalsRule) {
    signalsView.setSignalsRule(signalsRule.getAttribute('data-signals-rule'));
    return;
  }
  const signalRow = e.target.closest('[data-signal-row]');
  if (signalRow) {
    signalsView.openSignalCard(signalRow.getAttribute('data-signal-row'), signalRow);
    return;
  }

  /* ── the cooldown and the quiet middle (WO-4.5) ──
     Three more, and none of them writes anything either. The first two change which rows are on
     screen; the third navigates, and where it GOES is resolved here for the reason the signal
     card's own detail door is: the row may be about a class that is not the open one.

     THE QUIET ROW OPENS THE STUDENT'S RECORD AND NOT THE SIGNAL CARD, which is the one place a row
     on this screen parts company with the two columns above it. The card answers "why is this
     student on the list"; the whole of what is true about a quiet student is that she is on no
     list, and the thing that resolves "I have lost track of her" is her record. */
  const signalsHidden = e.target.closest('[data-signals-hidden]');
  if (signalsHidden) {
    signalsView.toggleSuppressed(signalsHidden.getAttribute('data-signals-hidden'));
    return;
  }
  const signalUndo = e.target.closest('[data-signal-undo]');
  if (signalUndo) {
    signalsView.writeAnyway(signalUndo.getAttribute('data-signal-undo'));
    return;
  }
  const quietRow = e.target.closest('[data-signal-quiet]');
  if (quietRow) {
    const quiet = signalsView.quietRowTarget(quietRow.getAttribute('data-signal-quiet'));
    if (quiet) {
      if (quiet.classId && quiet.classId !== classes.getSelectedClassId()) {
        classes.selectClass(quiet.classId);
      }
      showStudentDetail(quiet.studentId, quietRow);
    }
    return;
  }
  /* THE SEND FLOW, FROM THE CARD (WO-5.3). No class is selected on the way — the draft carries the
     class and the term the row came from, so a teacher drafting about a student in her third period
     while standing on her first does not have the screen behind the modal swapped under her. The
     card is handed over as the opener and STAYS OPEN behind the draft: src/modal.js stacks, Escape
     closes the top one, and closing the draft puts her back on the card she was reading. */
  const cardDraft = e.target.closest('[data-signal-card-draft]');
  if (cardDraft) {
    const target = signalsView.openCardTarget();
    if (target) outreachView.openOutreach(target, cardDraft);
    return;
  }
  if (e.target.closest('[data-signal-card-detail]')) {
    const target = signalsView.signalCardTarget();
    if (target) {
      /* The class first, because the detail screen is a screen OF a class and this list is not.
         selectClass() is a no-op when it names the class already open, which is the common case
         from inside one. */
      if (target.classId && target.classId !== classes.getSelectedClassId()) {
        classes.selectClass(target.classId);
      }
      /* The card is handed over as the opener so the modal's focus return has somewhere to go —
         showStudentDetail() closes the dialog the door was in before the view swaps. */
      showStudentDetail(target.studentId, e.target.closest('[data-signal-card-detail]'));
    }
    return;
  }

  /* ── assignments (WO-3.3, and the chain since WO-3.5) ──
     Under the two setup panels because that is the order a class is built in: what it is graded
     on, what the letters mean, then the work itself. None of the eleven below chains
     afterClassChange() or afterCategoryChange() — nothing here changes which classes exist, their
     order, which one is open, or a category — and src/assignments.js repaints its own screen after
     every write, exactly as src/attendance.js does. The one thing behind this screen that could go
     stale is the class-manager row, and no hook here touches a class.

     THE ONES THAT WRITE NOW CHAIN afterAssignmentChange(), which is the SECOND screen an assignment
     is drawn on: the score grid, where it is a column and a divisor rather than a row. The openers
     and the two cancels deliberately do not — they change what is in a dialog, not what is in the
     year — and neither do the copy dialog's pickers, which move a proposal.

     The opener is passed to all four that open a dialog: src/modal.js needs somewhere to hand
     focus back to, and Safari does not focus a button when you tap it. */
  const assignmentNew = e.target.closest('[data-assignment-new]');
  if (assignmentNew) { assignments.createAssignment(assignmentNew); afterAssignmentChange(); return; }
  if (e.target.closest('[data-assignment-create-cancel]')) {
    assignments.cancelCreatedAssignment(); afterAssignmentChange(); return;
  }
  const assignmentEdit = e.target.closest('[data-assignment-edit]');
  if (assignmentEdit) {
    assignments.openAssignmentEditor(assignmentEdit.getAttribute('data-assignment-edit'),
      assignmentEdit);
    return;
  }
  const assignmentUp = e.target.closest('[data-assignment-move-up]');
  if (assignmentUp) {
    assignments.moveAssignmentUp(assignmentUp.getAttribute('data-assignment-move-up'));
    afterAssignmentChange(); return;
  }
  const assignmentDown = e.target.closest('[data-assignment-move-down]');
  if (assignmentDown) {
    assignments.moveAssignmentDown(assignmentDown.getAttribute('data-assignment-move-down'));
    afterAssignmentChange(); return;
  }
  /* THE LIST'S SORT (WO-3.55). Neither chains afterAssignmentChange(): a sort is a view of the list
     and writes nothing, so the score grid — which reads its columns from the document's order — has
     nothing to redraw, and chaining it would be the first step towards a sort that does. */
  const assignmentSort = e.target.closest('[data-assignment-sort]');
  if (assignmentSort) {
    assignments.sortAssignmentsBy(assignmentSort.getAttribute('data-assignment-sort')); return;
  }
  if (e.target.closest('[data-assignment-sort-reset]')) { assignments.showTeacherOrder(); return; }
  const assignmentCopy = e.target.closest('[data-assignment-duplicate]');
  if (assignmentCopy) {
    assignments.openCopyEditor(assignmentCopy.getAttribute('data-assignment-duplicate'),
      assignmentCopy);
    return;
  }
  if (e.target.closest('[data-assignment-copy-door]')) {
    afterEditorSettled(assignments.openCopyFromCreate(editorFollows())); return;
  }
  /* THE SCORED-MOVE CONFIRM (WO-3.50), over the editor: move it, or keep it where it is. Its ✕ and
     Escape are data-modal-close and src/modal.js, and take the teacher back to the editor. */
  if (e.target.closest('[data-assignment-move-confirm]')) {
    afterEditorSettled(assignments.confirmEditorMove()); return;
  }
  /* Keep writes nothing about the move; since WO-3.56 it can still name a blank assignment (ruling 5),
     so it chains the same repaint Move does. */
  if (e.target.closest('[data-assignment-move-keep]')) {
    afterEditorSettled(assignments.keepEditorTerm()); return;
  }
  /* THE EDITOR'S HOLD BOX (WO-3.46). The tap opens the hold confirm over the editor at once — never
     at the close, where WO-3.50's scored-move confirm lives — except on a column this create flow has
     only just written, which nothing can move and which is written on the tap (src/assignments.js
     says why). Only that write chains a repaint; the confirm's own buttons chain theirs below. */
  const holdTick = e.target.closest('[data-assignment-hold]');
  if (holdTick) {
    if (assignments.tapEditorHold(holdTick).wrote) afterHoldWrote('');
    return;
  }
  const copyClass = e.target.closest('[data-assignment-copy-class]');
  if (copyClass) {
    assignments.setCopyClass(copyClass.getAttribute('data-assignment-copy-class')); return;
  }
  /* The copy lands in whichever class the dialog names, which may be the one on screen — so the
     grid behind it gains a column for it, and this is the one hook in the block whose write may
     also land somewhere the teacher is not looking. The chain asks which view is up rather than
     which class was chosen, which answers both cases with one line. */
  if (e.target.closest('[data-assignment-copy-confirm]')) {
    assignments.confirmCopy(editorFollows()); afterAssignmentChange(); return;
  }
  if (e.target.closest('[data-assignment-copy-cancel]')) { assignments.cancelCopy(); return; }
  /* One hook and two doors — the row's own Delete and the Delete… inside the editor, which carries
     no value and means "the one this editor is open for". Two controls, one route, the same shape
     `data-view-home` and `data-term-manage` both take. */
  const assignmentDelete = e.target.closest('[data-assignment-delete]');
  if (assignmentDelete) {
    assignments.openAssignmentDelete(assignmentDelete.getAttribute('data-assignment-delete'),
      assignmentDelete);
    return;
  }
  if (e.target.closest('[data-assignment-delete-confirm]')) {
    assignments.confirmAssignmentDelete(); afterAssignmentChange(); return;
  }
  if (e.target.closest('[data-assignment-delete-cancel]')) {
    assignments.cancelAssignmentDelete(); return;
  }

  /* ── the accommodation prompt in that editor (WO-3.8) ──
     Straight to the module that owns the prompt, the same way `data-past-due-review` goes straight
     to src/past-due.js: it holds what it painted, so the tap needs nothing from this file and this
     file learns nothing about a student's `supports` block by routing it. NOTHING IS CHAINED — no
     screen behind this dialog carries accommodation data, and putting one there is the change that
     would owe this line a chain (src/home.js's header records the same condition for the cards). */
  if (e.target.closest('[data-accommodation-names]')) {
    accommodationPrompt.toggleAccommodationNames(); return;
  }

  /* ── the score grid (WO-3.5) ──
     Two hooks, and neither of them chains anything: src/scores.js repaints its own screen after every
     write, exactly as src/attendance.js and src/assignments.js do, and nothing behind this screen goes
     stale for a score — the class-manager row prints a weights total, the cards print today's
     attendance, and no card or row prints a grade.

     The flag bar is a TOUCH path for keys that cannot be typed: a score cell asks iPadOS for a decimal
     keypad and a decimal keypad has no letters on it, so L, M and X are unreachable on the device this
     screen is measured on. The value on the button is the flag; src/scores.js refuses anything else. */
  const scoreFlag = e.target.closest('[data-score-flag]');
  if (scoreFlag) { scores.flagFocusedCell(scoreFlag.getAttribute('data-score-flag')); return; }
  /* WO-3.32's note panel: the button in the flag bar that opens it on the cell the teacher is in,
     and the panel's two buttons. They chain nothing for the flag bar's reason — src/scores.js repaints
     the one cell's mark itself, and no grade on any screen reads a note. */
  if (e.target.closest('[data-score-note-open]')) { scores.openScoreNote(); return; }
  if (e.target.closest('[data-score-note-done]')) { scores.closeScoreNote(); return; }
  if (e.target.closest('[data-score-note-remove]')) { scores.removeScoreNote(); return; }
  /* WO-3.60's sort toggle — a view of the rows, writing nothing and chaining nothing. The hook holds
     the order a tap changes to, as `data-attendance-sort` does. */
  const scoreSort = e.target.closest('[data-scores-sort]');
  if (scoreSort) { scores.setScoreSort(scoreSort.getAttribute('data-scores-sort')); return; }
  /* The ✕ in the score grid's search box (WO-2.58). Writes nothing and chains nothing, like the box
     it empties; `true` is the blur, which is the ✕'s and not Escape's — src/scores.js says why. */
  if (e.target.closest('[data-scores-search-clear]')) { scores.clearScoreSearch(true); return; }
  /* WO-3.46's Hold / Commit on a column head, and the confirm both it and the editor's box open. The
     control opens the confirm and writes nothing; Hold it / Commit it writes, and is the one hook in
     this block that chains a repaint, because a column that stops counting moves every grade beside
     it. The other button writes nothing and chains nothing — its ✕, Escape and backdrop are
     src/modal.js's and the same. */
  const scoreHold = e.target.closest('[data-score-hold]');
  if (scoreHold) { heldColumn.openHoldConfirm(scoreHold.getAttribute('data-score-hold'), scoreHold); return; }
  if (e.target.closest('[data-hold-confirm]')) {
    const held = heldColumn.confirmHold();
    if (held.wrote) afterHoldWrote(held.assignmentId);
    return;
  }
  if (e.target.closest('[data-hold-cancel]')) { heldColumn.cancelHold(); return; }
  /* WO-3.73's Record bar and the dialog its button opens. Opening and declining write nothing and
     chain nothing — the ✕, Escape and the backdrop are src/modal.js's and the same. Record writes one
     entry, and the bar is the one thing on screen that reads it, so the bar is what is repainted: no
     screen shows a recording, and none listens to notify(). */
  const termRecordOpen = e.target.closest('[data-term-record-open]');
  if (termRecordOpen) {
    termRecordView.openTermRecordDialog(termRecordOpen.getAttribute('data-term-record-class'),
      termRecordOpen.getAttribute('data-term-record-open'), termRecordOpen);
    return;
  }
  if (e.target.closest('[data-term-record-confirm]')) {
    if (termRecordView.confirmTermRecord()) termRecordView.refreshTermRecordBar();
    return;
  }
  if (e.target.closest('[data-term-record-cancel]')) { termRecordView.cancelTermRecord(); return; }
  /* WO-3.74's All classes bar: one button per class, landing on that class's quarter with the dialog
     open. A navigation, so it is openRecordFromHome() above rather than a line here. */
  const termRecordHome = e.target.closest('[data-term-record-home]');
  if (termRecordHome) { openRecordFromHome(termRecordHome); return; }
  /* WO-3.28's category pills — a lens on which COLUMNS are drawn, writing nothing, remembered
     nowhere and chaining nothing, for the reasons the two hooks above chain nothing. */
  const scoreCategory = e.target.closest('[data-scores-category]');
  if (scoreCategory) {
    scores.setScoreCategory(scoreCategory.getAttribute('data-scores-category'));
    return;
  }

  /* ── the past-due prompt (WO-3.6) ──
     Three hooks, and the chain is the whole difference between them. Review and "Not now" write no
     cell and move no grade, so they repaint nothing but the banner and src/past-due.js does that
     itself. ACCEPT writes a flag onto however many cells the review listed, which is a score change
     like any other — so the screen under it is redrawn here, through the same paintClassScreen()
     every other navigation in this file goes through. It is redrawn from THIS side rather than from
     that module for the reason afterCategoryChange() gives one function up: src/past-due.js would
     have to import both screens to know which one it is standing on, and the import already runs
     the other way.

     The redraw is conditional on something having been written, which is not an optimisation: a
     tap that wrote nothing — every cell having taken a score while the banner was up — must not
     rebuild a grid the teacher is typing in.

     WHAT WO-3.19 ADDS TO THAT TRADE, said here because this is where a reader would look for it:
     the score grid's overdue column heads are drawn from the same set as the banner, so "Not now"
     takes their amber off too — but not until the next render, because src/past-due.js paints its
     own banner and cannot touch a grid it does not import. An amber date over a banner that has just
     gone is a colour one render stale, and rebuilding the grid under a teacher who may have a digit
     half-typed is the cost this paragraph already refuses to pay for something that wrote nothing.
     Accept is the other way round and redraws, which is what makes a column stop being amber the
     moment its blanks are marked. */
  if (e.target.closest('[data-past-due-review]')) { pastDue.togglePastDueReview(); return; }
  if (e.target.closest('[data-past-due-accept]')) {
    if (pastDue.acceptPastDue()) paintClassScreen(views.currentView());
    return;
  }
  if (e.target.closest('[data-past-due-dismiss]')) { pastDue.dismissPastDue(); return; }

  /* ── the class's grade sheet (WO-3.9) ──
     Three hooks, and none of them writes a document or changes a screen: one opens a dialog built
     from the open document, one asks the browser to print and one hands the browser a file. Nothing
     chains a repaint, for the reason the two above do not — nothing behind this dialog goes stale
     for a printout. They reach a different module for the reason src/attendance-report.js states
     over the identical three: it is a read-only surface built out of the same document, and the
     only thing in this app that hands a file to the browser is src/backup.js's helper, which that
     module borrows rather than copies. */
  const gradeSheet = e.target.closest('[data-grades-record]');
  if (gradeSheet) { gradesReport.openGrades(gradeSheet); return; }
  if (e.target.closest('[data-grades-record-print]')) { gradesReport.printGrades(); return; }
  if (e.target.closest('[data-grades-record-csv]')) { gradesReport.downloadGradesCsv(); return; }

  /* ── one student's grade detail (WO-3.7) ──
     Three hooks. The first is NAVIGATION and belongs beside the two above it in spirit — it is how
     this screen is entered, and it is deliberately not a segment on the switcher — but it sits here
     rather than up there because the two controls that carry it are on the screens below: the
     student's own name in the score grid, and the door inside their attendance history dialog. One
     hook, one route, whichever door it came through, exactly as `data-view-home` and
     `data-class-tab` each have several.

     The element is passed as well as the id, and it is not an opener in src/modal.js's sense —
     nothing here opens a dialog. It is how showStudentDetail() finds out whether the tap came from
     INSIDE one, because a door in a dialog has to close it on the way through and a name on a grid
     has nothing to close.

     The other two write no document and change no screen: one hands the browser a file and one asks
     the browser to print. Neither chains a repaint, for the reason the score grid's two do not —
     nothing behind this screen goes stale for a printout. */
  const studentDetail = e.target.closest('[data-student-detail]');
  if (studentDetail) {
    showStudentDetail(studentDetail.getAttribute('data-student-detail'), studentDetail);
    return;
  }
  /* `-sheet-` in the hook and not in the gate, and the two must never converge again: the attribute
     src/print-gate.js writes is `data-detail-print`, on <body>, and `closest()` walks to <body>.
     While this button carried that same string, a gate left on by a print the browser refused and
     the teacher then dismissed matched every click on screen — see the census at the head of this
     file and the markup comment in index.html. */
  if (e.target.closest('[data-detail-sheet-print]')) { detail.printDetail(); return; }
  if (e.target.closest('[data-detail-csv]')) { detail.downloadDetailCsv(); return; }
  /* THE SEND FLOW, FROM THE STUDENT RECORD (WO-5.3) — the second of its two doors. The signals it
     speaks from are collected HERE, once, at the tap: the card hands over the hits its row is drawn
     from and this screen has no row, so the engine is run for the open class and filtered to the
     student on screen. Nothing re-runs it behind the draft — src/merge-fields.js's contextOf() says
     why in as many words, and src/outreach-view.js inherits that rather than re-deciding it. */
  const detailDraft = e.target.closest('[data-outreach-draft]');
  if (detailDraft) {
    const studentId = detail.openDetailStudentId();
    const cls = classes.getSelectedClass();
    const termId = (classes.getSelectedTerm() || {}).id || '';
    if (studentId && cls) {
      const hits = signals.evaluate(store.getDoc(), cls, termId)
        .filter((hit) => hit.studentId === studentId);
      outreachView.openOutreach({ studentId: studentId, classId: cls.id, termId: termId,
        hits: hits }, detailDraft);
    }
    return;
  }

  /* ── days off & planned drops (WO-2.3) ──
     Above the attendance block because the panel is opened from a control ON the registry as well
     as from the calendar (from the home screen, until WO-6.6 moved that button onto the screen it
     authors for), and the two hooks must not be able to shadow each other. Nothing here
     writes an attendance record — that is the work order's fifth acceptance line, and the way it is
     kept true is that none of these six calls reaches a function in src/attendance.js that writes.

     The panel and the confirm are the only two paths that repaint, and both chain
     afterCalendarChange(): an event changes what a whole week of columns says, so it is the
     registry in full and the cards behind it, not one column. */
  const dayOffPanel = e.target.closest('[data-dayoff-panel]');
  if (dayOffPanel) { daysOff.openDaysOff(dayOffPanel); return; }
  const dayOffKind = e.target.closest('[data-dayoff-kind]');
  if (dayOffKind) { daysOff.setKind(dayOffKind.getAttribute('data-dayoff-kind')); return; }
  const dayOffClass = e.target.closest('[data-dayoff-class]');
  if (dayOffClass) { daysOff.toggleClass(dayOffClass.getAttribute('data-dayoff-class')); return; }
  if (e.target.closest('[data-dayoff-confirm]')) {
    daysOff.confirmCreate(); afterCalendarChange(); return;
  }
  if (e.target.closest('[data-dayoff-cancel]')) { daysOff.cancelCreate(); return; }
  const dayOffRemove = e.target.closest('[data-dayoff-remove]');
  if (dayOffRemove) {
    daysOff.removeDayOff(dayOffRemove.getAttribute('data-dayoff-remove'));
    afterCalendarChange(); return;
  }

  /* ── calendar events (WO-6.1) ──
     Directly under the days-off block because they are two doors onto one array and a reader
     looking for one will be looking for the other.

     THE TWO THAT WRITE NOW CHAIN afterCalendarChange(), AND THIS IS THE NOTE THAT PREDICTED IT
     BEING COLLECTED ON. It used to read: "NONE OF THESE CHAINS afterCalendarChange() … that chain
     redraws the home cards and the registry, both of which read `no-school` and `dropped` and
     nothing else. A conference changes nothing on either screen … and the day WO-6.3's grid or
     WO-6.4's glance page reads these kinds, its repaint joins the chain and these lines gain it."
     That day is WO-6.3. The month grid draws all eight kinds, its empty state opens this very panel
     over itself, and an event deleted behind a dialog would otherwise sit on the grid until the
     teacher navigated away and back. The other four hooks below still chain nothing, and for the
     unchanged reason: they move a pill, load a row into the form, or abandon an edit, and none of
     them touches `doc.events`. */
  const eventsPanel = e.target.closest('[data-events-panel]');
  if (eventsPanel) { events.openEvents(eventsPanel); return; }
  const eventKind = e.target.closest('[data-event-kind]');
  if (eventKind) { events.setKind(eventKind.getAttribute('data-event-kind')); return; }
  const eventClass = e.target.closest('[data-event-class]');
  if (eventClass) { events.toggleClass(eventClass.getAttribute('data-event-class')); return; }
  const eventEdit = e.target.closest('[data-event-edit]');
  if (eventEdit) { events.editEvent(eventEdit.getAttribute('data-event-edit')); return; }
  if (e.target.closest('[data-event-cancel-edit]')) { events.cancelEdit(); return; }
  const eventRemoveSeries = e.target.closest('[data-event-remove-series]');
  if (eventRemoveSeries) {
    events.removeSeries(eventRemoveSeries.getAttribute('data-event-remove-series'));
    afterCalendarChange();
    return;
  }
  const eventRemove = e.target.closest('[data-event-remove]');
  if (eventRemove) {
    events.removeEvent(eventRemove.getAttribute('data-event-remove'));
    afterCalendarChange();
    return;
  }

  /*
    ── the calendar grid (WO-6.3) ──

    The sixth view, and the only block in this listener whose last hook resolves to five different
    destinations. That branching is HERE rather than in src/calendar-view.js on purpose: what a tap
    on a chip means is "select this class, swap the view, open that panel", which is an order of
    operations, and this file is where every other one in this app is stated. A renderer that knew
    how to open a class would have to import the navigation that imports it.
  */
  const calendarOpen = e.target.closest('[data-calendar-open]');
  if (calendarOpen) {
    /* The second attribute is the review count's alone (WO-6.9) and reads null off every other door,
       which resetCalendar() takes as no edge. */
    showCalendar(calendarOpen.getAttribute('data-calendar-open'),
      calendarOpen.getAttribute('data-calendar-through'));
    return;
  }
  /* ── the glance page's door onto one assignment's column (WO-6.8) ──
     The third door out of the home view into a screen, and the first into one class's screen rather
     than a screen about every class: a row under *Waiting to be graded*. openClassOn() is the
     calendar chip's own route into a class — select it, reset the register, redraw the cards, show
     the screen — and the column is then the score grid's to find, by the id it already writes on
     every head. */
  const scoresOpen = e.target.closest('[data-scores-open]');
  if (scoresOpen) { openScoreColumn(scoresOpen); return; }
  /* ── the glance page's door onto the concern list (WO-6.7) ──
     Beside the calendar's door because it is the same shape one screen over: a button on the home
     view that puts a screen ABOUT every class in <main>, with every class showing. The value names
     where on that screen to land — `quiet` is the quiet-middle panel — and since WO-6.4 panel 4
     writes four more, each with the column it came from and, for two of them, the row: see
     showSignals(). The two companions are read off the same element rather than found by a second
     closest(), because they only mean something beside this one. */
  const signalsOpen = e.target.closest('[data-signals-open]');
  if (signalsOpen) {
    showSignals(signalsOpen.getAttribute('data-signals-open'),
      signalsOpen.getAttribute('data-signals-column'), signalsOpen.getAttribute('data-signals-key'));
    return;
  }
  const calendarScale = e.target.closest('[data-calendar-scale]');
  if (calendarScale) {
    calendarView.setCalendarScale(calendarScale.getAttribute('data-calendar-scale'));
    return;
  }
  const calendarPage = e.target.closest('[data-calendar-page]');
  if (calendarPage) {
    calendarView.pageCalendar(calendarPage.getAttribute('data-calendar-page'));
    return;
  }
  const calendarFilter = e.target.closest('[data-calendar-filter]');
  if (calendarFilter) {
    calendarView.setCalendarFilter(calendarFilter.getAttribute('data-calendar-filter'));
    return;
  }
  if (e.target.closest('[data-calendar-month-print]')) { calendarView.printCalendar(); return; }
  const calendarItem = e.target.closest('[data-calendar-item]');
  if (calendarItem) { openCalendarItem(calendarItem); return; }

  /* ── attendance ──
     High in this listener, above the roster and the teacher's details: these are the taps a
     teacher makes with a class walking through the door, and the five below her are taps she makes
     sitting down. Nothing here is awaited and nothing here confirms — src/attendance.js writes on
     the tap, src/store.js debounces the write, and the chip in the corner says so. */

  /* There is no [data-attendance-open] hook any more, and its absence is the deliverable rather
     than an omission. It meant "make this class the open one, then open the registry for it", which
     is what [data-class-tab] above means now that the registry is where a class opens TO — two
     hooks for one act, on two controls sitting on one card. WO-1.13 retired the second; src/home.js
     carries the reasoning, and the focus-return dance that used to live here went with the dialog
     that needed somewhere to hand focus back to. */

  /* A cell. The date comes off the element rather than out of a module variable, because a grid
     has six of them on screen at once and "which day did that tap land on" must not be a question
     two files can answer differently. src/attendance.js refuses a date it should not write. */
  const cell = e.target.closest('[data-attendance-cell]');
  if (cell) {
    const marked = cell.getAttribute('data-attendance-cell');
    attendance.cycleMark(marked, cell.getAttribute('data-attendance-date'));
    afterAttendanceChange();
    /* WO-4.4, and it runs AFTER the clear inside the line above rather than instead of it. */
    afterMark(marked);
    return;
  }

  /* Four class-level taps, each one line, each carrying the day it acts on and each redrawing the
     card behind the dialog. Two of them are the one-tap drop and its one-tap undo — offered both
     in the column head and in the action row above the grid, one hook, one writer; the other two
     are the pair that makes "taken with everyone present" a thing a teacher can say. */
  const take = e.target.closest('[data-attendance-take]');
  if (take) {
    attendance.takeClass(take.getAttribute('data-attendance-take'));
    afterAttendanceChange(); return;
  }
  const untake = e.target.closest('[data-attendance-untake]');
  if (untake) {
    attendance.untakeClass(untake.getAttribute('data-attendance-untake'));
    afterAttendanceChange(); return;
  }
  /* The two un-confirms (WO-2.10), and they are two rather than one because they act on different
     things: the class reset puts every student back to a question mark, and the row's own puts one
     back. Both change what the card behind says — a class whose students are all unconfirmed is a
     class with an absence for every one of them — so both chain the redraw. */
  const unconfirmAll = e.target.closest('[data-attendance-unconfirm-all]');
  if (unconfirmAll) {
    attendance.unconfirmAll(unconfirmAll.getAttribute('data-attendance-unconfirm-all'));
    afterAttendanceChange(); return;
  }
  const unconfirm = e.target.closest('[data-attendance-unconfirm]');
  if (unconfirm) {
    attendance.unconfirmStudent(unconfirm.getAttribute('data-attendance-unconfirm'));
    afterAttendanceChange(); return;
  }
  const drop = e.target.closest('[data-attendance-drop]');
  if (drop) {
    attendance.dropClass(drop.getAttribute('data-attendance-drop'));
    afterAttendanceChange(); return;
  }
  const undrop = e.target.closest('[data-attendance-undrop]');
  if (undrop) {
    attendance.undropClass(undrop.getAttribute('data-attendance-undrop'));
    afterAttendanceChange(); return;
  }

  /* And nine taps that move the view without writing anything, so none of them touches the home
     screen: unlocking a past column, closing it again, paging the window, filtering, sorting, and
     WO-2.6's four — a student's name, the 🖨 Record door, and the print and CSV controls inside the
     dialog it opens. (Ten until WO-2.53: the first of them opened the row's own detail panel, and
     that panel is gone. The row's › carries `data-student-detail`, which is routed a hundred lines
     above with the score grid's names — one hook, one route, and no line was added here for it.)
     Those last four reach a different module for a reason src/attendance-report.js states at
     length: the history dialog is the one surface of that module that writes, and it does it
     through the two hooks above rather than through anything of its own. */
  /* NO `const detail` IN THIS LISTENER, EVER, AND THE SCAR IS WORTH THE FIVE LINES. `detail` is the
     module binding this file imports src/detail.js under (WO-3.7), and a `const` of that name
     ANYWHERE in this arrow body puts the whole body inside its temporal dead zone — so the two hooks
     100 lines above, which run long before control reaches here, threw `Cannot access 'detail'
     before initialization` and the Print button silently did nothing. The local that had to be
     renamed for it was `attDetail`, on the hook that opened the row's detail panel; WO-2.53 deleted
     that branch, and `attFilter` and `attSort` below are the same shortening kept for the same
     reason. Every closest() local in this listener was checked against the import list. */
  const history = e.target.closest('[data-attendance-history]');
  if (history) {
    attendanceReport.openHistory(history.getAttribute('data-attendance-history'), history);
    return;
  }
  const record = e.target.closest('[data-attendance-record]');
  if (record) { attendanceReport.openRecord(record); return; }
  const recPart = e.target.closest('[data-attendance-record-part]');
  if (recPart) {
    attendanceReport.showRecordPart(recPart.getAttribute('data-attendance-record-part')); return;
  }
  if (e.target.closest('[data-attendance-record-print]')) {
    attendanceReport.printRecord(); return;
  }
  if (e.target.closest('[data-attendance-record-csv]')) {
    attendanceReport.downloadRecordCsv(); return;
  }
  const editDay = e.target.closest('[data-attendance-edit]');
  if (editDay) { attendance.editDay(editDay.getAttribute('data-attendance-edit')); return; }
  if (e.target.closest('[data-attendance-lock]')) { attendance.lockDay(); return; }
  const page = e.target.closest('[data-attendance-page]');
  if (page) { attendance.pageDays(page.getAttribute('data-attendance-page')); return; }
  const attFilter = e.target.closest('[data-attendance-filter]');
  if (attFilter) { attendance.setFilter(attFilter.getAttribute('data-attendance-filter')); return; }
  const attSort = e.target.closest('[data-attendance-sort]');
  if (attSort) { attendance.setSort(attSort.getAttribute('data-attendance-sort')); return; }
  /* The ✕ in the registry's search box (WO-2.58): empties it, shows every row, and blurs the field so
     the iPad keyboard goes away. Writes nothing and chains nothing, like the box itself. */
  if (e.target.closest('[data-attendance-search-clear]')) { attendance.clearSearch(true); return; }

  /* ── hall passes (WO-2.8, WO-2.11) ──
     Three taps, and NONE OF THEM CHAINS afterAttendanceChange(). That omission is the acceptance
     line: a pass creates no attendance record and moves no mark, so there is nothing behind this
     screen for it to redraw. A student at the bathroom was present. The one path where a pass and a
     mark move together is a `D`, and that goes through the cell hook above, which already redraws
     the card.

     Return is reached from two places — the row's own button and the banner card's — and they are
     one hook rather than two because they are one act. Cancel is reached from the card only: the
     160px Passes column has three targets in it already, and a fourth beside Return is how a thumb
     aiming at Return destroys a real trip's minutes (WO-2.11). */
  const passIssue = e.target.closest('[data-pass-issue]');
  if (passIssue) {
    attendance.issuePass(passIssue.getAttribute('data-pass-issue'),
      passIssue.getAttribute('data-pass-type'));
    return;
  }
  const passReturn = e.target.closest('[data-pass-return]');
  if (passReturn) { attendance.returnPass(passReturn.getAttribute('data-pass-return')); return; }
  const passCancel = e.target.closest('[data-pass-cancel]');
  if (passCancel) { attendance.cancelPass(passCancel.getAttribute('data-pass-cancel')); return; }

  /* ── and the log those three write, read back (WO-2.9) ──
     Three taps onto one dialog: the 🚪 door in the registry's toolbar, a student's name inside it,
     and the way back out to the whole class. They reach a different module for the reason WO-2.6's
     four do — a read-only surface built out of a log this file's other hooks write — and none of
     them chains anything, because opening a dialog over the registry changes nothing behind it.

     STILL THREE AFTER WO-2.26. That work order's first cut drew a fourth button carrying the same
     attribute on the student attendance report; the re-cut deleted it, because one student's trips
     are now a card on the Student Report screen rather than a room reached through two doors. What
     joins those surfaces is an import and not a hook, so this list did not move. */
  const passHistoryDoor = e.target.closest('[data-pass-history]');
  if (passHistoryDoor) { passHistory.openPassHistory(passHistoryDoor); return; }
  const passHistoryStudent = e.target.closest('[data-pass-history-student]');
  if (passHistoryStudent) {
    passHistory.openStudentPasses(passHistoryStudent.getAttribute('data-pass-history-student'),
      passHistoryStudent);
    return;
  }
  const passHistoryAll = e.target.closest('[data-pass-history-all]');
  if (passHistoryAll) { passHistory.openPassHistory(passHistoryAll); return; }

  /* ── roster, contacts, and the teacher's own details ── */

  const rosterManage = e.target.closest('[data-roster-manage]');
  if (rosterManage) { throughSettings(rosterManage, 'rosterModal', roster.openRoster); return; }

  const paste = e.target.closest('[data-roster-paste]');
  if (paste) { roster.openPaste(paste); return; }
  /* The second door on the roster panel, and the one place this file routes to src/roster-import.js
     — the module never reaches back into src/roster.js's dialogs and nothing reaches into its. */
  const contactImport = e.target.closest('[data-roster-import]');
  if (contactImport) { rosterImport.openImport(contactImport); return; }
  if (e.target.closest('[data-roster-import-commit]')) { rosterImport.commitImport(); return; }
  const importInclude = e.target.closest('[data-import-include]');
  if (importInclude) {
    rosterImport.toggleImportRow(importInclude.getAttribute('data-import-include'));
    return;
  }
  if (e.target.closest('[data-roster-preview]')) { roster.previewPaste(); return; }
  if (e.target.closest('[data-roster-paste-back]')) { roster.backToPasteEdit(); return; }
  if (e.target.closest('[data-roster-commit]')) { roster.commitPaste(); return; }
  if (e.target.closest('[data-paste-swap-all]')) { roster.swapAllPasteRows(); return; }

  const pasteInclude = e.target.closest('[data-paste-include]');
  if (pasteInclude) { roster.togglePasteRow(pasteInclude.getAttribute('data-paste-include')); return; }
  const pasteSwap = e.target.closest('[data-paste-swap]');
  if (pasteSwap) { roster.swapPasteRow(pasteSwap.getAttribute('data-paste-swap')); return; }

  const studentEdit = e.target.closest('[data-student-edit]');
  if (studentEdit) {
    roster.openStudentEditor(studentEdit.getAttribute('data-student-edit'), studentEdit);
    return;
  }
  const studentRemove = e.target.closest('[data-student-remove]');
  if (studentRemove) { roster.removeFromClass(studentRemove.getAttribute('data-student-remove')); return; }
  const studentAdd = e.target.closest('[data-student-add-to-class]');
  if (studentAdd) { roster.addToOpenClass(studentAdd.getAttribute('data-student-add-to-class')); return; }

  const studentDelete = e.target.closest('[data-student-delete]');
  if (studentDelete) {
    roster.openStudentDeleteConfirm(studentDelete.getAttribute('data-student-delete'), studentDelete);
    return;
  }
  if (e.target.closest('[data-student-delete-confirm]')) { roster.confirmStudentDelete(); return; }
  if (e.target.closest('[data-student-delete-cancel]')) { roster.cancelStudentDelete(); return; }

  const studentClass = e.target.closest('[data-student-class]');
  if (studentClass) { roster.toggleStudentClass(studentClass.getAttribute('data-student-class')); return; }

  if (e.target.closest('[data-guardian-add]')) { roster.addGuardian(); return; }
  const guardianRemove = e.target.closest('[data-guardian-remove]');
  if (guardianRemove) { roster.removeGuardian(guardianRemove.getAttribute('data-guardian-remove')); return; }
  const guardianPreferred = e.target.closest('[data-guardian-preferred]');
  if (guardianPreferred) {
    roster.setPreferredGuardian(guardianPreferred.getAttribute('data-guardian-preferred'));
    return;
  }

  /* ── support details ──
     The dot opens the editor the same way [data-student-edit] does and passes one extra argument:
     the tap on the dot is the deliberate one docs/data-model.md § Accommodations rule 1 asks for,
     so the panel inside arrives open. Every other route into that editor leaves it shut. */
  /* ── the log (WO-4.4) ── */
  const logOpen = e.target.closest('[data-log-open]');
  if (logOpen) { logSheet.openLogSheet(logOpen.getAttribute('data-log-open'), logOpen); return; }
  const logKind = e.target.closest('[data-log-kind]');
  if (logKind) { logSheet.setLogKind(logKind.getAttribute('data-log-kind')); return; }
  /* THE ATTRIBUTE'S VALUE IS THE SUBJECT ITSELF and is handed straight to the writer — see the
     inventory above, and src/log.js's QUICK_ENTRIES for why it is never a code. */
  const logQuick = e.target.closest('[data-log-quick]');
  if (logQuick) {
    if (logSheet.writeQuick(logQuick.getAttribute('data-log-quick'))) afterLogWrite();
    return;
  }
  if (e.target.closest('[data-log-write]')) {
    if (logSheet.writeTyped()) afterLogWrite();
    return;
  }
  /* The card's one control. It changes what is on screen and nothing in the document, so it redraws
     the screen it is on and chains nothing — the same shape the score grid's key strip had until
     WO-3.61 made it a dialog. */
  if (e.target.closest('[data-log-more]')) {
    logSheet.toggleLogEntries();
    if (views.currentView() === 'detail') detail.renderDetail();
    return;
  }
  /* The absence prompt's reveal. Refused while presentation mode is on by the module rather than
     here, exactly as [data-accommodation-names] above is — this file states no part of that rule. */
  if (e.target.closest('[data-absence-clause]')) {
    accommodationPrompt.toggleAbsenceClause();
    return;
  }

  const supportsOpen = e.target.closest('[data-supports-open]');
  if (supportsOpen) {
    roster.openStudentEditor(supportsOpen.getAttribute('data-supports-open'), supportsOpen, true);
    return;
  }
  if (e.target.closest('[data-supports-reveal]')) { roster.toggleSupports(); return; }
  const supportPlan = e.target.closest('[data-support-plan]');
  if (supportPlan) { roster.setPlan(supportPlan.getAttribute('data-support-plan')); return; }
  if (e.target.closest('[data-accommodation-add]')) { roster.addAccommodation(); return; }
  const accommodationRemove = e.target.closest('[data-accommodation-remove]');
  if (accommodationRemove) {
    roster.removeAccommodation(accommodationRemove.getAttribute('data-accommodation-remove'));
    return;
  }

  const teacherPanel = e.target.closest('[data-teacher-panel]');
  if (teacherPanel) { throughSettings(teacherPanel, 'teacherModal', teacher.openTeacherSettings); return; }
  if (e.target.closest('[data-teacher-cc]')) { teacher.toggleDefaultCc(); return; }

  /* WO-5.2's fourteen hooks. The first is the door and the rest are on the screen behind it; three
     of them write (`save`, `duplicate`, `delete`) and every other one changes what is drawn, which
     is a fact about this browser and this minute. */
  const templatesOpen = e.target.closest('[data-templates-open]');
  if (templatesOpen) { leaveSettings(templatesOpen); showTemplates(); return; }
  const templatesTone = e.target.closest('[data-templates-tone]');
  if (templatesTone) {
    templatesView.setTemplatesTone(templatesTone.getAttribute('data-templates-tone'));
    return;
  }
  const templatePick = e.target.closest('[data-template-pick]');
  if (templatePick) {
    templatesView.openTemplate(templatePick.getAttribute('data-template-pick'));
    return;
  }
  const templateStarter = e.target.closest('[data-template-starter]');
  if (templateStarter) {
    templatesView.openStarter(templateStarter.getAttribute('data-template-starter'));
    return;
  }
  if (e.target.closest('[data-template-new]')) { templatesView.newTemplateDraft(); return; }
  if (e.target.closest('[data-template-save]')) { templatesView.saveTemplate(); return; }
  if (e.target.closest('[data-template-duplicate]')) { templatesView.duplicateTemplate(); return; }
  if (e.target.closest('[data-template-delete]')) { templatesView.deleteTemplate(); return; }
  const templateInsert = e.target.closest('[data-template-insert]');
  if (templateInsert) {
    templatesView.insertField(templateInsert.getAttribute('data-template-insert'));
    return;
  }
  if (e.target.closest('[data-template-another]')) { templatesView.nextPreviewStudent(); return; }
  /* THE CONTROL IS PASSED ALONG AS WELL AS ITS VALUE, and that is WO-5.6 rather than decoration:
     either of these can open the rebuild confirm, and src/modal.js hands focus back to whatever
     opened a dialog. Safari does not focus a <button> on a click, so `document.activeElement` is
     <body> and the fallback returns focus nowhere — the iPad is the device that decides go-live. */
  const outreachTone = e.target.closest('[data-outreach-tone]');
  if (outreachTone) {
    outreachView.setOutreachTone(outreachTone.getAttribute('data-outreach-tone'), outreachTone);
    return;
  }
  /* TWO HOOKS SINCE WO-5.8, AND THE OPENER IS PASSED TO ONLY ONE OF THEM. The first row is
     membership and raises no dialog at all — adding the counselor to the Cc rebuilds nothing, so
     there is nothing for src/modal.js to hand focus back to. The second row changes who the draft
     is WRITTEN to, which is a rebuild, which is the confirm above's reason for wanting the
     control itself. */
  const outreachTo = e.target.closest('[data-outreach-to]');
  if (outreachTo) {
    outreachView.toggleOutreachRecipient(outreachTo.getAttribute('data-outreach-to'));
    return;
  }
  const outreachPrimary = e.target.closest('[data-outreach-primary]');
  if (outreachPrimary) {
    outreachView.setOutreachRecipient(
      outreachPrimary.getAttribute('data-outreach-primary'), outreachPrimary);
    return;
  }
  /* The two answers to that dialog. Beside the controls that raise it rather than with the other
     confirms further down, because what they are about is this flow and nothing else. */
  if (e.target.closest('[data-outreach-rebuild-confirm]')) {
    outreachView.confirmOutreachRebuild();
    return;
  }
  if (e.target.closest('[data-outreach-rebuild-cancel]')) {
    outreachView.cancelOutreachRebuild();
    return;
  }
  if (e.target.closest('[data-outreach-copy]')) { outreachView.toggleOutreachCopy(); return; }
  /* WHERE DOES YOUR MAIL LIVE (WO-5.12) — the one preference written from this flow, and it
     changes the string on the handoff link and nothing about the draft. */
  const outreachMail = e.target.closest('[data-outreach-mail]');
  if (outreachMail) {
    outreachView.setOutreachMailDoor(outreachMail.getAttribute('data-outreach-mail'));
    return;
  }
  /* THE HANDOFF, AND THE ONE WRITE IN THE WHOLE SEND FLOW (WO-5.4).

     NOTHING HERE PREVENTS THE DEFAULT and nothing here navigates: the element is a real
     `<a href="mailto:...">` and following it is the browser's job, which is WO-5.3's point of
     departure and the reason it is a link at all — iOS opens one more reliably than a scripted
     navigation. So this appends the contact and gets out of the way, in the same gesture.

     A REFUSING ANCHOR HAS NO `href` AND WRITES NOTHING. That is the markup's guarantee, and
     recordHandoff() asks the model the same question again rather than trusting it: an `<a>` with
     no href is still an element and a click on it is still a click. It hands back null when the
     draft is not ready, which is why the chain below is guarded on the entry rather than on the
     tap. */
  const outreachHandoff = e.target.closest('[data-outreach-handoff]');
  if (outreachHandoff) {
    if (outreachView.recordHandoff()) afterContactLogged();
    return;
  }
  /* THE SECOND DOOR, AND IT IS THE ONE HOOK IN THIS FILE THAT CANNOT BE MOVED (WO-5.7).

     `navigator.clipboard.write*` is refused outside a user gesture, and a delegated listener is
     inside one — this handler runs during the click's own dispatch, so the activation is live all
     the way down into copyDraft(). What would break it is anything ASYNCHRONOUS put between here
     and the call: an `await`, a queued repaint, a `setTimeout`. It fails on iOS and passes on the
     laptop, which is the worst way for it to fail, so the rule is written at both ends — see
     src/outreach-view.js's copyDraft().

     NOTHING IS CHAINED OFF THE RETURN, unlike the handoff above. There is no `afterContactLogged()`
     here because there is nothing to log: a copy is a string handed to the platform, and the app
     cannot tell whether it was pasted into a compose window, a notes app, or nothing at all. */
  if (e.target.closest('[data-outreach-clipboard]')) { outreachView.copyDraft(); return; }
  const outreachJump = e.target.closest('[data-outreach-jump]');
  if (outreachJump) {
    outreachView.jumpTo(outreachJump.getAttribute('data-outreach-jump'));
    return;
  }
  const templateJump = e.target.closest('[data-template-jump]');
  if (templateJump) {
    templatesView.jumpTo(templateJump.getAttribute('data-template-jump'));
    return;
  }

  /* Filter pills are single-select within their group. `aria-pressed` moves with the class
     — a visually active pill that still reads "not pressed" is the standard way this
     component goes wrong. */
  const pill = e.target.closest('[data-pill-group] .pill');
  if (pill) {
    const group = pill.closest('[data-pill-group]');
    group.querySelectorAll('.pill').forEach((p) => {
      const on = (p === pill);
      p.classList.toggle('active', on);
      p.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }
});

/* The one place a <form> is submitted, and the only listener here that is not `click`. A form
   rather than a button-with-a-keydown-handler because Enter-to-submit, the implicit
   association between the field and the button, and the fact that iPadOS shows a "go" key on
   the software keyboard all come free with it — and none of them come free without it. */
document.addEventListener('submit', (e) => {
  const form = e.target.closest('form');
  if (!form) return;
  /* Nothing in this app ever navigates: a submit that reloads the page would throw away the
     year document that is live in memory. Cancelled for every form here, before the routing
     below, so that a form added later cannot reload the page by being forgotten. */
  e.preventDefault();

  if (form.hasAttribute('data-year-create')) {
    /* A newly created year has never been backed up, so the strip's answer changes here too — and
       this is the path that produces the second year the per-year timestamps exist for. It is also
       an empty document, so the class bar is describing classes that are no longer there. */
    createYearFromForm().then(afterYearChange, afterYearChange);
    return;
  }
  if (form.hasAttribute('data-class-create')) {
    classes.createClassFromForm(); afterClassChange(); return;
  }
  if (form.hasAttribute('data-roster-create')) { roster.createStudentFromForm(); return; }
  /* A day off or a planned drop. It chains the repaint unconditionally even though this tap does
     not always write — it may raise the warning instead — because a repaint of two screens that did
     not change costs a paint, and forgetting one on the path that DID write costs a teacher a grid
     that still shows a week she has just cancelled. */
  if (form.hasAttribute('data-dayoff-create')) {
    daysOff.createFromForm(); afterCalendarChange(); return;
  }
  /* A calendar event, an edit to one, or a weekly repeat — one button, because the teacher made
     one decision and the form already says which of the three it is about. It chains the repaint
     unconditionally for the reason the day-off form above does — this tap may refuse instead of
     writing, and a paint that was not needed costs a paint where a missing one costs a grid still
     showing the conference she has just moved. The sentence that used to stand here ("nothing
     behind this dialog reads these six kinds yet") stopped being true at WO-6.3: the month grid
     draws all eight, and its own empty state opens this panel over it. */
  if (form.hasAttribute('data-event-create')) {
    events.createFromForm(); afterCalendarChange(); return;
  }
  if (form.hasAttribute('data-class-rename-save')) {
    classes.saveRename(form.getAttribute('data-class-rename-save'));
    afterClassChange();
  }
});

/*
  ── THE REGISTRY'S KEYBOARD PATH (WO-2.5) ──

  The third document-level listener in this file, and the one with a term riding on it: since
  2026-08-08 the laptop is the device of record, so this is how a class of twenty-five to thirty
  gets marked while it walks in. `↓` picks up the first name, then one letter per student, and the
  selection moves down on its own — the hand never leaves the keys and the eyes never have to leave
  the room. src/attendance.js's markSelected() holds the model and what was lifted from Roll Call!
  to build it; this listener is only the routing, exactly as the click listener above is.

  NOTHING HERE DECIDES ANYTHING ABOUT ATTENDANCE. Every key lands in an exported writer in
  src/attendance.js, which is where the rules about what may be written live — a locked past column,
  a dropped day, a covered day and any date after today refuse a keystroke there, in the same
  guards that refuse a tap. That is the one-writer rule this app keeps, said in a second event type.

  FIVE GUARDS, AND EVERY ONE OF THEM IS A PLACE A STRAY LETTER WOULD LAND SOMEWHERE EXPENSIVE:

    - A MODIFIER HELD. Ctrl+A is select-all and Cmd+P is print; neither is "absent" or "present",
      and swallowing them would break the browser on the screen a teacher works on all day. Shift is
      not in the list: it is how `?` is typed, and Shift+A is still an A.
    - A DIALOG OPEN. Roll Call!'s own shortcut handler opens with this guard for the same reason
      (dashboard.html:3623) — the letters belong to whatever is on top, and a teacher typing into a
      confirm would otherwise be writing marks behind it.
    - FOCUS IN A FIELD. The search box sits two inches above the grid, and "Patel" is five marks.
      Covered by tag rather than by hook, because a field added later must not have to remember.
    - ANY VIEW BUT THE CLASS ONE. There is no grid to mark on the home screen.
    - THE KEY DID NOTHING. Every branch swallows the event only when its writer says it acted, so a
      letter that could not be used goes back to the browser rather than being eaten by a screen
      that ignored it — which is what type-ahead and every browser shortcut depend on.

  `Enter` IS DELIBERATELY NOT BOUND, and it is the one key Roll Call! has that this does not. Over
  there it means "skip to the next student" and is safe because focus is never on a control; here
  the selected cell IS focused, so binding Enter would fire the cell's own click AND move the row —
  one keystroke doing two things, one of which writes. `↓` already means skip, and it means it
  everywhere.
*/
const MARK_KEYS = ['P', 'T', 'A', 'E', 'D'];
const KEYS_MODAL = 'attendanceKeysModal';
/* The score grid's twin of the dialog above (WO-3.61), opened by `?` from the two branches marked
   WO-3.61 below and by the ⌨ button's own `data-modal-open`. */
const SCORE_KEYS_MODAL = 'scoresKeysModal';

/*
  THE FOUR MODIFIER FLAGS, AS A RECORD RATHER THAN THE EVENT THEY CAME OFF (WO-3.23).

  Passing `e` itself was the obvious move and is the one that was refused. This listener is the
  only thing in the app that decides whether a keystroke is swallowed — every branch below routes
  to a module that answers a BOOLEAN and comes back here for the preventDefault, which is what
  makes "a key this screen could not use belongs to the browser" a rule with one enforcement point
  instead of a convention every module is trusted to keep. Handing a module the event hands it
  `preventDefault`, `stopPropagation` and every other field on it, and the next module to want the
  target, or the timestamp, or to cancel something itself, would take them without anything having
  to be decided. Four booleans cost one object per keystroke and can be read for nothing else.

  It is a function rather than four arguments so that the next delegated branch that needs the
  modifiers spells it the same way, which is the whole of the convention being set here.
*/
const modifiersOf = (e) => ({ shift: e.shiftKey, ctrl: e.ctrlKey, alt: e.altKey, meta: e.metaKey });

document.addEventListener('keydown', (e) => {
  if (e.altKey || e.ctrlKey || e.metaKey) return;
  if (anyModalOpen()) return;

  /*
    THE SCORE GRID'S KEYS (WO-3.5), AND THEY HAVE TO BE READ BEFORE THE GUARDS BELOW, NOT AFTER.

    Three of those five guards would each swallow this screen whole: it is not the `class` view, its
    focus is always inside an INPUT, and that is not an accident of layout — the cells ARE inputs,
    which is what makes 25 scores 25 keystroke-groups. So the branch is scoped by the element instead
    of by the view: a `keydown` whose target carries `data-score-cell` is a key pressed in a score
    cell, and nothing else in the app can be.

    src/scores.js decides what each key means and answers whether it used the key, so a key it could
    not use goes back to the browser — the same contract markSelected() has below, and the reason
    type-ahead, find-in-page and every browser shortcut still work on this screen. `Esc` is the one
    that matters: it is NOT in that module's list, so it falls through here, reaches src/modal.js's own
    handler, finds no modal open and does nothing at all. That is WO-3.5's seventh acceptance line,
    kept by there being no code rather than by code.

    THE MODIFIERS GO WITH THE NAME (WO-3.23), AND UNTIL THEN THEY DID NOT. This line passed `e.key`
    alone, so `Shift`+`→` and `→` arrived as the same string, were answered the same way, and were
    swallowed the same way — and a swallowed `Shift`+`→` is a selection the browser never made.
    Only `Shift` was ever reaching here: the modifier guard at the top of this listener returns on
    Alt, Ctrl and Meta BEFORE this branch, and Shift is deliberately not in that guard because it is
    how `?` is typed. That was measured before it was believed — a `keydown` listener on `window`,
    reading `defaultPrevented` after this one had run, answered false for Ctrl and Cmd and true for
    Shift (`.claude/dispatch/WO-3.23-result.md`) — and what stands in the harness now is the
    behaviour rather than the reading: tools/verify-shell.mjs presses Ctrl and Cmd + arrow at both
    caret edges and asserts nothing moves. The record carries all four flags anyway, so that the
    grid's answer does not depend on a guard above it that a later work order may want to move.
  */
  const scoreCell = e.target.closest ? e.target.closest('[data-score-cell]') : null;
  if (scoreCell) {
    /* `?` FROM INSIDE A SCORE CELL OPENS THE KEYS DIALOG (WO-3.61, the owner's ruling 2), as it does
       on Attendance. A score cell asks for a decimal keypad and `?` is not a score, so the key is
       free; it is caught HERE, before src/scores.js is asked, because opening a dialog is this file's
       business and not that module's. preventDefault on the keydown is what keeps the character out
       of the field — WO-3.25's `beforeinput` filter would refuse it too, but that is a second line
       and not this one. The cell is the opener, so closing puts the caret back in it (src/modal.js).
       Shift is how `?` is typed, which is why it is not in the modifier guard above. */
    if (e.key === '?') {
      openModal(SCORE_KEYS_MODAL, scoreCell);
      e.preventDefault();
      return;
    }
    if (scores.handleScoreKey(e.key, scoreCell, modifiersOf(e))) e.preventDefault();
    return;
  }

  /* THE SCORE GRID'S SEARCH BOX (WO-3.29), scoped by its element for the reason the branch above
     is, and read before the guards below for the same one: it is an INPUT on a screen that is not
     `class`. Escape empties it and every row comes back; every other key is the box's own and goes
     to the browser untouched. This is the one Escape the score screen binds — the grid's cells
     still pass it through to nothing, two branches up. */
  const scoreSearch = e.target.closest ? e.target.closest('[data-scores-search]') : null;
  if (scoreSearch) {
    if (e.key === 'Escape' && scores.clearScoreSearch()) e.preventDefault();
    return;
  }
  /* AND THE REGISTRY'S SEARCH BOX, THE SAME WAY (WO-2.58). Until then Escape in it did nothing: the
     guards below return on any INPUT, so it never reached the selection's own Escape either. It is
     scoped by its element for the reason the branch above is, and every other key is the box's own
     — returning here is exactly what the INPUT guard below would have done with it. */
  const attSearchKey = e.target.closest ? e.target.closest('[data-attendance-search]') : null;
  if (attSearchKey) {
    if (e.key === 'Escape' && attendance.clearSearch()) e.preventDefault();
    return;
  }

  const active = document.activeElement;
  const tag = active ? active.tagName : '';
  /* `?` ANYWHERE ELSE ON THE SCORES SCREEN (WO-3.61, ruling 2's "from the Scores screen") — on a
     button, a column head, or nowhere in particular — except in a field, where `?` is a character:
     the note panel's field takes free text, and the search box has already returned above. Above
     the class-view guard because Scores is not the `class` view, and so outside the slice
     tools/verify/keys-legend-marking.mjs reads, which is Attendance's. The opener is what had focus,
     as on Attendance. */
  if (e.key === '?' && views.currentView() === 'scores'
      && tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT'
      && !(active && active.isContentEditable)) {
    openModal(SCORE_KEYS_MODAL, active && active !== document.body ? active : null);
    e.preventDefault();
    return;
  }

  if (views.currentView() !== 'class') return;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
  if (active && active.isContentEditable) return;

  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    if (attendance.moveSelection(e.key === 'ArrowDown' ? 1 : -1)) e.preventDefault();
    return;
  }
  if (e.key === 'Escape') {
    if (attendance.clearSelection()) e.preventDefault();
    return;
  }
  /* The shortcut for the shortcut list, and the reason the ⌨ button beside the sort pair is not the
     only door: a teacher whose hand is already on the keys should not have to find a control with a
     mouse to be told which keys those are. The opener is passed so that closing gives focus back to
     the cell she was on — see src/modal.js, and the Safari note in its header. */
  if (e.key === '?') {
    openModal(KEYS_MODAL, active && active !== document.body ? active : null);
    e.preventDefault();
    return;
  }
  const code = String(e.key).toUpperCase();
  if (MARK_KEYS.indexOf(code) === -1) return;
  /* WHOSE ROW THE LETTER LANDED ON, READ BEFORE THE WRITE (WO-4.4). markSelected() advances the
     selection to the next student on its way out — that is the whole flow it exists for — so asking
     afterwards would name the student below the one just marked, and the absence prompt would be
     about the wrong child. */
  const marked = attendance.selectedStudent();
  if (!attendance.markSelected(code)) return;
  e.preventDefault();
  /* The same chain a tap on a cell makes: the card behind this view carries today's state, and a
     letter changes it exactly as a finger does. */
  afterAttendanceChange();
  afterMark(marked);
});

/*
  A CHARACTER ON ITS WAY INTO A SCORE CELL, AND THE ONES THIS APP WILL NOT TAKE (WO-3.25).

  THE FIRST `beforeinput` IN THE CODEBASE. It is delegated, beside the `input` and `focusin`
  listeners below and on the same hook, for the reason every listener in this file is: a full grid
  draws ~250 score cells and rebuilds them on every render, so a listener per cell is 250
  attachments to redo each time.

  WHY THE SCORE CELL AND NOTHING ELSE. It is the app's one `type="text"` numeric field — see
  src/scores.js's scoreCell(), which says why it is not `type="number"` — and `inputmode="decimal"`
  is a keyboard HINT that has never rejected a character. An assignment's Points and a category's
  Weight are `type="number"` and the browser filters their keystrokes for free; WO-3.25 names them
  Out of scope, and converting them to text to bring them under this rule was considered and refused
  on 2026-08-17.

  src/scores.js DECIDES AND THIS FILE CANCELS, which is the contract the keydown listener above
  already has: a module answers a boolean and this listener is the only place `preventDefault` is
  called. It is handed the field and the text and never the event — WO-3.23's reasoning, one
  listener up, and the same reason modifiersOf() exists.

  `L`, `M`, `X`, `C`, `N` AND `?` NEVER REACH HERE. The keydown listener above swallows the five
  letters for the flag bar and the note (C and N since WO-3.61), and `?` for the keys dialog, before
  the browser gets as far as an insertion, so there is no second refusal for them here and there
  must not be: a branch no keystroke can drive is worth less than this sentence (WO-3.23's own scar,
  at handleScoreKey()). They would be refused anyway, as any letter is — which is a second line of
  defence, not the reason they stay out of the field.
*/
/* THE TEXT AN EDIT WOULD INSERT, from both of the places a `beforeinput` can carry it, and handed
   over as a plain string — the shape modifiersOf() sets above. Blink puts a pasted string in `data`
   (measured 2026-08-17: a real Ctrl+V of `1e3` into a text input arrives as `data: "1e3"` with
   `dataTransfer` null), while the spec puts it in `dataTransfer` for `insertFromPaste` and
   `insertFromDrop` — WebKit on the iPad is why the second read is here rather than deleted as
   unreachable. A browser answering neither leaves the prospective value short by the insertion and
   the guard may allow it; src/scores.js's backstop is what keeps the field and the store agreeing in
   that case, and it is the same belt-and-braces the uncancelable IME path relies on. */
const insertedText = (e) => (e.data != null ? String(e.data)
  : (e.dataTransfer ? String(e.dataTransfer.getData('text/plain') || '') : ''));

document.addEventListener('beforeinput', (e) => {
  const scoreCell = e.target.closest ? e.target.closest('[data-score-cell]') : null;
  if (!scoreCell) return;
  if (!scores.allowScoreInput(scoreCell, insertedText(e), e.inputType)) e.preventDefault();
});

/* Term labels and dates, saved as they are typed. `input` rather than `change`: `change` on a text
   field waits for a blur, so a teacher who types a term name and then taps a button elsewhere in
   the dialog is relying on the blur order to have saved it, and the header tab beside her would
   not follow along as she typed either. The store debounces the burst into one save
   (src/store.js) — which is exactly what the debounce is for. */
document.addEventListener('input', (e) => {
  const field = e.target.closest('[data-term-field]');
  if (field) { classes.editTermField(field); return; }

  /* THE ONE FIELD IN THIS APP THAT IS NOT SAVED AS IT IS TYPED (WO-5.2). It edits the editor's
     DRAFT and the document is untouched until Save — src/templates-view.js argues why this surface
     has a button where a term date does not — and what it repaints is the live preview, per
     keystroke, for the reason the category weight and the signal threshold repaint theirs: the
     words she is typing are the words the preview is resolving. The five controls are deliberately
     NOT rewritten by that paint; replacing the value of an input under a caret is the failure
     src/categories.js keeps its own rule for. */
  const templateField = e.target.closest('[data-template-field]');
  if (templateField) { templatesView.editTemplateField(templateField); return; }

  /* THE SECOND FIELD THAT IS NOT SAVED AS IT IS TYPED (WO-5.3), and it is not saved at all: a draft
     is a message on its way out of the app rather than a row of the year document. Every draft is
     editable before it goes, always, so this writes to the flow's own copy and repaints the block
     strip, the handoff link and the length warning — never the box, for the reason directly above.
     What a keystroke can change here is whether the draft is sendable: a merge field the teacher
     types over stops blocking it, which is the resolver's own sentence honoured at the end that can
     see the correction (src/outreach-view.js). */
  const outreachField = e.target.closest('[data-outreach-field]');
  if (outreachField) { outreachView.editOutreachField(outreachField); return; }

  /* A category's name or its weight, saved as it is typed and by the same debounce. The chain runs
     per keystroke on purpose: the total is what the teacher is watching while she types the number,
     and a running total that lags the field it is adding up is worse than no total. The row itself
     is not re-rendered — see src/categories.js, where replacing the input under the caret is the
     failure that rule exists for. */
  const categoryField = e.target.closest('[data-category-field]');
  if (categoryField) { categories.editCategoryField(categoryField); afterCategoryChange(); return; }

  /* A band's letter or its boundary, saved as it is typed and by the same debounce. No chain, for
     the reason the eight click hooks above have none: nothing behind that panel draws a letter yet.
     The rows are not re-rendered — src/letter-scale.js patches the derived range chips in place,
     because replacing the input under the caret is the failure that rule exists for. */
  const bandField = e.target.closest('[data-band-field]');
  if (bandField) { letterScale.editBandField(bandField); return; }

  /* A signal threshold, saved as it is typed and by the same debounce. THE CHAIN ARRIVED AT WO-4.2
     and it is that work order's fifth acceptance line — "editing a threshold changes the list
     immediately" — so it runs per keystroke, exactly as the category weight's does and for the same
     reason: the number she is typing is the number the list is computed from. The row is not
     re-rendered — src/signal-settings.js redraws only the line that counts the changed ones, because
     replacing the input under the caret is the failure that rule exists for. */
  const signalField = e.target.closest('[data-signal-threshold]');
  if (signalField) {
    signalSettings.editThreshold(signalField); afterThresholdChange(); return;
  }

  /* The grades-due lead time, saved as it is typed and by the same debounce. No chain and no
     re-render, for the two reasons directly above: nothing behind that panel reads it yet — the
     surface that will is WO-6.4's glance page — and replacing the input under the caret is the
     failure that rule exists for. */
  const eventLead = e.target.closest('[data-event-lead]');
  if (eventLead) { events.editLeadDays(eventLead); return; }

  /* An assignment's name, its points or one of its dates, saved as it is typed and by the same
     debounce. The list behind the dialog is redrawn per keystroke and the FIELD is not — see
     src/assignments.js, where replacing the input under the caret is the failure that rule exists
     for. `points` stores exactly what was typed, including 0, which is this app's extra-credit
     mechanism rather than a value to be caught (docs/data-model.md § Extra credit).

     The chain runs per keystroke on purpose, for the reason the category field two hooks up gives:
     `points` is the denominator of every cell in that column, so a teacher who corrects 20 to 25
     with the score grid behind the dialog is watching every grade in the class move — and a figure
     that lags the field it is computed from is worse than no figure. */
  const assignmentField = e.target.closest('[data-assignment-field]');
  if (assignmentField) {
    assignments.editAssignmentField(assignmentField); afterAssignmentChange(); return;
  }

  /* A SCORE, SAVED AS IT IS TYPED (WO-3.5), and this is the busiest hook in the app: a teacher enters
     a column of twenty-five, so it fires a few hundred times in a sitting and the store's debounce is
     what turns that into a handful of writes (src/store.js). `input` rather than `change`, for the
     reason every field above uses it — `change` waits for a blur, and the grade beside the name is
     what the teacher is watching while she types the number.

     No chain: src/scores.js repaints its own grade column and summary, and it deliberately does not
     touch the field, because replacing the input under the caret is the failure that rule exists for. */
  const scoreCell = e.target.closest('[data-score-cell]');
  if (scoreCell) { scores.editScore(scoreCell); return; }
  /* A NOTE ON A SCORE CELL (WO-3.32), saved as it is typed, the way a mark note is below. Matched by
     its own hook rather than by `[data-score-cell]`: a note keystroke routed through editScore()
     would be a sentence read as a score. No chain — src/scores.js repaints the one cell's mark. */
  const scoreNote = e.target.closest('[data-score-note]');
  if (scoreNote) { scores.editScoreNote(scoreNote); return; }

  /* The copy's name, which writes NOTHING to the document: a duplicate is a proposal until the
     button that names the class it lands in. */
  const copyName = e.target.closest('[data-assignment-copy-name]');
  if (copyName) { assignments.setCopyName(copyName); return; }
  /* And one copy's assigned or due date (WO-3.48, WO-3.49), which writes nothing either — the line it
     sits on names the class it belongs to, and the field is not rebuilt under the caret. */
  const copyDate = e.target.closest('[data-assignment-copy-due], [data-assignment-copy-assigned]');
  if (copyDate) { assignments.setCopyDate(copyDate); return; }
  /* A date on the source's own line (WO-3.49), HELD rather than written: the confirm saves it with the
     copies. `input` only for the two date fields — the category select is a `change`, below. */
  const copySourceDate = e.target.closest('input[data-assignment-copy-source]');
  if (copySourceDate) { assignments.setCopySource(copySourceDate); return; }

  /* The registry's search box, which is the one hook on this listener that writes NOTHING — it
     narrows the rows on screen. It is here rather than on `keyup` for the reason the fields below
     are: `input` is the event that fires for a paste, for dictation, and for the software
     keyboard's own suggestions, and a search that misses those is a search that feels broken on
     the device this screen is for. */
  const attSearch = e.target.closest('[data-attendance-search]');
  if (attSearch) { attendance.setSearch(attSearch.value); return; }

  /* The score grid's search box (WO-3.29), the same hook on the same event for the same reason, and
     it also writes nothing. It is matched by its own hook rather than by `[data-score-cell]`, which
     is the cell's — a search keystroke routed through editScore() would be a score written into a
     student's column. */
  const scoreSearch = e.target.closest('[data-scores-search]');
  if (scoreSearch) { scores.setScoreSearch(scoreSearch.value); return; }

  /* A note on one student's mark, from the row's detail panel (WO-2.10). It carries the date it
     belongs to on the element for the reason a cell does: the grid has six days on it, and "which
     day did that land on" must not be a question two files can answer differently. Nothing on this
     screen redraws for it — see src/attendance.js's setNote(), where re-rendering the row would
     take the caret out of the field being typed into. */
  const attNote = e.target.closest('[data-attendance-note]');
  if (attNote) {
    attendance.setNote(attNote.getAttribute('data-attendance-note'), attNote.value,
      attNote.getAttribute('data-attendance-note-date'));
    return;
  }

  /* The time on that mark (WO-2.55), beside the note and carrying its date the same way. It writes
     on EVERY `input`, including each notch of the iOS wheel, and that is the choice rather than a
     cost: the writer stores what the field says, so whatever the field shows when the dialog closes
     is what the document holds — a half-spun wheel cannot leave the document on a value the field
     has moved past. Writing only on `change` would bet the last value on an event iOS fires when it
     chooses; the `change` listener below writes too, for a browser that commits a picker without an
     `input` first, and an unchanged value is a no-op in the writer. */
  const attTime = e.target.closest('[data-attendance-time]');
  if (attTime) { markTimeFrom(attTime); return; }

  /* A note on an open hall pass, from the banner card (WO-2.11). It carries no date, and that is
     the difference from the hook above rather than an omission: a mark belongs to one of six days
     on the grid, and a pass is happening now — there is exactly one open pass per student per class
     for it to land on. Nothing redraws for it either, and for the same reason: rebuilding the cards
     would take the caret out of the field being typed into. */
  const passNote = e.target.closest('[data-pass-note]');
  if (passNote) {
    attendance.setPassNote(passNote.getAttribute('data-pass-note'), passNote.value);
    return;
  }

  /* The roster's fields, saved as they are typed for the same reason and by the same debounce.
     Three hooks rather than one: a student's fields carry a path and a guardian index, the
     teacher's carry a field name, and a preview row is not in the document at all — it is a model
     this module hands back to src/roster.js, which is what lets a wrong split be corrected before
     anything is written. */
  const studentField = e.target.closest('[data-student-field]');
  if (studentField) { roster.editStudentField(studentField); return; }

  const pasteField = e.target.closest('[data-paste-field]');
  if (pasteField) { roster.editPasteField(pasteField); return; }

  /* The contact import's preview row, which is the same kind of thing one dialog further over: a
     model rather than a document, corrected before anything is written. Its own hook rather than
     the paste box's, so neither module can be handed the other's row. */
  const importField = e.target.closest('[data-import-field]');
  if (importField) { rosterImport.editImportField(importField); return; }

  const teacherField = e.target.closest('[data-teacher-field]');
  if (teacherField) teacher.editTeacherField(teacherField);
});

/* The file input. A `change` listener rather than a click one for the obvious reason, and
   delegated from the document for the same reason every other hook here is: the control lives
   inside a modal, and binding at load time means binding to markup that may be re-rendered. */
/* One call for both events that carry a typed time (WO-2.55) — see the `input` listener. */
function markTimeFrom(field) {
  attendance.setMarkTime(field.getAttribute('data-attendance-time'), field.value,
    field.getAttribute('data-attendance-time-date'));
}

document.addEventListener('change', (e) => {
  const attTime = e.target.closest('[data-attendance-time]');
  if (attTime) markTimeFrom(attTime);
  const chooser = e.target.closest('[data-backup-file]');
  if (chooser) backup.handleChosenFile(chooser);
  /* The contact list, on the same event and for the same reason — and like the backup input, the
     module clears the value after every read, which is what makes choosing the SAME file twice
     fire `change` a second time. */
  const contactFile = e.target.closest('[data-roster-import-file]');
  if (contactFile) rosterImport.handleChosenFile(contactFile);
  /*
    WHAT THIS LISTENER CARRIES FOR THE TEN DATE FIELDS IS THE WRITE, AND ONLY THE WRITE — a date
    committed empty reaching the document, and a `from` carrying a `to` along with it. The REBUILD
    is on the Clear button beside each field (clearDateField(), up in the click listener) and on no
    event anywhere, which is WO-1.48; it was here until WO-1.47 and on `focusout` in between.

    DO NOT PUT A REBUILD BACK HERE, and the reason is stronger than "this event is badly timed".
    `change` fires on the momentarily-empty read Chromium reports while a `0` is being typed into a
    month or a day, so a rebuild on it replaces the element under the caret and sends the focus to
    `BODY` — but the general fact underneath is that an empty date input means *half typed* and
    *deliberately emptied* at the same time, and no event can tell a page which. Storing what the
    field says is safe; deciding what the teacher MEANT by it is what moved to a button.
    src/classes.js's termDateCleared() is the long version and `plans/known-bugs.md` § 1 is the
    measurement.

    A committed term date, which matters only when it was committed EMPTY — see
    classes.termDateCommitted(). This is the same element the `input` listener above already saved;
    this hook exists for the browser that commits a picker change without an `input` event first. */
  const field = e.target.closest('[data-term-field]');
  if (field) classes.termDateCommitted(field);
  /* The review date, which is the same field on the roster's supports panel — roster.js's own
     comment points at the long version rather than repeating it. */
  const supportDate = e.target.closest('[data-support-date]');
  if (supportDate) roster.supportDateCommitted(supportDate);
  /* The days-off range, and the one date hook that does something on a NON-empty commit: picking a
     start date carries the end date along with it. That is all days-off.js's dateCommitted() does
     now, and it writes nothing to the document — this hook changes what is in a form, not what is
     in the year. */
  const dayOffDate = e.target.closest('[data-dayoff-date]');
  if (dayOffDate) daysOff.dateCommitted(dayOffDate);
  /* The events form's three, and the only difference from the row above is that there is a third
     field — the repeat's `until`, which carries nothing along with it when it is set. */
  const eventDate = e.target.closest('[data-event-date]');
  if (eventDate) events.dateCommitted(eventDate);
  /* The accommodation kind picker, which is read HERE and not in the `input` listener above: a
     <select> commits on `change`, and hooking both would write the same value twice and move `rev`
     twice for one tap. It carries `data-support-kind` rather than `data-student-field` so that the
     other listener cannot see it at all. */
  const kind = e.target.closest('[data-support-kind]');
  if (kind) roster.editAccommodationKind(kind);
  /* An assignment's dates — the pair WO-1.47 was reported against. Same element the `input`
     listener above already saved; this hook exists for the value a picker committed empty without an
     `input` event first. The chain runs for the reason it does there: a due date is printed on the
     column head of the score grid, and a cleared one has to leave it. It stays on this listener and
     not on the Clear's route, because it is about a date that CHANGED and the rebuild is not — the
     Clear runs its own copy of both, which is what makes the two paths independent. */
  const assignmentDate = e.target.closest('[data-assignment-field]');
  if (assignmentDate) { assignments.assignmentDateCommitted(assignmentDate); afterAssignmentChange(); }
  /* Which category an assignment counts in, read HERE and not in the `input` listener above, for
     the reason `data-support-kind` is: a <select> commits on `change`, and hooking both would write
     the same value twice and move `rev` twice for one tap. It carries its own hook so that the
     other listener cannot see it at all.

     THIS IS WO-3.5's ACCEPTANCE LINE 8 — the one the chain exists for, and the one the box was
     written separately to hold. WO-3.3 built the move and had no screen that could show it; the
     grid is that screen, and one tap on this <select> has to change the weight the column counts at
     and every grade beside every name, on the keystroke. The weights have not moved and no score
     has moved, which is exactly why walking the weights across 100 could never have discharged it. */
  const assignmentCategory = e.target.closest('[data-assignment-category]');
  if (assignmentCategory) {
    assignments.setAssignmentCategory(assignmentCategory); afterAssignmentChange();
  }
  /* How the concern list is ordered (WO-4.2). Read HERE and not in the `input` listener above, for
     the reason `data-support-kind` and `data-assignment-category` are: a <select> commits on
     `change`, and hooking both would re-sort and re-announce twice for one tap. It writes nothing —
     the option is a fact about this browser and this minute, and it is deliberately not a
     preference (src/signals-view.js's header). */
  const signalsSort = e.target.closest('[data-signals-sort]');
  if (signalsSort) signalsView.setSignalsSort(signalsSort.value);
  /* The template editor's tone and audience (WO-5.2), read HERE for `data-support-kind`'s reason: a
     <select> commits on `change`, and hooking `input` as well would do the work twice for one tap.
     Neither writes to the document — they move the draft, and the Save is what writes. */
  const templateMeta = e.target.closest('[data-template-meta]');
  if (templateMeta) templatesView.setTemplateMeta(templateMeta);
  /* Which student the live preview resolves against. It writes nothing and is remembered nowhere:
     the same kind of state the concern list's class filter is. */
  const templateStudent = e.target.closest('[data-template-student]');
  if (templateStudent) templatesView.setPreviewStudent(templateStudent.value);
  /* Which of the teacher's templates the draft is built from (WO-5.3). Read HERE for
     `data-support-kind`'s reason: a <select> commits on `change`, and hooking `input` as well would
     rebuild the draft twice for one tap — which on this control means resolving twice and, on an
     edited draft, raising the rebuild confirm twice. It writes nothing to the document.

     The picker itself is handed over as the opener (WO-5.6): this is one of the three controls that
     can raise that confirm, and focus has to come back to it when the panel closes. */
  const outreachTemplate = e.target.closest('[data-outreach-template]');
  if (outreachTemplate) {
    outreachView.setOutreachTemplate(outreachTemplate.value, outreachTemplate);
  }
  /* The copy dialog's category picker on each ticked line, and each line's two dates for the browser
     that commits a picker without an `input` first. None writes to the document — they move a
     proposal, and each names the class whose line it is on. The source line's three fields are held
     edits, written only by the confirm (WO-3.49). There is no term picker: the dates pick the term. */
  const copyDateCommit = e.target.closest('[data-assignment-copy-due], [data-assignment-copy-assigned]');
  if (copyDateCommit) assignments.setCopyDate(copyDateCommit);
  const copyCategory = e.target.closest('[data-assignment-copy-category]');
  if (copyCategory) assignments.setCopyCategory(copyCategory);
  const copySource = e.target.closest('[data-assignment-copy-source]');
  if (copySource) assignments.setCopySource(copySource);
});

/*
  WHICH SCORE CELL THE FLAG BAR ACTS ON (WO-3.5) — the sixth event type this file listens for, and the
  only one whose reason is a browser difference rather than a feature.

  The four flag buttons say "the cell you are in", and by the time one of their clicks arrives the cell
  is no longer the active element: Safari does not focus a button when you tap it (src/modal.js's
  header records the same divergence for the opposite reason), so `document.activeElement` is <body> on
  the iPad and the button on a laptop. Neither is the answer. So the CELL says when it is entered and
  src/scores.js remembers two ids.

  `focusin` rather than `focus`, because `focus` does not bubble and there are two hundred cells to
  attach to otherwise — which would also mean re-attaching on every render.

  It is scoped to the hook and nothing else: no other element in the app carries `data-score-cell`, so
  this listener is inert on every screen but one.
*/
document.addEventListener('focusin', (e) => {
  const scoreCell = e.target.closest ? e.target.closest('[data-score-cell]') : null;
  if (scoreCell) scores.noteFocusedCell(scoreCell);
  /* WHICH HALF OF A TEMPLATE THE CARET IS IN (WO-5.2), and it is here for the score cell's reason
     exactly: a palette chip says "put this in at the cursor", and by the time its click arrives the
     field is no longer the active element — Safari does not focus a button when you tap it, so
     document.activeElement is <body> on the iPad and the chip on a laptop, and neither is the
     answer. So the FIELD says when it is entered and src/templates-view.js remembers which one and
     where. */
  const templateField = e.target.closest ? e.target.closest('[data-template-field]') : null;
  if (templateField) templatesView.noteCaret(templateField);
});

/*
  THE `focusout` LISTENER THAT USED TO SIT HERE IS GONE (WO-1.48, 2026-09-06), and its whole body has
  become clearDateField() up in the click listener. It existed for one job — throw a cleared date
  field away and build a fresh one, because a cleared `<input type="date">` on iPadOS keeps its
  picker's own selection and the day just used cannot otherwise be re-picked — and it read the
  teacher's intention off an empty VALUE, which a native date input reports both while a date is half
  typed and when it has been deliberately emptied.

  It is not a deletion of the reset. The reset now hangs off a Clear button beside each of the ten
  date fields, where the focus is on the button, there is no caret anywhere near the element being
  discarded, and the teacher has SAID which of the two empty states she meant. src/classes.js's
  termDateCleared() is the long version of the quirk and of both repairs; the four other modules
  point at it. This paragraph is left standing because the next reader to meet an iPadOS date-picker
  report will look for a listener here, and finding nothing would read like nothing was ever done.
*/

/*
  Drag and drop for the restore target. Three listeners, and the reason they are on `document`
  rather than on the drop zone is not delegation this time — it is that a browser handed a file
  it was not offered NAVIGATES to it. A backup dropped an inch wide of the target would replace
  the running app with a page of raw JSON, taking the year document that is live in memory with
  it. So the default is cancelled everywhere on the page, and only the zone does anything with
  what was dropped.
*/
document.addEventListener('dragover', (e) => {
  e.preventDefault();
  backup.setDropActive(!!(e.target.closest && e.target.closest('[data-backup-drop]')));
});
/* A dragleave with no relatedTarget is the pointer leaving the window entirely; every other one
   is the pointer crossing between children of the zone, where clearing the highlight would make
   it flicker. */
document.addEventListener('dragleave', (e) => { if (!e.relatedTarget) backup.setDropActive(false); });
document.addEventListener('drop', (e) => {
  e.preventDefault();
  backup.setDropActive(false);
  const zone = e.target.closest && e.target.closest('[data-backup-drop]');
  if (!zone) return;
  const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
  if (file) backup.handleDropped(file);
});

/* Boot. The loading screen is up from the first paint and comes down here, once the year
   document is out of IndexedDB and in memory — which is what it was put there for (WO-1.2
   left it hiding immediately, with a comment saying so). Hidden on DOMContentLoaded rather
   than on `load`: waiting for `load` waits for every image and font, and the shell has
   neither.

   A boot failure leaves the loading screen UP, and that is deliberate. Planbook without
   storage is an app that accepts grades and forgets them; showing the shell with an empty
   header would look like a working app with an empty gradebook, which is the worse of the
   two lies. The copy behind #loadingError says what to do about it — and since WO-1.5 it also
   carries the way out, because a screen with no exit is not a recovery path either. */
document.addEventListener('DOMContentLoaded', async () => {
  /* THE FRONT DOOR, FIRST, AND BEFORE ANYTHING OPENS THE STORE (WO-8.16). A visitor who is not
     installed and has no year stored meets the front page here instead of an empty gradebook, and
     boot waits behind it until she taps the way in. For everyone else this is one synchronous test
     — the `openYear` preference, read through src/prefs.js — and the boot below starts with no
     await in front of it (the owner's ruling 3). Before store.boot() because boot() is what
     creates the database and saves a year: asking anything of the store but its read-only list of
     database names would answer "no year stored" wrong for every launch after (trap 2). The
     loading screen is still up throughout, which is what keeps an installed launch, and a browser
     that already holds a year, from ever drawing a frame of the door (trap 6). */
  if (frontDoor.mightBeAStranger()) await frontDoor.standAtDoor();
  refreshInstallBanner();
  /* Before the store, and deliberately outside the try: presentation mode is a fact about this
     browser rather than about the year document, it is read from localStorage, and it has to be
     painted whether or not IndexedDB opens. This is also the whole of "it survives a reload and an
     app relaunch" — nothing else remembers, because the preference is the memory. */
  presentation.refreshPresentationChrome();
  /* And the mute, beside it and for the same three reasons: a fact about this browser, read from
     localStorage, painted whether or not IndexedDB opens. A teacher who silenced the alert to
     proctor a test yesterday must find the header still saying so today — the preference is the
     memory, and this is the only thing that paints it. */
  alertSound.refreshSoundChrome();
  try {
    await store.boot();
    refreshYearButton();
    /* At boot and after a backup or a restore, which is everywhere the answer can change —
       src/backup.js explains why it is not re-evaluated on every save. */
    backup.refreshBackupNag();
    /*
      WHICH VIEW WAS UP, BEFORE ANYTHING IS DRAWN FROM IT (WO-1.13). The preference is this
      browser's own (src/views.js), and restoring it is what makes "reloading with a class selected
      returns to that class's view" true — `openClassId` says which class, `openView` says whether
      she was looking at it.

      The one thing src/views.js cannot decide is decided here, because it would have to import
      src/classes.js to know it: a stored `class` on a document with no active class is a blank
      main area, so it falls back to the grid. This runs BEFORE refreshClassBar() because the
      strip's active mark is read off which view is up.

      AND IT IS ALWAYS `class` — Attendance — WHICHEVER SCREEN OF A CLASS WAS STORED (WO-3.3). The
      preference cannot hold `assignments` in the first place: src/views.js writes every class
      screen down as `class`, so nothing can be sitting there to restore. Asking isClassScreen()
      rather than comparing to `class` is the belt to those braces, and it is what makes the owner's
      rule survive a document restored from a browser that stored something else — a class opens on
      Attendance every time, including after a reload.
    */
    views.showView(views.isClassScreen(views.savedView()) && classes.getSelectedClassId()
      ? 'class' : 'home');
    /* The class bar and the term nav, drawn from the document that just came out of IndexedDB.
       Boot is the only place they are drawn from outside src/classes.js and the two chains above:
       every other change to a class is made inside that module, which redraws its own header. */
    classes.refreshClassBar();
    /* The home screen and — if that is where this browser left off — the open class's working
       surface, from the same document and the same open-class preference the bar just resolved, so
       nothing on the first paint can disagree about which class is open. Boot is the only place any
       of the three is drawn from outside the chains above. */
    attendance.resetRegistry();
    afterClassChange();
    /* And whose planbook this is. It comes out of the year document rather than out of this
       browser's preferences (src/teacher.js), so it is read here rather than beside presentation
       mode above. */
    teacher.refreshHeaderIdentity();
    document.getElementById('loadingScreen').classList.add('hidden');
    /* AFTER the loading screen comes down, and not awaited (WO-7.5): the header's sync button, and
       on a device that has opted into sync, Google's library loaded ready for the button's tap —
       and nothing asked of it. WO-7.5 made a "silent" sign-in renewal here; WO-7.10 took it out,
       because Google's token client has no silent path and the renewal was a sign-in window with no
       tap behind it (blocked on the laptop, opened over the app on the iPad). A sign-in is asked for
       only by a tap now. It must never stand between a teacher and her registry — the app is on the
       glass before Google's script is even requested, offline included. On a device that never
       opted in it paints the button hidden and returns, so the header is exactly what it was. */
    syncButton.start();
  } catch (e) {
    showBootFailure(e);
  }
});

function showBootFailure(e) {
  console.error('Planbook: the year document could not be opened, so the app did not start. '
    + 'Cause:', e);
  const spinner = document.querySelector('#loadingScreen .spinner');
  const status = document.getElementById('loadingStatus');
  const box = document.getElementById('loadingError');
  const detail = document.getElementById('loadingErrorDetail');
  if (spinner) spinner.classList.add('hidden');
  if (status) status.classList.add('hidden');
  if (box) box.classList.remove('hidden');
  /* The store's own message, minus the `store:` prefix that is for the console. It names the
     year and the reason, which is the difference between a teacher who can say what happened
     and one who can only say it didn't work. */
  if (detail) detail.textContent = String(e && e.message ? e.message : e).replace(/^store:\s*/, '');
  announce('Planbook could not open its storage on this device and has not started.');
}

/*
  IS THIS SCREEN STILL THE ONE THE WORKER SERVES (WO-8.11), and the two readings below sit ABOVE the
  registration for the reason the first of them states: `controller` has to be read BEFORE
  `register()` is ever called.

  THE CASE, found on 2026-08-16. sw.js uses skipWaiting + clients.claim, so a new worker takes over
  the moment it activates and deletes every older shell cache — and it does not re-render an open
  window. The document on screen was fetched before the swap. For exactly one launch the build line
  below therefore names the NEW cache while every pixel came from the OLD one, and both statements
  are true of different things: Cache Storage answers what the device has STORED, never what this
  window was BUILT FROM. It cost WO-3.24 three readings of one legend row on the installed iPad, two
  of them spent diagnosing the device from the desk against a build line that was reporting
  honestly. A support surface that can be confidently wrong during an update is worse than one that
  admits it cannot tell, and the About modal invites the teacher to forward that screen.

  THE ROUTE, because WO-8.11 left the choice open and this is where it is taken. This is the
  page-side one: skipWaiting stays, sw.js is untouched apart from the CACHE bump every src/ change
  owes it, and nothing here asks the worker anything — `controllerchange` is a window event and the
  page can answer the whole question on its own, the same way the build line reads Cache Storage
  rather than postMessaging the worker. The other route on the table was to drop skipWaiting and
  tell the teacher an update is ready, which is what the standing comment at the foot of sw.js
  suggests, and it was NOT taken for three reasons. It changes WHEN a device gets a fix, in the one
  file WO-8.7's white-screen scar lives in, to report a fact the page can already observe. It
  reaches for an update POLICY — auto-reload, prompt, defer — that this work order puts out of
  scope, and a report is not a policy. And that comment is conditional on something that has not
  happened yet: it says to drop skipWaiting when the first dynamic import() or lazily-fetched
  template arrives, because only then can an immediate takeover mix two versions inside one running
  app. Every shell module is still a static import resolved at boot, so the boot-time guarantee
  holds and the honest change is to say what the window IS, not to change what the worker DOES.

  THE TRAP, and it is the whole reason HAD_CONTROLLER_AT_BOOT exists. `controllerchange` fires when
  a worker claims a page that never had a controller — a FIRST INSTALL — exactly as it fires when a
  new worker replaces an old one. Keying off the event alone would put a warning about staleness in
  front of every teacher on the day she installs Planbook, when the document she is looking at came
  fresh off the network and is the newest thing there is. A page that booted UNCONTROLLED cannot be
  stale; only one that booted controlled and then had its controller swapped is.
*/
const HAD_CONTROLLER_AT_BOOT = 'serviceWorker' in navigator
  && !!navigator.serviceWorker.controller;
/* Read by paintBuildLine() below. It is a fact about THIS DOCUMENT and not a second claim about the
   build: the version on that line is still Cache Storage's answer and nothing else's. */
let renderedFromAnOlderBuild = false;
if ('serviceWorker' in navigator) {
  let controlled = HAD_CONTROLLER_AT_BOOT;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    /* The first claim of a page that booted uncontrolled is the install. Every claim after that one
       is a replacement, and a replacement means the markup on screen predates the worker now
       serving it — which is the one thing this flag says. */
    if (controlled) renderedFromAnOlderBuild = true;
    controlled = !!navigator.serviceWorker.controller;
    /* And the second reader of the flag (WO-8.17): the banner under the header. It reads the flag
       rather than the event, so the first-install trap above is kept out of it by the same line
       that keeps it out of About — there is no second test of "was this a replacement" to drift. */
    refreshUpdateBanner();
  });
}

/* The service worker, which is what makes an installed Planbook open with the network off.
   Three things about the few lines below:

     - It registers from here rather than from a <script> in index.html so that the load order
       stays stated in one file, and it is deliberately NOT in install-banner.js: caching the
       shell and nagging about the home screen are two concerns that happen to share a reason.
     - './sw.js' resolves against the document, not against this module, which is exactly what
       is wanted — a worker's scope is its own directory, so sw.js has to sit at the root to
       control the pages above src/ (src/README.md).
     - Registration is deferred to `load`. Fetching and precaching the whole shell competes
       with the first paint otherwise, and on an iPad that is the difference a teacher feels
       when she opens the app as the bell rings.

   A failure here is logged and swallowed: no service worker means no offline, which is bad,
   but it must never be the reason the app does not start. `file://` is the usual cause, and
   the message says so because that is the mistake every local run makes once. */
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch((e) => {
      console.error('Planbook: the service worker did not register, so the app will not work '
        + 'offline. A service worker cannot register from file:// — serve the folder over '
        + 'http instead. Cause: ' + e.message);
    });
  });
}

/*
  AN OPEN APP LOOKS FOR AN UPDATE WHEN IT COMES BACK ON SCREEN, AND OFFERS IT ONCE IT HAS ONE
  (WO-8.17).

  THE CASE. The registration above runs once, on `load`, and a browser looks for a new worker only
  when a page loads. So a laptop window left open across a deploy never looked; an iPad resumed from
  the background never looked either, because iOS brings a backgrounded app back without loading a
  document at all; and even a relaunch showed the old build once, because the shell comes out of the
  cache and the update is found during that launch. WO-8.11's amber line in About reports the last of
  those, but only to someone who opens About. On 2026-09-26 v132 went live and neither device moved
  on its own.

  WHAT THIS ADDS, AND WHAT IT LEAVES ALONE. A CHECK — `registration.update()` when the page comes
  back to `visible` — and an OFFER once the check has found something: a strip under the header with
  a Reload control. skipWaiting stays, with every one of the three reasons the WO-8.11 block above
  gives, so the check needs no "waiting" worker to prompt about: a new worker found here installs,
  takes over, and fires the `controllerchange` that block already reads, and the flag it sets is the
  whole of what the strip asks.

  TWO RULINGS, both the owner's, 2026-09-26. OFFER, NEVER RELOAD BY ITSELF: a reload with a modal
  open throws away an outreach draft or a half-filled form, and the strip costs one tap — so there is
  no automatic reload when idle either, and nothing here needs a definition of "nothing is open".
  AND HIDDEN IN PRESENTATION MODE: it carries no student data, so hiding it is about noise on a
  projector rather than disclosure, and it comes back when the mode is turned off because the newer
  build is still waiting. The strip asks src/supports.js's presentationMode() and holds no opinion
  of its own about the mode.

  THE THROTTLE. A teacher flicking between apps would refetch sw.js on every return, so a check runs
  at most once in UPDATE_CHECK_EVERY_MS. The clock is Date.now() and nothing else, which is also what
  lets tools/verify/worker-takeover.mjs step past the window without waiting five minutes for it.
  The first return after a launch always checks: the launch's own navigation looked a moment ago,
  and one extra fetch of a small file is cheaper than a rule about which looks count.

  A FAILED CHECK IS SILENT. Offline, a dev server that is down, a registration that is not there yet
  because `load` has not fired — none of those is something a teacher can act on, and the next
  return tries again.
*/
const UPDATE_CHECK_EVERY_MS = 5 * 60 * 1000;
const UPDATE_BANNER_ID = 'updateBanner';
let lastUpdateCheckAt = -Infinity;
/* Once per document. The strip coming back after presentation mode is turned off is not news, and
   the flip announces itself. */
let updateAnnounced = false;

function checkForUpdate() {
  const now = Date.now();
  if (now - lastUpdateCheckAt < UPDATE_CHECK_EVERY_MS) return;
  /* Stamped when the check is ATTEMPTED, not when it succeeds, so an iPad with no network is not
     asked again on every app switch. */
  lastUpdateCheckAt = now;
  try {
    navigator.serviceWorker.getRegistration()
      .then((registration) => (registration ? registration.update() : null))
      .catch(() => {});
  } catch (e) { /* silent, for the reason above */ }
}

if ('serviceWorker' in navigator) {
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') checkForUpdate();
  });
}

/* Paint the strip from the two facts it depends on. Called from the `controllerchange` listener
   above and from flipPresentationMode(), which are the only two moments either fact can change. */
function refreshUpdateBanner() {
  const el = document.getElementById(UPDATE_BANNER_ID);
  if (!el) return;
  const show = renderedFromAnOlderBuild && !supports.presentationMode();
  el.classList.toggle('hidden', !show);
  if (show && !updateAnnounced) {
    updateAnnounced = true;
    announce('A newer version of Planbook is ready. Reload when you are ready to use it.');
  }
}

/*
  The strip's Reload. The store already flushes on `visibilitychange` and `pagehide`, and neither is
  relied on here: a reload fires `pagehide`, but an IndexedDB write STARTED at `pagehide` can be cut
  off by the unload (src/store.js says so where it listens), so this waits for the write to land and
  only then reloads. flush() never rejects, which is why there is no catch between the two.

  Disabled on the first tap, because a second tap during the flush would queue a second reload
  behind the first for no benefit. The reload IS a sign-out from Google Drive, on every device: the
  token is memory-only. From WO-7.5 until WO-7.10 an opted-in device renewed it at launch without a
  tap; that renewal opened a Google window over the app on the iPad and was taken out, so the
  header's sync button reads freshness after the reload and its next tap signs in and syncs.
*/
async function reloadForUpdate(button) {
  if (button) button.disabled = true;
  await store.flush();
  window.location.reload();
}

/*
  WHICH BUILD THIS DEVICE IS ACTUALLY RUNNING — the last line of the About modal (WO-8.10).

  IT LIVES BESIDE THE REGISTRATION ABOVE AND NOT IN A MODULE OF ITS OWN, which is the one place
  this file departs from src/README.md's "one concern per file". A new src/*.js has to join sw.js's
  SHELL list and bump CACHE in the same commit (sw.js's own rule 2), and this work order may not
  edit sw.js at all: its cache name is the fact being reported, and a change that edits both the
  fact and the report of it can agree with itself while being wrong. So it goes where the shell's
  caching already lives — the comment above says registration is here rather than in
  install-banner.js because caching the shell and nagging about the home screen are two concerns,
  and this is the first concern, read back.

  WHY A CACHE NAME AND NOT A VERSION NUMBER. After a deploy the only way to learn whether the
  installed iPad took the new shell was Safari Web Inspector over USB from a Mac, which is a
  procedure nobody runs in September. And the useful question is not which version: sw.js uses
  skipWaiting + clients.claim, so `activate` deletes every older shell cache — and since WO-8.18 so
  does every launch, because on iOS `activate` has been seen not to finish, and sw.js now reads only
  its own cache, so an old one left behind is wasted space rather than the build on screen.
  ONE CACHE IS THE HEALTHY STATE. More than one means `activate` did not finish and the app may be
  serving a mix — the failure that actually breaks a screen, and the one a version string typed
  into index.html would hide, because it would report the new name while the old cache sat beside
  it. Nothing here may become a constant: the line is generated from caches.keys() every time the
  modal opens, and no file in this app but sw.js contains a versioned cache name.

  It reads from the page and never from the worker — no postMessage, no registration inspected, no
  network request. Cache Storage is a window API and answers the whole question on its own.
*/
const BUILD_LINE_ID = 'buildCaches';
/* Every cache this app has ever made is `planbook-shell-<version>` (sw.js). The filter is the
   prefix rather than a list, so a cache from a future version — the one this line exists to
   catch — is named rather than hidden, and a cache belonging to something else on the origin is
   not reported as Planbook's. */
const SHELL_CACHE_PREFIX = 'planbook-shell-';

/* Written with textContent and one created <strong>, never innerHTML: these strings come out of
   Cache Storage, which anything on this origin can write into, and a cache name is not markup. */
function buildLine(el, warn, parts) {
  el.textContent = '';
  el.classList.toggle('warn', warn);
  parts.forEach((part) => {
    if (typeof part === 'string') { el.appendChild(document.createTextNode(part)); return; }
    const strong = document.createElement('strong');
    strong.textContent = part.name;
    el.appendChild(strong);
  });
}

/*
  Called before the About modal opens, never after — a modal that opens and then fills in is a
  modal that flickers, which is the reason `data-year-picker` is not `data-modal-open="yearModal"`
  (the header comment at the top of this file). It resolves in every path including a rejection, so
  the caller opens the panel either way.

  A BLANK LINE WOULD READ AS "NO CACHES", which is a different fact and a wrong one, so each of the
  six states says which one it is. Two of them are failures to answer rather than answers:
  `window.caches` is undefined on a non-secure origin, and the read can reject in a private window.
  Neither takes the amber (src/shell.css says why) — the caution palette still has to mean exactly
  one thing, and WO-8.11 is what makes that one thing a sentence rather than a count: YOU MAY BE
  LOOKING AT AN OLD PLANBOOK, AND QUITTING IT FROM THE APP SWITCHER IS THE FIX. More than one stored
  copy is one way to arrive there — the update did not finish — and a screen older than the worker
  serving it is the other, the update having finished after this window was drawn. The teacher's
  next move is the same in both, which is what keeps it one meaning. The three that stay grey ask
  nothing of her: two cannot answer at all, and the third settles itself.

  THE SIXTH STATE IS THE ONLY ONE THAT IS NOT A READING OF CACHE STORAGE (WO-8.11). It comes off
  renderedFromAnOlderBuild above, and it is asked ONLY inside the one-cache branch. Not in the
  more-than-one branch, because that line already prescribes the same action and names the worse
  fault, and a caveat bolted onto it would make the amber say two things at once while making the
  longest line here longer. And not in the three above it, because the action this state names is
  "quit Planbook from the app switcher", which presupposes an installed app on a device holding its
  shell — precisely what those three say is not the case.
*/
async function paintBuildLine() {
  const el = document.getElementById(BUILD_LINE_ID);
  if (!el) return;

  if (!window.caches || typeof window.caches.keys !== 'function') {
    buildLine(el, false, ['This browser will not let Planbook see its own stored copies, so it '
      + 'cannot tell you which build it is running. That is not the same as none being stored.']);
    return;
  }

  let names;
  try {
    /* Left in the order Cache Storage answers rather than sorted: that order is roughly the order
       they were made, so on the two-cache screen the survivor of a finished update reads last. */
    names = (await window.caches.keys()).filter((n) => n.indexOf(SHELL_CACHE_PREFIX) === 0);
  } catch (e) {
    buildLine(el, false, ['Planbook could not read its stored copies on this device, so it cannot '
      + 'tell you which build it is running. That is not the same as none being stored. The '
      + 'browser said: ' + String(e && e.message ? e.message : e)]);
    return;
  }

  if (!names.length) {
    buildLine(el, false, ['No copy of Planbook is stored on this device yet, so it will not open '
      + 'without a network. If it was just installed or just updated, opening it again in a minute '
      + 'usually settles that.']);
    return;
  }

  if (names.length === 1) {
    /* One stored copy, and a document this worker did not serve (WO-8.11). It names ONE version —
       the stored one — and says the screen is older than it, rather than putting two version
       strings side by side that a teacher has no way to rank. THE REFRESH CLAUSE IS NOT PADDING:
       pulling the page down is what was tried on the iPad on 2026-08-16 and it did not clear this,
       because the document comes back THROUGH the same controller. Only a relaunch drops it. */
    if (renderedFromAnOlderBuild) {
      buildLine(el, true, ['⚠ This screen is older than the copy of Planbook stored on this device. '
        + 'The update finished while the app was open: what is stored now is ', { name: names[0] },
        ', and what you are looking at was built from the copy before it. Quit Planbook from the '
        + 'app switcher and open it again — pulling down to refresh does not clear this.']);
      return;
    }
    /* The healthy line, and WO-8.11 added NOTHING to it on purpose: it is read in one glance, and a
       caveat attached to the case that happens every time is a caveat nobody reads in the case that
       happens once. */
    buildLine(el, false, ['Running from ', { name: names[0] },
      ' — one stored copy on this device, which is what it should be.']);
    return;
  }

  /* The line the whole feature is for. It names every one of them, and it says the number out
     loud: a teacher who reads "more than one" forwards the screen, and one who reads two cache
     names and no sentence shrugs at it. */
  const parts = ['⚠ More than one copy of Planbook is stored on this device: '];
  names.forEach((name, i) => {
    if (i) parts.push(i === names.length - 1 ? ' and ' : ', ');
    parts.push({ name });
  });
  parts.push('. The last update did not finish, so parts of what you are looking at may still be '
    + 'coming from the older one. Quit Planbook from the app switcher and open it again — if this '
    + 'line still names more than one, send this screen to whoever set Planbook up.');
  buildLine(el, true, parts);
}

/*
  A READ SEAM FOR tools/verify-shell.mjs, and the one decision on this page that reversed a
  standing plan — so it is written out at length rather than left as a surprise.

  WO-1.2 put this here as a console seam, because that build had no store and the five save states
  and the live region were reachable no other way. Every comment on it, in this file and in
  plans/verification-tooling.md, said it would go when the component shelf went. WO-1.10 removed the
  shelf and KEPT this, deliberately.

  WHY. What accumulated on it between WO-1.4 and WO-1.9 is not a set of buttons with no home — it is
  the way the harness READS the app's own answers: which class and which term are open, what a
  document holds after six classes were created through the real form, what src/supports.js answers
  about visibility, what came back out of IndexedDB after a reload. Every acceptance line is
  still DRIVEN through the controls a teacher touches; this is only how the result is inspected.
  Delete it and the harness needs its own copy of "resolve the stored id against the document", its
  own parser, and its own copy of the visibility rule — where each one could agree with itself
  perfectly and disagree with the app, which is the exact failure every one of these entries exists
  to prevent. Roughly three quarters of a 200-check run reads through here. The alternative
  was not a smaller seam, it was a suite of announced SKIPs, which
  plans/verification-tooling.md calls out by name: a run that is mostly skips proves nothing.

  WHAT WENT INSTEAD: the entries whose only caller was the shelf. showSaveState and demoSaveCycle
  are gone from here and demoSaveCycle is gone from src/save-indicator.js — src/store.js paints the
  chip on every real write now, and the harness reads #saveIndicator off the page.

  THE RULE THAT HAS NOT CHANGED, and it is the one that matters: nothing in the app may read
  `window.planbook`. It is a one-way window for a tool, not a bus. A module that needs another
  module imports it, and the day something in src/ reaches for this object the seam has become
  architecture and should be deleted instead.

  getPref/setPref have a second reason to be here: setPref refusing an undeclared key IS the check
  behind "no planbook_ key holds anything but a UI preference", and nothing on screen can be made to
  attempt an undeclared write.
*/
window.planbook = {
  announce, openModal, closeModal, getPref, setPref, store,
  /* `backup` is here for a reason the others are not: a page cannot be handed a real file by a
     script, so no harness can put one through the file input or the drop target. Everything
     after the read is the same code either way, and backup.restoreFromText() is that seam —
     tools/verify-shell.mjs drives the round trip, the refusals and the confirm through it. The
     real file paths stay owed to a human on an iPad. */
  backup,
  /* `frontDoor` joined at WO-8.16, for the reading reason `firstRun` gives: the door is driven by its
     real control, and what no page can show is the answer for a host it is not served from — the
     loopback-only skip flag asked about the deployed origin — or for a browser it is not. */
  frontDoor,
  /* `classes` joined at WO-1.6, and unlike the others it is NOT here because the feature is
     unreachable — every control it owns is on the page and a teacher can touch all of them. It is
     here so tools/verify-shell.mjs can READ the answers: which class and which term are open, what
     a term id looks like, and what a document holds after six classes have been created through
     the form. The acceptance lines are driven by clicking the real controls; this is how the
     result is inspected without a second copy of the resolution logic in the harness. Nothing in
     the app reads window.planbook — see the block above for why the seam outlived the shelf. */
  classes,
  /* `categories` joined at WO-3.1, and for the reading reason `classes` gives rather than a driving
     one: every control this feature has is a button or a field in #categoriesModal and a teacher
     can touch all of them. What no click can show is the pair of claims WO-3.4 and WO-3.5 will be
     built on — what weightTotal() makes of a set of weights, and whether isProvisional() agrees
     with the banner on screen. Asking the module is the only way to tell a build where the banner
     is computed from the exported arithmetic from one where the banner does its own sum and the
     export is decorative, and a harness carrying its own copy of that sum could agree with itself
     and disagree with the app. Nothing in the app reads window.planbook — see the block above for
     why the seam outlived the shelf. */
  categories,
  /* `gradeEngine` is pure and has no screen in WO-3.4. The browser verifier reads its answers
     through this seam so the worked cases exercise the shipped module rather than a second copy
     of the arithmetic in the harness. */
  gradeEngine,
  /* `gradingMode` joined at WO-3.31, for the reading reason `categories` gives: every control it has
     is a pill or a button a teacher can touch, and tools/verify-shell.mjs touches them. What no click
     can show is that the confirmation's figures are the engine's — previewModeChange() is the whole
     dialog as data, read beside classGrade() and letterFromPercentage() asked directly. */
  gradingMode,
  /* `letterScale` joined at WO-3.2, and for the reading reason `categories` gives rather than a
     driving one: every control this feature has is a pill, a field or a button in #letterScaleModal
     and a teacher can touch all of them. What no click can show is the work order's first acceptance
     line — that a boundary of 89.5 makes 89.5 an A and 89.49 the band below — because nothing in
     this app displays a grade yet, and building a preview over student data to demonstrate it is
     what WO-3.2 forbids. So tools/verify-shell.mjs types the boundary through the real field and
     then asks letterFor() and scaleFaults(), which is the only way to tell a build where the ranges
     on screen come from the exported mapping from one where the panel does its own arithmetic and
     the export WO-3.4 will import says something else. Nothing in the app reads window.planbook —
     see the block above for why the seam outlived the shelf. */
  letterScale,
  /* `signals` joined at WO-4.1, and its reason is `gradeEngine`'s rather than the reading reason
     `classes` gives: the evaluator is a pure function over a document with NO SCREEN AT ALL in this
     work order — the concern and praise lists are WO-4.2's and WO-4.3's, and "the UI lists" is named
     in that work order's Out of scope in as many words. So the only way to ask whether one pass
     returns both directions, or whether one student can be on both lists with different sentences, is
     to ask the module. A harness that built its own hits would be checking its own arithmetic.
     `signalSettings` is here for the reading reason instead: every control that panel has is a field
     or a button a teacher can touch, and tools/verify-shell.mjs touches them — what no click can show
     is that the RESET deleted the keys rather than writing twenty-two numbers into the document, and
     those two builds look identical on screen and evaluate identically today. Nothing in the app
     reads window.planbook — see the block above for why the seam outlived the shelf. */
  signals, signalSettings,
  /* `signalsView` joined at WO-4.2, and its reason is `calendarView`'s: every control on that
     screen is a button, a chip or a <select> a teacher can touch and tools/verify-shell.mjs touches
     them. signalsModel() is the same build-it / hand-it-over split — the whole of what is on screen
     as data, with no DOM between the readers and it — and what it answers is the claims a rendered
     list cannot be asked cleanly: which student leads, which rule leads on a row, which hits rode
     along as tags, and whether the pass ran at all while presentation mode is on. That last one is
     the one no markup can settle, because a screen that built the list and then hid it and a screen
     that never built it look identical from the outside, and the difference is whether a ranked
     list of named students in trouble exists in the page at the moment the projector is on. Nothing
     in the app reads window.planbook — see the block above for why the seam outlived the shelf. */
  signalsView,
  /* `assignments` and `screenNav` joined at WO-3.3, and for the reading reason `classes` gives
     rather than a driving one: every control either feature has is a button, a field or a segment
     on a real screen, and a teacher can touch all of them. Two things no click can show. The first
     is what a DUPLICATE actually wrote — that the copy carries the target class's own ids and that
     `scores` grew no column for it. The list shows only part of the difference between this build
     and the naive one that carried the source's `categoryId` across a class boundary. When the
     target has a category of the same name, this build files the copy under it and the naive copy
     sits under "Not in a category", so the two land in different groups. When the target has no
     such category, both sit under "Not in a category" and look identical there. In neither case
     does the list show the ids or the missing column. The second is the breadcrumb rule: WO-3.7
     owns the per-student detail, so there is no screen today from which a name can be set and then
     left, and setDetailBreadcrumb() through this seam is the only way to ask whether a name set with
     no detail open stays off the strip. Nothing in the app reads window.planbook — see the block
     above for why the seam outlived the shelf. */
  assignments, screenNav,
  /* `scores` joined at WO-3.5, and for the reading reason `classes` gives rather than a driving one:
     every control this screen has is an input, a button or a segment a teacher can touch. What no
     click can show is the SHAPE of what a keystroke wrote — acceptance line 4 is that clearing a cell
     removes the key entirely rather than storing `{ v: null }` with no flag, and a cleared cell and a
     cell holding a null look identical on screen and grade identically too. So the harness types
     through the real field and then reads `scores` off the document to tell the two apart. Nothing in
     the app reads window.planbook — see the block above for why the seam outlived the shelf. */
  scores,
  /* `heldColumn` joined at WO-3.46, for the reading reason `gradingMode` gives: every control it has
     is a button a teacher can touch, and tools/verify-shell.mjs touches them. What no click can show
     is that the confirm's names and figures are the engine's — holdPreview() is the whole dialog as
     data, read beside classGrade() asked directly after the write. Nothing in the app reads
     window.planbook — see the block above for why the seam outlived the shelf. */
  heldColumn,
  /* `termRecord` joined at WO-3.72, and its reason is `gradeEngine`'s and `mergeFields`': the module
     is a writer and six readers with NO SCREEN AT ALL in that work order — the bar and the dialog are
     WO-3.73 — so there is no control a harness could tap to make it answer. What has to be asked is
     what a recording actually wrote and whom the comparison reports after a score, a weight, a scale
     or a drop count moves, and a harness that compared grades for itself would be checking its own
     arithmetic. Nothing in the app reads window.planbook — see the block above for why the seam
     outlived the shelf. */
  termRecord,
  /* `termRecordView` joined at WO-3.73, for `heldColumn`'s reading reason: every control it has is
     a button a teacher can touch, and tools/verify-shell.mjs touches them. What no click can show is
     which form the dialog chose and that its rows are the readers' — termRecordModel() and
     termRecordBarModel() are the dialog and the bar as data. Nothing in the app reads
     window.planbook — see the block above for why the seam outlived the shelf. */
  termRecordView,
  /* `detail` joined at WO-3.7, and its reason is src/backup.js's and src/attendance-report.js's
     rather than the reading reason `classes` gives: a page cannot be handed a real file by a script
     and no harness can open a print dialog or read what came out of a spreadsheet. detailModel() and
     studentCsv() are the same build-it/hand-it-over split those two use — a model in, bytes out,
     with no DOM anywhere between them — so the BOM, the CRLF endings, the section headers and a
     non-ASCII surname can be asserted character by character. "The CSV opens cleanly in a
     spreadsheet, including a name with a non-ASCII character in it" is otherwise a claim nobody can
     check without a spreadsheet. Nothing in the app reads window.planbook — see the block above for
     why the seam outlived the shelf. */
  detail,
  /* `gradesReport` joined at WO-3.9, and its reason is `detail`'s and `attendanceReport`'s rather
     than the reading reason `classes` gives: a page cannot be handed a real file by a script, and
     no harness can open a print dialog or read what came out of a spreadsheet. gradesRecord() and
     gradesCsv() are the same build-it/hand-it-over split those two use — a model in, bytes out,
     with no DOM anywhere between them — so the row order, the column order, the marks in every cell
     and the BOM can be asserted character by character. "The CSV opens cleanly in a spreadsheet,
     with its rows and columns in the same order as the printout" is otherwise a claim nobody can
     check without a spreadsheet and a printer. Nothing in the app reads window.planbook — see the
     block above for why the seam outlived the shelf. */
  gradesReport,
  /* `roster` joined at WO-1.7, for the same reason `classes` did and with one addition. The
     acceptance lines are driven by typing into the real paste box and clicking the real controls;
     this is how the result is READ — what the document holds, how a line was split — without a
     second copy of the parser living in the harness where it could agree with itself and disagree
     with the app. parseRosterLine() is exported for that reason and for no other: nothing in the
     app calls it from outside src/roster.js. */
  roster,
  /* `rosterImport` joined at WO-1.23, and for ONE reason rather than `roster`'s two: every control
     it owns is on the page and tools/verify-shell.mjs drives all of them, file input included — a
     page cannot be handed a File by a script, but it can be handed a DataTransfer holding one,
     which is what the picker delivers. What no control can answer is the acceptance line about
     reading back what src/attendance-report.js WRITES: that file is eight columns of attendance,
     not eight columns of contacts, so the import would rightly refuse it, and a second CSV reader
     living in the harness could agree with itself while this one mangled every file. So exactly one
     function is here, readCsvRows(), and it reads. Nothing in the app reads window.planbook — see
     the block above for why the seam outlived the shelf. */
  rosterImport,
  /* `attendance` joined at WO-2.1, and like `classes` it is NOT here because the feature is
     unreachable — every control it owns is on the page and a teacher can touch all of them. It is
     here so tools/verify-shell.mjs can READ the answers: what the document holds after a class has
     been marked, what stateOf() calls a class that has no record, and what today's date is
     according to the app rather than according to the harness. The acceptance lines are driven by
     tapping the real buttons; this is how the result is inspected without a second copy of "is
     this class taken" living in the harness, where it could agree with itself and disagree with
     the app — which is the exact failure the three states exist to prevent. Nothing in the app
     reads window.planbook — see the block above for why the seam outlived the shelf. */
  attendance,
  /* `attendanceReport` joined at WO-2.6, and its reason is the one src/backup.js's entry gives
     rather than the reading reason `attendance` gives: a page cannot be handed a real file by a
     script, and no harness can open a print dialog or read what came out of a spreadsheet. What it
     CAN do is ask for the text — recordCsv() is that seam, the same split buildBackup() has, and it
     takes a record and returns bytes with no DOM anywhere in it. "The CSV opens cleanly in a
     spreadsheet with dates as columns" is otherwise a claim nobody can check without a spreadsheet.
     Nothing in the app reads window.planbook — see the block above for why the seam outlived the
     shelf. */
  attendanceReport,
  /* `passes` joined at WO-2.8, and for the reading reason `attendance` gives rather than for a
     driving one: both pass controls are buttons on the registry and a teacher can touch all of
     them. What no click can show is the half this work order is about — whether an open pass is in
     the DOCUMENT or only in a module variable — so tools/verify-shell.mjs reads openPassesIn() and
     passesIn() straight off a document it reloaded, which is the only way to tell the shipped build
     from the one that copied Roll Call!'s `activePasses`. Nothing in the app reads window.planbook
     — see the block above for why the seam outlived the shelf. */
  passes,
  /* `passHistory` joined at WO-2.9, and for a driving reason rather than a reading one: both of its
     views are reached by tapping, and tools/verify-shell.mjs taps them — what it is here for is the
     ONE path no control can produce, which is opening a student's own trips while presentation mode
     is on. In the app that door is text rather than a button precisely so that it cannot be tapped,
     and the check that proves the refusal is real has to ask the module directly, the same way
     WO-2.11's cancel gate is asked about a pass that has already been returned. Nothing in the app
     reads window.planbook — see the block above for why the seam outlived the shelf. */
  passHistory,
  /* `calendar` joined at WO-2.3, and for the reading reason `attendance` gives. Every control the
     feature has is on a screen and a teacher can touch all of them; what no click can show is the
     claim the work order actually makes, which is about what is NOT in the document. "Authoring an
     event creates no attendance record" is answered by reading `events` and `attendance` off a
     document that was reloaded, and "delete the holiday and every class follows" is answered by
     asking coveringEvent() what covers a date after the row is gone — neither of which a harness
     can ask without a second copy of the covering rule, where it could agree with itself and
     disagree with the app. Nothing in the app reads window.planbook — see the block above for why
     the seam outlived the shelf. */
  calendar,
  /* `events` joined at WO-6.1, and for the READING reason `calendar` gives rather than a driving
     one: every control this panel has is a pill, a field or a button and tools/verify-shell.mjs
     taps all of them. What no click can show is the claim the acceptance lines actually make about
     a recurrence — that the twelve rows on screen are twelve INDEPENDENT entries rather than one
     rule drawn twelve times. Those two builds look identical on the list and differ only in what is
     in `doc.events`, so the harness reads the array through `store` and asks this module nothing
     that a teacher could not also ask by tapping. Nothing in the app reads window.planbook — see
     the block above for why the seam outlived the shelf. */
  events,
  /* `calendarDerived` joined at WO-6.2, and its reason is `signals`' rather than the reading reason
     `calendar` gives: this module has NO SCREEN AT ALL in this work order — the month grid is
     WO-6.3's and `src/calendar.js has no DOM` is said in that work order in as many words — so
     there is no control anywhere a harness could tap to make it answer. What has to be asked, and
     what no click could show even after WO-6.3 ships, is the pair of claims the acceptance list
     makes about ABSENCE: that a weekday with no record and no authored exception yields no
     per-class row at all, and that a review date comes back as a date and a student and nothing
     else and comes back as nothing whatsoever in presentation mode. A build that drew those
     correctly today and a build that carried the plan type in the record it draws FROM look
     identical on screen. Nothing in the app reads window.planbook — see the block above for why
     the seam outlived the shelf. */
  calendarDerived,
  /* `calendarView` joined at WO-6.3, and its reason is `detail`'s and `gradesReport`'s rather than
     the reading reason `calendar` gives: every control this screen has is a button a teacher can
     touch and tools/verify-shell.mjs touches all of them. calendarModel() is the same build-it /
     hand-it-over split those two use — the whole of what is on screen, as data, with no DOM
     between the readers and it — and what it answers is the pair of claims a rendered grid cannot
     be asked cleanly. "The class filter applies to derived items as well as authored ones" and "a
     derived due date moves with its assignment" are claims about which items are in which cells,
     and a check that read them out of markup would also have to be right about markup, which is how
     a correct build reddens over a class name. The harness reads this AND the DOM, so a model that
     is right about a grid nobody drew still fails. Nothing in the app reads window.planbook — see
     the block above for why the seam outlived the shelf. */
  calendarView,
  /* `glance` joined at WO-6.7, and its reason is `signals`' and `calendarDerived`'s rather than
     the reading reason `classes` gives: its five readers are pure functions over the open document
     and there is no control anywhere a harness could tap to make one answer — the page draws
     PANELS from them, and in this work order it draws exactly one, on a day nothing is pending.
     What has to be asked is the work order's own claim: that each reader hands back the engine's
     array and nothing of its own, so that the card's "N to grade", the card's "N need you" and the
     readers' lengths are one number, and that cutting a student from the fixture moves all three
     together. A build whose readers recomputed and a build whose readers called look identical on
     a quiet day, and the difference is the whole of the Traps line. Nothing in the app reads
     window.planbook — see the block above for why the seam outlived the shelf. */
  glance,
  /* `supports` joined at WO-1.8, and it is the one entry here whose reason is an ACCEPTANCE line
     rather than a convenience. The work order's claim is that support data is discreet by default
     and that one function decides it — so tools/verify-shell.mjs has to be able to ask that
     function what it answers, and to read a student's block back out of the document to prove a
     round trip, without keeping a second copy of either in the harness where it could agree with
     itself and disagree with the app. Nothing in the app reads window.planbook — see the
     block above for why the seam outlived the shelf. */
  supports,
  /* `presentation` joined at WO-1.9, and like `classes` it is NOT here because the feature is
     unreachable — the toggle is a button in the header a teacher can touch. It is here so
     tools/verify-shell.mjs can READ the mode without a second copy of the preference name in the
     harness, and can put it back afterwards: the acceptance lines are driven by clicking the real
     control, and a run that left the browser in presentation mode would quietly suppress the
     fixtures of every check after it. Nothing in the app reads window.planbook — see the
     block above for why the seam outlived the shelf. */
  presentation,
  /* `alertSound` joined at WO-2.29, and its reason is the one src/backup.js's entry gives rather
     than the reading reason `classes` gives: a headless browser cannot hear anything, and no check
     anywhere can assert that a room heard a beep. What it CAN be handed is what the audio path
     actually DID — alertSoundLog() is that seam, and an entry is written only after the oscillators
     have been constructed, connected and started, carrying how many of them there were. That is how
     a tone the preference SILENCED (an entry with no oscillators) is told from a threshold that
     stopped asking for one at all (no entry).

     AND THE SECOND FUNCTION IS HERE BECAUSE THE FIRST ONE WAS NOT ENOUGH, which the 2026-08-14 iPad
     run proved at this app's expense: alertSoundLog() read `played: true, oscillators: 10,
     state: "running"` throughout a failure in which the device made no sound, because a context
     created outside a gesture reports exactly that and plays to nothing. So alertAudioState()
     reports the MECHANISM the corrected unlock turns on — how many AudioContexts this page has ever
     constructed, whether the one it holds was born in a gesture, and whether it is still open —
     which is machine-checkable in the way audibility is not. WO-2.31 added the counts beside them
     (`interruptions`, `recoveries`, `wakeResumes`) for a reason worth knowing: a context that was
     interrupted and recovered twenty milliseconds ago reads identically to one that was never
     disturbed, so a harness that could only read `state` would be asserting against a window it has
     to win a race to see. Neither function closes the 👤 line.
     The switch itself is a button in the header a teacher can touch, and the harness taps it.
     Nothing in the app reads window.planbook — see the block above for why the seam outlived the
     shelf. */
  alertSound,
  /* `accommodationPrompt` joined at WO-3.8, for one acceptance line and not for convenience. Its
     visible controls are all reachable by a thumb and are driven that way; what a thumb CANNOT do
     is reach the reveal while presentation mode is on, because with the mode on the button is not
     drawn — and "it must not be reachable at all" is a claim about the guard rather than about the
     button. So the harness calls toggleAccommodationNames() straight through this seam with the
     mode on, which is the only way to ask whether the function refuses or whether the missing
     button was the whole of the protection. Nothing in the app reads window.planbook — see the
     block above for why the seam outlived the shelf. */
  accommodationPrompt,
  /* `log` and `logSheet` joined at WO-4.4, and their reasons are different from each other's.
     `log` is the model and its reason is `gradeEngine`'s: writeEntry() is a pure append and
     visibleEntriesFor() is a pure read, and what has to be asserted is what a tap ACTUALLY WROTE —
     that the record carries the seven fields docs/data-model.md names and no eighth, that a second
     entry is appended rather than the first being edited, and that a behavior entry is ABSENT from
     what a screen is handed while presentation mode is on rather than hidden inside it. A card that
     built the list and then styled it away and a card that never received it look identical from the
     markup, and the difference is the whole of the acceptance line. `logSheet` is here for the
     narrower reason src/pass-history.js's entry gives: one path no control can produce. With the
     mode on the card's entries are simply not there, so there is nothing to tap to find out whether
     the refusal is real, and studentLogCard() has to be called directly to ask.
     Nothing in the app reads window.planbook — see the block above for why the seam outlived the
     shelf. */
  log, logSheet,
  /* `mergeFields` joined at WO-5.1, and its reason is `signals`' and `calendarDerived`'s rather
     than the reading reason `classes` gives: the resolver is a pure function over a document and a
     draft with NO SCREEN AT ALL in this work order — the template editor is WO-5.2 and the send
     flow is WO-5.3 — so there is no control anywhere a harness could tap to make it answer. What
     has to be asked is the pair of claims the acceptance lines make about REFUSAL and about
     BLANKS: that every path in the refusal list comes back with a named error and nothing off the
     roster in the text, and that an unresolvable field leaves its token visibly intact and reports
     which field and which student. A build that resolved a plan and a build that refused one look
     identical from outside a function neither this build nor a teacher can reach any other way.
     Nothing in the app reads window.planbook — see the block above for why the seam outlived the
     shelf. */
  mergeFields,
  /* isInstalled() is here for one reason: the banner's whole behavior turns on it, and on a
     desktop there is no way to ask the question except by installing. */
  isInstalled, refreshInstallBanner,
  /* `auth` joined at WO-7.1, and its reason is `backup`'s rather than the reading reason `classes`
     gives: a page cannot be handed a real Google token by a script any more than it can be handed a
     real file. No headless browser has an account, a consent screen or a Google session, so the
     SUCCESS path of the whole feature is unreachable by clicking — and the states that matter most
     sit on the far side of it: a token in memory and in no storage, an expired token reading as
     signed out, a sign-out clearing it, a grant of the wrong scope refused. src/auth.js's
     acceptTokenResponse() is that seam and the GIS callback is its only caller in the app; the
     harness drives everything after it through here, and taps the two real buttons for the rest.
     THE TOKEN GETTER COMES WITH IT, and that is a deliberate acceptance rather than an oversight.
     A curated object would be the first entry here that hides part of its module, which is a worse
     precedent than the one thing it hides — and what it hides is available for at most an hour,
     only after a sign-in tap in this session (Connect in About, the header's sync button, or the
     first-run door Open from Google Drive), on an origin whose only script is this app, to
     anything that could equally have called Google itself. Nothing in the app reads
     window.planbook — see the block above for why the seam outlived the shelf. */
  auth,
  /* `driveSync` joined at WO-7.2, and its reason is `auth`'s carried one step further. A page
     cannot be handed a real Google token and it cannot be handed a real Google Drive either, so
     the success path of every transfer is unreachable by clicking — and unlike `auth`, this
     module exports NOTHING for a harness to stand in the middle of. It does not need to: every
     request goes through the page's own `fetch`, which tools/verify/drive-sync.mjs replaces for
     the length of its section, so the shipped code has no door in it at all and the whole state
     machine is still drivable. What this entry buys is the READING half that `classes` gives —
     what plan a set of three revs produces, what the bookmark now says, which sentence the
     teacher was shown — and one thing no click can reach: planFor() is where the conflict rule
     lives, and a build that keeps both copies and a build that silently overwrites one look
     identical from outside it until the day it matters. syncState() carries no token and no
     document, which is authState()'s shape and its argument. Nothing in the app reads
     window.planbook — see the block above for why the seam outlived the shelf. */
  driveSync,
  /* `templates` and `templatesView` joined at WO-5.2, and their reasons are the two this list
     already has rather than a third. THE MODEL is `mergeFields`': what the acceptance lines ask
     about is the collection — that a concern template and a praise template can exist for the same
     audience and are offered SEPARATELY, which is a claim about what `templatesFor()` hands back
     rather than about a row a teacher can see, and that the records survive a backup round trip,
     which is a claim about `templates[]` on a document that has been through a FILE. THE SCREEN is
     `calendarView`'s and `detail`'s: every control on it is a button a teacher can touch and
     tools/verify-shell.mjs touches all of them, and templatesModel() is the same build-it /
     hand-it-over split — the whole of what is on screen, as data, so "the preview shows unresolved
     fields visibly" can be asked of the model AND of the DOM, and a model that is right about a
     preview nobody drew still fails. Nothing in the app reads window.planbook — see the block above
     for why the seam outlived the shelf. */
  templates, templatesView,
  /* `outreach` and `outreachView` joined at WO-5.3, and their reasons are the two this list already
     has. THE MODEL is `mergeFields`': a `mailto:` URL is a pure function of a draft and there is no
     control anywhere that can be tapped to READ one — tapping the handoff hands the page to the
     operating system, which is the one thing a harness must not do, so the percent-encoding this
     work order's Traps line is about can only be asked of the function that produces it. THE SCREEN
     is `templatesView`'s: outreachModel() is the same build-it / hand-it-over split, so "a blocked
     draft cannot reach the handoff" can be asked of the model AND of the DOM, and a model that is
     right about a link nobody drew still fails. Nothing in the app reads window.planbook — see the
     block above for why the seam outlived the shelf. */
  outreach, outreachView,
  /* `contactHistory` joined at WO-5.4, and its reason is `logSheet`'s exactly: one path no control
     can produce. With presentation mode on there is no contact on the card to tap, so the two
     surfaces have to be called directly to find out whether the refusal is real — a card that built
     the list and styled it away and a card that never received it look identical from the markup.
     Nothing in the app reads window.planbook — see the block above for why the seam outlived the
     shelf. */
  contactHistory,
  /* `firstRun` joined at WO-7.9, for `auth`'s hostname reason rather than a driving one: every
     control it owns is on the page, but the arm that matters most — the iPad's LAN address, where
     only the backup door may be drawn — is a host no page can be served from in a harness.
     doorsFor() is the pure answer paint() draws for the page's own host, so asking it about the LAN
     address is asking the same function. Nothing in the app reads window.planbook — see the block
     above for why the seam outlived the shelf. */
  firstRun,
};
