# Session 7: Protocols, Speed and Data Bundles

**Time:** 90 minutes · **Outcomes:** IN7 (and protocols for IN4-IN6) · **Computer needed:** Phones; 1 laptop helps · **Internet:** Helpful (a speed test), not required · **Video:** 7.7 · **Handouts:** [Internet Words and Pictures](../handouts/internet-words-and-pictures.md), [Role-Play Cards](../handouts/role-play-cards.md) (part E: data cards)

## Objectives

By the end, learners can:
- Explain a **protocol** as rules everyone agrees on, like greeting rules or the rules of the post.
- Explain **TCP** (every piece counted and checked, missing pieces sent again) and **UDP** (fast, no checking), and give one use of each.
- Explain **HTTP** (the rules for asking for web pages) and **HTTPS** (the same, in a sealed envelope, with a padlock). (IN7)
- Explain **bandwidth** (how much can travel at once: how wide the road is) and **latency** (how long one trip takes: how far). (IN7)
- Know that speed is in **bits** and bundles are in **bytes** (8 bits = 1 byte).
- Find which apps used the most data on their phone, and name ways to save data. (IN7)

## Materials

- Envelopes from session 3; a paper letter.
- 2 plastic bottles (one with a narrow neck, one wide), a basin and water. Or 2 straws of different widths and a cup of water.
- Data cards (role-play cards part E): `WhatsApp text message`, `WhatsApp voice note`, `Photo sent on WhatsApp`, `Video call 10 minutes`, `Watching a video 10 minutes`, `Phone update / app update`, `Checking mobile money balance`, `Opening a news website`, `Listening to music online`, `Downloading a film`.
- Phones (learners' own).
- Optional: video 7.7 *Speed: bandwidth vs latency* (play it before the water demo).

## Timed plan

| Time | Activity |
|---|---|
| 0-10 min | Warm-up: greeting rules → protocols |
| 10-30 min | Role-play: TCP (registered letter) vs UDP (market announcement) |
| 30-40 min | HTTP and HTTPS: asking for a page |
| 40-60 min | Bandwidth vs latency: water and roads (and video 7.7) |
| 60-80 min | Hands-on: phone data usage and the data-cards sort |
| 80-90 min | Check for understanding, homework |

## Trainer script

**Warm-up:**

> "When you meet an elder, what are the rules? ... You greet first, maybe you bow or shake with two hands, you wait for them to answer, then you talk. Everyone in the village knows these rules, so nobody is confused.
>
> When you post a letter, there are rules too: the address goes in the middle, the stamp top right, your return address on the back.
>
> Computers from different companies, in different countries, must also understand each other. So they agree on rules. A set of agreed rules is called a **protocol**. You already know one: **IP**, the Internet Protocol, the rules for addresses. Today we meet a few more."

## Hands-on activity, part 1: TCP vs UDP role-play (20 min)

**TCP: the registered letter**

> "TCP means *Transmission Control Protocol*. It is like sending a registered letter with a receipt: every piece is numbered, the receiver says 'got it', and if a piece is missing, it is sent again. Slow but sure. Used when **every piece matters**: web pages, mobile money, email, files, databases."

1. Pair A (sender) and B (receiver) stand apart; 2 learners between them are "the road".
2. A sends a 6-word message in 6 numbered envelopes. For **each** envelope, B must shout "Got number 1!" before A sends the next.
3. Trainer "loses" number 4. B notices: "I didn't get 4!" A sends 4 again.
4. Time it with the stopwatch. Result: the whole message, correct, but slow.

**UDP: the market announcement**

> "UDP means *User Datagram Protocol*. It is like the man with the loudspeaker at the market announcing the bus: he shouts and keeps going. If you missed a word, he doesn't go back. Fast, no checking. Used when **speed matters more than every piece**: voice and video calls, live radio and TV online, games. A missing piece in a video call is just a tiny jump; going back would make the call worse. DNS questions (session 5) usually use UDP too, because they are so small."

1. A reads a 6-word message aloud fast, once, while 2 learners make market noise.
2. B writes what they heard. Some words may be missing. Nobody repeats.
3. Time it. Result: fast, maybe incomplete.

Ask: "For sending money, TCP or UDP?" (TCP: every digit matters.) "For a video call with grandmother?" (UDP: keep it moving.)

## Part 2: HTTP and HTTPS (10 min)

> "**HTTP** is the protocol for the web: the rules for asking for a page and getting it back. The browser (client) sends a short request like:
> `GET /prices.html` ('please give me the prices page').
> The server answers with a number and the page: `200 OK` and the page. You saw `GET` and `200` in the terminal last session with `http.server`!
>
> HTTP travels on top of TCP, because a web page needs every piece.
>
> **HTTPS** is HTTP inside a **sealed envelope**. The S means *secure*. People along the road (the router at a café, anyone on the same Wi-Fi) can see *which building* you are writing to, but they can't read *what is inside* or change it. That's why you see a **padlock** next to the address. HTTP uses door (port) 80, HTTPS uses door 443 (session 6)."

Show the envelope: write a message on paper, put it in an envelope and **seal** it (HTTPS) vs write on an open postcard (HTTP). Pass both through 3 "routers": the routers can read the postcard but not the sealed letter.

## Hands-on activity, part 3: Bandwidth vs latency (20 min)

**Water demo**

1. Fill both bottles with the same amount of water. Turn them upside down over the basin at the same time.
2. The wide-neck bottle empties faster. "That is **bandwidth**: how much can flow **at once**. A wide pipe, a road with many lanes, a lorry instead of a bicycle."

**Road story**

> "Now imagine two ways to send 1,000 bags of maize to town:
> - A **lorry** that carries 1,000 bags but takes 3 hours: big **bandwidth**, high **latency** (a long trip).
> - A **boda boda** that is in town in 20 minutes but carries 1 bag: low **latency** (a quick trip), small **bandwidth**.
>
> - **Bandwidth** = how much can travel at once (the size of the lorry, the width of the road).
> - **Latency** = how long one trip takes (how far, how many stops). You measured it with `ping` in session 3: the `time=...ms` number.
>
> Downloading a big film needs **bandwidth**. A video call or a game needs low **latency**: you want your voice to arrive *now*. Satellite internet that goes very high up into space and back can have high latency, even if it has lots of bandwidth."

**Bits and bytes (keep it to 3 minutes)**

> "Internet speed is written in **bits**: Mbps, *megabits per second*. Data bundles are sold in **bytes**: MB, GB. A byte is 8 bits. So a speed of 8 Mbps moves about 1 MB each second. Small `b` = bits, big `B` = bytes. That's all you need."

**Optional, with internet:** on one phone, open a speed test website or app the trainer has chosen (for example the one from your mobile company or a well-known speed test site). It shows **download** and **upload** (bandwidth, in Mbps) and **ping** (latency, in ms). Note: the test itself uses some data. Compare Wi-Fi with mobile data if both are available.

## Hands-on activity, part 4: Where did my data go? (20 min)

**Phone data usage (Android)**

Menus differ by brand. Try one of these:
- **Settings → Network & internet → Internet → (gear next to your SIM) → App data usage**
- **Settings → Connections → Data usage → Mobile data usage** (Samsung)
- Or search in Settings for **"data usage"**.

Learners look at their own phone (privately; no one has to show others) and write down: **the top 3 apps that used the most mobile data this month**.

Then ask the group (no names): "Which kinds of apps were at the top?" Usually video apps, social media with videos, and app or phone updates. Text messages are usually tiny.

**Data cards sort (groups of 3-4)**

Give each group the 10 data cards. Sort them in a line from **"eats the most data"** to **"eats the least"**. There is no exact answer because it depends on video quality, app and time, but the general order is:

1. Downloading a film / watching video for a long time (most)
2. Video call 10 minutes
3. Phone or app updates (can be very big, and may happen by themselves)
4. Listening to music online
5. Sending photos
6. Opening a news website with many pictures
7. WhatsApp voice note
8. WhatsApp text message / checking mobile money balance (least)

Talk: "Video is the biggest eater because it is many photos every second, plus sound."

**Ways to save data** (write on the board):
- Use Wi-Fi you trust for updates and big downloads. In the Play Store settings, choose app updates over **Wi-Fi only**.
- In WhatsApp: **Settings → Storage and data → Media auto-download**: turn off auto-download of video on mobile data.
- Watch videos at lower quality (e.g. 360p or "data saver").
- Turn on **Data Saver** in phone settings.
- Set a data **warning or limit** in the phone's data usage settings.
- Close apps that play videos by themselves.

Remind: "Prices and bundle sizes change. Check your mobile company's current offers. Don't trust a stranger's message offering 'free bundles'; that's a trick."

## Paper fallback

All parts already work without computers. Without bottles: use two cups and a narrow vs wide spoon; or have 1 learner carry 1 book at a time quickly (low latency, low bandwidth) vs 4 learners carry 10 books slowly together (high bandwidth, high latency).

## Check for understanding (with answers)

1. **What is a protocol?** → A set of rules that everyone agrees on so that they understand each other.
2. **Which is like a registered letter with a receipt: TCP or UDP?** → TCP.
3. **Why do video calls often use UDP?** → Speed matters more than every single piece; resending old pieces would make the call worse.
4. **What is the difference between HTTP and HTTPS?** → HTTPS is the same rules for web pages, but in a sealed (encrypted) envelope; others on the way can't read or change what's inside. You see a padlock.
5. **Bandwidth or latency: "how much can travel at once"?** → Bandwidth.
6. **Which command showed us latency?** → `ping` (the `time=` number).
7. **Speed is 16 Mbps. Is that bits or bytes?** → Bits (small b). About 2 MB per second.
8. **Name the two biggest data eaters on a phone.** → Video (watching, video calls) and updates/downloads.
9. **Name two ways to save mobile data.** → Updates on Wi-Fi only; turn off auto-download in WhatsApp; lower video quality; Data Saver; set a data limit.

## Practice / homework

- Check your phone's data usage at the end of the week. Did it change after you turned off video auto-download?
- Explain to a family member the lorry and boda boda story: bandwidth and latency.
- Make a list of 3 things you do on your phone that need TCP (every piece) and 2 that could use UDP (fast is better).

## Trainer tips

- Don't give numbers like "a video uses X MB per minute". They change with apps and quality settings, and learners will quote them as facts. Let their own phone's data usage screen teach them.
- Data usage is private. Never ask a learner to show their screen. Ask for "kinds of apps", not names.
- If someone asks "is 4G faster than 3G?": usually yes, more bandwidth and lower latency, but it depends on the signal and how many people share the mast. Same with Wi-Fi: a slow internet line behind a Wi-Fi router is still slow.
- If a learner who knows more asks: the newest version of HTTP (HTTP/3) runs on a protocol called QUIC, which is built on UDP but adds its own checking and resending. The idea "web pages need every piece" is still true.
- Keep the "sealed envelope vs postcard" props. Session 8 uses them again.
