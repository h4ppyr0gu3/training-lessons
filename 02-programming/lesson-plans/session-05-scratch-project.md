# Session 5: Scratch Projects, "Catch the Mangoes" and the Market Calculator

**Time:** 90 minutes (or two sessions of 60 minutes) · **Computer needed:** Yes · **Internet:** Not needed with the Scratch desktop app · **Outcomes:** PR2, PR10

## Objectives

By the end, learners can:
- Build **Catch the Mangoes**: a basket that moves with the arrow keys, and a mango that falls from a random place at the top. Each catch adds 1 to the score.
- Point to the five programming ideas in their game and name them: **event**, **loop** (`forever`, `repeat until`), **decision** (`if touching`), **variable** (`score`) and **random**.
- Change the game on their own: faster mangoes, a rotten mango that takes a point away, a win at 10 points (PR10).
- Build the **market calculator** in Scratch: ask the kg, ask the price per kg, say the total (input, variables, a calculation, output).
- Save both projects so we can use them again in session 7, when the same calculator is written in Python.

## Materials

- Laptops with Scratch (see session 4 for install notes) and the `Scratch-Projects` folder.
- Labelled tins from session 3 (one labelled `score`, two labelled `kg` and `price`).
- The "block card" for Catch the Mangoes: the finished code of both sprites, drawn on the flip chart (copy it from Part A below).
- The block-to-idea table (below), drawn on the flip chart or printed.
- Paper blocks and a basket or bucket plus a ball or a real mango for the unplugged fallback.
- "Now change it" challenge cards: one card per challenge (below), written large.

## Timed plan

| Time | Activity |
|---|---|
| 0-10 min | Warm-up: show homework drawings; open last session's project |
| 10-15 min | Explain the game: a basket, falling mangoes, a score |
| 15-30 min | Part A1: the Basket moves with the arrow keys |
| 30-50 min | Part A2: the Mango falls, is caught, and the score goes up |
| 50-55 min | Name the ideas: the block-to-idea table |
| 55-70 min | Part B: "now change it" challenges |
| 70-82 min | Part C: the market calculator in Scratch |
| 82-90 min | Save both projects, check for understanding, homework |

**Two sessions of 60 minutes:** session A = warm-up, Parts A1 and A2, the table, save. Session B = Part B challenges, Part C market calculator, check for understanding, homework.

Fast finishers: the optional **Goat Goes Home** game at the end of this plan.

## Trainer script

**The game:**

> "Today we make a real game. A mango falls from the tree. You move a basket with the arrow keys and try to catch it. Every mango you catch gives one point. Then a new mango falls from a different place, so you never know where it comes from.
>
> Every idea from the floor and the tins comes back today: an **event** (when a key is pressed), a **loop** (the mango falls again and again), a **decision** (IF the mango touches the basket), a **variable** (`score`, the tin that counts mangoes) and something new: **random**, the computer picks a place, like closing your eyes and pointing."

**Events:**

> "Until now our programs started with the green flag. But a program can also wait for something to happen, like a shopkeeper waiting for a customer to come in. 'When the right arrow key is pressed' is an **event**. When the event happens, the blocks under it run."

**Loops: `forever` and `repeat until`:**

> "**forever** is a loop that never stops, like a mango tree that drops fruit every season. The red STOP sign stops it.
>
> **repeat until** is a loop that stops when something becomes true. The mango falls a little, and a little, and a little... **until** it touches the ground or the basket. Like pouring water **until** the bucket is full."

**Variable:**

> (Hold up the tin labelled `score`.) "We make a tin called `score`. When the green flag is clicked, we put 0 inside. Every time a mango lands in the basket, we **change score by 1**. Scratch shows the tin on the stage, so we can see the number."

**Random:**

> "If the mango always fell in the same place, the game would be boring. **pick random -200 to 200** means: the computer picks any number from -200 to 200, like shaking a tin of numbered bottle tops and taking one out. We use it for the left-right place of the mango."

## Hands-on activity (step by step)

Roles in each group: **Driver** (mouse), **Navigator** (reads the steps), **Checker** (compares with the block card). Swap at the start of each Part.

Block names below are exactly as they appear in **Scratch 3**. Round holes `( )` take numbers or words; pointed holes `< >` take yes/no blocks (the green and light-blue diamond-shaped blocks).

### Setup

1. Open Scratch. **File > New**.
2. Delete the cat: right-click the cat in the sprite list (bottom right) > **delete**.
3. **Basket sprite:** hover over **Choose a Sprite** (the cat-face button) > **Paint** (the paint brush). Draw a wide brown basket, about as wide as your thumb on the screen. In the **Sprite** name box above the sprite list, type `Basket`.
4. **Mango sprite:** **Choose a Sprite > Paint** again. Draw a **small** yellow-orange oval. Keep it small, about the size of a fingernail. Name it `Mango`. (You can also pick a fruit from the library, for example **Orange**, and rename it `Mango`.)
5. **Make the score tin:** click **Variables** (orange) > **Make a Variable**. Name: `score`. Choose **For all sprites**. Click **OK**. A box `score` appears on the stage.
6. Optional: **Choose a Backdrop** (bottom right) > pick an outdoor scene.

### Part A1: the Basket moves (click the Basket sprite first)

```
when green flag clicked
go to x: (0) y: (-140)

when [right arrow] key pressed
change x by (20)

when [left arrow] key pressed
change x by (-20)
```

How:
1. **Events > when green flag clicked**. Under it, **Motion > go to x: ( ) y: ( )**. Type `0` and `-140`.
2. **Events > when (space) key pressed**. Click the small arrow next to `space` and choose `right arrow`. Under it, **Motion > change x by (10)**; type `20`.
3. Right-click the `when right arrow key pressed` block > **duplicate**. Drop the copy. Change it to `left arrow` and `-20`.
4. Test: click the green flag, click once on the stage, then press the arrow keys. The basket slides along the bottom.

> Explain: "x is left-right, like walking along the road. y is up-down, like climbing a tree. The middle of the stage is x 0, y 0. A minus number goes left, or down. -140 is near the bottom."

### Part A2: the Mango falls (click the Mango sprite first)

```
when green flag clicked
set [score] to (0)
forever
    go to x: (pick random (-200) to (200)) y: (140)
    repeat until <<touching (edge)?> or <touching (Basket)?>>
        change y by (-5)
    end
    if <touching (Basket)?> then
        change [score] by (1)
        start sound (pop)
    end
end
```

How (build it from the top, one block at a time, and test often):
1. **Events > when green flag clicked**.
2. **Variables > set (my variable) to (0)**. Click the small arrow and choose `score`. Leave `0`.
3. **Control > forever**. Snap it under `set score to 0`.
4. Inside `forever`: **Motion > go to x: ( ) y: ( )**. Type `140` in the y hole.
5. **Operators > pick random (1) to (10)**. Drop it into the **x** hole. Change it to `-200` and `200`.
6. Under `go to`, still inside `forever`: **Control > repeat until < >**.
7. **Operators > < > or < >**. Drop it into the pointed hole of `repeat until`.
8. **Sensing > touching (mouse-pointer)?**. Drop it in the **left** hole of `or`; change `mouse-pointer` to `edge`. Drag in a second **touching (mouse-pointer)?** on the **right**; change it to `Basket`.
9. Inside `repeat until`: **Motion > change y by (10)**; type `-5`.
10. Under `repeat until` (outside it, but still inside `forever`): **Control > if < > then**.
11. **Sensing > touching (mouse-pointer)?** into the `if` hole; change it to `Basket`.
12. Inside the `if`: **Variables > change (my variable) by (1)**, choose `score`. Then **Sound > start sound (pop)**. (Painted sprites come with the sound `pop`. Pick any sound you like in the **Sounds** tab.)
13. Test: green flag. The mango falls from a new place each time. Catch it with the basket. The score goes up and you hear a pop.

What the mango does, in words: "Go to a random place at the top. Fall 5 steps at a time **until** you touch the ground or the basket. **If** it was the basket, add 1 to the score and pop. Then go back to the top. Do this **forever**."

### The ideas in your game (block-to-idea table)

Draw this on the flip chart. Point to each block on a laptop screen as you read it. The last column is a preview: we will meet each one again in Python (sessions 7 to 10). Learners do **not** need to remember the Python column today.

| Scratch 3 block | Programming idea | Later in Python |
|---|---|---|
| `when green flag clicked` | **Event**: start the program | Press **F5** in Thonny, or type `python market.py` in the terminal |
| `when [right arrow] key pressed` | **Event**: wait for the user to do something | `input()` waits for the user to type and press Enter |
| `forever` | **Loop** that never stops | `while True:` |
| `repeat until < >` | **Loop** that stops when something is true | `while not (...):` |
| `<touching (Basket)?>` | A **yes/no question** (a condition) | A comparison that gives `True` or `False`, like `y <= -140` |
| `< > or < >` | Two conditions; either one is enough | `or` |
| `if < > then` | **Decision** | `if ...:` |
| `set [score] to (0)` | **Variable**: put a value in the tin | `score = 0` |
| `change [score] by (1)` | **Variable**: change what is in the tin | `score = score + 1` |
| `change y by (-5)` | A variable for the mango's height, made smaller | `y = y - 5` |
| `pick random (-200) to (200)` | **Random**: the computer picks a number | `random.randint(-200, 200)` (after `import random`) |
| `stop [all]` (in the challenges) | End the program | `break` (leave the loop) |

### Part B: "now change it" challenges

Each group picks at least **one** card. Strong groups try them all. Give the hint only if the group is stuck for 5 minutes. Save before each new challenge.

**Challenge 1: faster mangoes.**
Make the mangoes fall faster.
*Hint:* look inside `repeat until`. A bigger minus number means bigger steps down. Try `change y by (-10)`.
*Extra:* make a tin `speed`, `set [speed] to (5)` on the green flag, use `change y by ((0) - (speed))`, and `change [speed] by (1)` after each catch. The game gets harder as you play.

**Challenge 2: a rotten mango.**
Add a rotten mango that takes **one point away** if you catch it.
*Hint:* right-click the Mango sprite in the sprite list > **duplicate**. Rename the copy `Rotten`. In its **Costumes** tab, paint it brown. In its code, change `change [score] by (1)` to `change [score] by (-1)`, and **remove** `set [score] to (0)` (only one sprite should reset the score).

**Challenge 3: win at 10 points.**
When the score reaches 10, say "You win!" and stop the game.
*Hint:* on the Mango, inside the `if <touching (Basket)?> then`, under `start sound (pop)`, add:
```
if <(score) = (10)> then
    say [You win!] for (2) seconds
    stop [all]
end
```
`( ) = (50)` is in **Operators**. The round `score` block is in **Variables**. `stop [all]` is in **Control**.

**Challenge 4: lives.**
Start with 3 lives. Each mango that hits the ground takes a life. At 0 lives: "Game over".
*Hint:* make a variable `lives`. Under `set [score] to (0)` add `set [lives] to (3)`. Change the `if <touching (Basket)?> then` block to **if < > then ... else** (in **Control**). In the **else** part:
```
change [lives] by (-1)
if <(lives) = (0)> then
    say [Game over] for (2) seconds
    stop [all]
end
```
Ask the group: "Why does the **else** part mean 'the mango hit the ground'?" (The loop only stops when the mango touches the edge or the basket. If it is not the basket, it must be the edge.)

**Save:** **File > Save to your computer** > `Scratch-Projects` folder > `group-name-mangoes`.

### Part C: the market calculator in Scratch

> "Games are fun. Now a useful program. At the market a customer wants 2.5 kg of tomatoes at 120 per kg. How much does she pay? We make Scratch ask the questions and say the total. Remember these blocks: next week we write **the same program** in Python."

1. **File > New**. Keep the cat (or pick any sprite).
2. **Variables > Make a Variable**: `kg`. Again: `price`. Both **For all sprites**.
3. Build this on the cat:

```
when green flag clicked
ask [How many kg?] and wait
set [kg] to (answer)
ask [Price per kg?] and wait
set [price] to (answer)
say (join [Total: ] ((kg) * (price)))
```

How:
1. **Events > when green flag clicked**.
2. **Sensing > ask (What's your name?) and wait**. Change the words to `How many kg?`.
3. **Variables > set (my variable) to (0)**, choose `kg`. Drag **Sensing > (answer)** into the hole where `0` was.
4. Do the same again: `ask [Price per kg?] and wait`, then `set [price] to (answer)`.
5. **Looks > say (Hello!)**. Drag **Operators > join (apple) (banana)** into its hole. Change `apple` to `Total: ` (with a space after the colon). Drag **Operators > ( ) * ( )** into the second hole of `join`. Drag the round **kg** block (Variables) into the left hole of `*` and **price** into the right hole.
6. Test: green flag. Type `2.5`, press Enter. Type `120`, press Enter. The cat says **Total: 300**.
7. Check with a phone calculator: 2.5 × 120 = 300.

> Explain: "`answer` is a special tin: Scratch puts whatever the person typed inside it. We copy it into our own tins `kg` and `price`, because the next question will change `answer`. Then the computer **thinks** (`kg * price`) and **tells** (`say`). Ask, think, tell. Every useful program does these three things."

**Save:** `Scratch-Projects` > `group-name-market-calculator`. **Do not lose it**: we open it again in session 7.

## Unplugged fallback

**Catch the Mangoes on the floor:**
1. One learner is the **Basket**, holding a bucket or a basket, standing at the "bottom" of the floor grid. They may only take one step LEFT or RIGHT when the "keyboard" learner calls it (event).
2. One learner is the **Mango thrower** at the top. Before each throw, they pick a random column: shake a tin of numbered bottle tops and take one out (random). The **Mango** (a ball, a rolled paper or a real mango) moves down one square each time the group claps (the loop: `change y by -5`, `repeat until` it reaches the bottom row or the basket).
3. A learner holds the `score` tin. If the mango lands in the basket, they add a bean (`change score by 1`) and everyone says "pop!" (the sound).
4. Then the mango goes back to the top: the `forever` loop.
5. Now build the Mango's program with paper blocks on the table. Ask: "Where is the event? Where is the loop? Where is the decision? Where is the variable? Where is random?"

**Market calculator on paper:** one learner is "Scratch". They ask a customer "How many kg?", write the answer on a paper slip and drop it in the `kg` tin; the same for `price`. Then they multiply with a phone calculator and say "Total: ...".

## Check for understanding

| Question | Answer |
|---|---|
| 1. Which block makes the basket move when you press a key? What idea is it? | `when [right arrow] key pressed` with `change x by (20)` under it. It is an **event**. |
| 2. Why does the mango use `repeat until` and not `repeat (10)`? | We don't know how many steps it needs. It must fall **until** it touches the edge or the basket. |
| 3. Why is everything inside `forever`? | So a new mango falls again and again. Without `forever`, only one mango falls and the game ends. |
| 4. What is `score`? What happens to it when the green flag is clicked? | A variable (a labelled tin). `set [score] to (0)` puts 0 inside. |
| 5. Which block makes the mango start in a different place each time? | `pick random (-200) to (200)`, inside `go to x: ( ) y: (140)`. |
| 6. The mango never falls; it sits at the top. What is wrong? | It is touching the edge at the start, so `repeat until` stops at once. Make the mango smaller, or start lower (`y: (120)`). |
| 7. The score never goes up. What could be wrong? | `change [score] by (1)` is not inside the `if`; or the `if` asks about the wrong sprite; or it names `my variable` instead of `score`. |
| 8. In the market calculator, why do we `set [kg] to (answer)` before the next `ask`? | The next `ask` puts a new answer into `answer`. We copy the first answer into its own tin so it is not lost. |
| 9. Practical: show Catch the Mangoes working, plus **one change you made yourself**. | Game runs; the learner shows and explains the change (PR10, "How we check" item 1). |
| 10. Practical: run the market calculator with 4 kg at 50 per kg. | The sprite says `Total: 200`. |

## Homework / practice

- Play another group's game and suggest one change.
- With a laptop: add a second mango, or a backdrop of a mango tree.
- No computer: draw your own game idea on paper: the sprites, what the keys do, what makes the score go up, what is random.
- Write down 3 things you buy at the market, with kg and price per kg. Work out each total by hand. Bring them to session 7: we will check them with Python.

## Trainer tips

- Many learners forget to click the right sprite before adding blocks. Each sprite has its **own** code. Point to the sprite list: "Which sprite is selected? That is whose code you see."
- Arrow keys work only after clicking on the stage once.
- **The mango does not fall:** it is too big, or starts too high, so it touches the edge at once. Make it smaller (the **Size** box under the stage, try `50`), or change `y: (140)` to `y: (120)`.
- **The score keeps jumping up while the mango sits on the basket:** the `change score` block is inside `repeat until` instead of below it. Move it out.
- The `or` and `touching` blocks are fiddly to drop into the pointed holes. Show the trick: drop the block when the hole lights up white.
- Watch for `set [my variable] to (0)`: Scratch shows `my variable` first. Learners must choose `score`, `kg` or `price` from the small arrow.
- Split this session in two if needed (see the timed plan). Better to finish the game well than to rush the calculator.
- Celebrate finished games: let each group play another group's game.
- Point out: `answer` in Scratch is like `input()` in Python, and `say` is like `print()`. Both come in session 7.
- Before session 6 (the terminal), check that every group's market calculator is saved. Session 7 starts with it.

## Optional extra for fast finishers: "Goat Goes Home"

For groups that finish the challenges early. It practises the same ideas with keys that move in four directions.

The game: move a goat with the arrow keys. When the goat eats maize, the score goes up. When it reaches the kraal, it says "I am home!".

**Setup:** **File > New**. Paint or choose three sprites: `Goat`, `Kraal` (a brown square or fence, on the right of the stage) and `Maize` (a yellow shape, in the middle). Make a variable `score` (For all sprites).

**On the Goat:**
```
when [right arrow] key pressed
change x by (10)

when [left arrow] key pressed
change x by (-10)

when [up arrow] key pressed
change y by (10)

when [down arrow] key pressed
change y by (-10)

when green flag clicked
set [score] to (0)
go to x: (-180) y: (0)
forever
    if <touching (Kraal)?> then
        say [I am home!] for (2) seconds
        go to x: (-180) y: (0)
    end
end
```

**On the Maize:**
```
when green flag clicked
show
forever
    if <touching (Goat)?> then
        change [score] by (1)
        go to (random position)
    end
end
```

**Extra challenge, ask the player's name** (on the Goat, under `set [score] to (0)`):
```
ask [What is your name?] and wait
say (join [Welcome, ] (answer)) for (2) seconds
```

Tip: if the goat says "I am home!" all the time, the kraal is covering the start position. Move the kraal.

**Save:** `Scratch-Projects` > `group-name-goat-game`.
