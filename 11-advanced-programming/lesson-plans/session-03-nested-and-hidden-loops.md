# Session 3: Loops Inside Loops and Hidden Loops

**Time:** 90 minutes · **Computer needed:** yes · **Internet:** not needed · **Videos:** 11.4, 11.5 · **Handouts:** [Big O Cheat Sheet](../handouts/big-o-cheat-sheet.md), [Find the Slow Part](../handouts/find-the-slow-part-practice.md) (questions 1-4)

## Objectives

By the end, learners can:

- Spot a loop inside a loop and say it is O(n²) (AV3, AV2).
- Spot **hidden loops**: `x in my_list` inside a loop, and `my_list.index(x)` inside a loop (AV3).
- Explain the **N+1 problem**: a database query inside a loop means N trips to the database (AV3; we code it in session 7).
- Time code with `time.perf_counter()` for the first time (AV7).

## Materials

- Chalk or masking tape to draw a 6 × 6 grid on the floor or board.
- 200 paper slips with phone numbers (or any numbers), in a pile, **not** in order.
- Laptops with `nested_and_hidden.py` and `hidden_index.py`.
- Printed "Find the Slow Part" sheet.

## Timed plan

| Time | Activity |
|---|---|
| 0-5 min | Review: the six Big O cards |
| 5-20 min | The handshake grid (video 11.4) |
| 20-35 min | The hidden loop: "is this phone in the pile?" (video 11.5) |
| 35-45 min | N+1: the clerk who walks to the office for every member |
| 45-75 min | Laptops: `nested_and_hidden.py`, then `hidden_index.py` |
| 75-85 min | "Find the slow part" sheet, questions 1-4 |
| 85-90 min | Homework |

## Trainer script

**The grid (draw a 6 × 6 grid; write 6 member names down the side and across the top):**

> "Two lists: members who grow **maize**, and members who keep **goats**. We want the members who do **both**. The simple way: take the first maize grower, and check every goat keeper. Then the second maize grower, and check every goat keeper again. Each check fills one box of the grid. 6 by 6: 36 boxes.
>
> If both lists double to 12, the grid becomes 12 by 12: 144 boxes. **Four times** bigger. That is O(n²): a loop inside a loop."

**The hidden loop (the most important idea today):**

Give one learner the pile of 200 unsorted slips. Ask: "Is the phone number 0712 345 678 in this pile?" Let them search. They must look at the slips one by one.

> "How did she answer? She looked at slip after slip. That is a **loop**. In Python, `if phone in seen_phones:` looks like one small line. But when `seen_phones` is a **list**, Python does exactly what she did: it walks the list, one by one. It is a loop **hidden** inside the word `in`.
>
> Now put that line **inside** a `for` loop over all the members. For every member, we walk the whole list. A loop inside a loop. O(n²). It just doesn't look like one."

Write on the board, and draw a second loop arrow around `in`:

```python
for m in maize:
    if m in goats:        # goats is a LIST: hidden loop!
        found.append(m)
```

> "Same for `goats.index(m)`: 'tell me **where** m is in the list'. Python walks the list to find it. Hidden loop."

**N+1 (act it out):**

One learner is the **Clerk** at the co-op desk. The **records office** is at the far end of the room. The trainer asks: "Give me the total paid by each of these 10 members."

- Bad way: the Clerk walks to the office, asks for member 1, walks back, writes it. Walks again for member 2... **10 walks**. (Plus 1 walk at the start to get the member list: **N + 1** walks.)
- Good way: the Clerk walks **once** and says "Give me the totals for all members, please" (that is `GROUP BY`).

> "A database is like that office. Every query is a walk. A query inside a loop over 50,000 members is 50,000 walks. We call it the **N+1 problem**. We will time it on the computer in session 7."

## Hands-on activity A: `nested_and_hidden.py` (laptops, 20 min)

1. Open `speed-lab/nested_and_hidden.py` in Thonny.

```python
# nested_and_hidden.py
# Three ways to find members who are on BOTH the maize list and the goat list.
import random
import time

random.seed(1)

def make_lists(n):
    maize = random.sample(range(1, 10 * n), n)
    goats = random.sample(range(1, 10 * n), n)
    return maize, goats

def both_nested(maize, goats):          # a loop you can see inside a loop
    found = []
    for m in maize:
        for g in goats:
            if m == g:
                found.append(m)
    return found

def both_hidden(maize, goats):          # the inner loop is hidden in "in"
    found = []
    for m in maize:
        if m in goats:                  # 'in' on a list checks one by one
            found.append(m)
    return found

def both_set(maize, goats):             # a set answers in one look
    goat_set = set(goats)
    found = []
    for m in maize:
        if m in goat_set:
            found.append(m)
    return found

for n in [1_000, 2_000, 4_000]:
    maize, goats = make_lists(n)
    print("n =", n)
    for job in [both_nested, both_hidden, both_set]:
        start = time.perf_counter()
        answer = job(maize, goats)
        seconds = time.perf_counter() - start
        print("   ", job.__name__.ljust(12), len(answer), "found in",
              round(seconds, 4), "s")
```

2. Navigator reads the three functions aloud. The group says the Big O of each **before running**:
   - `both_nested`: O(n²), a loop you can see inside a loop.
   - `both_hidden`: O(n²), the inner loop is hidden in `in` on a list.
   - `both_set`: about O(n), because `in` on a **set** is one look (session 6 explains why).
3. New Python today: `time.perf_counter()` is a stopwatch. We read it before and after, and subtract. ⟳
4. Run it. Output on our test laptop (your seconds will differ; the **pattern** will not):

```
n = 1000
    both_nested  90 found in 0.0207 s
    both_hidden  90 found in 0.0085 s
    both_set     90 found in 0.0001 s
n = 2000
    both_nested  191 found in 0.0707 s
    both_hidden  191 found in 0.0389 s
    both_set     191 found in 0.0002 s
n = 4000
    both_nested  405 found in 0.2601 s
    both_hidden  405 found in 0.1448 s
    both_set     405 found in 0.0004 s
```

5. Read it together:
   - All three find the **same** number of members. Correct first!
   - `both_nested` and `both_hidden` go up about **4 times** each time n doubles (0.07 → 0.26; 0.039 → 0.145). That is n².
   - `both_hidden` is faster than `both_nested` because Python's hidden loop is written in fast C code. **But it grows the same way.** Faster lorry, same bad road.
   - `both_set` only about doubles. That is n.
6. ⟳ Add `8_000` to the list `[1_000, 2_000, 4_000]` and predict the time for `both_nested` before running. (On our test laptop: about 1 second, 4 × 0.26.)

## Hands-on activity B: `hidden_index.py` (10 min)

```python
# hidden_index.py
# list.index() is a hidden loop: it walks the list until it finds the name.
import time

crops = ["crop" + str(i) for i in range(20_000)]     # names of 20,000 crops
prices = [i % 500 + 50 for i in range(20_000)]       # their prices, same order
sales = list(reversed(crops))                        # one sale of each crop

start = time.perf_counter()
total = 0
for crop in sales:
    place = crops.index(crop)          # hidden loop: walk the list to find it
    total = total + prices[place]
print("with list.index():", total, round(time.perf_counter() - start, 3), "s")

price_of = {}                          # crop name -> price, built once
for i in range(len(crops)):
    price_of[crops[i]] = prices[i]
start = time.perf_counter()
total = 0
for crop in sales:
    total = total + price_of[crop]     # one look in a dictionary
print("with a dictionary:", total, round(time.perf_counter() - start, 4), "s")
```

Output on our test laptop:

```
with list.index(): 5990000 1.437 s
with a dictionary: 5990000 0.0013 s
```

Ask: "Same total. Which line is the hidden loop?" (`crops.index(crop)`, inside the `for crop in sales` loop.) "The dictionary version is about a thousand times faster here. We learn dictionaries properly in session 6."

## Unplugged fallback

- Do the grid, the slip search and the N+1 walk.
- Write `both_hidden` on the board. Two learners hold lists of 8 slips each (maize, goats). A third learner "is Python": for each maize slip, she walks along the goats slips. Count the looks: up to 64 (8 × 8).

## Check for understanding

| # | Question | Answer |
|---|---|---|
| 1 | `for a in members:` / `    for b in members:` - Big O? | O(n²) |
| 2 | `for p in new_phones:` / `    if p in old_phones_list:` - how many loops? | Two: the `for`, and the hidden loop in `in` on a list. O(n²). |
| 3 | Same code, but `old_phones` is a **set**. Big O? | About O(n). `in` on a set is one look. |
| 4 | Why is `names.index(x)` inside a loop slow? | `index` walks the list to find x: a hidden loop inside the loop. |
| 5 | What is the N+1 problem? | Doing one database query per item inside a loop: N trips (plus 1 to get the list) instead of one query for all. |
| 6 | `both_hidden` took 0.04 s for 2,000. Guess for 4,000? | About 0.16 s (four times). Our test laptop: 0.145 s. |

## Practice / homework

"Find the Slow Part" practice sheet, questions 1-4. Answers are at the end of the sheet; cover them first.

## Trainer tips

- The word to repeat today: **"`in` on a list is a walk."**
- `in` on a **list** walks; `in` on a **set** or **dictionary** jumps straight there. Same word, very different cost. This surprises everyone; it's fine.
- Hidden loops are not mistakes in small programs. They become problems when the list is big **and** the line is inside another loop. Don't make learners afraid of `in`.
- Timings under 0.001 s are mostly noise. Point to the big ones.
