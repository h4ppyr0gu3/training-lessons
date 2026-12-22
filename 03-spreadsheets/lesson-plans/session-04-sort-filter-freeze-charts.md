# Session 4: Finding Things and Showing Them (Sort, Filter, Freeze, Charts)

**Time:** 90 minutes · **Internet:** not needed · **Handout:** [Spreadsheet basics step by step](../handouts/spreadsheet-basics-step-by-step.md) (sections 8-10) · [Practice exercises](../handouts/practice-exercises-with-answers.md) (Set C)

## Objectives

By the end, each learner can:

1. **(SS2)** **Sort** the whole sales table by one column (biggest sale first, or by date), without breaking the rows apart.
2. **(SS2)** **Filter** to see only some rows (only Maize, only unpaid), and switch the filter off.
3. **(SS2)** Use `SUBTOTAL(9, …)` to add only the rows they can see.
4. **(SS2)** **Freeze** the heading row so it stays on screen when scrolling.
5. **(SS13)** Make a **column chart** and a **pie chart** of money by crop, and a **line chart** of sales over time, with a title.
6. **(SS13)** Say which chart fits which question.

## Materials

- Laptops with LibreOffice Calc; `market-sales.ods` (Sales sheet, 12 rows, summary box in A16:B22 from Session 3). Trainer copy on USB.
- **Paper strips:** the 12 sales written as 12 paper strips (one row per strip: date, crop, kg, price, total, buyer, paid). One set per group.
- Squared paper (or exercise book pages), coloured pens, a ruler.
- Handout: spreadsheet basics, sections 8-10.

## Timed plan

| Time | What happens |
|---|---|
| 0-10 min | Paper strips: "Put the biggest sale on top." "Show me only maize." |
| 10-30 min | Hands on: sort (the right way, and the wrong way on purpose). |
| 30-50 min | Hands on: AutoFilter, SUBTOTAL, freeze the top row. |
| 50-75 min | Hands on: charts (column, pie, line). |
| 75-90 min | Which chart for which question? Check, homework. |

## Trainer script

**Sort:**

> "At the end of the month the chairperson asks: 'Which were our biggest sales?' In the book, you must read every line. In the spreadsheet, we **sort**: put the lines in order, biggest first, like arranging sacks from heaviest to lightest."

> "But careful: each row is **one sale**. The date, the crop, the kilos, the buyer belong together, like the parts of one sack's label. If you sort only one column, you tear the labels apart: the money of one sale goes next to the crop of another. Always sort the **whole table**."

**Filter:**

> "Filter is like a sieve. You pour all the sales in, and only the ones you want come through: only maize, only unpaid. The other rows are **hidden**, not deleted. Remove the filter and they come back."

**Freeze:**

> "When the list is long and you scroll down, the headings disappear and you forget which column is which. Freezing nails the heading row to the top of the screen."

**Charts:**

> "A chart is a picture of numbers. At a co-op meeting, many members will not read a table, but everyone can see which bar is tallest."

> "**Bars (columns)** compare things: maize vs beans vs tomatoes. A **pie** shows parts of one whole: how the total money is shared. A **line** shows change over time: are sales going up?"

## Hands-on activity (step by step)

⟳ = change the person at the keyboard.

**A. Sort the right way (10 min)**

1. Open `market-sales.ods`, sheet **Sales**.
2. Select **A1:G13** (click A1, hold Shift, click G13). Only the table, not the summary box below.
3. Menu **Data > Sort...**
4. **Sort Key 1:** choose **Total**. Choose **Descending** (biggest first).
5. Click the **Options** tab: check that **Range contains column labels** is ticked (so the heading row stays on top).
6. Click **OK**.
7. Row 2 is now the 2026-03-23 Beans sale, **3250**. Row 13 is the Tomatoes sale of **900**. Read the top 3: 3250, 2700, 2400.
8. Check one row is whole: the 3250 row still says Beans, 25 kg, 130, Rose's Shop, Yes.
9. Put it back: select A1:G13 → **Data > Sort...** → Sort Key 1: **Date**, **Ascending** → OK.

**B. The wrong way, on purpose (5 min)**

1. Select only **E2:E13**. Click **Data > Sort Descending**.
2. Calc asks: "The cells next to the current selection also contain data. Do you want to extend the sort range?" Click **Current selection** (the wrong choice, on purpose).
3. Look: 3250 is now next to the 5 January maize sale. The book is ruined.
4. Press **Ctrl+Z** (undo). Lesson: if a box asks about extending the selection, choose **Extend selection**.

⟳

**C. Filter (15 min)**

1. Click **A1**. Menu **Data > AutoFilter**. Small arrow buttons appear in every heading cell.
2. Click the arrow in **B1** (Crop). Untick **All**, then tick **Maize** → **OK**.
3. Only 5 rows show. The row numbers on the left turn **blue** (rows are hidden, not gone).
4. Look at **B16** (Total money): still **21500**. SUM adds hidden rows too!
5. In **A24** type `Visible total`, in **B24** type `=SUBTOTAL(9,E2:E13)` → **9450** (only the maize you can see). The `9` means "sum".
6. Change the filter: Crop arrow → tick **Beans** only → B24 shows **8800**. **Tomatoes** only → **3250**. Write these three numbers on paper; we need them for the chart.
7. Crop arrow → tick **All** → OK. Now the **Paid** arrow (G1) → only **No** → 3 rows show (19 Jan, 16 Feb, 16 Mar). B24 → **4200**: money we are still owed.
8. Switch the filter off: **Data > AutoFilter** again (it unticks). All rows are back.

**D. Freeze the heading (5 min)**

1. **View > Freeze Cells > Freeze First Row**.
2. Scroll down with the mouse wheel. Row 1 stays on top.
3. To undo: **View > Freeze Cells > Freeze First Row** again (it unticks).

⟳

**E. Charts (25 min)**

1. Make a small crop table from the numbers you wrote down. **D16** `Crop`, **E16** `Total money`. **D17** `Maize`, **E17** `9450`. **D18** `Beans`, **E18** `8800`. **D19** `Tomatoes`, **E19** `3250`. (In Session 7 we will let formulas fill these in.)
2. **Column chart:** select **D16:E19** → **Insert > Chart...**
   - Step 1 Chart Type: **Column** → **Next**.
   - Step 2 Data Range: leave as it is (first row and first column as labels ticked) → **Next** → **Next**.
   - Step 4 Chart Elements: Title: `Money by crop, Jan-Mar 2026` → **Finish**.
3. Click once **outside** the chart to leave chart edit mode. Drag the chart so it does not cover the table.
4. **Pie chart:** select D16:E19 again → **Insert > Chart...** → **Pie** → **Finish**. The maize slice is the biggest. Add a title by double-clicking the chart → **Insert > Titles...**
5. **Line chart (over time):** select **A1:A13**, then hold **Ctrl** and select **E1:E13** (two separate columns). **Insert > Chart...** → **Line** → **Points and Lines** → **Finish**. The line goes up and down week by week.
6. Change a number: in E17 type `12000`. The maize bar grows at once. Change it back to `9450`.
7. **Ctrl+S**.

**Excel differences:** Sort: **Data > Sort** (tick **My data has headers**). Filter: **Data > Filter**. SUBTOTAL works the same. Freeze: **View > Freeze Panes > Freeze Top Row**. Charts: select the data → **Insert** → click the column, pie or line icon; the title is "Chart Title" on the chart: click it and type.
**Google Sheets differences:** Sort: select the range → **Data > Sort range > Advanced range sorting options** → tick **Data has header row**. Filter: **Data > Create a filter**. Freeze: **View > Freeze > 1 row**. Charts: **Insert > Chart**; change the type in the **Chart editor** on the right.

## Paper fallback

1. **Sort:** each group gets the 12 paper strips mixed up. "Put the biggest money first." Then "Put them back in date order." Point: each strip stays whole, like a row.
2. **Tearing a row (the wrong sort):** cut one strip in two (money part and the rest) and shuffle only the money parts. "Now who bought what?" Nobody knows.
3. **Filter:** "Show me only maize": turn all non-maize strips face down (hidden, not thrown away). Add the visible maize totals: 9450. Turn them back up.
4. **Charts:** on squared paper, draw a bar for each crop. 1 square = 1000 money. Maize ≈ 9½ squares, Beans ≈ 9 squares, Tomatoes ≈ 3 squares. Draw a pie as a circle cut roughly into a big part (maize), a big part (beans), a small part (tomatoes).
5. **Freeze:** fold the heading row of a long paper list over the top of a book page so it stays visible as you slide the page.

## Check for understanding

| # | Question / task | Answer |
|---|---|---|
| 1 | "Why must you sort the whole table, not one column?" | Each row is one sale. Sorting one column mixes up the rows (money goes next to the wrong crop). |
| 2 | Practical: "Sort so the smallest sale is on top. What is it?" | Tomatoes, 26 Jan, 900. |
| 3 | "After a filter, are the other rows deleted?" | No, only hidden. Remove the filter and they come back. |
| 4 | "Why does SUM still say 21500 when only maize shows?" | SUM adds hidden rows too. Use `SUBTOTAL(9, …)` for visible rows only. |
| 5 | Practical: "Filter to show only Rose's Shop. How many sales?" | 5 (12 Jan, 26 Jan, 16 Feb, 9 Mar, 23 Mar). |
| 6 | "Which chart to show how sales changed week by week?" | Line chart. |
| 7 | "Which chart to compare maize, beans, tomatoes?" | Column (bar) chart. A pie also works for "share of the whole". |

## Homework / practice

- Draw a bar chart on paper of something from your life: litres of milk each day this week, eggs collected, or bags sold per crop.
- Practice exercises handout, **Set C**.

## Trainer tips

- The commonest disaster is sorting one column. Teach "select the whole table first" again and again. Undo (**Ctrl+Z**) saves you if you notice at once.
- If the Sort dialog shows "Column A, Column B" instead of "Date, Crop", the heading box is not ticked (Options tab).
- Filtered row numbers are blue in Calc. If a learner says "rows are missing", look for blue numbers or arrows in the headings.
- Do not spend long on chart colours and styles. The point is "picture of numbers" and "which chart for which question".
- Check: the pie must be from **parts of one whole** (crop totals). A pie of 12 separate dates makes no sense.
- Keep the summary box and crop table below row 14. They must not touch the table, or Calc may think they are part of it.
