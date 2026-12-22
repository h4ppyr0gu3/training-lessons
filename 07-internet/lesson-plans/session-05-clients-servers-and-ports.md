# Session 5: Clients, Servers and Ports

**Time:** 90 minutes · **Outcomes:** IN6 · **Computer needed:** Yes · **Internet:** Not needed (classroom Wi-Fi only) · **Video:** 7.6 · **Handouts:** [Internet Words and Pictures](../handouts/internet-words-and-pictures.md), [Network Commands Cheat Sheet](../handouts/network-commands-cheat-sheet.md), [Role-Play Cards](../handouts/role-play-cards.md) (part D: door signs)

## Objectives

By the end, learners can:
- Explain **client** (the one who asks) and **server** (the one who answers), with a shop example. (IN6)
- Explain a **port** as a numbered door (or counter) in one building: the IP address finds the building, the port finds the door. (IN6)
- Name common ports: **80** (web), **443** (secure web), **22** (SSH, remote typing), **5432** (PostgreSQL), **9000** (the RustFS storage bucket, S3 API). (IN6)
- Read an address like `192.168.1.100:8000` or `localhost:9001` as "building : door". (IN6)
- Turn their laptop into a small web server with Python and open it from a phone. (IN6)
- Explain why we don't leave services open to everyone.

## Materials

- Laptops with Python and Thonny (from topic 02) on the classroom Wi-Fi; phones on the same Wi-Fi.
- Door signs (role-play cards part D): `80 WEB PAGES`, `443 SECURE WEB PAGES`, `22 REMOTE CONTROL (SSH)`, `5432 DATABASE (PostgreSQL)`, `9000 STORAGE BUCKET (RustFS, for programs)`, `9001 STORAGE CONSOLE (RustFS, for people)`, `53 PHONEBOOK (DNS)`.
- Optional: one laptop with RustFS from topic 05 (Storage Buckets [session 3](../../05-storage-buckets/lesson-plans/session-03-run-rustfs-and-console.md)) and PostgreSQL from topic 04.
- Optional: video 7.6 *Ports*.
- Envelopes from session 3.
- A small text file to share, e.g. `prices.txt` with 3 lines of example prices.

## Timed plan

| Time | Activity |
|---|---|
| 0-8 min | Warm-up: the customer and the shopkeeper (or play video 7.6) |
| 8-15 min | Hands-on quick: servers we already know (RustFS, PostgreSQL) |
| 15-35 min | Role-play: the District Office with numbered doors |
| 35-65 min | Hands-on: make your laptop a server, open it from a phone |
| 65-75 min | See the open doors: `netstat` / `ss` |
| 75-90 min | Safety talk, check for understanding, homework |

## Trainer script

**Warm-up:**

> "At the shop, who asks and who answers? ... The **customer** asks: 'Do you have sugar?' The **shopkeeper** answers and gives the sugar. The shopkeeper waits all day for customers.
>
> Computers do the same:
> - The **client** is the one who **asks**. Your phone's browser, WhatsApp, the Thonny program talking to a database.
> - The **server** is the one who **answers**. It waits all day for questions. A server is just a computer running a program that waits for questions. It can be a huge computer in a data centre, or this little laptop.
>
> In topic 04, `psql` or the database tool was the **client**, and PostgreSQL was the **server**. In topic 05, your browser and rclone were **clients**, and RustFS was the **server**."

**Ports:**

> "Now: one computer can run many servers at once: a web server, a database, RustFS. A packet arrives at the IP address. How does it know which program to go to?
>
> Think of the District Office building. One address, one building. Inside there are many doors, each with a number: door 1 for birth certificates, door 2 for land, door 3 for business permits. You need the **building address** and the **door number**.
>
> On a computer, the IP address is the building. The door number is called a **port**. Every packet says the IP address **and** the port. We write it with a colon: `192.168.1.100:8000` means *building 192.168.1.100, door 8000*.
>
> Some doors have well-known numbers that everyone agrees on:"

| Port | Door for | You saw it in |
|---|---|---|
| **80** | Web pages (HTTP) | Every website |
| **443** | Secure web pages (HTTPS, padlock) | Banks, email, most websites |
| **22** | SSH: typing commands on another computer far away | (Docker and servers later) |
| **53** | DNS, the phonebook | Session 4 |
| **5432** | PostgreSQL database | Topic 04 |
| **9000** | The RustFS storage bucket (S3 API): the door for **programs** like rclone and Python | Topic 05 |
| **9001** | The RustFS console: the door for **people** with a browser | Topic 05 |

> "When you type `wikipedia.org` the browser goes to door 443 by itself; you don't have to type it. When a number is not the usual one, you **must** type it, like `localhost:9001` for the RustFS console."

## Hands-on activity, part 1: servers we already know (7 min)

If RustFS or PostgreSQL from topics 04/05 is still on a laptop, start it the way you did there and show it running:
- RustFS: open `http://localhost:9001` in the browser: the console, the door for **people**. Point at the colon: "localhost = this building; 9001 = the console door." Then remind them: rclone and Python used `localhost:9000`, the **S3 API** door for **programs**. Opening `http://localhost:9000` in a browser shows an error or some code (XML). "That door is for programs, not people. Same building, two doors."
- PostgreSQL: in the connection settings we typed **Host** `localhost` and **Port** `5432`. "Now you know what those two boxes mean."

If not, show a screenshot or just write them on the board.

## Hands-on activity, part 2: Role-play: The District Office (20 min)

1. Make a "building" in the front of the room: 5 learners sit at chairs (doors) with signs 80, 443, 22, 5432, 9000. Put a big label on the wall: `BUILDING 192.168.1.100`.
2. Other learners are **clients**. Give each an envelope task card:
   - "Get the co-op home page" → `TO 192.168.1.100 : 80`
   - "Save a new member in the database" → `TO 192.168.1.100 : 5432`
   - "Upload a photo of the maize" → `TO 192.168.1.100 : 9000`
   - "Get the bank page safely" → `TO 192.168.1.100 : 443`
3. Each client writes the full address with the port on the envelope and goes to the right door. The learner at that door answers ("Here is the home page!" / "Member saved!" / "Photo stored in the bucket!").
4. Twist 1: a client goes to `192.168.1.100 : 8000`. No chair has 8000. Nobody answers. "Connection refused: nobody is sitting at that door."
5. Twist 2: the 5432 learner goes for tea (leaves the chair). A client comes: nobody answers. "The server program has stopped. The building is there, the door is empty."
6. Twist 3: give the **9000** learner a second job: also sit at 9001 with the sign "STORAGE CONSOLE". "RustFS is one program with two doors: 9000 for programs, 9001 for people."

Ask: "What two things must every envelope have to reach the right person?" (IP address and port.)

## Hands-on activity, part 3: your laptop becomes a server (30 min)

Roles: Driver, Navigator, Checker. Rotate at each step.

**Step 1: make a folder with something to share (terminal, like Programming session 6)**
1. Open the terminal (Windows key, `terminal`, Enter; Linux: Ctrl+Alt+T). You start in your home folder.
2. Make a folder and go into it:
   ```
   mkdir share
   cd share
   ```
   The prompt now ends with `share`. Keep this window open.
3. In **Thonny**, click **New** and type these 3 lines:
   ```
   Tumaini Co-op example prices (use your local prices)
   Maize: 50 per kg
   Beans: 120 per kg
   ```
   **File → Save as**: go to your home folder, open `share`, and call the file `prices.txt`. (Windows tip from Programming: in the **File name** box you can type `%USERPROFILE%\share\prices.txt` and press Enter.)
4. Back in the terminal, type `ls` (Windows: `ls` or `dir`). You should see `prices.txt`.

**Step 2: check you are in the right folder**

The server shares **the folder you are in**. The prompt must end with `share` (`pwd` to check). If not: `cd ~` then `cd share`.

**Step 3: start the server**

*Windows:*
```
python -m http.server 8000
```
If that says Python is not found, try:
```
py -m http.server 8000
```
*Linux / Mac:*
```
python3 -m http.server 8000
```
You should see (the numbers in this line can differ):
```
Serving HTTP on 0.0.0.0 port 8000 (http://0.0.0.0:8000/) ...
```
(Many Windows laptops show `Serving HTTP on :: port 8000 (http://[::]:8000/) ...` instead. Both mean "listening on every network of this laptop".) "Our laptop is now a **server**, sitting at **door 8000**, waiting for customers." Leave the window open. The server stops if you close it.

On Windows, a firewall window may ask whether Python may use the network. Tick **Private networks** only, not Public, and click Allow. (Trainer: if learners can't decide, do it for them on a class laptop.)

**Step 4: be your own client**

Open the browser on the same laptop and type in the address bar:
```
http://localhost:8000
```
You see a list: `prices.txt`. Click it. The prices appear.

Look at the terminal. New lines appeared, something like:
```
127.0.0.1 - - [22/Dec/2026 10:15:02] "GET / HTTP/1.1" 200 -
127.0.0.1 - - [22/Dec/2026 10:15:05] "GET /prices.txt HTTP/1.1" 200 -
```
"The server writes down every customer: who asked (`127.0.0.1`, this same computer), when, what they asked for (`GET /` = the list, `GET /prices.txt` = the file) and `200`, which means 'OK, here it is'. We will learn these numbers in the Websites topic." (If the first line said `::`, the "who asked" part may be `::1`. That is the IPv6 way to write "this same computer".)

**Step 5: a client from another device**
1. Find this laptop's IP address (session 2: `ipconfig` / `ip addr`). Say it is `192.168.1.23`.
2. On a phone joined to the **same classroom Wi-Fi**, open the browser and type:
   ```
   http://192.168.1.23:8000
   ```
   (Use your laptop's real address. Type `http://` in front, and the `:8000`.)
3. The phone shows `prices.txt`. Tap it.
4. Look at the laptop terminal: a new line with the **phone's** address, e.g. `192.168.1.57 - - [...] "GET /prices.txt HTTP/1.1" 200 -`. (On Windows it may be written `::ffff:192.168.1.57`: the same address in IPv6 clothes.) "The phone is the client. The laptop is the server. The packets went phone → router → laptop, to door 8000."

**Step 6: try a wrong door**

On the phone, type `http://192.168.1.23:8001`. It fails ("can't be reached" / "refused"). "Nobody sits at door 8001."

**Step 7: close the door**

In the terminal press **Ctrl+C**. The terminal says `Keyboard interrupt received, exiting.` and the prompt comes back. Refresh the phone. It fails. "The shopkeeper has gone home."

**If it doesn't work from the phone:**
- Is the phone on the same Wi-Fi (not mobile data)? Mobile data is a different street.
- Did you type `http://` and not `https://`? Our little server doesn't do the padlock.
- Windows firewall may be blocking. Use another laptop as the server, or allow Python for **Private** networks.
- Some routers or public hotspots stop devices talking to each other ("client isolation"). The classroom router should not.

## Hands-on activity, part 4: see the open doors (10 min)

Start the server again (Step 3). In a **second** terminal:

*Windows:*
```
netstat -an | findstr LISTENING
```
*Linux:*
```
ss -tln
```
Example (Linux; your list will be longer or shorter):
```
State  Recv-Q Send-Q Local Address:Port  Peer Address:Port Process
LISTEN 0      5            0.0.0.0:8000       0.0.0.0:*
LISTEN 0      4096      127.0.0.54:53         0.0.0.0:*
```
Look for `8000` in the list. "These are all the doors that are open on this laptop right now. `LISTENING` (or `LISTEN`) means 'waiting for customers'. `0.0.0.0:8000` means door 8000, open to every network. `127.0.0.54:53` is the laptop's own little phonebook helper (door 53, from session 4), open only to itself." If PostgreSQL is installed you may see `5432`; if RustFS is running, `9000` and `9001`.

## Safety talk (5 min)

> "Every open port is a door into your computer. Our little server shares **everything in that folder** with **anyone on the same Wi-Fi**. In class that's fine. But:
> - Only share a folder with nothing private in it.
> - Never run it on public Wi-Fi (bus park, café). Strangers are on that 'street' too.
> - Stop it with Ctrl+C when you're finished.
> - A database (5432) or a storage bucket (9000) should never be open to the whole internet. Only the programs that need it should reach it.
>
> Good shopkeepers lock the doors they are not using."

## Paper fallback (no laptops or no power)

Do the District Office role-play twice, adding a "router" learner at the door who checks the envelope's IP address first, then a "receptionist" who checks the port. Then hand out the printed `http.server` steps and the sample terminal lines; learners circle "who asked", "what they asked for" and "200".

## Check for understanding (with answers)

1. **At the market, you ask a seller for the price of tomatoes. Who is the client and who is the server?** → You are the client (you ask); the seller is the server (answers).
2. **What is a port?** → A numbered door (counter) on a computer. It tells the packet which program (service) to go to.
3. **In `192.168.1.100:5432`, what is the building and what is the door?** → Building (IP address) `192.168.1.100`, door (port) `5432`.
4. **Which service usually uses port 5432? 9000? 443? 22? 80?** → PostgreSQL; the RustFS storage bucket (S3 API, for programs); secure web (HTTPS); SSH (typing commands on a far-away computer); web pages (HTTP).
5. **Why don't we type `:443` when we visit a website?** → The browser uses 443 (or 80) by itself because they are the agreed web doors.
6. **The phone shows "connection refused" for `192.168.1.23:8000`. Give two reasons.** → The server is not running (Ctrl+C was pressed or the window closed); wrong port; wrong IP address; the phone is on mobile data, not the same Wi-Fi; the firewall blocks it.
7. **Your browser can't open `http://localhost:9000` but the RustFS console works at `http://localhost:9001`. Is something broken?** → No. 9000 is the S3 API door for programs (rclone, Python); 9001 is the console door for people.
8. **Is a server always a big computer in a data centre?** → No. Any computer running a program that waits for questions is a server, even a small laptop.
9. **Why stop your little server when you are done?** → Every open port is a door; anyone on the same network could see the shared files.

## Practice / homework

- List 5 "client and server" pairs in the village (customer/shopkeeper, patient/clinic, farmer/vet, passenger/booking office...).
- Draw a building with doors for a farm co-op: what door numbers would you give for "price list", "member records", "photos"? Compare with 80, 5432, 9000.
- With a laptop: share a different file with `http.server` and open it from a family member's phone on the same Wi-Fi.

## Trainer tips

- This session is the bridge to 08 Websites (which uses `http.server` and Flask on port 5000) and 09 Docker (which uses `-p 8080:80`: "outside door 8080 connects to inside door 80"). Say so: "You'll use doors every week from now on."
- Don't explain port numbers' full range. If asked: ports go up to 65535; numbers below 1024 are the "famous" ones.
- If Python is not on PATH in Windows, `py` usually works when Python was installed from python.org. Thonny's own Python can also be used: in Thonny, **Tools → Open system shell...** opens a terminal that knows Python (then `cd share` from your home folder).
- On Windows, if a learner opened the old **Command Prompt** instead, everything here works the same (`dir` instead of `ls`).
- The plan calls ports "doors"; the District Office "counters" are the same idea. Use whichever word your learners like, but use the same one every time.
- Keep the door signs. Docker session 4 uses them again.
