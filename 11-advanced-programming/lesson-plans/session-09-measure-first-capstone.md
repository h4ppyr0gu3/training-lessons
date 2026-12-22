# Session 9: Measure First, and the Capstone

**Time:** 90-120 minutes · **Computer needed:** yes · **Internet:** not needed · **Video:** 11.11 · **Handouts:** [Big O Cheat Sheet](../handouts/big-o-cheat-sheet.md), [Find the Slow Part](../handouts/find-the-slow-part-practice.md) (questions 9-10), the [Growth Table](../../00-basic-maths/handouts/growth-table.md) from Topic 0 · **Builds on:** [Basic Maths session 6](../../00-basic-maths/lesson-plans/session-06-halving-logarithms-and-the-growth-race.md) (the growth race) and [Programming session 6](../../02-programming/lesson-plans/session-06-the-terminal.md) (the terminal)

This session is the **"How we check"** task for the whole topic.

## Objectives

By the end, learners can:

- **Measure, don't guess:** time each part of a program with `time.perf_counter()` and find the slow part (AV7).
- Follow the rule **"correct, then clear, then fast"**, and decide when "fast enough" is enough (AV10).
- Time a slow duplicate-finder on growing data, state its Big O, rewrite it with a set, time it again and explain the difference with the growth race (AV6, AV7, AV2, AV3, AV1).
- Run the timing scripts from the **terminal**: `cd` into `speed-lab`, `python name.py`, ↑ to run again, Ctrl+C to stop a run that takes too long (practice of PR11).

## Materials

- Laptops with `measure_parts.py`, `find_duplicates_slow.py` and `coop_records.csv` (made by `make_records.py` in session 6; if it's missing, run `make_records.py` first).
- The Growth Race flip chart from session 1.
- A printed capstone record sheet per learner (table in activity B).
- Tick sheet from the [overview](00-overview.md#7-assessment-practical-no-written-exam).

## Timed plan

| Time | Activity |
|---|---|
| 0-10 min | Hook: "correct, then clear, then fast" (video 11.11) |
| 10-30 min | Measure first: `measure_parts.py` |
| 30-80 min | **Capstone** in pairs: time, state Big O, rewrite, time again |
| 80-90 min | Each learner explains the difference (assessment) |
| (90-120 min) | Extra time for slow laptops, retries, and celebration |

## Trainer script

**Correct, then clear, then fast (write the three words big on the board):**

> "Three rules, in this order.
>
> **Correct.** A fast wrong answer is worthless. A treasurer who adds quickly but wrongly loses the co-op's trust. Get the right answer first, even slowly.
>
> **Clear.** Write it so another person (or you, in six months) can read it. Good names, short functions.
>
> **Fast.** Only then, and only **if it is too slow for the real job**, make it faster. And only the **slow part**. You find the slow part by **measuring**, not by guessing. Programmers are famously bad at guessing which part is slow.
>
> And 'fast enough' is a real answer. If the co-op has 300 members and the report takes 0.01 seconds, don't touch it. Go and help a farmer instead."

## Hands-on activity A: measure first (20 min)

1. Open `speed-lab/measure_parts.py`. It makes a small report from 20,000 records in four parts.

```python
# measure_parts.py
# A report with four parts. Which part is slow? Measure each one; don't guess.
import csv
import time

t0 = time.perf_counter()
with open("coop_records.csv", newline="") as f:          # part 1: read
    records = list(csv.DictReader(f))[:20_000]
t1 = time.perf_counter()

for r in records:                                         # part 2: tidy names
    r["full_name"] = r["full_name"].strip().title()
t2 = time.perf_counter()

per_village = {}                                          # part 3: count
for r in records:
    per_village[r["village"]] = per_village.get(r["village"], 0) + 1
t3 = time.perf_counter()

seen = []                                                 # part 4: duplicates
dups = []
for r in records:
    if r["phone"] in seen:
        dups.append(r["member_no"])
    else:
        seen.append(r["phone"])
t4 = time.perf_counter()

print("1 read file      :", round(t1 - t0, 3), "s")
print("2 tidy names     :", round(t2 - t1, 3), "s")
print("3 count villages :", round(t3 - t2, 3), "s")
print("4 find duplicates:", round(t4 - t3, 3), "s")
print(per_village)
print("Duplicates:", len(dups))
```

2. Before running, each pair **guesses** which part is slowest and writes it down. (Many guess "reading the file", because files feel slow.) ⟳
3. Run. Output on our test laptop:

```
1 read file      : 0.091 s
2 tidy names     : 0.005 s
3 count villages : 0.004 s
4 find duplicates: 1.73 s
{'Lakeside': 2530, 'Lower Farm': 2482, 'Valley': 2424, 'Hillside': 2523, 'Borehole Corner': 2537, 'Upper Farm': 2489, 'Riverside': 2467, 'Market Town': 2548}
Duplicates: 75
```

4. Read it together: part 4 takes more time than all the other parts **together** many times over. "If we spent a day making part 2 faster, the report would be just as slow. **Fix only the part you measured as slow.**"
5. Ask: "Who guessed right?" Praise the guesses either way: "That's why we measure."

## Hands-on activity B: the capstone (50 min, in pairs, each learner keeps their own record sheet)

**The story:**

> "The union of co-ops has 50,000 member records. Some people signed up twice. The old script finds them, but the clerk says it is 'very slow, sometimes I go for tea'. Your job: measure it, explain it, fix it, prove it."

1. Open `speed-lab/find_duplicates_slow.py`. Read it together. **Do not run it with 50,000 yet.**

```python
# find_duplicates_slow.py
# Finds members who signed up twice (same phone number). It is correct, but slow.
import csv
import time

SIZE = 50_000   # try 5_000, then 10_000, then 20_000 first

with open("coop_records.csv", newline="") as f:
    records = list(csv.DictReader(f))[:SIZE]

start = time.perf_counter()

seen_phones = []          # a LIST of phones we have already met
duplicates = []
for record in records:
    if record["phone"] in seen_phones:      # <- looks small, but it is a loop!
        duplicates.append(record["member_no"])
    else:
        seen_phones.append(record["phone"])

seconds = time.perf_counter() - start
print("Records checked:", len(records))
print("Duplicates found:", len(duplicates))
print("First 5:", duplicates[:5])
print("Time:", round(seconds, 3), "seconds")
```

2. **Correct?** In Thonny, change `SIZE = 50_000` to `SIZE = 5_000` and save (Ctrl+S). Run it **from the terminal**, as in Programming session 6 (Linux: `python3` instead of `python`):

```
cd Documents
cd speed-lab
python find_duplicates_slow.py
```

Write the time and the number of duplicates on the record sheet. (If the terminal says `No such file or directory`, you are in the wrong folder: check the prompt or type `pwd`, then `cd` into `speed-lab`.)
3. Change to `10_000` in Thonny, save, then in the terminal press **↑** and Enter to run the same command again. Record. Then `20_000`, save, ↑, Enter, record. "Edit in Thonny, run in the terminal: that's how programmers time code." (Thonny's green ▶ also works if the terminal gives trouble; the times are the same.)

Record sheet (copy onto paper):

| SIZE | Slow: time (s) | Slow: duplicates | Fast: time (s) | Fast: duplicates |
|---|---|---|---|---|
| 5,000 | | | | |
| 10,000 | | | | |
| 20,000 | | | | |
| 50,000 | (predict: ______) | | | |

4. **Look at the pattern.** When SIZE doubled from 10,000 to 20,000, how many times longer did it take? (About 4.)
5. **State the Big O, and why.** Write one sentence. Expected: "O(n²), because `record["phone"] in seen_phones` searches a **list** (a hidden loop) inside the `for` loop."
6. **Predict 50,000.** 50,000 is 2.5 times 20,000, so the time is about 2.5 × 2.5 = 6.25 times the 20,000 time. Write the prediction.
7. Run with `SIZE = 50_000`. (On slow laptops this may take several minutes: start it, then work on step 8 on paper, or skip this run if the trainer says so. If you must stop it, press **Ctrl+C** in the terminal: you will see `KeyboardInterrupt`, which just means "you stopped me".)
8. **Rewrite it with a set.** Save a copy as `find_duplicates_fast.py` (File → Save as). Change **only** what's needed. Hint: the cheat sheet, "list → set". (Answer key below; don't show learners until they have tried.)
9. **Is it still correct?** Run the fast version from the terminal (`python find_duplicates_fast.py`: type `python find_duplicates_f` and press Tab to finish the name) with 5,000, 10,000, 20,000 and 50,000. The **duplicates** column must be the same as the slow version, and the first 5 member numbers must be the same.
10. **Time it again.** Fill in the fast columns.
11. **Explain the difference** (each learner, out loud to the trainer, in any language). Use the Growth Race chart from Topic 0: which runner is the slow version (n², running), and which is the fast one (n, walking)?

**Results on our test laptop:**

| SIZE | Slow: time | Slow: duplicates | Fast: time | Fast: duplicates |
|---|---|---|---|---|
| 5,000 | 0.174 s | 4 | 0.001 s | 4 |
| 10,000 | 0.852 s | 17 | 0.002 s | 17 |
| 20,000 | 3.55 s | 75 | 0.004 s | 75 |
| 50,000 | 30.2 s | 400 | 0.007-0.017 s | 400 |

First 5 duplicates at 50,000 (both versions, every laptop): `['M05664', 'M49831', 'M00623', 'M49786', 'M49978']`.

(Why are there only 4 duplicates in the first 5,000 records? Both sign-ups of a person must be inside the slice to be found. Larger slices catch more pairs. At 50,000 we find all 400.)

On older laptops expect the slow column to be 2 to 5 times bigger: 50,000 can take 1 to 3 minutes. That's the lesson working.

### Answer key (trainer only)

Only three small changes:

```python
# find_duplicates_fast.py
# The same job, with a SET instead of a list. One word changes the speed.
import csv
import time

SIZE = 50_000

with open("coop_records.csv", newline="") as f:
    records = list(csv.DictReader(f))[:SIZE]

start = time.perf_counter()

seen_phones = set()       # a SET of phones we have already met
duplicates = []
for record in records:
    if record["phone"] in seen_phones:      # a set answers in one look
        duplicates.append(record["member_no"])
    else:
        seen_phones.add(record["phone"])

seconds = time.perf_counter() - start
print("Records checked:", len(records))
print("Duplicates found:", len(duplicates))
print("First 5:", duplicates[:5])
print("Time:", round(seconds, 3), "seconds")
```

1. `seen_phones = []` → `seen_phones = set()`
2. `seen_phones.append(...)` → `seen_phones.add(...)`
3. (Comments updated.) The `in` line is the same text, but now it is one look in a set instead of a walk along a list.

**A good explanation sounds like this** (pass if the learner says the bold parts in their own words):

> "The slow one checks each new phone against a **list**, and `in` on a list **walks the whole list**. That's **a loop inside a loop: O(n²)**. When the records **doubled**, the time went **about four times** up, like the n² column on the growth race. The set version **goes straight to the right bin**, one look, so the whole job is **O(n)**: double the records, double the time, and it's still under a tenth of a second. It gives **the same 400 duplicates**, so it's still correct. It uses a bit **more memory** for the set."

### Extensions for fast pairs

- Use `dict_demo.py` (session 6) ideas to print **which two member numbers** belong to each duplicated phone.
- Use `timeit` to time only the duplicate loop, 10 times, for both versions.
- Duplicates by **name and village** instead of phone: use `(record["full_name"], record["village"])` as the thing to put in the set (a tuple can go in a set). Ask: "Why does this find many **more** 'duplicates'?" (Different people can share a common name in the same village. Correctness question: which key really means 'same person'? Phone is better.)

## Unplugged fallback

If there is no power, run the capstone on paper with the numbers from our test laptop table:

1. Learners read the slow script (printed) and circle the hidden loop.
2. They calculate the ratios: 0.852 ÷ 0.174, 3.55 ÷ 0.852 (both about 4 to 5) and say "n²".
3. They predict 50,000 from 20,000 (3.55 × 6.25 ≈ 22 s; real: 30 s, close enough to show the shape).
4. They write the 2-line fix on paper and give the explanation out loud.

Run it on laptops when the power is back.

## Check for understanding (and assessment)

| # | Question | Answer |
|---|---|---|
| 1 | What are the three rules, in order? | Correct, then clear, then fast. |
| 2 | Which part of `measure_parts.py` should you fix, and how do you know? | Part 4 (duplicates). We measured it: it takes almost all the time. |
| 3 | Big O of the slow duplicate finder? Why? | O(n²): `in` on a list (hidden loop) inside the `for` loop. |
| 4 | Big O of the fast one? Why? | O(n): one loop; `in` and `add` on a set are one look each. |
| 5 | How do you know the fast one is still correct? | It finds the same number of duplicates (400) and the same member numbers. |
| 6 | The co-op has 300 members. Is the slow script OK? | Yes: it takes less than a thousandth of a second. Fast enough; no need to change it (but the set version is just as clear, so it's fine to use it too). |
| 7 | What did we trade for the speed? | A little more memory for the set. |

Tick on the overview's tick sheet: Capstone ✓, and AV6, AV7, AV10 for learners who completed and explained it.

## Practice / homework

"Find the Slow Part" sheet, questions 9 and 10.

Final reflection (talk with a partner or write 3 lines): "Which slow pattern will I look for first in my own code, and how will I check it?"

## Trainer tips

- The explanation in step 11 is the real assessment. Let learners explain in their own language; listen for "list walks / loop inside a loop / four times / set one look / same answer".
- If a learner's fast version finds a different number of duplicates, that is a great teaching moment: "Fast but wrong? Not finished. Correct first." Usually `seen_phones.add(...)` was moved **above** the `if` (then every phone is "already seen" and all 50,000 records are reported), or the `if` line was changed by mistake.
- Celebrate! Show the two times side by side on the board: **30 seconds → 0.01 seconds** on our test laptop, by changing two words. That's the whole topic in one picture.
- Close the topic by revisiting the growth race chart from Topic 0 one last time: "You learned this with beans and cards: the tortoise, walking, running and the rocket. Now you use it to make real programs fast."
