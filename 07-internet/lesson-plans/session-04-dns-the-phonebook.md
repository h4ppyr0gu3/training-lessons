# Session 4: DNS: The Phonebook of the Internet

**Time:** 75 minutes · **Outcomes:** IN5 · **Computer needed:** Yes · **Internet:** Needed for real lookups (role-play works without) · **Video:** 7.5 · **Handouts:** [Network Commands Cheat Sheet](../handouts/network-commands-cheat-sheet.md), [Role-Play Cards](../handouts/role-play-cards.md) (part C: DNS phonebook)

## Objectives

By the end, learners can:
- Explain **DNS** as the phonebook of the internet: it turns a **name** (like `wikipedia.org`) into an **IP address**. (IN5)
- Explain why we use names (easy to remember) and why computers need numbers (to send packets). (IN5)
- Use `nslookup` to find the IP address of a name, and explain each line of its answer. (IN5)
- Explain that answers are remembered for a while (**cache**), like remembering a number you called yesterday.
- Say what happens when DNS fails: "the internet is broken" even though the roads are fine. (IN5)

## Materials

- Laptops; internet if possible (phone hotspot into the classroom router).
- Role-play cards part C: a "DNS phonebook" sheet with 8 names and addresses, and blank name cards.
- Envelopes from session 3.
- A real paper phonebook or a phone's Contacts app, to show.
- Optional: video 7.5 *DNS: the phonebook*.

## Timed plan

| Time | Activity |
|---|---|
| 0-8 min | Warm-up: phone contacts (or play video 7.5) |
| 8-25 min | Role-play: asking the DNS server |
| 25-50 min | Hands-on: `nslookup` |
| 50-60 min | What if DNS breaks? Cache. |
| 60-75 min | Check for understanding, homework |

## Trainer script

**Warm-up:**

> "When you want to call your cousin, do you type her number from memory? ... Most of us open **Contacts**, tap 'Cousin Wanjiru', and the phone dials `07xx xxx xxx` for us. We remember **names**; the phone needs the **number**.
>
> The internet is the same. You type `wikipedia.org`. But packets need an **IP address**, like the one we found in session 2. Who turns the name into the number? A special server called **DNS**, the *Domain Name System*. It is the **phonebook of the internet**.
>
> So before your phone opens any website, it first quietly asks the DNS server: 'What is the number for wikipedia.org?' The DNS server answers with an IP address. Only then does your phone send packets to that address."

**Where is the DNS server?**

> "Your router or your ISP tells your phone which DNS server to ask, automatically, when you join the network. There are also well-known public ones, such as `8.8.8.8` (run by Google) and `1.1.1.1` (run by Cloudflare). They are like the main post office's directory desk."

## Hands-on activity, part 1: Role-play: Ask the DNS (17 min)

1. One learner is the **DNS server**, sitting with the phonebook sheet:

   | Name | IP address |
   |---|---|
   | `tumaini-coop.example` | `203.0.113.5` |
   | `market-prices.example` | `203.0.113.9` |
   | `school.example` | `198.51.100.20` |
   | `bank.example` | `198.51.100.7` |
   | `weather.example` | `192.0.2.33` |
   | ... | ... |

2. Three or four learners are **servers**. Each holds a sign with an IP address and a message, e.g. `203.0.113.5: "Welcome to Tumaini Co-op! Maize today: see price list."`
3. One learner is the **phone (browser)**. The trainer says: "Open `tumaini-coop.example`."
4. The phone walks to the DNS server: "What is the address of `tumaini-coop.example`?" DNS looks it up: "`203.0.113.5`."
5. The phone writes an envelope `TO: 203.0.113.5  FROM: 192.168.1.10  PIECE 1 of 1: "Send me your home page"`, gives it to a router (or walks there), the server reads it and sends back its message.
6. Second time, same name: the phone says "I remember! `203.0.113.5`" and goes straight there. "That memory is called the **cache**: it saves time."
7. Now ask for a name **not** in the book: `mangos-are-free.example`. The DNS server says: "No such name." The phone can't go anywhere. "That's the error you see in a browser: *Server not found* or *This site can't be reached*."
8. Finally, the DNS learner "falls asleep" (puts head down). The phone asks for any name: no answer. "The roads are fine, the servers are fine, but nobody can find anything. People say 'the internet is down'. Often it is just DNS."

## Hands-on activity, part 2: `nslookup` (25 min)

`nslookup` works the same way on Windows, Linux and Mac.

Roles: Driver, Navigator, Checker. Swap after each name.

**Step 1: look up a name**
```
nslookup wikipedia.org
```
Example answer on Windows (your numbers will be different):
```
Server:  router.home
Address:  192.168.1.1

Non-authoritative answer:
Name:    wikipedia.org
Addresses:  2a02:ec80:600:ed1a::1
          185.15.58.224
```
(The first line may say `Server:  UnKnown`. That only means the router has no name. It's fine.)
Read it together:
- **Server / Address** at the top: *who we asked*. Often our own router (it passes the question on to the ISP).
- **Name / Address(es)** at the bottom: *the answer*. The IPv4 one has dots; the IPv6 one has colons.
- *Non-authoritative answer* means "I got this from someone else's book, not from the owner's book." That is normal.

On Linux the layout is a little different:
```
Server:		127.0.0.53
Address:	127.0.0.53#53

Non-authoritative answer:
Name:	wikipedia.org
Address: 185.15.58.224
Name:	wikipedia.org
Address: 2a02:ec80:600:ed1a::1
```
(`127.0.0.53` is a small helper on the laptop itself that asks the real DNS server for you. Yes, that's "this computer" again, from session 2. `#53` means "door 53", the DNS door; you'll meet doors, called ports, in session 5. Linux gives the name twice: once for the IPv4 answer, once for the IPv6 answer.)

**Explain each line** (Checker points, the group says it aloud):

| Line | What it means |
|---|---|
| `Server:` | The name of the phonebook we asked (often our router, or the laptop's helper) |
| `Address:` (top) | The phonebook's own address |
| `Non-authoritative answer:` | "I got this from someone else's book, not the owner's book." Normal |
| `Name:` | The name we asked about |
| `Address:` / `Addresses:` (bottom) | **The answer**: the number for that name. Dots = IPv4, colons = IPv6 |

**Step 2: look up three more and fill in the table**

| Name | IP address (IPv4) |
|---|---|
| `wikipedia.org` | |
| `google.com` | |
| a website from your country (e.g. a news site or your mobile company) | |

**Step 3: ask a different DNS server**
```
nslookup wikipedia.org 1.1.1.1
```
"Now we asked Cloudflare's phonebook instead of our router." The top now shows `1.1.1.1`. The answer may be the same or a different address. Big websites have many servers in many places; DNS often gives you one near you.

**Step 4: a name that doesn't exist**
```
nslookup this-name-does-not-exist-tumaini.org
```
Answer includes something like `*** router.home can't find this-name-does-not-exist-tumaini.org: Non-existent domain` (Windows) or `** server can't find this-name-does-not-exist-tumaini.org: NXDOMAIN` (Linux). "The phonebook has no such entry."

**Step 5: use the number directly**
`ping` the IPv4 address you found for `wikipedia.org`, then `ping wikipedia.org`. "Look: ping also first asks DNS. The first line shows the number it got." (Windows: `Pinging wikipedia.org [185.15.58.224] with 32 bytes of data:`. Linux: `PING wikipedia.org (185.15.58.224) 56(84) bytes of data.`)

## Paper fallback (no internet or no power)

**No internet?** `nslookup` will fail ("timed out" or "no servers could be reached"). Do the role-play twice, then give out printed `nslookup` answers from the cheat sheet and have learners circle "who we asked" and "the answer".

**No power?** Do the role-play with three different "phones". Then play "phonebook race": the DNS learner holds the phonebook sheet; two learners race, one with the phonebook (ask DNS) and one who must remember the number by heart. The one with the phonebook wins after the third name: "Names are for people, numbers are for computers, DNS joins them".

## What if DNS breaks? (10 min, talk)

> "Sometimes WhatsApp works but websites don't open, or one website opens and another doesn't. One possible reason: the DNS server is slow or broken. A computer person might change the DNS server in the settings to a public one like `1.1.1.1` or `8.8.8.8`. You don't need to do that today. Just remember: **name → DNS → number → packets**."

Connect forward:
> "In the Docker topic, you will see that Docker has its own small phonebook: the database container can be called just `db`, and the web app finds it by name. Same idea."

## Check for understanding (with answers)

1. **What does DNS do?** → Turns a name like `wikipedia.org` into an IP address.
2. **Why don't we just type IP addresses?** → Names are easier to remember. Also a website can move to new numbers and keep its name.
3. **What does your phone do first when you type a website name?** → Asks the DNS server for the IP address.
4. **Which command finds the IP address of a name?** → `nslookup name`, e.g. `nslookup google.com`.
5. **In `nslookup` output, which part is the answer: the top or the bottom?** → The bottom (Name / Address). The top is the server we asked.
6. **What does "Non-authoritative answer" mean? Is it a problem?** → The answer came from another phonebook, not the owner's. Not a problem: it is normal.
7. **What is the DNS cache?** → Remembered answers, so the phone doesn't have to ask again every time.
8. **The browser says "server not found" but WhatsApp works. What might be wrong?** → DNS, or the name is spelled wrong.

## Practice / homework

- Make a "phonebook" for 5 places in your village: name → a made-up address. Ask a family member to "look up" places using it.
- With internet: `nslookup` 3 websites you use. Do any have more than one address?
- Spell a website name wrong on purpose in your phone's browser. What message do you get? (It's the phonebook saying "no such name".)

## Trainer tips

- Use `.example` names and `203.0.113.x` / `198.51.100.x` / `192.0.2.x` addresses in role-play. They are reserved for examples and never belong to real sites.
- Some learners will think DNS "stores the website". Correct gently: "The phonebook doesn't hold your cousin. It only holds her number."
- Don't go into DNS record types (A, AAAA, MX). If asked about the IPv6 line: "That's the newer kind of address, from session 2."
- Don't teach changing DNS settings on learners' phones. Show it on the trainer device only if asked.
