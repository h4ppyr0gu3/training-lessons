# Session 2: LiPo Battery Safety

**Time:** 75 minutes · **Group size:** 3–4 · **Real drone:** Batteries only · **Outcomes:** DR2 · **Video:** 12.2 · **Handout:** [LiPo Battery Safety](../handouts/lipo-battery-safety.md)

## Objectives

By the end, learners can:

1. **(DR2)** Read a LiPo label: cells, voltage, capacity (mAh) and energy (Wh).
2. **(DR2)** Say what **thermal runaway** is and why a damaged LiPo can catch fire.
3. **(DR2)** Charge a battery the safe way: right charger, LiPo bag, fireproof surface, never left alone.
4. **(DR2)** Inspect a battery and set aside one that is **puffed** (swollen), cut, dented or hot.
5. **(DR2)** Store and carry batteries safely.
6. **(DR2)** Say what to do if a battery smokes or burns.

## Materials

- Trainer drone batteries (good ones) and, if available, one **old puffed battery** (discharged, kept in a LiPo bag or sand) for showing only
- The correct charger for those batteries
- LiPo-safe bag(s), metal tin or ammo box
- Metal bucket of dry sand; fire extinguisher; tongs or thick gloves
- Picture cards (draw them if needed): good battery, puffed battery, cut wire, dented corner
- One laptop with Python, or a calculator
- Handout: `lipo-battery-safety.md`

## Timed plan

| Time | Activity |
|---|---|
| 0–12 min | Read the label: volts, amp hours, watt hours |
| 12–20 min | Inside a cell; thermal runaway; puffed batteries |
| 20–45 min | **Hands-on:** Battery inspection station + charging station drill |
| 45–55 min | Fire drill: what do we do? |
| 55–65 min | Storage and transport |
| 65–75 min | Check for understanding; homework |

## Trainer script

**Opening (read the label):**
> "Look at the label on this battery. It gives three numbers: **voltage** in volts (V), **capacity** in milliamp hours (mAh), and often **energy** in watt hours (Wh). Today you learn to read them, because they tell you how the drone flies and how big a fire can be."

**What is a LiPo:**
> "LiPo means **lithium polymer**. It gives out power very fast, and drone motors need that. Inside are one or more **cells**. A cell is the smallest unit of a battery."

Write this table on the board. Learners copy it.

| | One cell | 3S (three cells in series) |
|---|---|---|
| **Nominal** (the normal value on the label) | 3.7 V | 3 × 3.7 = 11.1 V |
| **Full** | 4.2 V | 3 × 4.2 = 12.6 V |
| **Storage** | about 3.8 V | 3 × 3.8 = about 11.4 V |

> "**In series** means that the cells are connected one after the other, so the voltages add. **3S** means three cells in series."

> **Trainer:** Some batteries are a high-voltage type (LiHV) with other numbers. The Tello battery label says 3.8 V. Always use the numbers in the manual, and the charger made for that battery.

**Capacity and energy:**
> "**Capacity** is how much charge the battery holds. 2200 mAh is 2.2 amp hours, because 1000 mAh is 1 Ah. **Energy** in watt hours is volts times amp hours."

```python
volts = 11.1
mah = 2200
wh = volts * mah / 1000
print(round(wh, 1))
```

Output: `24.4`

> "More watt hours means more flight time. It also means more weight and a bigger fire."

Each group works out the energy of a class battery from its label. (A Tello battery, 3.8 V and 1100 mAh: 3.8 × 1.1 = 4.18 Wh.)

**Why a LiPo can burn:**
> "Inside each cell are thin layers. A thin **separator** keeps the positive and negative layers apart. A fall, a nail, over-charging, or running the battery too low can damage it.
> Then the layers touch. That is a short circuit inside the cell. The cell heats up, and the heat makes the reaction faster, which makes more heat. This is **thermal runaway**. The cell releases gas and burns. The heat can start the next cell. Water does not easily stop this kind of fire."

**Puffed batteries:**
> "A swollen battery has **gas inside**, from damage in the cells. We call it **puffed**. A puffed battery is finished, even if it still works. We do not charge it. We do not fly it. We put it away safely and dispose of it."

**The golden rules (say together, repeat 3 times):**
> "Right charger. In the bag. On the floor or concrete. Never alone. Never puffed."

## Hands-on activity

### Part A: Inspection station (15 min)

Put 4–6 batteries (or picture cards) on a table. Each group goes round with the handout.

For each battery, learners check and say out loud:

1. **Shape:** Flat and firm? Or swollen, soft, round? (Press very gently with a finger. Never squeeze hard.)
2. **Skin:** Any cuts, holes, dents, burn marks?
3. **Wires and plug:** Any bare copper showing? Cracked plug?
4. **Heat:** Is it warm when it has been resting? (Should not be.)
5. **Smell:** Any sweet/chemical smell? (Bad sign.)

Then they sort into two piles: **"OK to use"** and **"Set aside, tell trainer"**.

### Part B: Charging station drill (10 min)

Set up a pretend (or real, trainer-led) charging station:

1. Clear the table. Put it on concrete, tile or a metal tray, away from curtains, paper, beds, fuel.
2. Bucket of sand and extinguisher within reach.
3. Check the battery (inspection above). Only "OK" batteries are charged.
4. Battery goes **inside the LiPo bag**.
5. Use **only the charger made for this battery** (for the Tello, its own charger/hub).
6. Battery should be **cool** before charging. Wait after flying until it is cool.
7. Plug in. Write the start time on the board or in the logbook.
8. **Stay in the room.** Check every few minutes.
9. When it is full, unplug at once. Do not leave it on the charger overnight.

Each group does the drill out loud while one person "plays" the battery.

## Fire drill (10 min)

Walk through it. Then practise once with a pretend battery.

1. Shout **"Battery fire!"** Everyone moves away.
2. If it is safe and only smoking: use tongs or thick gloves to put it in the **sand bucket** or on bare ground outside, away from people. Do not breathe the smoke.
3. If it is burning hard: **do not touch it**. Get people out. Use the extinguisher on things around it to stop the fire spreading. Call the fire service if it spreads.
4. Afterwards, leave the battery in sand, outside, for a long time before anyone touches it.

> **Trainer:** Check with your local fire service what extinguisher they recommend for your room. Do not invent a rule here.

## Storage and transport

> "In storage and transport, there are three dangers: heat, damage, and metal that touches both pins."

- Store in a LiPo bag or metal box, in a cool, dry place, not in a hot car, not in direct sun.
- For storage longer than a few days, store at about **3.8 V per cell**, not full. Many chargers have a **storage mode** that does this. Use it if your charger has it. Do not store fully empty.
- Cover the plugs so metal (keys, coins) cannot touch both pins.
- Do not carry loose batteries in a pocket with keys or coins.
- Airlines and buses may have rules for LiPo batteries, often written in watt hours (Wh). Check before you travel.

## Disposal

- Never throw a LiPo in the fire, the pit latrine or a normal rubbish bin.
- Find out where your area collects electronic waste or batteries. Ask the shop that sells batteries.
- Until then, keep the dead or puffed battery in a sand bucket or metal box, outside the house.

## Unplugged fallback

No laptop? Do the energy sums on paper. No batteries? Use picture cards (draw a flat rectangle, a swollen shape, one with a cut wire, one with a burn mark). Act out the charging drill with a matchbox as the "battery" and a bag.

## Check for understanding (with answers)

| Question | Answer |
|---|---|
| How many volts is a 3S battery, nominal and full? | 11.1 V nominal, 12.6 V full |
| A battery is 11.1 V and 2200 mAh. What is its energy? | 11.1 × 2.2 = about 24.4 Wh |
| What is thermal runaway? | A damaged cell heats up, the heat makes the reaction faster, and that makes more heat, until the cell burns |
| What does "puffed" mean? What do we do? | The battery is swollen with gas from damaged cells. Do not charge or fly it. Put it in sand/LiPo bag, away from people, and dispose of it properly |
| Can we charge on a bed or a mattress? | No. Concrete, tile or metal tray, inside a LiPo bag |
| Can we leave it charging and go out? | No. Never leave a charging battery alone |
| The battery is hot after flying. Charge now? | No. Let it cool first |
| Battery is smoking. First thing? | Shout a warning, move people away, then (if safe) move it with tongs into sand/outside |
| Why not keep a battery in your pocket with coins? | Metal can touch the plug pins and short-circuit it: heat or fire |

## Practice / homework

- Find every lithium battery at home (phone, power bank, torch). Check: is any swollen? If yes, stop using it and tell someone. Write down the volts and mAh of one of them, and work out its energy in Wh.
- Teach the golden rules to one family member: "Right charger. In the bag. On the floor or concrete. Never alone. Never puffed."

## Trainer tips

- Have the safety kit (sand, extinguisher, bag) ready and **visible** in every session from now on. Learners copy what you do.
- Do not puncture or overcharge a battery to "show what happens". It is dangerous and some videos online show it. Showing a video can be enough, if you have internet.
- Make one learner per session the **Battery Officer**: they keep the charging log and check the bag.
