# Session 8: FPV and Other Drones

**Time:** 90 minutes · **Group size:** 3–4 per laptop or phone · **Real drone:** No flying (a trainer drone and a kit quad to look at, propellers off) · **Outcomes:** DR9 · **Videos:** 12.10, 12.11 · **Handout:** [Simulators to Try](../handouts/simulators-to-try.md)

**DR9:** Explain what FPV is, choose the right kind of drone for a job, and practise in a simulator.

## Objectives

By the end, learners can:

1. **(DR9)** Name five kinds of drone, and give one strength and one limit of each.
2. **(DR9)** Choose a kind of drone for a job, and give the reason.
3. **(DR9)** Explain FPV, and draw its two separate links: video and control.
4. **(DR9)** Calculate how far a drone flies during the video delay.
5. **(DR9)** Say what a centred stick does in Angle mode and in Acro mode, and show it in a simulator.
6. **(DR9)** Say why an FPV pilot needs an observer, and what failsafe means.

## Materials

- Laptops or phones with **fpv0** opened and installed from the browser before class, so that it works offline. Second choice: Static Horizon (see the handout)
- USB controllers, or radios in joystick mode, if you have them
- A trainer drone and a kit quad to look at, **batteries out, propellers off**
- Cards with the ten words of the two links (see Hands-on 1), one set per group
- A ruler, a calculator or Python, paper
- Handout: `simulators-to-try.md`

> **Trainer safety box**
>
> - **No FPV flight with a real drone in this session.** Learners use the simulator only.
> - **Propellers off** for every drone on the table. Batteries out, in a LiPo bag.
> - **Failsafe is a trainer demonstration only:** propellers off, frame held down, everyone in safety glasses, hands and hair away from the motors. Skip it if you have not tested it yourself first.
> - A 5-inch FPV quad is not a beginner's drone. It is fast and can injure badly.
> - Do not switch on a video transmitter unless its power and channel are legal where you are. Never power it without its antenna: it can overheat and fail.
> - The simulator can make some people feel sick or dizzy. They stop, look at something far away, and take the Coach role.
> - Simulator skill is not permission to fly outside.

## Timed plan

| Time | Activity |
|---|---|
| 0–5 min | Opening: how far in 30 milliseconds? |
| 5–20 min | Five kinds of drone; match the job |
| 20–35 min | **Hands-on 1:** FPV and its two links |
| 35–45 min | Angle mode and Acro mode; sizes |
| 45–70 min | **Hands-on 2:** Simulator (rotate pilots every 4 min) |
| 70–80 min | Rules, observer and failsafe |
| 80–90 min | Check for understanding; homework |

## Trainer script

**Opening (delay becomes distance):**
> "You have timed code in milliseconds. Now a drone flies at **20 metres per second**. The pilot sees its video **30 milliseconds** late. How far does the drone fly in that time? Write your guess."

Work it out together:

> "Distance = speed × time. 30 ms = 0.03 s. 20 × 0.03 = **0.6 m**. The pilot sees where the drone **was**, not where it **is**. This delay is called **latency**."

Learners can make a table in Python. Real output:

```python
speed = 20
for ms in [10, 30, 50, 100]:
    print(ms, "ms:", round(speed * ms / 1000, 2), "m")
```

```
10 ms: 0.2 m
30 ms: 0.6 m
50 ms: 1.0 m
100 ms: 2.0 m
```

**Five kinds of drone:**

| Kind | Good for | Limit |
|---|---|---|
| **Camera drone** (GPS, self-levelling, holds its position) | Steady photos and film, inspection, small maps | Not made for racing or fast turns |
| **FPV quad** | Speed, quick turns, close and moving film | Most cannot hold their position. The pilot corrects all the time. Short flights |
| **Fixed wing** (a small aeroplane) | Long flights and large maps, because the wing makes the lift | Cannot hover. Needs forward speed and space to land |
| **VTOL** (vertical take-off and landing) | Takes off like a quad, cruises like a plane: large maps from a small space | More complex, and costs more |
| **Trainer drone** (small, light, propeller guards) | Learning and programming, indoors | Not for wind. Simple camera, short flights |

**Match the job (groups, 5 min).** Read a job. Each group chooses a kind and gives **one reason**.

| Job | Good answer |
|---|---|
| Learn to hover in a classroom | Trainer drone: light, with guards |
| Photograph a roof, holding still | Camera drone: holds its position |
| Map a very large area in one flight | Fixed wing or VTOL: they fly for longer |
| Map a large area, with no space to land a plane | VTOL: it lands vertically |
| Film a fast race from close behind | FPV quad, with a trained pilot and permission |

**Angle mode and Acro mode (the key idea):**
> "Hold your hand flat. It is the drone. My other hand is the stick.
> In **Angle mode**, the stick sets a **tilt angle**. Stick to the right: the hand tilts. Stick to the centre: the hand goes **level**.
> In **Acro mode**, also called rate mode, the stick sets a **rotation speed**. Stick to the right: the hand keeps rotating. Stick to the centre: the rotation stops, but the hand **keeps its tilt**. To go level, push the stick the other way."

| Stick | Angle mode | Acro mode |
|---|---|---|
| Held half right | Tilts to a set angle and stays there | Keeps rotating, slowly |
| Held full right | Tilts to the largest allowed angle | Keeps rotating, fast |
| Centred | Goes level | Keeps the tilt it has now |

Everyone does it with the hand: "Angle: stick right... centre!" "Acro: stick right... centre!"

**Sizes:**

| Size | Propeller | Use |
|---|---|---|
| **Whoop** | Tiny, with a duct (a ring) round each propeller | Indoors |
| **3-inch** | 3 in = 7.6 cm across | Small outdoor drones |
| **5-inch** | 5 in = 12.7 cm across | Common for racing and freestyle. Fast, and can injure badly |

The number is the **propeller diameter**. Whoops are often sold by the distance between motors, for example 65 mm or 75 mm.

People use FPV for racing, for film, and to inspect roofs, bridges and tanks.

## Hands-on 1: The two links (15 min)

> "**FPV** means **first person view**. The pilot flies by the drone's own live camera."

Give each group ten cards: camera, video transmitter (VTX), antenna on the drone, antenna on the goggles, goggles · radio (the transmitter in your hands), antenna on the radio, receiver, flight controller, motors.

1. Make **two rows** on the table, with arrows drawn on paper.
2. Say which row carries the **picture**, and which carries the **commands**.
3. The trainer removes one card. The group says what stops working, and what still works.

**Answer:**

```
Video link:    camera → VTX → antenna  ))) radio )))  antenna → goggles or screen
Control link:  radio → antenna  ))) radio )))  receiver → flight controller → motors
```

(The ESCs are between the flight controller and the motors: see the parts session.)

| Lost card | What happens |
|---|---|
| VTX | No picture. The pilot can still send commands, but cannot see where the drone goes. The observer still sees it |
| Receiver | The picture still arrives, but commands do not. The drone does its **failsafe** action |

**Analog or digital video:**

| | Quality | When the signal is weak | Cost |
|---|---|---|---|
| Analog | Lower | Fades to noise | Lower |
| Digital | Sharper | Can break up or freeze | Higher |

## Hands-on 2: Simulator (25 min)

**Roles:** Pilot, Coach (reads the task), Timer, Log keeper. Change every 4 minutes. Use the practice log in the handout.

1. Open fpv0. Choose **ANGLE** at the top.
2. **Test the difference.** In Angle mode, climb to a safe height. Push the right stick to the right for one second, then let go. What does the drone do? Then press **ACRO** and do the same. Write both results.
3. Go back to Angle mode. Follow the practice plan, each step **3 times without a crash**: hover for 30 seconds, a square, a figure of eight, land on a mark.
4. Ready early? Try nose-in: the drone faces you, so left and right look reversed.

Most learners stay in Angle mode today. That is correct. Acro comes after nose-in.

> A crash in the simulator is data. Write down what happened, then press **R** and fly again.

**If one group has a stronger PC (optional):** show a waypoint mission in Mission Planner's simulator, with the steps in the handout.

## Rules, observer and failsafe (10 min)

> "Goggles hide the sky. The pilot cannot see another aircraft, a person or a wire at the side. So many authorities require an **observer** beside the pilot. The observer watches the drone directly, with their own eyes, not on a screen. The two can talk at all times."

- This is the rule of the UK Civil Aviation Authority. The European Union's open category has the same idea. **Check your own authority.**
- FPV does **not** permit flying beyond visual line of sight.
- The pilot is still responsible for the flight.
- A video transmitter uses **radio power**. Some countries need a radio licence, or limit the power and the channels. Check with your own radio or communications authority.
- All the other rules stay the same: no airports, no crowds, no restricted sites, no filming people or homes without permission.

**Failsafe:**
> "**Failsafe** is what the drone does when the **control link** is lost. It depends on the settings. Many small FPV quads stop the motors and drop. Many camera drones return to the start by GPS. Read the manual, and test it **with the propellers off**."

**Demonstration (trainer only, propellers off):** arm the kit quad and give a little throttle. Switch off the radio. After a short delay the motors must stop, if failsafe is set to drop. If they do not stop, the drone must not fly. Disconnect the battery.

## Unplugged fallback

- **Hand drone in pairs:** one learner moves a stick (a pen), the other moves a flat hand. The caller says "Angle" or "Acro". Swap roles.
- **Observer practice:** the pilot looks only through a cardboard tube at a paper drone. A second learner carries the paper drone slowly round the room. The observer stands beside the pilot and says what the pilot cannot see: "Person on the left. Wall ahead. Stop."
- **Stick drill** from the controls session.
- The two-links cards, the job table and the latency sum need no computer.

## Check for understanding (with answers)

| Question | Answer |
|---|---|
| What does FPV mean? | First person view: the pilot flies by the drone's own live camera |
| Name the parts of the video link in order | Camera, video transmitter (VTX), antenna, goggles or screen |
| The video stops. Has the control link failed too? | Not always. They are separate links |
| A drone flies at 15 m/s. The delay is 40 ms. How far does it fly in that time? | 15 × 0.04 = 0.6 m |
| Acro mode: the drone is tilted right and you centre the stick. What happens? | It keeps its tilt. In Angle mode it would go level |
| You must map a very large area in one flight. Which kind of drone? | A fixed wing or a VTOL, because they fly for longer |
| Why does an FPV pilot need an observer? | Goggles hide the sky. The observer watches the drone directly and warns the pilot |
| Does FPV let you fly out of sight? | No |
| What is failsafe, and how do you test it? | What the drone does when the control link is lost. Test it with the propellers off |
| You fly well in the simulator. May you fly outside now? | Not because of that. Check the law, and fly with your trainer |

**Tick DR9** when the learner explains FPV with the two links, chooses a drone for one job card with a good reason, and hovers for 30 seconds in Angle mode in the simulator (or shows the stick drill if no simulator runs).

## Practice / homework

- 15 minutes in the simulator, three times this week. Fill in the practice log.
- Find your own civil aviation authority's rule for FPV and observers. Write down the page and the date you read it.
- Find out who controls radio use in your country, and whether a video transmitter needs a licence.

## Trainer tips

- Do not let Acro take over the lesson. It is exciting, but beginners crash at once. Show the difference, then return to Angle.
- If keys feel hard, that is normal: a key is only on or off. Use the on-screen sticks on a phone, or a USB controller.
- Prices of FPV equipment change quickly. Teach what each part does, not which brand to buy.
- Keep to civil uses: racing, film, inspection, mapping and learning.
