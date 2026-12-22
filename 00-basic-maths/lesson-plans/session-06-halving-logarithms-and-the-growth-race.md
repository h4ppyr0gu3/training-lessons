# Session 6: Halving, Logarithms and the Growth Race

**Time:** 60 minutes · **Computer needed:** No (one trainer laptop for the 5-minute computer link, optional) · **Handout:** [Growth Table](../handouts/growth-table.md) parts 2 and 3, [Maths Cheat Sheet](../handouts/maths-cheat-sheet.md) section 6 · **Videos:** 0.9, 0.10

## Objectives

By the end, learners can:
- Explain a **logarithm** as "how many times must I halve (or double) to get there": `log₂ 8 = 3`, and about 10 halvings take 1,000 cards down to 1. **(MA9)**
- Play guess-my-number using the middle every time, and predict the number of guesses: 7 for 1-100, 10 for 1-1,000, 20 for 1-1,000,000. **(MA9)**
- Fill and read a growth table of `n`, `n²`, `2ⁿ` and `log₂ n`, and say which grows fastest and slowest. **(MA9, MA8)**

## Materials

- A pile of about 1,000 paper slips or cards per 2 groups (cut newspaper is fine; you do not need exactly 1,000).
- Chalk number line 1 to 100 on the floor or board (marks every 10 are enough).
- Flip chart with the empty growth table.
- Phone calculators.

## Timed plan

| Time | Activity |
|---|---|
| 0-5 min | Warm-up: guess my number 1-100 (trainer thinks of the number) |
| 5-18 min | Hands-on A: halving the pile of 1,000 cards |
| 18-25 min | The word "logarithm" |
| 25-35 min | Hands-on B: guess my number in pairs |
| 35-48 min | The growth race table |
| 48-53 min | Check for understanding |
| 53-58 min | Computer link |
| 58-60 min | Homework |

## Trainer script

**Warm-up: guess my number.**

> "I am thinking of a number between 1 and 100. You guess; I only say 'higher' or 'lower'. Count your guesses."

Write your number (say 73) on a hidden paper. Let the class guess freely. They may take 8, 12, 20 guesses. Count on the board.

> "Is there a clever way that always wins quickly? Let's find out with cards."

## Hands-on activity A: halving the pile (groups, 13 minutes)

1. Give each group a pile of about 1,000 slips. "This is 1,000 maize sacks' receipts. We are looking for one."
2. **Step 1:** split the pile into two roughly equal halves. Put one half away. Tally one mark on the board: `|`.
3. Keep halving the pile you kept. One tally mark each time. Roughly equal is fine.
4. Stop when one slip is left.
5. Count the tally marks. Most groups get **10**, sometimes 9 or 11 because halves were not exact.

Write the halving list together:

`1,000 → 500 → 250 → 125 → about 62 → 31 → about 16 → 8 → 4 → 2 → 1`

> "Ten halvings. From one thousand to one, in only 10 steps. Now think backwards: start with 1 and **double** 10 times: 1, 2, 4, 8, 16, 32, 64, 128, 256, 512, **1,024**. Doubling 10 times gets you **past** 1,000. Halving 10 times brings 1,000 back to 1. Halving is doubling run backwards."

## Trainer script (continued)

**The word "logarithm":**

> "Mathematicians have a name for 'how many times do I halve to get down to 1?' or 'how many times do I double to get up there?'. They call it the **logarithm**. Short: **log**. When we halve or double, we write a little 2 under it: **log₂**.
>
> - `log₂ 8 = 3`, because 8 → 4 → 2 → 1 is **3** halvings. (Or 1 → 2 → 4 → 8: three doublings.)
> - `log₂ 16 = 4`.
> - `log₂ 1,000` is **about 10**. (Exactly it is 9.97.)
> - `log₂ 1,000,000` is **about 20**.
>
> That is all a logarithm is: **counting halvings**. Nothing more. If anyone ever makes you feel logarithms are hard, remember the pile of cards."

Show the "opposite" pair on the board:

> "Powers and logs are a pair, like 'double' and 'halve'. `2³ = 8` says: three doublings make 8. `log₂ 8 = 3` says: 8 needs three doublings. Same fact, read from the other side."

**Why guess-my-number connects:**

> "Every 'higher' or 'lower' answer throws away part of the numbers. If you always guess **the middle**, you throw away **half** every time. That is halving the pile! So:
> - 1 to 100: about 7 guesses at most (100 → 50 → 25 → 13 → 7 → 4 → 2 → 1). Because `2⁷ = 128` is past 100.
> - 1 to 1,000: at most **10** guesses.
> - 1 to 1,000,000: at most **20** guesses. A million numbers, 20 guesses!"

## Hands-on activity B: guess my number (pairs, 10 minutes)

1. Partner A secretly writes a number 1-100. Partner B guesses. A says only "higher", "lower" or "yes".
2. B must guess **the middle** of what is left each time. First guess: 50. If "higher": the middle of 51-100 is about 75. And so on.
3. Count the guesses. Did you need more than 7? (You should not.)
4. Swap. Then try 1-1,000 (first guess 500). Predict first: "about 10".
5. Tip for the middle: add the lowest and highest still possible, then halve. Lowest 51, highest 100: `(51 + 100) ÷ 2 = 75.5`, guess 75 (this is whole-group division from session 3!).

## The growth race (whole class, 13 minutes)

> "In session 5 we doubled. Today we halved. Now let's race four ways that numbers grow. Imagine `n` is the number of records in the co-op's book."

Fill the table on the flip chart **together**, one column at a time. Learners use the phone calculator and the "counting halvings" idea.

| n | n² (n × n) | 2ⁿ (doubling n times) | log₂ n (halvings to get to 1) |
|---|---|---|---|
| 1 | 1 | 2 | 0 |
| 2 | 4 | 4 | 1 |
| 4 | 16 | 16 | 2 |
| 8 | 64 | 256 | 3 |
| 16 | 256 | 65,536 | 4 |
| 32 | 1,024 | 4,294,967,296 | 5 |

Ask:
- "When n doubles from 16 to 32, what happens to **n**?" (Doubles.)
- "What happens to **n²**?" (Four times bigger: 256 → 1,024. Remember the square plot.)
- "What happens to **2ⁿ**?" (Explodes: 65 thousand → over 4 billion.)
- "What happens to **log₂ n**?" (Goes up by just **1**: 4 → 5.)

> "So in the race: **log** is a tortoise, barely moving. **n** walks steady. **n²** runs. **2ⁿ** is a rocket. Remember these four runners. In Topic 11, much later, we use exactly this table to understand why some computer programs stay fast with a million records and others get stuck. A program that works like **log n** is wonderful. A program that works like **2ⁿ** is a disaster."

★ For fast groups, add a fifth column `n × log₂ n`: 0, 2, 8, 24, 64, 160. "This one is between n and n². Good sorting methods grow like this."

## Computer link (5 minutes, trainer shows)

In LibreOffice Calc:
- `=LOG(8, 2)` shows **3**. `=LOG(1000, 2)` shows **9.965784...** ("about 10"; how many decimals you see depends on the column width).
- Make the growth table: A2:A7 = 1, 2, 4, 8, 16, 32. B2 `=A2^2`, C2 `=2^A2`, D2 `=LOG(A2,2)`. Drag down. Show a line chart of columns B and C: the 2ⁿ line shoots up off the top.

In Python (Thonny shell):
```python
>>> import math
>>> math.log2(8)
3.0
>>> math.log2(1000)
9.965784284662087
>>> math.log2(1000000)
19.931568569324174
>>> 2 ** 32
4294967296
```

## If there is no power / no phone

Everything works with paper. For the growth table, calculate `2ⁿ` for n = 16 together by doubling 16 times on the board (or tell them the answer and check the first few). Draw the race as four lines on the flip chart by hand: log almost flat, n a straight slope, n² curving up, 2ⁿ going straight up.

## Check for understanding

| Question | Answer |
|---|---|
| 1. How many halvings take 16 cards to 1? | 4 (16 → 8 → 4 → 2 → 1) |
| 2. What is `log₂ 32`? | 5 |
| 3. Guess my number from 1 to 1,000. What is the best first guess? About how many guesses at most? | 500; about 10 |
| 4. From 1 to 1,000,000? | About 20 guesses |
| 5. n goes from 8 to 16. What happens to n²? | It goes from 64 to 256: four times bigger |
| 6. Which column grows fastest? Which slowest? | Fastest 2ⁿ; slowest log₂ n |
| 7. ★ What is the link between `2¹⁰ = 1,024` and halving 1,000 cards? | Doubling 10 times passes 1,000, so halving 1,000 takes about 10 steps. They are opposites |

## Practice / homework

- Handout: Growth Table, parts 2 and 3. Fill the blank table without looking, then check with the filled one.
- Play guess-my-number at home with a child, 1 to 100. Can you always win in 7 guesses?
- Think: a co-op book has 1,000 names in A-Z order. How do you find "Okello" quickly? (Open in the middle, then halve.) This is how dictionaries and phone contacts are searched.

## Trainer tips

- Halving the pile is never exact (125 halves to 62 or 63). That is fine. Say "about". The idea is the count of steps.
- `log₂ 1 = 0`: "1 card needs zero halvings, it is already one." Some learners find this hard. Show with one slip.
- Keep the word "logarithm" light. If the local language has a phrase like "number of halvings", use that, and give "log" as the computer's name for it.
- Keep a copy of the growth table on the classroom wall for the rest of the course. Point to it in Topic 11.
- Guessing the middle: with 1-100 the worst case is 7 guesses. If a pair says 8, check whether they really picked the middle each time.
