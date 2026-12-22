# Drones: Course Overview (Trainer)

> **Safety first, flying second.** Nobody touches a real drone until they have passed Session 1 (law and safety) and Session 2 (battery safety).

**Topic 12 of the course** · **9 sessions** · about **12.5 hours** of class time (3 × 75 min + 6 × 90 min), plus practice sessions · **Videos:** 12.1–12.11

## Objective

Learners fly safely and legally, explain how a quadcopter flies and is controlled, program one in Python, and can build, test and maintain a basic quadcopter for real work.

## Who this is for

Adults who have finished **Programming** (Topic 2). They can run a Python file from Thonny and from the terminal. Most have an Android phone. This is the last topic of the course, so it uses technical words, numbers and code, not the everyday comparisons of the early topics. Only Programming is required, but learners get more from it at the end.

## Prerequisites (before this)

| Needed for | What the learner must already do | From |
|---|---|---|
| Sessions 1–4, 7, 8 | Nothing extra: these sessions are mostly unplugged | |
| Session 5 (blocks) | Sequence, `repeat`, `wait` in Scratch | Programming PR2, PR10 |
| Session 6 (Python) | Write, save and run a `.py` file with `print`; use `if`, `for` and `range`; read an error message | Programming PR3–PR8 |
| Session 6 (Python) | Use the **terminal**: open it, `cd` into a folder, run `python file.py`, stop a program with **Ctrl + C**, reuse a command with **↑** | Programming PR11 (Programming **session 6**, "The Terminal") |
| Session 5 | Join a Wi-Fi network and open an app on an Android phone | Computer Basics |

## Outcomes: what learners can DO at the end

| Code | Outcome | Taught in | Checked in |
|---|---|---|---|
| DR1 | Follow safety and the law: registration with the national civil aviation authority, no-fly zones, line of sight, privacy | S1 (S5, S9 again) | S9 station 1; S1 check |
| DR2 | Charge, store and inspect LiPo batteries safely, and act on a puffed or burning battery | S2 (S5–S9 again) | S9 station 2; S2 check |
| DR3 | Explain how changing four motor speeds makes a quadcopter climb, turn, tilt and move | S3 | S9 station 3; S3 check |
| DR4 | Use throttle, yaw, pitch and roll in a simulator, then on a trainer drone | S4 (simulator), S5 (trainer drone) | S9 station 4; S4 and S5 checks |
| DR5 | Complete a pre-flight checklist and keep a logbook every flight | S5, S6, S9 | S9 stations 4 and 6 |
| DR6 | Program a trainer drone (e.g. Tello) with blocks and with Python | S5 (blocks), S6 (Python) | S9 station 5; S5 and S6 checks |
| DR7 | Name the parts and build a quad from a kit, with props-off testing | S3 (parts), S7 (build) | S7 check; S9 station 7 |
| DR8 | Plan a drone mission for real work (mapping, inspection, agriculture, search and rescue), and know that spraying needs special licensing | S9 | S9 mission plan (spraying trick card); S9 check |
| DR9 | Explain what FPV is, choose the right kind of drone for a job, and practise in a simulator | S8 (S4 simulator) | S8 check |

**Key words:** quadcopter, propeller (CW/CCW), throttle, yaw, pitch, roll, flight controller, ESC, LiPo, line of sight, no-fly zone.

## Sessions (9 × 75–90 minutes)

| # | Session | Outcomes | Main activity | Real drone? | Videos |
|---|---|---|---|---|---|
| 1 | [Safety and the law](session-01-safety-and-the-law.md) | DR1 | Map game: where can we fly? | No | 12.1 |
| 2 | [LiPo battery safety](session-02-lipo-battery-safety.md) | DR2 | Battery inspection station | Batteries only | 12.2 |
| 3 | [How a quadcopter flies](session-03-how-a-quadcopter-flies.md) | DR3, DR7 (parts) | Human quadcopter + paper propellers | No | 12.3, 12.6 |
| 4 | [Controls and simulator](session-04-controls-and-simulator.md) | DR4 | Simulator or "stick drill" practice | No | 12.4, 12.11 |
| 5 | [First flights and block coding (Tello)](session-05-programming-tello-blocks.md) | DR4, DR5, DR6 | Pre-flight check, hover, block mission | Yes (small, indoor) | 12.5, 12.8 |
| 6 | [Programming the Tello with Python](session-06-programming-tello-python.md) | DR6, DR5 | Square mission in Python, run from the terminal | Yes | 12.8 |
| 7 | [Building a quad from a kit](session-07-building-a-quad-kit.md) | DR7 | Assemble, solder (trainer-led), props-off test | Kit, props off | 12.6, 12.7 |
| 8 | [FPV and other drones](session-08-fpv-and-other-drones.md) | DR9 | Compare drone types; Angle and Acro in a simulator | No | 12.10 |
| 9 | [Uses, maintenance and the logbook](session-09-uses-maintenance-logbook.md) | DR8, DR5 + final check of all | Plan a real mission; final practical | Yes (optional) | 12.9 |

If time is short: Sessions 1–6 are the core. Session 7 can be a trainer demonstration only (DR7 is then checked with the card game and parts naming).

Add one **practice session** per week with no new material: stick drill, checklist practice, redo the Python square.

## Materials and equipment (cost-conscious)

Prices change and differ by country. **Check local prices and what is legal to import/own in your country before buying.**

### Must have

| Item | How many | Notes |
|---|---|---|
| Printed handouts (3 sheets) | 1 per learner | See the `handouts/` folder: [controls and safety card](../handouts/controls-and-safety-card.md), [LiPo battery safety](../handouts/lipo-battery-safety.md), [pre-flight checklist and logbook](../handouts/preflight-checklist-and-logbook.md) |
| Cards, string, chalk, paper, markers | A box | For unplugged activities |
| Paper/card propeller templates, pins, drinking straws | 1 per pair | Session 3 |
| Laptop | 1 per 3–4 learners | Thonny (Python 3) + `djitellopy` installed **before** class |
| Small indoor trainer drone (e.g. DJI/Ryze Tello or similar) | 1 per group, if possible; 1 for the class at minimum | Light, prop guards, programmable over Wi-Fi |
| Spare batteries for the trainer drone | 3+ per drone | So flying does not stop while charging |
| Spare propellers + prop guards | 1 set per drone | They break often. This is normal |
| LiPo-safe charging bag(s) | 1 per charging station | Fire-resistant bag |
| Metal bucket of dry sand | 1 | For battery emergencies |
| Fire extinguisher (check type with local fire service) | 1 | Know where it is |
| First aid kit | 1 | Cuts from propellers |
| Safety glasses | 1 per person near a flying or powered drone | |

### Nice to have

| Item | Notes |
|---|---|
| Game controller (USB) for simulator | Makes simulator practice feel like a real transmitter |
| Radio transmitter that can plug into a PC as a joystick | Many hobby radios can; check the model |
| Quadcopter kit (frame, motors, ESCs, flight controller, receiver, props) | One kit for the class is enough |
| Soldering station, solder, flux, helping hands, fume fan | Trainer-supervised only |
| Smoke stopper (fuse/bulb for first power-up) | Protects new builds |
| Multimeter | Checks for short circuits |
| A camera drone for demonstrations | Trainer only, outdoors, legally flown |

### Software (free first)

- **Thonny** (Python 3) and the **terminal**, as in Programming. Install the drone library **with internet, before class**, because the laptop loses internet when it joins the drone's Wi-Fi:
  - in Thonny: **Tools → Manage packages…**, search `djitellopy`, click **Install**; or
  - in the terminal: `pip install djitellopy` (Windows: `py -m pip install djitellopy`; Linux: `python3 -m pip install djitellopy`).
  - It also installs helper libraries for the drone's camera (NumPy, OpenCV, PyAV, Pillow), so it is a large download. Do it once per laptop, or copy the installers on the offline USB stick.
- **Tello app** or **Tello EDU app** (block coding) on Android; **DroneBlocks** is another block-coding option. Check current availability in your app store.
- **Simulator**: start with fpv0 (fpv0.com), which is free and runs in the browser. The full list, with computer needs and a practice plan, is in [Simulators to Try](../handouts/simulators-to-try.md). If none works on your laptops, use the stick-drill fallback in Session 4.
- **Betaflight Configurator** or **ArduPilot Mission Planner / QGroundControl** (free) for the kit build.

## Assessment (from "How we check")

**The main check** is a supervised practical, done at the end of Session 9:

1. the **pre-flight checklist**, out loud;
2. a **short flight pattern**: take off, a small square, land. Either flown with the sticks (Tello app) or the same pattern run as a **Python program**;
3. a **battery inspection**;
4. a **logbook entry**.

The trainer can say "LAND!" and take over at any time. The stations below cover the rest of the outcomes. Learners may answer in their own language.

| Station | Task | Pass when the learner... | Codes |
|---|---|---|---|
| 1 | Where can we fly? | Marks 3 no-fly places on a map (airport, restricted site, crowd) and says where to find the official rules | DR1 |
| 2 | Battery check | Inspects 3 batteries (or cards) and correctly sets aside a damaged/puffed one; says what to do if one smokes | DR2 |
| 3 | How it flies | Uses hands or a model to show climb, turn, forward, and says which motors speed up | DR3 |
| 4 | Pre-flight check and fly | Completes the checklist out loud without missing a step, then takes off, flies a small square (forward, turn 90° four times), and lands inside a marked square | DR4, DR5 |
| 5 | Code | Runs a program (Python, or blocks) that takes off, flies a square and lands, and explains each line or block | DR6 |
| 6 | Logbook | Fills in a logbook entry correctly | DR5 |
| 7 | Parts | Names 6 parts of a quad (on the kit or the cards) with their jobs, and says why props are off on the bench | DR7 |
| — | Mission plan (group) | The group plan shows uses, limits and the right answer to the spraying card | DR8 |

## Tick-sheet (one row per learner)

Tick only when the learner **showed** it. Write the date.

| Learner | DR1 law | DR2 battery | DR3 how it flies | DR4 controls | DR5 checklist + logbook | DR6 code (blocks / Python) | DR7 parts + build | DR8 missions | DR9 FPV |
|---|---|---|---|---|---|---|---|---|
| | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ / ☐ | ☐ | ☐ |
| | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ / ☐ | ☐ | ☐ |
| | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ / ☐ | ☐ | ☐ |
| | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ / ☐ | ☐ | ☐ |
| | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ / ☐ | ☐ | ☐ |
| | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ / ☐ | ☐ | ☐ |

## Common difficulties and what to do

| Difficulty | What helps |
|---|---|
| Fear of breaking the drone | Say: "Propellers are consumable parts: they wear out and we replace them." Start with prop guards and low height |
| Mixing up yaw and roll | Hands-on: yaw = turning your head; roll = leaning your body sideways. Repeat often |
| Left/right confusion when drone faces the learner | Always start with the drone's back facing the pilot. Practise "nose-in" only much later |
| Laptop has no internet after joining drone Wi-Fi | Normal. Install everything first. Explain the drone *is* the Wi-Fi |
| Python program says "unsuccessful" or waits a long time | The laptop is not on the drone's Wi-Fi, the drone is off, or a phone is still connected. Fix and run again with **↑** and **Enter** |
| `IndentationError` in the square program | "Lines inside the `for` are pushed in, like blocks inside the repeat block" |
| Drone drifts indoors | Small drones use a downward camera: needs good light and a patterned floor (put a mat or newspaper down). No flying over shiny or plain floors |
| Low reading level | Use the picture/table handouts; say steps out loud; pair strong readers with others |
| Wanting to fly outside or over neighbours | Go back to Session 1 rules. Outdoor flying only with the trainer, in a legal place |
| Battery runs out quickly | Rotate batteries; plan "ground jobs" (checklist, logbook, code) while charging |

## Safety rules for the whole topic

1. One drone in the air per space, one pilot per drone, one **spotter** watching the room.
2. Everyone stands **behind** the pilot. Nobody walks under or in front of a flying drone.
3. Batteries are charged only in a LiPo bag, never left alone.
4. Propellers OFF for any work on the bench.
5. Trainer can shout **"LAND!"** at any time and the pilot lands at once.
