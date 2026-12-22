# Session 8: Recursion and the Exponential Trap

**Time:** 90 minutes · **Computer needed:** second half · **Internet:** not needed · **Video:** 11.10 · **Handout:** [Big O Cheat Sheet](../handouts/big-o-cheat-sheet.md)

## Objectives

By the end, learners can:

- Recognise **recursion**: a function that calls itself with a smaller job, and needs a **stopping rule** (AV9).
- Draw the call tree of naive Fibonacci for `fib(5)` and see the same work done again and again (AV9).
- Say why naive Fibonacci is about O(2ⁿ): each step up roughly doubles the calls (AV9, AV2).
- Fix it with **memoisation** (remembering answers) using `functools.lru_cache` (AV9).
- Choose the clearest correct version: sometimes a plain loop (AV10).

## Materials

- A big sheet of paper or the board for the call tree; sticky notes or small paper squares.
- A line of 5 chairs for the queue game.
- Laptops with `recursion_basics.py` and `fib.py`.

## Timed plan

| Time | Activity |
|---|---|
| 0-15 min | The queue game: recursion without a computer |
| 15-25 min | `recursion_basics.py` |
| 25-45 min | Fibonacci and the call tree on paper (video 11.10) |
| 45-70 min | `fib.py`: watch the calls explode, then the memo |
| 70-85 min | Check for understanding |
| 85-90 min | Homework |

## Trainer script

**The queue game (act it out with 5 learners in a line):**

> "You are at the back of a queue at the borehole. You want to know how many people are in front of you, but you can only see the person just in front. So you ask: 'How many people are in front of **you**?' She doesn't know either, so she asks the person in front of her. And so on.
>
> The person at the front sees nobody: she says '**zero**'. That is the **stopping rule**. Then each person answers back: 'zero plus one', 'one plus one'... and the answer comes back down the queue to you: 4.
>
> Each person does the **same small job**: ask the one in front, add one. A function that calls itself with a smaller job like this is called **recursion**. Without the stopping rule, the asking would go on forever."

Do it: the back learner asks, each passes the question forward, the front one says "zero", and the numbers come back.

## Hands-on activity A: `recursion_basics.py` (10 min)

```python
# recursion_basics.py
# A function that calls itself, with a smaller job each time.

def count_down(n):
    if n == 0:              # the stopping rule (base case)
        print("Go to market!")
        return
    print(n)
    count_down(n - 1)       # the same job, one smaller

def people_in_front(queue):
    if len(queue) == 0:     # nobody in front of me
        return 0
    return 1 + people_in_front(queue[1:])   # 1 + "ask the next person"

def fib_loop(n):            # Fibonacci with a plain loop: O(n), no tree
    a, b = 0, 1
    for step in range(n):
        a, b = b, a + b     # swap trick from session 5: both change at once
    return a

count_down(3)
print(people_in_front(["Amina", "Joseph", "Grace", "Peter"]))
for i in range(10):
    print(fib_loop(i), end=" ")
print()
print(fib_loop(100))
```

Output:

```
3
2
1
Go to market!
4
0 1 1 2 3 5 8 13 21 34 
354224848179261915075
```

Point out:

- `count_down` calls `count_down` with `n - 1`. The `if n == 0` part is the stopping rule.
- `people_in_front` is our queue game. `queue[1:]` means "the queue without the first person".
- `fib_loop` gives the **Fibonacci numbers**: each number is the sum of the two before it (0, 1, 1, 2, 3, 5, 8...). It uses a plain loop. We come back to it at the end.

⟳ **Break it on purpose:** delete the two lines `if n == 0:` ... `return` in `count_down` and run. Python stops with `RecursionError: maximum recursion depth exceeded`. "Python stops after about 1,000 calls inside calls, to protect the computer. Always have a stopping rule." Put the lines back.

## Trainer script: the Fibonacci trap, on paper (20 min)

Write the naive recursive Fibonacci on the board:

```python
def fib(n):
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)
```

> "This is a very short and correct way to write Fibonacci: 'the answer is the sum of the two before'. It looks beautiful. Let us see what it does for `fib(5)`."

Draw the **call tree** together. Each call is one sticky note. `fib(5)` calls `fib(4)` and `fib(3)`. `fib(4)` calls `fib(3)` and `fib(2)`. And so on, down to `fib(1)` and `fib(0)`.

```
                      fib(5)
               /                 \
          fib(4)                  fib(3)
         /      \                /      \
     fib(3)     fib(2)        fib(2)    fib(1)
     /    \     /    \        /    \
  fib(2) fib(1) fib(1) fib(0) fib(1) fib(0)
  /    \
fib(1) fib(0)
```

Count the sticky notes: **15 calls** for `fib(5)`.

Colour the repeats:

| Call | How many times it was worked out |
|---|---|
| `fib(4)` | 1 |
| `fib(3)` | **2** |
| `fib(2)` | **3** |
| `fib(1)` | **5** |
| `fib(0)` | **3** |

> "`fib(3)` is worked out twice, `fib(2)` three times. The same sums again and again, like a clerk who adds up the same receipts every time somebody asks, because he never writes the answer down. Each step up in n almost doubles the tree. That is the exponential growth from the bean board in Basic Maths, the rocket in our growth race: about O(2ⁿ)."

**Memoisation:**

> "The fix: **write the answer down**. The first time we work out `fib(3)`, we write it in a notebook. Next time someone asks for `fib(3)`, we read the notebook: one look. This notebook is called a **memo**, and the trick is called **memoisation**. In Python, one line does it: `@lru_cache` above the function. It keeps the notebook for us, as a dictionary inside: one look, like in session 6."

Cross out every repeated sticky note on the tree. What is left is one straight line: `fib(5)`, `fib(4)`, `fib(3)`, `fib(2)`, `fib(1)`, `fib(0)`. That is O(n).

## Hands-on activity B: `fib.py` (25 min)

```python
# fib.py
# Naive Fibonacci: the same small sums are worked out again and again.
import time
from functools import lru_cache

calls = 0

def fib(n):
    global calls
    calls = calls + 1
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)

@lru_cache(maxsize=None)        # remember every answer we have worked out
def fib_memo(n):
    if n < 2:
        return n
    return fib_memo(n - 1) + fib_memo(n - 2)

for n in [10, 20, 25, 30, 32]:
    calls = 0
    start = time.perf_counter()
    answer = fib(n)
    seconds = time.perf_counter() - start
    print("fib(" + str(n) + ") =", answer, "|", calls, "calls |",
          round(seconds, 3), "s")

start = time.perf_counter()
answer = fib_memo(30)
seconds = time.perf_counter() - start
print("fib_memo(30) =", answer, "|", round(seconds * 1000, 3), "ms")
print("fib_memo(100) =", fib_memo(100))
print(fib_memo.cache_info())
```

1. New Python: `global calls` lets the function change the `calls` counter that lives outside it. `@lru_cache(maxsize=None)` is a **decorator**: a line above a function that gives it an extra power, here a notebook with no size limit. ⟳
2. **Predict** the calls for `fib(10)` (hint: it's 177) and then for `fib(20)`.
3. Run. Output on our test laptop:

```
fib(10) = 55 | 177 calls | 0.0 s
fib(20) = 6765 | 21891 calls | 0.002 s
fib(25) = 75025 | 242785 calls | 0.019 s
fib(30) = 832040 | 2692537 calls | 0.18 s
fib(32) = 2178309 | 7049155 calls | 0.386 s
fib_memo(30) = 832040 | 0.022 ms
fib_memo(100) = 354224848179261915075
CacheInfo(hits=99, misses=101, maxsize=None, currsize=101)
```

4. Read it together:
   - `fib(30)` makes **2.7 million** calls to get one number. `fib(32)` makes 7 million: just 2 more in n, about 2.6 times the calls. Every +1 in n multiplies the work by about 1.6.
   - `fib_memo(30)`: the same answer in a tiny fraction of a millisecond.
   - `fib_memo(100)` answers at once. Naive `fib(100)` would need more calls than any computer could make in our lifetime.
   - `CacheInfo`: `misses=101` means 101 answers were worked out (fib(0) to fib(100)); `hits=99` means 99 times the notebook was used instead.
5. ⟳ Change `[10, 20, 25, 30, 32]` to add `35`. **Predict** first (about 4 times `fib(32)`: 35 is 3 more, and 1.6 × 1.6 × 1.6 ≈ 4). Only run it if `fib(32)` took under 2 seconds on your laptop.

**Which version should we use? (AV10)**

> "Three correct ways: naive recursion (short but exponential), memoised recursion (fast, one extra line), and `fib_loop` (fast, no tree, no notebook, and it can't hit the RecursionError limit). For Fibonacci, the plain loop is the clearest fast answer. Memoisation is the tool to remember for problems where the loop is hard to see, for example 'how many ways can I pack these sacks onto the lorry?'."

## Unplugged fallback

- The queue game and the `fib(5)` call tree with sticky notes.
- Draw `fib(6)`'s tree in groups (it has **25** calls). Compare with `fib(5)` (15). Then draw the memo version: only 7 numbers are worked out, in a straight line (`fib(6)` down to `fib(0)`); every other branch is just one quick look in the notebook.

## Check for understanding

| # | Question | Answer |
|---|---|---|
| 1 | What is recursion? | A function that calls itself with a smaller job. |
| 2 | What happens without a stopping rule? | It never stops; Python ends it with `RecursionError`. |
| 3 | How many calls does naive `fib(5)` make? | 15 |
| 4 | Why is naive Fibonacci slow? | It works out the same small answers again and again; the calls grow exponentially (about O(2ⁿ)). |
| 5 | What is memoisation? | Remembering (writing down) answers already worked out, so each is computed only once. |
| 6 | Which Python line adds memoisation? | `@lru_cache(maxsize=None)` above the function (after `from functools import lru_cache`). |
| 7 | What does the memo cost? | Memory: it keeps every answer. (Time vs memory again.) |

## Practice / homework

1. Draw the call tree for naive `fib(4)` and count the calls. (Answer: 9 calls.)
2. Write the first 15 Fibonacci numbers by hand, each the sum of the two before. (0 1 1 2 3 5 8 13 21 34 55 89 144 233 377.)

## Trainer tips

- Recursion confuses many people at first. Don't worry if not everyone can write it. The outcome is to **recognise** it and the exponential trap, and to know the fix.
- The queue game is the best explanation. Return to it whenever someone is lost.
- `lru_cache` works only when the same input always gives the same answer, and when inputs can go in a set (numbers, text). It's not for functions that read the clock or ask the user.
- For the record: the exact growth of naive Fibonacci is about 1.6ⁿ, not 2ⁿ. We still call it exponential, and "about O(2ⁿ)" is fine at this level: it's the same mountain shape.
