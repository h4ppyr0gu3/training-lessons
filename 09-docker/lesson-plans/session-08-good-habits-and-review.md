# Session 8: Good Habits and Final Review

**Time:** 90 minutes · **Computer needed:** Yes · **Internet:** Helpful for looking at Docker Hub pages (print them if there is none) · **Handouts:** [Docker Cheat Sheet](../handouts/docker-cheat-sheet.md), [Docker Words and Pictures](../handouts/docker-words-and-pictures.md), [Compose Project Build Card](../handouts/compose-project-build-card.md)

## Objectives

By the end, learners can:
- Choose images carefully: official or verified images, read the image page, avoid random images. **(DK8)**
- Keep images small: `slim`/`alpine` bases, `.dockerignore`, `--no-cache-dir`. **(DK8)**
- Show why passwords must never go inside an image, and keep them in `.env` (and out of Git with `.gitignore`). **(DK8, DK6)**
- Avoid opening database ports to the network or the internet. **(DK8)**
- Check disk use and clean up safely: `docker system df`, `docker container prune`, `docker image prune`, `docker volume prune`, and know what `docker system prune` removes. **(DK3, DK8)**
- Complete the final practical tasks for the topic, including the topic check (DK7). **(DK1-DK8)**

## Materials

- Laptops with Docker and the `coop-project` folder from session 7.
- Printed screenshots (or live pages) of two Docker Hub pages: the official `nginx` image page and an unknown image with no description, few details and no badge (make up a name on paper; do **not** pull a random image to show this).
- 7 "habit cards" on paper (one habit each, see below) and 7 "story cards" (one mistake each).
- The tick-sheet from the [overview](00-overview.md), section 8, one copy per learner, and the topic check steps from section 7.

## Timed plan

| Time | Activity |
|---|---|
| 0-10 min | Card game: match each mistake story to a good habit |
| 10-25 min | Habit 1: choosing images (read two Docker Hub pages) |
| 25-40 min | Habit 2-3: passwords never in images (see it happen), `.env` and `.gitignore` |
| 40-50 min | Habit 4-5: small images; do not open database doors |
| 50-60 min | Habit 6: cleaning up safely |
| 60-85 min | Final practical tasks (stations) |
| 85-90 min | Close: what comes next (AI and Drones) |

## Trainer script

**Opening (minute 0):**

> "A good farmer does not only know how to plant. She also knows good habits: buy seed from a trusted shop, keep the store room locked, clean the tools after use. Docker is the same. Today we learn the good habits, then you show me everything you can do."

**Habit 1: choose images carefully (minute 10):**

> "Anybody can put an image on Docker Hub, like anybody can sell seed at the roadside. Some seed is good. Some is old, or mixed with weeds, or even poisoned. If you run a bad image, it runs on **your** laptop, with your files nearby.
>
> So we buy from trusted sellers. On Docker Hub look for the badges **Docker Official Image** or **Verified Publisher**. Read the page: who made it, when it was last updated, how to use it. If a stranger in a WhatsApp group says 'run this image, it is free money' or 'it makes your laptop faster', do **not** run it."

**Habit 2: never put passwords inside an image (minute 25):**

> "An image is like a sealed container that we send to many people. If a password is packed inside, **everyone who gets the box gets the password**. And it cannot be taken out later: it stays in the layers. Let me show you."

**Habit 3: `.env` and `.gitignore`:**

> "Passwords go in the sealed envelope `.env`, which stays on our computer. `.dockerignore` stops it going into an image. `.gitignore` stops it going onto GitHub (topic 08 showed GitHub Pages). We share `.env.example`, which has the **names** of the settings but fake values."

**Habit 4: keep images small (minute 40):**

> "Every megabyte in an image costs data bundle to download and space on the laptop. Start from small bases (`slim` or `alpine`), do not pack rubbish (`.dockerignore`), and throw away packaging (`--no-cache-dir`). A small box travels faster on a slow road."

**Habit 5: do not open database doors:**

> "In session 7, `db` had no `ports:`. Only the web app talks to the database. If you open 5432 on a laptop or server that is on the internet, strangers can knock on your database's door all day, trying passwords. Open only the doors visitors really need: usually only the website's door."

**Habit 6: clean up, carefully (minute 50):**

> "Old boxes and recipes fill the laptop's store. We clean up, but carefully: like clearing the store, first check what is rubbish and what is this season's seed."

## Hands-on activity (step by step)

Roles: Driver, Navigator, Checker. Swap every step.

**Step 1: Card game (minute 0)**

Give each group 7 story cards and 7 habit cards. Match them.

| Story card (mistake) | Habit card |
|---|---|
| "Juma ran an image a stranger sent on WhatsApp. His laptop became very slow and full of strange programs." | Use official or verified images; read the page |
| "Amina put the database password in the Dockerfile and shared the image with the co-op in the next village." | Never put passwords in images |
| "Grace put her `.env` file on GitHub with the project." | `.env` in `.gitignore`; share only `.env.example` |
| "Peter's image was so big it used his whole bundle to download." | Small base images, `.dockerignore`, `--no-cache-dir` |
| "Mary opened port 5432 on the co-op's internet server. Strangers kept trying passwords." | Only open the ports visitors need |
| "Joseph's laptop disk was full of old stopped containers and images." | Check with `docker system df`; clean up |
| "Rose ran `docker compose down -v` and lost all the orders." | Know which commands delete data; think before pressing Enter |

**Step 2: Read two image pages (minute 10)**

Look at the official `nginx` page on Docker Hub (live or printed). Groups find and write down:
1. The badge (Docker Official Image).
2. The tags available (e.g. `alpine`), and what "alpine" means (a smaller version).
3. How to run it (the page shows examples with `-p` and `-v`, just like we did).

Then look at the paper example of an unknown image: no badge, no description, no source. Ask: "Would you run this on the co-op's laptop?" (No.)

**Step 3: See a password leak out of an image (minute 25)**

Make a test folder anywhere (not inside `coop-project`) called `badbox`, with one file named `Dockerfile`:
```dockerfile
FROM alpine:3
ENV DB_PASSWORD=my-secret-123
```
In the terminal, inside the folder that **contains** `badbox`:
```
docker build -t badbox badbox
docker image inspect --format "{{.Config.Env}}" badbox
```
Output:
```
[PATH=/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin DB_PASSWORD=my-secret-123]
```
And:
```
docker history badbox
```
The line `ENV DB_PASSWORD=my-secret-123` is right there. Anyone who gets this image can read it. Remove it:
```
docker rmi badbox
```

**Step 4: Check our project follows the rules**

In `coop-project`:
1. Open `coop-app/Dockerfile`: no password. Good.
2. Open `coop-app/.dockerignore`: `.env` is listed. Good.
3. Open `.gitignore`: `.env` is listed. Good.
4. Open `coop-app/app.py`: passwords come from `os.environ[...]`. Good.
5. Open `compose.yaml`: passwords are `${...}` from `.env`. `db` has no `ports:`. Good.

**Step 5: Small images (minute 40)**
```
docker images
```
Find `alpine`, `nginx` (alpine tag), `python` (slim) and `coop-project-web`. Write down their sizes from **your** screen and compare. Discuss: "Which would be quickest to send to the next village on a slow connection?" If you have both `postgres:16` and `postgres:16-alpine` (only the trainer, do not download extra images on a bundle), compare them.

**Step 6: Clean up safely (minute 50)**

First, look:
```
docker system df
```
You see how much space images, containers and volumes use, and how much could be freed ("RECLAIMABLE").

Remove only **stopped containers**:
```
docker container prune
```
Docker asks `Are you sure you want to continue? [y/N]`. Read the question aloud, then type `y`.

Remove only **dangling images** (old layers with no name, left over from rebuilding):
```
docker image prune
```
Again, read the question, then `y`.

Remove only **unnamed volumes that no box uses** (the long random names PostgreSQL made when we gave it no `-v`, session 5):
```
docker volume ls
docker volume prune
```
Read the question, then `y`. Named store rooms like `coopdata` or `coop-project_dbdata` are **not** removed by this command (`docker volume prune -a` would remove them too if no box uses them: never on a shared laptop).

Know this one, but **do not run it on a shared class laptop**:
```
docker system prune
```
It removes all stopped containers, unused networks, dangling images and build cache in one go. With `-a` it also removes **every image not used by a container**, so the whole class must download them again. Unnamed volumes are only removed with `--volumes`, which deletes their data. On a shared laptop, ask the trainer first.

## Final practical tasks (minute 60-85)

Set up 4 stations. Each learner visits as many as time allows; the trainer ticks the tick-sheet from the [overview](00-overview.md) section 8. The group may help with typing, but the learner explains.

| Station | Task | Learner shows / says |
|---|---|---|
| A. Boxes | Start `nginx:alpine` in the background named `test`, list it, read its logs, stop and remove it | `docker run -d --name test nginx:alpine`, `docker ps`, `docker logs test`, `docker stop test`, `docker rm test` |
| B. Ports and website | Serve `farm-site` on 8080 and open it on a phone | The `-p 8080:80 -v ...` command; "laptop first, container second"; the laptop IP on the phone |
| C. Volumes | Explain with the tin, or show with PostgreSQL, that data survives a removed container | The `-v coopdata:/var/lib/postgresql/data` command, or the role-play |
| D. Compose (the topic check, DK7) | Start `coop-project`, place an order with a photo, find the order in `psql` and the photo in the bucket, then `down`, `up -d` and show both are still there | `docker compose up -d --build`, `docker compose exec db psql ...`, RustFS console (`localhost:9001`) or the **view** link; `docker compose down` (not `-v`), `docker compose up -d`; "the data is in the volumes" |

Everyone, at any station: explain image vs container with the shipping story (DK1, DK2), say how a container differs from a virtual machine (a flat vs a whole house), and name 3 good habits (DK8).

Paper fallback: station A and B commands written on a paper terminal with the expected output; station C with tins and boxes; station D by reading `compose.yaml` aloud and drawing the market.

## Check for understanding (with answers)

1. **How do you know an image on Docker Hub is from a trusted source?** Answer: it has the Docker Official Image or Verified Publisher badge; the page explains who made it and how to use it.
2. **Why should a password never go in a Dockerfile?** Answer: it is stored in the image; anyone with the image can read it (`docker history`, `docker image inspect`).
3. **Where do passwords go instead?** Answer: in a `.env` file, kept out of images (`.dockerignore`) and out of Git (`.gitignore`).
4. **Name two ways to keep images small.** Answer: small bases like `slim`/`alpine`; `.dockerignore`; `--no-cache-dir` with pip.
5. **Should the database have `ports: - "5432:5432"` on a server on the internet?** Answer: no. Only open the doors visitors need; the web app reaches the database inside Docker's network.
6. **Which command shows how much space Docker uses?** Answer: `docker system df`.
7. **What is the danger of `docker system prune -a` on a shared laptop?** Answer: it removes all unused images; everyone must download them again.
8. **What deletes your data: `docker compose down` or `docker compose down -v`?** Answer: `down -v`.

## Practice / homework

- Write the 6 good habits in your own language on one page and stick it near the class laptop.
- Teach a friend or family member the shipping-container story and the image vs container difference.
- Bring one question about the co-op system for the next topic (AI): for example, "Could a box look at our crop photos and tell if the leaves are sick?"

## Trainer tips

- Never pull an unknown image in class to "show a bad one". Use a paper example.
- Keep the `badbox` demo short and remove the image at the end.
- Before closing the topic, decide with the class whether to keep the `coop-project` volumes. If the laptops are shared with another class, run `docker compose down -v` at the very end, so the next class starts clean and no one's test data (names, phone numbers) is left behind.
- Link forward: "In AI, we train models on many photos. Those photos could live in a bucket just like ours. In Drones, the photos a drone takes over a farm could flow into a system like the one we built."
