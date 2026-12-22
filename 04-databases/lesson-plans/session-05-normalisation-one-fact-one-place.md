# Session 5: Normalisation Part 1: One Fact, One Place

**Time:** 90 minutes · **Internet:** not needed · **Handout:** [Normalisation worked example](../handouts/normalisation-worked-example.md) (parts 1-3) · **Videos:** 4.10, 4.11 ([scripts](../videos/video-scripts.md))

## Objectives

By the end, each learner can:

1. Explain the slogan **"one fact, one place"**. **(DB9)**
2. Show the three problems of a flat sheet where facts repeat: **(DB10)**
   - **update problem:** John's phone is changed on one row and missed on another;
   - **insert problem:** you cannot write a new member until they pay;
   - **delete problem:** deleting someone's only payment deletes the member too.
3. Say what **first normal form (1NF)** means: one value in each cell, no repeating columns like `crop1`, `crop2`, `crop3`. **(DB11)**
4. Recognise **one-to-many** (one member, many payments) and **many-to-many** (members and crops), and say that many-to-many needs a **linking table** (`member_crops`). **(DB3, DB9)**

## Materials

- Laptops with DB Browser for SQLite
- `coop-flat.csv` on each laptop in **Documents/coop** (text below), or the SQL script below on a USB stick
- **Flat payment cards:** 8 cards, one per row of the flat sheet below, with **every** column written on each card (name, village, district, phone, crops, payment). Write John's phone on card 7 as `0700000112` (the mistake is on purpose).
- Blank cards, markers, string
- Handout: Normalisation worked example, parts 1-3

## The flat, messy co-op sheet

A clerk kept everything in **one** sheet. Every row is one payment, and the member's details are copied on every payment row. Save this as `coop-flat.csv` (UTF-8) in **Documents/coop**:

```
contribution_id,member_no,full_name,village,district,phone,joined,crop1,acres1,crop2,acres2,crop3,acres3,paid_on,amount,method
1,M001,Amina Okello,Riverside,North,0700000101,2024-01-15,maize,2,beans,1,,,2026-01-10,500,cash
2,M002,John Banda,Hillside,North,0700000102,2024-01-15,maize,3,,,,,2026-01-12,500,mobile money
3,M003,Grace Mwangi,Valley,South,0700000103,2024-02-03,tomatoes,0.5,beans,1,maize,1,2026-01-15,300,cash
4,M004,Peter Phiri,Riverside,North,0700000104,2024-03-10,maize,4,cassava,1,,,2026-02-05,500,mobile money
5,M001,Amina Okello,Riverside,North,0700000101,2024-01-15,maize,2,beans,1,,,2026-02-10,500,cash
6,M005,Mary Achieng,Hillside,North,0700000105,2024-03-10,beans,1.5,,,,,2026-02-20,200,cash
7,M002,John Banda,Hillside,North,0700000112,2024-01-15,maize,3,,,,,2026-03-08,500,mobile money
8,M006,Joseph Tembo,Valley,South,0700000106,2024-05-21,cassava,2,maize,1,,,2026-03-15,400,mobile money
```

If the CSV import is a problem, use this script instead (it makes the same `flat` table; every column is TEXT, as a CSV import would be):

```sql
CREATE TABLE flat (
  contribution_id TEXT,
  member_no TEXT,
  full_name TEXT,
  village TEXT,
  district TEXT,
  phone TEXT,
  joined TEXT,
  crop1 TEXT,
  acres1 TEXT,
  crop2 TEXT,
  acres2 TEXT,
  crop3 TEXT,
  acres3 TEXT,
  paid_on TEXT,
  amount TEXT,
  method TEXT
);

INSERT INTO flat VALUES
('1', 'M001', 'Amina Okello', 'Riverside', 'North', '0700000101', '2024-01-15', 'maize', '2', 'beans', '1', '', '', '2026-01-10', '500', 'cash'),
('2', 'M002', 'John Banda', 'Hillside', 'North', '0700000102', '2024-01-15', 'maize', '3', '', '', '', '', '2026-01-12', '500', 'mobile money'),
('3', 'M003', 'Grace Mwangi', 'Valley', 'South', '0700000103', '2024-02-03', 'tomatoes', '0.5', 'beans', '1', 'maize', '1', '2026-01-15', '300', 'cash'),
('4', 'M004', 'Peter Phiri', 'Riverside', 'North', '0700000104', '2024-03-10', 'maize', '4', 'cassava', '1', '', '', '2026-02-05', '500', 'mobile money'),
('5', 'M001', 'Amina Okello', 'Riverside', 'North', '0700000101', '2024-01-15', 'maize', '2', 'beans', '1', '', '', '2026-02-10', '500', 'cash'),
('6', 'M005', 'Mary Achieng', 'Hillside', 'North', '0700000105', '2024-03-10', 'beans', '1.5', '', '', '', '', '2026-02-20', '200', 'cash'),
('7', 'M002', 'John Banda', 'Hillside', 'North', '0700000112', '2024-01-15', 'maize', '3', '', '', '', '', '2026-03-08', '500', 'mobile money'),
('8', 'M006', 'Joseph Tembo', 'Valley', 'South', '0700000106', '2024-05-21', 'cassava', '2', 'maize', '1', '', '', '2026-03-15', '400', 'mobile money');
```

## Timed plan

| Time | What happens |
|---|---|
| 0-10 min | Warm-up (cards, hands on at once): John has a new phone. Change it on every card. |
| 10-20 min | Talk: one fact, one place; the 3 problems |
| 20-30 min | Activity A: load the flat sheet into DB Browser |
| 30-55 min | Activity B: make the 3 problems happen on the laptop |
| 55-75 min | Activity C (paper): 1NF, split the crops; one-to-many and many-to-many |
| 75-85 min | Check for understanding |
| 85-90 min | Homework |

## Trainer script

**Warm-up (start at once).** Spread the 8 flat payment cards on the table, shuffled. Say: "John Banda has a new phone number: `0700000102`. Correct every card." Groups search and correct. Then ask:

- "How many cards did you have to change?" (John's 2 cards: rows 2 and 7.)
- "Look at card 7. Was it already different?" (Yes: `0700000112`. Somebody once changed one card and not the other.)
- "Which is John's real number?" (We cannot tell from the cards! We must ask John.)

> "This is the **update problem**. The same fact, John's phone, was written in **two places**. Someone changed one place and missed the other. Now the book disagrees with itself. With 2 cards it is easy to fix. With 50 payment rows over 3 years, one is always missed."

**The slogan (write it big on the wall, leave it there for the whole topic):**

> "**One fact, one place.** John's phone is one fact. It must be written in **one** place only: on John's member card. Every other book writes only `M002`. When the phone changes, we change one place, and everyone who follows the `M002` string sees the new number."

**The other two problems (use the cards):**

> "Samuel Mensah, M008, joins today. He has not paid yet. Where do we write him? Every row in this sheet is a **payment**. To write Samuel, we must invent a payment row with no payment in it. That is the **insert problem**: we cannot record a new member until he pays."

> "Joseph Tembo, M006, has only one card: his 400 payment. The treasurer finds that this payment was a mistake and tears up the card. Where is Joseph now? Gone! His name, phone and crops were only on that card. That is the **delete problem**: deleting a payment deleted a member."

> "All three problems come from the same cause: **facts about different things are mixed in one row.** A row about a payment also carries facts about a member, a village and crops. Splitting the facts into separate tables is called **normalisation**. Normal means *following the rules*. There are three main steps, called first, second and third normal form. Today: the first one."

**First normal form (1NF):**

> "Rule 1: **one value in each cell.** Not `maize, beans` in one cell. Rule 2: **no repeating columns.** `crop1`, `crop2`, `crop3` is a repeating group. What if Grace starts a fourth crop? There is no column. What if we ask 'who grows beans?' We must look in three columns. In 1NF, each crop a member grows is **one row** in its own table."

**Relationships:**

> "One member makes many payments. Each payment belongs to one member. That is **one-to-many**: the string goes from many payment cards to one member card."

> "One member grows many crops. And one crop, maize, is grown by many members. That is **many-to-many**. You cannot tie it with one string per card. So we make a small **linking table**, `member_crops`: one row for each member-and-crop pair, like a card that says `M003 grows tomatoes on 0.5 acres`. Each of those cards has two strings: one to the member, one to the crop."

## Activity A: Load the flat sheet (laptops, 10 min)

1. DB Browser → **New Database** (Ctrl+N) → **Documents/coop** → name `coop-flat` → **Save** → **Cancel** the table window.
2. **File → Import → Table from CSV file...** → `coop-flat.csv` → **Open**.
3. **Table name:** `flat`. Tick **Column names in first line**. Separator: comma. Click **OK**.
4. (No CSV, or the import looks wrong? Instead go to **Execute SQL**, paste the script above, press **F5**.)
5. **Browse Data**, table `flat`. 8 rows, 16 columns. Scroll right: see the crops and the payment at the end.
6. **Ctrl+S** (Write Changes). This is our "before" picture.

## Activity B: Make the 3 problems happen (laptops, 25 min)

In **Execute SQL** on `coop-flat.db`. Driver changes at each ⟳.

**1. Repetition.** How many times is Amina's whole record written?

```sql
SELECT COUNT(*) FROM flat WHERE member_no = 'M001';
```

Result: **2**. "Her name, village, district, phone, joined date and both crops are written twice. Once would be enough."

**2. The update problem.** What is John's phone number?

```sql
SELECT DISTINCT member_no, full_name, phone FROM flat WHERE member_no = 'M002';
```

Result: **two rows**, `0700000102` and `0700000112`. "One member, two phone numbers. The book disagrees with itself." Find every member with this problem:

```sql
SELECT member_no, COUNT(DISTINCT phone) AS phones
FROM flat
GROUP BY member_no
HAVING COUNT(DISTINCT phone) > 1;
```

Result: **M002, 2**. ⟳

**3. The insert problem.** Samuel (M008) joins but has not paid. Write him in the only way the sheet allows:

```sql
INSERT INTO flat (member_no, full_name, village, district, phone, joined)
VALUES ('M008', 'Samuel Mensah', 'Hillside', 'North', '0700000108', '2024-08-19');

SELECT COUNT(*) AS payments FROM flat;
```

Result: **9**. "But there are only 8 payments! The sheet now says 9, because Samuel's row looks like a payment. Our counts are wrong." (`SELECT COUNT(amount) FROM flat;` gives 8: COUNT of a column skips empty values. But who remembers that every time?) ⟳

**4. The delete problem.** Payment 8 was a mistake. Delete it:

```sql
DELETE FROM flat WHERE contribution_id = '8';

SELECT * FROM flat WHERE member_no = 'M006';
```

Result: **nothing**. "Joseph Tembo has left the cooperative, without anyone deciding it! His phone and his crops are gone too."

**5. The 1NF problem.** Who grows beans?

```sql
SELECT DISTINCT member_no, full_name
FROM flat
WHERE crop1 = 'beans' OR crop2 = 'beans' OR crop3 = 'beans';
```

Result: Amina Okello, Grace Mwangi, Mary Achieng. "We had to look in three columns. And if somebody grows a fourth crop, there is nowhere to write it."

6. Click **Revert Changes**, so the flat sheet is back to its "before" picture.

## Activity C: Split the crops (paper, 20 min)

1. Each group takes a sheet of paper and draws a new table: **member_crops** with 3 columns: `member_no`, `crop`, `acres`.
2. Go through the flat cards. For each member, write **one row per crop**. Write each member only **once**, even if they have two payment cards (Amina!).
3. Check your answer: **11 rows**.

| member_no | crop | acres |
|---|---|---|
| M001 | maize | 2 |
| M001 | beans | 1 |
| M002 | maize | 3 |
| M003 | tomatoes | 0.5 |
| M003 | beans | 1 |
| M003 | maize | 1 |
| M004 | maize | 4 |
| M004 | cassava | 1 |
| M005 | beans | 1.5 |
| M006 | cassava | 2 |
| M006 | maize | 1 |

4. "Who grows beans?" Now you look in **one** column. "Can Grace add a fourth crop?" Yes: one more row.
5. Now draw the **crops** table: each crop written once with a number: 1 maize, 2 beans, 3 tomatoes, 4 cassava. Replace the crop words in member_crops with the numbers. (One fact, one place: the spelling `tomatoes` is written once.)
6. Tie string: from each member_crops card to its member card **and** to its crop card. Show: many strings to maize (5), many strings from Grace (3). That is many-to-many through a linking table.
7. **Keep these papers for session 6.**

## Paper fallback

- The warm-up and activity C are paper already.
- Activity B on paper: use the 8 flat cards.
  - Update: John's two cards disagree.
  - Insert: write a card for Samuel with the payment part empty; count the "payments": 9.
  - Delete: take away card 8; search for Joseph: gone.
  - 1NF: "Who grows beans?" Learners must read three boxes on every card.

## Check for understanding

| # | Question | Answer |
|---|---|---|
| 1 | "Say the slogan." | One fact, one place. |
| 2 | "John's phone is on 50 payment rows. The clerk changes 49. What is this problem called?" | The update problem (update anomaly). |
| 3 | "Why could we not write Samuel in the flat sheet?" | Every row is a payment; he has none. That is the insert problem. |
| 4 | "Joseph's only payment was deleted. What else was lost?" | Joseph himself: name, phone, crops. That is the delete problem. |
| 5 | "What two things does 1NF forbid?" | Two values in one cell (`maize, beans`); repeating columns (`crop1`, `crop2`, `crop3`). |
| 6 | "Members and crops: what kind of relationship? What do we need?" | Many-to-many; a linking table, `member_crops`. |

## Homework / practice

- Normalisation worked example handout, parts 1-3. Check with the answers at the end.
- Find a sheet or book at home, school, church or market where the same fact is written many times (a name with a phone on every line, a price on every sale). Write down: which fact repeats? What could go wrong?

## Trainer tips

- The word "anomaly" is hard. Use "problem" with learners. Write "update anomaly" etc. on the board once for those who will read more later.
- Keep the John's-phone story. It is the strongest example because everyone has had a friend with two numbers in their contacts.
- Some learners will say "just be careful". Answer: "The database cannot stop you writing John's phone twice in two different rows of a flat sheet. With one place, there is nothing to forget."
- `COUNT(*)` counts rows; `COUNT(amount)` counts rows where amount is not empty. That difference saved us in step 3, but it is a trap: a good design does not need the trick.
- The districts ("North", "South"), crop names and acres are made-up practice data, not real places or farm figures.
