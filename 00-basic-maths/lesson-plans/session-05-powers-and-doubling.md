# Session 5: Powers and Doubling

**Time:** 60 minutes · **Computer needed:** No (one trainer laptop for the 5-minute computer link, optional) · **Handout:** [Growth Table](../handouts/growth-table.md) part 1, [Maths Cheat Sheet](../handouts/maths-cheat-sheet.md) section 6 · **Video:** 0.8

## Objectives

By the end, learners can:
- Read and work out powers: `2³ = 8`, squares like `5² = 25`, `10³ = 1,000`, `10⁶` = one million. **(MA8)**
- Describe **exponential growth** as repeated doubling (or repeated multiplying), with beans on a board, a loan's interest and a rumour. **(MA8)**

## Materials

- A grid of 30 squares (6 across × 5 down) drawn on paper per group, squares numbered 1-30 ("days of the month").
- A big bag of beans or maize seeds (about 1 kg per group is plenty; they will run out, that is the point).
- Phone calculators.
- Flip chart with the doubling table started.

## Timed plan

| Time | Activity |
|---|---|
| 0-5 min | Warm-up: the farmer's offer |
| 5-20 min | Hands-on: doubling beans on the board until they run out |
| 20-32 min | Powers: what `2³`, `5²`, `10⁶` mean |
| 32-45 min | Doubling in life: loan interest and rumours |
| 45-52 min | Check for understanding |
| 52-57 min | Computer link |
| 57-60 min | Homework |

## Trainer script

**Warm-up: the farmer's offer.**

> "A rich farmer offers you a job for one month. You choose your pay:
> - **Choice A:** 10,000 every day for 30 days.
> - **Choice B:** 1 shilling on day 1, 2 on day 2, 4 on day 3, and it **doubles** every day for 30 days.
>
> Hands up for A. Hands up for B."

Most choose A. "Let's find out with beans."

## Hands-on activity: doubling beans (groups, 15 minutes)

1. Each group has the 30-square board and a bag of beans.
2. Square 1 (day 1): put **1** bean. Square 2: **2** beans. Square 3: **4**. Square 4: **8**. Each square gets **double** the square before.
3. Write the number in each square as you go, even when you stop using beans.
4. Groups will run out of beans or patience around square 9 or 10 (256 or 512 beans). Then they continue with the **phone calculator**: keep pressing `× 2`.
5. Trainer fills the big table on the flip chart with the class:

| Day | Pay that day | Total so far |
|---|---|---|
| 1 | 1 | 1 |
| 2 | 2 | 3 |
| 3 | 4 | 7 |
| 4 | 8 | 15 |
| 5 | 16 | 31 |
| 10 | 512 | 1,023 |
| 20 | 524,288 | 1,048,575 |
| 30 | **536,870,912** | **1,073,741,823** |

> "Choice A gives `30 × 10,000 = 300,000`. Choice B gives more than **one thousand million** (one billion) in total. On day 30 alone you get over 500 million. For the first two weeks, B looks terrible. Then it explodes. That is **exponential growth**: growing by doubling, again and again."

Notice the pattern: "The total is always one less than the next day's pay: 1, 3, 7, 15, 31. On day 30 the total is `2³⁰ − 1`."

**The famous chessboard story:** "A chessboard has 64 squares. One grain of rice on the first, doubling each square. The total is 18,446,744,073,709,551,615 grains: more rice than the whole world grows in hundreds of years."

## Trainer script (continued)

**Powers: a short way to write repeated multiplying.**

> "Pressing `× 2` again and again is so common that it has a short way to write it. `2 × 2 × 2` is written `2³`. Say it '**2 to the power 3**'. The small number up high, the **power** or **exponent**, says how many 2s we multiply."

Write:

| Written | Means | Answer |
|---|---|---|
| `2³` | 2 × 2 × 2 | 8 |
| `2⁵` | 2 × 2 × 2 × 2 × 2 | 32 |
| `2¹⁰` | ten 2s multiplied | 1,024 (about a thousand) |
| `3²` | 3 × 3 | 9 |
| `5²` | 5 × 5 | 25 |
| `10²` | 10 × 10 | 100 |
| `10³` | 10 × 10 × 10 | 1,000 (a thousand) |
| `10⁶` | six 10s | 1,000,000 (a million) |
| `10⁹` | nine 10s | 1,000,000,000 (a billion) |

> "With 10, the power is just **how many zeros**. `10⁶` is 1 followed by 6 zeros."

**Squares:**

> "`5²` is called '5 **squared**'. Why? Lay out a square garden plot 5 steps by 5 steps. How many 1-step patches? 5 rows of 5 = **25**. A 10 by 10 plot has 100 patches. If you double the side to 20, you get 400 patches: **four times** as many, not two times. Remember that: double the side, four times the area. It comes back in Topic 11."

Show with beans: a 3 × 3 square (9 beans) next to a 6 × 6 square (36 beans).

**Doubling in life:**

1. **Loan interest (compound interest).**

> "A money-lender lends 1,000 at **10% per month**, and you pay nothing back. Each month the interest is added and next month's interest is on the bigger amount. That is multiplying by 1.1 every month."

| Month | You owe |
|---|---|
| 0 | 1,000 |
| 1 | 1,100 |
| 2 | 1,210 |
| 3 | 1,331 |
| 6 | 1,771.56 |
| 12 | 3,138.43 |

> "After one year, a debt of 1,000 has become more than **three times** bigger. This is the same doubling machine, just slower. Be careful with loans that grow like this. The same machine also works **for** you with savings: 10,000 saved at 10% per year becomes about 19,500 after 7 years and about 21,400 after 8 years. It doubles in about 7 to 8 years."

2. **A rumour.**

> "Monday morning, one person hears a rumour about the price of maize. Every day, everyone who knows it tells it so that the number who know **doubles**. Day 1: 1. Day 2: 2. Day 3: 4. After 10 days, about 1,000 people know. After 20 days, about a million. One small story fills the whole district very quickly. Disease and good news spread the same way."

## Computer link (5 minutes, trainer shows)

In LibreOffice Calc:
- `=2^10` shows **1024**. `=POWER(2,10)` shows **1024**. "The `^` sign (a little roof, Shift+6) means 'to the power'."
- Put `1` in A1, and `=A1*2` in A2. Drag A2 down to A30 with the fill handle. Row 30 shows **536870912**. "The spreadsheet does our bean board in one second."
- `=1000*1.1^12` shows **3138.4283767** or similar (how many decimals depends on the column width). `=ROUND(1000*1.1^12,2)` shows **3138.43**.

In Python (Thonny shell):
```python
>>> 2 ** 3
8
>>> 2 ** 10
1024
>>> 10 ** 6
1000000
>>> 2 ** 30
1073741824
>>> round(1000 * 1.1 ** 12, 2)
3138.43
```
> "In Python, two stars `**` mean 'to the power'. One star means times." Note: `2 ** 30` is the pay on day 31; the day-30 total is `2 ** 30 - 1` = 1,073,741,823.

## If there is no power / no phone

Beans carry the first 9 squares. After that, do the doubling on the board as a class, one learner per row, each doubling the number above (column multiplication, or by adding the number to itself). Stop at day 20 and say the day-30 numbers.

## Check for understanding

| Question | Answer |
|---|---|
| 1. What is `2⁴`? | 16 (2 × 2 × 2 × 2) |
| 2. What is `4²`? What do we call it? | 16; "4 squared" |
| 3. How many zeros in `10⁶`? What is it called? | 6 zeros; one million |
| 4. Start with 1 and double 5 times. What do you get? | 32 (`2⁵`) |
| 5. A square plot has sides of 4 m. Double the sides to 8 m. How many times more area? | 4 times (16 → 64 square metres) |
| 6. Choice A (10,000 a day) or B (doubling from 1) for 30 days. Which is more, and why? | B, because doubling grows faster and faster |
| 7. ★ A loan grows by 10% each month. Is that adding the same amount each month? | No. Each month's interest is bigger, because it is 10% of a bigger debt |

## Practice / homework

- Handout: Growth Table, part 1 (the doubling column).
- Fold a sheet of paper in half, again and again. Count the layers each time: 2, 4, 8, 16... How many folds can you make? (Usually only 6 or 7: the layers double too fast.)
- Ask at home: has anyone had a loan that grew bigger than expected? (Do not share names in class.)

## Trainer tips

- The bean board takes time. Let it. The moment beans run out is the lesson.
- Say "doubling" more than "exponential". Use "exponential" only after they have felt it.
- `2¹⁰ = 1,024` is very close to 1,000. Point this out: it comes back with KB and MB in session 8, and with halving in session 6.
- Do not shame anyone about debt. Keep examples about "a farmer" or "someone", not learners.
- The rumour story is simplified (real numbers stop growing when everyone knows). If someone points this out, praise them: "Yes! Doubling can't go on for ever in real life. But it goes very far very fast."
