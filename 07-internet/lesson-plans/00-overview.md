# 07 How the Internet Works: Course Overview (Trainer)

**Teach after:** 01 Computer Basics, 02 Programming (including session 6, the terminal), 03 Spreadsheets, 04 Databases, 05 Storage Buckets and 06 Apps. **Teach before:** 08 Websites, 09 Docker, then AI and Drones.

**Sessions:** 8, each 75-90 minutes (about 10.5 hours). This matches the plan (LEARNING-PLAN.md, "7 · How the Internet Works").

**Big idea for learners:** *The internet is like the post and the matatus of the whole world. Your message is cut into small numbered pieces, each piece carries an address, and many "stage workers" (routers) pass the pieces along, one stop at a time, until they arrive and are put back together.*

Learners have already *used* the internet: WhatsApp, mobile money, App Inventor's Companion, and RustFS and PostgreSQL on the class laptop. This topic opens the box and shows *how* it works. This lets them reason about slow connections, data costs and how their app reaches a server. Everything in 08 Websites and 09 Docker builds on it (addresses, ports, DNS, client and server).

## 1. Outcomes (from the plan)

| Code | By the end, learners can... | Taught in | Checked in |
|---|---|---|---|
| IN1 | Explain a network, and the internet as a network of networks | [1](session-01-what-is-a-network.md) | 1 (check), 8 (station 1, final role-play) |
| IN2 | Trace the path phone → Wi-Fi router / mobile mast → provider → cables → data centre | [1](session-01-what-is-a-network.md), revised in [8](session-08-wifi-mobile-data-and-staying-safe.md) | 1 (chain drawing), 8 (station 1, final role-play) |
| IN3 | Read an IP address, and tell a home (`192.168.x.x`) address from a public one | [2](session-02-ip-addresses.md) | 2 (card sort), 8 (station 2) |
| IN4 | Explain packets and routers, and run `ping` and `traceroute`/`tracert` to see them | [3](session-03-packets-and-routers.md) | 3, 8 (station 3) |
| IN5 | Explain DNS as the phonebook, and run `nslookup` | [5](session-05-dns-the-phonebook.md) | 5, 8 (station 4, final role-play) |
| IN6 | Explain ports as doors (80, 443, 22, 5432, 9000) and client vs server | [6](session-06-clients-servers-and-ports.md) | 6, 8 (stations 4 and 5, final role-play) |
| IN7 | Explain bandwidth vs latency, what uses mobile data, and safe use of public Wi-Fi (HTTPS padlock) | [7](session-07-protocols-speed-and-data.md), [8](session-08-wifi-mobile-data-and-staying-safe.md) | 7 (data-card sort), 8 (padlock game, station 6) |
| IN8 | Say what a switch, a router and an access point do, draw a star, tree and mesh network, and say what stops when one part breaks | [4](session-04-switches-and-topology.md) | 4 (drawing and "break it" game) |

In plain words, each learner can:

1. Explain a **network** as "computers connected so they can share", and the **internet** as a network of networks. (IN1)
2. Name and draw the chain from their phone to a website: phone → Wi-Fi router or mobile mast → ISP → fibre and undersea cables → data centre. (IN2)
3. Find their own **IP address** on a laptop (`ipconfig` / `ip addr`) and on an Android phone, and say if it is **private** (like `192.168.1.23`) or **public**. (IN3)
4. Explain **packets** with the torn-letter story, and **routers** as stage workers who pass packets hop by hop. Use `ping` and `tracert` / `traceroute` to see them. (IN4)
5. Use **`nslookup`** to turn a name like `wikipedia.org` into an IP address, and explain **DNS** as the phonebook. (IN5)
6. Explain **client** and **server**, and **ports** as numbered doors in one building: 80, 443, 22, 5432 (PostgreSQL) and 9000 (the RustFS storage bucket, S3 API). (IN6)
7. Explain **bandwidth** (how wide the road is) and **latency** (how long the trip takes), name what uses the most mobile data, take care on public Wi-Fi and check for the **HTTPS padlock** and the right name before typing a password. (IN7)
8. Say what a **switch**, a **router** and an **access point** do, and draw a **star**, a **tree** and a **mesh**, saying what stops when one cable or one box breaks. (IN8)

Extra ideas taught along the way (not tested on their own): LAN, IPv6, `127.0.0.1` (localhost), DNS cache, protocols (TCP, UDP, HTTP, HTTPS), bits and bytes, phone hotspot.

## 2. Sessions

| # | Session | Main idea | Outcomes | Computer needed? |
|---|---|---|---|---|
| 1 | [What Is a Network?](session-01-what-is-a-network.md) | Connected computers; LAN vs internet; the chain of devices | IN1, IN2 | No (string game); 1 laptop helps |
| 2 | [IP Addresses: Every House Has a Number](session-02-ip-addresses.md) | Terminal refresher; IPv4, private vs public, the router lends numbers, IPv6 briefly; `ipconfig` / `ip addr` | IN3 | Yes (and phones) |
| 3 | [Packets and Routers](session-03-packets-and-routers.md) | Torn letter, hop by hop; `ping`, `tracert` / `traceroute` | IN4 | Yes (internet helps) |
| 4 | [Switches and Network Shapes](session-04-switches-and-topology.md) | Switch, router, access point; bus, ring, star, tree, mesh; what a break does | IN8 | No (string game); a real switch helps |
| 5 | [DNS: The Phonebook of the Internet](session-05-dns-the-phonebook.md) | Name → number; `nslookup` | IN5 | Yes (internet needed for real lookups) |
| 6 | [Clients, Servers and Ports](session-06-clients-servers-and-ports.md) | Asker and answerer; doors 80, 443, 22, 5432, 9000; laptop as a server | IN6 | Yes (no internet needed) |
| 7 | [Protocols, Speed and Data Bundles](session-07-protocols-speed-and-data.md) | TCP, UDP, HTTP/HTTPS; bandwidth vs latency; what eats data | IN7 | Phones; 1 laptop |
| 8 | [Wi-Fi, Mobile Data and Staying Safe + Review](session-08-wifi-mobile-data-and-staying-safe.md) | Choosing a connection; public Wi-Fi; padlock; final practical check | IN7, review of IN1-IN6 | Phones and laptops |

If learners are slow, split a session into two. Repeating is better than rushing. Suggested pace: 2 sessions per week, so about 4 weeks.

**Videos:** 7.1 to 7.9. Scripts are in [../videos/video-scripts.md](../videos/video-scripts.md).

| Video | Use in session |
|---|---|
| 7.1 What is a network? | 1 |
| 7.2 Addresses | 2 |
| 7.3 Packets | 3 |
| 7.4 Routers | 3 |
| 7.8 Switches, routers and access points | 4 |
| 7.9 Network topology | 4 |
| 7.5 DNS: the phonebook | 5 |
| 7.6 Ports | 6 |
| 7.7 Speed: bandwidth vs latency | 7 |

Show a video at the start of the session as a hook, or at the end as revision. Learners can watch again at home from a USB stick.

## 3. Prerequisites

- **The terminal (PR11, Programming [session 6](../../02-programming/lesson-plans/session-06-the-terminal.md)):** open it, read the prompt, `pwd`, `ls` / `dir`, `mkdir`, `cd`, `cd ..`, run a program (`python market.py`), stop one with **Ctrl+C**, reuse a command with **↑**. Keep the [Terminal Cheat Sheet](../../02-programming/handouts/terminal-cheat-sheet.md) to hand. Session 2 starts with a 5-minute refresher (script included there). On Windows we use the same terminal as in Programming: **Windows Terminal (PowerShell)**. Every command in this topic also works in the older Command Prompt (`cmd`).
- **Phishing and fake messages (CB10, Computer Basics):** session 8 builds on it.
- **Apps (topic 06):** they have used apps that go online.
- Knows that `192.168.1.10` is **text**, not a number (Computer Basics, text vs numbers).
- Has used PostgreSQL (topic 04) and RustFS (topic 05), so ports 5432 and 9000 mean something.
- An Android phone in each group (not every learner needs one).

## 4. Materials and equipment

Free and offline first. Most of this topic can be taught with string, paper and envelopes.

| Item | How many | Notes |
|---|---|---|
| Laptops | 1 per 3-4 learners | Any Windows, Linux or Mac laptop, with Python and Thonny from topic 02. No installs needed except `traceroute` on some Linux machines (session 3; `tracepath` works instead) |
| Wi-Fi router (any cheap home router) | 1 | It makes a classroom **LAN** even with no internet. The laptops and phones join it. `ping` and session 6 work with no internet at all |
| Internet connection | Optional | A phone hotspot or the router's SIM. Needed for real `nslookup` and `tracert` to websites. Each session says what to do without it |
| Android phones | 1-2 per group | Learners' own phones. Never ask for anyone's PIN or password |
| Ball of string or wool | 2-3 balls | Network game, session 1; topology game, session 4 |
| Small network switch and 2-3 Ethernet cables | 1 | Optional, session 4. An old 5- or 8-socket switch is fine. The sockets marked LAN on the class router work too |
| Envelopes (or folded paper) | ~40 | Packets, session 3 (kept for sessions 5-8) |
| Paper, markers, scissors, tape | Plenty | Address cards, door signs, posters |
| Printed role-play cards | 1 set | [Role-Play Cards](../handouts/role-play-cards.md) |
| Phone stopwatch | 1-2 | Timing "ping" in the role-play |
| 2 plastic bottles (narrow and wide neck), basin, water | 1 set | Bandwidth demo, session 7 |
| Flip chart or chalkboard | 1 | Draw the chain of devices; keep it up for all sessions |
| Projector or TV | Optional | For the videos. Otherwise groups watch on a laptop |

**Setting up the classroom LAN (do this before session 2):**
1. Plug in the router. It does not need a cable to the internet.
2. Write its Wi-Fi name and password on the board.
3. Join every laptop and at least one phone to it.
4. On the trainer laptop, run `ipconfig` (Windows) or `ip addr` (Linux) and write the trainer laptop's address on the board, e.g. `192.168.1.100`. Learners will `ping` it. (Session 3 tips say how to make a Windows laptop answer ping.)
5. If the router has internet (SIM, cable or a phone hotspot feeding it), even better.

## 5. Handouts for learners

| Handout | Use in sessions |
|---|---|
| [Internet Words and Pictures](../handouts/internet-words-and-pictures.md) | All sessions (keep it all through 08 and 09) |
| [Network Commands Cheat Sheet](../handouts/network-commands-cheat-sheet.md) | 2, 3, 5, 6, 8 |
| [Network Shapes](../handouts/network-shapes.md) | 4 |
| [Role-Play Cards](../handouts/role-play-cards.md) | Trainer prints and cuts once; used in 1, 3, 5, 6, 7, 8 |

## 6. How we check (practical, no written exams)

**The plan's check (session 8):**
1. **Deliver a web page (role-play).** Learners act as **phone**, **router**, **DNS** and **server** and deliver a "web page" from `tumaini-coop.example`. Each learner must say what their role does as they do it.
2. **Run `ping` and `nslookup`** on a laptop and **explain each line of the output** in their own words (any language).

A learner passes a task when they can do it **and** say what it means. Pairs can help each other read, but each learner must do the action.

**Full tick list (stations in session 8, or tick it earlier when you see it):**

| # | Practical task | Outcome | Pass when the learner... |
|---|---|---|---|
| 1 | Draw the chain | IN1, IN2 | Draws phone → router or mast → ISP → cable → data centre, and circles the LAN |
| 2 | Find my address | IN3 | Runs `ipconfig` or `ip addr`, points to their IPv4 address and the gateway (router), and says "private" or "public" with a reason |
| 3 | Phone address | IN3 | Finds the phone's IP address in Wi-Fi settings |
| 4 | Ping | IN4 | Pings the trainer laptop and explains each line: who answered, `time=` in ms, the summary (sent, received, lost). Gives two reasons for "Request timed out" |
| 5 | Trace | IN4 | Runs `tracert` / `traceroute` and says "each line is one router, like one stage on a bus trip"; line 1 is our own router |
| 6 | Phonebook | IN5 | Runs `nslookup` on a name and explains each line: "Server / Address" = who we asked; "Name / Address" = the answer |
| 7 | Doors | IN6 | Matches 80, 443, 22, 5432, 9000 to what they are for (4 of 5; picture cards are fine for slow readers) |
| 8 | Be a server | IN6 | Starts `python -m http.server 8000`, opens it from a phone on the same Wi-Fi using the laptop's address, says which is client and which is server, then stops it with Ctrl+C |
| 9 | Speed and data | IN7 | Explains bandwidth vs latency with the road picture, and sorts 5 phone activities from "eats most data" to "eats least" |
| 10 | Safe choice | IN7 | Looks at a web address and says if it is safe to type a password there (padlock and `https://`, and the right name) |
| 11 | Deliver a web page | IN1, IN2, IN5, IN6 | Plays a role in the final role-play and says what that role does |

Tasks 1, 4, 5, 9 and 11 can also be passed through role-play only (acting the packet, the router or the timer) if there is no power.

**Tick-sheet** (print one per group; ✓ = done and explained, ~ = needs another try):

| Learner | 1 Chain | 2 Laptop IP | 3 Phone IP | 4 Ping | 5 Trace | 6 nslookup | 7 Doors | 8 Server | 9 Speed/data | 10 Padlock | 11 Role-play |
|---|---|---|---|---|---|---|---|---|---|---|---|
| | | | | | | | | | | | |
| | | | | | | | | | | | |
| | | | | | | | | | | | |
| | | | | | | | | | | | |

Outcome achieved when: IN1 = 1 + 11 · IN2 = 1 · IN3 = 2 + 3 · IN4 = 4 + 5 · IN5 = 6 · IN6 = 7 + 8 · IN7 = 9 + 10 · IN8 = checked in session 4 (tick it there).

## 7. Common difficulties and what to do

| Difficulty | What to do |
|---|---|
| "The internet is in the sky / in my phone." | Draw the chain on day 1 and point to it every session. The phone only talks to the nearest mast or router; the rest is cables on the ground and under the sea. |
| IP addresses look like a price or a phone number | Repeat: "It is a house number, not an amount. You can't add two addresses." Write them in a different colour from numbers. |
| Forgot how to open the terminal | Use the refresher at the start of session 2 and the Terminal Cheat Sheet from Programming. |
| Typing `ipconfig` on Linux or `ip addr` on Windows | Put a big "WINDOWS / LINUX" table on the wall. The cheat sheet has both. |
| `ping` on Linux never stops | Teach **Ctrl+C** ("stop!") on the very first ping. Or use `ping -c 4`. |
| "Request timed out" makes learners think they broke something | Many computers and websites ignore ping on purpose. Try another address. Nothing is broken. |
| `traceroute: command not found` on Linux | Use `tracepath` (often already installed), or install `traceroute` once when there is internet. |
| Linux `traceroute` ends with many lines of `* * *` | The website does not answer traceroute's packets. Count the lines with numbers, then press **Ctrl+C**. |
| `python` not found on Windows | Use `py` instead, as in Programming session 6. On Linux type `python3`. |
| The phone can't open the laptop's little server | Same Wi-Fi (not mobile data)? `http://` not `https://`? `:8000` typed? Windows firewall allowed for **Private** networks? See session 6. |
| Too many new words in one day | Max 3-5 new words per session. The word list handout has pictures. Use the local-language word next to the English word. |
| Bits vs bytes (Mbps vs MB) | Only say: "Speed is written in small units (bits). Bundles are sold in big units (bytes). 8 bits = 1 byte." Don't do more maths than that. |
| Power or internet fails | Every session has a role-play version. The role-play is not a "second best": it is often what learners remember. |
| Only 1 learner in a group types | Rotate roles each exercise: **Driver** (types), **Navigator** (reads the sheet), **Checker** (checks the screen matches the sheet). |
