# Division and Remainders: Practice Sheet

Use beans, bottle tops or a phone calculator. Work with a partner if you like. Answers are at the end. Try first, then check.

**Remember the mangoes:** 7 mangoes, 2 children.

| Question | Kind | Answer | Written |
|---|---|---|---|
| Can we cut? How much each? | Exact | 3.5 | `7 ÷ 2 = 3.5` |
| How many whole each? | Whole groups | 3 | `7 // 2 = 3` |
| How many left over? | Remainder (mod) | 1 | `7 mod 2 = 1` (Python: `7 % 2`) |

Check: whole × groups + left over = start. `3 × 2 + 1 = 7`.

---

## Part A: Three answers for each

Fill in the three answers.

| Sum | Exact (`÷`) | Whole groups (`//`) | Left over (mod) |
|---|---|---|---|
| 1. 17 mangoes, 5 children | | | |
| 2. 23 eggs, boxes of 6 | | | |
| 3. 50 kg maize, 8 kg bags | | | |
| 4. 45 seedlings, rows of 7 | | | |
| 5. 12 goats, 4 farmers | | | |
| 6. 9 oranges, 10 children | | | |
| 7. 100 days, weeks of 7 | | | |
| 8. 31 litres, 4 cans | | | |

## Part B: Which kind of division?

Write **Exact**, **Whole** or **Left over**, then answer.

1. 26 eggs. A tray holds 6. How many **full** trays?
2. 26 eggs. A tray holds 6. How many eggs are **not** in a tray?
3. 26 litres of milk shared into 6 cans equally. How much in each can?
4. 75 learners in groups of 4. How many full groups? How many learners are left?
5. 1,000 shillings. A bar of soap costs 120. How many bars can you buy? How much change?
6. 50 sacks. A lorry carries 12. How many trips are needed to move **all** the sacks? (Careful!)

## Part C: Remainders at work

1. Even or odd? Use `mod 2`. a) 37 goats b) 58 hens c) 101 bags d) 1,000 seedlings
2. Sacks are numbered 1 to 20. We check every 4th sack (`mod 4 = 0`). Which sacks?
3. Clock (12 hours):
   a) 15:00 on a phone is what o'clock?
   b) It is 9 o'clock. What time in 5 hours?
   c) It is 10 o'clock. What time in 7 hours?
   d) It is 8 o'clock. What time in 12 hours?
4. Days. Monday = 0, Tuesday = 1, Wednesday = 2, Thursday = 3, Friday = 4, Saturday = 5, Sunday = 6. Use `(today + days) mod 7`.
   a) Today is Monday. What day in 10 days?
   b) Today is Friday. What day in 30 days?
   c) Today is Wednesday. What day in 14 days?
   d) Today is Saturday. What day in 3 days?
5. ★ Goats are numbered 1 to 30. Every 3rd goat gets medicine today (goat 3, 6, 9...). How many goats get medicine?

## Part D: What will the computer show?

Write what Python shows.

| Python | Shows |
|---|---|
| 1. `17 / 5` | |
| 2. `17 // 5` | |
| 3. `17 % 5` | |
| 4. `20 % 2` | |
| 5. `15 % 12` | |
| 6. `9 % 10` | |
| 7. `6 / 0` | |

## Part E: Zero and rounding

1. Fill in: `12 ÷ 4 =` ___ , `12 ÷ 2 =` ___ , `12 ÷ 1 =` ___ , `12 ÷ 0.5 =` ___ , `12 ÷ 0.1 =` ___ , `12 ÷ 0 =` ___
2. What is `0 ÷ 5`?
3. In a spreadsheet, A1 has 500 and B1 is empty. What does `=A1/B1` show, and why?
4. Round:
   a) 47 to the nearest 10
   b) 1,234 to the nearest 100
   c) 12.346 to 2 decimal places
   d) A 3% fee on sending 1,580.30, to the cent
5. Up or down?
   a) 50 people, a bus has 14 seats. How many buses?
   b) You have 1,000. Cement costs 300 a bag. How many bags can you buy?

---

## Answers

### Part A

| Sum | Exact | Whole | Left over | Check |
|---|---|---|---|---|
| 1. 17 ÷ 5 | 3.4 | 3 | 2 | 3 × 5 + 2 = 17 |
| 2. 23 ÷ 6 | 3.83 (3.833...) | 3 | 5 | 3 × 6 + 5 = 23 |
| 3. 50 ÷ 8 | 6.25 | 6 | 2 | 6 × 8 + 2 = 50 |
| 4. 45 ÷ 7 | 6.43 (6.428...) | 6 | 3 | 6 × 7 + 3 = 45 |
| 5. 12 ÷ 4 | 3 | 3 | 0 | 3 × 4 + 0 = 12 |
| 6. 9 ÷ 10 | 0.9 | 0 | 9 | 0 × 10 + 9 = 9 |
| 7. 100 ÷ 7 | 14.29 (14.285...) | 14 | 2 | 14 × 7 + 2 = 100 (14 weeks and 2 days) |
| 8. 31 ÷ 4 | 7.75 | 7 | 3 | 7 × 4 + 3 = 31 |

### Part B

1. Whole: 4 trays (`26 // 6`).
2. Left over: 2 eggs (`26 mod 6`).
3. Exact: 4.33 litres (`26 ÷ 6 = 4.333...`). Milk can be "cut".
4. Whole and left over: 18 groups, 3 learners left (`75 // 4 = 18`, `75 mod 4 = 3`).
5. Whole and left over: 8 bars, 40 change (`1,000 // 120 = 8`, `1,000 mod 120 = 40`).
6. 5 trips. `50 // 12 = 4` full trips, but `50 mod 12 = 2` sacks are left, and they still need a trip. Round **up**.

### Part C

1. a) 37 mod 2 = 1: odd · b) 58 mod 2 = 0: even · c) 101 mod 2 = 1: odd · d) 1,000 mod 2 = 0: even
2. Sacks 4, 8, 12, 16, 20.
3. a) 3 o'clock (`15 mod 12 = 3`) · b) 2 o'clock (`14 mod 12 = 2`) · c) 5 o'clock (`17 mod 12 = 5`) · d) 8 o'clock (`20 mod 12 = 8`: 12 hours brings you back to the same number)
4. a) `(0 + 10) mod 7 = 3`: Thursday · b) `(4 + 30) mod 7 = 6`: Sunday · c) `(2 + 14) mod 7 = 2`: Wednesday (14 days is exactly 2 weeks) · d) `(5 + 3) mod 7 = 1`: Tuesday
5. 10 goats (`30 // 3 = 10`: goats 3, 6, 9, 12, 15, 18, 21, 24, 27, 30).

### Part D

1. `3.4` · 2. `3` · 3. `2` · 4. `0` (20 is even) · 5. `3` · 6. `9` (no whole 10 fits in 9, all 9 are left) · 7. An error: `ZeroDivisionError: division by zero`

### Part E

1. 3, 6, 12, 24, 120, **no answer** (as the number we divide by gets smaller, the answer grows without limit; at 0 there is no answer, because no number × 0 = 12).
2. 0. Nothing shared among 5 people: each gets nothing. Zero on top is fine.
3. `#DIV/0!`. The empty cell counts as 0, so the spreadsheet is dividing by zero.
4. a) 50 · b) 1,200 · c) 12.35 · d) 1,580.30 × 3 ÷ 100 = 47.409, rounded to **47.41**
5. a) UP: 4 buses (50 ÷ 14 = 3.57; 3 buses would leave 8 people behind) · b) DOWN: 3 bags (1,000 ÷ 300 = 3.33; you cannot pay for part of a bag)
