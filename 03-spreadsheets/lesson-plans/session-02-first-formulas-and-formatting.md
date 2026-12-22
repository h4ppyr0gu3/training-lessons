# Session 2: The Book That Does Its Own Sums (First Formulas and Formatting)

**Time:** 90 minutes · **Internet:** not needed · **Handout:** [Spreadsheet basics step by step](../handouts/spreadsheet-basics-step-by-step.md) (sections 4-6) · [Formula cheat sheet](../handouts/formula-cheat-sheet.md) (section 1 Maths) · [Practice exercises](../handouts/practice-exercises-with-answers.md) (Set A) · Video 3.3

## Objectives

By the end, each learner can:

1. **(SS3)** Write a formula that starts with `=` and uses `+ - * /`.
2. **(SS3)** Use **cell addresses** in a formula (`=C2*D2`), not the numbers themselves, and explain why.
3. **(SS3)** Change a number and watch the answer change by itself.
4. **(SS3)** Use brackets to control the order: `=(50+30)*40` vs `=50+30*40`.
5. **(SS3)** See the formula in the **formula bar** and the answer in the **cell**.
6. **(SS2)** Make a sheet readable: bold headings, a fill colour, borders, thousands separator.
7. **(SS16)** Save the same file as `.ods` and as `.xlsx`.

## Materials

- Laptops with LibreOffice Calc. Each group's `market-sales.ods` from Session 1.
- Trainer USB stick with `market-sales.ods` already holding all 12 sales rows (for groups that are slow typists or lost the file).
- Paper: the sales book page from Session 1, calculators or phones, pencils.
- Handout: spreadsheet basics sections 4-6; formula cheat sheet section 1.

**The 12 sales rows** (rows 2-13 of the Sales sheet; rows 2-5 were typed in Session 1). Practice numbers, not real prices:

| Row | A Date | B Crop | C Kg | D Price per kg | F Buyer | G Paid |
|---|---|---|---|---|---|---|
| 2 | 2026-01-05 | Maize | 50 | 40 | Hillside School | Yes |
| 3 | 2026-01-12 | Beans | 20 | 120 | Rose's Shop | Yes |
| 4 | 2026-01-19 | Maize | 30 | 40 | Town Trader | No |
| 5 | 2026-01-26 | Tomatoes | 15 | 60 | Rose's Shop | Yes |
| 6 | 2026-02-02 | Maize | 40 | 45 | Hillside School | Yes |
| 7 | 2026-02-09 | Beans | 10 | 120 | Town Trader | Yes |
| 8 | 2026-02-16 | Tomatoes | 25 | 50 | Rose's Shop | No |
| 9 | 2026-02-23 | Maize | 60 | 45 | Town Trader | Yes |
| 10 | 2026-03-02 | Beans | 15 | 130 | Hillside School | Yes |
| 11 | 2026-03-09 | Tomatoes | 20 | 55 | Rose's Shop | Yes |
| 12 | 2026-03-16 | Maize | 35 | 50 | Town Trader | No |
| 13 | 2026-03-23 | Beans | 25 | 130 | Rose's Shop | Yes |

Column **E** will be **Total** (a formula). In Session 1 we typed Buyer in E and Paid in F; today we make room for Total.

## Timed plan

| Time | What happens |
|---|---|
| 0-8 min | Paper: work out the total of the first sale by hand. Who got it right? How long did it take? |
| 8-25 min | Hands on: insert the Total column, first formula `=C2*D2`, change a number, watch. |
| 25-40 min | The four signs `+ - * /` and brackets. Formula race. |
| 40-55 min | Type (or copy from USB) the other 8 sales rows. Totals by hand formula in each row. |
| 55-75 min | Formatting: bold, colour, borders, thousands separator, text wrap. |
| 75-82 min | Save as `.ods` and `.xlsx`. |
| 82-90 min | Check, homework. |

## Trainer script

**Why formulas:**

> "In the exercise book, you do the sum with a pen. If the price was wrong, you cross out and do the sum again. In a spreadsheet, you write the **sum itself**, not the answer. We call this a **formula**. Change the price, and the answer changes by itself. The book does its own sums."

**The = sign:**

> "Every formula starts with `=`. The `=` is like saying 'Calculate!' to the computer. Without it, Calc thinks you are just writing words, and it copies them as they are."

**Addresses, not numbers:**

> "We could write `=50*40`. It gives 2000. But if the kilos change to 55, the answer stays 2000: wrong! So we write `=C2*D2`: 'kilos in C2 times price in D2'. Now the formula **looks** at the cells. Whatever is in them, the answer follows. Like saying 'the sack in stack C' instead of 'the sack with 50 kg': the label stays true when the sack changes."

**The signs:**

> "On the keyboard: plus `+`, minus `-`, **times is the star `*`**, **divide is the slash `/`**. The computer does not use × or ÷."

**Brackets:**

> "Like in school maths (Topic 0), the computer does **times and divide before plus and minus**. If you want plus first, put it in brackets."

## Hands-on activity (step by step)

⟳ = change the person at the keyboard.

**A. Make room for Total (5 min)**

1. Open `market-sales.ods`.
2. Right-click the letter **E** at the top → **Insert Columns Before**. Buyer moves to F, Paid moves to G. Column E is empty.
3. Click **E1**, type `Total`, Enter.

**B. The first formula (10 min)**

1. Click **E2**. Type exactly `=C2*D2` and press **Enter**.
2. E2 shows **2000**.
3. Click **E2** again. Look at the **formula bar** (the long box above the column letters): it shows `=C2*D2`. The **cell** shows the answer; the **bar** shows the formula.
4. Click **C2**, type `55`, Enter. E2 changes to **2200** by itself. Clap!
5. Put C2 back to `50`. E2 is **2000** again.
6. Type `=C3*D3` in E3 (→ **2400**), `=C4*D4` in E4 (→ **1200**), `=C5*D5` in E5 (→ **900**).

Tip: instead of typing `C2`, you can type `=`, then **click** C2, type `*`, **click** D2, press Enter. Calc writes the addresses for you.

⟳

**C. The four signs and brackets (15 min).** Use the empty area from **J1** down. Type each, press Enter, read the answer aloud.

| Cell | Type | Answer | Say |
|---|---|---|---|
| J1 | `=2000+2400` | 4400 | first two sales added |
| J2 | `=2400-500` | 1900 | the beans sale minus 500 transport |
| J3 | `=50*40` | 2000 | 50 kg times 40 |
| J4 | `=2400/20` | 120 | money ÷ kilos = price per kg |
| J5 | `=50+30*40` | 1250 | times first! 30×40=1200, +50 |
| J6 | `=(50+30)*40` | 3200 | brackets first: 80 kg × 40 |
| J7 | `=(40+120)/2` | 80 | the middle (average) of two prices |
| J8 | `=10/0` | `#DIV/0!` | you cannot share among nobody (Topic 0 Basic Maths) |
| J9 | `C2*D2` (no `=`) | `C2*D2` | no `=`, so it is just text |

**Formula race:** trainer says a market problem, first group to show the right answer on screen wins.
- "3 bags of 90 kg each. How many kg?" `=3*90` → 270
- "2700 money for 60 kg. Price per kg?" `=2700/60` → 45
- "Sold 2000 and 2400, paid 650 transport. What is left?" `=2000+2400-650` → 3750

Clear J1:J9 when done (select, **Delete**).

⟳

**D. Fill in all 12 sales (15 min)**

1. Type rows 6-13 from the table (or the trainer copies the full file from USB: then skip to step 3).
2. Split the work: one person reads, one types, one checks.
3. In each E cell, type the formula for that row: `=C6*D6`, `=C7*D7` … `=C13*D13`.
4. Check: E9 = **2700**, E13 = **3250**.
5. Say: "Typing the same formula 12 times is boring. Next session the computer will copy it for us."

⟳

**E. Formatting (20 min)**

1. **Bold headings:** click the **1** at the left (selects row 1). Press **Ctrl+B**.
2. **Colour:** with row 1 still selected, click the small arrow next to the **paint bucket** (Background Color) on the toolbar, pick a light yellow.
3. **Borders:** select **A1:G13** (click A1, hold Shift, click G13). Click the arrow next to the **Borders** button → **All Borders** (the grid with all lines).
4. **Thousands separator:** select **E2:E13**. Right-click → **Format Cells...** → **Numbers** → Category **Number** → tick **Thousands separator** → **OK**. 2000 now shows `2,000` (or `2 000` / `2.000`, depending on the language setting). The **value** is still 2000.
5. **Centre:** select **C2:C13**, click **Align Center**.
6. **Wrap a long heading:** click **D1** (`Price per kg`). **Format Cells... > Alignment > Wrap text automatically** → OK.
7. **Rename the sheet:** double-click the tab **Sheet1** at the bottom (or right-click → **Rename Sheet...**) → type `Sales` → OK. Later sessions use the name **Sales**.

> "Formatting changes how it **looks**, not what it **is**. 2,000 with a comma is still the number 2000. Like putting the maize in a nice bag: it is the same maize."

⟳

**F. Save two ways (7 min)**

1. **Ctrl+S**. It saves as `market-sales.ods` (LibreOffice's own format; keeps everything).
2. **File > Save As...** → File type: **Excel 2007-365 (.xlsx)** → name `market-sales` → **Save** → a box asks: click **Use Excel 2007-365!**.
3. Say: "`.ods` is our home format. `.xlsx` is for sharing with someone who uses Excel. Keep working in the `.ods`." Close and reopen `market-sales.ods`.

**Excel differences:** insert column: right-click the E letter → **Insert**. Borders and fill colour are on the **Home** tab. Thousands separator: **Home > Number > ,** (Comma Style) or Format Cells > Number > **Use 1000 Separator**. Saves as `.xlsx` by default.
**Google Sheets differences:** right-click E → **Insert 1 column left**. **Format > Number > Number** shows `2,000.00`; use the **decrease decimal** button twice. **File > Download > Microsoft Excel (.xlsx)** or **OpenDocument (.ods)**.

## Paper fallback

1. Each group gets the sales book page with an empty **Total** column.
2. One learner is "the computer". The others write **formulas** in the Total boxes, not answers: `C2 × D2`.
3. "The computer" works out each formula with a phone calculator and writes the answer **under** it in another colour.
4. Trainer changes a number (cross out 50 kg, write 55). Ask: "What must change?" Only the boxes whose formula points at C2. "The computer" redoes them. Point: a real spreadsheet does this instantly.
5. Brackets on the board: `50 + 30 × 40` vs `(50 + 30) × 40`.

## Check for understanding

| # | Question / task | Answer |
|---|---|---|
| 1 | "What must every formula start with?" | `=` |
| 2 | "Which key means times? Which means divide?" | `*` (star) and `/` (slash) |
| 3 | "Why `=C2*D2` and not `=50*40`?" | With addresses, the answer changes when the kilos or price change. |
| 4 | "What is `=50+30*40`?" | 1250 (times first). With brackets `=(50+30)*40` → 3200. |
| 5 | Practical: "Click E9. Show me the formula and the answer." | Formula bar `=C9*D9`, cell 2700. |
| 6 | "I typed `C2*D2` and the cell shows `C2*D2`. Why?" | No `=` at the start. |
| 7 | "Does the thousands separator change the number?" | No, only how it looks. |

## Homework / practice

- Write 5 sums from your own market or farm (bags × price, money ÷ kilos, income − costs) as spreadsheet formulas on paper, with `*` and `/`.
- Practice exercises handout, **Set A**, questions 5-10.

## Trainer tips

- The most common mistakes: forgetting `=`, using `x` instead of `*`, typing a space or the letter O instead of zero.
- If a learner types `=c2*d2` in small letters, Calc changes it to `=C2*D2`. Addresses do not care about capitals.
- Some keyboards put `*` above `8` (Shift+8) and also on the number pad. Show both.
- If Enter moves down and learners want to stay, that is fine; tell them to click back on the cell to see the formula.
- Do not explain functions (SUM) yet. One idea per session: today is "a formula is a sum that looks at cells".
- `#DIV/0!` is introduced only lightly here. Session 6 covers all the error messages.
