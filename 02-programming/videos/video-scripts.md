# Topic 2 · Programming: Video Scripts (2.1 to 2.14)

These are the scripts for the fourteen lesson videos in [LEARNING-PLAN.md](../../LEARNING-PLAN.md), "2 · Programming", Videos table. The lesson plans are in [../lesson-plans/](../lesson-plans/00-overview.md); every fact, number and program output here is the same as in the session plans (Python 3.12 outputs, run and checked).

## How to use these scripts

- **One video = one lesson script file** in Remotion: `lessons/2-01-what-is-a-program.ts` to `lessons/2-14-reading-any-error.ts`. Each scene below becomes one scene in that file.
- **Lesson shape:** Hook (10-15 s) · Show (40-90 s, in beats) · Try it (pause, 15-30 s) · Check (quiz, with a 5-second countdown) · Recap (2-3 points) · Next.
- **Three parts per scene:**
  - **ON-SCREEN TEXT:** very few words, large. Goes into `i18n/<lang>.json`, so it can be translated.
  - **NARRATION:** read first by a text-to-speech voice, then recorded by people in each language. It is written the way it should be **spoken**: numbers in words, symbols spoken ("open bracket", "equals"). About 130 words a minute.
  - **VISUAL:** what moves on screen, with the Remotion component name from the plan's Components table. Components marked **new** are not in the table yet; a one-line description says what they do.
- **Course look:** text is always brown, numbers always blue; keys look like keycaps (`Keycap`); right is a green tick, wrong is a red cross. Code is shown in a large monospace font on a light panel. Error lines are red.
- **Scene times** in the headings are the whole scene, including the pause ring or quiz countdown. **Narration** is about 130 words a minute; the table below gives the narration time of each video, and the countdowns add about 20-30 seconds more.
- **Narration timings are estimates**. `calculateMetadata` stretches each scene to the real voice file, so nobody sets timings by hand. Hold text on screen long enough to read twice.
- **Countdowns:** the `PauseAndTry` ring and the `Quiz` 5-second countdown run **after** the narration of that scene ends; they are not counted in the narration time.

### Saying code out loud (for the voice and the translators)

| Written | Say |
|---|---|
| `kg` (a tin name in code) | "kay gee" |
| kg (a unit) | "kilos" or "kilograms" |
| `( )` | "open bracket", "close bracket" |
| `" "` | "quote" ... "quote" |
| `=` | "equals" (and in plain words "put into") |
| `==` | "equals equals" ("is the same as") |
| `!=` | "not equals" |
| `/` `//` `%` | "divided by" · "double slash" · "percent sign, the remainder" |
| `:` | "colon" |
| `_` (in `kg_text`, `total_kg`) | leave it out: "kay gee text", "total kay gee" |
| `cd ..` | "cd, space, dot dot" |
| `pwd`, `ls`, `mkdir` | "P W D", "L S", "make dir" |
| `2.5` | "two point five" |
| `0.1 + 0.2` | "nought point one plus nought point two" (use the local word for zero) |

Local prices in these videos are **examples only**. Every video that shows money says so once, as the lesson plans do.

### The fourteen videos

| # | Title | Session | Outcomes | Narration |
|---|---|---|---|---|
| 2.1 | What is a program? | 1 | PR1 | about 2.6 min |
| 2.2 | Steps in order | 2 | PR1 | about 2.4 min |
| 2.3 | Loops | 3 | PR2 | about 2.1 min |
| 2.4 | Decisions | 3, 8 | PR2, PR7 | about 2.3 min |
| 2.5 | Scratch tour | 4 | PR2 | about 2.4 min |
| 2.6 | Build: Catch the Mangoes | 5 | PR2, PR10 | about 2.5 min |
| 2.7 | Build: market calculator in Scratch | 5 | PR2, PR10 | about 2.1 min |
| 2.8 | Meet the terminal | 6 | PR11 | about 2.7 min |
| 2.9 | Same program, two ways | 7 | PR3, PR11 | about 2.2 min |
| 2.10 | Variables and types | 7, 9 | PR4 | about 2.3 min |
| 2.11 | Text vs numbers in code | 7, 9 | PR4, PR6 | about 2.3 min |
| 2.12 | Common errors and how to fix them | 9 | PR6, PR8 | about 2.5 min |
| 2.13 | Python: if, loops, lists | 8, 10 | PR7, PR9 | about 2.5 min |
| 2.14 | Reading any error message | 9, 10 | PR8 | about 2.4 min |

---

## 2.1 What is a program?

**Goal:** Learners see that a computer follows exact instructions, like a robot or a new herd boy, and that a mistake in the steps (a bug) gives the wrong result.
**Outcomes:** PR1 · **Session:** 1, The Robot Game · **Script file:** `lessons/2-01-what-is-a-program.ts`

### Scene 1 · Hook (about 13 s)

- **ON-SCREEN TEXT:** "He does exactly what you say."
- **NARRATION:** "Imagine a new herd boy. He is strong, but he has never seen your farm. If you say, take the goats to the water, he stands still. He does exactly what you say. Nothing more."
- **VISUAL:** `AnalogyCard`: a herd boy standing still at a gate, goats around him, a question mark over his head. A water point far away.

### Scene 2 · Show (about 85 s)

**Beat 1: a program**
- **ON-SCREEN TEXT:** "Program = exact steps for a machine"
- **NARRATION:** "A computer is like this herd boy. It is very fast and never tired, but it knows nothing. It only follows instructions. A list of exact instructions for a computer is called a program."
- **VISUAL:** `AnalogyCard` slides left; a laptop slides in next to the herd boy. The words "exact steps" glow.

**Beat 2: the robot knows four commands**
- **ON-SCREEN TEXT:** "FORWARD · TURN LEFT · TURN RIGHT · PICK UP"
- **NARRATION:** "Let's play the robot game. Our robot knows only four commands. Forward means one step forward. Turn left and turn right mean a quarter turn on the spot, with no step. Pick up means pick up the thing in front."
- **VISUAL:** **new** `RobotGrid` (a floor grid seen from above, a robot figure with an arrow showing which way it faces, command cards that light up one at a time). The four cards appear with their arrows: up arrow, turn-left arrow, turn-right arrow, a hand.

**Beat 3: steps to the borehole**
- **ON-SCREEN TEXT:** "Goal: the borehole"
- **NARRATION:** "The robot starts at the bottom left, facing up. The borehole is at the top right. Here is the program. Forward. Forward. Turn right. Forward. Forward. Pick up. It reaches the borehole."
- **VISUAL:** `RobotGrid`, three by three. Six cards in a row; each lights up as the robot does it. A green tick at the end.

**Beat 4: one wrong card**
- **ON-SCREEN TEXT:** "TURN LEFT? CRASH!"
- **NARRATION:** "Now one card is wrong. Forward. Forward. Turn left. Forward. The robot walks off the grid. Crash! The robot did exactly what the cards said. The cards were wrong."
- **VISUAL:** Same grid, the third card now says TURN LEFT in red. The robot walks off the edge, a cartoon dust cloud, the word CRASH. Small funny bounce.

**Beat 5: a bug, and debugging**
- **ON-SCREEN TEXT:** "Bug = a mistake · Debug = find and fix it"
- **NARRATION:** "A mistake in a program is called a bug. Finding and fixing it is called debugging. We change turn left to turn right, and run it again. Every programmer makes bugs every day. Fixing them is the skill."
- **VISUAL:** The red TURN LEFT card flips to a green TURN RIGHT card. The robot runs again and reaches the borehole. Green tick.

**Beat 6: "a bit" is not a command**
- **ON-SCREEN TEXT:** "\"Go forward a bit\" → ERROR"
- **NARRATION:** "And if you say, go forward a bit? The robot says error. A bit is not exact. The computer needs exact steps."
- **VISUAL:** A speech bubble "go forward a bit". The robot shakes its head; the word ERROR in a robot font, red cross.

### Scene 3 · Try it (about 25 s)

- **ON-SCREEN TEXT:** "Pause. Lay the cards: 2 up, 1 right."
- **NARRATION:** "Your turn. Pause the video. The robot starts facing up. The goal is two squares up and one square right. Lay out the cards, or write them on paper. Then press play and check."
- **VISUAL:** `PauseAndTry`: countdown ring, pause icon, a small grid with the robot and the goal. When play resumes: the answer cards FORWARD, FORWARD, TURN RIGHT, FORWARD, PICK UP appear one by one and the robot walks them.

### Scene 4 · Check (about 20 s)

- **ON-SCREEN TEXT:** "What is a program?"
- **NARRATION:** "Quick question. What is a program? A: a list of exact steps for a computer. B: a computer that knows what you want. Five seconds."
- **Answers:** A: "Exact steps for a computer" **(correct)** · B: "A computer that guesses what you want"
- **After the countdown, NARRATION:** "A is right. A computer knows nothing. It only follows the exact steps we give it."
- **VISUAL:** `Quiz`: two picture answers (a list of cards; a laptop with a thinking bubble). A turns green with a tick, B red with a cross.

### Scene 5 · Recap (about 10 s)

- **ON-SCREEN TEXT:** "1. Program = exact steps · 2. Order matters · 3. Bug = mistake, fix it"
- **NARRATION:** "Remember. A program is exact steps for a machine. The computer does exactly what you say. A mistake is a bug, and we fix it."
- **VISUAL:** `Recap` card with three points and small icons: cards, robot, bug with a spanner.

### Scene 6 · Next (about 5 s)

- **ON-SCREEN TEXT:** "Next: Steps in order"
- **NARRATION:** "Next video: steps in order. Why the order of the steps matters."
- **VISUAL:** `Closing` with a teaser picture of a tea cup.

---

## 2.2 Steps in order

**Goal:** Learners see that an algorithm is a recipe, steps in the right order, and that a missing, unclear or wrongly placed step spoils the result.
**Outcomes:** PR1 · **Session:** 2, Algorithms are Recipes · **Script file:** `lessons/2-02-steps-in-order.ts`

### Scene 1 · Hook (about 12 s)

- **ON-SCREEN TEXT:** "Socks, then shoes."
- **NARRATION:** "You put on your socks, then your shoes. Never shoes, then socks. You already know that the order of steps matters."
- **VISUAL:** `AnalogyCard`: a person putting a sock on over a shoe. It looks silly; a red cross. Then the right order with a green tick.

### Scene 2 · Show (about 85 s)

**Beat 1: an algorithm is a recipe**
- **ON-SCREEN TEXT:** "Algorithm = a recipe"
- **NARRATION:** "When you cook ugali, you follow steps. Boil water, add flour slowly, stir, keep stirring, cover. A list of steps in the right order to finish a job is called an algorithm. It is a big word for a simple thing: a recipe."
- **VISUAL:** **new** `RecipeCards` (cards with a picture and a few words, which can be dragged, shuffled and slotted into numbered places). Five ugali cards drop into places one to five.

**Beat 2: making tea, in order**
- **ON-SCREEN TEXT:** "Make tea: 8 steps"
- **NARRATION:** "Let's make tea. One, take a clean cup. Two, put one tea bag in the cup. Three, pour hot water into the cup. Four, wait three minutes. Five, take out the tea bag. Six, add two spoons of sugar. Seven, stir five times. Eight, give the cup to the visitor."
- **VISUAL:** `RecipeCards`: eight tea cards drop into order, each with a picture. Numbers in blue.

**Beat 3: the wrong order**
- **ON-SCREEN TEXT:** "Wrong order → funny tea"
- **NARRATION:** "Now mix up the cards. Pour hot water first, before the cup. The water goes on the table! Give the cup to the visitor before the tea bag. She gets a cup of nothing. Same steps, wrong order, wrong result."
- **VISUAL:** Cards shuffle. A cartoon: water pouring onto an empty table; a visitor holding an empty cup, looking confused. Red crosses.

**Beat 4: exact steps**
- **ON-SCREEN TEXT:** "\"Add some water\" → how much?"
- **NARRATION:** "A step must also be exact. Add some water. How much? Into what? You know, because you have made tea many times. You skip steps in your head. A computer cannot skip. It only does what is written."
- **VISUAL:** A card "Add some water" wobbles with a question mark. It is replaced by "Pour hot water into the cup until it is nearly full", with a green tick.

**Beat 5: algorithm and program**
- **ON-SCREEN TEXT:** "Program = algorithm for a computer"
- **NARRATION:** "A program is an algorithm written so a computer can follow it. Right steps, right order, exact words."
- **VISUAL:** The eight tea cards shrink into a laptop screen.

### Scene 3 · Try it (about 25 s)

- **ON-SCREEN TEXT:** "Pause. Put the mobile money steps in order."
- **NARRATION:** "Pause the video. Here are five steps to send mobile money: press send, type the amount, open the menu, enter your PIN, type the phone number. Put them in order. Then press play."
- **VISUAL:** `PauseAndTry` with five shuffled cards. When play resumes, they slide into order: open the menu, type the phone number, type the amount, enter your PIN, press send. A small note: "Some menus differ."

### Scene 4 · Check (about 20 s)

- **ON-SCREEN TEXT:** "\"Put some water in the pot.\" What is wrong?"
- **NARRATION:** "Put some water in the pot. What is wrong with this step for a computer? A: nothing. B: some is not exact. Five seconds."
- **Answers:** A: "Nothing" · B: "\"Some\" is not exact" **(correct)**
- **After the countdown, NARRATION:** "B. Some is not exact. Say how much, for example two cups."
- **VISUAL:** `Quiz`; B turns green; a measuring cup with "2 cups" appears.

### Scene 5 · Recap (about 10 s)

- **ON-SCREEN TEXT:** "1. Algorithm = recipe · 2. Order matters · 3. Every step exact"
- **NARRATION:** "Remember. An algorithm is a recipe. The order matters. And every step must be exact, because the computer cannot guess."
- **VISUAL:** `Recap` card.

### Scene 6 · Next (about 5 s)

- **ON-SCREEN TEXT:** "Next: Loops"
- **NARRATION:** "Next video: loops. How to repeat steps without writing them again and again."
- **VISUAL:** `Closing` with a teaser picture of a watering can.

---

## 2.3 Loops

**Goal:** Learners see that a loop repeats steps a number of times or until something happens, and that it saves writing.
**Outcomes:** PR2 · **Session:** 3, Loops, Decisions and Variables · **Script file:** `lessons/2-03-loops.ts`

### Scene 1 · Hook (about 13 s)

- **ON-SCREEN TEXT:** "Pump, pump, pump..."
- **NARRATION:** "At the borehole you pump. Push, pull. Push, pull. Again and again, until the bucket is full. You already know what a loop is."
- **VISUAL:** `AnalogyCard`: a hand pump moving up and down, water filling a bucket.

### Scene 2 · Show (about 85 s)

**Beat 1: ten plants by hand**
- **ON-SCREEN TEXT:** "Water plant · Water plant · Water plant..."
- **NARRATION:** "You must water ten plants. Written by hand, the program is long. Water the plant, step. Water the plant, step. Ten times. It takes a whole page."
- **VISUAL:** **new** `RepeatCounter` (a row of plants watered one by one, with a blue counter ticking up, next to the instructions that make it happen). On the left, ten long lines of instructions stack up and fill the screen.

**Beat 2: repeat ten times**
- **ON-SCREEN TEXT:** "REPEAT 10 TIMES: water, step"
- **NARRATION:** "With a loop, we write it once. Repeat ten times: water the plant, step. Watch the counter. One, two, three... ten. Then the loop stops."
- **VISUAL:** The ten lines collapse into one REPEAT card wrapped around two cards. A watering can moves along the row; the blue counter ticks 1 to 10; each plant turns green.

**Beat 3: fewer cards for the robot**
- **ON-SCREEN TEXT:** "9 cards → 8 cards"
- **NARRATION:** "Remember the robot. Four steps forward, turn right, three steps forward, pick up. That is nine cards. With repeat, it is eight. Now make it twenty steps forward first. Without a loop, twenty-five cards. With a loop, still eight."
- **VISUAL:** `RobotGrid` cards on the left; on the right the loop version. A blue card counter shows 9 and 8, then 25 and 8. The 25-card row runs off the screen.

**Beat 4: repeat until**
- **ON-SCREEN TEXT:** "REPEAT UNTIL the bucket is full"
- **NARRATION:** "Sometimes we don't know how many times. Then we say: repeat until. Pump, until the bucket is full. Hoe a row: dig, step, dig, step, until the end of the row. The loop stops when something becomes true."
- **VISUAL:** The hand pump again; a dotted line on the bucket. Water rises; when it touches the line, the pump stops and the line turns green.

**Beat 5: a loop goes round**
- **ON-SCREEN TEXT:** "Loop = do it again"
- **NARRATION:** "It is called a loop because the program goes round and round, like a goat tied to a post. Programmers love loops. They are lazy in a clever way."
- **VISUAL:** A goat on a rope walking in a circle round a post; an arrow circles with it.

### Scene 3 · Try it (about 25 s)

- **ON-SCREEN TEXT:** "Pause. Make it shorter."
- **NARRATION:** "Pause the video. Here are five cards: forward, forward, forward, forward, forward. Write a shorter program with a loop. Then press play."
- **VISUAL:** `PauseAndTry` with five FORWARD cards. After play: they fold into "REPEAT 5 TIMES: FORWARD. END".

### Scene 4 · Check (about 20 s)

- **ON-SCREEN TEXT:** "Pump until the bucket is full. Which loop?"
- **NARRATION:** "You don't know how many pumps the bucket needs. Which loop do you use? A: repeat ten times. B: repeat until the bucket is full. Five seconds."
- **Answers:** A: "REPEAT 10 TIMES" · B: "REPEAT UNTIL full" **(correct)**
- **After the countdown, NARRATION:** "B. We don't know the number, so we repeat until the bucket is full."
- **VISUAL:** `Quiz`; B turns green, a full bucket appears.

### Scene 5 · Recap (about 10 s)

- **ON-SCREEN TEXT:** "1. Loop = repeat · 2. REPEAT 10 TIMES · 3. REPEAT UNTIL"
- **NARRATION:** "Remember. A loop repeats steps. Repeat a number of times, or repeat until something is true."
- **VISUAL:** `Recap` card.

### Scene 6 · Next (about 5 s)

- **ON-SCREEN TEXT:** "Next: Decisions"
- **NARRATION:** "Next video: decisions. How a program chooses what to do."
- **VISUAL:** `Closing` with a teaser picture of a rain cloud over goats.

---

## 2.4 Decisions

**Goal:** Learners see that a decision checks something that is true or false and then takes one of two paths (if / else).
**Outcomes:** PR2 (and a first look at PR7) · **Session:** 3 (decisions unplugged); show again in session 8 before `if` in Python · **Script file:** `lessons/2-04-decisions.ts`

### Scene 1 · Hook (about 12 s)

- **ON-SCREEN TEXT:** "Is it raining?"
- **NARRATION:** "Every morning you look at the sky. If it is raining, the goats stay inside. If not, they go out to graze. You make decisions every day."
- **VISUAL:** `AnalogyCard`: a farmer at the door looking up at the sky, goats behind her.

### Scene 2 · Show (about 85 s)

**Beat 1: the path splits**
- **ON-SCREEN TEXT:** "IF raining → inside · ELSE → graze"
- **NARRATION:** "A program makes choices the same way. It asks a question. Is it raining? Then the path splits in two. If yes, the goats go inside. Else, if no, they go out to graze."
- **VISUAL:** `FlowPath`: a path with a diamond "Is it raining?". A herd of goats walks up to it. Left branch "yes" to a goat shed, right branch "no" to a green field.

**Beat 2: true or false**
- **ON-SCREEN TEXT:** "Yes = True · No = False"
- **NARRATION:** "The question has only two answers. Yes or no. In a computer we say true or false. Rain: true. The goats go inside. No rain: false. The goats go out."
- **VISUAL:** `FlowPath` runs twice. First a rain cloud: "True" in green on the yes branch, goats walk into the shed. Then sun: "False" on the no branch, goats walk to the field.

**Beat 3: the borehole rule**
- **ON-SCREEN TEXT:** "IF blue token → fill · ELSE → buy a token"
- **NARRATION:** "At the borehole, the attendant follows a rule. If the person shows a blue water token, then: welcome, fill your jerrycan. Else: please buy a token at the committee table first."
- **VISUAL:** `FlowPath` with a new question "Blue token?". Three people walk up: one with a blue paper goes left to the tap; one with a red paper and one with nothing go right to a table.

**Beat 4: which check first?**
- **ON-SCREEN TEXT:** "After 6 pm? Closed."
- **NARRATION:** "Now add a second rule. After six p m, the borehole is closed, even with a blue token. Which question comes first? The time. If we checked the token first, a blue token would open the borehole at night."
- **VISUAL:** `FlowPath` with two diamonds in a row: "After 6 pm?" then "Blue token?". A person with a blue token at night stops at the first diamond: "Closed".

**Beat 5: in Python, later**
- **ON-SCREEN TEXT:** `if token == "blue":`
- **NARRATION:** "Later, in Python, the same rule looks like this. If token equals equals blue, colon. Two equals signs ask a question: is it the same? We write it in session eight."
- **VISUAL:** A code panel types the line `if token == "blue":` with the `==` highlighted. A small label "session 8".

### Scene 3 · Try it (about 20 s)

- **ON-SCREEN TEXT:** "Pause. IF the phone battery is low, THEN ... ELSE ..."
- **NARRATION:** "Pause the video. Finish this decision out loud, or on paper. If the phone battery is low, then what? Else, what? Then press play."
- **VISUAL:** `PauseAndTry` with a phone showing a low battery. After play: "THEN charge it · ELSE keep using it", with "Other answers are fine too."

### Scene 4 · Check (about 20 s)

- **ON-SCREEN TEXT:** "7 pm. Blue token. What happens?"
- **NARRATION:** "The borehole closes at six p m. A woman comes at seven p m with a blue token. What happens? A: she fills her jerrycan. B: the borehole is closed. Five seconds."
- **Answers:** A: "She fills her jerrycan" · B: "It is closed" **(correct)**
- **After the countdown, NARRATION:** "B. The time is checked first. After six p m it is closed, token or no token."
- **VISUAL:** `Quiz`; B green; the `FlowPath` from Beat 4 replays for this woman.

### Scene 5 · Recap (about 10 s)

- **ON-SCREEN TEXT:** "1. A question: True or False · 2. IF ... ELSE ... · 3. Order of checks matters"
- **NARRATION:** "Remember. A decision asks a question with a true or false answer. If true, do this. Else, do that."
- **VISUAL:** `Recap` card.

### Scene 6 · Next (about 5 s)

- **ON-SCREEN TEXT:** "Next: Scratch tour"
- **NARRATION:** "Next video: a tour of Scratch, where we build programs with blocks."
- **VISUAL:** `Closing` with a teaser of the Scratch cat.

---

## 2.5 Scratch tour

**Goal:** Learners can name the main parts of the Scratch editor and make a sprite move and talk when the green flag is clicked, then save the project.
**Outcomes:** PR2 · **Session:** 4, Scratch First Steps · **Script file:** `lessons/2-05-scratch-tour.ts`
**Recording note:** record the Scratch 3 desktop app (offline). Hide the internet browser and other windows. Make the code area zoom large; blocks must be readable on a phone.

### Scene 1 · Hook (about 12 s)

- **ON-SCREEN TEXT:** "Snap blocks like bricks."
- **NARRATION:** "Remember the cards on the floor? Today the computer is the robot. In Scratch, you don't type. You snap blocks together, like bricks in a wall."
- **VISUAL:** `AnalogyCard`: bricks clicking together; they turn into Scratch blocks.

### Scene 2 · Show (about 85 s)

**Beat 1: the stage and the sprite**
- **ON-SCREEN TEXT:** "Stage · Sprite"
- **NARRATION:** "This is Scratch. On the right is the stage. This is the field where things happen. On the stage is a cat. A character on the stage is called a sprite. Later you can change it to a goat."
- **VISUAL:** `ScreenRecording` of Scratch, zoom to the stage, then a yellow highlight box round the cat with the label "sprite".

**Beat 2: the blocks**
- **ON-SCREEN TEXT:** "Blocks sorted by colour"
- **NARRATION:** "On the left are the blocks, sorted by colour, like a market where tomatoes are in one place and onions in another. Blue for motion. Purple for looks. Pink for sound. Yellow for events. Orange for control."
- **VISUAL:** Zoom to the block categories; each colour dot gets a click ripple and its label.

**Beat 3: the code area, the green flag, the stop sign**
- **ON-SCREEN TEXT:** "Code area · Green flag = start · Red = stop"
- **NARRATION:** "In the middle is the code area, where we build the program. Above the stage, the green flag means start. The red sign means stop."
- **VISUAL:** Highlight boxes on the code area, the green flag and the stop sign, one at a time.

**Beat 4: when green flag clicked, move**
- **ON-SCREEN TEXT:** "when green flag clicked → move (10) steps"
- **NARRATION:** "Click events. Drag when green flag clicked into the code area. Click motion. Drag move ten steps and snap it under. You feel it click into place. Click the green flag. The cat moves."
- **VISUAL:** `ScreenRecording` with click ripples; the move block snaps under the hat block with a small bounce. The cat moves a little.

**Beat 5: say hello, then repeat**
- **ON-SCREEN TEXT:** "say · repeat"
- **NARRATION:** "From looks, add say hello for two seconds. Type a greeting in your own language. From control, add repeat, around the move block. Now the cat walks again and again."
- **VISUAL:** The say block snaps in; the word is changed to "Good morning!". The repeat block opens its mouth around the move block. The cat walks across the stage.

**Beat 6: save**
- **ON-SCREEN TEXT:** "File > Save to your computer"
- **NARRATION:** "Save your work. File, save to your computer. Pick the Scratch Projects folder and type a name. The file ends in dot s b three."
- **VISUAL:** Zoom to the File menu; the save window; the name `group-mango-walk.sb3` typed in.

### Scene 3 · Try it (about 25 s)

- **ON-SCREEN TEXT:** "Pause. Make the cat say hello and walk."
- **NARRATION:** "Pause the video. Open Scratch. Make the cat say hello in your language, then walk ten steps. Click the green flag. Then save it. Press play when it works."
- **VISUAL:** `PauseAndTry`; beside the ring, a picture of the finished blocks: when green flag clicked, say, move.

### Scene 4 · Check (about 20 s)

- **ON-SCREEN TEXT:** "What is a sprite?"
- **NARRATION:** "What is a sprite? A: a character on the stage, like the cat. B: the green flag. C: a colour of blocks. Five seconds."
- **Answers:** A: "A character on the stage" **(correct)** · B: "The green flag" · C: "A colour of blocks"
- **After the countdown, NARRATION:** "A. A sprite is any character or object on the stage. Each sprite has its own code."
- **VISUAL:** `Quiz`; A green; the cat sprite glows.

### Scene 5 · Recap (about 10 s)

- **ON-SCREEN TEXT:** "1. Stage and sprite · 2. Snap blocks · 3. Green flag starts"
- **NARRATION:** "Remember. Sprites live on the stage. Snap blocks together until they click. The green flag starts the program."
- **VISUAL:** `Recap` card.

### Scene 6 · Next (about 5 s)

- **ON-SCREEN TEXT:** "Next: Catch the Mangoes"
- **NARRATION:** "Next video: we build a real game. Catch the Mangoes."
- **VISUAL:** `Closing` with a mango falling into a basket.

---

## 2.6 Build: Catch the Mangoes

**Goal:** Learners build Catch the Mangoes in Scratch and can name the event, loop, decision, variable and random blocks, then change the game themselves.
**Outcomes:** PR2, PR10 · **Session:** 5, Scratch Projects · **Script file:** `lessons/2-06-catch-the-mangoes.ts`
**Recording note:** `ScreenRecording` of the build in Scratch 3, block by block, at a slow pace. A side panel (**new** `IdeaPanel`: a narrow column on the right that adds a coloured label, "event", "loop", "decision", "variable", "random", each time that idea appears in the code) stays on screen for the whole Show scene. The full build (painting sprites, every click) is in session 5; the video shows the important blocks.

### Scene 1 · Hook (about 13 s)

- **ON-SCREEN TEXT:** "Catch the Mangoes!"
- **NARRATION:** "Mangoes fall from the tree. You move a basket and try to catch them. Every mango you catch gives one point. Let's build this game."
- **VISUAL:** The finished game plays: a brown basket slides left and right; mangoes fall from random places; the score goes up; a pop sound.

### Scene 2 · Show (about 90 s)

**Beat 1: two sprites and a score tin**
- **ON-SCREEN TEXT:** "Basket · Mango · score"
- **NARRATION:** "We paint two sprites: a wide brown basket, and a small mango. Keep the mango small. Then we make a variable called score. It is a tin that counts the mangoes."
- **VISUAL:** `ScreenRecording`: the two sprites in the sprite list; Variables > Make a Variable > `score`. `IdeaPanel` adds "variable". A `VariableJar` labelled `score` appears in the corner showing 0.

**Beat 2: the basket moves (event)**
- **ON-SCREEN TEXT:** "when right arrow key pressed → change x by 20"
- **NARRATION:** "Click the basket. When the right arrow key is pressed, change x by twenty. When the left arrow key is pressed, change x by minus twenty. Pressing a key is an event. The blocks under it run when it happens."
- **VISUAL:** The two key blocks are built. `Keycap` right arrow and left arrow appear when pressed; the basket slides. `IdeaPanel` adds "event".

**Beat 3: the mango falls (random and repeat until)**
- **ON-SCREEN TEXT:** "pick random -200 to 200 · repeat until touching"
- **NARRATION:** "Click the mango. Go to x: pick random, minus two hundred to two hundred, and y one hundred and forty. That is a random place at the top. Then repeat until touching edge or touching basket: change y by minus five. The mango falls a little at a time."
- **VISUAL:** The Mango code is built from the top. `IdeaPanel` adds "random" then "loop". The mango appears at different places at the top and falls in small steps.

**Beat 4: the catch (decision)**
- **ON-SCREEN TEXT:** "if touching Basket → change score by 1"
- **NARRATION:** "Under the loop: if touching basket, then change score by one, and start sound pop. If it was not the basket, nothing happens."
- **VISUAL:** The `if` block snaps in. A catch: the `score` jar goes from 0 to 1, pop. `IdeaPanel` adds "decision".

**Beat 5: forever**
- **ON-SCREEN TEXT:** "forever"
- **NARRATION:** "Put all of this inside forever, and set score to zero at the start. Now a new mango falls again and again, until you press the red stop sign."
- **VISUAL:** The `forever` block wraps the Mango code; `set score to 0` sits above it. `IdeaPanel` now shows all five labels: event, loop, decision, variable, random. The finished code is shown whole for three seconds.

**Beat 6: now change it**
- **ON-SCREEN TEXT:** "Faster · Rotten mango · Win at 10"
- **NARRATION:** "Make the mangoes faster. Add a rotten mango that takes one point away. Or say you win at ten points."
- **VISUAL:** Three challenge cards slide in, each with a small picture: a fast mango, a brown mango with minus one, a trophy with 10.

### Scene 3 · Try it (about 25 s)

- **ON-SCREEN TEXT:** "Pause. Make the mangoes faster."
- **NARRATION:** "Pause the video. Make the mangoes fall faster. Hint: look inside repeat until. A bigger minus number means bigger steps down. Test it. Then press play."
- **VISUAL:** `PauseAndTry`. After play: `change y by (-5)` becomes `change y by (-10)`; the mango falls twice as fast.

### Scene 4 · Check (about 20 s)

- **ON-SCREEN TEXT:** "Why repeat until, not repeat 10?"
- **NARRATION:** "Why does the mango fall with repeat until, and not repeat ten? A: we don't know how many steps it needs. B: repeat ten is too slow. Five seconds."
- **Answers:** A: "We don't know how many steps" **(correct)** · B: "Repeat 10 is too slow"
- **After the countdown, NARRATION:** "A. The mango must fall until it touches the ground or the basket. We cannot know the number of steps."
- **VISUAL:** `Quiz`; A green; the mango falls and stops at the basket.

### Scene 5 · Recap (about 12 s)

- **ON-SCREEN TEXT:** "Event · Loop · Decision · Variable · Random"
- **NARRATION:** "Remember the five ideas in your game. Event, loop, decision, variable, random. And change the game to make it yours."
- **VISUAL:** `Recap` with the five `IdeaPanel` labels.

### Scene 6 · Next (about 5 s)

- **ON-SCREEN TEXT:** "Next: market calculator in Scratch"
- **NARRATION:** "Next video: a useful program. A market calculator in Scratch."
- **VISUAL:** `Closing` with tomatoes on a scale.

---

## 2.7 Build: market calculator in Scratch

**Goal:** Learners build the Scratch market calculator that asks the kg and the price per kg and says the total, and see "ask, think, tell".
**Outcomes:** PR2, PR10 · **Session:** 5, Part C · **Script file:** `lessons/2-07-market-calculator-scratch.ts`
**Visual note:** `ScreenRecording` of Scratch 3 with an overlay: **new** `BlockFlow` (the numbers typed by the user travel as blue balls through the blocks: into `answer`, into the `kg` and `price` jars, through the `*` block, into the speech bubble).

### Scene 1 · Hook (about 13 s)

- **ON-SCREEN TEXT:** "2.5 kg at 120 per kg?"
- **NARRATION:** "At the market, a customer wants two point five kilos of tomatoes at one hundred and twenty per kilo. How much does she pay? Let's make Scratch work it out."
- **VISUAL:** `AnalogyCard`: a market stall, tomatoes on a scale showing 2.5 kg, a price card "120 per kg". A small note: "Example prices".

### Scene 2 · Show (about 85 s)

**Beat 1: two tins**
- **ON-SCREEN TEXT:** "kg · price"
- **NARRATION:** "Start a new project. Make two variables: kay gee, and price. Two tins, one for each answer."
- **VISUAL:** Variables > Make a Variable, twice. Two `VariableJar` jars appear: `kg` and `price`, both empty.

**Beat 2: ask**
- **ON-SCREEN TEXT:** "ask [How many kg?] and wait"
- **NARRATION:** "When green flag clicked. Ask: how many kilos? And wait. The cat asks, and a box opens for the answer."
- **VISUAL:** Blocks snap in. On the stage the cat asks; an answer box appears at the bottom.

**Beat 3: answer goes into the tin**
- **ON-SCREEN TEXT:** "set [kg] to (answer)"
- **NARRATION:** "Whatever the person types goes into a special tin called answer. We copy it into our own tin: set kay gee to answer. Then ask the price per kilo, and set price to answer."
- **VISUAL:** `BlockFlow`: "2.5" travels from the answer box into `answer`, then into the `kg` jar. Then "120" goes into `answer` and on into the `price` jar.

**Beat 4: think**
- **ON-SCREEN TEXT:** "(kg) * (price)"
- **NARRATION:** "Now the computer thinks. Kay gee times price. The star means times."
- **VISUAL:** The two blue values leave their jars and meet in the `( ) * ( )` block; "300" comes out in blue.

**Beat 5: tell**
- **ON-SCREEN TEXT:** "say (join [Total: ] ...)"
- **NARRATION:** "Then it tells. Say, join, total colon, and the answer. Click the green flag. Type two point five, then one hundred and twenty. The cat says: Total: three hundred."
- **VISUAL:** The `join` block builds "Total: 300" in a speech bubble over the cat. A phone calculator slides in: 2.5 × 120 = 300, green tick.

**Beat 6: ask, think, tell**
- **ON-SCREEN TEXT:** "Ask → Think → Tell"
- **NARRATION:** "Ask, think, tell. Every useful program does these three things. Save it. Next week we write the same program in Python."
- **VISUAL:** Three arrows: Ask (ask block), Think (`*` block), Tell (say block). File > Save > `group-name-market-calculator`.

### Scene 3 · Try it (about 20 s)

- **ON-SCREEN TEXT:** "Pause. 4 kg at 50 per kg."
- **NARRATION:** "Pause the video. Run your calculator with four kilos at fifty per kilo. What does the cat say? Check with a phone calculator. Then press play."
- **VISUAL:** `PauseAndTry`. After play: the cat says "Total: 200".

### Scene 4 · Check (about 20 s)

- **ON-SCREEN TEXT:** "Why set kg to answer before the next ask?"
- **NARRATION:** "Why do we set kay gee to answer before we ask the price? A: the next ask puts a new answer in the answer tin. B: Scratch needs it to be slow. Five seconds."
- **Answers:** A: "The next ask changes answer" **(correct)** · B: "To slow Scratch down"
- **After the countdown, NARRATION:** "A. The next question replaces answer. We copy the first answer into its own tin, so it is not lost."
- **VISUAL:** `Quiz`; A green; in the `answer` jar "2.5" is pushed out by "120", while the `kg` jar keeps "2.5".

### Scene 5 · Recap (about 10 s)

- **ON-SCREEN TEXT:** "1. ask → answer · 2. Keep it in a tin · 3. Ask, think, tell"
- **NARRATION:** "Remember. Ask puts the reply in answer. Keep it in your own tin. Then think, and tell."
- **VISUAL:** `Recap` card.

### Scene 6 · Next (about 5 s)

- **ON-SCREEN TEXT:** "Next: Meet the terminal"
- **NARRATION:** "Next video: meet the terminal. Talking to the computer by typing."
- **VISUAL:** `Closing` with a blinking prompt.

---

## 2.8 Meet the terminal

**Goal:** Learners see that the terminal is talking to the computer by typing commands, read the prompt, and move around folders with `pwd`, `ls`, `mkdir`, `cd` and `cd ..`, safely.
**Outcomes:** PR11 · **Session:** 6, The Terminal · **Script file:** `lessons/2-08-meet-the-terminal.ts`
**Visual note:** `TerminalDemo` shows a Linux prompt (`amina@laptop3:~$`). A small corner label shows the Windows PowerShell prompt for the same step (`PS C:\Users\Amina>`). The folder picture inside `TerminalDemo` follows every `cd`.

### Scene 1 · Hook (about 14 s)

- **ON-SCREEN TEXT:** "Tap an app, or dial a code?"
- **NARRATION:** "How do you check your mobile money balance? Some people tap an app. Others dial a code: star, a number, hash. Both ways do the same job. A computer has a code way too."
- **VISUAL:** `AnalogyCard`: split screen. Left, a finger taps an app icon on a phone. Right, a finger dials star, numbers, hash on a keypad. Both phones show the same balance screen (no real numbers).

### Scene 2 · Show (about 90 s)

**Beat 1: the terminal and the prompt**
- **ON-SCREEN TEXT:** "Terminal = typing commands · Prompt = I am ready"
- **NARRATION:** "The code way is called the terminal. You type a command, press enter, and the computer answers in words. The short line with the blinking cursor is the prompt. It says: I am ready. It also shows where you are. The wavy line means your home folder."
- **VISUAL:** `TerminalDemo` opens with `amina@laptop3:~$` and a blinking cursor. The `~` gets a label "home folder". Corner label: `PS C:\Users\Amina>`.

**Beat 2: where am I?**
- **ON-SCREEN TEXT:** "pwd = where am I?"
- **NARRATION:** "Type P W D and press enter. It means print working directory. Tell me which folder I am in. The answer: slash home slash amina. Your own room."
- **VISUAL:** `TerminalDemo` types `pwd`, a `Keycap` Enter flashes, output `/home/amina`. The folder picture shows a room labelled `amina` with a "You are here" pin.

**Beat 3: what is here?**
- **ON-SCREEN TEXT:** "ls = list"
- **NARRATION:** "Type L S. It means list. Show me what is in this folder. Desktop, Documents, Pictures. The same folders you see with the mouse, seen with words. On Windows, dir does the same."
- **VISUAL:** Output `Desktop  Documents  Downloads  Music  Pictures  Public  Videos`. The folder picture shows the same boxes inside the room.

**Beat 4: make a folder**
- **ON-SCREEN TEXT:** "mkdir programs = make a folder"
- **NARRATION:** "Make dir programs. Make a new folder called programs. Type L S again. There it is."
- **VISUAL:** `mkdir programs` typed; a new box labelled `programs` drops into the room. `ls` again shows `programs` in the list, highlighted.

**Beat 5: go in, come out**
- **ON-SCREEN TEXT:** "cd programs = go in · cd .. = come out"
- **NARRATION:** "C D programs. Change directory: walk into the folder. Look, the prompt changed. Now C D, space, dot dot. Two dots mean the folder above. The prompt is back home."
- **VISUAL:** `cd programs`; the prompt becomes `amina@laptop3:~/programs$` (corner: `PS C:\Users\Amina\programs>`); the pin moves into the `programs` box. Then `cd ..`; the pin moves back out and the prompt returns to `~$`.

**Beat 6: two safety rules**
- **ON-SCREEN TEXT:** "Never paste a stranger's command · No rm, no del in class"
- **NARRATION:** "Two rules. Never paste a command from a stranger. Type this for free data is a trick. And delete commands, R M and del, delete for ever, with no recycle bin. We don't use them in class."
- **VISUAL:** A WhatsApp-style message "Paste this for free data!" gets a big red cross. Then `rm` and `del` on keycap-style tags with a red cross; a recycle bin with "not here" over it.

### Scene 3 · Try it (about 30 s)

- **ON-SCREEN TEXT:** "Pause. pwd · mkdir programs · cd programs · pwd"
- **NARRATION:** "Pause the video. Open the terminal. On Windows, press the Windows key, type terminal, press enter. On Linux, press control, alt and T. Type P W D. Make the programs folder. Go into it. Type P W D again. Then press play."
- **VISUAL:** `PauseAndTry`, with `Keycap` Windows key and `Keycap` Ctrl + Alt + T. After play: the four commands and their outputs in `TerminalDemo`, ending with `/home/amina/programs`. A note: "File exists? Fine, carry on."

### Scene 4 · Check (about 20 s)

- **ON-SCREEN TEXT:** "You are in programs. How do you go back?"
- **NARRATION:** "You are in the programs folder. Which command takes you back to your home folder? A: C D programs. B: C D, space, dot dot. C: make dir. Five seconds."
- **Answers:** A: `cd programs` · B: `cd ..` **(correct)** · C: `mkdir`
- **After the countdown, NARRATION:** "B. Two dots mean the folder above. Then read the prompt to check where you are."
- **VISUAL:** `Quiz`; B green; the pin walks out of the `programs` box.

### Scene 5 · Recap (about 12 s)

- **ON-SCREEN TEXT:** "1. The prompt shows where you are · 2. pwd, ls, mkdir, cd · 3. Never paste a stranger's command"
- **NARRATION:** "Remember. The prompt shows where you are. P W D, L S, make dir and C D move you around. And never paste a command from a stranger."
- **VISUAL:** `Recap` card.

### Scene 6 · Next (about 5 s)

- **ON-SCREEN TEXT:** "Next: Same program, two ways"
- **NARRATION:** "Next video: the market calculator again, in Python, run from the terminal."
- **VISUAL:** `Closing` with the Scratch cat and a Python logo-free code panel side by side.

---

## 2.9 Same program, two ways

**Goal:** Learners see that the Python market calculator is the same program as the Scratch one, line by line, and run it in Thonny and from the terminal with `python market.py`.
**Outcomes:** PR3, PR11 · **Session:** 7, Python First Steps (warm-up); the file is first run in session 6 · **Script file:** `lessons/2-09-same-program-two-ways.ts`

### Scene 1 · Hook (about 13 s)

- **ON-SCREEN TEXT:** "Same song, new words."
- **NARRATION:** "You know a song in one language. Someone sings it in another language. The tune is the same. Only the words change. Today our market calculator gets new words."
- **VISUAL:** `AnalogyCard`: a singer, music notes; the speech bubble changes language but the notes stay the same.

### Scene 2 · Show (about 90 s)

**Beat 1: side by side**
- **ON-SCREEN TEXT:** "Scratch · Python"
- **NARRATION:** "On the left, the Scratch market calculator you built. On the right, three lines of Python. Same colours mean the same job."
- **VISUAL:** `BlocksToCode`: the Scratch blocks on the left; on the right the three Python lines type in:
  ```python
  kg = float(input("How many kg? "))
  price = float(input("Price per kg? "))
  print("Total:", kg * price)
  ```

**Beat 2: ask, and keep it in a tin**
- **ON-SCREEN TEXT:** "ask → input( ) · set kg → kg ="
- **NARRATION:** "Ask, how many kilos, becomes input. Set kay gee to answer becomes kay gee equals. The equals sign means put into the tin."
- **VISUAL:** The `ask` block and `input("How many kg? ")` glow in the same colour; then `set [kg] to (answer)` and `kg =` glow in a second colour. A `VariableJar` `kg` appears.

**Beat 3: one new word, float**
- **ON-SCREEN TEXT:** "float( ) = a number with a dot"
- **NARRATION:** "Only one word is new: float. Scratch quietly turns two point five into a number. Python waits for us to ask. Float means a number that can have a dot."
- **VISUAL:** `float(` and `)` highlighted around `input(...)`. A paper slip "2.5" turns into a blue number 2.5 as it passes through `float`.

**Beat 4: think and tell**
- **ON-SCREEN TEXT:** "say → print( )"
- **NARRATION:** "Kay gee times price is the same thinking. Say becomes print. Print shows the answer."
- **VISUAL:** `((kg) * (price))` and `kg * price` glow together; `say (join [Total: ] ...)` and `print("Total:", ...)` glow together.

**Beat 5: run it in Thonny**
- **ON-SCREEN TEXT:** "F5 = Run"
- **NARRATION:** "In Thonny, press F five. Type two point five, enter. One hundred and twenty, enter. Total: three hundred point nought. Scratch said three hundred. The point nought is there because we used float. Same amount."
- **VISUAL:** `MockWindow` styled as Thonny, `Keycap` F5. The Shell shows:
  ```
  How many kg? 2.5
  Price per kg? 120
  Total: 300.0
  ```
  `300` (Scratch bubble) and `300.0` side by side with an equals sign.

**Beat 6: run it from the terminal**
- **ON-SCREEN TEXT:** "python market.py"
- **NARRATION:** "Now the terminal. C D programs. Then python market dot p y. Use the tab key to finish the name. Same questions, same answer. Press the up arrow to run it again."
- **VISUAL:** `TerminalDemo`: `cd programs`, then `python mar` + `Keycap` Tab completes `python market.py`; the same three output lines. `Keycap` ↑ brings the command back. Corner note: "Linux: python3 · Windows: or py".

### Scene 3 · Try it (about 25 s)

- **ON-SCREEN TEXT:** "Pause. Run market.py: 4 kg at 50."
- **NARRATION:** "Pause the video. Run market dot p y from the terminal. Type four kilos at fifty per kilo. What does it print? Then press play."
- **VISUAL:** `PauseAndTry`. After play: `TerminalDemo` shows `How many kg? 4`, `Price per kg? 50`, `Total: 200.0`.

### Scene 4 · Check (about 20 s)

- **ON-SCREEN TEXT:** "Which Python line does the job of say?"
- **NARRATION:** "Which Python line does the same job as the Scratch say block? A: kay gee equals float of input. B: print, total, kay gee times price. Five seconds."
- **Answers:** A: `kg = float(input(...))` · B: `print("Total:", kg * price)` **(correct)**
- **After the countdown, NARRATION:** "B. Print tells the answer, like say. Input asks, like ask."
- **VISUAL:** `Quiz`; B green; the `say` block and the `print` line glow together.

### Scene 5 · Recap (about 10 s)

- **ON-SCREEN TEXT:** "1. Same program, new writing · 2. input asks, print tells · 3. F5 or python market.py"
- **NARRATION:** "Remember. You already knew this program. Only the writing changed. Run it with F five, or from the terminal."
- **VISUAL:** `Recap` card.

### Scene 6 · Next (about 5 s)

- **ON-SCREEN TEXT:** "Next: Variables and types"
- **NARRATION:** "Next video: what kind of thing is in each tin. Variables and types."
- **VISUAL:** `Closing` with four jars.

---

## 2.10 Variables and types

**Goal:** Learners can name the four basic types (string, integer, float, boolean), check a type with `type()`, and change text into a number with `int()`.
**Outcomes:** PR4 · **Session:** 7 (first part), 9 (types) · **Script file:** `lessons/2-10-variables-and-types.ts`

### Scene 1 · Hook (about 13 s)

- **ON-SCREEN TEXT:** "A paper slip, or real mangoes?"
- **NARRATION:** "A paper slip with twelve written on it is not twelve mangoes. You cannot eat the paper. Python sees the same difference. The kind of thing is called its type."
- **VISUAL:** `AnalogyCard`: a paper slip with "12" next to a basket of twelve mangoes.

### Scene 2 · Show (about 85 s)

**Beat 1: a jar with a label**
- **ON-SCREEN TEXT:** "goats = 12"
- **NARRATION:** "A variable is a labelled jar. Goats equals twelve means: take a jar, write goats on it, put twelve inside. Goats equals goats plus one: now the jar holds thirteen. The label stays. The thing inside changes."
- **VISUAL:** `VariableJar` `goats` fills with a blue 12, then 12 is lifted out and 13 drops in.

**Beat 2: four boxes, four types**
- **ON-SCREEN TEXT:** "str · int · float · bool"
- **NARRATION:** "Python has four basic types. A string is text, always in quotes, like Neema. An integer is a whole number, like twelve. A float is a number with a dot, like two point five. A boolean is only true or false."
- **VISUAL:** `TypeBoxes`: four boxes with shapes: a speech bubble (str), a whole mango (int), a cut mango (float), a tick and a cross (bool). Jars fly into them: `name` holding `"Neema"`, `goats` holding `12`, `price` holding `2.5`, `sold` holding `True`.

**Beat 3: ask Python the type**
- **ON-SCREEN TEXT:** "type( )"
- **NARRATION:** "Python can tell you the type. Print type of goat in quotes: class s t r, a string. Type of twelve: int. Type of two point five: float. Type of true: bool."
- **VISUAL:** Code panel with the four `print(type(...))` lines; the output appears line by line:
  ```
  <class 'str'>
  <class 'int'>
  <class 'float'>
  <class 'bool'>
  ```

**Beat 4: quotes make a string**
- **ON-SCREEN TEXT:** "\"12\" is a string"
- **NARRATION:** "Now twelve in quotes. It looks like a number, but it is a paper slip. Type says: string. And input always gives a string, even when the person types a number."
- **VISUAL:** A paper slip `"12"` tries to drop into the int box; it bounces off with a red flash and lands in the str box. Then `input()` hands over a paper slip.

**Beat 5: change the shape**
- **ON-SCREEN TEXT:** "int(\"12\") → 12"
- **NARRATION:** "To do maths, change the slip into a number. Int of twelve in quotes gives the whole number twelve. Float makes a number with a dot. S t r turns a number back into text."
- **VISUAL:** `TypeBoxes`: the slip `"12"` passes through an `int( )` machine and comes out as a blue 12 that drops into the int box. `print(int("12") + 1)` shows `13`.

### Scene 3 · Try it (about 25 s)

- **ON-SCREEN TEXT:** "Pause. Name the type: \"maize\" · 40 · 2.5 · True · \"40\""
- **NARRATION:** "Pause the video. Name the type of each one: maize in quotes, forty, two point five, true, and forty in quotes. Say it out loud or write it. Then press play."
- **VISUAL:** `PauseAndTry`. After play: each value drops into its box: string, integer, float, boolean, string. The last one gets a note: "quotes!".

### Scene 4 · Check (about 20 s)

- **ON-SCREEN TEXT:** "A person types 25 into input( ). What type?"
- **NARRATION:** "A person types twenty-five into input. What type does the program get? A: integer. B: string. C: boolean. Five seconds."
- **Answers:** A: "integer" · B: "string" **(correct)** · C: "boolean"
- **After the countdown, NARRATION:** "B. Input always gives a string. Use int, or float, to make it a number."
- **VISUAL:** `Quiz`; B green; a slip `"25"` comes out of `input()`.

### Scene 5 · Recap (about 10 s)

- **ON-SCREEN TEXT:** "1. Four types · 2. type( ) tells you · 3. input( ) gives a string"
- **NARRATION:** "Remember. String, integer, float, boolean. Type tells you which. Input always gives a string."
- **VISUAL:** `Recap` with the four `TypeBoxes` icons.

### Scene 6 · Next (about 5 s)

- **ON-SCREEN TEXT:** "Next: Text vs numbers in code"
- **NARRATION:** "Next video: what happens when you add text and numbers."
- **VISUAL:** `Closing` with `"1" + "1"`.

---

## 2.11 Text vs numbers in code

**Goal:** Learners can explain why `"1" + "1"` gives `11`, `1 + 1` gives `2`, and `"1" + 1` is a `TypeError`, and can fix it with `int()` or `str()`.
**Outcomes:** PR4, PR6 · **Session:** 7 (the `"1" + "1"` surprise), 9 (Station 2) · **Script file:** `lessons/2-11-text-vs-numbers.ts`

### Scene 1 · Hook (about 13 s)

- **ON-SCREEN TEXT:** "1 + 1 = 11?"
- **NARRATION:** "Put a paper slip with one next to another slip with one. What do you read? Eleven. Put one bean with one bean. You have two. Text joins. Numbers add."
- **VISUAL:** `AnalogyCard`: two paper slips side by side reading "11"; two beans together with a blue 2.

### Scene 2 · Show (about 85 s)

**Beat 1: text plus text joins**
- **ON-SCREEN TEXT:** "\"1\" + \"1\" → 11"
- **NARRATION:** "In Python, print one in quotes plus one in quotes. The answer is eleven. Both are text, so plus joins them."
- **VISUAL:** `TypeBoxes`: two speech-bubble slips slide together; output panel shows `11` in brown (text colour).

**Beat 2: number plus number adds**
- **ON-SCREEN TEXT:** "1 + 1 → 2"
- **NARRATION:** "Print one plus one, with no quotes. The answer is two. Both are numbers, so plus adds them."
- **VISUAL:** Two blue whole mangoes join; output `2` in blue.

**Beat 3: text plus number, an error**
- **ON-SCREEN TEXT:** "\"1\" + 1 → TypeError"
- **NARRATION:** "Now one in quotes plus one. Python stops with a type error: can only concatenate s t r, not int, to s t r. Concatenate means join. Python does not know: join or add? So it stops and asks you to choose."
- **VISUAL:** The slip and the mango bounce off each other. Red error line:
  ```
  TypeError: can only concatenate str (not "int") to str
  ```
  The word "concatenate" gets a label "= join".

**Beat 4: you choose**
- **ON-SCREEN TEXT:** "int(\"1\") + 1 → 2 · \"1\" + str(1) → 11"
- **NARRATION:** "You choose what you mean. To add, change the text into a number: int of one in quotes, plus one, gives two. To join, change the number into text: one in quotes plus s t r of one gives eleven."
- **VISUAL:** Two green fixes, one under the other, each with its output (`2` blue, `11` brown).

**Beat 5: the trap in input**
- **ON-SCREEN TEXT:** "input( ) gives text"
- **NARRATION:** "Here is the trap. The program asks for two numbers. You type one and one. It prints eleven, because input gives text. Wrap each input in int. Now one and one give two."
- **VISUAL:** Code panel with `add.py`: `a = input("First number: ")`, `b = input("Second number: ")`, `print(a + b)`, output `11`. Then `int(` and `)` are typed around both inputs; run again: `2`, green tick.

### Scene 3 · Try it (about 25 s)

- **ON-SCREEN TEXT:** "Pause. Guess first: print(\"5\" + \"3\") · print(5 + 3)"
- **NARRATION:** "Pause the video. Guess before you run. What does print five in quotes plus three in quotes show? And print five plus three? Then type them into Thonny and check. Press play."
- **VISUAL:** `PauseAndTry`. After play: `53` (brown, text) and `8` (blue, number).

### Scene 4 · Check (about 20 s)

- **ON-SCREEN TEXT:** "age = input(\"Your age? \") · print(age + 1) → ?"
- **NARRATION:** "Age equals input, your age. Then print age plus one. You type thirty. What happens? A: it prints thirty-one. B: a type error. Five seconds."
- **Answers:** A: "31" · B: "TypeError" **(correct)**
- **After the countdown, NARRATION:** "B. Age is text, and one is a number. Fix it with int of input. Then it prints thirty-one."
- **VISUAL:** `Quiz`; B green; the fix `age = int(input("Your age? "))` types in and the output becomes `31`.

### Scene 5 · Recap (about 10 s)

- **ON-SCREEN TEXT:** "1. Text + text joins · 2. Number + number adds · 3. Mixed → TypeError"
- **NARRATION:** "Remember. Text plus text joins. Number plus number adds. Mixing them is a type error. Use int or s t r to choose."
- **VISUAL:** `Recap` card.

### Scene 6 · Next (about 5 s)

- **ON-SCREEN TEXT:** "Next: Common errors"
- **NARRATION:** "Next video: the common errors, and how to fix each one."
- **VISUAL:** `Closing` with a friendly red error line.

---

## 2.12 Common errors and how to fix them

**Goal:** Learners recognise the common errors (`ZeroDivisionError`, `ValueError`, `NameError`, `IndentationError`) and the float surprise, say what each means, and know the fix.
**Outcomes:** PR6, PR8 · **Session:** 9, the Error Museum · **Script file:** `lessons/2-12-common-errors.ts`
**Visual note:** `TerminalDemo` runs each small program; only the last lines of each error are shown large, the rest of the traceback small and grey. Each error gets a museum frame (**new** `MuseumFrame`: a picture frame with a small name plate, used as each error's "exhibit"). The `TypeError` is in video 2.11, so it is only named here.

### Scene 1 · Hook (about 13 s)

- **ON-SCREEN TEXT:** "Welcome to the error museum."
- **NARRATION:** "A museum shows things so we can learn from them. Our museum shows errors. A programmer who has seen an error before is not afraid of it."
- **VISUAL:** `AnalogyCard`: a museum hall with empty frames on the walls. The frames fill with red error names.

### Scene 2 · Show (about 90 s)

**Beat 1: ZeroDivisionError**
- **ON-SCREEN TEXT:** "ZeroDivisionError: sharing among nobody"
- **NARRATION:** "The co-op shares three hundred kilos among its members. But members is zero. Zero division error: division by zero. You tried to share among nobody."
- **VISUAL:** `TerminalDemo` runs `share.py` (`total = 300`, `members = 0`, `print(total / members)`); last line `ZeroDivisionError: division by zero` in red. `MangoShare` shows a heap of sacks and no people: nobody to share with.

**Beat 2: the fix, check first**
- **ON-SCREEN TEXT:** "if members != 0:"
- **NARRATION:** "The fix: check before you divide. If members not equals zero, share. Else, print: no members, so we cannot share."
- **VISUAL:** The `if` / `else` lines type in; run again: `No members, so we cannot share.` in green.

**Beat 3: ValueError**
- **ON-SCREEN TEXT:** "ValueError: a word, not a number"
- **NARRATION:** "Int of five, written as a word. Value error: invalid literal for int. Int can only change digits into a number, not a word. Fix: type the digit five."
- **VISUAL:** `goats = int("five")`; last line `ValueError: invalid literal for int() with base 10: 'five'`. Fix `int("5")`, green.

**Beat 4: NameError**
- **ON-SCREEN TEXT:** "NameError: no tin with that name"
- **NARRATION:** "Goats equals twelve, then print goat, without the s. Name error: name goat is not defined. Did you mean goats? There is no tin with that label. Check the spelling, and the capitals."
- **VISUAL:** Last line `NameError: name 'goat' is not defined. Did you mean: 'goats'?`; the suggestion `'goats'` glows. A `VariableJar` labelled `goats` with a missing-letter jar `goat` fading away.

**Beat 5: IndentationError**
- **ON-SCREEN TEXT:** "IndentationError: push it in"
- **NARRATION:** "If goats is more than twenty, colon. Then print big herd, with no spaces in front. Indentation error: expected an indented block. The line after the colon must be inside the kraal. Push it in four spaces."
- **VISUAL:** Code with `print("Big herd")` against the left edge; error `IndentationError: expected an indented block after 'if' statement on line 2`. A kraal fence drawn round the line's place; the line slides in 4 spaces and turns green.

**Beat 6: the float surprise**
- **ON-SCREEN TEXT:** "0.1 + 0.2 → round( )"
- **NARRATION:** "Not an error, but a surprise. Nought point one plus nought point two gives nought point three, then many zeros, and a four. Computers keep some decimals a tiny bit wrong. For money, round to two places. Round gives nought point three."
- **VISUAL:** Output `0.30000000000000004` with the tail highlighted; then `print(round(0.1 + 0.2, 2))` gives `0.3`, green.

### Scene 3 · Try it (about 25 s)

- **ON-SCREEN TEXT:** "Pause. Make one error happen. Read it. Fix it."
- **NARRATION:** "Pause the video. Pick one error from the museum. Make it happen in Thonny on purpose. Read the last line out loud. Say what it means in your own words. Then fix it. Press play."
- **VISUAL:** `PauseAndTry` with the five museum frames as small pictures to choose from.

### Scene 4 · Check (about 20 s)

- **ON-SCREEN TEXT:** "average = total / count crashes. Fix?"
- **NARRATION:** "Average equals total divided by count. It crashes with a zero division error. What is the fix? A: check first, if count not equals zero. B: use round. Five seconds."
- **Answers:** A: `if count != 0:` **(correct)** · B: `round()`
- **After the countdown, NARRATION:** "A. Check before you divide. Round helps with long decimals, not with zero."
- **VISUAL:** `Quiz`; A green; the `if count != 0:` line types in above the division.

### Scene 5 · Recap (about 12 s)

- **ON-SCREEN TEXT:** "1. Read the error name · 2. Check before you divide · 3. Round money"
- **NARRATION:** "Remember. Every error has a name that tells you what went wrong. Check before you divide. And round money to two places."
- **VISUAL:** `Recap` with the museum frames shrinking into a row.

### Scene 6 · Next (about 5 s)

- **ON-SCREEN TEXT:** "Next: if, loops, lists"
- **NARRATION:** "Next video: we build market calculator version two."
- **VISUAL:** `Closing` with a growing receipt.

---

## 2.13 Python: if, loops, lists

**Goal:** Learners see market calculator v2 built line by line: a `while` loop until a blank line, a running total, a list, `try` / `except`, and an `if` that checks before dividing.
**Outcomes:** PR7, PR9 (and practice of PR6) · **Session:** 8 (if, loops, lists), 10 (market calculator v2) · **Script file:** `lessons/2-13-if-loops-lists.ts`
**Visual note:** a code panel on the left grows line by line; an output panel on the right shows the run, with a running-total box (**new** `RunningTotal`: a blue number that counts up each time a line adds to it, like a till). The code is the same `market2.py` as in session 10. Example prices only.

### Scene 1 · Hook (about 13 s)

- **ON-SCREEN TEXT:** "Tomatoes and onions and beans."
- **NARRATION:** "A real customer does not buy one thing. She buys tomatoes, and onions, and beans. Our market calculator must ask again and again, and add it all up."
- **VISUAL:** `AnalogyCard`: a customer's basket filling with three items; a till receipt growing.

### Scene 2 · Show (about 90 s)

**Beat 1: a loop that goes on**
- **ON-SCREEN TEXT:** "while True:"
- **NARRATION:** "While true, colon. A loop that goes on and on, like forever in Scratch. Inside, pushed in four spaces, ask: how many kilos?"
- **VISUAL:** Lines type in: `total = 0`, `while True:`, `    kg_text = input("How many kg? ")`. A kraal fence shows the pushed-in lines are inside the loop.

**Beat 2: stop on an empty line**
- **ON-SCREEN TEXT:** "if kg_text == \"\": break"
- **NARRATION:** "How does she say, that's all? She presses enter on an empty line. If kay gee text equals equals empty, break. Break means leave the loop now."
- **VISUAL:** `    if kg_text == "":` and `        break` type in. `FlowPath`: the loop arrow with an exit door labelled `break`.

**Beat 3: a running total**
- **ON-SCREEN TEXT:** "total = total + amount"
- **NARRATION:** "Turn the answer into a number, ask the price, and add the amount to the total. Two point five kilos at one hundred and twenty: three hundred. Three kilos at eighty: two hundred and forty. Total so far: five hundred and forty."
- **VISUAL:** Output panel runs; `RunningTotal` counts 0 → 300 → 540. The output shows `Total so far: 300.0` and `Total so far: 540.0`.

**Beat 4: a list**
- **ON-SCREEN TEXT:** "amounts = [ ] · amounts.append(amount)"
- **NARRATION:** "Amounts is a list, a row of tins. Append adds each item's money to the end of the row. Len of amounts counts the items."
- **VISUAL:** A row of jars grows: 300.0, 240.0, 300.0. `len(amounts)` shows a blue 3.

**Beat 5: no crash on a word**
- **ON-SCREEN TEXT:** "try: ... except ValueError:"
- **NARRATION:** "If she types two as a word, try and except catch the value error. The program says: please type a number, and continue goes back to ask again. No crash."
- **VISUAL:** `try:` / `except ValueError:` / `continue` lines glow. Output: `How many kg? two` then `Please type a number, like 2.5. Let's do that item again.`

**Beat 6: check before you divide**
- **ON-SCREEN TEXT:** "if total_kg > 0:"
- **NARRATION:** "At the end: the number of items, the total, and the average price per kilo. Eight hundred and forty divided by seven kilos is one hundred and twenty. But first, if total kay gee is more than zero. With no items, there is nothing to divide by."
- **VISUAL:** Output panel:
  ```
  Number of items: 3
  Total to pay: 840.0
  Average price per kg: 120.0
  ```
  A small check card: 300 + 240 + 300 = 840 · 2.5 + 3 + 1.5 = 7 · 840 ÷ 7 = 120, green tick.

### Scene 3 · Try it (about 25 s)

- **ON-SCREEN TEXT:** "Pause. Run market2.py with no items."
- **NARRATION:** "Pause the video. Run market two dot p y from the terminal. When it asks how many kilos, press enter straight away. Does it crash? Then press play."
- **VISUAL:** `PauseAndTry`. After play: `TerminalDemo` shows
  ```
  How many kg? 
  Number of items: 0
  Total to pay: 0
  No kg entered, so there is no average price.
  ```
  and a green "No crash".

### Scene 4 · Check (about 20 s)

- **ON-SCREEN TEXT:** "Which line notices \"that's all\"?"
- **NARRATION:** "Which line notices that the customer has finished? A: if kay gee text equals equals empty, then break. B: amounts dot append. Five seconds."
- **Answers:** A: `if kg_text == "": break` **(correct)** · B: `amounts.append(amount)`
- **After the countdown, NARRATION:** "A. An empty answer means that's all, and break leaves the loop."
- **VISUAL:** `Quiz`; A green; the exit door of the loop opens.

### Scene 5 · Recap (about 12 s)

- **ON-SCREEN TEXT:** "1. while + break · 2. A list keeps every item · 3. Check before you divide"
- **NARRATION:** "Remember. A while loop asks again and again, and break leaves it. A list keeps every item. And check before you divide."
- **VISUAL:** `Recap` card.

### Scene 6 · Next (about 5 s)

- **ON-SCREEN TEXT:** "Next: Reading any error message"
- **NARRATION:** "Next video: how to read any error message, step by step."
- **VISUAL:** `Closing` with an arrow pointing at a line number.

---

## 2.14 Reading any error message

**Goal:** Learners follow one routine for any error: read the last line, find the line number, look at that line (and the one above), fix it, run again.
**Outcomes:** PR8 · **Session:** 9 (How to read an error), 10 (fixing project bugs) · **Script file:** `lessons/2-14-reading-any-error.ts`
**Note for the video team:** do **not** use the final-check program (`goats_buggy.py`) in this video. Its bugs are the assessment.

### Scene 1 · Hook (about 12 s)

- **ON-SCREEN TEXT:** "An error is a note, not a shout."
- **NARRATION:** "Red writing is not the computer being angry. It is a note, like a note on the gate: gate is locked. It tells you what went wrong, and where."
- **VISUAL:** `AnalogyCard`: a farm gate with a paper note "Gate is locked"; it turns into a red error line.

### Scene 2 · Show (about 85 s)

**Beat 1: start at the bottom**
- **ON-SCREEN TEXT:** "1. Read the LAST line"
- **NARRATION:** "Here is a program. It asks your age and adds one. You type thirty, and it stops with an error. Read it from the bottom. The last line has the error's name, then what went wrong. Type error: can only concatenate s t r, not int, to s t r."
- **VISUAL:** Code panel `age.py`:
  ```python
  age = input("Your age? ")
  print(age + 1)
  ```
  The error appears:
  ```
  Your age? 30
  Traceback (most recent call last):
    File "age.py", line 2, in <module>
      print(age + 1)
            ~~~~^~~
  TypeError: can only concatenate str (not "int") to str
  ```
  A big number 1 and an arrow point at the last line.

**Beat 2: find the line number**
- **ON-SCREEN TEXT:** "2. Find the line number"
- **NARRATION:** "Go up. File age dot p y, line two. That is where Python stopped."
- **VISUAL:** Arrow 2 points at `line 2`; in the code panel, line 2 lights up yellow.

**Beat 3: the line and the marks**
- **ON-SCREEN TEXT:** "3. Look at the line. ^ points to the place."
- **NARRATION:** "Under it, Python shows the line itself. The small marks point to the exact place: the plus sign. Age plus one. Text plus a number."
- **VISUAL:** Arrow 3 at `print(age + 1)`, arrow 4 at `~~~~^~~`; the `+` glows.

**Beat 4: look one line up**
- **ON-SCREEN TEXT:** "Look one line up too"
- **NARRATION:** "Line two looks right. So look at the line above. Line one: input gives text, and we never changed it. Python stops where it trips. The mistake was made one line earlier."
- **VISUAL:** The yellow highlight moves up from line 2 to line 1; `input(...)` glows; a paper slip `"30"` drops into the `age` jar.

**Beat 5: fix, and run again**
- **ON-SCREEN TEXT:** "4. Fix it · 5. Run again"
- **NARRATION:** "Fix it: age equals int of input. Run again. It prints thirty-one. A new error? Good. You are one step closer."
- **VISUAL:** `int(` and `)` type in on line 1. Run: `Your age? 30`, `31`, green tick.

**Beat 6: errors in the terminal too**
- **ON-SCREEN TEXT:** "Spelling? Folder? File there?"
- **NARRATION:** "The terminal has notes too. No such file or directory? Ask three questions. Is the spelling right? Am I in the right folder? Is the file there?"
- **VISUAL:** `TerminalDemo`: `python market.py` from the home folder gives `python: can't open file '/home/amina/market.py': [Errno 2] No such file or directory`. Three icons: ABC (spelling), a folder with a pin (`pwd`), a list (`ls`). Then `cd programs`, ↑, Enter: it runs.

### Scene 3 · Try it (about 25 s)

- **ON-SCREEN TEXT:** "Pause. Find the line. Fix it."
- **NARRATION:** "Pause the video. Type this broken line into Thonny: print, open bracket, quote, hello, close bracket. No closing quote. Run it. Read the last line. Find the line number. Fix it. Press play."
- **VISUAL:** `PauseAndTry` with the line `print("Hello)`. After play: last line `SyntaxError: unterminated string literal (detected at line 1)`; the fix `print("Hello")` and the output `Hello`, green.

### Scene 4 · Check (about 20 s)

- **ON-SCREEN TEXT:** "Where do you start reading an error?"
- **NARRATION:** "Where do you start reading an error? A: the first line. B: the last line. C: in the middle. Five seconds."
- **Answers:** A: "The first line" · B: "The last line" **(correct)** · C: "The middle"
- **After the countdown, NARRATION:** "B. The last line says what went wrong. Then go up to find the line number."
- **VISUAL:** `Quiz`; B green; an arrow climbs from the bottom line of an error to the line number.

### Scene 5 · Recap (about 12 s)

- **ON-SCREEN TEXT:** "Last line → line number → the line (and the one above) → fix → run"
- **NARRATION:** "Remember. Read the last line. Find the line number. Look at that line, and the one above. Fix it, and run again."
- **VISUAL:** `Recap` with the five steps as a path of stepping stones.

### Scene 6 · Next (about 5 s)

- **ON-SCREEN TEXT:** "Next: build your own project"
- **NARRATION:** "That is the end of the programming videos. Now build your own project, and read every error."
- **VISUAL:** `Closing` with the market calculator, the goat calculator, the quiz and the stall profit as four small cards.
