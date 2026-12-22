# Spreadsheet Practice Exercises (Answers at the End)

*Print in large font (at least 14 pt). Do one set after each session. Check your answers only when you finish the set.*

See also: [Spreadsheet basics step by step](spreadsheet-basics-step-by-step.md) · [Formula cheat sheet](formula-cheat-sheet.md)

**Our Sales sheet** (in `market-sales.ods`; practice numbers):

| | A Date | B Crop | C Kg | D Price per kg | E Total | F Buyer | G Paid |
|---|---|---|---|---|---|---|---|
| 2 | 2026-01-05 | Maize | 50 | 40 | 2000 | Hillside School | Yes |
| 3 | 2026-01-12 | Beans | 20 | 120 | 2400 | Rose's Shop | Yes |
| 4 | 2026-01-19 | Maize | 30 | 40 | 1200 | Town Trader | No |
| 5 | 2026-01-26 | Tomatoes | 15 | 60 | 900 | Rose's Shop | Yes |
| 6 | 2026-02-02 | Maize | 40 | 45 | 1800 | Hillside School | Yes |
| 7 | 2026-02-09 | Beans | 10 | 120 | 1200 | Town Trader | Yes |
| 8 | 2026-02-16 | Tomatoes | 25 | 50 | 1250 | Rose's Shop | No |
| 9 | 2026-02-23 | Maize | 60 | 45 | 2700 | Town Trader | Yes |
| 10 | 2026-03-02 | Beans | 15 | 130 | 1950 | Hillside School | Yes |
| 11 | 2026-03-09 | Tomatoes | 20 | 55 | 1100 | Rose's Shop | Yes |
| 12 | 2026-03-16 | Maize | 35 | 50 | 1750 | Town Trader | No |
| 13 | 2026-03-23 | Beans | 25 | 130 | 3250 | Rose's Shop | Yes |

**Our co-op file** (`coop-ledger.ods`): **Members** M001-M008 (A member_no, B full_name, C village, D phone, E joined) and **Contributions** (15 payments, A contribution_id, B member_no, C paid_on, D amount, E method). See Session 7.

---

## Set A: Cells and first formulas (Sessions 1-2)

1. What is in cell **B5**?
2. What is the address of the first **Town Trader**?
3. Text (T) or number (N)? a) price per kg b) phone number c) member number M004 d) kilos e) national ID number
4. How do you type the phone number 0700000107 so the 0 stays?
5. Write the formula for **E7**. What is the answer?
6. `=(20+15)*120` = ?
7. 3 bags of 90 kg each. Write the formula and the answer.
8. 2700 money for 60 kg. Price per kg? Formula and answer.
9. `=50+30*40` = ?
10. A learner typed `=C2xD2`. What is wrong?

---

## Set B: Functions and `$` (Session 3)

1. You copy `=C2*D2` from E2 down to E9. What formula is in E9?
2. Total kilos sold: formula and answer.
3. Average kilos per sale?
4. Biggest load and smallest load (kg)?
5. `=COUNT(F2:F13)` gives 0. Why? Which function gives 12?
6. Price is in **B1** (45). Kilos are in **A10** (25). Write the money formula so it still works when copied down. Answer?
7. `=$A12*B$11` is copied from B12 to C14. What does C14 say?
8. `=ROUND(1791.6667,0)` = ? `=ROUND(62.3188,1)` = ?

---

## Set C: Sort, filter, charts (Session 4)

1. Sort by Total, biggest first. What are the top three totals?
2. Sort by Kg, smallest first. Which sale is on top?
3. Filter Buyer = Town Trader. How many sales? What does `=SUBTOTAL(9,E2:E13)` show?
4. Filter Paid = No. What does SUBTOTAL show?
5. Which chart? a) milk litres every day for a month b) share of money from each buyer c) number of members in three villages
6. Which menu keeps row 1 on screen when you scroll?

---

## Set D: Sheet tabs and links (Session 5)

Tabs in `market-sales.ods`: **Contents, Sales, Prices, Summary, Practice**. Prices: Maize 45, Beans 130, Tomatoes 55, Cassava 30, Groundnuts 150 (A2:B6).

1. Which keys take you to the next tab? To the tab before?
2. How do you give the Prices tab an orange colour?
3. `=SUM(Sales!E2:E13)` = ?
4. `=Prices!B3*Sales!C3` = ? (Sales C3 is 20 kg.)
5. `=COUNTA(Prices!A2:A6)` = ?
6. `=100*Prices!B6` = ?
7. Write `Prices!B4` the way Calc writes it with its own setting (Calc A1).
8. You rename the tab Prices to `PriceList`. What does `=Prices!B2` become? Does it still work?
9. You delete the Prices tab. What does `=Prices!B2` show?
10. Write a `HYPERLINK` formula that jumps to the Summary tab and shows the word `Summary`.
11. How do you follow a link in Calc?
12. Give one reason to keep one table per tab.

---

## Set E: Logic and errors (Session 6)

1. `=IF(C3>=20,"Full","Part")` = ?
2. `=IF(G8="Yes","Paid","OWES")` = ?
3. Fix this formula: `=IF(B2=Beans,1,0)`
4. `=IF(E10>=2500,"Large",IF(E10>=1500,"Medium","Small"))` = ?
5. `=IF(AND(B7="Beans",C7>=20),"Big beans","Other")` = ?
6. `=IF(OR(F5="Rose's Shop",F5="Town Trader"),"Shop","School")` = ?
7. Which error? a) `=E2/0` b) `=SUMM(E2:E13)` c) you deleted a column the formula used d) the column is too narrow for the number
8. C14 is empty. `=IFERROR(E2/C14,"No kg")` = ?

---

## Set F: Conditional totals (Session 7)

1. How many tomato sales? Formula and answer.
2. How many kg of beans were sold? Formula and answer.
3. How much money from Hillside School?
4. How many sales were under 1500?
5. Money **received** (paid = Yes) from Town Trader?
6. Money from March 2026 only?
7. Co-op: a) total paid by M002 b) how many payments from M003 c) how many cash payments
8. Average price per kg for beans?

---

## Set G: Lookups (Session 8)

Prices sheet: Maize 45, Beans 130, Tomatoes 55, Cassava 30, Groundnuts 150 (A2:B6). Fees sheet (practice numbers, not a real provider's fees): from 0 → 10, from 1001 → 25, from 5001 → 50, from 20001 → 100 (A2:B5).

1. Price of groundnuts with VLOOKUP?
2. An order of 12 kg groundnuts. Total money?
3. Village of member M006?
4. Phone of member M003?
5. Member number of Mary Achieng (her name is in column B, the number in column A)?
6. Practice fee for sending a) 3000 b) 20000 c) 20001
7. Why must most VLOOKUPs end with `FALSE`?
8. `=IFERROR(VLOOKUP("Rice",Prices!$A$2:$B$6,2,FALSE),"Not in list")` = ?

---

## Set H: Cleaning text (Session 9)

1. `=PROPER(TRIM("  mary   ACHIENG "))` = ?
2. `=LEN(" John")` = ?
3. `=UPPER(LEFT("Hillside",3))` = ?
4. `=RIGHT("0700000108",3)` = ?
5. `=MID("2026-12-22",6,2)` = ?
6. `="M"&TEXT(9,"000")` = ?
7. Member M004 is Peter Phiri. `=A5&" - "&B5` on the Members sheet = ?
8. A phone shows `700000105` (9 digits). Write a formula that puts the 0 back only when it is missing.
9. `=EXACT("Maize","maize")` = ?

---

## Set I: Dates and money (Session 10)

Today (in cell B1) = **2026-12-22**.

1. Days from today to 2027-01-31?
2. Goats vaccinated today. Next dose after 28 days. Which date?
3. `=EDATE(B1,3)` = ?
4. `=EOMONTH(DATE(2027,2,10),0)` = ?
5. `=WEEKDAY(DATE(2026,12,25))` = ? Which day is it?
6. M008 joined 2024-08-19. Whole months in the co-op until today?
7. Loan: 4000 at 3% a month, flat, for 4 months. Interest? Total? Monthly payment (rounded up)?
8. Loan: 3000 at 2% a month, flat, for 5 months. Interest? Total? Monthly payment?
9. Beans money is 8800 of 21500. What percent?
10. 100 eggs, boxes of 12. Full boxes? Eggs left over?

---

## Set J: Pivot tables and dynamic arrays (Session 11)

1. In the pivot (Month × Crop, sum of Total): a) February Beans b) March total c) January Maize
2. Grand total of the pivot?
3. `=SORT(UNIQUE(F2:F13))` = ?
4. `=FILTER(E2:E13,E2:E13>2500)` = ?
5. `=FILTER(A2:G13,B2:B13="Beans")`: how many rows? Their totals?
6. Pivot by Buyer (sum of Total): Hillside School? Rose's Shop? Town Trader?
7. You change a price. The pivot still shows the old total. What do you do?

---

## Set K: Rules and colours (Session 12)

1. Which kind of rule for the Paid column?
2. Kg rule: whole number from 1 to 1000. Which of these are refused? `0`, `25`, `1500`, `12.5`
3. Contributions: a colour rule "amount less than 300". Which payments get coloured?
4. Can a person still put a wrong crop name in a cell with a drop-down list? How?
5. Per-member totals: which member has 0 and gets the yellow colour?

---

## Set L: Capstone (Session 13)

1. Total of all contributions? After adding a new payment of 300 from M008?
2. Average contribution (before the new payment)?
3. How many members live in Riverside? In Valley?
4. Total paid by Riverside members (M001, M004, M007)?
5. What is the first line of `members.csv`?
6. A CSV keeps: a) formulas? b) colours? c) all sheets?
7. Give three reasons why the co-op should move from a spreadsheet to a database.
8. On the Sales tab, B2 holds `  amina okello`. What does `=PROPER(TRIM(B2))` give? Which member number does INDEX + MATCH find for it?
9. Total November sales money? Which crop brought the most money?
10. A sale of 2026-11-16 is not paid. Pay-by is 30 days later. "Today" is 2026-12-22. Is it LATE or Owed? And a sale of 2026-11-23?
11. Why do we not put links on the Members and Contributions tabs?

---
---

# ANSWERS

## Set A
1. `Tomatoes`
2. `F4`
3. a) N b) T c) T d) N e) T
4. `'0700000107` (or format the column as Text first)
5. `=C7*D7` → 1200
6. 4200
7. `=3*90` → 270
8. `=2700/60` → 45
9. 1250 (times first: 30×40 = 1200, then + 50)
10. Times is `*`, not `x`: `=C2*D2`. (`x` gives `#NAME?` or an error.)

## Set B
1. `=C9*D9`
2. `=SUM(C2:C13)` → 345
3. `=AVERAGE(C2:C13)` → 28.75
4. `=MAX(C2:C13)` → 60; `=MIN(C2:C13)` → 10
5. Column F has words (buyer names); COUNT counts only numbers. `=COUNTA(F2:F13)` → 12
6. `=A10*$B$1` → 1125
7. `=$A14*C$11`
8. 1792; 62.3

## Set C
1. 3250, 2700, 2400
2. 2026-02-09, Beans, 10 kg, Town Trader (1200)
3. 4 sales; 6850
4. 4200
5. a) line b) pie c) column
6. **View > Freeze Cells > Freeze First Row**

## Set D
1. **Ctrl+Page Down** (next); **Ctrl+Page Up** (back). On some laptops with **Fn**.
2. Right-click the Prices tab → **Tab Color...** → orange → **OK**.
3. 21500
4. 2600 (130 × 20)
5. 5
6. 15000 (100 × 150)
7. `$Prices.B4` (also `Prices.B4`)
8. `=PriceList!B2`. Yes, it still works: Calc changes the formula for you.
9. `#REF!` (the page it pointed at is gone). Ctrl+Z at once brings the tab back.
10. `=HYPERLINK("#Summary.A1","Summary")` (Excel: `"#Summary!A1"`). Or use Ctrl+K.
11. Hold **Ctrl** and click the link.
12. Any one: each table stays whole; sort, filter and pivot do not mix two tables; everyone knows where to find things; a price is written once, in one place.

## Set E
1. `Full` (20 is "20 or more")
2. `OWES`
3. `=IF(B2="Beans",1,0)` (words need quotes)
4. `Medium` (1950)
5. `Other` (C7 is 10 kg)
6. `Shop`
7. a) `#DIV/0!` b) `#NAME?` c) `#REF!` d) `###`
8. `No kg`

## Set F
1. `=COUNTIF(B2:B13,"Tomatoes")` → 3
2. `=SUMIF(B2:B13,"Beans",C2:C13)` → 70
3. `=SUMIF(F2:F13,"Hillside School",E2:E13)` → 5750
4. `=COUNTIF(E2:E13,"<1500")` → 5
5. `=SUMIFS(E2:E13,F2:F13,"Town Trader",G2:G13,"Yes")` → 3900
6. `=SUMIFS(E2:E13,A2:A13,">="&DATE(2026,3,1),A2:A13,"<"&DATE(2026,4,1))` → 8050
7. a) 1500 b) 2 c) 8
8. `=AVERAGEIFS(D2:D13,B2:B13,"Beans")` → 125

## Set G
1. `=VLOOKUP("Groundnuts",Prices!$A$2:$B$6,2,FALSE)` → 150
2. 12 × 150 = 1800
3. `=VLOOKUP("M006",Members!$A$2:$E$9,3,FALSE)` → Valley
4. `=VLOOKUP("M003",Members!$A$2:$E$9,4,FALSE)` → 0700000103
5. `=INDEX(Members!$A$2:$A$9,MATCH("Mary Achieng",Members!$B$2:$B$9,0))` → M005 (or XLOOKUP)
6. a) 25 b) 50 c) 100
7. Without `FALSE`, VLOOKUP may give a **wrong** answer with no error when the list is not sorted (Cassava gave 130 instead of 30).
8. `Not in list`

## Set H
1. `Mary Achieng`
2. 5 (the space counts)
3. `HIL`
4. `108`
5. `12`
6. `M009`
7. `M004 - Peter Phiri`
8. `=IF(LEN(D2)=9,"0"&D2,D2)` (D2 holds the phone)
9. FALSE

## Set I
1. `=DATE(2027,1,31)-B1` → 40
2. `=B1+28` → 2027-01-19
3. 2027-03-22
4. 2027-02-28
5. 6 → Friday (1 = Sunday)
6. `=DATEDIF(DATE(2024,8,19),B1,"m")` → 28
7. Interest `=4000*3%*4` = 480; total 4480; monthly `=ROUNDUP(4480/4,0)` = 1120
8. Interest 300; total 3300; monthly 660
9. `=8800/21500` → 0.4093 → **40.9%** (format as percent)
10. `=QUOTIENT(100,12)` → 8 boxes; `=MOD(100,12)` → 4 eggs

## Set J
1. a) 1200 b) 8050 c) 3200
2. 21500
3. Hillside School, Rose's Shop, Town Trader
4. 2700 and 3250
5. 4 rows: 2400, 1200, 1950, 3250
6. Hillside School 5750; Rose's Shop 8900; Town Trader 6850 (together 21500)
7. Refresh: right-click the pivot → **Refresh** (Excel: PivotTable Analyze > Refresh). Google Sheets updates by itself.

## Set K
1. A **List** rule (drop-down) with `Yes` and `No`.
2. Refused: `0`, `1500`, `12.5`. Accepted: `25`.
3. The two payments of 200 (both from M005, rows 7 and 15).
4. Yes: by **pasting** a value into the cell (paste goes around the rule), or by removing the rule. A database rule cannot be skipped like this.
5. M008, Samuel Mensah.

## Set L
1. 6500; then 6800.
2. 433.33 (`=AVERAGE(Contributions!D2:D16)`)
3. Riverside 3 (`=COUNTIF(Members!C2:C9,"Riverside")`); Valley 2
4. 1500 + 1500 + 600 = 3600
5. `member_no,full_name,village,phone,joined`
6. a) no (only the answers) b) no c) no (only the sheet you are on)
7. Any three: many people keep different copies (which one is right?); names typed in different ways (John / JOHN / john); no rules that cannot be broken (paste goes around validation); no real links between sheets (delete a member and the payments stay without an owner); hard for many people to use at the same time; gets slow and messy when very big.
8. `Amina Okello`; `M001`.
9. 35825; Maize (13500).
10. 2026-11-16 → pay by 2026-12-16, passed → **LATE**. 2026-11-23 → pay by 2026-12-23, not yet → **Owed**.
11. They become CSV files for the database; every filled cell would become part of the CSV.
