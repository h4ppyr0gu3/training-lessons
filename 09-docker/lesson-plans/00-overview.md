# 09 Docker: Course Overview (Trainer)

**Teach after:** 07 Internet and 08 Websites. Learners must know ports (07) and have built the farm website and the small Flask app (08).

**Big idea for learners:** *A container is a sealed box that holds a program and everything it needs. Any box fits any ship, lorry or port. So a program in a container runs the same on any computer.*

**Sessions:** 8 sessions of 75-90 minutes (about 11 hours), the same as the plan in [LEARNING-PLAN.md](../../LEARNING-PLAN.md) (topic 9). Add a practice session each week with no new material.

## 1. Outcomes and where they are taught

The codes come from [LEARNING-PLAN.md](../../LEARNING-PLAN.md), topic 9. Every session file lists the codes it teaches.

| Code | Learners can... | Taught in | Checked in |
|---|---|---|---|
| DK1 | Explain "it works on my computer" and how containers fix it (the shipping-container comparison) | 1, (6) | 1 check; final task 1 |
| DK2 | Explain image vs container, and where images come from (registries) | 1, 2, 3 | 1-3 checks; final task 1 |
| DK3 | Run and manage containers: `run`, `ps`, `images`, `stop`, `rm`, `logs`, `exec` | 2, 3 | 3 check; final task 2 |
| DK4 | Publish a port (`-p 8080:80`) and serve their own website with nginx | 4 | 4 check; final task 3 |
| DK5 | Keep data safe with volumes (`-v`) when a container is deleted | 5, 7 | 5 check; final tasks 4 and 6 |
| DK6 | Write a `Dockerfile` for their Python app, and pass settings with environment variables / `.env` | 5 (`-e`), 6 (Dockerfile), 7 (`.env`) | 6 check; final task 5 |
| DK7 | Start web app + PostgreSQL + an S3 storage server together with `docker compose` | 7 | 7 check; final task 6 (the topic check) |
| DK8 | Explain containers vs virtual machines, and follow good habits (trusted images, no passwords in images) | 1 (VM), 8 (habits) | 1 and 8 checks; final task 7 |

**Big idea in one sentence per outcome (for the flip chart):** DK1 box with everything inside; DK2 recipe and meal; DK3 look after your boxes; DK4 laptop first, container second; DK5 the store room survives; DK6 the recipe and the delivery note; DK7 one plan, three boxes; DK8 a flat, not a house, and buy seed from trusted sellers.

## 2. Sessions

| # | Session | Main idea | Outcomes | Computer needed? |
|---|---|---|---|---|
| 1 | [Why Containers?](session-01-why-containers.md) | "It works on my computer"; shipping containers; image vs container; registries; VM vs container | DK1, DK2, DK8 | No (role-play), short demo |
| 2 | [Installing Docker and Hello World](session-02-installing-docker-and-hello-world.md) | Install, `docker --version`, `docker run hello-world` | DK2, DK3 | Yes |
| 3 | [Images and Containers](session-03-images-and-containers.md) | `images`, `ps`, `run -d`, `logs`, `exec`, `stop`, `rm`, `rmi` | DK2, DK3 | Yes |
| 4 | [Ports: Serving Your Website](session-04-ports-and-serving-your-website.md) | `-p 8080:80`, nginx, serve `farm-site/`, open on a phone | DK4 | Yes |
| 5 | [Volumes and Environment Variables](session-05-volumes-and-environment-variables.md) | Data that survives; `-v`, `-e`, PostgreSQL in a container | DK5, DK6 | Yes |
| 6 | [Writing a Dockerfile](session-06-writing-a-dockerfile.md) | Pack the Flask co-op app into an image | DK6, DK1 | Yes |
| 7 | [Compose: The Whole Course in One Command](session-07-compose-the-whole-course.md) | Web + PostgreSQL + RustFS with `compose.yaml` and `.env` | DK7, DK5, DK6 | Yes |
| 8 | [Good Habits and Final Review](session-08-good-habits-and-review.md) | Safe images, small images, no passwords in images, clean up, final task | DK8 (and review of all) | Yes |

Each session is **75 to 90 minutes**. If learners are slow, split a session into two. It is better to repeat than to rush. Session 7 is the one most often split (typing the files, then running them).

Suggested pace: 2 sessions per week, so about 4 weeks.

**Videos:** 9.1-9.7, scripts in [video-scripts.md](../videos/video-scripts.md). Show each one at the start of its session and send it home for the week.

| Video | Use in session |
|---|---|
| 9.1 "It works on my computer" | 1 |
| 9.2 Images and containers | 1 (end) or 2 (start) |
| 9.3 First commands | 2 and 3 |
| 9.4 Ports | 4 |
| 9.5 Volumes: keeping data | 5 |
| 9.6 Your own image | 6 |
| 9.7 Compose: the whole system | 7 |

## 3. Prerequisites

- **02 Programming:** can use the terminal (PR11): open it, read the prompt, `pwd`, `ls` / `dir`, `mkdir`, `cd`, `cd ..`, and run a program by typing its name (Programming [session 6](../../02-programming/lesson-plans/session-06-the-terminal.md); keep the [Terminal Cheat Sheet](../../02-programming/handouts/terminal-cheat-sheet.md) to hand).
- **07 Internet:** knows that a port is a numbered door (IN6: 80, 443, 5432, 9000), and that `localhost` / `127.0.0.1` means "this same computer". Revise with [Internet Words and Pictures](../../07-internet/handouts/internet-words-and-pictures.md).
- **08 Websites (WB7-WB8):** has the `farm-site/` folder (index.html, style.css, script.js, images/maize.jpg) and the `coop-app/` Flask folder (`app.py`, `requirements.txt`). See [Farm Site Build Card](../../08-websites/handouts/farm-site-build-card.md) and [Flask Co-op App Build Card](../../08-websites/handouts/flask-coop-app-build-card.md). If a group lost their files, give them the trainer's copy on USB.
- **04 Databases and 05 Storage Buckets:** has used PostgreSQL (`psql`, `CREATE TABLE`, `SELECT`) and RustFS (buckets, keys, the web console on port 9001, the S3 door on port 9000).

## 4. Materials and equipment

Free tools first. Docker Engine and Docker Compose are free and open source. Docker Desktop is free for personal use, education and small businesses, but larger companies must pay: **check the current Docker Desktop licence terms** before installing it in an organisation.

| Item | How many | Notes |
|---|---|---|
| Laptops | 1 per 3-4 learners | 64-bit, with virtualisation turned on in the BIOS/UEFI. 8 GB RAM for Docker (see "Low-RAM laptops" below) |
| Docker | On every laptop that can run it | Windows/Mac: Docker Desktop (Windows needs WSL2). Linux: Docker Engine + Compose plugin. **Always follow the current official instructions at docs.docker.com**; they change |
| A text editor | Every laptop | Any plain-text editor from topic 08 (VS Code also works) |
| Trainer laptop + projector (or big TV) | 1 | Needed for the low-RAM fallback and for demos |
| Wi-Fi router (no internet needed) | 1 | So phones can open the website from a laptop in sessions 4 and 7 |
| USB sticks (8 GB or more) | 2-3 | To carry saved images (`.tar` files) and project folders |
| Learners' Android phones | Some | Sessions 4 and 7: open the website from a phone |
| Printed handouts | 1 set per learner | See section 6 |
| Cardboard boxes (shoe boxes), markers, string, 2 tins with lids | 6-10 boxes | Role-play containers, ports and volumes |
| Paper cards and sticky notes | Plenty | Paper "terminal" for fallback activities |
| Tick-sheet (section 8) | 1 per learner | Printed |

### Low-RAM laptops (read this before you plan)

Docker Desktop needs a fair amount of memory (it runs a small Linux virtual machine underneath). **Check the current system requirements on docs.docker.com.** In practice, laptops with little RAM (for example 4 GB) will be slow or may not cope, especially in session 7, which runs three containers together. Linux laptops with Docker Engine need much less, because there is no extra virtual machine.

**Fallback plan:**
1. The trainer runs everything on **one good machine**, projected on the wall.
2. Learners **type along on paper**: each group has a "paper terminal" sheet. They write the command they think comes next; the trainer runs it; groups compare.
3. Learners still do the **role-plays** (boxes, ships, ports, tins), which teach the ideas without any computer.
4. If one or two learner laptops can run Docker, groups take turns at those, 10 minutes each, with a printed task card.
5. A Linux laptop (even an older one) with Docker Engine is often enough for a group station.

### Preparing for slow or no internet

Images are big downloads. **Pull every image once, where internet is good, and carry them by USB.**

On the trainer machine (with internet):
```
docker pull hello-world
docker pull alpine:3
docker pull nginx:alpine
docker pull postgres:16-alpine
docker pull python:3.12-slim
docker pull rustfs/rustfs:1.1.0
docker save -o course-images.tar hello-world alpine:3 nginx:alpine postgres:16-alpine python:3.12-slim rustfs/rustfs:1.1.0
```
Copy `course-images.tar` to a USB stick. On each learner laptop:
```
docker load -i course-images.tar
docker images
```

Notes:
- Building the co-op app (sessions 6 and 7) runs `pip install`, which **needs internet**. If you have none in class, build the images beforehand on the trainer machine and save them too: `docker save -o coop-images.tar coop-app coop-project-web`. Then learners `docker load` them and skip the build step (they still read and discuss the Dockerfile).
- Images are made for a type of processor. `docker pull` fetches the right one for the machine it runs on, and `docker save` keeps only that one. Images saved on a normal Intel/AMD laptop will **not** run on a Mac with Apple chips (M1, M2...) or another ARM computer, and the other way round. Save images on the same kind of machine as the learners use.

### The storage server: RustFS (same as topic 05)

Topic 05 teaches **RustFS**, a free S3-compatible storage server (Apache-2.0 licence). Its official Docker image is **`rustfs/rustfs`** on Docker Hub. When these plans were tested (December 2026), the tag `1.1.0` was the same image as `latest`; we pin `1.1.0` so every laptop runs the same version as topic 05. It runs as a normal (non-root) user inside the box, keeps its files in `/data`, uses door **9000** for programs (S3) and **9001** for the web console. The keys come from two delivery notes, `RUSTFS_ACCESS_KEY` and `RUSTFS_SECRET_KEY` (without them it uses `rustfsadmin` / `rustfsadmin`), and `RUSTFS_CONSOLE_ENABLE=true` switches the console on.

To try it by itself (session 4 or 7, trainer demo):
```
docker run -d --name trystore -p 9000:9000 -p 9001:9001 -e RUSTFS_ACCESS_KEY=coopadmin -e RUSTFS_SECRET_KEY=practice-only-123 -e RUSTFS_CONSOLE_ENABLE=true -v trydata:/data rustfs/rustfs:1.1.0
```
Open `http://localhost:9001` and log in with the two keys. Clean up with `docker rm -f trystore` and `docker volume rm trydata`.

**Before class, check** that `docker pull rustfs/rustfs:1.1.0` still works and read the image's Docker Hub page for changed settings. If a newer version is out, use the same version as topic 05.

**Alternatives** (only if RustFS will not run on your laptops; the app code does not change, because it speaks plain S3; only the `storage:` part of `compose.yaml` and the key names change):
- **Garage** (`dxflrs/garage`) or **SeaweedFS** (`chrislusf/seaweedfs`): free, open-source, S3-compatible. Setup is different (Garage needs a small settings file and a layout step), so test it at home first.
- **MinIO:** MinIO's free downloads and Docker Hub images were withdrawn in 2026 (see topic 05). A copy you already have still works for offline practice, but it will get no fixes. Earlier versions of these plans used `cgr.dev/chainguard/minio`; we no longer teach it, so the course uses one storage server everywhere.

## 5. Port numbers used in this topic

| Port on the laptop | Goes to | Session |
|---|---|---|
| 8080, 8081 (8090 homework) | nginx door 80 | 4 |
| 5000 | Flask app door 5000 | 6, 7 |
| 9000 | RustFS S3 door (programs) | 7 |
| 9001 | RustFS web console (people) | 7 |
| (none) | PostgreSQL 5432: not opened to the laptop on purpose | 5, 7 |

If any left-hand number is already in use on a laptop (`port is already allocated`), change **only the left number** (e.g. `5050:5000`, `9100:9000`, `9101:9001`) and open the new number in the browser. On a Mac, 5000 is often taken by AirPlay Receiver. On a laptop that already runs other servers (a trainer's own laptop, for example), 5000 or 9000 may be taken too: check with `docker ps` and pick free numbers.

## 6. Handouts for learners

| Handout | Use in sessions |
|---|---|
| [Docker Words and Pictures](../handouts/docker-words-and-pictures.md) | 1-8 (keep for all) |
| [Docker Cheat Sheet](../handouts/docker-cheat-sheet.md) | 2-8 |
| [Compose Project Build Card](../handouts/compose-project-build-card.md) | 6, 7, 8 and homework |
| [Internet Words and Pictures](../../07-internet/handouts/internet-words-and-pictures.md) (topic 07) | 4 (ports) |
| [Flask Co-op App Build Card](../../08-websites/handouts/flask-coop-app-build-card.md) (topic 08) | 6 |

## 7. How we check (practical, no written exams)

**The topic check (from the plan, DK7 with DK5):** learners start the course's three-part system with `docker compose up`. They add a record through the website, upload a photo, delete and restart the containers, and show that the data and photo are still there.

Step by step, the learner (the group may help with typing; the learner says what each step does):
1. In `coop-project`, runs `docker compose up -d --build` and shows three services `Up` with `docker compose ps`.
2. Opens `http://localhost:5000` and places an order **with a photo**.
3. Shows the order in PostgreSQL: `docker compose exec db psql -U coop -d coop -c "SELECT id, name, product, kg, photo FROM orders;"`, and the photo in the RustFS console (`http://localhost:9001`, bucket `produce-photos`) or through the **view** link.
4. Deletes the containers with `docker compose down` and shows with `docker compose ps` that no boxes are running.
5. Starts again with `docker compose up -d`, opens `/orders`, and shows the same order and clicks **view** to show the same photo.
6. Says why it survived ("the data is in the volumes `dbdata` and `photodata`") and which command would have deleted it (`docker compose down -v`).

**Other practical tasks** (sessions 1-8; tick as they happen):

| # | Task | Codes | Pass if the learner... |
|---|---|---|---|
| 1 | Explain containers | DK1, DK2 | Uses the shipping-container story to explain why a container runs the same everywhere, and says which is the image and which is the container, and where images come from (a registry such as Docker Hub) |
| 2 | Look after containers | DK3 | Runs `docker run hello-world` and points to "Hello from Docker!"; starts `nginx:alpine` in the background with a name, shows it with `docker ps`, reads its logs, goes inside with `exec`, stops it, removes it |
| 3 | Ports and their website | DK4 | Runs nginx with `-p 8080:80`, says which number is the laptop's door and which is the container's, serves their own `farm-site/` and opens it on a phone using the laptop's IP address |
| 4 | Volumes | DK5 | Creates a table in a PostgreSQL container, deletes the container, starts a new one with the same volume and shows the data is still there |
| 5 | Dockerfile and settings | DK6 | Reads each line of the co-op app Dockerfile aloud and says what it does; builds and runs the image; explains `-e` and the `.env` file |
| 6 | Compose (the topic check above) | DK7, DK5 | All six steps above |
| 7 | VM and good habits | DK8 | Explains a container vs a virtual machine (flat vs house) and names three good habits (official images, no passwords in images, use `.env`, keep images small, open only needed ports, clean up carefully) |

Learners who only did the paper fallback are assessed on tasks 1, 3 (explain only, with the gate drawing), 4 (explain with boxes and tins) and 7, plus reading the Dockerfile and `compose.yaml` aloud and drawing the market-day picture of the topic check.

## 8. Tick-sheet (print one per learner)

Learner: ______________________ Group: ______ Laptop / paper: ______

| Code | What the learner showed | Session | Date | Tick |
|---|---|---|---|---|
| DK1 | Told "it works on my computer" and the shipping-container fix in own words | 1 | | ☐ |
| DK2 | Said which is the image (recipe) and which is the container (running box); explained a registry / pull | 1-3 | | ☐ |
| DK3 | `run`, `ps`, `ps -a`, `images`, `logs`, `exec`, `stop`, `rm` on own laptop (or paper terminal) | 2-3 | | ☐ |
| DK4 | `-p 8080:80` ("laptop first"); own farm site in the browser and on a phone | 4 | | ☐ |
| DK5 | Data survived a removed container thanks to a volume | 5, 7 | | ☐ |
| DK6 | Read the Dockerfile line by line; built and ran it; used `-e` and `.env` | 5-7 | | ☐ |
| DK7 | **Topic check:** compose up, order + photo, down, up, data and photo still there | 7-8 | | ☐ |
| DK8 | Flat vs house; three good habits | 1, 8 | | ☐ |

Trainer note (what to repeat): ______________________________________________

## 9. Common difficulties

| Difficulty | What to do |
|---|---|
| Docker Desktop will not start on Windows | Check virtualisation is on in the BIOS/UEFI. Check WSL2 is installed: in PowerShell run `wsl --status`. If missing, run `wsl --install` in PowerShell **as Administrator** and restart. Follow the current docs.docker.com steps |
| `permission denied ... docker.sock` on Linux | The user is not in the `docker` group. Either use `sudo docker ...` or add the user (session 2) and **log out and in again** |
| `Cannot connect to the Docker daemon` | Docker is not running. Windows/Mac: open Docker Desktop and wait until it says it is running. Linux: `sudo systemctl start docker` |
| `port is already allocated` / `address already in use` | Something else is using that door on the laptop. Use another left-hand number, e.g. `-p 8081:80`. On a Mac, port 5000 is often used by AirPlay Receiver: use `-p 5050:5000`. See section 5 |
| `Conflict. The container name "/farmweb" is already in use` | An old container has that name. `docker rm -f farmweb`, then run again |
| Mixing up the two numbers in `-p 8080:80` | Always say: "**laptop first, container second**". Left = outside gate, right = inside door |
| Website shows "Welcome to nginx!" instead of their page | The `-v` folder path is wrong, or they were not in the right folder. Run `pwd` (or `Get-Location` in PowerShell) and check `farm-site` is there |
| Typing mistakes in long commands | Use the cheat sheet. Copy the command onto paper first. Use the Up arrow to bring back the last command and fix it |
| Learners think deleting a container deletes the image | Use the boxes: the design (image) is still in the book; only one box was thrown away |
| Learners lose data and do not know why | Remind them: data inside a container dies with the container. Data in a volume lives on |
| `docker volume ls` shows long random names | Some images (like `postgres`) make an unnamed volume when you give no `-v`. They fill the disk slowly. Remove them in session 8 with `docker volume prune` (it removes only unnamed volumes that no box uses), or remove a box with its unnamed volume using `docker rm -f -v name` |
| Slow downloads | Use the USB `docker load` plan above. Never let 10 laptops pull the same image over one mobile bundle |
| `docker compose` not found | Old installs used `docker-compose` (with a dash). Install the current Compose plugin from docs.docker.com, so `docker compose` (with a space) works |
| Storage box keeps restarting, or the web app keeps "Waiting for db and storage" | Read `docker compose logs storage`. Check the `.env` keys (letters, numbers and dashes; the secret key at least 8 characters) and that the `rustfs/rustfs` image was pulled |
