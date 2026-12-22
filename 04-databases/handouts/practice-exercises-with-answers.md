# Database Practice Exercises

*Print in large font (at least 14 pt). Answers are at the end. Try first, then check!*

See also: [SQL cheat sheet](sql-cheat-sheet.md) · [DB Browser step by step](db-browser-step-by-step.md) · [Normalisation worked example](normalisation-worked-example.md) (the practice for sessions 5 and 6)

Use the class database `coop.db` (8 members, 15 payments). If you changed it, start again with the starter script (DB Browser step by step, section 9).

**The members table**

| member_no | full_name | village | phone | joined |
|---|---|---|---|---|
| M001 | Amina Okello | Riverside | 0700000101 | 2024-01-15 |
| M002 | John Banda | Hillside | 0700000102 | 2024-01-15 |
| M003 | Grace Mwangi | Valley | 0700000103 | 2024-02-03 |
| M004 | Peter Phiri | Riverside | 0700000104 | 2024-03-10 |
| M005 | Mary Achieng | Hillside | 0700000105 | 2024-03-10 |
| M006 | Joseph Tembo | Valley | 0700000106 | 2024-05-21 |
| M007 | Esther Njeri | Riverside | 0700000107 | 2024-06-02 |
| M008 | Samuel Mensah | Hillside | 0700000108 | 2024-08-19 |

**The contributions table**

| id | member_no | paid_on | amount | method |
|---|---|---|---|---|
| 1 | M001 | 2026-01-10 | 500 | cash |
| 2 | M002 | 2026-01-12 | 500 | mobile money |
| 3 | M003 | 2026-01-15 | 300 | cash |
| 4 | M004 | 2026-02-05 | 500 | mobile money |
| 5 | M001 | 2026-02-10 | 500 | cash |
| 6 | M005 | 2026-02-20 | 200 | cash |
| 7 | M002 | 2026-03-08 | 500 | mobile money |
| 8 | M006 | 2026-03-15 | 400 | mobile money |
| 9 | M007 | 2026-04-02 | 300 | cash |
| 10 | M001 | 2026-04-11 | 500 | mobile money |
| 11 | M003 | 2026-05-06 | 300 | cash |
| 12 | M004 | 2026-06-18 | 1000 | mobile money |
| 13 | M007 | 2026-07-01 | 300 | mobile money |
| 14 | M005 | 2026-08-09 | 200 | cash |
| 15 | M002 | 2026-09-14 | 500 | cash |

(`id` is the column `contribution_id`.)

No computer? Do the exercises on paper with these two tables. Write the SQL, then find the answer with your finger.

---

## Set 1: Types and making tables (after session 2)

**1.1** Which type? Write TEXT, INTEGER, REAL, DATE-as-TEXT or YES/NO-as-INTEGER.

a) number of goats  b) national ID number  c) litres of milk, like 2.5  d) date of a sale  e) has the pupil paid fees?  f) name of a village  g) a mobile money transaction code

**1.2** Write the 12th of March 2026 the way SQLite likes it.

**1.3** Write a `CREATE TABLE` for **goats**: a number that fills itself in, the ear tag (must be written, never repeated), colour, date born, sold (yes/no).

**1.4** Find **3 mistakes**:

```
CREATE TABLE sales (
  sale date TEXT,
  crop TEXT,
  kg REAL,
)
```

**1.5** Write the `INSERT` for a new member: M009, Ruth Zulu, Valley, phone 0700000109, joined 2 November 2026.

---

## Set 2: Asking questions (after session 3)

Write the SQL and the answer.

**2.1** The names of all members from Hillside.

**2.2** The payments of exactly 300. Which ids?

**2.3** The members who joined in March 2024.

**2.4** The mobile money payments before 1 April 2026. Which ids?

**2.5** The members whose name **ends** with the letter `i`.

**2.6** The first 3 payments of 2026 (earliest dates).

**2.7** Members whose first name has exactly 4 letters. (Hint: four `_`, then a space, then `%`.)

**2.8** In SQLite, does `WHERE village LIKE 'HILLSIDE'` find anything? And `WHERE village = 'HILLSIDE'`?

**2.9** Your friend uses PostgreSQL. She writes `WHERE full_name LIKE 'grace%'` and finds nothing. Give her two ways to fix it.

---

## Set 3: Counting and totals (after session 4)

**3.1** Total paid by John Banda (M002).

**3.2** How many payments did Esther Njeri (M007) make?

**3.3** The average **cash** payment.

**3.4** The biggest single payment of each member.

**3.5** The months where the total was 1000 or more.

**3.6** WHERE or HAVING?
a) only payments made in cash  b) only members who paid more than 2 times  c) only payments after June

**3.7** Dividing (see Basic Maths). What does SQLite answer? a) `SELECT 6500 / 8;` b) `SELECT 6500 % 8;` c) `SELECT 6500 * 1.0 / 8;` d) `SELECT 7 / 0;`

**3.8** Why is `SELECT SUM(amount) / COUNT(*) FROM contributions;` (433) different from `SELECT AVG(amount) FROM contributions;`?

---

## Set 4: Linking tables (after session 7)

**4.1** Names and dates of everyone who paid in January 2026.

**4.2** The names and phones of everyone who paid **cash** at least once, each name once, A to Z.

**4.3** Total **mobile money** paid by each village, biggest first.

**4.4** How many payments came from each village?

**4.5** Why would `JOIN` (not `LEFT JOIN`) never show Samuel Mensah in a list of totals?

---

## Set 5: Rules, changes and backups (after session 8)

**5.1** Which rule refuses each one?

a) `INSERT INTO members (member_no, full_name) VALUES ('M003', 'New Person');`
b) `INSERT INTO contributions (member_no, paid_on, amount, method) VALUES ('M002', '2026-10-01', 500, 'CASH');`
c) `INSERT INTO contributions (member_no, paid_on, amount, method) VALUES ('M050', '2026-10-01', 500, 'cash');`
d) `INSERT INTO members (member_no, phone) VALUES ('M009', '0700000109');`
e) `INSERT INTO contributions (member_no, paid_on, amount, method) VALUES ('M002', '2026-10-01', 0, 'cash');`

**5.2** Esther Njeri (M007) moved to Hillside. Write the two safe commands (look first, then change).

**5.3** Payment 9 was a mistake. Write the two safe commands to remove it.

**5.4** What is wrong? `UPDATE members SET phone = '0700000150';`

**5.5** You pressed Write Changes after a wrong DELETE. What now?

**5.6** Design rules for a **deliveries** table: `kg` must be more than 0, `grade` can only be A, B or C, `member_no` must be a real member, the date must be written.

---

## Set 6: CSV and Python (after session 9)

**6.1** What is wrong with each CSV line?

```
member_no,full_name,village,phone,joined
M009,Ruth Zulu,Valley,700000109,2026-11-02
M010,Daniel Ochieng,Valley,0700000110,02/11/2026
M011,,Hillside,0700000111,2026-11-02
TOTAL,,,,
```

**6.2** What does `check_member.py` print if you type `  m001  `?

**6.3** What is not safe here? How do you fix it?

```python
member = input("Member number: ")
row = con.execute(f"SELECT full_name FROM members WHERE member_no = '{member}'").fetchone()
```

**6.4** You run your Python program and get `no such table: members`, but DB Browser shows the table. What happened?

---
---

## ANSWERS

### Set 1

**1.1** a) INTEGER b) TEXT c) REAL d) TEXT `'YYYY-MM-DD'` e) INTEGER 0/1 f) TEXT g) TEXT

**1.2** `'2026-03-12'`

**1.3**

```sql
CREATE TABLE goats (
  goat_id INTEGER PRIMARY KEY,
  ear_tag TEXT NOT NULL UNIQUE,
  colour  TEXT,
  born    TEXT,
  sold    INTEGER CHECK (sold IN (0, 1))
);
```

**1.4** (1) `sale date` has a space: write `sale_date`. (SQLite does not warn you: it quietly makes a column called `sale` with the type `date TEXT`.) (2) The comma after `kg REAL` must go (no comma after the last column). (3) A `;` is missing at the end.

**1.5**

```sql
INSERT INTO members (member_no, full_name, village, phone, joined)
VALUES ('M009', 'Ruth Zulu', 'Valley', '0700000109', '2026-11-02');
```

### Set 2

**2.1** `SELECT full_name FROM members WHERE village = 'Hillside';` → John Banda, Mary Achieng, Samuel Mensah

**2.2** `SELECT * FROM contributions WHERE amount = 300;` → ids 3, 9, 11, 13

**2.3** `SELECT full_name FROM members WHERE joined BETWEEN '2024-03-01' AND '2024-03-31';` → Peter Phiri, Mary Achieng

**2.4** `SELECT * FROM contributions WHERE method = 'mobile money' AND paid_on < '2026-04-01';` → ids 2, 4, 7, 8

**2.5** `SELECT full_name FROM members WHERE full_name LIKE '%i';` → Grace Mwangi, Peter Phiri, Esther Njeri

**2.6** `SELECT * FROM contributions ORDER BY paid_on LIMIT 3;` → ids 1, 2, 3

**2.7** `SELECT full_name FROM members WHERE full_name LIKE '____ %';` → John Banda, Mary Achieng

**2.8** `LIKE 'HILLSIDE'` → yes, the 3 Hillside members (SQLite's LIKE ignores capitals). `= 'HILLSIDE'` → nothing (`=` is exact).

**2.9** `WHERE full_name ILIKE 'grace%'` or `WHERE LOWER(full_name) LIKE 'grace%'`.

### Set 3

**3.1** `SELECT SUM(amount) FROM contributions WHERE member_no = 'M002';` → 1500

**3.2** `SELECT COUNT(*) FROM contributions WHERE member_no = 'M007';` → 2

**3.3** `SELECT AVG(amount) FROM contributions WHERE method = 'cash';` → 350 (shows 350.0)

**3.4** `SELECT member_no, MAX(amount) AS biggest FROM contributions GROUP BY member_no;` → M001 500, M002 500, M003 300, M004 1000, M005 200, M006 400, M007 300

**3.5** `SELECT substr(paid_on, 1, 7) AS month, SUM(amount) AS total FROM contributions GROUP BY month HAVING SUM(amount) >= 1000;` → 2026-01 1300, 2026-02 1200, 2026-06 1000

**3.6** a) WHERE b) HAVING (`GROUP BY member_no HAVING COUNT(*) > 2`) c) WHERE

**3.7** a) 812 (whole ÷ whole = whole number) b) 4 (the remainder: 8 × 812 = 6496) c) 812.5 d) NULL, an empty answer with no error. (A spreadsheet shows `#DIV/0!`; PostgreSQL stops with "division by zero".)

**3.8** `SUM` and `COUNT` are both whole numbers, so SQLite does whole-number division and drops the .333. `AVG` keeps the decimals: 433.333... Fix: `SUM(amount) * 1.0 / COUNT(*)`.

### Set 4

**4.1**

```sql
SELECT m.full_name, c.paid_on
FROM contributions AS c
JOIN members AS m ON c.member_no = m.member_no
WHERE c.paid_on BETWEEN '2026-01-01' AND '2026-01-31';
```

→ Amina Okello 2026-01-10, John Banda 2026-01-12, Grace Mwangi 2026-01-15

**4.2**

```sql
SELECT DISTINCT m.full_name, m.phone
FROM contributions AS c
JOIN members AS m ON c.member_no = m.member_no
WHERE c.method = 'cash'
ORDER BY m.full_name;
```

→ Amina Okello, Esther Njeri, Grace Mwangi, John Banda, Mary Achieng (with their phones)

**4.3**

```sql
SELECT m.village, SUM(c.amount) AS total
FROM contributions AS c
JOIN members AS m ON c.member_no = m.member_no
WHERE c.method = 'mobile money'
GROUP BY m.village
ORDER BY total DESC;
```

→ Riverside 2300, Hillside 1000, Valley 400

**4.4** `SELECT m.village, COUNT(*) FROM contributions AS c JOIN members AS m ON c.member_no = m.member_no GROUP BY m.village;` → Hillside 5, Riverside 7, Valley 3

**4.5** He has no payments, so no row in contributions links to him. JOIN shows only members with at least one link. LEFT JOIN keeps every member.

### Set 5

**5.1** a) PRIMARY KEY (M003 already exists) b) CHECK on method (`CASH` is not exactly `cash`) c) foreign key (no member M050) d) NOT NULL (no full_name) e) CHECK (amount must be more than 0)

**5.2**

```sql
SELECT * FROM members WHERE member_no = 'M007';
UPDATE members SET village = 'Hillside' WHERE member_no = 'M007';
```

**5.3**

```sql
SELECT * FROM contributions WHERE contribution_id = 9;
DELETE FROM contributions WHERE contribution_id = 9;
```

**5.4** No `WHERE`: it changes the phone of **all 8** members.

**5.5** Close DB Browser. Rename the broken `coop.db` (e.g. `coop-broken.db`). Copy your latest backup and rename the copy to `coop.db`.

**5.6**

```sql
CREATE TABLE deliveries (
  delivery_id  INTEGER PRIMARY KEY,
  member_no    TEXT NOT NULL REFERENCES members(member_no),
  delivered_on TEXT NOT NULL,
  crop         TEXT,
  kg           REAL CHECK (kg > 0),
  grade        TEXT CHECK (grade IN ('A', 'B', 'C'))
);
```

### Set 6

**6.1** Ruth: the phone lost its first `0`. Daniel: the date is not `YYYY-MM-DD` (should be `2026-11-02`). M011: no name. Careful: an empty CSV field often arrives as empty text `''`, not as NULL, and `NOT NULL` does **not** stop empty text. A stronger rule does: `full_name TEXT NOT NULL CHECK (TRIM(full_name) <> '')`. TOTAL: a total line is not a member, remove it.

**6.2** `Amina Okello from Riverside has paid 1500 in total.` (`.strip()` removes the spaces, `.upper()` makes `M001`.)

**6.3** The member number is glued into the SQL text with an f-string. An apostrophe or strange input can break the SQL or change what it does. Fix: use a `?` and pass the value separately:

```python
row = con.execute(
    "SELECT full_name FROM members WHERE member_no = ?",
    (member,),
).fetchone()
```

**6.4** The program is not in the same folder as `coop.db`, so SQLite made a **new, empty** `coop.db` next to the program. Delete that empty file and save the program in **Documents/coop**.
