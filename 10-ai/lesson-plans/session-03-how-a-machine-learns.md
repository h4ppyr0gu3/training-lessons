# Session 3: How a Machine Learns: Guess, Check, Turn the Dial

**Time:** 90 minutes · **Group size:** 3–4 · **Computer:** Not needed (one laptop with Thonny for the optional Python part) · **Outcomes:** AI3

## Objectives

By the end, learners can:

1. Describe **training as a loop**: **guess → measure how wrong → turn the dials a little → repeat**.
2. Play the loop by hand: find a price per kg by guessing and correcting, and fit a string line to points on a chart.
3. Say what a **weight** is in simple words: "a dial the computer turns while it learns". A small model has a few dials; a chatbot has billions.
4. Explain why the dial is turned **a little**, not a lot (turn too far and you miss the other way).
5. (Optional) Watch a tiny Python program learn a price from examples, and see the miss get smaller each round.

## Materials

- Flip chart with a big **chart** drawn on it: across the bottom **kg of beans sold** (0 to 6), up the side **money paid** (0 to 300, a line every 50). Graph paper is even better, one per group.
- 5 points marked on the chart with bottle tops or stickers (the examples from the buyers' book):

  | kg sold | Money paid |
  |---|---|
  | 1 | 52 |
  | 2 | 98 |
  | 3 | 151 |
  | 4 | 199 |
  | 5 | 250 |

- A **long string** (about 1 m) per group, and a pin or a finger to hold one end at the corner of the chart (0 kg, 0 money).
- A ruler, or count the squares, to measure the gaps.
- A **cardboard dial** (a circle with an arrow and the numbers 0–100 round the edge, fixed with a pin) to show "turning the dial". Optional but learners love it.
- Phone calculators.
- Optional: one laptop with **Thonny** and the file `learn_price.py` (code below) on a USB stick.
- Handout: `how-ai-works-fundamentals.md` (section 3).

## Timed plan

| Time | Activity |
|---|---|
| 0–10 min | Story: the new trader who learns the price |
| 10–35 min | **Hands-on 1:** "Guess my price" game (one dial) |
| 35–60 min | **Hands-on 2:** string on the chart: fit the line, see the gaps shrink |
| 60–75 min | Dials, weights and steps; the optional Python demo |
| 75–85 min | Check for understanding |
| 85–90 min | Homework |

## Trainer script

**Opening story (say):**
> "A young woman starts selling beans at the market. Nobody tells her the price per kg. But she has her neighbour's book: how many kg each buyer took, and how much they paid.
> She makes a **guess**: 'Maybe 10 per kg.' She checks the book: 'A buyer took 2 kg and paid 98. My guess says 20. I am **far too low**.' So she **turns her guess up**. 'Maybe 30.' Still too low. Up again, but a bit less. 45. Close. 50. Now her guesses match the book.
> That is exactly how a computer learns. **Guess. Measure how wrong. Turn the dial a little. Do it again.** Again and again, until the guesses are good."

Write the loop on the flip chart as a circle with four arrows, and leave it on the wall:

> **1. Guess → 2. Measure how wrong → 3. Turn the dial a little → 4. Repeat**

**What is a dial? (say, turning the cardboard dial):**
> "In our story there is one number to find: the price per kg. Think of it as a **dial**, like the volume knob on a radio. Turn it up, turn it down. Computer people call these dials **weights**.
> A Teachable Machine model has thousands of dials. A big chatbot has **billions**. Nobody turns them by hand. The computer turns them, a little bit at a time, using this same loop."

## Hands-on 1: "Guess my price" (25 min)

The examples (the buyers' book) are on the board: 1 kg → 52, 2 kg → 98, 3 kg → 151, 4 kg → 199, 5 kg → 250. The dial is the price per kg.

1. Each group writes a round table on paper:

   | Round | Dial (price per kg) | Guess for 1 kg | Guess for 2 kg | Guess for 4 kg | Too high or too low? | How far off for 4 kg? |
   |---|---|---|---|---|---|---|
   | 1 | 10 | 10 | 20 | 40 | too low | 159 |
   | 2 | | | | | | |
   | 3 | | | | | | |

2. **Round 1:** the dial starts at **10** for everyone. Guess = dial × kg. Compare with the book (52, 98, 199). All too low, far off.
3. **Turn the dial:** groups choose a new dial number. Rule: **too low → turn up; too high → turn down. Far off → a bigger turn. Close → a small turn.**
4. Play rounds until the guesses are within about 5 of the book. Most groups reach about **50** in 4–6 rounds.
5. Share: "How many rounds did you need? Did anyone turn **too far** and go too high?" (Some groups jump from 30 to 70. Then they must turn back down. Good! That is a real lesson.)
6. **Use what you learned:** "A new buyer wants 6 kg. What will she pay?" (About 300.) The book never had 6 kg; the learned dial lets us **guess something new**.

**Say:**
> "You never saw a rule. You only had examples. You guessed, checked, and turned the dial, again and again. Now you can guess the price for 6 kg, which is not in the book. That is **training**. The number you ended with, about 50, is your **model**."

## Hands-on 2: the string on the chart (25 min)

This is the same game, but you can **see** it.

1. Each group has the chart with 5 points. Hold one end of the string at the corner (0 kg, 0 money: no beans, no money).
2. Pull the string across the chart in a **flat** line, close to the bottom. This is **guess 1**. The steepness of the string is the dial.
3. **Measure how wrong:** for each point, measure the gap straight up or down from the point to the string (count squares, or use the ruler). Write each gap. Add them up: the **total gap**.
4. **Turn the dial a little:** lift the string a little (make it steeper). Measure all the gaps again. Is the total gap smaller?
5. **Repeat** 4–6 times. Write the total gap each round:

   | Round | Total gap |
   |---|---|
   | 1 | |
   | 2 | |
   | 3 | |
   | 4 | |
   | 5 | |

6. Stop when lifting **or** lowering the string makes the total gap bigger. That is the best line.

**Say:**
> "Look at your table. The total gap goes down, down, down, then stays small. The computer does exactly this. It draws the gaps, adds them up, and turns its dials to make the total smaller. On a computer screen people often show these gaps in **red**."

**Ask:**
> "Can the string touch every point exactly?" (No. Real data is a bit messy: one buyer got a discount, one paid a little extra. The line gets **close**, not perfect. Models are the same: good, not perfect.)

## Dials, weights and steps (15 min)

**Turning too far (say):**
> "Why do we turn the dial only **a little**? Imagine tuning a radio. You turn a tiny bit, and listen. If you turn very fast, you go past the station, then past it again the other way. The computer has the same problem. Small turns, many times."

**More dials (say):**
> "Our game had one dial: price per kg. To tell a sick leaf from a healthy one, the computer needs thousands of dials: one for how much yellow, one for brown spots, one for holes, and many we cannot even name. A chatbot has billions. But the loop is the same: guess, measure how wrong, turn every dial a little, repeat. That is all **training** is."

**Optional Python demo (10 min, on one laptop).** Open `learn_price.py` in Thonny. Read the comments aloud before running. Learners know lists, loops and `round()` from Programming.

```python
# kg of beans sold, and the money the buyer paid
kg = [1, 2, 3, 4, 5]
money = [52, 98, 151, 199, 250]

w = 10       # the dial: our first guess of the price per kg
step = 0.2   # how far we turn the dial each round

for round_number in range(1, 9):
    # 1. Guess, and 2. measure how wrong we are
    total_miss = 0
    for i in range(len(kg)):
        guess = w * kg[i]
        miss = guess - money[i]          # minus = too low, plus = too high
        total_miss = total_miss + miss
    average_miss = total_miss / len(kg)
    print("Round", round_number, "dial:", round(w, 2), "average miss:", round(average_miss, 1))
    # 3. Turn the dial a little, the opposite way to the miss
    w = w - step * average_miss

print("Learned price per kg:", round(w, 2))
print("Guess for 6 kg:", round(w * 6))
```

Output:
```
Round 1 dial: 10 average miss: -120.0
Round 2 dial: 34.0 average miss: -48.0
Round 3 dial: 43.6 average miss: -19.2
Round 4 dial: 47.44 average miss: -7.7
Round 5 dial: 48.98 average miss: -3.1
Round 6 dial: 49.59 average miss: -1.2
Round 7 dial: 49.84 average miss: -0.5
Round 8 dial: 49.93 average miss: -0.2
Learned price per kg: 49.97
Guess for 6 kg: 300
```

Point out:
- `w` is the dial (the **weight**). Nobody typed 50. The program **found** it from the examples.
- The average miss gets smaller every round: -120, -48, -19.2, ... nearly 0.
- A minus miss means "guessed too low", so the dial goes **up**.
- `step` is how big each turn of the dial is. In Teachable Machine (Session 5) you will see the same idea under **Advanced** as **Learning Rate**, and the number of rounds as **Epochs**.

**Now turn too far.** Change `step = 0.2` to `step = 0.7` and run again:
```
Round 1 dial: 10 average miss: -120.0
Round 2 dial: 94.0 average miss: 132.0
Round 3 dial: 1.6 average miss: -145.2
Round 4 dial: 103.24 average miss: 159.7
Round 5 dial: -8.56 average miss: -175.7
Round 6 dial: 114.42 average miss: 193.3
Round 7 dial: -20.86 average miss: -212.6
Round 8 dial: 127.95 average miss: 233.8
Learned price per kg: -35.74
Guess for 6 kg: -214
```
Ask: "What happened?" (Each turn was too big. It jumped past 50, then back past it even further, and the misses got **bigger**. It never learned. Small turns matter.)

## Unplugged fallback

Hands-on 1 and 2 are fully unplugged. Skip the Python demo, or "be Python" on the board: write the dial, the guesses and the misses for 3 rounds, with a phone calculator. Show the "turn too far" lesson with the radio story or by over-lifting the string.

## Check for understanding (with answers)

| Question | Answer |
|---|---|
| What are the 4 steps of training? | Guess, measure how wrong, turn the dials a little, repeat |
| What is a "weight"? | A dial (a number) inside the model that the computer turns while it learns |
| Your guess is far too low. What do you do with the dial? | Turn it up, and by a bigger amount because you are far off |
| Why turn the dial only a little each time? | Big turns jump past the right answer, and the misses can get bigger and bigger |
| The string line does not touch every point. Is the model useless? | No. Real examples are a bit messy. Close is good; perfect is not possible |
| After training, the market trader guesses the price for 6 kg. 6 kg was never in the book. How? | She learned the dial (about 50 per kg) from examples, and uses it for something new: 6 × 50 = 300 |
| How is this different from session 1? | In session 1 a person wrote the rule. Here the rule (the price) was **found** from examples by guessing and correcting |

## Practice / homework

- Think of something **you** learned by guess and correct: riding a bicycle, carrying water on your head, the right amount of salt. Tell the group next time: what was your "dial"?
- **Collect 10 leaves** from one crop: 5 healthy, 5 sick (spots, holes, yellow). Bring them to session 5 in a bag. Wash your hands after touching sick plants.

## Trainer tips

- Do not use the words "gradient", "loss function" or "algorithm for training" with learners. "Measure how wrong" and "turn the dial" are enough. If a learner asks, "loss" is a fine extra word for "how wrong".
- Use prices that look realistic locally, but say clearly: "These numbers are made up for the game."
- The string game works best on the floor with a big chart drawn in chalk, and learners standing on the points.
- Before class, run `learn_price.py` on the laptop you will use. The output should match the table above exactly.
- Fast groups: give a second dial. "Each buyer also pays a 10 market fee." Now two dials (price per kg and fee). Harder to turn both at once: that is why computers need many rounds.
- Leave the loop circle on the wall. Point to it in sessions 4–8 every time a model is trained.
