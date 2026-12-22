# The Growth Table: Doubling, Halving, n², 2ⁿ and log

Keep this sheet. We use it again in Topic 11 (making programs fast).

## Part 1: Doubling (powers of 2)

Start with 1. Double each time. The small number is the **power**: how many times we doubled.

| Doublings | Written | Number | Feels like |
|---|---|---|---|
| 0 | 2⁰ | 1 | one bean |
| 1 | 2¹ | 2 | |
| 2 | 2² | 4 | |
| 3 | 2³ | 8 | |
| 4 | 2⁴ | 16 | |
| 5 | 2⁵ | 32 | |
| 6 | 2⁶ | 64 | |
| 7 | 2⁷ | 128 | more than 100 |
| 8 | 2⁸ | 256 | |
| 9 | 2⁹ | 512 | |
| 10 | 2¹⁰ | 1,024 | about **one thousand** |
| 20 | 2²⁰ | 1,048,576 | about **one million** |
| 30 | 2³⁰ | 1,073,741,824 | about **one thousand million** (a billion) |

**The 30-day pay:** 1 on day 1, doubling every day. Day 30 alone pays 536,870,912. The 30 days together pay 1,073,741,823.

**Powers of 10:** `10² = 100`, `10³ = 1,000`, `10⁶ = 1,000,000` (a million), `10⁹ = 1,000,000,000` (a billion). The power is the number of zeros.

**Doubling in life:** a loan of 1,000 at 10% per month grows to 3,138.43 in 12 months. A rumour where the number who know doubles every day reaches about 1,000 people in 10 days and a million in 20.

## Part 2: Halving (logarithms)

Start with a pile. Halve it until 1 is left. **Count the halvings.** That count is the **logarithm** (log₂).

| Start with | Halvings to reach 1 | So log₂ is |
|---|---|---|
| 1 | 0 (already 1) | 0 |
| 2 | 2 → 1 | 1 |
| 4 | 4 → 2 → 1 | 2 |
| 8 | 8 → 4 → 2 → 1 | 3 |
| 16 | 16 → 8 → 4 → 2 → 1 | 4 |
| 32 | 5 halvings | 5 |
| 100 | about 7 | about 6.6 |
| 1,000 | about 10 | about 10 (9.97) |
| 1,000,000 | about 20 | about 20 (19.93) |

**1,000 cards:** 1,000 → 500 → 250 → 125 → 62 → 31 → 16 → 8 → 4 → 2 → 1. **10 halvings.**

**Guess my number** (always guess the middle; the answer "higher" or "lower" throws away half):

| Secret number between | Most guesses needed |
|---|---|
| 1 and 100 | 7 |
| 1 and 1,000 | 10 |
| 1 and 1,000,000 | 20 |

**Doubling and halving are a pair:** `2³ = 8` (three doublings make 8) and `log₂ 8 = 3` (8 needs three halvings).

## Part 3: The growth race (fill it in)

`n` is how many things we have (records, sacks, members). Fill in each column. A phone calculator is allowed.

- `n²` = n × n
- `2ⁿ` = 2 doubled n times (2 × 2 × ... n times)
- `log₂ n` = how many halvings take n down to 1

| n | n² | 2ⁿ | log₂ n |
|---|---|---|---|
| 1 | | | |
| 2 | | | |
| 4 | | | |
| 8 | | | |
| 16 | | | |
| 32 | | | |

Which column grows **fastest**? ________ Which grows **slowest**? ________

When n doubles (16 → 32), n² becomes ______ times bigger, and log₂ n goes up by ______.

---

## Part 3: Answers (the filled growth table)

| n | n² | 2ⁿ | log₂ n | ★ n × log₂ n |
|---|---|---|---|---|
| 1 | 1 | 2 | 0 | 0 |
| 2 | 4 | 4 | 1 | 2 |
| 4 | 16 | 16 | 2 | 8 |
| 8 | 64 | 256 | 3 | 24 |
| 16 | 256 | 65,536 | 4 | 64 |
| 32 | 1,024 | 4,294,967,296 | 5 | 160 |

- Fastest: **2ⁿ** (a rocket). Slowest: **log₂ n** (a tortoise).
- When n doubles, n² becomes **4** times bigger, and log₂ n goes up by just **1**.

**The four runners in words:**

| Runner | When n doubles... | Picture |
|---|---|---|
| log₂ n | goes up by 1 | a tortoise: halving a pile of cards |
| n | doubles | walking: checking every sack once |
| n² | becomes 4 times bigger | running: every member compared with every other member |
| 2ⁿ | explodes (squares itself) | a rocket: the 30-day doubling pay |

**Coming in Topic 11:** computer programs grow like these runners when the data grows. A program that works like log₂ n stays fast with a million records. One that works like n² or 2ⁿ gets stuck. Keep this sheet.
