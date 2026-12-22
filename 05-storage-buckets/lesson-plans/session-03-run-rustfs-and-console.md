# Session 3: S3 and RustFS: Run a Storage Server on One Laptop, and Use the Console

**Time:** 90 minutes · **Internet:** not needed (the trainer downloads once before class) · **Handout:** [RustFS and rclone step by step](../handouts/rustfs-and-rclone-step-by-step.md) (parts 1-3) · **Video:** 5.4 RustFS, hands on

## Objectives

By the end, each group can:

1. Say what **S3** is (the common language of storage servers) and that free S3 servers exist, such as **RustFS**. (SB3)
2. Start the RustFS storage server on their laptop and keep its window open. (SB4)
3. Open the web **console** at `http://127.0.0.1:9001` and log in. (SB4)
4. Create the bucket `coop-photos`. (SB4)
5. Upload photos with correct keys (prefix `farmers/M00x/`), see their metadata, download one back, and delete a test file. (SB4, SB2)
6. Explain the two ports: `9000` is for programs (the S3 "door"), `9001` is for people (the console). (SB3)

## Materials

- Class laptops with the `storage-kit/` folder copied from USB into `Documents` (see [00-overview.md](00-overview.md), "Computer setup"):
  - `rustfs-windows-x86_64-v1.1.0.zip` or `rustfs-linux-x86_64-musl-v1.1.0.zip`
  - `photos/`: 10 sample crop photos, already named like the last part of a good key (e.g. `2026-12-22-maize.jpg`)
- About **1 GB of free disk space** per laptop: the RustFS program file is large once unzipped (about 750 MB on Linux).
- A web browser (Firefox, Chrome or Edge). No internet needed: the console is on the laptop itself.
- The group's box of labelled envelopes from Session 2 (paper fallback)
- Handout parts 1-3

## Before class (trainer)

- **Rehearse every step below on one class laptop.** The click paths here were checked on RustFS 1.1.0 on Linux. Button names can change between versions. Correct the handout by hand if yours differ.
- On Windows, the first time RustFS starts, a firewall message may appear. Because we listen only on `127.0.0.1` today, click **Cancel** (no network access is needed). In Session 4 the trainer's laptop will need **Allow on private networks**.

## Timed plan

| Time | What happens |
|---|---|
| 0-5 min | Review: key rules (2 quick bad-key cards). |
| 5-15 min | S3, the common language. Why RustFS. Two doors. |
| 15-30 min | **Hands on:** unzip and start RustFS. |
| 30-40 min | Open the console and log in. |
| 40-50 min | Create the bucket `coop-photos`. |
| 50-65 min | Upload with prefixes; browse; look at metadata. |
| 65-75 min | Download, delete a test file, stop and restart the server. |
| 75-90 min | Check, homework, tidy up. |

## Trainer script

**S3, the common language (SB3):**

> "Every co-op store in the country takes the same standard sack. A sack from one village fits on the shelf of any other store. Storage servers have a standard like that too. It is called **S3**. Amazon made it first, and now almost every storage server and app speaks it."

> "Many books and videos show a program called **MinIO** for this. Its free version has stopped: no more downloads and no more fixes. So we use **RustFS**, another free program that speaks the same S3 language. You can run it on your own laptop, for free. What you learn today works with RustFS, MinIO, Garage, SeaweedFS and the big cloud companies. The words stay the same."

(Details for the trainer are in [00-overview.md](00-overview.md), "Software status".)

**What a server is:**

> "Today **your laptop becomes the cooperative's store**. We start a program called a **server**. A server waits for people and programs to come and ask for things. While its window is open, the store is open. Close the window, and the store is closed. But the sacks stay inside, on the disk, in the folder `rustfs-data`."

**Two doors:**

> "Our store has two doors. Door **9000** is the loading bay for **trucks**: programs and apps (rclone, Python, phone apps) use it. Door **9001** is the front office for **people**: you open it in the browser and click. These numbers are called **ports**. You will learn more about ports in the internet topic."

**Login:**

> "To enter the office you need the store keeper's name and key. RustFS calls them the **Account** and the **Key**. Programs call them the **access key** and **secret key**. For practice on this laptop we use `rustfsadmin` and `rustfsadmin`. On a real server you must change them. Everybody who knows these words can open every sack."

## Hands-on activity (step by step)

Groups of 3-4 per laptop. The **driver** (hands on the keyboard) changes at each ⟳. Everyone else reads the steps aloud.

### A. Start RustFS (Windows)

1. Open **File Explorer** (⊞ + E) → `Documents` → `storage-kit`.
2. Right-click `rustfs-windows-x86_64-v1.1.0.zip` → **Extract All…** → **Extract**. A folder opens with `rustfs.exe` inside.
3. Click once in the **address bar** at the top of the File Explorer window, type `powershell`, press **Enter**. A blue window opens in this folder.
4. Type these lines one by one, pressing **Enter** after each. Copy them exactly, including the `$` and quotes:
   ```powershell
   mkdir C:\rustfs-data
   $env:RUSTFS_ACCESS_KEY = "rustfsadmin"
   $env:RUSTFS_SECRET_KEY = "rustfsadmin"
   $env:RUSTFS_ADDRESS = "127.0.0.1:9000"
   $env:RUSTFS_CONSOLE_ENABLE = "true"
   $env:RUSTFS_CONSOLE_ADDRESS = "127.0.0.1:9001"
   .\rustfs.exe C:\rustfs-data
   ```
   (If `mkdir` says the folder already exists, that is fine.)
5. The window goes **quiet**: no new prompt comes back. That means the server is running. **Don't close it.** Minimise it if you like.

### A. Start RustFS (Linux / Ubuntu)

1. Open **Files** → `Documents` → `storage-kit`. Right-click `rustfs-linux-x86_64-musl-v1.1.0.zip` → **Extract Here**. A file called `rustfs` appears next to the zip. (Wait: it is a big file.)
2. Right-click in the folder → **Open in Terminal**.
3. Type, pressing **Enter** after each line:
   ```bash
   chmod +x rustfs
   mkdir -p "$HOME/rustfs-data"
   export RUSTFS_ACCESS_KEY=rustfsadmin
   export RUSTFS_SECRET_KEY=rustfsadmin
   export RUSTFS_ADDRESS=127.0.0.1:9000
   export RUSTFS_CONSOLE_ENABLE=true
   export RUSTFS_CONSOLE_ADDRESS=127.0.0.1:9001
   ./rustfs "$HOME/rustfs-data"
   ```
4. The terminal goes **quiet**: no new prompt comes back. The server is running. Leave the terminal open.

**If it does not start:** run `./rustfs server --help` (Windows: `.\rustfs.exe server --help`) and read how your version wants the data folder. The data folder can also be given with `RUSTFS_VOLUMES` (Linux: `export RUSTFS_VOLUMES="$HOME/rustfs-data"`; Windows: `$env:RUSTFS_VOLUMES = "C:\rustfs-data"`), then run `./rustfs` with no folder after it.

**Start it only once.** On Linux, RustFS 1.1.0 does **not** complain if a second copy is started on the same port: the two share the door, and files seem to come and go. If that happens, close every RustFS window and start one.

**Other ways you will see (just say them):** on a computer with Docker, `docker run -p 9000:9000 -p 9001:9001 rustfs/rustfs` starts the same server, with the same practice login. "You will understand that line in the Docker topic." On Linux, the `.deb` package installs RustFS as a service that starts by itself.

⟳

### B. Open the console and log in

1. Open the browser. In the **address bar** type `http://127.0.0.1:9001` and press **Enter**. (`127.0.0.1` means "this same laptop". `localhost` means the same.) The browser moves by itself to a longer address ending in `/rustfs/console/...`. That is normal.
2. A **Login** page appears with the tab **Key Login**. **Account:** `rustfsadmin`. **Key:** `rustfsadmin`. Click **Login**.
3. You see the **Buckets** page. It says **No Buckets**: an empty store.
4. Try `http://127.0.0.1:9000` in a new tab. You see some code (XML) with the words **Access Denied**. That's normal: door 9000 is for programs with keys, not people.

⟳

### C. Create the bucket

1. Click **+ Create Bucket** (top right).
2. Try a bad name first: type `Coop Photos` and click **Create**. Read the red message: **"Bucket names must not contain uppercase letters"**. Why else is it bad? (The space.)
3. Clear the box and type `coop-photos`. Leave **Version** off for now. (Versioning comes next session.) Click **Create**.
4. A green **Create Success** message appears, and `coop-photos` is in the list.

⟳

### D. Upload with prefixes (keys)

We want the key `farmers/M004/2026-12-22-maize.jpg`. In RustFS 1.1.0 there is no "new folder" button: you type the prefix when you upload.

1. Click the bucket name `coop-photos` to open it. It says **No Objects**.
2. Click **Upload File/Folder**. A box **Upload File** opens.
3. In **Current Prefix**, type `farmers/M004/` (end with `/`).
4. Click **Select File**, choose `Documents/storage-kit/photos/2026-12-22-maize.jpg` → **Open**. The file appears in the list.
5. Click **Start Upload**. A panel **Task Management** shows **Upload · Success**. Close it with **×**.
6. You now see `farmers/`. Click it, then `M004/`. The photo is there. The path at the top shows `coop-photos > farmers > M004`.
7. Go back to the bucket's top level (click `coop-photos` in the path at the top). Upload `2027-01-03-beans.jpg` with prefix `farmers/M002/`. (When you are already inside a prefix, the box fills in **Current Prefix** for you.)
8. **Each learner in the group** uploads one photo into **their own** member prefix (M001, M003, M005...).
9. Click one photo's name. A panel **Object Details** opens. Read the **metadata**: **Object Name** (the full key), **Object Size**, **Object Type** (`image/jpeg`), **Last Modified Time**. Compare with the sack tag from Session 2.

**Folders are not real (show this):** inside `farmers/M002/`, delete the only file (step E2 shows how). Go back: the "folder" `M002` disappears, because no key starts with `farmers/M002/` any more.

⟳

### E. Download, delete, stop

1. **Download:** click `2026-12-22-maize.jpg` → in **Object Details** click **Download**. Open it from the **Downloads** folder. It's the same photo.
2. **Delete a test file:** upload any photo with prefix `test/`. In the list, click the **⋮** at the end of its row → **Delete**. A **Warning** box asks "Are you sure...?". Leave **Delete All Versions** unticked, and click **Delete**. (Deleting is for test files only. Real photos: never delete without asking.)
3. **Stop the server properly:** click the RustFS window and press **Ctrl + C**. The prompt comes back. (Ctrl + C = "please close the store". Don't just pull the laptop's plug.)
4. Start it again: press **↑** to get the last command back and press **Enter** (the `export`/`$env:` lines are still set in this same window). Reload the console and log in again if asked. **Your photos are still there.** They live in the `rustfs-data` folder on the disk.

**Optional look inside `rustfs-data`:** open it in the file manager. You'll see folders with the bucket names and a hidden folder `.rustfs.sys`, with files that have strange names. Say: "The store keeper has his own way of stacking sacks. **Never** move or delete things in here by hand. Always use the console or a client."

## Paper fallback

If the server won't start or there are no laptops:

1. The group's box is the bucket `coop-photos`. One learner is the **server**: they only act when someone says "door 9001: please…" or "door 9000: please…".
2. Learners make requests aloud: "Door 9001, create bucket `coop-photos`", "Upload this envelope with key `farmers/M004/2026-12-22-maize.jpg`", "Download `farmers/M002/2027-01-03-beans.jpg`", "List everything starting with `farmers/`".
3. The server learner refuses bad requests: "Bucket name `Coop Photos` is not allowed." "No object with that key."
4. When the "server" learner leaves the table (stopped), nobody can get sacks. When they come back, the box is still full: the data stayed on the disk.
5. S3 card game: show pictures of three different stores with the same "S3" sack. "Can Peter's sack go to the other store?" (Yes: same standard.)

## Check for understanding

| # | Question / task | Answer |
|---|---|---|
| 1 | "What is S3?" | The common language (standard) that storage servers and apps use. RustFS, MinIO and the cloud companies all speak it. |
| 2 | "Which port is the console, and which is for programs?" | 9001 console (people); 9000 S3 API (programs). |
| 3 | "You closed the RustFS window. Can you open the console?" | No. The server is stopped. Start it again; the files are still on the disk. |
| 4 | "What does `127.0.0.1` (or `localhost`) mean?" | This same computer. |
| 5 | "You uploaded `2026-12-22-maize.jpg` with prefix `farmers/M004/`. What is the full key?" | `farmers/M004/2026-12-22-maize.jpg` |
| 6 | "Why did the `M002` folder disappear?" | Folders are only prefixes; when no key starts with `farmers/M002/`, there is nothing to show. |
| 7 | Practical: "Upload a photo for M005 and download it again." | Object at `farmers/M005/...`; file opens from Downloads. |

## Homework / practice

- Watch video 5.4 again and do its pause task.
- Handout parts 1-3: read the steps aloud to a partner, in your own language, without the laptop.
- On paper: list the keys of every object now in your group's bucket.
- Think: "Our server is on one laptop. What happens to the photos if this laptop breaks?" (Answer next session and in Session 5: backups.)

## Trainer tips

- **Most common problem:** the learner closed the server window. Teach "window open = store open".
- Second most common: typing `https://` or port `9000` for the console. Write `http://127.0.0.1:9001` big on the board.
- The quiet window surprises people: "Is it broken?" No. RustFS 1.1.0 prints nothing while it works. Test it by opening the console.
- `127.0.0.1` in `RUSTFS_ADDRESS` means only this laptop can connect. That's the safe choice for practice. In Session 4 the trainer runs one shared server with `0.0.0.0` so the whole class can reach it.
- If the console looks different from the steps (a new version), let learners **find** the button: "Look for something that says Bucket… Upload… Download…". Finding buttons is a real skill.
- If a group finishes early, they upload the docs and water point examples from Session 2 (`docs/minutes/...`, `waterpoints/WP03/...`), using any small file renamed with the right ending.
- In the Docker topic (09), the same server runs from the image `rustfs/rustfs`, with the same practice login `rustfsadmin` / `rustfsadmin`.
