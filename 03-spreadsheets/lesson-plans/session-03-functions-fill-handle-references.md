# Session 3: Let the Computer Do the Work (Functions, Fill Handle, $ References)

**Time:** 90 minutes · **Internet:** not needed · **Handout:** [Formula cheat sheet](../handouts/formula-cheat-sheet.md) (section 1 Maths) · [Spreadsheet basics step by step](../handouts/spreadsheet-basics-step-by-step.md) (section 7) · [Practice exercises](../handouts/practice-exercises-with-answers.md) (Set B) · Videos 3.4 and 3.5

## Objectives

By the end, each learner can:

1. **(SS5)** Copy a formula down a column with the **fill handle**, and explain why `=C2*D2` becomes `=C3*D3` (a **relative** reference).
2. **(SS4)** Use the functions `SUM`, `AVERAGE`, `MIN`, `MAX`, `COUNT` and `COUNTA` on a range like `E2:E13`.
3. **(SS4)** Explain a **range**: `E2:E13` means "from E2 down to E13".
4. **(SS5)** Lock a cell with `$` (`$B$1`, an **absolute** reference) so it does not move when copied.
5. **(SS5)** Read a **mixed** reference (`$A12`, `B$11`): only the part with `$` is locked.
6. **(SS11)** Round a long answer with `ROUND`.

## Materials

- Laptops with LibreOffice Calc; each group's `market-sales.ods` (Sales sheet with 12 rows, Total in column E). Trainer copy on USB.
- Paper: a sheet with the 12 totals, a "price board" card showing `45`, kilo cards `10` to `60`, a pin or a stone (to "pin" the price board).
- Handouts: formula cheat sheet section 1; spreadsheet basics section 7.

## Timed plan

| Time | What happens |
|---|---|
| 0-5 min | Recap: "What does `=C2*D2` mean?" |
| 5-20 min | Hands on: the fill handle. Delete 11 formulas and refill them in 2 seconds. |
| 20-45 min | Functions: SUM, AVERAGE, MIN, MAX, COUNT, COUNTA, ROUND. The summary box. |
| 45-70 min | The `$` sign: the pinned price board. Practice sheet. Mistake on purpose. |
| 70-80 min | Mixed references: the price × kilos table. |
| 80-90 min | Check, homework. |

## Trainer script

**The fill handle and relative references:**

> "In Session 2 we typed the same kind of formula 12 times. Today the computer copies it. When you copy `=C2*D2` one row down, the computer thinks: 'the same thing, one row lower', and writes `=C3*D3`. It is like telling each worker in the field: 'take the sack **next to you**', not 'take sack number 2'. Every worker takes their own sack. We call this **relative**: the address moves with the row."

**Functions:**

> "A **function** is a ready-made formula with a name. `SUM` means 'add all of these'. Instead of `=E2+E3+E4+…+E13`, we write `=SUM(E2:E13)`. The colon `:` means 'from … to'. `E2:E13` is the whole Total column, like saying 'sacks 2 to 13'."

> "The name goes first, then brackets, and inside the brackets what to work on: `=SUM(E2:E13)`. Like an order at the shop: 'COUNT these sacks'."

**COUNT vs COUNTA:**

> "`COUNT` counts only **numbers**. `COUNTA` counts anything that is **not empty**: words and numbers. Crop names are words, so `COUNT` of the Crop column is 0, `COUNTA` is 12."

**The `$` sign (pinned price board):**

> "At the market, the price board hangs in one place. Every customer looks at the **same** board. If we copy a formula that points at the price, we do not want the address to move down with each row. So we pin it with `$`. `$B$1` means: column B, row 1, **always**, wherever you copy me."

> "The dollar sign here has nothing to do with money. It is only a pin."

## Hands-on activity (step by step)

⟳ = change the person at the keyboard.

**A. The fill handle (15 min)**

1. Open `market-sales.ods`, sheet **Sales**.
2. Select **E3:E13** (click E3, hold **Shift**, click E13). Press **Delete**. Only E2 keeps its formula.
3. Click **E2**. Look at the bottom right corner of the dark border: a **small square**. That is the **fill handle**.
4. Put the mouse exactly on it. The pointer becomes a thin **+**.
5. Hold the left button and drag down to **E13**. Let go. All 12 totals are back.
6. Click **E13**. The formula bar shows `=C13*D13`. The computer changed the row numbers for us.
7. Faster way: delete E3:E13 again, click E2, **double-click** the fill handle. It fills down as far as the data next to it goes.

The fill handle also continues patterns: type `10` in **J1** and `20` in **J2**, select both, drag the handle down to J6 → `30, 40, 50`. Type `Jan` in **K1** and drag down → `Feb, Mar…` Then delete J1:K6.

⟳

**B. The summary box (25 min).** Below the data, leave rows 14 and 15 empty (so the table stays separate). Type labels in column **A** and formulas in column **B**:

| Cell | Type | Answer |
|---|---|---|
| A16 / B16 | `Total money` / `=SUM(E2:E13)` | **21500** |
| A17 / B17 | `Average sale` / `=AVERAGE(E2:E13)` | **1791.66666…** |
| A18 / B18 | `Smallest sale` / `=MIN(E2:E13)` | **900** |
| A19 / B19 | `Biggest sale` / `=MAX(E2:E13)` | **3250** |
| A20 / B20 | `Number of sales` / `=COUNT(E2:E13)` | **12** |
| A21 / B21 | `Total kg` / `=SUM(C2:C13)` | **345** |
| A22 / B22 | `Money per kg` / `=B16/B21` | **62.3188…** |

1. Type each one. After `=SUM(` you can **drag** over E2:E13 with the mouse instead of typing the range, then type `)` and Enter.
2. Long decimals: change B17 to `=ROUND(AVERAGE(E2:E13),0)` → **1792**. Change B22 to `=ROUND(B16/B21,2)` → **62.32**. `ROUND(number, places)`: 0 places = whole number, 2 places = like money with cents.
3. Words vs numbers: in **D20** type `=COUNT(B2:B13)` → **0**. In **D21** type `=COUNTA(B2:B13)` → **12**. Ask: "Why?" (COUNT counts only numbers.) Then delete D20:D21.
4. **Quick Sum button:** click **B24**, then click the **Σ** (Sum) button on the formula bar → **Sum**, select E2:E13, press **Enter**. Same 21500. Delete B24.
5. Change a sale: in **C13** change `25` to `35`. Watch E13 (now 4550), B16 (now 22800) and B19 (now 4550) change by themselves. Put C13 back to `25`.
6. **Ctrl+S**.

> "Twelve sales, or twelve thousand: the formula is the same length. That is the power."

⟳

**C. The `$` pin (25 min).** Make a new sheet: right-click the **Sales** tab at the bottom → **Insert Sheet...** → **After current sheet**, Name: `Practice` → **OK**.

1. Type: **A1** `Price per kg`, **B1** `45`. **A3** `Kg`, **B3** `Money`. In **A4:A9** type `10, 20, 30, 40, 50, 60` (one per cell).
2. **The mistake first (on purpose).** In **C4** type `=A4*B1` → **450**. Correct. Now drag C4's fill handle down to **C9**.
3. Look: C5 shows **0**, C6 shows **#VALUE!**, C7, C8 and C9 show **0**. Wrong! Click **C5**: the formula is `=A5*B2`. The price address moved down too, to an empty cell. C6 points to `B3`, which is the word `Money`, so the sum is impossible.
4. Delete C4:C9.
5. **The right way.** In **B4** type `=A4*$B$1` → **450**. Fill down to **B9**: 900, 1350, 1800, 2250, **2700**. Click **B9**: `=A9*$B$1`. The kilos moved; the price stayed pinned.
6. Change **B1** to `50`. All six answers change (B9 becomes 3000). Change it back to `45`.
7. Shortcut: while typing a formula, put the cursor on `B1` and press **Shift+F4** (Calc) or **F4** (Excel). It cycles through `$B$1`, `B$1`, `$B1`, `B1`.

⟳

**D. Mixed references: the price × kilos table (10 min)** (stronger groups; others watch on the projector)

1. On **Practice**, type prices across: **B11** `40`, **C11** `45`, **D11** `50`. Type kilos down: **A12:A16** `10, 20, 30, 40, 50`.
2. In **B12** type `=$A12*B$11` → **400**.
3. Drag the fill handle **right** to D12, then with B12:D12 still selected drag **down** to row 16.
4. Check: **D16** = **2500** (50 kg × 50), **C14** = **1350** (30 kg × 45).
5. Explain: `$A12`: "always column A (the kilos), but the row may move". `B$11`: "always row 11 (the prices), but the column may move". **Only the part after `$` is pinned.**
6. Session 12 uses this idea (`$G2`) to colour a whole row.

**Excel differences:** the fill handle and `$` work the same. The AutoSum button is on the **Home** tab (Σ). F4 cycles `$`. **Google Sheets:** fill handle is a small blue square; F4 also cycles `$` (on some laptops **Fn+F4**). Insert a sheet with the **+** at the bottom left.

## Paper fallback

1. **Relative (workers and sacks):** line up 4 learners. Each holds a kilo card (10, 20, 30, 40). Say: "Multiply **your** card by the price." They each look at their own card: relative.
2. **Absolute (the price board):** one learner holds the price board `45` at the front, pinned with a stone on the table. Each worker multiplies their own card by the **board**. Answers: 450, 900, 1350, 1800.
3. **The mistake:** now "copy down" without the pin: each worker looks at the person **one place below** the price board (nobody there → 0). Laugh, then pin the board again.
4. **SUM by hand vs SUM by name:** give the 12 totals on paper. One group adds them with a phone calculator (time it). The other writes `SUM(E2:E13)` and the trainer, as "the computer", says 21500 instantly.

## Check for understanding

| # | Question / task | Answer |
|---|---|---|
| 1 | "You copy `=C2*D2` from E2 to E5. What does E5 say?" | `=C5*D5` |
| 2 | "What does `E2:E13` mean?" | All cells from E2 to E13 (12 cells). |
| 3 | "Total money of all sales? Biggest sale?" | `=SUM(E2:E13)` 21500; `=MAX(E2:E13)` 3250 |
| 4 | "`COUNT(B2:B13)` gives 0. Why?" | Column B has words; COUNT counts only numbers. Use COUNTA (12). |
| 5 | "What does `$B$1` mean?" | Always cell B1, even when copied. |
| 6 | "In `=$A12*B$11`, what is pinned?" | Column A for the first part; row 11 for the second part. |
| 7 | Practical: "On Practice, make the money for 60 kg using the price in B1, so it still works when copied." | `=A9*$B$1` → 2700 |
| 8 | "`=ROUND(62.3188,2)`?" | 62.32 |

## Homework / practice

- Write on paper the 5 functions SUM, AVERAGE, MIN, MAX, COUNT with one farm example each ("MAX of my milk litres this week").
- Practice exercises handout, **Set B**.

## Trainer tips

- The fill handle is hard to grab with a touchpad. Let learners use **Ctrl+C** on E2, select E3:E13, **Ctrl+V**: same result.
- If dragging gives `2000, 2001, 2002…` instead of copying a formula, the learner dragged a **number**, not a formula. Undo (**Ctrl+Z**).
- `AVERAGE` ignores empty cells but counts zeros. Keep that for Session 6 if someone asks.
- Learners often put `$` everywhere "to be safe". Then the formula does not move when it should. Show both mistakes.
- Keep the summary box **below** the table with empty rows between. A table that touches other numbers confuses sort, filter and pivot tables later.
- Calc may show `;` instead of `,` in `ROUND(B16/B21;2)`. That depends on the language setting; see the overview, "Class laptop setup".
