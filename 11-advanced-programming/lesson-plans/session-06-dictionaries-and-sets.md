# Session 6: Dictionaries and Sets

**Time:** 90 minutes · **Computer needed:** yes · **Internet:** not needed · **Video:** 11.8 · **Handouts:** [Big O Cheat Sheet](../handouts/big-o-cheat-sheet.md), [Find the Slow Part](../handouts/find-the-slow-part-practice.md) (questions 5-7)

## Objectives

By the end, learners can:

- Explain a **hash table** as labelled bins: you go straight to the right bin instead of searching every sack (AV6).
- Use a **set** to answer "have I seen this before?" in one look, and a **dictionary** to look up a value by its label (AV6).
- Say the trade: sets and dictionaries use **more memory** to save **time** (AV6, AV10).
- Time small pieces of code with `timeit` (AV7).
- Generate the 50,000 co-op records with `make_records.py` (needed for sessions 6 and 9).

## Materials

- 100 paper slips with 10-digit phone numbers (made-up, e.g. 0712 345 678).
- 10 cups or boxes labelled 0 to 9 (the "bins").
- Laptops with `make_records.py`, `dict_demo.py`, `timeit_demo.py`.

## Timed plan

| Time | Activity |
|---|---|
| 0-10 min | Review: hidden loops; "`in` on a list is a walk" |
| 10-30 min | Unplugged: the labelled bins (hashing) (video 11.8) |
| 30-40 min | Sets and dictionaries in the Thonny Shell |
| 40-50 min | Make the 50,000 records |
| 50-70 min | `dict_demo.py` and `timeit_demo.py` |
| 70-85 min | Check for understanding, practice sheet questions 5-7 |
| 85-90 min | Homework |

## Trainer script

**The bins (hashing), act it out:**

> "The co-op store has 100 phone slips in one big pile. 'Is 0712 345 678 here?' You must walk the pile: up to 100 looks. That's a list.
>
> Now a better store. We have 10 bins, labelled 0 to 9. **Rule: put each slip in the bin that matches the last digit of its phone number.** 0712 345 678 ends in 8: bin 8. Remember Basic Maths? The last digit is the **remainder** when you divide by 10: 712345678 mod 10 = 8.
>
> Now: 'Is 0712 345 678 here?' I don't walk the pile. I work out the bin, 8, go straight there, and look only in bin 8: about 10 slips instead of 100. With more bins, each bin has only one or two slips. Then the answer is **one look**, however many slips the store has."

Do it: learners sort the 100 slips into the 10 cups by last digit. Then race: one learner searches the unsorted pile for a number, another uses the bins.

> "Python does this for us with a smart rule called a **hash**. It turns any value into a bin number. A **set** is a store of bins holding values. A **dictionary** is a store of bins where each label has something attached, like a member number with a name attached. Looking in a set or dictionary is about **O(1)**: one look, even with a million items."

**The price: memory.**

> "The bins take space. A store with bins is bigger than one pile. A set or dictionary uses more of the computer's memory than a list. On our test laptop, the box for 100,000 phone numbers took about 0.8 MB as a list and about 4.2 MB as a set. Today's laptops have thousands of MB, so we usually happily pay memory to save time. But it **is** a trade."

## Shell practice: sets and dictionaries (10 min)

Learners type in the Thonny **Shell** (bottom part), one line at a time. The output is shown after `→`.

```python
seen = set()                 # an empty set (NOT {} - that makes a dictionary)
seen.add("0712345678")
seen.add("0799000111")
seen.add("0712345678")       # adding again does nothing: a set has no repeats
len(seen)                    # → 2
"0712345678" in seen         # → True   (one look)
"0700000000" in seen         # → False

price_of = {"maize": 450, "beans": 900}   # label: value
price_of["maize"]                         # → 450
price_of["rice"] = 1200                   # add a new label
"beans" in price_of                       # → True (looks at the labels)
price_of.get("salt", 0)                   # → 0   (0 if the label is missing)
```

> "`set()` makes an empty set. `{}` makes an empty **dictionary**. Easy to mix up: write it on your cheat sheet."

## Hands-on activity A: make the 50,000 records (10 min)

1. Open `speed-lab/make_records.py`. Navigator reads the comments aloud.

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

2. Explain three new things:
   - `random.seed(2026)`: "The dice are 'random', but the seed makes every laptop throw exactly the same dice. So every group gets the same file and the same answers."
   - 400 people "signed up twice": same name, village and phone, but a **new** member number. These are the duplicates we must find.
   - `csv.DictWriter` writes the records as a CSV file: a spreadsheet saved as plain text, one record per line.
3. Run it. It prints `Saved 50000 records to coop_records.csv`. ⟳
4. Open `coop_records.csv` in a spreadsheet or Thonny to look at it. The first lines (every laptop gets these same lines):

```
member_no,full_name,village,phone,joined
M48988,Thomas Moyo,Lakeside,0721015520,2021-01-09
M48109,Daniel Zulu,Lower Farm,0758311030,2025-06-12
M24180,Esther Moyo,Valley,0735664638,2020-01-28
```

## Hands-on activity B: group by phone with a dictionary (10 min)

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

`csv.DictReader` reads each line of the CSV into a small dictionary, like `{"member_no": "M48988", "full_name": "Thomas Moyo", ...}`. So `record["phone"]` gives that member's phone.

Output (same on every laptop):

```
0777234982 ['M49967', 'M00330']
0791395375 ['M49622', 'M48088']
0730281661 ['M49918', 'M05664']
Phones used by more than one member number: 400
```

Ask: "Is there a loop inside a loop?" (No. One `for` over the records, and `in` on a **dictionary**, which is one look. Then one `for` over the phones. So O(n).) "It found all 400 double sign-ups, and it even tells us which two member numbers belong together."

## Hands-on activity C: `timeit` (10 min)

`time.perf_counter()` times one run. For very small, fast code, one run is too short to measure well. `timeit` runs the code many times and gives the total.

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

Output on our test laptop:

```
100 looks in a list of 100,000: 161.002 ms
100 looks in a set  of 100,000: 0.004 ms
The set was about 39971 times faster
```

> "The 'times faster' number changes a lot from run to run (on our test laptop we saw about 21,000, about 24,000 and about 40,000), because the set time is so tiny the clock can hardly see it. The message never changes: for 'is it in there?' with big data, a set wins by thousands of times."

⟳ Change `range(100_000)` to `range(200_000)`. Predict: the list time about doubles (O(n)); the set time stays about the same (O(1)).

## Unplugged fallback

- The bins game with 100 slips (or with 200 learners' names by first letter: 26 bins).
- Write the Shell lines on the board; learners say each answer before you reveal it.

## Check for understanding

| # | Question | Answer |
|---|---|---|
| 1 | Why is `x in my_set` fast but `x in my_list` slow for big data? | The set goes straight to the right bin (one look, O(1)). The list walks every item (O(n)). |
| 2 | What does `set()` give? What does `{}` give? | An empty set. An empty dictionary. |
| 3 | `s = set()`, then `s.add(5)` twice. `len(s)`? | 1. A set keeps no repeats. |
| 4 | `stock = {"maize": 40, "beans": 12}`. What is `stock["beans"]`? | 12 |
| 5 | What do we pay for the speed of a set? | More memory. |
| 6 | Bins by last digit of a phone number: which bin for 0712 345 673? | Bin 3 (the remainder when divided by 10). |
| 7 | When is `timeit` better than one `perf_counter` measurement? | For small, fast code: it runs it many times, so the time is big enough to measure. |

## Practice / homework

"Find the Slow Part" sheet, questions 5-7.

## Trainer tips

- Do **not** show the fixed duplicate finder for the 50,000 records today. That is the learners' own job in the capstone (session 9). Today they learn the tools.
- Only things that never change (text, numbers) can go in a set or be dictionary labels. Putting a list in a set gives `TypeError: unhashable type: 'list'`. If someone sees it: "Lists can change, so Python can't give them a fixed bin."
- If someone prints `hash("maize")`, the number changes every time Python starts. That's on purpose (it's a safety feature). Bins inside one run stay the same, which is all we need.
- Sets don't keep order. `print(seen)` may show items in any order. Use a list when order matters, a set when "is it there?" matters.
