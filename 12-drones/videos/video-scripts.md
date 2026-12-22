# Drones: Video Scripts (12.1–12.11)

Scripts for the Topic 12 video series. Each video follows the lesson shape from LEARNING-PLAN.md Part A: **Hook → Show → Try it → Check → Recap → Next**. Facts match the lesson plans in [`../lesson-plans/`](../lesson-plans/00-overview.md).

**How to read these scripts**

- **ON-SCREEN TEXT** is short and large. It goes in `i18n/<lang>.json`. Text is brown, numbers blue; right answers green ✓, wrong red ✗.
- **NARRATION** is read by a text-to-speech voice first, then recorded per language. About 130 words per minute. Numbers and symbols are written as they are spoken.
- **VISUAL** names the Remotion component. Built: `TitleCard`, `AnalogyCard`, `Points`, `Closing`, `DroneParts`, `BlocksToCode`. To build: `PauseAndTry`, `Quiz`, `Recap`, `DroneMotors`, `SticksDemo`, `ChecklistTicker`, `TerminalDemo`. New components for this topic are marked **(new)** and described where first used.
- Every video opens with a `TitleCard` (number and title) and ends with `Closing`. These are not repeated below.

| # | Video | Outcomes | Lessons | Narration (at 130 words/min) |
|---|---|---|---|---|
| 12.1 | Safety and the law | DR1 | Session 1 | 3.0 min (video 3:50) |
| 12.2 | Battery safety | DR2 | Session 2 | 2.9 min (video 3:43) |
| 12.3 | How a drone flies | DR3 | Session 3 | 3.0 min (video 3:45) |
| 12.4 | The controls | DR4 | Session 4, 5 | 2.4 min (video 3:08) |
| 12.5 | Pre-flight checklist | DR5 | Session 5, 6, 8 | 2.9 min (video 3:46) |
| 12.6 | Parts of a drone | DR7 | Session 3, 7 | 2.9 min (video 3:32) |
| 12.7 | Building and setting up | DR7 | Session 7 | 2.8 min (video 3:36) |
| 12.8 | Programming a drone | DR6 | Session 5, 6 | 2.5 min (video 3:24) |
| 12.9 | Drones at work | DR8, DR1 | Session 9 | 2.9 min (video 3:43) |
| 12.10 | FPV and other drones | DR9 | FPV and other drones | about 3.3 min of speech |
| 12.11 | Simulators to try | DR4, DR9 | Session 4; FPV and other drones | about 3.2 min of speech |

---

## 12.1 Safety and the law

**Goal:** The learner can say why airspace is controlled and who controls it, where they may not fly, what visual line of sight and consent mean, and can finish a simple risk assessment with go or no-go.
**Outcomes:** DR1 · **Lesson:** Session 1

### Hook (18 s)

- **ON-SCREEN TEXT:** 1 kg drone. · 50 metres high. · The motors stop. · How fast at the ground? · **About 113 km/h: this is why we have rules**
- **NARRATION:** You know powers, and you know Python. A drone weighs one kilogram. It falls from fifty metres. How fast does it hit the ground? Python says 31.3 metres per second. That is about 113 kilometres per hour. Air resistance makes the real speed lower. It can still kill a person.
- **VISUAL:** A 1 kg drone falls beside a 50 m scale. A Python panel types `v = (2 * 9.8 * 50) ** 0.5`, `round(v, 1)` → `31.3`, `round(v * 3.6)` → `113`. A label says "before air resistance".

### Show (119 s)

**Beat 1: Who controls the airspace? (8 s)**
- **ON-SCREEN TEXT:** Airspace is shared
- **NARRATION:** Airspace is the air above the ground. Aeroplanes, helicopters and drones share it. Near an airport, aeroplanes fly low.
- **VISUAL:** `Airspace`: a side view of the sky with an aeroplane, a helicopter and a drone; a low approach path to an airport. Then the authority building, with a blank line for its name and a website card. Then a dashed line at "about 120 m" with "Check your own authority".

**Beat 2: Who controls the airspace? (8 s)**
- **ON-SCREEN TEXT:** Civil aviation authority
- **NARRATION:** Every country has an office that controls its airspace. It is called the civil aviation authority. Find its name and its website for your country.

**Beat 3: Who controls the airspace? (9 s)**
- **ON-SCREEN TEXT:** Height limit: check
- **NARRATION:** Many countries set a height limit near 120 metres. Some countries are different, and rules change. So check your own authority before you fly.

**Beat 4: Register, or get a certificate (8 s)**
- **ON-SCREEN TEXT:** Register? Check.
- **NARRATION:** In many countries you must register yourself or the drone, or get a pilot certificate, before you fly. Check what your country asks.
- **VISUAL:** `BeforeYouFly`: a card with a drone and three boxes; a question mark appears in each.

**Beat 5: Where you must not fly (4 s)**
- **ON-SCREEN TEXT:** No-fly zones
- **NARRATION:** Some places are no-fly zones. Never near an airport or an airstrip.
- **VISUAL:** `FlyZoneMap`: a town map from above (airstrip, power station, market, football match, school, open field, building site, river). Red circles grow over the no-fly places.

**Beat 6: Where you must not fly (8 s)**
- **ON-SCREEN TEXT:** No-fly zones
- **NARRATION:** Never near restricted sites, like a prison, a military area or a power station, unless you have written permission.

**Beat 7: Where you must not fly (4 s)**
- **ON-SCREEN TEXT:** No-fly zones
- **NARRATION:** Never over crowds: a market, a football match, a funeral.

**Beat 8: Visual line of sight (6 s)**
- **ON-SCREEN TEXT:** Keep it in sight
- **NARRATION:** Keep the drone in visual line of sight. That means you see it with your own eyes, not only on the phone screen.
- **VISUAL:** `SightLine`: a pilot, a drone and a yellow sight cone; what the camera sees beside what the pilot sees; the drone goes behind a building, the cone turns red, then the drone comes back.

**Beat 9: Visual line of sight (7 s)**
- **ON-SCREEN TEXT:** Why?
- **NARRATION:** Why? The camera shows only what is in front. With your own eyes you judge the distance, and you see other aircraft and people.

**Beat 10: Visual line of sight (5 s)**
- **ON-SCREEN TEXT:** Behind a building? No.
- **NARRATION:** If the drone goes behind a building, you lose all of that. Bring it back at once.

**Beat 11: Privacy: data and consent (8 s)**
- **ON-SCREEN TEXT:** Video of a person = data
- **NARRATION:** A drone camera can see over a wall. A video of a person is personal data. It shows who was there, where, and when.
- **VISUAL:** `PrivacyView`: a drone records two people over a wall; cards for "Personal data", "Consent" and "The video files"; the camera turns to solar panels, and the pilot asks the landowner.

**Beat 12: Privacy: data and consent (6 s)**
- **ON-SCREEN TEXT:** Consent
- **NARRATION:** Consent means that the person knows, and says yes. So never film people or homes without permission.

**Beat 13: Privacy: data and consent (9 s)**
- **ON-SCREEN TEXT:** Ask first
- **NARRATION:** Decide who keeps the video, and delete what you do not need. Point the camera at the job, not at the neighbours. And ask the landowner before you fly over their land.

**Beat 14: A simple risk assessment (7 s)**
- **ON-SCREEN TEXT:** Four questions
- **NARRATION:** Before each flight, do a risk assessment. What can go wrong? How likely is it? How bad is it? What will reduce it?
- **VISUAL:** `RiskTable`: a table with four columns fills in for one risk. A drone falls; people move away from the area under it. Then two signs: GO and NO-GO.

**Beat 15: A simple risk assessment (9 s)**
- **ON-SCREEN TEXT:** One example
- **NARRATION:** Here is one example: a propeller breaks, and the drone falls. How likely? Not often. How bad? Very bad, if people are below.

**Beat 16: A simple risk assessment (6 s)**
- **ON-SCREEN TEXT:** Reduce the risk
- **NARRATION:** So reduce the risk: inspect the propellers, and keep everybody away from the area under the drone.

**Beat 17: A simple risk assessment (6 s)**
- **ON-SCREEN TEXT:** Go or no-go
- **NARRATION:** Then decide: go, or no-go. If one answer is not safe, the answer is no-go.

### Try it (13 s + 10 s pause)

- **ON-SCREEN TEXT:** ⏸ Assess one flight near you. What can go wrong? · How likely? How bad? · What reduces it? · Go or no-go?
- **NARRATION:** Pause the video now. Choose one place near you where a drone could do a job. Write one thing that can go wrong, how likely it is, and how bad it is. Write what reduces it. Then decide: go, or no-go.
- **VISUAL:** The numbered steps and a countdown ring.

### Check

- **ON-SCREEN TEXT:** Film this roof now: go or no-go?
- **NARRATION:** You have permission to film the roof of a warehouse. A football match is on in the next field. Go, or no-go? Choose. … No-go for now. The match is a crowd. Wait until it ends, check the rules again, and keep the drone in sight.
- **Answers:** A. Go: I have permission ✗ · B. No-go: a crowd is next to it ✓
- **Why:** Never fly over or near a crowd.
- **VISUAL:** `Quiz`: a warehouse roof beside a football match; "A crowd" appears over the match.

### Recap (14 s)

- **ON-SCREEN TEXT:** 1. Check your authority's rules · 2. No airports, restricted sites or crowds · 3. Keep it in sight. Ask first. · 4. Assess the risk: go or no-go
- **NARRATION:** Remember. Check your civil aviation authority's rules. No airports, restricted sites or crowds. Keep the drone in sight, and ask before you film or fly over someone's land. Assess the risk, then decide: go or no-go.
- **VISUAL:** `Recap`.

### Next (4 s)

- **ON-SCREEN TEXT:** Next: Battery safety
- **NARRATION:** Next video: the drone's battery, and how to keep it safe.
- **VISUAL:** `Closing`.

---

## 12.2 Battery safety

**Goal:** The learner can read a LiPo label (cells, volts, mAh, Wh), check and charge a battery the safe way, and say what thermal runaway is and what to do if a battery puffs or burns.
**Outcomes:** DR2 · **Lesson:** Session 2

### Hook (17 s)

- **ON-SCREEN TEXT:** Volts × amp hours · = watt hours (Wh) · You can do this · in Python. · **A small pack holds a lot of energy**
- **NARRATION:** You can do this in Python. This battery label says 11.1 V and 2200 mAh. Multiply them, and divide by one thousand. The energy is about 24 watt hours. Used slowly, it flies a drone. Released all at once, it is a fire.
- **VISUAL:** A battery with its label values. A Python panel types `11.1 * 2200 / 1000` → `24.42`. Two pictures: a flying drone (slowly) and a burning battery (all at once).

### Show (119 s)

**Beat 1: Cells and voltage (8 s)**
- **ON-SCREEN TEXT:** LiPo = Lithium Polymer
- **NARRATION:** Drone batteries are called LiPo. That means lithium polymer. Inside are one or more cells. A cell is the smallest unit of a battery.
- **VISUAL:** `CellVoltage`: the battery opens into cells; one cell with its level at 3.7 V, 4.2 V and 3.8 V; three cells joined in series, with 3 × 3.7 = 11.1 V and 3 × 4.2 = 12.6 V.

**Beat 2: Cells and voltage (10 s)**
- **ON-SCREEN TEXT:** One cell
- **NARRATION:** One cell is 3.7 volts nominal. Nominal means the normal value on the label. Full is 4.2 volts. For storage, use about 3.8.

**Beat 3: Cells and voltage (8 s)**
- **ON-SCREEN TEXT:** 3S = 3 cells in series
- **NARRATION:** Three cells in series are called 3S. Add the voltages: 11.1 volts nominal, and 12.6 volts when full.

**Beat 4: Capacity and energy (7 s)**
- **ON-SCREEN TEXT:** Capacity: mAh
- **NARRATION:** Capacity is how much charge the battery holds. 2200 milliamp hours is 2.2 amp hours.
- **VISUAL:** `EnergyWh`: 2200 mAh ÷ 1000 = 2.2 Ah; then 11.1 V × 2.2 Ah = 24.4 Wh, with three cards: flight time, weight, fire.

**Beat 5: Capacity and energy (12 s)**
- **ON-SCREEN TEXT:** Energy: Wh = V × Ah
- **NARRATION:** Energy is volts times amp hours. 11.1 times 2.2 is about 24.4 watt hours. More energy means more flight time, more weight, and a bigger fire.

**Beat 6: Why a LiPo can burn (8 s)**
- **ON-SCREEN TEXT:** Inside one cell
- **NARRATION:** Inside a cell are thin layers. A separator keeps them apart. A fall, a nail, overcharging, or running too low can damage them.
- **VISUAL:** `ThermalRunaway`: the layers of a cell with a crack through the separator, and four causes. Then a loop diagram (short circuit → heat → faster reaction → more heat) beside a cell that swells, smokes and burns.

**Beat 7: Why a LiPo can burn (9 s)**
- **ON-SCREEN TEXT:** Thermal runaway
- **NARRATION:** Then the cell short-circuits inside. It heats up, and the heat makes the reaction faster. This is called thermal runaway. The cell releases gas, and burns.

**Beat 8: Good or puffed? (10 s)**
- **ON-SCREEN TEXT:** Puffed = finished
- **NARRATION:** A swollen battery has gas inside, from damaged cells. We call it puffed. A puffed battery is finished. Do not charge it. Do not fly it. Put it away safely.
- **VISUAL:** `GoodPuffed`: a flat battery with ✓; a swollen one, see-through, with gas inside; ✗ on charging and flying; it goes into the sand bucket.

**Beat 9: Check five things (14 s)**
- **ON-SCREEN TEXT:** Check five things
- **NARRATION:** Before every charge and every flight, check five things. Shape: flat and firm. Skin: no cuts or dents. Wires: no bare copper. Heat: cool when resting. Smell: no sweet or chemical smell.
- **VISUAL:** `FiveChecks`: a checklist with five lines; a finger points at each part of the battery.

**Beat 10: The golden rules of charging (11 s)**
- **ON-SCREEN TEXT:** Say them with me
- **NARRATION:** Now charging. Say the golden rules with me. Right charger: only the one made for this battery. In the bag: a LiPo-safe bag. On the floor or concrete, never on a bed.
- **VISUAL:** `ChargeStation`: a charging station builds up: concrete floor, LiPo bag, right charger, sand bucket, extinguisher, a person who stays. A bed and "overnight" get a red ✗.

**Beat 11: The golden rules of charging (8 s)**
- **ON-SCREEN TEXT:** Never charge it and leave it
- **NARRATION:** Never alone: stay in the room and check it. Never puffed. And let a hot battery cool before you charge it. Never charge it and leave it.

**Beat 12: If it smokes (13 s)**
- **ON-SCREEN TEXT:** "Battery fire!" Move away.
- **NARRATION:** If a battery smokes, shout "Battery fire!" and move everyone away. If it is safe, use tongs to put it in the sand bucket, outside. If it is burning hard, do not touch it. Get people out, and call for help.
- **VISUAL:** `BatteryFire`: left, a smoking battery goes into the sand bucket with tongs; right, a strong fire: people leave and call for help.

### Try it (13 s + 10 s pause)

- **ON-SCREEN TEXT:** ⏸ Check your phone battery.
- **NARRATION:** Pause the video. Find a phone or a power bank at home. Look at it from the side. Is it flat, or is it swelling? Is the back cover lifting? If it is swollen, stop using it and tell someone. Then press play.
- **VISUAL:** A phone seen from the side with a ruler: flat, and swollen.

### Check

- **ON-SCREEN TEXT:** Swollen, but it still works. Charge it?
- **NARRATION:** A battery is swollen, but it still works. Can you charge it? Choose. … No. It is puffed: the cells are damaged. Set it aside in sand or a LiPo bag, away from people, and dispose of it properly.
- **Answers:** A. Yes, slowly ✗ · B. No, it is puffed ✓
- **Why:** The cells are damaged. Charging could start a fire.
- **VISUAL:** `Quiz` with a swollen battery and a charger; it goes into the sand bucket.

### Recap (9 s)

- **ON-SCREEN TEXT:** 1. Energy: Wh = V × Ah · 2. Check before use · 3. Puffed = finished · 4. Never charge it and leave it
- **NARRATION:** Remember. Energy is volts times amp hours. Check every battery before you use it. Puffed means finished. And never charge it and leave it.
- **VISUAL:** `Recap`.

### Next (3 s)

- **ON-SCREEN TEXT:** Next: How a drone flies
- **NARRATION:** Next video: how four propellers make a drone fly.
- **VISUAL:** `Closing`.

---

## 12.3 How a drone flies

**Goal:** The learner can explain thrust, weight and torque, say which motors speed up for each move, and describe the control loop: measure, compare, correct.
**Outcomes:** DR3 · **Lesson:** Session 3

### Hook (14 s)

- **ON-SCREEN TEXT:** You wrote loops in Python. A drone flies with a loop. · **Measure, compare, correct**
- **NARRATION:** You have written loops in Python. A drone stays in the air because of a loop. Hundreds of times every second, a small computer measures, compares and corrects. What does it change? Only the speed of four motors.
- **VISUAL:** `LoopHook`: a code panel, `while flying: measure() compare() correct()`, with each line lit as it is said; beside it a drone holds its height.

### Show (115 s)

**Beat 1: Thrust against weight**
- **ON-SCREEN TEXT:** Thrust up, weight down · Thrust = weight: hover · A quarter each
- **NARRATION:** Each propeller pushes air down. The air pushes the propeller up. This push is called thrust. Weight pulls the drone down. / More thrust than weight: the drone climbs. Less thrust: it sinks. When thrust equals weight, it can stay at one height. That is called hover. / A small Tello drone weighs about eighty grams. In a hover, each motor lifts a quarter of that: twenty grams.
- **VISUAL:** `ThrustWeight`: green thrust arrow and red weight arrow on a drone that climbs, sinks and hovers; then 80 ÷ 4 = 20 g, with "20 g" at each motor.

**Beat 2: Torque**
- **ON-SCREEN TEXT:** Push and push back · All the same way?
- **NARRATION:** The motor turns the propeller clockwise. The propeller pushes back, and turns the body the other way. This turning force is called torque. / If all four propellers turned clockwise, the body would spin the other way, all the time.
- **VISUAL:** `TorqueDemo`: one motor on a bar; the propeller turns clockwise and the bar turns counter-clockwise. Then a drone with four clockwise propellers spins; red ✗.

**Beat 3: Two spin each way**
- **ON-SCREEN TEXT:** The torques cancel
- **NARRATION:** So two propellers spin clockwise, and two spin counter-clockwise. The torques cancel, and the body does not spin. The motors on the same diagonal spin the same way.
- **VISUAL:** `TwoEachWay`: top view, front marked, ↻ on front left and back right, ↺ on front right and back left.

**Beat 4: The motor speeds**
- **ON-SCREEN TEXT:** Flight controller · All 4 faster = climb · Pitch · Roll · Yaw
- **NARRATION:** The flight controller is a small computer on the drone. It sets a new speed for each motor hundreds of times every second. / All four motors faster: more thrust, so the drone climbs. All four slower: it sinks. Thrust equal to weight again: it hovers. / The back two faster, the front two slower. The nose goes down, and the drone moves forward. This is called pitch. / The left two faster, the right two slower. The drone tilts right, and moves right. This is called roll. / Now the clockwise pair faster, the other pair slower. The torques no longer cancel, so the body turns the other way: left. Speed up the other pair instead, and it turns right. This is called yaw.
- **VISUAL:** `DroneMotors`: a speed bar beside each motor; a second view shows what the drone does.

**Beat 5: The motor table**
- **ON-SCREEN TEXT:** Which motors speed up?
- **NARRATION:** Here are the moves together. Climb: all four. Forward: the back two. Right: the left two. Turn left: the clockwise two.
- **VISUAL:** `MotorTable`: four cards, with the faster motors glowing.

**Beat 6: The control loop**
- **ON-SCREEN TEXT:** Then repeat · A simple model in Python · The real output
- **NARRATION:** How does it stay at one height in the wind? Measure the height. Compare it with the target. The difference is called the error. Correct the motor speeds. Then start again. / Here is a simple model in Python. The target is one hundred centimetres. The drone starts at zero. Each time, the code finds the error, and adds half of it to the height. / Run it. Fifty. Seventy-five. Eighty-seven point five. Ninety-three point seven five. Each correction is smaller, and the height gets close to one hundred.
- **VISUAL:** `ControlLoop`: three boxes in a cycle and a drone pushed below its target line. Then `hover.py` (the same code as Session 3), its printed output (50.0, 75.0, 87.5, 93.75, 96.875) and a graph.

### Try it (15 s + 10 s pause)

- **ON-SCREEN TEXT:** ⏸ Be the drone with your hand.
- **NARRATION:** Pause the video. Hold your flat hand out like a drone. Show me climb: lift it up. Forward: tip the front down. Move right: tip it to the right. Turn: twist it on the spot. Say each word, and which motors speed up. Then press play.
- **VISUAL:** `HandMoves`: a flat hand does each move, with the words climb, pitch, roll, yaw.

### Check (10 s + 5 s to think)

- **ON-SCREEN TEXT:** Go forward. Which motors speed up?
- **NARRATION:** You want the drone to go forward. Which motors speed up? Choose. … The back two. The nose goes down, and part of the thrust points forward.
- **Answers:** A. The front two ✗ · B. The back two ✓ · C. All four ✗
- **Why:** The back lifts, so part of the thrust points forward.
- **VISUAL:** `ForwardQuiz`: the back bars light green and the drone moves forward.

### Recap (12 s)

- **ON-SCREEN TEXT:** 1. Thrust equal to weight: hover · 2. Two spin each way: torques cancel · 3. Measure, compare, correct, repeat
- **NARRATION:** Remember. When thrust equals weight, the drone hovers. Two propellers spin each way, so the torques cancel. And the flight controller measures, compares and corrects, again and again.
- **VISUAL:** `Recap`.

### Next (4 s)

- **ON-SCREEN TEXT:** Next: Parts of a drone
- **NARRATION:** Next video: the parts of a drone, and what happens when one fails.
- **VISUAL:** `Closing`.

---

## 12.4 The controls

**Goal:** The learner can name throttle, yaw, pitch and roll, show each on the Mode 2 sticks, say that the sticks set targets, and explain why left and right look reversed when the drone faces them.
**Outcomes:** DR4 · **Lessons:** Session 4 (simulator), Session 5 (first hover)

### Hook (15 s)

- **ON-SCREEN TEXT:** A client sends. A server does the work. Here: 4 numbers. · **Four controls, two sticks**
- **NARRATION:** In the Internet topic, a client sent a request, and a server did the work. The transmitter in your hands sends four numbers to the drone, many times a second. The flight controller does the work. So what are the four numbers?
- **VISUAL:** `TransmitHook`: a transmitter sends radio waves to a drone; four changing numbers named throttle, yaw, pitch and roll.

### Show (105 s)

**Beat 1: Four words with your body (18 s)**
- **ON-SCREEN TEXT:** Throttle · Yaw · Pitch · Roll
- **NARRATION:** Four controls. Throttle: up and down. Lift your arms up. / Yaw: turn on the spot. Turn your head left and right. / Pitch: tilt forward or back. Nod your head forward. / Roll: tilt left or right. Lean your body to one side.
- **VISUAL:** `FourWords`: a simple figure does each action as its word appears; a drone beside it copies the movement.

**Beat 2: Left stick in Mode 2 (18 s)**
- **ON-SCREEN TEXT:** Left stick: throttle + yaw
- **NARRATION:** In Mode 2, the most common mode, the left stick does height and turning. Push it up: throttle up, the drone climbs. Push it left or right: yaw, the drone turns on the spot.
- **VISUAL:** `SticksDemo`: the left stick moves up and the drone rises; left stick right and the drone turns right.

**Beat 3: Right stick in Mode 2 (18 s)**
- **ON-SCREEN TEXT:** Right stick: pitch + roll
- **NARRATION:** The right stick does where it goes. Push it up: pitch forward. Pull it down: back. Push it left or right: roll, the drone slides sideways.
- **VISUAL:** `SticksDemo`: right stick up, the drone flies forward; down, back; right, it slides right.

**Beat 4: Mode 1 (8 s)**
- **ON-SCREEN TEXT:** Mode 1: throttle on the right
- **NARRATION:** Some pilots use Mode 1. There, throttle and roll are on the right stick. Choose one mode. In our class we use Mode 2.
- **VISUAL:** `SticksDemo` swaps the labels briefly to Mode 1, then back to Mode 2 with a green ✓.

**Beat 5: Sticks set targets (28 s)**
- **ON-SCREEN TEXT:** Halfway: 15° of 30° · Let go: what happens?
- **NARRATION:** The sticks do not set the motor speeds. They set targets. Push the right stick halfway up. If the maximum tilt is thirty degrees, the target is fifteen. The flight controller changes the motors until the drone matches the target. / Let go of the stick. In self-levelling mode, the target is zero again, so the drone goes level. In rate mode, also called acro, it stays tilted. Beginners use self-levelling mode.
- **VISUAL:** `TargetDemo`: stick at 50%, "Target 15°", and "Now" rising from 0° to 15°. Then two drones after the stick is released: one goes level, one stays tilted.

**Beat 6: Orientation (26 s)**
- **ON-SCREEN TEXT:** Its back towards you · Facing you: reversed · Back towards you
- **NARRATION:** Orientation means which way the nose points. The drone's back is towards you. Push roll right, and it moves to your right. / Now it faces you. Its right is on your left. Push roll right. It moves to its own right, so you see it go left. / Push forward, and it comes towards you. So beginners always keep the drone's back towards them. Small, slow stick movements.
- **VISUAL:** `FacingYou`: top view with the pilot at the bottom. "Its left / its right" change sides when the drone turns to face the pilot.

### Try it (17 s + 12 s pause)

- **ON-SCREEN TEXT:** ⏸ Thumbs up, like two sticks.
- **NARRATION:** Pause the video. Hold your two thumbs up like sticks. Take off: left thumb slowly up. Turn right: left thumb right. Forward: right thumb up. Land: left thumb slowly down. Ask someone to call the moves. Then press play.
- **VISUAL:** `ThumbMoves`: two thumb icons moving in turn.

### Check (12 s + 5 s to think)

- **ON-SCREEN TEXT:** It faces you. Push roll right. You see it go…
- **NARRATION:** The drone faces you. You push roll right. Which way do you see it go? Choose. … To your left. The drone uses its own left and right, and its right side is on your left.
- **Answers:** A. to your right ✗ · B. to your left ✓
- **Why:** Its right side is on your left.
- **VISUAL:** `FacingQuiz`: top view; after the countdown the drone moves to the pilot's left.

### Recap (14 s)

- **ON-SCREEN TEXT:** 1. Left: throttle + yaw. Right: pitch + roll · 2. Sticks set targets · 3. Keep its back towards you
- **NARRATION:** Remember. In Mode 2, the left stick is throttle and yaw. The right stick is pitch and roll. The sticks set targets, and the flight controller does the rest. And keep the drone's back towards you.
- **VISUAL:** `Recap`.

### Next (3 s)

- **ON-SCREEN TEXT:** Next: Simulators to try
- **NARRATION:** Next video: simulators you can try.
- **VISUAL:** `Closing`.

---

## 12.5 Pre-flight checklist

**Goal:** The learner can go through the pre-flight checklist out loud, decide go or no-go with numbers, and keep the logbook as data.
**Outcomes:** DR5 · **Lessons:** Sessions 5, 6 and 8

### Hook (11 s)

- **ON-SCREEN TEXT:** Python: check first. · CSV: keep a record. · A pilot does both. → **Check before. Record after.**
- **NARRATION:** In Python, you checked for zero before you divided. You kept records in C S V files. A pilot does both. Check the drone before every flight. Record the flight after it.
- **VISUAL:** Two rows. Left: Python code and CSV lines from earlier topics. Right: a pilot's checklist and a logbook page.

### Show (125 s in all)

**Beat 1: Why a written list? (9 s)**
- **ON-SCREEN TEXT:** One step forgotten
- **NARRATION:** In nineteen thirty-five, a new Boeing aircraft crashed on a test flight. The pilots were experts. They forgot to release one lock on the controls.
- **VISUAL:** `WhyChecklist`: An aircraft climbs too steeply and crashes; "1935"; a card shows "Controls still locked".

**Beat 2: Why a written list? (8 s)**
- **ON-SCREEN TEXT:** Memory fails under pressure
- **NARRATION:** Memory fails under pressure. After that, pilots made a written checklist. Today, professional crews use one for every flight.
- **VISUAL:** `WhyChecklist`: A list held in memory loses "Unlock controls"; the same list on paper gets every tick.

**Beat 3: Challenge and response (7 s)**
- **ON-SCREEN TEXT:** One reads. Pilot: "Check!"
- **NARRATION:** This method is called challenge and response. One person reads each check out loud. The pilot does it, then answers, "Check!"
- **VISUAL:** `ReadAndCheck`: Reader (challenge) and pilot (response); bubbles "Propellers?" and "Check!".

**Beat 4: Before you go (13 s)**
- **ON-SCREEN TEXT:** Rules · Permission · Weather
- **NARRATION:** Before you go: I know the rules. I have permission from the landowner. No airport, restricted site or crowd nearby. No strong wind, no rain, enough light. Batteries charged and spare propellers packed.
- **VISUAL:** `BeforeYouGo`: Lines tick one by one with a small picture for each.

**Beat 5: At the flying place (8 s)**
- **ON-SCREEN TEXT:** Area
- **NARRATION:** At the flying place: area clear, no people or animals close by. A spotter chosen, everyone behind the pilot.
- **VISUAL:** `AtThePlace`: Area and spotter lines tick; people move behind the pilot.

**Beat 6: At the flying place (7 s)**
- **ON-SCREEN TEXT:** Props
- **NARRATION:** Propellers: no cracks, tight, the right ones on the right motors. Prop guards on. Body: nothing loose.
- **VISUAL:** `AtThePlace`: A magnifier runs along a propeller blade; prop guards; body.

**Beat 7: At the flying place (8 s)**
- **ON-SCREEN TEXT:** Battery · Connected
- **NARRATION:** Battery: not puffed, clicked in. Battery level enough for the whole flight. Connected. Drone on flat ground, back towards the pilot.
- **VISUAL:** `AtThePlace`: Battery clicks in; phone shows 95%; connected; drone back to pilot.

**Beat 8: Go or no-go? (8 s)**
- **ON-SCREEN TEXT:** Start at 50%. Land by 30%.
- **NARRATION:** Now decide with numbers. Our class rules for the battery: start at fifty percent or more. Land by thirty percent. That is your reserve.
- **VISUAL:** `GoNoGo`: Battery bar with three zones: 0 to 30% reserve, 30 to 50% no start, 50 to 100% go. The drone goes from 87% to 30% and lands.

**Beat 9: Go or no-go? (9 s)**
- **ON-SCREEN TEXT:** Gusts 12 > limit 10
- **NARRATION:** The wind limit is in your drone's manual. Say the manual allows ten metres per second, and the wind is seven, with gusts of twelve. Twelve is more than ten. No-go.
- **VISUAL:** `GoNoGo`: Manual page: wind limit 10 m/s (10 × 3.6 = 36 km/h, an example). Bars: wind 7, gusts 12, past the limit line. Stamp "NO-GO".

**Beat 10: "Area clear!" and "Land!" (10 s)**
- **ON-SCREEN TEXT:** "Area clear!" · "LAND!"
- **NARRATION:** Last, the spotter looks around and says, "Area clear!" Only then do we take off. And anyone can shout "Land!" The pilot lands at once. No arguing.
- **VISUAL:** `AreaClear`: Spotter raises a hand: "Area clear!". Take-off. Then "LAND!" and the drone lands.

**Beat 11: The logbook is data (11 s)**
- **ON-SCREEN TEXT:** One line every flight
- **NARRATION:** After the flight, write one line in the logbook. Date, pilot, spotter, drone, battery number, place, start time, flight time, what you did, and any problems.
- **VISUAL:** `Logbook`: The ten columns fill in: `date, pilot, spotter, drone, battery, place, start_time, minutes, task, notes`.

**Beat 12: The logbook is data (8 s)**
- **ON-SCREEN TEXT:** One flight = one CSV row
- **NARRATION:** Type each line into a C S V file. The first line holds the column names, the same as on paper. Then Python can read it.
- **VISUAL:** `Logbook`: The row becomes one line of `logbook.csv`: `2026-03-12,Amina,Joseph,Tello 1,B2,Classroom,10:15,4,Square 50 cm,Drifted; added mat`.

**Beat 13: Is battery B2 getting weak? (5 s)**
- **ON-SCREEN TEXT:** Same battery, same test
- **NARRATION:** This script reads the file. It picks the hover tests of one battery, B two.
- **VISUAL:** `BatteryReport`: `battery_report.py` (full code in Session 6) beside the rows; only B2 hover tests stay bright.

**Beat 14: Is battery B2 getting weak? (7 s)**
- **ON-SCREEN TEXT:** 9.0 → 6.3 minutes
- **NARRATION:** Every test is the same: hover from one hundred percent down to thirty. The time falls from nine minutes to six point three.
- **VISUAL:** `BatteryReport`: Real output appears line by line with four bars: 9.0, 8.4, 7.5, 6.3 min.

**Beat 15: Is battery B2 getting weak? (7 s)**
- **ON-SCREEN TEXT:** Drop: 30%
- **NARRATION:** That is a drop of thirty percent. Our class rule: twenty percent or more, stop using the battery. Tell the trainer.
- **VISUAL:** `BatteryReport`: `Drop: 30 %`; the last bar turns red; label "20% or more: stop using".

### Try it (10 s + countdown)

- **ON-SCREEN TEXT:** ⏸ Read the checklist out loud.
- **NARRATION:** Pause the video. Take your checklist handout. Read the "At the flying place" part out loud, and answer "Check!" to each line, even with no drone. Then press play.
- **VISUAL:** The checklist scrolls; "Check!" after each line; countdown ring.

### Check (13 s + countdown)

- **ON-SCREEN TEXT:** Flew 5 minutes ago. Checklist again?
- **NARRATION:** You flew five minutes ago. Now you change the battery and fly again. Do you do the checklist again? Choose. … Yes. Every flight, every time. A propeller can crack, and a new battery can be puffed.
- **Answers:** A. No, I just did it ✗ · B. Yes, every flight ✓
- **Why:** Things change: a new battery, a knock on a propeller.
- **VISUAL:** Battery B1 out, B2 in; a cracked propeller; a puffed battery.

### Recap (9 s)

- **ON-SCREEN TEXT:** 1. Read it out loud, every flight · 2. Go or no-go: use numbers · 3. The logbook is data
- **NARRATION:** Remember. Read the checklist out loud, every flight. Decide go or no-go with numbers. And record every flight, because the logbook is data.
- **VISUAL:** `Recap`.

### Next (4 s)

- **ON-SCREEN TEXT:** Next: Programming a drone
- **NARRATION:** Next video: programming a drone, so the code does the flying.
- **VISUAL:** `Closing`.

---

## 12.6 Parts of a drone

**Goal:** The learner can name the parts of a quadcopter, say the job of each and what happens when it fails, and follow the power flow and the signal flow on a block diagram.
**Outcomes:** DR7 · **Lessons:** Session 3 (parts), Session 7 (kit)

### Hook (15 s)

- **ON-SCREEN TEXT:** Your web app: browser, server, database. One part stops: the app fails. · **A drone is a system of parts**
- **NARRATION:** Your web app had parts: a browser, a server and a database. When one part stopped, the app failed. A drone is also a system of parts. To build it or repair it, you must know the job of each part, and what happens when it fails.
- **VISUAL:** `SystemHook`: three boxes with arrows; the database gets a red ✗ and the app fails. Then a kit drone with its parts glowing one by one.

### Show (100 s)

**Beat 1: Jobs and failures** (`PartsTour`: the part glows on the drone; its job is on a blue card and its failure on a red card)
- **ON-SCREEN TEXT:** Frame · Motors + propellers · Battery + regulator · ESCs · Flight controller + IMU · Barometer + GPS · Receiver
- **NARRATION:**
  - The frame holds every part. If an arm cracks, the drone shakes, and the sensors give bad data.
  - Four motors spin four propellers. Two are made for clockwise, two for counter-clockwise. If one motor stops, the drone tumbles down.
  - The battery gives the power. A regulator makes a low, steady voltage for the electronics, often five volts. If the battery is empty, everything stops.
  - The ESCs, electronic speed controllers, take battery power and drive each motor at the speed they are told. If one ESC fails, its motor stops.
  - The flight controller is the computer. Its IMU is a sensor chip with a gyroscope, which measures turning, and an accelerometer, which helps to measure tilt. If the sensor is wrong, the drone corrects the wrong way, and flips.
  - A barometer measures air pressure, to estimate the height. Larger drones also have GPS, to find their position. If the GPS fails, the drone can drift with the wind.
  - The receiver gets the pilot's commands by radio. If the signal is lost, the drone follows its failsafe setting: for example, it lands. A small Tello uses Wi-Fi for its commands.
- **VISUAL:** a small animation for each part: a shaking frame, a tumbling drone, 11.1 V → 5 V, four speed bars, a tilt reading, height and drift, radio waves that stop.

**Beat 2: Power flow and signal flow**
- **ON-SCREEN TEXT:** Follow the power · Follow the signal · Find the fault
- **NARRATION:** Now follow the power. Battery to ESCs. ESCs to motors. Motors to propellers. And battery to regulator, regulator to the flight controller and the receiver. / Now follow the signal. Transmitter to receiver. Receiver to flight controller. Sensors to flight controller. Flight controller to ESCs. ESCs to motors. / Use the diagram to find a fault. The lights are on, but no motor turns. So the electronics have power. Check the signal path first, then the ESCs.
- **VISUAL:** `BlockDiagram`: nine boxes; red power arrows, then blue signal arrows; then ✓ and ✗ marks for the fault.

### Try it (14 s + 12 s pause)

- **ON-SCREEN TEXT:** ⏸ Red = power, blue = signal. 7 boxes: battery, regulator, receiver, flight controller, ESCs, motors, propellers
- **NARRATION:** Pause the video. Draw seven boxes: battery, regulator, receiver, flight controller, ESCs, motors and propellers. Draw the power arrows in red, and the signal arrows in blue. Then press play. … Check your drawing. Power, in red, starts at the battery. Signal, in blue, goes through the flight controller. Both paths meet at the ESCs.
- **VISUAL:** `DrawIt`: a pencil draws seven empty boxes and the arrows. Then `DiagramAnswer`: the full diagram.

### Check (18 s + 5 s to think)

- **ON-SCREEN TEXT:** One ESC fails in flight. What happens?
- **NARRATION:** One ESC fails in flight. What happens? A: the other three motors hold the drone level. B: one motor stops, and the drone tumbles down. … One motor stops, and the drone tumbles down. A quadcopter needs all four motors. That is why we check every part before a flight.
- **Answers:** A. The other 3 motors hold it level ✗ · B. One motor stops, and it tumbles ✓
- **Why:** A quadcopter needs all four motors.
- **VISUAL:** `EscQuiz`: a red ✗ on one ESC; after the countdown the drone tumbles.

### Recap (14 s)

- **ON-SCREEN TEXT:** 1. Power: battery → ESCs → motors · 2. Signal: receiver → flight controller → ESCs · 3. Know what happens when each part fails
- **NARRATION:** Remember. Power goes from the battery to the ESCs, and then to the motors. The signal goes from the receiver to the flight controller, and then to the ESCs. And know what happens when each part fails.
- **VISUAL:** `Recap`.

### Next (4 s)

- **ON-SCREEN TEXT:** Next: The controls
- **NARRATION:** Next video: the controls. What the two sticks do.
- **VISUAL:** `Closing`.

---

## 12.7 Building and setting up

**Goal:** The learner can describe the build order and the props-off tests that come before any flight, and say why each step is done.
**Outcomes:** DR7 · **Lesson:** Session 7

### Hook (18 s)

- **ON-SCREEN TEXT:** You test code one part at a time. Test a drone the same way. · **Props off on the bench.**
- **NARRATION:** You test a Python program one small part at a time. We build a drone the same way. But here, a mistake can cut a hand. The tip of a five-inch propeller, at twenty thousand turns a minute, moves at about 480 km/h. So, on the bench, always: propellers off.
- **VISUAL:** `PropsOffHook`: a spinning propeller, a finger and a red ✗, "tip: about 480 km/h". Then a half-built drone on a workbench; the propellers go into a box and a red "PROPS OFF!" stamp lands. (π × 0.127 m × 20,000 ÷ 60 = 133 m/s = 479 km/h.)

### Show (90 s)

**Beat 1: Frame and motors (14 s)**
- **ON-SCREEN TEXT:** 1. Frame · 2. Motors
- **NARRATION:** Follow your kit's own instructions. The general order: screw the frame together and mark the front with tape. Every later step depends on the front. / Then screw one motor on each arm, with the screws the kit gives. Screws that are too long can touch the wire inside the motor and cause a short circuit.
- **VISUAL:** `BuildSteps`: a numbered assembly animation; arms join the plate, tape reads "FRONT", motors drop onto arms. A long screw touching motor wires flashes red ✗.

**Beat 2: ESCs and the battery lead (14 s)**
- **ON-SCREEN TEXT:** Red = + · Black = −
- **NARRATION:** Connect the motors to the ESCs. Each motor has three wires. / The trainer solders the battery lead if needed. Red to plus, black to minus. Check twice, because reversed wires can destroy the electronics. Soldering is trainer-led, with safety glasses, and never with a battery plugged in.
- **VISUAL:** `BuildSteps`: wires connect; a close-up shows red to "+" and black to "−" with two ticks. A soldering iron rests in its stand; glasses icon.

**Beat 3: Flight controller and receiver (17 s)**
- **ON-SCREEN TEXT:** Arrow to the FRONT
- **NARRATION:** Mount the flight controller with its arrow pointing to the front. The arrow tells the sensors which way is forward. Otherwise it corrects the wrong way, and the drone crashes. Then connect the receiver, and tie the wires so nothing can touch a propeller.
- **VISUAL:** `BuildSteps`: the flight controller drops on with its arrow lined up to the "FRONT" tape; green ✓. A wrong-way version flashes red ✗. Cable ties pull wires tidy.

**Beat 4: Short test and smoke stopper (16 s)**
- **ON-SCREEN TEXT:** No short? Smoke stopper first.
- **NARRATION:** With a multimeter, test the battery lead for a short circuit: a direct path from plus to minus. A beep that keeps going means a short. Stop and find it. / A LiPo can push one hundred amps or more through a short. So for the very first power-up, plug the battery in through a smoke stopper. If something is wrong, it limits the current, so parts do not burn.
- **VISUAL:** A multimeter on the battery lead, quiet with a green ✓. Then a small smoke stopper between battery and drone; a little bulb glows on a fault instead of smoke.

**Beat 5: Set up on the laptop (16 s)**
- **ON-SCREEN TEXT:** Betaflight · Mission Planner · QGroundControl
- **NARRATION:** Connect the flight controller to the laptop with USB. Open a free program, like Betaflight Configurator, or Mission Planner or QGroundControl for ArduPilot. Tilt the drone. The picture on the screen should tilt the same way. This proves that the arrow is right. Move each stick. The matching bar should move.
- **VISUAL:** `MockDesktop` with a simple configurator window: a 3D drone tilting with the real one; four bars named throttle, yaw, pitch, roll moving with the sticks.

**Beat 6: Props-off motor test (16 s)**
- **ON-SCREEN TEXT:** One motor at a time
- **NARRATION:** Now the motor test. Props off! Spin one motor at a time, slowly. Is it the right motor? Is it turning the right way? A small piece of tape on the motor shows it. Wrong way? Change it in the ESC settings, or unplug the battery and swap any two of its three wires. This reverses the order of the power, so the motor turns the other way.
- **VISUAL:** "PROPS OFF!" flashes. A top view: motor one spins with a tape flag; arrow shows ↻ with ✓. Another spins the wrong way with ✗, then three wires with two of them swapping.

### Try it (25 s)

- **ON-SCREEN TEXT:** ⏸ Pause. Put the steps in order.
- **NARRATION:** Pause the video. Put these steps in order: motor test, mount the flight controller, short test, frame. Say them out loud. Then press play. … The order is: frame, mount the flight controller, short test, motor test.
- **VISUAL:** `PauseAndTry`: four cards shuffled; countdown ring; after play, cards slide into the right order.

### Check (18 s)

- **ON-SCREEN TEXT:** A motor spins the wrong way. Fix?
- **NARRATION:** In the motor test, a motor spins the wrong way. What do you do? Choose. … Change it in the ESC settings, or swap any two of the three motor wires.
- **Answers:** A. Put a different propeller on it ✗ · B. Swap two motor wires, or change the ESC setting ✓
- **Why:** The motor itself must turn the right way. A different prop would push air up and flip the drone.
- **VISUAL:** `Quiz`; five-second countdown; B turns green.

### Recap (10 s)

- **ON-SCREEN TEXT:** 1. Props off on the bench · 2. Arrow to the front · 3. Smoke stopper first
- **NARRATION:** Remember. Props off on the bench. Flight controller arrow to the front, so it corrects the right way. And the first power-up goes through a smoke stopper.
- **VISUAL:** `Recap`.

### Next (4 s)

- **ON-SCREEN TEXT:** Next: FPV and other drones
- **NARRATION:** Next video: FPV and other kinds of drones.
- **VISUAL:** `Closing`.

---

## 12.8 Programming a drone

**Goal:** The learner can read and run a short Python program that reads telemetry, flies a square with a function, and always sends the command to land.
**Outcomes:** DR6 · **Lessons:** Session 5 (blocks), Session 6 (Python)

### Hook (11 s)

- **ON-SCREEN TEXT:** A loop repeats steps. · Now it moves a drone. · Wrong code? · A real wall! → **Same idea, real drone. Check first.**
- **NARRATION:** In Scratch and Python, you used loops to repeat steps. Today the same idea moves a real drone. And if the code is wrong, a real drone hits a real wall. So we check it first.
- **VISUAL:** A Scratch cat walks a square; a real drone flies a square, then hits a wall; a magnifier checks the code.

### Show (99 s in all)

**Beat 1: From blocks to Python (8 s)**
- **ON-SCREEN TEXT:** A square, in blocks
- **NARRATION:** Here is a square in blocks: take off, repeat four times, fly forward fifty centimetres, turn right ninety degrees, then land.
- **VISUAL:** `BlocksToPython`: The block program; a small drone acts it out on a floor grid.

**Beat 2: From blocks to Python (4 s)**
- **ON-SCREEN TEXT:** repeat 4 → for side in range(4)
- **NARRATION:** In Python it is the same program. Only the writing changes.
- **VISUAL:** `BlocksToPython`: Each block turns into its Python line, matched by colour.

**Beat 3: The first lines (8 s)**
- **ON-SCREEN TEXT:** import a library
- **NARRATION:** The first line imports a library called D J I tello pie. A library is code that others wrote, like the C S V library you used before.
- **VISUAL:** `FirstLines`: `from djitellopy import Tello` types in; a library box lists `connect()`, `get_battery()`, `get_height()`, `takeoff()`, `land()`.

**Beat 4: The first lines (4 s)**
- **ON-SCREEN TEXT:** connect over Wi-Fi
- **NARRATION:** Then we make a drone object called tello, and connect to it over Wi-Fi.
- **VISUAL:** `FirstLines`: `tello = Tello()` and `tello.connect()` type in; Wi-Fi waves to a laptop.

**Beat 5: The first lines (6 s)**
- **ON-SCREEN TEXT:** telemetry = data from the drone
- **NARRATION:** The drone sends data about itself. This is called telemetry. We read the battery level, and print it.
- **VISUAL:** `FirstLines`: `battery = tello.get_battery()` and the `print` line; a gauge rises to 87%.

**Beat 6: The first lines (5 s)**
- **ON-SCREEN TEXT:** Below 50% → do not fly
- **NARRATION:** Below fifty percent, our class rule says: do not fly. Change the battery.
- **VISUAL:** `FirstLines`: `if battery < 50:` and its `print`; the gauge drops to 20% with a red ✗.

**Beat 7: Write a function (7 s)**
- **ON-SCREEN TEXT:** def = define a function
- **NARRATION:** Now put the square in a function. The word deff gives a group of lines a name. Side C M is a value we pass in.
- **VISUAL:** `FlySquare`: `def fly_square(side_cm):` with its lines; labels "the name" and "a value we pass in".

**Beat 8: Write a function (4 s)**
- **ON-SCREEN TEXT:** Forward, turn, read
- **NARRATION:** Four times: move forward, turn ninety degrees, and print the height.
- **VISUAL:** `FlySquare`: Each line glows as the drone flies it on the floor grid; output `Height: 80 cm` (an example).

**Beat 9: Write a function (3 s)**
- **ON-SCREEN TEXT:** From 20 to 500 cm
- **NARRATION:** The Tello takes a move from twenty to five hundred centimetres.
- **VISUAL:** `FlySquare`: A 20 to 500 cm scale with "our 50 ✓".

**Beat 10: Write a function (7 s)**
- **ON-SCREEN TEXT:** Nothing flies until the call
- **NARRATION:** These lines do nothing until we call the function. Fly square, fifty, flies a square with sides of fifty centimetres.
- **VISUAL:** `FlySquare`: `fly_square(50)` types in below the function; the drone takes off and flies the full square.

**Beat 11: Always land (4 s)**
- **ON-SCREEN TEXT:** try: fly
- **NARRATION:** Inside try, the drone takes off and flies the square.
- **VISUAL:** `AlwaysLand`: `else: try: tello.takeoff(), fly_square(50)`; the drone takes off and flies.

**Beat 12: Always land (6 s)**
- **ON-SCREEN TEXT:** finally: land
- **NARRATION:** The lines in finally run at the end, even after an error. So the program always sends the command to land.
- **VISUAL:** `AlwaysLand`: "an error" appears at `fly_square(50)`; `finally:` glows, then `tello.land()`; the drone lands.

**Beat 13: Run it from the terminal (6 s)**
- **ON-SCREEN TEXT:** First: the drone's Wi-Fi
- **NARRATION:** Do the pre-flight checklist. Join the drone's Wi-Fi. Open the terminal, as in Programming.
- **VISUAL:** `RunIt`: A short checklist ticks; the laptop joins TELLO-xxxxxx.

**Beat 14: Run it from the terminal (3 s)**
- **ON-SCREEN TEXT:** cd = go into the folder
- **NARRATION:** Go into the drone code folder with C D.
- **VISUAL:** `RunIt`: `cd programs`, `cd drone-code`.

**Beat 15: Run it from the terminal (3 s)**
- **ON-SCREEN TEXT:** python square.py
- **NARRATION:** Type python square dot pie, and press Enter.
- **VISUAL:** `RunIt`: `python square.py`, Enter.

**Beat 16: Run it from the terminal (7 s)**
- **ON-SCREEN TEXT:** [INFO] is normal
- **NARRATION:** Lines starting with info are the library talking. They are normal. Our own message, Landed, comes last.
- **VISUAL:** `RunIt`: Grey `[INFO]` lines; own lines `Battery: 87 %`, `Height: 80 cm`, `Landed` in yellow.

**Beat 17: Know how to stop it (6 s)**
- **ON-SCREEN TEXT:** Ctrl + C
- **NARRATION:** Keep a hand near the keyboard. If the spotter shouts “Land!”, press Control and C to stop the program.
- **VISUAL:** `StopButton`: Spotter: "LAND!"; keys Ctrl + C; `^C`.

**Beat 18: Know how to stop it (3 s)**
- **ON-SCREEN TEXT:** finally still runs
- **NARRATION:** Then finally runs, and sends the command to land.
- **VISUAL:** `StopButton`: An arrow jumps from `fly_square(50)` to `tello.land()`; the drone lands.

**Beat 19: Know how to stop it (2 s)**
- **ON-SCREEN TEXT:** Hands away!
- **NARRATION:** Never grab near the propellers.
- **VISUAL:** `StopButton`: A hand moves to a propeller; red ✗.

### Try it (10 s + countdown)

- **ON-SCREEN TEXT:** ⏸ Finger test! Trace the path.
- **NARRATION:** Pause the video. On the floor or on paper, move your finger along the path while a friend reads each line of the function. Does your finger come back to the start? Then press play.
- **VISUAL:** A finger traces the square as the lines glow; countdown ring.

**Beat 20: Back at the start? (4 s)**
- **ON-SCREEN TEXT:** 4 sides, 4 quarter turns
- **NARRATION:** Yes. Four sides and four quarter turns bring you back to the start.
- **VISUAL:** `PathAnswer`: The square closes; 4 × 90° = 360°.

### Check (16 s + countdown)

- **ON-SCREEN TEXT:** fly_square(5): what happens?
- **NARRATION:** A learner writes fly square, five. What happens? A: it flies five centimetres. B: an error. Too small, the minimum is twenty. … The drone refuses the move, and Python stops with an error. But first, finally sends the command to land.
- **Answers:** A. It flies 5 cm ✗ · B. Error: 20 is the minimum ✓
- **Why:** The Tello takes moves from 20 to 500 cm.
- **VISUAL:** `fly_square(5)` and the 20 to 500 cm scale; after the answer: `Command 'forward 5' was unsuccessful` in red.

### Recap (9 s)

- **ON-SCREEN TEXT:** 1. Read the battery first · 2. A function names the moves · 3. finally: always land
- **NARRATION:** Remember. Read the battery before take-off. Put the moves in a function. And use try and finally, so the program always sends the command to land.
- **VISUAL:** `Recap`.

### Next (4 s)

- **ON-SCREEN TEXT:** Next: Building and setting up
- **NARRATION:** Next video: building a drone from a kit, safely.
- **VISUAL:** `Closing`.

---

## 12.9 Drones at work

**Goal:** The learner can describe how drones work in five industries, plan a mission with numbers, name the limits, and knows that spraying needs a licence.
**Outcomes:** DR8, DR1 · **Lesson:** Drones at work (last session)

### Hook (13 s)

- **ON-SCREEN TEXT:** Job: 14.2 minutes. · Battery: 14 safe minutes. · How many batteries? · **Drones at work need a plan with numbers**
- **NARRATION:** You know how to round up. A job needs 14.2 minutes in the air. One battery gives 14 safe minutes. How many batteries do you take? One is not enough. Work with drones needs a plan with numbers.
- **VISUAL:** Two bars: the job, 14.2 min, and one battery, 14 safe min. The battery bar is 0.2 min too short. Two batteries appear.

### Show (104 s)

**Beat 1: Mapping (9 s)**
- **ON-SCREEN TEXT:** Many photos → one map
- **NARRATION:** Mapping: the drone flies in rows, and takes photos that overlap. Software finds the same points in many photos, and joins them into one map.
- **VISUAL:** `MapSurvey`: a drone flies rows over a town edge; overlapping photo tiles appear, shared points are marked, and the tiles join into one map. Then a site is measured: 120 × 80 = 9600 m².

**Beat 2: Mapping (6 s)**
- **ON-SCREEN TEXT:** Measure distance and area
- **NARRATION:** On the map you can measure distance and area. This usually needs a bigger drone and more training.

**Beat 3: More jobs for drones (9 s)**
- **ON-SCREEN TEXT:** Inspection
- **NARRATION:** Inspection: look closely at a roof, a bridge or a power line, without climbing. Near power lines, get the owner's written permission.
- **VISUAL:** `Jobs`: one picture for each job: roof, bridge and power line; a field with a weak area and a person walking to it; a thermal search view that finds a person; a pilot and a camera operator.

**Beat 4: More jobs for drones (6 s)**
- **ON-SCREEN TEXT:** Agriculture
- **NARRATION:** Agriculture: a photo shows where the crop is weak. Then a person checks that place on the ground.

**Beat 5: More jobs for drones (7 s)**
- **ON-SCREEN TEXT:** Search and rescue
- **NARRATION:** Search and rescue: a thermal camera shows heat, so it helps to find a person. The rescue team is in command.

**Beat 6: More jobs for drones (4 s)**
- **ON-SCREEN TEXT:** Film
- **NARRATION:** Film: the pilot flies, and a second person controls the camera.

**Beat 7: Spraying needs a licence (5 s)**
- **ON-SCREEN TEXT:** Not for beginners
- **NARRATION:** Some big drones spray pesticide or fertiliser. This is not for beginners.
- **VISUAL:** `Spraying`: a drone sprays lanes; "Licensed operators only"; warning cards for people, animals, water and bees; the two authorities.

**Beat 8: Spraying needs a licence (6 s)**
- **ON-SCREEN TEXT:** Licensed operators only
- **NARRATION:** In many countries it needs special licences, training and permissions, for flying and for the chemicals.

**Beat 9: Spraying needs a licence (4 s)**
- **ON-SCREEN TEXT:** Chemicals can harm
- **NARRATION:** Chemicals can harm people, animals, water and bees.

**Beat 10: Spraying needs a licence (4 s)**
- **ON-SCREEN TEXT:** Ask both authorities
- **NARRATION:** Check with your civil aviation authority and agriculture authority.

**Beat 11: Plan a mission with numbers (6 s)**
- **ON-SCREEN TEXT:** The area
- **NARRATION:** Now plan a mapping job. The site is 400 metres by 300 metres. That is 12 hectares.
- **VISUAL:** `MissionPlan`: the 400 × 300 m site with rows drawn to scale, and the working beside it: 12 ha; 30 m and 10 rows; 4270 m; 854 s = 14.2 min; 20 × 0.7 = 14 min; Python `math.ceil(14.2 / 14)` → `2`; two batteries and a spare.

**Beat 12: Plan a mission with numbers (9 s)**
- **ON-SCREEN TEXT:** The rows
- **NARRATION:** Each photo is 100 metres wide. With seventy percent overlap, the rows are 30 metres apart. That makes 10 rows, about 4.3 kilometres.

**Beat 13: Plan a mission with numbers (4 s)**
- **ON-SCREEN TEXT:** The time
- **NARRATION:** At five metres per second, that is 14.2 minutes.

**Beat 14: Plan a mission with numbers (6 s)**
- **ON-SCREEN TEXT:** The reserve
- **NARRATION:** This battery lasts 20 minutes in the air. We land at thirty percent, so we use only 14 minutes.

**Beat 15: Plan a mission with numbers (7 s)**
- **ON-SCREEN TEXT:** The batteries
- **NARRATION:** 14.2 divided by 14 is just over one. Round up: two batteries. Take one more as a spare.

**Beat 16: Know the limits (3 s)**
- **ON-SCREEN TEXT:** Strong wind ✗ · Rain ✗
- **NARRATION:** Drones do not fly well in strong wind or rain.
- **VISUAL:** `Limits`: wind and rain with ✗; a battery that empties; night and out of sight with "special permission?"; walking, binoculars and a ladder with ✓.

**Beat 17: Know the limits (2 s)**
- **ON-SCREEN TEXT:** Short battery life
- **NARRATION:** Batteries last a short time.

**Beat 18: Know the limits (4 s)**
- **ON-SCREEN TEXT:** Special permission
- **NARRATION:** Night flying and flying out of sight usually need special permission.

**Beat 19: Know the limits (4 s)**
- **ON-SCREEN TEXT:** Is a drone the best tool?
- **NARRATION:** And sometimes walking, binoculars or a ladder is cheaper and safer.

### Try it (11 s + 12 s pause)

- **ON-SCREEN TEXT:** ⏸ Plan one job near you.
- **NARRATION:** Pause the video. Think of one job near you. Answer three questions. What is the job? Is a drone really the best tool? What could go wrong? Write your answers. Then press play.
- **VISUAL:** `PauseAndTry` with three question cards.

### Check

- **ON-SCREEN TEXT:** “Spray my tomatoes with your small drone!”
- **NARRATION:** A farmer asks you to spray his tomatoes with your small drone. What do you say? A: yes, if the field is small. B: no, refer him to a licensed operator. … No. Spraying needs a special licence, training, the right equipment and permissions. Send him to a qualified operator.
- **Answers:** A. Yes, if the field is small ✗ · B. No: refer him to a licensed operator ✓
- **Why:** It can harm people, animals, water and bees.
- **VISUAL:** `Quiz` with a tomato field and a small drone.

### Recap (12 s)

- **ON-SCREEN TEXT:** 1. Overlapping photos make one map · 2. Plan: area, time, reserve, batteries · 3. Spraying = licence · 4. Limits: wind, rain, battery, law
- **NARRATION:** Remember. Overlapping photos make one map. Plan the area, the time, the reserve and the batteries. Spraying needs a special licence. And check the limits: wind, rain, battery and law.
- **VISUAL:** `Recap`.

### Next (15 s)

- **ON-SCREEN TEXT:** Well done! Now build something useful
- **NARRATION:** This is the end of the whole course. Well done! You can write Python, design a database, publish a website, and plan and program a safe flight. Choose one real problem near you, and build something for it. When you fly, always check the rules first.
- **VISUAL:** `Closing`.

---

## 12.10 FPV and other drones

**Goal:** The learner can choose a kind of drone for a job, explain FPV and its two links, and say how Angle mode and Acro mode differ.
**Outcomes:** DR9 · **Lesson:** FPV and other drones

### Hook (9 s)

- **ON-SCREEN TEXT:** You timed code in milliseconds · Drone: 20 metres per second · Its video: 30 ms late · How far does it fly in 30 ms?
- **NARRATION:** You have timed code in milliseconds. Now a drone flies at twenty metres per second, and its video arrives thirty milliseconds late. How far does it fly in that time?
- **VISUAL:** `LateVideo`: "0.030 s = 30 ms", then a drone with a pale copy behind it (the late picture) and a question mark.

### Show

**Beat 1: Five kinds of drone (6 s)**
- **ON-SCREEN TEXT:** Camera drone
- **NARRATION:** A camera drone uses GPS. It holds its position by itself, but it is not made for racing.
- **VISUAL:** `Kinds`: a camera drone from above holds its place inside a dashed circle, with a line to a GPS satellite. A strip below shows all five kinds.

**Beat 2: Five kinds of drone (8 s)**
- **ON-SCREEN TEXT:** FPV quad
- **NARRATION:** An FPV quad is fast and turns quickly. But most cannot hold their position, so the pilot corrects all the time.
- **VISUAL:** `Kinds`: a small open FPV quad flies fast curves.

**Beat 3: Five kinds of drone (7 s)**
- **ON-SCREEN TEXT:** Fixed wing
- **NARRATION:** A fixed-wing drone is a small aeroplane. Its wing makes the lift, so it can fly for longer. But it cannot hover.
- **VISUAL:** `Kinds`: a small aeroplane over moving ground.

**Beat 4: Five kinds of drone (8 s)**
- **ON-SCREEN TEXT:** VTOL
- **NARRATION:** VTOL means vertical take-off and landing. It takes off like a quad, and cruises like a plane. But it costs more.
- **VISUAL:** `Kinds`: a plane with four extra propellers rises, then its lift propellers stop and the ground moves.

**Beat 5: Five kinds of drone (6 s)**
- **ON-SCREEN TEXT:** Trainer drone
- **NARRATION:** A trainer drone is small and light, with propeller guards. It is good indoors, but not in wind.
- **VISUAL:** `Kinds`: a small drone with propeller guards on a classroom floor.

**Beat 6: FPV: two separate links (12 s)**
- **ON-SCREEN TEXT:** Video link
- **NARRATION:** FPV means first person view. The pilot flies by the drone's own live camera. The camera feeds the video transmitter, or VTX. Its antenna sends the picture to goggles, or a screen.
- **VISUAL:** `TwoLinks`: camera, VTX, antenna and goggles appear in a row; dots move along the arrows.

**Beat 7: FPV: two separate links (7 s)**
- **ON-SCREEN TEXT:** Control link
- **NARRATION:** The control link is separate: radio, receiver, flight controller. One link can fail while the other still works.
- **VISUAL:** `TwoLinks`: a second row: radio, receiver, flight controller. The control link gets a ✗ while the video link keeps a ✓.

**Beat 8: FPV: two separate links (8 s)**
- **ON-SCREEN TEXT:** Analog or digital
- **NARRATION:** Analog video has lower quality, and fades to noise. Digital video is sharper, but it costs more, and it can freeze.
- **VISUAL:** `TwoLinks`: two camera pictures. The analog one fills with noise; the digital one stops moving.

**Beat 9: Latency: delay becomes distance (14 s)**
- **ON-SCREEN TEXT:** speed × time
- **NARRATION:** This delay is called latency. Distance is speed times time. Thirty milliseconds is zero point zero three seconds. Twenty times zero point zero three is zero point six metres. The pilot sees where the drone was, not where it is.
- **VISUAL:** `LatencySum`: the sum appears line by line. A drone moves along a ruler from 0 to 0.6 m; its pale copy stays at 0.

**Beat 10: Angle mode and Acro mode (5 s)**
- **ON-SCREEN TEXT:** Angle: stick sets the tilt
- **NARRATION:** In Angle mode, the stick sets a tilt angle. Centre the stick, and the drone goes level.
- **VISUAL:** `AngleAcro`: stick and drone from behind. Stick right: 30° of tilt. Stick centred: 0°.

**Beat 11: Angle mode and Acro mode (8 s)**
- **ON-SCREEN TEXT:** Acro: stick sets the turn speed
- **NARRATION:** In Acro mode, or rate mode, the stick sets a rotation speed. Centre the stick, and it stops rotating, but it keeps its tilt.
- **VISUAL:** `AngleAcro`: stick right: the tilt grows. Stick centred: the tilt stays at 40°.

**Beat 12: Angle mode and Acro mode (7 s)**
- **ON-SCREEN TEXT:** Same stick, both modes
- **NARRATION:** The same stick, then centred. Angle goes level. Acro stays tilted, until the pilot pushes the other way.
- **VISUAL:** `AngleAcro`: both panels move together; in Acro the stick must go left to bring the drone level.

**Beat 13: Common FPV sizes (12 s)**
- **ON-SCREEN TEXT:** Whoop · 3-inch · 5-inch
- **NARRATION:** A whoop is tiny, with a duct round each propeller. It flies indoors. A three-inch is bigger. A five-inch is the common size for racing and freestyle. It is fast, and it can injure badly.
- **VISUAL:** `Sizes`: three quads grow in size, with the propeller diameter marked: 3 in = 7.6 cm, 5 in = 12.7 cm.

**Beat 14: Common FPV sizes (5 s)**
- **ON-SCREEN TEXT:** What FPV is used for
- **NARRATION:** FPV is used for racing, for film, and to inspect roofs, bridges and tanks.
- **VISUAL:** `Sizes`: three cards: racing, film, inspection.

**Beat 15: Rules and failsafe (12 s)**
- **ON-SCREEN TEXT:** An observer beside you
- **NARRATION:** Goggles hide the sky. So many authorities require an observer beside the pilot. The observer watches the drone directly, and can always talk to the pilot. FPV is not permission to fly out of sight.
- **VISUAL:** `Rules`: a pilot in goggles, an observer beside them with a sight line to the drone. The drone goes behind buildings and gets a ✗.

**Beat 16: Rules and failsafe (8 s)**
- **ON-SCREEN TEXT:** Video uses radio power
- **NARRATION:** The video uses radio power. Some countries need a radio licence, or limit the power and the channels. Check your own authority.
- **VISUAL:** `Rules`: radio waves leave the drone; four questions appear.

**Beat 17: Rules and failsafe (11 s)**
- **ON-SCREEN TEXT:** Failsafe: test, props off
- **NARRATION:** Failsafe is what the drone does when the control link is lost. For example, it stops the motors and drops. Test it, propellers off: switch off the radio, and check what the motors do.
- **VISUAL:** `Rules`: the link is lost and the drone drops. Then a bench test with "PROPS OFF": the radio goes off and the motors stop.

### Try it (9 s + 10 s pause)

- **ON-SCREEN TEXT:** ⏸ Which kind of drone? 1. Learn to hover, in a classroom. 2. Photograph a roof, holding still. 3. Map a very large area in one flight.
- **NARRATION:** Pause the video. Choose a drone for each job. Hover in a classroom. Photograph a roof, holding still. Map a very large area in one flight.
- **VISUAL:** `PauseAndTry` with a numbered list.

### Answer

**Answer: match the job (9 s)**
- **ON-SCREEN TEXT:** Job first, then drone
- **NARRATION:** One, a trainer drone. Two, a camera drone: it holds its position. Three, a fixed wing or a VTOL: they fly for longer.
- **VISUAL:** `JobMatch`: three jobs, each joined by an arrow to the right drone.

### Check (11 s + 5 s pause)

- **ON-SCREEN TEXT:** Acro mode. The drone is tilted right. You centre the stick. What happens?
- **NARRATION:** You are in Acro mode, tilted to the right. You centre the stick. Does the drone go level, or keep its tilt? … It keeps its tilt. A centred stick means a rotation speed of zero.
- **Answers:** A. It goes level ✗ · B. It keeps its tilt ✓
- **Why:** In Acro, a centred stick means rotation speed 0.
- **VISUAL:** `Quiz` with `TiltQuiz`: the drone tilts right in Acro, the stick returns to the centre, a question mark appears.

### Recap (9 s)

- **ON-SCREEN TEXT:** 1. Choose the drone for the job · 2. Angle goes level. Acro keeps its tilt · 3. FPV: observer beside you, check your rules
- **NARRATION:** Remember. Choose the drone for the job. Angle goes level. Acro keeps its tilt. For FPV, have an observer beside you, and check your rules.
- **VISUAL:** `Recap`.

### Next (5 s)

- **ON-SCREEN TEXT:** Next: Drones at work →
- **NARRATION:** Next video: drones at work. Maps, inspection and mission plans.
- **VISUAL:** `Closing`.

---

## 12.11 Simulators to try

**Goal:** The learner can choose a simulator for their computer, start in Angle mode, and follow a practice plan.
**Outcomes:** DR4, DR9 · **Lesson:** Session 4; FPV and other drones

### Hook (13 s)

- **ON-SCREEN TEXT:** Python error: costs nothing · Real crash: parts, or an injury · Simulator crash: costs nothing · Make your mistakes in the simulator
- **NARRATION:** In Python, you ran a program, read the error, and ran it again. The mistake cost nothing. A real drone crash can break a propeller or a motor, or injure someone. In a simulator, you press one key and fly again.
- **VISUAL:** `ErrorIsFree`: a Python error is fixed and run again; a real drone falls and breaks; a simulator drone crashes, the R key is pressed and it flies again.

### Show

**Beat 1: Start here: fpv0 (12 s)**
- **ON-SCREEN TEXT:** Free, in the browser
- **NARRATION:** Start with fpv0. It is free, and it needs no account. Open fpv0.com in the browser, on a phone or a PC. The device needs at least four gigabytes of memory.
- **VISUAL:** `Fpv0`: a laptop and a phone show our own simple drawing of a simulator.

**Beat 2: Start here: fpv0 (8 s)**
- **ON-SCREEN TEXT:** Press ANGLE first
- **NARRATION:** There are two modes. Acro is the harder mode. So press ANGLE first. Now push the right stick, and let go. The drone goes level by itself.
- **VISUAL:** `Fpv0`: a pointer presses ANGLE; the right stick moves, the drone tilts, then goes level.

**Beat 3: Start here: fpv0 (11 s)**
- **ON-SCREEN TEXT:** Mode 2 sticks, or keys
- **NARRATION:** The two sticks on the screen use Mode 2. On a keyboard, W and S are throttle. A and D are yaw. The arrow keys are pitch and roll. R puts you back at the start.
- **VISUAL:** `Fpv0`: keys light up as the on-screen sticks and the drone move.

**Beat 4: Start here: fpv0 (7 s)**
- **ON-SCREEN TEXT:** Then it works offline
- **NARRATION:** Install it from the browser. It is only about one point four megabytes. After that, it works without internet.
- **VISUAL:** `Fpv0`: the page moves to a phone home screen; the internet symbol is crossed out and the drone still flies.

**Beat 5: Two programs to install (12 s)**
- **ON-SCREEN TEXT:** Static Horizon
- **NARRATION:** Static Horizon is made for weak laptops. Four gigabytes of memory is enough, and it needs no separate graphics card. It is free for personal use. A paid training centre should ask the author first.
- **VISUAL:** `TwoPrograms`: a card with 4 GB of memory filled in; a note about the licence.

**Beat 6: Two programs to install (9 s)**
- **ON-SCREEN TEXT:** FPV.SkyDive
- **NARRATION:** FPV.SkyDive is free on Steam. It wants eight gigabytes of memory and a graphics card. On a weak computer, use one of the other two.
- **VISUAL:** `TwoPrograms`: a second card with 8 GB filled in.

**Beat 7: Test your drone code (12 s)**
- **ON-SCREEN TEXT:** Change one line
- **NARRATION:** Soon you will fly a small Tello drone with Python. This library lets you test that code without a drone. Install it with pip. Then change the import line, from djitellopy, to djitellopySim.
- **VISUAL:** `TelloSim`: `python -m pip install djitellopy-sim` is typed; the first line changes from `from djitellopy import Tello` to `from djitellopySim import Tello`.

**Beat 8: Test your drone code (10 s)**
- **ON-SCREEN TEXT:** Same code, no drone
- **NARRATION:** The rest stays the same. Connect. Take off. Move forward one hundred centimetres. Turn ninety degrees. Land. The drone flies in a window on your screen.
- **VISUAL:** `TelloSim`: code lines light up one by one while a drone in a window takes off, moves 100 cm, turns 90° and lands.

**Beat 9: Real flight code, pretend drone (12 s)**
- **ON-SCREEN TEXT:** SITL
- **NARRATION:** Mission Planner is a free Windows program for planning flights. It has a simulator called SITL: software in the loop. The real flight code runs on your computer, and controls a pretend drone.
- **VISUAL:** `Sitl`: "REAL flight code" and "PRETEND drone" joined in a loop: motor speeds one way, height and tilt back.

**Beat 10: Real flight code, pretend drone (10 s)**
- **ON-SCREEN TEXT:** Model first, then click
- **NARRATION:** Open the Simulation tab. Choose the frame under Model first. Then click the multirotor. Put waypoints on the map, and watch the drone fly them. It needs a stronger computer.
- **VISUAL:** `Sitl`: Simulation tab, Model, multirotor; then a map with five waypoints and a drone that flies them.

**Beat 11: Your practice plan (13 s)**
- **ON-SCREEN TEXT:** 3 times each, no crash
- **NARRATION:** Practise in this order, in Angle mode. One, hover for thirty seconds. Two, fly a square. Three, fly a figure of eight. Four, land on a mark. Do each one three times without a crash. Then go to the next.
- **VISUAL:** `PracticePlan`: six cards; four light up in turn, then each gets three ticks.

**Beat 12: Your practice plan (7 s)**
- **ON-SCREEN TEXT:** Nose-in, then Acro
- **NARRATION:** Five, nose-in. The drone faces you, so left and right look reversed. Six, only now, try Acro.
- **VISUAL:** `PracticePlan`: cards five and six light up.

**Beat 13: Closer to real flying (8 s)**
- **ON-SCREEN TEXT:** Sticks are better than keys
- **NARRATION:** A key is only on or off. A stick can move a little. So a USB controller, or a radio in joystick mode, is better than keys.
- **VISUAL:** `RealSticks`: a key jumps between 0% and 100%; a stick moves smoothly.

**Beat 14: Closer to real flying (6 s)**
- **ON-SCREEN TEXT:** Skill is not permission
- **NARRATION:** But simulator skill is not permission to fly outside. The law, and your trainer's rules, still apply.
- **VISUAL:** `RealSticks`: the arrow from the simulator to outside is crossed out; "Law + trainer's rules" covers the drone outside.

### Try it (12 s + 10 s pause)

- **ON-SCREEN TEXT:** ⏸ Hover for 30 seconds. 1. Open fpv0.com. 2. Press ANGLE. 3. Take off, and hold still. No internet? Write down which simulator fits your computer, and why.
- **NARRATION:** Pause the video. Open fpv0.com, and press ANGLE. Take off, and hover for thirty seconds. No internet? Then write down which simulator fits your computer, and why.
- **VISUAL:** `PauseAndTry` with a numbered list.

### Check (17 s + 5 s pause)

- **ON-SCREEN TEXT:** 4 GB of memory, no graphics card. Which one can you use to practise hovering?
- **NARRATION:** Your laptop has four gigabytes of memory, and no graphics card. Which one can you use to practise hovering? FPV.SkyDive, Static Horizon, or neither? … Static Horizon. It is made for weak laptops. FPV.SkyDive wants eight gigabytes and a graphics card.
- **Answers:** A. FPV.SkyDive ✗ · B. Static Horizon ✓ · C. Neither ✗
- **Why:** It is made for weak laptops. SkyDive wants 8 GB and a graphics card.
- **VISUAL:** `Quiz`.

### Recap (10 s)

- **ON-SCREEN TEXT:** 1. Start with fpv0, in ANGLE mode · 2. Test Python code with djitellopy-sim · 3. 3 times without a crash, then the next step
- **NARRATION:** Remember. Start with fpv0, in Angle mode. Test your Python code in a simulator before a real flight. And do each step three times without a crash, before the next.
- **VISUAL:** `Recap`.

### Next (4 s)

- **ON-SCREEN TEXT:** Next: Pre-flight checklist →
- **NARRATION:** Next video: the pre-flight checklist, before every real flight.
- **VISUAL:** `Closing`.

---

## New components needed for this series

| Component | Used in | What it does |
|---|---|---|
| `FlyZoneMap`, `SightLine` | 12.1 | Top-down town map; red no-fly circles grow over places; a side view with a pilot's sight cone that turns red behind a building |
| `CellVoltage`, `ThermalRunaway` | 12.2 | Cells and their voltage, one alone and three in series; a damaged cell in a heat loop |
| `BuildSteps` | 12.7 | Numbered assembly steps with parts dropping into place and ✓ / ✗ checks |
| `WhyChecklist`, `GoNoGo`, `BatteryReport` | 12.5 | A checklist in memory and on paper; battery and wind limits as bars; a Python script and its real output as a bar chart |
| `FlySquare`, `AlwaysLand` | 12.8 | A top-down floor grid where a drone moves in step with the lines of `fly_square()`; try / finally with a landing |
| `MapSurvey`, `MissionPlan` | 12.9 | Survey rows and overlapping photos that join into one map; a site drawn to scale with the mission numbers |
