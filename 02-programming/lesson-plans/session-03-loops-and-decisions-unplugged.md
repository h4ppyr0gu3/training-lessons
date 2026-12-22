# Session 3: Loops, Decisions and Variables (Unplugged)

**Time:** 75-90 minutes · **Computer needed:** No · **Outcomes:** PR2 · **Handout:** [Programming Words and the Robot Game](../handouts/programming-words-and-robot-game.md)

## Objectives

By the end, learners can:
- Explain a **loop**: "do the same steps again and again, a number of times or until something happens".
- Explain a **decision**: "IF something is true, THEN do this, ELSE do that".
- Explain a **variable**: "a labelled tin that holds one thing. The thing inside can change."
- Act out a short program that uses all three.

## Materials

- Floor grid and command cards from session 1, plus new cards: **REPEAT __ TIMES** (with a blank to write a number), **IF**, **ELSE**, **END**.
- 3-5 small tins, cups or envelopes. Labels on each: `goats`, `price`, `name`, `score`.
- Small pieces of paper to put in the tins, and a pencil.
- Bottle tops or beans (counters).
- Tea algorithm from session 2 on the wall.

## Timed plan

| Time | Activity |
|---|---|
| 0-10 min | Warm-up: homework, repeated steps in daily life |
| 10-25 min | Loops: robot game with REPEAT cards; "pump the borehole" |
| 25-45 min | Decisions: "Borehole queue" game |
| 45-65 min | Variables: labelled tins game |
| 65-80 min | Put it together: counting goats into the kraal |
| 80-90 min | Check for understanding and homework |

## Trainer script

**Loops:**

> "Who brought a job with repeated steps? Pumping water: push, pull, push, pull... until the bucket is full. Hoeing a row: dig, step, dig, step... until the end of the row.
>
> In a program we don't write 'push, pull' fifty times. We write: **REPEAT 50 times: push, pull.** Or: **REPEAT UNTIL the bucket is full: push, pull.** This is called a **loop**, because the program goes round and round like a goat tied to a post."

Show on the floor: instead of FORWARD, FORWARD, FORWARD, FORWARD, lay **REPEAT 4 TIMES → FORWARD → END**.

> "Same result, fewer cards. Programmers love loops because they are lazy in a clever way."

**Decisions:**

> "Every day you make choices. IF it is raining, THEN I don't water the garden, ELSE I water it. At the borehole: IF the person has a water token, THEN they fill the jerrycan, ELSE they buy a token first. A computer makes choices the same way. It checks something that is **true** or **false**, then picks one road. This is called a **decision**, or an **if-else**."

**Variables:**

Hold up a tin labelled `goats`.

> "This is a tin. On the outside is a label: `goats`. Inside I put a paper with the number 12. Now when I say 'how many goats?', you look in the tin: 12.
>
> Tomorrow a goat gives birth. I take out 12, I put in 13. The **label stays the same**, the **thing inside changes**. In a program, this tin is called a **variable**. It is a name for a place that keeps one thing. It can **vary**, it can change. That's why it is called a variable."

> "Important: the tin holds **one** thing. When I put in 13, the 12 is gone."

## Hands-on activity (step by step)

**A. Loops on the floor (10 min)**

1. Robot at a corner. Goal 4 squares straight ahead, then 3 squares right.
2. Groups lay cards using REPEAT: `REPEAT 4 TIMES: FORWARD END`, `TURN RIGHT`, `REPEAT 3 TIMES: FORWARD END`, `PICK UP`.
3. Count the cards: with loops vs without. (8 vs 9: REPEAT, FORWARD, END, TURN RIGHT, REPEAT, FORWARD, END, PICK UP.) Then ask: "What if the robot had to go 20 squares forward first, not 4?" (Still 8 cards with loops, but 25 without. Loops save more as the job grows.)

**B. "Borehole queue" decision game (15 min)**

1. One learner is the borehole attendant. Write the rule on the board:
   ```
   IF the person shows a blue water token
       THEN say "Welcome, fill your jerrycan"
   ELSE
       say "Please buy a token at the committee table first"
   ```
2. Other learners walk up one by one with a jerrycan (or a cup). Some hold a blue paper, some a red paper, some nothing.
3. The attendant must follow the rule exactly. The group checks.
4. Make it harder: add a second rule. "IF it is after 6 pm, THEN the borehole is closed, even with a blue token." Ask: which check comes first? (The time, otherwise a blue token would open the borehole at night.)

**C. Labelled tins game (20 min)**

1. Put 4 tins on the table: `goats`, `price`, `name`, `score`.
2. Read these "program lines" one by one. A volunteer changes the papers in the tins. Everyone says what is in each tin after each line.

   ```
   goats = 12
   price = 50
   name = "Amina"
   score = 0
   goats = goats + 1
   score = score + 10
   score = score + 10
   name = "Peter"
   ```

   Final contents: `goats` = 13, `price` = 50, `name` = "Peter", `score` = 20.

3. Explain `goats = goats + 1`: "Look in the tin, see 12, add 1, put 13 back in the same tin." Write it as an arrow: `goats ← 12 + 1`.
4. Explain `=` here means **put into the tin**, not "is equal to" like in school maths.

**D. Put it together: counting goats into the kraal (15 min)**

Act it out. One learner is the "counter", others are goats with a paper: some say "goat", one says "dog".

```
count = 0
REPEAT for each animal at the kraal entrance:
    IF the animal is a goat
        THEN let it in, and count = count + 1
    ELSE
        send it away
END
SAY "Goats in the kraal:" count
```

The counter uses a tin labelled `count` and adds a bean each time. At the end they say the number.

## Unplugged fallback

This whole session is unplugged. If you have no tins, use folded paper with the label written on the outside, or draw boxes on the chalkboard and rub out/rewrite the value.

## Check for understanding

| Question | Answer |
|---|---|
| 1. You must say "FORWARD" 10 times. What is a shorter way? | REPEAT 10 TIMES: FORWARD. A loop. |
| 2. Finish the decision: "IF the phone battery is low THEN ... ELSE ..." | Example: THEN charge it, ELSE keep using it. |
| 3. Tin `money` has 100. The program says `money = money - 30`. What is in the tin now? | 70 |
| 4. Tin `name` has "John". The program says `name = "Mary"`. Where is "John"? | Gone. A variable holds one thing at a time. |
| 5. In "counting goats", which part is the loop, which is the decision, which is the variable? | Loop: repeat for each animal. Decision: if it is a goat. Variable: `count`. |

## Homework / practice

- Find one loop, one decision and one variable in your daily life. Example: loop = sweeping the yard stroke by stroke; decision = if the market price is good, sell; variable = money in my pocket.
- Write the rules for one choice at home or at the market as IF / ELSE, like the game. Example: IF the tomatoes are soft, THEN sell them cheap today, ELSE keep them for tomorrow.

## Trainer tips

- The tins are the most powerful picture in this topic. Use them again in sessions 5, 7, 8 and 9 (in session 9 the tins become four boxes, one per data type).
- Do not explain `=` as "equals". Always say "**put into**" or "**becomes**". This prevents a lot of confusion later.
- Learners often forget the ELSE. Ask: "And if not? What then?"
- If the group is tired, do part D in the next session as a warm-up.
- Some learners may be shy to "act as a goat". Let them be the counter or the checker.
