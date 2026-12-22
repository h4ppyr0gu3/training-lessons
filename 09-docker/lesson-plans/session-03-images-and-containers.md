# Session 3: Images and Containers

**Time:** 90 minutes · **Computer needed:** Yes · **Internet:** Only to pull `alpine:3` and `nginx:alpine` (or load them from USB) · **Handouts:** [Docker Cheat Sheet](../handouts/docker-cheat-sheet.md)

## Objectives

By the end, learners can:
- List images (`docker images`) and containers (`docker ps`, `docker ps -a`). **(DK3)**
- Start a container in the background with a name (`docker run -d --name ...`). **(DK3)**
- Read a container's messages (`docker logs`). **(DK3)**
- Go inside a running container and look around (`docker exec -it ... sh`), then leave with `exit`. **(DK3)**
- Stop, remove and clean up (`docker stop`, `docker rm`, `docker rmi`). **(DK3)**
- Explain the life of a container: created → running → stopped → removed, and that one image makes many containers. **(DK2)**

## Materials

- Laptops with Docker working (from session 2).
- Images `alpine:3` and `nginx:alpine` on each laptop: either `docker pull` them, or `docker load -i course-images.tar` from USB (see [overview](00-overview.md)).
- 4 cardboard boxes with labels, a marker, and 4 paper signs: **CREATED**, **RUNNING**, **STOPPED**, **REMOVED (bin)**.
- Paper terminal sheets for the fallback.
- Video 9.3 "First commands", see [video scripts](../videos/video-scripts.md).

## Timed plan

| Time | Activity |
|---|---|
| 0-5 min | Recap: image = recipe, container = running box |
| 5-20 min | `docker images`, `docker ps -a`, clean up the hello-world boxes |
| 20-35 min | A small Linux box: `docker run -it alpine:3 sh` |
| 35-55 min | A box that keeps running: nginx in the background, `ps`, `logs`, `exec` |
| 55-65 min | Stop, remove, remove the image |
| 65-75 min | Role-play: the life of a container |
| 75-90 min | Check for understanding, homework |

## Trainer script

**Recap (minute 0):**

> "An image is the recipe on the shelf. A container is a box made from it. Today we learn to look after our boxes: list them, look inside, read their messages, stop them and throw them away. Like a shopkeeper who knows every box in the store."

**Two lists (minute 5):**

> "`docker images` shows the **recipes on the shelf**. `docker ps` shows the **boxes that are working right now**. `docker ps -a` shows **all** boxes, including the ones that have stopped. The `-a` means 'all'."

**Inside a container:**

> "A container is like a tiny computer of its own. `alpine` is a very small Linux, only a few megabytes, like a packet of seeds. We can go inside and type commands, like walking into a shop's store room."

**Background and names:**

> "Some boxes, like hello-world, do one job and stop. Others, like a web server, must keep running all day, like a shop that stays open. We start those **in the background** with `-d` (detached: it runs quietly and gives us back our terminal). And we give it a name with `--name`, so we do not have to remember a random name like `brave_euler`."

**Logs:**

> "`docker logs` is the box's **diary**. Every time someone visits, or something goes wrong, it writes a line. When something does not work, read the logs first."

## Hands-on activity (step by step)

Roles: Driver, Navigator, Checker. Swap at every step.

**Step 1: The two lists (minute 5)**
```
docker images
```
You see the images on the shelf, e.g. `hello-world` (and `alpine`, `nginx` if you loaded them).
```
docker ps
```
You see only the column titles: no box is running.
```
CONTAINER ID   IMAGE     COMMAND   CREATED   STATUS    PORTS     NAMES
```
```
docker ps -a
```
You see the stopped hello-world boxes from last session, STATUS `Exited (0) ...`.

**Step 2: Clean up stopped boxes**

Copy the NAME of one stopped hello-world container (e.g. `brave_euler`) and remove it:
```
docker rm brave_euler
```
Docker prints the name back. That means "done". Run `docker ps -a` again: one fewer box. Remove the others the same way. (Tip: you can type just the first 3-4 characters of the CONTAINER ID instead of the name.)

**Step 3: Go inside a tiny Linux box (minute 20)**

If you do not have alpine yet: `docker pull alpine:3`.
```
docker run -it --name seedbox alpine:3 sh
```
- `-it` = "I want to type inside it" (interactive, with a terminal).
- `sh` = start the shell, the place to type commands.

The prompt changes to something like `/ #`. You are **inside** the box. Try:
```
cat /etc/os-release
```
You see `NAME="Alpine Linux"`. Your laptop may be Windows, but inside the box it is Alpine Linux.
```
ls
echo "Tumaini co-op" > note.txt
cat note.txt
exit
```
`exit` leaves the box. Because `sh` was its main job and it finished, the box **stops**. Check:
```
docker ps -a
```
`seedbox` shows `Exited`. Remove it:
```
docker rm seedbox
```
Ask: "Where is `note.txt` now?" (Gone. It was inside the box, and we threw the box away. Remember this for session 5.)

**Step 4: A box that keeps running (minute 35)**

If you do not have nginx yet: `docker pull nginx:alpine`.
```
docker run -d --name shop1 nginx:alpine
```
Docker prints a long ID like `3f9a1c...`. That is the box's number. You get your terminal back at once.
```
docker ps
```
Now `shop1` is listed with STATUS `Up ... seconds` and PORTS `80/tcp`. It is running.

**Step 5: Read its diary**
```
docker logs shop1
```
You see nginx start-up lines, ending with lines like `start worker process ...`. No visitors yet. (In session 4 we open a door so visitors can come.)

**Step 6: Go inside a running box**
```
docker exec -it shop1 sh
```
- `exec` = "run a command **inside** a box that is already running".

Inside, look at the web page nginx serves:
```
ls /usr/share/nginx/html
cat /usr/share/nginx/html/index.html
exit
```
You see `50x.html  index.html`, and the text of the "Welcome to nginx!" page. This time `exit` only leaves; the box keeps running, because nginx is its main job, not `sh`. Check with `docker ps`.

**Step 7: Many boxes from one image**
```
docker run -d --name shop2 nginx:alpine
docker ps
```
Two boxes, one image. Same recipe, two batches.

**Step 8: Stop, remove, clean the shelf (minute 55)**
```
docker stop shop1 shop2
docker ps
docker ps -a
docker rm shop1 shop2
docker ps -a
```
`stop` closes the shop (box still exists, STATUS `Exited`). `rm` throws the box away.

Now remove the hello-world image from the shelf:
```
docker rmi hello-world
docker images
```
If Docker says the image is used by a container, remove that container first with `docker rm`.

Shortcut to know (use with care): `docker rm -f shop1` stops **and** removes in one go.

## Role-play: the life of a container (paper fallback)

Put the 4 signs on the floor in a line: **CREATED → RUNNING → STOPPED → REMOVED (bin)**. One learner holds a box labelled `shop1` and a recipe card `nginx:alpine` stays on a "shelf" chair.

The trainer calls commands; the box-holder walks to the right sign; the class shouts whether they are right:

| Trainer calls | Box goes to |
|---|---|
| `docker run -d --name shop1 nginx:alpine` | RUNNING |
| `docker ps` | (stays; the class counts RUNNING boxes) |
| `docker logs shop1` | (stays; the box reads its diary aloud: "nginx started") |
| `docker stop shop1` | STOPPED |
| `docker start shop1` | RUNNING again |
| `docker rm shop1` while running | **Error!** Docker says `container is running: stop the container before removing or force remove`. Stop first (or use `-f`) |
| `docker stop shop1`, then `docker rm shop1` | STOPPED, then REMOVED (bin) |
| `docker rmi nginx:alpine` | The recipe card leaves the shelf |

Groups without a working laptop write each command and the expected result on their paper terminal while the trainer runs it on the projector.

## Check for understanding (with answers)

1. **Which command shows the recipes on the shelf?** Answer: `docker images`.
2. **`docker ps` shows nothing, but you are sure you ran a container. Why?** Answer: it has stopped. Use `docker ps -a` to see stopped ones too.
3. **What does `-d` mean in `docker run -d`?** Answer: run in the background (detached), so you get your terminal back.
4. **What does `--name shop1` do?** Answer: gives the container an easy name instead of a random one.
5. **What is the difference between `docker run` and `docker exec`?** Answer: `run` makes a new box from an image; `exec` runs a command inside a box that is already running.
6. **What is the difference between `docker stop` and `docker rm`?** Answer: stop closes the box but keeps it; rm throws it away.
7. **We wrote `note.txt` in the alpine box, then removed the box. Where is the file?** Answer: gone, because it lived inside the box.
8. **Which command do you use first when a container is not working?** Answer: `docker logs <name>`.

## Practice / homework

- Without looking, write on paper the commands to: start nginx in the background named `market`, show it is running, read its logs, stop it, remove it. Then check against the cheat sheet.
- Explain to a partner, using the shop: "stop" vs "remove".
- Optional with a laptop: start 3 nginx boxes named `stall1`, `stall2`, `stall3`, list them, then remove all three in one command: `docker rm -f stall1 stall2 stall3`.

## Trainer tips

- Make learners **say the command in words** before typing: "docker, run, in the background, name shop one, from nginx alpine".
- The most common mistakes are a missing space (`docker ps-a`) and one dash instead of two (`-name`). The Checker's job is to catch these.
- If a name is "already in use", an old box has it. `docker rm -f name` and try again.
- Keep the shelf tidy: at the end of each session, have groups run `docker ps -a` and remove their boxes, so the next group on the shared laptop starts clean. Do **not** remove other groups' images (they take data to download again).
- `docker images` output looks a bit different in different Docker versions. Teach learners to look for the image **name**, not the exact columns.
