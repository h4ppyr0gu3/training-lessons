# Session 4: Scratch, First Steps

**Time:** 75-90 minutes · **Computer needed:** Yes (1 laptop per 3-4 learners) · **Internet:** Not needed with the Scratch desktop app · **Outcomes:** PR2

## Objectives

By the end, learners can:
- Open Scratch and name the main parts: stage, sprite, block area, code area, green flag, stop sign.
- Snap blocks together to make a sprite move and talk when the green flag is clicked.
- Use a **repeat** block (a loop) and see how it changes the program.
- Save the project to a folder and open it again.

## Materials

- Laptops with the **Scratch 3 desktop app** installed.
  - Official free app for Windows, macOS, ChromeOS and Android tablets. Download it **once** where there is internet (scratch.mit.edu/download), then copy the installer to each laptop with a USB stick.
  - **Linux:** there is no official Scratch app. Use the online editor at scratch.mit.edu (needs internet), or a community build such as TurboWarp desktop. Test it before class.
- Flip chart with a drawing of the Scratch screen (stage, blocks, code area).
- Paper "block" cards (from the unplugged fallback below), in case of power problems.
- A folder on each laptop called `Scratch-Projects` (make it before class).

## Timed plan

| Time | Activity |
|---|---|
| 0-10 min | Warm-up: loops, decisions, tins (quick quiz from session 3) |
| 10-20 min | Tour of Scratch on one laptop, groups watch; then open it on their laptop |
| 20-45 min | Hands-on: make the cat walk and talk; add a repeat |
| 45-60 min | Free play: change numbers, change the sprite, add a sound |
| 60-70 min | Save the project, close Scratch, open it again |
| 70-80 min | Check for understanding |
| 80-90 min | Homework, pack up |

## Trainer script

**Warm-up:**

> "Last time we made programs with cards on the floor. Today the computer will be our robot. We will use a program called **Scratch**. It was made for children, but it is good for everybody who is starting. Instead of typing, you snap blocks together like pieces of a puzzle, or like bricks for a wall. The shape shows which blocks fit."

**Scratch tour (point to each part):**

> "On the right is the **stage**. This is the field where things happen.
> On the stage is a cat. Any character on the stage is called a **sprite**. Later you can change it to a goat, a cow or a person.
> On the left are the **blocks**, sorted by colour, like a market where tomatoes are in one place and onions in another. Blue for Motion. Purple for Looks. Pink for Sound. Yellow for Events. Orange for Control.
> In the middle is the **code area**. This is where we build our program, like laying out the cards on the floor.
> Above the stage: the **green flag** means START. The **red sign** means STOP."

**Loop link:**

> "Remember REPEAT 4 TIMES FORWARD? In Scratch there is an orange block called **repeat**. It wraps around other blocks like your arms around a bundle of firewood. Everything inside is done again and again."

## Hands-on activity (step by step)

Roles in each group: **Driver** (mouse), **Navigator** (reads the steps), **Checker**. Swap every 10 minutes.

**Step 1: Open Scratch**
1. Click the Start menu (or press the Super/Windows key), type `scratch`, press Enter.
2. Wait for the cat to appear. If a language menu is shown, you can pick your language with the globe icon at the top left. (Scratch has many languages; check if yours is there.)

**Step 2: Make the cat move**
1. Click **Events** (yellow). Drag **when green flag clicked** into the code area.
2. Click **Motion** (blue). Drag **move (10) steps** and snap it **under** the yellow block. You will feel it click into place.
3. Click the green flag. The cat moves a little.
4. Change `10` to `100`. Click the green flag again. The cat moves more.

**Step 3: Make the cat talk**
1. Click **Looks** (purple). Drag **say (Hello!) for (2) seconds** under the move block.
2. Click on the word `Hello!` and type a greeting in your own language, for example the local word for "good morning".
3. Click the green flag.

**Step 4: Add a loop**
1. First change the order: drag the purple **say** block up and drop it straight under **when green flag clicked**. Now the cat talks first, then moves.
2. Click **Control** (orange). Drag **repeat (10)** and drop it under the say block. It opens its mouth around the move block. (If the move block is not inside the repeat's mouth, drag it in.)
3. Change `move (100) steps` back to `move (10) steps`.
4. Click the green flag. The cat talks, then walks 10 small steps.
5. Add **Motion > if on edge, bounce** inside the repeat, under the move block.
6. Change the repeat to `50`. The cat walks and turns back at the edge.

Your program now looks like this:

```
when green flag clicked
say [Good morning!] for (2) seconds
repeat (50)
    move (10) steps
    if on edge, bounce
end
```

**Step 5: Free play (choose any)**
- Change the cat: click the cat-face button at the bottom right (Choose a Sprite). Pick an animal, or click the paint brush to draw your own goat.
- Add a sound: **Sound > start sound (Meow)**.
- Add **Motion > turn (15) degrees** inside the loop. What happens?
- Change the backdrop: bottom right, Choose a Backdrop. Pick an outdoor scene.

**Step 6: Save and reopen**
1. Click **File > Save to your computer**.
2. Open the `Scratch-Projects` folder. Name the file with your group name, for example `group-mango-walk`. Click Save. The file ends in `.sb3`.
3. Close Scratch. Open it again. **File > Load from your computer**. Find your file. Your program is back.

## Unplugged fallback

Make paper blocks: cut cards in the Scratch colours (or write the colour name on white paper):
- Yellow: `WHEN FLAG CLICKED`
- Blue: `MOVE 10 STEPS`, `TURN 15 DEGREES`, `IF ON EDGE, BOUNCE`
- Purple: `SAY ___ FOR 2 SECONDS`
- Orange: `REPEAT ___`, `END`

Groups build a program on the table. One learner is the "sprite" and acts it out on the floor grid while another reads the cards. Ask: "What happens if `SAY` is inside the repeat?" (The sprite talks every time round the loop.)

## Check for understanding

| Question | Answer |
|---|---|
| 1. What is a sprite? | A character or object on the Scratch stage, like the cat. |
| 2. What does the green flag do? | Starts the program (runs the blocks under "when green flag clicked"). |
| 3. A cat must walk 10 steps, 20 times. Which blocks do you use? | `repeat (20)` with `move (10) steps` inside. |
| 4. Practical: make the sprite say your name, then walk to the edge and bounce back. | Learner builds it and clicks the flag. |
| 5. Practical: save your project, close Scratch, open the project again. | Learner finds the `.sb3` file and loads it. |

## Homework / practice

- If you have access to a laptop: build a program where the sprite walks, turns and says 3 different things.
- No laptop: draw your program as coloured blocks on paper. Bring it next time and we will build it.
- Think of a short story for next time: a goat that must get home, a hen looking for grain, a trader going to market.

## Trainer tips

- Install and test Scratch on **every** laptop before the session. Check the language list.
- The most common problem: blocks not snapped together. They look close but do not click. Show how a block "jumps" into place. Loose blocks do nothing.
- To delete a block, drag it back to the block area on the left.
- Learners will want to play with costumes and sounds. Allow 10-15 minutes of free play; it builds confidence.
- If the program "does nothing", check: is there a **when green flag clicked** at the top?
- Watch out for one learner holding the mouse the whole time. Clap to swap roles.
