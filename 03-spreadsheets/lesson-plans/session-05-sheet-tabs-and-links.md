# Session 5: One Book, Many Pages (Sheet Tabs and Links)

**Time:** 90 minutes · **Internet:** not needed (one web link is made, but nobody has to open it) · **Handout:** [Spreadsheet basics step by step](../handouts/spreadsheet-basics-step-by-step.md) (section 14) · [Formula cheat sheet](../handouts/formula-cheat-sheet.md) (section 9 Other tabs and links) · [Practice exercises](../handouts/practice-exercises-with-answers.md) (Set D) · Videos 3.16 and 3.17

## Objectives

By the end, each learner can:

1. **(SS17)** Add, rename, colour, move, copy and delete sheet tabs, and undo a delete with **Ctrl+Z**.
2. **(SS17)** Keep **one table per tab** (Sales, Prices, Summary) and say why.
3. **(SS17)** Move between tabs with **Ctrl+Page Down** and **Ctrl+Page Up**.
4. **(SS17, SS4)** Write a formula that uses a cell on another tab: `=SUM(Sales!E2:E13)`, `=Prices!B2`. Explain that Calc's own setting writes the same address as `$Prices.B2`.
5. **(SS17)** Say what happens to a formula when a tab is renamed (it follows) or deleted (`#REF!`).
6. **(SS18)** Add a link with **Ctrl+K**: to a web page, and to another tab.
7. **(SS18)** Make a link with the `HYPERLINK()` function, and build a **Contents** tab that links to every other tab.

## Materials

- Laptops with LibreOffice Calc; each group's `market-sales.ods` (sheets **Sales** and **Practice**; the summary box in A16:B22 and the crop table in D16:E19 on Sales). Trainer copy on USB.
- Class laptop setup done (see the overview): **Formula syntax: Excel A1**. Check one laptop before class: type `=Practice!B1` in an empty cell. It must show **45**, not `#NAME?`.
- **Paper:** an exercise book with 4 pages, and sticky notes or paper strips to make **tabs** on the page edges (or a ring binder with dividers). Coloured pens. A "contents page" written at the front of the book.
- Handouts: spreadsheet basics section 14; formula cheat sheet section 9.

**The Prices tab** (learners make it in step B; practice prices, not real market prices):

| | A | B |
|---|---|---|
| 1 | Crop | Price per kg |
| 2 | Maize | 45 |
| 3 | Beans | 130 |
| 4 | Tomatoes | 55 |
| 5 | Cassava | 30 |
| 6 | Groundnuts | 150 |

Keep it exactly like this: Session 8 (lookups) and Session 12 (drop-down lists) use it.

## Timed plan

| Time | What happens |
|---|---|
| 0-10 min | Paper: the co-op file with tabbed pages and a contents page. Why one table per page? |
| 10-20 min | Hands on A: tour the tab bar; Ctrl+Page Down / Page Up. |
| 20-35 min | Hands on B: add, rename and colour tabs; type the Prices tab. |
| 35-45 min | Hands on C: move, copy, delete (and undo). |
| 45-65 min | Hands on D: formulas that reach another tab; rename and delete tests; Calc's own address style. |
| 65-82 min | Hands on E: links: Ctrl+K, `HYPERLINK()`, the Contents tab. |
| 82-90 min | Check, homework. |

## Trainer script

**One book, many pages:**

> "Look at the co-op's box file. It has dividers: one part for members, one part for payments, one part for prices. You do not write the prices in the middle of the members list. Each thing has **its own page**."

> "A Calc file is the same. The whole file is a **workbook**. Each page is a **sheet**. At the bottom of the screen you see a small **tab** for each sheet, like the paper tabs on the dividers. Click a tab and you open that page."

**One table per tab:**

> "The rule is: **one table per tab**. Sales on the Sales tab. Prices on the Prices tab. Totals on a Summary tab. When each table has its own page, sorting, filtering and pivot tables never mix two tables up. And everybody knows where to look."

**Reaching across to another tab:**

> "A formula can look at another page. We write the **tab name**, an **exclamation mark**, then the cell: `Prices!B2`. Say it: 'Prices page, cell B2'. Like telling a friend: 'Look in the price book, line 2'."

> "When the price changes on the Prices tab, every formula that looks at `Prices!B2` changes too. You write the price **once**, in **one place**."

**Calc's own way of writing it:**

> "Our laptops are set to write addresses like Excel and Google Sheets: `Prices!B2`. LibreOffice also has its own way: `$Prices.B2`, with a dot instead of the `!`. It is the same cell, written in another style, like writing a date as 22/12 or 12-22. If you see the dot style on another computer, do not worry. Click the cells and Calc writes the address in its own style."

**Links:**

> "A link is a signpost. Click it, and you jump: to another tab, or to a web page. A **Contents** tab is the signboard at the gate of the market: it lists every section and points the way."

## Hands-on activity (step by step)

⟳ = change the person at the keyboard.

**A. Tour the tab bar (10 min)**

1. Open `market-sales.ods`. Look at the **bottom left** of the window: the tabs **Sales** and **Practice**.
2. Click **Practice**. Click **Sales**. The page changes; the file is the same.
3. Keyboard: press **Ctrl+Page Down** → next tab (Practice). **Ctrl+Page Up** → back (Sales). On small laptops the keys may be **Ctrl+Fn+↓** and **Ctrl+Fn+↑**: look for "PgDn" and "PgUp" printed on the arrow keys.
4. Right-click the **Sales** tab. Read the menu together: **Insert Sheet..., Delete Sheet..., Rename Sheet..., Move or Copy Sheet..., Tab Color...** Press **Esc** to close it.
5. Find the **+** button to the left of the tabs. It adds a new sheet. (We use the right-click menu today, because it lets us choose the name and the place.)

⟳

**B. Add, rename, colour (15 min)**

1. Right-click **Sales** → **Insert Sheet...** → Position: **After current sheet** → Name: `Prices` → **OK**.
2. On **Prices**, type the Prices table from Materials in **A1:B6**. Make row 1 bold.
3. Right-click **Prices** → **Insert Sheet...** → **After current sheet** → Name: `Summary` → **OK**.
4. Add one more: right-click **Sales** → **Insert Sheet...** → **Before current sheet** → Name: `Contents` → **OK**. Contents is now the first tab.
5. **Rename practice:** double-click the **Summary** tab (or right-click → **Rename Sheet...**), type `Totals`, **OK**. Then rename it back to `Summary`.
6. **Colour:** right-click **Sales** → **Tab Color...** → choose green → **OK**. Prices: orange. Summary: blue. Contents: yellow. Practice: grey.
7. Rule for names: short, one word, no spaces: `Sales`, `Prices`, `Summary`. Calc does not allow some signs in a tab name, such as `[ ] * ? : / \`.

⟳

**C. Move, copy, delete (10 min)**

1. **Move:** drag the **Practice** tab with the mouse to the far right (after Summary). Let go when the small arrow is in the right place.
   - No mouse grip? Right-click **Practice** → **Move or Copy Sheet...** → Action: **Move** → Insert before: **- move to end position -** → **OK**.
2. **Copy:** right-click **Sales** → **Move or Copy Sheet...** → Action: **Copy** → Insert before: **- move to end position -** → New name: `Sales_2` (Calc suggests this name) → **OK**. A full copy of Sales appears at the end.
   - Say: "A copy is useful before you try something risky."
3. **Delete:** right-click **Sales_2** → **Delete Sheet...** → **Yes**. It is gone.
4. **Undo:** press **Ctrl+Z**. Sales_2 comes back. Delete it again; this time leave it deleted.
5. The tabs now read, left to right: **Contents, Sales, Prices, Summary, Practice**.
6. **Ctrl+S.**

> "Deleting a tab is like tearing a page out of the book. Ctrl+Z can bring it back only **straight away**, before you close the file. Copy first if you are not sure."

⟳

**D. Formulas that reach another tab (20 min)**

On **Summary**, type the labels in column A and the formulas in column B:

| Cell | Label (A) | Formula (B) | Answer |
|---|---|---|---|
| A1 | `Market sales summary` (bold) | | |
| A3 / B3 | `Total money` | `=SUM(Sales!E2:E13)` | **21500** |
| A4 / B4 | `Number of sales` | `=COUNT(Sales!E2:E13)` | **12** |
| A5 / B5 | `Biggest sale` | `=MAX(Sales!E2:E13)` | **3250** |
| A6 / B6 | `Total kg` | `=SUM(Sales!C2:C13)` | **345** |
| A7 / B7 | `Maize price today` | `=Prices!B2` | **45** |
| A8 / B8 | `100 kg maize at today's price` | `=100*Prices!B2` | **4500** |
| A9 / B9 | `Crops on the price list` | `=COUNTA(Prices!A2:A6)` | **5** |

1. **Type B3 by clicking** (the easy way): click **B3**, type `=SUM(`, click the **Sales** tab, drag over **E2:E13**, type `)`, press **Enter**. Calc jumps back to Summary and writes `=SUM(Sales!E2:E13)` for you. Click B3 and read it in the formula bar.
2. Type the others. For B7, type `=` then click the **Prices** tab, click **B2**, press **Enter**.
3. **One price, one place:** go to **Prices**, change Maize **B2** to `50`. Go back to Summary (Ctrl+Page Down): B7 is **50**, B8 is **5000**. Change B2 back to `45`.
4. **Rename test:** rename the **Prices** tab to `PriceList`. Go to Summary and click **B7**: the formula now says `=PriceList!B2`. Calc changed the formula for you. Rename it back to `Prices`.
   - If a tab name has a space, the formula puts it in single quotes: `='Price List'!B2`. Easier: no spaces in tab names.
5. **Delete test (on a copy):** copy the **Prices** tab (Move or Copy Sheet → Copy → name `Prices_2`). On Summary, in **B11**, type `=Prices_2!B2` → **45**. Now delete the **Prices_2** tab. B11 shows **#REF!**: the page it pointed at is gone. Delete B11.
6. **Calc's own style (trainer demo on the projector, 3 min):** **Tools > Options > LibreOffice Calc > Formula** → Formula syntax: **Calc A1** → **OK**. Click Summary **B3**: the formula bar now shows `=SUM($Sales.E2:E13)`. Same formula, same answer, Calc's own writing. Switch back to **Excel A1** → **OK**.
   - With Excel A1 on, typing `=$Prices.B2` gives `#NAME?`. With Calc A1 on, typing `=Prices!B2` gives `#NAME?`. Clicking the cells always works.
7. **Ctrl+S.**

⟳

**E. Links and the Contents tab (17 min)**

1. Go to **Contents**. Type: **A1** `Market sales workbook` (bold). **A3** `Tab`, **B3** `What is on it`.
2. **A link to another tab with Ctrl+K:**
   1. Click **A4**. Press **Ctrl+K** (or **Insert > Hyperlink...**).
   2. On the left, click **Document**.
   3. Leave **Path** empty (empty means "this file").
   4. Next to **Target**, click the **Target in Document** button. A small window lists the **Sheets**. Click **Sales**, then **Apply**, then **Close**. The Target box now shows `Sales`.
   5. Under **Further Settings**, **Text:** `Sales`.
   6. Click **OK** (some versions: **Apply**, then **Close**). A4 shows **Sales** as a link.
   7. In **B4** type `Every sale: date, crop, kg, price, buyer, paid`.
3. **Follow the link:** hold **Ctrl** and click **Sales** in A4. You jump to the Sales tab. (In Calc a plain click only selects the cell; **Ctrl+click** follows the link. Excel and Google Sheets follow it with a plain click.)
4. **The same with a formula:** in **A5** type `=HYPERLINK("#Prices.A1","Prices")`, Enter. In **B5** type `Today's price for each crop`.
   - `HYPERLINK(where, text to show)`. The `#` means "inside this file". `Prices.A1` means "tab Prices, cell A1".
   - Ctrl+click it: you jump to Prices.
5. Add the rest:
   - **A6** `=HYPERLINK("#Summary.A1","Summary")`, **B6** `Totals worked out from the other tabs`.
   - **A7** `=HYPERLINK("#Practice.A1","Practice")`, **B7** `Practice for $ and errors`.
6. **A live number on Contents:** in **A9** type `Number of sales`, in **B9** `=COUNT(Sales!E2:E13)` → **12**.
7. **A link to a web page:** click **A11**. **Ctrl+K** → on the left click **Internet** → **URL:** `https://www.libreoffice.org` → **Text:** `LibreOffice website` → **OK**. It opens in the browser only when someone Ctrl+clicks it and there is internet. We do not need to open it today.
8. **A way back:** on **Prices**, click **D1** and type `=HYPERLINK("#Contents.A1","Back to Contents")`. Do the same on **Summary** in **D1**. On **Sales**, put it in **I1** (column H stays free for Session 11).
9. Test every link with **Ctrl+click**. **Ctrl+S.**

> "Now a visitor who opens our file sees the Contents tab first, with signposts to every page. Like the signboard at the market gate."

**Excel differences:** add a tab with the **+** next to the tabs; right-click a tab for **Rename, Tab Color, Move or Copy, Delete**. Other-tab addresses are the same: `Prices!B2`. **Ctrl+K** → **Place in This Document** → choose the sheet. `HYPERLINK` uses `!`: `=HYPERLINK("#Prices!A1","Prices")`. A plain click follows a link.
**Google Sheets differences:** **+** at the bottom left adds a sheet; right-click a tab for **Rename, Change color, Duplicate, Delete, Move left/right**. Other-tab addresses: `Prices!B2`. **Ctrl+K** → **Sheets and named ranges** → choose the sheet. (Its `HYPERLINK` needs the sheet's own web link, so use Ctrl+K there.)

## Paper fallback

1. **The tabbed book:** each group takes an exercise book and sticks paper tabs on the edges of 4 pages: **Contents** (yellow), **Sales** (green), **Prices** (orange), **Summary** (blue). One table per page: copy 4 sales onto Sales, the 5 prices onto Prices.
2. **Reaching across:** on Summary, write `Maize price today = Prices!B2`. A learner "is the formula": opens the book at the Prices tab, finds line 2, column B, reads **45**, comes back and writes 45.
3. **One price, one place:** the trainer crosses out 45 on Prices and writes 50. "Which pages must change?" Only the Summary line that points at Prices!B2. In Calc it happens by itself.
4. **Tearing out a page:** take a photocopy of the Prices page and tear it out. "Summary says: look at the Prices page. Where is it?" That is `#REF!`.
5. **The contents page:** on the first page write the list of tabs with the page numbers, like a book. Learners "follow the link": point at a line, open the book at that tab.

## Check for understanding

| # | Question / task | Answer |
|---|---|---|
| 1 | "What is the difference between a workbook and a sheet?" | The workbook is the whole file; a sheet is one page (one tab) in it. |
| 2 | "Why one table per tab?" | Each table stays whole and easy to find; sorting, filters and pivots do not mix two tables. |
| 3 | Practical: "Go to the next tab without the mouse." | **Ctrl+Page Down** (back: **Ctrl+Page Up**). |
| 4 | "What does `=Prices!B2` mean? What is the answer?" | Cell B2 on the tab called Prices: **45**. |
| 5 | "On another computer you see `=$Prices.B2`. Is it wrong?" | No. It is the same cell, written in Calc's own style (Calc A1 setting). |
| 6 | "You rename Prices to PriceList. What happens to `=Prices!B2`?" | Calc changes it to `=PriceList!B2` and it still works. |
| 7 | "You delete a tab that a formula uses. What do you see?" | `#REF!`. Undo with Ctrl+Z at once. |
| 8 | Practical: "Add a Ctrl+K link on Contents that jumps to Summary." | Ctrl+K → Document → Target in Document → Summary → Text `Summary` → OK; Ctrl+click works. |
| 9 | "Write a formula link to the Sales tab." | `=HYPERLINK("#Sales.A1","Sales")` |
| 10 | "How do you follow a link in Calc?" | Hold **Ctrl** and click it. |

## Homework / practice

- Look at a real record book at home, church, school or the co-op. Does it have separate parts (pages or dividers)? Write a contents page for it: the name of each part and what is on it.
- Practice exercises handout, **Set D**.

## Trainer tips

- **Check the setting first.** If a learner gets `#NAME?` for `=Prices!B2`, that laptop has Calc A1 syntax. Fix it in **Tools > Options > LibreOffice Calc > Formula**, or let the learner click the cells (clicking works with both settings).
- **Ctrl+Page Down on small laptops:** many have no separate Page Up / Page Down keys. Show the **Fn** key, or let learners click the tabs.
- **Too many tabs to see:** the small arrows at the left of the tab bar scroll the tabs. Right-clicking those arrows (in Calc) shows a list of all tabs.
- **Deleting the wrong tab** is the scariest mistake. Teach Ctrl+Z at once, and "copy first, then experiment".
- **Links in Calc need Ctrl+click.** This is a safety setting (**Tools > Options > LibreOffice > Security > Options**). Leave it on.
- **`HYPERLINK` inside the file:** Calc writes the place with a dot, `"#Prices.A1"`; Excel writes `"#Prices!A1"`. In our test, Calc 24.2 also understood `"#Prices!A1"`. Test both on your class laptops before the session, and teach the one that works. Ctrl+K always works, because the dialog writes the target for you.
- **Do not put links or extra cells on tabs that will become CSV files** (the co-op Members and Contributions tabs in Session 13). Every filled cell becomes part of the CSV.
- Separators: some Calc language settings need `;`: `=HYPERLINK("#Prices.A1";"Prices")`. See the overview, "Class laptop setup".
- Link forward: Session 7 builds the co-op ledger with a **Members** tab and a **Contributions** tab, and its formulas reach across tabs all the time. Session 13 adds a Contents tab to the co-op ledger.
