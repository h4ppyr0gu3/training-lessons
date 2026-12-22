# Session 2: Fractions, Decimals and Percentages

**Time:** 60 minutes · **Computer needed:** No (one trainer laptop for the 5-minute computer link, optional) · **Handout:** [Maths Cheat Sheet](../handouts/maths-cheat-sheet.md), section 3 · **Video:** 0.3

## Objectives

By the end, learners can:
- Say the same amount three ways: a fraction (½), a decimal (0.5) and a percentage (50%). **(MA3)**
- Work out a fee, a discount, interest and profit as a percentage, with a phone calculator. **(MA3)**

## Materials

- 100 beans (or maize seeds) per group, and a 10 × 10 grid drawn on paper (the "percent board").
- A paper circle (a "chapati") per group, and scissors or careful hands for tearing.
- Phone calculators.
- Flip chart with the conversion table (below) drawn before class.

## Timed plan

| Time | Activity |
|---|---|
| 0-5 min | Warm-up: sharing a chapati |
| 5-15 min | Fractions → decimals → percentages |
| 15-25 min | The percent board: 100 beans |
| 25-42 min | Four money jobs: fee, discount, interest, profit |
| 42-50 min | Check for understanding |
| 50-55 min | Computer link |
| 55-60 min | Homework |

## Trainer script

**Warm-up: the chapati.**

Fold a paper circle in half and tear it.

> "One chapati, two people. Each gets **one half**. We write it `½`: 1 piece out of 2 equal pieces. Tear one half again: now each piece is **one quarter**, `¼`: 1 out of 4. Three of those pieces is `¾`."

**Fractions to decimals:**

> "A fraction is a division waiting to happen. `½` means 1 divided by 2. On the calculator, `1 ÷ 2 = 0.5`. So half is **0.5**. A quarter: `1 ÷ 4 = 0.25`."

**Decimals to percentages:**

> "**Per cent** means **out of 100**. Think of 100 maize cobs. Half of them is 50 cobs: **50 per cent**, written 50%. To turn a decimal into a percentage, multiply by 100: `0.5 × 100 = 50%`. To go back, divide by 100: `3% = 3 ÷ 100 = 0.03`."

Fill the table on the flip chart together:

| Fraction | Decimal | Percentage | Picture |
|---|---|---|---|
| 1/2 | 0.5 | 50% | half the cobs |
| 1/4 | 0.25 | 25% | one cob in four |
| 3/4 | 0.75 | 75% | three in four |
| 1/10 | 0.1 | 10% | one in ten |
| 1/5 | 0.2 | 20% | one in five |
| 1/100 | 0.01 | 1% | one cob out of 100 |
| 1/3 | about 0.333 | about 33.3% | never ends exactly |
| 1 | 1 | 100% | all of it |

**The golden question:**

> "Before any percentage sum, ask: **percent OF WHAT?** 3% of 2,000 is very different from 3% of 20. Draw a box around the 'of' number."

**The method (works for every job):**

> "To find a percentage of something: **amount × percentage ÷ 100.** For 3% of 2,000: `2,000 × 3 ÷ 100 = 60`."

**Four money jobs (write each as a story):**

1. **Fee.** "You send 5,000 by mobile money. The fee is 1.5%. Fee = `5,000 × 1.5 ÷ 100 = 75`. You pay 5,075 in total."
2. **Discount.** "A bag of fertiliser costs 850. The shop gives 10% off. Discount = `850 × 10 ÷ 100 = 85`. You pay `850 − 85 = 765`."
3. **Interest.** "The co-op lends 10,000 for one season at 20% interest. Interest = `10,000 × 20 ÷ 100 = 2,000`. You pay back `12,000`."
4. **Profit as a percentage.** "You buy a crate of tomatoes for 400 and sell them for 500. Profit = `500 − 400 = 100`. As a percentage **of what you paid**: `100 ÷ 400 × 100 = 25%`. You made 25% profit."

> "And the other way: 12 of the 40 co-op members are women. What percent? `12 ÷ 40 × 100 = 30%`."

## Hands-on activity (step by step)

**A. The percent board (groups, 10 minutes).**
1. Each group fills the 10 × 10 grid with 100 beans, one per square. "These are 100 maize cobs."
2. "Take out **3%**." They remove 3 beans. "That is the mobile-money fee: 3 out of every 100."
3. "Show **25%**." They mark 25 squares (a quarter of the board: 5 rows of 5, or 2½ rows).
4. "Show **10%**." One full row.
5. "Show **half**, **0.5** and **50%**." They should see these are the same 50 squares.
6. Ask: "If the board were 200 cobs, how many is 3%?" (6, because 3 out of every 100, and there are two hundreds.)

**B. Market stall cards (pairs with phone calculators, 12 minutes).**
Read each card aloud. Pairs calculate and hold up their answer on paper.

| Card | Answer |
|---|---|
| Send 2,000 by mobile money, fee 3%. What is the fee? | 60 |
| A goat costs 6,000. Discount 5%. What do you pay? | 5,700 (discount 300) |
| Borrow 4,000 at 10% interest for one month. What do you pay back? | 4,400 |
| Buy 10 kg of beans for 1,000, sell for 1,300. Profit in %? | 30% (300 ÷ 1,000 × 100) |
| 15% of 2,000 | 300 |
| A seller adds 20% to a cost of 1,500. New price? | 1,800 |
| ★ 6 of 24 seedlings died. What percent died? | 25% |

## Computer link (5 minutes, trainer shows)

In LibreOffice Calc:
- `=2000*3%` shows **60**. "The spreadsheet understands the `%` sign."
- `=2000*3/100` also shows **60**.
- Type `0.25` in a cell, then click the **%** button on the toolbar: it shows **25%**. "Same number, different clothes."

In Python (Thonny shell):
```python
>>> 2000 * 3 / 100
60.0
>>> 1 / 4
0.25
>>> 100 / 400 * 100
25.0
```
> "Python shows `60.0` with a `.0`. That means 'a number that may have a decimal part'. 60.0 and 60 are the same amount."

## If there is no power / no phone

Use the percent board for everything: 1% of a number in hundreds is "one bean per hundred". For 3% of 2,000: there are 20 hundreds, 3 beans each, so 60. Write the computer-link lines on the flip chart.

## Check for understanding

| Question | Answer |
|---|---|
| 1. Write ½ as a decimal and a percentage. | 0.5 and 50% |
| 2. Write 0.75 as a percentage. | 75% |
| 3. What is 10% of 3,500? | 350 |
| 4. Fee of 2% on sending 1,500? | 30 |
| 5. Shirt costs 800, 25% discount. Price to pay? | 600 |
| 6. Bought for 200, sold for 250. Profit in %? | 25% (50 ÷ 200 × 100) |
| 7. ★ Why must you always ask "percent of what"? | Because the same percent of a bigger amount is bigger. 3% of 2,000 is 60, 3% of 20 is 0.6 |

## Practice / homework

- Look at your mobile-money app or the price list at the agent. Find the fee for sending 1,000 and for sending 10,000. Work out each fee as a percentage of the amount sent. (Fees often go in bands, so the percent may be different. That is a good discovery.)
- Find one discount or "sale" sign at the market. Work out the new price.
- Handout: Maths Cheat Sheet, section 3.

## Trainer tips

- Profit percentage is usually worked out **of the cost** (what you paid). Say this clearly; some traders use selling price. Agree one way for this course: of the cost.
- Decimals with money: 1.5% looks scary. Show that `1.5 ÷ 100 = 0.015` and that the calculator does the work.
- Avoid real fee tables from a named company in class: they change often. Use round example percentages.
- If someone says "3% of 2,000 is 2,003", praise the attempt and go back to the percent board: 3 beans for every 100.
