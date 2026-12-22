# Drones: Pre-flight Checklist & Logbook

Use this **every time** you fly. Memory fails under pressure; a written list does not. The method is **challenge and response**: one person reads each line out loud (the challenge), the pilot does it and answers **"Check!"** (the response).

## 1. Before you go (at home or base)

| ✓ | Check |
|---|---|
| ☐ | I know the rules from our **civil aviation authority** (registration, height, where I may fly) |
| ☐ | I have **permission** from the landowner / my employer |
| ☐ | No airport, airstrip, restricted site, prison or crowd near the flying place |
| ☐ | Weather: no strong wind, no rain, enough light. Wind **and gusts** below the limit in the drone's manual (see part 3) |
| ☐ | Batteries charged (drone, phone, transmitter). Spare batteries packed in a LiPo bag |
| ☐ | Spare propellers packed |

## 2. At the flying place (pre-flight)

| ✓ | Check |
|---|---|
| ☐ | **Area clear**: no people, animals, wires, trees close by |
| ☐ | **Spotter** chosen. Everyone stands behind the pilot |
| ☐ | **Propellers**: no cracks or chips, tight, right ones on right motors (CW / CCW) |
| ☐ | **Prop guards** on (small drones) |
| ☐ | **Body**: no cracks, nothing loose |
| ☐ | **Battery**: not puffed, not damaged, clicked in firmly |
| ☐ | **Battery level** checked on screen / in code: **50% or more** to start, and enough for the whole flight and return |
| ☐ | **Connected**: phone/laptop/transmitter linked to the drone |
| ☐ | Drone on flat ground, **back towards the pilot** |
| ☐ | (Code) Finger test done: path checked on the floor |
| ☐ | Spotter says: **"Area clear!"** |

> **Anyone can shout "LAND!"** The pilot lands at once. No arguing.

## 3. Go or no-go: use numbers

One "no" means **no-go**. Do not fly.

| Question | Go | No-go |
|---|---|---|
| Battery at the start (class rule) | 50% or more | Below 50% |
| Battery in the air (class rule) | Above 30% | At 30% you must be **on the ground**. The last 30% is the **reserve** |
| Wind and gusts | Both below the limit in your drone's manual | One of them at or above the limit |
| Rain, poor light, people close by | None | Any of them |
| Any checklist line without "Check!" | None | One or more |

**Example.** The manual says 10 m/s. The forecast says wind 7 m/s, gusts 12 m/s. 12 is more than 10: **no-go**.
Forecast in km/h? Metres per second × 3.6 = km/h, so 10 m/s = 36 km/h.

> 50% and 30% are our class rules, not numbers from the manufacturer. You may choose higher numbers, never lower ones. Look up the wind limit of **your** drone. A very small drone like the Tello flies indoors or with no wind.

## 4. After the flight

| ✓ | Check |
|---|---|
| ☐ | Propellers stopped. Drone switched off |
| ☐ | Battery out when cool. Into the LiPo bag |
| ☐ | Props, motors, body checked for damage. Grass/hair removed |
| ☐ | Sensors and camera wiped with a soft cloth |
| ☐ | **Logbook filled in** (below) |

## 5. Build checklist (kit quad, props OFF)

| ✓ | Check |
|---|---|
| ☐ | Front of frame marked |
| ☐ | Flight controller arrow points to the front |
| ☐ | Battery lead: red = + , black = − (checked twice) |
| ☐ | Multimeter: no short between + and − |
| ☐ | First power-up through the **smoke stopper** |
| ☐ | Board moves the right way on screen when tilted |
| ☐ | Sticks move the right bars (throttle, yaw, pitch, roll) |
| ☐ | Motor 1 correct position ☐ correct direction ☐ |
| ☐ | Motor 2 correct position ☐ correct direction ☐ |
| ☐ | Motor 3 correct position ☐ correct direction ☐ |
| ☐ | Motor 4 correct position ☐ correct direction ☐ |

## 6. Logbook

Write one line for every flight. Keep this book safe. The column names are the same as in the file `logbook.csv`, so you can type each line into the computer.

| date | pilot | spotter | drone | battery | place | start_time | minutes | task | notes |
|---|---|---|---|---|---|---|---|---|---|
| 2026-03-12 *(example)* | Amina | Joseph | Tello 1 | B2 | Classroom | 10:15 | 4 | Square 50 cm | Drifted; added mat |
| | | | | | | | | | |
| | | | | | | | | | |
| | | | | | | | | | |
| | | | | | | | | | |
| | | | | | | | | | |
| | | | | | | | | | |
| | | | | | | | | | |
| | | | | | | | | | |

**How to fill it in**

- `date`: year-month-day, so the dates sort correctly.
- `battery`: the number on the battery sticker (B1, B2, ...).
- `minutes`: flight time in minutes, a number only. Write `7.5`, not `7.5 min`.
- `task`: use the same words every time (`Hover test`, not sometimes `hover`).
- `notes`: problems, or `None`. No commas: a comma starts a new column in a CSV file. Use `;`.

The same line in `logbook.csv`:

```
date,pilot,spotter,drone,battery,place,start_time,minutes,task,notes
2026-03-12,Amina,Joseph,Tello 1,B2,Classroom,10:15,4,Square 50 cm,Drifted; added mat
```

## 7. Battery record

| Battery no. | Date bought | Times charged (tally marks) | Condition (good / weak / puffed) | Notes |
|---|---|---|---|---|
| B1 | | | | |
| B2 | | | | |
| B3 | | | | |
| B4 | | | | |

**Hover test, once a month for each battery:** charge to 100%, hover low over the landing square, land at 30%, write the minutes with the task `Hover test`.

drop % = (first time − latest time) ÷ first time × 100

Example: B2 fell from 9.0 to 6.3 minutes. (9.0 − 6.3) ÷ 9.0 × 100 = 30%.

> **Class rule:** a drop of **20% or more** means stop using the battery and tell the trainer. A puffed battery is finished at once, whatever its flight time.
