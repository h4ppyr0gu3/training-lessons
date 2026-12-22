# Session 10: The Big Shared Database (PostgreSQL), Project and Practical Test

**Time:** 90 minutes (plus project time if you can give a second session) · **Internet:** not needed if PostgreSQL is installed on the trainer laptop before class · **Handouts:** [SQL cheat sheet](../handouts/sql-cheat-sheet.md) (section 9), [Practice exercises with answers](../handouts/practice-exercises-with-answers.md) (revision) · **Videos:** revise any ([scripts](../videos/video-scripts.md))

## Objectives

By the end, each learner can:

1. Say what is the same and what is different between SQLite and PostgreSQL. **(DB1)**
2. Read a PostgreSQL `CREATE TABLE` with real `DATE`, `BOOLEAN`, `NUMERIC` and an automatic ID. **(DB2)**
3. Use `ILIKE` (or `LOWER()`) in PostgreSQL to ignore capitals. **(DB5)**
4. Build a small database for a livelihood project, with 2 linked tables, rules, and 5 useful queries. **(DB2, DB3, DB6, DB8)**
5. Pass the practical test: the overview's assessment tasks 1-15 and the final check. *(all)*
6. Explain where photos go: not in the database, but in a storage bucket, with the database keeping the file's key. *(bridge to topic 05)*

## Materials

- Learner laptops with DB Browser and `coop.db`
- Trainer laptop with **PostgreSQL** and **pgAdmin 4** installed (free, from postgresql.org; install before class, with internet or from a USB stick), projector if possible
- Paper for project designs; the row cards and string
- Assessment tasks and tick-sheet (from the overview), one copy per learner
- For the final check: `coop-test-flat.csv` on every laptop in **Documents/coop** (text in the overview), and the **move script** printed on cards

## Timed plan

| Time | What happens |
|---|---|
| 0-10 min | Warm-up (hands on): 5 quick SQL questions on coop.db, against the clock |
| 10-30 min | PostgreSQL demo at the front (or on the board) |
| 30-40 min | Talk: where do photos go? (bridge to topic 05) |
| 40-75 min | Project work in groups (or practical test, if the project was done as homework) |
| 75-90 min | Groups show their database; check for understanding |

## Trainer script and activities

### Warm-up (laptops, 10 min)

Open `coop.db`, **Execute SQL**. First group to finish all 5 correctly wins.

| # | Question | Answer |
|---|---|---|
| 1 | How many members live in Riverside? | `SELECT COUNT(*) FROM members WHERE village = 'Riverside';` → 3 |
| 2 | Total paid in February 2026? | `SELECT SUM(amount) FROM contributions WHERE paid_on BETWEEN '2026-02-01' AND '2026-02-28';` → 1200 |
| 3 | Name of the member who paid the biggest single amount? | `SELECT m.full_name FROM contributions AS c JOIN members AS m ON c.member_no = m.member_no ORDER BY c.amount DESC LIMIT 1;` → Peter Phiri |
| 4 | Members whose name contains `ach` (any capitals)? | `SELECT full_name FROM members WHERE full_name LIKE '%ach%';` → Mary Achieng |
| 5 | Who has not paid? | LEFT JOIN query from session 7 → Samuel Mensah |

### PostgreSQL: the big shared database (20 min)

> "SQLite is a database in **one file**. Perfect for one laptop, one phone, one small program. Your phone has many SQLite files inside it right now: apps use it to keep their data."

> "But a cooperative app with 50 clerks typing at the same time, or a mobile money company, needs a database that runs on a **server**, a computer that is always on, and that many people use **at the same time** over a network. **PostgreSQL** (say 'post-gress') is a free one used by very many real apps and websites. Others you may hear of: MySQL, MariaDB, Microsoft SQL Server, Oracle. They all speak SQL, with small differences."

| | SQLite | PostgreSQL |
|---|---|---|
| Where it lives | One file (`coop.db`) | A server program; you connect to it |
| Users at once | One writer at a time | Many people writing at the same time |
| How you open it | DB Browser, Python `sqlite3` | `psql` (typing window), **pgAdmin** (with menus), Python `psycopg` |
| Login | None, whoever has the file | User name and password |
| Dates | TEXT `'2026-03-15'` | Real `DATE` type; it refuses `'2026-02-30'` |
| Yes/No | INTEGER 0/1 | Real `BOOLEAN`: `true` / `false` |
| Money with cents | INTEGER cents or REAL | `NUMERIC(10,2)`: exact |
| Automatic number | `INTEGER PRIMARY KEY` | `GENERATED ALWAYS AS IDENTITY` (older: `SERIAL`) |
| `LIKE` | Ignores capitals (A-Z) | **Checks** capitals |
| `ILIKE` | Does not exist | Ignores capitals |
| Types | Flexible (unless `STRICT`) | Strict: wrong type is refused |
| Grouping | Lets you be sloppy | Every plain column in SELECT must be in GROUP BY (or you group by that table's primary key) |
| `7 / 2` and `7 % 2` | 3 and 1 | 3 and 1 (the same) |
| `7 / 0` | NULL (empty), no error | **Error:** `division by zero` |

**Demo on the trainer laptop (pgAdmin):**

1. Open **pgAdmin 4**. On the left: **Servers → PostgreSQL** (enter the password the trainer chose at install).
2. Right-click **Databases → Create → Database...** Name: `coop` → **Save**.
3. Click `coop`, then menu **Tools → Query Tool**.
4. Paste and run (▶ or **F5**):

```sql
-- PostgreSQL
CREATE TABLE members (
  member_no TEXT PRIMARY KEY,
  full_name TEXT NOT NULL,
  village   TEXT,
  phone     TEXT,
  joined    DATE
);

CREATE TABLE contributions (
  contribution_id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  member_no TEXT NOT NULL REFERENCES members(member_no),
  paid_on   DATE NOT NULL,
  amount    NUMERIC(10,2) CHECK (amount > 0),
  method    TEXT CHECK (method IN ('cash', 'mobile money'))
);

INSERT INTO members (member_no, full_name, village, phone, joined) VALUES
('M001', 'Amina Okello', 'Riverside', '0700000101', '2024-01-15'),
('M002', 'John Banda',   'Hillside',  '0700000102', '2024-01-15'),
('M006', 'Joseph Tembo', 'Valley',    '0700000106', '2024-05-21');

INSERT INTO contributions (member_no, paid_on, amount, method) VALUES
('M001', '2026-01-10', 500, 'cash'),
('M002', '2026-01-12', 500, 'mobile money');
```

5. A real yes/no type. Paste and run:

```sql
CREATE TABLE water_points (
  point_id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name     TEXT NOT NULL UNIQUE,
  working  BOOLEAN NOT NULL DEFAULT true
);

INSERT INTO water_points (name) VALUES ('Riverside borehole');
INSERT INTO water_points (name, working) VALUES ('Hillside tap', false);

SELECT name FROM water_points WHERE working;
```

Result: **Riverside borehole**. "No `= 1` needed: `working` is already true or false. The borehole got `true` by itself (DEFAULT)." Then try `INSERT INTO water_points (name, working) VALUES ('Valley well', 2);` → error: `column "working" is of type boolean but expression is of type integer`. "In SQLite we needed a CHECK rule for this. Here the type itself is the rule." (pgAdmin shows `true`/`false`; `psql` shows `t`/`f`.)

6. Show the differences live:

| Run this (PostgreSQL) | Result | Say |
|---|---|---|
| `SELECT full_name FROM members WHERE full_name LIKE 'jo%';` | **0 rows** | "In PostgreSQL, LIKE checks capitals. `jo` is not `Jo`." |
| `SELECT full_name FROM members WHERE full_name ILIKE 'jo%';` | John Banda, Joseph Tembo | "ILIKE: I for *insensitive*, it ignores capitals." |
| `SELECT full_name FROM members WHERE LOWER(full_name) LIKE 'jo%';` | John Banda, Joseph Tembo | "LOWER works in every database." |
| `INSERT INTO members (member_no, full_name, joined) VALUES ('M020', 'Test', '2026-02-30');` | Error: date/time field value out of range | "A real DATE type knows February has no 30th. SQLite would have accepted the text." |
| `SELECT member_no, paid_on, amount FROM contributions;` | amounts show as `500.00` | "NUMERIC(10,2): always 2 decimal places, exact." |
| `SELECT 7 / 2, 7 % 2, 7 / 2.0;` | `3`, `1`, `3.5000000000000000` | "Same as SQLite: whole numbers give a whole answer (Basic Maths)." |
| `SELECT 7 / 0;` | Error: `division by zero` | "SQLite quietly gave NULL. PostgreSQL stops and tells you. A spreadsheet shows `#DIV/0!`." |

7. Also show `psql` if time allows (Windows: **SQL Shell (psql)** from the Start menu; Ubuntu: `sudo -u postgres psql`). Useful commands: `\l` list databases, `\c coop` connect, `\dt` list tables, `\d members` describe a table, `\q` quit.

**Optional (trainer, if time allows): the same CSV files go into PostgreSQL (DB12).** In `psql`, make a new database (`CREATE DATABASE coop_full;` then `\c coop_full`), run the two `CREATE TABLE` commands from step 4 (not the INSERTs), then:

```sql
\copy members FROM 'members.csv' WITH (FORMAT csv, HEADER true)

CREATE TABLE contributions_import (contribution_id TEXT, member_no TEXT, paid_on TEXT, amount TEXT, method TEXT);
\copy contributions_import FROM 'contributions.csv' WITH (FORMAT csv, HEADER true)

INSERT INTO contributions (member_no, paid_on, amount, method)
SELECT member_no, paid_on::date, amount::numeric, method
FROM contributions_import
ORDER BY contribution_id::integer;

DROP TABLE contributions_import;
SELECT COUNT(*), SUM(amount) FROM contributions;
```

Result: `COPY 8`, `COPY 15`, `INSERT 0 15`, and then **15, 6500.00**. "The same two CSV files from the spreadsheet, the same waiting-room idea, now in the big database." Notes: start `psql` in the folder that holds the CSV files, or write the full path in the quotes (on Windows use `/`, for example `'C:/Users/trainer/Documents/coop/members.csv'`). On Ubuntu, `sudo -u postgres psql` runs as the `postgres` user, who may not be allowed to read your Documents folder: copy the two CSV files to `/tmp` first and use `'/tmp/members.csv'`. `\copy` is a `psql` command, so it has no `;` and does not work in pgAdmin's Query Tool (pgAdmin has its own **Import/Export Data...** window on a table's right-click menu). We leave out `contribution_id` because the table makes its own numbers (`GENERATED ALWAYS`); in a new, empty table they come out 1 to 15 again, in the same order.

> "The SQL you learned works here: SELECT, WHERE, ORDER BY, GROUP BY, JOIN, UPDATE, DELETE. Only small things change. In the Docker topic (09), you will start PostgreSQL in one command, and an app will talk to it."

**No PostgreSQL laptop?** Draw the comparison table on the board and run the LIKE / ILIKE example with the name cards: "PostgreSQL rules: capitals count."

### Where do photos go? (10 min, bridge to topic 05)

> "The cooperative now wants a photo of each farmer's crop, to see disease early. And scanned delivery receipts (PDF). And voice notes from farmers who don't write. Shall we put the photos **inside** the database?"

Let learners guess. Then:

> "A database row is small, like one line in the register. A phone photo is big: hundreds or thousands of times bigger than a whole member row. A video is much bigger still. If we stuff photos into the register book, the book becomes too heavy to carry, slow to search, and slow to back up.
> So we do what the cooperative already does with maize. The sacks are **not** kept inside the register book. They are kept in the **store room**, the silo. Each sack has a **label number** painted on it. The register writes: 'Peter Phiri, M004, sack number 42, maize, 22 December'. To find the sack, read the register, then walk to the store and look for label 42."

| Cooperative | Computer |
|---|---|
| Register book | Database (`coop.db`) |
| Store room / silo | **Storage bucket** (topic 05) |
| Sack | The photo file |
| Label number painted on the sack | The file's **key**, like `farmers/M004/2026-12-22-maize.jpg` |
| Line in the register with the label number | A row in a **photos** table |

On the board, the table we will make in topic 05 (SQLite):

```sql
CREATE TABLE photos (
  photo_id   INTEGER PRIMARY KEY,
  member_no  TEXT NOT NULL REFERENCES members(member_no),
  object_key TEXT NOT NULL UNIQUE,
  taken_on   TEXT,
  crop       TEXT,
  note       TEXT
);

INSERT INTO photos (member_no, object_key, taken_on, crop, note)
VALUES ('M004', 'farmers/M004/2026-12-22-maize.jpg', '2026-12-22', 'maize', 'Leaves turning yellow');
```

> "One member, many photos: one-to-many again, with a foreign key. The photo itself lives in the bucket called `coop-photos`. The database only keeps its key, its 'label number'. Next topic: we build the store room."

### Project (groups, 35 min; continue as homework or in an extra session)

Each group chooses one project from their lives. They design on paper first, then build in DB Browser in a new file (e.g. `Documents/coop/market.db`).

| Project | Table 1 (the "one") | Table 2 (the "many") |
|---|---|---|
| **Market sales** (from the spreadsheet topic) | `crops` (crop_id, name, unit) | `sales` (sale_id, sale_date, crop_id, kg, price_per_kg, buyer) |
| **Cooperative deliveries** | `members` (use coop.db) | `deliveries` (delivery_id, member_no, delivered_on, crop, kg, grade) |
| **Water points** | `water_points` (point_id, name, village, working) | `repairs` (repair_id, point_id, repaired_on, problem, cost) |
| **School fees** | `pupils` (pupil_no, full_name, class, guardian_phone) | `fee_payments` (payment_id, pupil_no, paid_on, amount, method) |

**Every project must have:**

1. Two tables, each with a primary key.
2. A foreign key from the "many" table to the "one" table.
3. At least three rules: `NOT NULL`, a `CHECK` (e.g. `kg > 0`, `method IN (...)`, `working IN (0, 1)`), and `UNIQUE` or a foreign key.
4. Dates as `YYYY-MM-DD`; phones as TEXT.
5. At least 5 rows in the first table and 10 in the second.
6. Five saved queries that answer real questions, including at least one `GROUP BY` and one `JOIN`. Keep them in **Execute SQL** and save them with the **Save SQL file** button (as `project-queries.sql`).
7. A backup copy with the date in its name.

**Example for market sales** (works in SQLite; groups can copy and extend):

```sql
CREATE TABLE crops (
  crop_id INTEGER PRIMARY KEY,
  name    TEXT NOT NULL UNIQUE,
  unit    TEXT NOT NULL DEFAULT 'kg'
);

CREATE TABLE sales (
  sale_id      INTEGER PRIMARY KEY,
  sale_date    TEXT NOT NULL,
  crop_id      INTEGER NOT NULL REFERENCES crops(crop_id),
  kg           REAL NOT NULL CHECK (kg > 0),
  price_per_kg INTEGER NOT NULL CHECK (price_per_kg > 0),
  buyer        TEXT
);

INSERT INTO crops (name) VALUES ('maize'), ('beans'), ('tomatoes');

INSERT INTO sales (sale_date, crop_id, kg, price_per_kg, buyer) VALUES
('2026-12-05', 1, 50,  40, 'Village shop'),
('2026-12-05', 2, 20,  90, 'School kitchen'),
('2026-12-12', 3, 15,  60, 'Market trader'),
('2026-12-12', 1, 100, 40, 'Miller'),
('2026-12-19', 2, 10,  95, 'Market trader');

-- Money from each crop
SELECT c.name, SUM(s.kg) AS total_kg, SUM(s.kg * s.price_per_kg) AS money
FROM sales AS s
JOIN crops AS c ON s.crop_id = c.crop_id
GROUP BY c.name
ORDER BY money DESC;
```

Result of the last query: **maize 150.0 kg, 6000.0**; **beans 30.0 kg, 2750.0**; **tomatoes 15.0 kg, 900.0**. (They show `.0` because `kg` is REAL, a number with decimals. The prices are made-up practice numbers, not real market prices.)

## Practical test and final check

1. **Assessment tasks 1-15** in [00-overview.md](00-overview.md#assessment-practical-tasks): most can be ticked during sessions 1-9. Use this session for the ones still missing. Give each learner a fresh copy of `coop.db`. Learners work alone (one at a time on a shared laptop while the others work on paper or on the project). Tick each task done without help.
2. **The final check** in [00-overview.md](00-overview.md#final-check-normalise-and-query-the-co-op-data-from-how-we-check): the plan's end-of-topic test. Pairs normalise `coop-test-flat.csv` on paper, build the four tables with keys and rules, import the data and fix the one bad phone, add Samuel, then each learner answers five spoken questions with SQL ("Who paid nothing in March?"). It needs about 60 minutes: if the project was not done as homework, give the final check its own session.
3. Fill in the tick-sheet in the overview.

## Paper fallback

- PostgreSQL comparison: the board table plus the name cards played twice, "SQLite rules" and "PostgreSQL rules".
- Photos: a real sack (or a paper bag) with a big number on it, kept in a "store room" corner; the register book has a line with that number. A learner must find the sack from the register line.
- Project: design both tables on paper (headings, types, rules, the string between them), fill 5 and 10 row cards, and write the 5 queries on paper with the answers worked out by hand.

## Check for understanding

| # | Question | Answer |
|---|---|---|
| 1 | "Name 2 differences between SQLite and PostgreSQL." | Any two: one file vs server; one writer vs many users at once; no login vs user/password; TEXT dates vs real DATE; no BOOLEAN vs BOOLEAN; LIKE ignores capitals vs checks them; no ILIKE vs ILIKE; `7/0` gives NULL vs an error. |
| 2 | "In PostgreSQL, how do you find `John Banda` by typing `john%`?" | `WHERE full_name ILIKE 'john%'` (or `WHERE LOWER(full_name) LIKE 'john%'`). |
| 3 | "Which way works in both SQLite and PostgreSQL?" | `LOWER(full_name) LIKE 'john%'` |
| 4 | "Do we keep crop photos inside the members table?" | No. The photo goes in a storage bucket; the database keeps its key in a photos table. |
| 5 | "What is the 'label number' of a photo called?" | Its key, e.g. `farmers/M004/2026-12-22-maize.jpg`. |
| 6 | "One member, many photos: which column links them?" | `photos.member_no`, a foreign key to `members.member_no`. |

## Homework / practice

- Finish the project. Bring the backup on a USB stick (or show it on the laptop).
- Practice exercises handout: do any set you did not finish; check with the answers at the end.
- Take 3 photos of your crops, animals or market stall with your phone. Keep them for topic 05. Think of a good name for each: who, date, what (`M004-2026-12-22-maize.jpg`).

## Trainer tips

- The PostgreSQL commands and results in this session were tested on PostgreSQL 17. The pgAdmin menu steps were not tested: menu names can differ a little between pgAdmin versions.
- `GENERATED ALWAYS AS IDENTITY` refuses a number you type yourself (`cannot insert a non-DEFAULT value into column "contribution_id"`). If you must keep the numbers from an old file, use `GENERATED BY DEFAULT AS IDENTITY` instead. For this course, let the database count.
- Do not install PostgreSQL on every learner laptop. It needs more setup and memory. One demo laptop is enough at this stage; in the Docker topic (09) it becomes easy to run.
- Keep the PostgreSQL password on paper with the trainer, not on the wall.
- If pgAdmin is slow on an old laptop, use `psql` instead; it is light.
- The Python library for PostgreSQL is `psycopg`. It uses `%s` placeholders instead of `?`, but the idea is the same: never glue values into SQL text.
- Celebrate the projects. A learner who can show "total money per crop" for their own market stall has learned the most important thing in this topic: **the data answers my questions**.
