# Session 9: Uses, Maintenance and the Logbook (plus Final Practical)

**Time:** 90 minutes · **Group size:** 3–4 · **Real drone:** Yes, for the final practical · **Outcomes:** DR8, DR5; final check of DR1–DR8 · **Video:** 12.9 · **Handout:** [Pre-flight Checklist & Logbook](../handouts/preflight-checklist-and-logbook.md)

## Objectives

By the end, learners can:

1. **(DR8)** Describe how drones work in mapping, inspection, agriculture, search and rescue, and film, and name their limits.
2. **(DR8, DR1)** Say which uses need **special permission, licence or training** (e.g. crop spraying, flying beyond line of sight, flying at night, near people).
3. **(DR5)** Do basic after-flight maintenance: clean, check props and motors, check batteries.
4. **(DR5)** Keep a proper logbook.
5. **(DR8, DR1)** Plan a mission with numbers (area, flight time, reserve, batteries) and a risk list.
6. **(DR1–DR8)** Pass the practical check from the overview.

## Materials

- Area map from Session 1
- Laptop with Python, or a calculator, for the mission numbers
- Drone(s), batteries, spare props, small brush or soft cloth, small screwdriver
- Handout: `preflight-checklist-and-logbook.md` (logbook and maintenance pages)
- Mission planning sheet (paper; template below)
- Tick-sheet from [00-overview.md](00-overview.md); parts cards from Session 7 (for station 7)

## Timed plan

| Time | Activity |
|---|---|
| 0–15 min | Drones at work; a worked mission plan with numbers |
| 15–35 min | **Hands-on 1:** Plan a mission (groups) |
| 35–50 min | **Hands-on 2:** Maintenance station |
| 50–85 min | Final practical check (rotating stations; DR1–DR8) |
| 85–90 min | Close and certificates/feedback |

## Trainer script

**Opening (drones as tools):**
> "Companies and rescue teams do not buy a drone to fly. They buy it to get a result: a map, a photo of a crack, a missing person. Today we look at the jobs, and we plan one with numbers."

**The jobs (about 5 minutes; say them quickly):**

| Industry | What the drone does | Remember |
|---|---|---|
| **Mapping and building** | Flies in rows and takes photos that **overlap**. Software finds the same points in many photos and joins them into one map. You can measure distance and area | Needs a bigger drone and more training |
| **Inspection** | Close photos of roofs, bridges, solar panels and power lines, without climbing | Power lines and power stations: written permission first |
| **Agriculture** | Photos show weak areas of a crop. A person then checks the cause on the ground. Some large drones spray | Spraying needs a licence (below) |
| **Search and rescue** | Searches a large area fast. A **thermal camera** shows heat, so it helps to find people | The rescue team is in command. Keep away if you are not part of it |
| **Film** | One person flies, one person controls the camera | Consent from the people in the film |

**Spraying:**
> "Some big drones spray pesticide or fertiliser. This is **not** for beginners. In many countries it needs **special licences, training and permissions**, both for flying and for using chemicals. Chemicals can harm people, animals, water and bees. Check with your civil aviation authority and the agriculture authority."

**Special permission:**
> "Night flying and flying beyond line of sight usually need special permission. Cameras raise **privacy** issues: ask for consent. Always check the rules with your civil aviation authority first."

**A worked plan (about 5 minutes, on the board or in Python):**
> "We must map a site of 400 by 300 metres. How many batteries do we take?"

| Step | Working | Result |
|---|---|---|
| Area | 400 × 300 = 120,000 m². One hectare is 10,000 m² | 12 ha |
| Distance between rows | One photo is 100 m wide. With 70% overlap, 30% is new: 100 × 0.3 | 30 m |
| Rows | 300 ÷ 30 | 10 rows |
| Flight path | 10 rows × 400 m + 9 turns × 30 m | 4270 m |
| Flight time | 4270 ÷ 5 m/s = 854 s; 854 ÷ 60 | 14.2 min |
| Safe time on one battery | Lasts 20 min. Land at 30%: 20 × 0.7 | 14 min |
| Batteries | 14.2 ÷ 14 = 1.01, **round up** | 2, plus 1 spare |

```python
import math

path = 10 * 400 + 9 * 30            # metres
minutes = path / 5 / 60             # speed 5 m/s
safe = 20 * 0.7                     # land at 30 percent
print(path, round(minutes, 1), round(safe, 1))
print(math.ceil(minutes / safe))
```

Output:

```
4270 14.2 14.0
2
```

> "0.2 minutes too long is still too long. We never use the reserve to finish a job. Take-off, landing and wind also use battery, so a real plan adds time for them."

**Limits (be honest):**
> "Drones do not fly well in strong wind or rain. Batteries last a short time. They can be lost, crash or be stolen. They need a trained pilot. The four limits are **wind, rain, battery and law**. Check all four before every job."

## Hands-on 1: Plan a mission (20 min)

Each group picks one task card:

- A. "Make a photo map of a building site, 200 m by 150 m."
- B. "After a big storm, check which parts of a road and a small bridge are damaged."
- C. "Inspect the solar panels on the roof of a clinic."
- D. "A farmer asks you to spray his tomatoes with the drone." (Trick card: the right answer is "not without the right licence, training and equipment: refer to a qualified operator.")

Fill in the **mission planning sheet**:

| Question | Our answer |
|---|---|
| What is the job? | |
| Where? (draw it on the map) | |
| Is it legal? What must we check with the civil aviation authority? | |
| Whose permission do we need? (landowner, employer, neighbours) | |
| Any no-fly places nearby? (airstrip, crowd, road, restricted site) | |
| Weather we need | |
| Numbers: area or distance, flight time, safe time per battery (total × 0.7) | |
| Which drone and how many batteries? (round up, plus a spare) | |
| Who is pilot, who is spotter? | |
| What could go wrong? (3 risks: how likely, how bad, what reduces it) | |
| What do we do if it goes wrong? | |
| Is a drone really the best tool? (or walking, binoculars, a ladder?) | |
| Decision: go or no-go? | |

For task A, with the same photo width (100 m), rows 30 m apart and a speed of 5 m/s: 150 ÷ 30 = 5 rows; 5 × 200 + 4 × 30 = 1120 m; 1120 ÷ 5 = 224 s, about 3.7 minutes; one battery, plus a spare.

Each group presents in 2 minutes. Others ask one question.

## Hands-on 2: Maintenance station (15 min)

> "Most faults start small: a chip in a propeller, a loose screw, hair around a motor. If you find them on the ground, they do not become a crash."

**After every flight:**

1. Battery out. Let the drone cool.
2. **Propellers**: look for chips, cracks, bends. Run a finger gently along the edge. Damaged prop = **replace it** (with the same direction type, CW or CCW).
3. **Motors**: spin each by hand (battery out). Should be smooth and quiet, no grinding, no hair or grass wrapped around.
4. **Body and guards**: cracks, loose screws, loose parts.
5. **Camera/sensors**: wipe gently with a soft cloth. Clean the downward sensors on small drones.
6. **Battery**: check for puffing; put in LiPo bag to cool, then charge or store.
7. **Logbook**: write the flight and anything you found.

**Every few weeks (or as the manual says):** check for firmware updates (needs internet), tighten screws, count spare props and batteries.

## The logbook

> "A logbook is a table of data. Each row is one flight: who flew, which battery, how long, what happened. It helps find problems early (e.g. battery number 3 always runs out fast) and some authorities or employers require records. Check what your civil aviation authority or employer needs."

Use the logbook page in the handout. Each learner fills in one entry from today's flight.

## Final practical check (35 min)

This is the "How we check" practical: pre-flight checklist, a short flight pattern (take-off, square, land) with the sticks **or** the same pattern by Python, then a battery inspection and a logbook entry. Set up stations. Learners rotate; trainer (and assistant if available) ticks the tick-sheet in the [overview](00-overview.md). DR8 is ticked from the mission plan (Hands-on 1) and the check questions below.

| Station | Task |
|---|---|
| 1 | Map: mark 3 no-fly places, say where to find the rules |
| 2 | Battery check: sort good/puffed/damaged (cards or real) |
| 3 | Show climb, turn, forward with hands; name the four controls on the sticks |
| 4 | Pre-flight checklist aloud, then fly a short pattern: take off, a small square (forward, turn 90°, four times), land in the marked square |
| 5 | Run and explain the Python square program (or the block program) |
| 6 | Fill in a logbook entry |
| 7 | Parts: name 6 parts of a quad (kit or cards) and their jobs; say why props are off on the bench |

Learners who do not pass a station get another chance after more practice. This is a skills check, not a punishment.

## Unplugged fallback

- Mission planning and logbook are paper activities.
- Maintenance: use a drawing of a drone with damage marked (cracked prop, hair on motor, puffed battery). Learners circle and explain each fault.
- Final check stations 1, 2, 3, 6, 7 are unplugged; station 4 can be done on cardboard transmitters with the trainer calling a "flight".

## Check for understanding (with answers)

| Question | Answer |
|---|---|
| Name three industries that use drones, and one job in each. | Any three: mapping or building (photo maps), inspection (roofs, bridges, power lines), agriculture (finding weak areas of a crop), search and rescue (finding people), film |
| A job needs 14.2 minutes. One battery gives 14 safe minutes. How many batteries? | Two (round up), plus a spare. Never use the reserve |
| A farmer wants you to spray crops with your small drone. What do you say? | No. Spraying needs special licence, training, equipment and permissions. Refer to a qualified operator |
| A propeller has a small crack. Fly anyway? | No. Replace it with the same direction type |
| Why keep a logbook? | Records flights, battery use, problems; required by some employers/authorities |
| Is a drone always the best tool? | No. Sometimes walking, binoculars or a ladder is cheaper and safer |
| What can special software do with many overlapping photos? | Join them into one map (mapping/surveying) to measure distance and area. Needs bigger drones and training |
| Name two kinds of flight that usually need special permission. | Any two: spraying, beyond line of sight, at night, over or near people |

## Practice / homework (after the course)

- Keep practising on the simulator or with the stick drill.
- Find out from your civil aviation authority what you need to fly legally (registration, licence, training) for the work you want.
- Talk to someone who could use a drone at work (a builder, an engineer, a farmer, a rescue team): "What result would you need?" Write a one-page mission plan with numbers.
- This is the end of the whole course. Choose one real problem near you, and build something for it: a program, a database, a website, or a safe flight plan.

## Trainer tips

- Invite a local licensed drone operator, surveyor, engineer or agriculture officer to speak, if possible.
- Be careful with job promises. Say: "This course is a start. Paid drone work usually needs official licences and more training."
- Give positive feedback for safe behaviour (checklists, spotters, landing early) as much as for good flying.
