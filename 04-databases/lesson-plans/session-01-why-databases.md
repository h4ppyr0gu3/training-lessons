# Session 1: Why Databases? From the Register Book to a Database

**Time:** 75 minutes · **Internet:** not needed · **Handout:** [DB Browser step by step](../handouts/db-browser-step-by-step.md) (sections 1-3) · **Videos:** 4.1 ([scripts](../videos/video-scripts.md))

## Objectives

By the end, each learner can:

1. Say 3 problems that happen when many people share one spreadsheet or book (different spellings, empty or wrong values, many copies, no links). **(DB1)**
2. Say in one sentence what a database is: "a register book kept by a computer, with a clerk who checks every line, that many people can use at once." **(DB1)**
3. Name: **table**, **row** (record), **column** (field). **(DB1, DB2)**
4. Open `coop.db` in **DB Browser for SQLite**, look at a table in **Browse Data**, and use the **filter box** to find rows. *(tool skill for DB4)*
5. See the database **refuse** a bad value. **(DB1, DB8)**

## Materials

- Laptops with DB Browser for SQLite and `Documents/coop/coop.db` copied on (see overview)
- The co-op workbook `coop-ledger.ods` from the spreadsheet topic (03), if you have it
- A register book or exercise book; the **member row cards** (8 cards)
- Two "messy" paper pages (prepare before class, see activity A)
- Handout: DB Browser step by step, sections 1-3

## Timed plan

| Time | What happens |
|---|---|
| 0-10 min | Activity A (paper, hands on at once): two clerks, one register. What went wrong? |
| 10-20 min | Talk: spreadsheet problems we saw in topic 03 → what a database does |
| 20-25 min | Words: table, row, column (with the row cards) |
| 25-50 min | Activity B (laptops): open coop.db, Browse Data, filter, sort |
| 50-60 min | Activity C: the clerk says no (try to save bad data) |
| 60-70 min | Check for understanding |
| 70-75 min | Homework; preview of session 2 |

## Trainer script

**Opening (say this, then start activity A immediately):**

> "Today we start a new topic: **databases**. You already know a database. Every cooperative has one. It is the **register book**. Let's see what happens when two clerks write in the same book on the same day."

**After activity A:**

> "Look at our book. The same man is written `John Banda` and `JOHN BANDA`. One line has no phone. One phone number has 9 digits. Mary paid, but which Mary? We had the same problems in our spreadsheet last week. A spreadsheet is a clever book. It adds up for us. But it **does not stop** anyone writing rubbish, and if five people each have a copy, soon there are five different truths."

> "A **database** is a register book kept by a computer. It has three special things:
> 1. **One shared truth.** There is one book. Everybody reads and writes the same one. No copies on five laptops.
> 2. **Rules.** It is like a strict clerk at the desk. 'No name? I will not write this line.' 'Member M099? We have no such member.' 'Minus 50 shillings? No.'
> 3. **Links.** The contributions book writes only the member number, `M004`. The database can join it back to Peter Phiri's name, village and phone whenever we ask.
> And because a computer keeps it, it can search 100,000 lines faster than you can open the book."

**Words (hold up the register book and the row cards):**

> "The whole book of members is one **table**. One line, one member, is a **row**. A row is also called a **record**. Each heading, like Name, Village, Phone, is a **column**. A column is also called a **field**. So: the **members table** has 8 **rows** and 5 **columns**."

Hold up one row card: "One card, one row: one member." Line up all 8 cards: "All the cards together: the table."

> "In a spreadsheet you can type anything in any cell. In a database, every column has a **type** and **rules**. The phone column is always text. The amount column is always a number. We will make these rules ourselves next session."

**Where this is going (say it briefly, it is the map of the next weeks):**

> "Book → spreadsheet → database. And later, photos of crops and scanned receipts: they do not go in the book. They go in the **store room**, and the book writes the label number. That is topic 05."

## Activity A: Two clerks, one register (paper, 10 min)

Prepare two paper pages before class. Page 1 (clerk 1, morning):

| Name | Village | Phone | Paid |
|---|---|---|---|
| John Banda | Hillside | 0700000102 | 500 |
| Mary Achieng | Hillside | 0700000105 | 200 |
| Grace Mwangi | Valley | | 300 |

Page 2 (clerk 2, afternoon):

| Name | Village | Phone | Paid |
|---|---|---|---|
| JOHN BANDA | hillside | 700000102 | 500 |
| Mary | Hill side | 0700000105 | two hundred |
| john banda | Hillside | 0700000102 | -500 |

1. Give each group both pages. Say: "These two clerks share one register. Find every problem." Give 6 minutes.
2. Collect answers on the board. Expected list:
   - Same man in 3 spellings (`John Banda`, `JOHN BANDA`, `john banda`): is it 1 person or 3?
   - Village written 3 ways (`Hillside`, `hillside`, `Hill side`)
   - Missing phone (Grace)
   - Phone lost its first `0` (`700000102`)
   - `Mary`: which Mary?
   - `two hundred` in words: you cannot add it up
   - `-500`: a minus payment?
   - Did John pay twice? Or was it written twice?
3. Ask: "Which of these would a careful clerk refuse?" Circle those. "A database is that careful clerk."

## Activity B: Open the cooperative database (laptops, 25 min)

Driver changes at each ⟳.

1. Open **DB Browser for SQLite** (press Super/Windows, type `DB Browser`, press Enter).
2. Click **Open Database** (or press **Ctrl+O**). Go to **Documents → coop**. Click `coop.db`. Click **Open**.
3. You see the **Database Structure** tab. Point at the list: **Tables (2)**: `contributions` and `members`. Click the small arrow next to `members`: you see the 5 columns and their types (TEXT).
4. Click the **Browse Data** tab. Next to **Table:**, choose `members`. The 8 members appear, like the register book.

⟳

5. **Count:** look at the bottom of the window: "1 - 8 of 8". Ask: "How many rows? How many columns?" (8 rows, 5 columns.)
6. **Sort:** click the column heading **full_name** once. The names go A to Z. Click again: Z to A. (Same as sort in the spreadsheet.)
7. **Filter:** under each heading there is a small empty box that says **Filter**. Click the box under **village**. Type `Valley`. Only Grace Mwangi and Joseph Tembo stay.
8. Delete the word in the filter box (Backspace) so all rows come back.

⟳

9. Choose table `contributions`. 15 rows. Notice: no names! Only `member_no`. Ask: "Who is M004?" Learners switch back to `members` to find out (Peter Phiri). "In session 7 we will make the database do this for us."
10. Filter `member_no` with `M001`. Three payments appear. Add them in your head: 500 + 500 + 500 = 1500.
11. Filter `method` with `cash`. How many rows? (8.)

## Activity C: The clerk says no (laptops, 10 min)

The starter database already has rules. Let learners break them on purpose.

1. **Browse Data**, table `contributions`. Clear all filters.
2. Double-click the `amount` cell of row 1 (it says 500). Type `-50`. Press **Enter**.
3. A message appears: something like **"CHECK constraint failed: amount > 0"**, and the value goes back. Read it together: "The rule says amount must be more than 0. The clerk refused."
4. Double-click the `method` cell of row 1 (it says `cash`). Type `bank`. Press **Enter**. Refused again: the rule only allows `cash` or `mobile money`.
5. Double-click the `member_no` cell of row 1 and type `M099`. Press **Enter**. Refused: **"FOREIGN KEY constraint failed"**. "There is no member M099 in the members book."
6. If any change did go through, click **Revert Changes** (top toolbar) so nothing is saved.
7. Ask: "Could you type `-50` in a spreadsheet cell?" (Yes. Nobody stops you.) "That is the difference."

Close DB Browser. If it asks to save changes, click **No** (or **Discard**).

## Paper fallback (no laptops or no power)

- Activity A works on paper as written.
- Activity B: lay out the 8 **member row cards** in a column on a table. "This is the members table." Sort them by name (A-Z). "Filter Valley": everyone picks up only the Valley cards. Then the 15 contribution cards: "Who is M004?" Learners must walk to the member cards to find out.
- Activity C: one learner is the **clerk** with a list of rules on a card: "Amount more than 0", "Method: cash or mobile money only", "Member number must be on a member card". Others bring payment slips (some bad: `-50`, `bank`, `M099`). The clerk refuses the bad ones and says why.

## Check for understanding

| # | Question | Answer |
|---|---|---|
| 1 | "Give two problems when many people share one spreadsheet." | Any two: names spelled differently; empty or wrong values; many copies with different numbers; no rules; no links between sheets. |
| 2 | "What is a database, in one sentence?" | A register book kept by a computer, with rules (a careful clerk), that many people share. |
| 3 | "In the members table, what is one row?" | One member (one line of the register). |
| 4 | "What is a column?" | One kind of information for every row: name, village, phone... |
| 5 | Practical: "Show me only the Riverside members." | Filter box under `village`: `Riverside` → Amina Okello, Peter Phiri, Esther Njeri. |
| 6 | "Why did the database refuse `-50`?" | A rule says the amount must be more than 0. |

## Homework / practice

- Look at a real book at home or in your cooperative, church, school or shop (sales book, attendance register, water-point log). Write down: what is one **row**? What are the **columns**? Which mistakes do people make in it?
- Write 3 rules a careful clerk should check for that book (example: "amount must be a number", "every row must have a date").
- Read handout DB Browser step by step, sections 1-3.

## Trainer tips

- Keep the word **"clerk"** for constraints all through the topic. Learners remember it.
- Learners may ask "Why not just be careful in the spreadsheet?" Good question. Answer: "With 1 person and 20 rows, a careful spreadsheet is fine. With 10 people, 5 villages and 3 years of payments, people get tired and make mistakes. The database never gets tired of checking."
- If Activity C does not refuse `M099`, foreign keys are switched off: in DB Browser go to **Edit → Preferences → Database** and tick **Foreign keys**, click **OK**, then close and open `coop.db` again. (It is ticked by default.)
- The **Browse Data** tab is for looking. In the next sessions we mostly type SQL in **Execute SQL**, because SQL can be written down, repeated and shared.
- Do not go deep into "what is SQLite" yet. Say: "SQLite is a small database that lives in one file, `coop.db`. DB Browser is the window we use to look inside it."
