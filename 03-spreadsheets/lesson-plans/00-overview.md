# 03 Spreadsheets: Course Overview (Trainer)

**The heart of this topic is formulas.** More than half of the sessions are about formulas, because formulas are what make a spreadsheet more than a paper book: the book does its own sums, checks, lookups and reports. The workbook is organised like a good record book: **one table per tab**, a **Contents** tab at the front, and links between the pages.

**Tool:** LibreOffice Calc (free, offline). Microsoft Excel and Google Sheets work the same way for almost everything here; the plans give their menu names in small "differences" notes.

## Where this topic sits: the persistence story

The next three topics tell one story: **where do we keep our records, and how?**

| Step | Like | Topic |
|---|---|---|
| Paper book | The co-op register, the market sales exercise book | (what learners already use) |
| **Spreadsheet** | The same book on a computer, that does its own sums | **03 (this topic)** |
| Database | One shared register for many people, with rules and links | 04 Databases |
| Storage bucket | The store room / silo for photos and documents; the register keeps the label number | 05 Storage buckets |

This topic ends (Session 13) with the problems that push data from a spreadsheet into a database: many copies, `John`/`JOHN`/`john`, no rules, no links.

## Who this is for

- Adults from rural backgrounds who finished **00 Basic Maths**, **01 Computer Basics** (mouse, keyboard, files and folders, text vs numbers, capitals) and **02 Programming** (Scratch and Python: variables, if/else, loops, lists).
- Mixed reading levels. The trainer may teach in the local language; the English here is kept short.
- Shared laptops (1 for 3-4 learners). Rotate the person at the keyboard (⟳ in the plans).
- Internet unreliable: **no session needs the internet.** Google Sheets is an option only when there is internet.

## Big idea for the trainer

| They know | We connect it to |
|---|---|
| The market sales exercise book (date, crop, kg, price, buyer) | Rows and columns |
| Plot numbers, the grain store "stack B, row 3" | Cell addresses (`B3`) |
| Doing the sums with a pen, again when a price changes | Formulas that recalculate |
| The price board at a market stall that everyone looks at | Absolute reference `$B$1` |
| Sorting slips into crop baskets | COUNTIF / SUMIF |
| Looking up a price on the price board, a name in the register | VLOOKUP / XLOOKUP |
| Python `if/else` | `IF` |
| Washing and sorting beans before selling | Cleaning text (TRIM, PROPER) |
| Loan due dates, vaccination days | Date formulas |
| The dividers in the co-op's box file, the contents page of a book | Sheet tabs, the Contents tab, links |
| "See the price book, line 2" | Another tab's cell: `Prices!B2` |
| A careful clerk who refuses a wrong entry | Data validation (and later, database rules) |

## Goals: at the end, learners can DO this

1. Find any cell by its address, and type text, numbers and dates correctly (phone numbers keep their `0`; dates as `2026-01-05`).
2. Write formulas with `= + - * /` and brackets, using cell addresses so answers update by themselves.
3. Copy formulas with the fill handle and use `$` to pin a cell (`$B$1`) or a row or column (`$A2`, `B$1`).
4. Use SUM, AVERAGE, MIN, MAX, COUNT, COUNTA and ROUND.
5. Sort, filter, freeze the heading row, and make column, pie and line charts.
6. Organise a workbook in tabs (add, rename, colour, move, copy, delete), move between tabs with Ctrl+Page Up / Page Down, use another tab's cells in formulas, and add links (Ctrl+K, `HYPERLINK()`, a Contents tab).
7. Make the sheet decide with IF, IFS, AND, OR, NOT and IFERROR, and fix `#DIV/0!`, `#N/A`, `#VALUE!`, `#REF!`, `#NAME?`.
8. Answer questions with COUNTIF, SUMIF, COUNTIFS, SUMIFS and AVERAGEIFS ("maize money received in February").
9. Look things up with VLOOKUP (exact match), INDEX + MATCH, and XLOOKUP where available.
10. Clean messy names and phone numbers with TRIM, PROPER, UPPER, LOWER, LEFT, RIGHT, MID, LEN, `&`, CONCAT and TEXTJOIN.
11. Work with dates and money: TODAY, date subtraction, DATEDIF, EDATE, EOMONTH, WEEKDAY, ROUNDUP, percentages; build a loan and a fee calculator.
12. Summarise with UNIQUE, SORT, FILTER (where available) and pivot tables.
13. Add drop-down lists, number rules and colour rules (data validation, conditional formatting).
14. Save as `.ods`, `.xlsx` and `.csv`, explain what CSV is, and export the co-op data for the database topic.
15. Explain when a spreadsheet is no longer enough, and why a database is the next step.

## Outcomes and where they are taught

The outcome codes come from LEARNING-PLAN.md, topic 3. Every code is taught in at least one session and checked in the final assessment.

| Code | Learners can | Taught in sessions | Checked by (assessment task) |
|---|---|---|---|
| SS1 | Find a cell by address; type text, numbers, dates; phone numbers stay text | 1 (also 7, 10) | 1 |
| SS2 | Format money, % and dates; freeze the header; sort and filter | 2, 4 (also 10) | 2 |
| SS3 | Formulas with `=`, `+ - * /`, brackets | 2 | 3 |
| SS4 | SUM, AVERAGE, MIN, MAX, COUNT, COUNTA on a range | 3 (also 5) | 4 |
| SS5 | Fill handle; relative vs absolute `$B$1` | 3 | 5 |
| SS6 | IF, AND, OR, IFS, IFERROR | 6 (also 8) | 6 |
| SS7 | COUNTIF(S), SUMIF(S), AVERAGEIFS | 7 (also 12, 13) | 7 |
| SS8 | XLOOKUP, VLOOKUP with FALSE, INDEX+MATCH; `#N/A` | 8 (also 13) | 8 |
| SS9 | TRIM, PROPER, UPPER, LOWER, LEFT, RIGHT, MID, LEN, `&`, TEXTJOIN | 9 (also 13) | 9 |
| SS10 | TODAY, days between dates, EDATE, EOMONTH | 10 (also 13) | 10 |
| SS11 | ROUND and percentages for a fee, interest or profit calculator | 3, 10 | 11 |
| SS12 | UNIQUE, SORT, FILTER (where the version has them) | 11 | 12 (only on Calc 24.8+, Excel 2021/365 or Sheets; otherwise the AutoFilter way) |
| SS13 | Pivot table by month and crop, and a chart | 4 (charts), 11, 13 | 13 |
| SS14 | Data validation and conditional formatting | 12, 13 | 14 |
| SS15 | Read and fix `#DIV/0!`, `#N/A`, `#VALUE!`, `#REF!`, `#NAME?` | 6 (also 5, 8) | 15 |
| SS16 | Save `.ods`, `.xlsx`, `.csv`; when a spreadsheet stops being enough | 1, 2, 13 | 18, 19 |
| SS17 | Sheet tabs: add, rename, colour, move, copy, delete; one table per tab; Ctrl+Page Up/Down; other-tab references (`Prices!A2`, Calc style `$Prices.A2`) | 5 (also 7, 8, 13) | 16 |
| SS18 | Hyperlinks: Ctrl+K to a web page or a tab; `HYPERLINK()`; a Contents tab | 5, 13 | 17 |

## Sessions

13 sessions, as in the learning plan: four on sheet basics (1-4), one on sheet tabs and links (5), seven on formulas (6-12, with Session 12 adding rules and colours to them), and one capstone (13). Each is 75-90 minutes. The capstone needs **two sittings**, so plan **14 time slots**. Best pace: 2-3 sessions per week. If time is short, Sessions 11 and 12 can be shortened, but do not skip Sessions 5 and 13.

Session 5 comes straight after the basics and before the formula sessions on purpose: from Session 7 on, almost every formula reaches into another tab (`Contributions!D2:D16`, `Prices!$A$2:$B$6`).

| # | File | Topic | Outcomes | Time | Formulas? | Videos |
|---|---|---|---|---|---|---|
| 1 | [session-01-cells-rows-columns.md](session-01-cells-rows-columns.md) | The sales book becomes a grid: cells, addresses, text vs numbers, saving | SS1, SS16 | 90 min | | 3.1, 3.2 |
| 2 | [session-02-first-formulas-and-formatting.md](session-02-first-formulas-and-formatting.md) | First formulas `= + - * /`, brackets, formatting, `.ods` and `.xlsx` | SS3, SS2, SS16 | 90 min | ✓ | 3.3 |
| 3 | [session-03-functions-fill-handle-references.md](session-03-functions-fill-handle-references.md) | SUM, AVERAGE, MIN, MAX, COUNT, ROUND; fill handle; `$` references | SS4, SS5, SS11 | 90 min | ✓ | 3.4, 3.5 |
| 4 | [session-04-sort-filter-freeze-charts.md](session-04-sort-filter-freeze-charts.md) | Sort, filter, SUBTOTAL, freeze, charts | SS2, SS13 | 90 min | | |
| 5 | [session-05-sheet-tabs-and-links.md](session-05-sheet-tabs-and-links.md) | Sheet tabs: add, rename, colour, move, copy, delete; other-tab formulas; Ctrl+K, HYPERLINK, Contents tab | SS17, SS18 | 90 min | ✓ | 3.16, 3.17 |
| 6 | [session-06-logic-if-and-errors.md](session-06-logic-if-and-errors.md) | IF, nested IF, IFS, AND, OR, NOT, IFERROR; error messages | SS6, SS15 | 90 min | ✓ | 3.6, 3.14 |
| 7 | [session-07-conditional-totals.md](session-07-conditional-totals.md) | COUNTIF, SUMIF, COUNTIFS, SUMIFS, AVERAGEIFS; start the co-op ledger (Members and Contributions tabs) | SS7, SS17 | 90 min | ✓ | 3.7 |
| 8 | [session-08-lookups.md](session-08-lookups.md) | VLOOKUP and the FALSE trap, INDEX + MATCH, XLOOKUP, a fee table | SS8, SS6, SS15 | 90 min | ✓ | 3.8 |
| 9 | [session-09-cleaning-text.md](session-09-cleaning-text.md) | TRIM, PROPER, UPPER, LOWER, LEFT, RIGHT, MID, LEN, `&`, TEXTJOIN | SS9 | 90 min | ✓ | 3.9 |
| 10 | [session-10-dates-and-money.md](session-10-dates-and-money.md) | Dates, due dates, DATEDIF, EDATE; ROUND, percentages, loan calculator | SS10, SS11 | 90 min | ✓ | 3.10 |
| 11 | [session-11-dynamic-arrays-and-pivot-tables.md](session-11-dynamic-arrays-and-pivot-tables.md) | UNIQUE, SORT, FILTER; pivot tables by month and crop | SS12, SS13 | 90 min | ✓ | 3.11, 3.12 |
| 12 | [session-12-validation-and-conditional-formatting.md](session-12-validation-and-conditional-formatting.md) | Drop-down lists, number rules, colour rules (some with formulas); rules that can be broken | SS14 | 75-90 min | ✓ | 3.13 |
| 13 | [session-13-capstone-coop-ledger-and-csv.md](session-13-capstone-coop-ledger-and-csv.md) | Capstone co-op ledger in tabs with a Contents tab; messy sales cleaned and priced; CSV; when a spreadsheet is not enough | all, mainly SS16 | 2 × 90 min | | 3.15 |

**Videos:** the scripts for videos 3.1-3.17 are in [../videos/video-scripts.md](../videos/video-scripts.md). Session 4 has no video of its own; learners rewatch 3.2 and 3.4.

**Two projects run through the topic:**

- **Market sales record** (`market-sales.ods`): tab **Sales** (A Date, B Crop, C Kg, D Price per kg, E Total, F Buyer, G Paid; 12 sales, rows 2-13). **Practice** is added in Session 3; **Contents**, **Prices** and **Summary** in Session 5; **Logic**, **Order**, **Fees**, **Store** and pivot tabs in later sessions.
- **Co-op ledger** (`coop-ledger.ods`, Tumaini Farmers Cooperative): tabs **Members** (A member_no, B full_name, C village, D phone, E joined) and **Contributions** (A contribution_id, B member_no, C paid_on, D amount, E method), started in Session 7; **Dates** and **Loans** added in Session 10; finished in Session 13 with **Contents**, **Sales** (a month of messy sales), **Prices**, **Report** and pivot tabs. The Members and Contributions column names match the database topic exactly, so the CSV export goes straight into topic 04.

All names, prices, fees and amounts are **practice data** made up for this course. They are not real prices or real fees.

**Checked answers:** the results printed in the plans (21500 total sales, 9450 maize, 6500 contributions, the Session 5 tab formulas, the capstone Sales and Report tabs, and so on) were checked in LibreOffice Calc 24.2 with the Excel A1 formula syntax, by typing the formulas as a learner would. The dynamic-array results (Session 11) and XLOOKUP were worked out by hand, because Calc 24.2 gives `#NAME?` for them (they need 24.8 or newer). Clicking a link cannot be tested without a screen: Calc 24.2 jumped to a tab for both `Prices.A1` and `Prices!A1` targets, but test `HYPERLINK` on your class laptops before Session 5.

## Prerequisites

- 00 Basic Maths (division, percentages, division by zero, remainders).
- 01 Computer Basics: mouse, keyboard, Ctrl shortcuts, saving into folders, text vs numbers, capital letters.
- 02 Programming: variables and `if/else` help a lot for Session 6.

## Materials

- **Software (free, offline):** LibreOffice Calc on every laptop. Excel works if the centre has it. Google Sheets when there is internet (and an account).
- **Trainer USB stick:** finished copies of `market-sales.ods` and `coop-ledger.ods` after each session, for groups who lose files or type slowly.
- **Projector** if available; otherwise gather groups around the trainer laptop.
- **Paper kit (for every session's paper fallback):** flip-chart grid (A-F × 1-8), 12 sale strips, 15 contribution slips, 10 messy November sale slips (capstone), crop baskets or boxes, price board card, an exercise book with sticky-note tabs (Session 5), squared paper, coloured pens, YES/NO cards, error-code cards.
- **Handouts** (print large, at least 14 pt, one per learner):

| Handout | Use in sessions |
|---|---|
| [spreadsheet-basics-step-by-step.md](../handouts/spreadsheet-basics-step-by-step.md) | 1-5, 11-13 (section 14 is tabs and links) |
| [formula-cheat-sheet.md](../handouts/formula-cheat-sheet.md) | 2-13 (keep it next to the laptop; section 9 is other tabs and links) |
| [practice-exercises-with-answers.md](../handouts/practice-exercises-with-answers.md) | Homework after every session (Sets A-L) |

## Class laptop setup (do this once, before Session 1)

On every laptop, in LibreOffice Calc:

1. **Tools > Options > LibreOffice Calc > Formula.**
   - **Formula syntax:** choose **Excel A1**. Then addresses on other tabs are written `Prices!A2`, the same as in Excel, Google Sheets and all our handouts. (With Calc's own "Calc A1" syntax they are written `$Prices.A2`, and typing `Prices!A2` gives `#NAME?`. With Excel A1, typing `$Prices.A2` gives `#NAME?`. Both checked in Calc 24.2.) Learners see both styles in Session 5.
   - **Separators:** if the computer's language uses a comma for decimals (`2,5`), Calc uses `;` between the parts of a function: `=ROUND(B16/B21;2)`. Our handouts use `,`. Either set **Function** to `,` here (only if decimals use a point) or tell learners "read every `,` in the handout as `;`".
2. **Help > About:** write down the version number. **24.8 or newer** is needed for XLOOKUP, UNIQUE, SORT and FILTER (Sessions 8 and 11). Older versions do everything else; the plans give a fallback.
3. Close the "Tip of the day" box and untick "Show tips on startup".
4. Make the folder **Documents/spreadsheets** and **Documents/coop** (the database topic looks for the CSV files in Documents/coop).

**Program differences that matter in this topic:**

| Thing | LibreOffice Calc | Excel | Google Sheets |
|---|---|---|---|
| XLOOKUP, UNIQUE, SORT, FILTER | 24.8 or newer | 2021 or Microsoft 365 | Yes |
| IFS, CONCAT, TEXTJOIN | 5.2 or newer | 2019 or newer, Microsoft 365 | Yes |
| `="John"="JOHN"` | FALSE in `.ods` files (Tools > Options > Calc > Calculate > Case sensitive is on by default) | TRUE | TRUE |
| COUNTIF, SUMIF, VLOOKUP and capitals | ignore capitals | ignore capitals | ignore capitals |
| Error for a bad value | `Err:502`, `Err:508` and also `#VALUE!` etc. | `#VALUE!`, `#NUM!` | `#VALUE!`, `#NUM!` |
| Save | `.ods` by default; Save As `.xlsx`, `.csv` | `.xlsx`; Save As `.csv` | saves online; File > Download |
| Another tab's cell | `Prices!A2` (Excel A1 setting) or `$Prices.A2` (Calc A1) | `Prices!A2` | `Prices!A2` |
| Follow a link | Ctrl+click | click | click |
| `HYPERLINK` to a tab | `"#Prices.A1"` (24.2 also accepted `"#Prices!A1"`) | `"#Prices!A1"` | use Ctrl+K instead (needs the tab's own link) |

## Assessment (practical tasks)

**How we check (from the learning plan):** the capstone **co-op ledger** workbook (Session 13). Groups get a members list, a price list and a month of messy sales, and must clean the names (SS9), look up prices (SS8), calculate totals per member (SS7), flag late payments by date (SS10, SS14), and summarise by crop with a pivot (SS13), all in tabs with a Contents tab (SS17, SS18). **Every answer must update when the trainer changes one number** (Session 13, task 2: the maize price goes from 45 to 50).

Then each learner does the tasks below at a laptop (alone or in pairs) while the trainer watches. Tasks 7-10, 13, 14, 16 and 17 use the learner's own co-op ledger; the others use `market-sales.ods`. Tick each one on the tick sheet. A learner **passes with 15 of 19**, and must pass task 20.

| # | Task | Pass when | Code |
|---|---|---|---|
| 1 | Type a member: `M009`, `Ruth Akinyi`, `Valley`, `0700000109`, `2026-12-22` | The 0 stays, the date sits on the right | SS1 |
| 2 | Show Total as money with a thousands separator; freeze row 1; filter Paid = No | 3 rows, B24 visible total 4200; heading stays on top | SS2 |
| 3 | Write the total for a sale of 12 kg at 130 | `=C14*D14` style, with addresses (1560) | SS3 |
| 4 | Total, average, biggest and smallest sale | SUM, AVERAGE, MAX, MIN correct (21500, 1791.67, 3250, 900) | SS4 |
| 5 | Fill a formula down and make a "kg × one price cell" column | Explains relative references; uses `$B$1` | SS5 |
| 6 | Label each sale "Big sale" / "Small sale" at 2000 | Correct IF; 4 big | SS6 |
| 7 | Total contributions per member on the Report tab | `SUMIF` with another tab's range; M001 1500, M008 0 | SS7 |
| 8 | Find the price of each November sale, and a member number from a clean name | VLOOKUP with FALSE (or XLOOKUP); INDEX + MATCH → M001 | SS8 |
| 9 | Clean `"  JOHN   banda "` | `=PROPER(TRIM(A2))` → John Banda | SS9 |
| 10 | Show which November sales are LATE on 2026-12-22, and why | pay-by = date + 30; Grace and Mary LATE, Esther and Amina Owed | SS10 |
| 11 | Loan 4000 at 3% a month flat for 4 months: monthly payment | `=ROUNDUP(4480/4,0)` → 1120 | SS11 |
| 12 | List each crop once, sorted (only where the version has UNIQUE/SORT; else filter Paid = No with AutoFilter) | `=SORT(UNIQUE(B2:B13))` → Beans, Maize, Tomatoes (or, without these functions, the AutoFilter shows the 3 unpaid rows) | SS12 |
| 13 | Pivot of November sales by crop, refreshed after a change | Maize 13500 (15000 after the price test), total 35825 | SS13 |
| 14 | A drop-down for crop, and LATE coloured red | Wrong crop refused; rows 4 and 6 red | SS14 |
| 15 | The trainer makes one error (`#DIV/0!`, `#N/A`, `#VALUE!`, `#REF!` or `#NAME?`); the learner reads it and fixes it | Says what it means; fixes it | SS15 |
| 16 | Move through the tabs with Ctrl+Page Down; colour one tab; write `=COUNTIF(Sales!K2:K100,"LATE")` on Contents; say how Calc's own setting writes `Sales!K2` | 2; `$Sales.K2` | SS17 |
| 17 | Add a link on Contents to the Report tab (Ctrl+K or HYPERLINK) and follow it | Ctrl+click jumps to Report | SS18 |
| 18 | Save `members.csv` and show it in a text editor | Comma-separated, phone keeps its 0, dates `YYYY-MM-DD` | SS16 |
| 19 | Give two reasons why the co-op should move to a database | Any two from Session 13, part H | SS16 |
| 20 | **The trainer's change test:** after the trainer changes one number, point to three answers that changed by themselves | The answers changed without retyping (refreshing a pivot is allowed) | all |

Also observed (not ticked): sorts the whole table, keeps one table per tab, saves often, explains a formula aloud to a partner.

## Tick sheet

Print one per group of learners. Write the session where the learner showed it, or tick at the final assessment.

| Learner | SS1 | SS2 | SS3 | SS4 | SS5 | SS6 | SS7 | SS8 | SS9 | SS10 | SS11 | SS12 | SS13 | SS14 | SS15 | SS16 | SS17 | SS18 | Task 20 | Passed |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| | | | | | | | | | | | | | | | | | | | | |
| | | | | | | | | | | | | | | | | | | | | |
| | | | | | | | | | | | | | | | | | | | | |
| | | | | | | | | | | | | | | | | | | | | |

SS12 may be marked "n/a (version)" when the laptops have Calc older than 24.8 and no Excel 2021/365 or Google Sheets; the learner then shows the AutoFilter way.

## Common difficulties

| Difficulty | What helps |
|---|---|
| Forgetting `=` at the start | "No `=`, no sum." Show that the cell then just shows the text. |
| Using `x` for times | Point at `*` on the keyboard every time. |
| Phone numbers losing the 0 | Format the column as Text **before** typing; or type `'` first. |
| Dates not understood (stay on the left) | Always type `2026-01-05`. |
| Dragging the fill handle is hard with a touchpad | Copy (Ctrl+C) and paste (Ctrl+V) into the range instead. |
| `$` everywhere or nowhere | Paper "price board" game (Session 3). |
| Sorting one column only | Always select the whole table; undo with Ctrl+Z at once. |
| Missing quotes around words (`#NAME?`) | "Words wear quotes, numbers do not." |
| Brackets not matching | Count aloud: "open, open, close, close". |
| SUMIFS order (money first) vs SUMIF (money last) | Say it as a rhyme: "SUMIFS: money first". |
| VLOOKUP without FALSE gives a wrong price with no error | Make it a habit: always end with `FALSE`. Session 8 shows the wrong price on purpose. |
| `Prices!A2` gives `#NAME?` in Calc | Formula syntax is not Excel A1 on that laptop: fix it in Tools > Options, or click the other tab while typing. |
| Lost among many tabs | Contents tab first, coloured tabs, one table per tab; Ctrl+Page Down to walk through them. |
| Deleted the wrong tab | Ctrl+Z at once. Copy a tab before experimenting. |
| "The link does nothing" | In Calc, hold **Ctrl** and click. |
| No Page Up / Page Down keys | Use **Fn** with the arrow keys, or click the tabs. |
| `;` vs `,` in formulas | Depends on the language setting; see "Class laptop setup". |
| Fear of breaking the file | Save often (Ctrl+S), keep the trainer copy, use Ctrl+Z. |

## What comes next

- **04 Databases:** imports `members.csv` and `contributions.csv` from Session 13, and adds what the spreadsheet could not: one shared copy, rules that cannot be pasted around, and links between tables.
- **05 Storage buckets:** where the photos and documents go, with only the label (key) kept in the database.
- **06 Apps:** App Inventor apps that collect records on the phone.
