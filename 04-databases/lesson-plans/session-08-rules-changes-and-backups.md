# Session 8: Rules, Changing Data Safely, and Backups

**Time:** 90 minutes · **Internet:** not needed · **Handouts:** [SQL cheat sheet](../handouts/sql-cheat-sheet.md) (sections 7-8), [DB Browser step by step](../handouts/db-browser-step-by-step.md) (sections 6-7) · **Videos:** 4.8, 4.9 ([scripts](../videos/video-scripts.md))

## Objectives

By the end, each learner can:

1. Make a **backup** of `coop.db` with the date in its name, and know how to bring it back. **(DB7)**
2. Name the rules (constraints) and what each stops: `PRIMARY KEY`, `NOT NULL`, `UNIQUE`, `CHECK`, `REFERENCES`, and `DEFAULT` (fills in a value). **(DB8)**
3. Read a constraint error and say which rule refused the data. **(DB8)**
4. Change data with `UPDATE ... SET ... WHERE ...`, after first running a `SELECT` with the same `WHERE`. **(DB7)**
5. Remove data with `DELETE FROM ... WHERE ...`, the same careful way. **(DB7)**
6. Undo a mistake with **Revert Changes** (before saving) or by copying the backup back (after saving). **(DB7)**

## Materials

- Laptops with `coop.db`
- A real exercise book and a photocopy (or a hand copy) of one page, for the backup talk
- Rule cards for the clerk game (see paper fallback)
- Handouts: SQL cheat sheet sections 7-8; DB Browser step by step sections 6-7

## Timed plan

| Time | What happens |
|---|---|
| 0-10 min | Activity A (hands on at once): make a backup of coop.db |
| 10-20 min | Talk: the rules the spreadsheet did not have |
| 20-35 min | Activity B: break every rule, read every error |
| 35-45 min | Activity C: a new table with all the rules |
| 45-70 min | Activity D: UPDATE and DELETE safely (and one disaster on purpose) |
| 70-80 min | Talk: backups for a real cooperative |
| 80-90 min | Check for understanding, homework |

## Trainer script

**Opening (then start activity A at once):**

> "Today we change and delete data. That is the most dangerous thing you can do in a database. So before we do anything: a **backup**. A backup is a copy kept somewhere safe. Like photocopying the register book before the new secretary starts. If something goes wrong, we still have the old copy."

**The rules (after activity A):**

> "In the spreadsheet topic you saw: `John`, `JOHN`, `john`; a phone with no 0; a payment of minus 50; `Cash`, `cash`, `CASH`. The spreadsheet let it all in. You could add **data validation** in the spreadsheet, but anyone could copy-paste around it, or delete it. In the database, the rules are part of the table. **Nobody** can get round them, not even the boss, not even a program."

| Rule | Stops... | Example |
|---|---|---|
| `PRIMARY KEY` | two rows with the same key | two members called M001 |
| `NOT NULL` | an empty value | a member with no name |
| `UNIQUE` | the same value twice in that column | two water points with the same name |
| `CHECK (...)` | values that break a condition | `amount > 0`, `method IN ('cash', 'mobile money')`, `working IN (0, 1)` |
| `REFERENCES` (foreign key) | a link to something that does not exist | a payment for member M099 |
| `DEFAULT` | (not a stop) fills in a value if none is given | `working` is 1 unless you say otherwise |

> "The best time to write the rules is **when you create the table**. SQLite cannot easily add a CHECK rule to a table later. So: think about the rules first, like printing the headings and instructions in the register book before the first page is used."

**UPDATE and DELETE:**

> "UPDATE changes values in rows. DELETE removes rows. Both have the same danger: if you forget `WHERE`, they work on **every** row. 'Change the phone number' with no WHERE changes **all 8** members' phones to the same number. So we have **three habits**:
> 1. **Backup first.**
> 2. **SELECT first.** Run a SELECT with the same WHERE and look: are these exactly the rows I want to change?
> 3. **Then UPDATE or DELETE**, copying the same WHERE. Check the message: '1 row affected'. If it says 8, Revert!"

> "In DB Browser, nothing is written to the file until you press **Write Changes**. Before that, **Revert Changes** takes everything back. After Write Changes, only the backup can save you."

## Activity A: Backup (laptops, 10 min)

1. **Close DB Browser** first (a database file should not be copied while it is open and being changed).
2. Open the file manager: **Windows: ⊞ + E**; **Ubuntu: Files**.
3. Go to **Documents → coop**.
4. Click `coop.db` once. Press **Ctrl+C**, then **Ctrl+V**. A copy appears (Windows: `coop - Copy.db`; Ubuntu: `coop (copy).db`).
5. Right-click the copy → **Rename** (or press **F2**). Name it with today's date: `coop-backup-2026-12-22.db` (use the real date, year-month-day). Press **Enter**.
6. Even better: copy the backup to a **USB stick** too. "A backup on the same laptop does not help if the laptop is stolen or breaks."

**Second kind of backup (SQL text file):**

7. Open `coop.db` in DB Browser. **File → Export → Database to SQL file...**. Leave the options as they are. Click **OK**. Save as `coop-backup-2026-12-22.sql` in **Documents/coop**.
8. Open that `.sql` file in a text editor (right-click → Open With → Text Editor / Notepad). It contains the `CREATE TABLE` and `INSERT` commands for everything. "With this text you can rebuild the whole database, even in another program."

## Activity B: Break every rule (laptops, 15 min)

In **Execute SQL** on `coop.db`. Run each one. Before running, the navigator guesses which rule will refuse it. **Revert Changes** at the end.

| # | SQL | Error | Rule |
|---|---|---|---|
| 1 | `INSERT INTO members (member_no, full_name) VALUES ('M001', 'Someone Else');` | `UNIQUE constraint failed: members.member_no` | PRIMARY KEY |
| 2 | `INSERT INTO members (member_no, village) VALUES ('M009', 'Valley');` | `NOT NULL constraint failed: members.full_name` | NOT NULL |
| 3 | `INSERT INTO contributions (member_no, paid_on, amount, method) VALUES ('M001', '2026-10-01', -50, 'cash');` | `CHECK constraint failed: amount > 0` | CHECK |
| 4 | `INSERT INTO contributions (member_no, paid_on, amount, method) VALUES ('M001', '2026-10-01', 500, 'Cash');` | `CHECK constraint failed: method IN ('cash', 'mobile money')` | CHECK (capital C!) |
| 5 | `INSERT INTO contributions (member_no, paid_on, amount, method) VALUES ('M099', '2026-10-01', 500, 'cash');` | `FOREIGN KEY constraint failed` | REFERENCES |
| 6 | `INSERT INTO contributions (member_no, paid_on, amount, method) VALUES ('M008', '2026-10-01', 500, 'mobile money');` | no error: "1 row affected" | All rules happy |

Talk about number 4: "`Cash` with a capital C is refused. The rule only allows exactly `cash`. In the spreadsheet, `Cash`, `cash` and `CASH` all got in, and COUNTIF counted them wrong. The database stops this at the door."

Click **Revert Changes** so row 6 is not saved (we keep M008 as the member who has not paid).

## Activity C: A table with all the rules (laptops, 10 min)

Open your own `my-coop.db` (from session 2). If you made `water_points` there, remove it first: `DROP TABLE water_points;`. Then:

```sql
CREATE TABLE water_points (
  point_id     INTEGER PRIMARY KEY,
  name         TEXT NOT NULL UNIQUE,
  village      TEXT NOT NULL,
  working      INTEGER NOT NULL DEFAULT 1 CHECK (working IN (0, 1)),
  last_checked TEXT
);

INSERT INTO water_points (name, village) VALUES ('Riverside borehole', 'Riverside');
INSERT INTO water_points (name, village, working, last_checked)
VALUES ('Hillside tap', 'Hillside', 0, '2026-11-20');
```

Look in Browse Data: the borehole got `working = 1` by itself (DEFAULT). Now try, one at a time:

| SQL | Result |
|---|---|
| `INSERT INTO water_points (name, village, working) VALUES ('Valley well', 'Valley', 2);` | `CHECK constraint failed: working IN (0, 1)` |
| `INSERT INTO water_points (name, village) VALUES ('Riverside borehole', 'Riverside');` | `UNIQUE constraint failed: water_points.name` |
| `INSERT INTO water_points (name) VALUES ('School tap');` | `NOT NULL constraint failed: water_points.village` |

**Write Changes** (Ctrl+S).

## Activity D: UPDATE and DELETE safely (laptops, 25 min)

Work in `coop.db`. You made a backup in activity A.

**1. Grace has a new phone number: 0700000199.**

Step 1, SELECT first:

```sql
SELECT * FROM members WHERE member_no = 'M003';
```

Exactly 1 row: Grace Mwangi. Good. Step 2, UPDATE with the **same** WHERE:

```sql
UPDATE members SET phone = '0700000199' WHERE member_no = 'M003';
```

Message: "1 row affected". Check with the SELECT again. ⟳

**2. Payment 13 was typed as 300 but was really 350.**

```sql
SELECT * FROM contributions WHERE contribution_id = 13;
UPDATE contributions SET amount = 350 WHERE contribution_id = 13;
```

(Run the SELECT first, look, then the UPDATE.) ⟳

**3. A payment was typed twice by mistake.** Pretend payment 15 was a mistake:

```sql
SELECT * FROM contributions WHERE contribution_id = 15;
DELETE FROM contributions WHERE contribution_id = 15;
SELECT COUNT(*) FROM contributions;
```

Count is now 14. ⟳

**4. The disaster, on purpose (trainer watches).** Run an UPDATE with **no WHERE**:

```sql
UPDATE members SET village = 'Valley';
```

Message: **"8 rows affected"**. Browse Data: everyone is in Valley! Now click **Revert Changes** (toolbar). Browse Data again: villages are back. Say: "Revert saved us because we had not pressed Write Changes. If we had, only the backup could save us."

**5. Undo everything from this activity:** click **Revert Changes** now, so `coop.db` stays as the class data. (Or, if someone already pressed Write Changes: close DB Browser, delete `coop.db`, copy `coop-backup-2026-12-22.db`, rename the copy to `coop.db`.)

## Talk: backups for a real cooperative (10 min)

> "How often do you photocopy the register? After every meeting? Every month? A database is the same. Agree a rule, for example:
> - Every day it is used: copy `coop.db` with the date in the name.
> - Every week: copy to a USB stick kept in a **different building**.
> - Keep several old copies, not only the newest. If a mistake happened last Tuesday, you need the copy from before Tuesday.
> - Once a month: **test** a backup. Open the copy in DB Browser and check the members are there. A backup you have never opened might be broken."

## Paper fallback

- **Clerk game:** one learner is the clerk with 5 rule cards: "Member number never repeats", "Name must be written", "Amount more than 0", "Method: `cash` or `mobile money` exactly", "Member must exist". Other learners bring slips (bad and good). The clerk refuses and must say which rule.
- **UPDATE without WHERE:** a learner reads "Change village to Valley" with no WHERE; the "database" must cross out **every** village on every member card (use pencil on photocopies). Then: "How do we get them back?" (The backup photocopy.)
- **Backup:** photocopy or hand-copy a register page, write the date on top, and keep it in a different place.

## Check for understanding

| # | Question | Answer |
|---|---|---|
| 1 | "What are the 3 habits before UPDATE or DELETE?" | Backup first; SELECT with the same WHERE first; then UPDATE/DELETE with that WHERE and check the row count. |
| 2 | "What happens with `DELETE FROM contributions;` (no WHERE)?" | Every payment is deleted. |
| 3 | "You ran a wrong UPDATE but did not press Write Changes. What do you do?" | Click Revert Changes. |
| 4 | "You pressed Write Changes after a wrong DELETE. Now what?" | Close DB Browser and copy the backup back in place of coop.db. |
| 5 | "Which rule stops `'Cash'` with a capital C?" | `CHECK (method IN ('cash', 'mobile money'))` |
| 6 | "Which rule stops a payment for M099?" | The foreign key (`REFERENCES members(member_no)`). |
| 7 | "Write: change Joseph Tembo's (M006) village to Hillside." | `UPDATE members SET village = 'Hillside' WHERE member_no = 'M006';` (after `SELECT * FROM members WHERE member_no = 'M006';`) |

## Homework / practice

- Practice exercises handout, **Set 5** (rules, UPDATE, DELETE).
- Write a backup plan for one real book or file you care about (cooperative register, school marks, church accounts): what is copied, how often, where it is kept, who checks it.

## Trainer tips

- Make **"Backup, SELECT, then change"** a chant. Write it on the wall.
- Use the `WHERE` on the **primary key** (`member_no = 'M003'`, `contribution_id = 13`) when you change one row. A name is not safe: there might be two John Bandas.
- SQLite's `DELETE` and `UPDATE` have no "Are you sure?" question. DB Browser's Revert is the only safety net before saving. Real systems use transactions (`BEGIN; ... COMMIT;` or `ROLLBACK;`). DB Browser does this for you in the background; mention the words only to strong learners.
- Do not copy `coop.db` while a Python program or DB Browser is writing to it. Close them first. (For a busy database, SQLite has a proper `.backup` command and `VACUUM INTO 'file'`; PostgreSQL has `pg_dump`. Mention for strong learners only.)
- SQLite's `ALTER TABLE` can add a new column (`ALTER TABLE members ADD COLUMN email TEXT;`) and rename things, but cannot add a CHECK rule to an existing column. That is why we plan rules first.
