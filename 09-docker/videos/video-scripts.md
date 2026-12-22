# Topic 9 · Docker & Containers: Video Scripts

Seven short videos, one idea each, following the lesson shape in [LEARNING-PLAN.md](../../LEARNING-PLAN.md) (Part A): Hook, Show, Try it, Check, Recap, Next. The facts match the lesson plans in [`../lesson-plans/`](../lesson-plans/00-overview.md).

**How to read these scripts**

- **ON-SCREEN TEXT** goes in `i18n/<lang>.json`. Keep it short and large. Commands are shown in the `TerminalDemo` font; text is brown, numbers are blue (course style).
- **NARRATION** is written for a text-to-speech voice first, then a human voice per language. Numbers and symbols are written the way they are spoken ("dash p", "eight zero eight zero"). About 130 words per minute.
- **VISUAL** names the Remotion component. Built components: `TitleCard`, `AnalogyCard`, `Points`, `Closing`. To build (from the plan): `PauseAndTry`, `Quiz`, `Recap`, `TerminalDemo`, `MockDesktop`, `ContainerShip`, `ComposeStack`, `ScreenRecording`. New components proposed here: `PortGate`, `VolumeTin`, `LayerStack` (see the end of this file).
- The `Quiz` scene always shows a 5-second countdown, then marks the right answer green ✓ and the wrong ones red ✗, and reads the "why".

| # | Video | Outcomes | Narration at 130 words per minute (the pause and quiz countdowns add 20-40 s) |
|---|---|---|---|
| 9.1 | "It works on my computer" | DK1, DK8 | 2 min 40 s |
| 9.2 | Images and containers | DK2 | 2 min 15 s |
| 9.3 | First commands | DK3 | 2 min 45 s |
| 9.4 | Ports | DK4 | 2 min 25 s |
| 9.5 | Volumes: keeping data | DK5, DK6 | 2 min 40 s |
| 9.6 | Your own image | DK6, DK8 | 3 min 05 s |
| 9.7 | Compose: the whole system | DK7, DK5, DK8 | 3 min 20 s |

---

## 9.1 "It works on my computer"

**Goal:** the learner can explain why a program can work on one computer and fail on another, and how a container fixes it (the shipping container), and can say how a container differs from a virtual machine.
**Outcomes:** DK1, DK8 (containers vs virtual machines). **Lesson plan:** [Session 1](../lesson-plans/session-01-why-containers.md).

### Scene 1 · Hook (12 s)
- **ON-SCREEN TEXT:** "It works in MY kitchen!"
- **NARRATION:** Amina makes the best mandazi in the village. Her cousin in town follows the same recipe. It fails. Different flour. Different oil. A gas cooker, not charcoal. Amina says: but it works in my kitchen!
- **VISUAL:** `AnalogyCard`: two kitchens side by side. Left: golden mandazi, green ✓. Right: flat mandazi, red ✗. The flour bag, oil bottle and cooker on the right change colour to show they are different.

### Scene 2 · Show (85 s)
- **Beat 1 (12 s)**
  - **ON-SCREEN TEXT:** "Programs have the same problem"
  - **NARRATION:** Programs have the same problem. Our co-op app works on our laptop. We give the folder to a friend. On their laptop: error.
  - **VISUAL:** `MockDesktop`: laptop A shows the co-op order page with a green ✓. The folder flies to laptop B. Laptop B shows a red error box.
- **Beat 2 (12 s)**
  - **ON-SCREEN TEXT:** "Missing parts"
  - **NARRATION:** Why? Their laptop has a different Python. Or Flask is missing. Or a different version. Programmers call this: it works on my computer.
  - **VISUAL:** Laptop B's error box opens into three labels that drop in one by one: "different Python", "Flask missing", "different version".
- **Beat 3 (15 s)**
  - **ON-SCREEN TEXT:** "Pack it ALL in one box"
  - **NARRATION:** The fix: pack the program together with everything it needs, into one box. The program, the right Python, Flask, all of it. Then send the whole box.
  - **VISUAL:** `ContainerShip` (box mode): the app, a Python logo block and a Flask block slide into one steel container. The doors close. A label appears: "coop-app".
- **Beat 4 (18 s)**
  - **ON-SCREEN TEXT:** "Any box. Any ship."
  - **NARRATION:** Think of shipping containers. Long ago, ships carried sacks, barrels and bicycles, all different shapes. Loading was slow and things got lost. Then everything went into steel boxes of the same size. Now any crane, any ship and any lorry can carry any box.
  - **VISUAL:** `ContainerShip`: first a messy deck of sacks, barrels and a bicycle, with a slow worker. Then the same ship with neat identical boxes lifted by a crane; a lorry drives off with one.
- **Beat 5 (12 s)**
  - **ON-SCREEN TEXT:** "Docker = the ship"
  - **NARRATION:** The ship does not care what is inside. Docker is the same. It runs any container the same way: a website, a database or a storage server.
  - **VISUAL:** Three boxes labelled `website`, `database`, `storage` on the ship. The ship's side reads "Docker". Under the sea: "any laptop".
- **Beat 6 (16 s)**
  - **ON-SCREEN TEXT:** "House or flat?"
  - **NARRATION:** Some people use a virtual machine instead. That is like building a whole house for each family: own walls, own roof, own water tank. A container is like a flat in one building. Each family has its own locked rooms, but they share the roof and the foundation. Lighter and quicker.
  - **VISUAL:** `AnalogyCard` split: left, three separate houses build slowly, each with its own roof; label "virtual machine". Right, one building with three flats appears fast; label "container". The shared foundation glows; small label "shared core".

### Scene 3 · Try it (20 s)
- **ON-SCREEN TEXT:** "⏸ Tell a partner: why did the cousin's mandazi fail? How would a box fix it?"
- **NARRATION:** Pause the video. Turn to a partner. Say why the cousin's mandazi failed, and how sending everything in one box would fix it. Then press play.
- **VISUAL:** `PauseAndTry` with a 20-second countdown ring and the two kitchens small in the corner.

### Scene 4 · Check (18 s)
- **ON-SCREEN TEXT:** "Does the ship need to know what is inside the box?"
  - A. Yes, it must open every box
  - B. No, it only needs a standard box ✓
- **NARRATION:** Question. Does the ship need to know what is inside the box? A: yes, it must open every box. B: no, it only needs a standard box. ... The answer is B. A standard box fits every ship. Docker runs every container the same way.
- **VISUAL:** `Quiz` with two picture answers: a worker opening a box (A), a crane lifting a closed box (B). Countdown 5 s, then B turns green.

### Scene 5 · Recap (12 s)
- **ON-SCREEN TEXT:** "Program + everything it needs = one box" · "The box runs the same everywhere" · "Container = flat, VM = whole house"
- **NARRATION:** Remember. A container holds the program and everything it needs. The box runs the same on every computer with Docker. A container is a flat; a virtual machine is a whole house.
- **VISUAL:** `Recap` card with three points, each with a small icon: box, ship, building.

### Scene 6 · Next (5 s)
- **ON-SCREEN TEXT:** "Next: Images and containers"
- **NARRATION:** Next video: the recipe and the meal. Images and containers.
- **VISUAL:** `Closing` with a thumbnail of a recipe card and a box.

---

## 9.2 Images and containers

**Goal:** the learner can say that an image is the recipe and a container is a running box made from it, that one image makes many containers, and that images come from a registry such as Docker Hub.
**Outcomes:** DK2. **Lesson plan:** [Session 1](../lesson-plans/session-01-why-containers.md), [Session 2](../lesson-plans/session-02-installing-docker-and-hello-world.md).

### Scene 1 · Hook (12 s)
- **ON-SCREEN TEXT:** "One recipe. Many batches."
- **NARRATION:** You already know this. One mandazi recipe can make many batches. The recipe stays in the book. The batches get cooked, eaten, and cooked again.
- **VISUAL:** `AnalogyCard`: a recipe card on a shelf; three frying pans appear one after another, each with mandazi.

### Scene 2 · Show (80 s)
- **Beat 1 (14 s)**
  - **ON-SCREEN TEXT:** "IMAGE = the recipe"
  - **NARRATION:** In Docker, the recipe is called an image. An image is the box design with everything packed inside, ready to copy. It does not run. It waits on the shelf.
  - **VISUAL:** `ContainerShip` (design mode): a blueprint of a box labelled `nginx:alpine` sits on a shelf drawn on a laptop.
- **Beat 2 (14 s)**
  - **ON-SCREEN TEXT:** "CONTAINER = a running box"
  - **NARRATION:** A container is a real box made from the image, and running. The program inside is working. We start one with docker run.
  - **VISUAL:** The blueprint stamps out a solid box; a small green "running" light blinks on it. `docker run` types in a `TerminalDemo` strip at the bottom.
- **Beat 3 (14 s)**
  - **ON-SCREEN TEXT:** "1 image → many containers"
  - **NARRATION:** From one image, we can make many containers. Here are two shops, shop one and shop two, both made from the same nginx image.
  - **VISUAL:** The blueprint stamps a second box. Labels `shop1` and `shop2` appear on the boxes; both blink green.
- **Beat 4 (14 s)**
  - **ON-SCREEN TEXT:** "Remove a container. The image stays."
  - **NARRATION:** Throw one container away, and the image is still on the shelf. You can make a new box in a second.
  - **VISUAL:** `shop1` drops into a bin. The blueprint on the shelf stays, with a green ✓. A new box pops out again.
- **Beat 5 (24 s)**
  - **ON-SCREEN TEXT:** "Registry = the depot" · "Docker Hub"
  - **NARRATION:** Where do images come from? From a registry: a depot where box designs are kept. The biggest public one is Docker Hub. The first time, Docker collects the image from the depot. That is called a pull. Next time, it uses the copy on your laptop. No download, so no data bundle used.
  - **VISUAL:** A lorry drives from a building labelled "Docker Hub (registry)" to the laptop and drops a blueprint on the shelf: label "pull". Second time, the lorry stays parked and a green "already here" tag shows.

### Scene 3 · Try it (25 s)
- **ON-SCREEN TEXT:** "⏸ Point and say: which is the IMAGE? Which are CONTAINERS?"
- **NARRATION:** Pause the video. Look at the picture. Point to the image, and say "recipe". Point to each container, and say "running box". How many containers came from this one image?
- **VISUAL:** `PauseAndTry`: one blueprint and three running boxes, no labels. Countdown ring 25 s. After play, labels appear: "image", "container × 3".

### Scene 4 · Check (18 s)
- **ON-SCREEN TEXT:** "You delete a container. What happens to its image?"
  - A. The image is deleted too
  - B. The image stays on the shelf ✓
  - C. The image moves to Docker Hub
- **NARRATION:** Question. You delete a container. What happens to its image? A: the image is deleted too. B: the image stays on the shelf. C: the image moves to Docker Hub. ... The answer is B. Throwing away one batch does not tear up the recipe.
- **VISUAL:** `Quiz`, three answers with small pictures. Countdown, then B green, A and C red.

### Scene 5 · Recap (12 s)
- **ON-SCREEN TEXT:** "Image = recipe" · "Container = running box" · "Registry = depot (Docker Hub)"
- **NARRATION:** Remember. The image is the recipe. The container is the running box. Images come from a registry, like Docker Hub, and stay on your laptop after the first pull.
- **VISUAL:** `Recap` card.

### Scene 6 · Next (5 s)
- **ON-SCREEN TEXT:** "Next: First commands"
- **NARRATION:** Next video: our first Docker commands.
- **VISUAL:** `Closing` with a terminal thumbnail.

---

## 9.3 First commands

**Goal:** the learner can run hello-world, and start, list, read the logs of, go inside, stop and remove a container.
**Outcomes:** DK3. **Lesson plans:** [Session 2](../lesson-plans/session-02-installing-docker-and-hello-world.md), [Session 3](../lesson-plans/session-03-images-and-containers.md).

### Scene 1 · Hook (12 s)
- **ON-SCREEN TEXT:** "Know every box in your store"
- **NARRATION:** A good shopkeeper knows every box in the store: what is open, what is closed, and what to throw away. Today you learn to look after your Docker boxes.
- **VISUAL:** `AnalogyCard`: a shopkeeper with a clipboard in a store room, ticking boxes.

### Scene 2 · Show (110 s)
- **Beat 1 (20 s)**
  - **ON-SCREEN TEXT:** `docker run hello-world`
  - **NARRATION:** Open the terminal. Type: docker, space, run, space, hello dash world. Press Enter. The first time, Docker says: unable to find image locally. That is not an error. It means: not on my shelf yet, I will fetch it. Then you see: Hello from Docker!
  - **VISUAL:** `TerminalDemo`: the command types letter by letter, Enter keycap flashes. Output lines appear: `Unable to find image 'hello-world:latest' locally`, `Pulling ...`, then `Hello from Docker!` which is highlighted green.
- **Beat 2 (15 s)**
  - **ON-SCREEN TEXT:** "Say hello, then stop"
  - **NARRATION:** Hello world had one job: print a message. When the job is done, the container stops by itself.
  - **VISUAL:** A small box beside the terminal lights up, shows a speech bubble "Hello!", then its light goes grey: "Exited".
- **Beat 3 (18 s)**
  - **ON-SCREEN TEXT:** `docker run -d --name shop1 nginx:alpine`
  - **NARRATION:** Some boxes must keep running, like a shop that stays open. Type: docker run, dash d, dash dash name shop one, nginx colon alpine. Dash d means: run in the background. Dash dash name gives it an easy name.
  - **VISUAL:** `TerminalDemo` types the command. Under it, labels point to each part: `-d` → "background", `--name shop1` → "easy name", `nginx:alpine` → "the image". A box labelled `shop1` appears with a steady green light.
- **Beat 4 (15 s)**
  - **ON-SCREEN TEXT:** `docker ps` · `docker ps -a`
  - **NARRATION:** Docker p s lists the boxes running now. Shop one is up. Docker p s dash a lists all boxes, also the stopped ones, like our hello world box.
  - **VISUAL:** `TerminalDemo` prints a short table; the row `shop1  Up` glows. Then with `-a`, a second row `hello-world  Exited (0)` appears in grey.
- **Beat 5 (14 s)**
  - **ON-SCREEN TEXT:** `docker logs shop1`
  - **NARRATION:** Docker logs shop one shows the box's diary. When something does not work, read the logs first.
  - **VISUAL:** A notebook opens next to the box; nginx start-up lines scroll in the terminal.
- **Beat 6 (14 s)**
  - **ON-SCREEN TEXT:** `docker exec -it shop1 sh`
  - **NARRATION:** Docker exec, dash i t, shop one, s h. This takes you inside a running box, like walking into the store room. Type exit to leave. The shop keeps running.
  - **VISUAL:** The camera zooms into the box; the prompt changes to `/ #`. `exit` types; the camera zooms back out; the box light is still green.
- **Beat 7 (14 s)**
  - **ON-SCREEN TEXT:** `docker stop shop1` · `docker rm shop1`
  - **NARRATION:** Docker stop closes the shop. The box still exists. Docker r m throws the box away. Stop first, then remove.
  - **VISUAL:** The box light turns grey (stop), then the box drops into a bin (rm). A life-line appears along the bottom: RUNNING → STOPPED → REMOVED.

### Scene 3 · Try it (30 s)
- **ON-SCREEN TEXT:** "⏸ Start nginx named market · list it · read its logs · stop it · remove it"
- **NARRATION:** Pause the video. On your laptop, start nginx in the background with the name market. List it. Read its logs. Stop it. Remove it. Use the cheat sheet if you need it. No laptop? Write the five commands on paper.
- **VISUAL:** `PauseAndTry` with a five-line checklist that ticks as each step is described, and a 30-second ring.

### Scene 4 · Check (18 s)
- **ON-SCREEN TEXT:** "docker ps shows nothing. But you ran a container. Why?"
  - A. Docker is broken
  - B. The container has stopped. Use docker ps -a ✓
- **NARRATION:** Question. Docker p s shows nothing, but you are sure you ran a container. Why? A: Docker is broken. B: the container has stopped, so use docker p s dash a. ... The answer is B. Docker p s only shows running boxes. Dash a shows them all.
- **VISUAL:** `Quiz` with a terminal picture for each answer. B turns green.

### Scene 5 · Recap (12 s)
- **ON-SCREEN TEXT:** "run · ps · logs · exec" · "stop, then rm" · "Problem? Read the logs"
- **NARRATION:** Remember. Run starts a box. P s lists boxes. Logs is the diary. Exec goes inside. Stop closes the box, r m throws it away. When something is wrong, read the logs first.
- **VISUAL:** `Recap` card; the command words shown as keycap-style labels.

### Scene 6 · Next (5 s)
- **ON-SCREEN TEXT:** "Next: Ports"
- **NARRATION:** Next video: opening the gate, so visitors can reach your box.
- **VISUAL:** `Closing` with a gate thumbnail.

---

## 9.4 Ports

**Goal:** the learner can publish a port with `-p 8080:80`, say which number is the laptop and which is the container, and serve their own farm website with nginx.
**Outcomes:** DK4. **Lesson plan:** [Session 4](../lesson-plans/session-04-ports-and-serving-your-website.md).

### Scene 1 · Hook (12 s)
- **ON-SCREEN TEXT:** "A flat behind a fence"
- **NARRATION:** A flat inside a fenced compound has its own door. But a visitor from the road cannot reach it, unless the gate has a counter that leads to that door.
- **VISUAL:** `AnalogyCard`: a compound wall with a gate; a flat inside with door "80"; a visitor waiting outside the gate.

### Scene 2 · Show (100 s)
- **Beat 1 (15 s)**
  - **ON-SCREEN TEXT:** "No -p → no visitors"
  - **NARRATION:** Start nginx with no port. It runs, at its own door eighty inside the box. But the browser on the laptop cannot reach it. The gate is closed.
  - **VISUAL:** `PortGate`: the laptop is the compound; a box with door 80 inside. A browser icon knocks at the gate; a red ✗ appears.
- **Beat 2 (20 s)**
  - **ON-SCREEN TEXT:** `-p 8080:80`
  - **NARRATION:** Now add dash p eight zero eight zero colon eighty. Read it like this: outside eight zero eight zero goes to inside eighty. The left number is the laptop's gate counter. The right number is the door inside the box.
  - **VISUAL:** `TerminalDemo` types `docker run -d --name farmweb -p 8080:80 nginx:alpine`. `PortGate` draws a blue arrow from gate counter 8080 to the box's door 80. Labels: "LAPTOP" over 8080, "CONTAINER" over 80.
- **Beat 3 (12 s)**
  - **ON-SCREEN TEXT:** "Laptop first, container second"
  - **NARRATION:** Say it with me: laptop first, container second.
  - **VISUAL:** The words appear large, with the two numbers coloured blue and pointing to their places.
- **Beat 4 (15 s)**
  - **ON-SCREEN TEXT:** `http://localhost:8080`
  - **NARRATION:** Open the browser and type: localhost colon eight zero eight zero. Localhost means this same laptop. Welcome to nginx! The visitor came through the gate.
  - **VISUAL:** `MockDesktop` browser; the address types in; the "Welcome to nginx!" page paints in. A dot travels along the arrow from 8080 to 80.
- **Beat 5 (20 s)**
  - **ON-SCREEN TEXT:** "Lend your folder: -v"
  - **NARRATION:** Now our own farm page. We lend our farm site folder to the box, with dash v. Nginx shows what is in that folder. Change a price, save, refresh. The change shows at once, because the box reads straight from our folder.
  - **VISUAL:** A folder `farm-site` slides from the laptop desktop and links by a string to the box's shelf `/usr/share/nginx/html`. The browser now shows the Tumaini Farmers Co-op page; one price in the table changes after "save".
- **Beat 6 (18 s)**
  - **ON-SCREEN TEXT:** "Phone: laptop's address : 8080"
  - **NARRATION:** On a phone on the same Wi-Fi, localhost means the phone itself. So the phone types the laptop's address, for example one nine two dot one six eight dot one dot two three, colon eight zero eight zero.
  - **VISUAL:** A phone appears outside the compound; it types `http://192.168.1.23:8080`; the farm page opens on the phone screen.

### Scene 3 · Try it (25 s)
- **ON-SCREEN TEXT:** "⏸ Write the -p for counter 8090 to door 80. Which address do you open?"
- **NARRATION:** Pause the video. On paper, write the dash p that sends laptop counter eight zero nine zero to the box's door eighty. Then write the address you open in the browser.
- **VISUAL:** `PauseAndTry` with an empty `-p ____:____` and an empty address bar. After play: `-p 8090:80` and `http://localhost:8090` fill in.

### Scene 4 · Check (18 s)
- **ON-SCREEN TEXT:** "In -p 8080:80, which number is the laptop?"
  - A. 8080 ✓
  - B. 80
- **NARRATION:** Question. In dash p eight zero eight zero colon eighty, which number is the laptop? A: eight zero eight zero. B: eighty. ... The answer is A. Laptop first, container second. Eighty is the door inside the box.
- **VISUAL:** `Quiz`; A turns green; the `PortGate` picture flashes the 8080 counter.

### Scene 5 · Recap (12 s)
- **ON-SCREEN TEXT:** "-p LAPTOP:CONTAINER" · "Same laptop: localhost" · "Phone: laptop's IP address"
- **NARRATION:** Remember. Dash p, laptop first, container second. On the same laptop, use localhost. From a phone, use the laptop's address on the Wi-Fi.
- **VISUAL:** `Recap` card.

### Scene 6 · Next (5 s)
- **ON-SCREEN TEXT:** "Next: Volumes"
- **NARRATION:** Next video: how to keep your data when a box is thrown away.
- **VISUAL:** `Closing` with a tin thumbnail.

---

## 9.5 Volumes: keeping data

**Goal:** the learner can show that data inside a container is lost when it is removed, and keep it safe in a named volume; and can pass a setting with an environment variable.
**Outcomes:** DK5, DK6 (environment variables). **Lesson plan:** [Session 5](../lesson-plans/session-05-volumes-and-environment-variables.md).

### Scene 1 · Hook (12 s)
- **ON-SCREEN TEXT:** "Throw away the box, keep the ledger"
- **NARRATION:** If the co-op's ledger is kept inside a cardboard box, and the box is thrown away, the ledger goes too. Keep the ledger in a locked store room instead.
- **VISUAL:** `AnalogyCard`: a box with a ledger inside goes into a bin (red ✗). Then the ledger sits in a store room, the box is binned, the ledger stays (green ✓).

### Scene 2 · Show (100 s)
- **Beat 1 (14 s)**
  - **ON-SCREEN TEXT:** "Data inside a box dies with the box"
  - **NARRATION:** Data written inside a container lives only in that container. Remove the container, and the data is gone. That is fine for a test note. Not for the co-op's orders.
  - **VISUAL:** `VolumeTin` (no tin yet): a box `coopdb` with a ledger inside; `docker rm` types; the box and ledger fall into a bin.
- **Beat 2 (16 s)**
  - **ON-SCREEN TEXT:** "-e = a delivery note"
  - **NARRATION:** First, a delivery note. An environment variable gives a box a setting when it starts: dash e, name equals value. The PostgreSQL image insists on one note: the password, POSTGRES underscore PASSWORD. Without it, it refuses to start.
  - **VISUAL:** A paper note slides onto the box: `POSTGRES_PASSWORD=practice-only-123`. A second box without a note shows `Exited (1)` in red.
- **Beat 3 (18 s)**
  - **ON-SCREEN TEXT:** `-v coopdata:/var/lib/postgresql/data`
  - **NARRATION:** Now the store room. Dash v, coop data, colon, slash var slash lib slash postgresql slash data. Coop data is the volume's name: the store room. The right side is the place inside the box where PostgreSQL keeps its data.
  - **VISUAL:** `TerminalDemo` types the full `docker run ... -v coopdata:...` command. `VolumeTin`: a tin labelled `coopdata` appears outside the box, joined by a string.
- **Beat 4 (16 s)**
  - **ON-SCREEN TEXT:** "Add farmers"
  - **NARRATION:** We go inside with p s q l and make a farmers table. Amina from Kilima. Juma from Mto. The rows go into the tin, outside the box.
  - **VISUAL:** `TerminalDemo` shows `SELECT * FROM farmers;` and a two-row result. Two small paper rows fly from the box down the string into the tin.
- **Beat 5 (18 s)**
  - **ON-SCREEN TEXT:** "Remove the box. The tin stays."
  - **NARRATION:** Now remove the container. Gone. But docker volume l s still shows coop data. Start a new box, coop d b two, with the same volume. Ask for the farmers. Amina and Juma are still there. The box changed. The data stayed.
  - **VISUAL:** The box drops into the bin; the tin stays. A new box `coopdb2` appears and the string ties to the same tin. The two rows light up green.
- **Beat 6 (18 s)**
  - **ON-SCREEN TEXT:** "docker volume rm = data gone"
  - **NARRATION:** One warning. Docker volume r m deletes the store room and everything inside it, for good. Only do it when you are sure.
  - **VISUAL:** The tin goes into the bin with a red warning sign; the rows fade.

### Scene 3 · Try it (25 s)
- **ON-SCREEN TEXT:** "⏸ Write it: PostgreSQL named marketdb, password practice-only-456, volume marketdata"
- **NARRATION:** Pause the video. Write the command to start PostgreSQL in the background, named market d b, with the password practice dash only dash four five six, and a volume called market data.
- **VISUAL:** `PauseAndTry`, 25 s ring. After play, the answer types out: `docker run -d --name marketdb -e POSTGRES_PASSWORD=practice-only-456 -v marketdata:/var/lib/postgresql/data postgres:16-alpine`.

### Scene 4 · Check (18 s)
- **ON-SCREEN TEXT:** "You remove coopdb and start coopdb2 with the same volume. Is the farmers table there?"
  - A. Yes ✓
  - B. No, it was in the old box
- **NARRATION:** Question. You remove coop d b, and start coop d b two with the same volume. Is the farmers table there? A: yes. B: no, it was in the old box. ... The answer is A. The data lives in the volume, the store room, not in the box.
- **VISUAL:** `Quiz`; A green; the tin glows.

### Scene 5 · Recap (12 s)
- **ON-SCREEN TEXT:** "Volume = store room" · "-e = delivery note" · "volume rm deletes data"
- **NARRATION:** Remember. A volume is a store room outside the box: the data survives. Dash e is a delivery note with a setting. Docker volume r m really deletes the data.
- **VISUAL:** `Recap` card.

### Scene 6 · Next (5 s)
- **ON-SCREEN TEXT:** "Next: Your own image"
- **NARRATION:** Next video: write the recipe for your own image.
- **VISUAL:** `Closing` with a brick stack thumbnail.

---

## 9.6 Your own image

**Goal:** the learner can read each line of the co-op app's Dockerfile, build the image and run it, and knows why passwords never go into an image.
**Outcomes:** DK6, DK8 (no passwords in images). **Lesson plans:** [Session 6](../lesson-plans/session-06-writing-a-dockerfile.md), [Session 8](../lesson-plans/session-08-good-habits-and-review.md).

### Scene 1 · Hook (12 s)
- **ON-SCREEN TEXT:** "Write down the WHOLE recipe"
- **NARRATION:** To make sure her cousin's mandazi comes out right, Amina writes the whole recipe: which flour, which oil, which cooker, every step. Docker has a file for that.
- **VISUAL:** `AnalogyCard`: a recipe card fills with numbered lines.

### Scene 2 · Show (115 s)
- **Beat 1 (12 s)**
  - **ON-SCREEN TEXT:** "Dockerfile = the recipe for an image"
  - **NARRATION:** A Dockerfile is the written recipe Docker follows to build an image. It is a plain text file called Dockerfile, with a capital D and nothing at the end.
  - **VISUAL:** `MockDesktop`: a folder `coop-app` with `app.py`, `requirements.txt` and a new file `Dockerfile` appearing.
- **Beat 2 (18 s)**
  - **ON-SCREEN TEXT:** `FROM python:3.12-slim` · `WORKDIR /app`
  - **NARRATION:** Line one: FROM python three point twelve slim. Start from a small box that already has Python. Like starting with ready-made dough. Line two: WORKDIR slash app. Work in a folder called app.
  - **VISUAL:** `LayerStack`: the first brick drops in labelled `FROM python:3.12-slim`; the second brick `WORKDIR /app` lands on top.
- **Beat 3 (20 s)**
  - **ON-SCREEN TEXT:** `COPY requirements.txt .` · `RUN pip install ...`
  - **NARRATION:** Line three: copy the shopping list, requirements dot t x t. Line four: RUN pip install. Buy everything on the list, so Flask goes into the box.
  - **VISUAL:** Two more bricks stack: `COPY requirements.txt .` and `RUN pip install --no-cache-dir -r requirements.txt`. A small Flask icon goes into the fourth brick.
- **Beat 4 (22 s)**
  - **ON-SCREEN TEXT:** `COPY . .` · `EXPOSE 5000` · `CMD [...]`
  - **NARRATION:** Line five: copy all our app files in. Line six: EXPOSE five thousand. Only a label: the app uses door five thousand. It does not open the gate. Line seven: CMD. What to do when the box starts: run Flask on door five thousand, listening on zero dot zero dot zero dot zero, so visitors from outside the box are welcome.
  - **VISUAL:** Three more bricks: `COPY . .`, `EXPOSE 5000` (drawn as a paper label, not a brick), `CMD ["flask", ... "--host=0.0.0.0", "--port=5000"]`. A shopkeeper facing outwards appears for `0.0.0.0`.
- **Beat 5 (18 s)**
  - **ON-SCREEN TEXT:** `docker build -t coop-app .`
  - **NARRATION:** Build it: docker build, dash t coop dash app, then a dot. The dot means: use this folder. Docker builds the image brick by brick. Then docker run, dash p five thousand colon five thousand, coop dash app. Open localhost colon five thousand. The order form!
  - **VISUAL:** `TerminalDemo` shows the build steps `[1/5]` to `[5/5]` while `LayerStack` lights each brick in turn. Then the browser shows the Tumaini order form.
- **Beat 6 (12 s)**
  - **ON-SCREEN TEXT:** "CACHED = reused"
  - **NARRATION:** Change one word in app dot p y and build again. The lower bricks say CACHED: reused. Only the top brick is rebuilt. Fast, and no data bundle used.
  - **VISUAL:** The lower bricks get a green "CACHED" stamp; only `COPY . .` lifts off and drops back new.
- **Beat 7 (13 s)**
  - **ON-SCREEN TEXT:** "No passwords in images!"
  - **NARRATION:** One rule. Never write a password in a Dockerfile. It stays in the image, and everyone who gets the image can read it. Passwords go in a separate dot env file.
  - **VISUAL:** A brick reading `ENV DB_PASSWORD=...` turns red with a ✗; a sealed envelope labelled `.env` stays on the desk outside the stack.

### Scene 3 · Try it (30 s)
- **ON-SCREEN TEXT:** "⏸ Put the 7 lines in order"
- **NARRATION:** Pause the video. Here are the seven lines, mixed up. Put them in order on paper, or say them aloud. Remember: you cannot shop without the list, and CMD goes last.
- **VISUAL:** `PauseAndTry`: seven shuffled strips. After play, they slide into the right order.

### Scene 4 · Check (18 s)
- **ON-SCREEN TEXT:** "Does EXPOSE 5000 open the laptop's gate?"
  - A. Yes
  - B. No, it is only a label. -p opens the gate ✓
- **NARRATION:** Question. Does EXPOSE five thousand open the laptop's gate? A: yes. B: no, it is only a label, and dash p opens the gate. ... The answer is B. EXPOSE is a note for people. Dash p five thousand colon five thousand does the opening.
- **VISUAL:** `Quiz`; B green; `PortGate` arrow appears only when `-p` is typed.

### Scene 5 · Recap (12 s)
- **ON-SCREEN TEXT:** "Dockerfile = recipe" · "Shopping list before code" · "No passwords inside"
- **NARRATION:** Remember. A Dockerfile is the recipe for an image. Install the shopping list before copying the code, so builds are fast. Never put a password inside an image.
- **VISUAL:** `Recap` card.

### Scene 6 · Next (5 s)
- **ON-SCREEN TEXT:** "Next: Compose"
- **NARRATION:** Next video: the whole co-op system with one command.
- **VISUAL:** `Closing` with a three-box thumbnail.

---

## 9.7 Compose: the whole system

**Goal:** the learner can start the co-op's web app, PostgreSQL database and RustFS storage server together with `docker compose up`, explain how the boxes find each other, and show that orders and photos survive `docker compose down`.
**Outcomes:** DK7, DK5, DK8 (passwords in `.env`, database port kept closed). **Lesson plans:** [Session 7](../lesson-plans/session-07-compose-the-whole-course.md), [Session 8](../lesson-plans/session-08-good-habits-and-review.md).

### Scene 1 · Hook (12 s)
- **ON-SCREEN TEXT:** "Market day needs three people"
- **NARRATION:** Market day at the co-op needs three people. One runs the stall. One keeps the order book. One keeps the store of photos. All three must come, and each must know how to reach the others.
- **VISUAL:** `AnalogyCard`: a stall keeper, a ledger keeper and a store keeper walk in together under a "Market day" banner.

### Scene 2 · Show (135 s)
- **Beat 1 (15 s)**
  - **ON-SCREEN TEXT:** "One plan: compose.yaml"
  - **NARRATION:** Docker Compose lets us write one plan for all the boxes, in a file called compose dot yaml. Then one command starts the whole market.
  - **VISUAL:** `ComposeStack`: a paper plan unrolls with three headings: `web`, `db`, `storage`.
- **Beat 2 (20 s)**
  - **ON-SCREEN TEXT:** "web · db · storage"
  - **NARRATION:** Three services. Web is our Flask app, the stall, on door five thousand. D b is PostgreSQL, the order book. Storage is RustFS, the same storage server as in topic five, the photo store, on door nine thousand, with its console on nine thousand and one.
  - **VISUAL:** `ComposeStack` raises three boxes: `web` (5000), `db` (5432, inside only), `storage` RustFS (9000, 9001). Small topic badges: 08, 04, 05.
- **Beat 3 (20 s)**
  - **ON-SCREEN TEXT:** "Boxes find each other by NAME"
  - **NARRATION:** How does web find the database? It does not need a number. It just asks for d b. Compose gives the boxes their own phonebook, like DNS in topic seven. Ask for d b, get the database. Ask for storage, get RustFS.
  - **VISUAL:** A small phonebook opens: `db → 172.18.0.2`, `storage → 172.18.0.3`. Arrows draw from `web` to `db:5432` and to `storage:9000`.
- **Beat 4 (18 s)**
  - **ON-SCREEN TEXT:** "Passwords: the .env envelope"
  - **NARRATION:** The passwords are not in the code, and not in the image. They are in a file called dot env, a sealed envelope that stays on our laptop. Compose opens the envelope and fills in the plan. And d b has no door at the gate: only web can reach it.
  - **VISUAL:** An envelope `.env` opens; `${POSTGRES_PASSWORD}` and `${RUSTFS_SECRET_KEY}` in the plan fill with dots. The `db` box has a closed gate with a padlock.
- **Beat 5 (18 s)**
  - **ON-SCREEN TEXT:** `docker compose up -d --build`
  - **NARRATION:** Type: docker compose up, dash d, dash dash build. Docker builds the web image, makes the network and two volumes, and starts all three boxes.
  - **VISUAL:** `TerminalDemo`: lines `Network ... Created`, `Volume ..._dbdata Created`, `Volume ..._photodata Created`, three `Container ... Started` lines with green ticks. In `ComposeStack` the three boxes light up one by one.
- **Beat 6 (22 s)**
  - **ON-SCREEN TEXT:** "Order → db · Photo → bucket"
  - **NARRATION:** Open localhost colon five thousand. Fill the form: a name, a phone, maize, fifty kilograms, and a photo. Send. The order goes into the database. The photo goes into the bucket produce photos. The database keeps only the photo's key, its label. Just like topic five.
  - **VISUAL:** `MockDesktop` browser with the order form; on Send, a paper row flies along the arrow to `db` and into the `dbdata` tin; the photo flies to `storage` and into the `photodata` tin; a key tag on the row points to the photo.
- **Beat 7 (22 s)**
  - **ON-SCREEN TEXT:** "down keeps data · down -v deletes it"
  - **NARRATION:** Now docker compose down. The three boxes are removed. The two volumes stay. Up again, and the orders and the photo are still there. But docker compose down dash v also deletes the volumes. Everything is gone. On your own laptop, say it aloud before you press Enter.
  - **VISUAL:** `ComposeStack`: boxes fade out, the two tins stay; boxes return and the order list shows the same rows with the photo. Then `down -v`: tins drop into a bin with a red warning.

### Scene 3 · Try it (30 s)
- **ON-SCREEN TEXT:** "⏸ Order with a photo · down · up · is it still there?"
- **NARRATION:** Pause the video. Start the co-op system. Place one order with a photo. Run docker compose down, then docker compose up dash d. Open all orders. Is your order still there? Click view. Is your photo still there?
- **VISUAL:** `PauseAndTry` with a four-step checklist and a 30-second ring.

### Scene 4 · Check (18 s)
- **ON-SCREEN TEXT:** "Which command deletes all orders and photos?"
  - A. docker compose down
  - B. docker compose down -v ✓
  - C. docker compose ps
- **NARRATION:** Question. Which command deletes all orders and photos? A: docker compose down. B: docker compose down dash v. C: docker compose p s. ... The answer is B. Dash v deletes the volumes, the store rooms. Plain down keeps them.
- **VISUAL:** `Quiz`; B green; a tin icon next to B shakes.

### Scene 5 · Recap (12 s)
- **ON-SCREEN TEXT:** "One plan, one command" · "Find boxes by name: db, storage" · "Passwords in .env"
- **NARRATION:** Remember. One plan, compose dot yaml, and one command start web, database and storage together. The boxes find each other by name. Passwords stay in the dot env envelope.
- **VISUAL:** `Recap` card with the `ComposeStack` picture small behind it.

### Scene 6 · Next (5 s)
- **ON-SCREEN TEXT:** "Next topic: AI and Algorithms"
- **NARRATION:** Well done. You have run the whole co-op system. Next topic: AI and algorithms.
- **VISUAL:** `Closing` with a leaf-photo thumbnail.

---

## New components proposed for this topic

| Component | What it shows | Used in |
|---|---|---|
| `PortGate` | A compound wall (the laptop) with numbered gate counters; boxes inside with door numbers; a blue arrow drawn from a counter to a door when `-p` is typed; a visitor dot travels along it | 9.4, 9.6 |
| `VolumeTin` | A box joined by a string to a labelled tin outside it; rows fly into the tin; the box can be binned while the tin stays; a new box ties to the same tin | 9.5, 9.7 |
| `LayerStack` | Dockerfile lines stack as bricks; each brick lights as its build step runs; "CACHED" stamps; a changed brick lifts off and drops back | 9.6 |

`ContainerShip` and `ComposeStack` are already in the plan's Components table (to build).
