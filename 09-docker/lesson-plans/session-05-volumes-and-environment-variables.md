# Session 5: Volumes and Environment Variables

**Time:** 90 minutes · **Computer needed:** Yes · **Internet:** Not needed if `postgres:16-alpine` and `alpine:3` are already loaded · **Handouts:** [Docker Cheat Sheet](../handouts/docker-cheat-sheet.md), [Docker Words and Pictures](../handouts/docker-words-and-pictures.md)

## Objectives

By the end, learners can:
- Show that data inside a container is lost when the container is removed. **(DK5)**
- Create a **named volume** and use it with `-v` so data survives. **(DK5)**
- Pass settings into a container with **environment variables** (`-e`). **(DK6)**
- Run PostgreSQL in a container, connect with `psql`, create a table and add rows (revision of topic 04). **(DK3, DK5)**
- Delete the database container, start a new one with the same volume, and find the data still there. **(DK5)**

## Materials

- Laptops with Docker and the images `postgres:16-alpine` and `alpine:3`.
- [04 Databases](../../04-databases/) notes for SQL revision.
- Role-play props: 2 cardboard boxes (containers), 1 small tin with a lid labelled **VOLUME coopdata** (the store room), a paper "ledger" with farmer names, paper "delivery notes" (for environment variables).
- Paper terminal sheets for the fallback.
- Video 9.5 "Volumes: keeping data", see [video scripts](../videos/video-scripts.md).

## Timed plan

| Time | Activity |
|---|---|
| 0-10 min | Recall `note.txt` disappearing (session 3); quick demo: lost data |
| 10-20 min | Environment variables: the delivery note (`-e`) with alpine |
| 20-45 min | PostgreSQL in a box: `-e POSTGRES_PASSWORD`, `-v coopdata:...`, `psql`, create a table |
| 45-60 min | Delete the box, make a new one, data still there |
| 60-70 min | Role-play: the box and the store room |
| 70-80 min | Volumes vs folders (bind mounts); listing and removing volumes |
| 80-90 min | Check for understanding, homework |

## Trainer script

**The problem (minute 0):**

> "Remember the alpine box? We wrote `note.txt`, removed the box, and the note was gone. That is fine for a note. But imagine the co-op's database: all the farmers, all the orders. We update the database image, remove the old box... and every order is lost! That would be a disaster at the market.
>
> The fix is a **volume**. A volume is like a **store room outside the box**. The box puts its important things in the store room. When we throw the box away and bring a new box, we connect it to the **same store room**, and everything is still there."

**Environment variables (minute 10):**

> "When a lorry brings a container, the driver also gives a **delivery note**: 'Deliver to Tumaini Co-op, ask for Mama Grace, gate code 1234.' The box is the same for every customer. The **note** changes the details.
>
> **Environment variables** are delivery notes for containers. The image is the same for everyone; we give each container its own settings with `-e NAME=value`. The PostgreSQL image **insists** on one note: the password for the database's main user, `POSTGRES_PASSWORD`. Without it, it refuses to start."

**Connecting to topic 04:**

> "In topic 04 we installed PostgreSQL on the computer, which took a long time. Today we get PostgreSQL in one command, and when we are done, we remove it and the laptop is clean. That is one reason people love containers."

## Hands-on activity (step by step)

Roles: Driver, Navigator, Checker. Swap every step.

**Step 1: Environment variables with a tiny box (minute 10)**

Type exactly (use **single** quotes here):
```
docker run --rm -e VILLAGE=Kilima alpine:3 sh -c 'echo Welcome to $VILLAGE'
```
Output:
```
Welcome to Kilima
```
Change the note:
```
docker run --rm -e VILLAGE=Mto alpine:3 sh -c 'echo Welcome to $VILLAGE'
```
Output: `Welcome to Mto`. Same image, different delivery note. `--rm` means "remove this box automatically when it stops", which keeps the laptop tidy.

**Step 2: PostgreSQL without the password (see the error) (minute 20)**
```
docker run -d --name coopdb postgres:16-alpine
docker ps -a
docker logs coopdb
```
STATUS is `Exited (1)`. The logs start with:
```
Error: Database is uninitialized and superuser password is not specified.
       You must specify POSTGRES_PASSWORD to a non-empty value for the
       superuser. For example, "-e POSTGRES_PASSWORD=password" on "docker run".
```
Good: the logs told us exactly what was missing. Remove the box **and** the small unnamed volume PostgreSQL made for it (`-v` here means "remove its unnamed volumes too"):
```
docker rm -v coopdb
```

**Step 3: PostgreSQL with a password and a volume**

Mac / Linux / Windows PowerShell (same command):
```
docker run -d --name coopdb -e POSTGRES_PASSWORD=practice-only-123 -v coopdata:/var/lib/postgresql/data postgres:16-alpine
```
Read it in words: "run in the background, name it coopdb, delivery note: password is practice-only-123, connect the store room **coopdata** to the place where PostgreSQL keeps its data, from the postgres 16 alpine image".

Check:
```
docker ps
docker volume ls
```
`coopdb` is `Up`. `coopdata` is in the volume list: Docker made the store room for us.

Wait about 5 seconds for the database to start, then:
```
docker logs coopdb
```
Near the end: `database system is ready to accept connections`.

**Step 4: Talk to the database with psql (topic 04 revision)**
```
docker exec -it coopdb psql -U postgres
```
The prompt changes to `postgres=#`. Type each line and press Enter (end each SQL line with `;`):
```
CREATE TABLE farmers (id SERIAL PRIMARY KEY, name TEXT, village TEXT);
INSERT INTO farmers (name, village) VALUES ('Amina', 'Kilima'), ('Juma', 'Mto');
SELECT * FROM farmers;
```
Output:
```
 id | name  | village
----+-------+---------
  1 | Amina | Kilima
  2 | Juma  | Mto
(2 rows)
```
Add one more farmer of your own. Then leave psql:
```
\q
```

**Step 5: Throw the box away (minute 45)**
```
docker rm -f coopdb
docker ps -a
docker volume ls
```
The container is gone. The volume `coopdata` is **still there**.

**Step 6: A brand new box, the same store room**
```
docker run -d --name coopdb2 -e POSTGRES_PASSWORD=practice-only-123 -v coopdata:/var/lib/postgresql/data postgres:16-alpine
```
Wait 5 seconds, then:
```
docker exec -it coopdb2 psql -U postgres -c "SELECT * FROM farmers;"
```
Amina, Juma and your farmer are all there. **The box changed; the data stayed.** Let the class cheer.

**Step 7: Compare: no volume**

```
docker run -d --name tempdb -e POSTGRES_PASSWORD=practice-only-123 postgres:16-alpine
```
Wait 5 seconds, then:
```
docker exec -it tempdb psql -U postgres -c "SELECT * FROM farmers;"
```
Error: `relation "farmers" does not exist`. Without our volume, this box has an empty, fresh database. Remove it, with its unnamed volume:
```
docker rm -f -v tempdb
```
(Why `-v`? When we give PostgreSQL no volume, it still makes an **unnamed** one with a long random name. `docker rm -v` throws that away with the box. Our named `coopdata` volume is never removed this way.)

**Step 8: Look at the delivery notes inside a box (minute 70)**
```
docker exec coopdb2 printenv POSTGRES_PASSWORD
```
It prints the password. Say: "Anyone who can use Docker on this laptop can read the delivery notes. Never use a real, important password for practice, and never put passwords inside an image (session 8)."

**Step 9: Volumes vs lent folders, and cleaning up**

> "In session 4 we **lent a folder** of our own (`-v "$(pwd)/farm-site":...`). That is good when **we** want to edit the files, like our web pages. A **named volume** (`-v coopdata:...`) is a store room that Docker looks after. That is best for database data, which we never edit by hand."

Clean up at the end:
```
docker rm -f coopdb2
docker volume rm coopdata
docker volume ls
```
Warn: `docker volume rm` **really deletes** the data. Only do it when you are sure. (Keep `coopdata` instead if you want to continue at home.)

## Role-play: the box and the store room (paper fallback)

Props: 2 boxes labelled `coopdb` and `coopdb2`, a tin labelled **VOLUME coopdata**, a paper ledger, a delivery note reading `POSTGRES_PASSWORD=practice-only-123`.

1. **No volume:** learner A (box `coopdb`) writes 2 farmer names on a ledger page and keeps it **inside** the box. Trainer: `docker rm coopdb`. The box goes to the bin, ledger and all. Learner B (new box) opens it: empty.
2. **With volume:** a new box `coopdb` gets the delivery note (can it start? only with the note!) and a string tied to the tin. The learner writes farmers on the ledger and puts it **in the tin**.
3. Trainer: `docker rm -f coopdb`. Box goes to the bin. The tin stays on the table.
4. Trainer: `docker run ... -v coopdata:... --name coopdb2`. A new learner-box is tied to the **same tin**, opens it: the farmers are there.
5. Trainer: `docker volume rm coopdata`. The tin goes in the bin. Now the data is truly gone.

Groups without a working laptop write every command from Steps 3-6 on their paper terminal and draw the tin-and-string picture beside it.

## Check for understanding (with answers)

1. **What happens to files written inside a container when you remove it?** Answer: they are lost.
2. **What is a volume, in our words?** Answer: a store room outside the box that keeps data when the box is thrown away.
3. **In `-v coopdata:/var/lib/postgresql/data`, what is `coopdata` and what is the right side?** Answer: `coopdata` is the volume's name (the store room); the right side is the folder inside the container where PostgreSQL keeps its data.
4. **What is an environment variable, in our words?** Answer: a delivery note: a setting given to a container when it starts, with `-e NAME=value`.
5. **Why did the first PostgreSQL box stop with `Exited (1)`?** Answer: it had no `POSTGRES_PASSWORD`. The logs said so.
6. **We removed `coopdb` and made `coopdb2` with the same volume. Is the farmers table there?** Answer: yes.
7. **What does `docker volume rm coopdata` do?** Answer: deletes the store room and all the data in it, for good.
8. **When would you lend a folder (like `farm-site`) instead of a named volume?** Answer: when you want to see and edit the files yourself, like web pages.

## Practice / homework

- On paper: write the command to start PostgreSQL named `marketdb`, password `practice-only-456`, with a volume called `marketdata`. (Answer: `docker run -d --name marketdb -e POSTGRES_PASSWORD=practice-only-456 -v marketdata:/var/lib/postgresql/data postgres:16-alpine`.)
- With a laptop: make an `orders` table in `marketdb` (columns: id, name, product, kg), add 3 orders, remove the container, start a new one with the same volume, check the orders are still there.
- Think: what other things in a farm business must never be lost when you change the box? (Orders, member lists, photos.)

## Trainer tips

- Leave enough time for Step 6. The "data is still there" moment is the heart of this session.
- If `psql` says `the database system is starting up`, wait a few seconds and try again.
- The Windows `docker exec -it` sometimes fails in old Windows terminals. Use Windows Terminal or PowerShell, not the old `cmd` window, or leave out `-it` and use `-c "..."` as in Step 6.
- PostgreSQL 18 and later images keep data in a different folder inside the container. That is why we use the `16` tag here, which matches the path `/var/lib/postgresql/data`. If you change the version, read the image's Docker Hub page for the right path.
- The password `practice-only-123` is a practice value. Explain that a real system uses a long, secret password kept in a `.env` file (session 7).
