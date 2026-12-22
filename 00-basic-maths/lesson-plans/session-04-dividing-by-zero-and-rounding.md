# Session 4: Dividing by Zero and Rounding

**Time:** 60 minutes · **Computer needed:** No (one trainer laptop for the 5-minute computer link, optional) · **Handout:** [Maths Cheat Sheet](../handouts/maths-cheat-sheet.md) sections 4 and 5, [Division and Remainders Practice](../handouts/division-and-remainders-practice.md) part E · **Videos:** 0.6, 0.7

## Objectives

By the end, learners can:
- Explain in their own words why you **cannot divide by zero**, and recognise the computer's messages `#DIV/0!` and `ZeroDivisionError`. **(MA6)**
- Round a number to the nearest 10, 100 or whole number; round **up** and **down** when the job needs it; round money to 2 decimal places. **(MA7)**
- Know that computers store some decimals inexactly: `0.1 + 0.2` shows `0.30000000000000004`. **(MA7)**

## Materials

- 6 paper mangoes; beans.
- Chalk line on the floor (or string) marked 40, 41, ... 50 for the rounding walk.
- Phone calculators.
- Flip chart with the sharing table (below), answers hidden.

## Timed plan

| Time | Activity |
|---|---|
| 0-5 min | Warm-up: share 6 mangoes |
| 5-22 min | The sharing table: the answer runs away; then zero |
| 22-40 min | Rounding: nearest, up, down, money |
| 40-45 min | The 0.1 + 0.2 surprise |
| 45-52 min | Check for understanding |
| 52-57 min | Computer link (the error messages) |
| 57-60 min | Homework |

## Trainer script

**Part 1: dividing by zero.**

> "I have **6 mangoes**. I share them among **3 people**. Each gets 2. Among **2 people**? Each gets 3. Among **1 person**? That person gets all 6."

Act it out with volunteers. Then fill the table on the flip chart, one row at a time. Let learners use the phone calculator for each row.

| 6 mangoes shared among... | Each share | What it feels like |
|---|---|---|
| 5 people | 1.2 | a bit more than one mango |
| 2 people | 3 | |
| 1 person | 6 | all of it |
| 0.5 (half a person) | 12 | |
| 0.1 (a tenth) | 60 | |
| 0.01 (a hundredth) | 600 | |
| 0 people | **?** | |

For the 0.5 row, explain:

> "Half a person sounds strange. Think of it like this: 6 kg of sugar, and each **packet** holds 0.5 kg. How many packets? 12. If each packet is only 0.1 kg, you fill 60 packets. If each packet is a tiny 0.01 kg, you fill 600 packets. The smaller the share-size, the **bigger** the answer. It grows and grows. It **runs away**, without any limit."

Now the last row:

> "Now share 6 mangoes among **0 people**. Nobody is there. Who gets the mangoes? The question itself makes no sense. Or with packets: each packet holds **nothing**, 0 kg. How many empty packets do you need to pack 6 kg of sugar? You could fill packets all day and night and still have 6 kg on the table. There is **no answer**."

**The multiplication check:**

> "Every division has a multiplication check. `6 ÷ 2 = 3` because `3 × 2 = 6`. So `6 ÷ 0 = ?` needs `? × 0 = 6`. But **anything times 0 is 0**. 5 × 0 = 0. 1,000 × 0 = 0. A million × 0 = 0. No number times zero makes 6. So there is **no answer**. Mathematicians say 'undefined'. It is not 0, not 6, not 'infinity'. It is simply a question with no answer."

> "What about `0 ÷ 6`? Zero mangoes shared among 6 people. Each gets 0. That one is fine! Zero on **top** is fine. Zero on the **bottom** is the problem."

**Part 2: rounding.**

> "At the market nobody says 'this costs 47 shillings and 30 cents'. They say 'about 50'. That is **rounding**: making a number simpler, close to the real one."

**Nearest:** Use the chalk line 40 to 50.

> "Where is 47? Stand on it. Which end is nearer, 40 or 50? 50 is 3 steps away, 40 is 7 steps away. So 47 rounds to **50**. 43 rounds to **40**. And 45, exactly in the middle? The rule we use: **5 and above goes up**. 45 → 50."

**Up and down:** use the job, not the rule.

> "Sometimes the job decides.
> - **Round UP:** 50 sacks, lorry takes 12. 4.17 trips? You need **5** trips. Buying cloth: you need 2.3 metres, the shop sells whole metres: buy **3**. Never round down when you would be short.
> - **Round DOWN:** you have 1,000 and a bag of cement costs 300. 3.33 bags? You can buy **3**. You cannot buy part of a bag with the money left."

**Money to 2 decimal places:**

> "Money has cents: two places after the point. 70.368 is not a real amount of money. Look at the **third** place, the 8. It is 5 or more, so the second place goes up: **70.37**. For 47.409, the third place is 9: 47.41. For 12.343, the third place is 3, less than 5: stays **12.34**."

**Part 3: the 0.1 + 0.2 surprise.**

> "Computers count in 0s and 1s, which we learn in session 8. Some simple decimals, like 0.1, cannot be stored exactly in 0s and 1s. It is like trying to write 1/3 as a decimal: 0.3333... it never ends, so you must stop somewhere and it is a tiny bit wrong. So when Python adds 0.1 and 0.2, it shows **0.30000000000000004**. It is wrong by a tiny, tiny amount. That is why we **round money** before we show it, and why careful programs keep money in **cents** (whole numbers)."

## Hands-on activity (step by step)

**A. The runaway table (pairs, 8 minutes).**
1. Each pair copies the sharing table on paper with numbers 5, 2, 1, 0.5, 0.1, 0.01, 0.001.
2. With the phone calculator, they work out `6 ÷` each number. (Answers: 1.2, 3, 6, 12, 60, 600, 6,000.)
3. Now they type `6 ÷ 0 =` on the phone. They write what the phone shows. (Most show "Error", "Can't divide by zero" or "Not a number".)
4. Each pair says one sentence: "We cannot divide by zero because..."

**B. The rounding walk (whole class, 10 minutes).**
1. Call a number. A learner stands on it on the line 40-50 and walks to the nearer ten.
2. Numbers: 42 (→40), 48 (→50), 45 (→50), 41 (→40), 49 (→50).
3. Then cards for up/down. Learners say UP or DOWN and the answer:
   - "45 people, minibus takes 14. How many minibuses?" → UP: 4 (45 ÷ 14 = 3.2)
   - "I have 500. Eggs are 30 each. How many eggs can I buy?" → DOWN: 16 (500 ÷ 30 = 16.7)
   - "A field needs 7.2 bags of fertiliser." → UP: 8
4. Money: write 3% of 2,345.60 on the board. Pairs use the calculator: 70.368. Round to cents: **70.37**.

## Computer link (5 minutes, trainer shows)

In LibreOffice Calc:
- `=6/0` shows **#DIV/0!** "This is the spreadsheet saying 'you tried to share among zero'. When you see it later, look for an empty cell or a zero at the bottom of a division."
- `=ROUND(70.368, 2)` shows **70.37**. `=ROUNDUP(4.17, 0)` shows **5**. `=ROUNDDOWN(16.7, 0)` shows **16**. `=ROUND(47, -1)` shows **50** (nearest ten).

- `=0.1+0.2` shows **0.3**. "Calc hides the tiny error by showing fewer decimals. Python shows it all."

In Python (Thonny shell):
```python
>>> 6 / 0
Traceback (most recent call last):
  File "<pyshell>", line 1, in <module>
ZeroDivisionError: division by zero
>>> 7 // 0
Traceback (most recent call last):
  File "<pyshell>", line 1, in <module>
ZeroDivisionError: integer division or modulo by zero
>>> 0.1 + 0.2
0.30000000000000004
>>> round(70.368, 2)
70.37
>>> import math
>>> math.ceil(4.17)
5
>>> math.floor(16.7)
16
```
> "The red error is not the computer breaking. It is the computer telling us 'this question has no answer'. Same as our mangoes. `ceil` means ceiling: round up. `floor` means floor: round down."

(Thonny may show the first error lines a little differently, and the words after the colon can change between Python versions. The name `ZeroDivisionError` is what matters.)

**Do not show `round(2.5)` or `round(45, -1)` in Python in class.** Python gives `2` and `40`, because its `round()` sends an exact half to the **even** neighbour ("banker's rounding"). LibreOffice Calc gives `3` and `50`, which matches our "5 and above goes up" rule. See the trainer tips.

## If there is no power / no phone

Do the runaway table on the board by hand: 6 ÷ 0.5 = "how many halves in 6?" = 12; 6 ÷ 0.1 = "how many tenths in 6?" = 60. Count halves of paper mangoes to show 12. Write the error messages on the flip chart in big letters: `#DIV/0!` and `ZeroDivisionError`.

## Check for understanding

| Question | Answer |
|---|---|
| 1. What is 6 ÷ 0? | There is no answer. No number times 0 gives 6 |
| 2. What is 0 ÷ 6? | 0 (nothing shared among 6 people: each gets nothing) |
| 3. As we share among smaller and smaller numbers (1, 0.1, 0.01), what happens to the answer? | It gets bigger and bigger, without limit |
| 4. A spreadsheet shows `#DIV/0!`. What happened? | A formula divided by zero (often by an empty cell) |
| 5. Round 63 to the nearest 10. Round 65. | 60; 70 |
| 6. 30 learners, 4 per laptop. How many laptops? Up or down? | 8 (7.5 rounded UP, so nobody is left out) |
| 7. Round 18.245 to 2 decimal places (by hand). | 18.25 (third place is 5: go up) |
| 8. ★ Why might `0.1 + 0.2` not show exactly 0.3 in Python? | The computer cannot store 0.1 exactly in 0s and 1s, so there is a tiny error |

## Practice / homework

- Handout: Division and Remainders Practice, part E.
- Look at 3 prices at the market. Round each to the nearest 10 and to the nearest 100.
- Explain to someone at home why you cannot share mangoes among zero people. If they understand, you understand.

## Trainer tips

- Many learners believe `6 ÷ 0 = 0`. Do not just say "wrong". Use the check: "0 × 0 = 0, not 6."
- Avoid saying "the answer is infinity". Infinity is not a number you can use, and it confuses later.
- **Python rounding warning (for you, the trainer).** Python's `round()` rounds exact halves to the **even** neighbour: `round(2.5)` is `2`, `round(3.5)` is `4`, `round(47.5)` is `48`, `round(48.5)` is `48`. LibreOffice Calc's `=ROUND(2.5,0)` gives `3`. The same happens to whole tens: Python's `round(45, -1)` is `40` and `round(65, -1)` is `60`, but Calc's `=ROUND(65,-1)` is `70`, the answer we teach in check question 5. This is on purpose (fairer for big totals), but it surprises people. In class, avoid exact .5 examples in Python, or explain it only if asked.
- Also, because of the 0.1 problem, `round(37.035, 2)` in Python gives `37.03`, not 37.04, and `round(2.675, 2)` gives `2.67`. The number stored is really a tiny bit less than 37.035. LibreOffice Calc's `=ROUND(37.035,2)` gives `37.04` and `=ROUND(2.675,2)` gives `2.68`. For money in programs, work in **cents** (whole numbers) or use Calc's `ROUND`. That is why our test example (70.368) has no 5 in the third place.
- Phone calculators show different messages for 6 ÷ 0. All are correct. Collect them as a class: "Error", "Cannot divide by zero", "NaN" (Not a Number).
