# Session 4: Counting and Totals (COUNT, SUM, AVG, GROUP BY, HAVING)

**Time:** 90 minutes · **Internet:** not needed · **Handout:** [SQL cheat sheet](../handouts/sql-cheat-sheet.md) (section 5) · **Videos:** 4.6 ([scripts](../videos/video-scripts.md))

## Objectives

By the end, each learner can:

1. Use `COUNT(*)`, `SUM()`, `AVG()`, `MIN()`, `MAX()` on a whole table or with `WHERE`. **(DB6)**
2. Use `GROUP BY` to get one total per member, per village, per payment method, per month. **(DB6)**
3. Use `HAVING` to keep only some groups (e.g. members who paid 1000 or more). **(DB6)**
4. Give a column a clear name with `AS`. **(DB6)**
5. Say which spreadsheet formula does the same job (`COUNTIF`, `SUMIF`, a pivot table). **(DB6)**
6. Divide correctly in SQLite: whole-number division (`7/2` → 3), decimal division (`7/2.0` → 3.5), remainder (`7 % 2` → 1), and know that dividing by 0 gives NULL (empty) in SQLite. **(DB6)**

## Materials

- Laptops with `coop.db`
- The 15 contribution row cards; a few small baskets, bowls or envelopes (one per member)
- Handout: SQL cheat sheet, section 5

## Timed plan

| Time | What happens |
|---|---|
| 0-10 min | Warm-up (cards, hands on): sort payment cards into baskets per member, add up each basket |
| 10-20 min | Talk + demo: `COUNT`, `SUM`, `AVG`, `MIN`, `MAX` |
| 20-40 min | Activity A: totals for the whole cooperative, and dividing (link to Basic Maths) |
| 40-60 min | Activity B: `GROUP BY` (per member, per method, per month), `HAVING` |
| 60-75 min | Activity C: the treasurer's report |
| 75-90 min | Check for understanding, homework |

## Trainer script

**Warm-up (cards, start at once).** Give each group the 15 contribution cards and 8 baskets labelled M001 to M008. "Put each payment in its member's basket. Then add up each basket." When done: "Which basket is empty?" (M008.) "Which baskets have the most?" (M001, M002, M004: 1500 each.)

> "You just did **GROUP BY**. You made groups (baskets), one per member, and then you did a **SUM** in each group. The database does exactly this, in a blink, even with 100,000 cards."

**The five counting words (write on the board):**

| SQL | Means | Spreadsheet |
|---|---|---|
| `COUNT(*)` | how many rows | `=COUNT()` / `=COUNTA()` |
| `SUM(amount)` | add them up | `=SUM()` |
| `AVG(amount)` | the average | `=AVERAGE()` |
| `MIN(amount)` | the smallest | `=MIN()` |
| `MAX(amount)` | the biggest | `=MAX()` |

> "In the spreadsheet, you wrote `=SUM(D2:D16)`. In the database you write `SUM(amount)`. You don't say which cells. You say which **column**, and WHERE says which **rows**."

**AS:**

> "`AS` gives the answer column a nice name. `SUM(amount) AS total` puts the word `total` on top instead of `SUM(amount)`."

**GROUP BY:**

```sql
SELECT member_no, COUNT(*) AS payments, SUM(amount) AS total
FROM contributions
GROUP BY member_no;
```

> "GROUP BY member_no: make one basket per member number. Then for each basket: count the cards and add up the amounts. One line comes back **per basket**."

**HAVING:**

> "WHERE chooses **cards** before they go into baskets. HAVING chooses **baskets** after they are added up. 'Show me only members whose basket has 1000 or more': that is HAVING, because you can only know the total after adding."

## Activity A: Whole-cooperative totals and dividing (laptops, 20 min)

Open `coop.db` → **Execute SQL**. Navigators guess first, then run. ⟳ after every 2 queries.

| # | Question | SQL | Result |
|---|---|---|---|
| 1 | How many members? | `SELECT COUNT(*) FROM members;` | 8 |
| 2 | How many payments? | `SELECT COUNT(*) FROM contributions;` | 15 |
| 3 | Total money paid | `SELECT SUM(amount) AS total FROM contributions;` | 6500 |
| 4 | Average, smallest, biggest payment | `SELECT AVG(amount), MIN(amount), MAX(amount) FROM contributions;` | 433.333..., 200, 1000 |
| 5 | Average rounded to a whole number | `SELECT ROUND(AVG(amount)) AS average FROM contributions;` | 433.0 |
| 6 | Total paid by Amina (M001) | `SELECT SUM(amount) FROM contributions WHERE member_no = 'M001';` | 1500 |
| 7 | How many cash payments? | `SELECT COUNT(*) FROM contributions WHERE method = 'cash';` | 8 |

**Dividing: share the money (5 min, link to Basic Maths).** "The committee wants to share the 6500 equally among the 8 members. How much each?" Learners work it out on paper first (812.5). Then run, one line at a time:

| # | SQL | Result | Say |
|---|---|---|---|
| 8 | `SELECT 6500 / 8;` | **812** | "Both are whole numbers, so SQLite does **whole-number division**: it throws away the part after the point. Like sharing sacks: you cannot cut a sack." |
| 9 | `SELECT 6500 % 8;` | **4** | "`%` is the **remainder** (modulo) from Basic Maths: 8 × 812 = 6496, so 4 is left over." |
| 10 | `SELECT 6500 * 1.0 / 8;` | **812.5** | "Multiply by `1.0` first (or write `8.0`) and SQLite keeps the decimals." |
| 11 | `SELECT SUM(amount) / COUNT(*) FROM contributions;` | **433** | "Our own average: whole numbers again, so the .333 is lost." |
| 12 | `SELECT AVG(amount) FROM contributions;` | **433.333...** | "`AVG` always gives a decimal. Use AVG, or multiply by 1.0." |
| 13 | `SELECT 7 / 0;` | **empty (NULL)** | "Basic Maths: you cannot share among 0 people. SQLite does not shout; it quietly gives NULL, nothing. A spreadsheet shows `#DIV/0!`. PostgreSQL stops with an error: `division by zero`." |

> "So, two warnings. One: whole number divided by whole number loses the decimals in SQLite (and in PostgreSQL too). Two: dividing by zero gives nothing in SQLite, `#DIV/0!` in a spreadsheet, and an error in PostgreSQL. Always ask: could the bottom number be 0? For example, the average for a member who has never paid."

## Activity B: GROUP BY and HAVING (laptops, 20 min)

| # | Question | SQL | Result |
|---|---|---|---|
| 14 | Total per member | `SELECT member_no, COUNT(*) AS payments, SUM(amount) AS total FROM contributions GROUP BY member_no;` | M001 3/1500, M002 3/1500, M003 2/600, M004 2/1500, M005 2/400, M006 1/400, M007 2/600 |
| 15 | Same, biggest first | add `ORDER BY total DESC` at the end | 1500, 1500, 1500, 600, 600, 400, 400 |
| 16 | Per payment method | `SELECT method, COUNT(*) AS payments, SUM(amount) AS total FROM contributions GROUP BY method;` | cash 8 / 2800, mobile money 7 / 3700 |
| 17 | Members per village | `SELECT village, COUNT(*) AS members FROM members GROUP BY village;` | Hillside 3, Riverside 3, Valley 2 |
| 18 | Per month | `SELECT substr(paid_on, 1, 7) AS month, SUM(amount) AS total FROM contributions GROUP BY month ORDER BY month;` | 2026-01 1300, 2026-02 1200, 2026-03 900, 2026-04 800, 2026-05 300, 2026-06 1000, 2026-07 300, 2026-08 200, 2026-09 500 |
| 19 | Members who paid 1000 or more | `SELECT member_no, SUM(amount) AS total FROM contributions GROUP BY member_no HAVING SUM(amount) >= 1000;` | M001, M002, M004 (1500 each) |

Explain query 18: "`substr(paid_on, 1, 7)` takes 7 letters starting at letter 1: from `2026-03-15` it takes `2026-03`. So all March payments go in the March basket." (Like `LEFT()` in the spreadsheet.)

Ask after query 14: "Where is M008?" "He has no payments, so he has no basket in the contributions table. To see him with 0, we need the members table too. That needs JOIN, in session 7."

## Activity C: The treasurer's report (pairs, 10 min)

The treasurer must read out at the meeting: total money, number of payments, total by method, and the 3 members who paid most. Each pair writes the 4 queries, runs them, and writes the answers on paper as a short report. One pair reads theirs out.

Answers: 6500; 15; cash 2800 and mobile money 3700; M001, M002, M004 (all 1500).

## Paper fallback

- The basket game in the warm-up is the full paper version of `GROUP BY`. Repeat it with different baskets: one basket per **method** (cash / mobile money), then one per **month** (Jan to Sep).
- `HAVING`: "Keep only the baskets with 1000 or more. Put the others away."
- `COUNT`, `MIN`, `MAX`: count the cards, find the smallest and biggest card.
- Write each SQL query on the board next to the basket picture.

## Check for understanding

| # | Question | Answer |
|---|---|---|
| 1 | "Total of all mobile money payments?" | `SELECT SUM(amount) FROM contributions WHERE method = 'mobile money';` → 3700 |
| 2 | "What does GROUP BY do?" | Makes groups (baskets) of rows with the same value, and gives one answer line per group. |
| 3 | "WHERE or HAVING: 'only payments in 2026-03'?" | WHERE (it chooses rows before grouping). |
| 4 | "WHERE or HAVING: 'only villages with more than 2 members'?" | HAVING (you know the count only after grouping): `SELECT village, COUNT(*) FROM members GROUP BY village HAVING COUNT(*) > 2;` → Hillside 3, Riverside 3. |
| 5 | "Which month had the most money?" | January 2026: 1300. |
| 6 | "What spreadsheet function is like `SUM(...) ... WHERE member_no = 'M001'`?" | `SUMIF`. |
| 7 | "In SQLite, what is `9 / 2`? `9 % 2`? `9 / 2.0`?" | 4; 1; 4.5 |
| 8 | "What does SQLite give for `SELECT 500 / 0;`? And PostgreSQL? And a spreadsheet?" | SQLite: NULL (empty, no error). PostgreSQL: error "division by zero". Spreadsheet: `#DIV/0!`. |

## Homework / practice

- Practice exercises handout, **Set 3** (totals and groups).
- On paper: your household's spending for one week (food, transport, school, phone airtime). Group by kind, add up each group. Write the SQL you would use if it were a table called `spending` with columns `day`, `kind`, `amount`.

## Trainer tips

- When `GROUP BY` is confusing, go back to the baskets. Every time.
- A common error: `SELECT member_no, full_name, SUM(amount) FROM contributions ...`: there is no `full_name` in contributions. Answer: "That needs JOIN, in session 7. First, in sessions 5 and 6, we learn why the name is kept only in the members table."
- Another common mix-up: putting a column in `SELECT` that is not in `GROUP BY` and not inside `SUM`/`COUNT`. SQLite allows it and picks a value from the group; PostgreSQL refuses with an error such as `column "m.full_name" must appear in the GROUP BY clause or be used in an aggregate function`. (PostgreSQL does allow it when you group by that table's primary key, because then there is only one possible value.) Teach the safe habit: "every plain column in SELECT must also be in GROUP BY."
- Basic Maths link: whole-number division and `%` (remainder) work the same in SQLite and PostgreSQL (`7/2` = 3, `7 % 2` = 1). Division by zero does **not**: SQLite gives NULL, PostgreSQL gives an error. A NULL can hide a mistake, so check for it.
- `%` is useful for more than money: `WHERE contribution_id % 2 = 0` gives the even-numbered rows (2, 4, 6, ...), for example to split work between two clerks.
- `AVG` gives a decimal (433.333...). Use `ROUND(AVG(amount))` or `ROUND(AVG(amount), 1)` for one decimal place.
- When two members have the same total, their order can change between runs. Add a second sort: `ORDER BY total DESC, member_no`.
