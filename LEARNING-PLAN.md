# Learning Plan: What We Teach and How We Put It in Remotion Videos

Two parts:

1. **Part A: how every video teaches,** and how we build it in Remotion.
2. **Part B: what we want people to learn,** topic by topic: objectives, outcomes, how we check, and the video series for each.

## Course objective

Learners who start with no computer experience finish able to:

- use a computer confidently
- handle the maths computing needs
- keep and analyse records with formulas
- store them properly in a database and storage bucket
- build a simple app and website
- run it all in containers
- understand how algorithms and AI work, and write efficient code
- use drones safely in their work and community

## Course outcomes

By the end of the whole course, a learner can:

1. **Use numbers with confidence:** division, remainders, percentages, powers, and how things grow by doubling and halving.
2. **Operate** a computer and phone confidently: keyboard, shortcuts, files, the web, staying safe.
3. **Think like a programmer:** break a job into exact steps and write small programs that do it.
4. **Make data work** with spreadsheet formulas that calculate, look up, clean, check and summarise automatically.
5. **Keep data properly:** records in a database with rules, and files in a storage bucket linked by key.
6. **Build for others:** a working phone app and a web page that solve a local problem.
7. **Explain the internet** and websites, and run a complete system with Docker.
8. **Understand AI from the inside:** algorithms vs learned models, how machines learn and generate, and how to use and check AI-written code.
9. **Write code that stays fast** as data grows, using Big O thinking.
10. **Use drones** safely and legally.

## One project through the whole course

One example grows across the topics, so learners see how everything connects. It's a **farm co-operative's records**:

| Topic | What happens to the co-op's records |
|---|---|
| Spreadsheets | The paper ledger becomes a workbook with formulas: totals, lookups, late payments, a pivot by crop |
| Databases | The workbook moves into `members` and `contributions` tables with rules |
| Storage buckets | Members' crop photos go into a bucket; the database keeps each photo's key |
| Apps | A phone app records new entries |
| Websites | A web page shows the co-op's prices and lets members check their records |
| Docker | Website + database + bucket start together with one command |
| Advanced Programming | Finding duplicate members among 50,000 records goes from minutes to under a second; the contributions table gets an index |

Topics run in this order:

| # | Topic | # | Topic |
|---|---|---|---|
| 0 | **Basic Maths** | 7 | **How the Internet Works** |
| 1 | **Computer Basics** | 8 | **How Websites Work** |
| 2 | **Programming** | 9 | **Docker & Containers** |
| 3 | **Spreadsheets** | 10 | **AI and Algorithms** |
| 4 | **Databases** | 11 | **Advanced Programming: Speed and Big O** |
| 5 | **Storage Buckets** | 12 | **Drones** |
| 6 | **Apps** | | |

Topics 3–5 tell one story about how data is kept (persistence): a paper book → a spreadsheet → a shared database → files in a storage bucket, with the database keeping each file's label. Topics 7–9 then show how apps reach people: the internet → websites → packing an app into containers to run anywhere. Topic 0 lays the number foundations, including doubling (exponentials) and halving (logarithms), that Topic 11 builds on to explain why some code gets slow.

---

## Tools we teach with

Free software that works offline comes first. Learners can use it at home without paying, and the skills carry over to paid tools.

| Job | We teach | Also works the same in |
|---|---|---|
| Documents | **LibreOffice Writer** | Microsoft Word, Google Docs |
| Spreadsheets | **LibreOffice Calc** (formula syntax set to "Excel A1" on class laptops) | Microsoft Excel, Google Sheets |
| Block coding | Scratch 3 (offline editor) | |
| Python | Thonny + the terminal | VS Code |
| Databases | DB Browser for SQLite, then PostgreSQL | |
| Storage buckets | RustFS (S3-compatible) + rclone | Any S3 service |
| Phone apps | MIT App Inventor (needs internet) | |
| Web pages | Any text editor + a browser | VS Code |
| Containers | Docker | |
| AI | Teachable Machine, any chatbot | |

---

## Part A: How every video teaches

### Teaching rules

- **One idea per video.** 2–4 minutes each, made as a *series* of short lessons, not one long film.
- **Start from what they know:** borehole, goats, market, mobile money, weather, bicycle.
- **Show, don't tell:** every sentence on screen has a picture or animation doing the same thing.
- **Slow pace:** one new idea every 6–10 seconds, and text held long enough to read twice.
- **Learners act, not just watch:** every video has at least one "⏸ Pause and try it" moment.
- **Check understanding:** a quick question with a countdown, then the answer revealed.
- **Repeat the main point 3 times:** in the hook, in the middle, and on the recap card.
- **Keep the same look for the same idea everywhere:**
  - text is always brown, numbers always blue
  - keys always look like keycaps
  - "right" is green ✓, "wrong" is red ✗
- **Use few words.** Some learners read slowly, so the voice and the pictures carry the lesson.
- **Use the local language.** Narration is recorded per language. On-screen text comes from a language file.

### Lesson shape (every video follows it)

| # | Part | Length | What happens |
|---|---|---|---|
| 1 | **Hook** | 10–15 s | An everyday comparison: "You already know this…" |
| 2 | **Show** | 40–90 s | The idea, animated step by step |
| 3 | **Try it** | 15–30 s | "⏸ Pause the video and do this", with a countdown ring |
| 4 | **Check** | 15–20 s | Quiz question, 5-second countdown, answer revealed with the reason |
| 5 | **Recap** | 10 s | One card with 2–3 points to remember |
| 6 | **Next** | 5 s | "Next video: …" |

### How we build it in Remotion

- **Lessons are data, not code.**
  - Each lesson is a script file (`lessons/1-04-shift-and-caps.ts`) listing its scenes and text.
  - Trainers can change the words without touching the animations.
  - Each lesson becomes its own Remotion `<Composition>`, made automatically from the list.
- **Scene types** to reuse in every lesson:
  - `Hook`: comparison card with a big picture
  - `Show`: plugs in a topic visual (keyboard, code panel, drone…)
  - `PauseAndTry`: task text, a countdown ring and a ⏸ icon
  - `Quiz`: question, 2–4 picture answers, timer, then the answer and why
  - `Recap`: 2–3 points
  - `Next`: what the next video is
- **Narration drives timing.**
  - Record a voice file per scene and per language: `public/audio/<lang>/<lesson>/<scene>.mp3`.
  - `calculateMetadata` reads each file's length, so scenes stretch to fit the voice and timings never need setting by hand.
  - Captions can be made from the recordings with Remotion's Whisper tools (`npx remotion whisper`) and shown as large subtitles.
- **Languages:**
  - Put all on-screen text in `i18n/<lang>.json`.
  - Pass `lang` as a prop and render each language as a separate file, e.g. `npm run render:all -- --lang=sw`.
- **Real screen recordings** for software lessons (Scratch, App Inventor, Teachable Machine, browser):
  - Record with OBS and bring the clips in with `<OffthreadVideo>`.
  - Add on top: zoom to where the action is, a yellow click ripple, a "keys pressed" display in the corner, and an arrow or highlight box.
- **Fake (mock) screens** when real recordings are too busy:
  - Draw a simple desktop, window, browser or phone as components.
  - They're clearer, they translate, and they never go out of date.
- **Two output sizes:**
  - 720p, small files for phones, WhatsApp and USB sticks
  - 1080p for a projector in class
  - Both from the same project
- **Offline sharing:** copy to USB or SD cards, or put them on an offline learning server such as Kolibri.

### Components

| Component | Status | Used for |
|---|---|---|
| `TitleCard`, `AnalogyCard`, `Points`, `Closing` | ✅ built | All lessons |
| `KeyboardTour`, `Keycap`, `ShortcutGrid` | ✅ built | Computer basics |
| `TextVsNumber`, `CaseMatching` (`=` / `ILIKE`) | ✅ built | Computer basics |
| `BlocksToCode` (Scratch → Python typing) | ✅ built | Programming |
| `PhoneApp` (phone mock-up with form filling in) | ✅ built | Apps |
| `AIClassifier` (examples → model → prediction) | ✅ built | AI |
| `DroneParts` (animated quad with labelled parts) | ✅ built | Drones |
| `PauseAndTry`, `Quiz`, `Recap` | to build | All lessons |
| `MockDesktop` (windows, taskbar, cursor, click ripple) | to build | Computer basics, apps |
| `MouseDemo` (buttons light up as the cursor acts) | to build | Computer basics |
| `TypingPractice` (target text, letters turn green as typed) | to build | Computer basics |
| `FolderTree` (cupboard → shelf → box comparison) | to build | Computer basics |
| `TerminalDemo` (prompt, typed commands, output, errors pointing to the line, a folder picture that follows `cd`) | to build | Programming, internet, Docker |
| `VariableJar` (a labelled jar whose value changes) | to build | Programming |
| `FlowPath` (if/else as a path that splits) | to build | Programming |
| `ScreenRecording` (video + zoom + click + key overlay) | to build | Scratch, App Inventor, Teachable Machine |
| `DroneMotors` (motor-speed bars linked to drone movement) | to build | Drones |
| `SticksDemo` (Mode 2 sticks linked to drone movement) | to build | Drones |
| `ChecklistTicker` (items ticked one by one) | to build | Drones, safety |
| `SheetGrid` (cells, formulas, live totals, fill handle) | to build | Spreadsheets |
| `FormulaTrace` (arrows from referenced cells into the answer) | to build | Spreadsheets |
| `LookupDemo` (a value travels to a table and brings back its match) | to build | Spreadsheets, databases |
| `PivotDemo` (rows slide into groups, totals appear, chart grows) | to build | Spreadsheets, databases |
| `DbTable`, `TableLink`, `SqlQuery` (rows light up on query) | to build | Databases |
| `BucketView`, `PersistFlow` (bucket key ↔ database row) | to build | Storage buckets |
| `PacketJourney`, `IpAddress`, `RequestFlow` | to build | Internet, websites |
| `CodeToPage` (HTML/CSS/JS typed → page builds) | to build | Websites |
| `ContainerShip`, `ComposeStack` | to build | Docker |
| `MangoShare` (sharing into groups; leftover = remainder), `ClockWrap` (modulo on a clock face) | to build | Basic maths, programming |
| `DoublingGrains`, `HalvingCards`, `GrowthRace` (n, n², 2ⁿ, log n racing on one chart) | to build | Basic maths, advanced programming |
| `TypeBoxes` (str / int / float / bool boxes; wrong type bounces off) | to build | Programming |
| `TrainingLoop` (guess → error → turn the dials), `NextWordBars` (word probabilities) | to build | AI |
| `NestedLoopGrid`, `HalvingSearch`, `SortRace`, `CallTree` | to build | Advanced programming |
| `NormaliseSplit` (a repeated column lifts out into its own table) | to build | Databases |
| `CursorGallery` (cursor shapes over a mock screen, each with its meaning) | to build | Computer basics, websites |
| `MockWindow` (LibreOffice Writer / Calc window: menus, toolbar, sheet tabs) | to build | Computer basics, spreadsheets |
| `StateDemo` (one control shown in hover / focus / active / disabled states) | to build | Websites |
| `LaptopParts`, `MockBrowser` (link address shown bottom-left on hover), `PassphraseBuilder`, `MessageCard` | to build | Computer basics |
| `PercentBar`, `BinaryLights`, `BrickStack`, `MoneyLine`, `RunawayBars`, `RoundingLine`, `PriceBars` | to build | Basic maths (see its video-scripts.md) |
| `RobotGrid`, `RecipeCards`, `RepeatCounter`, `IdeaPanel`, `BlockFlow`, `MuseumFrame`, `RunningTotal` | to build | Programming |
| `TabBar`, `LinkJump`, `CalendarStrip`, `ErrorCard`, `CsvView` | to build | Spreadsheets |
| `RuleGate`, `FlatLedger`, `BackupCopy`, `NormalFormGates` | to build | Databases |
| `PaperToPhone`, `BlockSnap`, `BeforeAfterPhone` | to build | Apps |
| `VillageNetwork`, `RouteMap`, `DoorBuilding`, `SpeedRoads` | to build | Internet |
| `UrlSplit` (a URL splits into coloured, labelled parts) | to build | Websites |
| `StepList`, `SackSort`, `TwoFarmers`, `MockChat`, `PredictTable` (rows of inputs → answer; a new row's answer is predicted) | to build | AI |
| `CodeStepper`, `BigOCards`, `HashBins`, `BookIndex`, `QueueChain` | to build | Advanced programming |
| `FlyZoneMap`, `BatteryCompare`, `BuildSteps`, `TopDownPath`, `FarmOverlay` | to build | Drones |

### Making each video

- Write the lesson script as bullets: hook, show steps, try-it task, quiz, recap.
- Record the narration, plain and slow, in each language.
- Build or reuse scenes and preview in Remotion Studio (`mise exec -- npm run studio`).
- **Test with 3–5 real learners.** Watch where they get lost or rewind, and ask them to do the try-it task.
- Fix those parts, then render 720p and 1080p.
- Put the video in the topic's `videos/` folder next to its printable handout.

### Checking that people really learned

- Every video ends with a task they must *do* on a real computer or phone, not just watch.
- The trainer has a checklist per video ("can tick Caps Lock on and off and explain it").
- The quiz answers explain *why*, so wrong guesses still teach.
- A short review video every 3–4 lessons mixes earlier quizzes again.

---

## Part B: What we want people to learn

Every topic has the same shape:

- **Objective:** why the topic matters to the learner.
- **Before this:** what they must already be able to do.
- **Outcomes:** what they can *do* at the end. Each has a code (e.g. `SS7`) so trainers can tick it off per learner.
- **Key words:** the vocabulary they should use correctly.
- **How we check:** a practical task, not a written exam.
- **Videos:** the series, and how each video shows the idea in Remotion.

### 0 · Basic Maths (the number skills everything else uses)

**Objective:** Learners are comfortable with the number ideas that computers, spreadsheets and programs depend on: exact and whole-number division, remainders, why you can't divide by zero, percentages, rounding, powers, and growth by doubling (exponentials) and halving (logarithms). All of it is taught with market, farm and money examples, not exam drills.

**Before this:** nothing. Can be taught alongside Computer Basics.

**Sessions:** 9 × 60 min (8 teaching + a market-day test).

**Outcomes:** by the end, learners can:

| Code | Outcome |
|---|---|
| MA1 | Add, subtract, multiply and divide whole numbers and decimals, using the order of operations (`2 + 3 × 4 = 14`, not 20) and brackets |
| MA2 | Work with negative numbers: debts, losses, temperatures below zero |
| MA3 | Convert between fractions, decimals and percentages, and work out a fee, discount, interest or profit as a percentage |
| MA4 | Divide three ways and say which answers which question: exact `7 ÷ 2 = 3.5`, whole groups `7 // 2 = 3`, remainder `7 mod 2 = 1` (7 mangoes shared by 2 children: 3 each, 1 left over) |
| MA5 | Use the remainder (modulo) for real jobs: even/odd, every 3rd item, wrapping a clock (`14 mod 12 = 2` → 2 pm), the day of the week in 10 days' time |
| MA6 | Explain why you **cannot divide by zero** (sharing 6 mangoes among 0 people has no answer), and recognise the computer's reaction: `#DIV/0!`, `ZeroDivisionError` |
| MA7 | Round to the nearest, up and down; round money to 2 decimal places; know computers store some decimals inexactly (`0.1 + 0.2` → `0.30000000000000004`) |
| MA8 | Use powers and exponents: `2³ = 8`, squares, `10³ = 1,000`, `10⁶` = a million; describe **exponential growth** as repeated doubling (grains on a board, a rumour, a loan's interest) |
| MA9 | Explain a **logarithm** as "how many times must I halve (or double) to get there": `log₂ 8 = 3`, and about 10 halvings take 1,000 cards to 1. Compare how fast `n`, `n²`, `2ⁿ` and `log n` grow, which prepares for Big O |
| MA10 | Find the mean, median, mode and range of a list (prices this week), and read a simple bar or line chart |
| MA11 | Count in binary with 0 and 1, and know bit, byte, KB, MB and GB (data bundles, file sizes) |

**Key words:** sum, product, quotient, remainder, modulo, percentage, round, power/exponent, square, double, halve, logarithm, average, binary, byte.

**How we check:** a "market day" station test. Share stock into equal bundles and state the leftover; work out a 3% mobile-money fee rounded to the cent; explain why dividing by zero fails; play guess-my-number (1–1,000) and predict it takes about 10 halving guesses; fill a table of `n, n², 2ⁿ, log₂ n` for n = 1, 2, 4, 8, 16.

**Videos:**

| # | Video | How we show it |
|---|---|---|
| 0.1 | Order of operations | Bricks stacked in the wrong order collapse; brackets act as a wheelbarrow carried first |
| 0.2 | Negative numbers | A money line: earning walks right, owing walks left past zero |
| 0.3 | Percentages | `PercentBar`: 100 maize cobs, 3 light up for a 3% fee; discount and interest examples |
| 0.4 | Three kinds of division | `MangoShare`: 7 mangoes → 3.5 each (cut), 3 each (whole), 1 left over (remainder) |
| 0.5 | Remainders at work | `ClockWrap`: hours wrap round the clock face; even/odd goats; every 3rd sack |
| 0.6 | You can't divide by zero | Sharing among 5, 2, 1… then 0 children: the answer runs away, then `#DIV/0!` and `ZeroDivisionError` appear |
| 0.7 | Rounding | Prices snap to the nearest 10, up and down; money to 2 decimals; the `0.1 + 0.2` surprise |
| 0.8 | Powers and doubling | `DoublingGrains`: 1, 2, 4, 8… grains overflow the board; `10³`, `10⁶` as piles |
| 0.9 | Logarithms: halving | `HalvingCards`: 1,000 cards halved until one is left, step counter = 10; guess-my-number |
| 0.10 | Who grows fastest? | `GrowthRace`: `log n`, `n`, `n²`, `2ⁿ` race up a chart. Plants this for Topic 11 |
| 0.11 | Averages and charts | Prices of the week as bars; mean line, median card in the middle |
| 0.12 | Binary and bytes | `BinaryLights`: switches count 0–15; a data bundle shown in bytes → GB |

### 1 · Computer Basics (everyone starts here)

**Objective:** Learners feel at home in front of a computer. They read what the mouse cursor is telling them, write and save a document in LibreOffice Writer, follow and make hyperlinks, control the computer with the mouse and keyboard, keep their work in files, and understand that the computer reads exactly what they type: `"1"` is not `1`, and `A` is not `a`.

**Before this:** nothing. This is the starting point. Many learners will already use a phone.

**Sessions:** about 10 × 60–90 min (adds cursor shapes, LibreOffice Writer and hyperlinks).

**Outcomes:** by the end, learners can:

| Code | Outcome |
|---|---|
| CB1 | Switch a computer on, log in, shut it down properly and lock it (Super+L) |
| CB2 | Use the mouse: click, double-click, right-click, drag, scroll |
| CB3 | Open, move, resize, minimise, maximise and close windows, and switch with Alt+Tab |
| CB4 | Name every key and what it does: Shift vs Caps Lock, Tab, Enter, Backspace vs Delete, Esc, F1–F12, Ctrl, Alt, Super, Num Lock, arrows |
| CB5 | Use the everyday shortcuts: Ctrl+C/V/X/Z/Y/S/A/F/P, Alt+Tab, Alt+F4 |
| CB6 | Type a full name, phone number and email address correctly (capitals, `@`, `.`) |
| CB7 | Save a file into a named folder, then find, rename and move it |
| CB8 | Explain text vs numbers: `"1"+"1"="11"`, phone numbers kept as text, `"10"` sorting before `"9"` |
| CB9 | Explain where capitals matter (passwords) and where they don't (email), and find `John` / `JOHN` / `john` with `=`, `LIKE`, `ILIKE`, `%` and `_` |
| CB10 | Search the web well, and spot a fake (phishing) message |
| CB11 | Read the **mouse cursor**: arrow (point and select), hand (a link or button you can click), I-beam (you can type or select text here), spinner/hourglass (busy, wait), resize arrows, move cross, "not allowed" sign. Know that **hovering** (resting the mouse without clicking) often shows a hint or changes the cursor |
| CB12 | Use **LibreOffice Writer**: type and edit; select text (drag, double-click a word, triple-click a sentence, four clicks a paragraph); bold, italic, size and headings; bullet lists; a simple table; insert a picture; spell check; page layout and print preview; save as `.odt` or `.docx` and **export as PDF** |
| CB13 | Use **hyperlinks**: recognise one (hand cursor, underline or colour); hover to see where it really goes before clicking; open in a new tab (Ctrl+click); copy a link; insert one in Writer (Ctrl+K). Ties to phishing (CB10): the words of a link can lie, the address can't |

**Key words:** cursor, pointer, hover, I-beam, click, window, taskbar, file, folder, shortcut, document, PDF, hyperlink, link address, text, number, case-sensitive, wildcard, browser, phishing.

**How we check:** a 15-minute station test. Name five cursor shapes the trainer points to. Start the computer, open LibreOffice Writer, type and save a given sentence into a named folder, copy and paste it, find the file again, lock the screen. Then explain `"1"` vs `1` in their own words.

**Videos:**

| # | Video | How we show it |
|---|---|---|
| 1.1 | Parts of a computer; on, off, log in | Labelled laptop drawing; mock login screen; "never just pull the plug" comparison |
| 1.2 | The mouse | `MouseDemo`: the button lights up as the cursor clicks, double-clicks or drags on `MockDesktop`. Try it: drag a file into a folder |
| 1.3 | Windows and the taskbar | `MockDesktop`: open, minimise, maximise, close; Alt+Tab with a key overlay |
| 1.4 | Letters, numbers, Shift and Caps Lock | `KeyboardTour` part 1: `a → A` with Shift; Caps Lock's light. Quiz: "Which key for ONE capital?" |
| 1.5 | The control keys | `KeyboardTour` part 2: Esc, Tab, F keys, Ctrl, Alt, Super, Num Lock, each with a one-line job |
| 1.6 | Shortcuts | `ShortcutGrid`, plus a mock text editor where Ctrl+C / Ctrl+V really copy text on screen |
| 1.7 | Typing practice | `TypingPractice`: target text, letters turn green; learners type along |
| 1.8 | Files and folders | `FolderTree`: cupboard → shelf → box → paper, then the same on `MockDesktop` |
| 1.9 | Text vs numbers | `TextVsNumber`: `"1"+"1"="11"` vs `1+1=2`; sorting; the phone number losing its `0` |
| 1.10 | Capitals and searching | `CaseMatching`: `A ≠ a`; `=`, `LIKE`, `ILIKE`, `%`, `_`; messy data typed with no checking |
| 1.11 | The internet and searching | Mock browser: address bar vs search box; good search words |
| 1.12 | Staying safe | A strong passphrase built up step by step; a spot-the-fake quiz; Super+L |
| 1.13 | What the cursor is telling you | `CursorGallery`: the cursor glides over a mock screen and changes shape: arrow on the desktop, hand on a link, I-beam in a text box, spinner while a program opens, resize arrows on a window edge, "not allowed" over a greyed button. Each shape gets a one-line meaning. Teach right after 1.2 |
| 1.14 | Writer: your first document | `MockWindow` of LibreOffice Writer: type a letter to the co-op; select with drag, double-click, triple-click; bold a heading; make a list; save as `.odt` |
| 1.15 | Writer: tables, pictures and PDF | Insert a price table and a photo; spell check; print preview; File → Export as PDF; why PDF (looks the same on every phone) |
| 1.16 | Hyperlinks | Hover a link: the hand cursor appears and the real address shows at the bottom. A link whose words say "co-op bank" but whose address goes elsewhere is caught. Ctrl+click opens a new tab; Ctrl+K makes a link in Writer |

### 2 · Programming

**Objective:** Learners understand that a computer follows exact instructions, and can write small programs that solve real problems. They meet the **terminal**, where they type commands instead of clicking. This thinking is used by every later topic: formulas, SQL, apps, websites, networks and Docker.

**Before this:** Basic Maths (MA1, MA4–MA7) and Computer Basics (CB1–CB8).

**Sessions:** 11: 3 unplugged, 2 Scratch, 1 terminal, 4 Python (incl. types and the error museum), 1 optional micro:bit; plus a final check.

**What learners build (the milestones):**

| Stage | Project | What it proves |
|---|---|---|
| Scratch, fun | **Catch the Mangoes**: a basket moves with the arrow keys, mangoes fall at random, each catch adds 1 to the score | Events, loops (`forever`, `repeat until`), decisions (`if touching`), a variable (`score`), random numbers |
| Scratch, useful | **Market calculator**: asks kg and price per kg, says the total | Input, variables, a calculation, output |
| Terminal | Make a `programs` folder, move into it, and run a Python file by typing `python market.py` | Typing commands; folders; running programs without clicking |
| Python | **The same market calculator in Python**, written side by side with the Scratch version | "I already knew this program; only the writing changed" |
| Python, grown up | **Market calculator v2**: several items in a loop until a blank line, a running total, the average price, and no crash on bad input or zero items | Loops, lists, types, `try`/`except`, avoiding division by zero |

**Outcomes:** by the end, learners can:

| Code | Outcome |
|---|---|
| PR1 | Give exact step-by-step instructions (an algorithm) and find the mistake in someone else's |
| PR2 | Explain and use sequence, loops, decisions (if/else) and variables, first in Scratch |
| PR10 | Build **Catch the Mangoes** and the **market calculator** in Scratch, then change the game on their own (faster mangoes, a rotten mango that takes a point away, a win at 10 points) |
| PR11 | Use the **terminal**: open it, read the prompt, see where they are (`pwd` / `cd`), list files (`ls` / `dir`), make and enter a folder (`mkdir`, `cd`), run a program (`python market.py`), stop one (Ctrl+C), reuse a command (↑) and complete a name (Tab) |
| PR3 | Write, save and run a Python program with `print` and `input`, starting with the market calculator they built in Scratch |
| PR4 | Use the basic data types: **string** `"goat"`, **integer** `12`, **float** `2.5`, **boolean** `True`/`False`; check them with `type()` and convert with `int()`, `float()`, `str()`. Explain why `"1" + "1"` gives `"11"` and `"1" + 1` is an error |
| PR5 | Use `/` (exact), `//` (whole groups) and `%` (remainder) in code, e.g. even/odd and splitting stock into bundles |
| PR6 | Recognise and fix common errors: `ZeroDivisionError` (check before dividing), `TypeError` (mixing text and numbers), `ValueError` (`int("five")`), `NameError` (typo), `IndentationError`; know floats aren't exact (`0.1 + 0.2`) and use `round()` |
| PR7 | Use `if/elif/else`, `for` and `while` loops, and lists |
| PR8 | Read an error message, find the line, and fix it |
| PR9 | Build one useful program alone: **market calculator v2**, a goat calculator, price converter, quiz or stall-profit calculator |

*(PR10 and PR11 were added later, so they sit in teaching order rather than number order.)*

**Key words:** algorithm, instruction, sequence, loop, condition, variable, event, sprite, string, integer, float, boolean, type, input, output, list, bug, error, exception, terminal, command, prompt, folder/directory.

**How we check:**
1. **Scratch:** show Catch the Mangoes working, plus one change they made themselves.
2. **Terminal:** with no mouse, open the terminal, make a folder, go into it, and run a Python file the trainer gives them.
3. **Python:** write a small program from a spoken request ("ask how many goats and the price, print the total value and the average price"), run it from the terminal, then fix three planted bugs: a `TypeError` from unconverted `input()`, a `ZeroDivisionError` when the count is 0, and a misspelt variable.

**Videos:**

| # | Video | How we show it |
|---|---|---|
| 2.1 | What is a program? | Animated robot game: a figure follows directions to the borehole exactly, including a silly mistake |
| 2.2 | Steps in order | Recipe cards dragged into order; the wrong order gives a funny result |
| 2.3 | Loops | Watering 10 plants by hand vs `repeat 10`, with a counter ticking up |
| 2.4 | Decisions | `FlowPath`: the path splits at "Is it raining?", and goats go inside or out to graze |
| 2.5 | Scratch tour | `ScreenRecording` of the offline Scratch editor, zoomed with click highlights |
| 2.6 | Build: Catch the Mangoes | Screen recording of the build, block by block. A side panel names each idea as it appears (event, loop, if, variable, random). Ends with "now change it" challenges |
| 2.7 | Build: market calculator in Scratch | `ask` → `answer` → `set kg` → `say join "Total: "`, with the numbers flowing through the blocks |
| 2.8 | Meet the terminal | The mobile-money comparison: tapping an app vs dialling a code. Then `TerminalDemo`: the prompt blinks, `pwd`, `ls`, `mkdir programs`, `cd programs`, each with a plain-words caption and a folder picture that changes to match |
| 2.9 | Same program, two ways | `BlocksToCode`: the Scratch market calculator on the left and the Python lines typing on the right, matched by colour; then `python market.py` runs in the terminal |
| 2.10 | Variables and types | `VariableJar` + `TypeBoxes`: a jar `goats` holds `12` (int), `price` holds `2.5` (float), `name` holds `"Neema"` (str), `sold` holds `True` (bool). Wrong-shaped values bounce off; `int("12")` reshapes text into a number |
| 2.11 | Text vs numbers in code | `"1" + "1"` → `"11"`; `1 + 1` → `2`; `"1" + 1` → red `TypeError` with the fix `int("1") + 1` |
| 2.12 | Common errors and how to fix them | `TerminalDemo`: `300 / 0` (300 shared among 0 members) → `ZeroDivisionError`, fixed with `if count != 0:`; `int("five")` → `ValueError`; a typo → `NameError`; bad spacing → `IndentationError`; `0.1 + 0.2` → `round()` |
| 2.13 | Python: if, loops, lists | Market calculator v2 built line by line, with a running total in an output panel |
| 2.14 | Reading any error message | An error appears, an arrow points to the line, the fix is typed and it runs |

### 3 · Spreadsheets: the power of formulas

**Objective:** Learners turn a paper record book into a **LibreOffice Calc** workbook that **does the work for them**, organised into sheet tabs that link to each other. Formulas add up, look up, check, clean and summarise automatically, and the answers update the moment a number changes. This is the most useful everyday computer skill in the course, and the first step in the data story (spreadsheet → database → storage bucket).

**Before this:** Basic Maths (MA3–MA7: percentages, division, rounding), Computer Basics (especially CB8 text vs numbers, CB9 capitals), and Programming (PR2 decisions and variables: a formula *is* a small program).

**Sessions:** 13. Four on sheet basics, one on sheet tabs and links, **seven on formulas**, and one capstone.

**Outcomes:** by the end, learners can:

| Code | Outcome |
|---|---|
| | **The sheet** |
| SS1 | Find any cell by its address (`B3`), and enter text, numbers and dates correctly. Phone numbers stay text |
| SS2 | Format numbers as money, percentages and dates; freeze the header row; sort and filter |
| | **Formulas: the basics** |
| SS3 | Write a formula starting with `=`, using `+ - * /` and brackets, e.g. `=B2*C2` for quantity × price |
| SS4 | Use `SUM`, `AVERAGE`, `MIN`, `MAX`, `COUNT` and `COUNTA` on a range (`B2:B20`) |
| SS5 | Copy a formula with the fill handle, and explain relative (`B2`) vs absolute (`$B$1`) references, e.g. one fixed tax or fee cell |
| | **Formulas: decisions** |
| SS6 | Make the sheet decide with `IF`, `AND`, `OR`, `IFS` and `IFERROR`, e.g. `=IF(D2<10,"Re-order","OK")` |
| | **Formulas: totals with conditions** |
| SS7 | Answer questions with `COUNTIF`/`COUNTIFS`, `SUMIF`/`SUMIFS` and `AVERAGEIFS`, e.g. "How much maize did we sell in March?" |
| | **Formulas: lookups** |
| SS8 | Fetch a price or a member's name from another table with `XLOOKUP`, `VLOOKUP` (exact match, `FALSE`) and `INDEX`+`MATCH`, and explain `#N/A` |
| | **Formulas: cleaning text** |
| SS9 | Clean messy names with `TRIM`, `PROPER`, `UPPER` and `LOWER`, cut text with `LEFT`, `RIGHT`, `MID` and `LEN`, and join it with `&` and `TEXTJOIN`. This turns `" john "`, `JOHN` and `John` into one name |
| | **Formulas: dates and money** |
| SS10 | Work with dates: `TODAY`, days between two dates, `EDATE`/`EOMONTH`, e.g. "days until the loan is due" or "next vaccination date" |
| SS11 | Use `ROUND` and percentages to build a fee, interest or profit calculator that is correct to the cent |
| | **Summaries and protection** |
| SS12 | Use `UNIQUE`, `SORT` and `FILTER` to make live lists, where the software version supports them |
| SS13 | Summarise sales by month and crop with a pivot table, and draw a chart from it |
| SS14 | Stop bad data with data validation (drop-down lists, number limits), and highlight problems with conditional formatting (low stock, late payments) |
| SS15 | Read and fix the common errors: `#DIV/0!`, `#N/A`, `#VALUE!`, `#REF!`, `#NAME?` |
| | **Moving on** |
| SS17 | Work with **sheet tabs**: add, rename, colour, move, copy and delete sheets; keep one table per tab (Members, Prices, Sales, Summary); move between tabs with Ctrl+Page Up / Page Down; refer to another sheet in a formula (`$Prices.A2` in Calc's own syntax, `Prices!A2` with the Excel A1 setting) |
| SS18 | Add **hyperlinks** in a workbook: Ctrl+K to a web page or to a cell on another tab, the `HYPERLINK()` function, and a "Contents" tab that links to every other tab |
| SS16 | Save as `.xlsx`, `.ods` and `.csv`, and explain when a spreadsheet stops being enough: many editors, duplicates, no enforced rules, no real links. That is the reason for databases |

**Key words:** cell, range, sheet, tab, workbook, formula, function, argument, reference, absolute/relative, hyperlink, lookup, condition, pivot table, validation, CSV.

**How we check:** the capstone **"Co-op ledger"** workbook. Learners get a members list, a price list and a month of messy sales, and must:
- clean the names (SS9)
- look up prices (SS8)
- calculate totals per member (SS7)
- flag late payments by date (SS10, SS14)
- summarise by crop with a pivot (SS13)

Every answer must update when the trainer changes one number.

> **Calc on class laptops:** set Tools → Options → LibreOffice Calc → Formula → Formula syntax to **Excel A1**, so `Prices!A2` works as in Excel and Google Sheets.
>
> **Versions:** `XLOOKUP`, `UNIQUE`, `SORT` and `FILTER` need Excel 2021 / Microsoft 365, Google Sheets, or LibreOffice Calc 24.8+. Always also teach the older `VLOOKUP` / `INDEX`+`MATCH`, which work everywhere.

**Videos:**

| # | Video | How we show it |
|---|---|---|
| 3.1 | From exercise book to spreadsheet | A paper sales book morphs into a grid; rows, columns and the address `B3` highlighted |
| 3.2 | Text, numbers and dates | `SheetGrid`: text sits left, numbers right; a phone number loses its `0` and is fixed |
| 3.3 | Your first formula | `FormulaTrace`: `=B2*C2` typed in, coloured arrows run from the referenced cells to the answer; change a price and the answer updates |
| 3.4 | SUM and friends | A range lights up and the total counts up; one sale changes and every total ripples |
| 3.5 | Copying formulas and `$` | The fill handle drags down and references slide; `$B$1` stays put with a padlock icon |
| 3.6 | Making decisions with IF | `FlowPath` inside a cell: stock < 10 → "Re-order" turns red; `AND`/`OR` as two gates |
| 3.7 | Totals with conditions | `SUMIFS`: rows matching "maize" **and** "March" glow, then their amounts fly into one total |
| 3.8 | Lookups | `LookupDemo`: a product name travels to the price list, finds its row, and the price slides back; `#N/A` shown when the name is misspelt |
| 3.9 | Cleaning messy text | `" john "`, `JOHN`, `John` pass through `TRIM` → `PROPER` and come out the same; ties back to video 1.10 |
| 3.10 | Dates and money | A calendar strip counts days to a due date; `ROUND` snaps 1,234.567 to 1,234.57 |
| 3.11 | Live lists: UNIQUE, SORT, FILTER | A messy column collapses to a unique, sorted list that grows when new data is added |
| 3.12 | Pivot tables | `PivotDemo`: rows slide into crop × month boxes and totals appear, then turn into a chart |
| 3.13 | Protecting the sheet | Validation drop-down blocks a wrong entry; conditional formatting paints late payments red |
| 3.14 | When formulas break | Each error code appears with its cause and fix, one by one |
| 3.16 | Sheet tabs | `SheetGrid` with a tab bar: tabs added, renamed and coloured; a formula on Sales reaches across to Prices with an arrow jumping between tabs. Teach after 3.4 |
| 3.17 | Links in a workbook | A Contents tab: click "Members" and the view jumps there; Ctrl+K to a web page; `HYPERLINK()` |
| 3.15 | When a spreadsheet isn't enough | Three people edit the same file and their versions clash; John/JOHN/john duplicates. Leads into Databases |

### 4 · Databases

**Objective:** Learners understand how many people and apps can share **one** trusted set of records. They can build a small database with rules that stop bad data, and ask it questions in SQL. This is where the spreadsheet's records go when they grow up.

**Before this:** Spreadsheets (SS1, SS7, SS9, SS14, SS16), and Programming (PR2).

**Sessions:** 10 (two on normalisation).

**Outcomes:** by the end, learners can:

| Code | Outcome |
|---|---|
| DB1 | Explain why a database: one shared truth, rules, many users at once, fast search |
| DB2 | Design a table: columns with the right type (text, integer, decimal, date, true/false) and a primary key |
| DB3 | Link two tables with a foreign key (members ↔ contributions) and explain one-to-many |
| DB4 | Write `CREATE TABLE`, `INSERT` and `SELECT … WHERE … ORDER BY … LIMIT` in SQLite |
| DB5 | Search text with `=`, `LIKE` and `ILIKE` (PostgreSQL) with `%` and `_`, and know SQLite's `LIKE` ignores capitals |
| DB6 | Summarise with `COUNT`, `SUM`, `AVG` and `GROUP BY`, and combine tables with `JOIN` |
| DB7 | Change data safely: `UPDATE` / `DELETE` always with `WHERE`, after a backup |
| DB8 | Protect data with `NOT NULL`, `UNIQUE` and `CHECK`, the rules a spreadsheet could not enforce |
| DB9 | **Normalise** a messy table so each fact is stored in one place: spot repeated data (a member's name and phone typed on every contribution row) and split it into linked tables |
| DB10 | Explain the problems duplication causes (update, insert and delete anomalies), e.g. a phone number changed in 49 rows but missed in the 50th |
| DB11 | Explain the normal forms in plain words: **1NF**, one value per cell and no repeating columns like `crop1, crop2, crop3`; **2NF**, every column depends on the *whole* key; **3NF**, columns depend on *nothing but* the key (no village → district stored on each member row). Know when a little duplication is acceptable (reports, speed) |
| DB12 | Import a CSV from the spreadsheet topic, and explain how an app asks a database for data |

**Key words:** table, row/record, column/field, data type, primary key, foreign key, query, SQL, join, constraint, normalisation, anomaly, 1NF/2NF/3NF, backup.

**How we check:** learners get the co-op ledger as one flat, messy CSV (names and phones repeated, `crop1/crop2/crop3` columns). They normalise it on paper into `members`, `crops`, `member_crops` and `contributions`, then build those tables with keys and rules, import the data, and answer five spoken questions with SQL ("Who paid nothing in March?").

**Videos:**

| # | Video | How we show it |
|---|---|---|
| 4.1 | Why databases? | The co-op register book: one official book, many clerks, rules on what may be written |
| 4.2 | Tables, rows and columns | `DbTable`: a spreadsheet becomes a table, each column gets a type badge |
| 4.3 | Keys and links | `TableLink`: `members` and `contributions` joined by a glowing line on `member_no` |
| 4.4 | Asking questions with SELECT | `SqlQuery`: the query types out, matching rows light up, and the result appears |
| 4.5 | Finding text: `=`, `LIKE`, `ILIKE` | Reuses `CaseMatching`, plus `_` and SQLite vs PostgreSQL differences |
| 4.6 | Counting and totals | `GROUP BY`: rows slide into groups and totals pop up; compare with the pivot table (3.12) |
| 4.7 | Joining tables | Two tables zip together on `member_no`; compare with `XLOOKUP` (3.8) |
| 4.8 | Changing data safely | `UPDATE` without `WHERE` changes every row (red alarm), then the right way with a backup |
| 4.9 | Rules that protect data | A bad row bounces off a `NOT NULL` / `UNIQUE` / `CHECK` gate; compare with validation (3.13) |
| 4.10 | Why duplication hurts | A flat ledger with the member's phone on 50 rows; it changes in 49 and one is missed, so two "truths" glow red. Deleting the last contribution deletes the member too |
| 4.11 | Normalisation: one fact, one place | `NormaliseSplit`: repeated name/phone columns lift out into `members`, leaving `member_no`; `crop1/crop2/crop3` unfold into rows |
| 4.12 | The normal forms in plain words | Three gates: 1NF "one value per box", 2NF "depends on the whole key", 3NF "nothing but the key". A messy table passes through each gate and comes out tidy |

### 5 · Storage Buckets

**Objective:** Learners understand where photos, videos and documents are kept in real systems. The files go in a storage bucket, and the database only keeps each file's label (its key). This completes the picture of how an app remembers everything.

**Before this:** Databases (DB2–DB4), and Computer Basics (CB7 files and folders).

**Sessions:** 7.

**Outcomes:** by the end, learners can:

| Code | Outcome |
|---|---|
| SB1 | Explain why files don't go inside database tables (size, speed, backups) |
| SB2 | Use the words bucket, object, key (`farmers/M004/2026-12-22-maize.jpg`), metadata and versioning |
| SB3 | Know S3 is the common standard, and that S3-compatible servers can be run for free. The course uses **RustFS** (MinIO's free downloads were withdrawn in 2026) |
| SB4 | Run RustFS, create a bucket, upload, download and delete objects in the web console |
| SB5 | Set a bucket private or public, and make a share link that expires |
| SB6 | Connect the two: upload a photo, store its key in a database row, then show the photo from that row |
| SB7 | Name keys so they never clash, keep copies/backups, and protect people's photos |

**Key words:** object storage, bucket, object, key, metadata, S3, versioning, private/public, share link.

**How we check:** learners upload three crop photos for a member, record the keys in a `photos` table, and the trainer picks a row. The learner must produce the right photo from it.

**Videos:**

| # | Video | How we show it |
|---|---|---|
| 5.1 | Where do photos live? | Silo/store room: the register book (database) lists numbered sacks; the store room (bucket) holds them |
| 5.2 | Buckets, objects and keys | `BucketView`: files drop into a bucket, each with a key tag like a sack label |
| 5.3 | The database and the bucket together | `PersistFlow`: phone → upload → bucket key → row in `photos` → the photo shown from the key |
| 5.4 | RustFS, hands on | `ScreenRecording` of the RustFS console: make a bucket, upload, share link |
| 5.5 | Private, public and share links | A padlock on the bucket; a share link with a timer that runs out |
| 5.6 | Keeping files safe | Versioning keeps old copies; a copy to a second place; names that never clash |

### 6 · Apps

**Objective:** Learners design and build a working Android app that solves a local problem, and see that it uses the same ideas as before: a screen in front, data saved behind it.

**Before this:** Programming (PR2, PR7), Spreadsheets, Databases and Storage Buckets (so they know where app data goes).

**Sessions:** 8.

**Outcomes:** by the end, learners can:

| Code | Outcome |
|---|---|
| AP1 | Explain what an app is: screens, buttons, and data it remembers |
| AP2 | Sketch an app's screens on paper and test the idea with a partner |
| AP3 | Build in MIT App Inventor (Designer + Blocks) and test live on a phone with AI2 Companion |
| AP4 | Make a greeting app that speaks |
| AP5 | Make a records app that saves with TinyDB, and explain how it differs from a shared database and bucket |
| AP6 | Build the water-point log (date/time, status, newest first) |
| AP7 | Build an APK and share it; design for low literacy (icons, big buttons, speech, local language) |

**Key words:** app, screen, component, button, event, block, TinyDB, APK.

**How we check:** each learner (or pair) presents an app they built, shows it saving and reloading data on a phone, and explains one design choice for users who read slowly.

**Videos:**

| # | Video | How we show it |
|---|---|---|
| 6.1 | What is an app? | `PhoneApp`: a notebook that thinks; a screen fills in and saves |
| 6.2 | Draw it first | A paper sketch animates into a real phone screen |
| 6.3 | App Inventor tour | `ScreenRecording`: Designer vs Blocks, zoomed |
| 6.4 | First app: say hello | Recording plus the phone side by side: press the button, the phone speaks |
| 6.5 | Records app | Step by step: text boxes, Save button, TinyDB, a list that grows |
| 6.6 | Test and share | QR code → Companion → APK → share over WhatsApp or Bluetooth |
| 6.7 | Apps for everyone | Before/after: small text vs big buttons with icons |

### 7 · How the Internet Works

**Objective:** Learners can explain what really happens when their phone "goes online": addresses, packets, routers, DNS and ports. This lets them reason about slow connections, data costs and how their app reaches a server.

**Before this:** Computer Basics (CB10), the terminal (PR11, for `ping` and friends), and Apps (they've used things that go online).

**Sessions:** 8.

**Outcomes:** by the end, learners can:

| Code | Outcome |
|---|---|
| IN1 | Explain a network, and the internet as a network of networks |
| IN2 | Trace the path phone → Wi-Fi router / mobile mast → provider → cables → data centre |
| IN3 | Read an IP address, and tell a home (`192.168.x.x`) address from a public one |
| IN4 | Explain packets and routers, and run `ping` and `traceroute`/`tracert` to see them |
| IN5 | Explain DNS as the phonebook, and run `nslookup` |
| IN6 | Explain ports as doors (80, 443, 22, 5432, 9000) and client vs server |
| IN7 | Explain bandwidth vs latency, what uses mobile data, and safe use of public Wi-Fi (HTTPS padlock) |
| IN8 | Say what a switch, a router and an access point do, and draw a star, a tree and a mesh network |

**Key words:** network, router, switch, access point, topology, IP address, packet, DNS, port, client, server, protocol, HTTPS, bandwidth, latency.

**How we check:** a role-play where learners act as phone, router, DNS and server to deliver a "web page", then run `ping` and `nslookup` and explain each line of output.

**Videos:**

| # | Video | How we show it |
|---|---|---|
| 7.1 | What is a network? | Village houses joined by paths, then joined towns: a network of networks |
| 7.2 | Addresses | `IpAddress`: each house gets a number; home vs public numbers |
| 7.3 | Packets | `PacketJourney`: a letter tears into numbered pieces that take different buses and rebuild |
| 7.4 | Routers | Packets hop junction to junction on a map, with `traceroute` lines appearing alongside |
| 7.8 | Switches, routers and access points | A switch learns which computer is on which socket; the home box opens into three boxes |
| 7.9 | Network topology | Bus, ring, star, tree and mesh draw themselves, then one cable breaks |
| 7.5 | DNS: the phonebook | A name is looked up, a number comes back, then the connection is made |
| 7.6 | Ports | A building with numbered doors: 443 web, 5432 database, 9000 storage bucket |
| 7.7 | Speed: bandwidth vs latency | A wide road vs a short road; a loading bar on a slow link |

### 8 · How Websites Work

**Objective:** Learners understand how a web page reaches them and is built, including why things change when you hover, click or type (cursors and interface states, the basics of good design). They make their own page with HTML, CSS and JavaScript, and see how a dynamic site uses a database and a storage bucket behind it.

**Before this:** How the Internet Works (IN3–IN6), Programming (PR3–PR7, PR11 terminal), Databases (DB4) and Storage Buckets (SB6).

**Sessions:** 9 (session 6: states, cursors and links).

**Outcomes:** by the end, learners can:

| Code | Outcome |
|---|---|
| WB1 | Describe the steps from typing an address to seeing a page (DNS → request → response → drawing) |
| WB2 | Read a URL: `https://`, domain, path, `?query` |
| WB3 | Build a page with HTML (headings, paragraphs, image, list, link, table) and open it offline |
| WB4 | Style it with CSS, and make it work on a phone screen |
| WB5 | Add JavaScript that responds to a click (a price calculator) |
| WB6 | Use developer tools (F12 / Inspect) to look inside any page |
| WB7 | Explain static vs dynamic, front end vs back end, GET vs POST, and status codes 200/404/500 |
| WB8 | Run a tiny Python web server, and explain domains and hosting |
| WB9 | Explain **interface states**: *hover* (mouse resting on it), *focus* (selected for typing or the keyboard: the text box with a blinking caret, the outline when you press Tab), *active* (being pressed), *visited* (a link already opened), *disabled* (greyed, can't be used), *checked*. Style them with CSS `:hover`, `:focus-visible`, `:active`, `:visited`, `:disabled`, `:checked` |
| WB10 | Explain **why the cursor changes**: each shape is a promise about what will happen (the hand = "this is clickable", the I-beam = "you can type here", "not allowed" = "this won't work"). Set it with CSS `cursor: pointer / text / not-allowed / wait / grab`, and never fake it (a hand on something that does nothing breaks trust). Keep focus outlines for keyboard users |
| WB11 | Write **links** in HTML: `<a href>` to another site (absolute), another page of their own site (relative), a section of the same page (`#prices`), a phone number (`tel:`) and email (`mailto:`); open in a new tab with `target="_blank" rel="noopener"` |

**Key words:** URL, domain, HTML, tag, link/anchor, CSS, hover, focus, active, disabled, cursor, affordance, JavaScript, browser, server, request, response, front end, back end, hosting.

**How we check:** each learner builds a one-page site for a co-op or stall (with a table, an image and a working calculator button) and explains to the class what happens when someone opens it.

**Videos:**

| # | Video | How we show it |
|---|---|---|
| 8.1 | From address to page | `RequestFlow`: browser → DNS → server → response → the page paints in |
| 8.2 | Reading a URL | A URL splits into coloured, labelled parts |
| 8.3 | HTML: the walls | `CodeToPage`: HTML types on the left, the plain page builds on the right |
| 8.4 | CSS: the paint | The same page gets colours, fonts and layout as the CSS types |
| 8.5 | JavaScript: the electricity | A button is clicked and a price calculator answers |
| 8.6 | Look inside any page | `ScreenRecording` of F12 / Inspect, changing text live |
| 8.7 | Front end and back end | A form is filled, then server → database row + bucket photo → page updated |
| 8.8 | Putting it online | Domain + hosting; a phone and a laptop both open it |
| 8.9 | Links | `CodeToPage`: absolute, relative and `#section` links; a `tel:` link on a phone opens the dialler |
| 8.10 | Hover, focus, active, disabled | `StateDemo`: one button shown in each state side by side; the mouse hovers (colour change), clicks (pressed in), Tab moves the focus ring; a greyed button with the "not allowed" cursor. CSS for each state types alongside |
| 8.11 | Why the cursor changes | `CursorGallery` on a web page: each element and its cursor, the CSS that sets it, and the "promise" it makes. A bad example: a hand cursor on plain text that does nothing |

### 9 · Docker & Containers

**Objective:** Learners can pack an app with everything it needs into a container that runs the same everywhere. With one file, they start a whole system: website, database and storage bucket. This ties the course together.

**Before this:** How Websites Work (WB7–WB8), Databases, Storage Buckets, How the Internet Works (IN6 ports), and the terminal (PR11).

**Sessions:** 8.

**Outcomes:** by the end, learners can:

| Code | Outcome |
|---|---|
| DK1 | Explain "it works on my computer" and how containers fix it (the shipping-container comparison) |
| DK2 | Explain image vs container, and where images come from (registries) |
| DK3 | Run and manage containers: `run`, `ps`, `images`, `stop`, `rm`, `logs`, `exec` |
| DK4 | Publish a port (`-p 8080:80`) and serve their own website with nginx |
| DK5 | Keep data safe with volumes (`-v`) when a container is deleted |
| DK6 | Write a `Dockerfile` for their Python app, and pass settings with environment variables / `.env` |
| DK7 | Start web app + PostgreSQL + an S3 storage server together with `docker compose` |
| DK8 | Explain containers vs virtual machines, and follow good habits (trusted images, no passwords in images) |

**Key words:** container, image, registry, Dockerfile, port mapping, volume, environment variable, compose, virtual machine.

**How we check:** learners start the course's three-part system with `docker compose up`. They add a record through the website, upload a photo, delete and restart the containers, and show that the data and photo are still there.

**Videos:**

| # | Video | How we show it |
|---|---|---|
| 9.1 | "It works on my computer" | Laptop ✓ → server ✗ (missing parts) → the same app in a box works everywhere |
| 9.2 | Images and containers | `ContainerShip`: one image design stamps out many running containers |
| 9.3 | First commands | `TerminalDemo`: `docker run hello-world`, `docker ps`, every line explained |
| 9.4 | Ports | An arrow from the laptop's 8080 to the container's 80, then the website appears |
| 9.5 | Volumes: keeping data | Delete the container and data is lost; with a volume it survives |
| 9.6 | Your own image | A `Dockerfile` builds layer by layer like stacked bricks |
| 9.7 | Compose: the whole system | `ComposeStack`: web + PostgreSQL + storage bucket start together, with arrows between them |

### 10 · AI and Algorithms

**Objective:** Learners understand AI from the fundamentals up. An **algorithm** is rules a person writes; a **learned model** finds its own rules from examples. Training is a loop of guessing and correcting. Generative AI writes by predicting the next piece of text. AI can now generate algorithms and code, which people must read, test and fix. They also use AI tools helpfully and safely.

**Before this:** Basic Maths (MA3, MA8–MA10), Programming (PR1–PR7), Spreadsheets (data and examples).

**Sessions:** 12 (a 9-session route is given in the overview).

**Outcomes:** by the end, learners can:

| Code | Outcome |
|---|---|
| AI1 | Explain an **algorithm** as exact steps written by people (a recipe, a sorting method, a formula), and give examples they've already written |
| AI2 | Explain the difference between a **hand-written algorithm** (we write the rules) and a **learned model** (rules found from examples), and when each is the right tool. If you already know the rule, just write it |
| AI3 | Describe **training as a loop**: guess → measure how wrong → adjust the "dials" (weights) a little → repeat, using a hands-on line-fitting or price-guessing game |
| AI10 | Explain **prediction from examples (supervised learning)**: a table of past rows where inputs *w, x, y* led to a known answer *z*; the model learns the pattern; given a new *w, x, y* it **predicts** *z*. Build one in LibreOffice Calc (`LINEST`/`TREND`) or Python: maize harvest from rain, fertiliser and seed. Explain how **Facebook and other free apps make money** the same way: age, likes, time online and past clicks → "will this person click this advert?" → advertisers pay per click. "If the app is free, your attention is what's being sold." |
| AI4 | Train and test an image model in Teachable Machine (ripe vs unripe, healthy vs sick leaves) |
| AI5 | Show how narrow or bad examples cause wrong answers (bias), and fix it with better data |
| AI6 | Explain how a chatbot **generates** text: it predicts the next word-piece from probabilities, one at a time. This is why it can sound sure and still be wrong. Know that image generators also learn from huge numbers of examples |
| AI7 | Ask a chatbot clear questions (who, what, how simple, how long) for explanations, translations and drafts |
| AI8 | Use AI to **generate an algorithm or code** (e.g. a Python fee calculator), then read it, test it with normal and edge cases (zero, empty, negative), find the bug, and fix it. Never run code you don't understand |
| AI9 | Check important answers; never type passwords, PINs, ID numbers or personal details; recognise AI fakes and voice scams (Stop, Check, Call back) |

**Key words:** algorithm, rule, model, training data, input/feature, target, supervised learning, weight, error/loss, prediction, probability, generative AI, prompt, bias, edge case, deepfake.

**How we check:** three tasks.
1. Sort ten everyday tasks into "write the rule" vs "learn from examples" and explain two.
2. Train a model that works in both sun and shade.
3. Ask a chatbot for a Python function that splits a harvest among members, then test it with 0 members and fix the `ZeroDivisionError` it probably misses.

**Videos:**

| # | Video | How we show it |
|---|---|---|
| 10.1 | What is an algorithm? | Recipes, the robot game and a spreadsheet formula all shown as step lists; "you've written algorithms already" |
| 10.2 | Rules vs learning | Two farmers: one follows a written rule ("plant when 3 days of rain"), one learned from 20 seasons; when each works best |
| 10.3 | What is AI? | Farmer-reads-the-clouds comparison, then `AIClassifier` |
| 10.4 | How a machine learns | `TrainingLoop`: points on a chart; a line guesses, the error shows as red gaps, dials turn, the line fits better each round |
| 10.4b | Predict from examples: w, x, y → z | `PredictTable`: a table of past seasons (rain, fertiliser, seed → harvest) fills row by row; the model's dials set; a new row with "?" in the harvest column; the prediction fills in. Then the same table becomes "age, likes, minutes online → clicked the advert?" and coins flow from the advertiser to the app |
| 10.5 | Good examples, bad examples | Trained only on sunny photos → fails at dusk; more photos → it works |
| 10.6 | Teachable Machine | `ScreenRecording`: take photos, train, test with a phone camera |
| 10.7 | How a chatbot writes | `NextWordBars`: "The maize is…" → bars for `ready 41%`, `dry 22%`, `green 15%`; one word is picked and the next round starts |
| 10.8 | Asking a chatbot well | Mock chat: a vague question gets a poor answer; a clear question gets a good one |
| 10.9 | AI writes code; you check it | Mock chat generates a Python function; `TerminalDemo` runs tests; 0 members → `ZeroDivisionError`; the learner adds the check and it passes |
| 10.10 | Staying safe with AI | Quiz: what never goes into a chatbot; spot the fake voice or photo |

### 11 · Advanced Programming: Speed and Big O

**Objective:** Learners understand why some programs get painfully slow as data grows and others don't. They describe it with Big O, spot the usual traps (loops inside loops, searching lists over and over, queries inside loops, exponential blow-ups), and fix them with better algorithms, dictionaries/sets, indexes and caching. Always measure first.

**Before this:** Basic Maths (MA8 powers/exponentials, MA9 logarithms and the growth race), Programming (PR7 loops and lists), Databases (DB4, DB6), and ideally AI and Algorithms (AI1).

**Sessions:** 9 (the last is the capstone).

**Outcomes:** by the end, learners can:

| Code | Outcome |
|---|---|
| AV1 | Describe an algorithm's cost as **how the work grows when the data grows**, and count the steps in simple code |
| AV2 | Use Big O in plain words: **O(1)** take the top sack; **O(log n)** halving search; **O(n)** check every sack once; **O(n log n)** good sorting; **O(n²)** compare every member with every other; **O(2ⁿ)** try every combination |
| AV3 | Spot nested loops and **hidden loops**: `x in my_list` inside a loop, `list.index()`, or a database query inside a loop (the "N+1" problem) |
| AV4 | Write linear search and binary search, and time both on 1,000 / 100,000 / 1,000,000 items |
| AV5 | Sort cards by hand with bubble sort (O(n²)), compare with Python's `sorted()` (O(n log n)), and explain why we use built-ins |
| AV6 | Use **dictionaries and sets** (hash tables) to turn an O(n²) duplicate-finder into O(n), trading memory for speed |
| AV7 | **Measure, don't guess:** time code with `time.perf_counter()` / `timeit`, find the slow part, keep the code correct and readable |
| AV8 | Explain a **database index** as a book's index (fast lookup vs reading every page), add one in SQLite, and see the change with `EXPLAIN QUERY PLAN` |
| AV9 | Recognise **recursion** and the exponential trap (naive Fibonacci's call tree), and fix it with **memoisation** (caching) |
| AV10 | Decide when "fast enough" is enough: correctness first, readable code, time vs memory |

**Key words:** algorithm cost, Big O, constant, logarithmic, linear, quadratic, exponential, nested loop, binary search, hash table, dictionary, set, index, recursion, memoisation, benchmark.

**How we check:** learners get a slow script that finds duplicate members among 50,000 co-op records. They time it, state its Big O, rewrite it with a set, time it again, and explain the difference using the growth race from video 0.10.

**Videos:**

| # | Video | How we show it |
|---|---|---|
| 11.1 | Why speed changes with size | 10 records: every method is instant. 1,000,000 records: one finishes, one is still running. Revisit `GrowthRace` from 0.10 |
| 11.2 | Counting steps | A step counter ticks beside code as a loop runs; double the data and see the steps double |
| 11.3 | Big O in plain words | Six cards (O(1) … O(2ⁿ)), each with a farm picture and its curve on the race chart |
| 11.4 | Loops inside loops | `NestedLoopGrid`: comparing every member with every other fills an n × n grid; double n and the grid is four times bigger |
| 11.5 | Hidden loops | `x in big_list` inside a loop lights up as a second loop; a query inside a loop becomes N trips to the database |
| 11.6 | Binary search | `HalvingSearch`: a sorted line of 1,000 sacks halves 10 times to find one; ties back to 0.9 |
| 11.7 | Sorting race | `SortRace`: bubble sort vs `sorted()` on growing lists |
| 11.8 | Dictionaries and sets | Sacks thrown into labelled bins (hashing); finding one takes a single look; the same list-to-set fix on the small maize/goats job (the 50,000-record finder stays for the capstone) |
| 11.9 | Database indexes | A book read page by page vs jumping straight from its index; `EXPLAIN QUERY PLAN` before/after |
| 11.10 | The exponential trap | `CallTree`: naive Fibonacci's calls explode; with a memo the repeated branches turn grey and vanish |
| 11.11 | Measure first | `TerminalDemo` timing runs; only the slowest line gets fixed; "correct, then clear, then fast" |

### 12 · Drones

**Objective:** Learners fly safely and legally, explain how a quadcopter flies and is controlled, program one in Python, and can build, test and maintain a basic quadcopter for real work.

**Before this:** Programming (PR3–PR7 for the Python sessions); everything else is optional.

**Sessions:** 9.

**Outcomes:** by the end, learners can:

| Code | Outcome |
|---|---|
| DR1 | Follow safety and the law: registration with the national civil aviation authority, no-fly zones, line of sight, privacy |
| DR2 | Charge, store and inspect LiPo batteries safely, and act on a puffed or burning battery |
| DR3 | Explain how changing four motor speeds makes a quadcopter climb, turn, tilt and move |
| DR4 | Use throttle, yaw, pitch and roll in a simulator, then on a trainer drone |
| DR5 | Complete a pre-flight checklist and keep a logbook every flight |
| DR6 | Program a trainer drone (e.g. Tello) with blocks and with Python |
| DR7 | Name the parts and build a quad from a kit, with props-off testing |
| DR8 | Plan a drone mission for real work (mapping, inspection, agriculture, search and rescue), and know that spraying needs special licensing |
| DR9 | Explain what FPV is, choose the right kind of drone for a job, and practise in a simulator |

**Key words:** quadcopter, propeller (CW/CCW), throttle, yaw, pitch, roll, flight controller, ESC, LiPo, line of sight, no-fly zone.

**How we check:** a supervised practical: pre-flight checklist, a short flight pattern (take-off, square, land) or the same pattern by Python, then a battery inspection and logbook entry.

**Videos:**

| # | Video | How we show it |
|---|---|---|
| 12.1 | Safety and the law | Map with no-fly zones, a line-of-sight cone, privacy icons; quiz: "Can I fly here?" |
| 12.2 | Battery safety | Good vs puffed battery; charging bag; "never charge it and leave it" |
| 12.3 | How a drone flies | `DroneMotors`: motor-speed bars change, and the drone climbs, turns or tilts to match |
| 12.4 | The controls | `SticksDemo`: Mode 2 sticks move and the drone moves the same way |
| 12.5 | Pre-flight checklist | `ChecklistTicker` with real photos or illustrations |
| 12.6 | Parts of a drone | `DroneParts`, then an exploded view |
| 12.7 | Building and setting up | Step-by-step assembly; a "PROPS OFF!" warning before every power-on |
| 12.8 | Programming a drone | Python code types itself while a top-down drone flies the same path |
| 12.9 | Drones at work | Survey grid with overlapping photos; inspection; mission plan with battery reserve; spraying lanes (licensed operators only) |
| 12.10 | FPV and other drones | Five drone types; camera-to-goggles signal chain; Angle and Acro mode side by side |
| 12.11 | Simulators to try | One simple screen per simulator, then a practice plan (teach after 12.4) |

---

## Order to build the videos

1. **Build the shared scenes first:** `PauseAndTry`, `Quiz`, `Recap`, `MockDesktop`, and the lesson-script format, since every video needs them.
2. **Make Basic Maths 0.1–0.12 and Computer Basics 1.1–1.16 next.** Everyone needs them first. Build `GrowthRace` carefully, because Topic 11 reuses it.
3. **Then Spreadsheets 3.1–3.15.** The formula videos (`SheetGrid`, `FormulaTrace`, `LookupDemo`, `PivotDemo`) are the most-used skill in the course.
4. **Then the remaining topics in teaching order,** testing each video with learners before moving on. Topics 3–5 (data) and 7–9 (internet → websites → Docker) share many components, so build each group together.
