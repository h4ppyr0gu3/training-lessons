# Session 7: Building a Quadcopter from a Kit

**Time:** 90 minutes (can be split into two sessions) · **Group size:** whole class around one kit, or 4–5 per kit · **Real drone:** Kit, **propellers OFF** the whole session · **Outcomes:** DR7 · **Videos:** 12.6, 12.7 · **Handout:** [Pre-flight Checklist & Logbook](../handouts/preflight-checklist-and-logbook.md) (build checklist)

> If you have no kit, run this as a demonstration with pictures and the unplugged activity. Soldering is **trainer-led**; learners only solder after practising on scrap wire with supervision.

## Objectives

By the end, learners can:

1. **(DR7)** Name each part of a kit quad and say its job: frame, motors, ESCs, flight controller, receiver, radio transmitter, propellers (CW/CCW), battery, power lead.
2. **(DR7)** Follow soldering safety rules.
3. **(DR7)** Help assemble the quad and connect it to a configuration program (Betaflight Configurator or ArduPilot Mission Planner / QGroundControl).
4. **(DR7)** Do a **props-off** motor test: check each motor spins in the right direction and position.
5. **(DR7)** Say **why** each step is done: orientation arrow, short test, smoke stopper, props off, motor direction.

## Materials

- Quadcopter kit (frame, 4 motors, 4 ESCs or one 4-in-1 ESC, flight controller, receiver matched to a radio transmitter, propellers both directions, battery strap, LiPo with the right plug). Kits differ; follow the kit's own instructions for exact wiring
- Laptop with **Betaflight Configurator** (for Betaflight flight controllers) or **Mission Planner / QGroundControl** (for ArduPilot), installed before class, and the USB cable for the flight controller
- Small screwdrivers / hex keys, cable ties, heat-shrink tubing, double-sided foam tape
- Soldering iron with stand, solder, flux, wet sponge or brass cleaner, helping hands, **safety glasses**, small fan to blow fumes away, heat-proof mat
- **Smoke stopper** (an inline fuse or bulb device for first power-up) and a multimeter
- Battery safety kit (sand bucket, LiPo bag)
- Handout: `preflight-checklist-and-logbook.md` (build checklist part)

## Timed plan

| Time | Activity |
|---|---|
| 0–10 min | Test one part at a time: the build plan |
| 10–25 min | Pass each part: its job, and which path it is on (power or signal) |
| 25–40 min | Soldering safety + practice on scrap wire (trainer demo) |
| 40–60 min | **Hands-on 1:** Assemble the frame, motors, ESC, flight controller, receiver |
| 60–80 min | **Hands-on 2:** Connect to configurator; props-off motor test |
| 80–90 min | Check for understanding; tidy and safety check |

## Trainer script

**Opening (test one part at a time):**
> "When you write a long Python program, you run it after each small part. Then a mistake is easy to find, because you know what you changed last. We build a drone the same way: add one part, test it, then go on. The difference is that a mistake here can burn a part or cut a hand. So the order of the tests matters:
> 1. **No power:** is there a short circuit?
> 2. **Small, limited power:** smoke stopper.
> 3. **Full power, propellers off:** motor test.
> 4. **Propellers on:** last of all, outside, trainer only."

**Two paths (review from Session 3; draw them):**
> "**Power path:** battery → ESCs → motors. Also battery → **regulator** → flight controller and receiver. The regulator makes a low, steady voltage, often 5 V. On many kits it is part of the ESC or the flight controller board.
> **Signal path:** transmitter → receiver → flight controller → ESCs → motors."

Pass each part around. The learner who holds it says its name, its job, and "power", "signal" or "both". (The ESC is on both paths: power from the battery, signal from the flight controller.)

**Firmware:**
> "**Firmware** is the program stored inside a device. The flight controller needs firmware. Two common free ones are **Betaflight**, popular for small fast quads, and **ArduPilot**, popular for bigger drones that fly planned missions with GPS, like mapping. We use a program on the laptop, a **configurator**, to change its settings."

**Props off:**
> "A 5-inch propeller (12.7 cm across) at 20,000 turns a minute has a tip speed of about 480 km/h. It can cut a finger badly. During setup, one wrong setting can start a motor without warning. So on the bench, the propellers are **always off**. We only put them on at the very end, outside, when we are ready to fly. Say it with me: **Props off on the bench.**"

## Soldering safety (say and show)

| Rule | Why |
|---|---|
| Safety glasses on | Hot solder can spit |
| Iron always back in its stand | It burns skin and tables |
| Hold wires with helping hands or pliers, not fingers | Wires get hot quickly |
| Fan blowing fumes away, window open | Flux smoke is bad to breathe |
| Never solder with the battery plugged in | The iron or solder can join + and −: short circuit, sparks, fire |
| Wash hands after (solder may contain lead) | Do not eat with solder hands |
| Unplug the iron when finished | Fire risk |

**Practice:** each learner (with the trainer) joins two scrap wires: heat the joint, feed solder to the joint (not the iron tip), let it flow, remove solder then iron, let it cool without moving. Good joint = shiny and smooth. Cover it with heat-shrink.

## Hands-on 1: Assembly (follow the kit instructions; this is the general order)

1. **Frame**: screw arms and plates together. Mark the **FRONT** with tape. *Why:* every later step (arrow, motor positions, propellers) depends on knowing the front.
2. **Motors**: screw one on each arm. Use the screw length the kit gives: too long can touch the motor windings (the copper wire inside) and cause a short circuit.
3. **ESC(s)**: connect motor wires to the ESC (soldered or plugged, depending on kit). Trainer solders the main battery lead if needed. **Red to positive (+), black to negative (−)**. Check twice. *Why:* reversed battery wires (reverse polarity) usually destroy the ESCs and the flight controller at once.
4. **Flight controller**: mount it on soft rubber grommets, with its **arrow pointing to the FRONT** of the frame. *Why:* the arrow tells the sensors which way is forward. If it is wrong, the drone corrects in the wrong direction and flips. The rubber keeps motor vibration away from the gyroscope.
5. **Receiver**: connect to the flight controller as the kit diagram shows. Keep antennas away from carbon and power wires. *Why:* carbon fibre blocks radio, and power wires add noise.
6. Tidy wires with cable ties so nothing can touch a propeller. *Why:* a propeller can cut a loose wire in flight.
7. **Short-circuit test** with the multimeter (continuity mode): touch the probes to the battery lead + and −. There should be **no steady beep** (no short). A very short chirp that stops at once can be the ESC's capacitors charging from the meter; a beep that keeps going is a short. If it keeps beeping, stop and find the fault. *Why now:* a short circuit is a path from + to − with almost no resistance. A LiPo can push 100 amps or more through it, enough to burn wires in seconds. The meter finds it safely, before the battery is connected.

## Hands-on 2: Configuration and props-off test

1. **Props OFF.** Check again. Say it out loud.
2. Connect the flight controller to the laptop with USB. Open Betaflight Configurator (or Mission Planner / QGroundControl for ArduPilot) and click **Connect**.
3. **Orientation check**: tilt the drone forward and back, left and right. The 3D model on screen should move the same way. *Why:* this proves that the arrow and the board settings are right. If not, the board orientation setting needs changing (follow the software's guide).
4. **Receiver check**: turn on the transmitter, bind it to the receiver (kit instructions). Move each stick. The bars on screen (throttle, yaw, pitch, roll) should move the right way. Check your **Mode** (Mode 2 in our class).
5. **First battery power-up**: plug the battery in **through the smoke stopper**. If something is wrong (a short), the smoke stopper limits the current (many limit it to about 1 or 2 amps) and the bulb lights / fuse blows, instead of parts burning. Only when it is OK, use the battery directly.
6. **Motor test** (Motors tab in Betaflight, or motor test in Mission Planner/QGroundControl): tick the box saying you understand the risk (props off!). Spin **one motor at a time**, at low speed.
   - Does the **correct motor** spin? (Check the motor number diagram in the software: numbering is different in Betaflight and ArduPilot.)
   - Does it spin the **correct direction** (CW or CCW)? Touch a small piece of tape to the motor bell to see.
   - Wrong direction? It is changed in the ESC settings or by swapping any two of the three motor wires (follow the kit/software guide). Unplug the battery before you touch a wire. *Why it works:* the ESC powers the three wires one after another. Swapping two reverses the order, so the motor turns the other way.
   - *Why direction matters:* the propeller must push air down, and the two CW and two CCW torques must cancel. One wrong motor makes the drone flip or spin on take-off.
7. Write each result in the build checklist (handout).
8. **Propellers**: only now, look at the CW and CCW props. Match each prop to its motor's direction. **Do not fit them yet** unless the trainer is taking the quad outside to a legal flying area for a test hover.
9. Unplug the battery, then the USB. Battery into the LiPo bag.

## Unplugged fallback

- **Build-a-quad card game**: draw each part on a card (frame, 4 motors, ESC, flight controller, receiver, transmitter, battery, 2 CW props, 2 CCW props). Groups lay them out on a drawn X frame and connect them with string in the right order: battery → ESC → motors; receiver → flight controller → ESC. Trainer checks.
- Then the "mistake hunt": trainer swaps two prop cards, reverses the battery wires, or points the flight controller arrow backwards. Groups find the mistake and say what it would do.

## Check for understanding (with answers)

| Question | Answer |
|---|---|
| What does the ESC do? | Controls how fast each motor spins, on the flight controller's command |
| Why must the flight controller arrow point to the front? | So the flight controller knows which way is forward; otherwise it corrects the wrong way and the drone crashes |
| Why props off on the bench? | Motors may spin unexpectedly during setup; a prop can cause serious cuts |
| What is a smoke stopper for? | Limits current at first power-up, so a wiring short does not burn parts |
| A motor spins the wrong way. Two ways to fix? | Change direction in ESC settings, or swap any two of the three motor wires |
| Why do we test for a short before we connect the battery? | A LiPo can push 100 amps or more through a short circuit and burn the wires. The meter finds it safely |
| Name two free programs to set up a flight controller. | Betaflight Configurator; Mission Planner or QGroundControl (for ArduPilot) |
| Name six parts of the quad and their jobs. | Any six: frame (holds the parts), motors (spin props), ESCs (drive each motor at the set speed), flight controller (reads sensors, sets motor speeds), receiver (gets the radio signal), transmitter (pilot's sticks), propellers (push air down), battery (power), regulator (steady low voltage) |

## Practice / homework

- Draw the quad from the top. Label: front, each motor, its direction (CW/CCW), the flight controller arrow.
- Draw the power path and the signal path from memory. Explain to someone what each part does.
- Write the build order as a numbered list. After each step, write one "why".

## Trainer tips

- Do your own complete build and test **before** teaching it. Note where your kit is different from this plan.
- Buy spare screws, props and one spare ESC/motor if you can. Check local price and availability.
- Keep the build in one box with a label. A half-built drone is easy to lose parts from.
- First test hover of a kit quad: trainer only, outdoors, legal location, with safety glasses and everyone well back.
- Firmware updates may need internet. Do them before class.
