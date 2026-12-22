# Drones: Controls & Safety Card

Keep this card in your pocket. Read the safety side **before every flight**.

## Side A: Safety and the law

### The 8 safety rules

| # | Rule | Why |
|---|---|---|
| 1 | **Know the law.** Check your **national civil aviation authority** for registration, licence, height and place rules | Rules are different in every country and they change. Many countries set a height limit near 120 m: **check your own authority** |
| 2 | **No airports or airstrips** | A drone can hit an aeroplane or helicopter |
| 3 | **No restricted sites: prisons, military or government areas, power stations** without written permission | It is dangerous and often illegal |
| 4 | **No flying over crowds** (market, match, funeral, concert) | A falling drone can hurt people |
| 5 | **Keep it in sight.** See the drone with your own eyes, not only the screen | You must judge distance and see other aircraft. This is called **visual line of sight** |
| 6 | **Respect privacy.** Do not film people or homes without permission | Pictures of people are personal data. Get consent first |
| 7 | **Ask the landowner** before flying over their land | They have the right to say no, and they know what is on the land |
| 8 | **Bad weather = no flight.** Strong wind, rain, darkness | Wind above the limit in the drone's manual pushes it away. Rain damages electronics |

### The 3 calls

| Call | Meaning |
|---|---|
| **"Area clear!"** | Spotter: safe to take off |
| **"STOP!"** | Freeze: stop moving, hover |
| **"LAND!"** | Land now. Anyone can call it |

## Side B: How it flies and the controls

### How a quadcopter flies

- **4 propellers** push air **down**. The air pushes the drone **up**. This push is **thrust**.
- Thrust equal to weight = **hover**. Each motor lifts a quarter of the weight. (80 g drone: 20 g each.)
- **2 spin clockwise (CW ↻), 2 spin counter-clockwise (CCW ↺)**. Diagonal pairs spin the same way. Each motor also turns the body the other way (**torque**). Two and two cancel, so the body does not spin.
- The **flight controller** is a small computer. It runs a **control loop** hundreds of times a second: **measure → compare with the target → correct**.

| To... | Name | Front left (CW) | Front right (CCW) | Back left (CCW) | Back right (CW) |
|---|---|---|---|---|---|
| Climb | throttle | + | + | + | + |
| Go down | throttle | − | − | − | − |
| Go forward | pitch | − | − | + | + |
| Go back | pitch | + | + | − | − |
| Go right | roll | + | − | + | − |
| Go left | roll | − | + | − | + |
| Turn left on the spot | yaw | + | − | − | + |
| Turn right on the spot | yaw | − | + | + | − |

**+** faster, **−** slower. This is a common layout. Check your drone's manual.

### Two paths inside the drone

- **Power:** battery → ESCs → motors → propellers. Battery → regulator → flight controller, receiver, sensors.
- **Signal:** transmitter → receiver → flight controller → ESCs → motors. Sensors → flight controller.

### The 4 controls

| Control | What it does | Body action |
|---|---|---|
| **Throttle** | Up / down | Arms up, arms down |
| **Yaw** | Turn on the spot left / right | Turn your head |
| **Pitch** | Forward / back | Nod forward / back |
| **Roll** | Slide left / right | Lean sideways |

The sticks set **targets** (how far to tilt, how fast to turn). The flight controller sets the motor speeds.

- **Self-levelling mode** (our class): let go of the right stick and the drone goes level. It can still drift with the wind.
- **Rate (acro) mode:** the drone does **not** level itself. Not for beginners.

### Mode 2 (our class)

```
      LEFT STICK                 RIGHT STICK
          ↑ up                     ↑ forward
  turn ←  ●  → turn       slide ←  ●  → slide
   left   ↓    right       left    ↓    right
         down                     back

  (throttle + yaw)            (pitch + roll)
```

**Mode 1:** throttle and roll on the **right** stick; pitch and yaw on the **left**. Use the mode your transmitter or app is set to.

> **Drone facing you?** The drone uses its own left and right. Its right is on **your left**. Push forward and it comes **towards you**. Beginners: keep the drone's **back towards you**.

### Take-off and landing

| Take off | Land |
|---|---|
| Area clear, back to pilot | Fly back over the landing spot |
| Throttle up **slowly** | Hover low |
| Stop at head height, hover | Throttle down **slowly** |
| Check it is steady before moving | Wait until propellers stop |

Class rule: be on the ground by **30 percent** battery.

> **Small and slow.** Move the stick a little, wait, look, then move again.
