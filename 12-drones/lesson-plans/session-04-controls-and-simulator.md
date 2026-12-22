# Session 4: Controls and Simulator Practice

**Time:** 90 minutes · **Group size:** 3–4 per laptop · **Real drone:** No · **Outcomes:** DR4 · **Videos:** 12.4, 12.11 · **Handout:** [Controls & Safety Card](../handouts/controls-and-safety-card.md)

## Objectives

By the end, learners can:

1. **(DR4)** Name the four controls: **throttle, yaw, pitch, roll**.
2. **(DR4)** Show where each one is on the sticks in **Mode 2** (and know Mode 1 exists).
3. **(DR4)** Take off, hover, turn and land on a simulator (or in the stick drill).
4. **(DR4)** Explain with a top-view diagram why left and right look reversed when the drone faces you.
5. **(DR4)** Say what the sticks really set (targets for the flight controller), and the difference between self-levelling mode and rate mode.

## Materials

- Laptops with a drone simulator installed and tested (see below), 1 per group
- USB game controller or a radio transmitter that works as a PC joystick, if you have one (keyboard works in some simulators)
- Phones: some drone apps have a practice or simulator mode; check the app you plan to use
- Cardboard "transmitters" (a piece of card with two bottle caps as sticks) for the fallback
- Handout: `controls-and-safety-card.md`

> **Choosing a simulator** (checked December 2026; full table, practice plan and log in [Simulators to Try](../handouts/simulators-to-try.md), video 12.11):
>
> - **Start with fpv0** (fpv0.com): free, no account, runs in the browser on a phone or PC with 4 GB of memory. Choose **ANGLE** at the top: Acro is harder. Install it from the browser (about 1.4 MB) **before class**, and it then works offline. The on-screen sticks use Mode 2.
> - **Weak laptop, or no phone:** Static Horizon FPV Simulator (4 GB of memory, no separate graphics card; Windows, Linux, macOS). Free for personal use. Its licence is noncommercial, so a paid training centre should ask the author first.
> - **Stronger PC (8 GB and a graphics card):** FPV.SkyDive, free on Steam.
> - **To test Tello code without a drone:** `djitellopy-sim` (Python 3.10+), used with the Python session.
>
> Test on the class laptops, offline, before the session. A USB controller, or a radio in joystick mode, is better than keys. If nothing runs, the **stick drill** below teaches the same moves.

## Timed plan

| Time | Activity |
|---|---|
| 0–10 min | Four numbers: what the transmitter sends |
| 10–20 min | The four controls with our bodies |
| 20–30 min | Mode 1 and Mode 2; stick drill on cardboard transmitters |
| 30–75 min | **Hands-on:** Simulator challenges (rotate pilots every 5 min) |
| 75–90 min | Check for understanding; homework |

## Trainer script

**Opening (four numbers):**
> "In the Internet topic, a **client** sent a request and a **server** did the work. Here the **transmitter** in your hands sends, and the drone does the work. The transmitter sends four numbers, many times a second: one for each control. Two sticks, each moving two ways: four controls.
> The sticks do **not** set the motor speeds. They set **targets**: how far to tilt, how fast to turn, how fast to climb. The flight controller measures, compares and corrects until the drone matches the target. That is the control loop from Session 3."

**The four controls with the body (everyone stands, does the action, says the word):**
> "**Throttle**: up and down. Lift your arms up: more thrust, climb. Lower them: less thrust, go down.
> **Yaw**: turn on the spot. Turn your head left and right.
> **Pitch**: nose down or nose up. Nod your head forward: fly forward. Tip back: fly backward.
> **Roll**: tilt sideways. Lean your body left: slide left. Lean right: slide right."

Repeat in random order, faster: "Yaw!... Throttle up!... Roll right!... Pitch forward!"

**Mode 2 (most common; check your transmitter or app):**
> "**Left stick**: up/down is **throttle**, left/right is **yaw**.
> **Right stick**: up/down is **pitch**, left/right is **roll**.
> So the **left stick** controls *height and turning*, the **right stick** controls *where it goes*."

| Stick (Mode 2) | Control | Target it sets |
|---|---|---|
| Left, up/down | Throttle | How fast to climb or sink (on simple kit drones: how much total thrust) |
| Left, left/right | Yaw | How fast to turn, in degrees per second |
| Right, up/down | Pitch | How far to tilt forward or back, in degrees |
| Right, left/right | Roll | How far to tilt left or right, in degrees |

**Self-levelling mode and rate mode:**
> "In **self-levelling mode** (also called angle mode), let go of the right stick and the drone goes level by itself. In **rate mode** (also called acro mode), the stick sets how fast it rotates, and it does **not** level itself. We use self-levelling mode only."

Going level is not the same as stopping. Without GPS or a downward sensor, a level drone can still drift with the wind.

**Mode 1 (some pilots use it):**
> "In Mode 1 the **right** stick has throttle (and roll), and the **left** stick has pitch (and yaw). Same four controls, different hands. Choose one mode and always use it. In this class we use **Mode 2**." (Change this if your equipment uses Mode 1.)

**Orientation (draw the top view on the board):**

```
   Back towards you              Facing you

        front                       back
     L [drone] R                 R [drone] L
        back                        front

     L   YOU   R                 L   YOU   R
     same sides                  opposite sides
```

> "**Orientation** means which way the nose points. The drone always uses **its own** left and right. When its back is towards you, its right is your right. When it faces you, its right is on **your left**. So you push roll right, and from where you stand it moves left. Pitch looks reversed too: push forward, and it comes **towards you**. For now, always keep the drone's **back** towards you."

## Stick drill (10 min, everyone)

Each learner holds a cardboard transmitter (or just two thumbs in the air). The trainer calls; learners move the correct thumb.

| Trainer says | Mode 2 action |
|---|---|
| "Take off" | Left thumb slowly up |
| "Hover" | Left thumb to middle (on drones that hold their height) |
| "Turn right" | Left thumb right |
| "Forward" | Right thumb up |
| "Slide left" | Right thumb left |
| "Back" | Right thumb down |
| "Land" | Left thumb slowly down |

Partners check each other. Then the trainer goes faster.

## Hands-on: Simulator challenges (45 min)

Groups of 3–4 around a laptop. **Roles:** Pilot, Coach (reads the challenge, watches), Timer, Logbook keeper. Rotate every 5 minutes.

Set the simulator to a self-levelling mode (often called "angle", "beginner", "stabilised" or "GPS" mode). Each challenge must be done 3 times before moving on.

1. **Take off and hover**: climb to about head height and hold still for 10 seconds. Land gently.
2. **Up and down**: climb, stop, descend, stop, land. Smooth, not jumpy.
3. **Yaw square**: hover and turn 90° four times, back to the start.
4. **Forward and back**: fly forward to an object, stop, fly back, land at the start.
5. **Box**: forward, slide right, back, slide left. Land on the start.
6. **Nose-in (bonus)**: turn the drone to face you and fly the box again. Notice that left/right and forward/back look reversed.

Logbook keeper writes: pilot name, challenge number, time, crashes, a note ("drifted left").

> **Crash in the simulator = good learning.** Say: "A crash here costs nothing. Write down what happened, then try again." The log is data: which challenge has the most crashes?

## Unplugged fallback

- Stick drill (above) for longer, with partners.
- **Paper drone on a floor grid**: draw a 5×5 grid. One learner holds a paper drone with an arrow for the nose. Another calls Mode 2 stick moves ("right stick up", "left stick right"); the first moves the paper drone one square or turns it 90°. Score: reach the target square without "crashing" into a drawn tree.
- Turn the paper drone to face the pilot and repeat: they see left and right change sides.

## Check for understanding (with answers)

| Question | Answer |
|---|---|
| In Mode 2, which stick makes the drone go up? | Left stick, pushed up (throttle) |
| What is yaw? Which stick in Mode 2? | Turning on the spot; left stick left/right |
| You want to slide sideways to the right. Which control? | Roll, right stick pushed right (Mode 2) |
| The drone faces you. You push right. Which way does it go from where you stand? | To your left (its right) |
| What do the sticks set: motor speeds or targets? | Targets. The flight controller sets the motor speeds |
| You let go of the right stick in self-levelling mode. What happens? | The drone goes level by itself (in rate mode it would keep its tilt) |
| How do you land? | Slowly bring the throttle down until it touches the ground, then down fully |

## Practice / homework

- 5 minutes of thumb drill every day (ask someone to call the commands).
- If you have a phone app with a practice mode, use it. No real flying at home.

## Trainer tips

- Many beginners push the throttle too hard. Tell them: "Small and slow. Move the stick a few millimetres, then wait and look."
- Learners from gaming backgrounds may be fast but careless. Pair them with careful learners.
- Check the simulator's mode setting matches your real drone's controls (Mode 1 or 2).
- Some laptops are too slow for 3D simulators. Test on the actual class laptops, not your own.
