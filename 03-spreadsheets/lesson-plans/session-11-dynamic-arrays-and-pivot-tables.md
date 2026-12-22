# Session 11: Lists That Build Themselves, and Pivot Tables

**Time:** 90 minutes · **Internet:** not needed · **Handout:** [Formula cheat sheet](../handouts/formula-cheat-sheet.md) (section 7 Dynamic arrays) · [Spreadsheet basics step by step](../handouts/spreadsheet-basics-step-by-step.md) · [Practice exercises](../handouts/practice-exercises-with-answers.md) (Set J) · Videos 3.11 and 3.12

## Objectives

By the end, each learner can:

1. **(SS12)** Use `UNIQUE` to list each crop once, `SORT` to put a list in order, and `FILTER` to show only unpaid sales (in programs that have them).
2. **(SS12)** Say which programs have these functions, and what to do if theirs does not.
3. **(SS13)** Add a **Month** helper column with `=TEXT(A2,"yyyy-mm")`.
4. **(SS13)** Make a **pivot table**: sales by month (rows) and crop (columns), with totals.
5. **(SS13)** Refresh a pivot table after the data changes.
6. **(SS13)** Read a pivot table and answer questions from it.

## Materials

- Laptops with LibreOffice Calc (or Excel / Google Sheets). Check versions before class (**Help > About**).
- `market-sales.ods` with the **Sales** sheet (A Date, B Crop, C Kg, D Price per kg, E Total, F Buyer, G Paid; rows 2-13).
- Handout: formula cheat sheet section 7.
- **Paper:** 12 sale cards (one per sale row: date, crop, total, buyer, paid), a large sheet of paper with a 3 × 3 grid (months × crops).

**Which programs have UNIQUE, SORT, FILTER:**

| Program | UNIQUE / SORT / FILTER |
|---|---|
| Microsoft 365, Excel 2021 or newer | Yes |
| Google Sheets | Yes |
| LibreOffice Calc **24.8 or newer** | Yes |
| LibreOffice Calc 24.2 or older, Excel 2019 or older | No (`#NAME?`). Use AutoFilter and pivot tables instead (both below). |

**The sales data (for checking answers):**

| Date | Crop | Kg | Price | Total | Buyer | Paid |
|---|---|---|---|---|---|---|
| 2026-01-05 | Maize | 50 | 40 | 2000 | Hillside School | Yes |
| 2026-01-12 | Beans | 20 | 120 | 2400 | Rose's Shop | Yes |
| 2026-01-19 | Maize | 30 | 40 | 1200 | Town Trader | No |
| 2026-01-26 | Tomatoes | 15 | 60 | 900 | Rose's Shop | Yes |
| 2026-02-02 | Maize | 40 | 45 | 1800 | Hillside School | Yes |
| 2026-02-09 | Beans | 10 | 120 | 1200 | Town Trader | Yes |
| 2026-02-16 | Tomatoes | 25 | 50 | 1250 | Rose's Shop | No |
| 2026-02-23 | Maize | 60 | 45 | 2700 | Town Trader | Yes |
| 2026-03-02 | Beans | 15 | 130 | 1950 | Hillside School | Yes |
| 2026-03-09 | Tomatoes | 20 | 55 | 1100 | Rose's Shop | Yes |
| 2026-03-16 | Maize | 35 | 50 | 1750 | Town Trader | No |
| 2026-03-23 | Beans | 25 | 130 | 3250 | Rose's Shop | Yes |

## Timed plan

| Time | What happens |
|---|---|
| 0-10 min | Market talk: "At the end of the season, the chairperson asks..." Open the file. |
| 10-30 min | Hands on A: UNIQUE, SORT, FILTER (or the AutoFilter way). |
| 30-40 min | Hands on B: the Month helper column. |
| 40-65 min | Hands on C: the pivot table: month × crop. |
| 65-75 min | Hands on D: change data, refresh; a second pivot (by buyer). |
| 75-90 min | Paper pivot, check, homework. |

## Trainer script

**The chairperson's questions:**

> "At the co-op meeting, the chairperson asks: 'Which crops did we sell? Who has not paid? How much did we sell each month, for each crop?' With the exercise book, the treasurer needs one evening and a calculator. Today the spreadsheet will answer in one minute."

**UNIQUE, SORT, FILTER:**

> "`UNIQUE` is like calling the register: each name is called **once**, even if the person paid 5 times."
> "`SORT` puts things in order, like arranging sacks from lightest to heaviest."
> "`FILTER` is a sieve: only what we want falls through. 'Show me only the sales that are not paid.'"
> "These formulas write **many cells at once**. The answer 'spills' down into the empty cells below. So keep the cells below empty."

**Pivot table:**

> "A pivot table is a **tally sheet the computer makes for you**. Think of the store keeper at the end of the season: she makes a table with months down the side and crops across the top, and in each box she writes the total. The pivot table does exactly that, and it never makes adding mistakes."

> "'Pivot' means to turn. You can turn the table: crops down the side, months across the top. Same data, different view."

## Hands-on activity (step by step)

Driver changes at each ⟳.

**A. UNIQUE, SORT, FILTER (20 min)**

Check the version first: **Help > About**. If the program does not have them, skip to the "Older versions" box below.

On the **Sales** sheet, use the empty area to the right (column J onwards).

1. Click **J1**, type `Crops`. Click **J2**, type: `=UNIQUE(B2:B13)` → Enter.
   - Result spills down: **Maize, Beans, Tomatoes** (in the order they first appear).
2. Change J2 to `=SORT(UNIQUE(B2:B13))` → **Beans, Maize, Tomatoes** (A to Z).
3. Next to it, the total for each crop: in **K2** type `=SUMIF($B$2:$B$13,J2,$E$2:$E$13)` and fill down to K4.
   - Beans **8800**, Maize **9450**, Tomatoes **3250** (same as Session 7).
4. Unpaid sales: click **J7**, type `Not paid`. Click **J8**, type:
   `=FILTER(A2:G13,G2:G13="No")` → three rows spill out:

   | Date | Crop | Kg | Price | Total | Buyer | Paid |
   |---|---|---|---|---|---|---|
   | 2026-01-19 | Maize | 30 | 40 | 1200 | Town Trader | No |
   | 2026-02-16 | Tomatoes | 25 | 50 | 1250 | Rose's Shop | No |
   | 2026-03-16 | Maize | 35 | 50 | 1750 | Town Trader | No |

   - Dates may show as numbers (like 46041). Select the date column of the result → Format > Cells > Date.
5. Biggest unpaid first: `=SORT(FILTER(A2:G13,G2:G13="No"),5,-1)` → 1750, 1250, 1200. (`5` = sort by the 5th column, Total; `-1` = biggest first.)
6. Add a new unpaid sale in row 14 (2026-03-30, Beans, 10, 130, 1300, Town Trader, No). Fill E14 with `=C14*D14`. Change the FILTER range to `A2:G14`. The list grows by itself to 4 rows.

**#SPILL! (Excel)** or `#REF!`/`Err:` (Calc): the answer needs empty cells, but something is in the way. Clear the cells below and to the right of the formula.

**Older versions (no UNIQUE/SORT/FILTER):**

- **Unpaid sales:** click in the data → **Data > AutoFilter** → click the arrow in **Paid** (G1) → tick only **No** → OK. (Excel: **Data > Filter**. Google Sheets: **Data > Create a filter**.) Then **Data > AutoFilter** again to switch it off.
- **Each crop once with totals:** the pivot table below does it.

⟳

**B. The Month helper column (10 min)**

1. Click **H1**, type `Month`.
2. In **H2** type: `=TEXT(A2,"yyyy-mm")` → **2026-01**. Fill down to H13 (H2:H5 show 2026-01, H6:H9 2026-02, H10:H13 2026-03).
3. Say: "Why a helper column? The pivot table groups by what is written. If we give it the month, it can add up by month."
4. If you see `yyyy-mm` written in the cell instead: check the quotes, and that the cell format is not Text.
5. Note: if you did step A, J and K are now used. That is fine: the pivot table goes on its own sheet.

⟳

**C. The pivot table (25 min)**

**LibreOffice Calc:**

1. Click any cell **inside the data**, for example **B5**. (Calc finds the whole table.) Better: select **A1:H13** exactly, so the pivot does not take your UNIQUE/FILTER results by mistake.
2. Menu **Insert > Pivot Table...**
3. Choose **Current selection** → **OK**.
4. The **Pivot Table Layout** window opens. On the right is a list of the column names (Date, Crop, Kg, ...).
5. Drag **Month** into **Row Fields**.
6. Drag **Crop** into **Column Fields**.
7. Drag **Total** into **Data Fields**. It shows **Sum - Total**. (If it shows Count, double-click it and choose **Sum**.)
8. Click **Options** (or expand **Source and Destination**): Destination **New sheet**. Click **OK**.
9. A new sheet appears with the pivot table.

**Excel:** select A1:H13 → **Insert > PivotTable** → **New Worksheet** → **OK**. In the **PivotTable Fields** panel, drag Month to **Rows**, Crop to **Columns**, Total to **Values** (shows "Sum of Total").

**Google Sheets:** select A1:H13 → **Insert > Pivot table** → **New sheet** → **Create**. In the editor: **Rows: Add** → Month; **Columns: Add** → Crop; **Values: Add** → Total (SUM).

**Result (check every group):**

| Month | Beans | Maize | Tomatoes | Total |
|---|---|---|---|---|
| 2026-01 | 2400 | 3200 | 900 | 6500 |
| 2026-02 | 1200 | 4500 | 1250 | 6950 |
| 2026-03 | 5200 | 1750 | 1100 | 8050 |
| **Total** | **8800** | **9450** | **3250** | **21500** |

Questions to ask:

- "Which month sold the most?" (March, 8050)
- "Which crop sold the most in February?" (Maize, 4500)
- "Does the grand total match the SUM from Session 3?" (Yes, 21500. Always check this.)

⟳

**D. Change and refresh; a second pivot (10 min)**

1. Go back to **Sales**. Change **D2** (price of the first maize sale) from 40 to 50. E2 becomes 2500.
2. Go to the pivot sheet. It still says 3200 for January Maize! A pivot table does **not** update by itself in Calc or Excel.
3. Refresh:
   - **Calc:** right-click inside the pivot table → **Refresh**. (Or menu **Data > Pivot Table > Refresh**.)
   - **Excel:** click in the pivot → **PivotTable Analyze > Refresh**.
   - **Google Sheets:** refreshes by itself.
4. January Maize is now **3700**. Change D2 back to **40** and refresh again (3200).
5. **Second pivot: by buyer.** Make a new pivot from A1:H13 with **Buyer** in Row Fields and **Total** in Data Fields, and **Paid** in Column Fields.
   - Totals: Hillside School **5750**, Rose's Shop **8900**, Town Trader **6850**.
   - Not paid: Rose's Shop 1250, Town Trader 2950 (1200 + 1750).

## Paper fallback

**The paper pivot:**

1. Give each group the 12 sale cards and a big paper grid: months (Jan, Feb, Mar) down the side, crops (Beans, Maize, Tomatoes) across the top.
2. Learners put each card in the right box (January + Maize box gets the 2000 and 1200 cards).
3. They add up each box and write the total. Then the row totals and column totals.
4. Compare with the result table above.
5. "Pivot it": turn the paper 90 degrees and redraw with crops down the side. Same totals.

**UNIQUE by hand:** read the crop on each card aloud; write a crop on the board only the first time you hear it.

**FILTER by hand:** "Everyone holding a card that says Paid: No, stand up." Three people stand.

## Check for understanding

| # | Question / task | Answer |
|---|---|---|
| 1 | `=UNIQUE(B2:B13)` on our sales gives? | Maize, Beans, Tomatoes |
| 2 | "What does FILTER do?" | Shows only the rows that match a condition, like a sieve. |
| 3 | "You get #SPILL! in Excel. What do you do?" | Clear the cells below/next to the formula so the answer has room. |
| 4 | "Your Calc is version 24.2. Can you use FILTER? What do you use instead?" | No (needs 24.8+). Use AutoFilter, or a pivot table. |
| 5 | "Why do we add a Month column?" | So the pivot table can group the sales by month. |
| 6 | "In the pivot, February Maize is?" | **4500** |
| 7 | "You changed a price but the pivot shows the old total. Why, and what do you do?" | Pivots do not update by themselves (Calc/Excel). Right-click → Refresh. |
| 8 | "The pivot grand total should equal what?" | The SUM of the Total column: **21500**. |

## Homework / practice

- On paper: make a pivot of your own household money for one week: days down the side, "food / transport / school / other" across the top.
- On the computer: make a pivot of **Kg** (not Total) by month and crop. Check: January Maize 80 kg, total kg 345.
- Practice exercises handout, **Set J**.

## Trainer tips

- **Check versions before class.** If laptops have mixed versions, pair a group with UNIQUE/FILTER with a group without, and let them compare the formula way and the AutoFilter/pivot way.
- If the pivot shows **Count** instead of **Sum**, a cell in the Total column is text, or the wrong function was chosen. Double-click the data field and choose Sum; check E2:E13 are numbers (on the right of the cell).
- Calc can group dates by month inside the pivot (right-click a date in the pivot → **Group**), but the helper column is easier to understand and works the same in all programs.
- If the pivot takes extra rows (like the results of FILTER), select **A1:H13** exactly before Insert > Pivot Table.
- **Separators:** some Calc language settings need `;`: `=SORT(FILTER(A2:G13;G2:G13="No");5;-1)`. Change in **Tools > Options > LibreOffice Calc > Formula > Separators**.
- A pivot table is a preview of the database topic: it is the same as `SELECT month, crop, SUM(total) ... GROUP BY month, crop` in SQL. Mention it, but do not teach SQL yet.
- **Other-sheet addresses in Calc:** this course writes them the Excel and Google Sheets way, `Prices!$A$2:$B$6`. LibreOffice Calc understands that only when **Tools > Options > LibreOffice Calc > Formula > Formula syntax** is set to **Excel A1** (done on every class laptop at setup, see the overview). With Calc's own setting ("Calc A1") the same address is written `$Prices.$A$2:$B$6`, and typing `Prices!` gives `#NAME?`. Either way, the safest habit is to **click** the other sheet while typing the formula and let Calc write the address.
