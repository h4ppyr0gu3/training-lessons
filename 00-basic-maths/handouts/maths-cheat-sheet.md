# Maths Cheat Sheet

Keep this sheet for the whole course. Each section has: the idea, a market example, and **what the computer shows** (LibreOffice Calc and Python). "Spreadsheet" below means LibreOffice Calc; Excel and Google Sheets work the same way.

## 1. The order of sums

**Brackets first, then powers, then × and ÷, then + and −.** (BODMAS / PEMDAS)

| Sum | Answer | Why |
|---|---|---|
| `2 + 3 × 4` | 14 | × first: 12, then + 2 |
| `(2 + 3) × 4` | 20 | brackets first |
| `200 + 3 × 450` | 1,550 | 3 bags at 450, plus 200 transport |

When in doubt, use brackets.

| | Times | Divide | Power |
|---|---|---|---|
| Paper | × | ÷ | 2³ |
| Spreadsheet | `*` | `/` | `^` (`=2^3`) |
| Python | `*` | `/` | `**` (`2 ** 3`) |

Spreadsheet formulas start with `=`: `=2+3*4` shows 14.

## 2. Negative numbers

Below zero: a **debt**, a **loss**, a **cold** temperature. On the money line, earning walks right, spending walks left.

- Have 200, spend 350: `200 − 350 = −150` (you owe 150).
- Cost 1,500, sales 1,200: profit `= −300` (a loss of 300).
- −3 degrees, warms by 5: `−3 + 5 = 2` degrees.

## 3. Fractions, decimals, percentages

**Per cent = out of 100.** Decimal × 100 = percent. Percent ÷ 100 = decimal.

| Fraction | Decimal | Percent |
|---|---|---|
| 1/2 | 0.5 | 50% |
| 1/4 | 0.25 | 25% |
| 3/4 | 0.75 | 75% |
| 1/10 | 0.1 | 10% |
| 1/5 | 0.2 | 20% |
| 1/100 | 0.01 | 1% |

**Always ask: percent OF WHAT?**

**Percent of an amount = amount × percent ÷ 100.**

| Job | Example | Answer |
|---|---|---|
| Fee | 3% fee on sending 2,000 | 60 |
| Discount | 10% off 850 | pay 765 |
| Interest | 20% on a loan of 10,000 | pay back 12,000 |
| Profit % | buy 400, sell 500 | profit 100 = 25% of the cost |
| Part of a group | 12 of 40 members | 12 ÷ 40 × 100 = 30% |

Spreadsheet: `=2000*3%` → 60. Python: `2000 * 3 / 100` → `60.0`.

## 4. Three kinds of division

7 mangoes, 2 children:

| Question | Kind | Answer | Spreadsheet | Python |
|---|---|---|---|---|
| Can we cut? How much each? | Exact | 3.5 | `=7/2` | `7 / 2` → `3.5` |
| How many whole each? | Whole groups | 3 | `=QUOTIENT(7,2)` | `7 // 2` → `3` |
| How many left over? | Remainder (mod) | 1 | `=MOD(7,2)` | `7 % 2` → `1` |

**Check:** whole × groups + left over = start: `3 × 2 + 1 = 7`.

**Careful:** in Python, `%` means **left over**, not per cent.

**Uses of the remainder (mod):**
- **Even/odd:** `n mod 2` is 0 → even, 1 → odd.
- **Every 3rd sack:** sack number `mod 3 = 0` → 3, 6, 9, 12...
- **Clock:** `14 mod 12 = 2` → 2 o'clock.
- **Day of the week:** Monday = 0 ... Sunday = 6. In 10 days from Monday: `(0 + 10) mod 7 = 3` → Thursday.

**Need a place for the leftover?** Round up: 50 sacks, lorry takes 12 → `50 // 12 = 4`, 2 left → **5 trips**.

## 5. Zero and rounding

**You cannot divide by zero.** Sharing 6 mangoes among 0 people has no answer. Check: `? × 0 = 6`, but anything × 0 = 0.

Sharing 6 among 5, 2, 1, 0.5, 0.1, 0.01 gives 1.2, 3, 6, 12, 60, 600: the answer grows without limit. At 0: no answer.

- Zero on top is fine: `0 ÷ 6 = 0`.
- Spreadsheet: `=6/0` → `#DIV/0!` (often an empty cell).
- Python: `6 / 0` → `ZeroDivisionError: division by zero`.

**Rounding:**

| Kind | Rule | Example | Spreadsheet | Python |
|---|---|---|---|---|
| Nearest | 5 and above goes up | 47 → 50; 43 → 40 | `=ROUND(47,-1)` | `round(47, -1)` → `50` |
| Up | when you would be short | 4.17 trips → 5 | `=ROUNDUP(4.17,0)` | `math.ceil(4.17)` → `5` |
| Down | when you can't afford part | 3.33 bags → 3 | `=ROUNDDOWN(3.33,0)` | `math.floor(3.33)` → `3` |
| Money | 2 decimal places: look at the 3rd | 70.368 → 70.37 | `=ROUND(70.368,2)` | `round(70.368, 2)` → `70.37` |

**Careful with exact halves in Python:** Python's `round()` sends an exact half to the **even** number: `round(2.5)` → `2`, `round(45, -1)` → `40`. LibreOffice Calc follows our rule: `=ROUND(2.5,0)` → 3, `=ROUND(45,-1)` → 50.

**Computers and decimals:** some decimals can't be stored exactly. Python: `0.1 + 0.2` → `0.30000000000000004`. Always round money before showing it.

## 6. Powers, doubling and halving

**Power** = how many times we multiply: `2³ = 2 × 2 × 2 = 8`. **Square:** `5² = 5 × 5 = 25`.

`10³ = 1,000` (thousand) · `10⁶ = 1,000,000` (million) · `2¹⁰ = 1,024` (about a thousand)

**Doubling** gets huge fast (exponential growth): 1, 2, 4, 8, 16, 32... Day 30 of doubling pay: 536,870,912.

**Logarithm** = how many halvings (or doublings) to get there:
- `log₂ 8 = 3` (8 → 4 → 2 → 1)
- `log₂ 1,000` is about 10 · `log₂ 1,000,000` is about 20
- Guess my number 1-1,000: at most 10 guesses, always guessing the middle.

| n | n² | 2ⁿ | log₂ n |
|---|---|---|---|
| 1 | 1 | 2 | 0 |
| 2 | 4 | 4 | 1 |
| 4 | 16 | 16 | 2 |
| 8 | 64 | 256 | 3 |
| 16 | 256 | 65,536 | 4 |
| 32 | 1,024 | 4,294,967,296 | 5 |

Spreadsheet: `=2^10` → 1024, `=LOG(8,2)` → 3. Python: `2 ** 10` → `1024`, `math.log2(8)` → `3.0`.

## 7. Averages and charts

Tomato prices this week: 40, 45, 50, 45, 60, 45, 80

| Word | How | Answer |
|---|---|---|
| **Mean** (fair share) | add all, divide by how many: 365 ÷ 7 | 52.14 |
| **Median** (middle) | put in order: 40, 45, 45, **45**, 50, 60, 80 | 45 |
| **Mode** (most common) | the one that comes most often | 45 |
| **Range** (spread) | biggest − smallest: 80 − 40 | 40 |

One very big number pulls the **mean** up. The **median** is fairer then.

**Charts:** bar chart: taller bar = more. Line chart: shows change over time; up = rising. Always check the numbers on the side start at 0.

Spreadsheet: `=AVERAGE(A1:A7)`, `=MEDIAN(A1:A7)`, `=MODE(A1:A7)`, `=MAX(A1:A7)-MIN(A1:A7)`. Python: `statistics.mean(prices)`, `statistics.median(prices)`, `statistics.mode(prices)`.

## 8. Binary and bytes

Computers count with only **0 (off)** and **1 (on)**. Each place is worth double: **8 4 2 1**.

| Number | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Binary | 0000 | 0001 | 0010 | 0011 | 0100 | 0101 | 0110 | 0111 | 1000 | 1001 | 1010 | 1011 | 1100 | 1101 | 1110 | 1111 |

`1101` = 8 + 4 + 1 = **13**. Spreadsheet: `=DEC2BIN(13)` → 1101. Python: `bin(13)` → `'0b1101'`.

| Unit | Size | About |
|---|---|---|
| bit (b) | one 0 or 1 | |
| byte (B) | 8 bits | one letter |
| KB (kilobyte) | 1,000 bytes | a short page of text |
| MB (megabyte) | 1,000 KB | a phone photo: about 2-5 MB |
| GB (gigabyte) | 1,000 MB | a film: about 1 GB or more |

Some computers and phone companies use 1,024 instead of 1,000. For planning, 1,000 is close enough. Small **b** = bits, big **B** = bytes.
