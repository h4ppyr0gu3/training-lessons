# Session 3: How a Quadcopter Flies

**Time:** 75 minutes · **Group size:** 4 (perfect for the "human quadcopter") · **Real drone:** No (trainer may show one with props on, switched off) · **Outcomes:** DR3, DR7 (parts) · **Videos:** 12.3, 12.6 · **Handout:** [Controls & Safety Card](../handouts/controls-and-safety-card.md)

## Objectives

By the end, learners can:

1. **(DR7)** Name the main parts: frame, 4 motors, 4 propellers, battery, flight controller, camera.
2. **(DR3)** Say that two propellers spin **clockwise (CW)** and two spin **counter-clockwise (CCW)**, and why.
3. **(DR3)** Show with hands or a model how changing motor speeds makes the drone **climb, descend, turn (yaw), go forward/back (pitch) and sideways (roll)**.

## Materials

- One drone (switched off, battery out) to look at
- Paper/card, scissors, pins, drinking straws or sticks (for paper propellers/pinwheels)
- Chalk or tape to draw a big X on the floor
- 4 sheets with "1", "2", "3", "4" and arrows (CW ↻ / CCW ↺)
- Handout: `controls-and-safety-card.md` (controls side)

## Timed plan

| Time | Activity |
|---|---|
| 0–10 min | Birds and the wind: how do things fly? |
| 10–25 min | **Hands-on:** Make a paper propeller and feel the push |
| 25–35 min | Parts of a drone (pass it around) |
| 35–60 min | **Human quadcopter** game |
| 60–75 min | Check for understanding; homework |

## Trainer script

**Opening (birds):**
> "Watch a bird: a kite or a hawk over the fields. How does it go up? It flaps hard and pushes air down. How does it turn? It tips one wing down and the other up. How does it stop in one place? It flaps just enough to stay there.
> A drone has no wings that flap. It has **four spinning propellers**. Each one pushes air **down**, like the bird's wings. Air pushed down means the drone goes up."

**Propeller = winnowing:**
> "When you winnow maize or rice, you shake the basket and the wind blows the chaff away. A spinning propeller makes its own wind, pushing air down hard. Put your hand under a table fan: you feel the push."

**Why two spin each way:**
> "If all four propellers spun the same way, the drone body would start to spin the other way, like a top. Think of two people turning a big pot of ugali with a stick: if both stir the same way, the pot starts turning on the fire. If one stirs one way and one the other way, the pot stays still.
> So **two propellers spin clockwise and two spin counter-clockwise**. The ones on the same diagonal spin the same way. Each propeller is made for one direction: a CW prop on a CCW motor will push air **up**, and the drone will flip on take-off."

**How it moves (say slowly, use your hands as the drone):**
> "The flight controller is the drone's brain. It changes the speed of each motor hundreds of times a second.
> - **All four faster** → more push → **climb**. All four slower → **descend**. Same speed as weight → **hover**.
> - **Back two faster than front two** → nose dips → drone moves **forward**. That is **pitch**.
> - **Left two faster than right two** → drone tips right → moves **right**. That is **roll**.
> - **The two clockwise motors faster than the two counter-clockwise** → the body is pushed the other way, so the drone **turns on the spot to the left** (counter-clockwise), like turning your head. Speed up the counter-clockwise pair instead and it turns right. That is **yaw**. The two pairs no longer cancel out. (This is not like the ugali pot, which turns the same way as the stirring. A motor pushes its propeller one way, and the propeller pushes the drone body back the other way.).
> Like a bird: tip forward to fly forward, tip a wing to go sideways."

## Hands-on activity 1: Paper propeller (15 min)

1. Each pair cuts a square of paper (about a palm size).
2. Cut from each corner towards the middle, stopping halfway.
3. Fold every second point into the middle and push a pin through the middle into a straw or stick (a pinwheel).
4. Blow on it. Which way does it spin? Write CW or CCW on it.
5. Make a second one folded the **other way**. It spins the other way.
6. Hold both side by side and blow: they turn in opposite directions. "This is why we need two kinds of propeller."
7. Look at the real drone's propellers: find the marks (often a letter, a colour or a ring) that tell CW from CCW.

## Hands-on activity 2: Human quadcopter (25 min)

1. Draw a big X on the floor. Mark the front with "FRONT".
2. Four learners stand at the four ends. Each holds a number sheet:
   - **Front-left** and **back-right**: one direction (e.g. CW ↻)
   - **Front-right** and **back-left**: the other direction (CCW ↺)
   (This is a common layout; the exact numbering differs between flight controllers. We just learn the idea.)
3. Each "motor" shows speed with their arms: **arms down = slow**, **arms at shoulder = medium (hover)**, **arms up high = fast**. Motors that spin should also turn their hand in a small circle in their direction.
4. A fifth learner is the **flight controller**. The trainer or class gives commands; the flight controller tells each motor what to do. Then everyone checks.

| Command | Correct motor action |
|---|---|
| "Hover" | All four arms at shoulders |
| "Climb" | All four arms up |
| "Descend" | All four arms lower (not to the floor: that is a crash!) |
| "Forward" | Back two up, front two lower |
| "Backward" | Front two up, back two lower |
| "Move right" | Left two up, right two lower |
| "Move left" | Right two up, left two lower |
| "Turn left (yaw)" | The two CW motors up, the two CCW motors lower |
| "Turn right (yaw)" | The two CCW motors up, the two CW motors lower |

5. Swap roles until everyone has been a motor and the flight controller.
6. Bonus: "One motor stops!" (one learner sits). Ask: "What happens?" Answer: the drone tips and falls on that side. "That's why we check motors and props before every flight."

## Parts of a drone (show the real one, 10 min)

| Part | Job | Village comparison |
|---|---|---|
| Frame | Holds everything | The skeleton / the body of the cart |
| Motors (4) | Spin the propellers | The legs of the ox |
| Propellers (4) | Push air down | The bird's wings |
| Battery | Gives power | The food / the fuel |
| Flight controller | The brain: keeps it level, changes motor speeds | The cart driver |
| ESC (speed controllers) | Tell each motor how fast to go | The reins |
| Receiver / Wi-Fi | Hears the pilot's commands | The ears |
| Camera and sensors | See the world, keep it steady | The eyes |

(On a Tello some of these are hidden inside. On a kit drone in Session 7, we will see every part.)

## Unplugged fallback

Everything above is unplugged. No drone to show? Draw one on the board with the parts labelled.

## Check for understanding (with answers)

| Question | Answer |
|---|---|
| How many propellers spin clockwise on a quadcopter? | Two (the other two spin counter-clockwise) |
| Why not all the same way? | The body would spin the opposite way. Opposite pairs cancel this out |
| To go forward, which motors speed up? | The back two (the nose dips forward) |
| What is yaw? | Turning on the spot, left or right, like turning your head |
| What happens if you put a CW propeller on a CCW motor? | It pushes air the wrong way; the drone will flip or not lift |
| Who decides the motor speeds? | The flight controller (the brain), from the pilot's commands |
| Name three parts and their jobs. (DR7) | Any three: frame holds everything; motors spin the props; propellers push air down; battery gives power; flight controller is the brain; ESC tells each motor how fast; receiver hears the pilot; camera/sensors see |
| The CW pair spins faster. Which way does the drone turn? | The other way: counter-clockwise (to the left), because the two pairs no longer cancel out |

## Practice / homework

- Teach the human quadcopter to your family or children with 4 people. Can they "fly forward"?
- Watch birds for 5 minutes. Draw what a bird does to turn.

## Trainer tips

- The human quadcopter is noisy and fun. Keep it. Learners remember it much better than a diagram.
- Do not go deep into physics words. "Push air down" is enough.
- Always say the four words together with a body action: **throttle** (up/down arms), **yaw** (turn head), **pitch** (nod forward), **roll** (lean sideways). This prepares Session 4.
