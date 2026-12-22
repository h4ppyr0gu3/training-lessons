# Session 7: Static and Dynamic Websites

**Time:** 90 minutes · **Computer needed:** Yes · **Internet:** Not needed (a local Wi-Fi network or phone hotspot is needed for the phone test) · **Handouts:** [Web Page Cheat Sheet](../handouts/web-page-cheat-sheet.md), [Internet Words and Pictures](../../07-internet/handouts/internet-words-and-pictures.md), [Network Commands Cheat Sheet](../../07-internet/handouts/network-commands-cheat-sheet.md)

## Objectives

Outcomes from the plan: **WB6, WB7, WB8** (see the [overview](00-overview.md#1-outcomes)).

By the end, learners can:
- Explain a **static** site (the same files for everyone) and a **dynamic** site (the server makes the page for each visitor). (WB7)
- Explain **front end** (what runs in the browser: HTML, CSS, JavaScript) and **back end** (server code + database + storage bucket). (WB7)
- Say where data goes on a dynamic site: a form saves a row in the **database**; a photo goes into the **storage bucket**. (WB7)
- Serve the `farm-site` folder with Python's built-in web server and open `http://localhost:8000`. (WB8)
- Open the page from a phone on the same Wi-Fi using the laptop's IP address and port. (WB8)
- Read status codes **200**, **404** (and know **500**) in the terminal and in F12 → Network. (WB7, WB6)

## Materials

- Laptops with Python 3 and each group's finished `farm-site` folder.
- A Wi-Fi router or a phone hotspot (internet not needed). Laptops and phones join the same network.
- Learners' Android phones.
- Flip chart: the market shop drawing (see Trainer script).
- Role-play cards: `BROWSER`, `SERVER CODE (shopkeeper)`, `DATABASE (order book)`, `BUCKET (store room)`, `STATIC SERVER (notice board)`. An exercise book for the order book, a box for the store room, a few photos or drawings.
- Previous topics' handouts on databases and storage buckets (topics 04 and 05), for reference.

## Timed plan

| Time | Activity |
|---|---|
| 0-8 min | Warm-up: notice board vs shopkeeper |
| 8-25 min | Hands-on 1: serve `farm-site` with Python; status codes in the terminal |
| 25-40 min | Hands-on 2: open the site on a phone over Wi-Fi |
| 40-55 min | Trainer explains front end and back end with the market shop drawing |
| 55-70 min | Role-play: a dynamic co-op site with a database and a bucket |
| 70-80 min | Hands-on 3: status codes in F12 → Network; sort websites into static/dynamic |
| 80-90 min | Check for understanding, homework |

## Trainer script

**Warm-up: notice board vs shopkeeper**

> "At the village centre there is a **notice board**. The chief pins a paper: 'Meeting on Friday'. Everyone who comes reads **the same paper**. Nobody writes on it. That is a **static** website: the same files for every visitor. Our farm page is static. Even the calculator is static, because the calculator runs on the visitor's own phone, not on the server.
>
> Now think of the **shopkeeper** at the co-op shop. You say: 'I am Amina, I want 5 kg of beans.' The shopkeeper writes your order in the **order book**, puts your receipt together, and gives it to you. The next customer gets a **different** receipt. That is a **dynamic** website: the server makes a page for each person, and it can **remember** things."

**Front end and back end** (draw a market shop: the counter at the front with goods on display; behind a wall, the back office with the shopkeeper's order book and the store room):

> "Every shop has a **front** and a **back**.
>
> The **front end** is what the customer sees and touches: the counter, the display, the price board. On a website, that is **HTML, CSS and JavaScript** running in your browser. You have built a front end!
>
> The **back end** is the back office. The customer does not see it. It has three parts, and you already know two of them:
> 1. **Server code**: the shopkeeper. A program on the server, in Python for example, that receives requests and decides what to do.
> 2. **Database**: the order book. Remember SQLite and PostgreSQL from topic 04? When you fill a form and press Send, the server code saves a **row** in a table.
> 3. **Storage bucket**: the store room. Remember RustFS from topic 05? When a farmer uploads a **photo** of their crop, the server code puts the photo file in a bucket, and writes the photo's name in the database, so it can find it again.
>
> Facebook, mobile money, the bus booking site: all dynamic. They have a front end you see, and a big back end you don't."

**A web server is just a program:**

> "To share our page with other phones, we need a **server**. A server is not a special magic box. It is just a **program** that waits at a door (a port) and hands out files when asked. Python has a small one built in. Today the laptop becomes the server."

## Hands-on activity (step by step)

Roles: Driver, Navigator, Checker. Swap after each part.

**Hands-on 1: Serve the site with Python**

1. Open a terminal **inside** the `farm-site` folder:
   - **Windows:** open `farm-site` in File Explorer, click the address bar at the top, type `cmd`, press Enter. A black window opens already in that folder.
   - **Linux:** open `farm-site` in the file manager, right-click an empty space → **Open in Terminal**. Or open a terminal and type `cd ~/Documents/farm-site`
   - **Mac:** open Terminal, type `cd ~/Documents/farm-site`
2. Type:

   ```
   python -m http.server 8000
   ```

   - On Windows, if it says `python` is not found, type `py -m http.server 8000`
   - On Linux and Mac, if `python` is not found, type `python3 -m http.server 8000`
3. You see something like:

   ```
   Serving HTTP on 0.0.0.0 port 8000 (http://0.0.0.0:8000/) ...
   ```

   (Some computers show `::` instead of `0.0.0.0`. Both mean "listening on all network cards".) If Windows shows a **firewall** window, tick **Private networks** only and click **Allow access**.
4. Open the browser and type in the address bar: `http://localhost:8000` and press Enter. Your farm page appears.

   > "`localhost` means 'this same computer'. `8000` is the door number, the **port**. Remember ports from the Internet topic: 80 for web, 443 for secure web, 5432 for PostgreSQL, 9000 for the RustFS storage bucket. Here we choose door 8000. And look: the address now starts with `http://`, not `file:///`. The page came from a **server**, even if the server is on the same laptop."

5. Look at the terminal. New lines appeared, like:

   ```
   127.0.0.1 - - [22/Dec/2026 10:15:01] "GET / HTTP/1.1" 200 -
   127.0.0.1 - - [22/Dec/2026 10:15:01] "GET /style.css HTTP/1.1" 200 -
   127.0.0.1 - - [22/Dec/2026 10:15:01] "GET /images/maize.jpg HTTP/1.1" 200 -
   127.0.0.1 - - [22/Dec/2026 10:15:01] "GET /script.js HTTP/1.1" 200 -
   127.0.0.1 - - [22/Dec/2026 10:15:01] code 404, message File not found
   127.0.0.1 - - [22/Dec/2026 10:15:01] "GET /favicon.ico HTTP/1.1" 404 -
   ```

   Read one line together: "**Who** asked (`127.0.0.1`, this laptop), **when**, **what** (`GET /style.css`, please give me style.css), and the **answer number**: `200`, OK."

   > "Why did the browser ask for `/` and not `/index.html`? When the path is just `/`, the server sends `index.html` by itself. That is why the front page is always called `index.html`."
   >
   > "And `favicon.ico`, `404`? The browser asks every site for a small icon to show on the tab. We don't have one, so: 404, not found. No problem."

6. Make a 404 on purpose: go to `http://localhost:8000/goats.html`. The browser shows "Error response, Error code: 404". The terminal shows `404`.
7. Press F5 to reload the farm page. You may now see `304` in the terminal: "Not modified. You already have this file and it has not changed, keep using your copy." This saves data.

**Hands-on 2: Open the site from a phone**

1. Stop the server: click in the terminal and press **Ctrl+C**.
2. Make sure the laptop and the phones are on the **same** Wi-Fi (the class router or a phone hotspot). Mobile data must be **off** on the phones for this test, so the phone uses the Wi-Fi.
3. Find the laptop's IP address (from topic 07, see the [Network Commands Cheat Sheet](../../07-internet/handouts/network-commands-cheat-sheet.md)):
   - Windows: `ipconfig` → look for **IPv4 Address** under the Wi-Fi adapter, for example `192.168.1.23`
   - Linux: `ip addr` → look for `inet 192.168...` under the Wi-Fi card (often called `wlan0` or `wlp...`)
   - Mac: `ipconfig getifaddr en0`
4. Start the server again, listening on all IPv4 addresses:

   ```
   python -m http.server 8000 --bind 0.0.0.0
   ```

   (`py` on Windows or `python3` on Linux/Mac, as before.)
5. On the phone's browser, type `http://` + the laptop's IP + `:8000`, for example:

   ```
   http://192.168.1.23:8000
   ```

6. The farm page opens on the phone! Try the calculator. It works on the phone because JavaScript runs on the phone. Tap the phone number in Contact: the dialler opens with the number ready (from session 6). Press back; do not call the example number. Tap **Prices** in the menu: the page jumps down.
7. Look at the terminal: the requests now come from the **phone's** IP address, for example `192.168.1.31`, not `127.0.0.1`.
8. Each group visits another group's site from a phone and gives one compliment and one tip.
9. When finished, press **Ctrl+C** to stop the server.

> **Safety habit:** only run this on the class or home Wi-Fi, never on public Wi-Fi, and stop the server (Ctrl+C) when you finish. A running server is an open door: anyone on the same network can read every file in that folder. To keep it for this laptop only, use `--bind 127.0.0.1`.

If the phone cannot open it: check the same Wi-Fi; check the IP again; type `http://` not `https://`; check the firewall allowed Python; some public or guest Wi-Fi blocks phones from talking to each other, so use a phone hotspot instead.

**Hands-on 3: Status codes in the browser**

1. Start the server again (`python -m http.server 8000`). Open `http://localhost:8000`.
2. Press **F12** → **Network** tab → press **F5**.
3. Every file is a line. Read the **Status** column: `200`, and maybe `304`. The **favicon.ico** line is red with `404`.
4. Click the `style.css` line, then the **Headers** tab: see the **Request URL**, **Request Method: GET** and **Status Code: 200 OK**.

Status codes to remember:

| Code | Means | Market example |
|---|---|---|
| **200** | OK, here it is | "Here is your maize." |
| **304** | Not modified, use the copy you have | "Same price list as yesterday, keep yours." |
| **404** | Not found | "We don't sell that here." Usually a wrong address or file name |
| **500** | Server error | "Sorry, a problem in the back office." The server code broke. We will cause one in session 8 |

> "Numbers starting with **2** are good news. **4** means the **visitor** asked for something wrong. **5** means the **server** has a problem."

## Role-play: a dynamic co-op site

Set up: one learner is `BROWSER` (with the paper order form), one is `SERVER CODE (shopkeeper)`, one is `DATABASE` (holds the exercise book with a table drawn: No. | Name | Phone | Product | Kg | Photo), one is `BUCKET` (holds the box), and one is `STATIC SERVER` (holds the printed farm page and the style paper).

1. **Static visit:** BROWSER asks STATIC SERVER: "GET /". STATIC SERVER hands over the same printed page. Another BROWSER asks; they get the **same** page. STATIC SERVER does no thinking.
2. **Dynamic order:** BROWSER fills the paper form: "Amina, 0700 000 000, Beans, 5 kg", and attaches a photo (a drawing of a sack). BROWSER hands it to SERVER CODE: "POST /order".
3. SERVER CODE puts the photo in the BUCKET's box, and gets back its name: `orders/amina-sack.jpg`.
4. SERVER CODE asks DATABASE to write a new row: `1 | Amina | 0700... | Beans | 5 | orders/amina-sack.jpg`. (Say aloud: "INSERT INTO orders...")
5. SERVER CODE writes a **new** paper: "Thank you, Amina! We saved your order." and gives it to BROWSER: "200 OK".
6. A second BROWSER asks "GET /orders". SERVER CODE asks DATABASE for all rows, writes a **fresh** list page by hand, and hands it over. Add a new order and ask again: the list is different. "That is why it is called dynamic: the page is made fresh each time."
7. **500:** SERVER CODE tries to read the order book, but the DATABASE learner has walked away. SERVER CODE answers "500, problem in the back office".

Ask: "Which parts did the customer see?" (Only the papers from the server: the front end.) "Which parts did the customer never see?" (The order book and store room: the back end.)

## Paper fallback (no power or no laptops)

- Do the role-play above (it needs no computer).
- Then each group draws two columns on paper, **STATIC** and **DYNAMIC**, and sorts these: the co-op price page; a bus booking site; a school's "About us" page; mobile money statement page; a church events poster page; a market chat group; a recipe page; a weather forecast for your town. Discuss: "Does the page change for each person, or does it save things?"

Suggested answers: Static: co-op price page, school "About us", church poster page, recipe page. Dynamic: bus booking, mobile money statement, chat group, weather forecast (made from new data all the time).

## Check for understanding

1. **What is the difference between a static and a dynamic site?**
   Static: the same files for everyone, no saving. Dynamic: the server makes a page for each visitor and can save data.
2. **Our farm page has a JavaScript calculator. Is it static or dynamic?**
   Static. The files are the same for everyone; the maths runs on the visitor's phone.
3. **Name the three parts of a back end.**
   Server code, database, storage bucket.
4. **A farmer sends an order with a photo of their crop. Where does the order go? Where does the photo go?**
   The order is a row in the database. The photo goes in the storage bucket, and its name is saved in the database row.
5. **What does `http://localhost:8000` mean?**
   Use HTTP, talk to this same computer, door (port) 8000.
6. **Your friend's phone should open your laptop's site. What address do they type?**
   `http://` + your laptop's IP + `:8000`, for example `http://192.168.1.23:8000`.
7. **What do 200, 404 and 500 mean?**
   OK; not found (visitor's mistake); server error (server's problem).
8. **Why stop the server when you finish?**
   While it runs, anyone on the same network can read the files in that folder. Close the door when you leave.

## Practice / homework

- At home or on a phone hotspot, run the server again and open the page from another phone.
- Write 5 websites or apps you use. Next to each, write "static" or "dynamic" and why.
- Draw the market shop picture: front end at the counter, back end behind the wall. Label: HTML, CSS, JavaScript, server code, database, bucket.

## Trainer tips

- Have a backup: if Wi-Fi is not available, skip the phone test and do the Network tab and role-play. The ideas are the same.
- Public or guest Wi-Fi often blocks devices from seeing each other ("client isolation"). A phone hotspot from the trainer's phone almost always works and needs no data for this.
- If many laptops start servers on the same Wi-Fi, they do not clash: each laptop has its own IP. Port 8000 on one laptop is a different door from port 8000 on another.
- "Address already in use": an old server is still running in another window. Close it, or use port 8001.
- The `::` vs `0.0.0.0` message: `::` is the IPv6 way of saying "all addresses". Topic 07 mentioned IPv6 briefly; no need to go deeper.
- Do not show learners how to put a laptop server on the public internet. A real public site goes on proper hosting (session 9).
