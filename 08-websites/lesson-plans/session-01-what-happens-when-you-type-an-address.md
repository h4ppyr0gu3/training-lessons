# Session 1: What Happens When You Type a Web Address

**Time:** 75-90 minutes · **Computer needed:** Helpful (the role-play works without) · **Internet:** Helpful for the Network tab, not required · **Handouts:** [Web Page Cheat Sheet](../handouts/web-page-cheat-sheet.md), [Internet Words and Pictures](../../07-internet/handouts/internet-words-and-pictures.md)

## Objectives

Outcomes from the plan: **WB1, WB2, WB6** (see the [overview](00-overview.md#1-outcomes)).

By the end, learners can:
- Say the 5 steps of a web visit: **DNS → connect → request → response → draw**. (WB1)
- Point to the parts of a web address: `https://`, domain, path, `?query`. (WB2)
- Explain that a web page is just **files** (text and pictures) sent from a server. (WB1)
- Open a web page's source (Ctrl+U) and see that it is plain text. (WB1)
- (If internet) Open F12 → Network and see the many files one page needs. (WB6)

## Materials

- Laptops with a browser (1 per group).
- Role-play cards (make before class, big letters):
  - `BROWSER` (2 cards), `DNS PHONEBOOK` (1), `SERVER: co-op.example` (1), `ROUTER` (2-3).
  - A "phonebook" sheet: `co-op.example → 203.0.113.10`, `market.example → 203.0.113.20`.
  - 3 envelopes. On the server's table: 3 papers called `index.html`, `style.css`, `maize.jpg` (draw a maize cob on the last one).
- Flip chart with the 5-step picture (see Trainer script).
- 6 printed web addresses on strips of paper (for the URL activity).

> The addresses `203.0.113.x` and the domain names ending `.example` are special "practice" addresses that are kept for teaching. They are not real shops.

## Timed plan

| Time | Activity |
|---|---|
| 0-10 min | Warm-up: "How does a letter reach the post office box?" (links to topic 07) |
| 10-20 min | Hands-on 1: Ctrl+U on any page, or on a page saved on the laptop: "a page is just text" |
| 20-40 min | Role-play: the web visit (browser, DNS, routers, server) |
| 40-55 min | Parts of a web address: cut and sort the URL strips |
| 55-70 min | Hands-on 2: F12 → Network (with internet) or paper fallback |
| 70-80 min | Check for understanding |
| 80-90 min | Homework, preview of next session |

## Trainer script

**Warm-up (link to topic 07):**

> "In the Internet topic we learned that every computer has an address, an **IP address**, like a house number. We learned that **DNS** is like a phonebook: you know the name, DNS gives the number. We learned that a **server** is like a shop that waits for customers, and a **client** is the customer.
>
> Today we join it all together. What really happens when you type a web address and press Enter? It feels like magic. It is not magic. It is five small steps, and you already know most of them."

**A web page is just files:**

> "A web page is not a TV channel. It is a set of **files**, like papers in an envelope. One file has the words and the shape of the page. One file has the colours. Some files are pictures. The server is like a shop counter that keeps these papers. Your browser asks for them, the server hands them over, and your browser puts them together on your screen."

**The 5 steps (draw on the flip chart as five boxes with arrows):**

> "Imagine you want to buy maize from the Tumaini co-op in the next town. You only know the **name** of the shop.
>
> **Step 1: DNS.** You ask someone at the matatu stage, 'Where is the Tumaini co-op?' They tell you the plot number. The browser does the same: it asks DNS, 'What is the number for `co-op.example`?' DNS answers: `203.0.113.10`.
>
> **Step 2: Connect.** You get on the matatu and go to that plot. The browser opens a connection to that IP address, to **door 443** for `https` (or door 80 for `http`). Remember ports: they are the doors or counters of a building.
>
> **Step 3: Request.** At the counter you say, 'Please give me the price list.' The browser sends a **request**: `GET /prices`. GET means 'please give me'.
>
> **Step 4: Response.** The shopkeeper gives you the paper and says 'Here it is.' The server sends a **response**: a number that means 'OK' (**200**) and the file. If the shopkeeper says 'We don't have that', the number is **404**, 'not found'.
>
> **Step 5: Draw.** You go home and pin the price list on the wall where everyone can see. The browser reads the file and **draws** the page on your screen. If the page says it needs a picture or colours, the browser goes back and asks for those too, one by one."

**Parts of a web address:**

> "A web address is called a **URL**. It is like a full postal address on an envelope: country, town, street, house, and 'attention: Mary'. Look:
>
> `https://shop.example.com/maize/prices?size=10kg`
>
> - `https://` is **how** to talk: the rules, or protocol. The **s** means 'secure': the envelope is sealed so nobody on the way can read it. You see a **padlock**.
> - `shop.example.com` is the **domain**: the name of the shop. DNS turns it into an IP address.
> - `/maize/prices` is the **path**: which shelf, which paper inside the shop.
> - `?size=10kg` is the **query**: extra questions, like 'the 10 kg size please'. It starts with `?`. More questions are joined with `&`."

## Hands-on activity (step by step)

Roles: **Driver** (types and clicks), **Navigator** (reads the steps aloud), **Checker** (watches the screen and says what they see). Swap roles every activity.

**Hands-on 1: A page is just text (no internet needed)**

1. Open the browser.
2. If there is internet: go to any simple page, for example `https://example.com`.
   If there is **no** internet: open any web page that is already on the laptop. For example, in the browser press **Ctrl+O** (open file) and pick any `.html` file (help files often have them), or use the trainer's copy of the farm page from the USB stick.
3. Press **Ctrl+U** (on a Mac: **Option+Cmd+U**). A new tab opens with plain text.
4. Ask: "What do you see?" (Words inside `< >` signs, and normal words.) "That is HTML. That text is all the server sent. Your browser turned it into the nice page."
5. Find the title words of the page in the text. Use **Ctrl+F** to search for one word you saw on the page.

**Hands-on 2: Count the files (needs internet; fallback below)**

1. Open a new tab. Press **F12** (or right-click the page → **Inspect**). A panel opens.
2. Click the **Network** tab at the top of the panel.
3. Go to `https://example.com` and press **F5** to reload.
4. Each line is one file the browser asked for. Look at the **Status** column: `200` means OK.
5. Now try a bigger page the group knows (a news or weather site). Watch the list grow. Look at the bottom of the panel: it shows how many requests and how much data. Ask: "Why does a big page use a lot of your data bundle?" (It needs many files, many pictures.)
6. Type a wrong address on the same site, like `https://example.com/goats`. Look for status `404`.
7. Press **F12** again to close the panel.

> If the internet is slow, do only `example.com` (it is tiny) and show one bigger page from the trainer's laptop.

## Role-play: the web visit

Set up the room: one learner sits as **SERVER** at a table at the far end, with `index.html`, `style.css` and `maize.jpg`. One learner is **DNS PHONEBOOK** with the phonebook sheet. 2-3 learners stand in between as **ROUTERS**. One learner is the **BROWSER**; another learner is the **PERSON** using the phone.

1. PERSON says: "Browser, show me `https://co-op.example/`."
2. BROWSER walks to DNS: "What is the number for `co-op.example`?" DNS reads the phonebook: "`203.0.113.10`."
3. BROWSER writes on an envelope: `To: 203.0.113.10, door 443. From: (my IP). GET /`. Hands it to the first ROUTER. Routers pass it hop by hop to the SERVER.
4. SERVER opens it, puts `index.html` in a new envelope, writes `200 OK` on it, and addresses it back to the browser. Routers pass it back.
5. BROWSER reads `index.html` aloud: "It says I also need `style.css` and `maize.jpg`." BROWSER sends two more envelopes: `GET /style.css`, `GET /maize.jpg`.
6. SERVER sends them back with `200 OK`.
7. BROWSER "draws" the page: tapes the three papers on the wall together for the PERSON.
8. **Second round:** BROWSER asks for `GET /goats.html`. SERVER has no such paper and sends back an envelope saying `404 Not Found`. BROWSER shows the PERSON a sad face.
9. **Third round:** the SERVER pretends to fall asleep (or the shop has a problem in the back office). SERVER sends `500 Server Error`. Ask: "Whose fault is 404? Whose fault is 500?" (404: the address asked for something that is not there. 500: the server had a problem.)

Swap roles and run it again, faster. Let the slowest readers play BROWSER the second time with help.

## URL cut-and-sort (paper, no computer needed)

Give each group these strips and scissors. They cut each address into its parts and put each part in the right pile: **HOW** (`https://`), **NAME** (domain), **WHERE INSIDE** (path), **EXTRA QUESTIONS** (query).

1. `https://co-op.example/prices`
2. `https://market.example/vegetables/tomatoes?day=tuesday`
3. `http://192.168.1.20:8000/index.html`
4. `https://weather.example/forecast?town=Kisumu&days=3`
5. `https://shop.example.com/`
6. `https://bus.example/timetable?from=village&to=town`

Answers:

| # | How | Name (domain) | Where inside (path) | Extra questions (query) |
|---|---|---|---|---|
| 1 | `https://` | `co-op.example` | `/prices` | none |
| 2 | `https://` | `market.example` | `/vegetables/tomatoes` | `day=tuesday` |
| 3 | `http://` | `192.168.1.20` (an IP, no name) and door `:8000` | `/index.html` | none |
| 4 | `https://` | `weather.example` | `/forecast` | `town=Kisumu` and `days=3` |
| 5 | `https://` | `shop.example.com` | `/` (the front page) | none |
| 6 | `https://` | `bus.example` | `/timetable` | `from=village` and `to=town` |

Point out number 3: "Here there is no name, only an IP address, so no DNS is needed. And `:8000` is the **port**, the door number. You will use an address like this in session 6."

## Check for understanding

1. **What are the 5 steps when you open a web page?**
   DNS (find the number), connect, request, response, draw.
2. **What does DNS do?**
   Turns a name like `co-op.example` into an IP address, like a phonebook.
3. **In `https://farm.example/eggs?colour=brown`, what is the path?**
   `/eggs`.
4. **What does the `s` in `https` mean, and how do you see it?**
   Secure: the messages are sealed on the way. The browser shows a padlock.
5. **The server answers `404`. What happened?**
   The page or file was not found. Check the address.
6. **Why does one web page use more data than you expect?**
   The browser fetches many files: HTML, styles, scripts and pictures. Pictures are the biggest.
7. **Is a web page a picture, a video, or text?**
   Mostly text (HTML) that the browser turns into a page, plus picture files.

## Practice / homework

- On your phone, open 3 websites you use. For each, write the domain and the path from the address bar. (In Chrome on Android, tap the address bar to see the whole address.)
- Look for the padlock. Is it there on all 3?
- Draw the 5 steps as a picture story (5 boxes) using the market or post office. Bring it next time.
- No phone or data? Take a matatu ticket, a letter or a receipt and mark on it which part is like the domain, the path and the query.

## Trainer tips

- Keep `https://` and `http://` simple: "Use `https`. Look for the padlock." Leave details of encryption for later.
- The role-play is the lesson. Do it twice. The second time, ask the class to shout the step name at each move: "DNS!", "Connect!", "Request!", "Response!", "Draw!".
- Some learners may think "Google is the internet". Show that typing a full address in the address bar goes **straight** to the site, while typing words goes to a search engine first.
- If the browser's developer panel looks frightening, say: "This is the back of the radio. You don't need to understand every wire. Today we only look at one tab."
- Do not let anyone type addresses they found in messages or adverts during the class activity. Use the addresses on the cards.
