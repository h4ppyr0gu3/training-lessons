# Session 6: Normalisation Part 2: The Whole Key, and Building It

**Time:** 90 minutes · **Internet:** not needed · **Handout:** [Normalisation worked example](../handouts/normalisation-worked-example.md) (parts 4-6) · **Videos:** 4.12 ([scripts](../videos/video-scripts.md))

## Objectives

By the end, each learner can:

1. Say what **second normal form (2NF)** means: every column depends on the **whole** key. Example: `member_crops` (key `member_no` + `crop_id`) must not hold the member's name. **(DB11)**
2. Say what **third normal form (3NF)** means: nothing but the key. Example: `district` follows from `village`, so it goes in a `villages` table, not on every member row. **(DB11)**
3. Say the slogan: **"The key, the whole key, and nothing but the key."** **(DB11)**
4. Build the normalised co-op database in SQLite (villages, members, crops, member_crops, contributions) with keys and foreign keys. **(DB2, DB3, DB9)**
5. Show that the three problems from session 5 are gone. **(DB10)**
6. Use one JOIN to rebuild the flat view, and say when a little **denormalisation** is fine (reports, read speed). **(DB6, DB11)**

## Materials

- Laptops with DB Browser; `coop-flat.db` from session 5
- The papers from session 5 activity C (member_crops and crops)
- Flat payment cards; blank cards in 5 colours if possible (one colour per table); string
- Handout: Normalisation worked example, parts 4-6

## Timed plan

| Time | What happens |
|---|---|
| 0-10 min | Warm-up (cards, hands on): sort the 16 flat columns into "what is this fact about?" |
| 10-25 min | Talk: 2NF (the whole key), 3NF (nothing but the key) |
| 25-50 min | Activity A: build the normalised database in SQLite |
| 50-65 min | Activity B: the three problems are gone |
| 65-75 min | Activity C: one JOIN rebuilds the flat sheet; a report view |
| 75-80 min | Talk: when a little repetition is fine |
| 80-90 min | Check for understanding, homework |

## Trainer script

**Warm-up (start at once).** Write the 16 column names of the flat sheet on separate cards: `contribution_id, member_no, full_name, village, district, phone, joined, crop1, acres1, crop2, acres2, crop3, acres3, paid_on, amount, method`. Groups sort them into piles by asking of each one: "**What is this fact about?**"

| Pile | Facts | Its key |
|---|---|---|
| About a **payment** | contribution_id, paid_on, amount, method (and which member paid: member_no) | contribution_id |
| About a **member** | member_no, full_name, phone, joined, village | member_no |
| About a **village** | village, district | village |
| About a **crop** | crop name | crop_id |
| About a **member growing a crop** | acres | member_no + crop_id |

> "Each pile becomes a table. Each table is about **one thing**. That is the whole idea of normalisation."

**2NF: the whole key.**

> "Look at the member_crops pile. What is its key? Not member_no alone: Amina has two rows, maize and beans. Not crop_id alone: maize has five rows. The key is the **pair**: `member_no` + `crop_id`. Together they name exactly one row: 'Amina, maize'."

> "Now, `acres`: does it depend on the member, or the crop, or both? Amina has 2 acres of maize but 1 of beans. So acres needs **both**: the whole key. Good, it belongs here."

> "What if someone also wrote `full_name` in member_crops? Does Amina's name depend on maize? No. It depends only on `member_no`, **part** of the key. So Amina's name would be repeated on each of her crop rows: two places, and the update problem is back. **Second normal form: every column must depend on the whole key.** Name goes in members."

Draw the bad table on the board and cross out `full_name`:

| member_no | crop_id | ~~full_name~~ | acres |
|---|---|---|---|
| M001 | 1 | ~~Amina Okello~~ | 2 |
| M001 | 2 | ~~Amina Okello~~ | 1 |

**3NF: nothing but the key.**

> "Now the members pile. Is `district` a fact about the member? Riverside is in North district. Everyone in Riverside is in North. So district does not depend on the **member**; it depends on the **village**. If we write district on every member row and one day the district boundaries change, we must change every Riverside member: the update problem again. **Third normal form: every column must depend on nothing but the key.** District moves to a small villages table: one row per village."

**The slogan (write under "One fact, one place"):**

> "**The key** (every table has one), **the whole key** (2NF), **and nothing but the key** (3NF)."

**Our class database (say this so nobody is confused):**

> "The class file `coop.db` keeps `village` as plain text in the members table, and has no district. That is fine for practice. In the fully normalised design today, the members table keeps exactly the same `village` column, but now it **points** to a villages table that knows the district. Nothing else changes, so the photos table in the next topic still works the same way."

## Activity A: Build the normalised database (laptops, 25 min)

1. DB Browser → **New Database** (Ctrl+N) → **Documents/coop** → `coop-normal` → **Save** → **Cancel** the table window.
2. **Execute SQL**. Type (or paste from the USB stick) the tables. Read each one aloud as you type: "this table is about ... its key is ...".

```sql
CREATE TABLE villages (
  village  TEXT PRIMARY KEY,
  district TEXT NOT NULL
);

CREATE TABLE members (
  member_no TEXT PRIMARY KEY,
  full_name TEXT NOT NULL,
  village   TEXT REFERENCES villages(village),
  phone     TEXT,
  joined    TEXT
);

CREATE TABLE crops (
  crop_id   INTEGER PRIMARY KEY,
  crop_name TEXT NOT NULL UNIQUE
);

CREATE TABLE member_crops (
  member_no TEXT NOT NULL REFERENCES members(member_no),
  crop_id   INTEGER NOT NULL REFERENCES crops(crop_id),
  acres     REAL CHECK (acres > 0),
  PRIMARY KEY (member_no, crop_id)
);

CREATE TABLE contributions (
  contribution_id INTEGER PRIMARY KEY,
  member_no TEXT NOT NULL REFERENCES members(member_no),
  paid_on   TEXT,
  amount    INTEGER CHECK (amount > 0),
  method    TEXT CHECK (method IN ('cash', 'mobile money'))
);
```

3. Press **F5**. "Execution finished without errors." **Ctrl+S.** ⟳
4. Now the rows. Use your session 5 papers: each fact is written **once**. John's phone: the group must **decide** which is right (ask "John": the trainer says `0700000102`). Samuel (M008) is not in the flat sheet, so he is not here yet.

```sql
INSERT INTO villages (village, district) VALUES
('Riverside', 'North'),
('Hillside',  'North'),
('Valley',    'South');

INSERT INTO members (member_no, full_name, village, phone, joined) VALUES
('M001', 'Amina Okello', 'Riverside', '0700000101', '2024-01-15'),
('M002', 'John Banda',   'Hillside',  '0700000102', '2024-01-15'),
('M003', 'Grace Mwangi', 'Valley',    '0700000103', '2024-02-03'),
('M004', 'Peter Phiri',  'Riverside', '0700000104', '2024-03-10'),
('M005', 'Mary Achieng', 'Hillside',  '0700000105', '2024-03-10'),
('M006', 'Joseph Tembo', 'Valley',    '0700000106', '2024-05-21');

INSERT INTO crops (crop_id, crop_name) VALUES
(1, 'maize'),
(2, 'beans'),
(3, 'tomatoes'),
(4, 'cassava');

INSERT INTO member_crops (member_no, crop_id, acres) VALUES
('M001', 1, 2),
('M001', 2, 1),
('M002', 1, 3),
('M003', 3, 0.5),
('M003', 2, 1),
('M003', 1, 1),
('M004', 1, 4),
('M004', 4, 1),
('M005', 2, 1.5),
('M006', 4, 2),
('M006', 1, 1);

INSERT INTO contributions (contribution_id, member_no, paid_on, amount, method) VALUES
(1, 'M001', '2026-01-10', 500, 'cash'),
(2, 'M002', '2026-01-12', 500, 'mobile money'),
(3, 'M003', '2026-01-15', 300, 'cash'),
(4, 'M004', '2026-02-05', 500, 'mobile money'),
(5, 'M001', '2026-02-10', 500, 'cash'),
(6, 'M005', '2026-02-20', 200, 'cash'),
(7, 'M002', '2026-03-08', 500, 'mobile money'),
(8, 'M006', '2026-03-15', 400, 'mobile money');
```

5. **F5**, then **Ctrl+S**. Check the counts in **Browse Data**: villages 3, members 6, crops 4, member_crops 11, contributions 8.
6. Click **Database Structure**: 5 tables. Draw them on the board with strings (crow's feet if you like): villages 1 → many members; members 1 → many contributions; members 1 → many member_crops; crops 1 → many member_crops.

## Activity B: The three problems are gone (laptops, 15 min)

Run each, one at a time. Driver changes at each ⟳.

| # | Problem in session 5 | SQL now | Result |
|---|---|---|---|
| 1 | Update: John's phone in 2 places | `UPDATE members SET phone = '0700000102' WHERE member_no = 'M002';` | "1 row affected". One fact, one place. |
| 2 | Insert: Samuel could not join before paying | `INSERT INTO members (member_no, full_name, village, phone, joined) VALUES ('M008', 'Samuel Mensah', 'Hillside', '0700000108', '2024-08-19');` | Works. No fake payment. |
| 3 | Delete: Joseph vanished with his payment | `DELETE FROM contributions WHERE contribution_id = 8;` then `SELECT * FROM members WHERE member_no = 'M006';` | Joseph is still there. |
| 4 | District on every member | `UPDATE villages SET district = 'Central' WHERE village = 'Valley';` then `SELECT m.full_name, v.district FROM members AS m JOIN villages AS v ON m.village = v.village WHERE m.village = 'Valley';` | 1 row changed; Grace **and** Joseph now show Central. |
| 5 | The same crop twice for one member | `INSERT INTO member_crops (member_no, crop_id, acres) VALUES ('M001', 1, 5);` | Error: `UNIQUE constraint failed: member_crops.member_no, member_crops.crop_id`. The whole key stops it. |
| 6 | A village nobody knows | `INSERT INTO members (member_no, full_name, village) VALUES ('M020', 'Test', 'Lakeside');` | Error: `FOREIGN KEY constraint failed`. |

⟳ Then click **Revert Changes**, so the data is back as built in activity A.

## Activity C: Glue it back together (laptops, 10 min)

> "Splitting is good for **storing**. But the treasurer still wants to **see** one long sheet. The database can glue the tables back together in one question. That is **JOIN**. You will learn it properly next session; today just watch it work."

1. Rebuild the flat payment sheet:

```sql
SELECT c.contribution_id, m.member_no, m.full_name, m.village, v.district,
       m.phone, c.paid_on, c.amount, c.method
FROM contributions AS c
JOIN members  AS m ON c.member_no = m.member_no
JOIN villages AS v ON m.village = v.village
ORDER BY c.contribution_id;
```

Result: 8 rows, just like the flat sheet: `1, M001, Amina Okello, Riverside, North, 0700000101, 2026-01-10, 500, cash` ... `8, M006, Joseph Tembo, Valley, South, 0700000106, 2026-03-15, 400, mobile money`. But now John has **one** phone on both of his rows: `0700000102`.

2. Rebuild the crops, one row per member and crop:

```sql
SELECT m.full_name, cr.crop_name, mc.acres
FROM member_crops AS mc
JOIN members AS m  ON mc.member_no = m.member_no
JOIN crops   AS cr ON mc.crop_id = cr.crop_id
ORDER BY m.member_no, cr.crop_name;
```

Result: 11 rows: Amina Okello beans 1.0, Amina Okello maize 2.0, John Banda maize 3.0, Grace Mwangi beans 1.0, ... (acres show `.0` because acres is REAL).

3. Or one line per member, crops joined into one text (good for reading, **not** for storing):

```sql
SELECT m.member_no, m.full_name, group_concat(cr.crop_name, ', ') AS crops
FROM members AS m
JOIN member_crops AS mc ON mc.member_no = m.member_no
JOIN crops        AS cr ON cr.crop_id = mc.crop_id
GROUP BY m.member_no;
```

Result: M001 Amina Okello `maize, beans`; M002 John Banda `maize`; M003 Grace Mwangi `maize, beans, tomatoes`; ... (the order inside the text may differ).

4. A saved **view**: a stored question that looks like a table. Good for reports.

```sql
CREATE VIEW contributions_report AS
SELECT c.contribution_id, m.member_no, m.full_name, m.village, v.district,
       c.paid_on, c.amount, c.method
FROM contributions AS c
JOIN members  AS m ON c.member_no = m.member_no
JOIN villages AS v ON m.village = v.village;

SELECT district, SUM(amount) AS total FROM contributions_report GROUP BY district;
```

Result: **North 2700, South 700**. **Ctrl+S.** "The view stores no data of its own. It asks the tables fresh every time, so it is never out of date."

## Optional, for strong learners: move the flat data with SQL

Instead of typing the INSERTs, you can move the data straight from the flat sheet. Open `coop-normal.db`, make the 5 empty tables (step 2 of activity A, not the INSERTs), and import `coop-flat.csv` as table `flat` (as in session 5). Then:

```sql
INSERT INTO villages (village, district)
SELECT DISTINCT village, district FROM flat;

INSERT INTO members (member_no, full_name, village, phone, joined)
SELECT DISTINCT member_no, full_name, village, phone, joined FROM flat;
```

The second command fails: **`UNIQUE constraint failed: members.member_no`**. "The database found John's two phones for us! `DISTINCT` gives two different John rows, and the key allows only one." Fix the fact, then run it again:

```sql
UPDATE flat SET phone = '0700000102' WHERE member_no = 'M002';

INSERT INTO members (member_no, full_name, village, phone, joined)
SELECT DISTINCT member_no, full_name, village, phone, joined FROM flat;

INSERT INTO crops (crop_name)
SELECT crop1 FROM flat WHERE crop1 <> ''
UNION SELECT crop2 FROM flat WHERE crop2 <> ''
UNION SELECT crop3 FROM flat WHERE crop3 <> '';

INSERT INTO member_crops (member_no, crop_id, acres)
SELECT f.member_no, c.crop_id, f.acres1 FROM flat AS f JOIN crops AS c ON c.crop_name = f.crop1
UNION
SELECT f.member_no, c.crop_id, f.acres2 FROM flat AS f JOIN crops AS c ON c.crop_name = f.crop2
UNION
SELECT f.member_no, c.crop_id, f.acres3 FROM flat AS f JOIN crops AS c ON c.crop_name = f.crop3;

INSERT INTO contributions (contribution_id, member_no, paid_on, amount, method)
SELECT contribution_id, member_no, paid_on, amount, method FROM flat;

DROP TABLE flat;
```

Counts: villages 3, members 6, crops 4, member_crops 11, contributions 8 (total 3400). Note: here the crop numbers come out in A-Z order (1 beans, 2 cassava, 3 maize, 4 tomatoes), different from the typed version. That is fine: the number is only a label; the JOIN shows the names.

## Talk: when is a little repetition fine? (5 min)

> "Normalise for **storing**. But sometimes we copy facts on purpose, and that is fine, if we know we did it and why:"

- **Reports and printouts.** The monthly report printed for the meeting has names, villages and totals all in one sheet. It is a picture of one day. Nobody types into it.
- **Exports.** A CSV made for a spreadsheet or for the bank can be flat.
- **Views.** `contributions_report` looks flat but stores nothing, so it cannot disagree with itself.
- **Speed in very big systems.** A big app may keep a ready-made total so it does not add up millions of rows on every screen. It must update that copy carefully. Not needed for our cooperative.
- **History.** The price per kg written on a **sale** row is not a repeat of today's price list: it is a different fact, "the price **on that day**". Keep it on the sale.

> "The rule: the **true** copy of each fact lives in one place. Other copies are for reading, and can be thrown away and made again."

## Paper fallback

- Warm-up: the column cards in piles, as written.
- Activity A: on coloured cards, one colour per table. Write each village once, each member once, each crop once, each member-crop pair once, each payment once. Tie strings: payment → member, member → village, member_crop → member and → crop.
- Activity B: John's phone is now on **one** card: change it once. Samuel gets a member card without a payment. Remove payment 8: Joseph's member card stays. Change Valley's district on the **one** village card: both Valley members follow the string and see it.
- Activity C: to "JOIN", a learner walks along the strings and reads aloud a full flat line for each payment card.

## Check for understanding

| # | Question | Answer |
|---|---|---|
| 1 | "Say the slogan for 2NF and 3NF." | The key, the whole key, and nothing but the key. |
| 2 | "What is the key of member_crops?" | The pair `member_no` + `crop_id`. |
| 3 | "Why must `full_name` not be in member_crops?" | It depends only on `member_no`, part of the key, not on the whole key (breaks 2NF); it would repeat for each crop. |
| 4 | "Why does `district` go in a villages table?" | It depends on the village, not on the member (3NF). Then a district change is made in one place. |
| 5 | "After normalising, how many places hold John's phone?" | One: his row in members. |
| 6 | "The treasurer wants one long sheet again. Do we go back to the flat table?" | No. We use a JOIN (or a view) to build it when needed. |
| 7 | "Name one time when repeating a fact is fine." | A printed report, an export, a view, a history fact like the price on the day of a sale, or speed in very big systems. |

## Homework / practice

- Normalisation worked example handout, parts 4-6, with answers at the end.
- Normalise one book from your life on paper (the one you found after session 5): list the "piles", give each a key, draw the strings.

## Trainer tips

- Normalisation is mostly **thinking**, not typing. If time is short, do activity A on paper and only run the JOIN in activity C on the trainer laptop.
- The questions that help most: "What is this fact about?" and "If this changes, how many places must I change?" If the answer is more than one, the design is not normalised.
- There are higher normal forms (BCNF, 4NF, 5NF). Do not teach them here. 3NF is what most real apps aim for.
- Keep `coop-normal.db`. In session 7 we practise JOIN on the class `coop.db`, which has only two tables, so it is easier. Strong learners can repeat the session 7 queries on `coop-normal.db` and add `JOIN villages` for the district.
- Do not confuse learners by changing the class `coop.db`: the topic 05 photos table only needs `members.member_no`, which is the same in both designs.
