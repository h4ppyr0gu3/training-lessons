# Session 6: Community Water-Point Log App

**Length:** 90 minutes (can split into two 60-minute sessions) · **Internet:** needed · **Outcomes:** AP6, AP5, AP3 · **Check:** A6 · **Video:** 6.5 (revision)

## Objectives

Learners can:

1. Plan an app from a real community job: checking the borehole, tap or well (AP2, AP6).
2. Use the **Clock** to fill in the date and time automatically (AP6).
3. Use a **Spinner** to choose the water point, and another to choose the status (Working / Slow / Broken) (AP6).
4. Use a **multi-line TextBox** for a note (AP3).
5. Use an `if` with **two conditions**: a note is needed only when the water point is Slow or Broken (AP3, AP6).
6. Save each check in **TinyDB**, newest first, and show the list. Tap a check to read it in full (AP5, AP6).
7. Say why a real water committee would use a shared database instead (AP5).

This session reuses everything from Sessions 4–5: list, variable, TinyDB, procedure. Repetition is the point.

Link back: this log lives only on one phone. A real water committee app would save checks in a shared database (as in the Databases topic) so every phone sees them, and keep photos of broken pumps in a storage bucket. See "Link back to Databases and Storage Buckets" after Part D.

## Materials

- Laptops, phones with Companion, internet, same Wi-Fi
- Paper prototype of the water-point app (Session 2)
- Handout: `../handouts/water-point-log-build-card.md` (one per group)
- A page from a water committee notebook, or a drawing of one
- Trainer: finished `WaterPointLog.aia` as backup / starter

## Timed plan

| Time | Activity |
|---|---|
| 0–10 min | Warm-up: who knows when the borehole broke? |
| 10–30 min | Designer: build the screen |
| 30–40 min | Blocks: the live clock |
| 40–65 min | Blocks: save a check, newest first |
| 65–75 min | Blocks: load on start, tap to read, clear |
| 75–85 min | Role-play test: one week of water-point checks |
| 85–90 min | Check for understanding, export |

## Trainer script

**Warm-up (0–10 min).**

> "When the borehole pump breaks, what happens? Women and children walk far for water. Someone tells the water committee. The committee asks: *When did it break? Was it slow before? How many times this year?* Often nobody knows, because nobody wrote it down."

Ask: *"If you check a water point, what would you write?"* Build this table on the board from their answers:

| Notebook column | Problem on paper | App part |
|---|---|---|
| Date and time | Forgotten, or written wrong | **Clock**: the phone fills it in |
| Which water point | Different names for the same place | **Spinner**: choose from a list |
| Status | "Bad", "not good", "spoilt"… everyone writes it differently | **Spinner**: Working / Slow / Broken |
| Note | Hard to read, page gets wet | **TextBox** (many lines) |
| Who checked | | **TextBox** (name or initials) |

> "With the app, everyone uses the **same names** for the water points and the **same three words** for the status. Then the committee can see clearly: *Borehole 2 was Slow on Monday, Slow on Wednesday, Broken on Friday.* That tells the fundi (repair person) a story."

> "Remember the herd book? This is the same idea. Each check is one line. All the checks are a list. We save the list in the box with a tag. Today the tag is `waterlog`."

## Hands-on activity

### Part A: Designer (10–30 min)

**Projects → Start new project.** Name: `WaterPointLog`. Screen1 **Title**: `Water Point Log`.

Add, top to bottom, and rename:

| Component (Palette) | New name | Properties |
|---|---|---|
| Label (User Interface) | `LabelNow` | FontSize 20 · Text: (empty) |
| Spinner (User Interface) | `SpinnerPoint` | ElementsFromString: `Borehole 1,Borehole 2,Village tap,School well,Water kiosk` (use your real village's water points) |
| Spinner (User Interface) | `SpinnerStatus` | ElementsFromString: `Working,Slow,Broken` |
| TextBox (User Interface) | `TextBoxChecker` | Hint: `Who checked? (name or initials)` |
| TextBox (User Interface) | `TextBoxNote` | Hint: `What did you see?` · **MultiLine**: ticked · Height: 120 pixels · Width: Fill parent |
| Button (User Interface) | `ButtonSave` | Text: `SAVE CHECK` · FontSize 20 · Width: Fill parent · BackgroundColor: Green |
| Button (User Interface) | `ButtonClear` | Text: `Clear` · BackgroundColor: Light gray |
| Label (User Interface) | `LabelCount` | Text: `Checks: 0` |
| ListView (User Interface) | `ListViewLog` | Height: Fill parent |
| Clock (Sensors) | `Clock1` | TimerInterval: 1000 · TimerEnabled: ticked |
| TinyDB (Storage) | `TinyDB1` | |
| Notifier (User Interface) | `Notifier1` | |

> Tip: to put Save and Clear side by side, drag a **HorizontalArrangement** (Palette → Layout) and drop both buttons inside it.

### Part B: The live clock (30–40 min)

The Clock "ticks" every 1000 milliseconds (1 second). Each tick, we show the time.

```
initialize global checks to  create empty list

when Clock1.Timer
do  set LabelNow.Text to  call Clock1.FormatDateTime
                               instant  call Clock1.Now
                               pattern  "dd/MM/yyyy HH:mm"
```

Pattern letters (case matters!):

| Pattern | Means | Example |
|---|---|---|
| `dd` | day | 05 |
| `MM` | month (**capital** M) | 03 |
| `yyyy` | year | the 4-digit year |
| `HH` | hour, 24-hour clock | 14 |
| `mm` | minutes (**small** m) | 45 |

> "Small `mm` is minutes, big `MM` is months. Mix them up and your log says the wrong date. Capitals matter, again!"

> "The app takes the time from the phone. If the phone's clock is wrong, the log is wrong. Check your phone's date and time is set to automatic."

### Part C: Save a check (40–65 min)

First the procedure that shows the list (same as the herd book), then the Save button. We build the line with one long `join`, inside `insert list item`.

```
to refreshList
do  set ListViewLog.Elements to  get global checks
    set LabelCount.Text to  join "Checks: "  length of list  list get global checks

when ButtonSave.Click
do  if  and  compare texts  SpinnerStatus.Selection  ≠  "Working"
             is empty  trim  TextBoxNote.Text
    then  call Notifier1.ShowAlert  notice "Slow or broken? Please write what you saw"
    else  insert list item  list   get global checks
                            index  1
                            item   join  LabelNow.Text
                                         " | "
                                         SpinnerPoint.Selection
                                         " | "
                                         SpinnerStatus.Selection
                                         " | "
                                         TextBoxChecker.Text
                                         " | "
                                         TextBoxNote.Text
          call TinyDB1.StoreValue  tag "waterlog"  valueToStore get global checks
          call refreshList
          set TextBoxNote.Text to ""
          call Notifier1.ShowAlert  notice "Check saved"
```

Explain:

- **`and`** (Built-in → Logic) is true only when **both** parts are true: the status is *not* Working **and** the note is empty. A Working borehole may be saved with no note. A Slow or Broken one needs a note, so the fundi knows what to fix.
- **`compare texts`** is in Text. Click the `=` on the block to change it to `≠` ("not equal").
- **`trim`** (Text drawer) removes spaces at the start and end. A note of only spaces counts as empty. (Remember `"john "` with the hidden space.)
- **`insert list item … index 1`** puts the new check at the **top**. Newest first, like the latest page of the notebook.
- We do **not** clear the checker's name: the same person may check several water points in one walk.

### Part D: Load, read in full, clear (65–75 min)

```
when Screen1.Initialize
do  set global checks to  call TinyDB1.GetValue
                               tag "waterlog"
                               valueIfTagNotThere  create empty list
    call refreshList

when ListViewLog.AfterPicking
do  call Notifier1.ShowMessageDialog
         message     ListViewLog.Selection
         title       "Water point check"
         buttonText  "OK"

when ButtonClear.Click
do  set TextBoxNote.Text to ""
```

> `ButtonClear` only clears the **typing box**, not the saved checks. The log should never be deleted by one tap. That is on purpose.

### Link back to Databases and Storage Buckets (say it during the role-play debrief)

> "Our log is a list in TinyDB, on one phone. If the checker loses the phone, the committee loses the log. In the Databases topic we would make it a **table**, one row per check. Look how the same three checks look as a table."

Show this on the projector in **DB Browser for SQLite** (Execute SQL tab), or write the table on the board:

```sql
CREATE TABLE water_checks (
  check_id    INTEGER PRIMARY KEY,
  checked_at  TEXT NOT NULL,
  water_point TEXT NOT NULL,
  status      TEXT NOT NULL CHECK (status IN ('Working', 'Slow', 'Broken')),
  checker     TEXT,
  note        TEXT
);
INSERT INTO water_checks (checked_at, water_point, status, checker, note) VALUES
  ('2026-12-14 07:30', 'Borehole 2', 'Working', 'AM', ''),
  ('2026-12-16 07:40', 'Borehole 2', 'Slow',    'AM', 'Handle is loose.'),
  ('2026-12-18 08:00', 'Borehole 2', 'Broken',  'AM', 'No water.');
SELECT checked_at, status, note
FROM water_checks
WHERE water_point = 'Borehole 2'
ORDER BY checked_at DESC;
```

Result:

| checked_at | status | note |
|---|---|---|
| 2026-12-18 08:00 | Broken | No water. |
| 2026-12-16 07:40 | Slow | Handle is loose. |
| 2026-12-14 07:30 | Working | |

> "See? **Newest first** in the app was `insert list item` at index 1. In the database it is `ORDER BY checked_at DESC`. The Spinner with three words is like the `CHECK` rule: the database refuses `Spoilt`."

If you try `INSERT INTO water_checks (checked_at, water_point, status) VALUES ('2026-12-18 09:00', 'Village tap', 'Spoilt');`, DB Browser shows an error containing `CHECK constraint failed: status IN ('Working', 'Slow', 'Broken')`, and nothing is saved.

> "In the database we write the date as year-month-day, `2026-12-18`, so that sorting puts the dates in the right order. The app shows day/month/year for people to read. And a photo of the broken handle? It goes in the **bucket**, and the row keeps its **key**, for example `waterpoints/borehole-2/2026-12-18-handle.jpg`."

You do **not** need to build this today. It shows that the app, the database and the bucket are the same idea at different sizes.

## Role-play test (75–85 min)

One learner is the **checker** with the phone, one is the **water committee chairperson**, others call out what they "see":

1. Monday 07:30, Borehole 2, **Working**, no note.
2. Wednesday 07:40, Borehole 2, **Slow**: "Many pumps needed before water comes. Handle is loose."
3. Friday 08:00, Borehole 2, **Broken**: "No water. Handle moves freely. Told the committee."
4. Friday 08:20, Village tap, **Working**, no note.

Try to save number 2 with no note: the app must refuse. Then the chairperson restarts the app (**Connect → Reset Connection**, connect again) and checks: are all 4 checks there, newest at the top, with the right water point and status?

Discuss: *Could the fundi understand the notes without visiting? What story do the checks for Borehole 2 tell?* Good notes answer: **What did you see? What did you hear? What did you do?**

## Unplugged / no-computer fallback

- **Paper app.** Make a paper form with the same parts: a "clock" learner calls out the time from a phone or watch; the checker ticks a water point from a printed list (Spinner), ticks Working / Slow / Broken, and writes a short note. A "Save" learner refuses any Slow or Broken form without a note (the `if`), then copies the line to the **top** of a list sheet (newest first) and puts it in a tin labelled `waterlog`.
- Compare with the old notebook: *What did the app do for you? What can go wrong?* (flat battery, wrong phone clock, lost phone, only one phone has the log).
- Write the blocks on coloured cards and order them with the build card.

## Check for understanding

| # | Question | Answer |
|---|---|---|
| 1 | Where does the app get the date and time? | From the phone's clock, using `Clock1.Now` and `FormatDateTime`. |
| 2 | In the pattern, what is the difference between `MM` and `mm`? | `MM` = month, `mm` = minutes. |
| 3 | When does the app refuse to save? | When the status is Slow or Broken **and** the note is empty. |
| 4 | Why use a Spinner for the status instead of typing? | Everyone uses the same 3 words, so the log is easy to read and compare. |
| 5 | The chairperson wants to see the log on her own phone. Can she? What would a real system use? | Not with TinyDB: the log is only on the checker's phone. A real system saves checks in a shared database (and photos in a bucket) so every phone sees them. |
| 6 | Practical: save a Broken check with a note, restart the app, tap it and read it in full. | Check appears after restart, newest at the top; dialog shows full text. |

Tick **A6** (AP6) for learners who saved a complete check (date/time, water point, status) and showed it at the top of the list after a restart.

## Homework / practice

1. Visit a water point near your home. On paper, write one check: date/time, which water point, Working / Slow / Broken, and a short note.
2. Ask a neighbour or a water committee member: *"Which water points should be in the list?"* Next session you can put the real names in the Spinner.
3. Think: how could the app show how many checks say **Broken**? (Idea: a loop over the list that counts items containing "Broken"; the `contains` block is in Text.)

## Trainer tips

- Use the build card handout. Groups can work through it at their own speed while you help the slowest group.
- If time is short, skip `TextBoxChecker` and the `and` rule (just check the note is not empty). Date/time + water point + status is the core.
- The `and` block confuses some learners. Act it out: *"I let you into the class if you have a pen AND a book."* Then: *"I stop you if the borehole is NOT working AND you wrote NO note."*
- Long `join` blocks: drag the blue gear to add sockets. Build it on the projector first.
- The same app works for other checks: school latrines, solar lights, a grinding mill. Let fast groups make their own version.
- If a water committee member can visit, ask them what they need to know when a water point breaks. It makes the app real.
