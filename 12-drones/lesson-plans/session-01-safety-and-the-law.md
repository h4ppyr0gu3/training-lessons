# Session 1: Safety and the Law

**Time:** 75 minutes · **Group size:** 3–4 per group · **Real drone:** No (trainer may show one, switched off) · **Outcomes:** DR1 · **Video:** 12.1 · **Handout:** [Controls & Safety Card](../handouts/controls-and-safety-card.md)

## Objectives

By the end, learners can:

1. **(DR1)** Say why airspace is shared and controlled, and use the speed of a falling drone to explain the risk.
2. **(DR1)** Name places where you must **not** fly: near airports, restricted sites (prisons, military areas, power stations), crowds, and over people's homes without permission.
3. **(DR1)** Explain **visual line of sight (VLOS)**: you must be able to see the drone with your own eyes, and say why.
4. **(DR1)** Say where to find the real rules: their **national civil aviation authority** (the government office for air safety).
5. **(DR1)** Explain why a video of a person is personal data, and what consent means.
6. **(DR1)** Fill in a simple risk assessment and end it with **go** or **no-go**.

## Materials

- A drone (switched off, battery out) to pass around, or a picture of one
- Large paper or chalkboard for the area map; markers or chalk
- Small paper squares (red, green) as markers
- Printed handout: `controls-and-safety-card.md` (safety side)
- One laptop with Python (for the falling-drone calculation)
- Optional: internet, to look up the civil aviation authority website

## Timed plan

| Time | Activity |
|---|---|
| 0–5 min | Welcome. Pass the drone around |
| 5–15 min | The falling drone in Python. Why airspace is controlled |
| 15–20 min | What the rules usually cover |
| 20–40 min | **Hands-on 1:** Map game, "Where can we fly?" |
| 40–48 min | Line of sight game outside or in the corridor |
| 48–55 min | Privacy: data and consent |
| 55–67 min | **Hands-on 2:** Risk assessment: go or no-go |
| 67–75 min | Check for understanding; homework |

## Trainer script

**Opening (pass the drone around):**
> "This is a quadcopter: a drone with four propellers. Where have you seen one at work? Filming? Mapping? Checking a roof or a power line?"

Write two or three answers on the board. Keep it short.

**The falling drone (Python):**
> "A drone weighs 1 kg. It is 50 metres high and the motors stop. How fast is it moving when it reaches the ground? The formula is v = √(2 × g × h). g is 9.8, the acceleration of gravity. h is the height. In Python, `** 0.5` means square root."

```python
v = (2 * 9.8 * 50) ** 0.5
print(round(v, 1))        # metres per second
print(round(v * 3.6))     # kilometres per hour
```

Output:

```
31.3
113
```

> "This is the speed without air resistance. The real speed is lower, because air slows the drone. It can still kill a person. That is the first reason for the rules."

Let a learner change 50 to 20 and run it again (19.8 m/s, 71 km/h).

**Airspace:**
> "**Airspace** is the air above the ground. Aeroplanes, helicopters and drones share it. Near an airport, aeroplanes fly low. A collision with a small drone can damage an engine, a window or a rotor.
> So every country controls its airspace. The office that does this is the **civil aviation authority**. In our country it has its own name. Your job is to know that name and check its rules **before** you fly."

> **Trainer:** Find your country's civil aviation authority name and website before class. Write it on the board. Many countries set a height limit near 120 metres (400 feet), but not all. Do NOT tell learners that a height limit, weight limit or registration fee is the rule here unless you have just checked the official source. Rules change.

**What the rules usually cover** (say: "Most countries have rules about these things. The details are different. Always check."):
> "One: **Registration.** In many countries you must register yourself or the drone, or get a pilot certificate, before you fly. Check.
> Two: **Where.** Never near airports and airstrips. Never near restricted sites: prisons, military areas, power stations or government buildings, unless you have written permission.
> Three: **Not over crowds.** Not over markets, football matches, funerals or rallies.
> Four: **Line of sight.** You must see the drone with your own eyes, not only on the phone screen.
> Five: **Height.** There is a maximum height. In many countries it is near 120 metres. Check the number for our country.
> Six: **Privacy.** Do not film people or their homes without permission."

**Visual line of sight (VLOS):**
> "**Visual line of sight** means that you see the drone with your own eyes, all the time. Not only on the phone screen. There are two reasons.
> One: **distance**. The camera shows only what is in front of the drone. It does not show how close a wall or a wire is at the side.
> Two: **other aircraft and people**. You can see a helicopter come from behind. The camera cannot.
> If the drone goes behind a building or a tree, you lose both. Bring it back at once."

Goggles and flying with a spotter come later, in the FPV lesson. Here the rule is simple: keep it in sight.

**Privacy (data and consent):**
> "A drone camera can see over a wall. A video of a person is **personal data**: it shows who was there, where, and when. You worked with data in this course. The same questions apply here: do we need it, who keeps it, and when do we delete it?
> **Consent** means that the person knows about the filming, and says yes. We never film people, homes or neighbours' yards without permission. Point the camera at the job, and delete what you do not need."

## Hands-on 1: Map game (20 min)

1. Draw a simple map on big paper or the floor with chalk. Include: a **school**, a **market**, a **small airstrip or airport**, a **fenced restricted site (e.g. a power substation)**, **open fields**, **houses**, a **football field with a match on**, a **main road**, and a **river**.
2. Give each group 5 green and 5 red markers (paper squares).
3. Say: "Put **green** where you think flying *might* be allowed (with the rules). Put **red** where flying is **not** allowed or is dangerous."
4. Each group explains one red and one green to the class. Ask: "Why?"
5. Trainer corrects. Expected answers:
   - **Red:** airport/airstrip and the area around it; restricted site; football match/market (crowd); over houses (privacy, people); over the main road (traffic below).
   - **Green (with permission and rules):** open fields, with the landowner's permission, away from people, in sight.
6. Ask: "Even on green, what do we still need?" Answer: **landowner's permission, check the rules, line of sight, good weather.**

## Line of sight game (8 min)

1. One learner is the "drone". They walk slowly away holding a paper sign.
2. The "pilot" stands still and calls "STOP" the moment they cannot clearly see the sign (behind a wall, tree, or too far to read).
3. Say: "That is the edge of your line of sight. A real drone is smaller than a person, so the edge is even closer."

## Hands-on 2: Risk assessment (12 min)

A **risk assessment** is a short table that you fill in **before** the flight. Do the first row together. Then each group picks one flight ("film a warehouse roof", "photograph a building site", "practise in the football field") and adds two rows.

| What can go wrong? | How likely? (low / medium / high) | How bad? (low / medium / high) | What reduces it? |
|---|---|---|---|
| A propeller breaks and the drone falls | Low | High, if people are below | Inspect the propellers. Keep everybody away from the area under the drone |
| | | | |
| | | | |

Then the group decides: **GO** or **NO-GO**. Rule: if one risk is not safe after you reduce it, the answer is **no-go**. Expected ideas: strong wind, low battery, lost connection, a person walks under the drone, an aircraft comes near.

## Unplugged fallback

Only the Python calculation needs a laptop. Without one, do it on a calculator or phone: 2 × 9.8 × 50 = 980, square root = 31.3, × 3.6 = 113 (rounded). If there is no space for chalk, use a sheet of paper per group and draw the map small.

## Check for understanding (with answers)

| Question | Answer |
|---|---|
| Who makes the rules for flying drones in our country? | The national civil aviation authority (say its name) |
| Name three places where we must not fly. | Near an airport/airstrip, over a restricted site (military area, prison, power station), over crowds (market, match), over people's homes |
| What is "visual line of sight"? | You can see the drone with your own eyes all the time, without the phone screen |
| A 1 kg drone falls from 50 m. About how fast is it at the ground, before air resistance? | About 31 m/s, or 113 km/h. Air makes the real speed lower, but it can still kill |
| Give two reasons for visual line of sight. | You must judge distance, and you must see other aircraft and people |
| You want to film the roof of a warehouse. What do you need first? | Check the rules (registration, height), get the owner's permission, make sure no people or roads are under the flight path, keep it in sight |
| Your drone video shows your neighbour in her yard. What do you do? | Delete that part. Do not share it. She did not give consent. Next time, point the camera only at the job |
| What does a risk assessment end with? | Go or no-go. One risk that is still not safe means no-go |

## Practice / homework

- Do a risk assessment for one real flight near your home: three rows, then go or no-go. Bring it next time.
- Look at the area around your home. Is there an airstrip, restricted site or school nearby? Draw a small map with red and green.
- Trainer gives the name of the civil aviation authority. Learners with internet: find its website and one rule. Bring it next time.

## Trainer tips

- Never say "it is legal to fly here" unless you have checked. Say "we must check".
- Some learners may already have flown a toy drone anywhere. Do not shame them. Say: "Now you know the rules. From today we fly the safe way."
- Use the local-language word for "permission" and "privacy" and write it on the board.
- Keep the map; you will use it again for the mission plans at the end of the topic.
