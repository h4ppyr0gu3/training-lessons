# Session 9: From Spreadsheet to Database, and the App Asks the Database

**Time:** 90 minutes · **Internet:** not needed · **Handout:** [DB Browser step by step](../handouts/db-browser-step-by-step.md) (section 8) · **Videos:** revise 4.4 and 4.9 ([scripts](../videos/video-scripts.md))

## Objectives

By the end, each learner can:

1. Check a CSV file from the spreadsheet topic before importing it (header row, first `0` of phones, dates as `YYYY-MM-DD`). **(DB12)**
2. Import a CSV into a table **that already has rules**, using DB Browser's **Import → Table from CSV file** and `INSERT INTO ... SELECT`. **(DB12)**
3. See the rules catch bad rows from the spreadsheet, and fix them. **(DB8, DB12)**
4. Run a short Python program (in Thonny) that **asks** the database a question and prints the **answer**. **(DB12)**
5. Explain how a real app talks to a database: the app asks, the database answers; for many users, through a server in the middle. **(DB1, DB12)**

## Materials

- Laptops with DB Browser, Thonny (from topic 02), LibreOffice Calc
- `members.csv` and `contributions.csv` from the spreadsheet topic, in **Documents/coop**. If learners don't have them, make them with a text editor from the text in "The CSV files" below.
- The three Python files below, typed in advance on a USB stick for slow typists (`check_member.py`, `add_payment.py`, `list_unpaid.py`)
- Paper: a "request slip" pad (small papers) for the paper fallback

## Timed plan

| Time | What happens |
|---|---|
| 0-10 min | Activity A (hands on at once): open the CSV in a text editor; spot the problems |
| 10-15 min | Talk: CSV is the bridge between spreadsheet and database |
| 15-45 min | Activity B: empty tables with rules → import → move rows in → fix refused rows |
| 45-55 min | Talk: how an app talks to a database |
| 55-80 min | Activity C: Python asks coop.db |
| 80-90 min | Check for understanding, homework |

## The CSV files

`members.csv` (open a text editor, type or paste this, save as `members.csv`, encoding UTF-8):

```
member_no,full_name,village,phone,joined
M001,Amina Okello,Riverside,0700000101,2024-01-15
M002,John Banda,Hillside,0700000102,2024-01-15
M003,Grace Mwangi,Valley,0700000103,2024-02-03
M004,Peter Phiri,Riverside,0700000104,2024-03-10
M005,Mary Achieng,Hillside,0700000105,2024-03-10
M006,Joseph Tembo,Valley,0700000106,2024-05-21
M007,Esther Njeri,Riverside,0700000107,2024-06-02
M008,Samuel Mensah,Hillside,0700000108,2024-08-19
```

`contributions.csv`:

```
contribution_id,member_no,paid_on,amount,method
1,M001,2026-01-10,500,cash
2,M002,2026-01-12,500,mobile money
3,M003,2026-01-15,300,cash
4,M004,2026-02-05,500,mobile money
5,M001,2026-02-10,500,cash
6,M005,2026-02-20,200,cash
7,M002,2026-03-08,500,mobile money
8,M006,2026-03-15,400,mobile money
9,M007,2026-04-02,300,cash
10,M001,2026-04-11,500,mobile money
11,M003,2026-05-06,300,cash
12,M004,2026-06-18,1000,mobile money
13,M007,2026-07-01,300,mobile money
14,M005,2026-08-09,200,cash
15,M002,2026-09-14,500,cash
```

**For the "rules catch it" moment,** the trainer prepares one learner group's copy of `contributions.csv` with two bad lines changed (or uses the learners' real messy file from topic 03):

```
6,M005,2026-02-20,200,Cash
14,M05,2026-08-09,200,cash
```

## Trainer script

**CSV (after activity A):**

> "Remember CSV from the spreadsheet topic? Comma-Separated Values. It is the plainest way to write a table: one line per row, commas between the columns, the first line is the headings. No colours, no formulas, just the data. Almost every program can read it: spreadsheets, databases, Python, phones. It is the **bridge** from the spreadsheet to the database."

> "But CSV has no types and no rules. A phone is just characters. If the spreadsheet already lost the `0`, the CSV has no `0`. If dates were written as `15/01/2024`, the CSV has that. So we **look** at the CSV before we import it."

**Import with rules (before activity B):**

> "DB Browser can make a brand new table from a CSV. But that new table has **no rules**: every column becomes plain TEXT, no primary key, no checks. Then all the spreadsheet's mess walks straight in. So we do it the careful way:
> 1. First make the tables **with rules** (`CREATE TABLE`).
> 2. Import the CSV into a **temporary** table, like a waiting room.
> 3. Move the rows from the waiting room into the real table with `INSERT INTO ... SELECT`. Here the clerk checks every row.
> 4. Throw the waiting room away."

**How an app talks to a database (before activity C):**

> "When you check your mobile money balance, your phone does not keep the bank's whole book. Your phone **asks**: 'What is the balance for this number?' A computer far away looks in its database and **answers**: '2,350'. Your phone shows the answer. **The app asks, the database answers.**"

> "In App Inventor (topic 06, coming soon), **TinyDB** keeps data only inside one phone. Good for one person. For a cooperative where 5 clerks on 5 phones must see the same book, the data must live in **one shared database** on a server. The app sends a question over the internet to a small program on the server (a *web service*), that program asks the database, and sends the answer back. The phone never opens the database file itself. You will learn how the internet carries these questions in the Internet (07) and Websites (08) topics."

```
 Phone app  --question-->  web service on a server  --SQL-->  database
 Phone app  <--answer----  web service on a server  <--rows--  database
```

> "Today, Python plays the app. Python asks coop.db with SQL and prints the answer."

## Activity A: Look at the CSV first (laptops, 10 min)

1. Open the file manager → **Documents → coop**.
2. Right-click `members.csv` → **Open With** → **Text Editor** (Ubuntu) or **Notepad** (Windows). Do **not** double-click: that may open Calc, which can hide problems.
3. Check, and tick on paper:
   - First line is the headings: `member_no,full_name,village,phone,joined` ✓
   - Phones start with `0` ✓ (If they show `700000101`, the spreadsheet lost the `0`. Go back to Calc, format the phone column as **Text**, retype or fix, save as CSV again.)
   - Dates look like `2024-01-15` ✓ (If they show `15/01/2024` or `1/15/24`: in Calc select the date column → **Format → Cells → Numbers → Date** → choose the format `1999-12-31` (ISO 8601) → **OK**, save as CSV again.)
   - No extra empty lines or "TOTAL" line at the bottom ✓ (A total row from the spreadsheet must be removed: it is not a member!)
4. Do the same for `contributions.csv`. Close the editor without saving.

## Activity B: Import into tables with rules (laptops, 30 min)

Driver changes at each ⟳.

**Step 1: a new database with empty tables and rules.**

1. DB Browser → **New Database** (Ctrl+N) → **Documents/coop** → name `coop-import` → **Save** → **Cancel** the table window.
2. **Execute SQL**, run:

```sql
CREATE TABLE members (
  member_no TEXT PRIMARY KEY,
  full_name TEXT NOT NULL,
  village   TEXT,
  phone     TEXT,
  joined    TEXT
);

CREATE TABLE contributions (
  contribution_id INTEGER PRIMARY KEY,
  member_no TEXT NOT NULL REFERENCES members(member_no),
  paid_on   TEXT,
  amount    INTEGER CHECK (amount > 0),
  method    TEXT CHECK (method IN ('cash', 'mobile money'))
);
```

3. **Ctrl+S** (Write Changes).

⟳

**Step 2: import the members CSV into a waiting-room table.**

4. **File → Import → Table from CSV file...**
5. Choose `members.csv` → **Open**.
6. In the Import window:
   - **Table name:** type `members_import` (not `members`!)
   - Tick **Column names in first line**
   - **Field separator:** `,` (comma)
   - **Quote character:** `"`
   - **Encoding:** UTF-8
   - Tick **Trim fields?** if you see it (removes spaces at the start and end)
   - Look at the preview at the bottom: 5 columns, 8 rows, phones with their `0`.
7. Click **OK**. A new table `members_import` appears.

**Step 3: move the rows into the real table (the clerk checks each).**

8. **Execute SQL**:

```sql
INSERT INTO members (member_no, full_name, village, phone, joined)
SELECT TRIM(member_no), TRIM(full_name), TRIM(village), TRIM(phone), TRIM(joined)
FROM members_import;
```

9. Message: "8 rows affected". Check: `SELECT * FROM members;`
10. Throw away the waiting room: `DROP TABLE members_import;`
11. **Ctrl+S**.

⟳

**Step 4: the same for contributions.** Import `contributions.csv` as table `contributions_import` (steps 4-7), then:

```sql
INSERT INTO contributions (contribution_id, member_no, paid_on, amount, method)
SELECT contribution_id, TRIM(member_no), TRIM(paid_on), amount, TRIM(method)
FROM contributions_import;
```

- **Clean file:** "15 rows affected". Then `DROP TABLE contributions_import;` and **Ctrl+S**.
- **Group with the bad lines:** an error, for example **`CHECK constraint failed: method IN ('cash', 'mobile money')`**, and **no** rows are copied (the whole command is refused, not half of it). Now find the bad rows:

```sql
SELECT * FROM contributions_import
WHERE method NOT IN ('cash', 'mobile money')
   OR member_no NOT IN (SELECT member_no FROM members);
```

Result: row 6 (`Cash`) and row 14 (`M05`). Fix them in the waiting room:

```sql
UPDATE contributions_import SET method = LOWER(TRIM(method));
UPDATE contributions_import SET member_no = 'M005' WHERE contribution_id = '14';
```

(The quotes around `'14'` work whether the importer made that column TEXT or INTEGER.) Run the `INSERT INTO contributions ... SELECT ...` again: 15 rows. `DROP TABLE contributions_import;` **Ctrl+S**.

12. Check the totals match the spreadsheet: `SELECT COUNT(*), SUM(amount) FROM contributions;` → **15, 6500**. "Same as the spreadsheet's `=SUM()`. The data arrived complete."

**Shortcut (tell learners it exists):** if, in step 6, you type the table name of an **existing** table (`members`), DB Browser asks whether to import into it. Rows that break a rule then fail during the import. The waiting-room way is slower but lets you see and fix the bad rows calmly.

## Activity C: Python asks the database (laptops, 25 min)

Use `coop.db` (the class database), not `coop-import.db`. **Close DB Browser first** (or make sure there are no unsaved changes), otherwise Python may get "database is locked".

1. Open **Thonny**. **File → New**.
2. Type (or copy from the USB stick) `check_member.py`:

```python
import sqlite3
from pathlib import Path

# coop.db is in the same folder as this program
DB_FILE = Path(__file__).parent / "coop.db"

con = sqlite3.connect(DB_FILE)
con.execute("PRAGMA foreign_keys = ON")

member = input("Member number: ").strip().upper()

# The app ASKS. The ? is filled in safely with the member number.
row = con.execute(
    "SELECT full_name, village FROM members WHERE member_no = ?",
    (member,),
).fetchone()

if row is None:
    print("No member with number", member)
else:
    name, village = row
    total = con.execute(
        "SELECT IFNULL(SUM(amount), 0) FROM contributions WHERE member_no = ?",
        (member,),
    ).fetchone()[0]
    # The database ANSWERED. Now the app shows it.
    print(name, "from", village, "has paid", total, "in total.")

con.close()
```

3. **File → Save as** → **Documents/coop** → `check_member.py`. (It **must** be in the same folder as `coop.db`.)
4. Press **F5** (Run). Type `m004` → Enter. Output: **`Peter Phiri from Riverside has paid 1500 in total.`** (`.upper()` turned `m004` into `M004`, and `.strip()` removed any spaces: the cleaning we learned.)
5. Run again with `M008` → `Samuel Mensah from Hillside has paid 0 in total.` And with `M123` → `No member with number M123`.

⟳

6. Explain the `?`: "We never glue the member number into the SQL text ourselves. We put a `?` and give the value separately. Python and SQLite fill it in safely. If someone types a name with an apostrophe, like `N'Golo`, or types strange SQL words into the box, nothing breaks."

7. Second program, `add_payment.py` (saves a payment; the rules still protect us):

```python
import sqlite3
from datetime import date
from pathlib import Path

DB_FILE = Path(__file__).parent / "coop.db"

con = sqlite3.connect(DB_FILE)
con.execute("PRAGMA foreign_keys = ON")   # switch the foreign key rule on

member = input("Member number: ").strip().upper()
amount = int(input("Amount: "))
method = input("cash or mobile money? ").strip().lower()
today = date.today().isoformat()          # like '2026-12-22'

try:
    con.execute(
        "INSERT INTO contributions (member_no, paid_on, amount, method) "
        "VALUES (?, ?, ?, ?)",
        (member, today, amount, method),
    )
    con.commit()                          # like Write Changes
    print("Saved.")
except sqlite3.IntegrityError as error:
    print("Not saved. The database said:", error)

con.close()
```

8. Try, and write down each answer:

| Input | Output |
|---|---|
| `m002`, `300`, `Cash` | `Saved.` (`.lower()` turned `Cash` into `cash`) |
| `M099`, `300`, `cash` | `Not saved. The database said: FOREIGN KEY constraint failed` |
| `M002`, `0`, `cash` | `Not saved. The database said: CHECK constraint failed: amount > 0` |
| `M002`, `100`, `bank` | `Not saved. The database said: CHECK constraint failed: method IN ('cash', 'mobile money')` |

   Say: "The app cleans what it can (`strip`, `lower`). The database still checks everything. Two layers of care."
   Note: in Python, foreign keys are only checked after `PRAGMA foreign_keys = ON`. DB Browser switches this on for you; in your own programs, always write that line.

9. Check the saved payment: run `check_member.py` with `M002`: the total is now **1800**.

10. **Challenge (fast groups):** `list_unpaid.py`, the secretary's call list:

```python
import sqlite3
from pathlib import Path

DB_FILE = Path(__file__).parent / "coop.db"
con = sqlite3.connect(DB_FILE)

rows = con.execute(
    "SELECT m.full_name, m.phone "
    "FROM members AS m "
    "LEFT JOIN contributions AS c ON c.member_no = m.member_no "
    "WHERE c.contribution_id IS NULL "
    "ORDER BY m.full_name"
).fetchall()

print("Members who have not paid:", len(rows))
for name, phone in rows:
    print("-", name, phone)

con.close()
```

Output: `Members who have not paid: 1` and `- Samuel Mensah 0700000108`. "`rows` is a Python **list**. We loop over it with `for`, like in topic 02."

11. At the end, put the class data back: close Thonny, copy your backup `coop-backup-....db` over `coop.db` (or leave the extra payment; the trainer decides).

## Paper fallback

- **CSV:** write 3 member lines as CSV on the board, with commas. Learners copy one line onto a member card, column by column. Show a bad line (`M005,Mary Achieng,Hillside,700000105,15/03/2024`) and ask what is wrong.
- **Waiting room:** a tray marked "waiting room" holds new cards. The clerk moves each card into the register box only if it passes the rule cards. Refused cards stay in the tray for fixing.
- **App asks, database answers:** one learner is the **app** (holds a phone or a paper phone), one is the **web service** (a messenger), one is the **database** (holds the cards). The app writes a request slip: "Total paid by M004?" The messenger carries it, the database adds up Peter's cards, writes "1500", the messenger brings it back. The app reads it out. Then: "Add a payment: M099, 300, cash" → the database refuses, the messenger brings back "Not saved: no member M099".

## Check for understanding

| # | Question | Answer |
|---|---|---|
| 1 | "What is a CSV file?" | A plain text table: one row per line, commas between columns, headings on the first line. |
| 2 | "Two things to check in the CSV before import?" | Any two: header row present; phones keep the first 0; dates are YYYY-MM-DD; no total/empty rows at the bottom. |
| 3 | "Why import into a waiting-room table first?" | The CSV import makes a table with no rules. Moving rows into the real table makes the rules check every row, and we can fix the refused ones. |
| 4 | "In Python, why use `?` instead of gluing the value into the SQL text?" | It fills the value in safely: apostrophes or strange input can't break the SQL. |
| 5 | "What line does Python need so foreign keys are checked?" | `con.execute("PRAGMA foreign_keys = ON")` |
| 6 | "What does `con.commit()` do?" | Saves the changes (like Write Changes). |
| 7 | "Does a phone app open the cooperative's database file directly?" | No. It asks a web service on a server, which asks the database and sends back the answer. |

## Homework / practice

- Practice exercises handout, **Set 6** (CSV and Python).
- Change `check_member.py` so it also prints the member's phone number. (Add `phone` to the SELECT and to `name, village, phone = row`.)
- Think: which app on your phone asks a database far away? (Mobile money, WhatsApp, a bank app, a bus ticket app.) What question does it ask?

## Trainer tips

- If the import preview shows everything in **one column**, the separator is wrong. Some spreadsheets (in countries that use a comma for decimals) save CSV with `;`. Choose **Semicolon** in **Field separator**.
- **Phones lost their `0` after import, but the CSV had it?** Some DB Browser versions guess a type for each column while importing, and a column of digits can become a number. Fix: before importing, make the waiting room yourself with every column TEXT, for example `CREATE TABLE members_import (member_no TEXT, full_name TEXT, village TEXT, phone TEXT, joined TEXT);`, then import the CSV with the table name `members_import` and say **Yes** when DB Browser asks to import into the existing table. Always check the phones with `SELECT phone FROM members_import;` before moving rows on.
- If names look broken (`Ã©` instead of `é`), the file was not saved as UTF-8. In Calc: **File → Save As → File type: Text CSV (.csv)** → tick **Edit filter settings** → **Character set: Unicode (UTF-8)**.
- If Thonny says `no such table: members`, the program is not in the same folder as `coop.db`, so SQLite **made a new empty file** called `coop.db` next to the program. Delete that empty file and save the program in **Documents/coop**.
- "Database is locked" means DB Browser (or another program) is in the middle of a change. Write Changes or Revert in DB Browser, then run Python again.
- Keep the arrow picture (app → web service → database) on the wall. It comes back in App Inventor (06), in Internet (07) and Websites (08), and in Docker (09, where the database runs in its own container).
