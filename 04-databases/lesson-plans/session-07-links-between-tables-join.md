# Session 7: Links Between Tables (Foreign Keys and JOIN)

**Time:** 90 minutes · **Internet:** not needed · **Handout:** [SQL cheat sheet](../handouts/sql-cheat-sheet.md) (section 6) · **Videos:** 4.3, 4.7 ([scripts](../videos/video-scripts.md))

## Objectives

By the end, each learner can:

1. Explain why the contributions table keeps only `member_no`, not the full name, village and phone (write each fact **once**). **(DB3, DB9)**
2. Explain **one-to-many**: one member, many payments. **(DB3)**
3. Read a **foreign key**: `member_no TEXT NOT NULL REFERENCES members(member_no)`. **(DB3)**
4. Combine the two tables with `JOIN ... ON ...` to show names with payments. **(DB6)**
5. Use `LEFT JOIN` to include members with no payments (find who has not paid). **(DB6)**
6. Combine `JOIN` with `WHERE`, `GROUP BY` and `ORDER BY`. **(DB6)**

## Materials

- Laptops with `coop.db`
- Member row cards (8) and contribution row cards (15), a ball of string or wool, scissors, tape or pegs
- Board: draw the two tables side by side
- Handout: SQL cheat sheet, section 6

## Timed plan

| Time | What happens |
|---|---|
| 0-10 min | Warm-up (cards + string, hands on): link each payment to its member |
| 10-25 min | Talk: write it once; one-to-many; foreign key |
| 25-35 min | Activity A: look at the link inside coop.db; try to break it |
| 35-60 min | Activity B: JOIN queries |
| 60-75 min | Activity C: LEFT JOIN: who has not paid? |
| 75-85 min | Check for understanding |
| 85-90 min | Homework |

## Trainer script

**Warm-up (start at once).** Lay the 8 member cards in a row at the top of a table, the 15 contribution cards below. Each group ties (or pegs) a piece of string from each contribution card to the member card with the same number. Then ask:

- "How many strings go to Amina (M001)?" (3.)
- "How many strings go to Samuel (M008)?" (0.)
- "Can one payment card have two strings?" (No. One payment belongs to one member.)

> "One member, many payments. One payment, one member. This is called **one-to-many**. The string is the **link**."

**Why not write the name on every payment?** (Quick review of sessions 5 and 6.)

> "Remember: **one fact, one place.** Imagine the contributions book wrote the full name, village and phone on every payment line. Grace changes her phone number. Now you must find and change every line she ever paid. Miss one, and the book has two different phone numbers for Grace. Which is true?
> So we write Grace's details **once**, in the members table. The payment only writes `M003`. When we need the name, we follow the string. In the database, following the string is called **JOIN**."

**Foreign key (show the CREATE TABLE on the board):**

```sql
CREATE TABLE contributions (
  contribution_id INTEGER PRIMARY KEY,
  member_no TEXT NOT NULL REFERENCES members(member_no),
  paid_on   TEXT,
  amount    INTEGER CHECK (amount > 0),
  method    TEXT CHECK (method IN ('cash', 'mobile money'))
);
```

> "Look at `member_no`. It says `REFERENCES members(member_no)`: this column points to the member numbers in the members table. It is a **foreign key**: a key from another (foreign) table. It is the string. The clerk now checks: 'M099? There is no such member card. Refused.' And: 'You want to remove member M004, but he still has payments tied to him? Refused.'"

> "In the spreadsheet we had two sheets, Members and Contributions. Nothing linked them. You could type M099 and nobody noticed. Here the database **holds the string**."

> "In session 6 you split the messy flat sheet into tables, and you saw one long JOIN glue them back together. Today we learn JOIN properly, step by step, on the class database."

**JOIN (read it aloud):**

```sql
SELECT m.full_name, c.paid_on, c.amount
FROM contributions AS c
JOIN members AS m ON c.member_no = m.member_no;
```

> "FROM contributions, call it `c` for short. JOIN members, call it `m`. ON: follow the string: the member number on the payment equals the member number on the member card. Then show the member's full name, the date and the amount. `m.full_name` means: full_name from table m."

## Activity A: See the link and test it (laptops, 10 min)

1. Open `coop.db`. Click **Database Structure**. Click the arrow next to `contributions`. On the right you can see the full `CREATE TABLE` text in the **Schema** column. Find `REFERENCES members(member_no)`.
2. Click **Execute SQL**. Try to add a payment for a member who does not exist:

```sql
INSERT INTO contributions (member_no, paid_on, amount, method)
VALUES ('M099', '2026-10-01', 500, 'cash');
```

3. Error: **`FOREIGN KEY constraint failed`**. "There is no member card M099."
4. Try to remove a member who has payments:

```sql
DELETE FROM members WHERE member_no = 'M004';
```

5. Error: **`FOREIGN KEY constraint failed`**. "Peter still has payments tied to him. The clerk will not throw his card away."
6. Click **Revert Changes** to be safe.

If either command was **not** refused: foreign keys are off. **Edit → Preferences → Database**, tick **Foreign keys**, **OK**, close and reopen `coop.db`. (In SQL you can also run `PRAGMA foreign_keys = ON;`.)

## Activity B: JOIN (laptops, 25 min)

Driver changes after each 2 queries. Navigators guess first using the cards and string.

| # | Question | SQL | Result (first lines) |
|---|---|---|---|
| 1 | Every payment with the member's name | `SELECT m.full_name, c.paid_on, c.amount FROM contributions AS c JOIN members AS m ON c.member_no = m.member_no;` | 15 rows: Amina Okello 2026-01-10 500, John Banda 2026-01-12 500, Grace Mwangi 2026-01-15 300, ... |
| 2 | Payments by Riverside members, by date | `SELECT m.full_name, c.paid_on, c.amount FROM contributions AS c JOIN members AS m ON c.member_no = m.member_no WHERE m.village = 'Riverside' ORDER BY c.paid_on;` | 7 rows: Amina 01-10 500, Peter 02-05 500, Amina 02-10 500, Esther 04-02 300, Amina 04-11 500, Peter 06-18 1000, Esther 07-01 300 |
| 3 | Total per member **with names**, biggest first | `SELECT m.full_name, SUM(c.amount) AS total FROM members AS m JOIN contributions AS c ON c.member_no = m.member_no GROUP BY m.member_no ORDER BY total DESC, m.full_name;` | Amina Okello 1500, John Banda 1500, Peter Phiri 1500, Esther Njeri 600, Grace Mwangi 600, Joseph Tembo 400, Mary Achieng 400 |
| 4 | Total per village | `SELECT m.village, SUM(c.amount) AS total FROM members AS m JOIN contributions AS c ON c.member_no = m.member_no GROUP BY m.village ORDER BY total DESC;` | Riverside 3600, Hillside 1900, Valley 1000 |
| 5 | Phone numbers of everyone who paid by mobile money (each once) | `SELECT DISTINCT m.full_name, m.phone FROM contributions AS c JOIN members AS m ON c.member_no = m.member_no WHERE c.method = 'mobile money';` | John Banda, Peter Phiri, Joseph Tembo, Amina Okello, Esther Njeri (with phones) |

Explain `DISTINCT`: "show each line only once." (John paid by mobile money twice, but appears once.)

Ask after query 4: "Could you get 'total per village' from the contributions table alone?" (No. Village is only in members. The JOIN brings it.)

## Activity C: Who has not paid? LEFT JOIN (laptops, 15 min)

1. Look at query 3 again. Count the names: 7. "We have 8 members. Who is missing?" (Samuel Mensah, M008.) "A normal JOIN only shows members who have at least one string."
2. Run:

```sql
SELECT m.full_name,
       COUNT(c.contribution_id) AS payments,
       IFNULL(SUM(c.amount), 0) AS total
FROM members AS m
LEFT JOIN contributions AS c ON c.member_no = m.member_no
GROUP BY m.member_no
ORDER BY total;
```

3. Result: **Samuel Mensah 0 payments, total 0** at the top, then the others (Mary Achieng 2/400, Joseph Tembo 1/400, ...).
4. Explain:

> "LEFT JOIN means: keep **every** row from the first (left) table, the members, even if no string goes to it. Where there is no payment, the database writes NULL, meaning 'nothing'. `IFNULL(SUM(c.amount), 0)` says: if the total is nothing, show 0."

5. Only the members who have not paid:

```sql
SELECT m.member_no, m.full_name, m.phone
FROM members AS m
LEFT JOIN contributions AS c ON c.member_no = m.member_no
WHERE c.contribution_id IS NULL;
```

Result: **M008 Samuel Mensah 0700000108**. "Now the secretary knows whom to call."

## Paper fallback

- The card-and-string warm-up is the full fallback. For each query:
  - **JOIN:** walk along each string and read out "name, date, amount".
  - **WHERE village = 'Riverside':** only follow strings to Riverside cards.
  - **GROUP BY member:** gather all strings at each member card and add up.
  - **LEFT JOIN:** read **every** member card, including those with no string; write 0 for them.
- **Foreign key test:** a learner tries to tie a new payment card "M099" to a member: there is no such card, so the string has nowhere to go. Another tries to take away Peter's card: the strings are still tied, so it can't be lifted.

## Check for understanding

| # | Question | Answer |
|---|---|---|
| 1 | "Why does the contributions table keep only `member_no`?" | So each member's details are written once. If a phone changes, we change one row. |
| 2 | "One member, many payments. What do we call this?" | One-to-many. |
| 3 | "What does `REFERENCES members(member_no)` do?" | Makes `member_no` a foreign key: it must match a real member; the database refuses unknown numbers. |
| 4 | "Write a query: names and amounts of all cash payments." | `SELECT m.full_name, c.amount FROM contributions AS c JOIN members AS m ON c.member_no = m.member_no WHERE c.method = 'cash';` → 8 rows |
| 5 | "JOIN or LEFT JOIN to list all members with their totals, including those who paid nothing?" | LEFT JOIN (members on the left). |
| 6 | "Who has paid nothing?" | Samuel Mensah (M008). |

## Homework / practice

- Practice exercises handout, **Set 4** (JOIN).
- Draw two linked tables from your life with string lines, for example: **pupils** and **fee payments**; **water points** and **repair visits**; **farmers** and **deliveries of milk**. Mark the primary key in each and the foreign key in the "many" table.

## Trainer tips

- Always say "follow the string" for JOIN. Draw the string on the board every time.
- Short names `c` and `m` (aliases) save typing, but some learners find them confusing. It is fine to write the full names: `contributions.amount`, `members.full_name`.
- If learners forget `ON ...`, SQLite joins **every** payment with **every** member (15 × 8 = 120 rows). Show this once on purpose: "Without ON, the database ties every card to every card. Nonsense. ON says which string." (PostgreSQL does not even run a `JOIN` without `ON`: it gives a syntax error.)
- The link to the next topic: "Later, a **photos** table will also point to members with a foreign key. One member, many photos. But the photo itself will not be in the database, only its label." Save the details for session 10 and topic 05.
