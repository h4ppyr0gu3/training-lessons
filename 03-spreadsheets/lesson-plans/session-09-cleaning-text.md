# Session 9: Cleaning Text (Messy Names and Phone Numbers)

**Time:** 90 minutes · **Internet:** not needed · **Handout:** [Formula cheat sheet](../handouts/formula-cheat-sheet.md) (section 5 Text) · [Practice exercises](../handouts/practice-exercises-with-answers.md) (Set H) · Video 3.9

## Objectives

By the end, each learner can:

1. **(SS9)** Explain why `" john banda"`, `"JOHN BANDA"` and `"John  Banda "` cause problems for counting and lookups.
2. **(SS9)** Use `TRIM`, `UPPER`, `LOWER` and `PROPER` to clean names: `=PROPER(TRIM(A2))`.
3. **(SS9)** Use a **helper column**, then **paste values only** to keep the clean version.
4. **(SS9)** Use `LEN` to find phone numbers that lost their first `0`, and fix them with `"0"&`.
5. **(SS9)** Use `LEFT`, `RIGHT`, `MID` to take part of a text, and `&`, `CONCAT`, `TEXTJOIN` to join texts.
6. **(SS9)** Make member numbers like `M005` with `="M"&TEXT(5,"000")`.
7. **(SS9)** Say how spreadsheets and databases treat capitals differently (link to Computer Basics session 8).

## Materials

- Laptops with LibreOffice Calc (or Excel / Google Sheets).
- Handout: formula cheat sheet, section 5.
- Name cards from Computer Basics session 8 (`John`, `JOHN`, `john ` with a small box for the space).
- A **messy names** sheet. Type it before class, or learners type it in step A:

| | A | B |
|---|---|---|
| 1 | Name (messy) | Phone (messy) |
| 2 | `  john banda` (2 spaces before) | 0700000102 |
| 3 | `JOHN BANDA` | 700000102 |
| 4 | `John  Banda ` (2 spaces in the middle, 1 at the end) | 0700000102 |
| 5 | `grace MWANGI` | 700000103 |
| 6 | `peter phiri  ` (2 spaces at the end) | 0700000104 |

Type column B **as text** (format the column as Text first, or start with `'`), so the `0` stays where it is there and is missing where it is missing. This is how real messy files look.

## Timed plan

| Time | What happens |
|---|---|
| 0-10 min | The three clerks story. Type the messy sheet. |
| 10-25 min | Hands on A: count John Banda: the problem. `LEN` shows hidden spaces. |
| 25-45 min | Hands on B: `TRIM`, `UPPER`, `LOWER`, `PROPER`; helper column; paste values. |
| 45-60 min | Hands on C: phone numbers: `LEN`, `"0"&`, `LEFT`, `RIGHT`, `MID`. |
| 60-75 min | Hands on D: joining: `&`, `CONCAT`, `TEXTJOIN`, `TEXT` for M005. |
| 75-80 min | Spreadsheets vs databases and capitals. |
| 80-90 min | Check, homework. |

## Trainer script

**The three clerks:**

> "Three clerks write in the co-op book on three days. The first writes `john banda` with a space at the front. The second writes `JOHN BANDA` in capitals. The third writes `John  Banda` with two spaces in the middle. To us, it is one man. To the computer, it is three different texts. When we count 'how many times did John Banda pay', the computer gets it wrong."

> "Today we learn to **clean**, like sorting and washing beans before you sell them. You remove the stones (extra spaces) and make them all look the same (capitals)."

**The functions as tools:**

> "`TRIM` is a broom: it sweeps away spaces at the start and the end, and makes double spaces in the middle single."
> "`UPPER` makes ALL CAPITALS. `LOWER` makes all small. `PROPER` makes the First Letter Of Each Word Big, like names in a register."
> "`LEN` counts the letters, **including spaces**. It is like counting the beans one by one: hidden stones also get counted."

**Helper column:**

> "We never clean on top of the original at first. We write the clean version **next to it**, check it, then copy it back. Like writing a fair copy of a register page: you keep the rough one until the fair copy is checked."

**Capitals: spreadsheet vs database:**

> "Remember the name cards from Computer Basics? In a **spreadsheet**, COUNTIF, SUMIF and lookups count `John` and `JOHN` as the same name. Spreadsheets are mostly kind about capitals (but not always: see the check below). But a **database** may not be kind. In SQLite, `=` sees `John` and `JOHN` as different, while `LIKE` ignores the capitals. In PostgreSQL, `LIKE` checks capitals and `ILIKE` ignores them. So: **clean the names in the spreadsheet before they go into the database.** Clean data saves trouble later."

## Hands-on activity (step by step)

Driver changes at each ⟳.

**A. See the problem (15 min)**

1. Open a new sheet (or `coop-ledger.ods`, **Insert Sheet** → name `Cleaning`). Type the messy table in A1:B6. To type spaces exactly, watch the cell while typing.
2. In **D1** type `john banda`. In **D2** type: `=COUNTIF(A2:A6,D1)` → **1**. Only `JOHN BANDA` is counted, because capitals do not matter for COUNTIF, but **spaces do**.
3. Ask: "How many times is John Banda really in the list?" (3). "The computer says 1. Why?"
4. In **C1** type `Length`. In **C2** type `=LEN(A2)` → fill down to C6.
5. Results: C2 **12**, C3 **10**, C4 **12**, C5 **12**, C6 **13**. "John Banda" has 10 letters including the one space. Any number bigger than 10 means hidden spaces.

⟳

**B. Clean names (20 min)**

1. Insert a new column: right-click the column **C** letter → **Insert Columns Before**. Type `Name (clean)` in **C1**.
2. Try each tool in C2, one at a time, and read the result:
   - `=TRIM(A2)` → `john banda` (spaces gone)
   - `=UPPER(A2)` → `  JOHN BANDA` (capitals, but spaces still there)
   - `=LOWER(A3)` → `john banda`
   - `=PROPER(A5)` → `Grace Mwangi`
3. Now combine the broom and the register style: in **C2** type `=PROPER(TRIM(A2))` → **John Banda**. Fill down to C6.
4. Results: `John Banda`, `John Banda`, `John Banda`, `Grace Mwangi`, `Peter Phiri`.
5. Check: in a free cell type `=COUNTIF(C2:C6,"John Banda")` → **3**. The count is now right.
6. **Keep the clean version (paste values only):**
   - Select **C2:C6** → **Ctrl+C**.
   - Click **A2**. Press **Ctrl+Shift+V** (Paste Special). In Calc choose **Values Only**. (Or menu **Edit > Paste Special > Paste Unformatted Text**.)
   - Excel: **Home > Paste** (arrow) **> Paste Values** (the clipboard with **123**).
   - Google Sheets: **Ctrl+Shift+V** (or **Edit > Paste special > Values only**).
   - Now column A has clean names as plain text. Delete column C.
7. Ask: "Why not just paste normally?" (The formulas would point at themselves and break, giving an error like `Err:522` in Calc or a circular reference warning in Excel.)

**PROPER is not perfect:** `=PROPER("o'brien mcdonald")` → `O'Brien Mcdonald`. A person would write McDonald. Always read the result.

⟳

**C. Phone numbers (15 min)**

1. In **D1** type `Phone length`. In **D2**: `=LEN(B2)` → fill down. Results: **10, 9, 10, 9, 10**.
2. Say: "Our phone numbers have 10 digits. A 9 means the first `0` was lost, maybe when someone typed it as a number (Session 1)."
3. In **E1** type `Phone (clean)`. In **E2**:
   `=IF(LEN(B2)=9,"0"&B2,B2)` → fill down. All five now have 10 digits.
4. Paste values only back into column B, as in B6 above. Make sure column B is formatted as **Text** (Format > Cells > Numbers > Category: **Text**), or the `0` may vanish again.
5. Parts of a text:
   - `=LEFT("0700000105",4)` → `0700` (the first 4)
   - `=RIGHT("0700000105",3)` → `105` (the last 3)
   - `=MID("M004",2,3)` → `004` (start at letter 2, take 3)
   - First name: `=LEFT("Amina Okello",FIND(" ","Amina Okello")-1)` → `Amina` (`FIND` gives the position of the space; take everything before it).

⟳

**D. Joining text (15 min)**

1. On the **Members** sheet of `coop-ledger.ods`, click **G1**, type `Card label`. In **G2**:
   `=A2&" - "&B2` → **M001 - Amina Okello**. Fill down. The `&` joins, like tying two ropes (Computer Basics session 8).
2. Same with CONCAT: `=CONCAT(A2," - ",B2)` gives the same.
3. Village code: `=UPPER(LEFT(C2,3))` → **RIV** (for Riverside).
4. Make a member number from a count: `="M"&TEXT(5,"000")` → **M005**. `TEXT(5,"000")` writes 5 with three digits: `005`.
5. TEXTJOIN joins a whole list with a separator: `=TEXTJOIN(", ",TRUE,B2:B4)` → **Amina Okello, John Banda, Grace Mwangi**. The `TRUE` means "skip empty cells".

`CONCAT` and `TEXTJOIN` work in LibreOffice Calc 5.2 and newer, Excel 2019 / Microsoft 365, and Google Sheets. In old Excel, use `&`, which works everywhere.

**E. Capitals check (5 min, whole class)**

Type in three cells and look at the answers:

| Formula | Result | Meaning |
|---|---|---|
| `="John"="JOHN"` | `TRUE` in Excel and Google Sheets; **`FALSE` in a LibreOffice `.ods` file** | Calc's `=` checks capitals because of a setting: **Tools > Options > LibreOffice Calc > Calculate > Case sensitive** (ticked by default). Different programs, different answers: test it! |
| `=EXACT("John","JOHN")` | `FALSE` | `EXACT` checks capitals |
| `=COUNTIF(A2:A6,"john banda")` (after cleaning) | `3` | COUNTIF ignores capitals |

Then show this table on the board:

| Program | `John` = `JOHN`? |
|---|---|
| Spreadsheet COUNTIF, SUMIF, VLOOKUP, MATCH | yes, same |
| Spreadsheet `=` | Excel, Sheets: same. LibreOffice `.ods`: different (setting "Case sensitive") |
| Spreadsheet `EXACT` | no, different |
| SQLite `=` | no, different |
| SQLite `LIKE` | yes, same (for English letters A-Z) |
| PostgreSQL `LIKE` | no, different |
| PostgreSQL `ILIKE` | yes, same |

> "Different programs, different rules. The safe habit: **clean the data**, and **test** with `John` and `JOHN`."

## Paper fallback

- **Bean sorting:** give each group a "register page" with the five messy names written exactly (draw a small box □ for each extra space). Learners rewrite each name on a clean page: no boxes, First Letter Big. Then they count "how many John Banda": 3.
- **LEN by hand:** learners count the characters of `John  Banda ` including the boxes: 12. Then `John Banda`: 10.
- **Phone check:** a list of 5 phone numbers, some with 9 digits. Learners count digits and write a `0` in front where needed.
- **Joining:** cut paper strips: `M001`, ` - `, `Amina Okello`. Tape them together = `&`.

## Check for understanding

| # | Question / task | Answer |
|---|---|---|
| 1 | "What does TRIM do?" | Removes spaces at the start and end, and makes double spaces single. |
| 2 | `=PROPER(TRIM("  john banda"))` gives? | **John Banda** |
| 3 | `=LEN("John Banda")` gives? | **10** (the space counts) |
| 4 | "A phone number has LEN 9. What is wrong and how do we fix it?" | The first 0 is missing. `="0"&B2`, and keep the column as Text. |
| 5 | "Why paste values only after cleaning?" | To keep the clean text and remove the formula, so we can delete the helper column. |
| 6 | `="M"&TEXT(5,"000")` gives? | **M005** |
| 7 | `=MID("M004",2,3)` gives? | **004** |
| 8 | "In a spreadsheet, is `="John"="JOHN"` TRUE or FALSE? In SQLite with `=`?" | Excel and Google Sheets: TRUE. LibreOffice Calc (`.ods`, normal settings): FALSE. SQLite `=`: different (false). The lesson: never assume, test with `John` and `JOHN`. |
| 9 | Practical: "Clean `peter phiri  ` into a register name." | `=PROPER(TRIM(A6))` → `Peter Phiri` |

## Homework / practice

- In your phone contacts, find one person saved twice with different spellings or capitals. Write both versions down and write the clean version.
- Write 5 names from your group in messy ways on paper (capitals, spaces). Swap with a partner. Your partner writes the clean version.
- Practice exercises handout, **Set H**.

## Trainer tips

- Typing exact spaces is hard for beginners. Prepare the messy sheet on the trainer laptop and copy it by USB, or let learners type and check with `LEN`.
- `TRIM` in Calc, Excel and Google Sheets also turns double spaces inside the text into one. Some programs have a different TRIM (for example databases): that one only removes spaces at the ends.
- Non-breaking spaces (from text copied from web pages or WhatsApp) are not removed by `TRIM`. If `LEN` still looks too big after TRIM, retype the cell.
- If formulas show as text (you see `=PROPER(...)` in the cell), the cell is formatted as Text. Format it as **General** (Format > Cells > Numbers > Category: **General**), then retype the formula.
- **Separators:** some Calc language settings need `;` instead of `,`: `=LEFT(B2;4)`. Change in **Tools > Options > LibreOffice Calc > Formula > Separators**.
- Keep the clean `coop-ledger.ods`. In Session 13 it becomes `members.csv` for the database topic, and clean names there prevent the John/JOHN/john problem.
