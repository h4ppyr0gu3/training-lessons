# Session 7: Compose: The Whole Course in One Command

**Time:** 90 minutes (split into two sessions if learners are slow) · **Computer needed:** Yes (three containers need more memory than earlier sessions; on small laptops use the trainer demo) · **Internet:** Needed for the build and first pull, unless images were pre-loaded · **Handouts:** [Compose Project Build Card](../handouts/compose-project-build-card.md), [Docker Cheat Sheet](../handouts/docker-cheat-sheet.md)

## Objectives

By the end, learners can:
- Explain Docker Compose as one plan for several boxes that work together. **(DK7)**
- Read a `compose.yaml` with three services: `web`, `db`, `storage`. **(DK7)**
- Keep passwords in a `.env` file, not in the code or the image. **(DK6, DK8)**
- Start, check, read logs, and stop the system: `docker compose up -d --build`, `ps`, `logs`, `down`. **(DK7)**
- Explain the difference between `docker compose down` and `docker compose down -v`. **(DK5)**
- Explain how the web box finds `db` and `storage` by name (Docker's own DNS phonebook). **(DK7)**
- Place an order with a photo, then find the order in PostgreSQL and the photo in the RustFS bucket; take the system down and up again and show both are still there (the topic check). **(DK7, DK5)**

## Materials

- Laptops with Docker and the Compose plugin (`docker compose version` works).
- Video 9.7 "Compose: the whole system", see [video scripts](../videos/video-scripts.md).
- Images pre-loaded where possible: `postgres:16-alpine`, `python:3.12-slim` and `rustfs/rustfs:1.1.0` (the same RustFS as topic 05; see the [overview](00-overview.md), "The storage server", and **check before class** that it still pulls). If you cannot build in class, bring the pre-built web image too: build once with `docker compose build` in a folder named `coop-project`, then `docker save -o coop-project-web.tar coop-project-web`.
- The finished `coop-project` folder on the trainer's USB stick (all files from the build card), so groups who type slowly can copy it.
- Printed [Compose Project Build Card](../handouts/compose-project-build-card.md), one per learner.
- A photo on each laptop, e.g. `farm-site/images/maize.jpg`.
- Role-play props: 3 boxes labelled **web**, **db**, **storage**; 2 tins labelled **dbdata** and **photodata**; a paper "plan" (compose.yaml) and a sealed envelope labelled **.env**.

## Timed plan

| Time | Activity |
|---|---|
| 0-10 min | Story: the market day plan. Copy `coop-project` and look at the folder |
| 10-25 min | Role-play: three boxes, one plan, a phonebook |
| 25-40 min | Read `compose.yaml` and `.env` together; make `.env` |
| 40-55 min | `docker compose up -d --build`, `ps`, `logs web` |
| 55-70 min | Place orders with photos; find them in PostgreSQL and RustFS |
| 70-80 min | `down` vs `down -v`; data survives |
| 80-90 min | Check for understanding, homework |

## Trainer script

**Opening (minute 0):**

> "Think of market day for the co-op. One person runs the stall and talks to customers (the **web** app). One person keeps the order book (the **database**). One person keeps the store of photos and papers (the **storage** bucket). For the day to work, all three must come, and each must know how to reach the others.
>
> Until now we started each box with its own long `docker run` command. With three boxes that is a lot of typing and easy to get wrong. **Docker Compose** lets us write **one plan** for all the boxes in a file called `compose.yaml`. Then one command, `docker compose up`, starts the whole market."

**The whole course in one place:**

> "Look what is inside: the Flask web app from topic 08, PostgreSQL from topic 04, RustFS buckets from topic 05, ports from topic 07, and volumes and environment variables from this topic. Everything you have learned, working together."

**Names as addresses (DNS):**

> "In topic 07, DNS was the phonebook: names to numbers. Compose gives our boxes their **own small phonebook**. The web app does not need the database's IP address. It just asks for `db`, and Docker answers with the right address. That is why in the plan we write `@db:5432` and `storage:9000`. The **service name** is the name in the phonebook."

**The `.env` file:**

> "Passwords do not belong in the code or in the image. If we put a password in an image and share the image, everybody who gets the image gets the password. So we put passwords in a separate file called `.env`, like a sealed envelope that stays in the office. Compose opens the envelope and fills in the plan. We share `.env.example` with fake values, so others know which passwords they need to choose, but never our real `.env`."

**down vs down -v:**

> "`docker compose down` packs up the market: the stalls (containers) are removed, but the store rooms (volumes) stay locked with everything inside. Next market day, `up` again, and all orders and photos are still there.
>
> `docker compose down -v` also **knocks down the store rooms**. All orders and photos are gone forever. Use it only when you really want to start from empty."

## Hands-on activity (step by step)

Roles: Driver, Navigator, Checker. Swap every step. The full files are on the [Compose Project Build Card](../handouts/compose-project-build-card.md).

**Step 1: Get the project (minute 5)**

Fast option: copy `coop-project` from the trainer's USB stick into Documents. Typing option: make the folder and files as on the build card, sections 1-8 (best done as homework before this session).

Check:
```
cd Documents/coop-project
ls
ls coop-app
```
You see `compose.yaml` and `coop-app`; inside `coop-app`: `Dockerfile`, `app.py`, `requirements.txt` (and `.dockerignore`, `.env.example` and `.gitignore` are hidden from plain `ls`; use `ls -a` on Mac/Linux or `ls -Force` in PowerShell).

**Step 2: Read the plan together (minute 25)**

Open `compose.yaml` in the editor. The Navigator reads each part; the group answers:

| In compose.yaml | Question | Answer |
|---|---|---|
| `web: build: ./coop-app` | Where does the web image come from? | We build it from our Dockerfile (session 6) |
| `ports: - "5000:5000"` | Which is the laptop door? | Left 5000 (laptop first) |
| `DATABASE_URL: postgresql://...@db:5432/...` | How does the app find the database? | By the name `db`, door 5432 |
| `S3_ENDPOINT: http://storage:9000` | How does it find RustFS? | By the name `storage`, door 9000 (the S3 door for programs, topic 05) |
| `db: image: postgres:16-alpine` | Do we build it? | No, we use the ready image |
| `db` has no `ports:` | Can the laptop's browser reach the database? | No. Only the other boxes can. That is safer |
| `- dbdata:/var/lib/postgresql/data` | What is `dbdata`? | A named volume: the order book's store room |
| `RUSTFS_CONSOLE_ENABLE: "true"` and `- "9001:9001"` | What do they do? | Switch on the RustFS web console and open its door 9001 to the laptop, for people |
| `- photodata:/data` | Where does RustFS keep the photos? | In `/data` inside the box, which is the `photodata` store room |
| `${POSTGRES_PASSWORD}` | Where does the value come from? | From the `.env` file |

Open `coop-app/app.py`: point out `os.environ["DATABASE_URL"]` and `os.environ["S3_SECRET_KEY"]`. "The code reads delivery notes; no password is written in the code."

**Step 3: Make the .env file**

Mac / Linux:
```
cp .env.example .env
```
Windows PowerShell:
```
Copy-Item .env.example .env
```
Open `.env` in the editor. Change both passwords to your own practice passwords: letters, numbers and dashes only; the RustFS secret key **at least 8 characters**. Save.

**Step 4: Start the whole system (minute 40)**
```
docker compose up -d --build
```
You see the web image being built (like session 6), the images pulled (if not loaded), then:
```
 ✔ Network coop-project_default      Created
 ✔ Volume coop-project_dbdata        Created
 ✔ Volume coop-project_photodata     Created
 ✔ Container coop-project-db-1       Started
 ✔ Container coop-project-storage-1  Started
 ✔ Container coop-project-web-1      Started
```
(Exact words and symbols change between versions.) Compose names everything after the folder: `coop-project`.

**Step 5: Check the three boxes**
```
docker compose ps
```
Three services, all `Up`. Then:
```
docker compose logs web
```
Look for:
```
web-1  | Database and bucket are ready.
web-1  |  * Running on all addresses (0.0.0.0)
```
A few `Waiting for db and storage...` lines first are normal (the database takes a few seconds to open its door). If it never becomes ready, read the other diaries: `docker compose logs db` and `docker compose logs storage`. A healthy storage box ends with:
```
storage-1  | Initializing data directories: /data
storage-1  | Initializing log directory: /logs
storage-1  | Starting: /usr/bin/rustfs  /data
```

**Step 6: Use it (minute 55)**
1. Open `http://localhost:5000`.
2. Fill the form: your name, a phone number, Maize, 50 kg, and choose the photo `maize.jpg`. Press **Send order**.
3. You land on **All orders**. Click **view**: the photo opens.
4. Add 2 more orders, one without a photo.
5. Phones on the same Wi-Fi: `http://<laptop IP>:5000`. On Android, the photo button can open the camera: take a picture of something green and send an order.

**Step 7: Find the data in the right places**

The order book (PostgreSQL, topic 04). Use the user and database name from your `.env` (`coop` in the example):
```
docker compose exec db psql -U coop -d coop -c "SELECT id, name, product, kg, photo FROM orders;"
```
You see your orders, for example:
```
 id | name  | product | kg |                   photo
----+-------+---------+----+--------------------------------------------
  1 | Amina | Maize   | 50 | e4019e873f2e44dabd4646236162214c-maize.jpg
  2 | Juma  | Beans   | 20 |
(2 rows)
```
The `photo` column holds only the photo's **key** (its label in the bucket), not the picture. The long random part at the start is different every time: it makes sure two photos called `maize.jpg` never clash (topic 05, SB7).

The photos (RustFS, topic 05): open `http://localhost:9001`, log in with `RUSTFS_ACCESS_KEY` (user) and `RUSTFS_SECRET_KEY` (password) from `.env`, open the bucket **produce-photos**. The object keys match the `photo` column.

> "Remember topic 05: databases are good at rows of words and numbers; buckets are good at big files like photos. Real apps use both, just like this."

**Step 8: Pack up and come back (minute 70)**
```
docker compose down
docker compose ps
docker volume ls
```
No boxes, but the volumes `coop-project_dbdata` and `coop-project_photodata` are still there.
```
docker compose up -d
```
(No `--build` needed: nothing changed.) Open `http://localhost:5000/orders`: all orders are still there. Click **view**: the same photo opens. **This is the topic check** (overview, section 7): the boxes were deleted and made again, and the data and photo survived because they live in the volumes.

Only if you want to start from empty (or at the end of the course):
```
docker compose down -v
```
Say it aloud before pressing Enter: "This deletes all orders and photos."

## Role-play: market day (paper fallback)

Props: boxes **web**, **db**, **storage**; tins **dbdata**, **photodata**; a big paper `compose.yaml`; an envelope **.env**; a paper phonebook with two lines: `db → 172.18.0.2`, `storage → 172.18.0.3`.

1. The **Organiser** (Docker Compose) reads the plan aloud and opens the `.env` envelope to fill in the passwords. Three learners take the three boxes. `db` is tied to the `dbdata` tin, `storage` to the `photodata` tin.
2. A **Customer** comes to the laptop gate, counter 5000, with an order paper and a drawing (the photo).
3. **web** takes them. It needs the database. It does not know the address, so it looks in the phonebook: "db → 172.18.0.2". It walks to db at door 5432 and gives the order line. db writes it in the ledger and puts it in its tin.
4. web gives the drawing to **storage** (phonebook: "storage → 172.18.0.3", door 9000). storage puts it in its tin.
5. Trainer: `docker compose down`. The three learners sit down and leave their boxes. The tins stay.
6. Trainer: `docker compose up -d`. Three new learners take the boxes, tied to the same tins: the orders and drawings are all there.
7. Trainer: `docker compose down -v`. The tins go in the bin too. Ask: "What is lost?"
8. A Customer tries to go straight to db's door 5432 from outside the gate. db has no counter at the gate (no `ports:`), so the Customer cannot reach it. Only web can.

Groups without a working laptop draw the market: the gate, the three boxes, the two tins, the phonebook, and arrows for one order with a photo.

## Check for understanding (with answers)

1. **What is Docker Compose for?** Answer: starting several containers that work together from one plan file (`compose.yaml`) with one command.
2. **Name the three services and what each does.** Answer: `web` = the Flask app (stall); `db` = PostgreSQL (order book); `storage` = RustFS (photo store, the S3 storage server from topic 05).
3. **How does the web app find the database without an IP address?** Answer: by the service name `db`; Docker's own DNS phonebook turns the name into the address.
4. **Why does `db` have no `ports:`?** Answer: only the web box needs it, and the boxes can reach each other inside Compose's network. Not opening it to the laptop or the network is safer.
5. **Where are the passwords, and why not in `app.py` or the Dockerfile?** Answer: in `.env`. If they were in the code or image, anyone who gets the code or image gets the passwords.
6. **What is the difference between `docker compose down` and `docker compose down -v`?** Answer: `down` removes the containers but keeps the volumes (data); `down -v` also deletes the volumes, so all data is lost.
7. **The order is in PostgreSQL. Where is the photo?** Answer: in the RustFS bucket `produce-photos`. The database only keeps its key (its name in the bucket), as in topic 05.
8. **You changed `app.py`. Which command makes the change appear?** Answer: `docker compose up -d --build`.

## Practice / homework

- Copy the build card's `compose.yaml` on paper and label each part with the topic it came from (04, 05, 07, 08, 09).
- With a laptop: change the app's door at the laptop gate to 8000 (`"8000:5000"`), run `docker compose up -d`, and open `http://localhost:8000`.
- Think: the co-op wants a fourth box later, for example an AI box that checks photos for leaf disease (next topic!). Where in `compose.yaml` would it go?

## Trainer tips

- **Low-RAM laptops:** three containers together need more memory than one. If a laptop freezes or Docker Desktop stops, run the system only on the trainer machine, project it, and let learners use their phones (on the same Wi-Fi) to place orders at `http://<trainer laptop IP>:5000`. Everyone still gets to use the system and look at the data.
- Do the typing of the files as homework or in an extra session; in class, copy from USB so the 90 minutes go to running and understanding.
- **No internet:** load `postgres:16-alpine`, `rustfs/rustfs:1.1.0` and the pre-built `coop-project-web` image from USB, then run `docker compose up -d` **without** `--build`. The folder must be called `coop-project` so Compose looks for an image with that name.
- If `docker compose` gives `unknown command`, the Compose plugin is missing. Install it following docs.docker.com. Do not use the old `docker-compose` (with a dash) unless you have no other choice.
- **RustFS image:** before class, check that `rustfs/rustfs:1.1.0` still pulls and starts (the overview has a one-line test). If topic 05 moved to a newer version, change only `image:` under `storage`. If you ever have to use another S3 server (see the overview's alternatives), the app does not change: it speaks plain S3. If the console page does not load, the app still works; show the photos through the app's **view** links.
- If a learner changes the database password in `.env` after the first start, PostgreSQL keeps the old one. For practice, fix with `docker compose down -v` and `up -d` (deletes data).
- The web app waits for the database and RustFS (the "Waiting..." lines) because they take a few seconds to start. Point this out: real systems must wait for each other too.
