# Session 3: Asking Questions (SELECT, WHERE, ORDER BY, LIMIT, LIKE)

**Time:** 90 minutes · **Internet:** not needed · **Handout:** [SQL cheat sheet](../handouts/sql-cheat-sheet.md) (sections 3-4) · **Videos:** 4.4, 4.5 ([scripts](../videos/video-scripts.md))

## Objectives

By the end, each learner can:

1. Show columns from a table with `SELECT ... FROM ...`. **(DB4)**
2. Choose rows with `WHERE`, using `=`, `>`, `<`, `>=`, `<=`, `<>`, `AND`, `OR`, `IN`, `BETWEEN`. **(DB4)**
3. Sort with `ORDER BY` (and `DESC`), and show only the first rows with `LIMIT`. **(DB4)**
4. Search names with `LIKE`, `%` (any letters) and `_` (exactly one letter). **(DB5)**
5. Explain: `=` checks capitals; SQLite's `LIKE` ignores capitals (A-Z only); PostgreSQL's `LIKE` checks capitals and its `ILIKE` ignores them; `LOWER()` works in all of them. **(DB5)**

## Materials

- Laptops with `Documents/coop/coop.db`
- Member row cards and contribution row cards
- Name cards from the Computer Basics session on text, numbers and capitals: `John`, `JOHN`, `john ` (with a little box for the hidden space), `Joan`, `Mary`, `josephine`, `Peter`
- Handout: SQL cheat sheet, sections 3-4

## Timed plan

| Time | What happens |
|---|---|
| 0-10 min | Warm-up (cards, hands on): "Secretary, show me..." game |
| 10-20 min | Talk + demo: `SELECT`, `FROM`, `WHERE` |
| 20-45 min | Activity A: questions to the members and contributions tables |
| 45-55 min | `ORDER BY`, `LIMIT` |
| 55-75 min | Activity B: searching names: `=`, `LIKE`, `%`, `_`, capitals |
| 75-85 min | Check for understanding |
| 85-90 min | Homework |

## Trainer script

**Warm-up game: "Secretary, show me..." (cards, start at once).** One learner is the secretary with the 8 member cards. Others ask:
- "Show me everyone from Valley." (Secretary holds up Grace and Joseph.)
- "Show me only the names and phones of Riverside members." (Secretary reads out just those two things.)
- "Show me the newest 3 members." (Secretary sorts by date joined, newest first, takes 3.)

> "You just did a **query**. A query is a question to the database. In SQL we write it in a fixed way, so the computer understands exactly. Every question starts with **SELECT**: 'show me'."

**SELECT (write on the board, read aloud):**

```sql
SELECT full_name, phone
FROM members
WHERE village = 'Riverside';
```

> "SELECT full_name, phone: show me the name and the phone. FROM members: from the members book. WHERE village = 'Riverside': only the rows where the village is Riverside. WHERE is like the **if** in Python: only the rows where the condition is true come back."

> "`SELECT *` means show **all** columns. The star means 'everything'."

**Comparisons:**

| Sign | Means |
|---|---|
| `=` | equal |
| `<>` (or `!=`) | not equal |
| `>` `<` | more than, less than |
| `>=` `<=` | more or equal, less or equal |
| `AND` | both must be true |
| `OR` | at least one must be true |
| `IN ('a', 'b')` | is one of these |
| `BETWEEN x AND y` | from x to y (including both) |

> "Dates written as `YYYY-MM-DD` can be compared like this too: `paid_on >= '2026-06-01'` means from the first of June."

**ORDER BY and LIMIT:**

> "ORDER BY sorts, like clicking a heading. ASC means small to big, A to Z. It is the normal way, so you do not need to write it. DESC means big to small, Z to A, newest first. LIMIT 3 means: only give me the first 3 lines. ORDER BY and LIMIT together answer questions like 'the 3 biggest payments'."

**Capitals and searching (the big link to Computer Basics):**

> "Remember the name cards from Computer Basics? `John`, `JOHN`, `john ` with a hidden space. To a person, the same man. To the computer, three different words. Let's see how SQLite searches them."

> "`=` is **exact**. Capitals matter, spaces matter. `name = 'john'` does not find `John`."

> "`LIKE` is for searching with patterns. `%` means *any letters, any number of them, even none*. `_` means *exactly one letter*. So `'jo%'` means 'starts with jo'."

> "Now, an important truth: **`LIKE` behaves differently in different databases.** In Computer Basics we said `LIKE` still checks capitals. That is true in **PostgreSQL**, the big database. But in **SQLite**, the one in front of you, `LIKE` **ignores** capitals, for the English letters A to Z. So here `LIKE 'jo%'` finds `John` **and** `JOHN`. PostgreSQL has a special word, `ILIKE`, to ignore capitals. SQLite does not know `ILIKE`; it gives an error. The lesson: **never assume. Test with `John` and `john`.**"

> "There is one way that works in every database: make everything small letters first with `LOWER()`, then compare: `LOWER(name) = 'john'`. And `TRIM()` cuts the hidden spaces off the start and end."

## Activity A: Questions to the cooperative (laptops, 25 min)

1. Open DB Browser. **Open Database** → `Documents/coop/coop.db`.
2. Click **Execute SQL**.
3. Type each query, press **Ctrl+Return**, and look at the result grid under the editor. Before running, the navigator **guesses** the answer from the row cards or the overview table. Then compare.
4. To keep earlier queries, you can put each on its own line and run only one: click inside it and press **Shift+F5** (execute current line), or select it with the mouse and press **Ctrl+Return** (runs only the selected text).

⟳ after every 3 queries.

| # | Question | SQL | Result |
|---|---|---|---|
| 1 | All members, all columns | `SELECT * FROM members;` | 8 rows |
| 2 | Names and phones from Riverside | `SELECT full_name, phone FROM members WHERE village = 'Riverside';` | Amina Okello 0700000101, Peter Phiri 0700000104, Esther Njeri 0700000107 |
| 3 | Payments of 500 or more | `SELECT * FROM contributions WHERE amount >= 500;` | 8 rows (ids 1, 2, 4, 5, 7, 10, 12, 15) |
| 4 | Payments in March 2026 | `SELECT * FROM contributions WHERE paid_on BETWEEN '2026-03-01' AND '2026-03-31';` | id 7 (M002, 500) and id 8 (M006, 400) |
| 5 | Payments from June 2026 | `SELECT * FROM contributions WHERE paid_on >= '2026-06-01';` | ids 12, 13, 14, 15 |
| 6 | Hillside members who joined before June 2024 | `SELECT full_name FROM members WHERE village = 'Hillside' AND joined < '2024-06-01';` | John Banda, Mary Achieng |
| 7 | Members from Valley or Hillside | `SELECT full_name FROM members WHERE village IN ('Valley', 'Hillside');` | John Banda, Grace Mwangi, Mary Achieng, Joseph Tembo, Samuel Mensah |
| 8 | Cash payments by M001 | `SELECT * FROM contributions WHERE member_no = 'M001' AND method = 'cash';` | ids 1 and 5 |

**Then ORDER BY and LIMIT:**

| # | Question | SQL | Result |
|---|---|---|---|
| 9 | Members A to Z | `SELECT full_name FROM members ORDER BY full_name;` | Amina Okello, Esther Njeri, Grace Mwangi, John Banda, Joseph Tembo, Mary Achieng, Peter Phiri, Samuel Mensah |
| 10 | The 3 newest members | `SELECT full_name, joined FROM members ORDER BY joined DESC LIMIT 3;` | Samuel Mensah 2024-08-19, Esther Njeri 2024-06-02, Joseph Tembo 2024-05-21 |
| 11 | The biggest payment | `SELECT * FROM contributions ORDER BY amount DESC LIMIT 1;` | id 12, M004, 1000 |

## Activity B: Searching names (laptops, 20 min)

1. In **Execute SQL** on `coop.db`, try:

| # | SQL | Result | Say |
|---|---|---|---|
| 1 | `SELECT * FROM members WHERE village = 'riverside';` | **nothing** | `=` is exact: `r` is not `R`. |
| 2 | `SELECT * FROM members WHERE village LIKE 'riverside';` | the 3 Riverside members | SQLite `LIKE` ignores capitals. |
| 3 | `SELECT full_name FROM members WHERE full_name LIKE 'jo%';` | John Banda, Joseph Tembo | "starts with jo" |
| 4 | `SELECT full_name FROM members WHERE full_name LIKE '%an%';` | John Banda, Grace Mwangi | "has `an` anywhere" |
| 5 | `SELECT full_name FROM members WHERE full_name LIKE '_a%';` | Mary Achieng, Samuel Mensah | "one letter, then `a`, then anything" |
| 6 | `SELECT member_no FROM members WHERE member_no LIKE 'M00_';` | M001 to M008 | `_` is exactly one character |

⟳

2. Now the messy names. Make a small practice table (it does not matter if you lose it):

```sql
CREATE TABLE visitors (name TEXT);
INSERT INTO visitors (name) VALUES
('John'), ('JOHN'), ('john '), ('Joan'), ('Mary'), ('josephine'), ('Peter');
```

Note: `'john '` has a space before the closing quote: the hidden space.

3. Run each line and compare with the table:

| # | SQL | Result in SQLite |
|---|---|---|
| a | `SELECT name FROM visitors WHERE name = 'John';` | `John` |
| b | `SELECT name FROM visitors WHERE name = 'john';` | nothing (only `john ` exists, with a space) |
| c | `SELECT name FROM visitors WHERE name LIKE 'john';` | `John`, `JOHN` (not `john `: the space!) |
| d | `SELECT name FROM visitors WHERE name LIKE 'jo%';` | `John`, `JOHN`, `john `, `Joan`, `josephine` |
| e | `SELECT name FROM visitors WHERE name LIKE 'J_hn';` | `John`, `JOHN` |
| f | `SELECT name FROM visitors WHERE LOWER(TRIM(name)) = 'john';` | `John`, `JOHN`, `john ` (all three!) |
| g | `SELECT name FROM visitors WHERE name ILIKE 'jo%';` | **Error**: `near "ILIKE": syntax error`. SQLite has no ILIKE. |

4. Talk: "Line f is the safe way that works everywhere: cut the spaces with TRIM, make small letters with LOWER, then compare."

5. Remove the practice table: `DROP TABLE visitors;` Then **Revert Changes** or **Write Changes**, as the trainer says (it does not matter for coop.db, but keep the cooperative file clean: Revert is better).

**The same searches in PostgreSQL (on the board, for comparison only, do not run in SQLite):**

| Search | SQLite | PostgreSQL |
|---|---|---|
| `name = 'john'` | exact | exact |
| `name LIKE 'jo%'` | ignores capitals (A-Z) | **checks** capitals: finds `josephine`, `john ` only |
| `name ILIKE 'jo%'` | error | ignores capitals |
| `LOWER(name) LIKE 'jo%'` | works | works |

## Paper fallback

- Use the **member row cards** and **name cards**. One learner is the database. Others write a query on paper, word by word, and hand it over. The "database" must follow it **exactly**:
  - `WHERE village = 'riverside'` → the database finds nothing, because the cards say `Riverside`.
  - `LIKE 'jo%'` "SQLite rules" → capitals don't count: John, JOHN, john, Joan, josephine.
  - `LIKE 'jo%'` "PostgreSQL rules" → capitals count: only john (with the space) and josephine.
  - `ORDER BY joined DESC LIMIT 3` → sort cards newest first, hand over the top 3.
- Hold up the `john ` card and point at the little box: "TRIM cuts this off."

## Check for understanding

| # | Question | Answer |
|---|---|---|
| 1 | "Write a query: names of all members from Hillside." | `SELECT full_name FROM members WHERE village = 'Hillside';` → John Banda, Mary Achieng, Samuel Mensah |
| 2 | "What does `%` mean? And `_`?" | `%` any letters (any number, even none); `_` exactly one letter. |
| 3 | "In SQLite, does `LIKE 'grace%'` find `Grace Mwangi`?" | Yes, SQLite `LIKE` ignores capitals for A-Z. |
| 4 | "In PostgreSQL, does `LIKE 'grace%'` find `Grace Mwangi`?" | No. Use `ILIKE 'grace%'` or `LOWER(full_name) LIKE 'grace%'`. |
| 5 | "Show the 2 smallest payments." | `SELECT * FROM contributions ORDER BY amount LIMIT 2;` → two payments of 200 (ids 6 and 14, both M005). |
| 6 | "Why does `name = 'john'` not find `john `?" | The hidden space: `'john '` is not exactly `'john'`. Use `TRIM()`. |

## Homework / practice

- Practice exercises handout, **Set 2** (SELECT and WHERE).
- Write 5 questions you would ask your cooperative's register book (for example "Who joined this year?"). Next to each, try to write the SQL.

## Trainer tips

- Read SQL aloud as a sentence every time: "show me ... from ... only where ... sorted by ...". It helps slow readers and those learning in a second language.
- The order of the words is fixed: `SELECT` → `FROM` → `WHERE` → `ORDER BY` → `LIMIT`. Write this on a card on the wall.
- Mistakes you will see: missing quotes around text (`WHERE village = Riverside` → `no such column: Riverside`); quotes around numbers (`amount >= '500'` behaves strangely in some databases: keep numbers bare).
- Extra facts for strong learners: SQLite's `LIKE` ignores capitals only for English letters A-Z. For other letters (for example `É` and `é`) it checks them, and SQLite's `LOWER()` also only changes A-Z. You can make SQLite's LIKE check capitals with `PRAGMA case_sensitive_like = ON;`. MySQL (another database) usually ignores capitals even with `=`. That is why we say: **test it**.
- The Computer Basics cheat sheet table about `LIKE 'J_hn'` finding only `John` is about PostgreSQL. In SQLite you just saw it finds `JOHN` too. Use this as a good discussion, not a contradiction.
