# Session 8: Lookups (Find It in Another List)

**Time:** 90 minutes · **Internet:** not needed · **Handout:** [Formula cheat sheet](../handouts/formula-cheat-sheet.md) (section 4 Lookups, section 8 Errors) · [Practice exercises](../handouts/practice-exercises-with-answers.md) (Set G) · Video 3.8

## Objectives

By the end, each learner can:

1. **(SS8)** Explain a **lookup**: "find this word in a list and bring back what is next to it".
2. **(SS8)** Use `VLOOKUP` with **exact match** (`FALSE`) to get a crop's price from a price list.
3. **(SS8)** Explain the **`FALSE` trap**: forgetting it can give a wrong price with no error message.
4. **(SS8)** Use `INDEX` + `MATCH` when the answer column is to the **left** of the search column.
5. **(SS8)** Know that `XLOOKUP` exists, and which programs have it.
6. **(SS6, SS15)** Explain `#N/A`, and use `IFERROR` to show "Not in list" instead.
7. **(SS8)** Use approximate match (`TRUE`) correctly for a **fee table with steps** (the one good use of it).

## Materials

- Laptops with LibreOffice Calc (1 per 3-4 learners). Excel or Google Sheets also work.
- The file `market-sales.ods` from sessions 2-7 (it has the **Sales** tab, and the **Prices** tab made in Session 5). If a group lost it, give them the trainer's copy on a USB stick.
- Handout: formula cheat sheet, section 4.
- **Paper:** a "price board" card (like the one at a market stall), a register page with member numbers and names, small cards with crop names.

**The Prices tab** (made in Session 5; check it in step A):

| | A | B |
|---|---|---|
| 1 | Crop | Price per kg |
| 2 | Maize | 45 |
| 3 | Beans | 130 |
| 4 | Tomatoes | 55 |
| 5 | Cassava | 30 |
| 6 | Groundnuts | 150 |

These are practice prices for this class. They are not real market prices.

**The Fees sheet** (step E). These are **practice numbers, not any real provider's fees. Check your provider's real table.**

| | A | B |
|---|---|---|
| 1 | From | Fee |
| 2 | 0 | 10 |
| 3 | 1001 | 25 |
| 4 | 5001 | 50 |
| 5 | 20001 | 100 |

Meaning: send 0 to 1000 → fee 10. Send 1001 to 5000 → fee 25. Send 5001 to 20000 → fee 50. Send more than 20000 → fee 100.

## Timed plan

| Time | What happens |
|---|---|
| 0-10 min | Market talk: the price board. Check the **Prices** tab from Session 5. |
| 10-30 min | Hands on A-B: `VLOOKUP` on an **Order** sheet. |
| 30-40 min | The `FALSE` trap (trainer demo, then learners try it). |
| 40-55 min | Hands on C: `IFERROR`; member names from member numbers. |
| 55-70 min | Hands on D: `INDEX` + `MATCH`; look at `XLOOKUP`. |
| 70-80 min | Hands on E: the fee table (approximate match). |
| 80-90 min | Check, homework. |

## Trainer script

**The price board:**

> "At the market, a customer asks: 'How much are beans?' The seller does not think hard. She looks at her price board, finds the word **Beans**, and reads the number next to it: 130. That is a **lookup**. Find the word, read across."

> "Today the computer will do the same. We write the price board **once**, on its own sheet. Then every sale can look up its price there. If the price changes, we change it in **one place**, and every order follows."

**VLOOKUP in words:**

> "`VLOOKUP` means *vertical lookup*: go **down** a list. We tell it four things:
> 1. **What** am I looking for? (`Beans`)
> 2. **Where** is the list? (the price board `Prices!A2:B6`)
> 3. **Which column** has the answer? (column **2**: the price)
> 4. **Exact** or near? We say `FALSE` = exact. Always `FALSE` for names."

Write on the board, large:

```
=VLOOKUP( what , where , which column , FALSE )
```

**The FALSE trap:**

> "If you forget `FALSE`, the computer thinks your list is sorted A to Z and it takes a quick guess. Our list is not sorted. So it can give a **wrong price** and no warning. A wrong price with no warning is worse than an error. Remember: **names need FALSE**."

**The register book (member names):**

> "The co-op register has member number M004, and next to it, Peter Phiri. On the contributions page we only write M004. When we want the name, we look it up in the register. We do not write the name again on every payment. One fact, one place."

**INDEX and MATCH:**

> "`VLOOKUP` can only read to the **right**. If the number is on the right and the name on the left, `VLOOKUP` cannot go back. So we split the job in two:
> `MATCH` says **which row** (like 'it is on line 4 of the register').
> `INDEX` says **give me what is on line 4** in that other column."

**Approximate match, the one good use:**

> "Fees often go in steps: small amount, small fee; bigger amount, bigger fee. Here we **want** 'near': find the biggest 'From' that is not more than my amount. For this the list **must be sorted smallest to biggest**, and we use `TRUE`."

## Hands-on activity (step by step)

Driver changes at each ⟳.

**A. Check the Prices tab (5 min)**

1. Open `market-sales.ods`.
2. Click the **Prices** tab (made in Session 5). Check A1:B6 matches the table above, with Maize back at **45**.
3. If the tab is missing: right-click **Sales** → **Insert Sheet...** → **After current sheet**, Name: `Prices` → **OK**, and type the table (Session 5, step B).

⟳

**B. The Order sheet with VLOOKUP (15 min)**

1. Insert another tab called `Order` (right-click a tab → **Insert Sheet...**), and give it a colour.
2. Type:

| | A | B | C | D |
|---|---|---|---|---|
| 1 | Crop | Kg | Price | Total |
| 2 | Maize | 20 | | |
| 3 | Beans | 5 | | |
| 4 | Groundnuts | 12 | | |
| 5 | Rice | 3 | | |

3. Click **C2**. Type: `=VLOOKUP(A2,Prices!$A$2:$B$6,2,FALSE)` → Enter. Result: **45**.
4. Why the `$`? So the price board does not "slide down" when we copy (session 3: absolute references).
5. Click **C2** again. Drag the **fill handle** (small square, bottom right of the cell) down to **C5**.
6. Results: C3 **130**, C4 **150**, C5 **#N/A** (Rice is not on the price board).
7. Click **D2**. Type `=B2*C2` → Enter → fill down to D5.
8. Results: D2 **900**, D3 **650**, D4 **1800** (12 kg × 150), D5 **#N/A**.

> Say: "#N/A means **Not Available**: 'I looked, and it is not in the list.' It is not a broken computer. It is an honest answer."

⟳

**The FALSE trap (10 min, trainer first, then each group)**

1. In **F2** type `=VLOOKUP("Cassava",Prices!$A$2:$B$6,2,FALSE)` → result **30** (correct).
2. In **F3** type `=VLOOKUP("Cassava",Prices!$A$2:$B$6,2,TRUE)` → in LibreOffice Calc this gives **130**: the price of beans! No error, just wrong.
3. Ask: "Would you like to sell your cassava at the beans price or buy it at that price?" Let them laugh, then say: "That is why we always write `FALSE`."
4. Note for the trainer: the exact wrong number can be different in Excel or Google Sheets, because each program guesses its own way. The lesson is the same: **without FALSE, an unsorted list gives wrong answers.**
5. Delete F2:F3.

⟳

**C. IFERROR and names from member numbers (15 min)**

1. On the **Order** sheet, click **C2** and change the formula to:
   `=IFERROR(VLOOKUP(A2,Prices!$A$2:$B$6,2,FALSE),"Not in list")`
2. Fill down to C5. C5 now shows **Not in list**. D5 now shows **#VALUE!** (you cannot multiply 3 by words). Fix D2: `=IFERROR(B2*C2,0)` and fill down. D5 shows **0**.
3. Add `=SUM(D2:D5)` in **D6**. Result: **3350**.
4. Now the co-op file. Open `coop-ledger.ods` (or the trainer's copy) with sheets **Members** (A member_no, B full_name, C village, D phone, E joined) and **Contributions** (A contribution_id, B member_no, C paid_on, D amount, E method).
5. On **Contributions**, click **F1**, type `Name`. In **F2** type:
   `=VLOOKUP(B2,Members!$A$2:$E$9,2,FALSE)` → **Amina Okello**.
6. Fill down to F16. Check: F13 (member M004) shows **Peter Phiri**.
7. In **G1** type `Village`, and in **G2**: `=VLOOKUP(B2,Members!$A$2:$E$9,3,FALSE)` → **Riverside**. Fill down. (Same formula, only the column number changed from 2 to 3.)

⟳

**D. INDEX + MATCH (and a look at XLOOKUP) (15 min)**

1. Question: "Esther Njeri paid but forgot her member number. Find it." The name is in column B, the number in column A, on the **left**. `VLOOKUP` cannot read left.
2. In an empty cell on **Contributions** (for example **I2**) type: `Esther Njeri`.
3. In **J2** type: `=MATCH(I2,Members!$B$2:$B$9,0)` → **7** (she is the 7th name in the list). The `0` means exact, like `FALSE`.
4. In **K2** type: `=INDEX(Members!$A$2:$A$9,J2)` → **M007**.
5. Put both together in one cell: `=INDEX(Members!$A$2:$A$9,MATCH(I2,Members!$B$2:$B$9,0))` → **M007**.
6. Price board again: `=INDEX(Prices!$B$2:$B$6,MATCH("Tomatoes",Prices!$A$2:$A$6,0))` → **55**.

**XLOOKUP (only if your program has it):**

- Works in **Excel 2021 / Microsoft 365**, **Google Sheets**, and **LibreOffice Calc 24.8 or newer**.
- Check your Calc version: **Help > About LibreOffice**. If it says 24.2, for example, `XLOOKUP` gives `#NAME?`. That is fine: `VLOOKUP` and `INDEX`+`MATCH` work everywhere.
- Example: `=XLOOKUP(A2,Prices!$A$2:$A$6,Prices!$B$2:$B$6,"Not in list")`
  - It says: look for A2 in the crop column, bring back from the price column, and if not found say "Not in list".
  - It is exact by default, so no `FALSE` trap, and it can read left: `=XLOOKUP("Esther Njeri",Members!$B$2:$B$9,Members!$A$2:$A$9)` → **M007**.

⟳

**E. The fee table: approximate match done right (10 min)**

1. Insert a sheet `Fees` and type the practice fee table from Materials. **Check it is sorted smallest to biggest** in column A.
2. In **D1** type `Amount`, in **E1** type `Fee`.
3. In D2:D6 type: `700`, `1000`, `1001`, `7500`, `25000`.
4. In **E2** type: `=VLOOKUP(D2,$A$2:$B$5,2,TRUE)` → fill down to E6.
5. Results: **10, 10, 25, 50, 100**.
6. Say: "For 7500, the computer walks down the From column: 0 yes, 1001 yes, 5001 yes, 20001 too big, stop. The last 'yes' is 5001, so the fee is 50."
7. Remind: "These are practice numbers. Your mobile money provider has its own fee table. Always check the real one."

## Paper fallback

Use this if laptops are not working, or as a warm-up.

**Price board game (lookup by hand):**

1. Stick the price board card on the wall (Maize 45, Beans 130, Tomatoes 55, Cassava 30, Groundnuts 150).
2. One learner is the "customer" and holds an order card: `Groundnuts 12 kg`.
3. Another learner is "VLOOKUP": walks to the board, puts a finger on **Groundnuts**, moves the finger **across** to the price, reads **150**, and says "12 × 150 = 1800".
4. Order card `Rice 3 kg`: VLOOKUP walks down the list, finds nothing, and says "**N/A**: not in list".

**The FALSE trap, unplugged:** a "lazy clerk" is told the list is in A-Z order (it is not). He opens the list in the middle, sees Tomatoes, and says "Cassava comes before Tomatoes, so it must be above... I will take Beans". He gives 130. Ask: "Was he right? Why not?"

**Register lookup:** on a register page (M001 Amina Okello ... M008 Samuel Mensah), learners answer: "Who is M006?" (Joseph Tembo). "What is Esther Njeri's number?" (M007: here you look in the name column and read **left**, which is what INDEX + MATCH does).

**Fee steps:** draw stairs on the board labelled 0, 1001, 5001, 20001 with fees 10, 25, 50, 100. A learner "walks up" the stairs with an amount and stops on the last step that is not too high.

## Check for understanding

| # | Question / task | Answer |
|---|---|---|
| 1 | "What are the four parts of VLOOKUP?" | What to find, where the list is, which column has the answer, FALSE for exact. |
| 2 | "`=VLOOKUP("Beans",Prices!$A$2:$B$6,2,FALSE)` gives?" | **130** |
| 3 | "Why do we put `$` in `Prices!$A$2:$B$6`?" | So the list stays fixed when we fill the formula down. |
| 4 | "What does `#N/A` mean in a lookup?" | The thing was not found in the list (for example Rice). |
| 5 | "What happens if you forget FALSE on an unsorted list?" | It may give a wrong answer with no warning (Cassava got 130 in Calc). |
| 6 | "Look up M004's name." | `=VLOOKUP("M004",Members!$A$2:$E$9,2,FALSE)` → **Peter Phiri** |
| 7 | "Why use INDEX + MATCH to find a member number from a name?" | VLOOKUP can't read to the left; the number is left of the name. |
| 8 | "Fee for sending 5000 with the practice table?" | **25** (5000 is below 5001). |
| 9 | Practical: "Order 12 kg Groundnuts. What is the total?" | Price 150 looked up, total **1800**. |

## Homework / practice

- Write a price board for 5 things you buy or sell (in your exercise book). Then write 3 orders and work out each total by "looking up" the price with your finger.
- If you have a laptop at home or at the centre: add 3 more crops to the **Prices** sheet (with your own practice prices) and make the **Order** sheet use `A2:B9` instead of `A2:B6`.
- Practice exercises handout, **Set G** (lookups).

## Trainer tips

- **Most common mistakes:** forgetting `FALSE`; forgetting `$` so the list moves down when filled (the last rows give `#N/A` even though the crop is there); the column number counts from the **start of the list**, not from column A of the sheet.
- **Spelling and spaces matter:** `Maize ` (with a space at the end) will not match `Maize`. Capitals do **not** matter for VLOOKUP (`maize` finds `Maize`). Session 9 cleans this.
- Sheet names with spaces need quotes: `'Price List'!$A$2:$B$6`. Easier: no spaces in sheet names.
- **Separators:** in some language settings, Calc uses `;` instead of `,` between the parts: `=VLOOKUP(A2;Prices!$A$2:$B$6;2;0)`. To change: **Tools > Options > LibreOffice Calc > Formula > Separators**. Excel and Sheets follow the computer's region settings in the same way.
- In Calc, `FALSE` can also be written `0`. Both mean exact.
- Do not spend long on XLOOKUP if your laptops do not have it. INDEX + MATCH is the version that works everywhere.
- Link to later topics: a **database JOIN** (topic 04) is a lookup between tables done properly, with rules. Say: "Remember this feeling. You will see it again."
- **Other-sheet addresses in Calc:** this course writes them the Excel and Google Sheets way, `Prices!$A$2:$B$6`. LibreOffice Calc understands that only when **Tools > Options > LibreOffice Calc > Formula > Formula syntax** is set to **Excel A1** (done on every class laptop at setup, see the overview). With Calc's own setting ("Calc A1") the same address is written `$Prices.$A$2:$B$6`, and typing `Prices!` gives `#NAME?`. Either way, the safest habit is to **click** the other sheet while typing the formula and let Calc write the address.
