# Session 1: The Robot Game

**Time:** 60-75 minutes · **Computer needed:** No · **Outcomes:** PR1 · **Handout:** [Programming Words and the Robot Game](../handouts/programming-words-and-robot-game.md)

## Objectives

By the end, learners can:
- Say what a program is: "exact steps for a machine".
- Give a "robot" a sequence of commands to reach a goal.
- Find and fix a mistake (a "bug") in a list of commands.

## Materials

- Masking tape or chalk to mark a 5x5 grid on the floor (squares about one big step wide). Outside on the ground with a stick also works.
- 1-2 cloths for blindfolds.
- An object as the "goal": a bucket, a jerrycan, a hat ("the borehole").
- Command cards (cut from paper, about 10 of each): **FORWARD**, **TURN LEFT**, **TURN RIGHT**, **PICK UP**. Draw an arrow on each so non-readers can use them: ↑ ↺ ↻ ✋.
- Flip chart and marker.

## Timed plan

| Time | Activity |
|---|---|
| 0-10 min | Warm-up: "The herd boy who does exactly what you say" |
| 10-25 min | Robot Game round 1: trainer is the robot, whole group gives commands |
| 25-45 min | Robot Game round 2: groups of 3-4, one robot, one programmer, one checker |
| 45-55 min | Bug hunt: fix a wrong set of cards |
| 55-65 min | Check for understanding |
| 65-75 min | Homework and close |

## Trainer script

**Warm-up (say this):**

> "Imagine you have a new herd boy. He is very strong but he has never been to your farm. He does **exactly** what you say, and nothing more. If you say 'take the goats to the water', he stands still, because he does not know where the water is. You must say: walk out of the gate, turn left, walk to the big tree, turn right, walk to the borehole.
>
> A computer is like this herd boy. It is very fast, it never gets tired, but it knows nothing. It only follows instructions. A list of exact instructions for a computer is called a **program**. The person who writes it is a **programmer**. Today, you are all programmers."

Ask: "What happens if you tell the herd boy 'turn' but not left or right?" (He does not know what to do. The computer also stops or does the wrong thing.)

**Introduce the commands:**

> "Our robot only understands four words. Not 'go there', not 'a little bit'. Only these:
> FORWARD means one step forward.
> TURN LEFT means turn on the spot, a quarter turn, to the left. No step.
> TURN RIGHT means the same to the right.
> PICK UP means pick up the thing in front of you.
> If you say anything else, the robot says 'ERROR' and stands still."

**Introduce sequence:**

> "The order matters. 'Put on shoes, then socks' is not the same as 'socks, then shoes'. The order of steps is called a **sequence**."

**Introduce bug:**

> "When a program has a mistake, we call it a **bug**. Finding and fixing it is called **debugging**. Every programmer makes bugs, every day. A bug is normal. Fixing it is the skill."

## Hands-on activity (step by step)

**Round 1: Trainer is the robot (whole group)**

1. Stand on a corner square of the grid, facing along one side. Put the goal (bucket) on another square.
2. Put on the blindfold (or close your eyes).
3. Learners call out commands one at a time. Do **exactly** what they say. If they say "go forward a bit", say "ERROR" in a robot voice. (This makes people laugh and learn.)
4. If you hit a wall or go off the grid, say "CRASH" and go back to the start.
5. When you reach the goal and say PICK UP, everyone claps.

**Round 2: Groups of 3-4**

1. Each group gets a set of command cards and a corner of the grid (or a grid drawn on the ground with a stick).
2. Roles:
   - **Programmer:** lays the cards in a line on the floor **before** the robot moves.
   - **Robot:** blindfolded, follows the cards as the checker reads them.
   - **Checker:** reads each card out loud and watches for bugs.
3. The trainer places the goal. The programmer writes the whole program with cards first. No changes while the robot moves.
4. Run the program. If the robot misses, the group finds the wrong card and fixes it. Run again.
5. Swap roles. Move the goal. Repeat until everyone has been programmer once.

**Bug hunt (whole group)**

On the flip chart, draw a 3x3 grid. Robot at bottom left, facing up. Goal at top right. Write this program:

```
FORWARD
FORWARD
TURN LEFT
FORWARD
FORWARD
PICK UP
```

Ask: "Where does the robot end?" (It turns left and walks off the grid: CRASH.) "Which card is the bug?" (TURN LEFT should be TURN RIGHT.)

## Unplugged fallback

This whole session is unplugged. If there is no space for a floor grid (rain, small room):
- Draw a 5x5 grid on paper for each group. Use a bottle top as the robot, with a pen mark showing which way it faces. Groups move the bottle top following the cards.

## Check for understanding

| Question | Answer |
|---|---|
| 1. What is a program? | A list of exact instructions for a computer (a machine) to follow. |
| 2. Why did the robot say "ERROR" when you said "go a bit forward"? | It only understands its fixed commands. "A bit" is not exact. |
| 3. What is a bug? | A mistake in a program. |
| 4. Practical: robot at the start facing up; goal is 2 squares up and 1 square right. Lay the cards. | FORWARD, FORWARD, TURN RIGHT, FORWARD, PICK UP |
| 5. Does the order of the cards matter? Why? | Yes. A different order sends the robot to a different place. This is the sequence. |

## Homework / practice

- Write (or draw with arrows) the steps to walk from your house to the nearest water point, as if for a stranger who knows nothing. Count the steps you need. Bring it next time.
- Write exact steps for a new helper to walk from your house to the market or the shop.

## Trainer tips

- Make the robot voice funny. Laughter helps people relax with a new subject.
- Insist on **exact** commands. Every time someone says "go there", say "ERROR". This is the most important lesson of the whole topic.
- Mix stronger and weaker readers. The arrows on the cards mean nobody needs to read.
- Do not use the word "algorithm" yet. Keep it simple: steps, program, bug.
- Keep the blindfold optional. Some adults are not comfortable; "close your eyes" or "walk backwards to the goal" works too.
