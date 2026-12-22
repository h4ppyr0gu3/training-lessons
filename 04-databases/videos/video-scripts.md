# 04 Databases: Video Scripts (4.1-4.12)

Scripts for the twelve videos in [LEARNING-PLAN.md](../../LEARNING-PLAN.md), section "4 · Databases". Every fact matches the lesson plans in [../lesson-plans/](../lesson-plans/00-overview.md) and the class database `coop.db` (8 members, 15 payments, total 6500).

## How to read these scripts

- Every video follows the lesson shape from the plan: **Hook → Show (beats) → Try it (pause) → Check (quiz) → Recap → Next**.
- Each scene has three parts:
  - **ON-SCREEN TEXT:** few, large words. These go into `i18n/<lang>.json`. Code on screen stays in English (SQL words do not get translated).
  - **NARRATION:** read first by a text-to-speech voice, then recorded per language. It is written the way it should be spoken: "M zero zero four", "fifteen hundred", "percent sign". Speed: about 130 words a minute.
  - **VISUAL:** what moves, and which Remotion component does it.
- The narration time given for each video counts only the spoken words. The Try-it countdown (15-30 s) and the quiz countdown (5 s) add to the film's length.
- Same look everywhere (Part A of the plan): text brown, numbers blue, right answers green ✓, wrong answers red ✗, keys as keycaps (`Ctrl` `S`).
- Names, villages and phone numbers are made-up practice data.

## Components used

| Component | Status (plan) | Used in |
|---|---|---|
| `TitleCard`, `AnalogyCard`, `Points`, `Closing` | built | all |
| `PauseAndTry`, `Quiz`, `Recap` | to build | all |
| `MockWindow` (a DB Browser for SQLite window: tabs **Database Structure**, **Browse Data**, **Execute SQL**; Write Changes / Revert Changes buttons) | to build (plan lists it for LibreOffice; same component, new skin) | 4.1, 4.2, 4.4, 4.8 |
| `DbTable` (a table with headings, type badges, rows that can glow, slide and fade) | to build | most |
| `TableLink` (two `DbTable`s with glowing strings between matching keys) | to build | 4.3, 4.7, 4.11 |
| `SqlQuery` (query types out word by word; matching rows light up; result grid appears) | to build | 4.4-4.9 |
| `CaseMatching` (`=` / `ILIKE`) | built | 4.5 |
| `LookupDemo`, `PivotDemo` | to build (spreadsheets) | 4.6, 4.7 |
| `SheetGrid` | to build (spreadsheets) | 4.2, 4.9 |
| `NormaliseSplit` (repeated columns lift out into their own table) | to build | 4.11, 4.12 |
| **`RuleGate`** (new): a gate in front of a `DbTable`; each incoming row card walks up; good rows pass with a green ✓; bad rows bounce back with a red ✗ and the error text in a speech bubble from a clerk | new | 4.1, 4.9 |
| **`FlatLedger`** (new): a long flat `DbTable` of payment rows where one fact (a phone) repeats; can "edit" cells one by one, glow mismatches red, and delete a row taking its facts with it | new | 4.10 |
| **`BackupCopy`** (new): a file icon `coop.db` is copied to `coop-backup-2026-12-22.db`, then to a USB stick; later the copy slides back to replace a broken file | new | 4.8 |
| **`NormalFormGates`** (new): three gates in a row labelled 1NF, 2NF, 3NF; a messy table walks through; at each gate one bad part is pulled out into its own small table | new | 4.12 |

---

## 4.1 Why databases?

**Goal:** Learners can say why a co-op with many users needs one database with rules, not many copies of a spreadsheet.
**Outcomes:** DB1. **Session:** 1. **Narration:** 286 words, about 2 min 12 s at 130 words a minute.

### Hook (about 15 s)

- **ON-SCREEN TEXT:** One book. Many clerks.
- **NARRATION:** "You already know a database. Every co-op has one. It is the register book. One official book, kept at the office. Today we ask: what happens when many clerks write in it?"
- **VISUAL:** `AnalogyCard`: a thick register book on a desk; three clerks walk up to it, each holding a pen.

### Show (about 69 s)

**Beat 1: the messy book.**
- **ON-SCREEN TEXT:** Same man? 3 spellings
- **NARRATION:** "Two clerks share one book. Look at what they wrote. John Banda. JOHN BANDA in capitals. john banda in small letters. Is that one man or three?"
- **VISUAL:** `DbTable` styled as a ruled paper page. Three rows appear, each with a different spelling of John Banda; the three names pulse red.

**Beat 2: more mistakes.**
- **ON-SCREEN TEXT:** "two hundred"? minus 500?
- **NARRATION:** "One clerk wrote 'two hundred' in words. You cannot add that up. Another wrote minus five hundred. A minus payment? And one phone number lost its first zero."
- **VISUAL:** The cells `two hundred`, `-500` and `700000102` glow red one after another, each with a small red ✗.

**Beat 3: many copies.**
- **ON-SCREEN TEXT:** 5 copies = 5 truths
- **NARRATION:** "A spreadsheet adds up for us. But it does not stop anyone writing rubbish. And if five clerks each keep their own copy, soon there are five different truths."
- **VISUAL:** One `SheetGrid` copies itself onto five small laptops; the total cell on each laptop shows a different blue number.

**Beat 4: the careful clerk.**
- **ON-SCREEN TEXT:** Database = book + careful clerk
- **NARRATION:** "A database is a register book kept by a computer. It has a careful clerk at the desk. The clerk checks every line. No name? Refused. Minus fifty? Refused."
- **VISUAL:** `RuleGate`: row cards walk to a clerk at a gate. A card with no name and a card with `-50` bounce back with red ✗; a good card passes with green ✓.

**Beat 5: what a database gives.**
- **ON-SCREEN TEXT:** One shared truth · Rules · Many users · Fast search
- **NARRATION:** "So a database gives us four things. One shared truth: one book, not five copies. Rules that stop bad data. Many people using it at the same time. And fast search, even in one hundred thousand lines."
- **VISUAL:** `Points`: four icons appear one by one: one book, a clerk with a stamp, five phones linked to one book, a magnifying glass over many rows.

### Try it (15 s of speech around a 25 s countdown)

- **ON-SCREEN TEXT:** ⏸ Think of a book at home. Write 3 rules.
- **NARRATION:** "Pause the video. Think of a real book: a sales book, a school register, a water-point log. Write three rules a careful clerk should check. For example: every row must have a date."
- **VISUAL:** `PauseAndTry` with a countdown ring; an exercise book icon and a pencil.

### Check (about 19 s of speech, plus a 5 s countdown)

- **ON-SCREEN TEXT:** What does the database "clerk" do?
  - A: Types the data for you
  - B: Checks every line and refuses bad ones ✓
  - C: Prints receipts
- **NARRATION:** "Question. What does the database clerk do? A, types the data for you. B, checks every line and refuses bad ones. C, prints receipts." After the countdown: "The answer is B. The rules check every line, so bad data cannot get in."
- **VISUAL:** `Quiz`; after 5 seconds, B turns green ✓, A and C turn red ✗.

### Recap (about 11 s)

- **ON-SCREEN TEXT:** 1. One shared book · 2. Rules check every line · 3. Many users, fast search
- **NARRATION:** "Remember. A database is one shared book. Its rules check every line. Many people can use it at once, and it searches fast."
- **VISUAL:** `Recap` card with three points.

### Next (about 3 s)

- **ON-SCREEN TEXT:** Next: Tables, rows and columns
- **NARRATION:** "Next video: tables, rows and columns."
- **VISUAL:** `Closing`.

---

## 4.2 Tables, rows and columns

**Goal:** Learners can name table, row and column, and give each column the right type.
**Outcomes:** DB2, DB4. **Session:** 2. **Narration:** 321 words, about 2 min 28 s at 130 words a minute.

### Hook (about 15 s)

- **ON-SCREEN TEXT:** The register → a table
- **NARRATION:** "You know the members page of the register book. Headings at the top: name, village, phone. One line for each member. A database keeps the same page. It calls it a table."
- **VISUAL:** `AnalogyCard`: a ruled register page with headings morphs into a clean grid.

### Show (about 89 s)

**Beat 1: table, row, column.**
- **ON-SCREEN TEXT:** Table · Row · Column
- **NARRATION:** "The whole members book is one table. One line, one member, is a row. A row is also called a record. Each heading is a column, also called a field. Our members table has eight rows and five columns."
- **VISUAL:** `DbTable` `members` with 8 rows. The whole table outlines (label "table"), then one row glows (label "row"), then the `village` column glows (label "column"). The numbers 8 and 5 appear in blue.

**Beat 2: from spreadsheet to table.**
- **ON-SCREEN TEXT:** Every column gets a type
- **NARRATION:** "In a spreadsheet you can type anything in any cell. In a database, every column has a type, chosen before the first row is written. Like printing the headings before the first member signs."
- **VISUAL:** `SheetGrid` with the Members sheet slides into a `DbTable`; a type badge drops onto each heading.

**Beat 3: text and numbers.**
- **ON-SCREEN TEXT:** TEXT · INTEGER · REAL
- **NARRATION:** "Names, villages and phone numbers are TEXT. We never add phone numbers, and text keeps the first zero. Whole numbers, like five hundred, are INTEGER. Numbers with a point, like thirty-seven point five kilos, are REAL."
- **VISUAL:** Badges `TEXT` on full_name, village, phone; `INTEGER` on an `amount` column; `REAL` on a `kg` column with `37.5` in blue.

**Beat 4: dates.**
- **ON-SCREEN TEXT:** 2026-03-15 (year-month-day)
- **NARRATION:** "SQLite has no date type. So we write dates as text: year, then month, then day. The fifteenth of March twenty twenty-six is two zero two six, dash, zero three, dash, one five. Then sorting also works."
- **VISUAL:** Dates `2026-01-10`, `2026-03-15`, `2026-02-05` shuffle, then sort into the right order. A wrong form `15/03/2026` is shown sorting into the wrong place with a red ✗.

**Beat 5: yes or no.**
- **ON-SCREEN TEXT:** Yes = 1 · No = 0
- **NARRATION:** "SQLite has no yes or no type either. Is the borehole working? We write one for yes, zero for no."
- **VISUAL:** A `water_points` `DbTable` with a `working` column: `1` with a green tap icon, `0` with a broken tap icon.

**Beat 6: the command.**
- **ON-SCREEN TEXT:** CREATE TABLE
- **NARRATION:** "In DB Browser, one command makes the table: CREATE TABLE members. One line per column: its name, then its type. Then press Control S to save."
- **VISUAL:** `MockWindow` (DB Browser, Execute SQL tab). `SqlQuery` types the `CREATE TABLE members (...)` command from session 2; keycaps `Ctrl` `S` appear.

### Try it (17 s of speech around a 25 s countdown)

- **ON-SCREEN TEXT:** ⏸ Which type? goats · phone · date of sale · borehole working?
- **NARRATION:** "Pause the video. Choose a type for each column: number of goats, phone number, date of a sale, and is the borehole working."
- **VISUAL:** `PauseAndTry`; four column headings with empty badges; countdown ring. After the pause, the answers drop in: `INTEGER`, `TEXT`, `TEXT 'YYYY-MM-DD'`, `INTEGER 0/1`.
- **NARRATION after the pause:** "Goats, INTEGER. Phone, TEXT. Date, TEXT, year-month-day. Borehole working, INTEGER, one or zero."

### Check (about 17 s of speech, plus a 5 s countdown)

- **ON-SCREEN TEXT:** Type for a phone number?
  - A: INTEGER
  - B: TEXT ✓
  - C: REAL
- **NARRATION:** "Question. What type do we use for a phone number? A, INTEGER. B, TEXT. C, REAL." After the countdown: "B, TEXT. We never add phone numbers, and as a number it would lose its first zero."
- **VISUAL:** `Quiz`; a phone `0700000101` loses its `0` next to A (red ✗); B turns green ✓.

### Recap (about 9 s)

- **ON-SCREEN TEXT:** Table = book · Row = one line · Every column has a type
- **NARRATION:** "Remember. A table is one book. A row is one line. Every column has a type, and dates are year-month-day."
- **VISUAL:** `Recap`.

### Next (about 2 s)

- **ON-SCREEN TEXT:** Next: Keys and links
- **NARRATION:** "Next video: keys and links."
- **VISUAL:** `Closing`.

---

## 4.3 Keys and links

**Goal:** Learners can explain a primary key, a foreign key and one-to-many with the members and contributions tables.
**Outcomes:** DB2, DB3. **Sessions:** 2, 7. **Narration:** 275 words, about 2 min 07 s at 130 words a minute.

### Hook (about 14 s)

- **ON-SCREEN TEXT:** Two John Bandas. One M002.
- **NARRATION:** "Two members can both be called John Banda. But the secretary writes a number on each member card. There is only one M zero zero two. That number is the key."
- **VISUAL:** `AnalogyCard`: two member cards with the same name; the number `M002` glows on one card only.

### Show (about 73 s)

**Beat 1: primary key.**
- **ON-SCREEN TEXT:** Primary key = names one row
- **NARRATION:** "In the members table, the column member number is the primary key. Primary means main. It names exactly one row, and it can never repeat."
- **VISUAL:** `DbTable` `members`; the `member_no` column gets a gold key badge. A new row `M001, Someone Else` tries to slide in and bounces off with red ✗ and the text `UNIQUE constraint failed: members.member_no`.

**Beat 2: payments keep only the number.**
- **ON-SCREEN TEXT:** contributions: only M004
- **NARRATION:** "Now the contributions table. Each payment does not write the full name, village and phone. It writes only the member number, like M zero zero four. Each fact is written once, on the member card."
- **VISUAL:** `DbTable` `contributions` appears to the right; its `member_no` column glows.

**Beat 3: the string.**
- **ON-SCREEN TEXT:** Foreign key = the string
- **NARRATION:** "The member number in contributions points to a member card. That is a foreign key: a key from another table. Think of a string tied from each payment card to its member card."
- **VISUAL:** `TableLink`: glowing lines run from each `member_no` in `contributions` to the matching row in `members`, one at a time.

**Beat 4: one-to-many.**
- **ON-SCREEN TEXT:** One member → many payments
- **NARRATION:** "Count the strings. Three go to Amina, M zero zero one. None go to Samuel, M zero zero eight: he has not paid yet. Each payment has only one string. One member, many payments. We call this one-to-many."
- **VISUAL:** Three lines to Amina's row pulse and a blue `3` appears; Samuel's row stays dim with a blue `0`.

**Beat 5: the clerk holds the string.**
- **ON-SCREEN TEXT:** REFERENCES members(member_no)
- **NARRATION:** "We write this rule as REFERENCES members, member number. Now the clerk checks it. A payment for M zero nine nine? There is no such member. Refused."
- **VISUAL:** `SqlQuery` shows `member_no TEXT NOT NULL REFERENCES members(member_no)`. A payment card `M099` reaches for a member card, finds none, and drops with red ✗ and `FOREIGN KEY constraint failed`.

### Try it (11 s of speech around a 25 s countdown)

- **ON-SCREEN TEXT:** ⏸ How many strings go to Peter, M004?
- **NARRATION:** "Pause the video. Look at the contributions table. How many strings go to Peter Phiri, M zero zero four?"
- **VISUAL:** `PauseAndTry` beside the `contributions` table. After the pause, Peter's two lines glow and a blue `2` appears.
- **NARRATION after the pause:** "Two. Peter paid twice."

### Check (about 17 s of speech, plus a 5 s countdown)

- **ON-SCREEN TEXT:** Amina paid 3 times. How many rows does she have in members?
  - A: 1 ✓
  - B: 3
- **NARRATION:** "Question. Amina paid three times. How many rows does she have in the members table? A, one. B, three." After the countdown: "A, one. Her details are written once. The three payments point to that one row."
- **VISUAL:** `Quiz`; A green ✓, B red ✗; three strings converge on one row.

### Recap (about 9 s)

- **ON-SCREEN TEXT:** Primary key names one row · Foreign key points to it · One member, many payments
- **NARRATION:** "Remember. The primary key names one row. The foreign key points to it, like a string. One member, many payments."
- **VISUAL:** `Recap`.

### Next (about 3 s)

- **ON-SCREEN TEXT:** Next: Asking questions with SELECT
- **NARRATION:** "Next video: asking questions with SELECT."
- **VISUAL:** `Closing`.

---

## 4.4 Asking questions with SELECT

**Goal:** Learners can read and write `SELECT … FROM … WHERE … ORDER BY … LIMIT`.
**Outcomes:** DB4. **Session:** 3. **Narration:** 289 words, about 2 min 13 s at 130 words a minute.

### Hook (about 14 s)

- **ON-SCREEN TEXT:** "Secretary, show me…"
- **NARRATION:** "You ask the secretary: show me everyone from Riverside. She looks through the cards and hands you three. Asking a database works the same way. It is called a query."
- **VISUAL:** `AnalogyCard`: a secretary at a desk picks three member cards from a box.

### Show (about 71 s)

**Beat 1: SELECT and FROM.**
- **ON-SCREEN TEXT:** SELECT = show me · FROM = from this table
- **NARRATION:** "Every question starts with SELECT. It means: show me. Then the columns: full name and phone. Then FROM members: from the members table."
- **VISUAL:** `SqlQuery` types `SELECT full_name, phone` then `FROM members`; the two columns light up in the `DbTable`.

**Beat 2: WHERE.**
- **ON-SCREEN TEXT:** WHERE = only these rows
- **NARRATION:** "WHERE village equals Riverside. Only the rows where this is true come back. Like the if in Python. Riverside is text, so it goes in single quotes."
- **VISUAL:** `SqlQuery` adds `WHERE village = 'Riverside';`. The 8 rows are scanned top to bottom; three rows glow; the others fade.

**Beat 3: run it.**
- **ON-SCREEN TEXT:** Ctrl + Return
- **NARRATION:** "In DB Browser, type it in Execute SQL and press Control and Return. The answer: Amina Okello, Peter Phiri and Esther Njeri, with their phones."
- **VISUAL:** `MockWindow` Execute SQL tab; keycaps `Ctrl` `Return`; the result grid shows the three names and phones.

**Beat 4: more ways to choose.**
- **ON-SCREEN TEXT:** = · > · < · AND · OR · BETWEEN
- **NARRATION:** "You can compare numbers too. Amount bigger than or equal to five hundred gives eight payments. Dates written year-month-day compare the same way: paid on from the first of June gives four payments."
- **VISUAL:** `SqlQuery` swaps in `WHERE amount >= 500` (8 rows glow, blue `8`), then `WHERE paid_on >= '2026-06-01'` (4 rows glow, blue `4`).

**Beat 5: ORDER BY and LIMIT.**
- **ON-SCREEN TEXT:** ORDER BY joined DESC LIMIT 3
- **NARRATION:** "ORDER BY sorts. DESC means biggest first, newest first. LIMIT three means only the first three lines. The three newest members are Samuel Mensah, Esther Njeri and Joseph Tembo."
- **VISUAL:** Rows slide into order by `joined`, newest on top; the top three stay, the rest fade.

**Beat 6: the fixed order.**
- **ON-SCREEN TEXT:** SELECT → FROM → WHERE → ORDER BY → LIMIT
- **NARRATION:** "The words always come in this order. Show me, from, only where, sorted by, only the first."
- **VISUAL:** Five word cards snap into a row.

### Try it (17 s of speech around a 30 s countdown)

- **ON-SCREEN TEXT:** ⏸ Write it: names of members from Hillside
- **NARRATION:** "Pause the video. Write a query for the names of all members from Hillside. Then run it in DB Browser."
- **VISUAL:** `PauseAndTry`; after the pause, `SqlQuery` types `SELECT full_name FROM members WHERE village = 'Hillside';` and the result shows John Banda, Mary Achieng, Samuel Mensah.
- **NARRATION after the pause:** "SELECT full name FROM members WHERE village equals Hillside. John Banda, Mary Achieng and Samuel Mensah."

### Check (about 20 s of speech, plus a 5 s countdown)

- **ON-SCREEN TEXT:** What does LIMIT 3 do?
  - A: Shows only the first 3 rows ✓
  - B: Shows rows with amount 3
  - C: Sorts by 3 columns
- **NARRATION:** "Question. What does LIMIT three do? A, shows only the first three rows. B, shows rows with amount three. C, sorts by three columns." After the countdown: "A. LIMIT cuts the answer after three lines. Use ORDER BY first to choose which three."
- **VISUAL:** `Quiz`.

### Recap (about 8 s)

- **ON-SCREEN TEXT:** SELECT shows · WHERE chooses · ORDER BY sorts, LIMIT cuts
- **NARRATION:** "Remember. SELECT shows columns. WHERE chooses rows. ORDER BY sorts, and LIMIT keeps only the first lines."
- **VISUAL:** `Recap`.

### Next (about 4 s)

- **ON-SCREEN TEXT:** Next: Finding text
- **NARRATION:** "Next video: finding text with equals, LIKE and ILIKE."
- **VISUAL:** `Closing`.

---

## 4.5 Finding text: `=`, `LIKE`, `ILIKE`

**Goal:** Learners can search names with `=`, `LIKE`, `%` and `_`, and know how capitals behave in SQLite and PostgreSQL.
**Outcomes:** DB5. **Sessions:** 3, 10. **Narration:** 305 words, about 2 min 21 s at 130 words a minute.

### Hook (about 14 s)

- **ON-SCREEN TEXT:** John · JOHN · john␣
- **NARRATION:** "Remember these name cards? John. JOHN in capitals. And john in small letters, with a hidden space at the end. To you, one man. To the computer, three different words."
- **VISUAL:** `CaseMatching` with the seven cards: `John`, `JOHN`, `john ` (a small box shows the space), `Joan`, `Mary`, `josephine`, `Peter`.

### Show (about 88 s)

**Beat 1: equals is exact.**
- **ON-SCREEN TEXT:** = is exact
- **NARRATION:** "Equals is exact. Capitals count and spaces count. Name equals John, with a capital J, finds only John. Name equals john in small letters finds nothing at all, because the only small john has a space."
- **VISUAL:** `CaseMatching`: `= 'John'` → only `John` glows green. `= 'john'` → no card glows; the space box on `john ` flashes red.

**Beat 2: percent sign.**
- **ON-SCREEN TEXT:** % = any letters
- **NARRATION:** "LIKE searches with a pattern. The percent sign means any letters, any number of them, even none. So J O percent means: starts with j o."
- **VISUAL:** `SqlQuery` types `LIKE 'jo%'`; the `%` is drawn as a stretchy box that grows to cover the rest of each name.

**Beat 3: underscore.**
- **ON-SCREEN TEXT:** _ = exactly one letter
- **NARRATION:** "The underscore means exactly one letter. J, underscore, H N matches John: J, one letter, then H N."
- **VISUAL:** `LIKE 'J_hn'`: the `_` is a single-letter slot that lights over the `o` in `John`.

**Beat 4: SQLite's LIKE ignores capitals.**
- **ON-SCREEN TEXT:** SQLite: LIKE ignores capitals (A to Z)
- **NARRATION:** "Now an important surprise. In SQLite, the database in DB Browser, LIKE ignores capitals for the letters A to Z. So LIKE j o percent finds John, JOHN, john with the space, Joan and josephine."
- **VISUAL:** Header "SQLite" with a DB Browser icon. Five cards glow green: `John`, `JOHN`, `john `, `Joan`, `josephine`.

**Beat 5: PostgreSQL checks capitals.**
- **ON-SCREEN TEXT:** PostgreSQL: LIKE checks · ILIKE ignores
- **NARRATION:** "In PostgreSQL, the big shared database, LIKE checks capitals. The same search finds only john with the space, and josephine. To ignore capitals there, use ILIKE. I for insensitive. But SQLite does not know ILIKE. It gives an error."
- **VISUAL:** Split screen: left "SQLite", right "PostgreSQL". On the right, only `john ` and `josephine` glow; then `ILIKE 'jo%'` makes all five glow. On the left, `ILIKE` gives a red box: `near "ILIKE": syntax error`.

**Beat 6: the safe way.**
- **ON-SCREEN TEXT:** LOWER(TRIM(name)) works everywhere
- **NARRATION:** "One way works in every database. TRIM cuts the spaces off the ends. LOWER makes small letters. Then compare. LOWER of TRIM of name equals john finds all three Johns. Never assume. Test with John and john."
- **VISUAL:** The three John cards pass through a "TRIM" scissors and a "LOWER" press, come out as `john`, and all three glow green.

### Try it (13 s of speech around a 25 s countdown)

- **ON-SCREEN TEXT:** ⏸ In SQLite, which cards does LIKE 'J_hn' find?
- **NARRATION:** "Pause the video. In SQLite, which name cards does LIKE J underscore H N find?"
- **VISUAL:** `PauseAndTry` over the seven cards. After the pause, `John` and `JOHN` glow green; `john ` stays dim.
- **NARRATION after the pause:** "John and JOHN. Not john with the space: the space makes it five letters."

### Check (about 14 s of speech, plus a 5 s countdown)

- **ON-SCREEN TEXT:** PostgreSQL: does LIKE 'grace%' find "Grace Mwangi"?
  - A: Yes
  - B: No ✓
- **NARRATION:** "Question. In PostgreSQL, does LIKE grace percent, in small letters, find Grace Mwangi? A, yes. B, no." After the countdown: "B, no. PostgreSQL's LIKE checks capitals. Use ILIKE, or LOWER."
- **VISUAL:** `Quiz`.

### Recap (about 9 s)

- **ON-SCREEN TEXT:** = exact · % many, _ one · Capitals: test it!
- **NARRATION:** "Remember. Equals is exact. Percent means any letters, underscore means one letter. Capitals depend on the database, so test it."
- **VISUAL:** `Recap`.

### Next (about 2 s)

- **ON-SCREEN TEXT:** Next: Counting and totals
- **NARRATION:** "Next video: counting and totals."
- **VISUAL:** `Closing`.

---

## 4.6 Counting and totals

**Goal:** Learners can use `COUNT`, `SUM`, `AVG`, `GROUP BY` and `HAVING`, and divide correctly.
**Outcomes:** DB6. **Session:** 4. **Narration:** 304 words, about 2 min 20 s at 130 words a minute.

### Hook (about 13 s)

- **ON-SCREEN TEXT:** One basket per member
- **NARRATION:** "Fifteen payment slips on the table. Put each slip in its member's basket. Then add up each basket. You have just done what a database calls GROUP BY."
- **VISUAL:** `AnalogyCard`: slips fly into eight labelled baskets, M001 to M008.

### Show (about 90 s)

**Beat 1: counting words.**
- **ON-SCREEN TEXT:** COUNT · SUM · AVG · MIN · MAX
- **NARRATION:** "Five counting words. COUNT: how many rows. Fifteen payments. SUM: add them up. Six thousand five hundred. AVG: the average. MIN and MAX: the smallest and the biggest."
- **VISUAL:** `SqlQuery` runs each one; the result appears in blue: `15`, `6500`, `433.33…`, `200`, `1000`.

**Beat 2: like the spreadsheet.**
- **ON-SCREEN TEXT:** SUM(amount) WHERE … = SUMIF
- **NARRATION:** "In the spreadsheet you wrote SUMIF. Here you write SUM of amount, WHERE member number equals M zero zero one. Amina's total is fifteen hundred."
- **VISUAL:** Split: `SheetGrid` with `=SUMIF(...)` on the left, `SqlQuery` on the right; both show blue `1500`.

**Beat 3: GROUP BY.**
- **ON-SCREEN TEXT:** GROUP BY member_no
- **NARRATION:** "GROUP BY member number makes one basket per member. SUM adds up each basket, and one line comes back per basket. Three members have fifteen hundred: M zero zero one, M zero zero two and M zero zero four."
- **VISUAL:** `PivotDemo` in database style: rows of `contributions` slide into groups by `member_no`; a total pops up over each group: 1500, 1500, 600, 1500, 400, 400, 600.

**Beat 4: where is Samuel?**
- **ON-SCREEN TEXT:** No payments = no basket
- **NARRATION:** "Where is Samuel, M zero zero eight? He has no payments, so he has no basket here. To see him with zero, we need the members table too."
- **VISUAL:** An empty basket labelled M008 sits apart, with a question mark.

**Beat 5: HAVING.**
- **ON-SCREEN TEXT:** WHERE picks rows · HAVING picks groups
- **NARRATION:** "WHERE chooses slips before they go into baskets. HAVING chooses baskets after they are added up. HAVING sum of amount at least one thousand keeps only the three baskets of fifteen hundred."
- **VISUAL:** Baskets under 1000 slide away; three remain with green ✓.

**Beat 6: careful with dividing.**
- **ON-SCREEN TEXT:** 6500 / 8 = 812 · 6500 % 8 = 4
- **NARRATION:** "Share six thousand five hundred among eight members. SQLite says eight hundred and twelve: whole numbers give a whole answer. The percent sign gives the remainder, four. Multiply by one point zero first to keep the decimals: eight hundred and twelve point five."
- **VISUAL:** `MangoShare`-style: 6500 coins shared into 8 piles of 812, with 4 left over (blue). Then `6500 * 1.0 / 8` → `812.5`. (Dividing by zero, which gives NULL in SQLite, stays in the session; it is not in this video.)

### Try it (13 s of speech around a 30 s countdown)

- **ON-SCREEN TEXT:** ⏸ Total for each payment method?
- **NARRATION:** "Pause the video. Write a query that gives the total for each payment method. Hint: GROUP BY method."
- **VISUAL:** `PauseAndTry`. After the pause: `SELECT method, SUM(amount) AS total FROM contributions GROUP BY method;` → cash 2800, mobile money 3700.
- **NARRATION after the pause:** "Cash, two thousand eight hundred. Mobile money, three thousand seven hundred."

### Check (about 13 s of speech, plus a 5 s countdown)

- **ON-SCREEN TEXT:** "Only members who paid 1000 or more": WHERE or HAVING?
  - A: WHERE
  - B: HAVING ✓
- **NARRATION:** "Question. Only members who paid one thousand or more in total. WHERE, or HAVING?" After the countdown: "HAVING. You only know the total after adding up each basket."
- **VISUAL:** `Quiz`.

### Recap (about 9 s)

- **ON-SCREEN TEXT:** GROUP BY = baskets · HAVING picks baskets · whole ÷ whole = whole
- **NARRATION:** "Remember. GROUP BY makes baskets. HAVING chooses baskets. And a whole number divided by a whole number loses its decimals."
- **VISUAL:** `Recap`.

### Next (about 2 s)

- **ON-SCREEN TEXT:** Next: Joining tables
- **NARRATION:** "Next video: joining tables."
- **VISUAL:** `Closing`.

---

## 4.7 Joining tables

**Goal:** Learners can combine members and contributions with `JOIN`, and find members with no payments with `LEFT JOIN`.
**Outcomes:** DB3, DB6. **Session:** 7. **Narration:** 309 words, about 2 min 23 s at 130 words a minute.

### Hook (about 15 s)

- **ON-SCREEN TEXT:** Who is M004?
- **NARRATION:** "The payments book says M zero zero four paid one thousand. Who is M zero zero four? You walk to the members book and look. The database can do that walk for you."
- **VISUAL:** `AnalogyCard`: a person walks from a payment slip to a member card and reads "Peter Phiri".

### Show (about 86 s)

**Beat 1: like a lookup.**
- **ON-SCREEN TEXT:** Spreadsheet: VLOOKUP · Database: JOIN
- **NARRATION:** "In the spreadsheet you used a lookup. VLOOKUP took a member number to the members sheet and brought the name back. In a database, this is called JOIN."
- **VISUAL:** `LookupDemo`: `M004` travels to the Members sheet, finds its row, and "Peter Phiri" slides back.

**Beat 2: the JOIN query.**
- **ON-SCREEN TEXT:** JOIN members ON c.member_no = m.member_no
- **NARRATION:** "FROM contributions, call it c. JOIN members, call it m. ON: the member number on the payment equals the member number on the member card. That is the string to follow."
- **VISUAL:** `SqlQuery` types the session 7 query: `SELECT m.full_name, c.paid_on, c.amount FROM contributions AS c JOIN members AS m ON c.member_no = m.member_no;`

**Beat 3: the tables zip together.**
- **ON-SCREEN TEXT:** 15 rows, with names
- **NARRATION:** "Watch the two tables zip together on member number. Fifteen rows come back. Now each payment shows a name: Amina Okello, John Banda, Grace Mwangi, and so on."
- **VISUAL:** `TableLink`: the two `DbTable`s slide together like a zip, matching `member_no` values meeting in the middle; the result grid fills with names.

**Beat 4: total per village.**
- **ON-SCREEN TEXT:** Riverside 3600 · Hillside 1900 · Valley 1000
- **NARRATION:** "The village is only in the members table. With JOIN and GROUP BY we get the total for each village. Riverside, three thousand six hundred. Hillside, one thousand nine hundred. Valley, one thousand."
- **VISUAL:** Joined rows slide into three village groups; totals pop up in blue.

**Beat 5: who is missing?**
- **ON-SCREEN TEXT:** JOIN shows only members with a string
- **NARRATION:** "Count the members in a JOIN list of totals: seven. We have eight. Samuel has no payments, so no string, so JOIN leaves him out."
- **VISUAL:** Seven member rows glow; Samuel's row stays grey with no line.

**Beat 6: LEFT JOIN.**
- **ON-SCREEN TEXT:** LEFT JOIN keeps every member
- **NARRATION:** "LEFT JOIN keeps every row from the left table, the members, even with no string. Where there is no payment, we get nothing, NULL. IFNULL turns that into zero. Samuel Mensah: zero payments, total zero. Now the secretary knows whom to call."
- **VISUAL:** `SqlQuery` changes `JOIN` to `LEFT JOIN`; Samuel's row slides in at the top of the result with `0` and `0` in blue.

### Try it (16 s of speech around a 25 s countdown)

- **ON-SCREEN TEXT:** ⏸ Without ON: how many rows? 15 × 8 = ?
- **NARRATION:** "Pause the video. If you forget ON, SQLite ties every payment to every member. Fifteen payments, eight members. How many rows come back?"
- **VISUAL:** `PauseAndTry`. After the pause: a tangle of lines, and a blue `120`.
- **NARRATION after the pause:** "One hundred and twenty. Nonsense rows. ON says which string to follow."

### Check (about 14 s of speech, plus a 5 s countdown)

- **ON-SCREEN TEXT:** List every member with their total, even if they paid nothing.
  - A: JOIN
  - B: LEFT JOIN ✓
- **NARRATION:** "Question. You want every member with their total, even members who paid nothing. JOIN, or LEFT JOIN?" After the countdown: "LEFT JOIN, with members on the left. It keeps every member."
- **VISUAL:** `Quiz`.

### Recap (about 8 s)

- **ON-SCREEN TEXT:** JOIN follows the string · ON says which · LEFT JOIN keeps everyone
- **NARRATION:** "Remember. JOIN follows the string. ON says which string. LEFT JOIN keeps every member, even with no payments."
- **VISUAL:** `Recap`.

### Next (about 2 s)

- **ON-SCREEN TEXT:** Next: Changing data safely
- **NARRATION:** "Next video: changing data safely."
- **VISUAL:** `Closing`.

---

## 4.8 Changing data safely

**Goal:** Learners can back up the database, then use `UPDATE` and `DELETE` with `WHERE`, checking with `SELECT` first.
**Outcomes:** DB7. **Session:** 8. **Narration:** 310 words, about 2 min 23 s at 130 words a minute.

### Hook (about 12 s)

- **ON-SCREEN TEXT:** Photocopy the register first
- **NARRATION:** "Before a new secretary starts, a wise co-op photocopies the register book. If something goes wrong, the old copy is still safe. That copy is a backup."
- **VISUAL:** `AnalogyCard`: a register book goes through a photocopier; the copy is locked in a cupboard.

### Show (about 84 s)

**Beat 1: the disaster.**
- **ON-SCREEN TEXT:** UPDATE … no WHERE
- **NARRATION:** "Watch this mistake. UPDATE members SET village equals Valley. No WHERE. The database does exactly what it is told. Eight rows affected. Everyone now lives in Valley!"
- **VISUAL:** `SqlQuery` types `UPDATE members SET village = 'Valley';`. In the `DbTable`, every village cell flips to `Valley` one after another; a red alarm light flashes; message `8 rows affected` in red.

**Beat 2: Revert.**
- **ON-SCREEN TEXT:** Not saved yet? Revert Changes
- **NARRATION:** "In DB Browser, nothing goes into the file until you press Write Changes. So Revert Changes takes it all back. But after Write Changes, only a backup can save you."
- **VISUAL:** `MockWindow`: cursor clicks **Revert Changes** (yellow click ripple); villages flip back. Then a crossed-out **Write Changes** button with a padlock.

**Beat 3: habit one, backup.**
- **ON-SCREEN TEXT:** 1. Backup first
- **NARRATION:** "So, three habits. One: backup first. Close DB Browser. Copy coop dot d b. Give the copy today's date in its name, year-month-day. Keep another copy on a USB stick in a different place."
- **VISUAL:** `BackupCopy`: `coop.db` copies to `coop-backup-2026-12-22.db`, then the copy flies onto a USB stick.

**Beat 4: habit two, SELECT first.**
- **ON-SCREEN TEXT:** 2. SELECT first
- **NARRATION:** "Two: SELECT first. Grace has a new phone. Run SELECT star FROM members WHERE member number equals M zero zero three. Exactly one row, Grace. Good."
- **VISUAL:** `SqlQuery` runs the SELECT; only Grace's row glows.

**Beat 5: habit three, the same WHERE.**
- **ON-SCREEN TEXT:** 3. UPDATE with the same WHERE
- **NARRATION:** "Three: copy the same WHERE into the UPDATE. SET phone equals the new number, WHERE member number equals M zero zero three. The message says one row affected. If it said eight, you would Revert."
- **VISUAL:** `SqlQuery`: `UPDATE members SET phone = '0700000199' WHERE member_no = 'M003';`; only Grace's phone cell changes; message `1 row affected` in green.

**Beat 6: DELETE is the same.**
- **ON-SCREEN TEXT:** No WHERE = EVERY ROW
- **NARRATION:** "DELETE works the same way, and the danger is the same. DELETE FROM contributions with no WHERE removes every payment. Always SELECT first, then DELETE with the same WHERE."
- **VISUAL:** A `DELETE` with `WHERE contribution_id = 15` removes one row cleanly; a ghost version without `WHERE` shows all rows fading in red.

### Try it (17 s of speech around a 30 s countdown)

- **ON-SCREEN TEXT:** ⏸ Joseph (M006) moved to Hillside. Write the 2 safe commands.
- **NARRATION:** "Pause the video. Joseph Tembo, M zero zero six, moved to Hillside. Write the two safe commands: look first, then change."
- **VISUAL:** `PauseAndTry`. After the pause: `SELECT * FROM members WHERE member_no = 'M006';` then `UPDATE members SET village = 'Hillside' WHERE member_no = 'M006';`
- **NARRATION after the pause:** "SELECT first, WHERE member number equals M zero zero six. Then UPDATE, with the same WHERE."

### Check (about 18 s of speech, plus a 5 s countdown)

- **ON-SCREEN TEXT:** You pressed Write Changes after a wrong DELETE. What saves you?
  - A: Revert Changes
  - B: The backup copy ✓
  - C: Nothing
- **NARRATION:** "Question. You pressed Write Changes after a wrong DELETE. What saves you now? A, Revert Changes. B, the backup copy. C, nothing." After the countdown: "B. After Write Changes, Revert cannot help. Close DB Browser and copy the backup back."
- **VISUAL:** `Quiz`; `BackupCopy` slides the backup back into place.

### Recap (about 9 s)

- **ON-SCREEN TEXT:** Backup · SELECT first · Same WHERE
- **NARRATION:** "Remember the three habits. Backup first. SELECT first. Then change, with the same WHERE, and check the row count."
- **VISUAL:** `Recap`.

### Next (about 3 s)

- **ON-SCREEN TEXT:** Next: Rules that protect data
- **NARRATION:** "Next video: rules that protect data."
- **VISUAL:** `Closing`.

---

## 4.9 Rules that protect data

**Goal:** Learners can name `NOT NULL`, `UNIQUE`, `CHECK` and foreign key rules, and read the error each one gives.
**Outcomes:** DB8. **Sessions:** 2, 8. **Narration:** 315 words, about 2 min 25 s at 130 words a minute.

### Hook (about 14 s)

- **ON-SCREEN TEXT:** The clerk at the gate
- **NARRATION:** "The treasurer refuses a payment slip with no name. She refuses minus fifty. She does not get tired. A database has rules like her, and they sit right at the gate."
- **VISUAL:** `AnalogyCard`: a treasurer at a gate stamps "NO" on a bad slip.

### Show (about 90 s)

**Beat 1: the spreadsheet could not stop it.**
- **ON-SCREEN TEXT:** Spreadsheet: a sign on the door
- **NARRATION:** "In the spreadsheet, data validation was like a sign on the door. Helpful, but anyone could paste around it, or delete it. In a database, the rules are part of the table. Nobody gets round them."
- **VISUAL:** `SheetGrid` with a validation drop-down; a pasted `-50` slips past it. Then a `RuleGate` closes in front of a `DbTable`.

**Beat 2: NOT NULL.**
- **ON-SCREEN TEXT:** NOT NULL = must be written
- **NARRATION:** "NOT NULL means the value must be written. A new member with no name walks to the gate. Refused. The message says: NOT NULL constraint failed, members dot full name."
- **VISUAL:** `RuleGate`: card `M009, (no name), Valley` bounces off; speech bubble `NOT NULL constraint failed: members.full_name`.

**Beat 3: UNIQUE and PRIMARY KEY.**
- **ON-SCREEN TEXT:** UNIQUE = never twice
- **NARRATION:** "UNIQUE means never the same value twice. The primary key is unique too. A second member M zero zero one? Refused: UNIQUE constraint failed."
- **VISUAL:** Card `M001, Someone Else` bounces off; bubble `UNIQUE constraint failed: members.member_no`.

**Beat 4: CHECK.**
- **ON-SCREEN TEXT:** CHECK (amount > 0)
- **NARRATION:** "CHECK tests a condition. Amount must be bigger than zero, so minus fifty is refused. Method must be exactly cash or mobile money. So Cash with a capital C is refused too. In the spreadsheet, Cash and cash both got in, and the totals came out wrong."
- **VISUAL:** Card `-50` bounces: `CHECK constraint failed: amount > 0`. Card `Cash` bounces: `CHECK constraint failed: method IN ('cash', 'mobile money')`; the capital `C` glows red.

**Beat 5: the foreign key.**
- **ON-SCREEN TEXT:** REFERENCES = must exist
- **NARRATION:** "The foreign key checks the link. A payment for M zero nine nine? No such member. Refused: FOREIGN KEY constraint failed."
- **VISUAL:** Card `M099` bounces; bubble `FOREIGN KEY constraint failed`.

**Beat 6: read the message.**
- **ON-SCREEN TEXT:** The error tells you which rule
- **NARRATION:** "Do not fear the error message. Read it aloud. It is the clerk saying which rule said no. Fix the value and try again. A good row, M zero zero eight paying five hundred by mobile money, passes."
- **VISUAL:** The good card passes with green ✓ and `1 row affected`.

### Try it (10 s of speech around a 25 s countdown)

- **ON-SCREEN TEXT:** ⏸ A payment of 0. Which rule says no?
- **NARRATION:** "Pause the video. Someone types a payment of zero. Which rule refuses it?"
- **VISUAL:** `PauseAndTry`; a card with amount `0` waits at the gate. After the pause, it bounces: `CHECK constraint failed: amount > 0`.
- **NARRATION after the pause:** "The CHECK rule. Zero is not bigger than zero."

### Check (about 14 s of speech, plus a 5 s countdown)

- **ON-SCREEN TEXT:** Which rule stops "Cash" with a capital C?
  - A: NOT NULL
  - B: CHECK ✓
  - C: UNIQUE
- **NARRATION:** "Question. Which rule stops Cash with a capital C? A, NOT NULL. B, CHECK. C, UNIQUE." After the countdown: "B, CHECK. The rule allows only exactly cash or mobile money."
- **VISUAL:** `Quiz`.

### Recap (about 12 s)

- **ON-SCREEN TEXT:** NOT NULL · UNIQUE · CHECK · REFERENCES
- **NARRATION:** "Remember. NOT NULL: must be written. UNIQUE: never twice. CHECK: must pass a test. REFERENCES: the link must exist. Write the rules when you create the table."
- **VISUAL:** `Recap`.

### Next (about 4 s)

- **ON-SCREEN TEXT:** Next: Why duplication hurts
- **NARRATION:** "Next video: why writing the same fact twice hurts."
- **VISUAL:** `Closing`.

---

## 4.10 Why duplication hurts

**Goal:** Learners can explain the update, insert and delete problems of a flat sheet where facts repeat.
**Outcomes:** DB10. **Session:** 5. **Narration:** 324 words, about 2 min 30 s at 130 words a minute.

### Hook (about 15 s)

- **ON-SCREEN TEXT:** A friend with two numbers
- **NARRATION:** "Have you ever had a friend with two numbers in your phone? Which one is right? You must ask him. A book that writes one fact in many places has the same problem."
- **VISUAL:** `AnalogyCard`: a phone contact list with "John" twice, two different numbers, a question mark.

### Show (about 85 s)

**Beat 1: the flat sheet.**
- **ON-SCREEN TEXT:** Everything in one sheet
- **NARRATION:** "A clerk kept everything in one sheet. Every row is one payment. But each row also copies the member's name, village and phone. John has paid for three years: his phone is written on fifty rows."
- **VISUAL:** `FlatLedger`: a long sheet scrolls; John Banda's name and phone `0700000102` repeat down fifty rows (row count in blue).

**Beat 2: the update problem.**
- **ON-SCREEN TEXT:** Changed 49. Missed 1.
- **NARRATION:** "John gets a new phone. The clerk changes it, row by row. Forty-nine rows. She misses the fiftieth. Now the book says two different things. Two truths, and we cannot tell which is right. This is the update problem."
- **VISUAL:** `FlatLedger` edits phone cells one by one (counter in blue up to 49); row 50 keeps the old number. Both numbers glow red: "two truths".

**Beat 3: the insert problem.**
- **ON-SCREEN TEXT:** No payment = no place to write
- **NARRATION:** "Samuel joins today. He has not paid yet. Where do we write him? Every row is a payment. We would have to invent a fake payment row. This is the insert problem."
- **VISUAL:** A new member card for Samuel hovers over the sheet; every row slot is labelled "payment"; the card cannot land. A fake empty payment row appears, flashing red.

**Beat 4: the delete problem.**
- **ON-SCREEN TEXT:** Delete a payment → lose a member
- **NARRATION:** "Joseph has only one row: his four hundred payment. It was typed by mistake, so the clerk deletes it. Where is Joseph now? Gone. His name, his phone and his crops were only on that row. This is the delete problem."
- **VISUAL:** `FlatLedger` deletes Joseph Tembo's single row; his name, phone and crops crumble away with it. A search for `M006` finds nothing.

**Beat 5: one cause.**
- **ON-SCREEN TEXT:** One fact, one place
- **NARRATION:** "All three problems have one cause. Facts about different things are mixed in one row: a payment, a member, a village, crops. The fix: one fact, one place. John's phone lives on his member card only."
- **VISUAL:** The words "One fact, one place" stamp onto the screen. John's phone flies off the fifty rows into one member card.

### Try it (25 s of speech around a 25 s countdown)

- **ON-SCREEN TEXT:** ⏸ A price on every sale row. What could go wrong?
- **NARRATION:** "Pause the video. A market book writes the price list and the buyer's phone on every sale. Which facts repeat? What could go wrong?"
- **VISUAL:** `PauseAndTry`; a small sales sheet with a buyer's phone repeated.
- **NARRATION after the pause:** "The buyer's phone repeats. Miss one row when it changes, and the book disagrees with itself. The price on the day of a sale is history, so it may stay."

### Check (about 14 s of speech, plus a 5 s countdown)

- **ON-SCREEN TEXT:** Joseph's only payment row is deleted. What else is lost?
  - A: Nothing
  - B: Joseph: his name, phone and crops ✓
- **NARRATION:** "Question. Joseph's only payment row is deleted. What else is lost? A, nothing. B, Joseph himself: his name, phone and crops." After the countdown: "B. That is the delete problem."
- **VISUAL:** `Quiz`.

### Recap (about 7 s)

- **ON-SCREEN TEXT:** Update · Insert · Delete problems → One fact, one place
- **NARRATION:** "Remember. Repeated facts cause the update, insert and delete problems. The cure: one fact, one place."
- **VISUAL:** `Recap`.

### Next (about 3 s)

- **ON-SCREEN TEXT:** Next: Normalisation
- **NARRATION:** "Next video: normalisation. One fact, one place."
- **VISUAL:** `Closing`.

---

## 4.11 Normalisation: one fact, one place

**Goal:** Learners can split a flat sheet into linked tables: repeated member details into `members`, and `crop1/crop2/crop3` into rows.
**Outcomes:** DB9, DB11 (1NF), DB3. **Sessions:** 5, 6. **Narration:** 316 words, about 2 min 26 s at 130 words a minute.

### Hook (about 12 s)

- **ON-SCREEN TEXT:** A member card + payment slips
- **NARRATION:** "A good secretary writes each member's details once, on a member card. Payment slips write only the member number. That habit has a name: normalisation."
- **VISUAL:** `AnalogyCard`: one member card, several slips each marked `M002`, tied to the card by string.

### Show (about 85 s)

**Beat 1: what is each fact about?**
- **ON-SCREEN TEXT:** What is this fact about?
- **NARRATION:** "Look at the flat sheet's sixteen columns. For each one, ask: what is this fact about? Paid on, amount and method are about a payment. Name, phone and joined are about a member."
- **VISUAL:** `NormaliseSplit` starts: the 16 column headings of `coop-flat.csv` light up in colours: payment columns one colour, member columns another, crop columns a third.

**Beat 2: lift out the member.**
- **ON-SCREEN TEXT:** members: each member once
- **NARRATION:** "The member columns lift out into their own table, members. Each member is written once. Amina had two payment rows, but now she has one member row."
- **VISUAL:** `NormaliseSplit`: the name, village, phone and joined columns rise out of the flat sheet; duplicate rows merge into one; a `members` table of 6 rows forms.

**Beat 3: leave the number behind.**
- **ON-SCREEN TEXT:** contributions keeps member_no
- **NARRATION:** "What stays in the payments table? Only the member number. It is the string that points back to the member."
- **VISUAL:** The `contributions` table remains with `contribution_id, member_no, paid_on, amount, method`; a `TableLink` line ties each `member_no` to `members`.

**Beat 4: unfold the crops.**
- **ON-SCREEN TEXT:** crop1, crop2, crop3 → rows
- **NARRATION:** "Now crop one, crop two, crop three. Repeating columns break the first rule: one value per box, no repeating columns. What if Grace grows a fourth crop? There is no column. So the crops unfold into rows. One row for each member and crop."
- **VISUAL:** Grace's row: `tomatoes 0.5`, `beans 1`, `maize 1` unfold downward into three rows of a new `member_crops` table. All rows unfold; a counter shows `11` rows in blue.

**Beat 5: many-to-many.**
- **ON-SCREEN TEXT:** members ↔ member_crops ↔ crops
- **NARRATION:** "One member grows many crops. One crop, maize, is grown by many members. That is many-to-many. So member crops is a linking table. Each row has two strings: one to the member, one to the crop."
- **VISUAL:** A `crops` table (1 maize, 2 beans, 3 tomatoes, 4 cassava) appears. `TableLink` draws lines from each `member_crops` row to both tables: five lines converge on maize, three on Grace.

**Beat 6: glue it back.**
- **ON-SCREEN TEXT:** JOIN rebuilds the long sheet
- **NARRATION:** "The treasurer still wants one long sheet? No problem. A JOIN glues the tables back together, in one question. Split for storing. Join for reading."
- **VISUAL:** The tables zip back together into the flat view; John's phone is the same on both of his rows (green ✓).

### Try it (18 s of speech around a 30 s countdown)

- **ON-SCREEN TEXT:** ⏸ Write Amina's crops as member_crops rows
- **NARRATION:** "Pause the video. Amina grows maize on two acres and beans on one acre. Write her rows for the member crops table: member number, crop, acres."
- **VISUAL:** `PauseAndTry` with an empty 3-column table. After the pause: `M001 | maize | 2` and `M001 | beans | 1`.
- **NARRATION after the pause:** "Two rows. M zero zero one, maize, two. M zero zero one, beans, one."

### Check (about 19 s of speech, plus a 5 s countdown)

- **ON-SCREEN TEXT:** After normalising, where does John's phone live?
  - A: On every payment row
  - B: Once, in members ✓
  - C: In member_crops
- **NARRATION:** "Question. After normalising, where does John's phone live? A, on every payment row. B, once, in the members table. C, in member crops." After the countdown: "B. One fact, one place. Change it once, and every JOIN shows the new number."
- **VISUAL:** `Quiz`.

### Recap (about 8 s)

- **ON-SCREEN TEXT:** Each fact once · Keep the key as a link · Repeating columns → rows
- **NARRATION:** "Remember. Write each fact once. Leave the key behind as the link. Turn repeating columns into rows."
- **VISUAL:** `Recap`.

### Next (about 4 s)

- **ON-SCREEN TEXT:** Next: The normal forms in plain words
- **NARRATION:** "Next video: the normal forms, in plain words."
- **VISUAL:** `Closing`.

---

## 4.12 The normal forms in plain words

**Goal:** Learners can explain 1NF, 2NF and 3NF in plain words, and say when a little duplication is fine.
**Outcomes:** DB11, DB9. **Session:** 6. **Narration:** 328 words, about 2 min 31 s at 130 words a minute.

### Hook (about 15 s)

- **ON-SCREEN TEXT:** The key, the whole key, and nothing but the key
- **NARRATION:** "In court, a witness promises: the truth, the whole truth, and nothing but the truth. A good table makes a promise too: the key, the whole key, and nothing but the key."
- **VISUAL:** `AnalogyCard`: a hand on a book; the words change from "truth" to "key".

### Show (about 89 s)

**Beat 1: three gates.**
- **ON-SCREEN TEXT:** 1NF · 2NF · 3NF
- **NARRATION:** "Picture three gates. At each gate, one kind of mess is taken out."
- **VISUAL:** `NormalFormGates`: three gates in a row labelled 1NF, 2NF, 3NF. The flat co-op sheet walks up to the first gate.

**Beat 2: first gate.**
- **ON-SCREEN TEXT:** 1NF: one value per box
- **NARRATION:** "First gate, first normal form. One value in each box, and no repeating columns. Maize comma beans in one cell? Not allowed. Crop one, crop two, crop three? Not allowed. They become rows in member crops."
- **VISUAL:** At gate 1, a cell `maize, beans` splits into two cells; `crop1/crop2/crop3` unfold into rows (as in 4.11).

**Beat 3: second gate.**
- **ON-SCREEN TEXT:** 2NF: depends on the WHOLE key
- **NARRATION:** "Second gate: every column depends on the whole key. In member crops, the key is a pair: member number plus crop. Acres needs both: Amina has two acres of maize, one of beans. So acres stays. The member's name needs only half the key. So the name leaves."
- **VISUAL:** At gate 2, a `member_crops` table with columns `member_no + crop_id (key) | full_name | acres`. `acres` gets a green ✓ with two arrows, one from each half of the key. `full_name` has only one arrow, from `member_no`; it turns red and slides out to `members`.

**Beat 4: third gate.**
- **ON-SCREEN TEXT:** 3NF: nothing BUT the key
- **NARRATION:** "Third gate: nothing but the key. Is district a fact about the member? No. Everyone in Riverside is in North district. District depends on the village. So it moves to a small villages table."
- **VISUAL:** At gate 3, `members` has `village` and `district`; an arrow goes from `village` to `district` (not from the key). `district` lifts out with `village` into a `villages` table: Riverside North, Hillside North, Valley South.

**Beat 5: out the other side.**
- **ON-SCREEN TEXT:** villages · members · crops · member_crops · contributions
- **NARRATION:** "Out of the last gate come five tidy tables. Each one is about one thing. Each fact lives in one place."
- **VISUAL:** Five `DbTable`s fan out with `TableLink` strings between them.

**Beat 6: when repeating is fine.**
- **ON-SCREEN TEXT:** Store once. Copies for reading are fine.
- **NARRATION:** "Is repeating ever fine? Yes, for reading: a printed report, a file for the bank, a view made fresh each time. And history, like the price on the day of a sale. The true copy still lives in one place."
- **VISUAL:** Icons: a printed report, a CSV file, a view window, a sale slip with "price on that day"; each one has a thin line back to the single true table.

### Try it (14 s of speech around a 25 s countdown)

- **ON-SCREEN TEXT:** ⏸ Which table gets "acres"? Why?
- **NARRATION:** "Pause the video. Acres: does it go in members, in crops, or in member crops? Say why."
- **VISUAL:** `PauseAndTry`; three table icons and an `acres` card.
- **NARRATION after the pause:** "Member crops. Acres depends on the member and the crop together: the whole key."

### Check (about 18 s of speech, plus a 5 s countdown)

- **ON-SCREEN TEXT:** District written on every member row breaks which rule?
  - A: 1NF
  - B: 2NF
  - C: 3NF ✓
- **NARRATION:** "Question. District written on every member row. Which rule does it break? A, first normal form. B, second. C, third." After the countdown: "C, third normal form. District depends on the village, not on the member. Nothing but the key."
- **VISUAL:** `Quiz`; gate 3 lights up green.

### Recap (about 8 s)

- **ON-SCREEN TEXT:** 1NF one value per box · 2NF whole key · 3NF nothing but the key
- **NARRATION:** "Remember. First: one value per box. Second: depend on the whole key. Third: nothing but the key."
- **VISUAL:** `Recap`.

### Next (about 7 s)

- **ON-SCREEN TEXT:** Next topic: Storage buckets
- **NARRATION:** "That is the end of the database videos. Next topic: storage buckets, where the photos go."
- **VISUAL:** `Closing`: a register book next to a store room door labelled `coop-photos`.
