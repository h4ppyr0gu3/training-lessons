# Session 6: Programming the Tello with Python

**Time:** 90 minutes · **Group size:** 3–4 per laptop · **Real drone:** Yes, indoors · **Outcomes:** DR6 (Python), DR5 · **Video:** 12.8 · **Handout:** [Pre-flight Checklist & Logbook](../handouts/preflight-checklist-and-logbook.md)

> **Before this:** learners can write and run a Python file in Thonny (Programming PR3–PR8) and use the **terminal** from **Programming session 6** ("The Terminal"): `cd` into a folder, run `python file.py`, stop with **Ctrl + C**, reuse a command with **↑** (PR11). Today they use all of it on a real drone.

## Objectives

By the end, learners can:

1. **(DR6)** Connect a laptop to the drone's Wi-Fi and run a Python program that uses the `djitellopy` library, from the terminal.
2. **(DR6, DR2)** Read the battery level in code before flying, and not fly if it is too low.
3. **(DR6)** Write a program that takes off, flies a square with a `for` loop, and lands.
4. **(DR6)** Explain each line of their program in their own words.
5. **(DR5)** Do the pre-flight checklist and the logbook for a code flight, as for a stick flight.

## Materials

- Laptops with **Thonny** (Python 3) and **djitellopy** installed **before class, with internet** (see the overview: Thonny **Tools → Manage packages…**, or `pip install djitellopy` in the terminal). After joining the drone's Wi-Fi the laptop has no internet, so it cannot install anything then
- Starter files (below) typed and saved before class on each laptop in a folder `drone-code` inside the learners' `programs` folder from Programming session 6
- Tello drone(s), charged batteries, spare props, prop guards on
- Flying area as in Session 5 (patterned floor, no fans, tape square)
- Paper drone and a floor grid (1 square = 50 cm) for the finger test
- Handout: [Pre-flight Checklist & Logbook](../handouts/preflight-checklist-and-logbook.md); the Terminal Cheat Sheet from Programming

## Timed plan

| Time | Activity |
|---|---|
| 0–10 min | Recap: blocks from last time. "Today the same, but in Python" |
| 10–25 min | Read the starter program together, line by line |
| 25–40 min | **Hands-on 1:** Battery check program from the terminal (no flying) |
| 40–70 min | **Hands-on 2:** Take off, square, land |
| 70–80 min | Challenge: farm mission |
| 80–90 min | Logbook; check for understanding |

## Trainer script

**Opening:**
> "Last time we used blocks. Blocks are like speaking with pictures. Python is like writing a letter. The drone understands both. In Python we can do more: check the battery, make decisions with `if`, repeat with `for`. And you already know Python and the terminal from Programming."

**The library (a toolbox):**
> "When you repair a bicycle, you do not make your own spanner. You borrow the toolbox. `djitellopy` is a toolbox someone already made for the Tello. We say `import` to bring the toolbox in."

**Units:**
> "The drone measures distance in **centimetres**. `move_forward(50)` means 50 cm: about the length from your elbow to your fingertips. The Tello will only take a move between **20 and 500** cm. Turns are in **degrees**: 90 is a quarter turn, like turning from facing the road to facing the field."

**Waiting:**
> "Each line waits for the drone to say 'ok, done' before the next line runs. Like a cattle herder who waits for the whole herd to pass the gate before opening the next one."

## Starter program 1: battery check (no flying)

Save as `battery.py` in the `drone-code` folder:

```python
from djitellopy import Tello

tello = Tello()          # make a drone object
tello.connect()          # talk to the drone over Wi-Fi

battery = tello.get_battery()
print("Battery:", battery, "%")
```

Steps:

1. Turn on the drone. On the laptop, join the Wi-Fi `TELLO-xxxxxx`.
2. Open the terminal (as in Programming session 6). Go into the folder: `cd programs`, then `cd drone-code`. Check with `ls` (Windows: `dir`) that you see `battery.py`.
3. Run it: `python battery.py` (Linux: `python3 battery.py`; Windows, if `python` does not work: `py battery.py`). Thonny's green **Run** button works too.
4. You should see your battery number on the last line, for example:

```
[INFO] tello.py - 129 - Tello instance was initialized. Host: '192.168.10.1'. Port: '8889'.
[INFO] tello.py - 438 - Send command: 'command'
[INFO] tello.py - 462 - Response command: 'ok'
Battery: 87 %
```

> "The lines that start with `[INFO]` are the toolbox talking to us: 'I sent this, the drone said ok.' They are normal. Our own `print` is the last line." (The numbers after `tello.py` can be different on your laptop.)

5. If it waits about 20 seconds and then ends with a red error like `Command 'command' was unsuccessful for 4 tries`, check: Wi-Fi joined? Drone on? Another phone or laptop already connected to it? (Only one at a time.) Then press **↑** and **Enter** to run it again.

## Starter program 2: square mission

Save as `square.py`:

```python
from djitellopy import Tello

tello = Tello()
tello.connect()

battery = tello.get_battery()
print("Battery:", battery, "%")

if battery < 30:
    print("Battery too low. Change the battery. Not flying.")
else:
    tello.takeoff()

    for side in range(4):
        tello.move_forward(50)        # 50 cm forward
        tello.rotate_clockwise(90)    # quarter turn right

    tello.land()
    print("Mission complete")
```

With a full battery the last lines are `Battery: 87 %` and `Mission complete` (with `[INFO]` lines in between). With a low battery (for example 20%) it prints `Battery: 20 %` and `Battery too low. Change the battery. Not flying.` and the drone stays on the ground.

> The "30%" limit is our class rule to keep a safe margin. You can choose a higher number. It is not a number from the manufacturer.

**Line by line (say it, learners repeat it in their own language):**

| Line | Meaning |
|---|---|
| `from djitellopy import Tello` | Bring in the drone toolbox |
| `tello = Tello()` | Make a drone called `tello` |
| `tello.connect()` | Say hello to the drone over Wi-Fi |
| `tello.get_battery()` | Ask: how full is your battery? |
| `if battery < 30:` | If less than 30%, do not fly |
| `tello.takeoff()` | Go up and hover |
| `for side in range(4):` | Repeat 4 times (4 sides of the square) |
| `tello.move_forward(50)` | Fly forward 50 cm |
| `tello.rotate_clockwise(90)` | Turn right a quarter turn |
| `tello.land()` | Come down and stop |

## Hands-on steps (flying)

1. **Finger test on the floor**: walk the path with a paper drone while one person reads the code aloud.
2. **Pre-flight checklist** (handout), read aloud. The battery line in the code is part of the checklist, not instead of it.
3. Drone in the middle of the tape square, back to the pilot. Everyone behind the laptop.
4. Spotter: "Area clear." Pilot types `python square.py` in the terminal and presses **Enter**.
5. Keep a hand near the keyboard. **If something goes wrong**, the spotter shouts "LAND" and the pilot presses **Ctrl + C** to stop the program (as learned in Programming session 6). In the basic version the drone then just hovers; in the safer version below the program sends `land()`. Never grab near the props.
6. After landing, logbook entry: write "Python square" in "What we did".

**Safer version (use this once learners understand the basic one):** `try` / `finally` means "whatever happens, even an error or Ctrl + C, do the `finally` part".

```python
from djitellopy import Tello

tello = Tello()
tello.connect()

battery = tello.get_battery()
print("Battery:", battery, "%")

if battery < 30:
    print("Battery too low. Not flying.")
else:
    tello.takeoff()
    try:
        for side in range(4):
            tello.move_forward(50)
            tello.rotate_clockwise(90)
    finally:
        tello.land()
        print("Landed")
```

> **Trainer: test your emergency plan before class.** A Tello that gets no commands for about 15 seconds lands by itself; other drones may behave differently. Check how *your* drone behaves, so you can tell learners calmly what will happen. In the Tello app you can also press **Land**, but only if the phone is the device connected, so for code flights the laptop is the controller.

## Challenges (choose one per group)

**Farm: crop row check**
Fly forward 100 cm, turn 180°, fly back 100 cm, land. ("Look along one row of maize and come back.")
Hint: `tello.rotate_clockwise(180)`

**Farm: field corner check**
Fly a rectangle 100 cm by 50 cm (long side, short side, long side, short side), like walking round a small field. Pause 2 seconds at each corner to "look" at the crop. Use `import time` and `time.sleep(2)`.

```python
import time
from djitellopy import Tello

tello = Tello()
tello.connect()
print("Battery:", tello.get_battery(), "%")

tello.takeoff()
for side in range(2):
    tello.move_forward(100)
    time.sleep(2)
    tello.rotate_clockwise(90)
    tello.move_forward(50)
    time.sleep(2)
    tello.rotate_clockwise(90)
tello.land()
```

Why `range(2)`? Each time round the loop flies one long side and one short side, so two times round makes the whole rectangle. Keep pauses short: a Tello with no command for about 15 seconds lands by itself.

**Extra**: use `tello.move_up(30)` and `tello.move_down(30)` to "look over a tall maize row".

## Unplugged fallback

- Learners write the Python on paper. Then the **human drone**: one learner reads each line, another acts it out on a floor grid (1 square = 50 cm). Errors like `move_forward(5)` (too small: the Tello needs at least 20) or a missing `land()` become discussion points: "What happens if we forget to land?" (On a Tello, the program ends and the drone hovers, then lands by itself after about 15 seconds with no commands. Never rely on that: always write `land()`.)
- No drone but laptops: run `battery.py` without a drone. After about 20 seconds it stops with a long red error. Read the **last line** first, as in Programming: `Command 'command' was unsuccessful for 4 tries`. It means "I called the drone and nobody answered". Error messages are normal; learn to read them.

## Check for understanding (with answers)

| Question | Answer |
|---|---|
| What does `import` do? | Brings in a toolbox (library) someone else wrote |
| What unit is `move_forward(50)`? | Centimetres (50 cm) |
| Why check the battery before `takeoff()`? | So the drone does not run out of power mid-mission |
| What does `for side in range(4):` do here? | Repeats the move-and-turn 4 times to make a square |
| `move_forward(5)` gives an error. Why? | Too small. The Tello accepts 20 to 500 cm |
| How do you run `square.py` from the terminal? | `cd` into the `drone-code` folder, then `python square.py` (Linux `python3`) and Enter |
| The drone is heading for a wall. What does the pilot press? | Ctrl + C (the safer version then lands); the spotter shouts "LAND" |
| Why can't the laptop download anything while flying? | It is joined to the drone's Wi-Fi, which has no internet |

## Practice / homework

- On paper: write a Python program that flies a triangle (3 sides, turns of 120°).
- Add an `if` that prints "Good battery" when the battery is above 70.

## Trainer tips

- Install everything and run `battery.py` on **every** class laptop with a drone before the session.
- Only one device can control a Tello at a time. If the phone is still connected, the laptop will fail.
- Commands wait for the drone to finish. If a move fails (e.g. low battery, the drone can't see the floor, a number out of range), the program stops with an error and the drone keeps hovering. Teach learners to stay calm and use the agreed emergency plan. The safer version lands even then.
- Indentation errors are the most common bug. Show them with the Scratch analogy: "Blocks inside the repeat block = lines pushed in under `for`."
- If `python` is "not recognized" in the terminal, use the same fix as in Programming session 6 (`py` on Windows, `python3` on Linux, or Thonny's Run button).
