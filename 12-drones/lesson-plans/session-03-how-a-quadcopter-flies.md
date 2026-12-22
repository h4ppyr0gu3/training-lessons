# Session 3: How a Quadcopter Flies

**Time:** 75 minutes · **Group size:** 4 (perfect for the "human quadcopter") · **Real drone:** No (trainer may show one with props on, switched off) · **Outcomes:** DR3, DR7 (parts) · **Videos:** 12.3, 12.6 · **Handout:** [Controls & Safety Card](../handouts/controls-and-safety-card.md)

## Objectives

By the end, learners can:

1. **(DR7)** Name the main parts: frame, 4 motors, 4 propellers, battery, ESCs, flight controller, receiver, sensors. Say what happens when each one fails.
2. **(DR3)** Say that two propellers spin **clockwise (CW)** and two spin **counter-clockwise (CCW)**, and explain why with the word **torque**.
3. **(DR3)** Use the motor table to show how changing motor speeds makes the drone **climb, descend, turn (yaw), go forward/back (pitch) and sideways (roll)**.
4. **(DR3)** Describe the **control loop**: measure, compare, correct, repeat.

## Materials

- One drone (switched off, battery out) to look at
- Paper/card, scissors, pins, drinking straws or sticks (for paper propellers)
- Chalk or tape to draw a big X on the floor
- 4 sheets with "1", "2", "3", "4" and arrows (CW ↻ / CCW ↺)
- One laptop with Python 3 per group (or one for the trainer), for the control loop
- Handout: `controls-and-safety-card.md` (Side B)

## Timed plan

| Time | Activity |
|---|---|
| 0–10 min | Thrust, weight and hover, with numbers |
| 10–22 min | **Hands-on 1:** Paper propeller, then torque |
| 22–34 min | Parts, power path and signal path |
| 34–54 min | **Hands-on 2:** Human quadcopter |
| 54–65 min | **Hands-on 3:** The control loop in Python |
| 65–75 min | Check for understanding; homework |

## Trainer script

**Opening (thrust and weight):**
> "Four words today: **thrust**, **weight**, **torque**, **control loop**.
> A propeller pushes air down. The air pushes the propeller up. That upward push is **thrust**. **Weight** is the pull of the Earth on the drone.
> - Thrust greater than weight: the drone starts to climb.
> - Thrust less than weight: it starts to sink.
> - Thrust equal to weight: it can **hover**, which means stay at one height.
>
> A Tello weighs about 80 grams. In a hover, each of its four motors must lift a quarter of that. How much?" (80 ÷ 4 = **20 grams**.) "A 1 kg drone?" (1,000 ÷ 4 = **250 grams** each.)

For learners who like physics: weight in newtons = mass in kg × 9.8, so a 1 kg drone needs 9.8 N of thrust to hover, 2.45 N from each motor.

**Torque: why two spin each way:**
> "A **torque** is a turning force. The motor turns the propeller clockwise. At the same time, the propeller pushes back on the motor, and turns the body counter-clockwise. This is called the **torque reaction**.
> If all four propellers turned clockwise, the body would spin the other way all the time. So **two propellers spin clockwise and two spin counter-clockwise**. The two torques are equal and opposite, so they cancel.
> The propellers on the same diagonal spin the same way. Each propeller is made for one direction. A CW propeller on a CCW motor pushes air **up**, and the drone flips on take-off."

**How it moves (say slowly, use your flat hand as the drone):**
> "The pilot does not set the motor speeds. The **flight controller** does. It is a small computer. It sets a new speed for each motor hundreds of times a second."

| Move | Front left (CW) | Front right (CCW) | Back left (CCW) | Back right (CW) | Name |
|---|---|---|---|---|---|
| Climb | faster | faster | faster | faster | throttle up |
| Descend | slower | slower | slower | slower | throttle down |
| Forward | slower | slower | **faster** | **faster** | pitch |
| Backward | **faster** | **faster** | slower | slower | pitch |
| Right | **faster** | slower | **faster** | slower | roll |
| Left | slower | **faster** | slower | **faster** | roll |
| Turn left | **faster** | slower | slower | **faster** | yaw |
| Turn right | slower | **faster** | **faster** | slower | yaw |

(This is a common layout. Some drones use the opposite directions, so check the drone's manual. The motor numbers also differ between flight controller programs.)

> "Look for the pattern.
> - **Pitch:** the back pair lifts the back. The nose goes down. Now part of the thrust points forward, so the drone moves forward.
> - **Roll:** the same idea, left pair against right pair.
> - **Yaw:** the two CW motors speed up and the two CCW motors slow down. The torques no longer cancel. The body turns the other way: **left**. Total thrust stays the same, so the height stays the same."

## Hands-on 1: Paper propeller (12 min, with the torque talk)

1. Each pair cuts a square of paper (about a palm size).
2. Cut from each corner towards the middle, stopping halfway.
3. Fold every second point into the middle and push a pin through the middle into a straw or stick.
4. Blow on it. Which way does it spin? Write CW or CCW on it.
5. Make a second one folded the **other way**. It spins the other way.
6. Hold both side by side and blow: they turn in opposite directions. "This is why a drone needs two kinds of propeller."
7. Look at the real drone's propellers: find the marks (often a letter, a colour or a ring) that tell CW from CCW.

## Parts of a drone (show the real one, 12 min)

| Part | Job | What happens when it fails |
|---|---|---|
| Frame | Holds every part in its place | A cracked arm bends and shakes. The sensors read badly. The arm can break in flight |
| Motors (4) | Spin the propellers | One motor stops: that corner drops and the drone tumbles down |
| Propellers (4) | Push air down to make thrust | A crack causes shaking and less thrust. A broken blade is like a stopped motor |
| Battery | Gives power to everything | Low voltage: less thrust, the drone sinks. Empty: it falls |
| ESC (electronic speed controller) | Takes battery power and drives one motor at the speed it is told | Its motor stops, so the drone tumbles down |
| Regulator | Turns the battery voltage into a low, steady voltage (often 5 V) for the electronics | The flight controller switches off, and the drone falls |
| Flight controller | The computer: reads the sensors and sets the motor speeds | No corrections: the drone tips over and falls |
| Receiver (or Wi-Fi) | Receives the pilot's commands by radio | The signal is lost. The drone follows its **failsafe** setting: for example land, or fly back with GPS |
| IMU (gyroscope + accelerometer) | Measures turning and tilt | The flight controller corrects a tilt that is not there, and the drone flips |
| Barometer | Measures air pressure to estimate height | The height is wrong or slowly changes |
| GPS (larger drones) | Finds the position | The drone drifts with the wind, and automatic return does not work |
| Camera | Sends pictures | No picture. You must still fly by looking at the drone itself |

Draw two paths on the board:

```
POWER:   battery ──> ESCs ──> motors ──> propellers
         battery ──> regulator (5 V) ──> flight controller, receiver, sensors

SIGNAL:  transmitter ~~radio~~> receiver ──> flight controller ──> ESCs ──> motors
         IMU, barometer, GPS ──> flight controller
```

Ask: "The motors do not turn, but the lights are on. Which path do you check first?" (The flight controller, receiver and lights have power, so the regulator path works. Check the signal path, then the ESCs.)

(On a Tello, most of these are on one small board inside, and it has no GPS. On a kit drone in Session 7, we will see the parts one by one.)

## Hands-on 2: Human quadcopter (20 min)

1. Draw a big X on the floor. Mark the front with "FRONT".
2. Four learners stand at the four ends. Each holds a number sheet:
   - **Front-left** and **back-right**: CW ↻
   - **Front-right** and **back-left**: CCW ↺
3. Each "motor" shows speed with their arms: **arms down = slow**, **arms at shoulder = medium (hover)**, **arms up high = fast**. Motors also turn one hand in a small circle in their direction.
4. A fifth learner is the **flight controller**. The trainer or class gives commands; the flight controller tells each motor what to do. Then everyone checks with the motor table.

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

5. Swap roles until everyone has been a motor and the flight controller. (If the group is only four, the trainer is the flight controller first.)
6. Bonus: "One motor stops!" (one learner sits). Ask: "What happens?" Answer: that corner has no thrust, so the drone tips and falls on that side. "That's why we check motors and props before every flight."

## Hands-on 3: The control loop in Python (11 min)

> "How does a drone stay at one height in the wind? With a loop:
> 1. **Measure**: how high am I?
> 2. **Compare** with the target. The difference is called the **error**.
> 3. **Correct**: change the motor speeds.
> 4. Repeat, hundreds of times a second."

Learners type and run `hover.py`:

```python
target = 100
height = 0

for step in range(5):
    error = target - height
    height = height + 0.5 * error
    print(step + 1, height)
```

Output:

```
1 50.0
2 75.0
3 87.5
4 93.75
5 96.875
```

> "Each step removes half of the error. First the error is 100, so we add 50. Next the error is 50, so we add 25. The corrections get smaller as we get close to the target. The number 0.5 is called the **gain**."

Let them change one thing at a time:

- `target = 60`: the first height is 30.0.
- Gain `1.5`: the heights are 150.0, 75.0, 112.5, 93.75, 103.125. The drone passes the target and comes back, again and again. A gain that is too high makes a real drone shake.

This is a simple model. A real flight controller does not change the height directly. It changes the motor speeds, and it runs a loop like this for tilt and turning too.

## Unplugged fallback

No drone to show? Draw one on the board with the parts labelled. No laptop? Do the control loop on paper: one learner keeps `target`, one works out `error`, one writes the new `height`.

## Check for understanding (with answers)

| Question | Answer |
|---|---|
| A 600 g quadcopter hovers. How much does each motor lift? | 150 g (a quarter of the weight) |
| How many propellers spin clockwise on a quadcopter? | Two (the other two spin counter-clockwise) |
| Why not all the same way? | Torque reaction: the body would spin the opposite way. Two each way cancel out |
| To go forward, which motors speed up? | The back two (the nose goes down) |
| What is yaw? | Turning on the spot, left or right |
| What happens if you put a CW propeller on a CCW motor? | It pushes air the wrong way; the drone will flip or not lift |
| Who decides the motor speeds? | The flight controller, from the pilot's commands and the sensors |
| Name three parts, their jobs, and what happens when they fail. (DR7) | Any three from the parts table |
| The CW pair spins faster. Which way does the drone turn? | The other way: counter-clockwise (to the left), because the two torques no longer cancel out |
| What are the steps of the control loop? | Measure, compare with the target, correct, repeat |

## Practice / homework

- Teach the human quadcopter to four people. Can they "fly forward"?
- Change `hover.py` to start at `height = 40`. Work out the first three heights on paper, then run it. (Answer: 70.0, 85.0, 92.5.)

## Trainer tips

- The human quadcopter is noisy and fun. Keep it. Learners remember it much better than a diagram.
- Keep to the four words: thrust, weight, torque, control loop. Do not add more physics in this session.
- Always say the four control words together with a body action: **throttle** (up/down arms), **yaw** (turn head), **pitch** (nod forward), **roll** (lean sideways). This prepares Session 4.
