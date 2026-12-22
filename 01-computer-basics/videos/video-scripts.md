# Computer Basics: Video Scripts (1.1-1.16)

This is the **pilot** video series for the course. Every script follows the lesson shape in [LEARNING-PLAN.md](../../LEARNING-PLAN.md) (Part A): **Hook → Show → Try it → Check → Recap → Next**. The facts match the [lesson plans](../lesson-plans/00-overview.md) word for word where it matters (keys, menus, results).

## How to read these scripts

- Each video has a **lesson file name** for the Remotion project (`lessons/1-04-shift-and-caps.ts` and so on), the **session** it goes with, the **outcome codes** it serves, and a word count for the narration.
- Each scene has three parts:
  - **ON-SCREEN:** the few large words shown. These go into `i18n/<lang>.json`.
  - **NARRATION:** what the voice says. It is written for a text-to-speech voice first, then for human recording in each language. About **130 words per minute**.
  - **VISUAL:** what moves on screen, and which component does it.
- Timings in brackets are targets. In the build, the narration audio sets the real length (`calculateMetadata`).
- **Try it** scenes add a silent countdown after the narration (the `PauseAndTry` ring, 10-15 s). **Check** scenes add a silent 5-second countdown before the answer.

## Speaking rules for the narration (text-to-speech)

The narration is already written the way it should be spoken. When editing, keep these rules:

| On screen | Say it as |
|---|---|
| `Ctrl` | "Control" |
| `Ctrl+C` | "Control C" (first time in a video: "hold Control, tap C") |
| `Esc` | "Escape" |
| `Super` / `⊞` | "the Super key" (on Windows keyboards: "the Windows key") |
| `F1`, `F12` | "F one", "F twelve" |
| `@` | "the at sign" |
| `.odt`, `.docx`, PDF | "dot O D T", "dot docx", "P D F" |
| `"1"` | "the text one" or "one in quotes" |
| `0712 345 678` | Not read aloud; shown on screen only |
| `%`, `_` | "percent sign", "underscore" |
| `ILIKE` | "I like" |

## Shared visual rules (from the learning plan)

- Text is always **brown**; numbers are always **blue**.
- Keys always look like **keycaps** (`Keycap`).
- Right answers are **green ✓**, wrong answers **red ✗**.
- One new idea every 6-10 seconds; hold on-screen text long enough to read twice.
- Every click shows a yellow click ripple; every shortcut shows the keys-pressed overlay in the corner.

## Components used

Built: `TitleCard`, `AnalogyCard`, `Points`, `Closing`, `KeyboardTour`, `Keycap`, `ShortcutGrid`, `TextVsNumber`, `CaseMatching`.
To build (already in the plan): `PauseAndTry`, `Quiz`, `Recap`, `MockDesktop`, `MouseDemo`, `TypingPractice`, `FolderTree`, `CursorGallery`, `MockWindow`.

**New components these scripts need** (not yet in the plan's Components table):

| Component | Used in | What it does |
|---|---|---|
| `LaptopParts` | 1.1 | A laptop drawing whose parts light up with labels: screen, keyboard, touchpad, power button, mouse, charger |
| `MockBrowser` | 1.11, 1.16 | A simple browser window: tabs, back and refresh buttons, address bar, page, and a **status box at the bottom-left** that shows a link's real address on hover; search results with addresses and an "Ad" label |
| `PassphraseBuilder` | 1.12 | Words drop in one by one to build a passphrase; a strength bar grows as words, a capital, a number and a sign are added |
| `MessageCard` | 1.12 | A phone SMS bubble; warning-sign words get circled in red one by one |

## Viewing order (follows the sessions)

| Order | Video | Session |
|---|---|---|
| 1 | 1.1 Parts of a computer; on, off, log in | 1 |
| 2 | 1.2 The mouse | 1 |
| 3 | 1.13 What the cursor is telling you | 2 |
| 4 | 1.3 Windows and the taskbar | 2 |
| 5 | 1.4 Letters, numbers, Shift and Caps Lock | 3 |
| 6 | 1.5 The control keys | 3 |
| 7 | 1.6 Shortcuts | 4 |
| 8 | 1.7 Typing practice | 4 |
| 9 | 1.8 Files and folders | 5 |
| 10 | 1.14 Writer: your first document | 6 |
| 11 | 1.15 Writer: tables, pictures and PDF | 7 |
| 12 | 1.9 Text vs numbers | 8 |
| 13 | 1.10 Capitals and searching | 8 |
| 14 | 1.11 The internet and searching | 9 |
| 15 | 1.16 Hyperlinks | 9 |
| 16 | 1.12 Staying safe | 10 |

The **Next** scene of each video names the next video in this viewing order, not the next number.

---

## 1.1 Parts of a computer; on, off, log in

**Lesson file:** `lessons/1-01-parts-on-off.ts` · **Session:** 1 · **Outcomes:** CB1 · **Narration:** 291 words (about 2 min 14 s at 130 words per minute)

**Goal:** The learner can name the main parts of a laptop, switch it on and log in, and shut it down the right way.

### Hook (about 12 s)

- **ON-SCREEN:** You already use a computer
- **NARRATION:** "You already use a small computer every day. It is your phone. A laptop is the same idea, with a bigger screen, a keyboard, and a mouse. Let's meet it."
- **VISUAL:** `AnalogyCard`: a phone on the left slides and grows into a laptop on the right.

### Show (about 80 s)

**Beat 1: the parts (15 s)**
- **ON-SCREEN:** Screen · Keyboard · Mouse
- **NARRATION:** "This is the screen. It shows you everything. This is the keyboard, for letters and numbers. And this is the mouse. You move it on the table, and an arrow moves on the screen."
- **VISUAL:** `LaptopParts`: screen, keyboard, then a USB mouse beside the laptop light up one by one with brown labels.

**Beat 2: the power button (12 s)**
- **ON-SCREEN:** ⏻ Press once
- **NARRATION:** "This is the power button. It has this sign. Press it once. Only once."
- **VISUAL:** `LaptopParts`: the power button glows; the ⏻ symbol zooms up large beside it; a yellow click ripple, then a big "1×".

**Beat 3: wait (12 s)**
- **ON-SCREEN:** Wait…
- **NARRATION:** "Now wait. A computer is like a cow in the morning. It needs time to wake up. Do not press the button again and again."
- **VISUAL:** The laptop screen goes from black to a logo with a turning circle. A small cow stretches and stands up beside it.

**Beat 4: log in (16 s)**
- **ON-SCREEN:** Name → Password → Enter
- **NARRATION:** "When you see the screen with your name, click your name. Type the password, like the PIN on your phone. Then press Enter. If the password fails, look at the Caps Lock light. If it is on, press Caps Lock once and try again."
- **VISUAL:** `MockDesktop` login screen: the cursor clicks the user name `learner`; dots appear in the password box; the `Enter` `Keycap` presses. Then a red ✗ "wrong password" and a zoom to a glowing Caps Lock light; it switches off; green ✓, the desktop appears.

**Beat 5: shut down (15 s)**
- **ON-SCREEN:** Start → ⏻ → Shut down
- **NARRATION:** "When you finish, tell the computer to sleep properly. Click Start, then the power sign, then Shut down. On Ubuntu, click the power sign, then Power Off. Wait until the screen is black. Then close the lid."
- **VISUAL:** `MockDesktop`: Start menu opens, ⏻ highlighted, "Shut down" clicked. Small inset shows the Ubuntu version. The screen fades to black; the lid closes.

**Beat 6: never pull the plug (10 s)**
- **ON-SCREEN:** ✗ Never pull the plug
- **NARRATION:** "Never just pull the plug. That is like dropping a full water pot. Things can break inside."
- **VISUAL:** A plug being pulled with a red ✗; a water pot falling and cracking (cartoon, gentle).

### Try it (about 20 s + countdown)

- **ON-SCREEN:** ⏸ Switch on · log in
- **NARRATION:** "Your turn. Pause the video. Press the power button once and wait. Click your name, type the practice password, and press Enter. Then press play."
- **VISUAL:** `PauseAndTry`: the ⏸ icon, the task in three short lines, countdown ring.

### Check (about 18 s + 5 s countdown)

- **ON-SCREEN:** You finished work. What do you do?
- **Answers:** A. Pull the plug ✗ · **B. Shut down from the menu ✓** · C. Press the power button again and again ✗
- **NARRATION:** "You finished work for the day. What do you do? A: pull the plug. B: shut down from the menu. C: press the power button again and again." *(countdown)* "B. Shutting down closes everything safely, like putting the water pot down gently."
- **VISUAL:** `Quiz` with three picture answers; B turns green ✓, A and C red ✗.

### Recap (about 12 s)

- **ON-SCREEN:** Press once, wait · Caps Lock? · Shut down properly
- **NARRATION:** "Press the power button once, and wait. Password not working? Check Caps Lock. And always shut down from the menu."
- **VISUAL:** `Recap` card with three points and small icons.

### Next (about 5 s)

- **ON-SCREEN:** Next: The mouse
- **NARRATION:** "Next video: the mouse."
- **VISUAL:** `Closing` card with a mouse picture.

---

## 1.2 The mouse

**Lesson file:** `lessons/1-02-the-mouse.ts` · **Session:** 1 · **Outcomes:** CB2 · **Narration:** 287 words (about 2 min 12 s at 130 words per minute)

**Goal:** The learner can hold the mouse and click, double-click, right-click, drag and scroll.

### Hook (about 12 s)

- **ON-SCREEN:** The mouse = your finger
- **NARRATION:** "On your phone, your finger taps and swipes. On the computer, this is your finger: the mouse. Same jobs, new tool."
- **VISUAL:** `AnalogyCard`: a finger tapping a phone on the left; a hand on a mouse on the right.

### Show (about 90 s)

**Beat 1: hold it (14 s)**
- **ON-SCREEN:** Soft, like an egg
- **NARRATION:** "Hold the mouse softly, like an egg. First finger on the left button. Middle finger on the right button. The wheel is in the middle."
- **VISUAL:** `MouseDemo`: a hand settles on the mouse; the left button, right button and wheel light up in turn with labels.

**Beat 2: lift at the edge (10 s)**
- **ON-SCREEN:** Edge of the table? Lift it
- **NARRATION:** "Mouse at the edge of the table? Lift it up and put it back in the middle. In the air, the arrow does not move."
- **VISUAL:** The mouse slides to a table edge, lifts, moves back to the middle. On the `MockDesktop` above, the arrow stays still while the mouse is in the air.

**Beat 3: click (12 s)**
- **ON-SCREEN:** Click = choose
- **NARRATION:** "Click: one quick tap with the first finger. It means: choose this. Like one tap on your phone."
- **VISUAL:** `MouseDemo` left button flashes once; on `MockDesktop` the `goat` icon turns coloured (selected).

**Beat 4: double-click (14 s)**
- **ON-SCREEN:** Double-click = open
- **NARRATION:** "Double-click: two quick taps, tak-tak, like knocking on a door. It means: open this. Too hard? Click once, then press Enter. Same result."
- **VISUAL:** Left button flashes twice fast; the `goat` window opens. Then an inset: one click + `Enter` `Keycap` also opens it.

**Beat 5: right-click (14 s)**
- **ON-SCREEN:** Right-click = choices · Esc = close
- **NARRATION:** "Right-click: one tap with the middle finger. A list of choices comes out. Like press and hold on your phone. Don't want the list? Press Escape."
- **VISUAL:** Right button flashes; a menu appears beside `cow`. The `Esc` `Keycap` presses; the menu disappears.

**Beat 6: drag (14 s)**
- **ON-SCREEN:** Drag = press, hold, move, let go
- **NARRATION:** "Drag: press and hold the left button, move, then let go. Like carrying a bucket and putting it down. Drag a file onto a folder, and it goes inside."
- **VISUAL:** The `chicken` icon is carried across the desktop and dropped on the `Practice` folder, which bounces once.

**Beat 7: scroll (12 s)**
- **ON-SCREEN:** Scroll = roll the wheel
- **NARRATION:** "Scroll: roll the wheel. Roll it towards you, and the page moves down. Roll it away, and the page moves up. Like swiping on your phone."
- **VISUAL:** `MouseDemo` wheel turns towards the viewer; a long list (numbers 1 to 50, blue) moves up the window. Then the opposite.

### Try it (about 22 s + countdown)

- **ON-SCREEN:** ⏸ Drag chicken into Practice
- **NARRATION:** "Your turn. Pause the video. Drag the chicken icon onto the Practice folder and let go. Then double-click Practice. Is the chicken inside? Then press play."
- **VISUAL:** `PauseAndTry` with a small picture of the chicken icon and the folder.

### Check (about 16 s + 5 s countdown)

- **ON-SCREEN:** You want to OPEN the goat file
- **Answers:** A. Click once ✗ · **B. Double-click ✓** · C. Right-click ✗
- **NARRATION:** "You want to open the goat file. What do you do? A: click once. B: double-click. C: right-click." *(countdown)* "B. Double-click opens. One click only chooses. Right-click shows a list."
- **VISUAL:** `Quiz`; B green ✓.

### Recap (about 14 s)

- **ON-SCREEN:** Click = choose · Double-click = open · Right-click = choices
- **NARRATION:** "Click to choose. Double-click to open. Right-click for choices, and Escape to close them. To drag: press, hold, move, let go."
- **VISUAL:** `Recap` card; each point shows the mouse button that does it.

### Next (about 5 s)

- **ON-SCREEN:** Next: What the cursor is telling you
- **NARRATION:** "Next video: what the cursor is telling you."
- **VISUAL:** `Closing` card; the arrow on it turns into a hand.

---

## 1.3 Windows and the taskbar

**Lesson file:** `lessons/1-03-windows-taskbar.ts` · **Session:** 2 · **Outcomes:** CB3 · **Narration:** 305 words (about 2 min 21 s at 130 words per minute)

**Goal:** The learner can open an app by name, minimise, maximise, move, resize and close a window, and switch windows with the taskbar or Alt+Tab.

### Hook (about 14 s)

- **ON-SCREEN:** The desktop is a table
- **NARRATION:** "Think of a trader's table at the market. Things lie on it, and a shelf holds what you use every day. The computer has a table too. It is called the desktop."
- **VISUAL:** `AnalogyCard`: a wooden market table with tools and a shelf morphs into `MockDesktop`.

### Show (about 90 s)

**Beat 1: the parts (14 s)**
- **ON-SCREEN:** Desktop · Icon · Taskbar
- **NARRATION:** "The screen after you log in is the desktop. The small pictures are icons, like tools on the table. The long bar at the bottom is the taskbar, like the shelf."
- **VISUAL:** `MockDesktop`: the desktop, then the icons, then the taskbar highlight in turn with brown labels.

**Beat 2: open an app by name (14 s)**
- **ON-SCREEN:** Super → type `writer` → Enter
- **NARRATION:** "To open a program, press the Super key, or click Start. Then type its name, like asking the shopkeeper for sugar. Press Enter."
- **VISUAL:** The Super `Keycap` presses; the apps menu opens; `writer` is typed letter by letter; `Enter` presses; a Writer window opens (`MockWindow` small).

**Beat 3: a window (8 s)**
- **ON-SCREEN:** Window = an open book
- **NARRATION:** "The program opens in a window, like an exercise book open on the table."
- **VISUAL:** An exercise book outline fades over the window, then away.

**Beat 4: the three buttons (20 s)**
- **ON-SCREEN:** — hide · ☐ big · X close
- **NARRATION:** "Every window has buttons in its corner. The line hides the window on the taskbar. It is not closed. Click its picture on the taskbar to bring it back. The square makes it fill the screen. Press again for normal size. The X closes it."
- **VISUAL:** Zoom to the top-right corner. Each button gets a click ripple: the window shrinks into its taskbar icon and comes back; fills the screen and returns; closes.

**Beat 5: move and resize (16 s)**
- **ON-SCREEN:** Move: top bar · Resize: corner ⤡
- **NARRATION:** "To move a window, drag its top bar. To change its size, move slowly to the corner until the pointer becomes a double arrow. Then drag."
- **VISUAL:** The window is dragged by its title bar. Then the cursor creeps to the bottom-right corner, changes to the diagonal double arrow (the same shape as in `CursorGallery`), and drags the window bigger.

**Beat 6: switch windows (18 s)**
- **ON-SCREEN:** Taskbar · or Alt + Tab
- **NARRATION:** "Two windows open? Click the one you want on the taskbar. Or use the keyboard: hold Alt, tap Tab, let go. You jump to the other window."
- **VISUAL:** Calculator and Writer both open; clicks on the taskbar bring each to the front. Then the keys-pressed overlay shows `Alt` held and `Tab` tapped; the windows swap.

### Try it (about 22 s + countdown)

- **ON-SCREEN:** ⏸ Open · hide · bring back · switch · close
- **NARRATION:** "Your turn. Pause the video. Open Calculator and Writer. Hide Calculator with the line button, and bring it back from the taskbar. Switch with Alt and Tab. Then close both. Press play when you finish."
- **VISUAL:** `PauseAndTry` with five tiny icons in a row.

### Check (about 16 s + 5 s countdown)

- **ON-SCREEN:** You clicked — and the window vanished. Is it closed?
- **Answers:** A. Yes, it is closed ✗ · **B. No, it is on the taskbar ✓**
- **NARRATION:** "You clicked the line button and the window vanished. Is it closed? A: yes. B: no, it is waiting on the taskbar." *(countdown)* "B. The line only hides it, like putting a book on the shelf. Click its picture to bring it back."
- **VISUAL:** `Quiz`; the answer animates the window coming back from the taskbar.

### Recap (about 12 s)

- **ON-SCREEN:** Super + name · — ☐ X · Alt + Tab
- **NARRATION:** "Open a program: Super key, type its name. Line hides, square fills, X closes. Switch with the taskbar, or Alt and Tab."
- **VISUAL:** `Recap`.

### Next (about 5 s)

- **ON-SCREEN:** Next: Letters, numbers, Shift and Caps Lock
- **NARRATION:** "Next video: letters, numbers, Shift and Caps Lock."
- **VISUAL:** `Closing`.

---

## 1.4 Letters, numbers, Shift and Caps Lock

**Lesson file:** `lessons/1-04-shift-and-caps.ts` · **Session:** 3 · **Outcomes:** CB4, CB6 · **Narration:** 283 words (about 2 min 11 s at 130 words per minute)

**Goal:** The learner can find letters and numbers, use Space, Enter, Backspace and Delete, and choose Shift for one capital and Caps Lock for many.

### Hook (about 14 s)

- **ON-SCREEN:** Q W E R T Y
- **NARRATION:** "Look at your phone keyboard. The letters start Q, W, E, R, T, Y. The computer keyboard is the same! It is just always there, with some extra keys."
- **VISUAL:** `AnalogyCard`: a phone keyboard and the top letter row of `KeyboardTour` side by side; Q W E R T Y light up on both.

### Show (about 90 s)

**Beat 1: letters, Space, Enter (14 s)**
- **ON-SCREEN:** Space = gap · Enter = new line
- **NARRATION:** "Letters are in the middle. Numbers are on the top row. The long key at the bottom is Space: it makes a gap between words. Enter starts a new line."
- **VISUAL:** `KeyboardTour`: letters, number row and Space glow in turn. In a `MockWindow` (Writer) the words `goat cow` appear; `Enter` presses and the text cursor drops to a new line.

**Beat 2: the text cursor (10 s)**
- **ON-SCREEN:** | = where letters go
- **NARRATION:** "The blinking line is the text cursor. It shows where the next letter will go, like your finger pointing in a book."
- **VISUAL:** Close-up of the blinking line after `cow`.

**Beat 3: Backspace and Delete (16 s)**
- **ON-SCREEN:** ⌫ Backspace = left · Delete = right
- **NARRATION:** "Backspace eats the letter on the left of the cursor, like a goat walking backwards eating grass. Delete eats the letter on the right."
- **VISUAL:** The word `goatss` (brown). A small goat walks backwards and eats the last `s` when `Backspace` presses. Then `cows` with the cursor before `c`: `Delete` removes `c`.

**Beat 4: Shift for one capital (16 s)**
- **ON-SCREEN:** Shift + a = A
- **NARRATION:** "Shift is a quick lift. Hold Shift, tap a letter, let go. One capital letter. Use it for the start of your name."
- **VISUAL:** `Keycap` Shift held down (stays pressed), `a` tapped, Shift released; `a` grows into `A`. The name `Amina` is typed with the capital A.

**Beat 5: Shift for symbols (10 s)**
- **ON-SCREEN:** Shift + 2 = @
- **NARRATION:** "Shift also gives the top symbol on a key. On many keyboards, Shift and two gives the at sign, for email addresses."
- **VISUAL:** The `2` key shows `@` above it; Shift + 2 types `@`; `amina@example.com` completes. Small note: "Check your keyboard".

**Beat 6: Caps Lock (20 s)**
- **ON-SCREEN:** Caps Lock = locked gate · light ON
- **NARRATION:** "Caps Lock is like a lock on a gate. Press it once, and the gate is locked: everything is capitals. A small light shows it is on. Press it again to open the gate. Always open it when you finish!"
- **VISUAL:** Caps Lock `Keycap` presses; its light turns on; `MARKET` appears in capitals; a gate closes. Press again: light off, gate opens, `day` in small letters.

### Try it (about 22 s + countdown)

- **ON-SCREEN:** ⏸ Type your name and an email
- **NARRATION:** "Your turn. Pause the video. Open Writer. Type your first name, with Shift for the first letter. Then type amina at example dot com. Fix one mistake with Backspace. Then press play."
- **VISUAL:** `PauseAndTry`; on screen: `Amina` and `amina@example.com`.

### Check (about 16 s + 5 s countdown)

- **ON-SCREEN:** Which key for ONE capital?
- **Answers:** A. Caps Lock ✗ · **B. Shift ✓** · C. Enter ✗
- **NARRATION:** "Which key do you use for one capital letter? A: Caps Lock. B: Shift. C: Enter." *(countdown)* "B, Shift. Hold, tap, let go. Caps Lock is for many capitals, and you must turn it off again."
- **VISUAL:** `Quiz` with three keycaps as answers.

### Recap (about 12 s)

- **ON-SCREEN:** Backspace ← · Delete → · Shift = one capital
- **NARRATION:** "Backspace eats to the left, Delete to the right. Shift for one capital. Caps Lock for many, and check its light."
- **VISUAL:** `Recap`.

### Next (about 5 s)

- **ON-SCREEN:** Next: The control keys
- **NARRATION:** "Next video: the control keys."
- **VISUAL:** `Closing`.

---

## 1.5 The control keys

**Lesson file:** `lessons/1-05-control-keys.ts` · **Session:** 3 · **Outcomes:** CB4 · **Narration:** 272 words (about 2 min 06 s at 130 words per minute)

**Goal:** The learner can name Esc, Tab, F1-F12, Ctrl, Alt, Super and Num Lock and say each one's job.

### Hook (about 12 s)

- **ON-SCREEN:** Special keys, special jobs
- **NARRATION:** "A bicycle has pedals to go and brakes to stop. Each part has one job. The keyboard has special keys, and each one has a job too."
- **VISUAL:** `AnalogyCard`: a bicycle with the pedals and brake lever lighting up.

### Show (about 85 s)

**Beat 1: Esc (12 s)**
- **ON-SCREEN:** Esc = get out
- **NARRATION:** "Escape, top left. It means: get out. A menu opened that you don't want? Escape. A video is full screen? Escape."
- **VISUAL:** `KeyboardTour` part 2: `Esc` glows. On `MockWindow` (Writer) the File menu opens and closes when `Esc` presses.

**Beat 2: Tab (10 s)**
- **ON-SCREEN:** Tab = next box
- **NARRATION:** "Tab jumps to the next box in a form, like moving to the next column in a register book."
- **VISUAL:** A simple form with Name, Phone, Village boxes; each `Tab` press moves the highlight to the next box.

**Beat 3: F keys (16 s)**
- **ON-SCREEN:** F1 help · F5 refresh · F11 full screen
- **NARRATION:** "The top row has F one to F twelve, the function keys. Remember three. F one: help. F five: load the page again. F eleven: full screen. On some laptops you also hold a key called F n."
- **VISUAL:** The F row glows; F1, F5, F11 pop up larger with a one-word job each. A small `Fn` keycap blinks at the bottom left.

**Beat 4: Ctrl and Alt (14 s)**
- **ON-SCREEN:** Ctrl · Alt = helpers
- **NARRATION:** "Control and Alt do nothing alone. They are helpers. You hold them, then tap another key, to do a job fast. Those are shortcuts, in the next videos."
- **VISUAL:** `Ctrl` and `Alt` keycaps glow; a dotted line connects each to a letter key with a "?" (teaser for 1.6).

**Beat 5: Super (12 s)**
- **ON-SCREEN:** Super ⊞ = apps menu
- **NARRATION:** "The Super key, with the window picture, opens the menu of all your programs. Press it, type a name, press Enter."
- **VISUAL:** Super key glows; the `MockDesktop` apps menu opens.

**Beat 6: Num Lock (14 s)**
- **ON-SCREEN:** Num Lock: light on = numbers
- **NARRATION:** "Big keyboards have a number pad on the right. Num Lock switches it. Light on: the keys type numbers. Light off: they move the cursor. Many laptops have no number pad. That is fine."
- **VISUAL:** Number pad with Num Lock light: on, `789` types in blue; off, the cursor moves instead.

### Try it (about 20 s + countdown)

- **ON-SCREEN:** ⏸ File menu → Esc · Super → Esc
- **NARRATION:** "Your turn. Pause the video. In Writer, click the File menu, then press Escape. Press the Super key, then Escape. If you have a number pad, try Num Lock. Then press play."
- **VISUAL:** `PauseAndTry`.

### Check (about 15 s + 5 s countdown)

- **ON-SCREEN:** A menu opened. You don't want it.
- **Answers:** **A. Esc ✓** · B. Enter ✗ · C. Delete ✗
- **NARRATION:** "A menu opened, and you don't want it. Which key? A: Escape. B: Enter. C: Delete." *(countdown)* "A. Escape means get out. Enter would choose something from the menu."
- **VISUAL:** `Quiz` with keycaps.

### Recap (about 12 s)

- **ON-SCREEN:** Esc = out · Tab = next · Ctrl, Alt = helpers
- **NARRATION:** "Escape gets you out. Tab goes to the next box. Control and Alt are helpers for shortcuts. Super opens your programs."
- **VISUAL:** `Recap`.

### Next (about 5 s)

- **ON-SCREEN:** Next: Shortcuts
- **NARRATION:** "Next video: shortcuts."
- **VISUAL:** `Closing`.

---

## 1.6 Shortcuts

**Lesson file:** `lessons/1-06-shortcuts.ts` · **Session:** 4 · **Outcomes:** CB5, CB1 · **Narration:** 277 words (about 2 min 08 s at 130 words per minute)

**Goal:** The learner can use "hold, tap, let go" to copy, cut, paste, undo, redo, save, select all, find and print, and knows Alt+Tab, Alt+F4 and Super+L.

### Hook (about 13 s)

- **ON-SCREEN:** The short path
- **NARRATION:** "To reach the market, there is the long road, and a short path across the field. Both get you there. On the computer, the short path is called a shortcut."
- **VISUAL:** `AnalogyCard`: a winding road and a straight footpath to a market; a walker takes the path and arrives first.

### Show (about 90 s)

**Beat 1: hold, tap, let go (14 s)**
- **ON-SCREEN:** Hold… tap… let go
- **NARRATION:** "A shortcut uses two keys. Hold Control with one finger, and keep holding. Tap the letter once. Then let go of both. Say it with me: hold, tap, let go."
- **VISUAL:** Large `Keycap` Ctrl presses down and stays; C taps once; both rise. The three words appear in rhythm.

**Beat 2: select, copy, paste (20 s)**
- **ON-SCREEN:** Ctrl + C copy · Ctrl + V paste
- **NARRATION:** "First, select the words: drag over them, or double-click a word. Control C copies. It is like taking a photo of a paper. The paper stays. Control V pastes the copy. You can paste again and again."
- **VISUAL:** `MockWindow` (Writer) with the market list (`tomatoes`, `onions`, `maize flour`, `cooking oil`, `soap`). `onions` is double-clicked (coloured), Ctrl+C overlay, a small camera flash. At the end of the list Ctrl+V pastes `onions` three times.

**Beat 3: cut (10 s)**
- **ON-SCREEN:** Ctrl + X cut
- **NARRATION:** "Control X cuts. The words leave this place, and you paste them somewhere else."
- **VISUAL:** `soap` is selected, Ctrl+X: it lifts away; Ctrl+V drops it near the top.

**Beat 4: undo and redo (14 s)**
- **ON-SCREEN:** Ctrl + Z undo · Ctrl + Y redo
- **NARRATION:** "Control Z is your best friend. It undoes a mistake, like a rubber for pencil. Control Y redoes, if you undid too much."
- **VISUAL:** Text is deleted by mistake (red flash); Ctrl+Z brings it back (green); a rubber icon rubs the mistake away.

**Beat 5: more shortcuts (16 s)**
- **ON-SCREEN:** S save · A all · F find · P print
- **NARRATION:** "More with Control. S saves. A selects everything. F finds a word. P opens print. You do not have to print: press Escape or Cancel."
- **VISUAL:** `ShortcutGrid` with four tiles lighting in turn: Ctrl+S, Ctrl+A, Ctrl+F, Ctrl+P, each with a picture.

**Beat 6: windows and lock (16 s)**
- **ON-SCREEN:** Alt + Tab · Alt + F4 · Super + L
- **NARRATION:** "Alt and Tab switch windows. Alt and F four close a window. Careful: with no window open, it asks to shut down. And Super and L locks the computer when you walk away."
- **VISUAL:** `ShortcutGrid` row: Alt+Tab swaps two windows; Alt+F4 closes one, then a "Shut down?" box with a red warning; Super+L shows a lock screen with a padlock.

### Try it (about 20 s + countdown)

- **ON-SCREEN:** ⏸ Copy `onions` · paste 3 times · undo once
- **NARRATION:** "Your turn. Pause the video. Open market list. Double-click onions. Copy it, and paste it three times at the end. Then undo once. Press play when you finish."
- **VISUAL:** `PauseAndTry`, with the three shortcut keycap pairs shown.

### Check (about 15 s + 5 s countdown)

- **ON-SCREEN:** You deleted a word by mistake!
- **Answers:** A. Ctrl + C ✗ · **B. Ctrl + Z ✓** · C. Ctrl + V ✗
- **NARRATION:** "You deleted a word by mistake. Which shortcut brings it back? A: Control C. B: Control Z. C: Control V." *(countdown)* "B, Control Z. Undo. It can undo many steps, one at a time."
- **VISUAL:** `Quiz` with keycap pairs.

### Recap (about 12 s)

- **ON-SCREEN:** Hold, tap, let go · C copy, V paste · Z undo
- **NARRATION:** "Hold, tap, let go. Control C copies, Control V pastes, Control Z undoes. Walk away? Super and L."
- **VISUAL:** `Recap`.

### Next (about 5 s)

- **ON-SCREEN:** Next: Typing practice
- **NARRATION:** "Next video: typing practice."
- **VISUAL:** `Closing`.

---

## 1.7 Typing practice

**Lesson file:** `lessons/1-07-typing-practice.ts` · **Session:** 4 · **Outcomes:** CB6 · **Narration:** 268 words (about 2 min 04 s at 130 words per minute) plus a long typing pause

**Goal:** The learner can place their fingers on the home row and type their name, a sentence, a phone number and an email address correctly.

### Hook (about 12 s)

- **ON-SCREEN:** Slow and correct first
- **NARRATION:** "Learning to type is like learning to ride a bicycle. First slow and steady. Speed comes later, by itself."
- **VISUAL:** `AnalogyCard`: a wobbly bicycle rider who gets steadier.

### Show (about 75 s)

**Beat 1: the home row (16 s)**
- **ON-SCREEN:** F and J have bumps
- **NARRATION:** "Find the F key and the J key. Feel them: they have small bumps. Put your left first finger on F, and your right first finger on J. The other fingers rest next to them. This is home."
- **VISUAL:** `KeyboardTour` zooms to the home row: `A S D F` and `J K L ;` glow; little bumps on F and J; two hands settle on them.

**Beat 2: type along (16 s)**
- **ON-SCREEN:** My name is Amina.
- **NARRATION:** "Now look at the target words. Type them. Each right letter turns green. A wrong letter turns red. Then press Backspace and type it again."
- **VISUAL:** `TypingPractice`: target text `My name is Amina.`; letters turn green as typed; one wrong letter turns red, `Backspace` presses, then green.

**Beat 3: capitals and the full stop (14 s)**
- **ON-SCREEN:** Shift for capitals · . at the end
- **NARRATION:** "Use Shift for the capital at the start of the sentence and the start of a name. End the sentence with a full stop."
- **VISUAL:** The `M` and `A` in the target flash; the Shift `Keycap` appears; the full stop glows.

**Beat 4: numbers and email (16 s)**
- **ON-SCREEN:** 0712 345 678 · amina@example.com
- **NARRATION:** "A phone number uses the number row. An email address has no spaces, and it has an at sign and a dot. Check every letter."
- **VISUAL:** `TypingPractice` second and third targets: the phone number in blue digits, then `amina@example.com` with `@` and `.` highlighted.

**Beat 5: accuracy first (20 s)**
- **ON-SCREEN:** ✓ Correct > fast · 10 minutes a day
- **NARRATION:** "Slow and correct is better than fast with mistakes. One finger is fine for now. Keep your eyes on the words you copy, and look down only when you need to. Ten minutes every day helps more than one long hour each week."
- **VISUAL:** Two counters: "fast, 6 mistakes" red ✗ and "slow, 0 mistakes" green ✓. Then a calendar with a small tick on each day.

### Try it (about 25 s + a 60-second typing countdown)

- **ON-SCREEN:** ⏸ Type these 3 lines
  - `My name is ____. I live in ____.`
  - `I sell tomatoes at the market on Saturday.`
  - `My phone number is ____.`
- **NARRATION:** "Your turn. Pause the video, open Writer, and type these three lines. Put your own name, your village, and your phone number in the gaps. Check each line before you go on. Then press play."
- **VISUAL:** `PauseAndTry` with the three lines large; a longer countdown ring (60 s) because this task takes time.

### Check (about 15 s + 5 s countdown)

- **ON-SCREEN:** Where do your first fingers rest?
- **Answers:** **A. On F and J ✓** · B. On A and L ✗ · C. On the Space bar ✗
- **NARRATION:** "Where do your first fingers rest? A: on F and J. B: on A and L. C: on the Space bar." *(countdown)* "A. F and J. Feel the small bumps, and you can find home without looking."
- **VISUAL:** `Quiz` with keyboard pictures.

### Recap (about 12 s)

- **ON-SCREEN:** Home: F and J · Shift for capitals · Correct first
- **NARRATION:** "Fingers home on F and J. Shift for capitals. Slow and correct first. Practise ten minutes a day."
- **VISUAL:** `Recap`.

### Next (about 5 s)

- **ON-SCREEN:** Next: Files and folders
- **NARRATION:** "Next video: files and folders."
- **VISUAL:** `Closing`.

---

## 1.8 Files and folders

**Lesson file:** `lessons/1-08-files-folders.ts` · **Session:** 5 · **Outcomes:** CB7 · **Narration:** 322 words (about 2 min 29 s at 130 words per minute)

**Goal:** The learner can explain files and folders, save a document with a good name into their own folder, find it again, and get a deleted file back.

### Hook (about 14 s)

- **ON-SCREEN:** Paper · Envelope · Cupboard
- **NARRATION:** "At the co-op office, each paper has a name. Papers go in envelopes with labels, and the envelopes go in a cupboard. The computer keeps your work the same way."
- **VISUAL:** `AnalogyCard`: a paper slides into a labelled envelope, which goes into a cupboard.

### Show (about 90 s)

**Beat 1: file and folder (16 s)**
- **ON-SCREEN:** File = paper · Folder = envelope
- **NARRATION:** "One piece of work, with a name, is a file. Like one paper. A folder holds files, like an envelope. A folder can be inside another folder, like a small bag in a big bag."
- **VISUAL:** `FolderTree`: cupboard → shelf → box → paper, then each item turns into its computer icon: disk, folder, folder, file.

**Beat 2: good names (14 s)**
- **ON-SCREEN:** ✗ doc1 · ✓ goat-sales-march-2025
- **NARRATION:** "The name is the most important thing. Doc one says nothing. Goat sales March twenty twenty-five says what and when. Calling every file document is like calling all your goats goat."
- **VISUAL:** Two file icons: `doc1` with a red ✗, `goat-sales-march-2025` with a green ✓. A herd of goats all labelled "goat" with a puzzled face.

**Beat 3: make your folder (14 s)**
- **ON-SCREEN:** Right-click → New Folder
- **NARRATION:** "Open the file manager. Go into Practice. Right-click an empty space, choose New Folder, and type your name. Press Enter."
- **VISUAL:** `MockDesktop` file manager: Desktop → Practice; right-click menu; New Folder; `amina` typed.

**Beat 4: Save As (20 s)**
- **ON-SCREEN:** Save As: Where? Name?
- **NARRATION:** "The first time you save, the Save As window asks two things. Where? Go into your folder, and read its name at the top. What name? Type a good name. Click Save. After that, Control S saves again, in the same place."
- **VISUAL:** Save As window: the folder path `Practice › amina` is circled; the name `my-goats` is typed; Save clicked; the title bar shows `my-goats.odt`. Then Ctrl+S overlay with a small tick.

**Beat 5: find it again (12 s)**
- **ON-SCREEN:** Find: open folders · or search
- **NARRATION:** "To find it, open the file manager and go into your folder. Or type part of the name in the search box."
- **VISUAL:** File manager: double-clicks into `amina`; then the search box shows `goats` and the file appears.

**Beat 6: delete and get it back (14 s)**
- **ON-SCREEN:** Delete → Bin → Restore
- **NARRATION:** "Deleted by mistake? It goes to the Recycle Bin, or Trash, like a rubbish basket. Open it, right-click the file, and choose Restore. Only emptying the bin loses it for ever."
- **VISUAL:** The file drops into a basket; the basket opens; right-click → Restore; the file flies back. A warning card: "Empty = gone for ever" in red.

### Try it (about 22 s + countdown)

- **ON-SCREEN:** ⏸ Folder · Save As · close · find · open
- **NARRATION:** "Your turn. Pause the video. Make a folder with your name inside Practice. In Writer, type two lines about your goats, and save them in your folder as my goats. Close Writer. Then find the file and open it. Press play when you finish."
- **VISUAL:** `PauseAndTry` with the five steps as small icons.

### Check (about 15 s + 5 s countdown)

- **ON-SCREEN:** Which is the best file name?
- **Answers:** A. `doc1` ✗ · **B. `goat-sales-march-2025` ✓** · C. `new` ✗
- **NARRATION:** "Which is the best file name? A: doc one. B: goat sales March twenty twenty-five. C: new." *(countdown)* "B. It says what is inside and when. You will find it again easily."
- **VISUAL:** `Quiz`.

### Recap (about 12 s)

- **ON-SCREEN:** Good names · Read the folder · Bin → Restore
- **NARRATION:** "Give every file a good name. In Save As, read the folder name before you click Save. Deleted by mistake? Restore it from the bin."
- **VISUAL:** `Recap`.

### Next (about 5 s)

- **ON-SCREEN:** Next: Writer: your first document
- **NARRATION:** "Next video: Writer, your first document."
- **VISUAL:** `Closing`.

---

## 1.9 Text vs numbers

**Lesson file:** `lessons/1-09-text-vs-numbers.ts` · **Session:** 8 · **Outcomes:** CB8 · **Narration:** 305 words (about 2 min 21 s at 130 words per minute)

**Goal:** The learner can say whether something is text or a number, and explain the phone number that loses its 0, `"1"` joined with `"1"` giving `"11"`, and `"10"` sorting before `"9"`.

### Hook (about 14 s)

- **ON-SCREEN:** Do you add phone numbers?
- **NARRATION:** "At the market, you add prices: fifty and thirty make eighty. But do you ever add two phone numbers together? Never! So a phone number is not really a number."
- **VISUAL:** `AnalogyCard`: price tags `50` + `30` = `80` in blue; then two phone numbers with a "+" between them and a big red question mark.

### Show (about 90 s)

**Beat 1: two kinds (16 s)**
- **ON-SCREEN:** Number = stones · Text = a sign
- **NARRATION:** "A number is like a pile of stones. You can count it, add it, take away. Text is like letters painted on a sign. A one painted on a sign is just a shape."
- **VISUAL:** `TextVsNumber`: a pile of blue stones labelled `1`; a brown painted sign with `"1"`.

**Beat 2: adding and joining (16 s)**
- **ON-SCREEN:** 1 + 1 = 2 · "1" & "1" = "11"
- **NARRATION:** "Add one and one as numbers, and you get two. But join the text one and the text one, and you get eleven. The computer ties the two signs together like two ropes."
- **VISUAL:** `TextVsNumber`: two stone piles merge into `2` (blue). Two signs slide together into `"11"` (brown), with a rope knot between them.

**Beat 3: the missing zero (20 s)**
- **ON-SCREEN:** 0712345678 → 712345678 ✗
- **NARRATION:** "Type a phone number in a spreadsheet as a number. The computer says: a number never starts with zero. And it throws the zero away. Now the phone number is wrong."
- **VISUAL:** `MockWindow` (Calc), cell A1: `0712345678` is typed; on Enter the `0` falls off and rolls away; the cell shows `712345678` with a red ✗.

**Beat 4: keep it as text (16 s)**
- **ON-SCREEN:** '0712345678 ✓
- **NARRATION:** "Type an apostrophe first. It tells the spreadsheet: this is text. The zero stays. Look: numbers sit on the right of the cell, text sits on the left."
- **VISUAL:** Cell A2: `'0712345678` typed; on Enter it shows `0712345678` on the left of the cell, green ✓. Arrows show A1 right-aligned, A2 left-aligned.

**Beat 5: sorting (22 s)**
- **ON-SCREEN:** Numbers: 2, 9, 10, 21, 100 · Text: 10, 100, 2, 21, 9
- **NARRATION:** "Sorting is different too. Numbers are sorted by size: two, nine, ten, twenty-one, one hundred. Text is sorted like names in a register, by the first character. One comes before nine, so the text ten comes before the text nine."
- **VISUAL:** Two columns of cards. Blue number cards line up by height. Brown text cards line up by first character, with the first character of each card highlighted.

### Try it (about 20 s + countdown)

- **ON-SCREEN:** ⏸ A1: 0712345678 · A2: '0712345678
- **NARRATION:** "Your turn. Pause the video. Open LibreOffice Calc. In cell A one, type a phone number starting with zero. In A two, type it again with an apostrophe first. Which one kept the zero? Press play."
- **VISUAL:** `PauseAndTry` with a small grid showing A1 and A2.

### Check (about 16 s + 5 s countdown)

- **ON-SCREEN:** A phone number is…
- **Answers:** **A. Text ✓** · B. A number ✗
- **NARRATION:** "A phone number is: A, text, or B, a number?" *(countdown)* "A, text. We never add phone numbers, and as a number it would lose its first zero. ID numbers and number plates are text too."
- **VISUAL:** `Quiz`; the answer shows a phone number on a brown sign.

### Recap (about 12 s)

- **ON-SCREEN:** Add = number · Name made of digits = text
- **NARRATION:** "If you add it, it is a number. If it is a name made of digits, like a phone number, keep it as text. Text joins and sorts by the first character."
- **VISUAL:** `Recap`.

### Next (about 5 s)

- **ON-SCREEN:** Next: Capitals and searching
- **NARRATION:** "Next video: capitals and searching."
- **VISUAL:** `Closing`.

---

## 1.10 Capitals and searching

**Lesson file:** `lessons/1-10-capitals-searching.ts` · **Session:** 8 · **Outcomes:** CB9 · **Narration:** 308 words (about 2 min 22 s at 130 words per minute)

**Goal:** The learner can say where capitals matter, and find `John`, `JOHN` and `john ` by searching without "match case" and with `=`, `LIKE`, `ILIKE`, `%` and `_`.

### Hook (about 15 s)

- **ON-SCREEN:** John · JOHN · john
- **NARRATION:** "Three clerks write the same customer three ways: with a capital J, in all capitals, and in small letters with a hidden space. To you, one man. To the computer, three different words."
- **VISUAL:** `AnalogyCard`: a register book; three hands write `John`, `JOHN`, `john ` (a small box marks the hidden space); one man's face above all three.

### Show (about 90 s)

**Beat 1: A is not a (12 s)**
- **ON-SCREEN:** A ≠ a
- **NARRATION:** "To the computer, a big A and a small a are different letters. Like a goat and a sheep: similar, but not the same animal."
- **VISUAL:** `CaseMatching`: `A` and `a` side by side with a red ≠; a goat and a sheep beside them.

**Beat 2: where it matters (16 s)**
- **ON-SCREEN:** Passwords: YES · Email: usually NO
- **NARRATION:** "In passwords, capitals matter. Market five with a capital M is a different password from market five with a small m. In email addresses, capitals usually don't matter. Still, type them in small letters."
- **VISUAL:** Two password boxes: `Market5` ✓ opens a padlock, `market5` ✗ stays locked. Then `Amina@example.com` and `amina@example.com` both arrive at the same envelope.

**Beat 3: Find in Writer (18 s)**
- **ON-SCREEN:** Ctrl + F · Match Case ☐ / ☑
- **NARRATION:** "In Writer, Control F opens the Find bar. Search for john: it finds all three, because Find ignores capitals. Tick Match Case, and only the small john is found."
- **VISUAL:** `MockWindow` (Writer) with the name list; Find bar; `john` typed; Find All highlights three lines. Match Case box ticks; only `john ` stays highlighted.

**Beat 4: exact match in a database (14 s)**
- **ON-SCREEN:** = 'John' → John
- **NARRATION:** "A database is a big register kept by a computer. Equals asks for an exact match. Name equals John, with a capital, finds only John."
- **VISUAL:** `CaseMatching`: the query `WHERE name = 'John'`; only the `John` card lights up.

**Beat 5: LIKE and ILIKE (18 s)**
- **ON-SCREEN:** LIKE 'Jo%' · ILIKE 'jo%'
- **NARRATION:** "The percent sign means: any letters after this. Like J o percent finds names starting with J o, and capitals still matter. I like ignores capitals. I like j o percent finds all three Johns, and Joan, and Josephine."
- **VISUAL:** Query `LIKE 'Jo%'`: `John`, `Joan` light up. Query `ILIKE 'jo%'`: `John`, `JOHN`, `john `, `Joan`, `josephine` light up green.

**Beat 6: underscore and the lesson (14 s)**
- **ON-SCREEN:** _ = one letter · Type carefully
- **NARRATION:** "An underscore means exactly one letter: J underscore h n finds John. Many forms don't check what people type. So type carefully, and search ignoring capitals."
- **VISUAL:** `J_hn` with the `_` slot filling with `o`. Then a form with no checking lets `JOHN`, `john ` through; a small "check" stamp appears.

### Try it (about 22 s + countdown)

- **ON-SCREEN:** ⏸ Ctrl + F · `john` · Find All · Match Case
- **NARRATION:** "Your turn. Pause the video. Open names dot O D T in Writer. Press Control F, type john, and click Find All. How many? Now tick Match Case and click Find All again. How many now? Press play."
- **VISUAL:** `PauseAndTry`.

### Check (about 16 s + 5 s countdown)

- **ON-SCREEN:** Which search finds John, JOHN and john?
- **Answers:** A. `name = 'John'` ✗ · **B. `name ILIKE 'jo%'` ✓**
- **NARRATION:** "Which search finds John, JOHN and john? A: name equals John. B: name I like j o percent." *(countdown)* "B. I like ignores capitals, and the percent sign allows any letters after, even the hidden space."
- **VISUAL:** `Quiz`; B's matching cards light up.

### Recap (about 12 s)

- **ON-SCREEN:** A ≠ a · Passwords: capitals matter · ILIKE ignores capitals
- **NARRATION:** "To the computer, A is not a. Capitals matter in passwords. To find every spelling, search ignoring capitals."
- **VISUAL:** `Recap`.

### Next (about 5 s)

- **ON-SCREEN:** Next: The internet and searching
- **NARRATION:** "Next video: the internet and searching."
- **VISUAL:** `Closing`.

---

## 1.11 The internet and searching

**Lesson file:** `lessons/1-11-internet-searching.ts` · **Session:** 9 · **Outcomes:** CB10 · **Narration:** 309 words (about 2 min 23 s at 130 words per minute)

**Goal:** The learner can explain the internet, a website, an address and a browser, type an address, and search with a few good words and choose a trustworthy result.

### Hook (about 14 s)

- **ON-SCREEN:** Roads for messages
- **NARRATION:** "Roads join the villages and towns of the country, and other countries. The internet is like those roads, but it carries messages and pictures instead of lorries."
- **VISUAL:** `AnalogyCard`: a map with roads between villages; small envelopes and photos travel along them.

### Show (about 90 s)

**Beat 1: websites and addresses (14 s)**
- **ON-SCREEN:** Website = shop · Address = sign
- **NARRATION:** "Along the roads are shops. On the internet they are websites. Each one has an address, like a shop sign. For example, wikipedia dot org."
- **VISUAL:** Shops along the road get signs; one sign reads `wikipedia.org` (brown).

**Beat 2: the browser (12 s)**
- **ON-SCREEN:** Browser = your motorbike
- **NARRATION:** "To travel, you need a vehicle. To visit websites, you need a browser, like Firefox or Chrome. It is your motorbike for the internet."
- **VISUAL:** A motorbike rides up and turns into the `MockBrowser` window.

**Beat 3: the address bar (14 s)**
- **ON-SCREEN:** Address bar → Enter
- **NARRATION:** "Click the long box at the top. This is the address bar. Type the address and press Enter. The page opens. Back takes you to the page before. F five loads it again."
- **VISUAL:** `MockBrowser`: click ripple on the address bar; `wikipedia.org` typed; page loads. The Back arrow and the F5 `Keycap` each glow.

**Beat 4: searching (16 s)**
- **ON-SCREEN:** ✗ my goat is sick what can I do please help · ✓ goat sick not eating
- **NARRATION:** "Don't know the address? Type a few good words in the same box. Not a long sentence. Three to five key words, like goat sick not eating. A search engine shows a list of places."
- **VISUAL:** The long sentence fades with a red ✗; the short phrase types with a green ✓; a results list appears.

**Beat 5: choose a good result (18 s)**
- **ON-SCREEN:** Read the address · Ad = paid
- **NARRATION:** "Not every answer is true, just like not every seller is honest. Read the address of each result. A name you know, like a government site, a university or Wikipedia, is usually good. Ad or Sponsored means a paid advert."
- **VISUAL:** `MockBrowser` results: the addresses under each title glow one by one; one result has an "Ad" label circled.

**Beat 6: data is fuel (12 s)**
- **ON-SCREEN:** Video = lots of data
- **NARRATION:** "Every page uses data from your bundle, like fuel for the motorbike. Videos use a lot. Text uses little. Close what you don't need."
- **VISUAL:** A fuel gauge drops a little for a text page and a lot for a video.

### Try it (about 20 s + countdown)

- **ON-SCREEN:** ⏸ Search: weather + your town + tomorrow
- **NARRATION:** "Your turn. Pause the video. Search for tomorrow's weather in your town. Before you click a result, read its address. No internet? Open the saved weather page instead. Then press play."
- **VISUAL:** `PauseAndTry`.

### Check (about 16 s + 5 s countdown)

- **ON-SCREEN:** Which search is better?
- **Answers:** A. `my goat is sick what can I do please help` ✗ · **B. `goat sick not eating` ✓**
- **NARRATION:** "Which search is better? A: my goat is sick, what can I do, please help. B: goat sick not eating." *(countdown)* "B. A few key words work best. If you don't find it, change the words and try again."
- **VISUAL:** `Quiz`.

### Recap (about 12 s)

- **ON-SCREEN:** Address bar · Few key words · Read the address
- **NARRATION:** "Type an address or a few key words in the address bar. Read the address of a result before you trust it. Save data: close what you don't need."
- **VISUAL:** `Recap`.

### Next (about 5 s)

- **ON-SCREEN:** Next: Hyperlinks
- **NARRATION:** "Next video: hyperlinks."
- **VISUAL:** `Closing`.

---

## 1.12 Staying safe

**Lesson file:** `lessons/1-12-staying-safe.ts` · **Session:** 10 · **Outcomes:** CB10, CB1, CB9 · **Narration:** 315 words (about 2 min 25 s at 130 words per minute)

**Goal:** The learner can make a strong passphrase, spot the warning signs of a fake (phishing) message, and lock the computer with Super+L.

### Hook (about 14 s)

- **ON-SCREEN:** Don't bite the hook
- **NARRATION:** "A fisherman puts a worm on a hook. The fish sees food, bites, and is caught. Thieves do the same with messages. It is called phishing, said like fishing."
- **VISUAL:** `AnalogyCard`: a fish approaches a worm on a hook; the worm becomes an SMS bubble saying "You won!".

### Show (about 90 s)

**Beat 1: passwords are keys (16 s)**
- **ON-SCREEN:** Never share · Different for each · Hard to guess
- **NARRATION:** "A password is a key, like your mobile money PIN. Three rules. Never give it to anyone. Real companies never ask for it. Use a different one for each account. And make it hard to guess."
- **VISUAL:** A key ring; three keys light up with the three rules. A "1234" key snaps with a red ✗.

**Beat 2: build a passphrase (18 s)**
- **ON-SCREEN:** Brown goat eats mango 7!
- **NARRATION:** "Take three or four words that make a picture only you know. Add a number and a sign. Long, easy for you, hard for others. Capitals matter. And don't use this example: make your own."
- **VISUAL:** `PassphraseBuilder`: words `Brown`, `goat`, `eats`, `mango` drop in; `7` (blue) and `!` add; the strength bar grows to green. A stamp "Example only" appears.

**Beat 3: a fake message (20 s)**
- **ON-SCREEN:** Spot the signs
- **NARRATION:** "Look at this message. Congratulations! You have won fifty thousand. Send your PIN now. A prize you never entered. It asks for your PIN. It says hurry. And it comes from a normal phone number. It is fake."
- **VISUAL:** `MessageCard` with the SMS from the lesson's card 1 (numbers in blue); "won", "PIN", "now" and the phone number get red circles one by one.

**Beat 4: warning signs (16 s)**
- **ON-SCREEN:** Hurry · Prize · PIN · Send money back · Strange link
- **NARRATION:** "Watch for these signs. Hurry. A prize that is too good to be true. A request for your PIN, password or code. Please send back money sent by mistake. A strange link or number."
- **VISUAL:** `Points`: five warning cards flip over one by one, each with a small red icon.

**Beat 5: when in doubt (12 s)**
- **ON-SCREEN:** Stop · Check · Call the official number
- **NARRATION:** "When in doubt, stop. Do not click or reply. Check your real balance yourself. Call the company on the number you know, not the number in the message."
- **VISUAL:** A red stop hand; then a phone showing a balance; then a card with "official number" (no digits shown).

**Beat 6: lock it (10 s)**
- **ON-SCREEN:** Super + L
- **NARRATION:** "And when you walk away from a computer, even for one minute, lock it. Super and L."
- **VISUAL:** `Keycap` Super + L; `MockDesktop` turns into a lock screen with a padlock.

### Try it (about 20 s + countdown)

- **ON-SCREEN:** ⏸ Think of a passphrase · Super + L
- **NARRATION:** "Your turn. Pause the video. Think of your own passphrase, in your head. Do not write it here. Then press Super and L, and unlock the computer again. Press play."
- **VISUAL:** `PauseAndTry`.

### Check (about 18 s + 5 s countdown)

- **ON-SCREEN:** "I'm from the phone company. Tell me the code we sent you."
- **Answers:** A. Tell them the code ✗ · **B. Don't tell. Hang up ✓**
- **NARRATION:** "Someone calls: I am from the phone company, tell me the code we sent you. A: tell them the code. B: don't tell, and hang up." *(countdown)* "B. Real companies never ask for your code, PIN or password."
- **VISUAL:** `Quiz` with a phone-call picture.

### Recap (about 12 s)

- **ON-SCREEN:** Long passphrase · Nobody real asks for your PIN · Super + L
- **NARRATION:** "Use a long passphrase, different for each account. Nobody real asks for your PIN. Walk away? Super and L."
- **VISUAL:** `Recap`.

### Next (about 6 s)

- **ON-SCREEN:** Well done! Next topic: Programming
- **NARRATION:** "Well done. That is the end of Computer Basics. Next topic: programming."
- **VISUAL:** `Closing` with a small celebration.

---

## 1.13 What the cursor is telling you

**Lesson file:** `lessons/1-13-cursor-shapes.ts` · **Session:** 2 (watch right after 1.2) · **Outcomes:** CB11 · **Narration:** 330 words (about 2 min 32 s at 130 words per minute)

**Goal:** The learner can read the main cursor shapes (arrow, hand, I-beam, busy, resize, move, not allowed) and hover to see a hint.

### Hook (about 14 s)

- **ON-SCREEN:** Read the cursor's face
- **NARRATION:** "At the market, you can read a seller's face before they speak. Happy. Busy. Or, don't touch that! The mouse pointer has faces too. Let's learn to read them."
- **VISUAL:** `AnalogyCard`: three seller faces (smiling, busy counting money, hand up "no"), each turning into a cursor shape (arrow, spinner, not-allowed sign).

### Show (about 90 s)

**Beat 1: the arrow (10 s)**
- **ON-SCREEN:** ↖ Arrow = point and choose
- **NARRATION:** "This is the normal arrow, the pointer. It means: point and choose. Nothing special here."
- **VISUAL:** `CursorGallery`: the arrow glides over an empty `MockDesktop`; its card appears at the side.

**Beat 2: the hand (12 s)**
- **ON-SCREEN:** Hand = you can click
- **NARRATION:** "Over a link or a button, the arrow becomes a hand. The hand means: you can click here. You will see it a lot on websites."
- **VISUAL:** The pointer moves onto a blue underlined link in a small browser window and becomes the hand; the card "Hand" appears.

**Beat 3: the I-beam (16 s)**
- **ON-SCREEN:** I-beam = type here
- **NARRATION:** "Over a place for writing, it becomes a tall thin I. This is the I-beam. It means: you can type or choose words here. Click, and a blinking line appears. The blinking line is where your letters will go."
- **VISUAL:** The pointer moves over a Writer page (`MockWindow`) and becomes the I-beam; click ripple; the blinking text cursor appears. A label points to each: "your mouse" and "your letters".

**Beat 4: busy (14 s)**
- **ON-SCREEN:** Busy = WAIT
- **NARRATION:** "A spinning circle means the computer is busy. Wait. Don't click again and again. Like a shopkeeper counting money: if you shout, he only gets slower."
- **VISUAL:** Writer is opening; the pointer becomes the spinning circle. Repeated clicks open three more windows (red ✗), then rewind; one patient wait opens one window (green ✓).

**Beat 5: resize and move (16 s)**
- **ON-SCREEN:** ↔ resize · ✥ move
- **NARRATION:** "On the edge of a window, you see a double arrow. Press and drag to make it bigger or smaller. A four-way arrow means you can move the thing, for example a picture in Writer."
- **VISUAL:** The pointer creeps to a window edge and becomes ↔; the window stretches. Then over a picture in Writer it becomes the four-way arrow; the picture moves.

**Beat 6: not allowed (10 s)**
- **ON-SCREEN:** ⊘ Not allowed
- **NARRATION:** "A circle with a line through it means no. You can't drop that here. Let go somewhere else, or press Escape."
- **VISUAL:** An icon is dragged over a place it cannot go; the pointer shows the not-allowed sign; `Esc` `Keycap` presses and the icon returns.

**Beat 7: hover (12 s)**
- **ON-SCREEN:** Hover = rest, don't click
- **NARRATION:** "Hover means: rest the mouse on something without clicking. Often a small box appears with a hint. It is free and safe. Not sure what a button does? Hover first."
- **VISUAL:** The pointer rests on the **B** button in Writer's toolbar; after a short pause a tooltip appears: "Bold (Ctrl+B)".

### Try it (about 22 s + countdown)

- **ON-SCREEN:** ⏸ Find: arrow · I-beam · double arrow · Hover on B
- **NARRATION:** "Your turn. Pause the video. Move your mouse slowly. Find the arrow on the desktop, the I-beam on a Writer page, and the double arrow on a window's edge. Then hover on the B button in Writer and read its name. Press play."
- **VISUAL:** `PauseAndTry` with the three cursor pictures to tick off.

### Check (about 16 s + 5 s countdown)

- **ON-SCREEN:** The pointer looks like this. What do you do? *(spinner picture)*
- **Answers:** A. Click again and again ✗ · **B. Wait ✓** · C. Switch off ✗
- **NARRATION:** "The pointer looks like this. What do you do? A: click again and again. B: wait. C: switch off." *(countdown)* "B, wait. The computer is busy. Extra clicks only make it slower, or open many copies."
- **VISUAL:** `Quiz`; the spinner stops and a window opens calmly.

### Recap (about 12 s)

- **ON-SCREEN:** Hand = click · I-beam = type · Spinner = wait
- **NARRATION:** "The pointer changes shape to tell you what you can do. Hand: click. I-beam: type. Spinner: wait. Not sure? Hover first."
- **VISUAL:** `Recap` with the three cursor pictures.

### Next (about 5 s)

- **ON-SCREEN:** Next: Windows and the taskbar
- **NARRATION:** "Next video: windows and the taskbar."
- **VISUAL:** `Closing`; the double-arrow cursor stretches the card.

---

## 1.14 Writer: your first document

**Lesson file:** `lessons/1-14-writer-first-document.ts` · **Session:** 6 · **Outcomes:** CB12 · **Narration:** 327 words (about 2 min 31 s at 130 words per minute)

**Goal:** The learner can type a short letter in LibreOffice Writer, select text three ways, make a heading, bold text and a bullet list, and save it as `.odt`.

### Hook (about 15 s)

- **ON-SCREEN:** Fix mistakes anywhere
- **NARRATION:** "At the co-op office, letters used to be written by hand. One mistake, and you started again. LibreOffice Writer lets you fix a mistake anywhere. And it is free."
- **VISUAL:** `AnalogyCard`: a hand-written letter with a crossed-out word, crumpled; then a clean letter on a `MockWindow` Writer page.

### Show (about 90 s)

**Beat 1: the window (14 s)**
- **ON-SCREEN:** Menus · Toolbar · Page
- **NARRATION:** "This is Writer. At the top, the menus: every job is in one of them. Under them, the toolbar, with pictures for everyday jobs. And the big white page, where you type."
- **VISUAL:** `MockWindow` (Writer): the menu bar, the toolbar and the page highlight one after another; over the page the pointer becomes the I-beam.

**Beat 2: Enter only at the end (14 s)**
- **ON-SCREEN:** Enter = end of paragraph
- **NARRATION:** "Type your letter. At the end of a line, don't press Enter. The words flow to the next line by themselves, like water into the next furrow. Press Enter only at the end of a paragraph."
- **VISUAL:** The paragraph "I am a member of Hillside Farmers' Co-operative…" types itself; words wrap to the next line; a small water animation follows the wrap. `Enter` presses only at the paragraph end.

**Beat 3: select three ways (18 s)**
- **ON-SCREEN:** Drag · Double-click = word · Triple-click = sentence
- **NARRATION:** "Before you change words, select them. Drag across them. Or double-click: one word. Or click three times: one sentence. Click four times for the whole paragraph."
- **VISUAL:** Drag highlights `Dear Co-op Secretary,`; double-click highlights `maize`; three clicks highlight one sentence; four clicks the paragraph. A click counter shows 1, 2, 3, 4.

**Beat 4: careful with selected words (10 s)**
- **ON-SCREEN:** Oops? Ctrl + Z
- **NARRATION:** "If words are selected and you type, the new letters replace them. Oops? Control Z brings them back."
- **VISUAL:** `maize` is selected, `sorghum` typed over it; Ctrl+Z overlay; `maize` returns.

**Beat 5: heading, bold, list (20 s)**
- **ON-SCREEN:** Ctrl + 1 heading · Ctrl + B bold · • list
- **NARRATION:** "Click in the title and press Control one. It becomes a heading. Select your name and press Control B for bold. Select the seed lines and click the bullet list button. Each line gets a dot."
- **VISUAL:** `Request for seed` grows into Heading 1; the surname turns bold; the three seed lines get bullets after a click on "Toggle Unordered List" (tooltip shown on hover).

**Beat 6: save as dot O D T (14 s)**
- **ON-SCREEN:** Ctrl + S → seed-order.odt
- **NARRATION:** "Press Control S. Go into your folder, type the name seed order, and click Save. Writer saves its own type of file: dot O D T. For a friend with Microsoft Word, Save As can also make a dot docx copy."
- **VISUAL:** Save As window: `Practice › amina`, name `seed-order`, type "ODF Text Document (.odt)"; the title bar shows `seed-order.odt`. A second file icon `seed-order.docx` appears beside it.

### Try it (about 25 s + countdown)

- **ON-SCREEN:** ⏸ Heading · 3 seed lines · bullet list · save
- **NARRATION:** "Your turn. Pause the video. In Writer, type Request for seed, and make it a heading with Control one. Type three seed lines and make them a bullet list. Save it in your folder as seed order. Then press play."
- **VISUAL:** `PauseAndTry` with a small picture of the finished letter.

### Check (about 16 s + 5 s countdown)

- **ON-SCREEN:** Select ONE word quickly?
- **Answers:** **A. Double-click it ✓** · B. Click three times ✗ · C. Right-click it ✗
- **NARRATION:** "How do you select one word quickly? A: double-click it. B: click three times. C: right-click it." *(countdown)* "A. Double-click selects a word. Three clicks select a whole sentence. Right-click shows a list."
- **VISUAL:** `Quiz`.

### Recap (about 12 s)

- **ON-SCREEN:** Enter = end of paragraph · Select first · Save as .odt
- **NARRATION:** "Press Enter only at the end of a paragraph. Select first, then format. Save in your folder as dot O D T."
- **VISUAL:** `Recap`.

### Next (about 5 s)

- **ON-SCREEN:** Next: Writer: tables, pictures and PDF
- **NARRATION:** "Next video: Writer, tables, pictures and P D F."
- **VISUAL:** `Closing`.

---

## 1.15 Writer: tables, pictures and PDF

**Lesson file:** `lessons/1-15-writer-tables-pdf.ts` · **Session:** 7 · **Outcomes:** CB12 · **Narration:** 334 words (about 2 min 34 s at 130 words per minute)

**Goal:** The learner can add a table and a picture, fix spelling, check print preview, and export the document as a PDF to share.

### Hook (about 14 s)

- **ON-SCREEN:** One notice: wall + WhatsApp
- **NARRATION:** "The co-op needs a price notice. One copy for the wall, and one for members' phones. Today we make it in Writer, and send it as a P D F."
- **VISUAL:** `AnalogyCard`: a notice pinned on a wooden wall, and the same notice arriving in a phone chat.

### Show (about 90 s)

**Beat 1: a table (18 s)**
- **ON-SCREEN:** Table → Insert Table · Tab = next cell
- **NARRATION:** "Open the Table menu and choose Insert Table. Two columns, four rows. Insert. Type in a cell, and press Tab to jump to the next one, like walking along the stalls. Tab in the last cell adds a new row."
- **VISUAL:** `MockWindow` (Writer): Table menu → Insert Table dialog (Columns 2, Rows 4) → a grid. `Crop`, `Price per kg`, `Maize`, `Beans`, `Tomatoes` fill in with Tab presses; price cells show a blue "?" (learners use their own market's prices). A new row appears on the last Tab.

**Beat 2: a picture (16 s)**
- **ON-SCREEN:** Insert → Image · drag a corner
- **NARRATION:** "Open Insert, then Image, and choose your photo. It is often too big. Click it, and drag a corner square towards the middle. Watch the pointer: double arrow to resize, four-way arrow to move."
- **VISUAL:** A maize photo drops in large; corner handles appear; the pointer becomes the diagonal double arrow and the photo shrinks; then the four-way arrow moves it.

**Beat 3: spell check (20 s)**
- **ON-SCREEN:** Red wavy line → right-click
- **NARRATION:** "A red wavy line means: Writer doesn't know this word. Right-click it, and Writer suggests spellings. You choose the right one. Writer suggests; you decide. F seven checks the whole document."
- **VISUAL:** The sentence `The co-op meating is on Saterday. Bring your tomatos.` with red wavy lines. Right-click `meating` → list → `meeting` clicked; `Saterday` → `Saturday`; F7 `Keycap` and the Spelling window fix `tomatos` → `tomatoes`.

**Beat 4: print preview (14 s)**
- **ON-SCREEN:** File → Print Preview
- **NARRATION:** "Before you print, look. Print preview shows the page exactly as it will come out. Portrait stands tall. Landscape lies on its side. Paper and ink cost money: check first, print once."
- **VISUAL:** The page shown whole in preview; it flips between portrait and landscape; a "Close Preview" button glows.

**Beat 5: export as PDF (14 s)**
- **ON-SCREEN:** File → Export As → Export as PDF
- **NARRATION:** "Save your work first. Then open File, Export As, Export as P D F. Click Export, choose your folder, and Save."
- **VISUAL:** Menu path animates step by step; the options window, Export clicked; the save window; a `prices-notice.pdf` icon appears beside `prices-notice.odt`.

**Beat 6: why PDF (10 s)**
- **ON-SCREEN:** PDF = same on every phone
- **NARRATION:** "A P D F is like a photocopy. It looks the same on every phone and computer, and nobody changes it by mistake. Keep the dot O D T to make changes."
- **VISUAL:** The PDF opens identically on a laptop and two different phones. The `.odt` icon gets a pencil, the `.pdf` icon a share arrow.

### Try it (about 22 s + countdown)

- **ON-SCREEN:** ⏸ Table · fix a spelling · Export as PDF
- **NARRATION:** "Your turn. Pause the video. Make a small table of three things you sell. Fix one spelling mistake. Export it as a P D F in your folder, and open the P D F. Then press play."
- **VISUAL:** `PauseAndTry`.

### Check (about 16 s + 5 s countdown)

- **ON-SCREEN:** Send the notice to members' phones. Which file?
- **Answers:** A. `prices-notice.odt` ✗ · **B. `prices-notice.pdf` ✓**
- **NARRATION:** "Which file do you send to members' phones? A: the dot O D T. B: the P D F." *(countdown)* "B, the P D F. It looks the same on every phone. Keep the dot O D T for your changes."
- **VISUAL:** `Quiz`.

### Recap (about 12 s)

- **ON-SCREEN:** Tab in tables · Right-click red words · Send the PDF
- **NARRATION:** "In a table, Tab takes you to the next cell. Right-click a red wavy word to fix it. Look at print preview, then send the P D F."
- **VISUAL:** `Recap`.

### Next (about 5 s)

- **ON-SCREEN:** Next: Text vs numbers
- **NARRATION:** "Next video: text versus numbers."
- **VISUAL:** `Closing`.

---

## 1.16 Hyperlinks

**Lesson file:** `lessons/1-16-hyperlinks.ts` · **Session:** 9 · **Outcomes:** CB13, CB11, CB10 · **Narration:** 309 words (about 2 min 23 s at 130 words per minute)

**Goal:** The learner can recognise a link, hover to read its real address before clicking, open it in a new tab with Ctrl+click, copy it, and make a link in Writer with Ctrl+K.

### Hook (about 15 s)

- **ON-SCREEN:** The words can lie. The address can't.
- **NARRATION:** "Anyone can paint any name on the side of a minibus. But the driver decides where it really goes. Links on the internet are the same. The words can lie. The address can't."
- **VISUAL:** `AnalogyCard`: a minibus painted "MARKET" drives off along a road signposted to a different place.

### Show (about 90 s)

**Beat 1: what a link is (12 s)**
- **ON-SCREEN:** Link = a signpost
- **NARRATION:** "A hyperlink, or link, is words or a picture that take you to another page. Like a signpost on the road. Follow it, and you arrive."
- **VISUAL:** `MockBrowser` showing `links-practice.html`; a signpost graphic morphs into the underlined words "Go to the price list".

**Beat 2: spot it (14 s)**
- **ON-SCREEN:** Blue · underlined · hand
- **NARRATION:** "How do you spot a link? It is often blue, and underlined. And the best clue: hover on it, and the pointer becomes a hand."
- **VISUAL:** The link words glow blue, the underline draws itself, the pointer moves over and turns into the hand (`CursorGallery` hand shape).

**Beat 3: read the real address (18 s)**
- **ON-SCREEN:** Look bottom-left ↙
- **NARRATION:** "Now look at the bottom-left corner of the browser. While you hover, it shows the real address of the link. Keep the mouse still, and read it before you click."
- **VISUAL:** `MockBrowser` status box at the bottom-left fades in with `https://en.wikipedia.org/wiki/Maize` while the hand rests on "Wikipedia: maize". A big arrow points to the corner.

**Beat 4: catch the lying link (18 s)**
- **ON-SCREEN:** Says: Co-op Bank · Goes: co-op-bank-login.example ✗
- **NARRATION:** "This link says Co-op Bank. Hover. The address is co-op bank login dot example. That is not the bank. Don't click. On your phone, press and hold a link to see its address."
- **VISUAL:** Hover on link 3; the status box shows `http://co-op-bank-login.example/verify-pin`; the words and the address appear side by side with a red ✗. An inset phone shows a press-and-hold popup with an address.

**Beat 5: new tab and copy (14 s)**
- **ON-SCREEN:** Ctrl + click = new tab · Right-click → Copy Link
- **NARRATION:** "Hold Control and click: the link opens in a new tab, and your page stays. Look for the new tab at the top. To share a link, right-click it and choose Copy Link."
- **VISUAL:** Ctrl+click overlay; a new tab appears behind the current one and pulses. Then right-click menu → "Copy Link" (Firefox wording; a small caption shows "Chrome: Copy link address").

**Beat 6: make a link in Writer (14 s)**
- **ON-SCREEN:** Select → Ctrl + K → URL → OK
- **NARRATION:** "In Writer, select a word, press Control K, type or paste the address, and click OK. To open it in Writer, hold Control and click."
- **VISUAL:** `MockWindow` (Writer): `Wikipedia` double-clicked; the Hyperlink window opens on Internet; the URL is pasted; OK; the word turns blue and underlined; hover shows the address tooltip.

### Try it (about 22 s + countdown)

- **ON-SCREEN:** ⏸ Hover all 4 links · find 2 lies
- **NARRATION:** "Your turn. Pause the video. Open links practice in your Practice folder. Hover on all four links, and read each address at the bottom-left. Which two links lie? Then press play."
- **VISUAL:** `PauseAndTry` with a small picture of the practice page.

### Check (about 18 s + 5 s countdown)

- **ON-SCREEN:** Says "Co-op Bank" · Address: co-op-bank-login.example
- **Answers:** A. Click it: it says Co-op Bank ✗ · **B. Don't click: the address is not the bank ✓**
- **NARRATION:** "A link says Co-op Bank, but the address is co-op bank login dot example. A: click it. B: don't click it." *(countdown)* "B. The address is not the bank. The words can lie. The address can't."
- **VISUAL:** `Quiz`.

### Recap (about 12 s)

- **ON-SCREEN:** Hover first · Ctrl + click · Ctrl + K
- **NARRATION:** "Hover first, and read the real address. Control click opens a new tab. Control K makes a link in Writer. The words can lie. The address can't."
- **VISUAL:** `Recap`.

### Next (about 5 s)

- **ON-SCREEN:** Next: Staying safe
- **NARRATION:** "Next video: staying safe."
- **VISUAL:** `Closing`.
