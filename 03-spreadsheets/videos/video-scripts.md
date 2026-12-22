# Topic 3 · Spreadsheets: Video Scripts (Videos 3.1-3.17)

Scripts for the Remotion lesson videos listed in [LEARNING-PLAN.md](../../LEARNING-PLAN.md), topic 3. Each video follows the lesson shape: **Hook → Show → Try it → Check → Recap → Next**. The facts and numbers are the same as in the [lesson plans](../lesson-plans/00-overview.md).

**How to read these scripts**

- **ON-SCREEN TEXT:** very few words, large. It goes into `i18n/<lang>.json`.
- **NARRATION:** read by a text-to-speech voice first, then recorded per language. About 130 words per minute. Numbers and symbols are written the way they should be **spoken** ("B two", "equals C two times D two"). Formulas appear exactly on screen, in the ON-SCREEN TEXT or VISUAL.
- **VISUAL:** what animates, naming the Remotion component from the plan's Components table. New components are marked **(new)**.
- Course look: text brown, numbers blue, keys as keycaps, right = green ✓, wrong = red ✗.
- The software is **LibreOffice Calc** with the **Excel A1** formula setting, as on the class laptops. Excel and Google Sheets are mentioned only as "works the same in".
- Times in brackets are targets; `calculateMetadata` stretches each scene to its narration.

**Which session each video belongs to (watch order):**

| Session | Videos |
|---|---|
| 1 | 3.1, 3.2 |
| 2 | 3.3 |
| 3 | 3.4, 3.5 |
| 4 | (rewatch 3.2 and 3.4) |
| 5 | 3.16, 3.17 |
| 6 | 3.6, 3.14 |
| 7 | 3.7 |
| 8 | 3.8 |
| 9 | 3.9 |
| 10 | 3.10 |
| 11 | 3.11, 3.12 |
| 12 | 3.13 |
| 13 | 3.15 |

**New components these scripts ask for:** `TabBar` (a row of sheet tabs under a `SheetGrid` or `MockWindow`: tabs appear, take a colour, slide, copy and disappear), `LinkJump` (a link cell pulses, the view slides to another tab or to a browser), `CalendarStrip` (a row of day boxes that count), `ErrorCard` (an error code flips over to show cause and fix), `CsvView` (a sheet melts into plain text lines with commas).

---

## Video 3.1 · From exercise book to spreadsheet

**Goal:** Learners see that a spreadsheet is their sales book on a computer, and can name a cell by its address like `B3`.
**Outcome codes:** SS1 · **Session:** 1 · **Length:** about 2 min 20 s

### Scene 1 · Hook (12 s)
- **ON-SCREEN TEXT:** You already keep a sales book
- **NARRATION:** "You already know this. At the market you write every sale in an exercise book. The date, the crop, the kilos, the price, the buyer. Today that book moves onto the computer."
- **VISUAL:** `AnalogyCard`: a worn exercise book page with four handwritten sales.

### Scene 2 · Show (75 s)
- **Beat 1**
  - **ON-SCREEN TEXT:** Row = one sale
  - **NARRATION:** "Each line across the page is one sale. On the computer, a line across is called a row. Rows have numbers: one, two, three."
  - **VISUAL:** The book page morphs into a `SheetGrid`. Row 2 (the 5 January maize sale) glows. Row numbers 1 to 5 appear on the left.
- **Beat 2**
  - **ON-SCREEN TEXT:** Column = one kind of thing
  - **NARRATION:** "Going down, each column holds one kind of thing. All the dates. All the crops. All the kilos. Columns have letters: A, B, C."
  - **VISUAL:** Column B (Crop) glows top to bottom. Letters A to F slide in across the top.
- **Beat 3**
  - **ON-SCREEN TEXT:** Cell = one box, one thing
  - **NARRATION:** "Where a row and a column meet, there is one small box. It is called a cell. One cell holds one thing."
  - **VISUAL:** A single cell pulses where row 3 and column B cross.
- **Beat 4**
  - **ON-SCREEN TEXT:** `B3` · letter first, then number
  - **NARRATION:** "Every cell has an address, like a plot number in the village. Column letter first, then row number. Column B, row three: B three. In B three we find the word Beans."
  - **VISUAL:** `B3` types itself into the Name Box of a `MockWindow` (Calc). The cell B3 lights up and shows `Beans`.
- **Beat 5**
  - **ON-SCREEN TEXT:** Name Box → type `H20` → Enter
  - **NARRATION:** "The Name Box, at the top left, shows the address of the cell you clicked. You can also type an address there and press Enter. Calc jumps straight to that cell."
  - **VISUAL:** Cursor clicks the Name Box, `H20` types in, `Keycap` Enter pulses, the grid scrolls to H20.

### Scene 3 · Try it (20 s)
- **ON-SCREEN TEXT:** ⏸ Pause. Where is `Rose's Shop`?
- **NARRATION:** "Your turn. Pause the video. Look at the sales book on the screen. Find the words Rose's Shop. Say its address out loud: letter first, then number."
- **VISUAL:** `PauseAndTry` with countdown ring over the 4-row `SheetGrid` (Date, Crop, Kg, Price per kg, Buyer, Paid).

### Scene 4 · Check (18 s)
- **ON-SCREEN TEXT:** In `D7`, which is the column? · A) D ✓ · B) 7
- **NARRATION:** "Question. In the address D seven, which part is the column? Is it D, or seven? … It is D. The letter is always the column, and the number is always the row."
- **VISUAL:** `Quiz` with 5-second timer; answer A turns green ✓; column D glows on a grid.

### Scene 5 · Recap (10 s)
- **ON-SCREEN TEXT:** Row across · Column down · `B3` = letter, then number
- **NARRATION:** "Remember. Rows go across and have numbers. Columns go down and have letters. A cell's address is letter first, then number, like B three."
- **VISUAL:** `Recap` card with three points.

### Scene 6 · Next (5 s)
- **ON-SCREEN TEXT:** Next: Text, numbers and dates
- **NARRATION:** "Next video: text, numbers and dates, and the phone number that lost its zero."
- **VISUAL:** `Closing`.

---

## Video 3.2 · Text, numbers and dates

**Goal:** Learners type text, numbers and dates correctly and keep the first `0` of a phone number.
**Outcome codes:** SS1, SS2 · **Session:** 1 (rewatch in 4) · **Length:** about 2 min 30 s

### Scene 1 · Hook (12 s)
- **ON-SCREEN TEXT:** A price or a name?
- **NARRATION:** "A price is a number. We add prices. But a phone number is not for adding. It is a name made of digits. The computer must know the difference."
- **VISUAL:** `TextVsNumber`: a price tag `40` drops into a "numbers" basket, a phone `0700000101` into a "text" basket.

### Scene 2 · Show (80 s)
- **Beat 1**
  - **ON-SCREEN TEXT:** Text ← left · right → Number
  - **NARRATION:** "Watch which side Calc pushes your typing. The word Maize sits on the left. That means text. The number fifty sits on the right. That means a number."
  - **VISUAL:** `SheetGrid`: `Maize` slides to the left edge of B2, `50` slides to the right edge of C2. Brown text, blue number.
- **Beat 2**
  - **ON-SCREEN TEXT:** `2026-01-05` → right
  - **NARRATION:** "Type dates as year, dash, month, dash, day. Two thousand twenty-six, dash, zero one, dash, zero five. The date goes to the right. Inside, a date is a number of days, so we can count with it."
  - **VISUAL:** `2026-01-05` types into A2 and slides right. A small counter under it flips through day numbers.
- **Beat 3**
  - **ON-SCREEN TEXT:** `0700000101` → `700000101` ✗
  - **NARRATION:** "Now a phone number. Type zero seven zero zero, zero zero zero, one zero one, and press Enter. Look. The zero is gone. Calc thought it was a number, and numbers do not start with zero. The phone number is now wrong."
  - **VISUAL:** The leading `0` falls off the cell and rolls away; red ✗.
- **Beat 4**
  - **ON-SCREEN TEXT:** `'0700000101` ✓
  - **NARRATION:** "Fix one: type a small apostrophe first. The apostrophe is not shown. It only tells Calc: this is text. Now the zero stays, and the number sits on the left."
  - **VISUAL:** `Keycap` `'` pulses; the full number appears on the left; green ✓.
- **Beat 5**
  - **ON-SCREEN TEXT:** Format Cells → Text
  - **NARRATION:** "Fix two, for a whole column: click the column letter, right-click, Format Cells, choose Text, then OK. Do this before you type. Every phone number in that column keeps its zero."
  - **VISUAL:** `MockWindow` (Calc): column I selected, right-click menu, Format Cells dialog with Category Text highlighted.
- **Beat 6**
  - **ON-SCREEN TEXT:** Phone, ID, member number = TEXT · Money, kg = NUMBER
  - **NARRATION:** "A rule for life. Phone numbers, ID numbers and member numbers are text. Money, kilos and counts are numbers."
  - **VISUAL:** Two columns of labels sort themselves into TEXT and NUMBER.

### Scene 3 · Try it (20 s)
- **ON-SCREEN TEXT:** ⏸ Type 0700000105 so the 0 stays
- **NARRATION:** "Pause the video. On your laptop, type the phone number zero seven zero zero, zero zero zero, one zero five, so that the first zero stays. Check that it sits on the left."
- **VISUAL:** `PauseAndTry` with countdown ring.

### Scene 4 · Check (18 s)
- **ON-SCREEN TEXT:** A number went to the LEFT. Why? · A) Calc reads it as text ✓ · B) It is a big number
- **NARRATION:** "You typed a number, but it went to the left side. Why? … Calc reads it as text. Maybe a space slipped inside it, or it was typed with an apostrophe."
- **VISUAL:** `Quiz`; A turns green ✓.

### Scene 5 · Recap (10 s)
- **ON-SCREEN TEXT:** Text left · Numbers right · Dates `2026-01-05`
- **NARRATION:** "Text sits left. Numbers sit right. Dates are year, month, day. And phone numbers are text, so the zero stays."
- **VISUAL:** `Recap`.

### Scene 6 · Next (5 s)
- **ON-SCREEN TEXT:** Next: Your first formula
- **NARRATION:** "Next video: your first formula. The book starts doing its own sums."
- **VISUAL:** `Closing`.

---

## Video 3.3 · Your first formula

**Goal:** Learners write `=C2*D2`, see that it updates by itself, and use brackets to control the order.
**Outcome codes:** SS3 · **Session:** 2 · **Length:** about 2 min 30 s

### Scene 1 · Hook (12 s)
- **ON-SCREEN TEXT:** 50 kg × 40 = ?
- **NARRATION:** "In the sales book you do every sum with a pen. If the price was wrong, you cross it out and do it again. What if the book did the sums for you?"
- **VISUAL:** `AnalogyCard`: a pen crossing out a sum on paper, then a second, then a third.

### Scene 2 · Show (80 s)
- **Beat 1**
  - **ON-SCREEN TEXT:** `=` means "Calculate!"
  - **NARRATION:** "Every formula starts with an equals sign. The equals sign tells the computer: calculate this. Without it, Calc just writes your words."
  - **VISUAL:** `Keycap` `=` grows large, then drops into cell E2 of a `SheetGrid`.
- **Beat 2**
  - **ON-SCREEN TEXT:** `=C2*D2`
  - **NARRATION:** "Click E two and type: equals C two, star, D two. The star means times. C two is the kilos, fifty. D two is the price, forty. Press Enter."
  - **VISUAL:** `FormulaTrace`: as `=C2*D2` types, a blue arrow runs from C2 and another from D2 into E2.
- **Beat 3**
  - **ON-SCREEN TEXT:** 2000
  - **NARRATION:** "The cell shows the answer, two thousand. Click it again. The formula bar at the top shows the formula. The cell shows the answer. The bar shows the sum."
  - **VISUAL:** E2 shows `2000` in blue; the formula bar above shows `=C2*D2`.
- **Beat 4**
  - **ON-SCREEN TEXT:** 50 → 55 · 2000 → 2200
  - **NARRATION:** "Now change the kilos in C two to fifty-five. Watch E two. Two thousand two hundred, by itself. The formula looks at the cells, so the answer follows them."
  - **VISUAL:** C2 changes to `55`; the arrows pulse; E2 counts up to `2200`.
- **Beat 5**
  - **ON-SCREEN TEXT:** `+ - * /`
  - **NARRATION:** "The four signs: plus, minus, star for times, and slash for divide. The computer does not use the times cross or the divide sign."
  - **VISUAL:** `ShortcutGrid` with four keycaps; a red ✗ over `×` and `÷`.
- **Beat 6**
  - **ON-SCREEN TEXT:** `=50+30*40` → 1250 · `=(50+30)*40` → 3200
  - **NARRATION:** "Like in maths class, times comes before plus. Fifty plus thirty times forty is one thousand two hundred and fifty. Put brackets around fifty plus thirty, and the plus goes first: three thousand two hundred."
  - **VISUAL:** Two rows; the part done first glows in each.

### Scene 3 · Try it (20 s)
- **ON-SCREEN TEXT:** ⏸ E3: `=C3*D3`
- **NARRATION:** "Pause the video. In E three, type equals C three, star, D three, and press Enter. You should see two thousand four hundred. Then change a number and watch."
- **VISUAL:** `PauseAndTry`; a ghost `2400` waits in E3.

### Scene 4 · Check (18 s)
- **ON-SCREEN TEXT:** Cell shows `C2*D2`. Why? · A) No `=` at the start ✓ · B) Wrong cell
- **NARRATION:** "A learner typed C two star D two, and the cell just shows those words. Why? … There is no equals sign at the start. No equals, no sum."
- **VISUAL:** `Quiz`; A green ✓.

### Scene 5 · Recap (10 s)
- **ON-SCREEN TEXT:** Start with `=` · Use addresses · Brackets first
- **NARRATION:** "Start every formula with equals. Use cell addresses, not the numbers, so answers update. And brackets go first."
- **VISUAL:** `Recap`.

### Scene 6 · Next (5 s)
- **ON-SCREEN TEXT:** Next: SUM and friends
- **NARRATION:** "Next video: SUM and friends. Adding twelve sales in one go."
- **VISUAL:** `Closing`.

---

## Video 3.4 · SUM and friends

**Goal:** Learners use SUM, AVERAGE, MIN, MAX, COUNT and COUNTA on a range like `E2:E13`.
**Outcome codes:** SS4 · **Session:** 3 (rewatch in 4) · **Length:** about 2 min 40 s

### Scene 1 · Hook (12 s)
- **ON-SCREEN TEXT:** 12 sales. Total?
- **NARRATION:** "At the end of the month the chairperson asks: how much did we sell? Twelve sales. With a pen, that is a long sum. With one word, it is a second."
- **VISUAL:** `AnalogyCard`: a long pen sum running off the page.

### Scene 2 · Show (85 s)
- **Beat 1**
  - **ON-SCREEN TEXT:** `E2:E13` = E2 to E13
  - **NARRATION:** "First, a range. E two, colon, E thirteen means: from E two down to E thirteen. The colon means 'from … to'. That is the whole Total column."
  - **VISUAL:** `SheetGrid` with the 12 sales; E2 to E13 light up one after another.
- **Beat 2**
  - **ON-SCREEN TEXT:** `=SUM(E2:E13)` → 21500
  - **NARRATION:** "A function is a ready-made formula with a name. Equals SUM, open bracket, E two to E thirteen, close bracket. The range glows, and the total counts up: twenty-one thousand five hundred."
  - **VISUAL:** The range glows; numbers fly into B16; a counter rolls to `21500`.
- **Beat 3**
  - **ON-SCREEN TEXT:** AVERAGE 1791.67 · MIN 900 · MAX 3250
  - **NARRATION:** "AVERAGE shares the total equally: about one thousand seven hundred and ninety-two. MIN finds the smallest sale, nine hundred. MAX finds the biggest, three thousand two hundred and fifty."
  - **VISUAL:** Three rows of the summary box fill in; the smallest and biggest cells flash in the table.
- **Beat 4**
  - **ON-SCREEN TEXT:** COUNT 12 · COUNT(B) 0 · COUNTA(B) 12
  - **NARRATION:** "COUNT counts numbers only. On the Total column it says twelve. On the Crop column it says zero, because crops are words. COUNTA counts every cell that is not empty: twelve."
  - **VISUAL:** Column B glows; COUNT shows `0` with a puzzled face; COUNTA shows `12`.
- **Beat 5**
  - **ON-SCREEN TEXT:** 25 → 35 kg · 21500 → 22800
  - **NARRATION:** "Now change one sale. The last beans sale goes from twenty-five kilos to thirty-five. Watch everything ripple: the sale becomes four thousand five hundred and fifty, the total twenty-two thousand eight hundred, and the biggest sale changes too."
  - **VISUAL:** C13 changes; a ripple runs through E13, B16 and B19.

### Scene 3 · Try it (20 s)
- **ON-SCREEN TEXT:** ⏸ Total kg: `=SUM(C2:C13)`
- **NARRATION:** "Pause the video. Add up all the kilos sold with SUM on the Kg column, C two to C thirteen. You should get three hundred and forty-five."
- **VISUAL:** `PauseAndTry`; column C outlined.

### Scene 4 · Check (18 s)
- **ON-SCREEN TEXT:** `=COUNT(B2:B13)` gives 0. Why? · A) Column B has words ✓ · B) The sheet is empty
- **NARRATION:** "COUNT of the Crop column gives zero. Why? … Because column B holds words, and COUNT only counts numbers. Use COUNTA instead."
- **VISUAL:** `Quiz`; A green ✓.

### Scene 5 · Recap (10 s)
- **ON-SCREEN TEXT:** `E2:E13` = a range · SUM, AVERAGE, MIN, MAX · COUNT vs COUNTA
- **NARRATION:** "A range goes from one cell to another. SUM, AVERAGE, MIN and MAX work on a whole range. COUNT counts numbers; COUNTA counts anything."
- **VISUAL:** `Recap`.

### Scene 6 · Next (5 s)
- **ON-SCREEN TEXT:** Next: Copying formulas and `$`
- **NARRATION:** "Next video: copying formulas, and the dollar sign that pins a cell."
- **VISUAL:** `Closing`.

---

## Video 3.5 · Copying formulas and `$`

**Goal:** Learners copy a formula with the fill handle and pin a price cell with `$B$1`.
**Outcome codes:** SS5 · **Session:** 3 · **Length:** about 2 min 40 s

### Scene 1 · Hook (12 s)
- **ON-SCREEN TEXT:** Everyone reads the same price board
- **NARRATION:** "At the market, every customer looks at the same price board. Each one has their own bag, but the price board stays in one place."
- **VISUAL:** `AnalogyCard`: six customers with sacks, one price board `45` on a pole.

### Scene 2 · Show (85 s)
- **Beat 1**
  - **ON-SCREEN TEXT:** Fill handle ■
  - **NARRATION:** "Click a cell with a formula. At its bottom right corner is a tiny square. That is the fill handle. Drag it down, and the formula is copied."
  - **VISUAL:** `SheetGrid`: E2 selected, the small square pulses, the pointer becomes a thin plus, drag to E13.
- **Beat 2**
  - **ON-SCREEN TEXT:** `=C2*D2` → `=C3*D3` → `=C4*D4`
  - **NARRATION:** "Look at the copies. C two times D two becomes C three times D three, then C four times D four. Each row uses its own cells. This is called relative."
  - **VISUAL:** `FormulaTrace` arrows slide down row by row with the formula.
- **Beat 3**
  - **ON-SCREEN TEXT:** `=A4*B1` copied → 0, `#VALUE!` ✗
  - **NARRATION:** "But now a price board in B one: forty-five. Write A four times B one, and copy it down. Wrong! The price address slid down too, to empty cells and to a word."
  - **VISUAL:** The arrow from B1 slides to B2, B3, B4; results `0`, `#VALUE!`, `0` turn red ✗.
- **Beat 4**
  - **ON-SCREEN TEXT:** `=A4*$B$1` 🔒
  - **NARRATION:** "Pin the price board with dollar signs: dollar B, dollar one. Now copy again. The kilos move with each row. The price stays pinned to B one. The dollar sign here is not money. It is only a pin."
  - **VISUAL:** A padlock icon locks onto B1; arrows from each row all reach back to B1; results `450, 900, 1350, 1800, 2250, 2700` turn green ✓.
- **Beat 5**
  - **ON-SCREEN TEXT:** 45 → 50 · 2700 → 3000
  - **NARRATION:** "Change the price board to fifty. All six answers change at once. The money for sixty kilos becomes three thousand."
  - **VISUAL:** B1 changes; the column of answers ripples.
- **Beat 6**
  - **ON-SCREEN TEXT:** Shift+F4 cycles `$`
  - **NARRATION:** "A shortcut: put the cursor on the address and press Shift and F four in Calc. In Excel it is F four. It cycles through the pins."
  - **VISUAL:** `Keycap` Shift + F4; the address cycles `$B$1`, `B$1`, `$B1`, `B1`.

### Scene 3 · Try it (20 s)
- **ON-SCREEN TEXT:** ⏸ B9: money for 60 kg at the price in B1
- **NARRATION:** "Pause the video. Write the money for sixty kilos, using the price in B one, so the formula still works when copied. You should get two thousand seven hundred."
- **VISUAL:** `PauseAndTry`.

### Scene 4 · Check (18 s)
- **ON-SCREEN TEXT:** You copy `=C2*D2` from E2 to E5. E5 says? · A) `=C5*D5` ✓ · B) `=C2*D2`
- **NARRATION:** "You copy C two times D two from E two down to E five. What does E five say? … C five times D five. Without dollar signs, the addresses move with the row."
- **VISUAL:** `Quiz`; A green ✓.

### Scene 5 · Recap (10 s)
- **ON-SCREEN TEXT:** Fill handle copies · Addresses move · `$` pins
- **NARRATION:** "The fill handle copies a formula. Normal addresses move with each row. A dollar sign pins a cell, like the price board."
- **VISUAL:** `Recap`.

### Scene 6 · Next (5 s)
- **ON-SCREEN TEXT:** Next: Sheet tabs
- **NARRATION:** "Next video: sheet tabs. One book, many pages."
- **VISUAL:** `Closing`.

---

## Video 3.6 · Making decisions with IF

**Goal:** Learners make the sheet decide with IF, and join tests with AND and OR.
**Outcome codes:** SS6 · **Session:** 6 · **Length:** about 2 min 50 s

### Scene 1 · Hook (12 s)
- **ON-SCREEN TEXT:** Less than 10 left? Order more!
- **NARRATION:** "The store keeper looks at each crop. If there is very little left, she writes: re-order. If not, she writes: OK. She makes a decision for every line."
- **VISUAL:** `AnalogyCard`: store shelves; a nearly empty tomato box gets a red tag.

### Scene 2 · Show (90 s)
- **Beat 1**
  - **ON-SCREEN TEXT:** `=IF(test, "if yes", "if no")`
  - **NARRATION:** "The IF function has three parts, separated by commas. The test. What to show if yes. What to show if no. It is the if-else you wrote in Python."
  - **VISUAL:** `FlowPath`: a path splits at a gate; left branch "yes", right branch "no".
- **Beat 2**
  - **ON-SCREEN TEXT:** `=IF(B2<10,"Re-order","OK")`
  - **NARRATION:** "On a Store sheet, kilos in store are in column B. Equals IF, B two is less than ten, then Re-order, else OK. Tomatoes have eight kilos: Re-order. Beans have fifteen: OK."
  - **VISUAL:** `FlowPath` inside a cell: `8` walks to the gate and goes left, the cell turns red "Re-order"; `15` goes right, "OK".
- **Beat 3**
  - **ON-SCREEN TEXT:** Words in "quotes" · numbers without
  - **NARRATION:** "Words in a formula wear double quotes. Numbers do not. Forget the quotes, and you see hash NAME question mark."
  - **VISUAL:** `"Re-order"` gets quote marks clipped on; a version without quotes shows `#NAME?` in red ✗.
- **Beat 4**
  - **ON-SCREEN TEXT:** `=IF(E2>=2000,"Big sale","Small sale")` → 4 big
  - **NARRATION:** "Back to the sales. Equals IF, E two is greater than or equal to two thousand, Big sale, else Small sale. Fill it down. Four sales are big."
  - **VISUAL:** `SheetGrid`: each of the 12 rows walks through the gate; 4 land on the Big side.
- **Beat 5**
  - **ON-SCREEN TEXT:** AND = both · OR = one is enough
  - **NARRATION:** "AND is strict: both tests must be true, like a school that needs the fee and the uniform. OR is kind: one is enough, like a bus that takes a ticket or a pass."
  - **VISUAL:** Two gates in a row for AND; two gates side by side for OR.
- **Beat 6**
  - **ON-SCREEN TEXT:** `=IF(AND(B2="Maize",G2="Yes"),"OK","Check")` → 3 OK
  - **NARRATION:** "Maize and paid? Equals IF, AND, crop is Maize, paid is Yes, then OK, else Check. Three sales pass both gates."
  - **VISUAL:** Three maize rows pass both gates and turn green ✓.

### Scene 3 · Try it (20 s)
- **ON-SCREEN TEXT:** ⏸ Unpaid? `=IF(G2="No","OWES","")`
- **NARRATION:** "Pause the video. Next to the Paid column, write an IF that shows OWES when Paid is No, and nothing when it is paid. Fill it down. How many OWES? You should see three."
- **VISUAL:** `PauseAndTry`.

### Scene 4 · Check (18 s)
- **ON-SCREEN TEXT:** Loan only if paid AND came to 3 meetings · A) AND ✓ · B) OR
- **NARRATION:** "A loan is given only if the member has paid and has come to three meetings. AND or OR? … AND. Both must be true."
- **VISUAL:** `Quiz`; A green ✓.

### Scene 5 · Recap (10 s)
- **ON-SCREEN TEXT:** IF: test, yes, no · Words in quotes · AND both, OR one
- **NARRATION:** "IF has a test, a yes answer and a no answer. Words go in quotes. AND needs both tests, OR needs one."
- **VISUAL:** `Recap`.

### Scene 6 · Next (5 s)
- **ON-SCREEN TEXT:** Next: When formulas break
- **NARRATION:** "Next video: when formulas break, and what the error codes mean."
- **VISUAL:** `Closing`.

---

## Video 3.7 · Totals with conditions

**Goal:** Learners answer questions like "how much maize money did we receive?" with COUNTIF, SUMIF and SUMIFS.
**Outcome codes:** SS7 · **Session:** 7 · **Length:** about 2 min 40 s

### Scene 1 · Hook (12 s)
- **ON-SCREEN TEXT:** Sort the slips into baskets
- **NARRATION:** "Picture three baskets: maize, beans, tomatoes. You drop each sale slip into its basket. Then you count the slips, or add up their money. The spreadsheet can do this for you, in one line, and redo it every time a sale changes."
- **VISUAL:** `AnalogyCard`: 12 slips fly into three baskets.

### Scene 2 · Show (85 s)
- **Beat 1**
  - **ON-SCREEN TEXT:** `=COUNTIF(B2:B13,"Maize")` → 5
  - **NARRATION:** "COUNTIF counts the slips in one basket. Look down the Crop column, count where it says Maize. Five."
  - **VISUAL:** `SheetGrid`: maize rows glow one by one, a counter goes to `5`.
- **Beat 2**
  - **ON-SCREEN TEXT:** `=SUMIF(B2:B13,"Maize",E2:E13)` → 9450
  - **NARRATION:** "SUMIF adds the money in one basket. Three parts: where to look, the Crop column. What to look for, Maize. What to add, the Total column. Nine thousand four hundred and fifty."
  - **VISUAL:** Maize rows glow; their totals fly into one cell that counts to `9450`.
- **Beat 3**
  - **ON-SCREEN TEXT:** Maize AND paid
  - **NARRATION:** "Now the chairperson asks: how much maize money did we actually receive? Two conditions. The crop is Maize, and Paid is Yes. Like two sieves, one after the other."
  - **VISUAL:** Two sieves stacked; rows fall through the first (maize), then the second (paid).
- **Beat 4**
  - **ON-SCREEN TEXT:** `=SUMIFS(E2:E13,B2:B13,"Maize",G2:G13,"Yes")` → 6500
  - **NARRATION:** "SUMIFS with an S takes many conditions. Careful: in SUMIFS, the money column comes first. Then each column with its condition. The answer: six thousand five hundred."
  - **VISUAL:** Three rows (5 Jan 2000, 2 Feb 1800, 23 Feb 2700) glow green; their amounts fly into `6500`. A sticky note reads "SUMIFS: money first".
- **Beat 5**
  - **ON-SCREEN TEXT:** `">1500"` · sign inside the quotes
  - **NARRATION:** "Conditions can use signs. Sales over one thousand five hundred: COUNTIF, the Total column, then greater than one thousand five hundred, inside quotes. Seven sales."
  - **VISUAL:** Seven rows glow.
- **Beat 6**
  - **ON-SCREEN TEXT:** `Contributions!D2:D16`
  - **NARRATION:** "These work across tabs too. On the co-op ledger, SUMIF looks at the Contributions tab and adds what member M zero zero one paid: one thousand five hundred."
  - **VISUAL:** `TabBar`: an arrow jumps from the Questions tab to the Contributions tab and back with `1500`.

### Scene 3 · Try it (20 s)
- **ON-SCREEN TEXT:** ⏸ Money owed: `=SUMIF(G2:G13,"No",E2:E13)`
- **NARRATION:** "Pause the video. Find the money still owed: add the Total column where Paid says No. You should get four thousand two hundred."
- **VISUAL:** `PauseAndTry`.

### Scene 4 · Check (18 s)
- **ON-SCREEN TEXT:** In SUMIFS, where does the money column go? · A) First ✓ · B) Last
- **NARRATION:** "In SUMIFS, where does the column to add go? First, or last? … First. SUMIFS: money first. Only plain SUMIF puts it last."
- **VISUAL:** `Quiz`; A green ✓.

### Scene 5 · Recap (10 s)
- **ON-SCREEN TEXT:** COUNTIF counts · SUMIF adds · SUMIFS: money first
- **NARRATION:** "COUNTIF counts the rows that match. SUMIF adds them. SUMIFS takes many conditions, with the money column first."
- **VISUAL:** `Recap`.

### Scene 6 · Next (5 s)
- **ON-SCREEN TEXT:** Next: Lookups
- **NARRATION:** "Next video: lookups. Finding a price on the price board."
- **VISUAL:** `Closing`.

---

## Video 3.8 · Lookups

**Goal:** Learners fetch a price from the Prices tab with VLOOKUP and FALSE, and understand `#N/A`.
**Outcome codes:** SS8 · **Session:** 8 · **Length:** about 3 min

### Scene 1 · Hook (12 s)
- **ON-SCREEN TEXT:** "How much are beans?"
- **NARRATION:** "A customer asks: how much are beans? The seller looks at her price board, finds the word Beans, and reads the number next to it. That is a lookup."
- **VISUAL:** `AnalogyCard`: a finger slides down a price board to Beans, then across to 130.

### Scene 2 · Show (95 s)
- **Beat 1**
  - **ON-SCREEN TEXT:** `=VLOOKUP(what, where, which column, FALSE)`
  - **NARRATION:** "VLOOKUP needs four things. What am I looking for. Where is the list. Which column has the answer. And FALSE, which means: exact match only."
  - **VISUAL:** Four labelled boxes slot into the formula one by one.
- **Beat 2**
  - **ON-SCREEN TEXT:** `=VLOOKUP(A2,Prices!$A$2:$B$6,2,FALSE)`
  - **NARRATION:** "On the Order tab, A two says Maize. The list is on the Prices tab, A two to B six, pinned with dollar signs. The answer is in column two. And FALSE."
  - **VISUAL:** `LookupDemo`: the word `Maize` travels from the Order tab across the `TabBar` to Prices, slides down column A, stops at Maize.
- **Beat 3**
  - **ON-SCREEN TEXT:** Maize → 45
  - **NARRATION:** "It finds Maize, moves across to column two, and brings back forty-five. Fill it down: Beans one hundred and thirty, Groundnuts one hundred and fifty."
  - **VISUAL:** `45` slides back to the Order tab; then `130` and `150` follow.
- **Beat 4**
  - **ON-SCREEN TEXT:** Rice → `#N/A`
  - **NARRATION:** "Rice is not on the price board. The answer is hash N slash A: not available. I looked, and it is not in the list. It is an honest answer, not a broken computer."
  - **VISUAL:** `Rice` travels down the list, finds nothing, comes back holding a `#N/A` card.
- **Beat 5**
  - **ON-SCREEN TEXT:** `Maiz` → `#N/A`
  - **NARRATION:** "A spelling mistake does the same. M A I Z without the E is not Maize. Check the spelling, and watch for extra spaces."
  - **VISUAL:** `Maiz` with a missing letter; `#N/A`.
- **Beat 6**
  - **ON-SCREEN TEXT:** No FALSE: Cassava → 130 ✗
  - **NARRATION:** "Now the trap. Leave out FALSE, or write TRUE, and look up Cassava. Calc says one hundred and thirty. That is the beans price! Cassava is thirty. A wrong price with no warning. So names always need FALSE."
  - **VISUAL:** A lazy clerk jumps to the middle of the list and grabs the wrong row; red ✗.
- **Beat 7**
  - **ON-SCREEN TEXT:** `IFERROR(…,"Not in list")`
  - **NARRATION:** "To show a friendly message instead of hash N slash A, wrap the lookup in IFERROR. Rice now shows: Not in list."
  - **VISUAL:** The `#N/A` card is covered by a green "Not in list" card.

### Scene 3 · Try it (20 s)
- **ON-SCREEN TEXT:** ⏸ 12 kg Groundnuts: total?
- **NARRATION:** "Pause the video. On your Order tab, look up the price of groundnuts, and multiply by twelve kilos. You should get one thousand eight hundred."
- **VISUAL:** `PauseAndTry`.

### Scene 4 · Check (18 s)
- **ON-SCREEN TEXT:** What does `#N/A` mean? · A) Not in the list ✓ · B) The computer is broken · C) Divided by zero
- **NARRATION:** "What does hash N slash A mean in a lookup? … The thing was not found in the list. Check the spelling, or add it to the list."
- **VISUAL:** `Quiz`; A green ✓.

### Scene 5 · Recap (10 s)
- **ON-SCREEN TEXT:** What · where · which column · FALSE · `#N/A` = not found
- **NARRATION:** "VLOOKUP: what, where, which column, FALSE. Always FALSE for names. And hash N slash A means: not found."
- **VISUAL:** `Recap`.

### Scene 6 · Next (5 s)
- **ON-SCREEN TEXT:** Next: Cleaning messy text
- **NARRATION:** "Next video: cleaning messy text, so lookups find every name."
- **VISUAL:** `Closing`.

---

## Video 3.9 · Cleaning messy text

**Goal:** Learners clean messy names with `PROPER(TRIM())` so that one person is counted as one.
**Outcome codes:** SS9 · **Session:** 9 · **Length:** about 2 min 40 s

### Scene 1 · Hook (12 s)
- **ON-SCREEN TEXT:** One man, three spellings
- **NARRATION:** "Three clerks write in the co-op book. One writes john banda with spaces in front. One writes it in capitals. One puts two spaces in the middle. To us, it is one man. To the computer, three."
- **VISUAL:** `AnalogyCard`: three handwritten versions of John Banda.

### Scene 2 · Show (85 s)
- **Beat 1**
  - **ON-SCREEN TEXT:** COUNTIF → 1 ✗ (should be 3)
  - **NARRATION:** "Count John Banda with COUNTIF. The answer is one. Capitals do not matter to COUNTIF, but spaces do. The computer misses two of his rows."
  - **VISUAL:** `SheetGrid` with the five messy names; only `JOHN BANDA` glows.
- **Beat 2**
  - **ON-SCREEN TEXT:** `=LEN(A2)` → 12 · John Banda = 10
  - **NARRATION:** "LEN counts the characters, spaces too. John Banda, cleanly written, has ten. The messy one in A two has twelve. Two hidden spaces."
  - **VISUAL:** Each character, including spaces shown as □, gets a counter tick.
- **Beat 3**
  - **ON-SCREEN TEXT:** TRIM = broom
  - **NARRATION:** "TRIM is a broom. It sweeps away spaces at the start and the end, and makes double spaces in the middle single."
  - **VISUAL:** A broom sweeps the □ boxes out of `"  john banda"`.
- **Beat 4**
  - **ON-SCREEN TEXT:** PROPER = First Letter Big
  - **NARRATION:** "PROPER makes the first letter of each word big, like names in a register. UPPER makes all capitals. LOWER makes all small."
  - **VISUAL:** `CaseMatching`: letters flip size.
- **Beat 5**
  - **ON-SCREEN TEXT:** `=PROPER(TRIM(A2))` → John Banda ×3
  - **NARRATION:** "Put them together: PROPER of TRIM of A two. All three messy versions pass through and come out the same: John Banda."
  - **VISUAL:** The three messy strings enter a TRIM funnel, then a PROPER funnel, and come out as three identical green `John Banda` cards.
- **Beat 6**
  - **ON-SCREEN TEXT:** Paste values only · Ctrl+Shift+V
  - **NARRATION:** "To keep the clean names, copy them, and paste values only with Control, Shift, V. Now COUNTIF says three. Remember the capitals video: John and JOHN look different to some programs. Clean first."
  - **VISUAL:** `Keycap` Ctrl + Shift + V; the count changes from `1` to `3`; a small thumbnail of video 1.10.

### Scene 3 · Try it (20 s)
- **ON-SCREEN TEXT:** ⏸ Clean `peter phiri  `
- **NARRATION:** "Pause the video. In a cell next to peter phiri with two spaces at the end, write PROPER of TRIM. You should see Peter Phiri, with capitals and no extra spaces."
- **VISUAL:** `PauseAndTry`.

### Scene 4 · Check (18 s)
- **ON-SCREEN TEXT:** `=LEN("John Banda")` · A) 10 ✓ · B) 9
- **NARRATION:** "What is LEN of John Banda? Ten, or nine? … Ten. Nine letters, and the space counts too."
- **VISUAL:** `Quiz`; A green ✓.

### Scene 5 · Recap (10 s)
- **ON-SCREEN TEXT:** TRIM sweeps · PROPER tidies · LEN finds hidden spaces
- **NARRATION:** "TRIM sweeps away extra spaces. PROPER makes names tidy. LEN shows hidden spaces. Clean data counts right."
- **VISUAL:** `Recap`.

### Scene 6 · Next (5 s)
- **ON-SCREEN TEXT:** Next: Dates and money
- **NARRATION:** "Next video: dates and money. Counting days and rounding to the cent."
- **VISUAL:** `Closing`.

---

## Video 3.10 · Dates and money

**Goal:** Learners count days between dates, find a due date, and round money correctly.
**Outcome codes:** SS10, SS11 · **Session:** 10 · **Length:** about 2 min 50 s

### Scene 1 · Hook (12 s)
- **ON-SCREEN TEXT:** How many days until…?
- **NARRATION:** "The goats were vaccinated today. The next dose is in three weeks. When is that? And how many days until the loan is due? A calendar helps. So does the spreadsheet."
- **VISUAL:** `AnalogyCard`: a wall calendar and a goat.

### Scene 2 · Show (90 s)
- **Beat 1**
  - **ON-SCREEN TEXT:** 2026-12-22 = day 46378
  - **NARRATION:** "Inside the computer, every date is a number of days. Twenty-second December twenty twenty-six is day forty-six thousand three hundred and seventy-eight. So we can add and subtract dates."
  - **VISUAL:** `CalendarStrip` (new): the date box flips to show `46378`.
- **Beat 2**
  - **ON-SCREEN TEXT:** `=B3-B1` → 21 days
  - **NARRATION:** "Today is in B one. The vaccination date, twelfth January twenty twenty-seven, is in B three. B three minus B one: twenty-one days to wait."
  - **VISUAL:** `CalendarStrip` counts 21 boxes from 22 Dec to 12 Jan.
- **Beat 3**
  - **ON-SCREEN TEXT:** Shows a date? → Format as Number
  - **NARRATION:** "If the answer looks like a date, it is only the wrong format. Choose Format, Cells, Number. The answer is still twenty-one."
  - **VISUAL:** A cell showing a strange date flips to `21`.
- **Beat 4**
  - **ON-SCREEN TEXT:** `=EDATE(C2,6)` → 2027-04-01
  - **NARRATION:** "EDATE gives the same day, some months later. A loan starts on the first of October twenty twenty-six, for six months. It is due on the first of April twenty twenty-seven."
  - **VISUAL:** The calendar jumps month by month, six times.
- **Beat 5**
  - **ON-SCREEN TEXT:** `=ROUND(1234.567,2)` → 1234.57
  - **NARRATION:** "Money needs rounding. ROUND of one thousand two hundred thirty-four point five six seven, to two places, gives one thousand two hundred thirty-four point five seven. Correct to the cent."
  - **VISUAL:** The number snaps; the last digit falls away.
- **Beat 6**
  - **ON-SCREEN TEXT:** 5000 × 2% × 6 = 600 · `=ROUNDUP(5600/6,0)` → 934
  - **NARRATION:** "A practice loan: five thousand at two percent a month, flat, for six months. Interest six hundred. Total five thousand six hundred. Divide by six and round up: nine hundred and thirty-four a month. Real loans have their own terms. Always read them."
  - **VISUAL:** A loan card fills in line by line; the monthly amount rounds **up** with an arrow.

### Scene 3 · Try it (20 s)
- **ON-SCREEN TEXT:** ⏸ Days from 2026-12-22 to 2027-01-31
- **NARRATION:** "Pause the video. Type both dates in cells, then subtract the earlier one from the later one. You should get forty days."
- **VISUAL:** `PauseAndTry`.

### Scene 4 · Check (18 s)
- **ON-SCREEN TEXT:** Why ROUNDUP for the monthly payment? · A) So payments cover the total ✓ · B) Bigger numbers look better
- **NARRATION:** "Why do we use ROUNDUP for the monthly payment, and not ROUND? … So that the payments add up to at least the total. Round down, and the loan is never fully paid."
- **VISUAL:** `Quiz`; A green ✓.

### Scene 5 · Recap (10 s)
- **ON-SCREEN TEXT:** Dates are days · Subtract to count · ROUND to the cent
- **NARRATION:** "Dates are numbers of days, so subtract to count them. EDATE finds a date months later. ROUND makes money correct to the cent."
- **VISUAL:** `Recap`.

### Scene 6 · Next (5 s)
- **ON-SCREEN TEXT:** Next: Live lists
- **NARRATION:** "Next video: live lists that build themselves."
- **VISUAL:** `Closing`.

---

## Video 3.11 · Live lists: UNIQUE, SORT, FILTER

**Goal:** Learners make lists that build themselves with UNIQUE, SORT and FILTER, and know which versions have them.
**Outcome codes:** SS12 · **Session:** 11 · **Length:** about 2 min 30 s

### Scene 1 · Hook (12 s)
- **ON-SCREEN TEXT:** Call each name once
- **NARRATION:** "When the secretary calls the register, she calls each name once, even if that person paid five times. That is UNIQUE."
- **VISUAL:** `AnalogyCard`: a register; repeated names fade, one of each stays.

### Scene 2 · Show (75 s)
- **Beat 1**
  - **ON-SCREEN TEXT:** Needs Calc 24.8+ · Excel 2021/365 · Google Sheets
  - **NARRATION:** "First, check your version: Help, About. These functions need LibreOffice Calc twenty-four point eight or newer, Excel twenty twenty-one or Microsoft three six five, or Google Sheets. Older versions show hash NAME. Then use AutoFilter and pivot tables instead."
  - **VISUAL:** `MockWindow` About box with the version number circled.
- **Beat 2**
  - **ON-SCREEN TEXT:** `=UNIQUE(B2:B13)` → Maize, Beans, Tomatoes
  - **NARRATION:** "Equals UNIQUE of the Crop column. Twelve rows collapse into three: Maize, Beans, Tomatoes. One formula fills many cells. We say the answer spills."
  - **VISUAL:** `SheetGrid`: the 12 crop cells slide together and merge into three; they spill down from J2.
- **Beat 3**
  - **ON-SCREEN TEXT:** `=SORT(UNIQUE(B2:B13))` → Beans, Maize, Tomatoes
  - **NARRATION:** "Wrap it in SORT, and the list is A to Z: Beans, Maize, Tomatoes."
  - **VISUAL:** The three cards reorder themselves.
- **Beat 4**
  - **ON-SCREEN TEXT:** `=FILTER(A2:G13,G2:G13="No")` → 3 rows
  - **NARRATION:** "FILTER is a sieve. Show the whole table, but only where Paid is No. Three unpaid sales fall through: one thousand two hundred, one thousand two hundred and fifty, and one thousand seven hundred and fifty."
  - **VISUAL:** The table pours through a sieve; three rows land below.
- **Beat 5**
  - **ON-SCREEN TEXT:** New unpaid sale → 4 rows
  - **NARRATION:** "Add a new unpaid sale and widen the range. The list grows by itself to four rows. Keep the cells below empty, so the answer has room. If something is in the way, Excel shows hash SPILL, and Calc shows an error too. Clear those cells, and the list comes back."
  - **VISUAL:** Row 14 appears; the filtered list grows by one.

### Scene 3 · Try it (20 s)
- **ON-SCREEN TEXT:** ⏸ `=SORT(UNIQUE(F2:F13))`
- **NARRATION:** "Pause the video. If your version has these functions, list each buyer once, A to Z. You should see Hillside School, Rose's Shop, Town Trader. If not, use AutoFilter on the Buyer column."
- **VISUAL:** `PauseAndTry`.

### Scene 4 · Check (18 s)
- **ON-SCREEN TEXT:** Calc 24.2: can you use FILTER? · A) No: use AutoFilter or a pivot ✓ · B) Yes
- **NARRATION:** "Your Calc is version twenty-four point two. Can you use FILTER? … No. It needs twenty-four point eight. Use AutoFilter or a pivot table instead."
- **VISUAL:** `Quiz`; A green ✓.

### Scene 5 · Recap (10 s)
- **ON-SCREEN TEXT:** UNIQUE once · SORT in order · FILTER a sieve
- **NARRATION:** "UNIQUE lists each thing once. SORT puts it in order. FILTER keeps only what you want. Keep the cells below empty."
- **VISUAL:** `Recap`.

### Scene 6 · Next (5 s)
- **ON-SCREEN TEXT:** Next: Pivot tables
- **NARRATION:** "Next video: pivot tables. The tally sheet the computer makes for you."
- **VISUAL:** `Closing`.

---

## Video 3.12 · Pivot tables

**Goal:** Learners summarise sales by month and crop with a pivot table, refresh it, and draw a chart from it.
**Outcome codes:** SS13 · **Session:** 11 · **Length:** about 2 min 50 s

### Scene 1 · Hook (12 s)
- **ON-SCREEN TEXT:** Months down · crops across
- **NARRATION:** "At the end of the season, the store keeper makes a tally sheet. Months down the side, crops across the top, and a total in every box."
- **VISUAL:** `AnalogyCard`: a hand-drawn 3 × 3 tally grid.

### Scene 2 · Show (90 s)
- **Beat 1**
  - **ON-SCREEN TEXT:** Month: `=TEXT(A2,"yyyy-mm")`
  - **NARRATION:** "First, a helper column. In H two, equals TEXT of the date, with the pattern year, year, year, year, dash, month, month. January sales say twenty twenty-six dash zero one."
  - **VISUAL:** `SheetGrid`: column H fills with `2026-01`, `2026-02`, `2026-03`.
- **Beat 2**
  - **ON-SCREEN TEXT:** Insert > Pivot Table
  - **NARRATION:** "Select the table, A one to H thirteen. Choose Insert, Pivot Table, Current selection. Drag Month to Row Fields, Crop to Column Fields, and Total to Data Fields."
  - **VISUAL:** `MockWindow`: the Pivot Table Layout dialog; three field buttons are dragged into place.
- **Beat 3**
  - **ON-SCREEN TEXT:** Rows slide into boxes
  - **NARRATION:** "Watch each sale slide into its box. The January maize box gets two sales: two thousand and one thousand two hundred."
  - **VISUAL:** `PivotDemo`: 12 rows slide into crop × month boxes.
- **Beat 4**
  - **ON-SCREEN TEXT:** March 8050 · February maize 4500 · Total 21500
  - **NARRATION:** "The totals appear. March sold the most: eight thousand and fifty. February maize: four thousand five hundred. And the grand total is twenty-one thousand five hundred, the same as our SUM. Always check that."
  - **VISUAL:** Box totals count up; the grand total gets a green ✓ next to the SUM from video 3.4.
- **Beat 5**
  - **ON-SCREEN TEXT:** Changed data? Right-click → Refresh
  - **NARRATION:** "A pivot table does not update by itself in Calc or Excel. Change a price, then right-click the pivot and choose Refresh."
  - **VISUAL:** A price changes; the pivot stays grey until Refresh is clicked, then updates.
- **Beat 6**
  - **ON-SCREEN TEXT:** Pivot → chart
  - **NARRATION:** "Select the crop totals and insert a column chart. Now everyone at the meeting can see which crop earned the most."
  - **VISUAL:** `PivotDemo` totals rise into bars.

### Scene 3 · Try it (20 s)
- **ON-SCREEN TEXT:** ⏸ Pivot of Kg by month and crop
- **NARRATION:** "Pause the video. Make a second pivot, but put Kg in Data Fields instead of Total. January maize should be eighty kilos, and the grand total three hundred and forty-five. Check the grand total against SUM of the Kg column."
- **VISUAL:** `PauseAndTry`.

### Scene 4 · Check (18 s)
- **ON-SCREEN TEXT:** You changed a price. The pivot shows the old total. · A) Right-click → Refresh ✓ · B) Make a new file
- **NARRATION:** "You changed a price, but the pivot still shows the old total. What do you do? … Right-click the pivot and choose Refresh."
- **VISUAL:** `Quiz`; A green ✓.

### Scene 5 · Recap (10 s)
- **ON-SCREEN TEXT:** Helper Month column · Rows, columns, data · Refresh
- **NARRATION:** "Add a Month column. Choose rows, columns and data. Check the grand total, and refresh after changes."
- **VISUAL:** `Recap`.

### Scene 6 · Next (5 s)
- **ON-SCREEN TEXT:** Next: Protecting the sheet
- **NARRATION:** "Next video: protecting the sheet from bad data."
- **VISUAL:** `Closing`.

---

## Video 3.13 · Protecting the sheet

**Goal:** Learners stop bad data with drop-down lists and number rules, and highlight problems with conditional formatting.
**Outcome codes:** SS14 · **Session:** 12 · **Length:** about 2 min 40 s

### Scene 1 · Hook (12 s)
- **ON-SCREEN TEXT:** Blank page or tick boxes?
- **NARRATION:** "Give ten people a blank page and ask for the crop. You get maize, Maize, MAIZE, mahindi. Give them three tick boxes, and you get only three answers."
- **VISUAL:** `AnalogyCard`: messy handwriting on the left; a neat form with tick boxes on the right.

### Scene 2 · Show (85 s)
- **Beat 1**
  - **ON-SCREEN TEXT:** Data > Validity > Cell range
  - **NARRATION:** "Select the Crop column, B two to B fifty. Choose Data, Validity. Allow: Cell range. The source is the crop list on the Prices tab. Tick Show selection list."
  - **VISUAL:** `MockWindow`: the Validity dialog fills in.
- **Beat 2**
  - **ON-SCREEN TEXT:** ▼ Maize · Beans · Tomatoes …
  - **NARRATION:** "Click a cell. A small arrow appears. Pick a crop from the list. No typing, no spelling mistakes."
  - **VISUAL:** A drop-down opens under B14; Beans is chosen.
- **Beat 3**
  - **ON-SCREEN TEXT:** `mahindi` ✗ Choose a crop from the list.
  - **NARRATION:** "Type mahindi instead, and press Enter. The cell refuses it, with your own message: Choose a crop from the list."
  - **VISUAL:** A stop sign pops up; the entry bounces out; red ✗.
- **Beat 4**
  - **ON-SCREEN TEXT:** Kg: whole number, 1 to 1000
  - **NARRATION:** "A number rule for kilos: whole numbers from one to one thousand. Zero is refused. Twelve point five is refused. Twenty-five is accepted."
  - **VISUAL:** Three entries try to enter; two bounce out, `25` goes in ✓.
- **Beat 5**
  - **ON-SCREEN TEXT:** Paid = "No" → red
  - **NARRATION:** "Now colours. Format, Conditional, Condition. Cell value is equal to No, in quotes. Style: Bad. The three unpaid sales turn red. When one is paid, the red goes away by itself."
  - **VISUAL:** G4, G8, G12 turn red; G4 changes to Yes and returns to white.
- **Beat 6**
  - **ON-SCREEN TEXT:** Paste goes around the rule ⚠
  - **NARRATION:** "A warning. If someone copies a word and pastes it, the rule is skipped. Spreadsheet rules are polite signs on the door. A database, next topic, checks every sack."
  - **VISUAL:** A pasted `mahindi` slips past the guard; a sign on a door reads "Please".

### Scene 3 · Try it (20 s)
- **ON-SCREEN TEXT:** ⏸ Paid: drop-down Yes / No
- **NARRATION:** "Pause the video. Make a drop-down for the Paid column with two entries, Yes and No, one per line. Then try typing maybe. It should be refused."
- **VISUAL:** `PauseAndTry`.

### Scene 4 · Check (18 s)
- **ON-SCREEN TEXT:** Can someone get around a drop-down? · A) Yes, by pasting ✓ · B) Never
- **NARRATION:** "Can someone still put a wrong crop name in a cell with a drop-down? … Yes. By pasting over it, or by deleting the rule. That is why databases have stronger rules."
- **VISUAL:** `Quiz`; A green ✓.

### Scene 5 · Recap (10 s)
- **ON-SCREEN TEXT:** Drop-downs stop typos · Colours show problems · Paste can break rules
- **NARRATION:** "Drop-down lists and number rules stop bad data. Colour rules show problems by themselves. But pasting can go around them."
- **VISUAL:** `Recap`.

### Scene 6 · Next (5 s)
- **ON-SCREEN TEXT:** Next: When a spreadsheet isn't enough
- **NARRATION:** "Next video: when a spreadsheet is not enough."
- **VISUAL:** `Closing`.

---

## Video 3.14 · When formulas break

**Goal:** Learners read the common error codes and fix each one.
**Outcome codes:** SS15 · **Session:** 6 · **Length:** about 2 min 50 s

### Scene 1 · Hook (12 s)
- **ON-SCREEN TEXT:** Warning lights, not anger
- **NARRATION:** "A motorbike has warning lights. Each one tells you what is wrong. A spreadsheet error is the same. It is not the computer being angry. It is a short message."
- **VISUAL:** `AnalogyCard`: a dashboard with lights.

### Scene 2 · Show (95 s)
- **Beat 1**
  - **ON-SCREEN TEXT:** `#DIV/0!`
  - **NARRATION:** "Hash DIV slash zero. You divided by zero, or by an empty cell. You cannot share among nobody. Fix: check the cell you divide by."
  - **VISUAL:** `ErrorCard` (new): front shows `#DIV/0!`; it flips to show `=E2/0` and an empty cell; `MangoShare` with zero baskets.
- **Beat 2**
  - **ON-SCREEN TEXT:** `#N/A`
  - **NARRATION:** "Hash N slash A. Not available. The thing you looked for is not in the list, like Rice on our price board. Fix: check the spelling, or add it to the list."
  - **VISUAL:** `ErrorCard` flips to `=MATCH("Rice",B2:B13,0)`.
- **Beat 3**
  - **ON-SCREEN TEXT:** `#VALUE!`
  - **NARRATION:** "Hash VALUE. Maths with words. A number plus a crop name cannot be done. Fix: make sure the cells hold numbers. Numbers sit on the right."
  - **VISUAL:** `ErrorCard` flips to `=C2+B2` with `50 + Maize`.
- **Beat 4**
  - **ON-SCREEN TEXT:** `#NAME?`
  - **NARRATION:** "Hash NAME question mark. An unknown name. A function spelled wrong, like SUMM with two Ms, or a word without quotes. Fix the spelling, and put words in quotes."
  - **VISUAL:** `ErrorCard` flips to `=SUMM(E2:E13)`; the extra M is struck out.
- **Beat 5**
  - **ON-SCREEN TEXT:** `#REF!`
  - **NARRATION:** "Hash REF. The cell the formula pointed at was deleted. A column, or a whole tab. Fix: press Control Z at once, or write the formula again."
  - **VISUAL:** `ErrorCard`: column G is deleted and the arrow into H1 snaps; `Keycap` Ctrl + Z.
- **Beat 6**
  - **ON-SCREEN TEXT:** `###` = too narrow (not an error)
  - **NARRATION:** "Hash hash hash is not an error. The column is too narrow to show the number. Double-click the edge of the column to widen it."
  - **VISUAL:** A narrow column widens and the number appears.
- **Beat 7**
  - **ON-SCREEN TEXT:** `IFERROR(…, "message")`
  - **NARRATION:** "IFERROR shows a friendly message instead of an error. But it is a cloth over a hole in the floor. First ask why the hole is there."
  - **VISUAL:** A cloth covers a hole; a question mark appears above it.

### Scene 3 · Try it (20 s)
- **ON-SCREEN TEXT:** ⏸ Make `#NAME?` then fix it
- **NARRATION:** "Pause the video. In an empty cell, type equals IF, B two equals Maize without quotes, then a, then b. See hash NAME. Now add quotes around Maize and watch it work."
- **VISUAL:** `PauseAndTry`.

### Scene 4 · Check (18 s)
- **ON-SCREEN TEXT:** You see `###`. Is it an error? · A) No: widen the column ✓ · B) Yes: delete the cell
- **NARRATION:** "You see three hash signs in a cell. Is it an error? … No. The column is too narrow. Widen it."
- **VISUAL:** `Quiz`; A green ✓.

### Scene 5 · Recap (10 s)
- **ON-SCREEN TEXT:** Read the code · Find the cause · Fix, don't hide
- **NARRATION:** "Read the code. Find the cause. Fix it, do not just hide it."
- **VISUAL:** `Recap`.

### Scene 6 · Next (5 s)
- **ON-SCREEN TEXT:** Next: Totals with conditions
- **NARRATION:** "Next video: totals with conditions."
- **VISUAL:** `Closing`.

---

## Video 3.15 · When a spreadsheet isn't enough

**Goal:** Learners save a tab as CSV and explain why a growing co-op needs a database.
**Outcome codes:** SS16 · **Session:** 13 · **Length:** about 2 min 50 s

### Scene 1 · Hook (12 s)
- **ON-SCREEN TEXT:** One book, many writers
- **NARRATION:** "One exercise book works well when one careful person keeps it. But what happens when the whole co-op writes in it, in three different copies?"
- **VISUAL:** `AnalogyCard`: three hands reaching for one book.

### Scene 2 · Show (90 s)
- **Beat 1**
  - **ON-SCREEN TEXT:** Three copies, three totals
  - **NARRATION:** "The chairperson has the file on her laptop. The treasurer has a copy on a USB stick. The secretary has one on his phone. Each adds payments. At the meeting, the totals are different. Which one is right? Nobody knows."
  - **VISUAL:** Three laptops/phones each show a different Report total; question marks.
- **Beat 2**
  - **ON-SCREEN TEXT:** JOHN BANDA ×2
  - **NARRATION:** "Someone adds JOHN BANDA as a new member. Now John is in the list twice. The spreadsheet does not stop duplicates."
  - **VISUAL:** `SheetGrid`: a second John row slides in and glows red.
- **Beat 3**
  - **ON-SCREEN TEXT:** No real rules · no real links
  - **NARRATION:** "Pasting goes around our drop-downs. And if we delete Samuel's row from Members, his payments stay, with no owner. A database keeps one shared copy, with rules and links that cannot be skipped."
  - **VISUAL:** A member row is torn out; the Contributions rows that pointed to it turn grey with `#N/A`.
- **Beat 4**
  - **ON-SCREEN TEXT:** CSV = Comma-Separated Values
  - **NARRATION:** "So we move the register into a database. The bridge is a CSV file: plain text, one line per row, commas between the values. No colours, no formulas, only one tab."
  - **VISUAL:** `CsvView` (new): the Members tab melts into text lines with commas.
- **Beat 5**
  - **ON-SCREEN TEXT:** File > Save As > Text CSV · UTF-8 · `,`
  - **NARRATION:** "Click the tab you want. File, Save As, Text CSV. Choose U T F eight, a comma between fields, and tick Save cell content as shown. Only this one tab is saved."
  - **VISUAL:** `MockWindow`: the Export Text File dialog fills in.
- **Beat 6**
  - **ON-SCREEN TEXT:** `M001,Amina Okello,Riverside,0700000101,2024-01-15`
  - **NARRATION:** "Open it in a text editor. Check that the phone keeps its zero, and the dates are year, month, day. Close it without saving. Your dot O D S file stays the master book."
  - **VISUAL:** `CsvView` text lines; the `0` and the date glow green ✓.

### Scene 3 · Try it (20 s)
- **ON-SCREEN TEXT:** ⏸ Save members.csv · look inside
- **NARRATION:** "Pause the video. Save your members tab as members dot C S V, and open it in a text editor. Count the lines. You should see nine: the heading and eight members."
- **VISUAL:** `PauseAndTry`.

### Scene 4 · Check (18 s)
- **ON-SCREEN TEXT:** A CSV keeps… · A) The values of one tab ✓ · B) All tabs, formulas and colours
- **NARRATION:** "What does a CSV file keep? … Only the values of one tab. It loses formulas, colours, rules, links and the other tabs."
- **VISUAL:** `Quiz`; A green ✓.

### Scene 5 · Recap (10 s)
- **ON-SCREEN TEXT:** Copies clash · Duplicates · Weak rules → database
- **NARRATION:** "Copies clash, duplicates creep in, and rules can be skipped. That is when a co-op needs a database. CSV is the bridge."
- **VISUAL:** `Recap`.

### Scene 6 · Next (5 s)
- **ON-SCREEN TEXT:** Next topic: Databases
- **NARRATION:** "Next topic: databases. Bring your members and contributions CSV files."
- **VISUAL:** `Closing`.

---

## Video 3.16 · Sheet tabs

**Goal:** Learners add, rename, colour, move, copy and delete tabs, keep one table per tab, and write a formula that reaches another tab.
**Outcome codes:** SS17 · **Session:** 5 (teach after video 3.4) · **Length:** about 3 min

### Scene 1 · Hook (12 s)
- **ON-SCREEN TEXT:** One file, many pages
- **NARRATION:** "The co-op's box file has dividers. Members in one part, payments in another, prices in another. You never write the prices in the middle of the members list."
- **VISUAL:** `AnalogyCard`: a box file with coloured dividers.

### Scene 2 · Show (100 s)
- **Beat 1**
  - **ON-SCREEN TEXT:** Workbook = file · Sheet = page · Tab = label
  - **NARRATION:** "A Calc file is a workbook. Each page in it is a sheet. At the bottom left, each sheet has a tab, like the paper tab on a divider. Click a tab to open that page."
  - **VISUAL:** `MockWindow` (Calc) with `TabBar` (new) showing `Sales` and `Practice`; a click switches pages.
- **Beat 2**
  - **ON-SCREEN TEXT:** Ctrl+Page Down ▶ · ◀ Ctrl+Page Up
  - **NARRATION:** "Move without the mouse. Control and Page Down goes to the next tab. Control and Page Up goes back. On small laptops, hold the F N key too."
  - **VISUAL:** `Keycap` Ctrl + PgDn; the active tab slides right; then Ctrl + PgUp.
- **Beat 3**
  - **ON-SCREEN TEXT:** Right-click a tab → Insert · Rename · Tab Color
  - **NARRATION:** "Right-click a tab. Insert Sheet adds a new page. Name it Prices. Add another called Summary. Double-click a tab to rename it. Tab Color gives each one a colour."
  - **VISUAL:** `TabBar`: `Prices` and `Summary` pop in; tabs turn green, orange and blue.
- **Beat 4**
  - **ON-SCREEN TEXT:** Drag = move · Move or Copy = copy · Delete + Ctrl+Z
  - **NARRATION:** "Drag a tab to move it. Move or Copy Sheet makes a copy, called Sales underscore two. Delete Sheet removes a page. Control Z at once brings it back."
  - **VISUAL:** A tab slides along; a copy splits off; a tab vanishes and reappears with `Keycap` Ctrl + Z.
- **Beat 5**
  - **ON-SCREEN TEXT:** One table per tab
  - **NARRATION:** "The rule: one table per tab. Sales on Sales. Prices on Prices. Totals on Summary. Then sorting and pivot tables never mix two tables, and everyone knows where to look."
  - **VISUAL:** Three tables fly to their own tabs.
- **Beat 6**
  - **ON-SCREEN TEXT:** `=SUM(Sales!E2:E13)` → 21500
  - **NARRATION:** "A formula can reach another tab. On Summary, type equals SUM, open bracket, then click the Sales tab and drag over E two to E thirteen. Close the bracket and press Enter. Twenty-one thousand five hundred."
  - **VISUAL:** `SheetGrid` with `TabBar`: an arrow jumps from the Summary tab to the Sales tab, gathers the range, and jumps back with `21500`.
- **Beat 7**
  - **ON-SCREEN TEXT:** `Prices!B2` = tab Prices, cell B2 · Calc style: `$Prices.B2`
  - **NARRATION:** "Read it as: the tab name, an exclamation mark, then the cell. Prices, exclamation mark, B two: the maize price, forty-five. With Calc's own setting, the same cell is written dollar Prices, dot, B two. Same cell, another style."
  - **VISUAL:** The two spellings appear side by side, both pointing to the same glowing cell.
- **Beat 8**
  - **ON-SCREEN TEXT:** Rename → follows ✓ · Delete → `#REF!` ✗
  - **NARRATION:** "Rename a tab, and formulas follow it. Delete a tab, and formulas that used it show hash REF."
  - **VISUAL:** Tab renamed to `PriceList`; the formula text updates (✓). A copy tab deleted; a cell shows `#REF!` (✗).

### Scene 3 · Try it (25 s)
- **ON-SCREEN TEXT:** ⏸ Add a Prices tab · colour it · `=100*Prices!B2`
- **NARRATION:** "Pause the video. Add a tab called Prices and give it a colour. Type the maize price, forty-five, in B two. On another tab, write equals one hundred times Prices, exclamation mark, B two. You should get four thousand five hundred."
- **VISUAL:** `PauseAndTry`.

### Scene 4 · Check (18 s)
- **ON-SCREEN TEXT:** `=Prices!B3` means? · A) Cell B3 on the Prices tab ✓ · B) Price times B3
- **NARRATION:** "What does Prices, exclamation mark, B three mean? … Cell B three on the tab called Prices. In our file, that is the beans price, one hundred and thirty."
- **VISUAL:** `Quiz`; A green ✓.

### Scene 5 · Recap (10 s)
- **ON-SCREEN TEXT:** One table per tab · Ctrl+Page Down/Up · `Tab!Cell`
- **NARRATION:** "One table per tab. Control Page Down and Page Up to move. And tab name, exclamation mark, cell, to reach across."
- **VISUAL:** `Recap`.

### Scene 6 · Next (5 s)
- **ON-SCREEN TEXT:** Next: Links in a workbook
- **NARRATION:** "Next video: links, and a Contents tab that points the way."
- **VISUAL:** `Closing`.

---

## Video 3.17 · Links in a workbook

**Goal:** Learners add links with Ctrl+K and `HYPERLINK()`, and build a Contents tab that links to every tab.
**Outcome codes:** SS18 · **Session:** 5 · **Length:** about 2 min 40 s

### Scene 1 · Hook (12 s)
- **ON-SCREEN TEXT:** A signboard at the gate
- **NARRATION:** "At the gate of a big market there is a signboard: vegetables this way, grain that way, animals over there. It saves visitors from getting lost."
- **VISUAL:** `AnalogyCard`: a market gate with a signboard and arrows.

### Scene 2 · Show (85 s)
- **Beat 1**
  - **ON-SCREEN TEXT:** Contents tab = the signboard
  - **NARRATION:** "Our workbook gets a signboard too: a tab called Contents, at the front. It lists every tab and what is on it."
  - **VISUAL:** `TabBar`: a yellow `Contents` tab slides in at the far left; a table appears: Tab, What is on it.
- **Beat 2**
  - **ON-SCREEN TEXT:** Ctrl+K → Document → Target in Document
  - **NARRATION:** "Click a cell and press Control K. Choose Document on the left. Leave the path empty, which means this file. Click Target in Document, pick the Sales sheet, then Apply and Close. Type the text Sales, and click OK."
  - **VISUAL:** `MockWindow`: the Hyperlink dialog; `Keycap` Ctrl + K; the Sheets list opens and Sales is chosen.
- **Beat 3**
  - **ON-SCREEN TEXT:** Ctrl + click = follow
  - **NARRATION:** "To follow a link in Calc, hold Control and click. A plain click only selects the cell. In Excel and Google Sheets, a plain click is enough."
  - **VISUAL:** `LinkJump` (new): `Keycap` Ctrl held, a click ripple on the link, the view slides to the Sales tab.
- **Beat 4**
  - **ON-SCREEN TEXT:** `=HYPERLINK("#Prices.A1","Prices")`
  - **NARRATION:** "Or use a formula. Equals HYPERLINK, open bracket, in quotes hash Prices dot A one, comma, in quotes Prices, close bracket. The hash means inside this file. The second part is the word to show."
  - **VISUAL:** The formula types in; the two parts are labelled "where" and "text to show".
- **Beat 5**
  - **ON-SCREEN TEXT:** Ctrl+K → Internet → `https://…`
  - **NARRATION:** "A link can also go to a web page. Control K, choose Internet, and type the web address. It opens in the browser, only when there is internet."
  - **VISUAL:** `LinkJump`: the view slides out of Calc into a simple browser frame.
- **Beat 6**
  - **ON-SCREEN TEXT:** "Back to Contents" on every tab
  - **NARRATION:** "Put a Back to Contents link on each tab, so nobody gets lost. Now anyone who opens the file starts at the signboard."
  - **VISUAL:** Small "Back to Contents" links appear on Prices and Summary; a loop of jumps.

### Scene 3 · Try it (20 s)
- **ON-SCREEN TEXT:** ⏸ Contents: a link to Summary
- **NARRATION:** "Pause the video. On your Contents tab, add a link to the Summary tab, with Control K or with HYPERLINK. Then hold Control and click it. You should land on Summary."
- **VISUAL:** `PauseAndTry`.

### Scene 4 · Check (18 s)
- **ON-SCREEN TEXT:** The link does nothing in Calc. Why? · A) You must hold Ctrl ✓ · B) The tab is deleted
- **NARRATION:** "You click a link in Calc and nothing happens. Why? … In Calc you must hold Control while you click."
- **VISUAL:** `Quiz`; A green ✓.

### Scene 5 · Recap (10 s)
- **ON-SCREEN TEXT:** Ctrl+K · `HYPERLINK()` · Contents tab first
- **NARRATION:** "Control K makes a link to a tab or a web page. HYPERLINK does it with a formula. A Contents tab at the front points the way."
- **VISUAL:** `Recap`.

### Scene 6 · Next (5 s)
- **ON-SCREEN TEXT:** Next: Making decisions with IF
- **NARRATION:** "Next video: making decisions with IF."
- **VISUAL:** `Closing`.
