# Session 6: The Spreadsheet Decides (IF, IFS, AND, OR, NOT, IFERROR, Error Messages)

**Time:** 90 minutes · **Internet:** not needed · **Handout:** [Formula cheat sheet](../handouts/formula-cheat-sheet.md) (section 2 Logic, section 8 Errors) · [Practice exercises](../handouts/practice-exercises-with-answers.md) (Set E) · Videos 3.6 and 3.14

## Objectives

By the end, each learner can:

1. **(SS6)** Write `=IF(test, "if yes", "if no")` to label each sale, like the `if/else` they wrote in Python.
2. **(SS6)** Use comparison signs: `=`, `<>`, `>`, `<`, `>=`, `<=`.
3. **(SS6)** Make three groups with a **nested IF**, and the same with `IFS`.
4. **(SS6)** Join two tests with `AND` (both must be true) and `OR` (one is enough); flip a test with `NOT`.
5. **(SS15)** Read the error messages `#DIV/0!`, `#N/A`, `#VALUE!`, `#REF!`, `#NAME?` and `###`, and fix each one.
6. **(SS6, SS15)** Use `IFERROR` to show a friendly message instead of an error.

## Materials

- Laptops with LibreOffice Calc; `market-sales.ods`. Trainer copy on USB.
- Two cards: **YES** (green) and **NO** (red). A "gate" drawn on the board: a path that splits in two.
- The 12 paper sale strips from Session 4.
- Handout: formula cheat sheet, sections 2 and 8.

## Timed plan

| Time | What happens |
|---|---|
| 0-8 min | Unplugged: "the gate". Learners walk the path: total 2000 or more → Big sale. |
| 8-25 min | Hands on: the first IF. Comparison signs. |
| 25-45 min | Three groups: nested IF, then IFS. |
| 45-60 min | AND, OR, NOT: "maize AND paid", "unpaid OR small". |
| 60-80 min | Error hunt: make each error on purpose, then fix it. IFERROR. |
| 80-90 min | Check, homework. |

## Trainer script

**IF (from Python):**

> "In Python you wrote: `if goats > 10: print('big herd') else: print('small herd')`. The spreadsheet has the same idea in one line: `=IF(E2>=2000, "Big sale", "Small sale")`. Three parts, separated by commas: the **question**, what to show **if yes**, what to show **if no**."

> "It is like the gate at the farm: every animal comes to the gate. If it is a goat, it goes left. If not, it goes right. Every row of the table comes to the gate."

**Quotes:**

> "Words in a formula go inside double quotes: `"Big sale"`. Numbers do not: `2000`. Without quotes, the computer thinks a word is the **name** of something, cannot find it, and shows `#NAME?`."

**Nested IF:**

> "Two gates in a row. First gate: 2500 or more? Large. If not, go to the second gate: 1500 or more? Medium. If not, Small. An IF inside an IF."

**AND / OR:**

> "AND is strict, like a school that needs the fee **and** the uniform: both. OR is kind, like a bus that takes you if you have a ticket **or** a pass: one is enough."

**Errors:**

> "An error message is not the computer being angry. It is the computer telling you what is wrong, in a short code. Learn the codes, like you learned the warning lights on a motorbike."

## Hands-on activity (step by step)

⟳ = change the person at the keyboard.

**Prepare (3 min):** open `market-sales.ods`. Right-click the **Sales** tab → **Move or Copy Sheet...** → choose **Copy** → New name: `Logic` → **OK** (copying a tab, as in Session 5). We work on the **Logic** tab today, so the Sales sheet stays clean for later sessions.

**A. The first IF (15 min)**

1. On **Logic**, click **H1**, type `Size`.
2. In **H2** type: `=IF(E2>=2000,"Big sale","Small sale")` → **Big sale** (E2 is exactly 2000, and `>=` means "2000 or more").
3. Fill down to **H13**. H4 (1200) says **Small sale**.
4. In **M1** type `=COUNTIF(H2:H13,"Big sale")` → **4**. (COUNTIF comes properly in Session 7.)
5. Try the comparison signs. Change H2 each time, read the answer, then put it back:

| Formula in H2 | Answer | Sign means |
|---|---|---|
| `=IF(E2>2000,"Big sale","Small sale")` | Small sale | more than (2000 is not more than 2000) |
| `=IF(G2="Yes","Paid","OWES")` | Paid | equal to |
| `=IF(G2<>"Yes","OWES","Paid")` | Paid | not equal to |
| `=IF(C2<20,"Small load","Normal load")` | Normal load | less than |

6. Text in an IF can also be empty: `=IF(G2="No","OWES","")` shows nothing for paid rows. Useful for a clean list.

⟳

**B. Three groups (20 min)**

1. Click **I1**, type `Grade`.
2. In **I2** type: `=IF(E2>=2500,"Large",IF(E2>=1500,"Medium","Small"))` → **Medium**. Fill down to I13.
3. Check: I13 (3250) **Large**, I5 (900) **Small**. Count: 2 Large, 5 Medium, 5 Small.
4. Count the brackets: each `IF(` needs its own `)` at the end. Two IFs → `))`.
5. **The same with IFS** (easier to read, no nesting): in **I2** type `=IFS(E2>=2500,"Large",E2>=1500,"Medium",TRUE(),"Small")` and fill down. Same answers.
   - IFS reads like a list: "test, answer, test, answer…". The last pair `TRUE(),"Small"` means "for everything else".
   - **Order matters:** put the biggest test first. If `E2>=1500` came first, 3250 would stop there and say Medium.
   - IFS works in LibreOffice Calc 5.2 or newer, Excel 2019 or newer / Microsoft 365, and Google Sheets. In older Excel use the nested IF.

⟳

**C. AND, OR, NOT (15 min)**

1. **J1** `Maize paid?`. **J2**: `=IF(AND(B2="Maize",G2="Yes"),"OK","Check")` → **OK**. Fill down. Count of OK: **3** (5 Jan, 2 Feb, 23 Feb).
2. **K1** `Follow up?`. **K2**: `=IF(OR(G2="No",C2<20),"Follow up","Fine")` → **Fine**. Fill down. Count of Follow up: **6** (unpaid rows, plus small loads under 20 kg).
3. **NOT** flips true and false: in **M2** type `=NOT(G2="No")` → **TRUE** (the sale is not unpaid). Delete M2 after.
4. **Capitals warning:** in **M3** type `=IF(B2="maize","yes","no")` → **no** in a LibreOffice `.ods` file. Calc's `=` checks capitals (setting **Tools > Options > LibreOffice Calc > Calculate > Case sensitive**, ticked by default). In Excel and Google Sheets it would say **yes**. Remember Computer Basics: `John` and `JOHN`. Type data the same way every time; Session 9 cleans messy text. Delete M3.

⟳

**D. Error hunt (20 min).** Make each error on purpose in an empty cell (from **M5** down), read it, fix it, then delete it.

| Error | Make it with | What it means | How to fix |
|---|---|---|---|
| `#DIV/0!` | `=E2/0`, or divide by an empty cell | Dividing by zero (Topic 0 Basic Maths: you cannot share among nobody) | Check the cell you divide by. Or `=IFERROR(E2/C2,"No kg")` |
| `#N/A` | `=MATCH("Rice",B2:B13,0)` | "Not available": the thing you looked for is not in the list | Check spelling; add it to the list; or IFERROR (Session 8) |
| `#VALUE!` | `=E2*"abc"` or `=C2+B2` (a number + a word) | Wrong kind of value: maths on text | Make sure the cells hold numbers (right side of the cell) |
| `#NAME?` | `=SUMM(E2:E13)` or `=IF(B2=Maize,"a","b")` | Unknown name: a function spelled wrong, or a word without quotes | Fix the spelling; put words in `"quotes"` |
| `#REF!` | See steps below | The cell it pointed at was deleted | Undo (Ctrl+Z), or rewrite the formula |
| `###` | Make column M very narrow with a big number in it | Not an error: the column is too narrow to show the number | Widen the column (double-click the column edge) |

**Making `#REF!`:**
1. On the **Practice** sheet (from Session 3), type `10` in **F1**, `20` in **G1**, and `=F1+G1` in **H1** → 30.
2. Right-click the letter **G** → **Delete Columns**. The formula (now in G1) shows `#REF!`: its cell was deleted.
3. **Ctrl+Z** to bring the column back.

**Calc's own error codes:** LibreOffice sometimes shows `Err:502` (a value is not allowed, for example a negative number in `SQRT`) or `Err:508` (brackets do not match). Click the cell: the **status bar** at the bottom explains it in words. If you forget a bracket, Calc often offers to correct it: read the correction, then click **Yes** if it is right.

**IFERROR (5 min):** IFERROR means "try this; if it gives any error, show this instead".
- `=IFERROR(E2/0,"No kg")` → **No kg**
- `=IFERROR(MATCH("Rice",B2:B13,0),"Not found")` → **Not found**

> "IFERROR is a cloth over a hole in the floor. Useful, but first ask: **why** is there a hole? Do not hide errors you do not understand."

**Excel / Google Sheets differences:** IF, AND, OR, NOT, IFERROR are the same everywhere. Excel and Sheets `=` ignores capitals. Excel has no `Err:` codes; it shows `#NUM!` for impossible numbers. Excel 365 and Sheets also show `#SPILL!` (Session 11).

## Paper fallback

1. **The gate game:** draw a path on the floor or board that splits at a gate marked "Total 2000 or more?". Hand each learner a sale strip. They walk to the gate and go to the **Big** side or the **Small** side. Count: 4 big, 8 small.
2. **Two gates (nested):** first gate "2500 or more? → Large", second gate "1500 or more? → Medium", the rest Small. Count: 2, 5, 5.
3. **AND / OR with cards:** learners holding a Maize strip **and** a Yes stand up (3 people). Learners holding a No **or** under 20 kg stand up (6 people).
4. **Error cards:** write the six error codes on cards. Trainer reads a mistake ("I divided by an empty box"); groups hold up the right card.

## Check for understanding

| # | Question / task | Answer |
|---|---|---|
| 1 | "What are the three parts of IF?" | The question (test), the answer if yes, the answer if no. |
| 2 | "`=IF(E4>=2000,"Big sale","Small sale")` with E4 = 1200?" | Small sale |
| 3 | "What does `<>` mean?" | Not equal to |
| 4 | "`=IF(B2=Maize,"a","b")` shows `#NAME?`. Fix it." | Put quotes: `=IF(B2="Maize","a","b")` |
| 5 | "AND or OR: the loan is given only if the member has paid **and** attended 3 meetings." | AND |
| 6 | "You see `#DIV/0!`. What happened?" | A division by zero or by an empty cell. |
| 7 | "You see `###`. Is it an error?" | No, the column is too narrow. Widen it. |
| 8 | Practical: "Label each sale Large (2500+), Medium (1500+), Small." | `=IFS(E2>=2500,"Large",E2>=1500,"Medium",TRUE(),"Small")` or the nested IF. |

## Homework / practice

- Write 3 IF rules from your own life on paper, in the spreadsheet way. Example: `=IF(rain_mm>20,"Do not spray","Spray")`.
- Practice exercises handout, **Set E**.

## Trainer tips

- Learners who did Python will see `if/else` at once. Show the two side by side on the board.
- Most errors in this session are **missing quotes** and **unmatched brackets**. Teach learners to count brackets aloud: "open, open, close, close".
- Keep nesting to 2-3 levels. If a learner writes 5 nested IFs, show IFS or a lookup table (Session 8).
- `TRUE()` in IFS: Calc and Excel both accept `TRUE()`. Excel and Sheets also accept plain `TRUE`.
- A test like `=IF(C2="20",...)` with `20` in quotes compares with the **text** "20", not the number 20, and says no. Numbers without quotes.
- Separators: some Calc language settings need `;` instead of `,`: `=IF(E2>=2000;"Big sale";"Small sale")`. See the overview, "Class laptop setup".
