# Session 1: Why Speed Changes with Size, and Counting Steps

**Time:** 90 minutes · **Computer needed:** second half · **Internet:** not needed · **Videos:** 11.1, 11.2 · **Handouts:** [Growth Table](../../00-basic-maths/handouts/growth-table.md) (from Topic 0), [Big O Cheat Sheet](../handouts/big-o-cheat-sheet.md) · **Builds on:** [Basic Maths session 6](../../00-basic-maths/lesson-plans/session-06-halving-logarithms-and-the-growth-race.md) (the growth race) and [Programming session 6](../../02-programming/lesson-plans/session-06-the-terminal.md) (the terminal)

## Objectives

By the end, learners can:

- Say that the cost of a method is **how the work grows when the data grows**, not just "fast" or "slow" (AV1).
- Count the steps in a simple loop, and say what happens to the steps when the data doubles (AV1).
- Run `count_steps.py` from Thonny and from the terminal, and read its table (AV1).

## Materials

- Beans or bottle tops: a cup per group.
- 40 paper slips per group, each with a member number (M001 ... M040) and a phone number. A quick way: write numbers 1-40 on slips; it does not matter which.
- Flip chart sheet titled **"The Growth Race"**: copy the answer table from the Topic 0 Growth Table handout (n = 1, 2, 4, 8, 16, 32 with n², 2ⁿ, log₂ n), and draw the four runners from Basic Maths session 6 beside it: a **tortoise** (log n), a person **walking** (n), a person **running** (n²) and a **rocket** (2ⁿ). Keep it on the wall for the whole topic.
- Laptops with the `speed-lab` folder; `count_steps.py` ready.

## Timed plan

| Time | Activity |
|---|---|
| 0-10 min | Welcome, hook: "10 records or 1,000,000 records?" (video 11.1) |
| 10-30 min | Unplugged game: three jobs at the co-op desk, with beans as steps |
| 30-40 min | Revise the growth table and the four runners from Topic 0 |
| 40-50 min | Counting steps in code on the board (video 11.2) |
| 50-75 min | Laptops: run and change `count_steps.py` |
| 75-85 min | Check for understanding |
| 85-90 min | Homework, preview of session 2 |

## Trainer script

**Hook (show video 11.1, or say this):**

> "Last year our co-op had 40 members. The treasurer kept them in a book. To find a member who signed up twice, she read the book on a Sunday afternoon. Easy.
>
> Now the co-op joined a union of co-ops. There are **50,000** member records. Can she still read them all on a Sunday? No. Even a computer can get stuck if we give it a bad method.
>
> In this topic you learn why some programs stay fast when the data grows and others get painfully slow. And you learn how to fix the slow ones. You already know the maths: doubling and halving from Basic Maths."

**The main idea (say it three times in the session: now, in the middle, at the end):**

> "We don't ask 'how many seconds?'. Seconds change from laptop to laptop. We ask: **when the data doubles, what happens to the work?** Does it stay the same? Double? Become four times bigger? That is the cost of a method."

**Steps:**

> "A step is one small piece of work: look at one slip, compare two numbers, add one number. For each step, put one bean in the cup. At the end we count the beans. The beans are the cost."

## Hands-on activity A: three jobs at the co-op desk (unplugged, 20 min)

Groups of 3: a **Clerk** (does the job), a **Counter** (drops one bean per step), a **Writer** (writes the bean count on paper).

Each group does all three jobs with **10 slips**, then again with **20 slips**:

| Job | What the Clerk does | One step is... |
|---|---|---|
| 1. Take the top slip | Pick up the top slip of the pile | Picking it up |
| 2. Read every slip once | Read each slip aloud, one by one ("Is this member from Riverside?") | Reading one slip |
| 3. Compare every slip with every other slip | Hold slip 1, compare with every slip. Then slip 2 with every slip. And so on | One comparison |

Job 3 with 20 slips is long. Let them start, then say: "Stop! Let us count instead of doing it. 20 slips, each compared with 20: 20 × 20 = 400 beans."

Write the results on the board. Nobody does 40 or 80 slips by hand: the trainer fills those rows by following the pattern, and the laptops check them in activity B.

| Slips (n) | Job 1: top slip | Job 2: every slip once | Job 3: every pair |
|---|---|---|---|
| 10 | 1 | 10 | 100 |
| 20 | 1 | 20 | 400 |
| 40 | 1 | 40 | 1,600 |
| 80 | 1 | 80 | 6,400 |

Ask: "When the slips doubled from 10 to 20, what happened to each job?"

- Job 1: **stayed the same** (1 → 1).
- Job 2: **doubled** (10 → 20).
- Job 3: **four times** (100 → 400). Because 2 × 2 = 4.

> "Look at our Growth Race chart on the wall. Job 2 grows like the **n** column: that runner is **walking**. Job 3 grows like the **n²** column: that runner is **running**. And job 1 does not move at all. You already knew this from Basic Maths!"

## Revise the growth table from Topic 0 (10 min)

Hold up the Growth Table handout from Basic Maths. Point at each row of the flip chart and ask the group to say the answers aloud:

- "n goes from 16 to 32. What happens to n²?" (256 → 1,024: four times bigger.)
- "And log₂ n?" (4 → 5: just one more.)
- "1,000 cards, halve them until one is left. How many halvings?" (About 10. We did it with real cards.)
- "Which runner is the rocket?" (2ⁿ, the bean board that ran out of beans.)

> "Keep these four runners in your head. In this topic, every program we meet is one of these runners. Our job is to make slow runners into fast ones."

## Trainer script: counting steps in code (10 min)

Write on the board and step through it slowly, pointing with a stick. Drop a bean for every `steps = steps + 1`.

```python
def total_sacks(sacks):
    steps = 0
    total = 0
    for s in sacks:          # look at every sack once
        total = total + s
        steps = steps + 1
    return steps
```

> "The loop body runs once for every sack. 10 sacks: 10 steps. 1,000 sacks: 1,000 steps. The steps grow **like n**, the number of sacks."

```python
    for a in sacks:          # every sack...
        for b in sacks:      # ...against every sack
            steps = steps + 1
```

> "A loop inside a loop. For **each** of the 10 sacks, the inside loop runs 10 times. 10 × 10 = 100. With 1,000 sacks: 1,000 × 1,000 = one million steps. Grows **like n²**."

## Hands-on activity B: run `count_steps.py` (laptops, 25 min)

Roles: **Driver** types, **Navigator** reads the code aloud, **Checker** predicts the answer before it runs. Swap at every ⟳.

1. Open Thonny. **File → Open** → Documents → `speed-lab` → `count_steps.py`.
2. Read the code together. Navigator reads each `def` aloud.

```python
# count_steps.py
# Count the steps three different jobs take as the list grows.

def total_sacks(sacks):
    steps = 0
    total = 0
    for s in sacks:          # look at every sack once
        total = total + s
        steps = steps + 1
    return steps

def compare_every_pair(sacks):
    steps = 0
    for a in sacks:          # every sack...
        for b in sacks:      # ...against every sack
            steps = steps + 1
    return steps

def top_sack(sacks):
    steps = 1                # just take sacks[0]
    return steps

for n in [10, 20, 40, 80]:
    sacks = list(range(n))
    print("n =", n,
          "| top sack:", top_sack(sacks),
          "| total:", total_sacks(sacks),
          "| every pair:", compare_every_pair(sacks))
```

3. **Before running**, the Checker writes on paper what the line for `n = 20` will show. ⟳
4. Press **Run** (green ▶ or F5). The output (the same on every laptop, because steps are not seconds):

```
n = 10 | top sack: 1 | total: 10 | every pair: 100
n = 20 | top sack: 1 | total: 20 | every pair: 400
n = 40 | top sack: 1 | total: 40 | every pair: 1600
n = 80 | top sack: 1 | total: 80 | every pair: 6400
```

5. Compare with the beans table on the board. Same numbers! ⟳
6. **Now from the terminal**, as in Programming session 6. Open the terminal and type, pressing Enter after each line (Linux: `python3` instead of `python`):

```
cd Documents
cd speed-lab
python count_steps.py
```

The same four lines appear. "Thonny's green button and the terminal do the same job. Real programmers often time programs from the terminal, so we practise it now." Press ↑ to bring the command back and Enter to run it again. ⟳
7. Change the list in the last loop to `[100, 200, 400, 800]`. Predict the answers first. Then save (Ctrl+S) and run again (Thonny, or ↑ and Enter in the terminal). (Answer: every pair gives 10,000 / 40,000 / 160,000 / 640,000.)
8. **Challenge:** add a fourth job, `compare_with_later`, where the inside loop only compares with the sacks *after* `a` (no pair twice):

```python
def compare_with_later(sacks):
    steps = 0
    for i in range(len(sacks)):
        for j in range(i + 1, len(sacks)):
            steps = steps + 1
    return steps
```

For n = 10 it gives 45, for n = 20 it gives 190. "About half of n². Still four times more when n doubles (45 → 190 is about 4). Half of a mountain is still a mountain."

## Unplugged fallback (no power)

- Do activity A with slips and beans for the whole time, adding n = 40 for job 2.
- Write the code of `count_steps.py` on the board. Learners "run" it in their heads for n = 3 and n = 6, putting a bean down for every `steps = steps + 1`. They should get 3 and 9 (n = 3), 6 and 36 (n = 6).

## Check for understanding

| # | Question | Answer |
|---|---|---|
| 1 | "A method takes 100 steps for 10 records and 200 steps for 20 records. What happens with 40?" | 400 steps. It doubles when the data doubles (grows like n). |
| 2 | "A method takes 100 steps for 10 records and 400 steps for 20 records. What about 40?" | 1,600. It goes four times bigger when the data doubles (grows like n²). |
| 3 | "Why don't we measure cost in seconds only?" | Seconds change from laptop to laptop and from minute to minute. How the work **grows** stays the same. |
| 4 | "How many steps does 'take the top sack' take with 1,000,000 sacks?" | 1. It doesn't depend on the number of sacks. |
| 5 | Show: `for x in items:` / `    for y in items:` / `        steps = steps + 1`. "n = 5. How many steps?" | 25 (5 × 5). |

## Practice / homework

1. Write down 3 jobs from your own farm or market life: one that takes the **same** time however big it is (e.g. opening the gate), one that **doubles** when the size doubles (e.g. milking each cow), and one that gets **much worse** (e.g. introducing every guest at a wedding to every other guest).
2. Copy the beans table into your book and add the row n = 160.

(Answers for 2: 1 / 160 / 25,600.)

## Trainer tips

- Do not say "Big O" yet. Today is only **steps** and **growth**. The name comes in session 2.
- Praise the prediction, not just the right answer. "You said 400 before we ran it. That is thinking like a programmer."
- Some learners will ask "But my laptop is fast!" Answer: "A fast lorry on a bad road is still slow. A better road (method) helps every lorry."
- If someone gets lost in the nested loop, act it out: 5 learners stand in a line. The first learner walks along the line and touches every hand, her own too (5 touches). Then the second learner does the same, and so on. Count the touches: 5 × 5 = 25. (Real handshakes with nobody twice and nobody shaking their own hand are 10, the `compare_with_later` count. Still the same mountain shape.)
