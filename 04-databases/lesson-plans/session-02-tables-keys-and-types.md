# Session 2: Tables, Keys and Types (CREATE TABLE and INSERT)

**Time:** 90 minutes · **Internet:** not needed · **Handouts:** [SQL cheat sheet](../handouts/sql-cheat-sheet.md) (sections 1-2), [DB Browser step by step](../handouts/db-browser-step-by-step.md) (sections 4-5) · **Videos:** 4.2 ([scripts](../videos/video-scripts.md))

## Objectives

By the end, each learner can:

1. Choose a **type** for a column: TEXT, INTEGER, REAL, a date (TEXT as `YYYY-MM-DD`), yes/no (INTEGER 0 or 1). **(DB2)**
2. Explain a **primary key**: the member number, one per member, never repeated. **(DB2)**
3. Make a new database file and a table with `CREATE TABLE` in DB Browser. **(DB2, DB4)**
4. Add rows with `INSERT INTO ... VALUES ...`, with text in single quotes. **(DB4)**
5. Save with **Write Changes** (Ctrl+S) and check the rows are still there after opening again. **(DB4)**

## Materials

- Laptops with DB Browser for SQLite
- Register book; member row cards; 3 blank cards per group
- Board: draw the members table with its 5 headings
- Handouts: SQL cheat sheet sections 1-2; DB Browser step by step sections 4-5

## Timed plan

| Time | What happens |
|---|---|
| 0-10 min | Warm-up (paper): give each column a type. Text or number? |
| 10-20 min | Talk: types, dates, yes/no, the member number as primary key |
| 20-30 min | Demo at the front: new database, `CREATE TABLE members` |
| 30-55 min | Activity A: every group makes `my-coop.db` and the members table, inserts 3 members |
| 55-70 min | Activity B: break the key on purpose; save; close and open again |
| 70-80 min | Activity C (challenge): `water_points` table |
| 80-90 min | Check for understanding, homework |

## Trainer script

**Warm-up: text or number (start at once).** Write on the board: `member_no`, `full_name`, `village`, `phone`, `joined`, `amount`, `kg of maize`, `price per kg`, `is the borehole working?`. Groups write T (text), N (whole number), D (number with decimals), DATE, or YES/NO next to each. Then:

> "You remember from Computer Basics: a phone number is **text**. We never add phone numbers, and a number would lose its first 0. In a database we must decide the type of **every** column, **before** we write any rows. Like printing the headings in the register book before the first member signs."

**The types (point at the board):**

| Type in SQLite | Use it for | Example |
|---|---|---|
| `TEXT` | Names, villages, phone numbers, member numbers, ID numbers | `'Amina Okello'`, `'0700000101'` |
| `INTEGER` | Whole numbers you count or add | `500`, `12` goats |
| `REAL` | Numbers with a decimal point | `37.5` kg, `0.25` |
| Date → `TEXT` in the form `YYYY-MM-DD` | Dates | `'2026-03-15'` |
| Yes/No → `INTEGER` 0 or 1 | Is it working? Has paid? | `1` = yes, `0` = no |

> "SQLite is a small database. It has no special date type, so we write dates as text, always **year-month-day**, like `2026-03-15`. Why that order? Because then sorting the text also sorts the dates correctly: `2026-01-10` comes before `2026-03-15`. If we wrote `15/03/2026`, the 15th of March would sort before the 20th of January. Wrong."

> "SQLite also has no yes/no type. We use 1 for yes and 0 for no. Bigger databases like PostgreSQL have real `DATE` and `BOOLEAN` (yes/no) types. We meet PostgreSQL in session 10."

> "Money: in our cooperative we only use whole amounts, so `INTEGER` is fine. If you need cents, many people still store money as whole cents (INTEGER) so that adding never makes tiny errors."

**Primary key:**

> "When a new member joins, the secretary writes a number on the card: M001, M002, M003. Two members can both be called John Banda. But there is only **one** M002. This number is the **primary key**. Primary means *main*. Key means *the thing that opens exactly one door*. The database will **never** allow two rows with the same primary key."

**CREATE TABLE (read it aloud slowly, pointing at each word):**

```sql
CREATE TABLE members (
  member_no TEXT PRIMARY KEY,
  full_name TEXT NOT NULL,
  village   TEXT,
  phone     TEXT,
  joined    TEXT
);
```

> "CREATE TABLE members: make a new book called members. Inside the brackets, one line per column: the column's name, then its type. member_no is TEXT, and it is the PRIMARY KEY. full_name is TEXT and NOT NULL. Null means *empty, nothing*. NOT NULL means *you must write a name*. Commas between the lines, but not after the last one. A semicolon at the very end, like a full stop."

> "Column names: small letters, no spaces, use `_` (underscore) between words: `full_name`, not `Full Name`. Same as Python variable names."

**INSERT:**

```sql
INSERT INTO members (member_no, full_name, village, phone, joined)
VALUES ('M001', 'Amina Okello', 'Riverside', '0700000101', '2024-01-15');
```

> "INSERT INTO members: write a new line in the members book. First the list of columns, then VALUES and the values in the **same order**. Text always in **single quotes**, like a name tag around it. Numbers without quotes."

## Activity A: Make your own database (laptops, 25 min)

Driver changes at each ⟳.

1. Open **DB Browser for SQLite**.
2. Click **New Database** (or press **Ctrl+N**).
3. In the Save box, go to **Documents → coop** (make the folder if needed: click **Create Folder**). File name: `my-coop` (DB Browser adds `.db`). Click **Save**.
4. A window called **Edit table definition** opens. Click **Cancel**. (That window builds tables with clicks; we will use SQL instead so we can see every word.)
5. Click the **Execute SQL** tab.
6. Type the `CREATE TABLE members ...` command exactly as on the board.
7. Press **Ctrl+Return** (or **F5**, or click the ▶ **Execute all** button).
8. Look at the message box under the editor. It should say something like **"Execution finished without errors."**
9. Click the **Database Structure** tab: `members` is there, with 5 columns.

⟳

10. Back to **Execute SQL**. Delete the old text (**Ctrl+A**, then **Delete**).
11. Type 3 members in one command (note the comma after each row, the semicolon at the end):

```sql
INSERT INTO members (member_no, full_name, village, phone, joined) VALUES
('M001', 'Amina Okello', 'Riverside', '0700000101', '2024-01-15'),
('M002', 'John Banda',   'Hillside',  '0700000102', '2024-01-15'),
('M003', 'Grace Mwangi', 'Valley',    '0700000103', '2024-02-03');
```

12. Press **Ctrl+Return**. Message: "3 rows affected" (or similar).
13. Click **Browse Data**, table `members`. The 3 rows are there.
14. Press **Ctrl+S** (**Write Changes**). **Until you do this, nothing is saved in the file.**

⟳

15. Each learner in the group adds **one more member of their own**: a real or made-up person from their village, number `M004`, `M005`, `M006`. Run, check in Browse Data, Ctrl+S.

## Activity B: Break the key (laptops, 15 min)

1. In **Execute SQL**, run:

```sql
INSERT INTO members (member_no, full_name, village, phone, joined)
VALUES ('M001', 'Someone Else', 'Valley', '0700000199', '2026-01-01');
```

2. Error: **`UNIQUE constraint failed: members.member_no`**. Read it together: "The member number M001 is already used. The key must be unique: only one."
3. Now try a member with no name:

```sql
INSERT INTO members (member_no, village) VALUES ('M009', 'Valley');
```

4. Error: **`NOT NULL constraint failed: members.full_name`**. "The clerk says: no name, no line."
5. **The lost zero.** Run this (phone **without** quotes):

```sql
INSERT INTO members (member_no, full_name, phone) VALUES ('M010', 'Test Person', 0700000110);
```

6. Look in Browse Data: the phone is `700000110`. The `0` is gone, because without quotes SQLite read it as a number first. Delete this test row:

```sql
DELETE FROM members WHERE member_no = 'M010';
```

   "We will learn DELETE properly in session 8. Always with WHERE."
7. Press **Ctrl+S**. Close DB Browser (**Ctrl+Q** or the X). Open it again, **Open Database**, `my-coop.db`, **Browse Data**: your members are still there.

## Activity C (challenge for fast groups): a water-point table

Write and run a `CREATE TABLE` for the village water points. Columns: a number, the name, the village, is it working (yes/no), date last checked.

One good answer:

```sql
CREATE TABLE water_points (
  point_id     INTEGER PRIMARY KEY,
  name         TEXT NOT NULL,
  village      TEXT,
  working      INTEGER,
  last_checked TEXT
);

INSERT INTO water_points (name, village, working, last_checked) VALUES
('Riverside borehole', 'Riverside', 1, '2026-12-01'),
('Hillside tap',       'Hillside',  0, '2026-11-20'),
('Valley well',        'Valley',    1, '2026-12-10');
```

Point out: we did **not** give `point_id`. "An `INTEGER PRIMARY KEY` fills itself in: 1, 2, 3. Like a receipt book with printed numbers." Check in Browse Data, then **Ctrl+S**.

## Paper fallback

- **Design the book:** each group draws a register page with column headings and writes the type under each heading (TEXT, INTEGER, DATE as YYYY-MM-DD, 0/1). This is the `CREATE TABLE`.
- **Insert = write a card:** each learner writes one member card with all 5 values. The "clerk" (one learner) checks: "Is the member number already used? Is there a name?" and refuses bad cards.
- **Lost zero:** write `0700000110` on the board, rub out the `0`, ask "Can you call this?"
- Write the `CREATE TABLE` and `INSERT` commands on paper too. Copying SQL by hand helps learners notice the commas, quotes and semicolons.

## Check for understanding

| # | Question | Answer |
|---|---|---|
| 1 | "What type for a phone number?" | TEXT (we never add phone numbers; keeps the first 0). |
| 2 | "What type for the number of bags sold?" | INTEGER. |
| 3 | "How do we write the 5th of March 2026 in SQLite?" | `'2026-03-05'` (text, year-month-day). |
| 4 | "How do we store 'is the borehole working?'" | INTEGER: 1 = yes, 0 = no. |
| 5 | "What does PRIMARY KEY mean?" | The column that names exactly one row; it can never repeat (like the member number). |
| 6 | "What does NOT NULL mean?" | The value can't be empty. |
| 7 | "I ran INSERT, then closed DB Browser and clicked No. Is my row saved?" | No. You must press Write Changes (Ctrl+S). |
| 8 | "Find the 2 mistakes: `INSERT INTO members (member_no, full_name) VALUES (M011, 'Ruth Zulu')`" | `M011` needs quotes: `'M011'` (without them the error is `no such column: M011`, because SQLite thinks it is a column name); and the command should end with `;` (DB Browser runs a single command without it, but always add it). |

## Homework / practice

- Practice exercises handout, **Set 1** (types and CREATE TABLE).
- Design a table on paper for something from your life: your farm animals, a market stall's sales, school pupils' fees, a water-point log. For each column write the name (small letters, `_`) and the type. Choose the primary key.

## Trainer tips

- Insist on **single quotes** for text. Double quotes work in SQLite in many places by accident, but in other databases `"village"` means a column called village, not the word. One habit, no surprises later.
- SQLite is flexible: if you put the word `'hello'` into an INTEGER column, normal SQLite tables accept it. Newer SQLite (3.37 and later) has **STRICT** tables that refuse this: add the word `STRICT` after the closing bracket: `CREATE TABLE t (...) STRICT;`. Mention it to strong learners; we use normal tables plus `CHECK` rules (session 8) in this course.
- If a learner made a table wrong, the simplest fix at this level: `DROP TABLE members;` (throws the whole table away), then CREATE it again. Warn: "DROP throws away the table and every row in it. Only in practice files."
- Keep `my-coop.db` (learners' own practice) separate from `coop.db` (the full prepared data). From session 3 we mostly use `coop.db`.
- `INTEGER PRIMARY KEY` filling itself in is special to SQLite. PostgreSQL uses `GENERATED ALWAYS AS IDENTITY` (or the older `SERIAL`). Same idea.
