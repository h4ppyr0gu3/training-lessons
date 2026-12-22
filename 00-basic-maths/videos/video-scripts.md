# Topic 0 · Basic Maths: Video Scripts (0.1 to 0.12)

These are the build scripts for the twelve Basic Maths videos in [LEARNING-PLAN.md](../../LEARNING-PLAN.md) (Topic 0, "Videos"). This topic is the **pilot**: it is built first, so the scene format here is the model for every other topic.

Every fact here matches the lesson plans in [../lesson-plans/](../lesson-plans/00-overview.md). If you change a number in a video, change it in the lesson plan and handouts too.

## How to read these scripts

- **Lesson shape:** Hook (10-15 s) → Show (40-90 s, in beats) → Try it (pause) → Check (quiz) → Recap → Next, as in Part A of the learning plan.
- **Each scene** has three parts:
  - **ON-SCREEN TEXT:** very few words, large. In Remotion this goes in `i18n/<lang>.json`, so it can be translated.
  - **NARRATION:** read first by a text-to-speech voice, then recorded by people in each language. Numbers and symbols are written the way they should be **spoken** ("seven divided by two", "two to the power three"). Short sentences, about 130 words per minute.
  - **VISUAL:** what moves, and which component does it.
- **Timings** in each heading are the narration length at 130 words per minute. In Remotion the voice file sets the real length (`calculateMetadata`). The Try-it scenes also hold a **10-second countdown ring** after the voice stops, and the Quiz scenes hold a **5-second countdown** before the answer.
- **Look rules** (Part A): text is brown, numbers are blue; right answers green ✓, wrong answers red ✗; keys look like keycaps.
- **Lesson files:** one script file per video, e.g. `lessons/0-01-order-of-operations.ts`, `lessons/0-04-three-kinds-of-division.ts`.

## Components used

| Component | Status in the plan | Used in |
|---|---|---|
| `TitleCard`, `AnalogyCard`, `Points`, `Closing` | built | all |
| `PauseAndTry`, `Quiz`, `Recap` | to build (shared) | all |
| `SheetGrid` | to build | 0.1, 0.2, 0.3, 0.6, 0.7, 0.11 (one or two cells only, as a "computer link") |
| `TerminalDemo` | to build | 0.4, 0.5, 0.6, 0.7 (one or two Python lines only) |
| `MangoShare` | to build | 0.4, 0.6 |
| `ClockWrap` | to build | 0.5 |
| `DoublingGrains` | to build | 0.8 |
| `HalvingCards` | to build | 0.9 |
| `GrowthRace` | to build (**reused in Topic 11**) | 0.10 |
| `PercentBar` | **new, not yet in the Components table**: a 10 × 10 grid of 100 maize cobs; a given number light up; a label shows "3 of 100 = 3%" | 0.3 |
| `BinaryLights` | **new, not yet in the Components table**: 4 (or 8) bottle-top lights labelled 8 4 2 1; face up = 1, face down = 0; a running total adds the labels of the lights that are on | 0.12 |
| `BrickStack` | **new**: bricks labelled with parts of a sum (`3 × 4`, `+ 2`) stack in order; a wrong order wobbles and falls; a wheelbarrow carries a bracketed part in first | 0.1 |
| `MoneyLine` | **new**: a horizontal number line with 0 in the middle, a walking figure; earning walks right (green steps), owing walks left (red steps); the stop number appears in blue | 0.2 |
| `RunawayBars` | **new**: one bar per row of a sharing table; each new row's bar is taller; the last bar runs off the top of the screen; the "0" row shows a big "?" | 0.6 |
| `RoundingLine` | **new**: a number line between two tens (or two cents) with a marker; arrows show the distance to each end; the marker snaps to the nearer end | 0.7 |
| `PriceBars` | **new**: a bar chart of the week's prices that can (a) slide into sorted order, (b) level to the mean, (c) show a line chart, (d) move the bottom of the number scale | 0.11 |

`BrickStack`, `MoneyLine`, `RunawayBars`, `RoundingLine` and `PriceBars` should be added to the Components table in LEARNING-PLAN.md, together with `PercentBar` and `BinaryLights`.

## Build notes for the trainer and the builder

- **Python rounding.** Python's `round()` uses "banker's rounding": an exact half goes to the **even** neighbour, so `round(2.5)` is `2` and `round(45, -1)` is `40`. LibreOffice Calc's `=ROUND(2.5,0)` gives `3`, which matches the "5 and above goes up" rule we teach. **Never show Python `round()` on an exact half in these videos.** Rounding on screen is shown in Calc (`SheetGrid`).
- **Calc separators.** Formulas are shown with commas, e.g. `=MOD(7,2)`. Some Calc set-ups want semicolons (`=MOD(7;2)`); the answer is the same.
- **Currency.** No currency name is spoken, so the same audio works in every country. Use plain numbers.
- **Every number below was checked with Python 3.12 and LibreOffice Calc.**

## Running times (narration only, at 130 words per minute)

| Video | Show | Whole video | Plus silent countdowns |
|---|---|---|---|
| 0.1 Order of operations | 89 s | 2 min 24 s | + 15 s |
| 0.2 Negative numbers | 88 s | 2 min 23 s | + 15 s |
| 0.3 Percentages | 86 s | 2 min 20 s | + 15 s |
| 0.4 Three kinds of division | 89 s | 2 min 27 s | + 15 s |
| 0.5 Remainders at work | 86 s | 2 min 17 s | + 15 s |
| 0.6 You can't divide by zero | 90 s | 2 min 24 s | + 15 s |
| 0.7 Rounding | 86 s | 2 min 23 s | + 15 s |
| 0.8 Powers and doubling | 89 s | 2 min 24 s | + 15 s |
| 0.9 Logarithms: halving | 90 s | 2 min 33 s | + 15 s |
| 0.10 Who grows fastest? | 88 s | 2 min 33 s | + 15 s |
| 0.11 Averages and charts | 88 s | 2 min 26 s | + 15 s |
| 0.12 Binary and bytes | 88 s | 2 min 30 s | + 15 s |

Recorded voices in other languages are often 10-30% longer; the scenes stretch to fit, and every video stays under 4 minutes.

---

## 0.1 Order of operations

**Goal:** learners work out a sum with `+ − × ÷` in the right order, and use brackets to change the order.
**Outcomes:** MA1 · **Session:** 1 · **Handout:** Maths Cheat Sheet, section 1
**Components:** `AnalogyCard`, `BrickStack` (new), `SheetGrid`, `PauseAndTry`, `Quiz`, `Recap`, `Closing`

#### Hook (narration ≈ 16 s)
- **ON-SCREEN TEXT:** You already do this
- **NARRATION:** Mama Grace buys three bags of maize at four hundred and fifty each. She pays two hundred for the motorbike to carry them home. How much does she pay? You can work this out already.
- **VISUAL:** `AnalogyCard`: a woman with 3 maize bags and a motorbike taxi. The sum `200 + 3 × 450` appears below in blue numbers.

#### Show, beat 1: two answers (narration ≈ 18 s)
- **ON-SCREEN TEXT:** 200 + 3 × 450
- **NARRATION:** Some people go from left to right. Two hundred plus three is two hundred and three. Times four hundred and fifty is ninety-one thousand, three hundred and fifty. But Mama Grace did not buy two hundred and three bags!
- **VISUAL:** The sum is worked left to right; the answer 91,350 appears and gets a red ✗. A cartoon pile of 203 bags appears and topples.

#### Show, beat 2: the right way (narration ≈ 14 s)
- **ON-SCREEN TEXT:** × first → 1,550 ✓
- **NARRATION:** Three bags times four hundred and fifty is one thousand three hundred and fifty. Add the two hundred. The answer is one thousand five hundred and fifty. Times is done first.
- **VISUAL:** `3 × 450` glows and joins into one brick "1,350". Then `+ 200` lands on top. Answer 1,550 with a green ✓.

#### Show, beat 3: the order is like building (narration ≈ 19 s)
- **ON-SCREEN TEXT:** ( ) → powers → × ÷ → + −
- **NARRATION:** Think of building a house. You cannot put the roof on before the walls. In maths the order is: brackets first. Then powers. Then times and divide. Then add and take away. Some schools call this BODMAS. Others say PEMDAS. Same rule.
- **VISUAL:** `BrickStack`: four rows of bricks build up from the ground: "( )" at the bottom, then "powers", then "× ÷", then "+ −" as the roof. A second stack built in the wrong order wobbles and falls.

#### Show, beat 4: two plus three times four (narration ≈ 10 s)
- **ON-SCREEN TEXT:** 2 + 3 × 4 = 14
- **NARRATION:** Try two plus three times four. Times first: three times four is twelve. Then two plus twelve is fourteen. Not twenty.
- **VISUAL:** `BrickStack`: brick `3 × 4` becomes "12", then `2 +` joins it: "14" ✓. A ghost "20" fades out with a red ✗.

#### Show, beat 5: brackets are a wheelbarrow (narration ≈ 15 s)
- **ON-SCREEN TEXT:** (2 + 3) × 4 = 20
- **NARRATION:** Now put brackets round two plus three. Brackets are like a wheelbarrow. What is inside is carried first. Two plus three is five. Five times four is twenty. When in doubt, use brackets.
- **VISUAL:** A wheelbarrow rolls in carrying `2 + 3`, tips it out as "5", then `× 4` gives "20" ✓.

#### Show, beat 6: the computer uses the same rule (narration ≈ 13 s)
- **ON-SCREEN TEXT:** `*` = × · `/` = ÷
- **NARRATION:** A computer uses the same rule. The keyboard has no times key, so we use a star. In a spreadsheet, equals two plus three star four shows fourteen.
- **VISUAL:** `SheetGrid`: cell A1, the formula `=2+3*4` is typed, Enter, the cell shows 14. A keycap `*` and a keycap `/` appear with labels "×" and "÷".

#### Try it (narration ≈ 13 s)
- **ON-SCREEN TEXT:** ⏸ 4 + 2 × 3 = ?  (4 + 2) × 3 = ?
- **NARRATION:** Your turn. Pause the video. Work out four plus two times three. Then work out four plus two, in brackets, times three. Use beans if you have them.
- **VISUAL:** `PauseAndTry`: both sums in large print, ⏸ icon, countdown ring. After the ring: answers 10 and 18 appear in green, with beans: 2 piles of 3 plus 4 (= 10), and 3 piles of 6 (= 18).

#### Check (narration ≈ 13 s)
- **ON-SCREEN TEXT:** 10 − 6 ÷ 2 = ?   A) 2   B) 7   C) 8
- **NARRATION:** Ten minus six divided by two. Is it two, seven, or eight?
- **VISUAL:** `Quiz`: three answer cards, 5-second countdown. Then B) 7 turns green ✓; A and C turn red ✗.
- **ANSWER NARRATION:** Seven. Divide comes first: six divided by two is three. Then ten minus three is seven.

#### Recap (narration ≈ 7 s)
- **ON-SCREEN TEXT:** Brackets first · × ÷ before + − · When in doubt, use ( )
- **NARRATION:** Remember. Brackets first. Times and divide before add and take away. When in doubt, use brackets.
- **VISUAL:** `Recap`: three points appear one by one, with the wheelbarrow icon next to the last one.

#### Next (narration ≈ 6 s)
- **ON-SCREEN TEXT:** Next: Negative numbers
- **NARRATION:** Next video: numbers below zero, and what they mean for your money.
- **VISUAL:** `Closing` card with a small money line.

---

## 0.2 Negative numbers

**Goal:** learners show debts, losses and cold temperatures as negative numbers, and add and take away across zero.
**Outcomes:** MA2 · **Session:** 1 · **Handout:** Maths Cheat Sheet, section 2
**Components:** `AnalogyCard`, `MoneyLine` (new), `SheetGrid`, `PauseAndTry`, `Quiz`, `Recap`, `Closing`

#### Hook (narration ≈ 11 s)
- **ON-SCREEN TEXT:** Less than nothing?
- **NARRATION:** Have you ever owed someone money? Then you already know numbers below zero. Owing is real. Today we give it a name: negative numbers.
- **VISUAL:** `AnalogyCard`: a farmer at a shop counter, a notebook with "owes" written in it.

#### Show, beat 1: the money line (narration ≈ 12 s)
- **ON-SCREEN TEXT:** earn → · ← owe
- **NARRATION:** This is a money line. Zero means I have nothing and I owe nothing. Walking right means I earn. Walking left means I spend, or I owe.
- **VISUAL:** `MoneyLine` from −500 to 500 in steps of 100. A figure stands on 0. A green arrow points right ("earn"), a red arrow points left ("owe").

#### Show, beat 2: past zero (narration ≈ 20 s)
- **ON-SCREEN TEXT:** 300 − 500 = −200
- **NARRATION:** I sell eggs for three hundred. I walk right to three hundred. Then I buy fertiliser for five hundred, on credit. I walk left five hundred. I pass zero and stop at minus two hundred. Minus two hundred means I owe two hundred.
- **VISUAL:** `MoneyLine`: the figure walks right 3 steps (eggs icon), then left 5 steps (fertiliser bag icon), crossing 0 with a small flash. The stop "−200" appears in blue with a red "owe 200" tag.

#### Show, beat 3: a loss (narration ≈ 20 s)
- **ON-SCREEN TEXT:** 1,200 − 1,500 = −300 → loss
- **NARRATION:** The co-op bought seed for one thousand five hundred. It sold the crop for one thousand two hundred. Profit is one thousand two hundred minus one thousand five hundred. That is minus three hundred. A negative profit is a loss of three hundred.
- **VISUAL:** Two coin piles: "sales 1,200" and "costs 1,500". The difference drops below a zero line as "−300", labelled "loss".

#### Show, beat 4: cold weather (narration ≈ 17 s)
- **ON-SCREEN TEXT:** −3 + 5 = 2
- **NARRATION:** On a cold morning in the hills it is minus three degrees. By midday it is five degrees warmer. Start at minus three and walk five steps up. You pass zero and stop at two degrees.
- **VISUAL:** `MoneyLine` turns upright into a thermometer from −5 to 5. A marker climbs from −3 to 2, crossing 0.

#### Show, beat 5: owing several people (narration ≈ 8 s)
- **ON-SCREEN TEXT:** 3 × −200 = −600
- **NARRATION:** Owe two hundred to each of three people? Three times minus two hundred is minus six hundred.
- **VISUAL:** Three red "−200" notes slide together into one "−600".

#### Show, beat 6: the computer shows the minus sign (narration ≈ 11 s)
- **ON-SCREEN TEXT:** =200-350 → -150
- **NARRATION:** A spreadsheet shows a debt with a minus sign too. Two hundred minus three hundred and fifty shows minus one hundred and fifty.
- **VISUAL:** `SheetGrid`: `=200-350` typed in A1, Enter, the cell shows -150.

#### Try it (narration ≈ 15 s)
- **ON-SCREEN TEXT:** ⏸ You owe 400. You sell a goat for 600.
- **NARRATION:** Pause the video. You owe four hundred. You sell a goat for six hundred. Where do you stop on the money line? Draw a line on paper and walk it with your finger.
- **VISUAL:** `PauseAndTry` over a faint `MoneyLine`. After the countdown: the figure walks from −400 to 200. "200" ✓.

#### Check (narration ≈ 17 s)
- **ON-SCREEN TEXT:** 4 degrees, then 6 degrees colder?   A) 2   B) −2   C) 10
- **NARRATION:** It is four degrees. The night gets six degrees colder. Is it two, minus two, or ten degrees?
- **VISUAL:** `Quiz` with a thermometer picture on each card; 5-second countdown; B) −2 turns green ✓.
- **ANSWER NARRATION:** Minus two. Start at four and walk six steps down. You pass zero and stop at minus two.

#### Recap (narration ≈ 9 s)
- **ON-SCREEN TEXT:** Below zero = owe, loss, cold · Right = earn · Left = spend
- **NARRATION:** Remember. Below zero means a debt, a loss, or cold. Earning walks right. Spending walks left, even past zero.
- **VISUAL:** `Recap` with the money line icon.

#### Next (narration ≈ 3 s)
- **ON-SCREEN TEXT:** Next: Percentages
- **NARRATION:** Next video: percentages. Fees, discounts, and interest.
- **VISUAL:** `Closing` card with a 10 × 10 grid icon.

---

## 0.3 Percentages

**Goal:** learners turn fractions, decimals and percentages into each other, and work out a fee, a discount, interest and profit as a percentage.
**Outcomes:** MA3 · **Session:** 2 · **Handout:** Maths Cheat Sheet, section 3
**Components:** `AnalogyCard`, `PercentBar` (new), `SheetGrid`, `PauseAndTry`, `Quiz`, `Recap`, `Closing`

#### Hook (narration ≈ 13 s)
- **ON-SCREEN TEXT:** Fee: 3%
- **NARRATION:** When you send money by phone, there is a fee. The agent may say: three per cent. What does that really mean? You will know in three minutes.
- **VISUAL:** `AnalogyCard`: a phone showing a "send money" screen with "Fee 3%".

#### Show, beat 1: out of 100 (narration ≈ 11 s)
- **ON-SCREEN TEXT:** per cent = out of 100
- **NARRATION:** Per cent means out of one hundred. Here are one hundred maize cobs. Three per cent is three cobs out of every hundred.
- **VISUAL:** `PercentBar`: 100 cobs fill a 10 × 10 grid one row at a time. Then 3 cobs light up yellow. Label: "3 of 100 = 3%".

#### Show, beat 2: three ways to say the same amount (narration ≈ 11 s)
- **ON-SCREEN TEXT:** ½ = 0.5 = 50%
- **NARRATION:** Half of the cobs is fifty cobs. We write it three ways. A half. Zero point five. Fifty per cent. Same amount, different clothes.
- **VISUAL:** `PercentBar`: 50 cobs light up; the three labels "½", "0.5", "50%" appear one by one beside it.

#### Show, beat 3: percent of what? (narration ≈ 11 s)
- **ON-SCREEN TEXT:** % of WHAT?
- **NARRATION:** Before every percentage sum, ask: per cent of what? Three per cent of two thousand is very different from three per cent of twenty.
- **VISUAL:** "of 2,000" appears inside a box that flashes. A big pile and a small pile side by side.

#### Show, beat 4: the method (narration ≈ 15 s)
- **ON-SCREEN TEXT:** amount × % ÷ 100
- **NARRATION:** Here is the method for every job. Amount, times the percentage, divided by one hundred. The fee on two thousand is two thousand times three, divided by one hundred. That is sixty.
- **VISUAL:** `2,000 × 3 ÷ 100 = 60` builds term by term. `PercentBar` relabels: each of the 20 hundreds gives 3 cobs; 60 cobs light up.

#### Show, beat 5: discount and interest (narration ≈ 18 s)
- **ON-SCREEN TEXT:** 10% off 850 → pay 765 · 20% on 10,000 → pay back 12,000
- **NARRATION:** Fertiliser costs eight hundred and fifty. Ten per cent off is eighty-five, so you pay seven hundred and sixty-five. A loan of ten thousand at twenty per cent: the interest is two thousand. You pay back twelve thousand.
- **VISUAL:** A price tag 850 with "−85" sliding off it → 765. Then a stack of 10,000 with "+2,000" sliding on → 12,000.

#### Show, beat 6: profit as a percentage (narration ≈ 13 s)
- **ON-SCREEN TEXT:** buy 400 · sell 500 → profit 25%
- **NARRATION:** Buy tomatoes for four hundred, sell for five hundred. Profit is one hundred. One hundred divided by four hundred, times one hundred: twenty-five per cent of what you paid.
- **VISUAL:** A crate with "400" in, "500" out; "100" profit glows; `100 ÷ 400 × 100 = 25%`.

#### Show, beat 7: the spreadsheet knows % (narration ≈ 7 s)
- **ON-SCREEN TEXT:** =2000*3% → 60
- **NARRATION:** A spreadsheet understands the per cent sign. Equals two thousand, star, three per cent, shows sixty.
- **VISUAL:** `SheetGrid`: `=2000*3%` typed, Enter, 60.

#### Try it (narration ≈ 11 s)
- **ON-SCREEN TEXT:** ⏸ Goat 6,000 · 5% off · You pay?
- **NARRATION:** Pause the video. A goat costs six thousand. The seller gives five per cent off. How much do you pay? Use your phone calculator.
- **VISUAL:** `PauseAndTry` with a goat picture. After the countdown: "discount 300 → pay 5,700" ✓.

#### Check (narration ≈ 15 s)
- **ON-SCREEN TEXT:** Fee 2% on sending 1,500?   A) 3   B) 30   C) 300
- **NARRATION:** You send one thousand five hundred. The fee is two per cent. Is the fee three, thirty, or three hundred?
- **VISUAL:** `Quiz`, 5-second countdown, B) 30 turns green ✓.
- **ANSWER NARRATION:** Thirty. One thousand five hundred times two, divided by one hundred, is thirty.

#### Recap (narration ≈ 10 s)
- **ON-SCREEN TEXT:** % = out of 100 · Ask "of what?" · amount × % ÷ 100
- **NARRATION:** Remember. Per cent means out of one hundred. Always ask: per cent of what? Then amount, times percentage, divided by one hundred.
- **VISUAL:** `Recap`.

#### Next (narration ≈ 5 s)
- **ON-SCREEN TEXT:** Next: Three kinds of division
- **NARRATION:** Next video: seven mangoes, two children, and three different answers.
- **VISUAL:** `Closing` card with 7 mangoes.

---

## 0.4 Three kinds of division

**Goal:** learners divide three ways (exact, whole groups, remainder) and say which one answers which question.
**Outcomes:** MA4 · **Session:** 3 · **Handout:** Division and Remainders Practice, parts A and B
**Components:** `AnalogyCard`, `MangoShare`, `TerminalDemo`, `PauseAndTry`, `Quiz`, `Recap`, `Closing`

#### Hook (narration ≈ 12 s)
- **ON-SCREEN TEXT:** 7 mangoes · 2 children
- **NARRATION:** You have seven mangoes. You share them fairly between two children. How many does each child get? There are three right answers. It depends on the question.
- **VISUAL:** `AnalogyCard`: 7 mangoes on a mat, two children.

#### Show, beat 1: share one at a time (narration ≈ 11 s)
- **ON-SCREEN TEXT:** 3 each · 1 left
- **NARRATION:** Give them out one at a time. One for you, one for you. Each child has three. One mango is left in your hand.
- **VISUAL:** `MangoShare`: mangoes jump one by one into two baskets, alternating. Counters under each basket tick to 3. One mango stays in the middle, glowing.

#### Show, beat 2: exact (narration ≈ 18 s)
- **ON-SCREEN TEXT:** Exact: 7 ÷ 2 = 3.5
- **NARRATION:** Question one: can we cut the last mango? Then each child gets three and a half. Seven divided by two is three point five. This is exact division. Use it for things you can cut: money, kilograms, litres.
- **VISUAL:** `MangoShare`: a knife cuts the last mango in half; each half flies to a basket. Label "3.5 each".

#### Show, beat 3: whole groups (narration ≈ 11 s)
- **ON-SCREEN TEXT:** Whole: 7 // 2 = 3
- **NARRATION:** Question two: how many whole mangoes each? Three. No cutting. Computers write this with two slashes. Use it for goats, sacks and people.
- **VISUAL:** `MangoShare` resets: whole mangoes only, "3 each" in each basket. The symbol `//` appears in a keycap style.

#### Show, beat 4: remainder (narration ≈ 17 s)
- **ON-SCREEN TEXT:** Left over: 7 mod 2 = 1
- **NARRATION:** Question three: how many are left over? One. This is the remainder, called modulo, or mod. Seven mod two is one. Python writes it with the per cent sign. There it means left over, not per cent.
- **VISUAL:** The left-over mango glows. "7 mod 2 = 1". Then the Python form `7 % 2` appears with a small warning sign: "% = left over".

#### Show, beat 5: check (narration ≈ 11 s)
- **ON-SCREEN TEXT:** 3 × 2 + 1 = 7 ✓
- **NARRATION:** Here is a check. Whole each, times children, plus the left-over, gives back what we started with. Three times two, plus one, is seven.
- **VISUAL:** The two baskets of 3 and the 1 spare slide back together into 7.

#### Show, beat 6: when you must round up (narration ≈ 12 s)
- **ON-SCREEN TEXT:** 50 sacks · lorry takes 12 → 5 trips
- **NARRATION:** Careful. Fifty sacks, and a lorry carries twelve. That is four full trips, and two sacks left. We cannot leave them behind. So we need five trips.
- **VISUAL:** A lorry makes 4 trips with 12 sacks each; 2 sacks wait at the roadside, then a 5th trip collects them.

#### Show, beat 7: the computer (narration ≈ 9 s)
- **ON-SCREEN TEXT:** /  //  %
- **NARRATION:** On a computer, one slash is exact. Two slashes is whole groups. The per cent sign is what is left.
- **VISUAL:** `TerminalDemo`: `7 / 2` → `3.5`, `7 // 2` → `3`, `7 % 2` → `1`, each line appearing beside its mango picture.

#### Try it (narration ≈ 13 s)
- **ON-SCREEN TEXT:** ⏸ 17 beans · 5 piles
- **NARRATION:** Pause the video. Share seventeen beans into five piles. How many whole beans in each pile? How many left over? Then use your phone calculator for the exact answer.
- **VISUAL:** `PauseAndTry`. After the countdown: `MangoShare` with beans: "3 each, 2 left, exact 3.4", and the check `3 × 5 + 2 = 17`.

#### Check (narration ≈ 18 s)
- **ON-SCREEN TEXT:** 100 eggs · crates of 30 · full crates?   A) 3.33   B) 3   C) 10
- **NARRATION:** One hundred eggs. A crate holds thirty. How many full crates? Three point three three, three, or ten?
- **VISUAL:** `Quiz`, 5-second countdown, B) 3 turns green ✓.
- **ANSWER NARRATION:** Three. You cannot sell part of a crate, so this is whole groups. Ten eggs are left over. That is the remainder.

#### Recap (narration ≈ 9 s)
- **ON-SCREEN TEXT:** Can cut → ÷ · Whole → // · Left over → mod
- **NARRATION:** Remember. Ask the question first. Can we cut? Divide exactly. Whole things? Whole groups. What is left? The remainder.
- **VISUAL:** `Recap` with three small mango pictures.

#### Next (narration ≈ 6 s)
- **ON-SCREEN TEXT:** Next: Remainders at work
- **NARRATION:** Next video: the remainder at work. Clocks, goats and days of the week.
- **VISUAL:** `Closing` card with a clock face.

---

## 0.5 Remainders at work

**Goal:** learners use the remainder (mod) for even and odd, every third item, the clock and the day of the week.
**Outcomes:** MA5 · **Session:** 3 · **Handout:** Division and Remainders Practice, part C
**Components:** `AnalogyCard`, `ClockWrap`, `TerminalDemo`, `PauseAndTry`, `Quiz`, `Recap`, `Closing`

#### Hook (narration ≈ 11 s)
- **ON-SCREEN TEXT:** 14:00 = 2 o'clock?
- **NARRATION:** Your phone says fourteen hundred. You say two o'clock. How did you know? You used a remainder. Let's see where else it helps.
- **VISUAL:** `AnalogyCard`: a phone clock "14:00" next to a round clock showing 2.

#### Show, beat 1: even or odd goats (narration ≈ 18 s)
- **ON-SCREEN TEXT:** n mod 2 → 0 even · 1 odd
- **NARRATION:** Goats walk to the borehole in pairs. If one goat is left without a partner, the number is odd. If none is left, it is even. So we use mod two. Thirty-seven goats: thirty-seven mod two is one. Odd.
- **VISUAL:** 37 goats line up in pairs; one goat is left alone and glows. "37 mod 2 = 1 → odd".

#### Show, beat 2: every third sack (narration ≈ 11 s)
- **ON-SCREEN TEXT:** sack mod 3 = 0 → check
- **NARRATION:** The co-op checks every third sack for weevils. Which sacks? The ones where the sack number mod three is zero. Three, six, nine, twelve.
- **VISUAL:** 12 numbered sacks in a row. Sacks 3, 6, 9 and 12 get a magnifying glass and a "mod 3 = 0" tag.

#### Show, beat 3: the clock wraps round (narration ≈ 21 s)
- **ON-SCREEN TEXT:** 14 mod 12 = 2
- **NARRATION:** A clock only goes up to twelve, then it starts again. Fourteen mod twelve is two. So fourteen hundred is two o'clock. It is nine o'clock and the market opens in five hours. Nine plus five is fourteen. Fourteen mod twelve is two. Two o'clock.
- **VISUAL:** `ClockWrap`: the hand sweeps from 9, five hours forward, passing 12, stopping at 2. A counter shows 14, then wraps to 2.

#### Show, beat 4: days of the week (narration ≈ 24 s)
- **ON-SCREEN TEXT:** Mon 0 … Sun 6 · (day + days) mod 7
- **NARRATION:** A week also wraps round, every seven days. Number the days from zero: Monday is zero, and Sunday is six. Starting at zero means the remainder is the day number. Today is Monday. The vet comes in ten days. Zero plus ten is ten. Ten mod seven is three. Day three is Thursday.
- **VISUAL:** `ClockWrap` with 7 day cards round a circle, numbered 0 to 6. A marker walks 10 steps from Monday, going once round, and stops at Thursday (3).

#### Show, beat 5: in Python (narration ≈ 12 s)
- **ON-SCREEN TEXT:** % = left over
- **NARRATION:** In Python, the per cent sign gives the remainder. Fourteen per cent twelve is two. Zero plus ten, in brackets, per cent seven, is three.
- **VISUAL:** `TerminalDemo`: `14 % 12` → `2`, `(0 + 10) % 7` → `3`.

#### Try it (narration ≈ 13 s)
- **ON-SCREEN TEXT:** ⏸ 10 o'clock + 7 hours = ?
- **NARRATION:** Pause the video. It is ten o'clock. The bus comes in seven hours. What time will it be? Use mod twelve, or move your finger round a clock.
- **VISUAL:** `PauseAndTry` with a clock face. After the countdown: the hand moves from 10, 7 hours forward, to 5. "17 mod 12 = 5" ✓.

#### Check (narration ≈ 14 s)
- **ON-SCREEN TEXT:** Today Wednesday (2) · in 9 days?   A) Thursday   B) Friday   C) Sunday
- **NARRATION:** Today is Wednesday, day two. What day is it in nine days? Thursday, Friday, or Sunday?
- **VISUAL:** `Quiz`, 5-second countdown, B) Friday turns green ✓.
- **ANSWER NARRATION:** Friday. Two plus nine is eleven. Eleven mod seven is four. Day four is Friday.

#### Recap (narration ≈ 9 s)
- **ON-SCREEN TEXT:** mod 2 → even/odd · mod 12 → clock · mod 7 → days
- **NARRATION:** Remember. Mod two tells even or odd. Mod twelve wraps the clock. Mod seven wraps the days of the week.
- **VISUAL:** `Recap` with goat, clock and calendar icons.

#### Next (narration ≈ 4 s)
- **ON-SCREEN TEXT:** Next: You can't divide by zero
- **NARRATION:** Next video: why you can never share among nobody.
- **VISUAL:** `Closing` card: 6 mangoes and an empty mat.

---

## 0.6 You can't divide by zero

**Goal:** learners explain why dividing by zero has no answer, and recognise `#DIV/0!` and `ZeroDivisionError`.
**Outcomes:** MA6 · **Session:** 4 · **Handout:** Maths Cheat Sheet, section 5; Division and Remainders Practice, part E
**Components:** `AnalogyCard`, `MangoShare`, `RunawayBars` (new), `SheetGrid`, `TerminalDemo`, `PauseAndTry`, `Quiz`, `Recap`, `Closing`

#### Hook (narration ≈ 12 s)
- **ON-SCREEN TEXT:** 6 mangoes · 0 people?
- **NARRATION:** Six mangoes. Nobody to share them with. How many does each person get? Many people say zero. Let's find out why that is not right.
- **VISUAL:** `AnalogyCard`: 6 mangoes on a mat, an empty bench.

#### Show, beat 1: fewer people, bigger shares (narration ≈ 11 s)
- **ON-SCREEN TEXT:** 6 ÷ 3 = 2 · 6 ÷ 2 = 3 · 6 ÷ 1 = 6
- **NARRATION:** Share six mangoes among three people. Each gets two. Among two people, each gets three. Among one person, that person gets all six.
- **VISUAL:** `MangoShare`: 3 baskets, then 2, then 1; the mangoes move each time. `RunawayBars` starts on the right: bars 2, 3, 6.

#### Show, beat 2: the answer runs away (narration ≈ 17 s)
- **ON-SCREEN TEXT:** 6 ÷ 0.5 = 12 · 6 ÷ 0.1 = 60 · 6 ÷ 0.01 = 600
- **NARRATION:** Now pack six kilograms of sugar into packets. Half a kilogram each? Twelve packets. Zero point one each? Sixty. Zero point zero one? Six hundred. The smaller the share, the bigger the answer. It runs away.
- **VISUAL:** `RunawayBars`: new bars 12, 60, 600 grow taller; the 600 bar shoots off the top of the screen. Small sugar packets multiply under each bar.

#### Show, beat 3: zero (narration ≈ 19 s)
- **ON-SCREEN TEXT:** 6 ÷ 0 = ?
- **NARRATION:** Now each packet holds nothing at all. Zero kilograms. How many empty packets do you need to pack six kilograms of sugar? You could fill packets all day and night, and the sugar is still on the table. There is no answer.
- **VISUAL:** Empty packets pile up endlessly while the 6 kg of sugar never shrinks. The "0" row of `RunawayBars` shows a big "?".

#### Show, beat 4: the multiplication check (narration ≈ 18 s)
- **ON-SCREEN TEXT:** ? × 0 = 6 ✗
- **NARRATION:** Every division has a check. Six divided by two is three, because three times two is six. So six divided by zero needs a number that, times zero, makes six. But anything times zero is zero. No number works.
- **VISUAL:** `6 ÷ 2 = 3` ✓ because `3 × 2 = 6`. Then `? × 0 = 6`: numbers 5, 1,000 and 1,000,000 try the "?" slot; each gives 0 and gets a red ✗.

#### Show, beat 5: zero on top is fine (narration ≈ 10 s)
- **ON-SCREEN TEXT:** 0 ÷ 6 = 0 ✓
- **NARRATION:** Zero on top is fine. No mangoes shared among six people. Each gets zero. Zero on the bottom is the problem.
- **VISUAL:** Six children with empty hands; "0 ÷ 6 = 0" ✓. Then "6 ÷ 0" with the 0 underlined in red.

#### Show, beat 6: what the computer says (narration ≈ 15 s)
- **ON-SCREEN TEXT:** #DIV/0! · ZeroDivisionError
- **NARRATION:** A spreadsheet shows hash, D I V, slash zero. Often a cell is empty. Python shows Zero Division Error. The computer is not broken. It is saying: this question has no answer.
- **VISUAL:** `SheetGrid`: `=6/0` → `#DIV/0!`. Then `TerminalDemo`: `6 / 0` → `ZeroDivisionError: division by zero` (last line only, in red).

#### Try it (narration ≈ 13 s)
- **ON-SCREEN TEXT:** ⏸ Phone calculator: 6 ÷ 0 =
- **NARRATION:** Pause the video. Open the calculator on your phone. Type six, divide, zero, equals. What does your phone say? Then say one sentence: we cannot divide by zero because…
- **VISUAL:** `PauseAndTry` with a phone calculator. After the countdown: three phone screens show different messages ("Error", "Can't divide by zero", "Not a number"). Caption: "All of them are right."

#### Check (narration ≈ 12 s)
- **ON-SCREEN TEXT:** 6 ÷ 0 = ?   A) 0   B) 6   C) No answer
- **NARRATION:** What is six divided by zero? Zero, six, or no answer?
- **VISUAL:** `Quiz`, 5-second countdown, C) No answer turns green ✓.
- **ANSWER NARRATION:** No answer. No number times zero makes six. Zero times zero is zero, not six.

#### Recap (narration ≈ 12 s)
- **ON-SCREEN TEXT:** 0 on the bottom → no answer · 0 on top → 0 · #DIV/0! = divided by 0
- **NARRATION:** Remember. Dividing by zero has no answer. Zero on top is fine. If you see hash div zero, look for a zero or an empty cell.
- **VISUAL:** `Recap`.

#### Next (narration ≈ 5 s)
- **ON-SCREEN TEXT:** Next: Rounding
- **NARRATION:** Next video: rounding. Up, down, and money to the cent.
- **VISUAL:** `Closing` card with a number line 40 to 50.

---

## 0.7 Rounding

**Goal:** learners round to the nearest, round up or down when the job needs it, and round money to 2 decimal places; they know computers store some decimals inexactly.
**Outcomes:** MA7 · **Session:** 4 · **Handout:** Maths Cheat Sheet, section 5
**Components:** `AnalogyCard`, `RoundingLine` (new), `SheetGrid`, `TerminalDemo`, `PauseAndTry`, `Quiz`, `Recap`, `Closing`

**Builder's note:** show rounding on a computer **only in Calc** (`SheetGrid`). Do not show Python `round()` here: it sends exact halves to the even number (`round(2.5)` is `2`), which is not the rule we teach. Python appears only for `0.1 + 0.2`.

#### Hook (narration ≈ 12 s)
- **ON-SCREEN TEXT:** 47 → about 50
- **NARRATION:** At the market, nobody says this costs forty-seven. They say: about fifty. That is rounding. Making a number simpler, but close to the real one.
- **VISUAL:** `AnalogyCard`: a market seller with a price tag 47 that changes to "≈ 50".

#### Show, beat 1: nearest (narration ≈ 14 s)
- **ON-SCREEN TEXT:** 47 → 50 · 43 → 40
- **NARRATION:** Where is forty-seven? Between forty and fifty. Fifty is three steps away. Forty is seven steps away. Fifty is nearer, so forty-seven rounds to fifty. Forty-three is nearer to forty.
- **VISUAL:** `RoundingLine` 40 to 50. A marker on 47; arrows "3" to 50 and "7" to 40; the marker snaps to 50. Then a marker on 43 snaps to 40.

#### Show, beat 2: exactly in the middle (narration ≈ 9 s)
- **ON-SCREEN TEXT:** 5 and above → up · 45 → 50
- **NARRATION:** Forty-five is exactly in the middle. Our rule is: five and above goes up. So forty-five rounds to fifty.
- **VISUAL:** `RoundingLine`: marker on 45, arrows "5" and "5"; the rule card appears; the marker snaps up to 50.

#### Show, beat 3: round up (narration ≈ 15 s)
- **ON-SCREEN TEXT:** 4.17 trips → 5
- **NARRATION:** Sometimes the job decides. Fifty sacks, a lorry takes twelve. That is about four point one seven trips. You need five, or sacks are left behind. Round up when you would be short.
- **VISUAL:** A lorry and 50 sacks; "4.17" with an up arrow → "5".

#### Show, beat 4: round down (narration ≈ 14 s)
- **ON-SCREEN TEXT:** 3.33 bags → 3
- **NARRATION:** You have one thousand. Cement costs three hundred a bag. That is about three point three three bags. You can only buy three. You cannot buy part of a bag.
- **VISUAL:** Coins 1,000; three cement bags appear; a fourth bag appears as a faded outline with a red ✗. "3.33" with a down arrow → "3".

#### Show, beat 5: money to the cent (narration ≈ 17 s)
- **ON-SCREEN TEXT:** 70.368 → 70.37
- **NARRATION:** Money has two places after the point. Seventy point three six eight is not real money. Look at the third place. It is eight. Five or more, so the second place goes up. Seventy point three seven.
- **VISUAL:** `RoundingLine` zoomed between 70.36 and 70.37. The digit 8 is circled; the 6 becomes 7. Then `SheetGrid`: `=ROUND(70.368,2)` → 70.37.

#### Show, beat 6: the 0.1 + 0.2 surprise (narration ≈ 17 s)
- **ON-SCREEN TEXT:** 0.1 + 0.2 → 0.30000000000000004
- **NARRATION:** A surprise. Computers cannot store some decimals exactly. So Python says zero point one plus zero point two is a tiny bit more than zero point three. That is why we round money before we show it.
- **VISUAL:** `TerminalDemo`: `0.1 + 0.2` → `0.30000000000000004`; the final "4" is circled and magnified.

#### Try it (narration ≈ 10 s)
- **ON-SCREEN TEXT:** ⏸ 30 learners · 4 per laptop
- **NARRATION:** Pause the video. Thirty learners. Four learners share each laptop. How many laptops do you need? Do you round up, or down?
- **VISUAL:** `PauseAndTry`. After the countdown: "30 ÷ 4 = 7.5 → UP → 8 laptops" ✓, with 2 learners who would be left out shown getting the 8th laptop.

#### Check (narration ≈ 19 s)
- **ON-SCREEN TEXT:** 47.409 to the cent?   A) 47.40   B) 47.41   C) 47.5
- **NARRATION:** Round forty-seven point four zero nine to two decimal places. Is it forty-seven point four zero, forty-seven point four one, or forty-seven point five?
- **VISUAL:** `Quiz`, 5-second countdown, B) 47.41 turns green ✓.
- **ANSWER NARRATION:** Forty-seven point four one. The third place is nine. Five or more, so the second place goes up.

#### Recap (narration ≈ 10 s)
- **ON-SCREEN TEXT:** Nearest: 5 and above goes up · Up or down: the job decides · Money: 2 places
- **NARRATION:** Remember. To the nearest: five and above goes up. Up or down: the job decides. Money: two places after the point.
- **VISUAL:** `Recap`.

#### Next (narration ≈ 6 s)
- **ON-SCREEN TEXT:** Next: Powers and doubling
- **NARRATION:** Next video: one grain, then two, then four. How big can doubling get?
- **VISUAL:** `Closing` card with a few grains on a board.

---

## 0.8 Powers and doubling

**Goal:** learners read powers such as `2³`, `5²`, `10³` and `10⁶`, and describe exponential growth as repeated doubling.
**Outcomes:** MA8 · **Session:** 5 · **Handout:** Growth Table, part 1; Maths Cheat Sheet, section 6
**Components:** `AnalogyCard`, `DoublingGrains`, `PauseAndTry`, `Quiz`, `Recap`, `Closing`

#### Hook (narration ≈ 12 s)
- **ON-SCREEN TEXT:** A: 10,000 a day · B: 1, 2, 4, 8…
- **NARRATION:** A farmer offers you a month of work. A: ten thousand every day. B: one on day one, then doubling every day. Which do you choose?
- **VISUAL:** `AnalogyCard`: two envelopes, A and B.

#### Show, beat 1: doubling on the board (narration ≈ 10 s)
- **ON-SCREEN TEXT:** 1 · 2 · 4 · 8 · 16 · 32
- **NARRATION:** Put grains on a board, one square for each day. One. Two. Four. Eight. Sixteen. Thirty-two. Each square doubles the one before.
- **VISUAL:** `DoublingGrains`: a 6 × 5 board of 30 squares. Grains drop into squares 1 to 6, the number written in each square.

#### Show, beat 2: it explodes (narration ≈ 11 s)
- **ON-SCREEN TEXT:** Day 10: 512 · Day 20: 524,288 · Day 30: 536,870,912
- **NARRATION:** Day ten pays five hundred and twelve. Day twenty pays over half a million. Day thirty alone pays more than five hundred million.
- **VISUAL:** `DoublingGrains`: by square 10 the grains spill over the square; by square 20 they bury the board; by square 30 the pile fills the screen. Numbers count up in blue.

#### Show, beat 3: A or B? (narration ≈ 13 s)
- **ON-SCREEN TEXT:** A: 300,000 · B: 1,073,741,823
- **NARRATION:** A gives three hundred thousand. B gives more than one thousand million. For two weeks, B looks terrible. Then it explodes. That is exponential growth: doubling again and again.
- **VISUAL:** Two columns of coins. A grows steadily; B stays tiny, then shoots up past A around day 18 and off the screen. B's total: 1,073,741,823.

#### Show, beat 4: powers are a short way to write it (narration ≈ 13 s)
- **ON-SCREEN TEXT:** 2³ = 2 × 2 × 2 = 8
- **NARRATION:** Two times two times two is written two to the power three: a small three up high. It is eight. The power says how many twos we multiply.
- **VISUAL:** Three "2" blocks slide together; a small "3" floats up into the power position. "= 8".

#### Show, beat 5: powers of ten (narration ≈ 14 s)
- **ON-SCREEN TEXT:** 10³ = 1,000 · 10⁶ = 1,000,000
- **NARRATION:** With ten, the power is just the number of zeros. Ten to the power three is one thousand. Ten to the power six is one million: one, with six zeros.
- **VISUAL:** Piles of bean bags: 10 bags, 100, 1,000; then a field of piles for 1,000,000. The zeros of each number light up one by one.

#### Show, beat 6: squares (narration ≈ 17 s)
- **ON-SCREEN TEXT:** 5² = 25 · double the side → 4 × the area
- **NARRATION:** Five to the power two is five squared: a plot five by five has twenty-five patches. Ten by ten has one hundred. Double the side to twenty: four hundred patches. Double the side, four times the area.
- **VISUAL:** A 5 × 5 grid of patches fills in (25). Then 10 × 10 (100). Then 20 × 20 appears made of four 10 × 10 blocks (400), with a "× 4" label.

#### Show, beat 7: a loan that grows (narration ≈ 11 s)
- **ON-SCREEN TEXT:** 1,000 at 10% a month → 3,138.43 in a year
- **NARRATION:** Loans grow this way too. One thousand at ten per cent a month, with nothing paid back, is over three thousand after a year.
- **VISUAL:** A debt bar grows a little more each month for 12 months: 1,100, 1,210, 1,331 … 3,138.43.

#### Try it (narration ≈ 13 s)
- **ON-SCREEN TEXT:** ⏸ Start at 1 · double 5 times
- **NARRATION:** Pause the video. Start with one bean. Double it five times. How many beans? Or fold a sheet of paper in half five times and count the layers.
- **VISUAL:** `PauseAndTry`. After the countdown: 1 → 2 → 4 → 8 → 16 → 32, "2⁵ = 32" ✓.

#### Check (narration ≈ 15 s)
- **ON-SCREEN TEXT:** 2⁴ = ?   A) 8   B) 16   C) 6
- **NARRATION:** What is two to the power four? Eight, sixteen, or six?
- **VISUAL:** `Quiz`, 5-second countdown, B) 16 turns green ✓.
- **ANSWER NARRATION:** Sixteen. Two times two times two times two is sixteen. Six would be two plus two plus two. A power multiplies.

#### Recap (narration ≈ 10 s)
- **ON-SCREEN TEXT:** Power = how many times we multiply · 10⁶ = a million · Doubling explodes
- **NARRATION:** Remember. A power says how many times we multiply. Ten to the power six is a million. Doubling starts slow, then explodes.
- **VISUAL:** `Recap` with the grain pile icon.

#### Next (narration ≈ 5 s)
- **ON-SCREEN TEXT:** Next: Logarithms: halving
- **NARRATION:** Next video: doubling run backwards. How many times can you halve?
- **VISUAL:** `Closing` card with a pile of cards being cut in half.

---

## 0.9 Logarithms: halving

**Goal:** learners explain a logarithm as "how many times must I halve (or double) to get there", and use it to predict guess-my-number.
**Outcomes:** MA9 · **Session:** 6 · **Handout:** Growth Table, part 2
**Components:** `AnalogyCard`, `HalvingCards`, `TerminalDemo`, `PauseAndTry`, `Quiz`, `Recap`, `Closing`

#### Hook (narration ≈ 16 s)
- **ON-SCREEN TEXT:** 1 to 1,000 · how many guesses?
- **NARRATION:** I am thinking of a number between one and one thousand. You guess. I only say higher or lower. How many guesses do you need? Most people say hundreds. The real answer is about ten.
- **VISUAL:** `AnalogyCard`: a folded paper with a hidden number, and a speech bubble "higher / lower".

#### Show, beat 1: halve the pile (narration ≈ 14 s)
- **ON-SCREEN TEXT:** 1,000 → 500 → 250 → 125
- **NARRATION:** One thousand receipt cards. We want one. Split the pile in half and put one half away. Five hundred. Halve again. Two hundred and fifty. Again. One hundred and twenty-five.
- **VISUAL:** `HalvingCards`: a tall pile of 1,000 cards splits; one half slides off screen. A step counter in the corner ticks 1, 2, 3.

#### Show, beat 2: down to one (narration ≈ 12 s)
- **ON-SCREEN TEXT:** … 62 → 31 → 16 → 8 → 4 → 2 → 1
- **NARRATION:** Keep halving. About sixty-two. Thirty-one. About sixteen. Eight. Four. Two. One. Count the steps. Ten halvings. From one thousand to one, in only ten steps.
- **VISUAL:** `HalvingCards` continues quickly; the counter ticks to 10 and glows. The last single card flips over.

#### Show, beat 3: doubling run backwards (narration ≈ 10 s)
- **ON-SCREEN TEXT:** 2¹⁰ = 1,024
- **NARRATION:** Now go backwards. Start with one and double ten times. You reach one thousand and twenty-four. Halving is doubling run backwards.
- **VISUAL:** The same pile rebuilds from 1, doubling, with the counter running 1 to 10 and the numbers in blue.

#### Show, beat 4: the name (narration ≈ 23 s)
- **ON-SCREEN TEXT:** log₂ 8 = 3
- **NARRATION:** The number of halvings has a name. It is called the logarithm, or log for short. Eight to four to two to one is three halvings. So log two of eight is three. Log two of one thousand is about ten. That is all a logarithm is: counting halvings.
- **VISUAL:** 8 cards halve to 1 with counter 3; the label "log₂ 8 = 3" appears. Beside it, "2³ = 8" appears, with a two-way arrow between them: "a pair".

#### Show, beat 5: guess my number (narration ≈ 18 s)
- **ON-SCREEN TEXT:** Always guess the middle
- **NARRATION:** Back to the game. Always guess the middle, and each answer throws away half. My number is six hundred and thirty-seven. Five hundred? Higher. Seven hundred and fifty? Lower. Keep guessing the middle, and you find it on guess ten.
- **VISUAL:** `HalvingCards` as a number line 1 to 1,000. Each guess greys out the half that is thrown away. The guesses appear in order: 500, 750, 625, 687, 656, 640, 632, 636, 638, 637 ✓. Counter: 10.

#### Show, beat 6: bigger games (narration ≈ 13 s)
- **ON-SCREEN TEXT:** 1-100: 7 · 1-1,000: 10 · 1-1,000,000: 20
- **NARRATION:** One to one hundred takes at most seven guesses. One to one thousand, at most ten. One to a million, at most twenty. A million numbers, only twenty guesses.
- **VISUAL:** Three bars of very different lengths (100, 1,000, 1,000,000), each with a small guess counter: 7, 10, 20.

#### Try it (narration ≈ 17 s)
- **ON-SCREEN TEXT:** ⏸ Play 1 to 100 · guess the middle
- **NARRATION:** Pause the video. Play with a partner. One person thinks of a number from one to one hundred. The other always guesses the middle. Start with fifty. Count your guesses. You should never need more than seven.
- **VISUAL:** `PauseAndTry` with two people and a 1-100 line. After the countdown: "7 or fewer" ✓.

#### Check (narration ≈ 16 s)
- **ON-SCREEN TEXT:** log₂ 16 = ?   A) 8   B) 4   C) 2
- **NARRATION:** How many halvings take sixteen cards down to one? Is log two of sixteen eight, four, or two?
- **VISUAL:** `Quiz`, 5-second countdown, B) 4 turns green ✓.
- **ANSWER NARRATION:** Four. Sixteen, eight, four, two, one. That is four halvings. Eight is only the first half.

#### Recap (narration ≈ 10 s)
- **ON-SCREEN TEXT:** log = count the halvings · 1,000 → 1 in 10 steps · Guess the middle
- **NARRATION:** Remember. A logarithm counts halvings. One thousand halves to one in about ten steps. In guess my number, always guess the middle.
- **VISUAL:** `Recap` with the card pile icon.

#### Next (narration ≈ 4 s)
- **ON-SCREEN TEXT:** Next: Who grows fastest?
- **NARRATION:** Next video: a race between four ways of growing.
- **VISUAL:** `Closing` card with four runners on a start line.

---

## 0.10 Who grows fastest?

**Goal:** learners fill and read the growth table of `n`, `n²`, `2ⁿ` and `log₂ n`, and say which grows fastest and slowest.
**Outcomes:** MA9 (and MA8) · **Session:** 6 · **Handout:** Growth Table, part 3
**Components:** `AnalogyCard`, `GrowthRace`, `PauseAndTry`, `Quiz`, `Recap`, `Closing`

**Builder's note: `GrowthRace` is reused in Topic 11** (videos 11.1 and 11.3). Build it from data, not drawings:
- Four series computed from `n`: `log₂ n`, `n`, `n²`, `2ⁿ`, with a hidden fifth series `n × log₂ n` that Topic 11 switches on.
- Props: the list of `n` values, which series are shown, a `logScale` switch, and a label set (tortoise, walker, runner, rocket), so Topic 11 can relabel the runners as O(log n), O(n), O(n²), O(2ⁿ).
- Exact values to show (do not round them):

| n | n² | 2ⁿ | log₂ n | n × log₂ n (hidden here) |
|---|---|---|---|---|
| 1 | 1 | 2 | 0 | 0 |
| 2 | 4 | 4 | 1 | 2 |
| 4 | 16 | 16 | 2 | 8 |
| 8 | 64 | 256 | 3 | 24 |
| 16 | 256 | 65,536 | 4 | 64 |
| 32 | 1,024 | 4,294,967,296 | 5 | 160 |

#### Hook (narration ≈ 13 s)
- **ON-SCREEN TEXT:** 4 runners · 1 race
- **NARRATION:** The co-op's book grows every year. More members, more records. Some jobs grow slowly as the book grows. Some grow so fast they become impossible. Let's race them.
- **VISUAL:** `AnalogyCard`: a record book getting thicker, then four runners at a start line.

#### Show, beat 1: meet the runners (narration ≈ 15 s)
- **ON-SCREEN TEXT:** log₂ n · n · n² · 2ⁿ
- **NARRATION:** Let n be the number of records. Four runners. Log two of n: how many halvings. n itself. n squared: n times n. And two to the power n: doubling n times.
- **VISUAL:** `GrowthRace`: four runners appear in four colours, each with its label: tortoise (log₂ n), walker (n), runner (n²), rocket (2ⁿ).

#### Show, beat 2: n is one, two, four (narration ≈ 15 s)
- **ON-SCREEN TEXT:** n = 1, 2, 4
- **NARRATION:** When n is one, two or four, the numbers stay small. At n equals four: log is two, n squared is sixteen, two to the n is sixteen. Nobody is far ahead yet.
- **VISUAL:** `GrowthRace` table fills row by row for n = 1, 2, 4. The chart shows four short bars, close together.

#### Show, beat 3: n is eight and sixteen (narration ≈ 20 s)
- **ON-SCREEN TEXT:** n = 8 · n = 16
- **NARRATION:** At n equals eight: log is three, n squared sixty-four, two to the n two hundred and fifty-six. At sixteen: log is four, n squared two hundred and fifty-six, two to the n sixty-five thousand, five hundred and thirty-six. The rocket has left.
- **VISUAL:** Rows n = 8 and n = 16 fill. On the chart the 2ⁿ line shoots off the top; the camera pulls back and still cannot fit it.

#### Show, beat 4: double n and watch (narration ≈ 15 s)
- **ON-SCREEN TEXT:** 16 → 32
- **NARRATION:** Now double n, from sixteen to thirty-two. n doubles. n squared becomes four times bigger. Two to the n jumps to over four thousand million. And log? It goes up by just one.
- **VISUAL:** Row n = 32 fills. Beside each runner a tag appears: "× 2", "× 4", "→ 4,294,967,296", "+ 1".

#### Show, beat 5: the race picture (narration ≈ 11 s)
- **ON-SCREEN TEXT:** 🐢 log · 🚶 n · 🏃 n² · 🚀 2ⁿ
- **NARRATION:** So in the race, log is a tortoise, hardly moving. n walks steadily. n squared runs. Two to the n is a rocket.
- **VISUAL:** `GrowthRace` as the line chart: log almost flat, n a straight slope, n² curving up, 2ⁿ going straight up. Each runner icon rides its line.

#### Show, beat 6: why it matters (narration ≈ 12 s)
- **ON-SCREEN TEXT:** Remember this race (Topic 11)
- **NARRATION:** Computer programs grow like these runners. Log n stays fast with a million records. Two to the n gets stuck. We will meet this race again.
- **VISUAL:** The chart shrinks into a small "Growth Table" card with a pin, as if stuck on the classroom wall.

#### Try it (narration ≈ 16 s)
- **ON-SCREEN TEXT:** ⏸ Fill n², 2ⁿ, log₂ n for n = 1, 2, 4, 8
- **NARRATION:** Pause the video. Take the Growth Table handout. Fill in n squared, two to the n, and log two of n, for n equals one, two, four and eight. Your phone calculator is allowed.
- **VISUAL:** `PauseAndTry` with the empty table. After the countdown, the cells fill in green: 1, 2, 0 · 4, 4, 1 · 16, 16, 2 · 64, 256, 3.

#### Check (narration ≈ 21 s)
- **ON-SCREEN TEXT:** n: 8 → 16 · n² does what?   A) doubles   B) 4 times bigger   C) goes up by 1
- **NARRATION:** n goes from eight to sixteen. What happens to n squared? Does it double, become four times bigger, or go up by one?
- **VISUAL:** `Quiz`, 5-second countdown, B) turns green ✓.
- **ANSWER NARRATION:** Four times bigger. Sixty-four becomes two hundred and fifty-six. Double the side, four times the area. Going up by one is the log.

#### Recap (narration ≈ 10 s)
- **ON-SCREEN TEXT:** Fastest: 2ⁿ · Slowest: log₂ n · Double n → n² × 4
- **NARRATION:** Remember. Two to the n grows fastest. Log two of n grows slowest. When n doubles, n squared becomes four times bigger.
- **VISUAL:** `Recap` with the four runner icons.

#### Next (narration ≈ 5 s)
- **ON-SCREEN TEXT:** Next: Averages and charts
- **NARRATION:** Next video: one number for a whole week of prices.
- **VISUAL:** `Closing` card with a small bar chart.

---

## 0.11 Averages and charts

**Goal:** learners find the mean, median, mode and range of a list, say which average is fairer, and read a bar or line chart.
**Outcomes:** MA10 · **Session:** 7 · **Handout:** Maths Cheat Sheet, section 7
**Components:** `AnalogyCard`, `PriceBars` (new), `SheetGrid`, `PauseAndTry`, `Quiz`, `Recap`, `Closing`

#### Hook (narration ≈ 14 s)
- **ON-SCREEN TEXT:** Price of tomatoes this week?
- **NARRATION:** Tomatoes cost a different price every day. Your neighbour asks: what is the price this week? You give one number that stands for all of them. That is an average.
- **VISUAL:** `AnalogyCard`: a tomato stall with seven price tags.

#### Show, beat 1: the week as bars (narration ≈ 8 s)
- **ON-SCREEN TEXT:** 40 · 45 · 50 · 45 · 60 · 45 · 80
- **NARRATION:** Here are the prices for one kilogram, Monday to Sunday. Forty. Forty-five. Fifty. Forty-five. Sixty. Forty-five. Eighty.
- **VISUAL:** `PriceBars`: seven bars grow one by one, labelled Mon to Sun, with the price on top in blue.

#### Show, beat 2: mean, the fair share (narration ≈ 13 s)
- **ON-SCREEN TEXT:** Mean: 365 ÷ 7 ≈ 52
- **NARRATION:** The mean is the fair-share average. Add them all: three hundred and sixty-five. Share between seven days: about fifty-two. Like pouring all into one pot and sharing it out.
- **VISUAL:** `PriceBars`: the tops of tall bars pour into short bars until all seven bars are level at 52.14. A dashed "mean ≈ 52" line stays across the chart.

#### Show, beat 3: median, the middle (narration ≈ 15 s)
- **ON-SCREEN TEXT:** Median: 45
- **NARRATION:** The median is the middle. Put the prices in order, smallest to biggest. Forty, forty-five, forty-five, forty-five, fifty, sixty, eighty. The one in the middle is forty-five. Three prices on each side.
- **VISUAL:** `PriceBars` slides into sorted order; the 4th bar lifts up with a "median" card.

#### Show, beat 4: mode and range (narration ≈ 13 s)
- **ON-SCREEN TEXT:** Mode: 45 · Range: 80 − 40 = 40
- **NARRATION:** The mode is the most common price. Forty-five came three times. The range is biggest minus smallest. Eighty minus forty is forty. A big range means prices jumped around.
- **VISUAL:** The three 45 bars flash together ("mode"). Then a bracket from the smallest bar to the tallest: "range 40".

#### Show, beat 5: which average is fair? (narration ≈ 14 s)
- **ON-SCREEN TEXT:** One big number pulls the mean up
- **NARRATION:** The mean is fifty-two, but the usual price was forty-five. Sunday's eighty pulled the mean up. When one number is very different, the median tells the truth about a normal day.
- **VISUAL:** The Sunday bar glows red and the mean line is pulled up towards it like a rope; the median card stays put.

#### Show, beat 6: reading charts (narration ≈ 20 s)
- **ON-SCREEN TEXT:** Top of the bar → across to the numbers · Start at 0?
- **NARRATION:** To read a bar chart, go to the top of the bar, then across to the numbers on the side. A line chart shows change over time: up means rising. Always check the side numbers start at zero, or small differences look big.
- **VISUAL:** `PriceBars`: a finger traces from a bar top across to the scale. The bars turn into a line chart of a goat's price, Jan to Jun: 5,000, 5,200, 5,500, 6,000, 5,800, 6,500. Then a bar chart whose scale starts at 18 makes 20 look tiny next to 50; the scale slides back to 0 and the bars look fair again.

#### Show, beat 7: the spreadsheet (narration ≈ 5 s)
- **ON-SCREEN TEXT:** =AVERAGE · =MEDIAN · =MODE
- **NARRATION:** A spreadsheet does it in a moment: average, median and mode.
- **VISUAL:** `SheetGrid`: prices in A1 to A7; `=AVERAGE(A1:A7)` → 52.142857…, `=MEDIAN(A1:A7)` → 45, `=MODE(A1:A7)` → 45.

#### Try it (narration ≈ 10 s)
- **ON-SCREEN TEXT:** ⏸ Eggs: 12, 9, 15, 10, 11, 8, 14 · median?
- **NARRATION:** Pause the video. Eggs collected this week: twelve, nine, fifteen, ten, eleven, eight, fourteen. Put them in order. What is the median?
- **VISUAL:** `PauseAndTry`. After the countdown, the numbers sort: 8, 9, 10, **11**, 12, 14, 15. "Median 11" ✓.

#### Check (narration ≈ 18 s)
- **ON-SCREEN TEXT:** 20, 22, 21, 23, 200 · normal price?   A) mean 57.2   B) median 22
- **NARRATION:** Prices: twenty, twenty-two, twenty-one, twenty-three, and two hundred. Which tells you the normal price better? The mean, fifty-seven point two? Or the median, twenty-two?
- **VISUAL:** `Quiz`, 5-second countdown, B) median 22 turns green ✓.
- **ANSWER NARRATION:** The median, twenty-two. The one price of two hundred pulls the mean far up.

#### Recap (narration ≈ 11 s)
- **ON-SCREEN TEXT:** Mean = fair share · Median = middle (sort first!) · Check the chart's scale
- **NARRATION:** Remember. The mean is the fair share. The median is the middle, so sort first. On a chart, check the numbers on the side.
- **VISUAL:** `Recap`.

#### Next (narration ≈ 5 s)
- **ON-SCREEN TEXT:** Next: Binary and bytes
- **NARRATION:** Next video: how a computer counts with only zero and one.
- **VISUAL:** `Closing` card with four bottle tops.

---

## 0.12 Binary and bytes

**Goal:** learners count in binary with four lights, and know bit, byte, KB, MB and GB well enough to think about data bundles.
**Outcomes:** MA11 · **Session:** 8 · **Handout:** Maths Cheat Sheet, section 8
**Components:** `AnalogyCard`, `BinaryLights` (new), `TerminalDemo`, `PauseAndTry`, `Quiz`, `Recap`, `Closing`

#### Hook (narration ≈ 15 s)
- **ON-SCREEN TEXT:** On · Off
- **NARRATION:** A light switch has only two answers: on or off. Inside a computer there are billions of tiny switches. With only on and off, it stores your photos, your money and your messages.
- **VISUAL:** `AnalogyCard`: a torch switching on and off; then a zoom into a chip full of tiny switches.

#### Show, beat 1: four lights (narration ≈ 14 s)
- **ON-SCREEN TEXT:** 8 · 4 · 2 · 1
- **NARRATION:** Four bottle tops. Face up is on, or one. Face down is off, or zero. Under them we write eight, four, two, one. Each is double the one on its right.
- **VISUAL:** `BinaryLights`: four tops, all face down, labels 8 4 2 1 appear from right to left with small "× 2" arrows.

#### Show, beat 2: counting (narration ≈ 14 s)
- **ON-SCREEN TEXT:** add the labels that are on
- **NARRATION:** All off is zero. Turn on the one: one. For two, turn on the two only. Three is two plus one. Add the labels of the tops that are on.
- **VISUAL:** `BinaryLights` counts 0, 1, 2, 3, 4, 5 slowly, then 6 to 15 faster. The binary pattern (0000, 0001 …) and the total in blue show under the lights.

#### Show, beat 3: reading 1101 (narration ≈ 11 s)
- **ON-SCREEN TEXT:** 1101 = 8 + 4 + 1 = 13
- **NARRATION:** Read one, one, zero, one. Eight is on. Four is on. Two is off. One is on. Eight plus four plus one is thirteen.
- **VISUAL:** `BinaryLights` shows 1101; the labels of the lit tops fly down into the sum 8 + 4 + 1 = 13.

#### Show, beat 4: sixteen patterns (narration ≈ 10 s)
- **ON-SCREEN TEXT:** 4 lights → 16 patterns = 2⁴
- **NARRATION:** All four on is fifteen. Zero to fifteen is sixteen patterns: two to the power four. Each new light doubles the patterns.
- **VISUAL:** All four lights on, "15". A counter shows "16 patterns = 2⁴". A fifth light (16) slides in on the left and the counter doubles to 32.

#### Show, beat 5: bit and byte (narration ≈ 11 s)
- **ON-SCREEN TEXT:** bit = one 0 or 1 · byte = 8 bits = one letter
- **NARRATION:** One switch, one zero or one, is called a bit. Eight bits together make a byte. One byte can hold one letter, like A.
- **VISUAL:** One light labelled "bit". Eight lights grouped in a box labelled "byte", turning into the letter "A".

#### Show, beat 6: KB, MB, GB (narration ≈ 16 s)
- **ON-SCREEN TEXT:** KB = 1,000 B · MB = 1,000 KB · GB = 1,000 MB · b = bit, B = byte
- **NARRATION:** A kilobyte is about a thousand bytes. A megabyte is about a thousand kilobytes; a photo is two to five. A gigabyte is about a thousand megabytes. Big B is bytes, small b is bits.
- **VISUAL:** Boxes nest inside each other: bytes into a KB box, KB boxes into an MB box (with a photo icon "2-5 MB"), MB boxes into a GB box. A small note: "sometimes 1,024 = 2¹⁰; 1,000 is close enough". Then a small "b" (bit) and a big "B" (byte) side by side.

#### Show, beat 7: your data bundle (narration ≈ 12 s)
- **ON-SCREEN TEXT:** 1 GB ≈ 1,000 MB · video 50 MB · text almost 0
- **NARRATION:** A one gigabyte bundle sends about five thousand small chat photos. But a ten-minute video can be fifty to one hundred megabytes. Videos eat bundles.
- **VISUAL:** A bundle shown as a full water tank of 1,000 MB. Photos take small cups; a video takes a big bucket; a text message takes a drop.

#### Try it (narration ≈ 11 s)
- **ON-SCREEN TEXT:** ⏸ Show 10 with 8 · 4 · 2 · 1
- **NARRATION:** Pause the video. Lay out four bottle tops, or four fingers. Show the number ten. Start with the biggest. Does eight fit in ten?
- **VISUAL:** `PauseAndTry`. After the countdown, `BinaryLights` shows 1010: "8 + 2 = 10" ✓.

#### Check (narration ≈ 18 s)
- **ON-SCREEN TEXT:** 1 GB bundle · videos of 50 MB · about how many?   A) 2   B) 20   C) 200
- **NARRATION:** You have a bundle of one gigabyte. Each video is fifty megabytes. About how many videos can you watch? Two, twenty, or two hundred?
- **VISUAL:** `Quiz`, 5-second countdown, B) 20 turns green ✓.
- **ANSWER NARRATION:** About twenty. One gigabyte is about one thousand megabytes. One thousand divided by fifty is twenty.

#### Recap (narration ≈ 10 s)
- **ON-SCREEN TEXT:** 0 = off · 1 = on · byte = 8 bits · KB → MB → GB: × 1,000
- **NARRATION:** Remember. Computers count with zero and one. A byte is eight bits. Kilo, mega, giga: each is about a thousand times bigger.
- **VISUAL:** `Recap` with the four lights icon.

#### Next (narration ≈ 8 s)
- **ON-SCREEN TEXT:** Next: Market day!
- **NARRATION:** That is the end of Basic Maths. Next: market day, where you show what you can do.
- **VISUAL:** `Closing` card: a market stall with five station signs.
