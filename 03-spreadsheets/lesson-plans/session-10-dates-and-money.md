# Session 10: Dates and Money (Due Dates, Loans, Percentages)

**Time:** 90 minutes · **Internet:** not needed · **Handout:** [Formula cheat sheet](../handouts/formula-cheat-sheet.md) (section 1 Maths, section 6 Dates) · [Practice exercises](../handouts/practice-exercises-with-answers.md) (Set I) · Video 3.10

## Objectives

By the end, each learner can:

1. **(SS1, SS10)** Type dates the safe way: `2026-12-22` (year-month-day).
2. **(SS10)** Explain that a date is stored as a **number of days**, so we can add and subtract dates.
3. **(SS10)** Work out "how many days until" and "how many days late" with subtraction.
4. **(SS10)** Use `TODAY`, `DATEDIF`, `EDATE`, `EOMONTH` and `WEEKDAY`.
5. **(SS11)** Use `ROUND`, `ROUNDUP`, `ROUNDDOWN` and the **%** format.
6. **(SS11, SS10)** Build a simple **loan calculator**: interest, total, monthly payment, due date, days left.
7. **(SS11)** Use `QUOTIENT` and `MOD` (how many full sacks, how many kg left over).

## Materials

- Laptops with LibreOffice Calc (or Excel / Google Sheets).
- `coop-ledger.ods` (Members sheet) and `market-sales.ods` (Sales sheet).
- Handout: formula cheat sheet, sections 1 and 6.
- **Paper:** a wall calendar (or a printed month page for December 2026 and January 2027), a loan card from a savings group if anyone has one (blank or practice only).

## Timed plan

| Time | What happens |
|---|---|
| 0-10 min | Calendar talk: "How many days until...?" Type the first dates. |
| 10-30 min | Hands on A: dates are numbers; subtraction; the fixed "today" cell; WEEKDAY. |
| 30-45 min | Hands on B: DATEDIF, EDATE, EOMONTH: vaccination and repayment dates. |
| 45-55 min | Hands on C: rounding and percentages. |
| 55-75 min | Hands on D: the loan calculator. |
| 75-80 min | Hands on E: QUOTIENT and MOD: sacks in the store. |
| 80-90 min | Check, homework. |

## Trainer script

**Dates are counted days:**

> "On a calendar you can count: from 22 December to 12 January, how many days? You count the boxes: 21. The computer does the same, but it already knows the number of every day. It started counting long ago, and today, 22 December 2026, is day number 46378. So to find 'how many days between', it just takes one number from the other."

> "Always type dates as **year-month-day** with dashes: `2026-12-22`. Then the computer never confuses 3 April with 4 March. And these dates sort correctly, even as text: the year first, like the biggest sack first."

**A fixed "today" for practice:**

> "`TODAY()` gives today's date, and it changes every day. That is good for real work, but in class we want everyone to get the same answers. So we write our 'today' in one cell: `2026-12-22`. All formulas use that cell. In real work you replace it with `=TODAY()`."

**Rounding:**

> "Money in the market has no small pieces below one unit (in most places). `ROUND` goes to the nearest. `ROUNDUP` always goes up: use it when you must not collect too little, for example a monthly payment. `ROUNDDOWN` always goes down."

**Percent:**

> "Percent means 'out of 100'. 2% means 2 out of every 100. On 5000, 2% is 100. In the spreadsheet you can type `2%` straight into a cell."

**Flat interest (be honest):**

> "Today we use **flat interest**: the same interest every month, on the amount borrowed. This is a simple model for learning. Real banks, SACCOs and mobile loans may calculate differently and add fees. **Always read the real loan terms** before you borrow."

**Division (link to Topic 0 Basic Maths):**

> "Remember from Basic Maths: you cannot divide by zero. The spreadsheet shows `#DIV/0!` when you try. And the **remainder** (modulo): 345 kg in 50 kg sacks is 6 full sacks and 45 kg left over. The spreadsheet has `QUOTIENT` for the 6 and `MOD` for the 45."

## Hands-on activity (step by step)

Driver changes at each ⟳.

**A. Dates are numbers (20 min)**

1. Open `coop-ledger.ods`. Add a new tab `Dates` after Contributions (right-click a tab → **Insert Sheet...**). Today's work stays in this file, so the Members formulas below can reach `Dates!$B$1`.
2. In **A1** type `Today`. In **B1** type `2026-12-22` → Enter. The date sits on the **right**: it is a number.
3. Click **B1**, then **Format > Cells... > Numbers**, Category **Number**, **OK**. It shows **46378**. Press **Ctrl+Z** to undo (back to a date).
   - Excel: **Home > Number format** box → **Number**. Google Sheets: **Format > Number > Number**.
4. In **A2** type `Real today`, in **B2** `=TODAY()`. It shows the real date. (We will use B1 in exercises.)
5. **Days until:** in **A3** type `Vaccination`, in **B3** `2027-01-12`. In **A4** type `Days to wait`, in **B4** `=B3-B1` → **21**.
6. **If you see a date instead of 21** (like `1900-01-21` or `21/01/1900`): the cell copied a date format. Fix: Format > Cells > Numbers > **Number**. This happens a lot. It is not a wrong answer, just the wrong format.
7. **Add days:** goats vaccinated today, next dose after 21 days: in **B5** `=B1+21` → **2027-01-12**.
8. **Day of the week:** `=WEEKDAY(B1)` → **3**. Default counting: 1 = Sunday, 2 = Monday, 3 = Tuesday. So 22 Dec 2026 is a **Tuesday**.
   - `=WEEKDAY(B1,2)` → **2**: now 1 = Monday, so Tuesday = 2.
   - `=TEXT(B1,"dddd")` → **Tuesday** (written out).
   - Market day check: `=IF(WEEKDAY(B5,2)=6,"Market day","Not market day")` (if your market is on Saturday; 6 = Saturday when Monday = 1).

⟳

**B. Months and years (15 min)**

1. On the **Members** sheet (A member_no, B full_name, C village, D phone, E joined), click **F1**, type `Months in co-op`.
2. In **F2**: `=DATEDIF(E2,Dates!$B$1,"m")` → **35** (Amina joined 2024-01-15). Fill down.
3. Try `"y"` for whole years and `"d"` for days. For Peter Phiri (M004, joined 2024-03-10): years **2**, months **33**, days **1017**.
   - `DATEDIF` works in Calc, Excel and Google Sheets, but Excel does not show it in its function list. Type it fully.
   - The first date must be the **earlier** one, or you get an error.
4. **EDATE: same day, some months later.** Loan starts 2026-10-01, 6 months: `=EDATE(DATE(2026,10,1),6)` → **2027-04-01**.
   - Month ends are handled: `=EDATE(DATE(2026,8,31),6)` → **2027-02-28** (February has no 31st).
   - If you see a number like 46478 instead of a date, format the cell as a date (Format > Cells > Date).
5. **EOMONTH: last day of the month.** Contributions are due by the end of the month: `=EOMONTH(Dates!B1,0)` → **2026-12-31**. Next month's end: `=EOMONTH(Dates!B1,1)` → **2027-01-31**.
6. Days left to pay this month: `=EOMONTH(Dates!B1,0)-Dates!B1` → **9**.

⟳

**C. Rounding and percentages (10 min)**

On the **Dates** sheet (or a new `Money` sheet):

| Formula | Result |
|---|---|
| `=ROUND(1234.567,2)` | 1234.57 |
| `=ROUND(1234.567,0)` | 1235 |
| `=ROUND(1234.567,-2)` | 1200 (to the nearest hundred) |
| `=ROUNDUP(5600/6,0)` | 934 |
| `=ROUNDDOWN(5600/6,0)` | 933 |

**Percentages from the market sales** (Sales sheet total 21500; Maize 9450, Beans 8800, Tomatoes 3250 from Session 7):

1. Type `Maize`, `Beans`, `Tomatoes` in A10:A12 and `9450`, `8800`, `3250` in B10:B12. (Or use the SUMIF formulas from Session 7.)
2. In **C10**: `=B10/SUM($B$10:$B$12)` → 0.4395... Fill down.
3. Select C10:C12 → click the **%** button on the toolbar (Calc: **Format as Percent**; Excel: **Home > %**; Sheets: **%** on the toolbar).
4. Show 1 decimal place (Calc toolbar **Add Decimal Place** **.0**). Results: **44.0%**, **40.9%**, **15.1%**. Together 100%.
5. Price rise: maize went from 40 to 45. `=(45-40)/40` → **12.5%**.

⟳

**D. The loan calculator (20 min)**

In `coop-ledger.ods`, add a tab `Loans` (after Dates):

| | A | B | C | D | E | F | G | H | I | J | K |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | member_no | Amount | Start | Months | Rate per month | Interest | Total | Monthly | Due date | Days left | Status |
| 2 | M004 | 5000 | 2026-10-01 | 6 | 2% | | | | | | |
| 3 | M002 | 3000 | 2026-08-31 | 6 | 2% | | | | | | |
| 4 | M007 | 2000 | 2026-06-15 | 6 | 2% | | | | | | |

Formulas in row 2, then fill down to row 4:

1. **F2** Interest: `=B2*E2*D2` → **600**
2. **G2** Total: `=B2+F2` → **5600**
3. **H2** Monthly: `=ROUNDUP(G2/D2,0)` → **934** (933.33 rounded **up** so the loan is fully paid)
4. **I2** Due date: `=EDATE(C2,D2)` → **2027-04-01** (format as date if needed)
5. **J2** Days left: `=I2-Dates!$B$1` → **100** (format as Number if a date shows)
6. **K2** Status: `=IF(J2<0,"LATE","OK")`

Results:

| member_no | Interest | Total | Monthly | Due date | Days left | Status |
|---|---|---|---|---|---|---|
| M004 | 600 | 5600 | 934 | 2027-04-01 | 100 | OK |
| M002 | 360 | 3360 | 560 | 2027-02-28 | 68 | OK |
| M007 | 240 | 2240 | 374 | 2026-12-15 | -7 | LATE |

Ask: "What does −7 mean?" (The loan was due 7 days ago.)

Extra: add the name with a lookup from Session 8: `=VLOOKUP(A2,Members!$A$2:$E$9,2,FALSE)`.

⟳

**E. QUOTIENT and MOD: the grain store (5 min)**

1. We harvested 345 kg of maize (the total kg in the Sales sheet). Sacks hold 50 kg.
2. `=QUOTIENT(345,50)` → **6** full sacks.
3. `=MOD(345,50)` → **45** kg left over.
4. Eggs: `=QUOTIENT(100,30)` → **3** full trays, `=MOD(100,30)` → **10** eggs left.
5. Division by zero: `=345/0` → **#DIV/0!**. Safe version: `=IFERROR(345/0,0)` → 0. Ask: "Is 0 really the right answer? Or is it better to show a message?" (Often a message like "no sacks size" is more honest.)

## Paper fallback

- **Calendar counting:** with a wall calendar, learners count from 22 Dec 2026 to 12 Jan 2027 (21 days) and to 31 Dec (9 days). Then write the "computer way": day 46378 + 21 = 46399.
- **Loan card:** each group fills a paper table for the three loans above with a pen and the formula steps written in words: interest = amount × rate × months; total = amount + interest; monthly = total ÷ months, rounded **up**; due date = start date + months on the calendar.
- **Sacks:** 345 beans (or small stones) into cups of 50: 6 full cups, 45 left.
- **Percent:** 100 bottle tops; 2 out of 100 = 2%. Then on 5000: 50 groups of 100, 2 each = 100.

## Check for understanding

| # | Question / task | Answer |
|---|---|---|
| 1 | "How do we type 22 December 2026?" | `2026-12-22` |
| 2 | "Why can we subtract one date from another?" | Dates are stored as numbers of days. |
| 3 | `=DATE(2027,1,12)-DATE(2026,12,22)` gives? | **21** days |
| 4 | "The answer shows as a date, not a number. What do you do?" | Format the cell as Number. |
| 5 | `=EDATE(DATE(2026,8,31),6)` gives? | **2027-02-28** |
| 6 | `=WEEKDAY(DATE(2026,12,22))` gives? Which day is it? | **3**, Tuesday (1 = Sunday). |
| 7 | "Loan 5000, 2% per month flat, 6 months: interest? total? monthly?" | 600; 5600; 934 (ROUNDUP of 933.33). |
| 8 | "Why ROUNDUP for the monthly payment, not ROUND?" | So the payments add up to at least the total. |
| 9 | `=MOD(345,50)` gives? What does it mean? | **45**: kg left after filling 6 sacks of 50. |
| 10 | "Days left is −7. What does it mean?" | The payment is 7 days late. |

## Homework / practice

- Write 3 important dates for your farm or family (planting, vaccination, school fees). For each, count the days from 22 Dec 2026 on a calendar, then check on the computer with subtraction.
- Change the loan calculator: rate 3%, 4 months, amount 4000. What is the monthly payment? (Interest 480, total 4480, monthly **1120**.)
- Practice exercises handout, **Set I**.

## Trainer tips

- **Date typing problems:** if a date stays on the **left** of the cell, the computer took it as text. Retype as `2026-12-22`. Typing `22/12/2026` may work or fail depending on the computer's region settings; year-month-day always works.
- The date result showing as a date (when you expect a number of days) is the most common surprise. Practise the fix twice.
- `TODAY()` changes every day, so answers in old files change. For homework and tests, always use the fixed "today" cell (B1).
- `DATEDIF` with `"m"` counts **complete** months: 2024-01-15 to 2026-12-22 is 35, not 36.
- Do not give financial advice. Say clearly: "This is a calculator for learning. Real loans have their own terms."
- **Separators:** some Calc language settings need `;`: `=ROUNDUP(G2/D2;0)`. Change in **Tools > Options > LibreOffice Calc > Formula > Separators**.
- Link to Topic 0 Basic Maths: division by zero (`#DIV/0!`) and remainders (`MOD`) were taught there. Ask learners to explain them back to you.
- **Other-sheet addresses in Calc:** this course writes them the Excel and Google Sheets way, `Prices!$A$2:$B$6`. LibreOffice Calc understands that only when **Tools > Options > LibreOffice Calc > Formula > Formula syntax** is set to **Excel A1** (done on every class laptop at setup, see the overview). With Calc's own setting ("Calc A1") the same address is written `$Prices.$A$2:$B$6`, and typing `Prices!` gives `#NAME?`. Either way, the safest habit is to **click** the other sheet while typing the formula and let Calc write the address.
