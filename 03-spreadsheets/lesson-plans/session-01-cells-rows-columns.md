# Session 1: From the Sales Book to the Grid (Cells, Rows, Columns)

**Time:** 90 minutes · **Internet:** not needed · **Handout:** [Spreadsheet basics step by step](../handouts/spreadsheet-basics-step-by-step.md) (sections 1-3) · [Practice exercises](../handouts/practice-exercises-with-answers.md) (Set A) · Videos 3.1 and 3.2

## Objectives

By the end, each learner can:

1. **(SS1)** Open LibreOffice Calc and name its parts: **row**, **column**, **cell**, **cell address** (like `B3`).
2. **(SS1)** Click a cell by its address, and say the address of any cell they point at.
3. **(SS1)** Type text and numbers into cells and see the difference (text sits **left**, numbers sit **right**).
4. **(SS1)** Keep the first `0` of a phone number (type `'` first, or format the cells as **Text**).
5. **(SS1, SS16)** Make a column wider, and save the file as `market-sales.ods` in a folder they can find again.

## Materials

- Laptops with **LibreOffice Calc** (free; install before class). Excel or Google Sheets also work; differences are given below.
- One real or made-up **market sales exercise book** page (see "The sales book page" below), copied big on the board or on flip-chart paper.
- **Paper grid** for the fallback: flip-chart paper with a 6 × 8 grid drawn on it, letters A-F across the top, numbers 1-8 down the side. One A4 grid per group too.
- Small sticky notes or paper squares, a marker.
- Handout: spreadsheet basics, sections 1-3.

**The sales book page** (write it on the board as a book page, with lines):

```
Date        Crop       Kg   Price per kg   Buyer            Paid
2026-01-05  Maize      50   40             Hillside School  Yes
2026-01-12  Beans      20   120            Rose's Shop      Yes
2026-01-19  Maize      30   40             Town Trader      No
2026-01-26  Tomatoes   15   60             Rose's Shop      Yes
```

These are practice numbers for this course, not real market prices.

## Timed plan

| Time | What happens |
|---|---|
| 0-8 min | The sales book: what columns does it have? Rows? |
| 8-25 min | Hands on: open Calc, find cells by address, the Name Box game. |
| 25-45 min | Hands on: type the sales book into Calc. Text left, numbers right. |
| 45-60 min | The lost 0: phone numbers and member numbers. Fix with `'` and with Format Cells. |
| 60-75 min | Wider columns, save as `market-sales.ods`, close, open again. |
| 75-90 min | Paper grid game, check for understanding, homework. |

## Trainer script

**The sales book (before touching the laptop):**

> "Look at this page from a market sales book. Going **down**, each line is one sale. Going **across**, each line has the same kinds of things: the date, the crop, the kilos, the price, the buyer, and if they paid."

> "A spreadsheet is this book, but on the computer. The lines going across are **rows**. The lines going down are **columns**, like the pillars holding up a roof. Where a row and a column meet there is a small box. That box is a **cell**. One cell holds one thing."

**Addresses:**

> "Every cell has an address, like every house in a village has a plot number. The column is a **letter**, the row is a **number**. Column B, row 3: we write `B3`. Letter first, then number. Always."

> "In the grain store, sacks are in rows and stacks. If I say 'stack B, row 3' you walk straight to the sack. The computer is the same: `B3` is one exact place."

**Text and numbers (from Computer Basics):**

> "Remember: a price is a **number**. We add prices. A phone number is **text**: a name made of digits. Calc shows you which one it thinks it is: **text goes to the left** of the cell, **numbers go to the right**. Look at the side the computer pushes it to."

**The lost 0:**

> "Type a phone number and the computer says 'numbers do not start with 0' and throws the 0 away. The number is now wrong. We must tell Calc: this is text. Put a small mark `'` first, or set the whole column to Text before typing."

## Hands-on activity (step by step)

Groups of 3-4 per laptop. Change the person at the keyboard at each ⟳.

**A. Open Calc and look (8 min)**

1. Press the **Super/Windows** key, type `calc`, click **LibreOffice Calc** (not "Calculator").
2. Point to: the **column letters** (A, B, C… across the top), the **row numbers** (1, 2, 3… down the left), the **cells**.
3. Click any cell. It gets a dark border: this is the **active cell**.
4. Look at the **Name Box** (top left, above column A). It shows the address of the active cell, for example `C5`.
5. Move with the **arrow keys**. Watch the Name Box change.

⟳

**B. The Name Box game (7 min)**

1. Trainer calls an address: "**D4!**" The learner at the keyboard clicks D4. The group checks the Name Box.
2. Call 5 addresses: `A1`, `D4`, `B10`, `F2`, `C7`.
3. Now the other way: trainer points on the projector (or group member points on screen) and the learner **says** the address.
4. Shortcut: click inside the Name Box, type `H20`, press **Enter**. Calc jumps to H20. Press **Ctrl+Home** to go back to `A1`.

⟳

**C. Type the sales book (20 min)**

1. Click **A1**. Type `Date`. Press **Tab** (moves right). Type `Crop`, **Tab**, `Kg`, **Tab**, `Price per kg`, **Tab**, `Buyer`, **Tab**, `Paid`, then **Enter**. (After Tab… Tab… Enter, Calc goes back to column A of the next row.)
2. Row 2: `2026-01-05` Tab `Maize` Tab `50` Tab `40` Tab `Hillside School` Tab `Yes` Enter.
3. Rows 3, 4 and 5: the other three lines of the sales book.
4. Look at the sides:
   - `Maize`, `Hillside School`, `Yes` sit on the **left** → text.
   - `50`, `40` sit on the **right** → numbers.
   - `2026-01-05` also goes **right**: Calc understood it as a **date**, and a date is a number inside (a count of days). We use more of this in Session 10.
5. Type the date always as **year-month-day** with dashes: `2026-01-05`. This works in every country setting and sorts correctly.

If a date stays on the left, Calc did not understand it (for example `5/1/26` in some language settings). Retype it as `2026-01-05`.

⟳

**D. The lost 0 (15 min)**

1. Click **H1**, type `Phone`. Click **H2**, type `0700000101`, Enter. It shows `700000101`. The 0 is gone. It sits on the right: Calc made it a number.
2. Click **H2** again, type `'0700000101` (apostrophe first), Enter. Now it shows `0700000101` on the **left**. The `'` is not shown; it only tells Calc "text".
3. Better for a whole column: click the letter **I** at the top (the whole column is selected). Right-click → **Format Cells...** → tab **Numbers** → Category: **Text** → **OK**. Now type `0700000102` in **I2**. The 0 stays, without `'`.
4. Same problem with member numbers typed as `001`: try typing `001` in **J2** (becomes `1`), then `'001` in **J3** (stays `001`).
5. Clear the test cells: select H1:J3 (drag), press **Delete**.

> "Rule for life: phone numbers, ID numbers, member numbers, account numbers: **text**. Prices, kilos, counts, money: **numbers**."

⟳

**E. Make it readable and save (15 min)**

1. Column E is too narrow for `Hillside School`. Put the mouse on the line **between** the letters **E** and **F** at the top. The pointer becomes ↔. **Double-click**: the column fits the longest word. (Or drag it wider.)
2. Do the same for every column that is cut off.
3. Make a folder first: **File > Save As...** In the window, go to **Documents**, click the **Create Folder** button (a folder with a +), name it `spreadsheets`, open it.
4. File name: `market-sales`. File type: keep **ODF Spreadsheet (.ods)**. Click **Save**.
5. Close Calc (**Ctrl+Q**). Open it again from **Documents > spreadsheets > market-sales.ods**. Your data is there.

**Excel differences:** the Name Box is in the same place. Format: right-click → **Format Cells... > Number > Text**. Save: **File > Save As > Browse**, type **Excel Workbook (.xlsx)**.
**Google Sheets differences:** Name Box is at the top left too. Format: **Format > Number > Plain text**. It saves by itself (online); **File > Download** to get a copy.

## Paper fallback (no laptop or no power)

**The paper grid (also used as warm-up in every group):**

1. Tape the flip-chart grid to the wall. Letters A-F across, numbers 1-8 down.
2. Learners copy the sales book onto the grid: one item per box. Headings in row 1.
3. Address game: "What is in `B3`?" (`Beans`) "Where is `Rose's Shop`?" (`E3` and `E5`).
4. Text left, number right: learners write text at the **left** edge of the box and numbers at the **right** edge, like Calc does.
5. The lost 0: write `0700000101` in a box. Trainer plays "the computer" and rubs out the 0 with a cloth. "Can you call this number now?"

## Check for understanding

| # | Question / task | Answer |
|---|---|---|
| 1 | "What is a cell?" | The box where a row and a column meet. It holds one thing. |
| 2 | "In `D7`, which is the column and which is the row?" | D is the column, 7 is the row. |
| 3 | Practical: "Click cell `C4`. What is in it?" | `30` (the Maize sale of 19 January). |
| 4 | "You typed a number and it went to the left side. What does that tell you?" | Calc treats it as text (maybe a space or a letter got in, or it was typed with `'`). |
| 5 | Practical: "Type the phone number 0700 000 105 so the 0 stays." | `'0700000105`, or format the cell as Text first. |
| 6 | "How should we type 5 January 2026?" | `2026-01-05` |

## Homework / practice

- Copy one page of a real sales book (your own, a neighbour's, the school canteen's) into a paper grid with letters and numbers. Write the address of the biggest sale.
- Practice exercises handout, **Set A**, questions 1-4.

## Trainer tips

- Many learners know a phone screen but not a mouse. Pair a confident mouse user with a new one, and rotate.
- Say the address **letter first** every time. "B3, not 3B." Learners from maths classes sometimes say the row first.
- If Calc opens with a "Tip of the day" or "What's new" window, close it.
- Calc in some language settings shows dates differently (for example `05/01/2026`). That is only how it is **shown**. Typing `2026-01-05` still works.
- If a learner's number sits left, ask them to click it and look at the formula bar: often there is an apostrophe, or a space or letter inside the number. Retype it.
- Keep the learners' `market-sales.ods` files: sessions 2-13 build on them. Also keep a trainer copy on a USB stick for groups who lose theirs.
