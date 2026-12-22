# Session 7: Building a Quadcopter from a Kit

**Time:** 90 minutes (can be split into two sessions) · **Group size:** whole class around one kit, or 4–5 per kit · **Real drone:** Kit, **propellers OFF** the whole session · **Outcomes:** DR7 · **Videos:** 12.6, 12.7 · **Handout:** [Pre-flight Checklist & Logbook](../handouts/preflight-checklist-and-logbook.md) (build checklist)

> If you have no kit, run this as a demonstration with pictures and the unplugged activity. Soldering is **trainer-led**; learners only solder after practising on scrap wire with supervision.

## Objectives

By the end, learners can:

1. **(DR7)** Name each part of a kit quad and say its job: frame, motors, ESCs, flight controller, receiver, radio transmitter, propellers (CW/CCW), battery, power lead.
2. **(DR7)** Follow soldering safety rules.
3. **(DR7)** Help assemble the quad and connect it to a configuration program (Betaflight Configurator or ArduPilot Mission Planner / QGroundControl).
4. **(DR7)** Do a **props-off** motor test: check each motor spins in the right direction and position.
5. **(DR7)** Say why we use a **smoke stopper** for the first power-up.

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
| 0–10 min | Building a cart: parts and jobs |
| 10–25 min | Parts table: pass each part, name its job |
| 25–40 min | Soldering safety + practice on scrap wire (trainer demo) |
| 40–60 min | **Hands-on 1:** Assemble the frame, motors, ESC, flight controller, receiver |
| 60–80 min | **Hands-on 2:** Connect to configurator; props-off motor test |
| 80–90 min | Check for understanding; tidy and safety check |

## Trainer script

**Opening (building a cart):**
> "When you build an ox-cart, you need a body, wheels, axles, the yoke, the ox, and a driver. If one part is missing or put on backwards, the cart does not move, or it falls apart on the road. A drone is the same. Today we build one, step by step, and we test every part **before** it flies."

**Parts and jobs:**
> "The **frame** is the cart body. The **motors** are the wheels. The **ESCs**, electronic speed controllers, are like the reins: they tell each motor how fast. The **flight controller** is the driver's brain: it feels if the drone is tilting and fixes it many times a second. The **receiver** is the ears: it hears the **radio transmitter** in the pilot's hands. The **battery** is the ox: the power. The **propellers** are the wings."

**Firmware (the brain's language):**
> "The flight controller needs a program inside it. Two common free ones are **Betaflight**, popular for small fast quads, and **ArduPilot**, popular for bigger drones that fly missions with GPS, like farm mapping. We use the program on the laptop to set it up, like setting the time and language on a new phone."

**Props off:**
> "A propeller spinning fast can cut a finger badly. On the bench, the propellers are **always off**. We only put them on at the very end, outside, when we are ready to fly. Say it with me: **Props off on the bench.**"

## Soldering safety (say and show)

| Rule | Why |
|---|---|
| Safety glasses on | Hot solder can spit |
| Iron always back in its stand | It burns skin and tables |
| Hold wires with helping hands or pliers, not fingers | Wires get hot quickly |
| Fan blowing fumes away, window open | Flux smoke is bad to breathe |
| Never solder with the battery plugged in | Short circuit, sparks, fire |
| Wash hands after (solder may contain lead) | Do not eat with solder hands |
| Unplug the iron when finished | Fire risk |

**Practice:** each learner (with the trainer) joins two scrap wires: heat the joint, feed solder to the joint (not the iron tip), let it flow, remove solder then iron, let it cool without moving. Good joint = shiny and smooth. Cover it with heat-shrink.

## Hands-on 1: Assembly (follow the kit instructions; this is the general order)

1. **Frame**: screw arms and plates together. Mark the **FRONT** with tape.
2. **Motors**: screw one on each arm. Use the screw length the kit gives: too long can touch the motor windings and damage it.
3. **ESC(s)**: connect motor wires to the ESC (soldered or plugged, depending on kit). Trainer solders the main battery lead if needed. **Red to positive (+), black to negative (−)**. Check twice.
4. **Flight controller**: mount it on soft rubber grommets, with its **arrow pointing to the FRONT** of the frame.
5. **Receiver**: connect to the flight controller as the kit diagram shows. Keep antennas away from carbon and power wires.
6. Tidy wires with cable ties so nothing can touch a propeller.
7. **Short-circuit test** with the multimeter (continuity mode): touch the probes to the battery lead + and −. There should be **no steady beep** (no short). A very short chirp that stops at once can be the ESC's capacitors charging from the meter; a beep that keeps going is a short. If it keeps beeping, stop and find the fault.

## Hands-on 2: Configuration and props-off test

1. **Props OFF.** Check again. Say it out loud.
2. Connect the flight controller to the laptop with USB. Open Betaflight Configurator (or Mission Planner / QGroundControl for ArduPilot) and click **Connect**.
3. **Orientation check**: tilt the drone forward and back, left and right. The 3D model on screen should move the same way. If not, the board orientation setting needs changing (follow the software's guide).
4. **Receiver check**: turn on the transmitter, bind it to the receiver (kit instructions). Move each stick. The bars on screen (throttle, yaw, pitch, roll) should move the right way. Check your **Mode** (Mode 2 in our class).
5. **First battery power-up**: plug the battery in **through the smoke stopper**. If something is wrong (a short), the smoke stopper limits the current and the bulb lights / fuse blows, instead of parts burning. Only when it is OK, use the battery directly.
6. **Motor test** (Motors tab in Betaflight, or motor test in Mission Planner/QGroundControl): tick the box saying you understand the risk (props off!). Spin **one motor at a time**, at low speed.
   - Does the **correct motor** spin? (Check the motor number diagram in the software: numbering is different in Betaflight and ArduPilot.)
   - Does it spin the **correct direction** (CW or CCW)? Touch a small piece of tape to the motor bell to see.
   - Wrong direction? It is changed in the ESC settings or by swapping two motor wires (follow the kit/software guide).
7. Write each result in the build checklist (handout).
8. **Propellers**: only now, look at the CW and CCW props. Match each prop to its motor's direction. **Do not fit them yet** unless the trainer is taking the quad outside to a legal flying area for a test hover.
9. Unplug the battery, then the USB. Battery into the LiPo bag.

## Unplugged fallback

- **Build-a-quad card game**: draw each part on a card (frame, 4 motors, ESC, flight controller, receiver, transmitter, battery, 2 CW props, 2 CCW props). Groups lay them out on a drawn X frame and connect them with string in the right order: battery → ESC → motors; receiver → flight controller → ESC. Trainer checks.
- Then the "mistake hunt": trainer swaps two prop cards or points the flight controller arrow backwards. Groups find the mistake.

## Check for understanding (with answers)

| Question | Answer |
|---|---|
| What does the ESC do? | Controls how fast each motor spins, on the flight controller's command |
| Why must the flight controller arrow point to the front? | So the brain knows which way is forward; otherwise it corrects the wrong way and crashes |
| Why props off on the bench? | Motors may spin unexpectedly during setup; a prop can cause serious cuts |
| What is a smoke stopper for? | Limits current at first power-up, so a wiring short does not burn parts |
| A motor spins the wrong way. Two ways to fix? | Change direction in ESC settings, or swap any two of the three motor wires |
| Name two free programs to set up a flight controller. | Betaflight Configurator; Mission Planner or QGroundControl (for ArduPilot) |
| Name six parts of the quad and their jobs. | Frame (body), motors (spin props), ESCs (motor speed), flight controller (brain), receiver (hears the transmitter), transmitter (pilot's sticks), propellers (push air), battery (power) |

## Practice / homework

- Draw the quad from the top. Label: front, each motor, its direction (CW/CCW), the flight controller arrow.
- Explain to someone at home what each part does, using the cart words.

## Trainer tips

- Do your own complete build and test **before** teaching it. Note where your kit is different from this plan.
- Buy spare screws, props and one spare ESC/motor if you can. Check local price and availability.
- Keep the build in one box with a label. A half-built drone is easy to lose parts from.
- First test hover of a kit quad: trainer only, outdoors, legal location, with safety glasses and everyone well back.
- Firmware updates may need internet. Do them before class.
