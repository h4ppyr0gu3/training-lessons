# Session 2: IP Addresses: Every House Has a Number

**Time:** 90 minutes · **Outcomes:** IN3 · **Computer needed:** Yes (and phones) · **Internet:** Not needed (the classroom router is enough) · **Video:** 7.2 · **Handouts:** [Network Commands Cheat Sheet](../handouts/network-commands-cheat-sheet.md), [Internet Words and Pictures](../handouts/internet-words-and-pictures.md), [Terminal Cheat Sheet](../../02-programming/handouts/terminal-cheat-sheet.md) (from Programming)

## Objectives

By the end, learners can:
- Open the terminal again and remember the basics from Programming session 6 (PR11 refresher).
- Explain an **IP address** as the address of a device, like a house number or a P.O. Box. (IN3)
- Read an IPv4 address: 4 numbers from 0 to 255 with dots, e.g. `192.168.1.23`. (IN3)
- Find their laptop's IP address with `ipconfig` (Windows) or `ip addr` (Linux), and their phone's IP address in Wi-Fi settings. (IN3)
- Find the **default gateway** (the router's address). (IN3)
- Tell **private** (home) addresses (`192.168.x.x`, `10.x.x.x`, `172.16.x.x` to `172.31.x.x`) from **public** ones. (IN3)
- Know that `127.0.0.1` means "this same computer", and that **IPv6** is the newer, longer kind.

## Materials

- Classroom Wi-Fi router switched on; all laptops and some phones joined to it (see overview, "Setting up the classroom LAN").
- Trainer laptop's IP address written on the board.
- Paper "address cards" (A6 size) and markers.
- Printed [Network Commands Cheat Sheet](../handouts/network-commands-cheat-sheet.md).
- The chain poster from session 1.
- Optional: video 7.2 *Addresses*.

## Timed plan

| Time | Activity |
|---|---|
| 0-5 min | Terminal refresher (Step 0) |
| 5-10 min | Warm-up: how does a letter find your house? (or play video 7.2) |
| 10-25 min | Hands-on: find your laptop's address (`ipconfig` / `ip addr`) |
| 25-35 min | Find your phone's address |
| 35-50 min | Role-play: the router hands out house numbers |
| 50-65 min | Private and public: the school P.O. Box |
| 65-75 min | Special addresses: `127.0.0.1`, `169.254.x.x`, a look at IPv6 |
| 75-90 min | Check for understanding, homework |

## Trainer script

**Warm-up:**

> "If I post a letter to you, what must I write on the envelope? ... Your name and your address: P.O. Box, town, maybe the country. Without an address, the post office does not know where to take it.
>
> Every computer and phone on a network also has an address. It is called an **IP address**. *IP* means *Internet Protocol*: the internet's rule for addresses. Every message carries the address it is going **to** and the address it came **from**, just like an envelope."

**What an IPv4 address looks like:**

> "The most common kind looks like this: `192.168.1.23`. Four numbers, with dots between them. Each number is from 0 to 255. This kind is called **IPv4** (version 4).
>
> Careful: this is not a price and not an amount. You can't add two addresses. It is like a house number, which is a **name made of numbers**. Remember from Computer Basics: a phone number is text, not a number. An IP address is the same."

**The router gives out numbers:**

> "Who gives your phone its address? When you join a Wi-Fi network, the **router** gives you one, automatically. It is like the village chief who gives each new family a plot number. If you leave and come back tomorrow, you may get a different number. That is normal."

## Hands-on activity (step by step)

Roles: **Driver** (types), **Navigator** (reads from the cheat sheet), **Checker** (checks the screen matches). Swap at each step.

**Step 0: Terminal refresher (5 min)**

Learners met the terminal in Programming session 6. Hand out the [Terminal Cheat Sheet](../../02-programming/handouts/terminal-cheat-sheet.md) again.

> "Remember the terminal? Tapping an app is like clicking. Dialling a code with `*` and `#` on your phone is like the terminal: you type, press Enter, and the answer comes back below. This week the commands ask the **network** questions instead of the folders."

1. Open it, with no mouse:
   - **Windows:** press the **Windows key**, type `terminal`, press **Enter** (Windows Terminal, with PowerShell, as in Programming). Older Windows: type `powershell`.
   - **Linux (e.g. Ubuntu):** press **Ctrl+Alt+T**.
   - **Mac:** press **Cmd+Space**, type `terminal`, Enter.
2. Read the prompt: "I am ready, and I am in this folder", e.g. `PS C:\Users\Amina>` or `amina@laptop3:~$`.
3. Type `pwd` and press Enter: where am I? Type `ls` (Windows: `ls` or `dir`): what is here?
4. Remind: **Ctrl+C** = stop; **↑** = bring back the last command; capitals matter on Linux.

> "Today's commands work in any folder. You don't need to `cd` anywhere."

(If a laptop only has the old **Command Prompt**, `cmd`, every network command in this topic works there too.)

**Step 1: Find your laptop's IP address**

*Windows:* type and press Enter:
```
ipconfig
```
You will see several blocks of text. Look for the block called **Wireless LAN adapter Wi-Fi** (or **Ethernet adapter** if you use a cable). It looks like this (your numbers will be different):
```
Wireless LAN adapter Wi-Fi:

   Connection-specific DNS Suffix  . :
   Link-local IPv6 Address . . . . . : fe80::1c2a:5b3d:9e4f:7a10%12
   IPv4 Address. . . . . . . . . . . : 192.168.1.23
   Subnet Mask . . . . . . . . . . . : 255.255.255.0
   Default Gateway . . . . . . . . . : 192.168.1.1
```

*Linux:* type:
```
ip addr
```
(`ip a` is a short way to write the same.) Look for the block for your Wi-Fi card. Its name often starts with `wl` (like `wlp2s0` or `wlan0`); a cable card often starts with `en` or `eth`. Find the line that starts with `inet` (not `inet6`):
```
2: wlp2s0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc noqueue state UP group default qlen 1000
    link/ether 3c:a9:f4:12:34:56 brd ff:ff:ff:ff:ff:ff
    inet 192.168.1.23/24 brd 192.168.1.255 scope global dynamic noprefixroute wlp2s0
       valid_lft 2969sec preferred_lft 2969sec
    inet6 fe80::274d:83b3:53db:14a0/64 scope link noprefixroute
       valid_lft forever preferred_lft forever
```
The address is `192.168.1.23`. Ignore the `/24` for now. (It tells which part is the "street" and which part is the "house".)

To see the router's address on Linux:
```
ip route
```
```
default via 192.168.1.1 dev wlp2s0 proto dhcp src 192.168.1.23 metric 600
192.168.1.0/24 dev wlp2s0 proto kernel scope link src 192.168.1.23 metric 600
```
Look only at the first line. `default via 192.168.1.1` = the router. (Some laptops show more lines, e.g. for Docker. Ignore them.)

*Mac:* `ipconfig getifaddr en0` shows the Wi-Fi address on most Macs. Or **System Settings → Wi-Fi → Details**.

**Write it down.** Each group writes on paper:
```
Laptop name: ____________
My IP address (IPv4): ____________
Router (default gateway): ____________
```

Ask the groups to read their addresses aloud. Write them on the board. Ask: **"What is the same in all of them?"** (The first three numbers, e.g. `192.168.1.`, are the same; only the last one changes.) "That is like one **street** with different **house numbers**. We all live on the same street: our classroom LAN."

**Step 2: Find your phone's address (Android)**

Menus differ between phone brands. Try:
- **Settings → Wi-Fi** → tap the name of the network you are connected to (or the gear ⚙ next to it) → look for **IP address**. Sometimes it is under **Advanced** or **View more**.
- Or **Settings → About phone → Status** (or **Status information**) → **IP address**.

Write it on the board with the laptops. It should be on the same "street" (e.g. `192.168.1.57`).

Then: switch the phone **off** Wi-Fi and **on** to mobile data. Look again under **About phone → Status**. The address changes, often to something completely different (it may start with `10.` or `100.`). "Now the phone lives on a different street: the mobile company's street."

**Step 3: Role-play: the router hands out house numbers (15 min)**

1. One learner is the **router** with a pile of blank address cards. On the router's sign write the street: `192.168.1.` and its own number `.1`, so the router is `192.168.1.1`.
2. Learners come in one by one "joining the Wi-Fi". Each says: "Hello router, I'm new, may I have an address?"
3. The router writes the next free number on a card (`192.168.1.10`, `.11`, `.12` ...) and keeps a list: "Card 10 → Mary's phone".
4. Mary "leaves" (sits down) and comes back later. The router may give her a different number. "That's normal: the router lends numbers, it does not sell them."
5. Two learners try to use the **same** number. Pass a paper letter to that address. Who gets it? Confusion! "That is why the router keeps a list: two devices on one street can't share a number."

(Trainer note: the router's helper that lends out numbers is called **DHCP**. You may say the word once; don't test it.)

**Step 4: Private and public: the school P.O. Box (15 min)**

> "Look at all our addresses: `192.168.1.something`. Now, in the next village, a shop also has Wi-Fi. Guess what addresses their laptops have? ... Often also `192.168.1.something`! How can that be?
>
> Think of a boarding school. Inside the school, pupils have dormitory and bed numbers: 'Dorm 3, Bed 12'. Another school also has a 'Dorm 3, Bed 12'. That's fine, because those numbers are only used **inside** each school. They are **private**.
>
> But for letters from outside, the whole school has **one** address: 'P.O. Box 45, Kijiji'. That address is unique in the whole country. It is **public**. The school clerk receives all letters and carries each one to the right dorm and bed.
>
> Our router is the school clerk. Inside, we have private addresses. Outside, on the internet, the whole classroom shares **one public address**, which the ISP gives to the router. The router remembers who asked for what and gives each answer to the right laptop."

Write on the board:

| Private (inside only, used again in every home and office) | Public (unique on the whole internet) |
|---|---|
| `192.168.x.x` | Any other address, given by an ISP |
| `10.x.x.x` | e.g. the address of a website's server |
| `172.16.x.x` to `172.31.x.x` | |

> "If your address starts with `192.168`, `10.` or `172.16` to `172.31`, it is private."

(Trainer note: the router's job of sharing one public address is called **NAT**. Mobile companies often put many phones behind a shared address too, which is why phones on mobile data may show `10.x` or `100.64` to `100.127` addresses. You do not need to teach these names.)

**Step 5: Special addresses (10 min)**

- `127.0.0.1`, also called **localhost**, means "**this same computer**", like writing "to myself" on an envelope. In topic 05, the RustFS console was at `http://localhost:9001`, and programs reached the storage bucket at `localhost:9000`: the laptop was talking to itself. In 08 Websites we will use it a lot.
- `169.254.x.x` on a laptop means: "I asked the router for a number but nobody answered." Check that the Wi-Fi is really connected.

**A look at IPv6:**

> "IPv4 has about 4 billion addresses. That sounded like a lot long ago, but now there are more phones and computers than that. So a newer kind was made: **IPv6**. It is much longer and uses letters a-f as well as numbers, with colons `:` instead of dots, for example `2001:db8::1`. You saw `fe80::...` in `ipconfig` or `inet6` in `ip addr`; that is IPv6. Many phones already use it. The idea is the same: it is an address. We will use IPv4 in class because it is shorter to read."

## Paper fallback (no laptops or no power)

- Do Steps 3 and 4 fully as role-play.
- Print the `ipconfig` and `ip addr` samples above (they are also in the cheat sheet). Learners circle the IPv4 address and the gateway with a pen.
- Give 10 address cards and ask groups to sort them into PRIVATE and PUBLIC piles: `192.168.0.5`, `10.0.0.8`, `172.20.1.4`, `8.8.8.8`, `203.0.113.1`, `192.168.100.1`, `1.1.1.1`, `172.15.0.1`, `10.10.10.10`, `127.0.0.1`.
  Answers: private: `192.168.0.5`, `10.0.0.8`, `172.20.1.4`, `192.168.100.1`, `10.10.10.10`. Public: `8.8.8.8`, `203.0.113.1`, `1.1.1.1`, `172.15.0.1` (15 is below 16, so it is **not** in the private range). Special: `127.0.0.1` (this computer).

## Check for understanding (with answers)

1. **What is an IP address?** → The address of a device on a network, so messages know where to go, like a house number or P.O. Box.
2. **Which of these is a correct IPv4 address: `192.168.1.300`, `192.168.1.30`, `192.168.1`?** → `192.168.1.30`. (300 is too big, the most is 255; the last one only has 3 numbers.)
3. **Who gives your phone its address on Wi-Fi?** → The Wi-Fi router.
4. **Your laptop shows `192.168.0.14`. Private or public? Why?** → Private, because it starts with `192.168`.
5. **Can a shop in another village also have a laptop with `192.168.0.14`?** → Yes. Private addresses are used again in every LAN, like bed numbers in different schools.
6. **What is the "default gateway"?** → The router's address: the door out of our LAN.
7. **What does `127.0.0.1` mean?** → This same computer (localhost).
8. **What is IPv6?** → The newer, longer kind of address, made because IPv4 addresses ran out.

## Practice / homework

- At home or at a shop with Wi-Fi you are allowed to use, find your phone's IP address. Is it the same "street" as in class? (Often `192.168.0.x` or `192.168.1.x`, but it may be different.)
- Switch between Wi-Fi and mobile data and write down both addresses.
- Teach one person at home: "Inside the house, private number. Outside, one public number for everyone. The router is the clerk."

## Trainer tips

- Many learners will copy every line of `ipconfig`. Before they start, say: "We only want **two** lines: IPv4 Address and Default Gateway." Let the Checker point at them with a finger.
- On Linux, some laptops show many blocks (`lo`, `docker0`, etc.). `lo` with `127.0.0.1` is "this computer". Tell them to look for the one with `wl` or `en` that has `state UP`.
- Do not teach subnet masks or `/24` in detail. If asked: "It tells the computer which part of the address is the street."
- Never ask learners to read out their **public** address at home, and never post addresses on social media. Inside the classroom LAN, private addresses are fine to share.
- If you have no router: a phone hotspot works the same way. The phone becomes the router and lends addresses (often `192.168.43.x` or similar; it depends on the phone).
