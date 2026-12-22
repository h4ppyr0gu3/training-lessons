# Session 1: What is an Algorithm? You Have Written Them Already

**Time:** 75 minutes · **Group size:** 3–4 · **Computer:** Not needed · **Outcomes:** AI1

## Objectives

By the end, learners can:

1. Say what an **algorithm** is: "exact steps, written by people, to finish a job. Same start, same steps, same answer, every time."
2. Give **3 algorithms they have already written** in this course: the robot game, the tea recipe, a spreadsheet formula, a Python program.
3. Follow a **sorting algorithm** by hand (lightest sack first) and count its steps.
4. Turn a spreadsheet formula into written steps, and find the bug in a wrong algorithm.

## Materials

- **Robot game cards** from Programming session 1 (FORWARD, TURN LEFT, TURN RIGHT, PICK UP), and a 3×3 grid drawn on the floor or on paper.
- The **tea algorithm** from Programming session 2, if it is still on the wall. If not, write it again on the flip chart.
- **6 "sacks" per group** with different weights: small bags of soil or sand, bottles with different amounts of water, or paper cards with a weight written on them (`12 kg`, `7 kg`, `20 kg`, `3 kg`, `15 kg`, `9 kg`).
- A **spreadsheet formula** written on the flip chart (from Topic 3): `=B2*3/100` (the 3% fee).
- Paper strips and pencils.
- Handout: `how-ai-works-fundamentals.md` (section 1 today).

## Timed plan

| Time | Activity |
|---|---|
| 0–10 min | "You have written algorithms already": gallery of old work |
| 10–20 min | Robot game replay: the algorithm and its bug |
| 20–45 min | **Hands-on:** sort the sacks with an algorithm; count the steps |
| 45–60 min | A spreadsheet formula is an algorithm; write the fee steps |
| 60–70 min | Check for understanding |
| 70–75 min | Homework |

## Trainer script

**Opening (say):**
> "This topic is called **AI and Algorithms**. Many people think AI is magic. It is not. To understand AI, we start with something you already know very well: the **algorithm**.
> An algorithm is **exact steps, written by people, to finish a job**. A recipe is an algorithm. The robot game was an algorithm. The steps to send mobile money are an algorithm.
> Good news: **you have written algorithms already.** Many of them."

Point to the wall, or hold up each one:

> "Here are the robot cards from Programming. An algorithm. Here is the tea recipe. An algorithm. In Spreadsheets you wrote formulas for totals, fees and percentages. A formula like `=B2*3/100`, a 3% fee, is an algorithm too, written in a short way. In Python you wrote the goat calculator: ask, think, tell. An algorithm the computer can follow."

Write on the flip chart and leave it there for the whole topic:

> **Algorithm = exact steps, written by people. Same start → same steps → same answer, every time.**

**Three things that make a good algorithm (say):**
> "One: every step is **exact**. 'Add some sugar' is not exact. 'Add 2 spoons' is.
> Two: the steps are in the **right order**.
> Three: it **stops**. It does not go round forever.
> If one of these is missing, the algorithm has a **bug**."

## Robot game replay (10 min)

1. Draw a 3×3 grid. Robot at the bottom left, facing up. Goal (a jerrycan) at the top right.
2. Lay out this program with the cards:
   ```
   FORWARD
   FORWARD
   TURN LEFT
   FORWARD
   FORWARD
   PICK UP
   ```
3. A volunteer robot follows it exactly. CRASH: they walk off the grid.
4. Ask: "Who wrote this algorithm?" (A person.) "Who made the mistake?" (The person, not the robot.) "How do we fix it?" (TURN LEFT becomes TURN RIGHT.)

Say:
> "The robot did not think. It followed the steps. If the steps are right, it is right every time. If the steps are wrong, it is wrong every time. A person wrote the rules. Remember this. Next session we meet computers that find their **own** rules."

## Hands-on activity: sort the sacks (25 min)

**Say:**
> "Sorting is one of the most common jobs a computer does. Your phone sorts your contacts A to Z. A spreadsheet sorts prices from smallest to biggest. Today you will **be** the computer and follow a sorting algorithm."

1. Each group lines up its 6 sacks in a mixed row: the **old row**. Leave space for a **new row**.
2. Write this algorithm on the flip chart. Read it aloud twice:
   ```
   LIGHTEST FIRST
   1. Look at every sack in the old row.
   2. Find the lightest one.
   3. Move it to the end of the new row.
   4. If there are sacks left in the old row, go back to step 1.
   5. Stop. The new row is sorted.
   ```
3. Roles: the **Computer** moves the sacks and only does what the steps say. The **Reader** reads each step. The **Counter** makes a mark each time the Computer **compares** two sacks (lifts two and asks "Which is lighter?").
4. Run the algorithm. When it stops, check: is the new row lightest to heaviest?
5. Counter says the number of compares. (With 6 sacks it is about 15: 5 + 4 + 3 + 2 + 1. Groups may get a little more or less.)
6. Ask: "What if we had 60 sacks, not 6? Would it take 10 times longer, or more?" (More. Each round you look at nearly all the sacks again. You will learn exactly how much more in Topic 11.)

**Find the bug (5 min).** Show this broken version:
```
1. Look at every sack in the old row.
2. Find the lightest one.
3. Move it to the end of the new row.
4. Go back to step 1.
```
Ask: "What goes wrong?" (There is no stop. When the old row is empty, the Computer keeps looking forever.) This is the same as a `while` loop that never ends in Python.

## A spreadsheet formula is an algorithm (15 min)

Point to `=B2*3/100` on the flip chart. **Say:**
> "In Spreadsheets you wrote formulas like this one. It works out a 3% mobile money fee for the amount in cell B2. The spreadsheet follows it the same way, every time. Let us write it as steps a person could follow."

Build together:
```
FEE ALGORITHM
1. Read the amount from cell B2.
2. Multiply it by 3.
3. Divide by 100.
4. Show the answer in this cell.
```

Then in Python, as they wrote it in Programming:
```python
amount = 1000
fee = amount * 3 / 100
print(fee)
```
```
30.0
```

Groups now write the steps for one of these on paper strips (one step per strip), then swap with another group, who follows them exactly with real numbers:
- Share 50 bags of maize among 4 members: bags each, and bags left over. (Basic Maths: `50 // 4 = 12`, `50 % 4 = 2`.)
- Decide if a member paid late (paid date and due date).
- Find the total eggs for the week from 7 daily counts.

Say:
> "These are all algorithms. A person knew the rule and wrote it down exactly. **When you know the rule, writing it down is the best way.** It is cheap, it is exact, and anyone can check it."

## Unplugged fallback

This whole session is unplugged. No sacks? Use paper cards with weights, stones of different sizes, or learners standing in a line by height (with their permission). No grid space? Draw the robot grid on paper and use a bottle top as the robot.

## Check for understanding (with answers)

| Question | Answer |
|---|---|
| What is an algorithm, in one sentence? | Exact steps, written by people, to finish a job |
| Name 3 algorithms you have already written in this course. | Any three: robot game cards, tea recipe, a spreadsheet formula like `=B2*3/100`, the goat calculator or another Python program, Catch the Mangoes in Scratch |
| "Add some water." What is wrong with this step? | It is not exact. Say how much |
| The robot crashed. Whose mistake was it? | The person who wrote the steps. The robot only follows them |
| The sorting steps had no "stop". What happens? | The computer keeps going forever (like a `while` loop that never ends) |
| If you give an algorithm the same start twice, what happens? | The same steps and the same answer, every time |

## Practice / homework

- Write the algorithm for **one job at the market or on the farm** (at least 6 steps), with exact amounts and a clear stop. Ask a family member to follow it exactly.
- Find one algorithm **around you** that a machine follows: a mobile money menu, a solar charge controller, a till at the shop, a spreadsheet at the co-op. Say what the steps might be.

## Trainer tips

- Keep saying "**you have written algorithms already**". Learners who struggled with Python need to feel this topic builds on what they did, not on something new and scary.
- Do not say "AI" much today. Today is only about rules written by people. The contrast with learning comes next session.
- If learners have not done Topic 3 Spreadsheets yet, skip the formula and use the Python fee example only.
- The sort is slow on purpose. Do not show a faster sorting method today; Topic 11 (Speed and Big O) does that.
- Keep the flip chart sentence on the wall. You will put "Many examples → find the pattern → guess" next to it in session 2.
