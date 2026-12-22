# Formula Cheat Sheet

*Print in large font (at least 14 pt). Keep it next to the laptop.*

See also: [Spreadsheet basics step by step](spreadsheet-basics-step-by-step.md) · [Practice exercises](practice-exercises-with-answers.md)

---

## How to read this sheet

- Every formula starts with **`=`**.
- **Words** go in `"double quotes"`. **Numbers** do not.
- `B2:B13` means "from B2 down to B13".
- `$B$1` means "always B1, even when copied".
- `Prices!A2` means "cell A2 on the sheet called Prices".
- If your computer shows `;` instead of `,` in formulas, type `;` where this sheet has `,`.

**The examples use our class files:**

- **Sales** sheet: A Date, B Crop, C Kg, D Price per kg, E Total, F Buyer, G Paid. Rows 2-13. Total of all sales = 21500.
- **Members** sheet: A member_no, B full_name, C village, D phone, E joined. Rows 2-9 (M001-M008).
- **Contributions** sheet: A contribution_id, B member_no, C paid_on, D amount, E method. Rows 2-16.
- **Prices** sheet: Maize 45, Beans 130, Tomatoes 55, Cassava 30, Groundnuts 150 (A2:B6).

All numbers are practice numbers for this course.

---

## 1. Maths

| Formula | What it does | Example | Result |
|---|---|---|---|
| `+ - * /` | add, take away, times, divide | `=50*40` | 2000 |
| `( )` | do this part first | `=(50+30)*40` | 3200 |
| `%` | percent | `=5000*2%` | 100 |
| `SUM` | add a range | `=SUM(E2:E13)` | 21500 |
| `AVERAGE` | the middle value (total ÷ how many) | `=AVERAGE(E2:E13)` | 1791.67 |
| `MIN` | smallest | `=MIN(E2:E13)` | 900 |
| `MAX` | biggest | `=MAX(E2:E13)` | 3250 |
| `COUNT` | how many **numbers** | `=COUNT(E2:E13)` | 12 |
| `COUNTA` | how many cells are **not empty** | `=COUNTA(B2:B13)` | 12 |
| `ROUND` | round to some places | `=ROUND(1234.567,2)` | 1234.57 |
| | 0 places = whole number | `=ROUND(1234.567,0)` | 1235 |
| `ROUNDUP` | always round up | `=ROUNDUP(5600/6,0)` | 934 |
| `ROUNDDOWN` | always round down | `=ROUNDDOWN(5600/6,0)` | 933 |
| `QUOTIENT` | how many whole times | `=QUOTIENT(345,50)` | 6 (full 50 kg sacks) |
| `MOD` | what is left over | `=MOD(345,50)` | 45 (kg left) |
| `SUBTOTAL` | sum of **visible** rows only (after a filter) | `=SUBTOTAL(9,E2:E13)` with only Maize showing | 9450 |

**Signs for comparing:** `=` equal · `<>` not equal · `>` more than · `<` less than · `>=` more than or equal · `<=` less than or equal.

**`$` pins:** `$B$1` = pin both · `$A2` = pin the column only · `B$1` = pin the row only. Press **Shift+F4** (Calc) or **F4** (Excel, Sheets) to cycle.

---

## 2. Logic (decisions)

| Formula | What it does | Example | Result |
|---|---|---|---|
| `IF` | if yes … if no … | `=IF(E2>=2000,"Big sale","Small sale")` (E2 = 2000) | Big sale |
| nested `IF` | three groups | `=IF(E2>=2500,"Large",IF(E2>=1500,"Medium","Small"))` | Medium |
| `IFS` | many tests in a list, first true wins | `=IFS(E13>=2500,"Large",E13>=1500,"Medium",TRUE(),"Small")` (E13 = 3250) | Large |
| `AND` | **all** tests must be true | `=IF(AND(B2="Maize",G2="Yes"),"OK","Check")` | OK |
| `OR` | **one** true test is enough | `=IF(OR(G4="No",C4<20),"Follow up","Fine")` | Follow up |
| `NOT` | turns true into false | `=NOT(G2="No")` | TRUE |
| `IFERROR` | if there is an error, show this instead | `=IFERROR(10/0,"No kg")` | No kg |

IFS needs LibreOffice 5.2+, Excel 2019+ / Microsoft 365, or Google Sheets.

---

## 3. Conditional totals (count and add **some** rows)

| Formula | What it does | Example | Result |
|---|---|---|---|
| `COUNTIF(where, what)` | count rows that match | `=COUNTIF(B2:B13,"Maize")` | 5 |
| | with a sign | `=COUNTIF(E2:E13,">1500")` | 7 |
| `SUMIF(where, what, add)` | add the rows that match | `=SUMIF(B2:B13,"Maize",E2:E13)` | 9450 |
| | money still owed | `=SUMIF(G2:G13,"No",E2:E13)` | 4200 |
| `SUMIFS(add, where1, what1, where2, what2)` | add with **many** conditions. **Add column first!** | `=SUMIFS(E2:E13,B2:B13,"Maize",G2:G13,"Yes")` | 6500 |
| `COUNTIFS(where1, what1, where2, what2)` | count with many conditions | `=COUNTIFS(F2:F13,"Rose's Shop",G2:G13,"Yes")` | 4 |
| `AVERAGEIFS(average, where, what)` | average of the rows that match | `=AVERAGEIFS(D2:D13,B2:B13,"Maize")` | 44 |
| dates between | two conditions on one column | `=SUMIFS(E2:E13,A2:A13,">="&DATE(2026,2,1),A2:A13,"<"&DATE(2026,3,1))` | 6950 |
| other sheet | per member | `=SUMIF(Contributions!B2:B16,"M001",Contributions!D2:D16)` | 1500 |
| wildcard `*` | "starts with J" | `=COUNTIF(Members!B2:B9,"J*")` | 2 |

These ignore capitals (`"maize"` finds `Maize`) but **not** extra spaces.

---

## 4. Lookups (find it in another list)

| Formula | What it does | Example | Result |
|---|---|---|---|
| `VLOOKUP(find, table, column, FALSE)` | find in the **first** column of a table, bring back from another column | `=VLOOKUP("Beans",Prices!$A$2:$B$6,2,FALSE)` | 130 |
| | name from member number | `=VLOOKUP("M004",Members!$A$2:$E$9,2,FALSE)` | Peter Phiri |
| | **trap:** without `FALSE` (or with `TRUE`) on an unsorted list | `=VLOOKUP("Cassava",Prices!$A$2:$B$6,2,TRUE)` | 130 in Calc (wrong! Cassava is 30) |
| `VLOOKUP(…, TRUE)` | the one good use: a table of **steps** sorted small to big (fees) | `=VLOOKUP(7500,Fees!$A$2:$B$5,2,TRUE)` | 50 (practice fee table) |
| `MATCH(find, list, 0)` | the **position** in a list | `=MATCH("Esther Njeri",Members!$B$2:$B$9,0)` | 7 |
| `INDEX(list, position)` | what is at that position | `=INDEX(Members!$A$2:$A$9,7)` | M007 |
| `INDEX` + `MATCH` | look up in any direction (also to the left) | `=INDEX(Prices!$B$2:$B$6,MATCH("Tomatoes",Prices!$A$2:$A$6,0))` | 55 |
| `XLOOKUP(find, look in, bring back)` | modern lookup, exact by default | `=XLOOKUP("Esther Njeri",Members!$B$2:$B$9,Members!$A$2:$A$9)` | M007 |
| | with "not found" message | `=XLOOKUP("Rice",Prices!$A$2:$A$6,Prices!$B$2:$B$6,"Not in list")` | Not in list |
| `IFERROR` + `VLOOKUP` | friendly message | `=IFERROR(VLOOKUP("Rice",Prices!$A$2:$B$6,2,FALSE),"Not in list")` | Not in list |

XLOOKUP needs **LibreOffice Calc 24.8+**, **Excel 2021 / Microsoft 365**, or **Google Sheets**. Check your version: **Help > About**.

---

## 5. Text (cleaning names and numbers)

| Formula | What it does | Example | Result |
|---|---|---|---|
| `TRIM` | remove extra spaces (front, back, double) | `=TRIM("  john   banda ")` | `john banda` |
| `PROPER` | First Letter Big | `=PROPER("JOHN BANDA")` | John Banda |
| `PROPER(TRIM(…))` | the cleaning pair | `=PROPER(TRIM("  john   banda "))` | John Banda |
| `UPPER` | ALL BIG | `=UPPER("John Banda")` | JOHN BANDA |
| `LOWER` | all small | `=LOWER("JOHN BANDA")` | john banda |
| `LEN` | how many characters (spaces count) | `=LEN("0700000105")` | 10 |
| | a phone that lost its 0 | `=LEN("700000105")` | 9 |
| `LEFT` | first letters | `=LEFT("0700000105",4)` | 0700 |
| `RIGHT` | last letters | `=RIGHT("0700000105",3)` | 105 |
| `MID(text, start, how many)` | letters from the middle | `=MID("M004",2,3)` | 004 |
| `&` | join text | `="M"&TEXT(5,"000")` | M005 |
| `CONCAT` | join text | `=CONCAT("M","004")` | M004 |
| `TEXTJOIN(between, skip empty, range)` | join a list with a separator | `=TEXTJOIN(", ",TRUE,Members!B2:B4)` | Amina Okello, John Banda, Grace Mwangi |
| `EXACT` | same, **capitals counted** | `=EXACT("John","JOHN")` | FALSE |

**Capitals:** `="John"="JOHN"` is TRUE in Excel and Google Sheets, but FALSE in a LibreOffice `.ods` file (setting: Tools > Options > LibreOffice Calc > Calculate > Case sensitive). COUNTIF, SUMIF and VLOOKUP ignore capitals everywhere. Databases are different again (topic 04). **Clean first.**

CONCAT and TEXTJOIN need LibreOffice 5.2+, Excel 2019+ / Microsoft 365, or Google Sheets.

---

## 6. Dates

Type dates as **year-month-day**: `2026-12-22`. Inside, a date is a number of days, so you can add and subtract days. Examples use "today" = **2026-12-22** (a Tuesday) typed in a cell.

| Formula | What it does | Example | Result |
|---|---|---|---|
| `TODAY()` | today's date (changes every day) | `=TODAY()` | today |
| `DATE(y, m, d)` | make a date | `=DATE(2026,2,1)` | 2026-02-01 |
| date − date | days between | `=DATE(2027,1,12)-DATE(2026,12,22)` | 21 |
| date + days | a later date | `=DATE(2026,12,22)+21` | 2027-01-12 (next vaccination) |
| `DATEDIF(start, end, "d"/"m"/"y")` | days, whole months or whole years between | `=DATEDIF(DATE(2024,3,10),DATE(2026,12,22),"m")` | 33 |
| | | same with `"y"` | 2 |
| `EDATE(start, months)` | same day, some months later | `=EDATE(DATE(2026,10,1),6)` | 2027-04-01 (loan due) |
| | month end handled | `=EDATE(DATE(2026,8,31),6)` | 2027-02-28 |
| `EOMONTH(date, 0)` | last day of the month | `=EOMONTH(DATE(2026,12,22),0)` | 2026-12-31 |
| `WEEKDAY(date)` | day number, 1 = Sunday | `=WEEKDAY(DATE(2026,12,22))` | 3 (Tuesday) |
| `WEEKDAY(date, 2)` | day number, 1 = Monday | `=WEEKDAY(DATE(2026,12,22),2)` | 2 |
| `TEXT(date, "yyyy-mm")` | write the month | `=TEXT(DATE(2026,1,5),"yyyy-mm")` | 2026-01 |
| `TEXT(date, "dddd")` | write the day name | `=TEXT(DATE(2026,12,22),"dddd")` | Tuesday |

If a date answer shows as a strange number (46378) or a day count shows as a date: **Format > Cells** and choose **Date** or **Number**.

**Loan (simple practice model, flat interest):** 5000 at 2% a month for 6 months → interest `=5000*2%*6` = 600 → total 5600 → monthly `=ROUNDUP(5600/6,0)` = 934. Real lenders may calculate differently: read the real loan terms.

---

## 7. Dynamic arrays (one formula, many answers)

These "spill" their answers into the cells below and to the right. Keep those cells **empty**.

| Formula | What it does | Example | Result |
|---|---|---|---|
| `UNIQUE` | each item once | `=UNIQUE(B2:B13)` | Maize, Beans, Tomatoes |
| `SORT` | sorted list | `=SORT(UNIQUE(B2:B13))` | Beans, Maize, Tomatoes |
| `FILTER(table, test)` | only the rows that pass | `=FILTER(A2:G13,G2:G13="No")` | 3 rows: 19 Jan maize 1200, 16 Feb tomatoes 1250, 16 Mar maize 1750 |
| `SORT(…, column, -1)` | biggest first | `=SORT(FILTER(A2:G13,G2:G13="No"),5,-1)` | the same rows: 1750, 1250, 1200 |

Needs **LibreOffice Calc 24.8+**, **Excel 2021 / Microsoft 365**, or **Google Sheets**. Older programs: use AutoFilter and pivot tables instead.

---

## 8. Errors: what they mean, how to fix

| You see | It means | Fix |
|---|---|---|
| `#DIV/0!` | divided by 0 or by an empty cell | check the cell you divide by; or `IFERROR` |
| `#N/A` | the thing you looked for is not in the list | check spelling and spaces; add it to the list; `FALSE` in VLOOKUP; `IFERROR` |
| `#VALUE!` | maths with text (a word, or a number stored as text) | make sure the cells hold numbers (they sit on the right) |
| `#NAME?` | unknown name: function spelled wrong, or a word without quotes | `SUMM` → `SUM`; `Maize` → `"Maize"`; in Calc, other-sheet addresses need Excel A1 syntax |
| `#REF!` | the cell the formula used was deleted | Ctrl+Z, or write the formula again |
| `#SPILL!` | (Excel) the cells where answers should spill are not empty | clear those cells |
| `###` | not an error: the column is too narrow | widen the column |
| `Err:508` | (Calc) brackets do not match | count the brackets |
| `Err:502` | (Calc) a value is not allowed | read the status bar at the bottom |

**Most common mistakes:** no `=` at the start · `x` instead of `*` · missing quotes · missing `FALSE` in VLOOKUP · SUMIFS with the money column last.

---

## 9. Other tabs and links

| Formula | What it does | Example | Result |
|---|---|---|---|
| `Tab!Cell` | a cell on another tab | `=Prices!B2` | 45 |
| `Tab!Range` | a range on another tab | `=SUM(Sales!E2:E13)` | 21500 |
| | in a sum | `=100*Prices!B2` | 4500 |
| | in a function | `=COUNTA(Prices!A2:A6)` | 5 |
| `'Tab name'!Cell` | a tab name with a space needs single quotes | `='Price List'!B2` | (the cell's value) |
| `HYPERLINK(where, text)` | a link; `#` means "in this file" | `=HYPERLINK("#Prices.A1","Prices")` | the word Prices, as a link |
| | a web page | `=HYPERLINK("https://www.libreoffice.org","LibreOffice website")` | the words, as a link |

- **Calc's own setting** (Calc A1) writes `Prices!B2` as `$Prices.B2`. Our class laptops use **Excel A1**, so type `Prices!B2`. Clicking the cells works with both settings.
- Rename a tab: formulas follow. Delete a tab: `#REF!`.
- **Ctrl+K** makes a link with a window: to a tab (**Document**) or a web page (**Internet**).
- In Calc, **Ctrl+click** follows a link. Excel: `=HYPERLINK("#Prices!A1","Prices")`, plain click.
