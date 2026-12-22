# Session 2: Big O in Plain Words

**Time:** 90 minutes · **Computer needed:** only for the last 15 minutes (optional) · **Internet:** not needed · **Video:** 11.3 · **Handout:** [Big O Cheat Sheet](../handouts/big-o-cheat-sheet.md)

## Objectives

By the end, learners can:

- Name the six common growth shapes and give a farm picture for each: **O(1)**, **O(log n)**, **O(n)**, **O(n log n)**, **O(n²)**, **O(2ⁿ)** (AV2).
- Match a short piece of code to its Big O (AV2, AV1).
- Say why O(n²) and O(2ⁿ) become a problem for big data, using the growth race (AV1, AV2).

## Materials

- The **Growth Race** flip chart from session 1.
- 18 cards per group (make them before class from paper; see activity A): 6 **Big O cards**, 6 **farm picture cards**, 6 **code cards**.
- 30 numbered cards or slips (for the halving demo).
- Printed Big O Cheat Sheet.

## Timed plan

| Time | Activity |
|---|---|
| 0-10 min | Review session 1: the beans table (1 / n / n²) |
| 10-40 min | The six Big O cards, each acted out (video 11.3) |
| 40-55 min | Growth race: "1 million records, 1 million steps a second" |
| 55-75 min | Card-matching game (unplugged) |
| 75-85 min | Check for understanding |
| 85-90 min | Homework |

## Trainer script

**What Big O means:**

> "Last time we saw three jobs. One stayed the same. One doubled when the data doubled. One went four times bigger. Programmers give each kind of growth a **nickname**. The nickname starts with a big letter O. O is for 'order', like 'this job is of the order of n'. **n** is just 'how many': how many sacks, members, records.
>
> Big O is not seconds. It is the **shape** of the growth. A bicycle and a lorry on the same road: the lorry is faster, but if the road is twice as long, both take twice as long. Big O is the road, not the vehicle."

**The six cards. Act out each one. Write the card on the board, then say:**

**O(1): constant. "Take the top sack."**

> "Take the top sack from the pile. 10 sacks or 10,000 sacks: one step. This runner does not even need to run. Opening the co-op gate takes the same time however many goats are inside. In code: `sacks[0]`, or looking up something in a dictionary by its label (session 6)."

**O(log n): logarithmic. "Halving search."**

> "Remember guess-my-number from Basic Maths? 1 to 1,000 needs about 10 guesses, because each guess throws away half. A sorted line of 1,000 sacks: look at the middle, throw away the wrong half, again and again. 10 looks. A million sacks: only 20 looks. When the data doubles, it costs only **one more step**. This is the **tortoise** from the growth race: it barely moves, and that is good news for us."

Demo: lay 30 numbered cards face down in order. A learner finds card 23 by turning the middle card, then the middle of the half that is left. It takes at most 5 turns (log₂ 30 is about 5).

**O(n): linear. "Check every sack once."**

> "Counting goats through the gate: each goat once. 100 goats, 100 steps. 200 goats, 200 steps. Double the data, double the work. A `for` loop over a list is usually O(n). This is fair and normal: the runner who is **walking**."

**O(n log n): "Good sorting."**

> "To put 1,000 mango baskets in order by weight, a clever way is: split the baskets into two halves, sort each half, then merge the two sorted lines, like two queues joining into one by always taking the lighter basket at the front. Splitting in half again and again takes about log n rounds, and each round touches all n baskets. So n × log n. A bit more than n, much less than n². Python's `sorted()` works like this (session 5)."

**O(n²): quadratic. "Compare every member with every other."**

> "At the co-op meeting, every member shakes hands with every other member. 10 members: 45 handshakes, about half of 10 × 10. 100 members: 4,950, about half of 100 × 100. The beans in session 1, job 3. In code: a loop inside a loop over the same list. Double the data: **four times** the work. In the growth race from Basic Maths, this is the runner who is **running**."

**O(2ⁿ): exponential. "Try every combination."**

> "You have goats of different weights, and the buyer wants exactly 300 kg. Which goats do you take? For each goat: take it or leave it. That is 2 choices. 2 goats: 4 combinations. 10 goats: 1,024. 30 goats: more than a thousand million. Each **one** extra goat **doubles** the work, like the beans on the board in Basic Maths that ran out after a few squares. This is the **rocket** from the growth race, and the most dangerous one."

## Growth race: the big table (15 min)

Point at the Growth Race chart from session 1 (the four runners from [Basic Maths session 6](../../00-basic-maths/lesson-plans/session-06-halving-logarithms-and-the-growth-race.md)). "Same race, bigger numbers." Write this on the flip chart. Say: "Let us **pretend** the computer does one million steps every second."

| n (records) | O(1) | O(log n) | O(n) | O(n log n) | O(n²) | O(2ⁿ) |
|---|---|---|---|---|---|---|
| 10 | 1 step | about 3 | 10 | about 33 | 100 | 1,024 |
| 1,000 | 1 | about 10 | 1,000 | about 10,000 | 1,000,000 (**1 second**) | a number with 302 digits: never finishes |
| 1,000,000 | 1 | about 20 | 1,000,000 (**1 second**) | about 20,000,000 (**20 seconds**) | 1,000,000,000,000 (**about 11½ days**) | impossible |

> "With 10 records, everything is instant. Nobody notices a bad method. With a million records, O(n) takes one second, but O(n²) takes eleven days! That is why a program that worked fine at the start gets painfully slow as the co-op grows."

How the 11½ days comes out: 1,000,000,000,000 steps ÷ 1,000,000 steps per second = 1,000,000 seconds. ÷ 60 ÷ 60 ÷ 24 = 11.57 days. (Do this on a phone calculator with the learners. It uses Topic 0 skills.)

## Hands-on activity A: card-matching game (unplugged, 20 min)

Before class, make one set of 18 cards per group:

| Big O card | Farm picture card (draw it simply) | Code card |
|---|---|---|
| O(1) | One hand taking the top sack off a pile | `first = sacks[0]` |
| O(log n) | A line of sacks, the middle one circled, half crossed out | `while low <= high:` / `    middle = (low + high) // 2` / `    ...throw away half...` |
| O(n) | Goats going through a gate one by one | `for goat in herd:` / `    count = count + 1` |
| O(n log n) | Two sorted queues merging into one | `ordered = sorted(weights)` |
| O(n²) | People in a circle, lines joining every person to every person | `for a in members:` / `    for b in members:` / `        if a == b: ...` |
| O(2ⁿ) | A tree that splits in two again and again ("take goat? yes/no") | `def fib(n):` / `    return fib(n - 1) + fib(n - 2)` |

Steps:

1. Groups of 3. Mix the 18 cards and lay them face up.
2. Make 6 rows: each row has one Big O card, its farm picture and its code.
3. When a group finishes, they put their 6 rows in order **from the slowest-growing to the fastest-growing**: O(1), O(log n), O(n), O(n log n), O(n²), O(2ⁿ).
4. The trainer checks each group. Ask one person in each group: "Why is this code O(n²)?" ("Loop inside a loop over the same list.")

## Hands-on activity B (optional, laptops, 10 min)

Open Thonny's **Shell** (the bottom part) and type these lines. They show how fast each column grows:

```python
import math
for n in [10, 1000, 1000000]:
    print(n, round(math.log2(n)), n, round(n * math.log2(n)), n * n)
```

Output:

```
10 3 10 33 100
1000 10 1000 9966 1000000
1000000 20 1000000 19931569 1000000000000
```

Then try `2 ** 30` (gives `1073741824`) and `len(str(2 ** 1000))` (gives `302`: the number of digits in 2¹⁰⁰⁰).

## Unplugged fallback

Activity A and the growth race need no power. Use a phone calculator for the 11½ days.

## Check for understanding

| # | Question | Answer |
|---|---|---|
| 1 | "Which Big O is 'check every sack once'?" | O(n) |
| 2 | "Which Big O is 'compare every member with every other member'?" | O(n²) |
| 3 | "Binary search on 1,000,000 sorted sacks takes about how many looks?" | About 20 (O(log n)). |
| 4 | "You add **one** more goat to the 'try every combination' problem. What happens to the work?" | It doubles (O(2ⁿ)). |
| 5 | "Data grows from 1,000 to 2,000. An O(n²) program took 1 second. About how long now?" | About 4 seconds (2 × 2 = 4). |
| 6 | "Put in order, slowest-growing first: O(n²), O(1), O(n), O(log n)" | O(1), O(log n), O(n), O(n²) |
| 7 | "Is Big O the number of seconds?" | No, it is how the work **grows** when the data grows. |

## Practice / homework

On the Big O Cheat Sheet, cover the farm pictures with paper. For each Big O, say a farm picture **of your own**. Examples learners have given: O(1) "ringing the bell for the meeting", O(n) "greeting every member as they enter", O(n²) "every family visits every other family at the festival".

## Trainer tips

- Introduce the symbol **after** the picture every time. Picture first, nickname second.
- Say the Topic 0 runner with each symbol until it sticks: O(log n) tortoise, O(n) walking, O(n²) running, O(2ⁿ) rocket. O(1) stands still; O(n log n) walks a little faster than walking.
- Learners often confuse O(log n) and O(n log n). Say: "log n alone is the **halving** game, very fast. n log n is **good sorting**: n times a small number."
- We ignore small details on purpose: n² and "about half of n²" are both called O(n²). "We care about the shape, like knowing it's a mountain, not its exact height."
- Keep the growth race table on the wall. Point to it in every later session.
