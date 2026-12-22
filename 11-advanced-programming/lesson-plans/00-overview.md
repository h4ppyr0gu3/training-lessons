# 11 Advanced Programming: Speed and Big O (Trainer Overview)

**Teach after:** 0 Basic Maths (MA8 powers, MA9 halving and the growth race), 2 Programming (PR7 loops and lists, and PR11 the terminal), 4 Databases (DB4, DB6), and ideally 10 AI and Algorithms (AI1).

**Big idea for learners:** *A program that is fast with 10 records can be painfully slow with 50,000. What matters is **how the work grows when the data grows**. We measure first, then fix the slow part with a better method.*

## 1. Objective

Learners understand why some programs get slow as data grows and others don't. They describe it with Big O, spot the usual traps (loops inside loops, searching lists over and over, queries inside loops, exponential blow-ups), and fix them with better algorithms, dictionaries and sets, indexes and caching. Always measure first.

## 2. Outcomes (tick these per learner)

| Code | A learner can... | Taught in session | Checked by |
|---|---|---|---|
| AV1 | Describe cost as **how the work grows when the data grows**, and count the steps in simple code | 1, 2 | Counts steps for n = 10 and n = 20 and says "double the data, double the steps" (or four times) |
| AV2 | Use Big O in plain words: O(1), O(log n), O(n), O(n log n), O(n²), O(2ⁿ), each with a farm picture | 2 (used in every later session) | Matches the 6 cards to 6 pieces of code and 6 farm pictures |
| AV3 | Spot nested loops and **hidden loops**: `x in my_list` in a loop, `list.index()`, a query inside a loop (N+1) | 3, 7 | Circles the hidden loop on the "Find the slow part" sheet |
| AV4 | Write linear and binary search, and time both on 1,000 / 100,000 / 1,000,000 items | 4 | Runs `search_race.py` and explains why binary needs only about 20 steps for a million |
| AV5 | Sort cards by hand with bubble sort (O(n²)), compare with `sorted()` (O(n log n)), explain why we use built-ins | 5 | Sorts 8 cards by bubble sort and counts the comparisons; reads the race results |
| AV6 | Use **dictionaries and sets** to turn an O(n²) duplicate-finder into O(n), trading memory for speed | 6, 9 | The capstone rewrite |
| AV7 | **Measure, don't guess:** `time.perf_counter()`, `timeit`, find the slow part, keep code correct and readable | 3 (first stopwatch), 4, 6, 9 | Times each part of `measure_parts.py` and names the slow one |
| AV8 | Explain a **database index** as a book's index, add one in SQLite, see the change with `EXPLAIN QUERY PLAN` | 7 | Shows `SCAN` before and `SEARCH ... USING INDEX` after |
| AV9 | Recognise **recursion** and the exponential trap (naive Fibonacci), fix it with **memoisation** | 8 | Draws the call tree for `fib(5)`; adds `@lru_cache` |
| AV10 | Decide when "fast enough" is enough: correct first, then clear, then fast; time vs memory | 9 (and every session's "trainer tips") | Explains in the capstone why the set version is better *and* still correct |

## 3. Sessions

Each session is **90 minutes** (or two sessions of 45-60 minutes). If the group is slow, split it. Repeating is better than rushing.

| # | Session | Codes | Videos | Computer? |
|---|---|---|---|---|
| 1 | [Why Speed Changes with Size, and Counting Steps](session-01-why-speed-and-counting-steps.md) | AV1 | 11.1, 11.2 | Half unplugged, then laptops |
| 2 | [Big O in Plain Words](session-02-big-o-in-plain-words.md) | AV2, AV1 | 11.3 | Mostly unplugged |
| 3 | [Loops Inside Loops and Hidden Loops](session-03-nested-and-hidden-loops.md) | AV3, AV2, AV7 | 11.4, 11.5 | Yes |
| 4 | [Linear Search and Binary Search](session-04-linear-and-binary-search.md) | AV4, AV7, AV2 | 11.6 | Yes |
| 5 | [The Sorting Race](session-05-sorting-race.md) | AV5 | 11.7 | Cards, then laptops |
| 6 | [Dictionaries and Sets](session-06-dictionaries-and-sets.md) | AV6, AV7 | 11.8 | Yes |
| 7 | [Database Indexes and the N+1 Trap](session-07-database-indexes-and-n-plus-one.md) | AV8, AV3 | 11.9 | Yes |
| 8 | [Recursion and the Exponential Trap](session-08-recursion-and-memoisation.md) | AV9, AV10 | 11.10 | Paper, then laptops |
| 9 | [Measure First: the Capstone](session-09-measure-first-capstone.md) | AV7, AV10, AV6 (uses all) | 11.11 | Yes, from the terminal (this is the "How we check" task) |

The plan asks for **9 sessions, the last one the capstone**; this topic has exactly 9. CURRICULUM.md gives about 13 hours: 9 × 90 minutes is 13½ hours, and session 9 may run to 120 minutes.

Suggested pace: 2 sessions per week, about 5 weeks.

## 4. Prerequisites (check in session 1)

Learners should be able to, without help:

- Write and run a Python file in Thonny; use variables, `if/else`, `for` and `while` loops, lists, `len()`, `append()`, and small functions with `def` and `return` (PR7).
- Write `SELECT ... WHERE ...`, `SUM`, `GROUP BY` in SQLite (DB4, DB6), and open a database in DB Browser for SQLite.
- Use the **terminal** (PR11, [Programming session 6](../../02-programming/lesson-plans/session-06-the-terminal.md)): open it, `cd` into a folder, run `python name.py` (Linux: `python3 name.py`), bring a command back with ↑, and stop a program with Ctrl+C. We run the timing scripts from the terminal in sessions 1 and 9, because that is how real programs are timed and it needs no mouse.
- From Basic Maths: say what `2¹⁰` is (about 1,000), what `log₂ 1,000` means (about 10 halvings), and read the growth table (MA8, MA9). These come from [Basic Maths session 5, Powers and Doubling](../../00-basic-maths/lesson-plans/session-05-powers-and-doubling.md) (the bean board) and [session 6, Halving, Logarithms and the Growth Race](../../00-basic-maths/lesson-plans/session-06-halving-logarithms-and-the-growth-race.md) (1,000 cards halved 10 times, guess-my-number, and the four runners: log n the tortoise, n walking, n² running, 2ⁿ the rocket). Revise with the [Growth Table](../../00-basic-maths/handouts/growth-table.md) handout in session 1.

New Python in this topic (we teach each when it comes): `import time`, `time.perf_counter()`, `import timeit`, `set()`, dictionaries `{}`, `sorted()`, `@lru_cache`, `global`, `assert`, `csv.DictReader`. Learners do not need to know how to read a CSV file before this topic: the scripts already contain that code, and we explain it in session 6.

## 5. Materials and equipment

| Item | How many | Notes |
|---|---|---|
| Laptops with **Thonny** (Python 3.8 or newer) and a terminal where `python` (Linux: `python3`) works | 1 per 2-3 learners | All scripts use only Python's own modules (`csv`, `random`, `time`, `timeit`, `sqlite3`, `functools`). **No internet and no installs needed**. Test the terminal as in Programming session 6's trainer tips |
| **DB Browser for SQLite** | On each laptop | From Topic 4 |
| USB stick with the `speed-lab` folder | 1-2 | All scripts from the [Speed Lab Code](../handouts/speed-lab-code.md) handout, saved as `.py` files. Copy to each laptop before session 1 |
| Playing cards, or 30 paper cards numbered 1-30 | 1 set per group | Sorting and searching by hand |
| 1,000 paper slips or a thick old exercise book with numbered pages | 1 | Halving and the "book index" |
| Beans or bottle tops | A cup per group | Counting steps |
| String and pegs, or chalk | 1 | The "sorted line of sacks" for binary search |
| Flip chart and markers | 1 | Growth race chart, step tables |
| Printed handouts | 1 set per learner | See section 6 |
| Stopwatch (phone clock app) | 1 per group | Timing by hand in unplugged games |

**Old laptops are fine.** Old laptops make the slow code *more* slow, which makes the lesson clearer. All timings in these plans are "on our test laptop" (a recent mid-range laptop). On older shared laptops expect 2 to 5 times slower. The **pattern** (doubling, four times, ten times) stays the same; that is what we teach.

## 6. Handouts

| Handout | Used in |
|---|---|
| [Big O Cheat Sheet](../handouts/big-o-cheat-sheet.md) | 2 onwards (keep it) |
| [Find the Slow Part: Practice Sheet](../handouts/find-the-slow-part-practice.md) | 3, 6, 7, 9 and homework (answers at the end) |
| [Speed Lab Code](../handouts/speed-lab-code.md) | Trainer copies every script to the USB stick; learners may keep a copy |
| [Growth Table](../../00-basic-maths/handouts/growth-table.md) (from Topic 0) | 1, 2, 9 |

## 7. Assessment (practical, no written exam)

**The capstone (session 9) is the "How we check" task:** learners get a slow script that finds duplicate members among 50,000 co-op records. They:

1. **Time it** (first at 5,000, 10,000 and 20,000 records, then predict and run 50,000).
2. **State its Big O** (O(n²), because `in` on a list is a hidden loop inside the `for` loop).
3. **Rewrite it with a set** (one word `[]` → `set()` and `append` → `add`).
4. **Time it again** and check the answer is the same (400 duplicates).
5. **Explain the difference** using the growth race from Topic 0 (video 0.10): "Doubling the records made the slow one four times slower: that is n². The set version only doubles: that is n."

Pass when all five are done. Learners may explain in their own language. Pair work is fine if each learner explains step 5 alone.

Tick sheet (one row per learner):

| Learner | AV1 | AV2 | AV3 | AV4 | AV5 | AV6 | AV7 | AV8 | AV9 | AV10 | Capstone | Date |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| | | | | | | | | | | | | |

## 8. Common difficulties

| Difficulty | What you see | What to do |
|---|---|---|
| "Computers are fast, why care?" | Shrugs at 0.01 s vs 0.001 s | Always show the **growth**, not one number. 0.17 s → 0.85 s → 3.6 s → 30 s is the story. Ask: "What if the co-op has 500,000 members next year?" |
| Fear of the letter O and maths symbols | Freezes at "O(n log n)" | Say: "Big O is just a **nickname** for how the work grows. O(n) is 'check every sack once'." Use the farm picture first, symbol second |
| Thinks Big O is seconds | "O(n) means 1 second" | Big O is the **shape**, not the time. A fast laptop and a slow laptop have the same shape |
| Timings jump around | Same code: 0.004 s, then 0.007 s | Normal: the laptop is doing other things. Run 3 times and take the **smallest**, or use `timeit`. Small times (under 0.001 s) are mostly noise |
| Does not see `in` as a loop | "There is only one loop!" | Unplugged: ask one learner to "check if 0712345678 is in this list" with 200 slips. Watch them walk the list. That walk is the hidden loop |
| Binary search fails | Wrong answer or endless loop | Check the list is **sorted**. Check `low = middle + 1` and `high = middle - 1` (not `= middle`) |
| Endless waiting | Slow script at 50,000 runs for minutes on an old laptop | Never start with 50,000. Use `SIZE = 5_000`, then 10,000, then 20,000. Predict before running. Use **Stop** (red button) in Thonny if needed |
| Fast learners want to optimise everything | Rewrites readable code into tricks | Repeat: "Correct, then clear, then fast. Only fix the part you measured as slow" |
| Typing is slow | Most time spent typing scripts | Scripts are on the USB stick. Learners **change** a few lines, they don't type whole files |
| Power cut | No laptops | Every session has an unplugged fallback with cards, beans or slips |
| `FileNotFoundError: ... 'coop_records.csv'` from the terminal | The script ran, but from the wrong folder | Same as Programming session 6: read the prompt or type `pwd`, then `cd` into `speed-lab` and press ↑ to run it again. (Thonny's green ▶ always runs in the script's own folder, so this only happens in the terminal) |
| Big O and the Topic 0 runners feel like two different things | "Is O(n²) new maths?" | It is the same race. Say the runner with the symbol every time: "O(n), walking. O(n²), running. O(2ⁿ), the rocket. O(log n), the tortoise." |

## 9. Videos in this topic

| Video | Shown in session |
|---|---|
| 11.1 Why speed changes with size | 1 |
| 11.2 Counting steps | 1 |
| 11.3 Big O in plain words | 2 |
| 11.4 Loops inside loops | 3 |
| 11.5 Hidden loops | 3 (and 7 for N+1) |
| 11.6 Binary search | 4 |
| 11.7 Sorting race | 5 |
| 11.8 Dictionaries and sets | 6 |
| 11.9 Database indexes | 7 |
| 11.10 The exponential trap | 8 |
| 11.11 Measure first | 9 |

Videos are on the USB stick and play offline. If there is no video, the trainer script in each session covers the same idea. The narration, on-screen text and pictures for every video are in [Video Scripts](../videos/video-scripts.md); they use the same numbers as these plans.

## 10. Trainer preparation checklist

- [ ] Copy every script from [Speed Lab Code](../handouts/speed-lab-code.md) into a folder `speed-lab` on the USB stick, then onto each laptop (Documents → `speed-lab`).
- [ ] On **each** laptop, check the terminal: open it, `cd Documents/speed-lab` (Windows: `cd Documents\speed-lab`), `python --version` (Linux: `python3 --version`).
- [ ] On **each** laptop, open `make_records.py` in Thonny and run it once. It should print `Saved 50000 records to coop_records.csv`. (The seed is fixed, so every laptop gets the same file.)
- [ ] Run `find_duplicates_slow.py` with `SIZE = 20_000` on the **slowest** laptop and write down the time. If it is over 30 seconds, plan to use `SIZE = 10_000` as the biggest live run there.
- [ ] Run `index_demo.py` once on each laptop before session 7 (it builds a 26 MB database, takes 2-10 seconds).
- [ ] Cards, slips, beans, string ready. Growth race chart drawn on a flip chart sheet (keep it up for the whole topic).
- [ ] Learn the local-language words for: step, grow, double, half, list, search, sort, remember, measure.
