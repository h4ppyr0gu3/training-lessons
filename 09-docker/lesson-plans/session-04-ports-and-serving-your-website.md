# Session 4: Ports: Serving Your Website

**Time:** 90 minutes · **Computer needed:** Yes · **Internet:** Not needed (needs `nginx:alpine` on the laptop and a Wi-Fi router for phones) · **Handouts:** [Docker Cheat Sheet](../handouts/docker-cheat-sheet.md), [Internet Words and Pictures](../../07-internet/handouts/internet-words-and-pictures.md), [Farm Site Build Card](../../08-websites/handouts/farm-site-build-card.md)

## Objectives

By the end, learners can:
- Explain why a container's door is closed to the outside until we publish a port. **(DK4)**
- Use `-p 8080:80` and say which number is the laptop and which is the container. **(DK4)**
- Open nginx in the browser at `http://localhost:8080`. **(DK4)**
- Serve their own `farm-site/` folder from topic 08 with nginx, using `-v`. **(DK4)**
- Open the site from a phone on the same Wi-Fi, using the laptop's IP address. **(DK4)**

## Materials

- Laptops with Docker and the `nginx:alpine` image.
- Each group's `farm-site/` folder from topic 08 (index.html, style.css, script.js, images/maize.jpg). Trainer has a spare copy on USB.
- A Wi-Fi router (internet not needed). All laptops and phones join it.
- Learners' Android phones.
- Role-play props: a big paper "front gate" with numbered counters (8080, 8081, 8082...) and small paper "doors" with 80 written on them, string to connect them.
- Video 9.4 "Ports", see [video scripts](../videos/video-scripts.md).
- Revise ports from topic 07: [session 6: Clients, Servers and Ports](../../07-internet/lesson-plans/session-06-clients-servers-and-ports.md).

## Timed plan

| Time | Activity |
|---|---|
| 0-10 min | Recap ports from topic 07; start nginx without `-p` and fail to visit it |
| 10-25 min | Role-play: the compound gate and the inside doors |
| 25-40 min | `-p 8080:80`, open in the browser, read the logs |
| 40-60 min | Serve your own farm site with `-v` |
| 60-75 min | Open it on a phone over Wi-Fi |
| 75-90 min | Check for understanding, homework, clean up |

## Trainer script

**Recap ports (minute 0):**

> "In topic 07 we said a computer is like a big building, and **ports** are numbered doors or counters. Door 80 is for web pages, 443 for secure web pages, 5432 for PostgreSQL, 9000 for the storage server (RustFS in topic 05).
>
> Now: a container is like a **flat inside a fenced compound**. Inside, nginx sits at its own door 80. But the compound has a fence and a front gate. Visitors from outside cannot reach door 80 unless we **open a counter at the front gate and connect it** to the door inside."

**Port mapping:**

> "We write `-p 8080:80`. Read it as: **'outside 8080 goes to inside 80'**. The **left** number is the laptop's gate counter, the one the visitor uses. The **right** number is the door inside the container.
>
> Remember: **laptop first, container second.** Left is outside, right is inside.
>
> Why 8080 and not 80? We can choose almost any free number on the left. Many people use 8080 for testing. And we can run 3 websites on one laptop: 8080, 8081 and 8082 all going to door 80 inside three different boxes, like three counters at the gate leading to three different flats."

**Volumes for the website (minute 40):**

> "nginx shows its own 'Welcome' page. We want **our** farm page. We do not need to copy our files into the box. We **lend** our folder to the box, like lending a shelf: `-v` connects a folder on the laptop to a folder inside the box. nginx looks in `/usr/share/nginx/html`, so we connect our `farm-site` folder there. `:ro` means **read only**: the box can read our files but cannot change them."

**Phones (minute 60):**

> "`localhost` means 'this same laptop'. A phone is a different computer, so on the phone `localhost` means the phone itself. The phone must use the laptop's **address** on the Wi-Fi, its private IP address like `192.168.1.23`, which we found in topic 07 with `ipconfig` or `ip addr`."

## Hands-on activity (step by step)

Roles: Driver, Navigator, Checker. Swap every step.

**Step 1: A box with no open gate (minute 5)**
```
docker run -d --name closedshop nginx:alpine
docker ps
```
PORTS shows `80/tcp` but no arrow: the door is inside only. Open a browser and go to `http://localhost:80` and `http://localhost:8080`. Neither shows the nginx page. (If port 80 shows something else, another program on the laptop uses it.)

Remove it:
```
docker rm -f closedshop
```

**Step 2: Open the gate (minute 25)**
```
docker run -d --name farmweb -p 8080:80 nginx:alpine
docker ps
```
PORTS now shows something like `0.0.0.0:8080->80/tcp`. Read the arrow aloud: "laptop 8080 goes to container 80".

Open the browser at:
```
http://localhost:8080
```
You see **"Welcome to nginx!"**. Refresh 3 times, then:
```
docker logs farmweb
```
At the bottom you see a line for each visit, like:
```
172.17.0.1 - - [22/Dec/2026:10:15:02 +0000] "GET / HTTP/1.1" 200 896 "-" "Mozilla/5.0 ..." "-"
```
Point out `GET` and `200` from topic 08: the browser asked for a page and got "OK". (The number after `200` is the size of the page in bytes; it can differ between nginx versions.)

**Step 3: Two shops, two counters**
```
docker run -d --name farmweb2 -p 8081:80 nginx:alpine
```
Open `http://localhost:8081`. Also works. Now try to use the same counter twice:
```
docker run -d --name farmweb3 -p 8080:80 nginx:alpine
```
You get an error like `port is already allocated` or `address already in use`: one counter cannot lead to two doors. Clean up:
```
docker rm -f farmweb farmweb2 farmweb3
```

**Step 4: Serve your own farm site (minute 40)**

1. In the terminal, go to the folder that **contains** `farm-site` (for example your Documents folder):
   ```
   cd Documents
   ls
   ```
   (Windows PowerShell also accepts `ls`.) You must see `farm-site` in the list.
2. Start nginx with your folder.

   **Mac / Linux:**
   ```
   docker run -d --name farmweb -p 8080:80 -v "$(pwd)/farm-site":/usr/share/nginx/html:ro nginx:alpine
   ```
   **Windows PowerShell:**
   ```
   docker run -d --name farmweb -p 8080:80 -v "${PWD}\farm-site:/usr/share/nginx/html:ro" nginx:alpine
   ```
   `$(pwd)` and `${PWD}` both mean "the folder I am in now", so Docker gets the full path.
3. Open `http://localhost:8080`. You see **your Tumaini Farmers Co-op page**, with its picture, list, price table, colours and the calculator button.
4. Change something: open `farm-site/index.html` in your editor, change a price in the table, save. Refresh the browser. The change shows at once, because the box reads straight from your folder.
5. Check inside:
   ```
   docker exec farmweb ls /usr/share/nginx/html
   ```
   You see your files, one per line, seen from inside the box:
   ```
   images
   index.html
   script.js
   style.css
   ```

If you see "Welcome to nginx!" instead of your page, the folder path was wrong. Run `docker rm -f farmweb`, check with `ls` that you see `farm-site`, and try again.

**Step 5: Open it on a phone (minute 60)**

1. Laptop and phone must be on the **same Wi-Fi**.
2. Find the laptop's IP address (topic 07):
   - Windows: `ipconfig`, look for **IPv4 Address** under the Wi-Fi adapter, e.g. `192.168.1.23`.
   - Mac: `ipconfig getifaddr en0`
   - Linux: `ip addr`, look for `inet 192.168...` under the Wi-Fi device (often `wlan0` or `wlp...`).
3. On the phone's browser type (with **your** laptop's number):
   ```
   http://192.168.1.23:8080
   ```
4. The farm page opens on the phone. Check: does it look good on a small screen? (Topic 08: mobile-friendly.)
5. Run `docker logs farmweb` on the laptop: the phone's visit appears, with the phone's IP address at the start of the line and "Android" in the browser part.

If the phone cannot open it: check both are on the same Wi-Fi; on Windows, the firewall may block it: when Windows asks whether to allow Docker Desktop on **private** networks, choose allow for private networks only. Do not allow on public networks.

**Step 6: Clean up**
```
docker rm -f farmweb
```

## Role-play: the compound gate (paper fallback)

Set up: three learners are **containers** (flats), each holding a paper door "80". A learner is the **Gate** of the compound (the laptop) holding a big paper with counters 8080, 8081, 8082. Other learners are **Visitors** (browsers, phones).

1. No `-p`: a Visitor comes to the Gate and asks for counter 8080. The Gate says "Nothing here", because nothing is connected.
2. Trainer says `docker run -d --name farmweb -p 8080:80 nginx:alpine`. Tie a string from counter 8080 at the gate to the first flat's door 80.
3. A Visitor asks at 8080; the Gate follows the string and passes the request; the flat hands back a paper "page".
4. Trainer says `-p 8081:80` for flat 2: another string from 8081.
5. Trainer says `-p 8080:80` for flat 3. The Gate says: "8080 is already taken!" (the error from Step 3).
6. A phone Visitor stands far away and says "localhost:8080". The trainer asks: "Whose gate is that?" (The phone's own! It must ask for the laptop's address: 192.168.1.23:8080.)
7. Volume: give flat 1 a folder of the group's paper farm page. "nginx shows whatever is in this folder."

Groups without a working laptop write the command, then draw the gate, string and doors for `-p 8080:80` and `-p 8081:80`.

## Check for understanding (with answers)

1. **In `-p 8080:80`, which number is the laptop's and which is the container's?** Answer: 8080 is the laptop (outside); 80 is the container (inside). Laptop first, container second.
2. **Without `-p`, can the browser reach nginx in the container?** Answer: no. The door is inside the compound only.
3. **Which address do you type on the same laptop?** Answer: `http://localhost:8080`.
4. **Which address on a phone?** Answer: `http://<laptop IP>:8080`, e.g. `http://192.168.1.23:8080`.
5. **Can two containers both use `-p 8080:...` on the same laptop?** Answer: no. Use 8080 and 8081.
6. **What does `-v "$(pwd)/farm-site":/usr/share/nginx/html:ro` do?** Answer: lends our farm-site folder to the box, at the place where nginx looks for web pages; read only.
7. **You changed index.html and refreshed. Why did the change show without restarting the container?** Answer: the box reads directly from our folder; nothing was copied.
8. **5432 is PostgreSQL and 9000 is the RustFS storage server (topic 05). Write a `-p` that opens RustFS's door 9000 on the laptop's counter 9000.** Answer: `-p 9000:9000`.

## Practice / homework

- On paper, write the command to serve `farm-site` on counter **8090**. (Answer: same command with `-p 8090:80`, open `http://localhost:8090`.)
- Draw the gate-and-door picture for `-p 5050:5000` (we will use it for the Flask app).
- If you have a laptop: serve your site, and show it on a family member's phone on the same Wi-Fi.

## Trainer tips

- Write `-p OUTSIDE:INSIDE` large on the flip chart and leave it up for the rest of the topic.
- The Windows path with `${PWD}` must be inside double quotes, because folder names may have spaces. On Mac/Linux, `"$(pwd)/farm-site"` also needs quotes for the same reason.
- If Docker Desktop on Windows complains about sharing a drive or folder, keep project folders inside the user's own folder (e.g. `C:\Users\<name>\Documents`).
- Phone access fails most often because the laptop is on a different network (for example the laptop on a cable, the phone on mobile data). Ask everyone to switch mobile data off during this step.
- Only open the private-network firewall permission. Never make a test site reachable from the internet; this is for the classroom Wi-Fi only.
- At the end, everyone runs `docker ps` and removes their containers.
