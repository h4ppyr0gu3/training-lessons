# Session 2: Algorithms are Recipes

**Time:** 60-75 minutes · **Computer needed:** No · **Outcomes:** PR1 · **Handout:** [Programming Words and the Robot Game](../handouts/programming-words-and-robot-game.md)

## Objectives

By the end, learners can:
- Say what an algorithm is: "a recipe: steps in the right order to finish a job".
- Write 6-10 clear steps for a daily job.
- Test someone else's steps and find missing or wrong steps.

## Materials

- Paper strips (about 10 per group) and pencils.
- Flip chart.
- Optional, for the demo: a cup, a tea bag or tea leaves, a flask of hot water, sugar, a spoon. (Or use a pretend version.)
- Homework from session 1 (route to the water point).

## Timed plan

| Time | Activity |
|---|---|
| 0-10 min | Warm-up: share homework, the route to the water point |
| 10-25 min | Demo: "Make tea" with a very literal trainer |
| 25-45 min | Groups write an algorithm for a daily job on paper strips |
| 45-60 min | Swap and test: another group follows the steps exactly |
| 60-70 min | Check for understanding |
| 70-75 min | Homework |

## Trainer script

**Warm-up:**

> "Last time you were programmers of a robot. Who wrote the steps to the water point? Read one out. Did you remember to say 'open the gate'? A stranger would walk into the gate!"

**Introduce algorithm:**

> "When your mother teaches you to cook ugali (or the local staple), she gives steps: boil water, add flour slowly, stir, keep stirring, cover. If you change the order, the food is spoiled. A list of steps in the right order to finish a job is called an **algorithm**. It is a big word for a simple thing: a **recipe**. A program is an algorithm written so a computer can follow it."

**Demo: make tea (be the literal robot):**

Ask learners to tell you how to make tea. Do exactly what they say, wrongly if possible:
- "Put tea in the cup." Put the whole box of tea on top of the cup.
- "Add water." Ask: "Hot or cold? How much?" or pour pretend water on the table because they did not say "into the cup".
- "Add sugar." Put the sugar bag in the cup.

> "You see? You know how to make tea, so you skip steps in your head. A computer cannot skip. We must write every step, in order, with exact amounts."

Then build the correct algorithm together on the flip chart:

```
1. Take a clean cup.
2. Put 1 tea bag in the cup.
3. Pour hot water into the cup until it is nearly full.
4. Wait 3 minutes.
5. Take out the tea bag.
6. Add 2 spoons of sugar into the cup.
7. Stir 5 times.
8. Give the cup to the visitor.
```

> "Look at step 6. If the visitor does not take sugar, the recipe changes. Next time we will learn how a program makes that choice: IF the visitor wants sugar, THEN add sugar."

## Hands-on activity (step by step)

1. Groups of 3-4. Each group picks one job (or the trainer assigns):
   - Milk a goat.
   - Send money with mobile money.
   - Plant one maize seed.
   - Feed the chickens in the morning.
   - Charge a phone.
2. Each group writes **one step per paper strip**, 6-10 strips. Non-readers can draw each step.
3. Shuffle the strips. Give them to another group.
4. The other group must put the strips in the right order. (This shows sequence matters.)
5. Then the other group "acts out" the steps **exactly**. They must point out:
   - a **missing** step,
   - a step that is **not clear** ("put some" — how much?),
   - a step in the **wrong place**.
6. The first group fixes their algorithm (debugging). Add or rewrite strips.

## Unplugged fallback

The whole session is unplugged. If paper is short, do the activity out loud: one person says a step, the next person says the next step, round the circle. The trainer writes them on the board.

## Check for understanding

| Question | Answer |
|---|---|
| 1. What is an algorithm? | Steps in the right order to finish a job, like a recipe. |
| 2. What is the difference between an algorithm and a program? | A program is an algorithm written in a language the computer understands. |
| 3. "Put some water in the pot." What is wrong with this step for a computer? | "Some" is not exact. Say how much, for example "2 cups". |
| 4. Put these in order: (a) press Send, (b) type amount, (c) open the mobile money menu, (d) enter PIN, (e) type phone number. | c, e, b, d, a (some menus differ; accept a sensible order with the learners' own menu). |
| 5. Why did the other group find mistakes in your steps? | Because we know the job and skip steps in our head. The follower only does what is written. |

## Homework / practice

- Write the algorithm for one job you do every day. At least 8 steps. Ask a family member to follow it **exactly** and see if anything is missing.
- Find one place where a step is repeated many times (for example: pump water, pump, pump, pump...). Bring it next time. This is the start of loops.

## Trainer tips

- Do **not** share any mobile money PINs in the activity. Say "enter PIN" only.
- Be dramatic in the tea demo. Learners remember the trainer putting a whole box on the cup.
- Praise groups for finding bugs in others' work: "You are good debuggers."
- If a learner says "everyone knows that step", answer: "Yes, people know. The computer does not."
- Keep the flip chart tea algorithm on the wall. You will use it again in session 3 (loops and decisions).
