# Session 12: Rules and Colours (Data Validation and Conditional Formatting)

**Time:** 75-90 minutes · **Internet:** not needed · **Handout:** [Spreadsheet basics step by step](../handouts/spreadsheet-basics-step-by-step.md) · [Formula cheat sheet](../handouts/formula-cheat-sheet.md) (section 2 Logic) · [Practice exercises](../handouts/practice-exercises-with-answers.md) (Set K) · Video 3.13

## Objectives

By the end, each learner can:

1. **(SS14)** Make a **drop-down list** in a cell (Crop, Paid Yes/No, payment method).
2. **(SS14)** Set a **number rule**: Kg must be a whole number from 1 to 1000.
3. **(SS14)** Write a clear **error message** for the person typing.
4. **(SS14)** Use **conditional formatting** to colour unpaid sales, low stock, and members with no contributions.
5. **(SS14)** Use a **formula rule** to colour a whole row.
6. **(SS14, SS16)** Explain why spreadsheet rules are weak (they can be skipped), and that databases have strong rules (next topic).

## Materials

- Laptops with LibreOffice Calc (or Excel / Google Sheets).
- `market-sales.ods` (Sales and Prices sheets) and `coop-ledger.ods` (Members and Contributions).
- **Paper:** a printed sales form with tick boxes (Maize / Beans / Tomatoes; Paid: Yes / No), a red and a green pen or highlighter.

## Timed plan

| Time | What happens |
|---|---|
| 0-10 min | The form with boxes vs the blank page. Hands on starts: first drop-down. |
| 10-35 min | Hands on A: drop-downs and number rules, error messages. |
| 35-60 min | Hands on B: conditional formatting: simple rules and a formula rule. |
| 60-75 min | Hands on C: break the rules: paste and delete. Why databases. |
| 75-90 min | Check, homework. |

## Trainer script

**Form vs blank page:**

> "If you give ten people a blank page and say 'write the crop', you get `maize`, `Maize`, `MAIZE`, `mahindi`, `maiz`. If you give them a form with three boxes to tick, you get only three answers. A **drop-down list** is the box to tick. It stops many mistakes before they happen."

> "In a spreadsheet this is called **data validation**: the cell checks what you type. Like the store keeper who refuses a sack with no label."

**Colours:**

> "**Conditional formatting** means: 'colour the cell **if** something is true'. Like the treasurer who marks unpaid debts in red ink. The difference: the computer does it by itself, and removes the red when the debt is paid."

**The weakness (say this at the end):**

> "These rules are polite requests. Anyone can copy and paste over them, or switch them off. And if three people have three copies of the file, each copy has its own rules, or none. A **database** has strong rules: it refuses bad data every time, from everyone. That is the next topic."

## Hands-on activity (step by step)

Driver changes at each ⟳.

**A. Drop-down lists and number rules (25 min)**

**A1. Crop drop-down from the price list** (Sales sheet, column B):

**LibreOffice Calc:**

1. Select **B2:B50** (room for future sales).
2. Menu **Data > Validity...**
3. Tab **Criteria**: Allow: **Cell range**. Source: `$Prices.$A$2:$A$6`. Tick **Show selection list**.
   - (Or Allow: **List**, and type the entries one per line: `Maize`, `Beans`, `Tomatoes`, `Cassava`, `Groundnuts`.)
4. Tab **Error Alert**: tick **Show error message when invalid values are entered**. Action: **Stop**. Title: `Crop`. Message: `Choose a crop from the list.`
5. **OK**.
6. Click **B14**: a small arrow appears. Choose **Beans**.
7. Try typing `mahindi` in B15 → Enter. The message appears and the cell is refused.

**Excel:** select B2:B50 → **Data > Data Validation** → Allow: **List**, Source: `=Prices!$A$2:$A$6` → tab **Error Alert**: Style **Stop**, Title, Message → **OK**.

**Google Sheets:** select B2:B50 → **Data > Data validation** → **Add rule** → Criteria: **Dropdown (from a range)** → `Prices!A2:A6` → Advanced options: **If the data is invalid: Reject the input** → **Done**.

⟳

**A2. Paid: Yes / No** (column G):

1. Select **G2:G50** → **Data > Validity...** → Allow: **List** → entries: `Yes` and `No` (one per line) → Error Alert: Stop, message `Type Yes or No.` → **OK**.

**A3. Kg: whole number from 1 to 1000** (column C):

1. Select **C2:C50** → **Data > Validity...**
2. Allow: **Whole Numbers**. Data: **valid range**. Minimum `1`, Maximum `1000`.
   - Excel: Allow **Whole number**, Data **between**, Minimum 1, Maximum 1000.
   - Sheets: Criteria **Is between**, 1 and 1000.
3. Tab **Input Help** (Excel: **Input Message**): Title `Kg`, text `Whole kg, 1 to 1000.` This shows when the cell is clicked.
4. Error Alert: Stop, message `Kg must be a whole number from 1 to 1000.`
5. Test: type `0` → refused. Type `12.5` → refused. Type `2000` → refused. Type `25` → accepted.

**A4. Payment method** (coop-ledger, Contributions sheet, column E):

1. Select **E2:E100** → **Data > Validity...** → Allow **List** → entries `cash` and `mobile money` → Error Alert Stop → **OK**.
2. These are exactly the two words the database topic will accept. Same words, same spelling, small letters.

⟳

**B. Conditional formatting (25 min)**

**B1. Unpaid sales in red** (Sales, column G):

**LibreOffice Calc:**

1. Select **G2:G50**.
2. Menu **Format > Conditional > Condition...**
3. Condition 1: **Cell value is** → **equal to** → `"No"` (with the quotes).
4. Apply Style: choose **Bad** (red), or **New Style...** → tab **Background** → red → OK.
5. **OK**. G4, G8 and G12 turn red (the three unpaid sales: 1200, 1250, 1750).
6. Change G4 to `Yes`. The red goes away by itself. Change it back to `No`.

**Excel:** select G2:G50 → **Home > Conditional Formatting > Highlight Cells Rules > Equal To...** → `No` → "Light Red Fill with Dark Red Text" → **OK**.

**Google Sheets:** select G2:G50 → **Format > Conditional formatting** → Format cells if... **Text is exactly** → `No` → choose a red fill → **Done**.

⟳

**B2. Low stock** (a new sheet `Store`):

| | A | B |
|---|---|---|
| 1 | Crop | Kg in store |
| 2 | Maize | 120 |
| 3 | Beans | 15 |
| 4 | Tomatoes | 8 |
| 5 | Cassava | 40 |
| 6 | Groundnuts | 25 |

1. Select **B2:B6** → **Format > Conditional > Condition...** → **Cell value is** → **less than** → `20` → style **Bad** or orange → **OK**.
2. Beans (15) and Tomatoes (8) are coloured. Change Beans to 30: the colour goes.
   - Excel: **Highlight Cells Rules > Less Than... > 20**. Sheets: **Less than > 20**.

**B3. A whole row in red (formula rule)** (Sales):

1. Select **A2:G13**.
2. **Format > Conditional > Condition...** → change **Cell value is** to **Formula is**.
3. Type: `$G2="No"` → style **Bad** → **OK**.
4. The whole rows 4, 8 and 12 are now red.
5. Why the `$` before G only? So every column looks at column **G**, but each row looks at its **own** row (Session 3: mixed reference).
   - Excel: **Conditional Formatting > New Rule > Use a formula to determine which cells to format** → `=$G2="No"` → **Format...** → Fill red.
   - Sheets: **Format cells if... Custom formula is** → `=$G2="No"`.

**B4. Members with no contributions** (coop-ledger):

1. On **Members**, click **H1** (F and G were used in Sessions 10 and 9), type `Total paid`. In **H2**: `=SUMIF(Contributions!$B$2:$B$100,A2,Contributions!$D$2:$D$100)` → fill down to H9.
2. Results: M001 1500, M002 1500, M003 600, M004 1500, M005 400, M006 400, M007 600, **M008 0**.
3. Select **H2:H9** → Conditional: **Cell value is equal to 0** → yellow → **OK**. Samuel Mensah (M008) is highlighted: the treasurer should visit him.

⟳

**C. Break the rules (10 min): why databases**

1. On **Sales**, type `mahindi` in an empty cell far away, for example **L1**. Copy it (**Ctrl+C**).
2. Click **B15** (which has the crop drop-down) and paste (**Ctrl+V**).
3. It is accepted! **Pasting goes around the rule** (in Calc, Excel and Sheets).
4. **Data > Validity...** on B15: the rule may even be gone, because the paste brought the other cell's (empty) rule.
5. Calc can show the bad cells: **Tools > Detective > Mark Invalid Data** (circles). Excel: **Data > Data Validation (arrow) > Circle Invalid Data**.
6. Anyone can also open Data > Validity and delete the rule.

Discuss:

> "So the spreadsheet rule is a polite sign on the store door: 'Please put labels on sacks'. It helps, but people can ignore it. In the next topic, the **database** is a store keeper who checks every sack, every time, from every person. In the database, rules are called `NOT NULL` (must be filled), `UNIQUE` (no two the same, like member numbers) and `CHECK` (for example: amount must be more than 0, method must be 'cash' or 'mobile money')."

Delete B15 and L1 when you finish.

## Paper fallback

- **Form vs blank page:** half the group gets a blank paper "Write the crop you sold". The other half gets a form with tick boxes. Collect and read aloud: how many different spellings on the blank pages? On the forms? (Only three.)
- **Red ink:** give each group the 12 sale cards (or the printed sales table). With a red pen, they mark every "Paid: No" row. Then "Rose's Shop paid today": they cross out the red on that row. Ask: "On the computer, who removes the red?" (The computer, by itself.)
- **Low stock:** a store sheet on paper; colour any crop under 20 kg orange.
- **The weak rule:** the trainer puts a sign "Only Maize, Beans, Tomatoes" on a box, then drops in a card that says "mahindi". "The sign did not stop me. A database is a person at the box who checks."

## Check for understanding

| # | Question / task | Answer |
|---|---|---|
| 1 | "Why use a drop-down list for Crop?" | So everyone writes the same words; it stops spelling mistakes. |
| 2 | "Where is data validation in Calc? In Excel?" | Calc: Data > Validity. Excel: Data > Data Validation. |
| 3 | "What rule for Kg?" | Whole number, between 1 and 1000. |
| 4 | "Which sales turn red with the rule Paid = No?" | Rows 4, 8, 12 (1200 Town Trader, 1250 Rose's Shop, 1750 Town Trader). |
| 5 | "Why `$G2` and not `G2` in the row rule?" | So every column checks column G of its own row. |
| 6 | "Which member has 0 contributions?" | M008 Samuel Mensah. |
| 7 | "Can someone get around a validation rule? How?" | Yes: paste over it, or delete the rule. |
| 8 | "What are three database rules we will meet next?" | NOT NULL, UNIQUE, CHECK. |

## Homework / practice

- Design a paper form for your farm or group (for example, a milk delivery form) with tick boxes instead of free writing. Which fields can be tick boxes? Which must be written?
- On the computer: add a drop-down for **Buyer** (Hillside School, Rose's Shop, Town Trader) and a rule that **Price per kg** must be a number greater than 0.
- Practice exercises handout, **Set K**.

## Trainer tips

- In Calc, list entries are typed **one per line** in the Entries box, without quotes. In the Condition box for conditional formatting, text needs quotes: `"No"`.
- Calc's sheet reference in Validity uses a dot: `$Prices.$A$2:$A$6`. Excel and Sheets use `!`. If Calc refuses, select the range with the mouse (the small button at the end of the box) instead of typing.
- Conditional formatting rules pile up if learners repeat steps. To clean: **Format > Conditional > Manage...** (Excel: **Conditional Formatting > Manage Rules**).
- Colours alone do not help people who cannot see red/green well. Also use a word (`LATE`, `LOW`) in a column, as in Session 10's loan status.
- **Separators:** if a formula rule is refused in Calc, try `;` instead of `,` (for formulas with more than one part). See **Tools > Options > LibreOffice Calc > Formula > Separators**.
- The bridge to 04-databases is the main message. End with the store keeper picture: spreadsheet rule = sign on the door; database rule = store keeper who checks every sack.
- **Other-sheet addresses in Calc:** this course writes them the Excel and Google Sheets way, `Prices!$A$2:$B$6`. LibreOffice Calc understands that only when **Tools > Options > LibreOffice Calc > Formula > Formula syntax** is set to **Excel A1** (done on every class laptop at setup, see the overview). With Calc's own setting ("Calc A1") the same address is written `$Prices.$A$2:$B$6`, and typing `Prices!` gives `#NAME?`. Either way, the safest habit is to **click** the other sheet while typing the formula and let Calc write the address.
