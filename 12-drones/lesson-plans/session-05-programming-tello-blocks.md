# Session 5: First Flights and Block Coding (Tello)

**Time:** 90 minutes · **Group size:** 3–4 per drone (or whole class with 1 drone) · **Real drone:** Yes, small trainer drone indoors · **Outcomes:** DR4, DR5, DR6 (blocks) · **Videos:** 12.5, 12.8 · **Handout:** [Pre-flight Checklist & Logbook](../handouts/preflight-checklist-and-logbook.md)

> Examples use the DJI/Ryze **Tello**, a small, light drone with prop guards that can be flown and programmed from a phone. Another small programmable trainer drone works the same way; adapt the app names.

## Objectives

By the end, learners can:

1. **(DR5)** Do the **pre-flight check** with the printed checklist.
2. **(DR4)** Connect a phone to the drone's Wi-Fi and fly: take off, hover, turn, land.
3. **(DR6)** Use a **block coding** app to make the drone take off, move, turn and land by itself.
4. **(DR5)** Fill in one logbook entry.

## Materials

- Tello drone(s) with prop guards on; 3+ charged batteries each; spare props
- Android phone(s) with the **Tello app** (manual flying) and a block-coding app such as **Tello EDU** or **DroneBlocks** installed **before class**. Check current availability in your app store; apps change
- A flying area: indoors, no fan, good light, **patterned floor** (put down a rug, mat or newspapers with print); mark a landing square with tape
- Safety: glasses for those near the drone, sand bucket, LiPo bag, first aid
- Handout: `preflight-checklist-and-logbook.md`

## Timed plan

| Time | Activity |
|---|---|
| 0–10 min | Recap: safety rules, four controls (body drill) |
| 10–20 min | Set up the flying area; roles |
| 20–40 min | **Hands-on 1:** Pre-flight check + first manual hover (each learner) |
| 40–75 min | **Hands-on 2:** Block coding mission |
| 75–90 min | Logbook; check for understanding; pack up batteries safely |

## Trainer script

**Opening:**
> "Today the drone leaves the ground. A farmer does not drive a tractor into the field without checking oil, tyres and fuel. A pilot does not fly without checking the drone. We use a checklist every single time, even if we flew it five minutes ago."

**Why the floor matters:**
> "This small drone has a camera looking down. It watches the floor to stay in one place, like you keep your balance by looking at the ground. On a plain, shiny floor it cannot see anything to hold on to, so it drifts. That is why we put down a mat or newspaper."

**Block coding:**
> "In Programming you joined Scratch blocks to make a cat move. Today we join blocks to make a **real** drone move. Same idea: sequence, wait, repeat. The difference: if your code is wrong, a real thing hits a real wall. So we check the code with our eyes and fingers before we press Run."

## Roles (every flight)

| Role | Job |
|---|---|
| **Pilot** | Holds the phone, flies or presses Run |
| **Spotter** | Watches the drone and the room. Shouts "STOP" or "LAND" if a person comes near |
| **Checklist reader** | Reads the pre-flight checklist out loud; pilot answers "check" |
| **Logbook keeper** | Writes the flight in the logbook |

Rotate after every battery.

## Hands-on 1: Pre-flight check and first hover (20 min)

1. Checklist reader reads the **pre-flight checklist** from the handout. Pilot does each step and says "check".
2. Turn on the drone (short press of the power button). Wait for the light to flash.
3. On the phone: **Settings → Wi-Fi → join the network named `TELLO-xxxxxx`**. The phone may say "no internet": that is normal. The drone *is* the Wi-Fi.
4. Open the Tello app. Check **battery level** on screen. If it is low, change the battery.
5. Put the drone in the centre of the landing square, **back towards the pilot**. Everyone stands behind the pilot, at least 2 big steps away.
6. Spotter says "Area clear." Pilot presses **Take off**. The drone climbs a little and hovers.
7. Pilot: small, slow stick moves only (the Tello app shows two sticks on the phone screen; check in its settings that it uses Mode 2, like our class). **Left stick right**: turn (yaw) 90° right, then back. **Right stick up** a little: forward, then **right stick down**: back.
8. Pilot presses **Land**. Drone lands. Wait for the propellers to stop.
9. Next learner. Each learner gets at least one hover.

> **Emergency:** If the drone goes towards a person or a wall, press **Land**. The trainer can also catch a Tello from below by the body only if trained to do so; never grab near the propellers. When in doubt, land.

## Hands-on 2: Block coding mission (35 min)

Open the block-coding app and connect to the drone (same Wi-Fi). Block names differ between apps; look for blocks like these.

**Mission 1: Up and down**
```
take off
wait 2 seconds
land
```

**Mission 2: Square** (each side 50 cm)
```
take off
repeat 4 times:
    fly forward 50 cm
    turn right 90 degrees
land
```

**Mission 3 (farm): Check the four corners of the "field"**
Tape a square "field" on the floor (about 1 m each side). Write a program that takes off, flies to each corner, turns, and lands back at the start. Add a wait of 2 seconds at each corner ("take a photo").

Before pressing Run, the group does a **finger test**: one learner moves a finger (or a paper drone) along the path on the floor while another reads each block. If the finger hits a wall or a person, fix the code first.

Then: spotter says "Area clear", pilot presses Run. Everyone watches. Was it a perfect square? Why not?

> Explain: "Real drones drift a little. Air moves, the floor is not perfect, batteries get weaker. This is why we always watch, even when the computer flies."

## After flying

1. Turn off the drone. Remove the battery when the drone is cool.
2. Put used batteries in the LiPo bag to cool before charging.
3. Logbook keeper completes the entry (date, pilot, battery number, flight time, notes, problems).

## Unplugged fallback

- **Human drone coding**: one learner is the drone, standing on a taped square. Another writes the program on paper cards ("take off" = stand on toes, "forward 1 step", "turn right", "land" = squat). A third reads the cards aloud. The "drone" does exactly what the card says, even if it is wrong ("bugs" are funny and memorable).
- Practise the pre-flight checklist with a switched-off drone or a drawing.

## Check for understanding (with answers)

| Question | Answer |
|---|---|
| Why does the phone say "no internet" when connected to the Tello? | The phone is joined to the drone's own Wi-Fi, which has no internet |
| Why do we put a mat on a plain floor? | The drone's downward camera needs a pattern to hold its position |
| What is the spotter's job? | Watch the drone and the room, shout stop/land if there is danger |
| Your square program drifted and nearly hit a wall. What do you do? | Land, move the start point further from the wall, maybe shorten distances, try again |
| How many times do you repeat "forward, turn right 90" to make a square? | 4 |
| On the phone sticks (Mode 2), which stick turns the drone on the spot? | Left stick, left or right (yaw) |
| You fly again five minutes later. Do you do the checklist again? | Yes. Every flight, every time |

## Practice / homework

- Write (on paper) a block program to fly a triangle. Hint: how many degrees for each turn? (Answer for the trainer: 120°.)
- Read the pre-flight checklist out loud at home three times.

## Trainer tips

- Charge all batteries before class. Have a "charging corner" that the Battery Officer watches.
- Keep the first flights very short and low. Confidence first.
- Small drones can be pushed around by a ceiling fan or an open window. Turn fans off, close windows.
- If a block app will not connect, check: is the phone on the drone's Wi-Fi? Is mobile data off (some phones switch back to data)? Restart the drone.
- Tello and other small drones may need an app update or activation the first time, which may need internet. Do this before class.
