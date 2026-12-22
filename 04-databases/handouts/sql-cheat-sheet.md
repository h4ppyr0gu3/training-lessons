# SQL Cheat Sheet

*Print in large font (at least 14 pt). Keep it next to the computer.*

See also: [DB Browser step by step](db-browser-step-by-step.md) · [Normalisation worked example](normalisation-worked-example.md) · [Practice exercises](practice-exercises-with-answers.md)

---

## 1. The words

| Word | Means | In the cooperative |
|---|---|---|
| **Database** | A register book kept by a computer, with rules | The cooperative's records |
| **Table** | One book | `members`, `contributions` |
| **Row** (record) | One line | One member, one payment |
| **Column** (field) | One heading | `full_name`, `village`, `phone` |
| **Primary key** | The number that names exactly one row | `member_no` like `M004` |
| **Foreign key** | A column that points to another table | `contributions.member_no` |
| **Query** | A question to the database | "Who paid in March?" |
| **NULL** | Empty, nothing written | No phone number |

---

## 2. Types and making a table

| Type (SQLite) | For | Example |
|---|---|---|
| `TEXT` | names, phones, member numbers | `'Amina Okello'`, `'0700000101'` |
| `INTEGER` | whole numbers | `500` |
| `REAL` | numbers with a point | `37.5` |
| date → `TEXT` | always **year-month-day** | `'2026-03-15'` |
| yes/no → `INTEGER` | 1 = yes, 0 = no | `1` |

**Text in 'single quotes'. Numbers with no quotes.**

```sql
CREATE TABLE members (
  member_no TEXT PRIMARY KEY,
  full_name TEXT NOT NULL,
  village   TEXT,
  phone     TEXT,
  joined    TEXT
);
```

```sql
INSERT INTO members (member_no, full_name, village, phone, joined)
VALUES ('M009', 'Ruth Zulu', 'Valley', '0700000109', '2026-11-02');
```

Names of tables and columns: small letters, no spaces, use `_`.

---

## 3. Asking questions

The order is always:

**SELECT** → **FROM** → **WHERE** → **GROUP BY** → **HAVING** → **ORDER BY** → **LIMIT**

```sql
SELECT full_name, phone      -- show me these columns
FROM members                 -- from this table
WHERE village = 'Riverside'  -- only these rows
ORDER BY full_name           -- sorted A to Z
LIMIT 5;                     -- only the first 5
```

| Write | Means |
|---|---|
| `SELECT *` | all columns |
| `=` `<>` | equal, not equal |
| `>` `<` `>=` `<=` | bigger, smaller, bigger or equal, smaller or equal |
| `AND` / `OR` | both / at least one |
| `IN ('Valley', 'Hillside')` | one of these |
| `BETWEEN '2026-03-01' AND '2026-03-31'` | from ... to (both included) |
| `IS NULL` / `IS NOT NULL` | empty / not empty |
| `ORDER BY joined DESC` | newest first (DESC = big to small) |
| `DISTINCT` | each line only once |

---

## 4. Searching names

| Write | Finds |
|---|---|
| `= 'John'` | exactly `John`. Capitals and spaces count. |
| `LIKE 'jo%'` | starts with `jo` |
| `LIKE '%an%'` | has `an` anywhere |
| `LIKE 'J_hn'` | `J`, one letter, `hn` |
| `LOWER(TRIM(name)) = 'john'` | `John`, `JOHN`, `john ` (all of them) |

- `%` = any letters (any number, even none)
- `_` = exactly one letter
- `TRIM()` cuts spaces from the start and end. `LOWER()` makes small letters.

**Capitals: it depends on the database. Test with `John` and `john`.**

| | `LIKE` | `ILIKE` |
|---|---|---|
| **SQLite** (DB Browser) | ignores capitals (A-Z only) | does not exist: error |
| **PostgreSQL** | **checks** capitals | ignores capitals |
| **Every database** | `LOWER(name) LIKE 'jo%'` works | |

---

## 5. Counting and totals

| Write | Does | Spreadsheet |
|---|---|---|
| `COUNT(*)` | how many rows | `COUNT` / `COUNTA` |
| `SUM(amount)` | add up | `SUM` |
| `AVG(amount)` | average | `AVERAGE` |
| `MIN(amount)` / `MAX(amount)` | smallest / biggest | `MIN` / `MAX` |
| `ROUND(x)` / `ROUND(x, 1)` | round | `ROUND` |
| `... AS total` | name the answer column | |

```sql
SELECT member_no, COUNT(*) AS payments, SUM(amount) AS total
FROM contributions
GROUP BY member_no              -- one basket per member
HAVING SUM(amount) >= 1000      -- keep only big baskets
ORDER BY total DESC;
```

- **WHERE** chooses rows **before** grouping.
- **HAVING** chooses groups **after** adding up.
- Month from a date: `substr(paid_on, 1, 7)` → `'2026-03'`

**Dividing (see Basic Maths)**

| SQLite | Answer | Why |
|---|---|---|
| `7 / 2` | `3` | whole ÷ whole = whole number (the .5 is thrown away) |
| `7 / 2.0` or `7 * 1.0 / 2` | `3.5` | one number has a point, so decimals are kept |
| `7 % 2` | `1` | `%` = the remainder (modulo) |
| `7 / 0` | NULL (empty) | you cannot divide by 0. No error in SQLite! |
| `AVG(amount)` | a decimal | AVG always keeps decimals |

Spreadsheet: `=7/0` shows `#DIV/0!`. PostgreSQL: `7 / 0` stops with the error `division by zero`.

---

## 6. Linking tables (JOIN)

One member → many payments (**one-to-many**).

```sql
CREATE TABLE contributions (
  contribution_id INTEGER PRIMARY KEY,
  member_no TEXT NOT NULL REFERENCES members(member_no),
  paid_on   TEXT,
  amount    INTEGER CHECK (amount > 0),
  method    TEXT CHECK (method IN ('cash', 'mobile money'))
);
```

**JOIN** = follow the string from the payment to the member:

```sql
SELECT m.full_name, c.paid_on, c.amount
FROM contributions AS c
JOIN members AS m ON c.member_no = m.member_no;
```

**LEFT JOIN** = every member, even with no payments:

```sql
SELECT m.full_name, IFNULL(SUM(c.amount), 0) AS total
FROM members AS m
LEFT JOIN contributions AS c ON c.member_no = m.member_no
GROUP BY m.member_no;
```

**Good design (normalisation): "one fact, one place"**

| Step | Rule | Example of what to fix |
|---|---|---|
| **1NF** | One value in each cell. No repeating columns. | `crop1, crop2, crop3` → a `member_crops` table, one row per crop |
| **2NF** | Every column depends on the **whole** key. | `member_crops` (key `member_no` + `crop_id`) must not hold the member's name |
| **3NF** | Nothing but the key. | `district` follows from `village` → put it in a `villages` table |

Say it: **"The key, the whole key, and nothing but the key."**

---

## 7. Rules (constraints): the careful clerk

| Rule | Stops |
|---|---|
| `PRIMARY KEY` | two rows with the same key |
| `NOT NULL` | an empty value |
| `UNIQUE` | the same value twice |
| `CHECK (amount > 0)` | values that break the condition |
| `REFERENCES members(member_no)` | a link to a member who does not exist |
| `DEFAULT 1` | (fills in 1 if nothing is given) |

Errors look like: `CHECK constraint failed: amount > 0`. Read them. They tell you **which rule** said no.

Foreign keys work only when switched on: DB Browser does it for you. In Python write `con.execute("PRAGMA foreign_keys = ON")`.

---

## 8. Changing and deleting: 3 habits

1. **Backup first.** Close DB Browser, copy `coop.db` → `coop-backup-2026-12-22.db`.
2. **SELECT first** with the same WHERE. Are these the right rows?
3. **Then change**, and check "1 row affected".

```sql
SELECT * FROM members WHERE member_no = 'M003';
UPDATE members SET phone = '0700000199' WHERE member_no = 'M003';
```

```sql
SELECT * FROM contributions WHERE contribution_id = 15;
DELETE FROM contributions WHERE contribution_id = 15;
```

**No WHERE = EVERY ROW.**
Not saved yet? → **Revert Changes**. Already saved? → copy the backup back.

---

## 9. SQLite and PostgreSQL

| | SQLite | PostgreSQL |
|---|---|---|
| Lives in | one file | a server, many users at once |
| Open with | DB Browser, Python `sqlite3` | pgAdmin, `psql` |
| Date | `TEXT 'YYYY-MM-DD'` | `DATE` |
| Yes/No | `INTEGER` 0/1 | `BOOLEAN` true/false |
| Money with cents | INTEGER cents | `NUMERIC(10,2)` |
| Automatic number | `INTEGER PRIMARY KEY` | `GENERATED ALWAYS AS IDENTITY` |
| `LIKE` | ignores capitals | checks capitals |
| `ILIKE` | no | yes |
| `7 / 2`, `7 % 2` | 3, 1 | 3, 1 |
| `7 / 0` | NULL, no error | error: division by zero |

**Photos and files** do not go inside the database. They go in a **storage bucket** (the store room). The database keeps the **key** (the label number), e.g. `farmers/M004/2026-12-22-maize.jpg`.
