# 00 Basic Maths: Course Overview (Trainer)

**Teach before:** 01 Computer Basics. No computer skills are needed. Most of this topic uses beans, bottle tops, paper, chalk and a phone calculator.

**Big idea for learners:** *You already use maths every market day: sharing, counting change, working out a fee, guessing a price. Computers use the same ideas. Here we give those ideas names, so the spreadsheet and Python make sense later.*

## 1. Objective

Learners are comfortable with the number ideas that computers, spreadsheets and programs depend on: exact and whole-number division, remainders, why you can't divide by zero, percentages, rounding, powers, and growth by doubling (exponentials) and halving (logarithms). Everything is taught with market, farm and money examples, not exam drills.

## 2. Outcomes (what learners can DO at the end)

Tick each code per learner on the record sheet.

| Code | Learners can... | Taught in | Checked in |
|---|---|---|---|
| MA1 | Add, subtract, multiply and divide whole numbers and decimals, using the order of operations (`2 + 3 × 4 = 14`, not 20) and brackets | 1 | 1 (check for understanding); 9 bonus |
| MA2 | Work with negative numbers: debts, losses, temperatures below zero | 1 | 1; 9 bonus |
| MA3 | Convert between fractions, decimals and percentages, and work out a fee, discount, interest or profit as a percentage | 2 | 9, station 2 |
| MA4 | Divide three ways and say which answers which question: exact `7 ÷ 2 = 3.5`, whole groups `7 // 2 = 3`, remainder `7 mod 2 = 1` | 3 | 9, station 1 |
| MA5 | Use the remainder (modulo) for real jobs: even/odd, every 3rd item, wrapping a clock (`14 mod 12 = 2` → 2 pm), the day of the week in 10 days' time | 3 | 9, station 1 |
| MA6 | Explain why you **cannot divide by zero**, and recognise `#DIV/0!` and `ZeroDivisionError` | 4 | 9, station 3 |
| MA7 | Round to the nearest, up and down; round money to 2 decimal places; know computers store some decimals inexactly (`0.1 + 0.2` → `0.30000000000000004`) | 4 | 9, station 2 |
| MA8 | Use powers: `2³ = 8`, squares, `10³ = 1,000`, `10⁶` = a million; describe **exponential growth** as repeated doubling | 5 | 9, station 5 |
| MA9 | Explain a **logarithm** as "how many times must I halve (or double) to get there": `log₂ 8 = 3`, about 10 halvings take 1,000 cards to 1; compare how fast `n`, `n²`, `2ⁿ` and `log n` grow | 6 | 9, stations 4 and 5 |
| MA10 | Find the mean, median, mode and range of a list, and read a simple bar or line chart | 7 | 7; 9 bonus |
| MA11 | Count in binary with 0 and 1, and know bit, byte, KB, MB and GB | 8 | 8; 9 bonus |

MA10 here adds the **mode** to the plan's "mean, median and range". It costs five minutes and learners meet `MODE` again in Spreadsheets.

**Key words:** sum, product, quotient, remainder, modulo, percentage, round, power/exponent, square, double, halve, logarithm, average, binary, byte.

## 3. Sessions

| # | Session | Main idea | Outcomes | Videos |
|---|---|---|---|---|
| 1 | [Order of Operations and Negative Numbers](session-01-order-of-operations-and-negatives.md) | Multiply before add; brackets first; owing is below zero | MA1, MA2 | 0.1, 0.2 |
| 2 | [Fractions, Decimals and Percentages](session-02-fractions-decimals-percentages.md) | "Per cent" = out of 100; fees, discounts, interest, profit | MA3 | 0.3 |
| 3 | [Three Kinds of Division and Remainders](session-03-three-kinds-of-division-and-remainders.md) | 7 mangoes for 2 children: 3.5, or 3 each and 1 left | MA4, MA5 | 0.4, 0.5 |
| 4 | [Dividing by Zero and Rounding](session-04-dividing-by-zero-and-rounding.md) | Sharing among nobody has no answer; prices snap to the nearest | MA6, MA7 | 0.6, 0.7 |
| 5 | [Powers and Doubling](session-05-powers-and-doubling.md) | 1, 2, 4, 8... gets huge very fast | MA8 | 0.8 |
| 6 | [Halving, Logarithms and the Growth Race](session-06-halving-logarithms-and-the-growth-race.md) | How many halvings? Who grows fastest? | MA9 | 0.9, 0.10 |
| 7 | [Averages and Charts](session-07-averages-and-charts.md) | Mean, median, mode, range; read bars and lines | MA10 | 0.11 |
| 8 | [Binary and Bytes](session-08-binary-and-bytes.md) | Count with switches; what is in a data bundle | MA11 | 0.12 |
| 9 | [Market Day Station Test](session-09-market-day-station-test.md) | Show what you can do | All | Review |

This matches the plan: **9 sessions** (8 teaching + the market-day test). Each session is **60 minutes**. If the group needs more time, split a session in two. It is better to repeat than to rush. Suggested pace: 2 sessions per week, so about 4 to 5 weeks. It can run alongside Computer Basics.

**The computer link.** Every session ends with 5 minutes where the trainer shows the same idea on one laptop: what LibreOffice Calc or Python (in Thonny) shows. Learners only watch. If there is no power, show the printed "what the computer shows" lines on the flip chart instead. The purpose is a small "I have seen this before" moment when they meet it later.

**Two computer-link warnings for the trainer:**
- Formulas in these plans use a comma between values, e.g. `=MOD(7,2)`. If your Calc is set to use semicolons, type `=MOD(7;2)`. The answer is the same.
- **Python rounds exact halves differently from Calc.** Python's `round()` uses "banker's rounding": an exact half goes to the **even** neighbour, so `round(2.5)` is `2` and `round(45, -1)` is `40`. LibreOffice Calc's `=ROUND(2.5,0)` gives `3` and `=ROUND(45,-1)` gives `50`, which is the "5 and above goes up" rule we teach. In class, round with the Calc rule; if you show Python, avoid exact halves (see session 4).

## 4. Prerequisites

- None. Learners do not need to read well. Everything can be done with counters and spoken answers.
- Learners should be able to count objects to 100 and write the digits 0-9. If someone cannot, pair them with a partner and let them handle the counters.
- A phone calculator is used from session 2. Show where it is on a basic phone and on Android (usually in the apps list as "Calculator").

## 5. Materials and equipment

| Item | How many | Notes |
|---|---|---|
| Counters: beans, maize seeds, bottle tops or small stones | About 200 per group of 4 | A bag of dry beans is cheap and enough for the whole class |
| Mangoes (real) or paper mangoes | 7-20 | Cut paper mango shapes from scrap paper. One real mango and a knife for the "3.5" moment is memorable |
| Playing cards or paper slips numbered 1-1,000 | 1 pile of about 1,000 | Old newspaper cut into small slips works. Numbering is not needed for halving; only for the guess game you need a written 1-1,000 line |
| Chalkboard or flip chart, chalk/markers | 1 | |
| String or rope, about 3 m, and pegs or tape | 1 | The money line for negative numbers |
| A clock face | 1 | Draw one on card: 1 to 12 round the edge, with a cardboard hand on a pin |
| 4 bottle tops (or cups) per group | 4 per group | The binary "lights": face up = 1, face down = 0 |
| Phone calculators | 1 per pair | Learners' own phones are fine |
| Trainer laptop with LibreOffice Calc and Thonny (Python), both free and offline (Excel or Google Sheets work the same) | 1 | Only for the 5-minute computer link. Optional; power cuts are fine |
| Squared paper or a hand-drawn 6 × 5 grid | 1 per group | For the doubling board in session 5 |
| Printed handouts | 1 set per learner | See below |

## 6. Handouts for learners

| Handout | Use in sessions |
|---|---|
| [Maths Cheat Sheet](../handouts/maths-cheat-sheet.md) | All (keep for the whole course) |
| [Division and Remainders Practice](../handouts/division-and-remainders-practice.md) | 3, 4 and homework |
| [Growth Table](../handouts/growth-table.md) | 5, 6, and again in Topic 11 |

## 7. How to assess (practical, no written exam)

Session 9 is a "market day" station test. Learners move between 5 stations in pairs and answer **out loud**, with counters, or on paper. The trainer ticks.

| Station | Task | Pass when | Codes |
|---|---|---|---|
| 1. Bundles | Share a pile of 23 mangoes (or beans) into bundles of 5; say how many bundles and how many left over | Says "4 bundles, 3 left over" and which division gives each number | MA4, MA5 |
| 2. Mobile-money fee | Work out a 3% fee on sending 2,345.60, rounded to the cent | Gets 70.37 (phone calculator allowed) and explains the rounding | MA3, MA7 |
| 3. Divide by zero | "Share 6 mangoes among 0 people. How many each?" | Explains in own words that there is no answer, and why (e.g. no number × 0 makes 6) | MA6 |
| 4. Guess my number | Before playing 1 to 1,000, predict how many guesses with "higher/lower" | Predicts about 10, then plays using the middle | MA9 |
| 5. Growth table | Fill `n, n², 2ⁿ, log₂ n` for n = 1, 2, 4, 8, 16 | At least 16 of 20 cells right; can say which column grows fastest | MA8, MA9 |

MA1, MA2, MA10 and MA11 are ticked during sessions 1, 7 and 8 using each session's "Check for understanding". Full answer key: [session 9](session-09-market-day-station-test.md).

**Tick sheet** (one per class; copy onto flip-chart paper or a notebook). Tick ✓ and write the date; write "R" for "retry later". A learner **completes Topic 0** when every column is ticked.

| Learner | MA1 (s1) | MA2 (s1) | MA3 (st 2) | MA4 (st 1) | MA5 (st 1) | MA6 (st 3) | MA7 (st 2) | MA8 (st 5) | MA9 (st 4, 5) | MA10 (s7) | MA11 (s8) |
|---|---|---|---|---|---|---|---|---|---|---|---|
| | | | | | | | | | | | |
| | | | | | | | | | | | |
| | | | | | | | | | | | |

(s = session check; st = station in session 9.)

Learners with low literacy pass by **showing** and **saying**. Writing is never required.

## 8. Common difficulties and how to handle them

| Difficulty | What you see | What to do |
|---|---|---|
| Maths fear | "I was never good at maths", silence, looking down | Say: "You do this every market day. Today we only give it names." Start each session with a money or farm story they already solve in their heads |
| Left to right habit | `2 + 3 × 4` gives 20 | Bricks: you cannot lay the roof before the walls. Multiply and divide are "heavier", done first. Brackets are a wheelbarrow carried first |
| Negative feels unreal | "You can't have less than nothing" | Money line: owing is real. If you owe 300, your money is "300 below zero" |
| Percent of what? | Takes 3% of the wrong number | Always ask "3% of **what**?" before calculating. Write the "of" number in a box |
| Mixing up the three divisions | Says 3.5 when the question is "how many full bags?" | Ask the question first: "Can we cut it?" If not, whole groups. "What is left?" is the remainder |
| Thinks 6 ÷ 0 = 0 or 6 | Common, even with schooling | Use the multiplication check: "? × 0 = 6". No number works. Also the sharing table: the answer runs away |
| Rounding 5s | Unsure about 45 → 40 or 50 | Rule: 5 and above goes up. Use the "which shop is nearer?" picture on a line. If a learner has seen Python give `round(2.5)` = 2, explain that Python sends exact halves to the even number on purpose; Calc and our rule go up |
| Big numbers | Cannot read 1,073,741,823 | Read only the first part: "about one thousand million". Comma groups of 3 are "thousand", "million", "billion" |
| Logarithm word scares | "Logarithm" sounds hard | Use the word only after they have halved cards. "Logarithm is just the name for counting halvings" |
| Low literacy | Cannot read the handout | Read questions out loud. Use counters and fingers. Answers can be spoken |
| Different speeds | Fast learners finish and wait | Give "challenge" questions (marked ★ in sessions). Ask them to explain to a partner without doing it for them |

## 9. Videos

| Video | Title | Use in session |
|---|---|---|
| 0.1 | Order of operations | 1 |
| 0.2 | Negative numbers | 1 |
| 0.3 | Percentages | 2 |
| 0.4 | Three kinds of division | 3 |
| 0.5 | Remainders at work | 3 |
| 0.6 | You can't divide by zero | 4 |
| 0.7 | Rounding | 4 |
| 0.8 | Powers and doubling | 5 |
| 0.9 | Logarithms: halving | 6 |
| 0.10 | Who grows fastest? | 6 |
| 0.11 | Averages and charts | 7 |
| 0.12 | Binary and bytes | 8 |

The full scripts (scenes, narration, on-screen text and visuals) are in [video-scripts.md](../videos/video-scripts.md). Videos are optional. Play them from a phone or laptop (copied by USB), or as homework if learners have phones. Every session works without them.

## 10. Trainer preparation checklist

- [ ] Beans or bottle tops counted into bags, one bag per group.
- [ ] Paper mangoes cut (at least 20). One real mango if possible.
- [ ] Money line string ready, with cards for -500 to +500 in steps of 100.
- [ ] Clock face made.
- [ ] About 1,000 paper slips or cards for halving (session 6).
- [ ] Handouts printed.
- [ ] Laptop charged; the computer-link lines for each session tried once in LibreOffice Calc and in Thonny.
- [ ] Learn the local-language words for: share, left over, half, double, per cent, owe, round, average.
