# Session 5: The Sorting Race

**Time:** 90 minutes · **Computer needed:** second half · **Internet:** not needed · **Video:** 11.7 · **Handout:** [Big O Cheat Sheet](../handouts/big-o-cheat-sheet.md)

## Objectives

By the end, learners can:

- Sort 8 cards by hand with **bubble sort** and count the comparisons (AV5).
- Explain why bubble sort is O(n²) (AV5, AV2).
- Compare bubble sort with Python's `sorted()` (O(n log n)) on growing lists, and explain why we use built-ins (AV5, AV10).

## Materials

- Per group: 8 cards numbered 1-8 (playing cards A-8, or paper). Paper and pencil for tallies.
- For the trainer: 16 cards for the merge demo.
- Laptops with `sort_race.py`.

## Timed plan

| Time | Activity |
|---|---|
| 0-10 min | Why sort? (binary search needs it; price lists; ranking members) |
| 10-35 min | Bubble sort by hand with 8 cards |
| 35-45 min | Merge demo: the "good sorting" idea (n log n) |
| 45-75 min | Laptops: `sort_race.py` (video 11.7) |
| 75-85 min | Check for understanding |
| 85-90 min | Homework |

## Trainer script

**Why sort:**

> "Last session, binary search needed a sorted line. Sorting is everywhere: the price list from cheapest to dearest, members by member number, sacks by weight for the lorry. Today: a simple way to sort, a clever way, and a race."

**Bubble sort, the rules (write on the board):**

> 1. "Start at the left. Compare the two cards next to each other.
> 2. If the left one is bigger, swap them.
> 3. Move one place right and compare again. Go to the end. That is one **pass**.
> 4. After one pass, the biggest card has 'bubbled up' to the right end, like a bubble rising in water. It is in its place.
> 5. Do another pass, but stop before the cards already in place.
> 6. If a whole pass makes **no swap**, everything is sorted. Stop."

## Hands-on activity A: bubble sort by hand (25 min)

Groups of 3: **Sorter** (moves cards), **Counter** (one tally per comparison), **Checker** (watches the rules).

1. Lay the 8 cards in this order: **7 3 8 1 6 2 5 4**.
2. Do bubble sort. The Counter makes one tally mark for each comparison (even when there is no swap).
3. After each pass, the Checker writes the row of cards. The correct rows are:

| After pass | Cards | Comparisons so far |
|---|---|---|
| 1 | 3 7 1 6 2 5 4 **8** | 7 |
| 2 | 3 1 6 2 5 4 **7 8** | 13 |
| 3 | 1 3 2 5 4 **6 7 8** | 18 |
| 4 | 1 2 3 4 **5 6 7 8** | 22 |
| 5 | 1 2 3 4 5 6 7 8 (no swaps, stop) | 25 |

4. Total: **25 comparisons** (and 17 swaps).
5. Ask: "Worst case, when the cards are in reverse order 8 7 6 5 4 3 2 1? Count: 7 + 6 + 5 + 4 + 3 + 2 + 1 = **28**. That is about half of 8 × 8."
6. Ask: "16 cards in reverse order?" 15 + 14 + ... + 1 = **120**. "Double the cards, about **four times** the work (28 → 120). Bubble sort is O(n²)."

## Trainer script: good sorting (merge demo, 10 min)

Use 16 mixed cards in front of the group.

> "Here is the clever way, called **merge sort**. Split the 16 cards into two piles of 8. Split again: four piles of 4. Again: 8 piles of 2. Again: 16 single cards. A single card is already sorted!
>
> Now **merge**: take two single cards, put the smaller first: a sorted pair. Merge two pairs into a sorted 4: look at the front card of each pair, take the smaller, again and again, like two queues at the borehole joining into one. Then two 4s into an 8, then two 8s into 16.
>
> How many rounds of merging? 16 → 8 → 4 → 2 → 1: four rounds. That is log₂ 16 = 4, from our growth table! (In Basic Maths we wrote it as 16 → 8 → 4 → 2 → 1.) Each round touches all 16 cards once. So about 16 × 4 = 64 steps, instead of 120 for bubble sort. With a million cards: about 20 million steps instead of half a million million."

> "Python's `sorted()` uses a clever method like this (it's called Timsort: merging plus some tricks). People spent years making it fast and correct. We use it."

## Hands-on activity B: `sort_race.py` (laptops, 30 min)

1. Open `speed-lab/sort_race.py`.

```python
# sort_race.py
# Bubble sort (by hand, O(n squared)) against Python's sorted() (O(n log n)).
import random
import time

random.seed(7)

def bubble_sort(numbers):
    items = list(numbers)               # work on a copy
    n = len(items)
    for end in range(n - 1, 0, -1):
        swapped = False
        for i in range(end):
            if items[i] > items[i + 1]:
                items[i], items[i + 1] = items[i + 1], items[i]   # swap
                swapped = True
        if not swapped:                 # no swaps: already in order, stop
            break
    return items

for n in [1_000, 2_000, 4_000, 8_000]:
    weights = [random.randint(20, 120) for _ in range(n)]   # sack weights, kg

    start = time.perf_counter()
    a = bubble_sort(weights)
    bubble_time = time.perf_counter() - start

    start = time.perf_counter()
    b = sorted(weights)
    sorted_time = time.perf_counter() - start

    assert a == b                       # same answer, very different speed
    print("n =", n, "| bubble:", round(bubble_time, 3), "s",
          "| sorted():", round(sorted_time * 1000, 3), "ms")
```

2. Navigator reads `bubble_sort` aloud and finds the **two loops**, one inside the other. "That is the O(n²) shape."
3. Explain the swap line: `items[i], items[i + 1] = items[i + 1], items[i]` swaps two cards in one go.
4. **Predict** before running: if bubble sort takes about 0.03 s for 1,000, what for 2,000, 4,000, 8,000? (About 0.12, 0.5, 2 seconds: ×4 each time.) ⟳
5. Run. Output on our test laptop:

```
n = 1000 | bubble: 0.026 s | sorted(): 0.075 ms
n = 2000 | bubble: 0.11 s | sorted(): 0.156 ms
n = 4000 | bubble: 0.534 s | sorted(): 0.363 ms
n = 8000 | bubble: 2.003 s | sorted(): 0.691 ms
```

(ms = milliseconds, thousandths of a second. 0.691 ms = 0.000691 s.)

6. Read it together:
   - Bubble sort: about ×4 each time n doubles (0.026 → 0.11 → 0.534 → 2.003). O(n²), like our cards.
   - `sorted()`: about ×2 each time. O(n log n) grows only a little faster than n.
   - At 8,000 sacks, `sorted()` is nearly **3,000 times** faster. And `assert a == b` proved both gave the **same** answer.
7. ⟳ **Predict** bubble sort at 16,000 (×4 again). Only run it if your group's 8,000 took under 5 seconds. On our test laptop, over different runs, 8,000 took between 1.7 and 2.0 seconds and 16,000 took between 7.5 and 7.8 seconds. "Real timings wobble: the laptop speeds up and slows down, and other programs run too. The ×4 pattern is roughly right every time; that is what we trust."
8. ⟳ In the Shell, try sorting other things:

```python
sorted([450, 120, 800, 300])                # [120, 300, 450, 800]
sorted([450, 120, 800, 300], reverse=True)  # [800, 450, 300, 120]
sorted(["Okello", "Banda", "Tembo"])        # ['Banda', 'Okello', 'Tembo']
```

## Unplugged fallback

- Activity A with cards. Then bubble sort 16 cards in reverse order with two groups racing: one group does bubble sort, the other group does the merge method. Count comparisons. The merge group should finish with far fewer (about 64 or fewer vs 120).
- Write the race table above on the board and read it together.

## Check for understanding

| # | Question | Answer |
|---|---|---|
| 1 | Why is it called bubble sort? | The biggest card "bubbles up" to the end on each pass. |
| 2 | Bubble sort on 8 cards in reverse order: how many comparisons? | 28 (7 + 6 + 5 + 4 + 3 + 2 + 1). |
| 3 | Big O of bubble sort? Of `sorted()`? | O(n²). O(n log n). |
| 4 | Bubble sort took 2 seconds for 8,000. About how long for 16,000? | About 8 seconds (×4). Our test laptop took 7.5 to 7.8 s. Real runs wobble a bit, but the ×4 shape holds. |
| 5 | Why do programmers use `sorted()` instead of writing their own sort? | It's much faster (n log n), already tested and correct, and one short line is clearer. |
| 6 | When is it fine to sort by hand-written code? | For learning, or for a tiny list where speed doesn't matter. |

## Practice / homework

Sort these 6 market prices with bubble sort on paper, writing the row after each pass: **50 20 40 10 60 30**. Count comparisons.

Answer: pass 1 → 20 40 10 50 30 **60** (5 comparisons); pass 2 → 20 10 40 30 **50 60** (4); pass 3 → 10 20 30 **40 50 60** (3); pass 4 → no swaps, stop (2). Total **14 comparisons**.

## Trainer tips

- Bubble sort is not "wrong". It is a good teaching tool and fine for 10 items. It's just a bad road for 100,000.
- The key message for real work: **use the built-in** (`sorted()`, `list.sort()`, `ORDER BY` in SQL). This is "clear, then fast" in one line.
- If learners ask why n log n is "a bit more than n": point to the growth table. For n = 32, log₂ n = 5, so n log n = 160, while n² = 1,024.
