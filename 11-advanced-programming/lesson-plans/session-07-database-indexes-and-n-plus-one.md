# Session 7: Database Indexes and the N+1 Trap

**Time:** 90 minutes · **Computer needed:** yes · **Internet:** not needed · **Videos:** 11.9 (and 11.5 for N+1) · **Handouts:** [Big O Cheat Sheet](../handouts/big-o-cheat-sheet.md), [Find the Slow Part](../handouts/find-the-slow-part-practice.md) (question 8)

## Objectives

By the end, learners can:

- Explain a **database index** like the index at the back of a book: jump straight to the right page instead of reading every page (AV8).
- Add an index in SQLite with `CREATE INDEX`, and see the change with `EXPLAIN QUERY PLAN`: `SCAN` before, `SEARCH ... USING INDEX` after (AV8).
- Time a query before and after the index (AV8, AV7).
- Spot a **query inside a loop** (N+1) and replace it with one `GROUP BY` query (AV3).

## Materials

- A thick book with an index at the back (a farming guide, a dictionary, a hymn book with a first-line index). Or an exercise book where you have written an index.
- Laptops with **DB Browser for SQLite**, `index_demo.py` and `n_plus_one.py`.
- Trainer: run `index_demo.py` once on every laptop **before** class (it builds `coop_big.db`, about 26 MB; takes 2-10 seconds).

## Timed plan

| Time | Activity |
|---|---|
| 0-15 min | The book and its index (video 11.9) |
| 15-40 min | `index_demo.py`: before and after |
| 40-60 min | The same in DB Browser with `EXPLAIN QUERY PLAN` |
| 60-75 min | N+1: `n_plus_one.py` |
| 75-85 min | Check for understanding, practice sheet question 8 |
| 85-90 min | Homework |

## Trainer script

**The book (hold it up):**

> "I want the page about **maize stalk borer** in this farming book. Way 1: start at page 1 and read every page until I find it. A 400-page book: up to 400 pages. That is a **scan**: O(n).
>
> Way 2: turn to the **index** at the back. It is sorted A to Z. I find 'Maize stalk borer ... page 212' in a few looks, because the index is sorted, like our binary search. Then I jump straight to page 212. That is a **search using the index**: about O(log n).
>
> A database **index** is exactly this. It is an extra, sorted list of one column, with a pointer to each row. `CREATE INDEX` makes it. After that, the database uses it by itself. We don't change our query at all."

**The price:**

> "The index is extra pages at the back of the book. It takes space. And every time we add a new row, the database must also update the index, a little extra work. So we index the columns we **search by often**, like `member_no`, not every column."

## Hands-on activity A: `index_demo.py` (25 min)

1. Open `speed-lab/index_demo.py`. Navigator reads it aloud. It:
   - makes a `contributions` table, the same shape as in the Databases topic,
   - fills it with **500,000** made-up payments from 50,000 members (seed fixed, so every laptop is the same),
   - asks "total paid by this member?" for 100 members, **before** and **after** an index on `member_no`.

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

2. New things: `db.executemany(...)` inserts many rows in one go. The `?` marks are filled in with values from the tuple; that is the safe way to put values into SQL from Python. `EXPLAIN QUERY PLAN` asks SQLite: "**How** would you answer this question?" without answering it. ⟳
3. Run. Output on our test laptop:

```
Rows in contributions: 500000
BEFORE the index
   plan: SCAN contributions
   100 member totals took 2.41 s
AFTER the index
   plan: SEARCH contributions USING INDEX idx_contrib_member (member_no=?)
   100 member totals took 0.0025 s
```

(Another run gave 2.05 s and 0.0028 s. Timings wobble; the story does not.)

4. Read it together:
   - `SCAN contributions`: read every one of the 500,000 rows, for **every** question. Like reading the book from page 1, 100 times.
   - `SEARCH ... USING INDEX`: jump straight to that member's rows.
   - **Hundreds of times faster** on our test laptop, and the query text did not change.
5. ⟳ Ask: "What did the index cost?" On our test laptop the database file grew from about 19 MB to about 26.6 MB: the index is about 7.5 MB of 'extra pages'.

## Hands-on activity B: see it in DB Browser (20 min)

1. Open **DB Browser for SQLite** → **Open Database** → `speed-lab/coop_big.db`.
2. Click **Execute SQL**. The index from activity A is already there. Remove it so we can see "before":

```sql
DROP INDEX idx_contrib_member;
```

Run (Ctrl+Return). Then:

```sql
EXPLAIN QUERY PLAN
SELECT SUM(amount) FROM contributions WHERE member_no = 'M00001';
```

The result shows `SCAN contributions`. ⟳

3. Run the real query (without `EXPLAIN QUERY PLAN`):

```sql
SELECT SUM(amount), COUNT(*) FROM contributions WHERE member_no = 'M00001';
```

Answer (same on every laptop): `6100` and `14`. Look at the message box under the results: DB Browser shows how many **ms** it took. Write it down.

4. Add the index:

```sql
CREATE INDEX idx_contrib_member ON contributions(member_no);
```

Click **Write Changes** (Ctrl+S) to save it. ⟳

5. Run the `EXPLAIN QUERY PLAN` line again: now `SEARCH contributions USING INDEX idx_contrib_member (member_no=?)`. Run the real query again: same answer, 6100 and 14, and the ms number is much smaller.
6. ⟳ **Does the index help every question?** Try:

```sql
EXPLAIN QUERY PLAN
SELECT COUNT(*) FROM contributions WHERE amount = 500;
```

Still `SCAN contributions`. "The index is sorted by member number, not by amount. A book index of **topics** does not help you find every page with a **picture**. An index helps only the column it was built on."

## Hands-on activity C: the N+1 trap (15 min)

Remember the clerk walking to the records office once per member (session 3).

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

Output on our test laptop:

```
N+1 way: 49998 queries, 1.337 s
GROUP BY way: 1 query, 0.7 s
Over a network, N+1 would add about 100 s; GROUP BY adds 0.002 s
```

Read it together, honestly:

- "Here, with SQLite and the index, the N+1 way is only about twice as slow. SQLite lives **inside** our program, so each 'walk' is very short."
- "But a big co-op union will use a database server like PostgreSQL on **another computer**. Then every query travels over the network. Even 2 ms per trip × 50,000 trips = 100 seconds of waiting. One `GROUP BY` query makes one trip."
- "And without the index, each of those 50,000 queries would be a full SCAN. 100 queries took about 2 seconds; 50,000 queries is 500 times more: about 1,000 seconds, **about 17 minutes**."
- The rule: **don't put a query inside a loop. Ask the database for everything in one query.**

## Unplugged fallback

- The book race: two learners find the same topic, one by reading pages, one with the index. Count pages turned.
- Make a "card index": 30 member slips in a random pile (the table). Write a sorted index slip: "M003 → slip 17, M004 → slip 2, ...". Race finding 5 members with and without the index.
- N+1: the clerk walking to the office, 10 walks vs 1.

## Check for understanding

| # | Question | Answer |
|---|---|---|
| 1 | What is a database index like? | The index at the back of a book: sorted, points straight to the right page/row. |
| 2 | `EXPLAIN QUERY PLAN` says `SCAN contributions`. What does it mean? | SQLite will read every row. |
| 3 | What does it say after `CREATE INDEX ... ON contributions(member_no)` for a `WHERE member_no = ...` query? | `SEARCH contributions USING INDEX idx_contrib_member (member_no=?)` |
| 4 | Did we change the SELECT query to use the index? | No. The database chooses to use it by itself. |
| 5 | Why not put an index on every column? | Each index takes space, and slows down every INSERT and UPDATE a little. |
| 6 | Code: `for m in members:` / `    db.execute("SELECT SUM(amount) ... WHERE member_no = ?", (m,))`. What is the problem and the fix? | N+1: one query per member. Fix: one query with `GROUP BY member_no`. |

## Practice / homework

"Find the Slow Part" sheet, question 8.

Extra: in DB Browser, on the small `coop.db` from the Databases topic, run `EXPLAIN QUERY PLAN SELECT * FROM members WHERE member_no = 'M003';`. It already says `SEARCH members USING INDEX sqlite_autoindex_members_1 (member_no=?)`. Why? (Answer: `member_no` is the PRIMARY KEY. SQLite builds an index for the primary key automatically, which is how it checks no two members share a number.)

## Trainer tips

- On a tiny table (8 members), an index makes no visible difference. That's fine and true: "With 8 pages, nobody needs an index." Use `coop_big.db` for the demo.
- If DB Browser shows "database is locked", close Thonny's run of the script first (or close and reopen DB Browser).
- `DROP INDEX` only removes the index, never the data. Still, remind learners of the Databases topic habit: work on a copy for experiments.
- In PostgreSQL the command is the same (`CREATE INDEX`) and the plan is seen with `EXPLAIN`. The output words are different (e.g. `Seq Scan`, `Index Scan`), but the idea is the same.
