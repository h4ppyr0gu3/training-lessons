# Find the Slow Part: Practice Sheet

For each piece of code:

1. Say its **Big O** (O(1), O(log n), O(n), O(n log n), O(n²), O(2ⁿ)).
2. **Circle the slow part.** Look for: a loop inside a loop, a **hidden loop** (`in` on a list, `.index()`, `max()`, `sorted()` inside a loop), or a database query inside a loop.
3. Write a **faster version that gives the same answer**.

Answers are at the end. Cover them first. It's fine to get some wrong: every wrong guess teaches you something.

`n` means "how many": members, payments, sacks.

---

**Question 1.** Find two members with the same age.

```python
for a in members:
    for b in members:
        if a != b and a["age"] == b["age"]:
            print(a["member_no"], b["member_no"])
```

**Question 2.** Total kilograms harvested.

```python
total = 0
for sack in sacks:
    total = total + sack
print(total)
```

**Question 3.** Find payments made with a member number that doesn't exist. `member_list` is a list of 50,000 member numbers.

```python
bad = []
for p in payments:
    if p["member_no"] not in member_list:
        bad.append(p)
```

**Question 4.** Add up the money from today's sales. `crops` and `prices` are two lists in the same order.

```python
total = 0
for sale in sales:
    place = crops.index(sale)
    total = total + prices[place]
```

**Question 5.** Make a list of items without repeats, keeping the first-seen order.

```python
unique = []
for x in items:
    if x not in unique:
        unique.append(x)
```

**Question 6.** Count members per village.

```python
count = {}
for v in villages:
    count[v] = count.get(v, 0) + 1
```

**Question 7.** Keep a sorted list of weights as sacks arrive.

```python
weights = []
for w in new_sacks:
    weights.append(w)
    weights = sorted(weights)
print(weights)
```

**Question 8.** Show every member's total. `db` is a database connection.

```python
for m in db.execute("SELECT member_no FROM members").fetchall():
    row = db.execute("SELECT SUM(amount) FROM contributions WHERE member_no = ?",
                     (m[0],)).fetchone()
    print(m[0], row[0])
```

**Question 9.** A program has four parts. You measured them:

```
1 read the CSV file : 0.20 s
2 check phone format: 0.03 s
3 match payments    : 48.10 s
4 write the report  : 0.40 s
```

Which part do you fix first? Your friend wants to make part 4 faster "because writing files is slow". What do you say?

**Question 10.** Find the days with the best price.

```python
best_days = []
for i in range(len(prices)):
    if prices[i] == max(prices):
        best_days.append(i)
```

---

## Answers

**1. O(n²).** A loop inside a loop over the same list. Faster: a dictionary from age to the members with that age, one loop, O(n):

```python
by_age = {}
for m in members:
    if m["age"] not in by_age:
        by_age[m["age"]] = []
    by_age[m["age"]].append(m["member_no"])
for age in by_age:
    if len(by_age[age]) > 1:
        print(age, by_age[age])
```

(Bonus: the slow version prints each pair twice, A-B and B-A. The dictionary version lists each group once. Clearer **and** faster.)

**2. O(n).** One loop, each sack once. **Already fine.** Not every loop is a problem. (Python also has `sum(sacks)`, which is still O(n) but shorter.)

**3. O(n × m), the n² shape.** The slow part is `not in member_list`: a hidden loop walking 50,000 members, for every payment. Fix: make a set **once**, before the loop.

```python
member_set = set(member_list)
bad = []
for p in payments:
    if p["member_no"] not in member_set:
        bad.append(p)
```

**4. O(n²) shape.** `crops.index(sale)` walks the list: a hidden loop inside the loop. Fix: build a dictionary **once**.

```python
price_of = {}
for i in range(len(crops)):
    price_of[crops[i]] = prices[i]
total = 0
for sale in sales:
    total = total + price_of[sale]
```

**5. O(n²).** `x not in unique` walks the list. Fix: keep a set for "seen?" and the list for the order.

```python
seen = set()
unique = []
for x in items:
    if x not in seen:
        seen.add(x)
        unique.append(x)
```

(Just `set(items)` would also remove repeats, but a set doesn't keep the order.)

**6. O(n).** One loop; `count.get` and `count[v] = ...` on a dictionary are one look each. **Already fast.** This is the good pattern.

**7. About O(n² log n): even worse than n².** `sorted()` is called inside the loop, sorting the whole list again for every new sack. Fix: add them all, then sort **once** after the loop (O(n log n)).

```python
weights = []
for w in new_sacks:
    weights.append(w)
weights = sorted(weights)
```

**8. The N+1 problem.** One query for the members, then one more query **per member**: a query inside a loop. Fix: one query.

```python
for member_no, total in db.execute(
        "SELECT member_no, SUM(amount) FROM contributions GROUP BY member_no"):
    print(member_no, total)
```

And if you do need single-member lookups often, add an index: `CREATE INDEX idx_contrib_member ON contributions(member_no);`.

(Small difference: the GROUP BY version only lists members who have at least one payment. To include members with 0, use a `LEFT JOIN` from `members`, as in the Databases topic.)

**9. Fix part 3.** It takes 48.1 of the 48.73 seconds. Even if part 4 became instant, the program would still take over 48 seconds. Say: "Let's measure, not guess. Part 3 is where the time goes. It's probably a loop inside a loop or a hidden loop: let's look there."

**10. O(n²) shape.** `max(prices)` walks the whole list, and it runs **inside** the loop, once for every day. Fix: work out the max **once**.

```python
top = max(prices)
best_days = []
for i in range(len(prices)):
    if prices[i] == top:
        best_days.append(i)
```

**Score yourself:** the important skill is spotting the slow part. If you found the hidden loop in questions 3, 4, 5, 7 and 10, you have it.
