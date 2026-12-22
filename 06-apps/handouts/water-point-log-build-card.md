# Build Card: Water-Point Log App

Tick each box ☐ when it is done.

> One line for every check of a borehole, tap or well.
> Same names. Same 3 words: **Working · Slow · Broken**.

---

## A good note answers

**What did you SEE?** · **What did you HEAR?** · **What did you DO?**

Example:
> *Many pumps needed before water comes. Handle is loose. Told the committee.*

---

## Step 1: New project

☐ Open **ai2.appinventor.mit.edu**

☐ **Projects → Start new project** → name: `WaterPointLog`

☐ Click **Screen1**. Set **Title**: `Water Point Log`

---

## Step 2: Add the parts (Designer)

Drag in, top to bottom. Then **Rename**.

| ☐ | Part | New name | Set this |
|---|---|---|---|
| ☐ | Label | `LabelNow` | FontSize **20** |
| ☐ | Spinner | `SpinnerPoint` | ElementsFromString: `Borehole 1,Borehole 2,Village tap,School well,Water kiosk` |
| ☐ | Spinner | `SpinnerStatus` | ElementsFromString: `Working,Slow,Broken` |
| ☐ | TextBox | `TextBoxChecker` | Hint: `Who checked? (name or initials)` |
| ☐ | TextBox | `TextBoxNote` | Hint: `What did you see?` · **MultiLine** ✓ · Height **120 pixels** · Width **Fill parent** |
| ☐ | Button | `ButtonSave` | Text: `SAVE CHECK` · FontSize **20** · Width **Fill parent** · **Green** |
| ☐ | Button | `ButtonClear` | Text: `Clear` · **Light gray** |
| ☐ | Label | `LabelCount` | Text: `Checks: 0` |
| ☐ | ListView | `ListViewLog` | Height **Fill parent** |
| ☐ | Clock *(Sensors)* | `Clock1` | TimerInterval **1000** · TimerEnabled ✓ |
| ☐ | TinyDB *(Storage)* | `TinyDB1` | |
| ☐ | Notifier | `Notifier1` | |

☐ Connect the phone: **Connect → AI Companion** → scan the QR code.

---

## Step 3: The list (Blocks)

☐ **Variables** → `initialize global checks to` → **Lists** → `create empty list`

```
initialize global checks to  create empty list
```

---

## Step 4: The live clock

☐

```
when Clock1.Timer
do  set LabelNow.Text to  call Clock1.FormatDateTime
                               instant  call Clock1.Now
                               pattern  "dd/MM/yyyy HH:mm"
```

> **MM** = month. **mm** = minutes. Capitals matter!

☐ Look at the phone. Does the time change every minute?

☐ Is the phone's own clock correct?

---

## Step 5: Show the list (a procedure)

☐ **Procedures** → `to procedure do` → rename: `refreshList`

```
to refreshList
do  set ListViewLog.Elements to  get global checks
    set LabelCount.Text to  join "Checks: "  length of list  list get global checks
```

---

## Step 6: SAVE button

☐

```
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

> `and` is in **Logic**. Click the `=` on `compare texts` to choose `≠`.
> `join` needs **9** slots. Click its blue **gear** to add more.
> `index 1` puts the **newest check on top**.

---

## Step 7: Load when the app opens

☐

```
when Screen1.Initialize
do  set global checks to  call TinyDB1.GetValue
                               tag "waterlog"
                               valueIfTagNotThere  create empty list
    call refreshList
```

> Tag `"waterlog"` must be the **same** in Step 6 and Step 7.

---

## Step 8: Read a check in full

☐

```
when ListViewLog.AfterPicking
do  call Notifier1.ShowMessageDialog
         message     ListViewLog.Selection
         title       "Water point check"
         buttonText  "OK"
```

---

## Step 9: Clear button

☐

```
when ButtonClear.Click
do  set TextBoxNote.Text to ""
```

> Clear only empties the typing box. Saved checks stay.

---

## Step 10: Test

| ☐ | Test | Should happen |
|---|---|---|
| ☐ | Choose **Broken**, no note, press SAVE | "Slow or broken? Please write what you saw" |
| ☐ | Choose **Slow**, type only spaces, press SAVE | Same message |
| ☐ | Choose **Working**, no note, press SAVE | "Check saved" |
| ☐ | Save 3 checks | 3 in the list, newest on top, "Checks: 3" |
| ☐ | **Connect → Reset Connection**, connect again | All 3 are still there |
| ☐ | Tap a check | You can read all of it |

☐ Back up: **Projects → Export selected project (.aia) to my computer**

---

## Practice checks

Type these, one at a time:

1. **Borehole 2 · Working** – (no note)
2. **Borehole 2 · Slow** – Many pumps needed before water comes. Handle is loose.
3. **Borehole 2 · Broken** – No water. Handle moves freely. Told the committee.
4. **Village tap · Working** – (no note)

---

## Extra (if you finish early)

☐ Make the phone **say** "Check saved" (TextToSpeech).

☐ Put SAVE and Clear **side by side** (HorizontalArrangement).

☐ Make the Save button turn **red** when Broken is chosen (`when SpinnerStatus.AfterSelecting`, `set ButtonSave.BackgroundColor`).

☐ Change all words to **our language**.
