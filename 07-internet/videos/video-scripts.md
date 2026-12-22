# Topic 7 · How the Internet Works: Video Scripts

Nine short videos, 7.1 to 7.9, one idea each. Watch them in this order: 7.1, 7.2, 7.3, 7.4, 7.8, 7.9, 7.5, 7.6, 7.7. They follow the lesson shape in LEARNING-PLAN.md (Hook, Show, Try it, Check, Recap, Next) and use the same facts, examples and words as the [lesson plans](../lesson-plans/00-overview.md).

**How to read these scripts**

- **ON-SCREEN TEXT** goes in `i18n/<lang>.json`. Keep it short and large. Text is brown, numbers are blue, right is green ✓, wrong is red ✗.
- **NARRATION** is written to be read by a text-to-speech voice first, at about 130 words per minute. Numbers and symbols are written the way they should be spoken. Addresses are read digit by digit: `192.168.1.23` is "one nine two, dot, one six eight, dot, one, dot, two three".
- **VISUAL** names the Remotion component from the plan's Components table (`TitleCard`, `AnalogyCard`, `PacketJourney`, `IpAddress`, `RequestFlow`, `TerminalDemo`, `PauseAndTry`, `Quiz`, `Recap`, `Closing`, `PhoneApp`, `MockDesktop`) or describes a new one.
- Commands are shown for **Windows** (Windows Terminal) and **Linux**, like the lessons. The output in `TerminalDemo` must match the examples in the lesson plans.
- Made-up names (`tumaini-coop.example`) and addresses (`203.0.113.5`) are reserved for teaching and never belong to a real site.

**New components needed for this topic** (add to the Components table):

| Component | Used in | What it does |
|---|---|---|
| `VillageNetwork` | 7.1 | Houses joined by paths into a homestead (a LAN with a courtyard router); homesteads join into villages, towns and countries; a zoom-out shows a network of networks |
| `RouteMap` | 7.4 | A map with junctions (routers). A packet hops junction to junction; each hop adds one line to a `traceroute` panel at the side |
| `DoorBuilding` | 7.6 | One building with an address on the roof and numbered doors; envelopes walk to the right door; empty doors show "refused" |
| `SpeedRoads` | 7.7 | A wide road with a lorry vs a short road with a boda boda; a loading bar fills fast or slowly |

Approximate lengths assume 130 words per minute. Each video is 2 to 4 minutes of narration; the voice file sets the real timing.

---

## 7.1 What is a network?

**Goal:** Learners can say what a network is, tell a LAN from the internet, and name the chain from phone to data centre.
**Outcomes:** IN1, IN2 · **Lesson:** [session 1](../lesson-plans/session-01-what-is-a-network.md) · **Length:** about 2 minutes 30 seconds

### Scene 1 · Hook (about 14 s)
- **ON-SCREEN TEXT:** How does news travel?
- **NARRATION:** The chairman wants to tell everybody about a meeting. He tells the market. The matatu driver tells the next village. Someone sends a WhatsApp. People and roads together make a network.
- **VISUAL:** `AnalogyCard`: a village chairman speaks; arrows carry the news to the market, a matatu and a phone.

### Scene 2 · Show (about 87 s)
- **Beat 1**
  - **ON-SCREEN TEXT:** Network = connected, so they can share
  - **NARRATION:** A network is things connected so that messages can move between them. Computers or phones connected so they can share messages, files or a printer make a computer network.
  - **VISUAL:** `VillageNetwork`: a laptop, a phone and a printer appear; lines join them.
- **Beat 2**
  - **ON-SCREEN TEXT:** LAN = one place
  - **NARRATION:** Think of one homestead: a few houses sharing one courtyard. A LAN, a local area network, is the same. A few computers in one place, joined through one box called a Wi-Fi router. The router is the courtyard.
  - **VISUAL:** `VillageNetwork`: the devices become houses around a courtyard; the courtyard turns into a Wi-Fi router icon. A circle labelled "LAN" draws round them.
- **Beat 3**
  - **ON-SCREEN TEXT:** Internet = a network of networks
  - **NARRATION:** Now zoom out. Homesteads join villages, villages join towns, towns join cities and other countries. The internet is a network of networks. Nobody owns all of it. It works because everyone agrees on the same rules.
  - **VISUAL:** `VillageNetwork` zooms out: many homesteads, then villages, towns and countries, all joined.
- **Beat 4**
  - **ON-SCREEN TEXT:** Phone → router or mast → ISP
  - **NARRATION:** Where does your WhatsApp message go? First, by radio, to a Wi-Fi router or the mobile mast on the hill. Then to your I S P, the company you buy bundles or Wi-Fi from.
  - **VISUAL:** `PacketJourney` in simple mode: an envelope leaves a phone with radio waves to a router and a mast, then along a line to a building labelled "ISP".
- **Beat 5**
  - **ON-SCREEN TEXT:** Cables → data centre
  - **NARRATION:** Then through fibre cables under the roads: glass as thin as a hair, carrying light. Between continents, through undersea cables. It arrives at a data centre, a building full of computers called servers.
  - **VISUAL:** The envelope rides a glowing fibre line, dips under waves along an undersea cable with a fish, and arrives at a building with rows of servers.
- **Beat 6**
  - **ON-SCREEN TEXT:** Mostly cables, not sky
  - **NARRATION:** So the internet is mostly cables. Only the first step, phone to mast or router, goes through the air.
  - **VISUAL:** The whole chain shows at once; the air step glows, then the long cable part glows. Under it: "LAN" on the left, "the internet" on the right.

### Scene 3 · Try it (about 17 s)
- **ON-SCREEN TEXT:** ⏸ Draw the chain
- **NARRATION:** Pause the video. On paper, draw the chain from your phone to WhatsApp's computers. Use these words: phone, mast or router, I S P, cable, data centre. Then circle the LAN. Press play when you're done.
- **VISUAL:** `PauseAndTry`: the five words as picture cards, a countdown ring and the pause icon.

### Scene 4 · Check (about 17 s)
- **ON-SCREEN TEXT:** You, your brother and sister share Wi-Fi at home. What is it? A) A LAN  B) The internet
- **NARRATION:** You, your brother and your sister share the Wi-Fi at home. Is that a LAN, or the internet? ... It's a LAN. It is one place, joined by one router. The internet is many networks joined together.
- **VISUAL:** `Quiz`: two answer cards with pictures (one house; a globe of joined networks). Five-second countdown. Answer A turns green ✓.

### Scene 5 · Recap (about 12 s)
- **ON-SCREEN TEXT:** Network = connected · LAN = one place · Internet = network of networks
- **NARRATION:** A network is things connected so they can share. A LAN is one place. The internet is a network of networks, mostly joined by cables.
- **VISUAL:** `Recap` with three points, each with its picture from the Show.

### Scene 6 · Next (about 5 s)
- **ON-SCREEN TEXT:** Next: Addresses
- **NARRATION:** Next video: how does a message know where to go? Addresses.
- **VISUAL:** `Closing` with a house-number plate.

---

## 7.2 Addresses

**Goal:** Learners can read an IP address, find their own, and tell a home (private) address from a public one.
**Outcomes:** IN3 · **Lesson:** [session 2](../lesson-plans/session-02-ip-addresses.md) · **Length:** about 2 minutes 35 seconds

### Scene 1 · Hook (about 13 s)
- **ON-SCREEN TEXT:** Every house has a number
- **NARRATION:** If I post you a letter, what must I write on the envelope? Your address. Without it, the letter can't find you. Computers and phones need addresses too.
- **VISUAL:** `AnalogyCard`: an envelope with a P.O. Box address; a postman looks at it and nods.

### Scene 2 · Show (about 88 s)
- **Beat 1**
  - **ON-SCREEN TEXT:** IP address
  - **NARRATION:** Every computer and phone on a network has an address: an I P address. Every message carries a to address and a from address, like an envelope.
  - **VISUAL:** `IpAddress`: houses in a row, each gets a number plate. An envelope shows "TO" and "FROM".
- **Beat 2**
  - **ON-SCREEN TEXT:** 192.168.1.23 · four numbers, 0 to 255
  - **NARRATION:** It looks like this: one nine two, dot, one six eight, dot, one, dot, two three. Four numbers, each from zero to two hundred and fifty-five. It is not a price. You can't add two addresses. It's like a house number.
  - **VISUAL:** `IpAddress`: the four parts light up one by one in blue; a red ✗ crosses out a plus sign between two addresses.
- **Beat 3**
  - **ON-SCREEN TEXT:** The router lends the numbers
  - **NARRATION:** When you join Wi-Fi, the router lends you an address automatically, like a chief giving each family a plot number. Tomorrow it may be different. That's normal.
  - **VISUAL:** A router hands out number cards to a phone and two laptops: dot one zero, dot one one, dot one two.
- **Beat 4**
  - **ON-SCREEN TEXT:** Find it: ipconfig · ip addr
  - **NARRATION:** Open the terminal. On Windows, type I P config. On Linux, type I P, space, A D D R. Find your I P V four address. The default gateway is your router's address.
  - **VISUAL:** `TerminalDemo`: split screen. Left: Windows `ipconfig` with the "IPv4 Address" and "Default Gateway" lines highlighted. Right: Linux `ip addr`, the `inet 192.168.1.23/24` line highlighted. Arrows label "MY ADDRESS" and "MY ROUTER".
- **Beat 5**
  - **ON-SCREEN TEXT:** Private (home) vs public
  - **NARRATION:** In a boarding school, pupils have bed numbers, like dorm three, bed twelve. Other schools use the same numbers. They are private, used only inside. For letters from outside, the school has one public P O Box. Your router is the school clerk.
  - **VISUAL:** `IpAddress`: two schools with the same bed numbers; each school has one unique P.O. Box on the gate; a clerk carries a letter from the gate to a bed.
- **Beat 6**
  - **ON-SCREEN TEXT:** 192.168… · 10… · 172.16 to 172.31… = private
  - **NARRATION:** Addresses starting with one nine two, dot, one six eight, or with ten, or one seven two dot sixteen to thirty-one, are private. Others are usually public.
  - **VISUAL:** Three private patterns slide into a box marked "PRIVATE"; `8.8.8.8` slides into "PUBLIC".

### Scene 3 · Try it (about 20 s)
- **ON-SCREEN TEXT:** ⏸ Find your address
- **NARRATION:** Pause the video. Open the terminal. Type I P config on Windows, or I P space A D D R on Linux. Write down your I P V four address and your router's address. Is it private or public? Press play when you're done.
- **VISUAL:** `PauseAndTry`: the two commands as keycaps, a paper with two blank lines, and the countdown ring.

### Scene 4 · Check (about 14 s)
- **ON-SCREEN TEXT:** 192.168.0.14 is… A) Private  B) Public
- **NARRATION:** A laptop shows one nine two, dot, one six eight, dot, zero, dot, one four. Private or public? ... Private. It starts with one nine two, dot, one six eight.
- **VISUAL:** `Quiz`: two cards, a dorm bed (private) and a P.O. Box (public). Countdown. A turns green ✓.

### Scene 5 · Recap (about 11 s)
- **ON-SCREEN TEXT:** IP = device address · Router lends it · 192.168 = private
- **NARRATION:** An I P address is a device's address. The router lends it. Addresses starting one nine two dot one six eight are private.
- **VISUAL:** `Recap` with three points.

### Scene 6 · Next (about 4 s)
- **ON-SCREEN TEXT:** Next: Packets
- **NARRATION:** Next video: how a big message travels. Packets.
- **VISUAL:** `Closing` with a torn letter.

---

## 7.3 Packets

**Goal:** Learners can explain that messages travel as small numbered packets that may take different roads and are rebuilt in order.
**Outcomes:** IN4 · **Lesson:** [session 3](../lesson-plans/session-03-packets-and-routers.md) · **Length:** about 2 minutes 15 seconds

### Scene 1 · Hook (about 16 s)
- **ON-SCREEN TEXT:** Send a whole bed by matatu?
- **NARRATION:** You must send a whole bed from town to your village. But the matatus only take small things on the roof. What do you do? You take the bed apart, and send it in pieces.
- **VISUAL:** `AnalogyCard`: a bed too big for a matatu roof; it breaks into numbered pieces.

### Scene 2 · Show (about 74 s)
- **Beat 1**
  - **ON-SCREEN TEXT:** Packets = small pieces
  - **NARRATION:** The internet does the same with every message, photo and video. It cuts them into small pieces called packets.
  - **VISUAL:** `PacketJourney`: a letter, "PLEASE SEND TEN BAGS OF MAIZE ON FRIDAY", tears into eight pieces, one word each.
- **Beat 2**
  - **ON-SCREEN TEXT:** TO · FROM · PIECE 3 of 8
  - **NARRATION:** Each packet carries three things. The address it goes to. The address it comes from. And its number, like piece three of eight, so the pieces can be put back in order.
  - **VISUAL:** One piece goes into an envelope; the envelope fills in "TO: 203.0.113.5", "FROM: 192.168.1.10", "PIECE: 3 of 8".
- **Beat 3**
  - **ON-SCREEN TEXT:** Different roads
  - **NARRATION:** The pieces don't all take the same road. Some go one way, some go another. Some arrive early, some late.
  - **VISUAL:** `PacketJourney`: the envelopes board different buses on two roads, City A and City B. One bus is slow.
- **Beat 4**
  - **ON-SCREEN TEXT:** Put back in order
  - **NARRATION:** At the end, the receiver lays the pieces out by number. One, two, three, all the way to eight. The message is whole again.
  - **VISUAL:** Envelopes arrive as 1, 3, 2, 5, 4, 8, 7, 6 and slide into order. The sentence rebuilds.
- **Beat 5**
  - **ON-SCREEN TEXT:** Lost piece? Ask again
  - **NARRATION:** What if a piece is lost on the road? The receiver sees: I have one to five, seven and eight. Piece six is missing! It asks for piece six again. Only that piece is sent again, not the whole message.
  - **VISUAL:** Envelope 6 falls off a bus. A gap shows. A small envelope "PLEASE RESEND PIECE 6" flies back; piece 6 arrives and fills the gap with a green ✓.
- **Beat 6**
  - **ON-SCREEN TEXT:** Small pieces share the roads
  - **NARRATION:** Why cut it up? Small pieces share the roads better. They can take different roads. And if one is lost, only that one is sent again.
  - **VISUAL:** Many senders' small envelopes flow together smoothly on one road.

### Scene 3 · Try it (about 18 s)
- **ON-SCREEN TEXT:** ⏸ Tear a letter
- **NARRATION:** Pause the video. Write a short message on paper. Tear it into numbered pieces. Mix them up and give them to a friend. Can they rebuild it? Now hide one piece. Do they notice? Press play when you're done.
- **VISUAL:** `PauseAndTry`: hands tearing paper, numbers on each piece, countdown ring.

### Scene 4 · Check (about 12 s)
- **ON-SCREEN TEXT:** Packets arrive 1, 3, 2, 5, 4. What happens? A) Start again  B) Put them in order
- **NARRATION:** Packets arrive as one, three, two, five, four. What does the receiver do? ... It puts them in order, using the numbers. Nothing needs to start again.
- **VISUAL:** `Quiz`: two cards. B turns green ✓; the five envelopes slide into order.

### Scene 5 · Recap (about 14 s)
- **ON-SCREEN TEXT:** Pieces · Numbered · Rebuilt in order
- **NARRATION:** Messages travel as small packets. Each has a to address, a from address and a number. The receiver puts them back in order, and asks again for any lost piece.
- **VISUAL:** `Recap` with three points.

### Scene 6 · Next (about 3 s)
- **ON-SCREEN TEXT:** Next: Routers
- **NARRATION:** Next video: who carries the packets? Routers.
- **VISUAL:** `Closing` with a bus stage.

---

## 7.4 Routers

**Goal:** Learners can explain routers as stage workers passing packets hop by hop, and read `ping` and `tracert` / `traceroute`.
**Outcomes:** IN4 · **Lesson:** [session 3](../lesson-plans/session-03-packets-and-routers.md) · **Length:** about 2 minutes 30 seconds

### Scene 1 · Hook (about 12 s)
- **ON-SCREEN TEXT:** The stage worker knows the next stop
- **NARRATION:** A stage worker doesn't know the whole map. He only knows: for Kijiji, put it on the matatu going north. Stage by stage, the parcel arrives.
- **VISUAL:** `AnalogyCard`: a stage worker points a parcel onto the right matatu.

### Scene 2 · Show (about 87 s)
- **Beat 1**
  - **ON-SCREEN TEXT:** Router = stage worker
  - **NARRATION:** On the internet, the stage workers are routers. Your Wi-Fi router is the first. Each router reads the to address and sends the packet one hop closer.
  - **VISUAL:** `RouteMap`: a map with junctions labelled Home, Kijiji Mast, ISP Town, City A, City B, Data Centre. An envelope stops at Home; the router reads "TO".
- **Beat 2**
  - **ON-SCREEN TEXT:** Hop by hop
  - **NARRATION:** Hop to the mast. Hop to the I S P. Hop to the city. Hop to the data centre. No router knows the whole road, only the next stop.
  - **VISUAL:** `RouteMap`: the envelope hops junction to junction; each hop flashes.
- **Beat 3**
  - **ON-SCREEN TEXT:** ping = "Are you there?"
  - **NARRATION:** Ping is like shouting: are you there? On Windows, type ping and an address. On Linux, add dash C four, so it sends four shouts and stops.
  - **VISUAL:** `TerminalDemo`: `ping 192.168.1.100` on Windows and `ping -c 4 192.168.1.100` on Linux type themselves.
- **Beat 4**
  - **ON-SCREEN TEXT:** time=4ms
  - **NARRATION:** Each reply means: they answered. Time equals four M S means the trip there and back took four milliseconds. A millisecond is one thousandth of a second. The summary says four sent, four received, none lost.
  - **VISUAL:** `TerminalDemo`: the reply lines appear; `time=4ms` glows blue. The summary `Sent = 4, Received = 4, Lost = 0` is underlined.
- **Beat 5**
  - **ON-SCREEN TEXT:** No answer? Not always broken
  - **NARRATION:** Request timed out doesn't always mean the computer is off. Many are set not to answer ping. Or the address is wrong, or your Wi-Fi is off.
  - **VISUAL:** `TerminalDemo`: `Request timed out.` in grey. A house with closed shutters next to it.
- **Beat 6**
  - **ON-SCREEN TEXT:** tracert · traceroute = see the stages
  - **NARRATION:** To see the stage workers, type tracert, T R A C E R T, on Windows, or traceroute on Linux. Each line is one router. Line one is your own router. Three stars means a quiet router. The packet still went through.
  - **VISUAL:** Split: `RouteMap` on the left; on the right, `TerminalDemo` with `tracert -d wikipedia.org`. Each time the envelope hops, one numbered line appears: `1  2 ms  1 ms  2 ms  192.168.1.1`, then `2 ... 10.20.0.1`, then `3  *  *  *  Request timed out.`, then more.

### Scene 3 · Try it (about 19 s)
- **ON-SCREEN TEXT:** ⏸ Ping your router
- **NARRATION:** Pause the video. Open the terminal and ping your router. Use the default gateway address you found last time. Read the time in milliseconds. On Linux, remember dash C four, or press control C to stop. Press play when you're done.
- **VISUAL:** `PauseAndTry`: `ping 192.168.1.1` and `ping -c 4 192.168.1.1` as text, the Ctrl and C keycaps, countdown ring.

### Scene 4 · Check (about 15 s)
- **ON-SCREEN TEXT:** Which is nearer? A) time=180ms  B) time=3ms
- **NARRATION:** You ping two computers. One answers in one hundred and eighty milliseconds. One answers in three milliseconds. Which is probably nearer? ... The one with three milliseconds. A shorter trip takes less time.
- **VISUAL:** `Quiz`: two cards with a far and a near house. B turns green ✓.

### Scene 5 · Recap (about 12 s)
- **ON-SCREEN TEXT:** Routers pass packets hop by hop · ping = are you there? · tracert = the stages
- **NARRATION:** Routers pass packets one hop at a time. Ping asks: are you there, and how long? Tracert and traceroute show each router on the road.
- **VISUAL:** `Recap` with three points.

### Scene 6 · Next (about 6 s)
- **ON-SCREEN TEXT:** Next video: Switches, routers and access points
- **NARRATION:** Next video: the other boxes in a network. Switches and access points.
- **VISUAL:** `Closing` with a phone's Contacts list.

---

## 7.8 Switches, routers and access points

**Goal:** Learners can say what a switch, a router and an access point do, and that a home Wi-Fi box is all three.
**Outcomes:** IN8 · **Lesson:** [session 4](../lesson-plans/session-04-switches-and-topology.md) · **Length:** about 2 minutes 45 seconds

### Scene 1 · Hook
- **ON-SCREEN TEXT:** Inside one place, a switch does this job.
- **NARRATION:** In a school office, every teacher has a letter box with a name on it. A letter for Grace goes into Grace's box, and nobody else is disturbed. Inside a network, one device does this job. It is called a switch.
- **VISUAL:** A secretary puts a letter in one named letter box; a switch appears beside it.

### Scene 2 · Show
- **Beat 1**
  - **ON-SCREEN TEXT:** Switch = joins cables in one place
  - **NARRATION:** A switch is a box with many cable sockets. Each computer in the room gets its own cable to the switch. Now they are one LAN.
- **Beat 2**
  - **ON-SCREEN TEXT:** MAC address = the device's own number
  - **NARRATION:** Every network card has its own number, called a MAC address. When a computer sends something, the switch reads that number and remembers: this one is on socket one.
- **Beat 3**
  - **ON-SCREEN TEXT:** Sent to one socket only
  - **NARRATION:** Now Amina prints. The switch looks at its list, finds the printer on socket four, and sends the job there only. If a number is not on the list yet, it sends to all the other sockets, and learns from the answer.
- **VISUAL:** Three laptops and a printer on a switch; its list of MAC addresses fills in; a print job goes to socket 4 only.

### Scene 3 · Show
- **Beat 1**
  - **ON-SCREEN TEXT:** Switch = inside one network
  - **NARRATION:** A switch works inside one network. It reads MAC addresses.
- **Beat 2**
  - **ON-SCREEN TEXT:** Router = between networks
  - **NARRATION:** A router joins different networks, like your LAN and the internet. It reads IP addresses. So a file for the next desk stays with the switch. A message for WhatsApp must go out through the router.
- **Beat 3**
  - **ON-SCREEN TEXT:** Access point = cable to Wi-Fi
  - **NARRATION:** And phones? They have no cable. An access point is plugged into the switch, and gives Wi-Fi to everyone near it.
- **VISUAL:** A LAN with a switch, a router at its edge, and an access point feeding phones.

### Scene 4 · Show
- **Beat 1**
  - **ON-SCREEN TEXT:** Home Wi-Fi box = 3 in 1
  - **NARRATION:** At home you see only one box. Inside, it does three jobs: router, switch and access point. In a school or an office these are often separate boxes, because there are more people and more rooms.
- **VISUAL:** One home box opens into router + switch + access point.

### Scene 5 · Try it
- **ON-SCREEN TEXT:** ⏸ Put the boxes in order.
- **NARRATION:** Pause the video. A teacher's phone opens a website at school. Which boxes does the message pass, in order? Router, access point, switch. Draw the line from the phone to the internet. Then press play.
- **VISUAL:** Phone, three boxes in the wrong order, internet.

### Scene 6 · Show
- **Beat 1**
  - **ON-SCREEN TEXT:** Access point → switch → router
  - **NARRATION:** First the access point, by Wi-Fi. Then the switch, by cable. Then the router, and out to the internet.
- **VISUAL:** An envelope moves phone → access point → switch → router → internet.

### Scene 7 · Check
- **ON-SCREEN TEXT:** Two computers in one office. Who passes the file? A) The router B) The switch
- **NARRATION:** Two computers in one office are joined by cables. One sends a file to the other. Which box passes it across? A: the router. B: the switch. ... The switch. Both computers are in the same network, so the file never needs to leave it.
- **VISUAL:** Two laptops and a hidden box; the switch is revealed.

### Scene 8 · Recap
- **ON-SCREEN TEXT:** Switch: inside one network · Router: between networks · Access point: gives Wi-Fi
- **NARRATION:** A switch joins devices inside one network. A router joins one network to another. An access point gives Wi-Fi.
- **VISUAL:** Three points.

### Scene 9 · Next
- **ON-SCREEN TEXT:** Next video: Network topology
- **NARRATION:** Next video: the shape of a network, called topology.
- **VISUAL:** Title card.

---

## 7.9 Network topology

**Goal:** Learners can draw a star, a tree and a mesh, and say what stops when one part breaks.
**Outcomes:** IN8 · **Lesson:** [session 4](../lesson-plans/session-04-switches-and-topology.md) · **Length:** about 2 minutes 45 seconds

### Scene 1 · Hook
- **ON-SCREEN TEXT:** The shape of a network is its topology.
- **NARRATION:** This town has one road. A tree falls, and nobody can pass. That town has many roads. A tree falls, and people go another way. The shape matters. Networks have shapes too. The shape is called the topology.
- **VISUAL:** Two towns: a fallen tree blocks one road, but not many roads.

### Scene 2 · Show
- **Beat 1**
  - **ON-SCREEN TEXT:** Bus: one long cable
  - **NARRATION:** The bus. Every computer joins one long cable. It is cheap. But if that cable breaks, the whole network stops. You will rarely see it today.
- **Beat 2**
  - **ON-SCREEN TEXT:** Ring: a circle
  - **NARRATION:** The ring. Each computer joins the next one, in a circle, and messages go round. In a simple ring, one break stops everybody.
- **VISUAL:** Bus and ring networks draw themselves; one cut stops every computer.

### Scene 3 · Show
- **Beat 1**
  - **ON-SCREEN TEXT:** Star: a switch in the middle
  - **NARRATION:** The star. Every computer has its own cable to a switch in the middle. Most offices, schools and homes use this shape.
- **Beat 2**
  - **ON-SCREEN TEXT:** One cable breaks: one computer stops
  - **NARRATION:** If one cable breaks, only that computer stops. The others keep working, and the fault is easy to find.
- **Beat 3**
  - **ON-SCREEN TEXT:** The switch breaks: all stop
  - **NARRATION:** But if the switch breaks, everybody stops. One part that can stop everything is called a single point of failure. So keep a spare switch.
- **VISUAL:** A star: one cable cut stops one computer; a broken switch stops all.

### Scene 4 · Show
- **Beat 1**
  - **ON-SCREEN TEXT:** Tree: stars joined together
  - **NARRATION:** The tree. Join a few stars and you get a tree. One main switch, then a smaller switch in each room. This is how a school network grows.
- **Beat 2**
  - **ON-SCREEN TEXT:** Mesh: many roads
  - **NARRATION:** The mesh. Each router has links to several others. If one link breaks, the message takes another road. The big routers of the internet are joined like this.
- **Beat 3**
  - **ON-SCREEN TEXT:** Star: 6 cables · Full mesh: 15
  - **NARRATION:** So why not use a mesh everywhere? Count the cables. Six computers in a star need six cables. Six computers all joined to each other need fifteen.
- **VISUAL:** A tree of three rooms; a mesh finds another road; cable counters run to 6 and 15.

### Scene 5 · Try it
- **ON-SCREEN TEXT:** ⏸ Draw the school network.
- **NARRATION:** Pause the video. A school has one router. The office has three computers. The classroom has four. Draw the network with a switch in each room. Which shape did you make? Then press play.
- **VISUAL:** One router, an office with 3 computers and a classroom with 4.

### Scene 6 · Show
- **Beat 1**
  - **ON-SCREEN TEXT:** 2 stars joined = a tree
  - **NARRATION:** Each room is a star. Both switches join a main switch, and that joins the router. Together, a tree. If the office switch breaks, the classroom still works.
- **VISUAL:** The answer as a tree; the office switch breaks and the classroom still works.

### Scene 7 · Check
- **ON-SCREEN TEXT:** A star network. One computer's cable is cut. Who stops? A) Only that computer B) Everybody
- **NARRATION:** In a star network, a goat bites through one computer's cable. Who loses the network? A: only that computer. B: everybody. ... Only that computer. Every other computer has its own cable to the switch.
- **VISUAL:** A goat bites one cable of a star.

### Scene 8 · Recap
- **ON-SCREEN TEXT:** Topology = the shape · Star: most rooms · Tree: many rooms · Mesh: another road if one breaks
- **NARRATION:** Topology is the shape of a network. A star fits one room. A tree joins many rooms. A mesh always has another road.
- **VISUAL:** Three points.

### Scene 9 · Next
- **ON-SCREEN TEXT:** Next video: DNS, the phonebook
- **NARRATION:** Next video: how a name becomes a number. D N S, the phonebook.
- **VISUAL:** Title card.

---

## 7.5 DNS: the phonebook

**Goal:** Learners can explain DNS as the phonebook that turns a name into an IP address, and read `nslookup`.
**Outcomes:** IN5 · **Lesson:** [session 5](../lesson-plans/session-05-dns-the-phonebook.md) · **Length:** about 2 minutes 15 seconds

### Scene 1 · Hook (about 11 s)
- **ON-SCREEN TEXT:** You remember names. The phone needs numbers.
- **NARRATION:** To call your cousin, you open Contacts and tap her name. The phone dials the number. We remember names. The phone needs the number.
- **VISUAL:** `PhoneApp`: Contacts opens, "Cousin Wanjiru" is tapped, the dial screen shows the number.

### Scene 2 · Show (about 78 s)
- **Beat 1**
  - **ON-SCREEN TEXT:** Name → DNS → number
  - **NARRATION:** The internet is the same. You type a name, like tumaini dash co-op dot example. Packets need an I P address. D N S, the domain name system, turns the name into the number. It's the phonebook of the internet.
  - **VISUAL:** `RequestFlow`: a phone types `tumaini-coop.example`; a book labelled "DNS" opens.
- **Beat 2**
  - **ON-SCREEN TEXT:** 1. Ask DNS  2. Get the number  3. Connect
  - **NARRATION:** First your phone asks D N S for the number. D N S answers: two oh three, dot, zero, dot, one one three, dot, five. Then the phone sends packets there, and the page opens.
  - **VISUAL:** `RequestFlow`: arrow 1 from phone to DNS with the question; arrow 2 back with `203.0.113.5` in blue; arrow 3 from phone to the server; the page appears.
- **Beat 3**
  - **ON-SCREEN TEXT:** Cache = remembered answers
  - **NARRATION:** The second time, the phone remembers the number and goes straight there. That memory is called the cache.
  - **VISUAL:** The phone skips DNS; a small memory bubble shows `203.0.113.5`.
- **Beat 4**
  - **ON-SCREEN TEXT:** nslookup wikipedia.org
  - **NARRATION:** Ask the phonebook yourself. In the terminal, type N S lookup, space, wikipedia dot org.
  - **VISUAL:** `TerminalDemo`: `nslookup wikipedia.org` types itself.
- **Beat 5**
  - **ON-SCREEN TEXT:** Top = who we asked · Bottom = the answer
  - **NARRATION:** The top, server and address, is who we asked. The bottom, name and address, is the answer. Dots mean I P V four. Colons mean I P V six. Non-authoritative answer is normal.
  - **VISUAL:** `TerminalDemo` shows the Windows example from the lesson: `Server: router.home`, `Address: 192.168.1.1`, `Non-authoritative answer:`, `Name: wikipedia.org`, `Addresses: 2a02:ec80:600:ed1a::1` and `185.15.58.224`. A bracket marks the top "WHO WE ASKED" and the bottom "THE ANSWER".
- **Beat 6**
  - **ON-SCREEN TEXT:** No name in the book? No page.
  - **NARRATION:** No such name? You see non-existent domain, or in the browser, server not found. And if D N S stops answering, nothing opens, even though the roads are fine.
  - **VISUAL:** `TerminalDemo`: `Non-existent domain` in red; then a browser mock with "This site can't be reached". The phonebook falls asleep (zzz).

### Scene 3 · Try it (about 16 s)
- **ON-SCREEN TEXT:** ⏸ Look up a name
- **NARRATION:** Pause the video. Type N S lookup, space, wikipedia dot org. Point to who you asked, and to the answer. Write down the number with dots. No internet? Use the example on your cheat sheet.
- **VISUAL:** `PauseAndTry`: the command, a hand pointing at top and bottom halves, countdown ring.

### Scene 4 · Check (about 17 s)
- **ON-SCREEN TEXT:** What does DNS do? A) Stores the website  B) Turns a name into a number
- **NARRATION:** What does D N S do? Does it store the website, or turn a name into a number? ... It turns a name into a number. The phonebook doesn't hold your cousin. It only holds her number.
- **VISUAL:** `Quiz`: two cards. B turns green ✓.

### Scene 5 · Recap (about 10 s)
- **ON-SCREEN TEXT:** DNS = phonebook · name → number → packets · nslookup
- **NARRATION:** D N S is the phonebook of the internet. Name, then number, then packets. Use N S lookup to ask it yourself.
- **VISUAL:** `Recap` with three points.

### Scene 6 · Next (about 3 s)
- **ON-SCREEN TEXT:** Next: Ports
- **NARRATION:** Next video: one building, many doors. Ports.
- **VISUAL:** `Closing` with a building of numbered doors.

---

## 7.6 Ports

**Goal:** Learners can explain ports as numbered doors on one computer, name 80, 443, 22, 5432 and 9000, and say which side is the client and which is the server.
**Outcomes:** IN6 · **Lesson:** [session 6](../lesson-plans/session-06-clients-servers-and-ports.md) · **Length:** about 2 minutes 20 seconds

### Scene 1 · Hook (about 11 s)
- **ON-SCREEN TEXT:** One building, many doors
- **NARRATION:** The district office is one building with one address. Inside are many numbered doors: births, land, permits. You need the building and the door.
- **VISUAL:** `AnalogyCard`: a district office with numbered doors and people queuing at different doors.

### Scene 2 · Show (about 84 s)
- **Beat 1**
  - **ON-SCREEN TEXT:** Client asks · Server answers
  - **NARRATION:** The client asks, like your phone's browser. The server answers. A server is just a computer running a program that waits for questions. Even a small laptop.
  - **VISUAL:** `RequestFlow`: a customer and a shopkeeper become a phone (client) and a laptop (server); a question goes one way, an answer comes back.
- **Beat 2**
  - **ON-SCREEN TEXT:** IP address = building · port = door
  - **NARRATION:** One computer can run many servers. The I P address finds the building. The port finds the door. We write them with a colon: building, colon, door.
  - **VISUAL:** `DoorBuilding`: the roof shows `192.168.1.100`; door `8000` lights up; the text `192.168.1.100:8000` splits into "building" and "door".
- **Beat 3**
  - **ON-SCREEN TEXT:** 80 web · 443 secure web
  - **NARRATION:** Some doors everyone knows. Eighty: web pages. Four four three: secure web, with the padlock. The browser uses these by itself.
  - **VISUAL:** `DoorBuilding`: doors 80 and 443 open; a padlock on 443.
- **Beat 4**
  - **ON-SCREEN TEXT:** 22 SSH · 5432 database · 9000 storage bucket
  - **NARRATION:** Twenty-two: S S H, typing commands on a far computer. Five four three two: the PostgreSQL database. Nine thousand: the RustFS storage bucket, the S three door for programs. People use its console at nine thousand and one.
  - **VISUAL:** `DoorBuilding`: doors 22, 5432 and 9000 open with small pictures (a keyboard, a table, a bucket). Door 9001 opens next to 9000 with a browser icon; a bracket joins 9000 and 9001 labelled "RustFS".
- **Beat 5**
  - **ON-SCREEN TEXT:** python -m http.server 8000
  - **NARRATION:** Your laptop can be a server. In a folder with only files to share, type python, dash M, H T T P dot server, eight thousand. On Linux, type python three.
  - **VISUAL:** `TerminalDemo`: the prompt ends in `share`; the command types; the line `Serving HTTP on 0.0.0.0 port 8000 (http://0.0.0.0:8000/) ...` appears.
- **Beat 6**
  - **ON-SCREEN TEXT:** Phone = client · laptop = server
  - **NARRATION:** A phone on the same Wi-Fi opens H T T P, colon, slash slash, the laptop's address, colon, eight thousand. The terminal shows who asked, and two hundred, meaning OK. Press control C to close the door.
  - **VISUAL:** `PhoneApp` browser opens `http://192.168.1.23:8000` and shows `prices.txt`; `TerminalDemo` adds `192.168.1.57 - - [...] "GET /prices.txt HTTP/1.1" 200 -`. Ctrl+C keycaps; the door closes.

### Scene 3 · Try it (about 15 s)
- **ON-SCREEN TEXT:** ⏸ Match the doors
- **NARRATION:** Pause the video. Match each door to its job. Eighty. Four four three. Twenty-two. Five four three two. Nine thousand. Web, secure web, S S H, database, storage bucket. Press play to check.
- **VISUAL:** `PauseAndTry`: five door cards on the left, five picture cards on the right, countdown ring. After the pause, lines join them correctly.

### Scene 4 · Check (about 17 s)
- **ON-SCREEN TEXT:** In 192.168.1.100:5432, what is 5432? A) The building  B) The door
- **NARRATION:** In one nine two, dot, one six eight, dot, one, dot, one hundred, colon, five four three two, what is five four three two? ... The door, the port. The building is the address before the colon.
- **VISUAL:** `Quiz`: two cards. B turns green ✓; `5432` glows on a door.

### Scene 5 · Recap (about 11 s)
- **ON-SCREEN TEXT:** Client asks · Server answers · IP = building, port = door
- **NARRATION:** The client asks, the server answers. The I P address is the building, the port is the door. Close the doors you're not using.
- **VISUAL:** `Recap` with three points.

### Scene 6 · Next (about 4 s)
- **ON-SCREEN TEXT:** Next: Speed
- **NARRATION:** Next video: why is it slow? Bandwidth and latency.
- **VISUAL:** `Closing` with a loading bar.

---

## 7.7 Speed: bandwidth vs latency

**Goal:** Learners can explain bandwidth and latency with the road picture, and say what uses the most mobile data.
**Outcomes:** IN7 · **Lesson:** [session 7](../lesson-plans/session-07-protocols-speed-and-data.md) (public Wi-Fi and the padlock are in [session 8](../lesson-plans/session-08-wifi-mobile-data-and-staying-safe.md)) · **Length:** about 2 minutes 30 seconds

### Scene 1 · Hook (about 15 s)
- **ON-SCREEN TEXT:** Lorry or boda boda?
- **NARRATION:** You must send a thousand bags of maize to town. A lorry carries them all, but takes three hours. A boda boda takes twenty minutes, but carries one bag. Which is faster?
- **VISUAL:** `AnalogyCard`: a big lorry and a boda boda at the start line, with "1,000 bags" and "1 bag".

### Scene 2 · Show (about 87 s)
- **Beat 1**
  - **ON-SCREEN TEXT:** Bandwidth = how much at once
  - **NARRATION:** Bandwidth is how much can travel at once. The size of the lorry. The width of the road. Pour water from a wide bottle and a narrow bottle. The wide one empties faster. That's more bandwidth.
  - **VISUAL:** `SpeedRoads`: a wide road with many lanes vs a narrow one. Then two bottles pour; the wide-neck bottle empties first.
- **Beat 2**
  - **ON-SCREEN TEXT:** Latency = how long one trip takes
  - **NARRATION:** Latency is how long one trip takes. How far, how many stops. You measured it with ping: the time number, in milliseconds.
  - **VISUAL:** `SpeedRoads`: a short road and a long road; a stopwatch on each trip. A small `TerminalDemo` shows `time=4ms` glowing.
- **Beat 3**
  - **ON-SCREEN TEXT:** Big download → bandwidth · Video call → low latency
  - **NARRATION:** A big download needs bandwidth. A video call needs low latency: your voice must arrive now. Satellite internet can have high latency, even with lots of bandwidth.
  - **VISUAL:** Left: a film file rides the lorry. Right: a video call between two phones; the voice bubble arrives quickly by boda boda. A satellite path draws a long arc.
- **Beat 4**
  - **ON-SCREEN TEXT:** Slow link = slow loading bar
  - **NARRATION:** On a slow link, a web page loads like this. The pieces trickle in. On a fast link, it fills in a moment. Same page, different road.
  - **VISUAL:** `SpeedRoads`: two loading bars side by side; one fills in two seconds, the other crawls.
- **Beat 5**
  - **ON-SCREEN TEXT:** Speed in bits (Mbps) · bundles in bytes (MB) · 8 bits = 1 byte
  - **NARRATION:** Internet speed is written in bits: megabits per second. Small b. Bundles are sold in bytes: megabytes. Big B. Eight bits make one byte. So a speed of eight megabits per second moves about one megabyte each second.
  - **VISUAL:** Eight small blue blocks pack into one big block. "8 Mbps → about 1 MB each second".
- **Beat 6**
  - **ON-SCREEN TEXT:** Video eats the most data
  - **NARRATION:** What eats your mobile data? Video is the biggest eater: it's many photos every second, plus sound. Then video calls and app updates. Text messages are tiny. Do updates on Wi-Fi you trust, and turn off video auto-download.
  - **VISUAL:** A bar chart of data cards from the lesson: film and long video at the top, then video call, updates, music, photos, news site, voice note, text message at the bottom. Labels only, no numbers.

### Scene 3 · Try it (about 20 s)
- **ON-SCREEN TEXT:** ⏸ Check your data
- **NARRATION:** Pause the video. On your phone, open Settings and search for data usage. Find the three apps that used the most mobile data this month. Are they video apps? Keep it private, you don't have to show anyone. Press play when you're done.
- **VISUAL:** `PauseAndTry`: a `PhoneApp` Settings search box with "data usage", a list of three bars, countdown ring.

### Scene 4 · Check (about 12 s)
- **ON-SCREEN TEXT:** "How much can travel at once" is… A) Bandwidth  B) Latency
- **NARRATION:** How much can travel at once. Is that bandwidth or latency? ... Bandwidth. The size of the lorry. Latency is how long one trip takes.
- **VISUAL:** `Quiz`: a lorry card and a stopwatch card. A turns green ✓.

### Scene 5 · Recap (about 12 s)
- **ON-SCREEN TEXT:** Bandwidth = how much · Latency = how long · Video eats data
- **NARRATION:** Bandwidth is how much can travel at once. Latency is how long one trip takes. Video eats the most data, so save big downloads for trusted Wi-Fi.
- **VISUAL:** `Recap` with three points.

### Scene 6 · Next (about 6 s)
- **ON-SCREEN TEXT:** Next topic: How Websites Work
- **NARRATION:** Next topic: how websites work. You'll build the page that sits on the server.
- **VISUAL:** `Closing` with a simple web page building itself.
