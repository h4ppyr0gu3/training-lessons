# Session 4: Linear Search and Binary Search

**Time:** 90 minutes · **Computer needed:** yes · **Internet:** not needed · **Video:** 11.6 · **Handout:** [Big O Cheat Sheet](../handouts/big-o-cheat-sheet.md)

## Objectives

By the end, learners can:

- Write **linear search** (check every item, O(n)) and **binary search** (halve each time, O(log n)) in Python (AV4).
- Time both on 1,000 / 100,000 / 1,000,000 items with `time.perf_counter()` (AV4, AV7).
- Explain why binary search needs only about 20 steps for a million items, using halving from Basic Maths (AV4, AV2).
- Say the rule: binary search only works on a **sorted** list (AV4).

## Materials

- String tied between two chairs, with 31 paper "sacks" pegged on it **in order** (sack numbers 2, 4, 6, ... 62), numbers facing away so nobody can see them.
- 31 slips with the same numbers, mixed up, in a pile.
- Laptops with `search_race.py`.

## Timed plan

| Time | Activity |
|---|---|
| 0-10 min | Warm-up: guess-my-number 1-1,000 (from Basic Maths) |
| 10-30 min | Unplugged: find a sack in a pile vs on the sorted line (video 11.6) |
| 30-45 min | Write both searches on the board, step by step |
| 45-75 min | Laptops: `search_race.py` |
| 75-85 min | Check for understanding |
| 85-90 min | Homework |

## Trainer script

**Warm-up:**

> "I am thinking of a number from 1 to 1,000. Guess. I will say 'higher' or 'lower'."

Play it. A good guesser starts at 500, then 250 or 750... It takes at most 10 guesses.

> "Remember from Basic Maths ([session 6](../../00-basic-maths/lesson-plans/session-06-halving-logarithms-and-the-growth-race.md)): we halved a pile of 1,000 cards, and after 10 halvings one card was left. That is why 10 guesses are always enough. log₂ 1,000 is about 10. Today we teach the computer this game. It's called **binary search**. 'Binary' means 'two': each step splits in two."

**Linear search (the mixed pile):**

Ask a learner to find sack 46 in the mixed pile of 31 slips. Count the looks aloud.

> "In a mixed pile there is no clever way. You look at slip after slip until you find it. If it's the last one, you look at all 31. That is **linear search**: O(n). A million sacks: up to a million looks."

**Binary search (the sorted line):**

> "Now the sacks hang on the line **in order**, smallest on the left. Find sack 46."

A learner turns the **middle** sack (number 32). "46 is bigger, so it's on the right. Throw away the whole left half, and the middle." Then the middle of the right half, and so on. At most **5** looks for 31 sacks (31 → 15 → 7 → 3 → 1).

> "Each look throws away half. 31 sacks: 5 looks. 1,000 sacks: 10 looks. A million sacks: 20 looks. Double the sacks: just **one** more look. O(log n).
>
> But there is a rule: the line must be **sorted**. On a mixed pile, the middle tells you nothing."

**The code, on the board. Linear search:**

```python
def linear_search(items, target):
    for i in range(len(items)):
        if items[i] == target:
            return i          # found: give back its place
    return -1                 # -1 means "not there"
```

**Binary search. Act it out on the string as you explain each line:**

```python
def binary_search(items, target):   # items MUST be sorted
    low = 0                         # left end of the part still in play
    high = len(items) - 1           # right end
    while low <= high:              # while something is left
        middle = (low + high) // 2  # the middle place (whole-number division!)
        if items[middle] == target:
            return middle
        elif items[middle] < target:
            low = middle + 1        # target is to the right: drop the left half
        else:
            high = middle - 1       # target is to the left: drop the right half
    return -1
```

> "Look at `//`. That is the whole-groups division from Basic Maths. 7 // 2 is 3. A place in the line must be a whole number: there is no sack number 3.5."

## Hands-on activity: `search_race.py` (laptops, 30 min)

1. Open `speed-lab/search_race.py`. It is the board code plus a step counter and a stopwatch.

```python
# search_race.py
# Linear search vs binary search on sorted lists of sack numbers.
import time

def linear_search(items, target):
    steps = 0
    for i in range(len(items)):
        steps = steps + 1
        if items[i] == target:
            return i, steps
    return -1, steps

def binary_search(items, target):       # items MUST be sorted
    low = 0
    high = len(items) - 1
    steps = 0
    while low <= high:
        steps = steps + 1
        middle = (low + high) // 2      # whole-number division from Topic 0
        if items[middle] == target:
            return middle, steps
        elif items[middle] < target:
            low = middle + 1            # throw away the left half
        else:
            high = middle - 1           # throw away the right half
    return -1, steps

for n in [1_000, 100_000, 1_000_000]:
    sacks = list(range(0, 2 * n, 2))    # sorted: 0, 2, 4, 6, ...
    target = sacks[-1]                  # the last sack: worst case for linear

    start = time.perf_counter()
    place, lin_steps = linear_search(sacks, target)
    lin_time = time.perf_counter() - start

    start = time.perf_counter()
    place2, bin_steps = binary_search(sacks, target)
    bin_time = time.perf_counter() - start

    assert place == place2              # both must give the same answer
    print("n =", n)
    print("   linear:", lin_steps, "steps,", round(lin_time * 1000, 3), "ms")
    print("   binary:", bin_steps, "steps,", round(bin_time * 1000, 3), "ms")
```

2. Navigator explains the line `sacks = list(range(0, 2 * n, 2))`: a sorted list 0, 2, 4, 6... with n sacks. `sacks[-1]` is the **last** sack: the worst case for linear search.
3. `assert place == place2` means "stop with an error if the two answers are different". We always check the fast way gives the same answer as the simple way. ⟳
4. **Predict** the steps before running: linear 1,000 / 100,000 / 1,000,000. Binary: about 10 / 17 / 20 (log₂ 100,000 is about 16.6).
5. Run. Output on our test laptop:

```
n = 1000
   linear: 1000 steps, 0.048 ms
   binary: 10 steps, 0.005 ms
n = 100000
   linear: 100000 steps, 4.383 ms
   binary: 17 steps, 0.008 ms
n = 1000000
   linear: 1000000 steps, 61.972 ms
   binary: 20 steps, 0.011 ms
```

(ms = milliseconds, thousandths of a second. 61.972 ms is about 0.06 seconds.)

6. Read it together:
   - Linear: steps go up **100 times** then **10 times**, just like n. The time grows the same way.
   - Binary: 10 → 17 → 20 steps. The time hardly moves. The binary times are so small the stopwatch is mostly measuring itself.
7. ⟳ Change `target = sacks[-1]` to `target = sacks[0]` (the **first** sack). Run. Linear now takes 1 step! "Linear search is fast when you are lucky. Big O talks about the **worst** case: we plan for the bad day."
8. ⟳ Change the target to `7` (an odd number, not in the list). Both return `-1`. Binary still takes only about 20 steps to say "not there"; linear has to look at every sack.
9. **Challenge:** one search of a million costs about 60 ms with linear search. The co-op needs to check 10,000 phone numbers. Linear: 10,000 × 60 ms = 600 seconds = 10 minutes. Binary: about 10,000 × 0.01 ms = 0.1 seconds. (Phone calculator.)

**Note for the trainer:** Python already has binary search built in: the `bisect` module (`import bisect`, `bisect.bisect_left(sacks, target)`). In real work we use it. Today we write our own to see how it works.

## Unplugged fallback

- Play the string game in pairs: one person hides the numbers, the other finds a sack. Record looks for linear (mixed pile) and binary (sorted line).
- Halve a pile of 1,000 paper slips (or a thick book): count the halvings until 1 is left (10).
- Write both functions on the board and "run" binary search by hand on the list `[3, 8, 15, 21, 30, 42, 57]` for target 42: middle place 3 (21) → go right, low = 4; middle place 5 (42) → found at place 5 in 2 steps.

## Check for understanding

| # | Question | Answer |
|---|---|---|
| 1 | Linear search on 1,000,000 items: how many steps at most? | 1,000,000. O(n). |
| 2 | Binary search on 1,000,000 items: about how many steps? | About 20. O(log n). |
| 3 | What must be true before you use binary search? | The list must be **sorted**. |
| 4 | The list doubles from 1 million to 2 million. How many more steps for binary search? | Just 1 more (about 21). |
| 5 | In `middle = (low + high) // 2`, why `//` and not `/`? | We need a whole-number place; `/` would give a decimal like 3.5. |
| 6 | Binary search on `[3, 8, 15, 21, 30, 42, 57]` for 42. Which numbers does it look at? | 21, then 42. Found in 2 steps. |

## Practice / homework

1. Play guess-my-number with family: 1-100. Prove that 7 guesses are always enough (100 → 50 → 25 → 13 → 7 → 4 → 2 → 1).
2. On paper: run binary search on `[5, 10, 15, 20, 25, 30, 35, 40]` for target 35. Write low, high and middle at each step. (Answer: low 0, high 7, middle 3 (20) → low 4; middle 5 (30) → low 6; middle 6 (35) → found at place 6 in 3 steps.)

## Trainer tips

- The two most common bugs: `low = middle` instead of `low = middle + 1` (can loop forever), and searching an **unsorted** list (wrong answer, no error!). Show both on purpose if time allows.
- To stop a script that runs forever: the red **Stop** button in Thonny.
- Sorting first costs O(n log n). It is worth it when you search **many** times. For one single search, linear is fine. That is a real judgment (AV10).
