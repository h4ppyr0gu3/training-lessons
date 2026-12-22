# Session 9: Market Day Station Test

**Time:** 60-90 minutes · **Computer needed:** No · **Handout:** none during the test; all handouts allowed for revision before

## Objectives

Learners **show** what they can do with numbers, at five "market stalls". This is the practical check for Topic 0. It covers MA3-MA9 directly; MA1, MA2, MA10 and MA11 are ticked from sessions 1, 7 and 8 (a bonus table at station 5 lets you re-check them).

Say at the start:

> "Today is market day. There is no exam paper. You visit five stalls with a partner. At each stall you do a small job and tell me how you did it, in any language. If something is not right yet, we do it again together, and you try again later. Everybody will finish."

## Materials

- Station 1: a basket of 23 paper mangoes (or beans); spare cards for a retry.
- Station 2: a phone calculator; the "send money" card; paper and pencil.
- Station 3: 6 paper mangoes; a card with "6 ÷ 0 = ?".
- Station 4: a number line 1-1,000 on paper (marks at every 100); a secret number written and folded (e.g. 637); tally paper.
- Station 5: blank growth table cards (copy from the [Growth Table](../handouts/growth-table.md) handout, part 3, rows n = 1 to 16 only).
- The tick sheet (below), one per class.
- A helper at stations 3 and 4 if you can find one (a fast learner who already passed, or a co-trainer).

## Timed plan

| Time | Activity |
|---|---|
| 0-10 min | Welcome, warm-up quiz (mixed questions from sessions 1-8, answered out loud as a class) |
| 10-55 min | Pairs rotate through 5 stations, about 8 minutes each |
| 55-60 min | Celebrate. Retakes are arranged for anything not yet ticked |

Warm-up quiz (whole class, out loud): `2 + 3 × 4`? (14) · `7 // 2`? (3) · `7 mod 2`? (1) · 10% of 500? (50) · `2⁵`? (32) · `log₂ 16`? (4) · 13 in binary? (1101) · median of 3, 9, 4? (4).

## The five stations

### Station 1: Bundles (MA4, MA5)

**Task card:** "You have 23 mangoes. Tie them in bundles of 5 to sell. How many bundles can you sell? How many mangoes are left over?"

**Learner does:** makes bundles with the mangoes, counts.

**Answer:** **4 bundles, 3 left over.** `23 // 5 = 4`, `23 mod 5 = 3`. Check: `4 × 5 + 3 = 23`.

**Ask:** "Which kind of division gave you the 4? Which gave the 3? If you could cut mangoes, what would each share be?" (Whole groups; remainder; `23 ÷ 5 = 4.6`.)

**Ask (MA5):** "Is 23 even or odd? How does the remainder tell you?" (Odd: `23 mod 2 = 1`.)

**Pass:** correct 4 and 3, and names the whole-groups / remainder division for each.

**Retry card:** 38 mangoes, bundles of 6 → 6 bundles, 2 left over (`38 ÷ 6 = 6.33`).

### Station 2: Mobile-money fee (MA3, MA7)

**Task card:** "You send **2,345.60** by mobile money. The fee is **3%**. What is the fee, rounded to the cent (2 decimal places)? What do you pay in total?"

**Learner does:** uses the phone calculator: `2345.60 × 3 ÷ 100`.

**Answer:** calculator shows **70.368**. Rounded to the cent: **70.37** (third decimal is 8, so round up). Total: `2,345.60 + 70.37 =` **2,415.97**.

**Ask:** "Why do we round to 2 places?" (Money only has cents: 2 places.) "3% of what?" (Of 2,345.60, the amount sent.)

**Pass:** fee 70.37 with a reason for the rounding. Total is a bonus.

**Retry card:** send 1,580.30 at 3% → 47.409 → **47.41**; total 1,627.71.

### Station 3: Divide by zero (MA6)

**Task card:** "Share 6 mangoes among 0 people. How many does each person get?"

**Learner does:** explains out loud, may use the mangoes.

**Good answers (any one, in own words):**
- "There is nobody to give them to, so the question has no answer."
- "No number times 0 makes 6. Anything times 0 is 0."
- "Sharing among 1, then 0.5, then 0.1 people, the share gets bigger and bigger without stopping. At 0 there is no answer."

**Ask:** "What does a spreadsheet show if you divide by zero?" (`#DIV/0!`) "And Python?" (`ZeroDivisionError`.) Either one is enough.

**Not a pass yet:** "The answer is 0" or "The answer is 6". Go back to the check: "0 × 0 = ? Is it 6?" Let them try again at the end.

**Pass:** says there is no answer **and** gives a reason.

### Station 4: Guess my number (MA9)

**Task card:** "I have a secret number between 1 and 1,000. You can ask, and I say 'higher' or 'lower'. **Before you start:** how many guesses do you think you need at most, if you play cleverly?"

**Learner does:** predicts, then plays. The helper says higher/lower and tallies.

**Answer:** prediction **about 10**, because 1,000 can be halved about 10 times (`2¹⁰ = 1,024`). Good play: first guess 500, then the middle of what is left each time.

Example with secret 637: 500 (higher) → 750 (lower) → 625 (higher) → 687 (lower) → 656 (lower) → 640 (lower) → 632 (higher) → 636 (higher) → 638 (lower) → 637 ✓. 10 guesses.

**Pass:** predicts 9, 10 or 11 with a "halving" reason, **and** guesses near the middle each time. Finding the number in 10 or fewer guesses is expected but a slip in the middle maths is not a fail.

### Station 5: Growth table (MA8, MA9)

**Task card:** fill the table.

| n | n² | 2ⁿ | log₂ n |
|---|---|---|---|
| 1 | | | |
| 2 | | | |
| 4 | | | |
| 8 | | | |
| 16 | | | |

**Answer key:**

| n | n² | 2ⁿ | log₂ n |
|---|---|---|---|
| 1 | 1 | 2 | 0 |
| 2 | 4 | 4 | 1 |
| 4 | 16 | 16 | 2 |
| 8 | 64 | 256 | 3 |
| 16 | 256 | 65,536 | 4 |

Phone calculator allowed. Learners with low literacy may say the answers while a partner writes.

**Ask:** "Which column grows fastest? Which slowest? When n doubles from 8 to 16, what happens to n²?" (2ⁿ fastest; log₂ n slowest; n² becomes 4 times bigger.)

**Pass:** at least 16 of the 20 cells right (the n column counts), and names the fastest and slowest column.

**Bonus (MA1, MA2, MA10, MA11), only if not ticked before:** `(4 + 6) × 3` (30) · "You have 200, you spend 350" (−150) · median of 5, 1, 8, 3, 9 (5) · `0111` in binary (7).

## Tick sheet

Copy onto flip-chart paper or a notebook. Tick ✓ and write the date. Write "R" for "retry later".

| Learner | 1 Bundles (MA4, MA5) | 2 Fee (MA3, MA7) | 3 Divide by 0 (MA6) | 4 Guess (MA9) | 5 Table (MA8, MA9) | MA1 (s1) | MA2 (s1) | MA10 (s7) | MA11 (s8) |
|---|---|---|---|---|---|---|---|---|---|
| | | | | | | | | | |
| | | | | | | | | | |
| | | | | | | | | | |

A learner **completes Topic 0** when every column is ticked. Retries can happen on any later day, even during Computer Basics.

## If there is no power / no phone

The test needs no power. At station 2, if no phone calculator is available, use an easier amount: 3% of 2,000 = 60 (by "3 per hundred": 20 hundreds × 3), and a rounding card: "round 70.368 to 2 decimal places" → 70.37.

## Check for understanding (trainer, after the test)

Look at the tick sheet across all learners:

| If many learners... | Then before Computer Basics... |
|---|---|
| got "R" at station 3 | Re-do the sharing table from session 4 as a 10-minute warm-up |
| predicted 500 or 100 guesses at station 4 | Re-do the card halving from session 6 |
| struggled with 2ⁿ at station 5 | Re-do doubling on the bean board, but only to 16 |
| rounded 70.368 to 70.36 or 70.4 | Re-do the rounding walk and the "look at the third place" rule |

## Practice / homework

- Keep the Maths Cheat Sheet and Growth Table. They are used again in Spreadsheets, Programming and Topic 11.
- Learners with an "R" get one practice sheet question for that station to try at home.

## Trainer tips

- Rotate stations so no queue forms. If one station is slow (usually station 4), run two copies of it.
- Let partners help each other to think, but each learner must say the answer themselves.
- Celebrate at the end: everybody who finished gets clapped. Say: "A few weeks ago some of you said 'I am not good at maths'. Today you worked out a mobile-money fee, you explained something many school-leavers get wrong (dividing by zero), and you used a logarithm."
- A learner who cannot write can pass every station by speaking and using the counters.
