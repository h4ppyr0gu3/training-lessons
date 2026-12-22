# Session 6: Programming the Tello with Python

**Time:** 90 minutes · **Group size:** 3–4 per laptop · **Real drone:** Yes, indoors · **Outcomes:** DR6 (Python), DR5 · **Video:** 12.8 · **Handout:** [Pre-flight Checklist & Logbook](../handouts/preflight-checklist-and-logbook.md)

> **Before this:** learners can write and run a Python file in Thonny (Programming PR3–PR8) and use the **terminal** from **Programming session 6** ("The Terminal"): `cd` into a folder, run `python file.py`, stop with **Ctrl + C**, reuse a command with **↑** (PR11). Today they use all of it on a real drone. `def` and `csv.DictReader` are explained below for learners who have not met them in Efficient Code (Topic 11).

## Objectives

By the end, learners can:

1. **(DR6)** Connect a laptop to the drone's Wi-Fi and run a Python program that uses the `djitellopy` library, from the terminal.
2. **(DR6, DR2)** Read **telemetry** (battery, height) in code, and not fly if the battery is below 50%.
3. **(DR6)** Write a function `fly_square(side_cm)`, and use `try` / `finally` so the program always sends the command to land.
4. **(DR6)** Explain each line of their program in their own words.
5. **(DR5)** Do the pre-flight checklist and the logbook for a code flight, and read the logbook as a CSV file with Python.

## Materials

- Laptops with **Thonny** (Python 3) and **djitellopy** installed **before class, with internet** (see the overview: Thonny **Tools → Manage packages…**, or `pip install djitellopy` in the terminal). After joining the drone's Wi-Fi the laptop has no internet, so it cannot install anything then
- Starter files (below: `battery.py`, `square.py`, `logbook.csv`, `battery_report.py`) typed and saved before class on each laptop in a folder `drone-code` inside the learners' `programs` folder from Programming session 6
- Tello drone(s), charged batteries, spare props, prop guards on
- Flying area as in Session 5 (patterned floor, no fans, tape square)
- Paper drone and a floor grid (1 square = 50 cm) for the finger test
- Handout: [Pre-flight Checklist & Logbook](../handouts/preflight-checklist-and-logbook.md); the Terminal Cheat Sheet from Programming

## Timed plan

| Time | Activity |
|---|---|
| 0–10 min | Recap: blocks from last time. "Today the same, but in Python" |
| 10–25 min | Read the starter program together, line by line |
| 25–35 min | **Hands-on 1:** Battery check program from the terminal (no flying) |
| 35–65 min | **Hands-on 2:** Take off, square, land |
| 65–75 min | Challenge: change the mission |
| 75–90 min | Logbook as data; check for understanding |

## Trainer script

**Opening:**
> "Last time we used blocks. Today we write the same mission in Python. In Python we can do more: read data from the drone, make decisions with `if`, and handle errors. You already know Python and the terminal from Programming."

**The library:**
> "`djitellopy` is a **library**: code that other people wrote and shared. You have imported libraries before, like `csv`. This one sends commands to the Tello over Wi-Fi and waits for the answers."

**Client and server:**
> "Remember client and server from the Internet topic. Here the laptop is the client and the drone is the server. We send `takeoff`, the drone answers `ok`."

**Telemetry:**
> "The drone also sends data about itself many times a second: battery, height, tilt. This is called **telemetry**. `get_battery()` gives the battery in percent. `get_height()` gives the height in centimetres."

**Function:**
> "`def` gives a group of lines a name. That is a **function**. The name in brackets, `side_cm`, is a value we pass in. Nothing flies when Python reads the `def` lines. The drone moves only when we **call** the function: `fly_square(50)`."

**Units:**
> "The drone measures distance in **centimetres**. `move_forward(50)` means 50 cm, half a metre. The Tello will only take a move between **20 and 500** cm, in whole numbers. Turns are in **degrees**: 90 is a quarter turn, 360 is a full turn."

**Waiting:**
> "Each line waits for the drone to answer `ok` before the next line runs. So the moves happen one after another, never at the same time."

## Starter program 1: battery check (no flying)

Save as `battery.py` in the `drone-code` folder:

```python
from djitellopy import Tello

tello = Tello()          # make a drone object
tello.connect()          # open the link over Wi-Fi

battery = tello.get_battery()
print("Battery:", battery, "%")
print("Height:", tello.get_height(), "cm")
```

Steps:

1. Turn on the drone. On the laptop, join the Wi-Fi `TELLO-xxxxxx`.
2. Open the terminal (as in Programming session 6). Go into the folder: `cd programs`, then `cd drone-code`. Check with `ls` (Windows: `dir`) that you see `battery.py`.
3. Run it: `python battery.py` (Linux: `python3 battery.py`; Windows, if `python` does not work: `py battery.py`). Thonny's green **Run** button works too.
4. You should see your battery and height on the last lines, for example:

```
[INFO] tello.py - 129 - Tello instance was initialized. Host: '192.168.10.1'. Port: '8889'.
[INFO] tello.py - 438 - Send command: 'command'
[INFO] tello.py - 462 - Response command: 'ok'
Battery: 87 %
Height: 0 cm
```

> "The lines that start with `[INFO]` come from the library: 'I sent this, the drone said ok.' They are normal. Our own `print` lines come last. The height is 0 because the drone is on the ground." (The numbers after `tello.py` can be different on your laptop.)

5. If it waits about 20 seconds and then ends with a red error like `Command 'command' was unsuccessful for 4 tries`, check: Wi-Fi joined? Drone on? Another phone or laptop already connected to it? (Only one at a time.) Then press **↑** and **Enter** to run it again.

## Starter program 2: square mission

Save as `square.py`:

```python
from djitellopy import Tello


def fly_square(side_cm):
    for side in range(4):
        tello.move_forward(side_cm)
        tello.rotate_clockwise(90)
        print("Height:", tello.get_height(), "cm")


tello = Tello()
tello.connect()

battery = tello.get_battery()
print("Battery:", battery, "%")

if battery < 50:
    print("Below 50 %. Not flying.")
else:
    try:
        tello.takeoff()
        fly_square(50)
    finally:
        tello.land()
        print("Landed")
```

With 87% the program's own lines are below (the `[INFO]` lines come in between). The height is an example: your drone will show its own numbers.

```
Battery: 87 %
Height: 80 cm
Height: 80 cm
Height: 80 cm
Height: 80 cm
Landed
```

With 20% it prints this, and the drone stays on the ground:

```
Battery: 20 %
Below 50 %. Not flying.
```

> 50% to start and 30% to be on the ground are our class rules, to keep a safe margin. You can choose higher numbers, never lower. They are not numbers from the manufacturer.

**Line by line (say it, learners repeat it in their own language):**

| Line | Meaning |
|---|---|
| `from djitellopy import Tello` | Import `Tello` from the library |
| `def fly_square(side_cm):` | Define a function with one value, the side in cm |
| `for side in range(4):` | Repeat 4 times (4 sides of the square) |
| `tello.move_forward(side_cm)` | Fly forward; wait for `ok` |
| `tello.rotate_clockwise(90)` | Turn right a quarter turn |
| `tello.get_height()` | Telemetry: height in cm |
| `tello = Tello()` | Make a drone object called `tello` |
| `tello.connect()` | Open the link to the drone over Wi-Fi |
| `tello.get_battery()` | Telemetry: battery in percent |
| `if battery < 50:` | Below 50%: no-go |
| `try:` | Run these lines, and be ready for an error |
| `tello.takeoff()` | Go up and hover |
| `fly_square(50)` | Call the function: now it flies, 50 cm sides |
| `finally:` | Run these lines at the end, **even after an error or Ctrl + C** |
| `tello.land()` | Send the command to land |

**Why `try` / `finally`?** Without it, an error or Ctrl + C ends the program and nobody sends `land`. The drone stays in the air. With it, the program sends `land` before it stops.

## Hands-on steps (flying)

1. **Finger test on the floor**: walk the path with a paper drone while one person reads the code aloud.
2. **Pre-flight checklist** (handout), read aloud. The battery line in the code is part of the checklist, not instead of it.
3. Drone in the middle of the tape square, back to the pilot. Everyone behind the laptop.
4. Spotter: "Area clear." Pilot types `python square.py` in the terminal and presses **Enter**.
5. Keep a hand near the keyboard. **If something goes wrong**, the spotter shouts "LAND" and the pilot presses **Ctrl + C** once (as learned in Programming session 6). The square stops, and `finally` sends `land()`. Wait: do not press Ctrl + C again. Never grab near the props.
6. Watch the battery. Be on the ground by 30%.
7. After landing, logbook entry: write `Square 50 cm` in `task`.

After Ctrl + C a long message appears that ends in `KeyboardInterrupt`. That is normal: Python reports why it stopped.

> **Trainer: test your emergency plan before class.** Press Ctrl + C in the middle of a side, low, over a mat, and see how *your* drone reacts: it may finish the move first. `finally` cannot help if the laptop loses power, the terminal window is closed, or the Wi-Fi link breaks. A Tello that gets no commands for about 15 seconds lands by itself; other drones may behave differently. In the Tello app you can also press **Land**, but only if the phone is the device connected, so for code flights the laptop is the controller.

## Challenges (choose one per group)

Do the finger test again after every change. Check that the area is big enough.

**1. Change one number.** Fly `fly_square(80)`. How far does the drone travel? (4 × 80 = 320 cm.)

**2. Inspection line.** Fly forward 100 cm, turn 180°, fly back 100 cm, land. This is how a drone inspects a wall or a power line: out and back.
Hint: `tello.rotate_clockwise(180)`

**3. Rectangle.** Add `import time` as the first line, and add this function under `fly_square`. Then call `fly_rectangle(100, 50)` inside `try`, in place of `fly_square(50)`.

```python
def fly_rectangle(long_cm, short_cm):
    for lap in range(2):
        tello.move_forward(long_cm)
        time.sleep(2)
        tello.rotate_clockwise(90)
        tello.move_forward(short_cm)
        time.sleep(2)
        tello.rotate_clockwise(90)
```

Why `range(2)`? Each time round the loop flies one long side and one short side, so two times round makes the whole rectangle: 2 × (100 + 50) = 300 cm. Keep pauses short: a Tello with no command for about 15 seconds lands by itself.

**4. Reserve check.** Put these lines at the start of the loop in `fly_square`, before `move_forward`. `return` leaves the function, and then `finally` lands the drone.

```python
        if tello.get_battery() <= 30:
            print("Reserve reached")
            return
```

## The logbook as data (10 min, no drone needed)

> "One flight is one row. Many rows can answer a question: is battery B2 getting weak?"

The file `logbook.csv` uses the same ten columns as the handout. Example data for class:

```
date,pilot,spotter,drone,battery,place,start_time,minutes,task,notes
2026-01-14,Amina,Joseph,Tello 1,B1,Classroom,10:05,9.1,Hover test,None
2026-01-14,Joseph,Amina,Tello 1,B2,Classroom,10:30,9.0,Hover test,None
2026-02-11,Amina,Joseph,Tello 1,B1,Classroom,10:05,9.0,Hover test,None
2026-02-11,Joseph,Amina,Tello 1,B2,Classroom,10:25,8.4,Hover test,None
2026-03-11,Amina,Joseph,Tello 1,B1,Classroom,10:10,9.0,Hover test,None
2026-03-11,Joseph,Amina,Tello 1,B2,Classroom,10:30,7.5,Hover test,None
2026-03-12,Amina,Joseph,Tello 1,B2,Classroom,10:15,4,Square 50 cm,Drifted; added mat
2026-04-15,Amina,Joseph,Tello 1,B1,Classroom,10:05,8.9,Hover test,None
2026-04-15,Joseph,Amina,Tello 1,B2,Classroom,10:25,6.3,Hover test,Low battery early
```

Every `Hover test` is the same: hover from 100% down to 30%, then land. Only the same test can be compared.

1. Each group types its own flight from today as a new last line.
2. Save this as `battery_report.py` in the same folder:

```python
import csv

with open("logbook.csv", newline="") as f:
    rows = list(csv.DictReader(f))

times = []
for row in rows:
    if row["battery"] == "B2":
        if row["task"] == "Hover test":
            times.append(float(row["minutes"]))
            print(row["date"], row["minutes"], "min")

drop = (times[0] - times[-1]) / times[0] * 100
print("Drop:", round(drop), "%")
```

3. Run `python battery_report.py`. The output from the example data:

```
2026-01-14 9.0 min
2026-02-11 8.4 min
2026-03-11 7.5 min
2026-04-15 6.3 min
Drop: 30 %
```

| Line | Meaning |
|---|---|
| `csv.DictReader(f)` | Reads each line as a row with named values: `row["battery"]` |
| `float(row["minutes"])` | A CSV holds text; `float` makes a number |
| `times[0]`, `times[-1]` | The first and the last item in the list |

> "9.0 minutes in January, 6.3 in April. (9.0 − 6.3) ÷ 9.0 × 100 = 30 percent. Our class rule: 20 percent or more, stop using the battery and tell the trainer."

Ask: "Why is the 4-minute flight not in the list?" (It was a square, not a hover test.) Change `"B2"` to `"B1"` and run again: `Drop: 2 %`. B1 is healthy.

## Unplugged fallback

- Learners write the Python on paper. Then the **human drone**: one learner reads each line, another acts it out on a floor grid (1 square = 50 cm). Errors like `move_forward(5)` (too small: the Tello needs at least 20) or a missing `land()` become discussion points: "What happens if we forget to land?" (The program ends and the drone hovers, and a Tello lands by itself after about 15 seconds with no commands. Never rely on that: always write `land()`.)
- No drone but laptops: do the whole "logbook as data" part. Then run `battery.py` without a drone. After about 20 seconds it stops with a long red error. Read the **last line** first, as in Programming: `Command 'command' was unsuccessful for 4 tries`. It means: the laptop sent the command `command` and got no answer. Error messages are normal; learn to read them.

## Check for understanding (with answers)

| Question | Answer |
|---|---|
| What does `import` do? | Loads a library: code that other people wrote |
| What is telemetry? Give two examples from today. | Data the drone sends about itself: battery and height |
| Python reads `def fly_square(side_cm):`. Does the drone move? | No. It moves only when we call `fly_square(50)` |
| What does `finally` do? | Its lines run at the end, even after an error or Ctrl + C, so the program sends `land()` |
| What unit is `move_forward(50)`? | Centimetres (50 cm) |
| Why check the battery before `takeoff()`? | So the drone does not run out of power mid-mission. Below 50% we do not start; by 30% we are on the ground |
| What does `for side in range(4):` do here? | Repeats the move-and-turn 4 times to make a square |
| `move_forward(5)` gives an error. Why? | Too small. The Tello accepts 20 to 500 cm |
| How do you run `square.py` from the terminal? | `cd` into the `drone-code` folder, then `python square.py` (Linux `python3`) and Enter |
| The drone is heading for a wall. What does the pilot press? | Ctrl + C (then `finally` sends `land()`); the spotter shouts "LAND" |
| B2 flew 9.0 minutes, now 6.3 in the same test. What is the drop, and what do you do? | 30%. Stop using it and tell the trainer |
| Why can't the laptop download anything while flying? | It is joined to the drone's Wi-Fi, which has no internet |

## Practice / homework

- On paper: write a function `fly_triangle(side_cm)` (3 sides, turns of 120°).
- Add an `if` that prints "Good battery" when the battery is above 70.

## Trainer tips

- Install everything and run `battery.py` on **every** class laptop with a drone before the session.
- Only one device can control a Tello at a time. If the phone is still connected, the laptop will fail.
- Commands wait for the drone to finish. If a move fails (e.g. low battery, the drone can't see the floor, a number out of range), the program tries again, then stops with an error; `finally` sends `land()` first. Teach learners to stay calm and use the agreed emergency plan.
- If `takeoff()` itself fails, `land()` may fail too, and the red message shows two errors. Read the first one: it is the cause.
- Moves need whole numbers. `move_forward(50.0)` gives a `TypeError`.
- Indentation errors are the most common bug. Compare with last session: lines pushed in under `for` are the blocks inside the repeat block.
- If `python` is "not recognized" in the terminal, use the same fix as in Programming session 6 (`py` on Windows, `python3` on Linux, or Thonny's Run button).
