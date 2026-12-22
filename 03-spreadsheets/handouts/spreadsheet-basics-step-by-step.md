# Spreadsheets: Step by Step

*Print in large font (at least 14 pt).*

See also: [Formula cheat sheet](formula-cheat-sheet.md) · [Practice exercises](practice-exercises-with-answers.md)

The steps are for **LibreOffice Calc** (free, works without internet). Excel and Google Sheets are in the small boxes.

---

## 1. The parts of the screen

| Name | Where | Like |
|---|---|---|
| **Column** | goes **down**, has a **letter**: A, B, C… | a pillar |
| **Row** | goes **across**, has a **number**: 1, 2, 3… | a line in the sales book |
| **Cell** | where a row and a column meet | one box, one thing |
| **Cell address** | letter + number: `B3` | a plot number |
| **Name Box** | top left, shows the address of the cell you clicked | |
| **Formula bar** | long box at the top, shows what is **really** in the cell | |
| **Sheet tabs** | at the bottom: `Sales`, `Members`… | pages of a file |

Open Calc: press **Super / Windows**, type `calc`, click **LibreOffice Calc**.

---

## 2. Addresses

- **Letter first, then number:** `B3`, not `3B`.
- `B2:B13` = from B2 **down to** B13.
- `A1:G13` = the box from A1 to G13 (the whole table).
- Go to a cell: click the **Name Box**, type `H20`, press **Enter**.
- Back to the start: **Ctrl+Home**.

---

## 3. Typing: text, numbers, dates

| You type | Calc puts it | It is |
|---|---|---|
| `Maize` | on the **left** | text |
| `50` | on the **right** | number |
| `2026-01-05` | on the **right** | date (a number of days inside) |

- **Move:** **Tab** = right · **Enter** = down · arrows.
- **Dates:** always **year-month-day**: `2026-01-05`.
- **Phone numbers and member numbers are TEXT.**
  - Quick: type `'` first: `'0700000101`.
  - Whole column: click the column letter → right-click → **Format Cells... > Numbers > Category: Text** → **OK**. Then type.
- **Fix a mistake:** click the cell, type again, **Enter**. Or **Ctrl+Z** (undo).

---

## 4. Formulas

1. Click the cell for the answer.
2. Type **`=`**
3. Type the sum with **addresses**: `=C2*D2`
4. Press **Enter**.

| Sign | Means |
|---|---|
| `+` | add |
| `-` | take away |
| `*` | times |
| `/` | divide |
| `( )` | do first |

- **Cell** shows the answer. **Formula bar** shows the formula.
- Change a number → the answer changes by itself.
- Tip: type `=`, then **click** the cells instead of typing addresses.

---

## 5. Make it readable

| To do | Steps |
|---|---|
| Bold | select → **Ctrl+B** |
| Colour | select → paint bucket (Background Color) |
| Lines | select → **Borders** button → All Borders |
| Wider column | double-click the line between two column letters |
| 2,000 | select → right-click → **Format Cells... > Numbers > Number** → tick **Thousands separator** |
| Rename sheet | double-click the tab at the bottom → type the name |
| New sheet | right-click a tab → **Insert Sheet...** |

> **Excel:** these are on the **Home** tab. **Google Sheets:** on the toolbar and the **Format** menu.

---

## 6. Save

| Type | When | How |
|---|---|---|
| `.ods` | our normal file (keeps everything) | **Ctrl+S** |
| `.xlsx` | to share with Excel users | **File > Save As...** → type **Excel 2007-365** → **Use Excel 2007-365!** |
| `.csv` | to move data to a database (topic 04) | see section 13 |

Save often: **Ctrl+S**. Keep files in **Documents/spreadsheets**.

---

## 7. Copy a formula: the fill handle and `$`

1. Click the cell with the formula.
2. Find the **small square** at the bottom right of the cell.
3. Drag it down (or **double-click** it).

`=C2*D2` copied down becomes `=C3*D3`, `=C4*D4`… (relative).

**Pin a cell with `$`:** `=A4*$B$1` → every row uses **B1** (the price board).
- `$B$1` pin both · `$A2` pin column · `B$1` pin row.
- Calc: **Shift+F4** cycles the `$`. Excel and Sheets: **F4**.

> **No mouse grip?** Copy the cell (**Ctrl+C**), select the cells below, paste (**Ctrl+V**).

---

## 8. Sort

1. Select the **whole table**: `A1:G13`.
2. **Data > Sort...**
3. Sort Key 1: choose the column (for example **Total**), **Ascending** (small → big) or **Descending** (big → small).
4. **Options** tab: **Range contains column labels** ✓.
5. **OK**.

⚠ Never sort one column alone. If Calc asks, click **Extend selection**.

> **Excel:** Data > Sort, tick **My data has headers**. **Sheets:** Data > Sort range > Advanced.

---

## 9. Filter and freeze

**Filter (show only some rows):**
1. Click **A1** → **Data > AutoFilter**.
2. Click the arrow in a heading → untick **All** → tick what you want → **OK**.
3. Off: **Data > AutoFilter** again.

Hidden rows are **not deleted**. `SUM` still counts them. `=SUBTOTAL(9,E2:E13)` counts only what you see.

**Freeze the heading row:** **View > Freeze Cells > Freeze First Row**.

> **Excel:** Data > Filter; View > Freeze Panes > Freeze Top Row. **Sheets:** Data > Create a filter; View > Freeze > 1 row.

---

## 10. Charts

1. Select a small table with labels and numbers (for example `D16:E19`: Crop, Total money).
2. **Insert > Chart...**
3. Choose the type → **Finish**.
4. Click outside the chart when done.

| Question | Chart |
|---|---|
| Which is bigger? (maize vs beans) | **Column** (bars) |
| What share of the whole? | **Pie** |
| Going up or down over time? | **Line** |

---

## 11. Pivot table (summary by month and crop)

1. Add a helper column **H** `Month`: `=TEXT(A2,"yyyy-mm")`, fill down.
2. Select `A1:H13` → **Insert > Pivot Table...** → **Current selection** → **OK**.
3. Drag **Month** to **Row Fields**, **Crop** to **Column Fields**, **Total** to **Data Fields** (Sum) → **OK**.
4. After changing data: right-click the pivot → **Refresh**.

> **Excel:** Insert > PivotTable. **Sheets:** Insert > Pivot table.

---

## 12. Rules and colours

**Drop-down list:** select the cells → **Data > Validity...** → Allow: **List** → type each item on its own line (`Maize`, `Beans`, `Tomatoes`) → **OK**.

**Number limit:** **Data > Validity...** → Allow: **Whole Numbers** → between `1` and `1000` → **Error Alert** tab: tick, write a message → **OK**.

**Colour rule:** select the cells → **Format > Conditional > Condition...** → `Cell value is` `equal to` `"No"` → Apply Style: **Bad** (red) → **OK**.

⚠ Pasting can go around the rules. A database (topic 04) does not let that happen.

> **Excel:** Data > Data Validation; Home > Conditional Formatting. **Sheets:** Data > Data validation; Format > Conditional formatting.

---

## 13. CSV: a plain list for other programs

A **CSV** file is only text: one line per row, commas between the values. No formulas, no colours, **only one sheet**.

```
member_no,full_name,village,phone,joined
M001,Amina Okello,Riverside,0700000101,2024-01-15
```

**Save as CSV:**
1. Click the sheet tab you want (only that sheet is saved).
2. **File > Save As...** → File type **Text CSV (.csv)** → name → **Save** → **Use Text CSV Format!**
3. Character set **Unicode (UTF-8)**, Field delimiter `,`, String delimiter `"` → **OK**.
4. Close it. Keep working in your `.ods` file.

**Open a CSV safely:** in the **Text Import** window, click the **phone** and **member_no** columns and set **Column type: Text**, so the `0` stays.

**Look inside a CSV:** right-click → **Open With** → **Text Editor** (or Notepad).

> **Excel:** Save As → **CSV UTF-8 (Comma delimited)**. **Sheets:** File > Download > Comma-separated values.

---

## 14. Sheet tabs and links

**One table per tab.** The tabs are at the bottom left: `Contents`, `Sales`, `Prices`, `Summary`…

| To do | Steps |
|---|---|
| Next tab / tab before | **Ctrl+Page Down** / **Ctrl+Page Up** (small laptops: with **Fn**) |
| Add a tab | right-click a tab → **Insert Sheet...** → before or after, name → **OK** (or the **+** button) |
| Rename | double-click the tab → type the name → **OK** |
| Colour | right-click the tab → **Tab Color...** |
| Move | drag the tab left or right (or right-click → **Move or Copy Sheet...** → **Move**) |
| Copy | right-click → **Move or Copy Sheet...** → **Copy** → new name → **OK** |
| Delete | right-click → **Delete Sheet...** → **Yes**. Undo at once: **Ctrl+Z** |

Names: short, one word, no spaces: `Sales`, `Prices`, `Summary`.

**A cell on another tab:** `=Prices!B2` means "tab Prices, cell B2". Easiest: type `=`, **click the tab**, click the cell, press **Enter**.
- Calc's own setting (Calc A1) writes the same cell as `$Prices.B2`. Same cell, another style.
- Rename a tab: formulas follow. Delete a tab: formulas show `#REF!`.

**Links:**
- **Ctrl+K** → **Document** → **Target in Document** → choose the tab → **Apply**, **Close** → Text → **OK**.
- **Ctrl+K** → **Internet** → URL `https://…` → Text → **OK** (a web page).
- Formula: `=HYPERLINK("#Prices.A1","Prices")`.
- **Follow a link in Calc: hold Ctrl and click.**
- A **Contents** tab at the front lists every tab with a link to it.

> **Excel:** right-click a tab for Rename, Tab Color, Move or Copy, Delete; Ctrl+K → **Place in This Document**; `=HYPERLINK("#Prices!A1","Prices")`. **Sheets:** right-click a tab for Rename, Change color, Duplicate, Delete; Ctrl+K → **Sheets and named ranges**.
