# Drones: Video Scripts (12.1–12.9)

Scripts for the Topic 12 video series. Each video follows the lesson shape from LEARNING-PLAN.md Part A: **Hook → Show → Try it → Check → Recap → Next**. Facts match the lesson plans in [`../lesson-plans/`](../lesson-plans/00-overview.md).

**How to read these scripts**

- **ON-SCREEN TEXT** is short and large. It goes in `i18n/<lang>.json`. Text is brown, numbers blue; right answers green ✓, wrong red ✗.
- **NARRATION** is read by a text-to-speech voice first, then recorded per language. About 130 words per minute. Numbers and symbols are written as they are spoken.
- **VISUAL** names the Remotion component. Built: `TitleCard`, `AnalogyCard`, `Points`, `Closing`, `DroneParts`, `BlocksToCode`. To build: `PauseAndTry`, `Quiz`, `Recap`, `DroneMotors`, `SticksDemo`, `ChecklistTicker`, `TerminalDemo`. New components for this topic are marked **(new)** and described where first used.
- Every video opens with a `TitleCard` (number and title) and ends with `Closing`. These are not repeated below.

| # | Video | Outcomes | Lessons | Narration (at 130 words/min) |
|---|---|---|---|---|
| 12.1 | Safety and the law | DR1 | Session 1 | about 2.9 min |
| 12.2 | Battery safety | DR2 | Session 2 | about 2.6 min |
| 12.3 | How a drone flies | DR3 | Session 3 | about 2.6 min |
| 12.4 | The controls | DR4 | Session 4, 5 | about 2.3 min |
| 12.5 | Pre-flight checklist | DR5 | Session 5, 6, 8 | about 2.4 min |
| 12.6 | Parts of a drone | DR7 | Session 3, 7 | about 2.1 min |
| 12.7 | Building and setting up | DR7 | Session 7 | about 2.9 min |
| 12.8 | Programming a drone | DR6 | Session 5, 6 | about 2.8 min |
| 12.9 | Drones on the farm | DR8, DR1 | Session 8 | about 2.5 min |

---

## 12.1 Safety and the law

**Goal:** The learner can say where they may not fly, what "line of sight" means, why privacy matters, and who makes the rules.
**Outcomes:** DR1 · **Lesson:** Session 1

### Hook (12 s)

- **ON-SCREEN TEXT:** The sky is a road
- **NARRATION:** Think of the main road through the village. A goat walks onto the road. A lorry is coming. What happens? An accident. The sky is also a road. A drone in the wrong place is like that goat.
- **VISUAL:** `AnalogyCard`: left, a goat on a village road with a lorry; right, a small drone in the sky with an aeroplane far away. A dotted line joins the goat and the drone.

### Show (85 s)

**Beat 1: Who makes the rules (15 s)**
- **ON-SCREEN TEXT:** Civil aviation authority
- **NARRATION:** Every country has an office that makes the rules for the sky. It is called the civil aviation authority. In your country it has its own name. Your trainer will tell you. Always check its rules before you fly. Rules are different in every country, and they change.
- **VISUAL:** A government building icon with a sky-blue flag. A blank name plate fills in with "______" and a pencil. A calendar page flips to show "rules change".

**Beat 2: Registration (10 s)**
- **ON-SCREEN TEXT:** Register? Check.
- **NARRATION:** In many countries you must register yourself or the drone, or get a pilot certificate, before you fly. Check what your country asks.
- **VISUAL:** A card with a drone picture and an empty tick box. A magnifying glass passes over it.

**Beat 3: No-fly places (20 s)**
- **ON-SCREEN TEXT:** No-fly zones
- **NARRATION:** Some places are no-fly zones. Never near an airport or an airstrip. Never near restricted sites, like a prison, a military area or a power station, unless you have written permission. Never over crowds: a market, a football match, a funeral.
- **VISUAL:** `FlyZoneMap` **(new)**: a top-down village map (school, market, airstrip, fenced power substation, fields, houses, football field with a match, road, river). Red circles grow one by one over the airstrip, the substation, the market and the football field.

**Beat 4: Line of sight (20 s)**
- **ON-SCREEN TEXT:** Keep it in sight
- **NARRATION:** When you herd cattle, you keep the animals where you can see them. If one goes over the hill, you cannot see the danger. A drone is the same. You must see it with your own eyes, not only on the phone screen. This is called visual line of sight.
- **VISUAL:** `FlyZoneMap` side view: a pilot with a yellow sight cone. The drone flies behind a tree; the cone turns red and a ✗ appears. It flies back into the cone; ✓.

**Beat 5: Privacy (20 s)**
- **ON-SCREEN TEXT:** Ask first
- **NARRATION:** A drone camera can see over a wall. Imagine a stranger filming your house and your children. How would you feel? So never film people or homes without permission. Over a field, point the camera at the crops, not at the houses next door. And ask the landowner before you fly over their land.
- **VISUAL:** A house with a wall; a camera icon with an eye. A red ✗ over the house. The camera turns down to a maize field; green ✓.

### Try it (25 s)

- **ON-SCREEN TEXT:** ⏸ Pause. Draw your home area. Red = no fly. Green = maybe.
- **NARRATION:** Pause the video now. On paper, draw a small map of the area around your home. Is there an airstrip, a restricted site, a school or a market? Colour those red. Colour open fields green. Then press play.
- **VISUAL:** `PauseAndTry` with a countdown ring over the `FlyZoneMap`, red and green markers dropping onto it.

### Check (18 s)

- **ON-SCREEN TEXT:** Can I fly here?
- **NARRATION:** Your uncle asks you to film his maize field. A football match is on in the next field. Can you fly now? Choose. … The answer is: not now. The match is a crowd. Wait until it ends, check the rules, ask your uncle, and keep the drone in sight.
- **Answers:** A. Yes, it is my uncle's field ✗ · B. Not now: there is a crowd next to it ✓
- **Why:** A field can be fine, but never fly over or near a crowd.
- **VISUAL:** `Quiz`: the field and the football match side by side; five-second countdown; B turns green.

### Recap (10 s)

- **ON-SCREEN TEXT:** 1. Check the rules · 2. No airports, restricted sites, crowds · 3. Keep it in sight. Ask first.
- **NARRATION:** Remember. Check your civil aviation authority's rules. No airports, restricted sites or crowds. Keep the drone in sight, and ask before you film or fly over someone's land.
- **VISUAL:** `Recap` with three icons: building, red circle, eye.

### Next (5 s)

- **ON-SCREEN TEXT:** Next: Battery safety
- **NARRATION:** Next video: the drone's battery, and how to keep it safe.
- **VISUAL:** `Closing` with a battery icon.

---

## 12.2 Battery safety

**Goal:** The learner can check a LiPo battery, charge it the safe way, and say what to do if it puffs or burns.
**Outcomes:** DR2 · **Lesson:** Session 2

### Hook (12 s)

- **ON-SCREEN TEXT:** Power in a small packet
- **NARRATION:** A paraffin lamp or a gas cylinder gives light and heat. Very useful. But knock it over, and there is fire. A drone battery is the same: a lot of power in a small packet.
- **VISUAL:** `AnalogyCard`: a paraffin lamp on the left, a flat drone battery on the right, both glowing softly.

### Show (85 s)

**Beat 1: What is a LiPo (12 s)**
- **ON-SCREEN TEXT:** LiPo = Lithium Polymer
- **NARRATION:** Drone batteries are called LiPo. That means lithium polymer. Inside are thin layers, like the pages of a book. If the layers are damaged, the battery can get hot, swell up and burn.
- **VISUAL:** `BatteryCompare` **(new)**: a battery that turns see-through to show thin layers like book pages. One layer gets a red crack and glows.

**Beat 2: Good or puffed (18 s)**
- **ON-SCREEN TEXT:** Puffed = finished
- **NARRATION:** When milk goes bad in a closed packet, the packet swells. A swollen battery is the same. We call it puffed. A puffed battery is finished. Do not charge it. Do not fly it. Put it away safely.
- **VISUAL:** `BatteryCompare`: a flat, firm battery with green ✓ on the left; a swollen "pillow" battery with red ✗ on the right. A small milk packet swells beside it.

**Beat 3: Check five things (15 s)**
- **ON-SCREEN TEXT:** Shape · Skin · Wires · Heat · Smell
- **NARRATION:** Before every charge and every flight, check five things. Shape: flat and firm. Skin: no cuts or dents. Wires: no bare copper. Heat: cool when resting. Smell: no sweet or chemical smell.
- **VISUAL:** `ChecklistTicker` with five lines, each ticked as a finger points at that part of the battery.

**Beat 4: The golden rules (25 s)**
- **ON-SCREEN TEXT:** Right charger. In the bag. On concrete. Never alone. Never puffed.
- **NARRATION:** Now charging. Say the golden rules with me. Right charger: only the one made for this battery. In the bag: a LiPo-safe bag. On the floor or concrete, never on a bed. Never alone: stay in the room and check it. Never puffed. And let a hot battery cool before you charge it. Never charge it and leave it.
- **VISUAL:** A charging station builds up piece by piece: concrete floor, LiPo bag, the right charger, sand bucket and extinguisher nearby, a person sitting and watching. A bed appears with a red ✗. A clock shows "overnight" with a red ✗.

**Beat 5: If it smokes (15 s)**
- **ON-SCREEN TEXT:** "Battery fire!" Move away.
- **NARRATION:** If a battery smokes, shout "Battery fire!" and move everyone away. If it is safe, use tongs to put it in the sand bucket, outside. If it is burning hard, do not touch it. Get people out, and call for help.
- **VISUAL:** Simple figures step back. Tongs lift a smoking battery into a metal bucket of sand. A second panel: flames, figures leaving, a phone icon.

### Try it (25 s)

- **ON-SCREEN TEXT:** ⏸ Pause. Check your phone battery.
- **NARRATION:** Pause the video. Find a phone or a power bank at home. Look at it from the side. Is it flat, or is it swelling? Is the back cover lifting? If it is swollen, stop using it and tell someone. Then press play.
- **VISUAL:** `PauseAndTry`: a phone seen from the side, a ruler laid along it; countdown ring.

### Check (18 s)

- **ON-SCREEN TEXT:** It looks like a small pillow. Charge it?
- **NARRATION:** A battery looks like a small pillow. Can you charge it? Choose. … No. It is puffed. Set it aside in sand or a LiPo bag, away from people, and dispose of it properly.
- **Answers:** A. Yes, slowly ✗ · B. No, it is puffed ✓
- **Why:** Swelling means something bad is happening inside. Charging could start a fire.
- **VISUAL:** `Quiz` with the swollen battery; five-second countdown; B turns green.

### Recap (10 s)

- **ON-SCREEN TEXT:** 1. Check before use · 2. Puffed = finished · 3. Never charge it and leave it
- **NARRATION:** Remember. Check every battery before you use it. Puffed means finished. And never charge it and leave it.
- **VISUAL:** `Recap` with three icons: magnifying glass, pillow battery, watching eye.

### Next (5 s)

- **ON-SCREEN TEXT:** Next: How a drone flies
- **NARRATION:** Next video: how four propellers make a drone fly.
- **VISUAL:** `Closing` with a spinning propeller.

---

## 12.3 How a drone flies

**Goal:** The learner can explain how changing the speed of four motors makes a quadcopter climb, move and turn.
**Outcomes:** DR3 · **Lesson:** Session 3

### Hook (12 s)

- **ON-SCREEN TEXT:** Push air down, go up
- **NARRATION:** Watch a hawk over the fields. To go up, it flaps hard and pushes air down. A drone has no flapping wings. It has four spinning propellers. Each one pushes air down, so the drone goes up.
- **VISUAL:** `AnalogyCard`: a bird flapping with arrows of air going down; beside it a drone with four down arrows.

### Show (90 s)

**Beat 1: Two spin each way (20 s)**
- **ON-SCREEN TEXT:** 2 clockwise ↻ · 2 counter-clockwise ↺
- **NARRATION:** Two people stir a big pot of ugali. If both stir the same way, the pot starts turning on the fire. If one stirs one way and one the other way, the pot stays still. A drone is the same. Two propellers spin clockwise, and two spin counter-clockwise. The ones on the same diagonal spin the same way.
- **VISUAL:** A pot with two sticks stirring; it spins, then stops when one stick reverses. Then `DroneMotors` **(to build)** top view: four motors in an X, front marked, with ↻ on front-left and back-right, ↺ on front-right and back-left.

**Beat 2: The brain (10 s)**
- **ON-SCREEN TEXT:** Flight controller = brain
- **NARRATION:** The flight controller is the drone's brain. It changes the speed of each motor many times every second.
- **VISUAL:** `DroneMotors`: a small chip in the centre glows; four speed bars appear beside the motors.

**Beat 3: Climb and hover (15 s)**
- **ON-SCREEN TEXT:** All 4 faster = climb
- **NARRATION:** All four motors faster: more push, so the drone climbs. All four slower: it comes down. Just enough push to hold its weight: it hovers.
- **VISUAL:** `DroneMotors`: all four bars rise together and a side-view drone rises; bars fall and it sinks; bars settle in the middle and it holds still.

**Beat 4: Pitch: forward (15 s)**
- **ON-SCREEN TEXT:** Back 2 faster = forward
- **NARRATION:** The back two motors faster than the front two. The nose dips, and the drone moves forward. This is called pitch.
- **VISUAL:** `DroneMotors`: back two bars rise; side view tilts nose-down and slides forward. Label "pitch".

**Beat 5: Roll: sideways (15 s)**
- **ON-SCREEN TEXT:** Left 2 faster = move right
- **NARRATION:** The left two motors faster than the right two. The drone tips to the right, and slides right. This is called roll. Like a bird tipping one wing.
- **VISUAL:** `DroneMotors`: left two bars rise; front view tips right and slides right. Label "roll".

**Beat 6: Yaw: turn on the spot (15 s)**
- **ON-SCREEN TEXT:** Clockwise pair faster = turn left
- **NARRATION:** Now the clockwise pair spins faster than the counter-clockwise pair. The two pairs no longer cancel out, so the body turns the other way. The drone turns on the spot to the left. Speed up the other pair, and it turns right. This is called yaw.
- **VISUAL:** `DroneMotors`: the two ↻ bars rise; the top-view drone rotates counter-clockwise. Then the two ↺ bars rise and it rotates clockwise. Label "yaw".

### Try it (25 s)

- **ON-SCREEN TEXT:** ⏸ Pause. Be the drone with your hands.
- **NARRATION:** Pause the video. Hold your flat hand out like a drone. Show me climb: lift it up. Forward: tip the front down. Move right: tip it to the right. Turn: twist it on the spot. Say each word out loud. Then press play.
- **VISUAL:** `PauseAndTry`: a flat hand icon doing each move in turn, with the words climb, pitch, roll, yaw; countdown ring.

### Check (18 s)

- **ON-SCREEN TEXT:** Go forward. Which motors speed up?
- **NARRATION:** You want the drone to go forward. Which motors speed up? Choose. … The back two. The nose dips forward and the drone moves forward.
- **Answers:** A. The front two ✗ · B. The back two ✓ · C. All four ✗
- **Why:** Faster back motors lift the back, so the nose dips and the push goes forward.
- **VISUAL:** `Quiz` over `DroneMotors`; five-second countdown; the back bars light green.

### Recap (10 s)

- **ON-SCREEN TEXT:** 1. Props push air down · 2. Two each way · 3. Motor speeds = climb, pitch, roll, yaw
- **NARRATION:** Remember. Propellers push air down. Two spin each way, so the body does not spin. And changing the four motor speeds makes the drone climb, pitch, roll and yaw.
- **VISUAL:** `Recap`.

### Next (5 s)

- **ON-SCREEN TEXT:** Next: The controls
- **NARRATION:** Next video: the two sticks that control all of this.
- **VISUAL:** `Closing` with two sticks.

---

## 12.4 The controls

**Goal:** The learner can name throttle, yaw, pitch and roll and show each on the Mode 2 sticks.
**Outcomes:** DR4 · **Lessons:** Session 4 (simulator), Session 5 (first hover)

### Hook (12 s)

- **ON-SCREEN TEXT:** Up, down, and turn on the spot
- **NARRATION:** A bicycle goes forward, back, left and right. A drone does that too. But it also goes up and down, and it can turn on the spot. So it needs two sticks.
- **VISUAL:** `AnalogyCard`: a bicycle with four arrows; a drone with six arrows and a turning arrow.

### Show (85 s)

**Beat 1: Four words with your body (25 s)**
- **ON-SCREEN TEXT:** Throttle · Yaw · Pitch · Roll
- **NARRATION:** Four controls. Throttle: up and down. Lift your arms up. Yaw: turn on the spot. Turn your head, like a herder looking for a lost goat. Pitch: forward and back. Nod your head forward. Roll: slide sideways. Lean your body to one side.
- **VISUAL:** A simple figure does each action as its word appears; a small drone beside it copies the movement.

**Beat 2: Left stick in Mode 2 (18 s)**
- **ON-SCREEN TEXT:** Left stick: throttle + yaw
- **NARRATION:** In Mode 2, the most common mode, the left stick does height and turning. Push it up: throttle up, the drone climbs. Push it left or right: yaw, the drone turns on the spot.
- **VISUAL:** `SticksDemo` **(to build)**: the left stick moves up and the drone rises; left stick right and the drone turns right.

**Beat 3: Right stick in Mode 2 (18 s)**
- **ON-SCREEN TEXT:** Right stick: pitch + roll
- **NARRATION:** The right stick does where it goes. Push it up: pitch forward. Pull it down: back. Push it left or right: roll, the drone slides sideways.
- **VISUAL:** `SticksDemo`: right stick up, the drone flies forward; down, back; right, it slides right.

**Beat 4: Mode 1 (8 s)**
- **ON-SCREEN TEXT:** Mode 1: throttle on the right
- **NARRATION:** Some pilots use Mode 1. There, throttle and roll are on the right stick. Pick one mode. In our class we use Mode 2.
- **VISUAL:** `SticksDemo` swaps the labels briefly to Mode 1, then back to Mode 2 with a green ✓.

**Beat 5: Drone facing you (16 s)**
- **ON-SCREEN TEXT:** Back towards you
- **NARRATION:** Lead a cow from behind, and its left is your left. If it turns to face you, its left is your right. A drone is the same. So beginners always keep the drone's back towards them. Small and slow, like pouring milk.
- **VISUAL:** A cow from behind, then facing the viewer, with left and right labels swapping. Then a drone with its back to a pilot and a green ✓. A jug pours milk slowly.

### Try it (25 s)

- **ON-SCREEN TEXT:** ⏸ Pause. Thumbs up! Take off, turn right, forward, land.
- **NARRATION:** Pause the video. Hold your two thumbs up like sticks. Take off: left thumb slowly up. Turn right: left thumb right. Forward: right thumb up. Land: left thumb slowly down. Ask a friend to call the moves. Then press play.
- **VISUAL:** `PauseAndTry` with two thumb icons moving in turn; countdown ring.

### Check (18 s)

- **ON-SCREEN TEXT:** Slide right. Which stick?
- **NARRATION:** In Mode 2, you want to slide sideways to the right. Which stick, which way? Choose. … The right stick, pushed right. That is roll.
- **Answers:** A. Left stick, right ✗ · B. Right stick, right ✓
- **Why:** The left stick pushed right is yaw: it turns on the spot. Sliding sideways is roll, on the right stick.
- **VISUAL:** `Quiz` with `SticksDemo`; five-second countdown; B turns green and the drone slides right.

### Recap (10 s)

- **ON-SCREEN TEXT:** 1. Left: throttle + yaw · 2. Right: pitch + roll · 3. Back towards you
- **NARRATION:** Remember. In Mode 2, the left stick is throttle and yaw. The right stick is pitch and roll. And keep the drone's back towards you.
- **VISUAL:** `Recap` with the two sticks.

### Next (5 s)

- **ON-SCREEN TEXT:** Next: Pre-flight checklist
- **NARRATION:** Next video: the checklist we do before every flight.
- **VISUAL:** `Closing` with a clipboard.

---

## 12.5 Pre-flight checklist

**Goal:** The learner can go through the pre-flight checklist out loud and fill in a logbook line after the flight.
**Outcomes:** DR5 · **Lessons:** Sessions 5, 6 and 8

### Hook (12 s)

- **ON-SCREEN TEXT:** Check before you go
- **NARRATION:** A farmer does not drive a tractor into the field without checking oil, tyres and fuel. A pilot does not fly without checking the drone. Every single time.
- **VISUAL:** `AnalogyCard`: a farmer checking a tractor tyre; a pilot holding a checklist next to a drone.

### Show (85 s)

**Beat 1: Two people (10 s)**
- **ON-SCREEN TEXT:** One reads. Pilot says "Check!"
- **NARRATION:** One person reads the checklist out loud. The pilot does each step and answers, "Check!"
- **VISUAL:** Two figures; a speech bubble "Propellers?" and an answer bubble "Check!".

**Beat 2: Before you go (15 s)**
- **ON-SCREEN TEXT:** Rules · Permission · Weather
- **NARRATION:** Before you go: I know the rules. I have permission from the landowner. No airport, restricted site or crowd nearby. No strong wind, no rain, enough light. Batteries charged and spare propellers packed.
- **VISUAL:** `ChecklistTicker` **(to build)**: lines tick one by one with small illustrations (building, handshake, sun and wind sock, battery, propellers).

**Beat 3: At the flying place (30 s)**
- **ON-SCREEN TEXT:** Area · Props · Battery · Connected
- **NARRATION:** At the flying place: area clear, no people or animals close by. A spotter chosen, everyone behind the pilot. Propellers: no cracks, tight, the right ones on the right motors. Prop guards on. Body: nothing loose. Battery: not puffed, clicked in. Battery level enough for the whole flight. Connected. Drone on flat ground, back towards the pilot.
- **VISUAL:** `ChecklistTicker` with photos or illustrations for each line; a zoom on a propeller edge, a battery clicking in, a phone showing battery level.

**Beat 4: Area clear (10 s)**
- **ON-SCREEN TEXT:** "Area clear!" · "LAND!"
- **NARRATION:** Last, the spotter looks around and says, "Area clear!" Only then do we take off. And anyone can shout "Land!" The pilot lands at once. No arguing.
- **VISUAL:** Spotter with a raised hand, "Area clear!" in a green bubble. Then a red "LAND!" bubble and the drone landing.

**Beat 5: The logbook (20 s)**
- **ON-SCREEN TEXT:** One line every flight
- **NARRATION:** After the flight, write one line in the logbook. Date, pilot, spotter, drone, battery number, place, start time, flight time, what you did, and any problems. A herder counts the animals that went out and came back. The logbook remembers every flight, and shows problems early, like one battery that always runs out fast.
- **VISUAL:** A logbook table fills in: "12/03 · Amina · Joseph · Tello 1 · B2 · Classroom · 10:15 · 4 min · Square program · Drifted left, added mat".

### Try it (25 s)

- **ON-SCREEN TEXT:** ⏸ Pause. Read the checklist out loud.
- **NARRATION:** Pause the video. Take your checklist handout. Read the "At the flying place" part out loud, and answer "Check!" to each line, even with no drone. Then press play.
- **VISUAL:** `PauseAndTry` with the handout page; countdown ring.

### Check (18 s)

- **ON-SCREEN TEXT:** Flew 5 minutes ago. Checklist again?
- **NARRATION:** You flew five minutes ago. Now you change the battery and fly again. Do you do the checklist again? Choose. … Yes. Every flight, every time. A propeller can crack, and a new battery can be puffed.
- **Answers:** A. No, I just did it ✗ · B. Yes, every flight ✓
- **Why:** Things change between flights: a new battery, a knock on a propeller.
- **VISUAL:** `Quiz`; five-second countdown; B turns green.

### Recap (10 s)

- **ON-SCREEN TEXT:** 1. Read it out loud · 2. "Area clear!" before take-off · 3. Logbook every flight
- **NARRATION:** Remember. Read the checklist out loud, every flight. Take off only after "Area clear". And write the logbook after every flight.
- **VISUAL:** `Recap`.

### Next (5 s)

- **ON-SCREEN TEXT:** Next: Parts of a drone
- **NARRATION:** Next video: the parts of a drone, and what each one does.
- **VISUAL:** `Closing`.

---

## 12.6 Parts of a drone

**Goal:** The learner can name the parts of a quadcopter and say the job of each.
**Outcomes:** DR7 · **Lessons:** Session 3 (parts), Session 7 (kit)

### Hook (12 s)

- **ON-SCREEN TEXT:** Every part has a job
- **NARRATION:** An ox-cart has a body, wheels, the ox and a driver. If one part is missing, it does not move. A drone is the same. Every part has a job.
- **VISUAL:** `AnalogyCard`: an ox-cart with its parts glowing one by one; a drone beside it.

### Show (75 s)

**Beat 1: Frame and motors (12 s)**
- **ON-SCREEN TEXT:** Frame · Motors
- **NARRATION:** The frame holds everything. It is the body of the cart. The four motors spin the propellers. They are the wheels.
- **VISUAL:** `DroneParts`: the frame lights up, then the four motors, each with a label.

**Beat 2: Propellers (12 s)**
- **ON-SCREEN TEXT:** Propellers: CW and CCW
- **NARRATION:** The propellers push air down, like a bird's wings. Two are made for clockwise, two for counter-clockwise. A mark on each prop tells you which.
- **VISUAL:** `DroneParts`: props light up with ↻ and ↺ marks; a zoom on a prop showing a letter mark.

**Beat 3: ESC and flight controller (16 s)**
- **ON-SCREEN TEXT:** ESC = reins · Flight controller = brain
- **NARRATION:** The ESCs, the electronic speed controllers, tell each motor how fast to go. They are the reins. The flight controller is the brain. It feels if the drone tilts, and fixes it many times every second. Its arrow must point to the front.
- **VISUAL:** `DroneParts`: ESC boards glow with lines to each motor; the flight controller glows with a front arrow.

**Beat 4: Receiver and transmitter (12 s)**
- **ON-SCREEN TEXT:** Receiver = ears
- **NARRATION:** The receiver is the ears. It hears the radio transmitter, the box with two sticks in the pilot's hands. On a small Tello, the phone or laptop talks to it over Wi-Fi.
- **VISUAL:** `DroneParts`: receiver glows; radio waves from a transmitter; then a phone sending Wi-Fi waves to a small drone.

**Beat 5: Battery and camera (10 s)**
- **ON-SCREEN TEXT:** Battery = power · Camera = eyes
- **NARRATION:** The battery gives the power. It is the ox. The camera and sensors are the eyes. They see the world and help keep the drone steady.
- **VISUAL:** `DroneParts`: battery and camera glow.

**Beat 6: Exploded view (13 s)**
- **ON-SCREEN TEXT:** All together
- **NARRATION:** Here they are, pulled apart. Battery to ESCs, ESCs to motors. Receiver to flight controller, flight controller to ESCs. Put them back, and you have a drone.
- **VISUAL:** `DroneParts` exploded view: parts float apart with labels and connecting lines, then snap back together.

### Try it (25 s)

- **ON-SCREEN TEXT:** ⏸ Pause. Draw a drone. Label 6 parts.
- **NARRATION:** Pause the video. Draw a drone from the top. Label six parts: frame, motors, propellers, battery, flight controller, and receiver. Mark the front. Then press play.
- **VISUAL:** `PauseAndTry` with a pencil drawing an X-shaped drone; countdown ring.

### Check (18 s)

- **ON-SCREEN TEXT:** Which part is the brain?
- **NARRATION:** Which part is the brain of the drone? Choose. … The flight controller. It decides how fast each motor spins.
- **Answers:** A. The battery ✗ · B. The flight controller ✓ · C. The receiver ✗
- **Why:** The battery gives power and the receiver hears the pilot, but the flight controller decides the motor speeds.
- **VISUAL:** `Quiz` with three part pictures; five-second countdown; B turns green.

### Recap (10 s)

- **ON-SCREEN TEXT:** 1. Motors spin props · 2. ESC sets speed · 3. Flight controller = brain
- **NARRATION:** Remember. Motors spin the propellers. The ESCs set each motor's speed. The flight controller is the brain.
- **VISUAL:** `Recap`.

### Next (5 s)

- **ON-SCREEN TEXT:** Next: Building and setting up
- **NARRATION:** Next video: building a drone from a kit, safely.
- **VISUAL:** `Closing`.

---

## 12.7 Building and setting up

**Goal:** The learner can describe the build order and the props-off tests that come before any flight.
**Outcomes:** DR7 · **Lesson:** Session 7

### Hook (12 s)

- **ON-SCREEN TEXT:** PROPS OFF on the bench
- **NARRATION:** A propeller spinning fast can cut a finger badly. So on the bench, while we build and test, the propellers are always off. Say it with me: props off on the bench.
- **VISUAL:** A workbench with a half-built drone. A big red "PROPS OFF!" stamp lands on the screen; propellers sit in a box to the side.

### Show (90 s)

**Beat 1: Frame and motors (14 s)**
- **ON-SCREEN TEXT:** 1. Frame · 2. Motors
- **NARRATION:** Follow your kit's own instructions. The general order: screw the frame together and mark the front with tape. Then screw one motor on each arm, with the screws the kit gives. Screws that are too long can damage the motor.
- **VISUAL:** `BuildSteps` **(new)**: a numbered assembly animation; arms join the plate, tape reads "FRONT", motors drop onto arms. A long screw touching motor wires flashes red ✗.

**Beat 2: ESCs and the battery lead (14 s)**
- **ON-SCREEN TEXT:** Red = + · Black = −
- **NARRATION:** Connect the motors to the ESCs. The trainer solders the battery lead if needed. Red to plus, black to minus. Check twice. Soldering is trainer-led, with safety glasses, and never with a battery plugged in.
- **VISUAL:** `BuildSteps`: wires connect; a close-up shows red to "+" and black to "−" with two ticks. A soldering iron rests in its stand; glasses icon.

**Beat 3: Brain and ears (14 s)**
- **ON-SCREEN TEXT:** Arrow to the FRONT
- **NARRATION:** Mount the flight controller with its arrow pointing to the front. Otherwise it corrects the wrong way, and the drone crashes. Then connect the receiver, and tie the wires so nothing can touch a propeller.
- **VISUAL:** `BuildSteps`: the flight controller drops on with its arrow lined up to the "FRONT" tape; green ✓. A wrong-way version flashes red ✗. Cable ties pull wires tidy.

**Beat 4: Short test and smoke stopper (16 s)**
- **ON-SCREEN TEXT:** No short? Smoke stopper first.
- **NARRATION:** With a multimeter, test the battery lead. A beep that keeps going means a short. Stop and find it. For the very first power-up, plug the battery in through a smoke stopper. If something is wrong, it limits the power, so parts do not burn.
- **VISUAL:** A multimeter on the battery lead, quiet with a green ✓. Then a small smoke stopper between battery and drone; a little bulb glows on a fault instead of smoke.

**Beat 5: Set up on the laptop (16 s)**
- **ON-SCREEN TEXT:** Betaflight · Mission Planner · QGroundControl
- **NARRATION:** Connect the flight controller to the laptop with USB. Open a free program, like Betaflight Configurator, or Mission Planner or QGroundControl for ArduPilot. Tilt the drone. The picture on the screen should tilt the same way. Move each stick. The right bar should move.
- **VISUAL:** `MockDesktop` with a simple configurator window: a 3D drone tilting with the real one; four bars named throttle, yaw, pitch, roll moving with the sticks.

**Beat 6: Props-off motor test (16 s)**
- **ON-SCREEN TEXT:** One motor at a time
- **NARRATION:** Now the motor test. Props off! Spin one motor at a time, slowly. Is it the right motor? Is it turning the right way? A small piece of tape on the motor shows it. Wrong way? Change it in the ESC settings, or swap any two of its three wires.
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
- **NARRATION:** Remember. Props off on the bench. Flight controller arrow to the front. And the first power-up goes through a smoke stopper.
- **VISUAL:** `Recap`.

### Next (5 s)

- **ON-SCREEN TEXT:** Next: Programming a drone
- **NARRATION:** Next video: telling a drone what to do with code.
- **VISUAL:** `Closing`.

---

## 12.8 Programming a drone

**Goal:** The learner can read and run a short Python program that checks the battery, takes off, flies a square and lands.
**Outcomes:** DR6 · **Lessons:** Session 5 (blocks), Session 6 (Python)

### Hook (12 s)

- **ON-SCREEN TEXT:** Same idea, real drone
- **NARRATION:** In Scratch, you joined blocks to make a cat move. Today the same idea moves a real drone. And if the code is wrong, a real drone hits a real wall. So we check it first.
- **VISUAL:** `AnalogyCard`: a Scratch cat moving in a square on the left; a small drone flying a square on the right.

### Show (95 s)

**Beat 1: Blocks to Python (15 s)**
- **ON-SCREEN TEXT:** repeat 4 → for side in range(4)
- **NARRATION:** Here is a square in blocks: take off, repeat four times, fly forward fifty centimetres, turn right ninety degrees, then land. In Python it is the same program. Only the writing changes.
- **VISUAL:** `BlocksToCode`: the block program on the left; the Python square lines type on the right, matched by colour.

**Beat 2: The toolbox (12 s)**
- **ON-SCREEN TEXT:** import = bring the toolbox
- **NARRATION:** To repair a bicycle, you borrow a toolbox. The first line brings in a toolbox for the Tello. It is called d j i tello pie. Then we make a drone called tello, and connect to it over Wi-Fi.
- **VISUAL:** Code panel: `from djitellopy import Tello`, `tello = Tello()`, `tello.connect()` type in. A toolbox icon opens beside the first line.

**Beat 3: Battery first (15 s)**
- **ON-SCREEN TEXT:** Battery < 30 → do not fly
- **NARRATION:** Next we ask the drone: how full is your battery? We print it. If it is less than thirty percent, our class rule says: do not fly. Change the battery.
- **VISUAL:** Code panel: `battery = tello.get_battery()`, `print(...)`, `if battery < 30:` lines; a battery gauge beside them shows 87 with a green ✓, then 20 with a red ✗ and the message.

**Beat 4: The square (20 s)**
- **ON-SCREEN TEXT:** 50 = 50 cm · 90 = quarter turn
- **NARRATION:** Take off. Then, four times: move forward fifty, and rotate clockwise ninety. Fifty means fifty centimetres, about from your elbow to your fingertips. The Tello takes a move from twenty to five hundred centimetres. Ninety degrees is a quarter turn. Then land.
- **VISUAL:** `TopDownPath` **(new)**: a top-down floor grid; as each line highlights in the code panel, the drone icon moves fifty centimetres or turns ninety degrees, leaving a dotted path. The path closes into a square; the drone lands.

**Beat 5: Run it from the terminal (18 s)**
- **ON-SCREEN TEXT:** python square.py
- **NARRATION:** Join the drone's Wi-Fi. Open the terminal, like in Programming session six. Go into the drone code folder with c d. Type python square dot pie, and press Enter. Lines starting with info are the toolbox talking. They are normal. Our own message comes last.
- **VISUAL:** `TerminalDemo`: `cd programs`, `cd drone-code`, `python square.py`; output shows a few `[INFO]` lines in grey, then `Battery: 87 %` and `Mission complete` in large text.

**Beat 6: Stop button (15 s)**
- **ON-SCREEN TEXT:** Ctrl + C
- **NARRATION:** Keep a hand near the keyboard. If the spotter shouts "Land!", press Control and C to stop the program. In the safer version, with try and finally, the program then lands the drone. Never grab near the propellers.
- **VISUAL:** Keycaps `Ctrl` + `C` press. Code panel shows `try:` … `finally: tello.land()`; an arrow jumps from the stopped line to `land()`, and the drone lands.

### Try it (25 s)

- **ON-SCREEN TEXT:** ⏸ Pause. Finger test!
- **NARRATION:** Pause the video. On the floor or on paper, move your finger along the path while a friend reads each line of the square program. Does your finger come back to the start? Then press play.
- **VISUAL:** `PauseAndTry`: a finger tracing the square on a grid as lines highlight; countdown ring.

### Check (18 s)

- **ON-SCREEN TEXT:** move_forward(5): what happens?
- **NARRATION:** A learner writes move forward, five. What happens? Choose. … The drone refuses, and the program stops with an error. The Tello needs at least twenty centimetres.
- **Answers:** A. It flies five centimetres ✗ · B. Error: too small, the minimum is twenty ✓
- **Why:** The Tello takes moves from twenty to five hundred centimetres.
- **VISUAL:** `Quiz`; five-second countdown; B turns green; `TerminalDemo` shows the last line `Command 'forward 5' was unsuccessful` in red.

### Recap (10 s)

- **ON-SCREEN TEXT:** 1. Check the battery first · 2. for = repeat · 3. Ctrl + C to stop
- **NARRATION:** Remember. Check the battery before take-off. A for loop repeats the moves, like the repeat block. And Control C stops the program.
- **VISUAL:** `Recap`.

### Next (5 s)

- **ON-SCREEN TEXT:** Next: Drones on the farm
- **NARRATION:** Next video: how drones help on the farm, and what they cannot do.
- **VISUAL:** `Closing`.

---

## 12.9 Drones on the farm

**Goal:** The learner can describe farm uses of drones and their limits, and knows that spraying needs special licensing.
**Outcomes:** DR8, DR1 · **Lesson:** Session 8

### Hook (12 s)

- **ON-SCREEN TEXT:** A hill you can carry
- **NARRATION:** When cattle wander off, a herder climbs a hill to see far. A drone is a hill you can carry. It lets you see a whole field from above. But it is a tool, like binoculars. It does not replace the farmer.
- **VISUAL:** `AnalogyCard`: a herder on a hill looking over cattle; a drone over a field with a wide view cone.

### Show (85 s)

**Beat 1: Crop checks (20 s)**
- **ON-SCREEN TEXT:** Crop checks
- **NARRATION:** Fly over the field and take photos. You can see patches where plants are yellow, dry, waterlogged or eaten. Then walk to that patch and check with your own eyes.
- **VISUAL:** `FarmOverlay` **(new)**: a top-down maize field photo; a colour overlay shows a yellow-brown patch; a pin drops on it and a walking figure goes to the pin.

**Beat 2: Checking and counting (12 s)**
- **ON-SCREEN TEXT:** Fences · Water · Animals
- **NARRATION:** Look along fences, water troughs, dams and irrigation lines. Count animals. After a storm, see which fields, roads and bridges are damaged without walking into danger.
- **VISUAL:** `FarmOverlay`: the view slides along a fence line with a gap circled; goats get counted with blue numbers; a washed-out footbridge is circled.

**Beat 3: Mapping and surveying (15 s)**
- **ON-SCREEN TEXT:** Many photos → one map
- **NARRATION:** Special software can join many photos into one map of the farm. You can measure a field or plan drainage. This needs bigger drones and more training.
- **VISUAL:** `FarmOverlay` survey grid: a drone flies back-and-forth lanes over the farm; photo tiles drop and join into one map; a field outline shows a measurement.

**Beat 4: Spraying (20 s)**
- **ON-SCREEN TEXT:** Spraying: licensed operators only
- **NARRATION:** Some big drones spray pesticide or fertiliser. This is not for beginners. In many countries it needs special licences, training and permissions, for flying and for the chemicals. Chemicals can harm people, animals, water and bees. Check with your civil aviation authority and agriculture authority.
- **VISUAL:** `FarmOverlay` spraying lanes on a field, with a large label "Licensed operators only". Icons of a person, a goat, a river and a bee with warning marks.

**Beat 5: Limits (18 s)**
- **ON-SCREEN TEXT:** A helper, not magic
- **NARRATION:** Drones do not fly well in strong wind or rain. Batteries last a short time. Night flying and flying out of sight usually need special permission. And sometimes walking, binoculars or a ladder is cheaper and safer.
- **VISUAL:** Weather icons with red ✗ (wind, rain); a battery draining; a moon and a hill with "permission?" tags; binoculars and a ladder with green ✓.

### Try it (25 s)

- **ON-SCREEN TEXT:** ⏸ Pause. Plan a farm job.
- **NARRATION:** Pause the video. Think of one job on a farm you know. Answer three questions. What is the job? Is a drone really the best tool? What could go wrong? Tell a friend. Then press play.
- **VISUAL:** `PauseAndTry` with three question cards; countdown ring.

### Check (18 s)

- **ON-SCREEN TEXT:** "Spray my tomatoes with your drone!"
- **NARRATION:** A farmer asks you to spray his tomatoes with your small drone. What do you say? Choose. … No. Spraying needs a special licence, training, the right equipment and permissions. Send him to a qualified operator.
- **Answers:** A. Yes, if the field is small ✗ · B. No: refer him to a licensed operator ✓
- **Why:** Chemicals and spraying flights are controlled. They can harm people, animals, water and bees.
- **VISUAL:** `Quiz` with a tomato field; five-second countdown; B turns green.

### Recap (10 s)

- **ON-SCREEN TEXT:** 1. Look, count, map · 2. Spraying = licence · 3. A helper, not magic
- **NARRATION:** Remember. Drones help you look, count and map. Spraying needs a special licence. And a drone is a helper, not magic.
- **VISUAL:** `Recap`.

### Next (5 s)

- **ON-SCREEN TEXT:** Well done! Practise safely.
- **NARRATION:** That is the end of the drone series. Keep practising on the simulator, keep your logbook, and always check the rules first.
- **VISUAL:** `Closing` with a drone landing on a marked square.

---

## New components needed for this series

| Component | Used in | What it does |
|---|---|---|
| `FlyZoneMap` | 12.1 | Top-down village map; red no-fly circles grow over places; a side view with a pilot's sight cone that turns red behind trees |
| `BatteryCompare` | 12.2 | A flat battery next to a puffed one; can turn see-through to show layers |
| `BuildSteps` | 12.7 | Numbered assembly steps with parts dropping into place and ✓ / ✗ checks |
| `TopDownPath` | 12.8 | A top-down floor grid where a drone icon moves and turns in step with highlighted code lines |
| `FarmOverlay` | 12.9 | A field photo or drawing with colour overlays, pins, survey lanes and spraying lanes |
