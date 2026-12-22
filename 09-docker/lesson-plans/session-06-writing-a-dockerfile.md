# Session 6: Writing a Dockerfile

**Time:** 90 minutes · **Computer needed:** Yes · **Internet:** Needed for `docker build` (it downloads Flask with pip), unless the trainer pre-built the image (see Trainer tips) · **Handouts:** [Docker Cheat Sheet](../handouts/docker-cheat-sheet.md), [Compose Project Build Card](../handouts/compose-project-build-card.md), [Flask Co-op App Build Card](../../08-websites/handouts/flask-coop-app-build-card.md)

## Objectives

By the end, learners can:
- Explain a **Dockerfile** as the written recipe for making an image, and how it ends "it works on my computer". **(DK6, DK1)**
- Read each line of a short Dockerfile aloud and say what it does. **(DK6)**
- Write a Dockerfile and a `.dockerignore` for the Flask co-op app from topic 08. **(DK6)**
- Build an image with `docker build -t coop-app .` and run it with `-p 5000:5000`. **(DK6, DK4)**
- Explain why the app must listen on `0.0.0.0` inside a container. **(DK6)**
- Explain image **layers** as stacked trays, and why the order of lines matters. **(DK6)**
- (Extension) Give the app a setting with `-e` and keep its data in a volume. **(DK6, DK5)**

## Materials

- Laptops with Docker, a text editor (VS Code or any plain-text editor) and the `coop-app/` folder from topic 08 (`app.py`, `requirements.txt` containing `flask`).
- Image `python:3.12-slim` (pull it, or load from USB).
- 6 trays, plates or flat boxes to stack (layers); paper strips with the 7 Dockerfile lines, one line per strip.
- [Compose Project Build Card](../handouts/compose-project-build-card.md), section 2 (the Dockerfile).
- Video 9.6 "Your own image", see [video scripts](../videos/video-scripts.md).

## Timed plan

| Time | Activity |
|---|---|
| 0-10 min | Recall "it works on my computer"; open `coop-app`, make an empty file `Dockerfile` |
| 10-25 min | Paper-strip game: put the 7 Dockerfile lines in order |
| 25-40 min | Type the Dockerfile and `.dockerignore` |
| 40-55 min | `docker build`, watch the steps; `docker images` |
| 55-70 min | `docker run -p 5000:5000`, place orders, read logs |
| 70-80 min | Remove the container: where did the orders go? (link to session 5) |
| 80-90 min | Check for understanding, homework |

## Trainer script

**Opening (minute 0):**

> "In session 1, Amina's mandazi failed in her cousin's kitchen. Our Flask app has the same problem: on a friend's laptop, Python or Flask might be missing. Today we write the **full recipe** to make a box with our app **and** everything it needs. That recipe is a file called a **Dockerfile**. Then Docker follows it and bakes an image. Anyone with Docker can run that image, the same everywhere."

**The Dockerfile, line by line:**

> "Every line starts with a capital word: an instruction. Let us read it like a recipe."

```dockerfile
FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
EXPOSE 5000
CMD ["flask", "--app", "app", "run", "--host=0.0.0.0", "--port=5000"]
```

| Line | In our words |
|---|---|
| `FROM python:3.12-slim` | Start from a box that already has Python 3.12 inside. "Slim" means a small version. Like starting with ready-made dough |
| `WORKDIR /app` | Inside the box, make a folder `/app` and work there. Like choosing which table to cook on |
| `COPY requirements.txt .` | Copy our shopping list into the box (the `.` means "here", in /app) |
| `RUN pip install --no-cache-dir -r requirements.txt` | Buy everything on the shopping list (install Flask). `--no-cache-dir` throws away the packaging, so the box stays small |
| `COPY . .` | Copy all our app files from this folder into /app in the box |
| `EXPOSE 5000` | A label on the box: "the app inside uses door 5000". It is a note for people; it does **not** open the gate. `-p` does that |
| `CMD [...]` | What to do when the box starts: run our Flask app on door 5000, listening on `0.0.0.0` |

**Why 0.0.0.0?**

> "In topic 08, `python app.py` listened on `127.0.0.1`, which means 'only talk to visitors from inside this same computer'. Inside a container, 'this same computer' is **the box itself**. Visitors from the laptop's gate come from **outside** the box. So the shopkeeper would ignore them!
>
> `0.0.0.0` means 'listen at **every** door of this box, accept visitors from outside'. That is why every web app in a container uses `0.0.0.0`. We do this with the `flask` command, so we do not need to change `app.py`."

**Layers as stacked trays:**

> "Docker builds the image like stacking egg trays. Each line is a tray on top of the one below. Docker **remembers** every tray. If you build again and nothing changed in a tray, Docker reuses it: it says `CACHED`. Fast, and no data bundle used.
>
> That is why we copy `requirements.txt` and install Flask **before** we copy our code. We change our code often; the shopping list rarely. When only `app.py` changes, the Flask tray is reused and only the top tray is rebuilt."

**.dockerignore:**

> "`.dockerignore` is a list of things **not** to pack in the box: rubbish like `__pycache__`, our old `orders.db` test data, the `venv` folder, and any `.env` file with passwords. Like a list on the door: 'do not put these in the lorry'."

## Hands-on activity (step by step)

Roles: Driver, Navigator, Checker. Swap every step.

**Step 1: Open the project (minute 5)**
1. In the terminal, go into the app folder:
   ```
   cd Documents/coop-app
   ```
   (Windows: `cd Documents\coop-app`.)
2. List the files:
   ```
   ls
   ```
   You must see `app.py` and `requirements.txt`. Check the shopping list:
   ```
   cat requirements.txt
   ```
   It shows `flask`.
3. Open the folder in your editor (VS Code: File → Open Folder → `coop-app`).

**Step 2: Paper-strip game (minute 10)**

Each group gets the 7 Dockerfile lines on paper strips, shuffled. Put them in order and explain why. Common wrong orders to discuss:
- `COPY . .` before `FROM`? (No: you cannot pack before you have a box.)
- `CMD` in the middle? (It goes last. It is "what to do when the box opens".)
- `RUN pip install` before `COPY requirements.txt .`? (No: you cannot shop without the list.)

**Step 3: Write the Dockerfile (minute 25)**
1. In the editor, make a new file in `coop-app` named exactly `Dockerfile` (capital D, **no** `.txt` at the end).
2. Type the 7 lines from the trainer script, exactly. Save.
3. Make another new file named exactly `.dockerignore` (starts with a dot). Type:
   ```
   __pycache__/
   *.pyc
   orders.db
   venv/
   .venv/
   wheels/
   .env
   ```
   Save.

Windows Notepad warning: Notepad may save `Dockerfile.txt`. In the Save box choose **Save as type: All files**, and type the name in quotes: `"Dockerfile"`. Check with `ls`.

**Step 4: Build the image (minute 40)**

In the terminal, inside `coop-app` (note the **dot** at the end: it means "use this folder"):
```
docker build -t coop-app .
```
You see the steps, numbered, for example:
```
 => [1/5] FROM docker.io/library/python:3.12-slim
 => [2/5] WORKDIR /app
 => [3/5] COPY requirements.txt .
 => [4/5] RUN pip install --no-cache-dir -r requirements.txt
 => [5/5] COPY . .
 => exporting to image
 => => naming to docker.io/library/coop-app:latest
```
(The exact look changes between Docker versions.) `-t coop-app` gives the image a name (a **tag**).

Check the shelf:
```
docker images
```
`coop-app` is there.

**Step 5: Build again, see the cache**

Change one word in the order form in `app.py` (for example "Send order" → "Send my order"). Save. Build again:
```
docker build -t coop-app .
```
Steps 2-4 say `CACHED`; only `COPY . .` runs again. It is fast because the Flask tray was reused.

**Step 6: Run your app in a box (minute 55)**
```
docker run -d --name coopapp -p 5000:5000 coop-app
docker ps
docker logs coopapp
```
The logs show:
```
 * Serving Flask app 'app'
 * Debug mode: off
 * Running on all addresses (0.0.0.0)
 * Running on http://127.0.0.1:5000
 ...
```
Open `http://localhost:5000`. Place 2 orders. Open `http://localhost:5000/orders`: both are there. Run `docker logs coopapp` again: you see `POST /order` and `GET /orders` lines with `200` (topic 08 status codes).

If you get "port is already allocated" on 5000 (on a Mac this is often AirPlay Receiver; on a trainer laptop another program may use it), use `-p 5050:5000` and open `http://localhost:5050`.

Try from a phone on the same Wi-Fi: `http://<laptop IP>:5000`.

**Step 7: Where did the orders go? (minute 70)**
```
docker rm -f coopapp
docker run -d --name coopapp -p 5000:5000 coop-app
```
Open `http://localhost:5000/orders`. **Empty!** Ask: "Why?" (`orders.db` was inside the box. We threw the box away, the order book with it. Session 5!)

**Step 8 (extension, for fast groups): keep the order book in a volume**

1. In `app.py`, change two lines so the file place can come from a delivery note:
   ```python
   import os
   import sqlite3
   ```
   and
   ```python
   DB_FILE = os.environ.get("DB_FILE", "orders.db")
   ```
   Save. If `DB_FILE` is not given, it still uses `orders.db`, so `python app.py` works as before.
2. Rebuild and run with a volume and an environment variable:
   ```
   docker build -t coop-app .
   docker rm -f coopapp
   docker run -d --name coopapp -p 5000:5000 -e DB_FILE=/data/orders.db -v coopsqlite:/data coop-app
   ```
3. Add an order. Remove the box, run the same `docker run` again. The order is still there.

Clean up at the end:
```
docker rm -f coopapp
```
Keep the `coop-app` image; session 7 builds on it.

## Role-play: the bakery (paper fallback)

Roles: **Baker** (Docker build), **Recipe reader**, 6 **Trays** (learners holding plates), a **Shop** (Docker run), a **Customer** (browser).

1. The Recipe reader reads the Dockerfile aloud, one line at a time. For each line, a Tray learner steps forward and stacks a plate on the pile with a strip of paper naming that line: `FROM python`, `WORKDIR /app`, `COPY requirements`, `RUN pip install`, `COPY . .`, `CMD flask`.
2. The finished pile is the **image**. Label it `coop-app`.
3. Trainer: "We changed `app.py`." Only the top tray (`COPY . .`) is taken off and replaced. The rest stay: **cached**.
4. Trainer: "We changed `requirements.txt`." Now trays from `COPY requirements` upward must be redone. Ask: "Why is this slower?"
5. The Shop runs the image: a learner stands with the sign "door 5000, listening on 0.0.0.0". A Customer asks at the gate `-p 5000:5000`. Then show what happens with `127.0.0.1`: the shopkeeper faces the wall and only answers people already inside the box; the Customer is ignored.

Groups without a working laptop write the Dockerfile on paper from memory, then compare it with the build card.

## Check for understanding (with answers)

1. **What is a Dockerfile?** Answer: the written recipe Docker follows to build an image.
2. **What does `FROM python:3.12-slim` do?** Answer: starts from a ready-made small image that already has Python 3.12.
3. **Why copy `requirements.txt` and run `pip install` before `COPY . .`?** Answer: so the Flask layer is reused (cached) when we only change our code; faster builds and less data.
4. **Does `EXPOSE 5000` open the port to the laptop?** Answer: no. It is only a label. `-p 5000:5000` opens it.
5. **Why `--host=0.0.0.0`?** Answer: so the app accepts visitors from outside the box. With 127.0.0.1 it only listens inside the box.
6. **What does the dot at the end of `docker build -t coop-app .` mean?** Answer: use the current folder (the one with the Dockerfile and the app).
7. **Why is `orders.db` in `.dockerignore`?** Answer: so our old test orders are not packed into the image; also `.env` so passwords are never packed.
8. **We removed the container and the orders disappeared. How do we keep them?** Answer: keep the database file in a volume (or use a database in its own container with a volume, as in session 7).

## Practice / homework

- Write the 7 Dockerfile lines from memory on paper. Under each, write one sentence in your own language.
- Change the Dockerfile so the app uses door 8000 inside the box. What else must change? (Answer: `EXPOSE 8000`, `--port=8000` in CMD, and run with `-p 5000:8000` or `-p 8000:8000`.)
- Read the [Compose Project Build Card](../handouts/compose-project-build-card.md) section 1 before next session.

## Trainer tips

- **No internet in class?** `RUN pip install` needs internet. Build `coop-app` on the trainer machine beforehand, `docker save -o coop-app.tar coop-app`, and give it by USB: `docker load -i coop-app.tar`. Learners still write the Dockerfile and do the paper-strip game, then run the loaded image (Step 6 onwards).
- The file must be called `Dockerfile` with no extension. This is the most common problem on Windows. `ls` shows the real name.
- If the build fails at `pip install`, the error is usually "could not connect": no internet, or the bundle has run out.
- Do not show `debug=True` inside containers. The Dockerfile's `flask ... run` starts with debug off, which is safer.
- The Flask warning "This is a development server" is normal. For a real public website, people use a production server program (like gunicorn). That is beyond this course; mention it only if asked.
- `python:3.12-slim` is much bigger than `alpine` (check its size on its Docker Hub page or with `docker images`); the first build takes the longest. Pre-load the image by USB.
