# Session 7: Totals With Conditions (COUNTIF, SUMIF, COUNTIFS, SUMIFS, AVERAGEIFS)

**Time:** 90 minutes · **Internet:** not needed · **Handout:** [Formula cheat sheet](../handouts/formula-cheat-sheet.md) (section 3 Conditional totals) · [Practice exercises](../handouts/practice-exercises-with-answers.md) (Set F) · Video 3.7

## Objectives

By the end, each learner can:

1. **(SS7)** Count rows that match one condition with `COUNTIF` ("how many maize sales?").
2. **(SS7)** Add money for rows that match one condition with `SUMIF` ("how much from maize?").
3. **(SS7)** Use several conditions with `COUNTIFS`, `SUMIFS` and `AVERAGEIFS` ("maize **and** paid", "February only").
4. **(SS7)** Use conditions with signs (`">1500"`) and with a cell (`D17`).
5. **(SS17, SS7)** Use a range on **another tab** inside these functions (`Contributions!D2:D16`), as learned in Session 5.
6. **(SS17, SS1)** Start the co-op project: build `coop-ledger.ods` with a **Members** tab and a **Contributions** tab (one table per tab, coloured tabs), and answer the treasurer's questions.

## Materials

- Laptops with LibreOffice Calc; `market-sales.ods` (Sales sheet with the crop table in D16:E19 from Session 4). Trainer copy on USB.
- Trainer USB: `coop-ledger.ods` with the Members and Contributions sheets already typed (for slow groups).
- **Paper:** the 12 sale strips; 15 contribution slips (one per payment, see the table below); three baskets or boxes labelled Maize, Beans, Tomatoes.
- Handout: formula cheat sheet section 3.
- Class laptop setup done (see the overview): **Formula syntax: Excel A1**, so `Contributions!D2` works in Calc.

**The co-op data (Tumaini Farmers Cooperative, practice data).** Members sheet:

| | A member_no | B full_name | C village | D phone | E joined |
|---|---|---|---|---|---|
| 2 | M001 | Amina Okello | Riverside | 0700000101 | 2024-01-15 |
| 3 | M002 | John Banda | Hillside | 0700000102 | 2024-01-15 |
| 4 | M003 | Grace Mwangi | Valley | 0700000103 | 2024-02-03 |
| 5 | M004 | Peter Phiri | Riverside | 0700000104 | 2024-03-10 |
| 6 | M005 | Mary Achieng | Hillside | 0700000105 | 2024-03-10 |
| 7 | M006 | Joseph Tembo | Valley | 0700000106 | 2024-05-21 |
| 8 | M007 | Esther Njeri | Riverside | 0700000107 | 2024-06-02 |
| 9 | M008 | Samuel Mensah | Hillside | 0700000108 | 2024-08-19 |

Contributions sheet:

| | A contribution_id | B member_no | C paid_on | D amount | E method |
|---|---|---|---|---|---|
| 2 | 1 | M001 | 2026-01-10 | 500 | cash |
| 3 | 2 | M002 | 2026-01-12 | 500 | mobile money |
| 4 | 3 | M003 | 2026-01-15 | 300 | cash |
| 5 | 4 | M004 | 2026-02-05 | 500 | mobile money |
| 6 | 5 | M001 | 2026-02-10 | 500 | cash |
| 7 | 6 | M005 | 2026-02-20 | 200 | cash |
| 8 | 7 | M002 | 2026-03-08 | 500 | mobile money |
| 9 | 8 | M006 | 2026-03-15 | 400 | mobile money |
| 10 | 9 | M007 | 2026-04-02 | 300 | cash |
| 11 | 10 | M001 | 2026-04-11 | 500 | mobile money |
| 12 | 11 | M003 | 2026-05-06 | 300 | cash |
| 13 | 12 | M004 | 2026-06-18 | 1000 | mobile money |
| 14 | 13 | M007 | 2026-07-01 | 300 | mobile money |
| 15 | 14 | M005 | 2026-08-09 | 200 | cash |
| 16 | 15 | M002 | 2026-09-14 | 500 | cash |

The column names are written in small letters with `_` on purpose: they are the same names the database topic (04) uses. Keep them exactly.

## Timed plan

| Time | What happens |
|---|---|
| 0-10 min | Paper: sort sale strips into crop baskets. Count and add each basket. |
| 10-30 min | Hands on: COUNTIF and SUMIF on the Sales sheet; the crop table fills itself. |
| 30-45 min | Several conditions: SUMIFS, COUNTIFS, AVERAGEIFS. Dates between two days. |
| 45-65 min | Co-op project: make `coop-ledger.ods` (Members, Contributions). |
| 65-82 min | The treasurer's questions, with formulas that look at another sheet. |
| 82-90 min | Check, homework. |

## Trainer script

**COUNTIF / SUMIF (the baskets):**

> "Remember the crop table in Session 4? We used a filter, read the number, and typed it by hand. If a new sale comes, the typed number is wrong. Today the spreadsheet does it itself."

> "Imagine three baskets: Maize, Beans, Tomatoes. You take each sale slip and drop it in the right basket. Then you **count** the slips in the Maize basket: that is `COUNTIF`. Or you **add the money** on the slips in the Maize basket: that is `SUMIF`."

> "`=SUMIF(B2:B13,"Maize",E2:E13)` says: look down the **Crop** column; where it says Maize, add the money from the **Total** column. Three parts: **where to look**, **what to look for**, **what to add**."

**SUMIFS (many conditions):**

> "Now the chairperson asks: 'How much maize money did we actually **receive**?' Two conditions: crop is Maize **and** paid is Yes. Like two sieves, one after the other. `SUMIFS` with an S takes as many conditions as you want."

> "Careful: in `SUMIFS`, the column to **add comes first**. In `SUMIF` it comes last. Say it: 'SUMIFS: money first'."

**Other tabs (recap of Session 5):**

> "Remember the tabbed book from Session 5: one table per tab. The co-op ledger gets two tabs: Members and Contributions. To point at a cell on another tab, write the tab name, `!`, then the cell: `Contributions!D2`. 'Contributions page, cell D2'. Today we put whole ranges from another tab inside SUMIF and COUNTIF."

## Hands-on activity (step by step)

⟳ = change the person at the keyboard.

**A. COUNTIF and SUMIF on Sales (20 min).** Open `market-sales.ods`, sheet **Sales**.

1. Click **D21**, type `Maize sales`; in **E21** type `=COUNTIF(B2:B13,"Maize")` → **5**.
2. Now make the crop table from Session 4 fill itself. Click **E17** (Maize, where you typed 9450). Type:
   `=SUMIF($B$2:$B$13,D17,$E$2:$E$13)` → **9450**.
   - `D17` holds the word `Maize`, so the formula looks for whatever is in D17.
   - The `$` pins the columns so we can copy it.
3. Fill E17 down to **E19**. Beans **8800**, Tomatoes **3250**. The chart from Session 4 still works, now with formulas behind it.
4. Test it: change C13 from 25 to 35. E18 (Beans) becomes **10100**. Put C13 back to 25.
5. Conditions with signs (type in **D23:E26**, label in D, formula in E):

| Label (D) | Formula (E) | Answer |
|---|---|---|
| `Unpaid sales` | `=COUNTIF(G2:G13,"No")` | 3 |
| `Money owed` | `=SUMIF(G2:G13,"No",E2:E13)` | 4200 |
| `Sales over 1500` | `=COUNTIF(E2:E13,">1500")` | 7 |
| `Maize kg` | `=SUMIF(B2:B13,"Maize",C2:C13)` | 215 |

   The sign goes **inside the quotes**: `">1500"`. Other signs: `">=1500"`, `"<1000"`, `"<>Maize"` (everything except maize).

⟳

**B. Several conditions (15 min).** Continue on Sales, from **D28** down.

| Label (D) | Formula (E) | Answer |
|---|---|---|
| `Maize received` | `=SUMIFS(E2:E13,B2:B13,"Maize",G2:G13,"Yes")` | 6500 |
| `Rose paid sales` | `=COUNTIFS(F2:F13,"Rose's Shop",G2:G13,"Yes")` | 4 |
| `Big maize loads` | `=COUNTIFS(B2:B13,"Maize",C2:C13,">=40")` | 3 |
| `Town Trader maize kg` | `=SUMIFS(C2:C13,F2:F13,"Town Trader",B2:B13,"Maize")` | 125 |
| `Average maize price` | `=AVERAGEIFS(D2:D13,B2:B13,"Maize")` | 44 |
| `Average beans kg` | `=AVERAGEIFS(C2:C13,B2:B13,"Beans")` | 17.5 |
| `February money` | `=SUMIFS(E2:E13,A2:A13,">="&DATE(2026,2,1),A2:A13,"<"&DATE(2026,3,1))` | 6950 |

- **February money** uses two conditions on the **same** column: "on or after 1 Feb" **and** "before 1 March". The `&` joins the sign to the date. `DATE(2026,2,1)` is 1 February 2026 (year, month, day).
- `AVERAGEIFS(D2:D13,B2:B13,"Rice")` would give `#DIV/0!`: there are no rice rows, so it divides by 0.
- **Ctrl+S.**

⟳

**C. Start the co-op ledger (20 min)**

1. **File > New > Spreadsheet**. Save it at once: **File > Save As...** → Documents → `spreadsheets` → name `coop-ledger` (.ods) → **Save**.
2. Rename **Sheet1** to `Members` (double-click the tab). Colour the tab (right-click → **Tab Color...**), as in Session 5.
3. **Before typing phone numbers:** click the letter **D**, right-click → **Format Cells... > Numbers > Text** → OK. Do the same for column **A** (member numbers are text too).
4. Type the Members table (A1:E9) exactly as above. Dates as `2024-01-15`.
5. Add a tab: right-click the Members tab → **Insert Sheet...** → **After current sheet**, Name `Contributions` → OK. Give it another colour.
6. Format column **B** (member_no) as Text. Type the Contributions table (A1:E16). Split the work: one reads the slips, one types, one checks.
7. Check: Members has 8 people, Contributions has 15 payments.
8. **Ctrl+S.**

Groups that are slow: copy the ready `coop-ledger.ods` from the trainer USB into Documents/spreadsheets.

⟳

**D. The treasurer's questions (17 min).** Add a tab `Questions` after Contributions (one table per tab: the questions do not go on the Contributions tab). Type the question in column A, the formula in column B. To point at the other sheet, you can **type** `Contributions!D2:D16`, or type `=SUM(` then **click** the Contributions tab and drag over D2:D16, then press Enter: Calc writes the address for you.

| Row | A (question) | B (formula) | Answer |
|---|---|---|---|
| 1 | All money paid | `=SUM(Contributions!D2:D16)` | 6500 |
| 2 | Paid by M001 | `=SUMIF(Contributions!B2:B16,"M001",Contributions!D2:D16)` | 1500 |
| 3 | Number of M001 payments | `=COUNTIF(Contributions!B2:B16,"M001")` | 3 |
| 4 | Mobile money total | `=SUMIF(Contributions!E2:E16,"mobile money",Contributions!D2:D16)` | 3700 |
| 5 | Cash total | `=SUMIF(Contributions!E2:E16,"cash",Contributions!D2:D16)` | 2800 |
| 6 | Number of mobile money payments | `=COUNTIF(Contributions!E2:E16,"mobile money")` | 7 |
| 7 | Paid January to June 2026 | `=SUMIFS(Contributions!D2:D16,Contributions!C2:C16,">="&DATE(2026,1,1),Contributions!C2:C16,"<="&DATE(2026,6,30))` | 5500 |
| 8 | M001 by mobile money | `=SUMIFS(Contributions!D2:D16,Contributions!B2:B16,"M001",Contributions!E2:E16,"mobile money")` | 500 |

**Per-member table (stronger groups):** in **A11** type `member_no`, **B11** `Total paid`. Type `M001` … `M008` in A12:A19 (format A as Text first). In **B12**: `=SUMIF(Contributions!$B$2:$B$16,A12,Contributions!$D$2:$D$16)`, fill down to B19.
Answers: M001 1500, M002 1500, M003 600, M004 1500, M005 400, M006 400, M007 600, **M008 0**. Check: they add up to 6500.

> "M008, Samuel, has paid nothing this year. The spreadsheet found it in one second. In the paper book, the treasurer must read every page."

**Excel differences:** all these functions are the same. Other-sheet addresses look the same (`Contributions!D2`). **Google Sheets:** the same; if a sheet name has a space, it needs quotes: `'Sales 2026'!E2`. **LibreOffice Calc with its own setting (Calc A1):** the address is written `$Contributions.D2`. That is why we set **Excel A1** syntax on every class laptop.

## Paper fallback

1. **Baskets:** groups drop the 12 sale strips into Maize / Beans / Tomatoes baskets. COUNTIF = count the strips: 5, 4, 3. SUMIF = add the money: 9450, 8800, 3250.
2. **Two sieves (SUMIFS):** from the Maize basket, take out only the **Yes** strips. Add: 2000 + 1800 + 2700 = 6500.
3. **February:** pick strips dated 2026-02-01 to 2026-02-28. Add: 1800 + 1200 + 1250 + 2700 = 6950.
4. **Treasurer:** groups get the 15 contribution slips. Sort into piles by member number. Add each pile. Who has no pile? M008.

## Check for understanding

| # | Question / task | Answer |
|---|---|---|
| 1 | "What are the three parts of SUMIF?" | Where to look, what to look for, what to add. |
| 2 | "How many beans sales? Formula and answer." | `=COUNTIF(B2:B13,"Beans")` → 4 |
| 3 | "Where does the 'add' column go in SUMIFS?" | First. |
| 4 | "Money from Tomatoes that was paid?" | `=SUMIFS(E2:E13,B2:B13,"Tomatoes",G2:G13,"Yes")` → 2000 (900 + 1100) |
| 5 | "How do you write 'more than 1500' as a condition?" | `">1500"` (sign inside quotes) |
| 6 | "What does `Contributions!D2` mean?" | Cell D2 on the sheet called Contributions. |
| 7 | "Total paid by M004?" | 1500 |
| 8 | "Why type phone numbers into a column formatted as Text?" | So the first 0 stays. |

## Homework / practice

- On paper, write 3 questions a co-op chairperson might ask about money (for example "how much did Valley village members pay?"). Next to each, write whether it needs COUNTIF, SUMIF or SUMIFS.
- Practice exercises handout, **Set F**.

## Trainer tips

- The commonest mistake: in SUMIFS, putting the money column last (the SUMIF habit). The answer is then 0 or an error. Point at "money first".
- Ranges must be the **same size**: `B2:B13` with `E2:E13`. Mixing `B2:B13` with `E2:E12` gives a wrong answer or an error.
- COUNTIF and SUMIF ignore capitals (`"maize"` finds `Maize`) but **not extra spaces**: `"Maize "` with a space is a different word. Session 9 cleans this.
- `"Rose's Shop"`: the apostrophe inside double quotes is fine.
- Wildcards: `"J*"` means "starts with J". `=COUNTIF(Members!B2:B9,"J*")` → 2 (John Banda, Joseph Tembo). In Calc this works when **Tools > Options > LibreOffice Calc > Calculate > Enable wildcards in formulas** is on (it is on by default in new files).
- The **Questions** sheet is a first version of the **Report** sheet in the capstone (Session 13).
- Separators: some Calc language settings need `;`. See the overview, "Class laptop setup".
