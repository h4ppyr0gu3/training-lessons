# Speed Lab Code

All the Python scripts for Topic 11. Each one runs with plain Python 3 (Thonny is fine). **No internet and no extra installs.**

**Trainer:** copy each script into its own file, with exactly the name shown, into a folder called `speed-lab`. Put the folder on the USB stick and on every laptop. Run `make_records.py` first: the other scripts that read `coop_records.csv` need it. Run `index_demo.py` before `n_plus_one.py`.

The fixed `random.seed(...)` in each script means every laptop makes the same data and gets the same answers. Only the **times** change from laptop to laptop. The times shown in the lesson plans are from **our test laptop**; yours will differ, but the pattern (×2, ×4) will not.

**Two ways to run a script:** press the green ▶ in Thonny, or run it from the terminal (Programming session 6). In the terminal, go into the folder first, then run it (Linux: `python3` instead of `python`):

```
cd Documents
cd speed-lab
python find_duplicates_slow.py
```

Press ↑ to run the same command again, and Ctrl+C to stop a run that takes too long. The scripts read and write files (`coop_records.csv`, `coop_big.db`) in the folder you run them from, so always run them **inside** `speed-lab`.

(The fixed capstone script, `find_duplicates_fast.py`, is not on this sheet. Learners write it themselves in session 9. It is in the session 9 answer key.)

| Script | Session | What it shows |
|---|---|---|
| `count_steps.py` | 1 | Steps for O(1), O(n), O(n²) |
| `nested_and_hidden.py` | 3 | Loop in a loop vs hidden loop vs set |
| `hidden_index.py` | 3 | `list.index()` in a loop vs a dictionary |
| `search_race.py` | 4 | Linear vs binary search at 1,000 / 100,000 / 1,000,000 |
| `sort_race.py` | 5 | Bubble sort vs `sorted()` |
| `make_records.py` | 6 | Makes the 50,000 co-op records |
| `dict_demo.py` | 6 | Group members by phone with a dictionary |
| `timeit_demo.py` | 6 | `timeit`: list vs set |
| `index_demo.py` | 7 | SQLite index, `EXPLAIN QUERY PLAN`, before and after |
| `n_plus_one.py` | 7 | Query inside a loop vs one `GROUP BY` |
| `recursion_basics.py` | 8 | Recursion with a stopping rule; Fibonacci with a loop |
| `fib.py` | 8 | Naive Fibonacci vs `lru_cache` |
| `measure_parts.py` | 9 | Time each part; find the slow one |
| `find_duplicates_slow.py` | 9 | The capstone's slow script |

## count_steps.py

```python
# count_steps.py
# Count the steps three different jobs take as the list grows.

def total_sacks(sacks):
    steps = 0
    total = 0
    for s in sacks:          # look at every sack once
        total = total + s
        steps = steps + 1
    return steps

def compare_every_pair(sacks):
    steps = 0
    for a in sacks:          # every sack...
        for b in sacks:      # ...against every sack
            steps = steps + 1
    return steps

def top_sack(sacks):
    steps = 1                # just take sacks[0]
    return steps

for n in [10, 20, 40, 80]:
    sacks = list(range(n))
    print("n =", n,
          "| top sack:", top_sack(sacks),
          "| total:", total_sacks(sacks),
          "| every pair:", compare_every_pair(sacks))
```

## nested_and_hidden.py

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

## hidden_index.py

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

## search_race.py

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

## sort_race.py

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

## make_records.py

```python
# make_records.py
# Makes 50,000 fake co-op member records and saves them to coop_records.csv.
# The seed is fixed, so every laptop makes exactly the same file.
import csv
import random

random.seed(2026)

HOW_MANY = 50_000
DOUBLE_SIGNUPS = 400   # people who signed up twice by mistake

first_names = ["Amina", "Joseph", "Grace", "Peter", "Fatuma", "John", "Mary",
               "Daniel", "Esther", "Moses", "Ruth", "Samuel", "Agnes", "David",
               "Halima", "Isaac", "Joyce", "Musa", "Rose", "Thomas"]
last_names = ["Okello", "Tembo", "Banda", "Mwangi", "Phiri", "Odhiambo",
              "Mensah", "Nkosi", "Juma", "Achieng", "Moyo", "Kamau", "Bello",
              "Otieno", "Zulu", "Wanjiru", "Mutua", "Sesay", "Kariuki", "Ali"]
villages = ["Riverside", "Hillside", "Valley", "Lakeside", "Market Town",
            "Upper Farm", "Lower Farm", "Borehole Corner"]

records = []
used_phones = set()
for i in range(1, HOW_MANY - DOUBLE_SIGNUPS + 1):
    phone = "07" + str(random.randint(10_000_000, 99_999_999))
    while phone in used_phones:          # every real person has their own phone
        phone = "07" + str(random.randint(10_000_000, 99_999_999))
    used_phones.add(phone)
    records.append({
        "member_no": "M" + str(i).zfill(5),
        "full_name": random.choice(first_names) + " " + random.choice(last_names),
        "village": random.choice(villages),
        "phone": phone,
        "joined": "20" + str(random.randint(18, 26)) + "-"
                  + str(random.randint(1, 12)).zfill(2) + "-"
                  + str(random.randint(1, 28)).zfill(2),
    })

# Some people signed up a second time: same name, village and phone,
# but a new member number.
for person in random.sample(records, DOUBLE_SIGNUPS):
    copy = dict(person)
    copy["member_no"] = "M" + str(len(records) + 1).zfill(5)
    records.append(copy)

random.shuffle(records)   # mix them so the copies are not all at the end

with open("coop_records.csv", "w", newline="") as f:
    writer = csv.DictWriter(f, fieldnames=["member_no", "full_name",
                                           "village", "phone", "joined"])
    writer.writeheader()
    writer.writerows(records)

print("Saved", len(records), "records to coop_records.csv")
```

## dict_demo.py

```python
# dict_demo.py
# Group members by phone with a dictionary: which member numbers share a phone?
import csv

with open("coop_records.csv", newline="") as f:
    records = list(csv.DictReader(f))

by_phone = {}                                   # phone -> list of member numbers
for record in records:
    phone = record["phone"]
    if phone not in by_phone:                   # 'in' on a dict: one look
        by_phone[phone] = []
    by_phone[phone].append(record["member_no"])

shared = 0
for phone in by_phone:
    members = by_phone[phone]
    if len(members) > 1:
        shared = shared + 1
        if shared <= 3:                         # show only the first 3
            print(phone, members)
print("Phones used by more than one member number:", shared)
```

## timeit_demo.py

```python
# timeit_demo.py
# timeit runs a small piece of code many times and gives the total time.
import timeit

setup = """
phones_list = [str(700000000 + i) for i in range(100_000)]
phones_set = set(phones_list)
missing = "999999999"
"""

list_time = timeit.timeit("missing in phones_list", setup=setup, number=100)
set_time = timeit.timeit("missing in phones_set", setup=setup, number=100)

print("100 looks in a list of 100,000:", round(list_time * 1000, 3), "ms")
print("100 looks in a set  of 100,000:", round(set_time * 1000, 3), "ms")
print("The set was about", round(list_time / set_time), "times faster")
```

## index_demo.py

```python
# index_demo.py
# A big contributions table: how fast is one member's total,
# before and after we add an index?
import random
import sqlite3
import time

random.seed(11)

db = sqlite3.connect("coop_big.db")
db.execute("DROP TABLE IF EXISTS contributions")
db.execute("""
CREATE TABLE contributions (
  contribution_id INTEGER PRIMARY KEY,
  member_no TEXT NOT NULL,
  paid_on   TEXT,
  amount    INTEGER CHECK (amount > 0),
  method    TEXT CHECK (method IN ('cash', 'mobile money'))
)""")

rows = []
for i in range(500_000):
    rows.append((
        "M" + str(random.randint(1, 50_000)).zfill(5),
        "2026-" + str(random.randint(1, 12)).zfill(2) + "-"
                + str(random.randint(1, 28)).zfill(2),
        random.choice([100, 200, 300, 500, 1000]),
        random.choice(["cash", "mobile money"]),
    ))
db.executemany("INSERT INTO contributions (member_no, paid_on, amount, method)"
               " VALUES (?, ?, ?, ?)", rows)
db.commit()
print("Rows in contributions:", len(rows))

QUERY = "SELECT SUM(amount) FROM contributions WHERE member_no = ?"
ASK_FOR = ["M" + str(random.randint(1, 50_000)).zfill(5) for _ in range(100)]

def show_plan():
    for line in db.execute("EXPLAIN QUERY PLAN " + QUERY, ("M00001",)):
        print("   plan:", line[-1])

def time_100_lookups():
    start = time.perf_counter()
    for member in ASK_FOR:
        db.execute(QUERY, (member,)).fetchone()
    return time.perf_counter() - start

print("BEFORE the index")
show_plan()
before = time_100_lookups()
print("   100 member totals took", round(before, 3), "s")

db.execute("CREATE INDEX idx_contrib_member ON contributions(member_no)")

print("AFTER the index")
show_plan()
after = time_100_lookups()
print("   100 member totals took", round(after, 4), "s")
db.close()
```

## n_plus_one.py

```python
# n_plus_one.py
# Total paid by every member: one query per member (N+1) vs one GROUP BY query.
# Run index_demo.py first: it makes coop_big.db and adds the index.
import sqlite3
import time

db = sqlite3.connect("coop_big.db")

# The "N+1" way: 1 query to get the members, then 1 more query PER member.
start = time.perf_counter()
members = [row[0] for row in
           db.execute("SELECT DISTINCT member_no FROM contributions")]
totals_slow = {}
for member in members:                          # a query inside a loop!
    row = db.execute("SELECT SUM(amount) FROM contributions WHERE member_no = ?",
                     (member,)).fetchone()
    totals_slow[member] = row[0]
slow = time.perf_counter() - start
print("N+1 way:", len(members) + 1, "queries,", round(slow, 3), "s")

# The one-trip way: ask the database to do all the totals at once.
start = time.perf_counter()
totals_fast = {}
for member, total in db.execute(
        "SELECT member_no, SUM(amount) FROM contributions GROUP BY member_no"):
    totals_fast[member] = total
fast = time.perf_counter() - start
print("GROUP BY way: 1 query,", round(fast, 3), "s")

assert totals_slow == totals_fast               # same answers

# SQLite lives inside our program, so each trip is short. A big database
# (like PostgreSQL) is often on another computer: every trip then crosses
# the network. If each trip costs just 2 ms (0.002 s) more:
print("Over a network, N+1 would add about",
      round((len(members) + 1) * 0.002), "s; GROUP BY adds 0.002 s")
db.close()
```

## recursion_basics.py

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

## fib.py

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

## measure_parts.py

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

## find_duplicates_slow.py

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

## If something goes wrong

| Message | Meaning | Fix |
|---|---|---|
| `FileNotFoundError: ... 'coop_records.csv'` | The records file isn't there, or (in the terminal) you are in the wrong folder | Run `make_records.py` first, in the same `speed-lab` folder. In the terminal, check the prompt or type `pwd`, then `cd` into `speed-lab` |
| `sqlite3.OperationalError: no such table: contributions` | `coop_big.db` wasn't made | Run `index_demo.py` first |
| `sqlite3.OperationalError: database is locked` | DB Browser has the database open with unsaved changes | Click **Write Changes** or close DB Browser, then run again |
| `AssertionError` | Two methods gave different answers | Something was changed by mistake: correct first! Compare with this sheet |
| The script runs and runs | Big O at work (or a loop that never ends) | Press the red **Stop** button in Thonny, or **Ctrl+C** in the terminal (`KeyboardInterrupt` just means "you stopped me"). Use a smaller `SIZE` |
