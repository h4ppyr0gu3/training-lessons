# Session 13: Capstone: The Co-op Ledger, CSV, and When a Spreadsheet Is Not Enough

**Time:** two sittings of 90 minutes (sitting 1: build the ledger; sitting 2: protect, summarise, export, discuss and assess) · **Internet:** not needed · **Handout:** [Formula cheat sheet](../handouts/formula-cheat-sheet.md) · [Spreadsheet basics step by step](../handouts/spreadsheet-basics-step-by-step.md) · [Practice exercises](../handouts/practice-exercises-with-answers.md) (Set L) · Video 3.15

## Objectives

By the end, each group can:

1. **(SS17)** Organise the co-op ledger as a workbook with **one table per tab**: Contents, Members, Contributions, Sales, Prices, Loans, Dates, Report, with coloured tabs in a sensible order.
2. **(SS18)** Build a **Contents** tab that links to every other tab (Ctrl+K and `HYPERLINK()`), with live counts taken from the other tabs.
3. **(SS9, SS8)** Clean a month of messy sales: `PROPER(TRIM())` the names, find each member number with `INDEX`+`MATCH`, look up each price with `VLOOKUP`.
4. **(SS7, SS10, SS14)** Total contributions and sales money per member with `SUMIF`; flag late payments by date; colour them.
5. **(SS13)** Summarise sales by crop (and contributions by method) with a pivot table, and refresh it.
6. **(SS16)** Save the workbook as `.ods` and `.xlsx`, and save one tab as **CSV**; explain what a CSV keeps and loses; open a CSV safely so the `0`s stay.
7. **(SS16)** Explain four signs that the data has outgrown a spreadsheet, and that the next step is a database.
8. Show that **every answer updates** when one number changes (the test in "How we check").

## Materials

- Laptops with LibreOffice Calc (or Excel / Google Sheets).
- Files from earlier sessions: `coop-ledger.ods` (Members, Contributions, Questions, Cleaning, Dates, Loans tabs) and `market-sales.ods` (Prices tab). The trainer has a complete copy on USB for groups who lost theirs, **and** a copy of the messy **Sales** tab below already typed (typing exact extra spaces is slow).
- A text editor on each laptop (**Text Editor** on Ubuntu, **Notepad** on Windows) to look inside a CSV.
- Handouts: all three. The tick sheet from the overview, one per learner.
- **Paper:** the co-op register book (or a printed members page), 15 contribution slips, 10 sale slips for November with messy names, a carbon-copy receipt book if available, coloured sticky notes for tabs.

**The data (must match exactly; the database topic imports these files):**

Members:

| member_no | full_name | village | phone | joined |
|---|---|---|---|---|
| M001 | Amina Okello | Riverside | 0700000101 | 2024-01-15 |
| M002 | John Banda | Hillside | 0700000102 | 2024-01-15 |
| M003 | Grace Mwangi | Valley | 0700000103 | 2024-02-03 |
| M004 | Peter Phiri | Riverside | 0700000104 | 2024-03-10 |
| M005 | Mary Achieng | Hillside | 0700000105 | 2024-03-10 |
| M006 | Joseph Tembo | Valley | 0700000106 | 2024-05-21 |
| M007 | Esther Njeri | Riverside | 0700000107 | 2024-06-02 |
| M008 | Samuel Mensah | Hillside | 0700000108 | 2024-08-19 |

Contributions:

| contribution_id | member_no | paid_on | amount | method |
|---|---|---|---|---|
| 1 | M001 | 2026-01-10 | 500 | cash |
| 2 | M002 | 2026-01-12 | 500 | mobile money |
| 3 | M003 | 2026-01-15 | 300 | cash |
| 4 | M004 | 2026-02-05 | 500 | mobile money |
| 5 | M001 | 2026-02-10 | 500 | cash |
| 6 | M005 | 2026-02-20 | 200 | cash |
| 7 | M002 | 2026-03-08 | 500 | mobile money |
| 8 | M006 | 2026-03-15 | 400 | mobile money |
| 9 | M007 | 2026-04-02 | 300 | cash |
| 10 | M001 | 2026-04-11 | 500 | mobile money |
| 11 | M003 | 2026-05-06 | 300 | cash |
| 12 | M004 | 2026-06-18 | 1000 | mobile money |
| 13 | M007 | 2026-07-01 | 300 | mobile money |
| 14 | M005 | 2026-08-09 | 200 | cash |
| 15 | M002 | 2026-09-14 | 500 | cash |

Phone numbers are practice numbers, not real people.

**Sales: crops the co-op sold for its members in November 2026** (practice data; the buyer must pay within 30 days). The names are typed messily **on purpose**, as different clerks wrote them:

| | A sale_date | B name_as_typed | C crop | D kg | E buyer_paid |
|---|---|---|---|---|---|
| 2 | 2026-11-02 | `  amina okello` (2 spaces before) | Maize | 100 | Yes |
| 3 | 2026-11-05 | `JOHN BANDA` | Beans | 40 | Yes |
| 4 | 2026-11-09 | `grace mwangi ` (1 space after) | Maize | 80 | No |
| 5 | 2026-11-12 | `Peter  Phiri` (2 spaces in the middle) | Groundnuts | 30 | Yes |
| 6 | 2026-11-16 | `mary ACHIENG` | Tomatoes | 60 | No |
| 7 | 2026-11-19 | `john banda` | Maize | 50 | Yes |
| 8 | 2026-11-23 | `Esther Njeri` | Cassava | 120 | No |
| 9 | 2026-11-26 | ` joseph tembo` (1 space before) | Beans | 25 | Yes |
| 10 | 2026-11-28 | `AMINA OKELLO` | Tomatoes | 45 | No |
| 11 | 2026-11-30 | `samuel mensah` | Maize | 70 | Yes |

**The finished tabs, left to right** (colour suggestion in brackets):

| Tab | What is on it | Made in |
|---|---|---|
| Contents (yellow) | Links to every tab, live counts | today |
| Members (green) | 8 members | Session 7 |
| Contributions (green) | 15 payments | Session 7 |
| Sales (green) | 10 November sales, cleaned and priced | today |
| Prices (orange) | Price per kg for 5 crops | Session 5 (copied in today) |
| Loans (orange) | 3 practice loans | Session 10 |
| Dates (orange) | The fixed "today": 2026-12-22 | Session 10 |
| Report (blue) | Totals per member, answers for the meeting | today |
| PivotCrop, PivotMethod (blue) | Pivot tables | today |
| Questions, Cleaning (grey) | Old practice tabs; move them to the end or delete them | Sessions 7 and 9 |

## Timed plan

**Sitting 1: build the ledger**

| Time | What happens |
|---|---|
| 0-10 min | The treasurer's year-end meeting. Groups open their files and check the data. |
| 10-25 min | A: tidy the tabs; copy in Prices; start the Contents tab. |
| 25-55 min | B: the Sales tab: clean names, member numbers, prices, amounts, late payments. |
| 55-85 min | C: the Report tab: totals per member and the meeting's answers. |
| 85-90 min | Save; quick check of the Report numbers. |

**Sitting 2: protect, summarise, export, discuss, assess**

| Time | What happens |
|---|---|
| 0-15 min | D: validation and colours; finish the Contents links. |
| 15-25 min | E: pivot by crop and by method. |
| 25-40 min | F: save as .ods, .xlsx and CSV. |
| 40-50 min | G: look inside the CSV; open it again safely. |
| 50-65 min | H: discussion: when a spreadsheet stops being enough. |
| 65-90 min | Assessment tasks, with the trainer's "change one number" test. |

## Trainer script

**The year-end meeting:**

> "It is the co-op's annual meeting. The members want to know: How much did each person pay in? How much did the co-op sell for each person in November? Who paid nothing? Which buyers are late to pay? Which loans are late? Today your group is the treasurer. You will build the ledger that answers all of this, using everything we learned."

**One table per tab, and a Contents page:**

> "Our ledger now has many pages. A visitor must not get lost. So, like a good record book, it gets a **contents page** at the front, with a signpost to every page. And every page holds **one table**: members on Members, payments on Contributions, sales on Sales."

**What CSV is:**

> "CSV means **Comma-Separated Values**. It is the simplest table file in the world: plain text, one line per row, commas between the columns. Like copying the register into a plain exercise book: only the words and numbers, no colours, no formulas, no second page."

> "Almost every program can read CSV: spreadsheets, databases, phone apps, Python. That is why we use it to **move data** from one program to another. Next topic, the database will read our CSV files."

**When a spreadsheet stops being enough:**

> "A spreadsheet is like one exercise book. It is great when one careful person keeps it. But what happens when the co-op grows?"

Then lead the discussion (part H below).

## Hands-on activity (step by step)

Groups work through the checklist. The trainer walks around. Driver changes at each ⟳.

### Sitting 1

**A. Tidy the tabs, copy in Prices, start Contents (15 min)**

1. Open `coop-ledger.ods`. Check **Members** (A1:E9) and **Contributions** (A1:E16) are exactly as above. If not, type or copy them now.
   - **member_no** and **phone** are **Text** (on the left of the cell; the phone keeps its `0`). Sessions 1 and 9.
   - Dates are real dates shown as **YYYY-MM-DD**: select the date column → **Format > Cells... > Numbers** → Category **Date** → Format code `YYYY-MM-DD` → **OK**. (Excel: **Format Cells > Custom** → `yyyy-mm-dd`. Sheets: **Format > Number > Custom date and time**.)
2. **Copy in Prices:** open `market-sales.ods` too. Right-click its **Prices** tab → **Move or Copy Sheet...** → Action **Copy** → To document: `coop-ledger.ods` → Insert before: **- move to end position -** → **OK**. Close `market-sales.ods`. Check Maize is **45**.
   - If the Prices tab has a "Back to Contents" link in D1, it still works: the new file gets its own Contents tab in step 4.
3. **Loans and Dates** are already in this file (Session 10). Check **Dates!B1** is `2026-12-22`, and the Loans Status column says M004 **OK**, M002 **OK**, M007 **LATE**.
4. **Insert the Contents tab first:** right-click **Members** → **Insert Sheet...** → **Before current sheet** → Name `Contents` → **OK**.
5. **Put the tabs in order** by dragging (or **Move or Copy Sheet... > Move**): Contents, Members, Contributions, Prices, Loans, Dates. Drag **Questions** and **Cleaning** to the end.
6. **Colour the tabs** as in the table above (right-click → **Tab Color...**).
7. Practise: **Ctrl+Page Down** from Contents to the last tab and **Ctrl+Page Up** back. Say each tab name aloud.

⟳

**B. The Sales tab (30 min)**

1. Right-click **Contributions** → **Insert Sheet...** → **After current sheet** → Name `Sales` → **OK**. Colour it green.
2. Type (or copy from the trainer USB) the messy Sales table in **A1:E11**. Type the dates as `2026-11-02`.
3. Add six headings: **F1** `full_name`, **G1** `member_no`, **H1** `price`, **I1** `amount`, **J1** `pay_by`, **K1** `status`.
4. Formulas in row 2 (one at a time, read each answer), then fill **F2:K2** down to row 11:

| Cell | Formula | Row 2 answer | Skill |
|---|---|---|---|
| F2 | `=PROPER(TRIM(B2))` | Amina Okello | clean the name (Session 9) |
| G2 | `=INDEX(Members!$A$2:$A$9,MATCH(F2,Members!$B$2:$B$9,0))` | M001 | the number is **left** of the name, so INDEX + MATCH (Session 8) |
| H2 | `=VLOOKUP(C2,Prices!$A$2:$B$6,2,FALSE)` | 45 | price from the Prices tab (Session 8) |
| I2 | `=D2*H2` | 4500 | kg × price |
| J2 | `=A2+30` | 2026-12-02 | 30 days to pay (Session 10); format column J as date `YYYY-MM-DD` |
| K2 | `=IF(E2="Yes","Paid",IF(J2<Dates!$B$1,"LATE","Owed"))` | Paid | late only if not paid **and** the pay-by date has passed |

5. **Check every group's results:**

| Row | full_name | member_no | price | amount | pay_by | status |
|---|---|---|---|---|---|---|
| 2 | Amina Okello | M001 | 45 | 4500 | 2026-12-02 | Paid |
| 3 | John Banda | M002 | 130 | 5200 | 2026-12-05 | Paid |
| 4 | Grace Mwangi | M003 | 45 | 3600 | 2026-12-09 | **LATE** |
| 5 | Peter Phiri | M004 | 150 | 4500 | 2026-12-12 | Paid |
| 6 | Mary Achieng | M005 | 55 | 3300 | 2026-12-16 | **LATE** |
| 7 | John Banda | M002 | 45 | 2250 | 2026-12-19 | Paid |
| 8 | Esther Njeri | M007 | 30 | 3600 | 2026-12-23 | Owed |
| 9 | Joseph Tembo | M006 | 130 | 3250 | 2026-12-26 | Paid |
| 10 | Amina Okello | M001 | 55 | 2475 | 2026-12-28 | Owed |
| 11 | Samuel Mensah | M008 | 45 | 3150 | 2026-12-30 | Paid |

   Total of the amount column: **35825**.
6. Ask: "Why is Esther **Owed** and not LATE?" (Her buyer has until 23 December; "today" is 22 December.) "And Grace?" (Her pay-by date, 9 December, has passed and the buyer has not paid.)
7. If G shows `#N/A`: the clean name does not match the Members list. Check the spelling in column B, and that column F uses `PROPER(TRIM(...))`.

⟳

**C. The Report tab (30 min)**

1. Insert a tab `Report` after **Dates**. Colour it blue. Type:

| | A | B | C | D |
|---|---|---|---|---|
| 1 | member_no | Name | Contributions | Sales money |
| 2 | M001 | | | |
| ... | ... | | | |
| 9 | M008 | | | |

   - **B2:** `=VLOOKUP(A2,Members!$A$2:$E$9,2,FALSE)`
   - **C2:** `=SUMIF(Contributions!$B$2:$B$100,A2,Contributions!$D$2:$D$100)`
   - **D2:** `=SUMIF(Sales!$G$2:$G$100,A2,Sales!$I$2:$I$100)`
   - Fill B2:D2 down to row 9.

   **Results per member:**

| member_no | Name | Contributions | Sales money |
|---|---|---|---|
| M001 | Amina Okello | 1500 | 6975 |
| M002 | John Banda | 1500 | 7450 |
| M003 | Grace Mwangi | 600 | 3600 |
| M004 | Peter Phiri | 1500 | 4500 |
| M005 | Mary Achieng | 400 | 3300 |
| M006 | Joseph Tembo | 400 | 3250 |
| M007 | Esther Njeri | 600 | 3600 |
| M008 | Samuel Mensah | 0 | 3150 |

   Contributions add up to **6500**; sales money adds up to **35825**. Both match the totals below.

2. From **row 11** down, add the meeting's answers (labels in column A, formulas in column C):

| Row | Label (A) | Formula (C) | Result |
|---|---|---|---|
| 11 | Total of all contributions | `=SUM(Contributions!D2:D100)` | 6500 |
| 12 | Cash total | `=SUMIF(Contributions!E2:E100,"cash",Contributions!D2:D100)` | 2800 |
| 13 | Mobile money total | `=SUMIF(Contributions!E2:E100,"mobile money",Contributions!D2:D100)` | 3700 |
| 14 | Number of mobile money payments | `=COUNTIF(Contributions!E2:E100,"mobile money")` | 7 |
| 15 | January to June 2026 | `=SUMIFS(Contributions!D2:D100,Contributions!C2:C100,">="&DATE(2026,1,1),Contributions!C2:C100,"<="&DATE(2026,6,30))` | 5500 |
| 16 | Members who paid nothing | `=COUNTIF(C2:C9,0)` | 1 |
| 17 | Late loans | `=COUNTIF(Loans!K2:K4,"LATE")` | 1 |
| 18 | Sales money (November) | `=SUM(Sales!I2:I100)` | 35825 |
| 19 | Maize sales money | `=SUMIF(Sales!C2:C100,"Maize",Sales!I2:I100)` | 13500 |
| 20 | Late sales (how many) | `=COUNTIF(Sales!K2:K100,"LATE")` | 2 |
| 21 | Late sales money | `=SUMIF(Sales!K2:K100,"LATE",Sales!I2:I100)` | 6900 |
| 22 | Not yet paid by buyers (LATE + Owed) | `=SUMIF(Sales!E2:E100,"No",Sales!I2:I100)` | 12975 |

3. **Ctrl+S.**

### Sitting 2

**D. Validation, colours and the Contents links (15 min)**

1. **Validation** (Session 12):
   - Contributions, column **E** (method): drop-down `cash` / `mobile money`.
   - Contributions, column **D** (amount): whole number greater than 0.
   - Contributions, column **B** (member_no): Allow **Cell range**, Source `$Members.$A$2:$A$9`, so only existing members can be chosen.
   - Sales, column **C** (crop): Allow **Cell range**, Source `$Prices.$A$2:$A$6`.
   - Sales, column **E** (buyer_paid): drop-down `Yes` / `No`.
2. **Colours** (Session 12): Report **C2:C9** yellow when equal to 0 (M008). Loans Status red when `"LATE"`. Sales **K2:K11** red when `"LATE"` (rows 4 and 6), and orange when `"Owed"`.
3. **The Contents tab.** Type:

| | A | B | C |
|---|---|---|---|
| 1 | Tumaini Farmers Cooperative: ledger (bold) | | |
| 3 | Tab | What is on it | How many |
| 4 | Members | The 8 members | `=COUNTA(Members!A2:A100)` → 8 |
| 5 | Contributions | Every payment in | `=COUNT(Contributions!D2:D100)` → 15 |
| 6 | Sales | November sales for members | `=COUNT(Sales!D2:D100)` → 10 |
| 7 | Prices | Price per kg | `=COUNTA(Prices!A2:A6)` → 5 |
| 8 | Loans | Practice loans | `=COUNTIF(Loans!K2:K4,"LATE")` late → 1 |
| 9 | Dates | The fixed "today" | `=Dates!B1` (format as date) → 2026-12-22 |
| 10 | Report | Totals for the meeting | `=Report!C11` → 6500 |

   - Make **A4** a link with **Ctrl+K** → **Document** → **Target in Document** → **Members** → **Apply**, **Close** → Text `Members` → **OK**.
   - Make **A5:A10** links with the formula, for example **A5** `=HYPERLINK("#Contributions.A1","Contributions")`, **A6** `=HYPERLINK("#Sales.A1","Sales")`, and so on.
   - On **Report** and **Sales**, add a way back: Report **F1** and Sales **M1**: `=HYPERLINK("#Contents.A1","Back to Contents")`.
   - **Do not add links to Members or Contributions.** These two tabs become CSV files, and every filled cell would become part of the CSV.
   - Optional: a web link (Ctrl+K → Internet) to your national co-operative authority's website. The trainer gives the address.
4. Test every link with **Ctrl+click**.

⟳

**E. Pivot tables (10 min)**

1. **Pivot by crop:** select **Sales!A1:K11** → **Insert > Pivot Table...** → **Current selection** → Row Fields: **crop**; Data Fields: **amount** (Sum) → Destination **New sheet** → **OK**. Rename the new tab `PivotCrop`, colour it blue.

| crop | Sum - amount |
|---|---|
| Beans | 8450 |
| Cassava | 3600 |
| Groundnuts | 4500 |
| Maize | 13500 |
| Tomatoes | 5775 |
| **Total Result** | **35825** |

2. **Pivot by method:** select **Contributions!A1:E16** → same steps, Row Fields **method**, Data Fields **amount** (Sum). Rename the tab `PivotMethod`. Result: cash **2800**, mobile money **3700**, total **6500**.
3. Check: each pivot's total matches the Report (35825 and 6500). Add both pivot tabs to the Contents list.

⟳

**F. Save in three ways (15 min)**

1. **Save** (Ctrl+S) as `coop-ledger.ods` (LibreOffice's own format, keeps everything, all tabs and links).
2. **File > Save As...** → File type: **Excel 2007-365 (.xlsx)** → name `coop-ledger.xlsx` → **Save** → **Use Excel 2007-365!** (Keep current format). Use this to share with someone who has Excel. Then close it and open `coop-ledger.ods` again.
3. **Make clean copies for the database.** The CSV must have **only** the five database columns, but our Members and Contributions tabs have extra columns (Months in co-op, Card label, Total paid; Name, Village). So:
   1. Right-click **Members** → **Move or Copy Sheet...** → **Copy** → **- move to end position -** → New name `members_csv` → **OK**.
   2. On `members_csv`, select the column letters after **E** that have something in them (for example **F:H**) → right-click → **Delete Columns**. Only A-E stay: `member_no,full_name,village,phone,joined`.
   3. Do the same for **Contributions** → copy `contributions_csv` → keep only A-E: `contribution_id,member_no,paid_on,amount,method`.
   4. (Copying the tab keeps the text format of the phone numbers and the `YYYY-MM-DD` dates. Paste "Values Only" would turn dates into plain numbers.)
4. **Save `members_csv` as CSV:**
   1. Click the **members_csv** tab (a CSV saves **only the tab you are on**).
   2. **File > Save As...** → File type: **Text CSV (.csv)** → name `members` → **Save**.
   3. Calc asks about the format → **Use Text CSV Format!** (Keep current format).
   4. **Export Text File** window: Character set **Unicode (UTF-8)**, Field delimiter `,` (comma), String delimiter `"`. Tick **Save cell content as shown** (so dates stay `2024-01-15`). → **OK**.
   5. Calc warns that only the active sheet was saved → **OK**. That is expected.
5. Close the window (it is now the CSV, not your workbook). Open `coop-ledger.ods` again, click **contributions_csv**, and save it the same way as `contributions`.
6. Put both CSV files in **Documents/coop** (make the folder if needed; Computer Basics session 5). The database topic looks for them there.
7. Very important: after saving as CSV, the open window **is** the CSV. Close it, and next time open `coop-ledger.ods`, not the CSV.

**Excel:** **File > Save As > Browse** → Save as type **CSV UTF-8 (Comma delimited) (*.csv)**. **Google Sheets:** **File > Download > Comma-separated values (.csv)** (downloads the current sheet only).

⟳

**G. Look inside the CSV, then open it safely (10 min)**

1. In the file manager, right-click `members.csv` → **Open With** → **Text Editor** (Ubuntu) or **Notepad** (Windows). Do not double-click (that opens Calc).
2. You should see exactly:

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

3. Check: the `0` at the start of each phone number is there; dates are `YYYY-MM-DD`; no empty columns at the end (`,,,`).
4. Check `contributions.csv` the same way. First line: `contribution_id,member_no,paid_on,amount,method`. Last line: `15,M002,2026-09-14,500,cash`.
5. Close the text editor **without saving**.
6. **Open the CSV in Calc safely:** **File > Open** → `members.csv`. The **Text Import** window opens.
   - Character set: **Unicode (UTF-8)**. Separator: tick **Comma** only.
   - In the preview at the bottom, click the column header **member_no**, then above choose Column type: **Text**. Do the same for **phone**.
   - **OK**. The phone numbers keep their `0`.
   - Try again without setting **phone** to Text: the `0` disappears (`700000101`). This is the Session 1 lesson again.
7. Excel: use **Data > From Text/CSV** and change the phone column type to **Text** before loading.

⟳

**H. Discussion: when a spreadsheet stops being enough (15 min)**

Ask each question, let groups answer, then show the example.

1. **"Three treasurers, three copies."**
   > "The chairperson has `coop-ledger.ods` on her laptop. The treasurer has a copy on a USB stick. The secretary has a copy on his phone. Each adds payments. At the meeting, the three totals are different. Which file is right?"
   Nobody knows. A spreadsheet file is not made for **many people writing at the same time**. (Google Sheets helps a bit online, but there is still no strong rule on what each person types.)
2. **"John, JOHN, john."**
   > "Someone types a new member `JOHN BANDA` with member number M009. Now John Banda is in the list twice."
   The spreadsheet does not stop **duplicates**. A database can say "member numbers must be UNIQUE" and a phone number can only be used once.
3. **"No rules."**
   > "We made drop-downs. But in Session 12 we pasted `mahindi` over them. And an amount of `-500` or an empty member number can still get in."
   A database **refuses** bad data every time (`NOT NULL`, `CHECK`).
4. **"No links."**
   > "Delete Samuel Mensah's row from Members. His contributions still say M008, but now the name lookup shows `#N/A`. Delete Peter Phiri (M004): his 1500 of payments now belong to nobody."
   Try it on a **copy** of the file. In a database, the contributions table is **linked** to the members table, and the database can refuse to delete a member who has payments.
5. **"Too big, too slow."**
   > "Ten years of payments from hundreds of members, many sheets, many formulas. The file gets slow and hard to check."

Summary on the board:

| Problem in a spreadsheet | What a database gives |
|---|---|
| Many copies, nobody knows which is right | One shared copy that many people use |
| Duplicates (John / JOHN / john) | `UNIQUE` keys like the member number |
| Rules can be skipped | `NOT NULL`, `CHECK` rules that cannot be skipped |
| No links between sheets | Links between tables (member ↔ contributions) |
| Slow when big | Fast search, even with many rows |

> "We still love spreadsheets: for quick sums, for one person, for reports and charts. But the **register** of a growing co-op belongs in a **database**. Your `members.csv` and `contributions.csv` are the bridge: next topic, we pour them into a database."

## Paper fallback

- **The tabbed ledger:** groups make a paper ledger in an exercise book with sticky-note tabs: Contents, Members, Contributions, Sales, Prices, Report. The Contents page lists each tab with its page number.
- **Cleaning and pricing on paper:** each group gets the 10 messy November sale slips. They rewrite each name cleanly (First Letter Big, no extra spaces), find the member number on the Members page, find the price on the Prices page, and write kg × price. Check the total: 35825.
- **Late or owed:** with a calendar, add 30 days to each unpaid sale. Which pay-by dates are before 22 December? (Grace and Mary: LATE.)
- **Report on paper:** one line per member, total paid in (sort the contribution slips into piles by member number, add each pile) and sales money. Check: M001 1500 ... M008 0, total 6500.
- **Pivot by crop on paper:** sort the 10 sale slips into crop piles and add each pile: Beans 8450, Cassava 3600, Groundnuts 4500, Maize 13500, Tomatoes 5775.
- **CSV on paper:** one learner reads the register page aloud; another writes it in an exercise book as plain lines with commas: `M001,Amina Okello,Riverside,0700000101,2024-01-15`. "No lines, no colours, just commas. That is CSV."
- **Three copies game:** three learners each get a copy of the Report page and each "receives" different new slips. Then compare: three different totals. Ask: "Which is right?"
- **Delete a member:** tear Samuel's line out of a photocopied register (not the real one!). His slips are now "orphans": whose are they?

## Check for understanding (and assessment)

Short questions:

| # | Question | Answer |
|---|---|---|
| 1 | "What does CSV stand for?" | Comma-Separated Values. |
| 2 | "What does a CSV file keep? What does it lose?" | Keeps the values (text and numbers) of one tab. Loses formulas, colours, rules, links and the other tabs. |
| 3 | "How do you keep the 0 in phone numbers when opening a CSV in Calc?" | In the Text Import window, set the phone column type to Text. |
| 4 | "Total paid in by M001? By M008?" | 1500; 0. |
| 5 | "Why does the ledger have a Contents tab?" | So anyone can find every table quickly: it lists the tabs and links to them. |
| 6 | "Why is the clean name needed before MATCH finds the member number?" | Extra spaces make the name different from the Members list, so MATCH gives `#N/A`. |
| 7 | "Give two signs that the co-op needs a database." | Any two: many people/copies; duplicates; rules can be skipped; no links between tabs; too big/slow. |

**Practical assessment (each learner, on the group laptop, with the trainer watching; tick each on the tick sheet):**

| # | Task | Pass if | Codes |
|---|---|---|---|
| 1 | From Contents, **Ctrl+click** the Sales link; then go to Report with **Ctrl+Page Down** only. | Gets there without the mouse on the tabs. | SS17, SS18 |
| 2 | **Trainer's test:** the trainer changes the Maize price on **Prices** from 45 to **50**. Learner shows what changed. | Sales I2 **5000**; Report D2 (Amina) **7475**; Report C19 (maize money) **15000**; C18 **37325**. After **Refresh**, PivotCrop Maize **15000**, total **37325**. Then the trainer puts 45 back. | SS8, SS13 |
| 3 | Add contribution 16: M008, 2026-12-22, 300, cash. | Row added; date shows `2026-12-22`; method chosen from the drop-down. | SS1, SS14 |
| 4 | Look at the Report. | M008 total now **300**, no longer yellow; C11 **6800**; C16 **0**. | SS7, SS14 |
| 5 | Refresh the method pivot. | cash **3100**, mobile money 3700, total **6800**. | SS13 |
| 6 | How much did Hillside members pay in? (Use the Report and the Members village column, or add a Village column with VLOOKUP column 3, then SUMIF.) | **2200** after task 3 (M002 1500 + M005 400 + M008 300). | SS7, SS8 |
| 7 | Which sales are late? Explain with the dates. | Grace (pay by 2026-12-09) and Mary (2026-12-16): not paid, date passed. Esther and Amina are owed, not late yet. | SS10, SS14 |
| 8 | On Contents, add a formula that counts the late sales on the Sales tab. | `=COUNTIF(Sales!K2:K100,"LATE")` → **2** | SS17 |
| 9 | Save `contributions_csv` as `contributions.csv` and open it in a text editor. | 17 lines (header + 16 rows), commas, dates `YYYY-MM-DD`. | SS16 |
| 10 | Explain one reason to move the register to a database. | Any correct reason from part H. | SS16 |

Note for task 6: Hillside members are M002 (1500), M005 (400) and M008 (0 before task 3, 300 after). Before task 3 the answer is **1900**; after task 3 it is **2200**. (Riverside: M001 1500 + M004 1500 + M007 600 = **3600**. Valley: M003 600 + M006 400 = **1000**.) Check: 3600 + 2200 + 1000 = 6800.

Note for task 9: the `contributions_csv` tab is a copy, so the new contribution 16 must also be added there (or make the copy again after task 3).

**Important:** for the database topic, the trainer keeps a clean copy of `members.csv` and `contributions.csv` with the original 8 members and 15 contributions (as listed above). Learners' assessment rows (contribution 16) are fine in their own copy, but the database lessons expect the original 15. The Sales tab stays in the workbook; it is not exported.

## Homework / practice

- Write down three things in your life that are "one book, many writers" (the church offering book, the water-point payment book, the school fees book). For each: what goes wrong when many people write in it?
- Open `contributions.csv` in a text editor and count the lines. Then in Calc, add up the amounts. Do you get 6500?
- Practice exercises handout, **Set L**.

## Trainer tips

- **Plan two sittings.** Sitting 1 builds; sitting 2 protects, exports, discusses and assesses. Groups that finish sitting 1 early start the Contents links.
- **The messy Sales tab:** typing exact extra spaces is slow. Give slow groups the trainer's ready tab on USB, and ask them to check the spaces with `=LEN(B2)` (row 2 gives 14: 12 letters and a space, plus 2 spaces in front).
- **Tab order matters for people, not for formulas.** Formulas find a tab by its name, wherever it is. Renaming a tab updates the formulas; deleting it gives `#REF!`.
- CSV from Calc with **Save cell content as shown** keeps the date as you see it (`2024-01-15`). If dates were shown as `15/01/2024`, the CSV will have that, and the database lesson will have trouble. Format dates as YYYY-MM-DD **before** saving.
- If a CSV has `;` instead of `,` between values, the Field delimiter was set to `;` (common in some language settings). Save again with `,`.
- Excel's older "CSV (Comma delimited)" may not save special letters (like é) correctly. Choose **CSV UTF-8**.
- Learners often edit the CSV instead of the `.ods` after Save As. Repeat: "The `.ods` is the master book. The CSV is a photocopy for sending."
- **Validity boxes in Calc** may want Calc's own address style with a dot (`$Members.$A$2:$A$9`), even when formulas use `!`. If a box refuses what you typed, click the small button at the end of the box and select the range with the mouse.
- **Separators:** some Calc language settings need `;` inside formulas: `=SUMIF(Contributions!E2:E100;"cash";Contributions!D2:D100)`. See **Tools > Options > LibreOffice Calc > Formula > Separators**. (This is different from the CSV field delimiter.)
- End by pointing to `04-databases`: "Bring your `members.csv` and `contributions.csv`. We are moving the register into a database."
- **Other-tab addresses in Calc:** this course writes them the Excel and Google Sheets way, `Prices!$A$2:$B$6`. LibreOffice Calc understands that only when **Tools > Options > LibreOffice Calc > Formula > Formula syntax** is set to **Excel A1** (done on every class laptop at setup, see the overview). With Calc's own setting ("Calc A1") the same address is written `$Prices.$A$2:$B$6`, and typing `Prices!` gives `#NAME?`. Either way, the safest habit is to **click** the other tab while typing the formula and let Calc write the address.
