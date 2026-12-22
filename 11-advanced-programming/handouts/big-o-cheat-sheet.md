# Big O Cheat Sheet

**Big O = how the work grows when the data grows.** Not seconds. The **shape**.

**n** = how many: members, sacks, records, payments.

**The main question:** *If the data doubles, what happens to the work?*

## 1. The six shapes

| Big O | Name | Farm picture | Data doubles → work... | Code pattern |
|---|---|---|---|---|
| **O(1)** | constant | **Take the top sack.** Opening the gate takes the same time however many goats are inside | stays the same | `sacks[0]`, `price_of["maize"]`, `x in my_set` |
| **O(log n)** | logarithmic | **Halving search.** A sorted line of sacks: look at the middle, throw away half, again | goes up by **one step** | binary search: `middle = (low + high) // 2` in a `while` loop |
| **O(n)** | linear | **Check every sack once.** Counting goats through the gate | **doubles** | one `for` loop over the list; `x in my_list`; `my_list.index(x)`; `max(my_list)`; `sum(my_list)` |
| **O(n log n)** | "n log n" | **Good sorting.** Split the baskets in halves, sort, merge two queues into one | a bit more than doubles | `sorted(my_list)`, `my_list.sort()` |
| **O(n²)** | quadratic | **Compare every member with every other.** Every member shakes every hand at the meeting | **four times** | a loop inside a loop over the same list; **a hidden loop inside a loop** |
| **O(2ⁿ)** | exponential | **Try every combination.** Which goats to take to market: each goat yes/no | each **one** extra item **doubles** it | naive recursion that calls itself twice: `fib(n - 1) + fib(n - 2)` |

Order, best to worst: **O(1) → O(log n) → O(n) → O(n log n) → O(n²) → O(2ⁿ)**

These are the runners from the **Growth Table** in Basic Maths: O(log n) is the **tortoise**, O(n) is **walking**, O(n²) is **running**, O(2ⁿ) is the **rocket**. O(1) stands still. O(n log n) walks a little faster than walking.

## 2. The growth race (pretend: 1 million steps per second)

| n | O(log n) | O(n) | O(n log n) | O(n²) | O(2ⁿ) |
|---|---|---|---|---|---|
| 10 | 3 | 10 | 33 | 100 | 1,024 |
| 1,000 | 10 | 1,000 | 10,000 | 1,000,000 = **1 second** | never finishes |
| 1,000,000 | 20 | 1 second | 20 seconds | **11½ days** | impossible |

With 10 records, every method feels instant. Bad methods show up when the data grows.

## 3. Hidden loops: these words walk the whole list

When `my_list` is a **list**, each of these is a loop you can't see:

- `x in my_list` and `x not in my_list`
- `my_list.index(x)`
- `my_list.count(x)`
- `max(my_list)`, `min(my_list)`, `sum(my_list)`
- `sorted(my_list)` (even more: O(n log n))
- `my_list.remove(x)`

One of these on its own is fine. **Inside another loop** over big data, it makes O(n²).

**A database query inside a loop** is the same trap: N trips to the database (the **N+1 problem**). Ask for everything in one query (`GROUP BY`, `JOIN`).

## 4. Fixes that work

| Slow pattern | Fix | New Big O |
|---|---|---|
| `if x in my_list:` inside a loop | Make a set **once** before the loop: `my_set = set(my_list)`, then `if x in my_set:` | O(n) |
| `my_list.index(name)` inside a loop to find a matching value | Build a dictionary **once**: `price_of[name]` | O(n) |
| Compare every item with every other to find repeats | One loop with a `seen = set()` | O(n) |
| `max(...)` or `sorted(...)` inside a loop | Work it out **once**, before or after the loop | O(n) or O(n log n) |
| Searching a sorted list many times | Binary search (`import bisect`) | O(log n) per search |
| Your own bubble sort | `sorted()` | O(n log n) |
| A query inside a loop (N+1) | One query with `GROUP BY` or `JOIN` | 1 trip |
| `WHERE member_no = ...` is slow on a big table | `CREATE INDEX idx_name ON table(column);` | SEARCH instead of SCAN |
| A recursive function works out the same answers again and again | `from functools import lru_cache` and `@lru_cache(maxsize=None)` above it, or a plain loop | O(n) instead of O(2ⁿ) |

**The price:** sets, dictionaries, indexes and memos use **more memory** (or disk). We trade memory for time.

## 5. Sets and dictionaries: quick reminder

```python
seen = set()             # empty set   (NOT {} - that is an empty dictionary)
seen.add("0712345678")   # add
"0712345678" in seen     # True: one look

price_of = {}                    # empty dictionary
price_of["maize"] = 450          # label -> value
price_of["maize"]                # 450
price_of.get("salt", 0)          # 0 if "salt" is missing
"maize" in price_of              # True: looks at the labels
```

## 6. Measuring

```python
import time
start = time.perf_counter()
# ... the code you want to time ...
seconds = time.perf_counter() - start
print("Time:", round(seconds, 3), "seconds")
```

```python
import timeit
t = timeit.timeit("x in data", setup="data = set(range(100000)); x = -1", number=1000)
print(round(t * 1000, 3), "ms for 1000 runs")   # ms = thousandths of a second
```

- Time it with **small data first** (5,000), then double (10,000, 20,000). Watch the pattern: ×2 is O(n), ×4 is O(n²).
- Timings wobble. Run 3 times; trust the smallest. Under 0.001 s is mostly noise.
- In SQLite: `EXPLAIN QUERY PLAN SELECT ...;` shows `SCAN` (reads every row) or `SEARCH ... USING INDEX` (jumps straight there).

## 7. The three rules

1. **Correct.** A fast wrong answer is worthless. Check the fast version gives the **same answer** as the simple one.
2. **Clear.** Write it so others can read it.
3. **Fast.** Only if it's too slow for the real job. **Measure first**, then fix only the slow part.

"Fast enough" is a real answer: 300 members and 0.01 seconds? Leave it alone.
