# 02 Programming: Course Overview (Trainer)

**Teach after:** 0 Basic Maths (MA1, MA4-MA7) and 01 Computer Basics (CB1-CB8). Learners must be able to use a mouse, type, save a file and find it again, and divide three ways (exact, whole groups, remainder).

**Big idea for learners:** *A program is a list of clear steps for a machine, like instructions you give a new herd boy. The machine does exactly what you say, nothing more, nothing less.*

## 1. What learners can DO at the end

These are the outcome codes from the learning plan ([LEARNING-PLAN.md](../../LEARNING-PLAN.md), "2 · Programming"). Tick them per learner.

| Code | Outcome | Sessions |
|---|---|---|
| PR1 | Give exact step-by-step instructions (an algorithm) and find the mistake in someone else's | 1, 2 |
| PR2 | Explain and use sequence, loops, decisions (if/else) and variables, first in Scratch | 3, 4, 5 |
| PR10 | Build **Catch the Mangoes** and the **market calculator** in Scratch, then change the game on their own (faster mangoes, a rotten mango that takes a point away, a win at 10 points) | 5 |
| PR11 | Use the **terminal**: open it, read the prompt, see where they are (`pwd` / `cd`), list files (`ls` / `dir`), make and enter a folder (`mkdir`, `cd`), run a program (`python market.py`), stop one (Ctrl+C), reuse a command (↑) and complete a name (Tab) | 6 (then used in 7-10, final check) |
| PR3 | Write, save and run a Python program with `print` and `input`, starting with the market calculator they built in Scratch | 7 |
| PR4 | Use the basic data types: **string** `"goat"`, **integer** `12`, **float** `2.5`, **boolean** `True`/`False`; check them with `type()` and convert with `int()`, `float()`, `str()`. Explain why `"1" + "1"` gives `"11"` and `"1" + 1` is an error | 7 (start), 9 |
| PR5 | Use `/` (exact), `//` (whole groups) and `%` (remainder) in code, e.g. even/odd and splitting stock into bundles | 9 |
| PR6 | Recognise and fix common errors: `ZeroDivisionError` (check before dividing), `TypeError` (mixing text and numbers), `ValueError` (`int("five")`), `NameError` (typo), `IndentationError`; know floats aren't exact (`0.1 + 0.2`) and use `round()` | 9 (error museum), 10 |
| PR7 | Use `if/elif/else`, `for` and `while` loops, and lists | 8, 10 |
| PR8 | Read an error message, find the line, and fix it | 6 (in the terminal), 7, 8, 9, 10 |
| PR9 | Build one useful program alone: **market calculator v2**, a goat calculator, price converter, quiz or stall-profit calculator | 10, final check |

*PR10 and PR11 were added to the plan later, so they keep their numbers but sit in **teaching order** in this table: PR10 (Scratch projects) after PR2, and PR11 (the terminal) before the Python outcomes PR3-PR9.*

**Topic 0 comes first.** The maths behind PR5 and PR6 (three kinds of division, remainders, why you cannot divide by zero, rounding, the `0.1 + 0.2` surprise) is taught in [Topic 0 Basic Maths](../../00-basic-maths/) (MA4-MA7). In this topic we do **not** teach that maths again. We only show how it looks in code and what the computer does.

### What learners build (the milestones)

| Stage | Project | What it proves | Session |
|---|---|---|---|
| Scratch, fun | **Catch the Mangoes**: a basket moves with the arrow keys, mangoes fall at random, each catch adds 1 to the score | Events, loops (`forever`, `repeat until`), decisions (`if touching`), a variable (`score`), random numbers | 5 |
| Scratch, useful | **Market calculator**: asks kg and price per kg, says the total | Input, variables, a calculation, output | 5 |
| Terminal | Make a `programs` folder, move into it, and run a Python file by typing `python market.py` | Typing commands; folders; running programs without clicking | 6 |
| Python | **The same market calculator in Python**, written side by side with the Scratch version | "I already knew this program; only the writing changed" | 7 |
| Python, grown up | **Market calculator v2**: several items in a loop until a blank line, a running total, the average price, and no crash on bad input or zero items | Loops, lists, types, `try`/`except`, avoiding division by zero | 10 |

## 2. Sessions

| # | Session | Main idea | Outcomes | Computer needed? |
|---|---|---|---|---|
| 1 | [The Robot Game](session-01-robot-game.md) | Instructions must be exact; sequence | PR1 | No |
| 2 | [Algorithms are Recipes](session-02-algorithms-recipes.md) | Write steps in order; fix "bugs" | PR1 | No (paper) |
| 3 | [Loops, Decisions and Variables (Unplugged)](session-03-loops-and-decisions-unplugged.md) | Repeat, if/else, labelled tins | PR2 | No |
| 4 | [Scratch: First Steps](session-04-scratch-first-steps.md) | Blocks, sprite, move, say, repeat | PR2 | Yes |
| 5 | [Scratch Projects: Catch the Mangoes and the Market Calculator](session-05-scratch-project.md) | Events, `forever`, `repeat until`, `if touching`, `score`, random; "now change it" challenges; ask / answer / say for the calculator. Goat Goes Home for fast finishers | PR2, PR10 | Yes |
| 6 | [The Terminal: Talking to the Computer by Typing](session-06-the-terminal.md) | Prompt, `pwd`, `ls` / `dir`, `mkdir programs`, `cd`, `cd ..`, `python market.py`, Ctrl+C, ↑, Tab, safety | PR11 | Yes |
| 7 | [Python: First Steps](session-07-python-first-steps.md) | The market calculator in Scratch and Python side by side; print, input, variables, text vs number, `type()` | PR3, PR4, PR8 | Yes |
| 8 | [Python: Decisions, Loops and Lists](session-08-python-decisions-loops-lists.md) | if/else, for, while, lists | PR7, PR8 | Yes |
| 9 | [Types, Division and Errors (the Error Museum)](session-09-types-division-errors.md) | 4 data types, `/` `//` `%`, six common errors and their fixes, `round()` | PR4, PR5, PR6, PR8 | Yes |
| 10 | [Python Projects for Real Life](session-10-python-projects.md) | **Market calculator v2** (headline); options: goat calculator, price converter, quiz, stall profit; test with edge cases; run from the terminal | PR7, PR8, PR9 | Yes |
| - | [Final Check](final-check.md) (trainer only) | Terminal with no mouse + program from a spoken request, run from the terminal + fix 3 planted bugs | PR11, PR3-PR9 | Yes |
| 11 | [Optional: micro:bit](session-11-optional-microbit.md) | Code that touches the real world | (practice) | Optional device |

This matches the plan's 11 sessions: 3 unplugged, 2 Scratch, 1 terminal, 4 Python (including session 9 for types and the error museum), 1 optional micro:bit; plus the final check.

Each session is **60 to 90 minutes**. If learners are slow, split a session into two. It is better to repeat than to rush.

Suggested pace: 2 sessions per week, so about 5 to 6 weeks including the final check.

## 3. Prerequisites

- Finished 0 Basic Maths, at least MA1 and MA4-MA7: order of operations; exact, whole-group and remainder division; why you cannot divide by zero; rounding and `0.1 + 0.2`.
- Finished 01 Computer Basics (mouse, keyboard, saving files, finding files).
- Knows the difference between text `"1"` and number `1`. Revise with the [Keyboard & Text Cheat Sheet](../../01-computer-basics/handouts/keyboard-and-text-cheat-sheet.md), section 3. This matters a lot in Python.
- Can find these keys without help: Shift, Enter, Backspace, Tab, Ctrl, the arrow keys, brackets `( )`, quotes `" "`, colon `:`, equals `=`, full stop `.`.

No new maths is taught here. Session 9 uses the division, remainder, divide-by-zero and rounding ideas from Topic 0. If learners have forgotten them, give a 2-minute reminder with mangoes and move on; do not re-teach the maths.

## 4. Materials and equipment

Free and offline tools first.

| Item | How many | Notes |
|---|---|---|
| Laptops | 1 per 3-4 learners | Any laptop from the last ~10 years is fine for Scratch, Thonny and the terminal |
| **Scratch 3 desktop app** (free, offline) | Installed on every laptop | Official app for Windows, macOS, ChromeOS and Android tablets. Download it **once** where there is internet, then copy the installer by USB stick to each laptop. There is **no official Linux app**; on Linux use the online editor (scratch.mit.edu, needs internet) or a community build such as TurboWarp desktop (check it works before class) |
| **Thonny** (free Python editor, offline) | Installed on every laptop | Thonny comes with Python built in, so one install is enough. Download once from thonny.org, copy by USB |
| **The terminal** (built in) | Every laptop | Windows: Windows Terminal / PowerShell. Linux: Terminal (Ctrl+Alt+T). From session 6, `python` (or `py`, or `python3` on Linux) must work in it. On Windows with only Thonny's Python, use Thonny's **Tools > Open system shell...**, or install Python from python.org with "Add python.exe to PATH" ticked |
| USB stick | 1-2 | To copy installers and learners' work. Scan it for viruses on a trusted computer |
| Printed handouts | 1 set per learner | See handouts list below |
| Flip chart or chalkboard, markers/chalk | 1 | For drawing grids, flowcharts, code |
| Paper, pencils, scissors | Plenty | For instruction cards and paper "code" |
| Masking tape or chalk | 1 roll | To mark a grid on the floor for the Robot Game |
| Small tins, cups or envelopes with labels | 5-10 | "Variables" in session 3; `score`, `kg` and `price` in session 5; 4 of them become the type boxes in session 9 |
| Boxes or chalk circles with big folder labels | 3-5 | Session 6 "folder walk" (unplugged terminal): `home`, `Documents`, `Pictures`, `programs` |
| Error museum station cards | 7 sheets | Session 9. Copy the broken code for each station from the session plan |
| Bottle tops, stones or beans | A handful | Counters for loops |
| Blindfold (cloth) | 1-2 | Robot Game |
| A basket or bucket, and a ball or a mango | 1 | Session 5 unplugged Catch the Mangoes |
| Extension cable and power strip | 1-2 | Shared laptops need charging |
| BBC micro:bit (optional) | 1 per group | Only if budget allows. Check local price. Can also use the free online simulator |

**Cost-saving tips:**
- One trainer laptop + projector is not needed. Learners crowd around a laptop in groups of 3-4 and rotate who types.
- Paper "code cards" made by hand replace many screen exercises.
- If power fails, every session has an unplugged plan.

## 5. Handouts for learners

| Handout | Use in sessions |
|---|---|
| [Programming Words and the Robot Game](../handouts/programming-words-and-robot-game.md) | 1, 2, 3 (keep for all) |
| [Terminal Cheat Sheet](../handouts/terminal-cheat-sheet.md) | 6, 7, 10, final check (keep for all; topics 07 Internet and 09 Docker use it too) |
| [Python Cheat Sheet](../handouts/python-cheat-sheet.md) | 7, 8, 9, 10, final check |
| [Common Errors and Fixes](../handouts/common-errors-and-fixes.md) | 9 (error museum), 10, final check (keep for all) |
| [Python Practice Projects](../handouts/python-practice-projects.md) | 10 and homework (starts with market calculator v2) |
| [Keyboard & Text Cheat Sheet](../../01-computer-basics/handouts/keyboard-and-text-cheat-sheet.md) (from topic 01) | 7, 8 |

## 6. How to assess (practical, no written exams)

Watch learners do things. Tick a checklist. Learners can answer out loud, in their own language.

| Code | Skill | Practical check | Pass when |
|---|---|---|---|
| PR1 | Exact instructions | Learner guides a blindfolded "robot" across the 5x5 floor grid | Robot reaches the goal using only allowed commands |
| PR1 | Algorithm | Learner writes or draws 6-10 steps for a daily job; partner follows them | Partner can follow without asking questions |
| PR2 | Loop and decision | Learner points to the repeat part and the "if" part in a picture or story | Names both correctly |
| PR2 | Variable | Learner explains "score" or "goats" tin and changes its value | Says what is in the tin after a change |
| PR2 | Scratch | Group makes a sprite move, talk and repeat when the green flag is clicked | Program runs |
| PR10 | Scratch demo ("How we check" 1) | Learner shows Catch the Mangoes working, plus one change they made themselves (faster mangoes, rotten mango, win at 10, lives); runs the Scratch market calculator | Game and calculator run; learner names the event, loop, decision, variable and random blocks, and explains the change |
| PR11 | Terminal, no mouse ("How we check" 2) | With no mouse: open the terminal, make a folder, go into it, show where they are, come back out, go into `programs` and run `check.py` (session 6) | All steps done with the keyboard; learner reads and fixes any error the terminal shows |
| PR3 | Python basics | Learner opens `market.py`, says which Scratch block each line matches, and runs it in Thonny and from the terminal; then types and runs a program that asks for a name and greets the person | Programs run, total and greeting are correct |
| PR7 | Python decisions | Learner changes the number in an `if` (for example, minimum goats) and predicts the result | Prediction matches the output |
| PR4 | Data types | Learner names the type of `"goat"`, `12`, `2.5`, `True`, `"12"` and explains why `"1" + 1` is an error | All five right; says "`input()` gives a string" |
| PR5 | Division in code | Learner writes the code for full egg trays (30 each) and eggs left over, and an even/odd check | Uses `//` and `%` correctly |
| PR6 | Common errors | At the error museum, learner makes an error happen, reads it, says what it means, fixes it | Explains and fixes at least 4 of the 6 errors; adds `if count != 0:` before a division |
| PR8 | Debugging | Trainer breaks a program (missing `:` or `"`), learner fixes it | Fixed within 5 minutes, with help from the error line number |
| PR9 | Project | Learner runs **market calculator v2** from the terminal for 3 items, a word instead of a number, and no items; group shows one option project changed for their life (local crop, own market days) | No crash; totals match a phone calculator; learner explains the `break`, `try` / `except` and `if total_kg > 0:` lines |

**Final assessment (the plan's "How we check", three parts):**

1. **Scratch** (end of session 5): show Catch the Mangoes working, plus one change they made themselves.
2. **Terminal** (session 6, again in the final check): with no mouse, open the terminal, make a folder, go into it, and run a Python file the trainer gives them (`check.py`).
3. **Python** (final check, after session 10): write a program from a spoken request ("ask how many goats and the price of each, print the total value and the average price"), **run it from the terminal**, then fix three planted bugs: a `TypeError` from unconverted `input()`, a `ZeroDivisionError` when the count is 0, and a misspelt variable.

The terminal task, the spoken request, the buggy program, the fixed program and a tick list are in [final-check.md](final-check.md).

### Tick-sheet (copy one per group)

Learner names down the side, codes across the top in teaching order. Write the **date** in the box when the learner **shows** the skill (not when it was taught). Leave it empty if not yet; that learner repeats the task next week.

| Learner | PR1 | PR2 | PR10 | PR11 | PR3 | PR4 | PR5 | PR6 | PR7 | PR8 | PR9 | Final check passed |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| | | | | | | | | | | | | |
| | | | | | | | | | | | | |
| | | | | | | | | | | | | |
| | | | | | | | | | | | | |
| | | | | | | | | | | | | |
| | | | | | | | | | | | | |

Where each tick usually comes from: PR1 sessions 1-2; PR2 sessions 3-5; PR10 end of session 5; PR11 end of session 6 (again in Part 1 of the final check); PR3 session 7; PR4 sessions 7 and 9; PR5 and PR6 session 9; PR7 session 8; PR8 any session from 6 on; PR9 session 10 and the final check. The per-learner checklist for the last parts is in [final-check.md](final-check.md).

Learners with low literacy can pass by **showing** and **explaining** out loud. Reading code is a skill they build slowly; pair them with a stronger reader who types while they direct.

## 7. Common difficulties and how to handle them

| Difficulty | What you see | What to do |
|---|---|---|
| Fear of "breaking" the computer | Learner will not touch the keyboard | Say: "You cannot break it by typing code. The worst thing is an error message, and the error is a helper." Show Ctrl+Z (undo) |
| Typing is slow | Most of the time is spent finding keys | Keep programs very short. Give printed code to copy. Rotate the typist every 5 minutes |
| Missing quotes, brackets or colons | `SyntaxError` | Teach the "pairs" rule: every `(` needs a `)`, every `"` needs another `"`. Point to the line number in the error |
| Capital letters | `Print` instead of `print`, `NameError` | Python is like a password: capitals matter. Link to cheat sheet section 4 |
| Text vs number | `"5" + "3"` gives `53`; `TypeError` when adding text and number | Go back to "1" + "1" = "11". Use `int()` to turn text into a number. Use the four type boxes from session 9 |
| Fear of the terminal | "Black screen, I will break something" | The phone comparison: dialling a code instead of tapping an app. Typing `pwd`, `ls` and `cd` cannot harm anything. We never use `rm` or `del` in class |
| `python` not found in the terminal | `command not found`, `is not recognized`, `Python was not found` | Linux: type `python3`. Windows: try `py`, or open the terminal from Thonny (**Tools > Open system shell...**). Test every laptop before session 6 |
| Wrong folder in the terminal | `No such file or directory` when running `python market.py` | Read the prompt or type `pwd`; `cd programs`; `ls` to see the file name. Use Tab to finish names |
| Terminal command typed into Thonny | `python market.py` in Thonny's Shell gives `SyntaxError` | Thonny's Shell shows `>>>`; the terminal shows the folder in its prompt. Type commands in the terminal window |
| Mango never falls (session 5) | Mango sits at the top; the game does nothing | The mango is touching the edge at the start. Make it smaller or start it lower (`y: (120)`) |
| Dividing by zero | `ZeroDivisionError` when a count is 0 | "Sharing among nobody has no answer" (Topic 0). Check first: `if count != 0:` |
| `%` read as percent | Learner expects `7 % 2` to be a percentage | In Python `%` means **remainder**. Say it every time |
| Long decimals | `0.30000000000000004`, `5166.666666666667` | Not a mistake by the learner. Use `round(x, 2)` for money |
| Indentation (spaces) | `IndentationError` or code runs at the wrong time | Use the picture of a fence: lines inside the `if` sit "inside the kraal", pushed in 4 spaces. Thonny adds them after `:` |
| English keywords | Words like `print`, `while`, `else` feel strange | Teach them as names, like the name of a tool. Write the local-language meaning next to each word on the flip chart |
| Shared laptops, some learners passive | One person does everything | Roles: **Driver** (types), **Navigator** (reads the code aloud), **Checker** (watches for mistakes). Swap every 5-10 minutes with a clap |
| Power or internet cuts | No laptop work | Use the unplugged fallback in each session (session 6: the "folder walk"). Scratch desktop, Thonny and the terminal need no internet |
| Different speeds | Fast learners bored, slow learners lost | Give fast learners "challenge" cards. Ask them to help, but they may not take the keyboard |
| Mixed literacy | Cannot read the handout | Read steps out loud; use pictures and arrows on the board; do the activity together first |

## 8. Trainer preparation checklist

- [ ] Scratch desktop and Thonny installed and tested on **every** laptop (open each, run one line).
- [ ] The terminal tested on **every** laptop before session 6: it opens with the keyboard, and `python --version` (or `py --version`, or `python3 --version` on Linux) shows `Python 3...`. Write on a sticker on each laptop which word to use.
- [ ] Each group's Scratch market calculator saved after session 5; session 7 starts with it.
- [ ] A copy of every project program on the USB stick (from the handouts, including `market2.py`), in case typing is too slow.
- [ ] Error museum station cards for session 9, and `check.py` and `goats_buggy.py` for the final check, tested on these laptops' Thonny and terminal.
- [ ] Floor grid marked before session 1.
- [ ] Laptops charged; extension cable ready.
- [ ] Printed handouts.
- [ ] Learn the local-language words for: step, repeat, if, else, box/tin, list, mistake, text, whole number, left over, folder, command.

## 9. Videos

Each video is 2-4 minutes and follows the course lesson shape (hook, show, pause and try, quiz, recap). The full scripts (on-screen text, narration and visuals for every scene) are in [video-scripts.md](../videos/video-scripts.md). Show a video at the start of its session, and send it home on phones for practice.

| Video | Title | Use in session | Outcomes |
|---|---|---|---|
| 2.1 | What is a program? | 1 | PR1 |
| 2.2 | Steps in order | 2 | PR1 |
| 2.3 | Loops | 3 | PR2 |
| 2.4 | Decisions | 3 (and 8) | PR2, PR7 |
| 2.5 | Scratch tour | 4 | PR2 |
| 2.6 | Build: Catch the Mangoes | 5 | PR2, PR10 |
| 2.7 | Build: market calculator in Scratch | 5 | PR2, PR10 |
| 2.8 | Meet the terminal | 6 | PR11 |
| 2.9 | Same program, two ways | 7 | PR3, PR11 |
| 2.10 | Variables and types | 7 and 9 | PR4 |
| 2.11 | Text vs numbers in code | 7 and 9 | PR4, PR6 |
| 2.12 | Common errors and how to fix them | 9 | PR6, PR8 |
| 2.13 | Python: if, loops, lists | 8 and 10 | PR7, PR9 |
| 2.14 | Reading any error message | 9 and 10 | PR8 |

No video in this series is only about `/`, `//` and `%` (PR5): the maths is in the Topic 0 Basic Maths videos, and session 9 shows the code with real mangoes and egg trays. Video 2.12 uses `/` when it shows the divide-by-zero error.
