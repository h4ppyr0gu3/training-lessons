# Session 4: Switches and Network Shapes

**Time:** 90 minutes · **Outcomes:** IN8 · **Computer needed:** No (one laptop and a real switch help) · **Internet:** Not needed · **Videos:** 7.8, 7.9 · **Handout:** [Network Shapes](../handouts/network-shapes.md)

## Objectives

By the end, learners can:
- Say what a **switch**, a **router** and an **access point** do. (IN8)
- Say that a home Wi-Fi box is usually all three in one box. (IN8)
- Draw a **star**, a **tree** and a **mesh**, and recognise a **bus** and a **ring**. (IN8)
- Say what stops when one cable or one box breaks. (IN8)

## Materials

- Ball of string, scissors, paper signs: `SWITCH` x3, `ROUTER`, `ACCESS POINT`, `INTERNET`.
- Paper slips with a short made-up MAC ending, one per learner: `9B:07`, `2C:51`, `E4:18`, `70:3A`...
- Flip chart paper and markers for each group.
- Optional: a real switch, 2-3 Ethernet cables, and the class Wi-Fi router. Look at the sockets on its back.

## Timed plan

| Time | Activity |
|---|---|
| 0-10 min | Warm-up and video 7.8 |
| 10-30 min | Role-play: be the switch |
| 30-40 min | Look at real boxes, find a MAC address |
| 40-50 min | Video 7.9 |
| 50-70 min | String game: make the shape, break the shape |
| 70-82 min | Design the school network |
| 82-90 min | Check for understanding, homework |

## Trainer script

> "Last time we met the router. It sends packets from one network to another. But who passes a file from this laptop to the printer in the same room? A different box: the **switch**."

Draw three boxes on the board and leave them up:

| Box | Job | It reads |
|---|---|---|
| **Switch** | Joins devices **inside one** network, by cable | MAC addresses |
| **Router** | Joins **different** networks, like our LAN and the internet | IP addresses |
| **Access point** | Turns a cable into **Wi-Fi** | MAC addresses |

> "At home you see one box. Usually it is all three together. A school or an office often has them apart, because there are more people and more rooms."

## Activity 1: Be the switch (20 min)

1. One learner is the **switch**, with an empty list on paper: *MAC* and *socket*. Six learners sit around as computers on sockets 1 to 6. Each holds a MAC slip.
2. Socket 1 (`9B:07`) sends an envelope: "FROM 9B:07, TO 70:3A".
3. The switch first writes down who sent it: `9B:07 = socket 1`. Then it looks for `70:3A`. Not on the list yet, so it gives a copy to **every other** socket.
4. Only `70:3A` keeps it and answers. The switch writes `70:3A = socket 4`.
5. Send a second envelope to `70:3A`. Now it goes to socket 4 only.

> "The switch learned. Nobody typed the list."

## Activity 2: Real boxes (10 min)

- Turn the class router round. Sockets marked **LAN** are the switch. The one marked **WAN** or **Internet** is the router's way out. The antennas are the access point.
- Find a MAC address. On Windows type `ipconfig /all` and read **Physical Address**. On Linux type `ip link` and read the number after `link/ether`.

A phone may show a different MAC address on each Wi-Fi network. That is normal: phones do it for privacy.

## Activity 3: Make it, break it (20 min)

Learners stand and hold string. After each shape, cut or drop one string and ask: "Who can still talk?"

| Shape | How to make it | One cable breaks | Middle box breaks |
|---|---|---|---|
| **Bus** | One long string, everybody holds it | All stop | No middle box |
| **Ring** | A circle | All stop (simple ring) | No middle box |
| **Star** | Everyone has a string to the switch | One stops | All stop |
| **Tree** | Two stars, both joined to a main switch | One computer, or one room | Room switch: one room. Main switch: rooms cannot reach each other |
| **Mesh** | Everyone holds strings to several others | Nobody stops, another road is used | No single middle box |

Count the strings for six people: a star needs **6**. A full mesh, where everybody joins everybody, needs **15** (6 × 5 ÷ 2).

> "One part that can stop everything is called a **single point of failure**. In a star it is the switch. So a school keeps a spare."

## Activity 4: Design the school (12 min)

Groups draw a network for: one router, an office with 3 computers, a classroom with 4 computers, and Wi-Fi for teachers' phones.

**A good answer:** internet → router → main switch → one switch in the office (3 computers) and one in the classroom (4 computers). An access point is plugged into any switch. Each room is a star, and together they are a tree. Joining the two room switches straight to the router's LAN sockets is also correct.

Each group then points to one part and says who stops if it breaks.

## Paper fallback (no power)

The whole session works with string and paper. Use the pictures on the [Network Shapes](../handouts/network-shapes.md) handout instead of the videos.

## Check for understanding (with answers)

1. **What does a switch do?** → Joins devices inside one network and sends each message to the right socket.
2. **What does a router do that a switch does not?** → Joins one network to another, like our LAN to the internet.
3. **What does an access point do?** → Gives Wi-Fi to devices without a cable.
4. **A phone at school opens a website. Name the boxes in order.** → Access point, switch, router.
5. **In a star, one cable breaks. Who stops?** → Only that computer.
6. **In a star, the switch breaks. Who stops?** → Everybody on that switch.
7. **Why is a mesh strong? Why not use it everywhere?** → There is another road if one breaks. It needs many more cables.

**Tick IN8** when the learner draws a star and a tree and answers questions 1, 2, 5 and 6 in their own words.

## Practice / homework

- Draw the network at your home, school or a shop you know. Mark the router. Which part is the single point of failure?

## Trainer tips

- "Port" has two meanings. On a switch it is a socket you can touch. In session 6 it is a numbered door for a program. Say **socket** today.
- Never join a switch to itself, or two switches with two cables, on a simple switch. Messages go round and round and the whole network stops. This is called a loop.
- An Ethernet cable run is at most 100 metres. For a building further away, use another switch on the way, or fibre.
- If someone asks about a **hub**: an old box that sends everything to every socket. Switches replaced it.
