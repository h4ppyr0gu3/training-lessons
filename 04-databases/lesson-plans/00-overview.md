# 04 Databases: Course Overview (Trainer)

**Comes after:** 00 Basic Maths, 01 Computer Basics, 02 Programming, 03 Spreadsheets.
**Comes before:** 05 Storage Buckets, then 06 Apps (MIT App Inventor), 07 Internet, 08 Websites and 09 Docker.

## Who this is for

- Adults from rural areas, learning from zero. They have used a mouse and keyboard, saved files in folders, written small Python programs, and built spreadsheets.
- Mixed reading levels. The trainer may teach in the local language. Keep English words short; write SQL words in CAPITALS on the board so they stand out.
- About **1 laptop for 3-4 learners**. Use pairs or threes with a **driver** (types) and **navigators** (read the handout, check). Swap at each ⟳.
- Internet may be missing. **Everything in sessions 1-9 works offline.** Session 10 shows PostgreSQL; it works offline too if it is installed before class.

## The story so far, and where we go

This topic is the middle of the story **"How do we keep data safe and shared?"**

| Step | Tool | Like... |
|---|---|---|
| 1 | Paper book | The cooperative's register book, the market sales exercise book |
| 2 | Spreadsheet (topic 03) | The same book, but it adds up by itself |
| 3 | **Database (this topic)** | A register book with a **clerk who checks every line** and that **many people can use at once** |
| 4 | Storage bucket (topic 05) | The **store room / silo**. Photos, videos and documents go there. The register only writes the **sack's label number**. |

At the end of topic 03, learners saw what goes wrong with a shared spreadsheet: `John`, `JOHN` and `john ` for the same man, empty cells, a phone number that lost its `0`, two people saving different copies, no link between the members sheet and the contributions sheet. **A database fixes these with rules and links.**

## Big idea for the trainer

| They know | We connect it to |
|---|---|
| The cooperative register book | A **table** |
| One line in the register | A **row** (record) |
| The column headings: Name, Village, Phone | **Columns** (fields) |
| The member number written on the card | **Primary key** |
| The contributions book that writes "M004" instead of the full name | **Foreign key** (a link) |
| Writing a member's details once, on their member card, and only the number everywhere else | **Normalisation**: "one fact, one place" |
| Sharing 7 sacks among 2 families: 3 each, 1 left over | Whole-number division `7/2 = 3` and remainder `7 % 2 = 1` (Basic Maths) |
| The treasurer who refuses a payment with no name | **Constraints** (rules) |
| Asking the secretary "who paid in March?" | A **query** (`SELECT`) |
| Photocopying the register and keeping it at home | **Backup** |
| A Python `if` and a list | `WHERE` and the rows that come back |

## Key words

Learners should use these correctly by the end (from the plan): **table, row / record, column / field, data type, primary key, foreign key, query, SQL, join, constraint, normalisation, anomaly** (we say "problem" in class), **1NF / 2NF / 3NF, backup**. Write each one on a card on the wall the first time it is used.

## Goals: at the end, learners can DO this

1. Explain in their own words why a cooperative with many users needs a database instead of one shared spreadsheet (one shared truth, rules, links, many users, fast search).
2. Name the parts: table, row (record), column (field), data type, primary key, foreign key.
3. Open **DB Browser for SQLite**, create a database file, and create tables with `CREATE TABLE`, choosing a sensible type for each column (TEXT, INTEGER, REAL, a date as TEXT `YYYY-MM-DD`, yes/no as INTEGER 0/1).
4. Add rows with `INSERT`, and press **Write Changes** to save.
5. Ask questions with `SELECT ... WHERE ... ORDER BY ... LIMIT`, and search names with `=`, `LIKE`, `%` and `_`. Explain that `LIKE` ignores capitals in SQLite but not in PostgreSQL, where you use `ILIKE` or `LOWER()`.
6. Count and add up with `COUNT`, `SUM`, `AVG`, `MIN`, `MAX`, `GROUP BY` and `HAVING` (e.g. total contributions per member, per village, per month), and divide correctly (`7/2` gives 3 in SQLite; `7/2.0` gives 3.5; `%` gives the remainder; dividing by 0 gives NULL in SQLite but an error in PostgreSQL).
7. Explain why the same fact must not be written in many places (update, insert and delete problems), and split a flat, messy table into well-designed tables (1NF, 2NF, 3NF): "one fact, one place"; "the key, the whole key, and nothing but the key".
8. Link two tables (members and contributions) with a foreign key, and combine them with `JOIN` (and `LEFT JOIN` to find members who have not paid).
9. Use constraints (`PRIMARY KEY`, `NOT NULL`, `UNIQUE`, `CHECK`, `REFERENCES`) to stop bad data, and read the error message the database gives.
10. Change and remove data safely: **back up first**, run a `SELECT` with the same `WHERE` first, then `UPDATE` / `DELETE` with `WHERE`.
11. Import a CSV file made in the spreadsheet topic into a table with rules.
12. Run a short Python program that asks the database a question (the app asks, the database answers).
13. Describe PostgreSQL as the "big shared" database used behind real apps, and say what changes (`ILIKE`, real `DATE` and `BOOLEAN` types, many users over a network).

## Outcomes and where they are taught

The codes come from [LEARNING-PLAN.md](../../LEARNING-PLAN.md), section "4 · Databases". Use them on the tick-sheet below.

| Code | Learners can... | Taught in sessions | Checked by (assessment task) |
|---|---|---|---|
| DB1 | Explain why a database: one shared truth, rules, many users at once, fast search | **1**, 9, 10 | 14 (spoken), final check |
| DB2 | Design a table with the right types (text, integer, decimal, date, true/false) and a primary key | **2**, 6, 10 | 2, 3 |
| DB3 | Link two tables with a foreign key (members ↔ contributions) and explain one-to-many | 5, 6, **7** | 7, 8, 9 |
| DB4 | Write `CREATE TABLE`, `INSERT` and `SELECT … WHERE … ORDER BY … LIMIT` in SQLite | **2**, **3** | 2, 3, 4 |
| DB5 | Search text with `=`, `LIKE`, `ILIKE` (PostgreSQL), `%` and `_`; know SQLite's `LIKE` ignores capitals | **3**, 10 | 5 |
| DB6 | Summarise with `COUNT`, `SUM`, `AVG`, `GROUP BY`; combine tables with `JOIN` | **4**, **7** | 6, 7, 8, 12 |
| DB7 | Change data safely: back up, then `UPDATE` / `DELETE` always with `WHERE` | **8** | 10 |
| DB8 | Protect data with `NOT NULL`, `UNIQUE`, `CHECK` | 2, **8** | 9 |
| DB9 | Normalise a messy table: spot repeated data and split it into linked tables | **5**, **6** | 11, final check |
| DB10 | Explain the update, insert and delete problems that duplication causes | **5**, 6 | 11, final check |
| DB11 | Explain 1NF, 2NF, 3NF in plain words, and when a little duplication is fine | 5, **6** | 11, final check |
| DB12 | Import a CSV from the spreadsheet topic, and explain how an app asks a database for data | **9**, 10 | 15, final check |

**Bold** = the main session for that outcome.

## Sessions

10 sessions, 75-90 minutes each, the same number as the plan (two of them on normalisation). Best pace: 2 sessions per week. The final check (below) fits in session 10 if the project was done as homework; otherwise give it one extra session.

| # | File | Topic | Outcomes | Videos | Time | Internet? |
|---|---|---|---|---|---|---|
| 1 | [session-01-why-databases.md](session-01-why-databases.md) | From register book and spreadsheet to database | DB1 | 4.1 | 75 min | No |
| 2 | [session-02-tables-keys-and-types.md](session-02-tables-keys-and-types.md) | Tables, keys, types; `CREATE TABLE`, `INSERT` | DB2, DB4, DB8 | 4.2 | 90 min | No |
| 3 | [session-03-asking-questions-select.md](session-03-asking-questions-select.md) | `SELECT`, `WHERE`, `ORDER BY`, `LIMIT`, `=` vs `LIKE` vs `ILIKE` | DB4, DB5 | 4.4, 4.5 | 90 min | No |
| 4 | [session-04-counting-and-totals.md](session-04-counting-and-totals.md) | `COUNT`, `SUM`, `AVG`, `GROUP BY`, `HAVING`; dividing, `%`, divide by 0 | DB6 | 4.6 | 90 min | No |
| 5 | [session-05-normalisation-one-fact-one-place.md](session-05-normalisation-one-fact-one-place.md) | Normalisation 1: why repeating facts hurts; 1NF; one-to-many and many-to-many | DB3, DB9, DB10, DB11 | 4.10, 4.11 | 90 min | No |
| 6 | [session-06-normalisation-2nf-3nf-and-build.md](session-06-normalisation-2nf-3nf-and-build.md) | Normalisation 2: 2NF, 3NF; build the tables in SQLite and join them back | DB2, DB3, DB9, DB10, DB11 | 4.12 | 90 min | No |
| 7 | [session-07-links-between-tables-join.md](session-07-links-between-tables-join.md) | Foreign keys, `JOIN`, `LEFT JOIN` | DB3, DB6 | 4.3, 4.7 | 90 min | No |
| 8 | [session-08-rules-changes-and-backups.md](session-08-rules-changes-and-backups.md) | Constraints, `UPDATE`, `DELETE`, backups | DB7, DB8 | 4.8, 4.9 | 90 min | No |
| 9 | [session-09-import-csv-and-python.md](session-09-import-csv-and-python.md) | Import the spreadsheet CSV; Python asks the database | DB12, DB1 | (revise 4.4, 4.9) | 90 min | No |
| 10 | [session-10-postgresql-and-project.md](session-10-postgresql-and-project.md) | A look at PostgreSQL; project, final check | DB5, DB1, DB12, all (check) | (revise all) | 90 min | Optional |

Video scripts for 4.1-4.12 are in [../videos/video-scripts.md](../videos/video-scripts.md). Show a video at the start of its session (as the hook) or at the end (as revision), and give it as homework on a shared phone.

## Prerequisites

The plan asks for these outcomes first:

- **Spreadsheets:** SS1 (phone numbers stay text), SS7 (`COUNTIF`, `SUMIF`), SS9 (cleaning names with `TRIM`, `LOWER`), SS14 (data validation) and SS16 (save as `.csv`; why a spreadsheet stops being enough). Learners bring the cooperative **members** and **contributions** sheets from the capstone (`coop-ledger.ods`), saved as `members.csv` and `contributions.csv`.
- **Programming:** PR2 (sequence, loops, if/else, variables), plus Python `input()`, `print()` and lists for session 9.
- **Basic Maths:** averages, percentages, division by zero ("you cannot share 7 sacks among 0 people") and the remainder (modulo).
- **Computer Basics:** files and folders, text vs numbers (`"1"` vs `1`), capitals, and the first look at `=`, `LIKE`, `ILIKE`, `%`, `_` (the Computer Basics session on text, numbers and capitals).

## Materials

**Software (install before session 1, from a USB stick if there is no internet):**

| Software | Where | Notes |
|---|---|---|
| **DB Browser for SQLite** | sqlitebrowser.org (Windows installer or "portable" zip; macOS dmg). Ubuntu/Debian: `sudo apt install sqlitebrowser` | Free, works offline. Main tool for this topic. |
| **Python 3** | Already installed from topic 02 | The `sqlite3` module comes with Python. Nothing extra to install. |
| **LibreOffice Calc** | Already installed from topic 03 | To look at the CSV files. |
| PostgreSQL + pgAdmin (optional, session 10) | postgresql.org/download | Only on the trainer laptop. Install before class. |

**Files (trainer prepares on a USB stick):**

- `coop.db`: the ready-made cooperative database. Make it once: create a new database in DB Browser, paste the **starter script** from the handout [DB Browser step by step](../handouts/db-browser-step-by-step.md), section 9, press F5, then **Write Changes**. Copy it to every laptop into **Documents/coop/**.
- `members.csv` and `contributions.csv` from the spreadsheet topic's capstone session (the co-op ledger and CSV), used here in session 9. A copy of the content is in session 9 so you can make them again if needed.
- `coop-flat.csv`: the messy "everything in one sheet" file for the normalisation sessions (5 and 6). Its exact text is in session 5. (The [normalisation worked example](../handouts/normalisation-worked-example.md) handout practises the same steps on a different sheet: water-point repairs.)
- `coop-test-flat.csv`: the bigger messy file for the **final check** (15 payment rows). Its exact text is in the final check section below.

**Paper (for the unplugged fallback, used in every session):**

- A real or pretend **register book** (exercise book with ruled columns).
- **Row cards:** index cards or cut paper, one card = one row. Make one card per member (8) and one per contribution (15) from the starter data. Write the member number big in the top right corner.
- String or wool (to show links), clothes pegs or paper clips.
- Marker pens, flip chart or chalkboard.
- Handouts, printed large (at least 14 pt).

## Handouts

| Handout | Use in sessions |
|---|---|
| [SQL cheat sheet](../handouts/sql-cheat-sheet.md) | 2-10, and keep for later |
| [DB Browser step by step](../handouts/db-browser-step-by-step.md) | 1-9 (section 9 is the starter script) |
| [Normalisation worked example](../handouts/normalisation-worked-example.md) | 5-6, and homework after them |
| [Practice exercises with answers](../handouts/practice-exercises-with-answers.md) | Homework after sessions 2-4 and 7-9, and revision before session 10 |

## The cooperative data used everywhere

**Tumaini Farmers Cooperative** (made-up). Money is in "local money" units. Phone numbers are made up.

**members**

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

**contributions** (15 rows in 2026; M008 has not paid yet, on purpose)

| contribution_id | member_no | paid_on | amount | method |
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

Useful facts for checking answers: 15 payments, total **6500**; cash 8 payments = 2800; mobile money 7 payments = 3700; Riverside 3600, Hillside 1900, Valley 1000. Totals per member: M001 1500, M002 1500, M004 1500, M003 600, M007 600, M006 400, M005 400, M008 0.

## Assessment (practical tasks)

Watch each learner (or pair) do these on a laptop. Tick when done without help. Paper version: the same tasks written on paper with the row cards. Tasks 1-15 can be ticked during the sessions; the **final check** below is the end-of-topic test from the plan ("How we check").

| # | Task | Pass when... | Outcome |
|---|---|---|---|
| 1 | Open `coop.db` in DB Browser and find all members from Valley using the filter box | Shows Grace Mwangi and Joseph Tembo | (tool skill) |
| 2 | Write `CREATE TABLE` for a `water_points` table (id, name, village, working yes/no) with sensible types and a primary key | Runs with no error; working is INTEGER 0/1 | DB2, DB4 |
| 3 | `INSERT` 3 rows and save with Write Changes | Rows still there after closing and opening again | DB2, DB4 |
| 4 | Show members who joined on or after 1 June 2024, newest first | Samuel Mensah, Esther Njeri | DB4 |
| 5 | Find everyone whose name starts with "jo", typed in small letters. Then say what changes in PostgreSQL | John Banda, Joseph Tembo; "In PostgreSQL use `ILIKE` or `LOWER()`" | DB5 |
| 6 | Total paid by each member, biggest first | Three members on 1500 at the top | DB6 |
| 7 | List names with their payments using `JOIN` | Names appear, not only member numbers | DB3, DB6 |
| 8 | Find members who have paid nothing | Samuel Mensah | DB3, DB6 |
| 9 | Show what happens when you try to add a payment of `-50` or for member `M099` | Learner reads the error and says which rule refused it | DB3, DB8 |
| 10 | Back up `coop.db`, then change one phone number with `UPDATE ... WHERE` | Backup file exists with a date in its name; the `SELECT` was run first; only one row changed | DB7 |
| 11 | Given a flat sheet with `crop1`, `crop2`, `crop3` columns and the member's name and district on every payment row, split it into tables on paper | Draws members, villages, crops, member_crops, contributions with their keys; names one problem the split fixes; says "one fact, one place" | DB9, DB10, DB11 |
| 12 | Explain why `SELECT 6500 / 8` gives 812 in SQLite, and fix it | "Both are whole numbers, so it does whole-number division." `6500 * 1.0 / 8` → 812.5; `6500 % 8` → 4 left over | DB6 |
| 13 | Explain: "Where would we keep a photo of Peter's maize?" | "In the bucket (store room). The database keeps its key/label, like `farmers/M004/2026-12-22-maize.jpg`." | (bridge to topic 05) |
| 14 | "Why does a co-op with 5 clerks need a database, not one shared spreadsheet?" (spoken) | Gives at least 3 of: one shared truth, rules that stop bad data, many users at once, links between tables, fast search | DB1 |
| 15 | Import `members.csv` into a table with rules (waiting-room way), then explain how a phone app gets a member's total | 8 rows arrive with phones keeping their `0`; "The app asks a program on a server, that program asks the database, the answer comes back" | DB12 |

## Final check: normalise and query the co-op data (from "How we check")

This is the end-of-topic test from the plan. Learners work in pairs, then each learner answers the spoken questions alone. Allow about 60 minutes.

**What the learners get:** the co-op ledger as one flat, messy file, `coop-test-flat.csv`. Every row is one payment; the member's name and phone are repeated on every row; crops are in `crop1/crop2/crop3` columns. Save this text (UTF-8) in **Documents/coop**:

```
contribution_id,member_no,full_name,village,phone,joined,crop1,acres1,crop2,acres2,crop3,acres3,paid_on,amount,method
1,M001,Amina Okello,Riverside,0700000101,2024-01-15,maize,2,beans,1,,,2026-01-10,500,cash
2,M002,John Banda,Hillside,0700000102,2024-01-15,maize,3,,,,,2026-01-12,500,mobile money
3,M003,Grace Mwangi,Valley,0700000103,2024-02-03,tomatoes,0.5,beans,1,maize,1,2026-01-15,300,cash
4,M004,Peter Phiri,Riverside,0700000104,2024-03-10,maize,4,cassava,1,,,2026-02-05,500,mobile money
5,M001,Amina Okello,Riverside,0700000101,2024-01-15,maize,2,beans,1,,,2026-02-10,500,cash
6,M005,Mary Achieng,Hillside,0700000105,2024-03-10,beans,1.5,,,,,2026-02-20,200,cash
7,M002,John Banda,Hillside,0700000102,2024-01-15,maize,3,,,,,2026-03-08,500,mobile money
8,M006,Joseph Tembo,Valley,0700000106,2024-05-21,cassava,2,maize,1,,,2026-03-15,400,mobile money
9,M007,Esther Njeri,Riverside,0700000107,2024-06-02,maize,1,beans,0.5,,,2026-04-02,300,cash
10,M001,Amina Okello,Riverside,0700000101,2024-01-15,maize,2,beans,1,,,2026-04-11,500,mobile money
11,M003,Grace Mwangi,Valley,0700000103,2024-02-03,tomatoes,0.5,beans,1,maize,1,2026-05-06,300,cash
12,M004,Peter Phiri,Riverside,0700000104,2024-03-10,maize,4,cassava,1,,,2026-06-18,1000,mobile money
13,M007,Esther Njeri,Riverside,0700000170,2024-06-02,maize,1,beans,0.5,,,2026-07-01,300,mobile money
14,M005,Mary Achieng,Hillside,0700000105,2024-03-10,beans,1.5,,,,,2026-08-09,200,cash
15,M002,John Banda,Hillside,0700000102,2024-01-15,maize,3,,,,,2026-09-14,500,cash
```

The mistake on row 13 (Esther's phone `0700000170`) is on purpose. Samuel Mensah (M008) is not in the file: he has not paid, so the flat sheet had nowhere to write him.

**Step 1: normalise on paper (DB9, DB10, DB11).** Pairs draw the tables, their keys and the strings between them. Pass when they show:

| Table | Key | Columns |
|---|---|---|
| members | member_no | full_name, village, phone, joined |
| crops | crop_id | crop_name |
| member_crops | member_no + crop_id | acres |
| contributions | contribution_id | member_no (foreign key), paid_on, amount, method |

Ask each learner one "why" question: "Why is the phone not in contributions?" (update problem: it would be repeated on every payment), "Why not `crop1, crop2, crop3`?" (1NF: one value per box, no repeating columns), "Why is `acres` in member_crops?" (it depends on the whole key, the member **and** the crop: 2NF). A `villages` table with a district is a correct extra (3NF), not a mistake.

**Step 2: build the tables with keys and rules (DB2, DB3, DB8).** New database `coop-test.db`. Learners write the `CREATE TABLE` commands themselves. A good answer:

```sql
CREATE TABLE members (
  member_no TEXT PRIMARY KEY,
  full_name TEXT NOT NULL,
  village   TEXT,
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

**Step 3: import the data (DB12).** **File → Import → Table from CSV file** → `coop-test-flat.csv` → table name `flat` (the waiting room) → tick **Column names in first line** → **OK**. Check `SELECT phone FROM flat;` still shows the first `0`. Then the trainer gives this **move script** on a card (it is the same as the optional part of session 6; learners do not have to write it):

```sql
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
```

The first command stops with **`UNIQUE constraint failed: members.member_no`**, and nothing after it runs. Pass when the learner finds the cause (`SELECT DISTINCT member_no, phone FROM flat WHERE member_no = 'M007';` shows two phones), decides the right one ("ask Esther": `0700000107`), fixes it with `UPDATE flat SET phone = '0700000107' WHERE member_no = 'M007';` and runs the whole move script again. Then `DROP TABLE flat;` and **Ctrl+S**. Check: members 7, crops 4, member_crops 13, contributions 15, `SUM(amount)` 6500.

**Step 4: a new member (DB10).** "Samuel Mensah, M008, Hillside, 0700000108, joined 2024-08-19, joins today. Add him." Pass when the `INSERT INTO members ...` works with no payment row: "the insert problem is gone".

**Step 5: five spoken questions (DB4, DB5, DB6).** Read each question aloud. The learner writes and runs the SQL alone. Any correct SQL passes; these are tested answers:

| # | Spoken question | One good answer | Result |
|---|---|---|---|
| 1 | "Who paid nothing in March?" | `SELECT full_name FROM members WHERE member_no NOT IN (SELECT member_no FROM contributions WHERE paid_on BETWEEN '2026-03-01' AND '2026-03-31') ORDER BY full_name;` | Amina Okello, Esther Njeri, Grace Mwangi, Mary Achieng, Peter Phiri, Samuel Mensah |
| 2 | "Who grows beans?" | `SELECT m.full_name FROM member_crops AS mc JOIN members AS m ON mc.member_no = m.member_no JOIN crops AS cr ON mc.crop_id = cr.crop_id WHERE cr.crop_name = 'beans';` | Amina Okello, Grace Mwangi, Mary Achieng, Esther Njeri (any order) |
| 3 | "How much did each village pay?" | `SELECT m.village, SUM(c.amount) AS total FROM contributions AS c JOIN members AS m ON c.member_no = m.member_no GROUP BY m.village ORDER BY total DESC;` | Riverside 3600, Hillside 1900, Valley 1000 |
| 4 | "Which members paid 1000 or more in total?" | `SELECT m.full_name, SUM(c.amount) AS total FROM contributions AS c JOIN members AS m ON c.member_no = m.member_no GROUP BY m.member_no HAVING SUM(c.amount) >= 1000;` | Amina Okello, John Banda, Peter Phiri (1500 each) |
| 5 | "Find everyone whose name starts with `jo`, however it is typed." | `SELECT full_name FROM members WHERE LOWER(full_name) LIKE 'jo%';` (or `LIKE 'jo%'` in SQLite, with "in PostgreSQL I would use `ILIKE`") | John Banda, Joseph Tembo |

Question 1 also works as a `LEFT JOIN`: `... FROM members AS m LEFT JOIN contributions AS c ON c.member_no = m.member_no AND c.paid_on BETWEEN '2026-03-01' AND '2026-03-31' WHERE c.contribution_id IS NULL`. Watch for the common mistake of putting the March condition in `WHERE`: then the answer is empty.

**Paper version:** steps 1 and 4 on paper as written; for steps 3 and 5, the learner writes the SQL on paper and works out the answer with the row cards.

## Tick-sheet

One row per learner. Tick (✓) an outcome when the learner has **shown** it (a task above, or the final check), not when they watched it. Write the date.

| Learner | DB1 | DB2 | DB3 | DB4 | DB5 | DB6 | DB7 | DB8 | DB9 | DB10 | DB11 | DB12 | Final check passed |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| | | | | | | | | | | | | | |
| | | | | | | | | | | | | | |
| | | | | | | | | | | | | | |
| | | | | | | | | | | | | | |
| | | | | | | | | | | | | | |
| | | | | | | | | | | | | | |
| | | | | | | | | | | | | | |
| | | | | | | | | | | | | | |

## Common difficulties (and what to do)

| Difficulty | What to do |
|---|---|
| Forgets the `;` or the quotes around text | "Text goes in single quotes, like a name tag: `'Riverside'`. Numbers have no quotes." Keep the cheat sheet open. |
| Uses double quotes `"Riverside"` | SQLite sometimes accepts it, but other databases read `"..."` as a column name. Always use single quotes `'...'` for text. |
| Forgets **Write Changes**; data is gone next time | Make it a class chant: "Run, check, **Ctrl+S**." |
| "Database is locked" from Python | DB Browser still has unsaved changes. Press Write Changes (or Revert) or close DB Browser, then run Python again. |
| Error messages look scary | Read them aloud together. They are the clerk saying *why* he refused. Practise this on purpose in session 8. |
| `UPDATE` or `DELETE` without `WHERE` changes every row | Always back up first. Always run the `SELECT` with the same `WHERE` first. If it happens: **Revert Changes** (before Write Changes), or copy the backup back. |
| Confused that `LIKE` ignored capitals here, but Computer Basics said it "still checks capitals" | Both are true. It depends on the database: SQLite's `LIKE` ignores capitals (for A-Z only); PostgreSQL's `LIKE` checks them. "Never assume. Test with `John` and `john`." |
| Phone number lost its `0` | It was typed without quotes, so it was read as a number first. Use `'0700000101'`. |
| Mixed-up join columns | Draw the two tables on the board with string between the matching member numbers. |
| Splitting tables feels like extra work ("the flat sheet was easier!") | Do the update-problem game: change a phone on 1 card vs on 6 cards. Then show the JOIN that glues the tables back in one query. |
| `AVG` is right but their own `SUM(amount) / COUNT(*)` gives a whole number | Both numbers are whole, so SQLite drops the part after the point (Basic Maths: whole-number division). Multiply by `1.0` first. |
| Slow readers | Pair them with a strong reader as navigator; the trainer reads the SQL aloud word by word: "SELECT (show me) full_name FROM (from the book) members WHERE (only if) village is Riverside." |
| Phones lost their `0` after a CSV import, but the CSV file had it | Some DB Browser versions guess a number type for a column of digits. Make the waiting-room table yourself with every column TEXT, then import into it (session 9, trainer tips). |
| "Who paid nothing in March?" gives an empty answer | The March condition was put in `WHERE` after a `LEFT JOIN`, which throws away the empty rows. Use `NOT IN (SELECT member_no FROM contributions WHERE ...)`, or put the date condition inside `ON`. |
| Confuses "primary key" and "foreign key" | Primary key = the number on **this** card (it names the row). Foreign key = a number that points to **another** card (the string). |
| Thinks normalisation means "never repeat anything, even in a report" | Store each fact once; reports, exports and views may repeat, because they are made fresh from the true copy (session 6). |
