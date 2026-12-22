# Session 2: Installing Docker and Hello World

**Time:** 90 minutes · **Computer needed:** Yes · **Internet:** Needed for installing (or use installers and images copied by USB) · **Handouts:** [Docker Cheat Sheet](../handouts/docker-cheat-sheet.md), [Docker Words and Pictures](../handouts/docker-words-and-pictures.md)

## Objectives

By the end, learners can:
- Say which Docker to install: Docker Desktop (Windows, Mac) or Docker Engine (Linux).
- Open a terminal and check Docker with `docker --version`. **(DK3)**
- Run `docker run hello-world` and explain the 4 steps in its message, including the **pull** from the registry. **(DK2, DK3)**
- List images and containers with `docker images` and `docker ps -a`. **(DK3)**
- Explain what "the Docker daemon" is (the worker that does the jobs) and "the Docker client" (the person giving orders). **(DK2)**

## Materials

- Laptops, 1 per 3-4 learners. Check RAM and the current Docker system requirements first (see [overview](00-overview.md)).
- **Before class**, the trainer downloads:
  - Docker Desktop installer for Windows (and for Mac if any) from the official Docker website.
  - The `hello-world` image saved to USB: `docker save -o hello.tar hello-world` (on a machine with internet).
- Printed copies of the current official install steps from **docs.docker.com** for each type of laptop you have. These steps change, so print them fresh.
- Flip chart drawing: "Client (you giving orders) → Daemon (the worker) → Registry (the depot)".
- Video 9.3 "First commands" (first half: hello-world), see [video scripts](../videos/video-scripts.md).

## Timed plan

| Time | Activity |
|---|---|
| 0-10 min | Recap session 1 with the boxes; open a terminal on each laptop |
| 10-40 min | Install or check Docker (trainer has pre-installed where possible) |
| 40-60 min | `docker --version`, `docker run hello-world`, read the message together |
| 60-70 min | Role-play: client, daemon, registry |
| 70-80 min | Run hello-world again: why is it faster? |
| 80-90 min | Check for understanding, homework |

## Trainer script

**Recap and terminal (minute 0):**

> "Last time: the image is the recipe, the container is the running box, Docker Hub is the depot. Today we install Docker, the 'ship' that carries the boxes, and we run our first box.
>
> We talk to Docker by typing in the **terminal**, the black window where we type commands. You used it in topic 02 (`cd`, `ls`, running Python) and in topic 07 for `ping`. Open it now."

- Windows: press the Windows key, type `powershell`, press Enter.
- Mac: press Cmd+Space, type `terminal`, press Enter.
- Linux: press Ctrl+Alt+T.

**Which Docker?**

> "On Windows and Mac we install **Docker Desktop**. It is an app with a window, and it also gives us the `docker` command. On Windows it needs a part called **WSL2**, which lets Windows run Linux programs, because most containers are Linux boxes.
>
> On Linux we install **Docker Engine**. No window, just the command. It is lighter and needs less memory.
>
> Install steps change from time to time. Always follow the **current official instructions at docs.docker.com**. Never install Docker from a random website or a forwarded file."

**Client and daemon:**

> "When you type `docker run`, two parts work. The `docker` command you type is the **client**: like you sending an order by SMS. The **daemon** is a worker that runs in the background, always waiting for orders. It does the real work: fetching images, starting boxes. The daemon fetches images from the **registry**, the depot."

## Hands-on activity (step by step)

Roles: **Driver** (types), **Navigator** (reads from the sheet), **Checker** (checks spaces, spelling and hyphens). Swap every step.

**Step 1: Install or check Docker (minutes 10-40)**

If the trainer pre-installed Docker, go straight to Step 2. Otherwise:

*Windows 10/11 (Docker Desktop):*
1. Open PowerShell **as Administrator** (right-click PowerShell → "Run as administrator").
2. Check WSL:
   ```
   wsl --status
   ```
   If it says WSL is not installed, run:
   ```
   wsl --install
   ```
   Restart the laptop when it asks.
3. Run the Docker Desktop installer from the USB stick. Keep the option to **use WSL 2** ticked.
4. Restart if asked. Open **Docker Desktop** from the Start menu. Read the licence screen together and accept only if it fits your use (it is free for personal use, education and small businesses; check the current terms). You can skip signing in.
5. Wait until Docker Desktop says the engine is **running** (bottom-left of its window).

*Mac (Docker Desktop):*
1. Check the chip: Apple menu → About This Mac. "Apple M1/M2/M3..." needs the **Apple silicon** installer; "Intel" needs the **Intel** installer.
2. Open the `.dmg`, drag Docker to Applications, open Docker, wait until it says it is running.

*Linux (Docker Engine):*
1. Follow the steps for your system (Ubuntu, Debian, Fedora...) at **docs.docker.com/engine/install/**. Install the `docker-ce` packages **and** the `docker-compose-plugin` (we need it in session 7).
2. Check the service is running:
   ```
   sudo systemctl status docker
   ```
   Look for `active (running)`. Press `q` to leave.
3. Optional, so you do not need `sudo` every time:
   ```
   sudo usermod -aG docker $USER
   ```
   Then **log out and log in again** (or restart). Trainer, say clearly: "Being in the `docker` group gives this user the same power as the computer's administrator (root). Only do this for the person who owns the laptop." On a shared laptop it is fine to keep typing `sudo docker ...` instead.

**Step 2: Check the version (minute 40)**

Type exactly (small letters, two dashes):
```
docker --version
```
You see something like:
```
Docker version 29.x.x, build xxxxxxx
```
(The numbers will be different. Any version is fine.)

If you see `command not found` or `not recognized`: Docker is not installed, or Docker Desktop is not open yet.

**Step 3: Run the first container**

If there is no internet, first load the image from USB (change `E:` to your USB drive letter, or the USB path on Mac/Linux):
```
docker load -i E:\hello.tar
```
Now type:
```
docker run hello-world
```
The first time, Docker downloads the image, then you see (shortened):
```
Unable to find image 'hello-world:latest' locally
latest: Pulling from library/hello-world
...
Status: Downloaded newer image for hello-world:latest

Hello from Docker!
This message shows that your installation appears to be working correctly.

To generate this message, Docker took the following steps:
 1. The Docker client contacted the Docker daemon.
 2. The Docker daemon pulled the "hello-world" image from the Docker Hub.
    (amd64)
 3. The Docker daemon created a new container from that image which runs the
    executable that produces the output you are currently reading.
 4. The Docker daemon streamed that output to the Docker client, which sent it
    to your terminal.
...
```
If you loaded from USB, the `Unable to find`, `Pulling` and `Status` lines are missing, because the image was already on the shelf. The `(amd64)` line names the type of processor; on an Apple-chip Mac or another ARM computer it says `(arm64v8)`.

**Step 4: Read the message together**

The Navigator reads each numbered step aloud. The group says it in their own words and writes it next to the drawing on the flip chart:

| Docker says | In our words |
|---|---|
| 1. The client contacted the daemon | I gave the order; the worker heard it |
| 2. The daemon pulled the image from Docker Hub | The worker fetched the recipe from the depot |
| 3. It created a new container from that image | The worker made a box from the recipe and ran it |
| 4. The output was sent to your terminal | The box's message came back to my screen |

**Step 5: Run it again**
```
docker run hello-world
```
Ask: "What is missing this time?" (No `Unable to find image` and no `Pulling`. The image is already on the laptop, so no data bundle is used and it is fast.)

**Step 6: See what we have**
```
docker images
```
You see a list with `hello-world` in it (and its size, which is very small).
```
docker ps -a
```
You see two containers made from `hello-world`, both with STATUS `Exited (0)`: they said hello and stopped. Each has a funny random name like `brave_euler`. We will learn to clean these up next session.

## Role-play: client, daemon, registry (paper fallback)

Use this if laptops cannot run Docker, and also for everyone at minute 60.

Roles: 1 **Client** (sits at a "laptop" chair with a paper keyboard), 1 **Daemon** (stands behind, the worker), 1 **Registry** (at the DEPOT table across the room with recipe cards), 1 **Terminal** (holds a big paper "screen").

1. Client writes `docker run hello-world` on a card and hands it to the Daemon.
2. Daemon checks the shelf (a chair): empty. Daemon walks to the Registry: "hello-world, please." Registry gives a copy of the card. (Step 2: pull.)
3. Daemon makes a "box" (a learner stands up as the container), who says "Hello from Docker!" (Step 3.)
4. Daemon writes "Hello from Docker!" on the Terminal's paper screen. (Step 4.)
5. Run it again: the Daemon does **not** walk to the depot. Everyone sees why it is faster.

Learners without a working laptop **write each command on their paper terminal** while the trainer runs it on the projector, then copy the real output beside it.

## Check for understanding (with answers)

1. **On Windows, which part must Docker Desktop have to run Linux containers?** Answer: WSL2.
2. **Which command shows the Docker version?** Answer: `docker --version`.
3. **The first time we ran hello-world it said `Unable to find image ... locally`. Is that an error?** Answer: no. It means "not on my shelf yet, I will fetch it from the depot".
4. **Why was the second run faster?** Answer: the image was already on the laptop; no download.
5. **Who does the real work, the client or the daemon?** Answer: the daemon (the background worker). The client only sends orders.
6. **Why did the hello-world container stop by itself?** Answer: its only job was to print a message. When the job is done, the container stops.
7. **On Linux, what does `sudo usermod -aG docker $USER` do and what must you do after?** Answer: it lets this user run docker without sudo (with administrator-level power); you must log out and log in again.

## Practice / homework

- On paper, draw the 4 hello-world steps as pictures: you → worker → depot → box → screen.
- If you have a laptop at home with Docker, run `docker run hello-world` and `docker images`.
- Learn these by heart: `docker --version`, `docker run`, `docker images`, `docker ps -a`.

## Trainer tips

- Install before class when you can. Installing on 5 laptops over one mobile connection can take the whole session.
- Windows "Virtualization not enabled" errors need a BIOS/UEFI change; each laptop brand uses a different key (often F2, F10, F12 or Del at start-up). Do this before class.
- The exact version number and the exact wording of the hello-world message change over time. That is fine; look for `Hello from Docker!`.
- If a laptop simply cannot run Docker, that group joins another laptop or follows the projector with the paper terminal. Do not let them feel they failed: the machine is too small, not the learner.
- Docker Desktop asks to sign in. Signing in is not needed for this course.
