# Session 7: Wi-Fi, Mobile Data and Staying Safe + Review

**Time:** 90 minutes · **Outcomes:** IN7, plus the final check for IN1-IN7 · **Computer needed:** Phones and laptops · **Internet:** Helpful · **Handouts:** all three: [Internet Words and Pictures](../handouts/internet-words-and-pictures.md), [Network Commands Cheat Sheet](../handouts/network-commands-cheat-sheet.md), [Role-Play Cards](../handouts/role-play-cards.md)

## Objectives

By the end, learners can:
- Explain the difference between **Wi-Fi** (a router nearby, a LAN) and **mobile data** (the mast, paid by bundle), and choose the right one. (IN7)
- Use a phone as a **hotspot** and explain that it shares the phone's bundle. (IN7)
- Name three risks of **public Wi-Fi** and what to do about them. (IN7)
- Check a web address for the **HTTPS padlock** and the **right name** before typing a password. (IN7)
- Show, in a practical review, all the skills from sessions 1-6: the role-play "deliver a web page", and `ping` and `nslookup` explained line by line. (IN1-IN7)

## Materials

- Phones; laptops on the classroom Wi-Fi.
- Sealed envelope and open postcard from session 6.
- Printed "address cards" with 8 web addresses for the padlock game (below).
- Assessment tick-sheet (overview, section 6), one per group.
- Envelopes, door signs, router signs and the DNS phonebook sheet for the review stations and the final role-play.
- Signs for the final role-play: `PHONE`, `WI-FI ROUTER`, `ISP ROUTER`, `DNS`, `SERVER 203.0.113.5 : 443`.

## Timed plan

| Time | Activity |
|---|---|
| 0-8 min | Warm-up: the water tank at home vs the water vendor |
| 8-20 min | Hands-on: Wi-Fi vs mobile data on the phone; hotspot |
| 20-32 min | Public Wi-Fi: role-play the bus park |
| 32-42 min | The padlock game |
| 42-78 min | Review stations (practical assessment, 6 stations × 6 min) |
| 78-90 min | Final check: deliver a web page (role-play), then close at the chain poster |

## Trainer script

**Warm-up:**

> "Two ways to get water. You can use the tank at your own homestead: it's there, you know who built it, and you don't pay per bucket. Or you buy from the vendor on the road: available anywhere, but you pay for each jerrican.
>
> **Wi-Fi** is like the tank: a router nearby, usually with a cable or SIM behind it, someone has paid for the line, and you use it in that place only.
> **Mobile data** is like the vendor: available wherever there's signal from a mast, and you pay per MB or GB with a bundle.
>
> Both reach the same internet in the end. The difference is the first step: through the air to a router, or through the air to a mast."

| | Wi-Fi | Mobile data |
|---|---|---|
| First step | Phone → router (a few metres) | Phone → mast (can be kilometres) |
| Who pays | Whoever owns the router's line | You, with your bundle or airtime |
| Where | Only near the router | Wherever there is signal |
| Good for | Updates, big downloads, videos | On the road, in the field, when no trusted Wi-Fi |
| Watch out | Public Wi-Fi: strangers on the same LAN | Bundle runs out; costs |

## Hands-on activity, part 1: Wi-Fi vs mobile data (12 min)

1. On the phone, pull down from the top of the screen (quick settings). Find the **Wi-Fi** button and the **Mobile data** button.
2. Turn Wi-Fi **on** (classroom network). Look at the top bar: the Wi-Fi fan symbol. Open **Settings → Wi-Fi → (network) → details** and find the IP address: `192.168.x.x` (session 2).
3. Turn Wi-Fi **off**, mobile data **on**. Top bar shows `4G` / `LTE` / `5G` / `H+` and bars. Find the IP address under **About phone → Status**. Different street.
4. Question: "If both are on, which does the phone use?" (Usually Wi-Fi, when it's connected and working.)

**Hotspot (trainer demonstrates on one phone; learners watch, to save bundles):**
1. **Settings → Network & internet → Hotspot & tethering** (or **Connections → Mobile Hotspot and Tethering** on Samsung). Turn on **Wi-Fi hotspot**.
2. Set a strong hotspot password (never leave it open).
3. A laptop joins the hotspot's Wi-Fi name. Run `ipconfig` / `ip addr` on the laptop: a new private address from the phone.
> "The phone is now a little router. It lends addresses, just like the classroom router. But every MB the laptop uses comes out of **your** bundle. Laptops use a lot, because they download updates by themselves. Turn the hotspot off when you're done."

## Hands-on activity, part 2: Public Wi-Fi role-play (12 min)

> "Free Wi-Fi at the bus park, the café or the hotel is like a public notice board in the market. Useful, but everyone in the market can stand next to you."

Set up "Bus Park Free Wi-Fi":
1. One learner is the **bus park router** with the sign `FREE_BUSPARK_WIFI`.
2. Four learners are **customers** on that Wi-Fi.
3. One learner is a **nosy person** on the same Wi-Fi. Give them no special powers, just eyes.
4. Customer 1 sends an **open postcard** (HTTP): `TO: shop.example  "My name is Juma, my PIN is 4321"`. It passes the router; the nosy person reads it aloud. Everyone gasps.
5. Customer 2 sends a **sealed envelope** (HTTPS) to the bank. The nosy person can only read the outside: `TO: bank.example`. Inside is safe.
6. A second "router" appears, also called `FREE_BUSPARK_WIFI` (a fake one with the same name). One customer joins it by mistake. "Anyone can make a Wi-Fi with any name. A name doesn't prove who owns it."
7. Customer 4 has `http.server` from session 5 still running on their laptop: "door 8000 open". The nosy person walks in and reads their shared folder. "Close your doors!"

**What to do on public Wi-Fi** (learners say them, you write):
- Prefer your **mobile data** for money, passwords and private things.
- If you must use public Wi-Fi: only sites with the **padlock and https://**.
- Ask staff for the **exact** Wi-Fi name; don't join a random free one.
- Don't share folders or run servers on public Wi-Fi. When the phone asks, choose **Public** network for laptops (Windows) so sharing stays off.
- **Forget** the network after use (Settings → Wi-Fi → tap it → Forget).
- Keep phone and apps **updated** (on trusted Wi-Fi).

## Hands-on activity, part 3: The padlock game (10 min)

> "Before you type a password or PIN on a website, check two things: (1) the **padlock** and `https://`, (2) the **name** is exactly right. The padlock only means the envelope is sealed. It does **not** mean the person you're writing to is honest. A fake site can have a padlock too. So the name matters."

Show on a phone or laptop browser: open any https site and tap the padlock (or the "site information" symbol; Chrome now shows a small settings-looking icon instead of a padlock). It says "Connection is secure".

Print these 8 cards. Groups sort them: **OK to type my password** / **NOT OK**. (`.example` names are pretend.)

| Card | Answer |
|---|---|
| `https://www.mybank.example/login` | OK: padlock (https) and the right name |
| `http://www.mybank.example/login` | NOT OK: no `s`, no padlock (postcard) |
| `https://www.mybank.example.free-bonus.example/login` | NOT OK: the real name is at the end, before the first `/`: `free-bonus.example` |
| `https://www.mybаnk.example/login` (Cyrillic а) | NOT OK if you can't trust the spelling. Tell learners: "looks almost the same" is a warning sign; type the address yourself or use the official app |
| `https://mybank-secure-update.example` | NOT OK: not the real name; "secure" and "update" in the name are a trick |
| `https://www.mybank.example/help` | OK to *read*. Only log in if you went there yourself |
| A link in an SMS: "Your account is closed, click https://bit.example/x" | NOT OK: don't follow links in surprise messages; open the app or type the address yourself |
| `https://www.wikipedia.org` | OK, but why would Wikipedia ask for a password? Only if you made an account there |

(Trainer: the 4th card uses a look-alike letter. If your printer or font can't show it, write `mybannk` or `rnybank` (r+n looks like m) instead.)

## Review stations: practical assessment (36 min)

Set up 6 stations. Groups rotate every 6 minutes. Trainer and helpers fill in the tick-sheet (overview, section 6). Every learner does the action themselves and says what it means in their own words (any language).

| Station | Task | Pass | Outcome |
|---|---|---|---|
| **1. Chain** | Draw phone → ... → data centre on paper; circle the LAN | Correct order, LAN circled | IN1, IN2 |
| **2. Address** | `ipconfig` / `ip addr`; phone IP | Points to IPv4 and gateway; says private/public and why | IN3 |
| **3. Ping and trace** | `ping` the trainer laptop; `tracert -d` / `traceroute` a website (or read a printed one) | **Explains each line of the ping**: who answered, `time=` in ms, the summary (sent, received, lost). Says "each line of the trace is a router" | IN4 |
| **4. Phonebook and doors** | `nslookup` a name; match port cards 80/443/22/5432/9000 to pictures | **Explains each line of nslookup**: who we asked (top), the answer (bottom). 4 of 5 ports correct | IN5, IN6 |
| **5. Be a server** | `python -m http.server 8000` (or `py` / `python3`) in the `share` folder, open from a phone with `http://<laptop-ip>:8000`, then Ctrl+C | Works; says which is the client and which is the server | IN6 |
| **6. Speed, data, padlock** | Sort 5 data cards from most to least; explain bandwidth vs latency with the road; sort 3 padlock cards | Video and updates at the top, text at the bottom; lorry/boda boda story; padlock **and** right name | IN7 |

## Final check: deliver a web page (12 min)

This is the plan's main check. Run it 2-3 times so every learner plays a role at least once.

1. Five learners wear signs: `PHONE` (holds `192.168.1.10`), `WI-FI ROUTER`, `ISP ROUTER`, `DNS` (holds the phonebook sheet, role-play cards part C), `SERVER 203.0.113.5 : 443` (holds a paper "home page": *Welcome to Tumaini Co-op*).
2. The trainer says to the phone: "Open `tumaini-coop.example`."
3. Each learner acts **and says aloud what their role does**:
   - **Phone:** "I don't know the number. I ask DNS." Walks to DNS.
   - **DNS:** "`tumaini-coop.example` is `203.0.113.5`."
   - **Phone:** writes an envelope `TO: 203.0.113.5  PORT: 443  FROM: 192.168.1.10  PIECE 1 of 1: "Please send your home page"` and seals it ("HTTPS: sealed"). Gives it to the Wi-Fi router.
   - **Wi-Fi router:** "Not our street. I pass it to the ISP." (one hop)
   - **ISP router:** "203.0.113.x goes that way." Passes it to the server. (next hop)
   - **Server:** "Door 443, secure web. Here is the page." Puts the page in a sealed envelope `TO: 192.168.1.10`.
   - The envelope goes back the same way. The **phone** opens it and shows the page to the class.
4. The rest of the class watches with the tick-sheet: did each actor say what their role does?

**Pass (task 11 on the tick-sheet):** the learner does their role's action and explains it. Ask one extra question per actor, e.g. "Router, do you know the whole road?" (No, only the next hop.) "DNS, do you keep the web page?" (No, only the number.)

## Paper fallback (no power or no laptops)

Stations 2-5 become role-play: act the router lending addresses; be the ping timer and read a printed `ping` answer line by line; be the DNS phonebook and read a printed `nslookup` answer; be the District Office doors and the shopkeeper at door 8000. Station 1, station 6 and the final check need no power. The learner passes by explaining while acting.

## Close (3 min)

Stand in front of the chain poster from session 1. Walk the whole story once more, with learners calling out each word:

> "I type `tumaini-coop.example` on my **phone**. → The phone asks **DNS**: what's the number? → DNS says `203.0.113.5`. → The phone cuts the request into **packets** with **to** and **from** addresses and the **port** 443. → Over **Wi-Fi** to the **router**, or through the air to the **mast**. → The **ISP**. → **Routers**, hop by hop, through **fibre** and maybe an **undersea cable**. → The **data centre**, the **server**, door 443. → **TCP** checks every piece, **HTTPS** seals the envelope. → The answer comes back the same way. → All in less than a second."

> "Next topic: **Websites**. You'll build the page that sits on that server."

## Check for understanding (with answers)

1. **You want to download a big phone update. Wi-Fi or mobile data?** → Trusted Wi-Fi (saves your bundle).
2. **Your friend's laptop uses your phone's hotspot. Whose bundle pays?** → Yours.
3. **Name two dangers of public Wi-Fi.** → Others on the same network can see unsealed (HTTP) traffic; fake Wi-Fi with a real-looking name; others can reach open doors (ports) and shared folders on your laptop.
4. **What does the padlock mean? What does it NOT mean?** → It means the connection is sealed (encrypted). It does NOT mean the site is honest or the real one; check the name too.
5. **`https://mobilemoney.example.prize-winner.example/`: what is the real site name?** → `prize-winner.example` (the end part, just before the first `/`).
6. **You get an SMS with a link to "update your account". What do you do?** → Don't click. Open the official app or type the address yourself; ask the company through its official number.

## Practice / homework

- Set your phone so apps update on Wi-Fi only.
- Teach someone at home the padlock check, using 3 addresses you write on paper.
- Write the whole chain story in your own words (or tell it as a voice note to the trainer, in any language).

## Trainer tips

- Don't scare learners away from the internet. The message is "check before you type", not "the internet is dangerous".
- Some browsers have replaced the padlock with a different "site settings" symbol. Teach "look at `https://` and the name" as the main check; the padlock picture is a helper.
- Keep the assessment light. A learner who can act it out correctly in role-play has understood; reading speed shouldn't stop anyone from passing.
- Collect the tick-sheets. Learners who missed a station can redo it at the start of 08 Websites session 1, which also uses DNS, ports and HTTP.
