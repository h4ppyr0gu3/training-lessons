# Drones: Simulators to Try

A crash in a simulator costs nothing. Learn there first, then fly a real drone with your trainer.

Facts checked on the publishers' pages in December 2026. Prices, sizes and rules change: check again before you install.

## 1. Which simulator?

**Start with fpv0.** If it does not run well, try Static Horizon.

| Name | What it teaches | Runs on | Cost | Needs internet? | How to start |
|---|---|---|---|---|---|
| **fpv0** (fpv0.com) | Stick control, hover, turns, gates. Angle and Acro modes | Browser on a phone or PC. At least 4 GB memory | Free, no account | To open it the first time. Install it from the browser (about 1.4 MB), then it works offline | Open **fpv0.com**. Choose **ANGLE** at the top |
| **Static Horizon** FPV Simulator (statichorizonfpv.com/simulator) | Stick control on a weak laptop. Angle and Acro modes | Windows, Linux, macOS. 4 GB memory, no separate graphics card | Free for personal use. A paid training centre should ask the author first (noncommercial licence) | To download (about 40–70 MB). Test offline before class | Download it for your system, start it, choose **Angle** |
| **FPV.SkyDive** (Steam) | Realistic FPV flying | Windows, macOS, Linux. 8 GB memory and a graphics card (GTX 650 class or better) | Free | To install with Steam. Test offline before class | Install Steam, search for the name, install |
| **Liftoff** and **Uncrashed** (Steam) | Realistic FPV flying and racing | A stronger PC. Check the Steam page | Paid: about US$15 and US$13 when checked | To buy and install. Test offline before class | Buy only if your PC meets the requirements |
| **djitellopy-sim** (Python library) | Your own Tello code, without a drone | A computer with Python 3.10 or newer | Free | To install | See section 2 |
| **ArduPilot SITL** in **Mission Planner** | Planning a mission with waypoints, on real flight code | Windows, stronger PC | Free | To install. It also downloads files when you start a vehicle, so run it once before class | See section 3 |

### Keys in fpv0

The two sticks on the screen use Mode 2: left stick = throttle and yaw, right stick = pitch and roll.

| Keys | Control |
|---|---|
| **W / S** | Throttle up / down |
| **A / D** | Yaw left / right |
| **↑ / ↓** | Pitch |
| **← / →** | Roll |
| **R** | Back to the start |
| **Esc** | Menu |

A key is only on or off. A stick can move a little. So a **USB controller**, or a **radio in joystick mode**, is better than keys.

## 2. Test your Tello code without a drone

1. Install, with internet:

   ```bash
   python -m pip install djitellopy-sim
   ```

2. Change **one line** of your program:

   ```python
   # Real drone:   from djitellopy import Tello
   from djitellopySim import Tello

   drone = Tello()
   drone.connect()
   drone.takeoff()
   drone.move_forward(100)
   drone.rotate_clockwise(90)
   drone.land()
   ```

3. Run the file. The drone flies in a window on your screen. The window closes after `land()`.
4. Before a real flight, change the line back, and do the full pre-flight checklist.

This is a small project by another author, not by the drone's maker. Try your program with it before class. A program that works in the simulator can still fail in a real room: a real drone drifts, and its battery runs down.

## 3. Fly a mission in Mission Planner

**SITL** means *software in the loop*: the real flight code runs on your computer and controls a pretend drone.

1. Open Mission Planner. Click the **Simulation** tab.
2. Choose the frame under **Model** first. If you skip this, you can get a plane.
3. Click the **multirotor**. Choose the **Stable** version if it asks.
4. Plan waypoints on the map. Send the plan to the pretend drone, and watch it fly.

## 4. Practice plan

Use **Angle mode** (self-levelling) for steps 1 to 5. Do each step **3 times without a crash** before the next one.

| Step | Do this | Clean when |
|---|---|---|
| 1 | Take off and hover for 30 seconds | The drone stays over the start |
| 2 | Fly a square | You stop at each corner |
| 3 | Fly a figure of eight | Both halves are about the same size |
| 4 | Land on a mark | The drone touches down on the mark, slowly |
| 5 | Nose-in: hover with the drone facing you | You correct the right way. Left and right look reversed |
| 6 | Only now: **Acro mode** | You can hover for 10 seconds |

In Acro, the drone does **not** go level when you centre the stick.

## 5. Practice log

| Date | Simulator | Mode | Step | Minutes | Crashes | Clean runs (3 needed) | What to fix |
|---|---|---|---|---|---|---|---|
| *example* 14/03 | fpv0 | Angle | 1 | 10 | 2 | ✓ ✓ ☐ | Smaller throttle moves |
| | | | | | | ☐ ☐ ☐ | |
| | | | | | | ☐ ☐ ☐ | |
| | | | | | | ☐ ☐ ☐ | |
| | | | | | | ☐ ☐ ☐ | |
| | | | | | | ☐ ☐ ☐ | |
| | | | | | | ☐ ☐ ☐ | |

> **Simulator skill is not permission to fly outside.** Check your own civil aviation authority's rules, and fly a real drone only with your trainer.
