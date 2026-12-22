# Session 3: Packets and Routers

**Time:** 90 minutes · **Outcomes:** IN4 · **Computer needed:** Yes · **Internet:** Helpful for `tracert`; `ping` works on the classroom LAN without internet · **Videos:** 7.3, 7.4 · **Handouts:** [Network Commands Cheat Sheet](../handouts/network-commands-cheat-sheet.md), [Role-Play Cards](../handouts/role-play-cards.md) (part B: router cards)

## Objectives

By the end, learners can:
- Explain **packets**: a message is cut into small numbered pieces, each with a "to" and "from" address. (IN4)
- Explain that pieces may travel by different roads and arrive in a different order, and the receiver puts them back in order. (IN4)
- Explain a **router** as a stage worker who only knows the next stop ("hop by hop"). (IN4)
- Use `ping` to check if a computer answers, and explain each line of its answer, including the time in **ms** (milliseconds). (IN4)
- Use `tracert` (Windows) or `traceroute` (Linux/Mac) to list the routers on the way to a website. (IN4)

## Materials

- About 40 envelopes or folded A5 papers, pens.
- 6-8 router signs from [Role-Play Cards](../handouts/role-play-cards.md) part B (each has a name like `ROUTER: Kijiji`, `ROUTER: Town`, and a small "next stop" table).
- A short letter on A4 paper, 8 words, big letters, e.g.: `PLEASE SEND TEN BAGS OF MAIZE ON FRIDAY` (8 words).
- Phone stopwatch.
- Laptops on the classroom Wi-Fi. Trainer laptop's IP address on the board.
- Optional: internet (phone hotspot into the router).
- Optional: videos 7.3 *Packets* (before the Torn Letter) and 7.4 *Routers* (before `tracert`).

## Timed plan

| Time | Activity |
|---|---|
| 0-5 min | Warm-up: sending a big parcel by matatu |
| 5-30 min | Role-play: the Torn Letter (packets and routers) |
| 30-45 min | Hands-on: `ping` a classmate's laptop |
| 45-55 min | Role-play: ping with a stopwatch |
| 55-75 min | Hands-on: `tracert` / `traceroute` |
| 75-90 min | Check for understanding, homework |

## Trainer script

**Warm-up:**

> "Suppose you must send a whole bed from town to your village, but the matatus only take small things on the roof. What do you do? ... You take the bed apart: legs, boards, frame. You write on each piece 'piece 3 of 8, to Mama Grace, Kijiji'. Different pieces may go on different matatus. At the village, Mama Grace collects all 8 and builds the bed again.
>
> The internet does the same with every message, photo and video. It cuts them into small pieces called **packets**. Each packet carries:
> - the address it goes **to**,
> - the address it comes **from**,
> - its **number**, so the pieces can be put back in order.
>
> Why cut it up? Because small pieces share the roads better. If one piece gets lost, you only send that piece again, not the whole bed."

**Routers:**

> "Now: who carries the packets? At each bus stage there is a stage worker. He does not know the whole map of the country. He only knows: 'for Kijiji, put it on the matatu going north'. The next stage worker knows the next step. Step by step, stage by stage, the parcel arrives.
>
> On the internet, these stage workers are **routers**. Your home Wi-Fi router is the first one. Your ISP has many more, and so does every big network. Each one reads the 'to' address on the packet and sends it **one hop** closer. That's called **hop by hop**. A packet to a website far away may pass 10 or 20 routers in less than a second."

## Hands-on activity, part 1: The Torn Letter (role-play, 25 min)

**Set-up**
1. Make a "map" in the room: 6-8 learners stand as routers, spread out, each with a sign and a "next stop" table. Example layout:

```
  SENDER (Mama Grace's phone, 192.168.1.10)
     |
  ROUTER: Home ──── ROUTER: Kijiji Mast ──── ROUTER: ISP Town ──┬── ROUTER: City A ──┐
                                                                 │                    ├── ROUTER: Data Centre ── RECEIVER (Co-op server, 203.0.113.5)
                                                                 └── ROUTER: City B ──┘
```
2. Each router's card says only where to send next, e.g. ISP Town's card: `To 203.0.113.x → give to City A or City B (whoever is free)`.
3. The **sender** writes the letter `PLEASE SEND TEN BAGS OF MAIZE ON FRIDAY` and tears it into 8 pieces, one word each.

**Run it**
1. The sender puts each word in an envelope and writes on the outside:
   ```
   TO: 203.0.113.5     FROM: 192.168.1.10     PIECE: 3 of 8
   ```
2. Sender gives envelopes one by one to ROUTER: Home. Each router reads only the TO address and passes it to the next router on its card. ISP Town sends some via City A and some via City B.
3. Secretly ask City B to walk slowly. Pieces will arrive out of order.
4. The **receiver** collects envelopes, lays them out by piece number, and reads the message aloud.
5. Trainer secretly takes **one envelope** (e.g. piece 6) out of the game: "lost on the road".
6. The receiver sees "I have 1, 2, 3, 4, 5, 7, 8. Piece 6 is missing!" and sends back a small envelope: `TO: 192.168.1.10  PLEASE RESEND PIECE 6`. The sender sends it again.

**Talk about it (ask the group)**
- "Did all pieces go the same road?" (No, some went via City A, some via City B.)
- "Did they arrive in order?" (No. The numbers let the receiver fix the order.)
- "Did any router know the whole road?" (No. Each knew only its next stop.)
- "What happened to the lost piece?" (The receiver asked for it again. In session 6 we will learn the name for this rule: **TCP**.)

## Hands-on activity, part 2: `ping` (15 min)

> "`ping` is like shouting to the next homestead: 'Are you there?' and waiting for 'Yes!'. The computer sends a tiny packet and times how long the answer takes."

Roles: Driver, Navigator, Checker. Swap after each command.

**Step 1: ping your own computer**

*Windows:*
```
ping 127.0.0.1
```
*Linux / Mac:*
```
ping -c 4 127.0.0.1
```
(`-c 4` means "count 4": send 4 and stop. Without it, Linux keeps going until you press **Ctrl+C**. Teach Ctrl+C now: "Ctrl+C means STOP.")

**Step 2: ping the trainer laptop** (use the address on the board)

*Windows:*
```
ping 192.168.1.100
```
Example answer:
```
Pinging 192.168.1.100 with 32 bytes of data:
Reply from 192.168.1.100: bytes=32 time=4ms TTL=64
Reply from 192.168.1.100: bytes=32 time=3ms TTL=64
Reply from 192.168.1.100: bytes=32 time=5ms TTL=64
Reply from 192.168.1.100: bytes=32 time=3ms TTL=64

Ping statistics for 192.168.1.100:
    Packets: Sent = 4, Received = 4, Lost = 0 (0% loss),
```
*Linux / Mac:*
```
ping -c 4 192.168.1.100
```
```
PING 192.168.1.100 (192.168.1.100) 56(84) bytes of data.
64 bytes from 192.168.1.100: icmp_seq=1 ttl=64 time=3.81 ms
64 bytes from 192.168.1.100: icmp_seq=2 ttl=64 time=2.95 ms
64 bytes from 192.168.1.100: icmp_seq=3 ttl=64 time=4.12 ms
64 bytes from 192.168.1.100: icmp_seq=4 ttl=64 time=3.07 ms

--- 192.168.1.100 ping statistics ---
4 packets transmitted, 4 received, 0% packet loss, time 3004ms
rtt min/avg/max/mdev = 2.950/3.487/4.120/0.492 ms
```

**Read each line together** (the Checker points, the group says it aloud):

| Line | What it means |
|---|---|
| `Pinging ...` / `PING ...` | "I am shouting to this address now." |
| `Reply from ...` / `64 bytes from ...` | "They answered!" One line for each answer. |
| `time=4ms` / `time=3.81 ms` | How long the trip there and back took. |
| `TTL=64` / `ttl=64` | A counter the packet carries. Ignore it today. |
| `icmp_seq=1` (Linux) | The number of the shout: 1st, 2nd, 3rd... |
| `Sent = 4, Received = 4, Lost = 0` / `4 packets transmitted, 4 received, 0% packet loss` | The summary: how many shouts, how many answers, how many lost. |
| `rtt min/avg/max` (Linux) or `Minimum, Maximum, Average` (Windows) | The fastest, the slowest and the middle time. |

Point at the screen: "**time=4ms**. *ms* means milliseconds: one thousandth of a second. Very fast, because we are on the same LAN, the same street."

**Step 3: ping the router** (the default gateway from session 2, e.g. `192.168.1.1`).

**Step 4 (only with internet): ping something far away**
```
ping wikipedia.org
```
(Linux/Mac: `ping -c 4 wikipedia.org`.)
Compare the time. Far away = bigger number. "The packet had to travel through many routers and maybe an undersea cable, and come back."

**When it doesn't answer:** you may see `Request timed out.` (Windows) or nothing and then `100% packet loss` (Linux). Tell learners:
> "That doesn't always mean the computer is off. Many computers and websites are set **not to answer** ping, like a house that doesn't answer when you shout. Windows laptops often block ping from other computers by default (their firewall). It can also mean the Wi-Fi is off or the address is wrong. Check the address, then try another one."

If a learner's laptop doesn't answer other people's pings, that's fine. Use the trainer laptop (set it up beforehand to answer) or the router.

## Role-play: ping with a stopwatch (10 min)

1. Learner A stands at the front with a stopwatch. Learner B stands at the back of the room ("far away"). Learner C stands next to A ("same LAN").
2. A says "ping!" to C, starts the stopwatch, C says "pong!" immediately. Stop. Note the time.
3. A says "ping!" and a "packet" learner walks to B, B says "pong!", the packet walks back. Stop. Note the time.
4. "Which was faster? Why?" (Closer = less travel = less time.) "That time is called **latency**. We'll use that word again in session 6."

## Hands-on activity, part 3: `tracert` / `traceroute` (20 min)

> "Now let's see the stage workers. `tracert` asks each router on the road to say 'I am here', one by one."

*Windows:*
```
tracert -d wikipedia.org
```
(`-d` means "don't look up names for each router". It is faster.)

*Mac:* `traceroute wikipedia.org`

*Linux:*
```
traceroute wikipedia.org
```
On Linux, line 1 shows the router as `_gateway (192.168.1.1)`. If the last lines are all `* * *` and it keeps going to line 30, press **Ctrl+C**: the website does not answer traceroute's packets, but the lines with numbers already show the road.

If it says `command not found`, try:
```
tracepath wikipedia.org
```
`tracepath` is often already installed. (To install `traceroute` once when there is internet: `sudo apt install traceroute` on Ubuntu/Debian.)

Example (Windows, numbers will differ):
```
Tracing route to wikipedia.org [x.x.x.x]
over a maximum of 30 hops:

  1     2 ms     1 ms     2 ms  192.168.1.1
  2    25 ms    31 ms    22 ms  10.20.0.1
  3     *        *        *     Request timed out.
  4    40 ms    38 ms    41 ms  x.x.x.x
  ...
 12    95 ms    97 ms    94 ms  x.x.x.x

Trace complete.
```

Read it together:
- **Each line = one router = one stage on the trip.** Line 1 is always our own router (the gateway from session 2).
- The three times are three tries at that stage.
- `* * *` or `Request timed out` = that router did not want to answer. The packet still went through; that stage worker is just quiet.
- Times usually grow as you go further along the road.
- Count the lines: "How many stages did our packet pass?"

Each group writes: `Website: ______  Number of hops: ____  Time at the last hop: ____ ms`.

Try a second site and compare hop counts.

Example (Linux, numbers will differ):
```
traceroute to wikipedia.org (185.15.58.224), 30 hops max, 60 byte packets
 1  _gateway (192.168.1.1)  5.818 ms  5.900 ms  6.003 ms
 2  100.64.0.1 (100.64.0.1)  42.543 ms  42.764 ms  42.997 ms
 3  * * *
 4  206.224.73.56 (206.224.73.56)  40.495 ms  40.471 ms  40.588 ms
 ...
```

## Paper fallback (no internet or no power)

**No internet?** `tracert 192.168.1.1` shows just 1 hop. Show a printed example from the cheat sheet and let groups read it; then run the Torn Letter again and have each router write its name on a slip that rides along with the envelope. At the end, the receiver reads the slips: "Home, Kijiji Mast, ISP Town, City B, Data Centre: 5 hops". That **is** a traceroute.

**No power or no laptops?** The Torn Letter and "ping with a stopwatch" need no computer. Print the `ping` and `tracert` examples above; groups circle "who answered", "the time" and "the summary" on the ping, and count the lines (hops) on the trace.

## Check for understanding (with answers)

1. **What is a packet?** → A small piece of a message, with a "to" address, a "from" address and a number.
2. **Why cut messages into packets?** → Small pieces share the roads better, can take different roads, and if one is lost, only that one is sent again.
3. **Packets arrive as 1, 3, 2, 5, 4. What does the receiver do?** → Puts them in order using the numbers.
4. **Does a router know the whole road to the website?** → No. It only knows the next hop, like a stage worker.
5. **You ping a computer and get `time=180ms`. You ping another and get `time=3ms`. Which is probably nearer?** → The one with 3 ms.
6. **Ping says "Request timed out". Give two possible reasons.** → The computer is set not to answer ping; the computer is off or disconnected; the address is wrong; your Wi-Fi is off.
7. **Point at the ping answer `Reply from 192.168.1.100: bytes=32 time=4ms TTL=64`. Say what it means.** → The computer at `192.168.1.100` answered, and the trip there and back took 4 milliseconds.
8. **In tracert, what is line 1 usually?** → Your own router (the default gateway).
9. **What does `* * *` mean in a traceroute?** → That router did not answer; the packets still pass through it.

## Practice / homework

- Write a short message to a friend on paper, tear it into numbered pieces, mix them up, give them to the friend and see if they can rebuild it. Then take one piece away and see if they notice.
- Draw the route of a WhatsApp message from your village to a relative in the city, as a chain of "stage workers".
- (If you have a laptop with internet) run `tracert -d` to two websites and compare the number of hops.

## Trainer tips

- Prepare the trainer laptop beforehand so it answers ping. On Windows: in *Windows Defender Firewall → Advanced settings → Inbound Rules*, enable "File and Printer Sharing (Echo Request - ICMPv4-In)" for the **Private** profile only. Or simply use a Linux laptop or the router as the ping target. Remember to turn the rule off again after the course if the laptop is used elsewhere.
- Make the Torn Letter fun: let the "City B" router dance slowly. Laughter helps memory.
- Keep the envelopes. Sessions 4, 5 and 6 use them again.
- Don't explain TTL in detail. If asked: "Each packet carries a counter. Each router takes 1 off. At 0 the packet is thrown away, so lost packets don't go round forever. tracert uses this trick to make each router answer in turn."
- On slow mobile internet, `tracert` can take a minute or more. Start it, then talk while it runs.
