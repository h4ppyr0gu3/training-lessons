# Session 5: rclone, a Program That Talks to Buckets, and Backups

**Time:** 90 minutes · **Internet:** not needed · **Handout:** [RustFS and rclone step by step](../handouts/rustfs-and-rclone-step-by-step.md) (parts 5-6) · **Video:** 5.6 Keeping files safe

## Objectives

By the end, each group can:

1. Set up **rclone** to talk to their RustFS server (door 9000) without the console. (SB3)
2. List buckets and objects, upload with an exact key, and download, using commands. (SB4)
3. Upload many photos at once **without overwriting** existing ones. (SB7)
4. Make a share link that expires (`rclone link --expire`). (SB5)
5. Make a **backup** of a bucket to a USB stick or a second folder, and check it. (SB7)
6. Explain **3-2-1 backups** and **replication** (a copy on a second server). (SB7)

## Materials

- Laptops with RustFS from Session 3 and `storage-kit/rclone-...zip` (from `rclone.org/downloads`, copied by USB)
- One USB stick per group (or a second folder on the disk)
- Paper: the group's box `coop-photos`, a second box `coop-photos-backup`, envelopes
- Handout parts 5-6

## Timed plan

| Time | What happens |
|---|---|
| 0-10 min | **Hands on:** start RustFS; unzip rclone. |
| 10-25 min | Set up rclone ("tell rclone where the store is"). |
| 25-45 min | List, upload with keys, download. |
| 45-55 min | Share link with rclone. |
| 55-75 min | Backups: copy to USB, check, 3-2-1, replication. |
| 75-90 min | Check, homework, delete rclone settings from shared laptops. |

## Trainer script

**Why a client:**

> "The console is like going to the store office and pointing at sacks. That is fine for one or two. But when the cooperative brings **200 photos** after the harvest, you want a **truck**: you load everything at once. **rclone** is our truck. It uses door **9000**, the loading bay for programs."

> "You already know commands from Python and the terminal. rclone is the same: you type exactly what you want, press Enter, and it does it."

**The remote:**

> "First we tell rclone where the store is and give it the keys. rclone calls this a **remote**. We'll call our remote `coop`. After that, `coop:coop-photos` means 'the bucket coop-photos in the coop store'."

> "Careful: rclone writes the keys into a settings file on this laptop. On a **shared** laptop, delete the remote at the end of the class."

**Backups:**

> "If the cooperative's only store burns, every sack is lost. Wise farmers keep some seed in **another place**. Computer people say **3-2-1**: keep **3 copies** of important data, on **2 different kinds** of storage (for example the laptop disk and a USB stick), with **1 copy in another place** (another building or another server)."

> "Copying a bucket to a **second server**, all the time or every night, is called **replication**. It's like a second store in the next village that gets a copy of every sack."

> "A backup you have never opened is only a hope. Always **check** that you can get files back."

## Hands-on activity (step by step)

Driver changes at each ⟳. The commands below are for Windows PowerShell; Linux differences are in brackets. On Windows type `.\rclone.exe`; on Linux `./rclone`. Below we write just `rclone`.

### A. Unzip and test rclone (5 min)

1. Start RustFS as in Session 3 (keep the window open).
2. In `storage-kit`, right-click the rclone zip → **Extract All** (Linux: **Extract Here**). Open the new folder (e.g. `rclone-v1.xx-windows-amd64`).
3. Open PowerShell in this folder (click the address bar, type `powershell`, Enter). (Linux: right-click → **Open in Terminal**, then `chmod +x rclone`.)
4. Type `.\rclone.exe version` (Linux: `./rclone version`). It prints its version number. The truck is ready.

### B. Make the remote (10 min)

Type in one line (all one command):

```
rclone config create coop s3 provider=Other access_key_id=rustfsadmin secret_access_key=rustfsadmin endpoint=http://127.0.0.1:9000
```

It prints the settings it saved, like this (the first time, a line `NOTICE: Config file ... not found - using defaults` comes first; that is fine):

```
[coop]
type = s3
endpoint = http://127.0.0.1:9000
provider = Other
access_key_id = rustfsadmin
secret_access_key = rustfsadmin
```

Now test:

```
rclone lsd coop:
```

You see your buckets, one per line, with the date they were made:
```
          -1 2026-12-22 10:02:30        -1 coop-notices
          -1 2026-12-22 10:01:02        -1 coop-photos
          -1 2026-12-22 10:03:53        -1 coop-photos-v
```
If you get an error, read the end of the long message:
- `connection refused` → RustFS isn't running, or the port isn't `9000`.
- `SignatureDoesNotMatch` (wrong secret key) or `InvalidAccessKeyId` (wrong access key) → the keys are wrong (capitals!). Fix with `rclone config delete coop` and type B again.

(Instead of one line, `rclone config` asks questions one at a time: choose **n** (new), name `coop`, storage `s3`, provider **Other** (or the closest S3-compatible choice), then the keys and the endpoint. Use it if typing the long line is hard.)

⟳

### C. List, upload, download (20 min)

```
rclone lsf -R coop:coop-photos
```
Lists every key in the bucket (`-R` = go into every prefix). It also lists the prefixes themselves, ending in `/` (e.g. `farmers/M004/`). Those are not objects, just the "folders" the keys make.

```
rclone copyto ..\photos\2026-12-22-maize.jpg coop:coop-photos/farmers/M004/2026-12-22-maize-2.jpg
```
Uploads one file with an **exact key**. (Linux: `../photos/...`.) `copyto` = "copy to this exact name".

```
rclone ls coop:coop-photos/farmers/M004
```
Shows size and name of Peter's photos.

```
rclone copy coop:coop-photos/farmers/M004 ..\downloads\M004
```
Downloads everything under the prefix into a folder `downloads\M004` (made by itself). Open it in File Explorer.

**Many photos, no overwriting:** suppose the folder `photos\harvest-M001` holds 5 photos already named like `2026-12-22-maize.jpg`:

```
rclone copy ..\photos\harvest-M001 coop:coop-photos/farmers/M001 --immutable --dry-run
```
`--dry-run` = "show me what you would do, don't do it yet". It prints one line per photo, like `NOTICE: 2026-12-22-maize.jpg: Skipped copy as --dry-run is set (size 2.033Ki)`. Read the list. Then run it again **without** `--dry-run`.

`--immutable` means: "if a key already exists with a **different** file, **stop and tell me**, don't pour over it." Try it: change one photo in the folder (copy another picture over it, same name) and run the command again. rclone refuses:
```
ERROR : 2026-12-22-maize.jpg: Source and destination exist but do not match: immutable file modified
```
(If the file is exactly the same, rclone simply skips it.)

⟳

### D. Share link (10 min)

```
rclone link --expire 1h coop:coop-photos/farmers/M004/2026-12-22-maize.jpg
```
rclone prints a long link that starts with `http://127.0.0.1:9000/coop-photos/farmers/M004/...` and contains `X-Amz-Expires=3600`. Paste it in an incognito browser window: the photo opens. Try `--expire 5m`, wait 5 minutes, reload: the server answers `Request has expired`.

A link can last at most **1 week**. If you ask for more (e.g. `--expire 8d`), rclone prints a NOTICE and makes it 1 week.

On the **trainer's class server** (Session 4), the trainer uses a remote whose endpoint is the network address (e.g. `endpoint=http://192.168.43.20:9000`). Then the link opens on phones on the same Wi-Fi.

⟳

### E. Backup and check (20 min)

1. Put in the USB stick. Find its letter in File Explorer (e.g. `E:`). (Linux: it appears under `/media/<your-name>/<stick-name>`.)
2. Copy the whole bucket to the stick:
   ```
   rclone copy coop:coop-photos E:\backup\coop-photos --progress
   ```
3. Check the copy is complete and the same:
   ```
   rclone check coop:coop-photos E:\backup\coop-photos
   ```
   The last lines say `0 differences found` and how many files match, e.g. `7 matching files`.
4. **Restore test:** delete one test object in the console (only a test one!), then copy it back from the backup:
   ```
   rclone copyto E:\backup\coop-photos\farmers\M004\2026-12-22-maize-2.jpg coop:coop-photos/farmers/M004/2026-12-22-maize-2.jpg
   ```
   Look in the console: it's back.
5. **`copy` vs `sync`, a warning:** `rclone sync A B` makes B **exactly like** A, and that includes **deleting** files in B that are not in A. If A is empty by mistake, the backup gets emptied! For backups, use `copy`. If you must use `sync`, always run with `--dry-run` first.

**Replication (two groups together, optional):** group 1's laptop runs RustFS with `RUSTFS_ADDRESS=0.0.0.0:9000` and its own keys (as the trainer did in Session 4). Group 2 adds a second remote `coop2` with `endpoint=http://<group 1 address>:9000` and copies their bucket across:
```
rclone copy coop:coop-photos coop2:coop-photos-replica --progress
```
Now the sacks are in two stores.

**Versions with rclone (if the console had no versions screen):**
```
rclone ls coop:coop-photos-v --s3-versions
```
Old versions show with a `-v` and the date and time (in UTC) added to the name, e.g.:
```
     2319 farmers/M004/2026-12-22-maize.jpg
     2224 farmers/M004/2026-12-22-maize-v2026-12-22-080357-919.jpg
```

### F. Tidy up (shared laptops, 2 min)

```
rclone config delete coop
```
This removes the saved keys from this laptop.

## Paper fallback

- **The truck:** one learner is "rclone". Others give exact orders on paper slips, e.g. `copyto maize.jpg coop:coop-photos/farmers/M004/2026-12-22-maize-2.jpg`. rclone carries the envelope to the box only if the order is exact. A wrong bucket name: "error".
- **`--immutable`:** if an envelope with the same label is already in the box, rclone refuses and says "already exists".
- **Backup:** copy each envelope's label onto a new envelope and put it in `coop-photos-backup`, in another corner of the room (the other building). **Check:** compare the two boxes label by label. Count differences.
- **`sync` danger:** empty the first box by "mistake", then do "sync" to the backup: take out of the backup everything not in the first box. Everything is gone. Lesson learned.

## Check for understanding

| # | Question / task | Answer |
|---|---|---|
| 1 | "Which door (port) does rclone use?" | 9000 (the S3 API). |
| 2 | "What is `coop:` in `coop:coop-photos`?" | The name of the remote we set up (the store address + keys). |
| 3 | "`copy` or `sync` for a backup?" | `copy` (sync can delete files in the backup). |
| 4 | "What does `--dry-run` do?" | Shows what would happen, changes nothing. |
| 5 | "What does 3-2-1 mean?" | 3 copies, 2 kinds of storage, 1 in another place. |
| 6 | "What is replication?" | Keeping a copy of the bucket on a second server. |
| 7 | Practical: "Upload `2027-01-03-beans.jpg` for M002 with rclone, then list M002's photos." | `rclone copyto ... coop:coop-photos/farmers/M002/2027-01-03-beans.jpg`, then `rclone ls coop:coop-photos/farmers/M002`. |

## Homework / practice

- Handout part 6: the backup plan. Fill it in for your cooperative, school or water committee: what to back up, where, how often, who checks.
- Think: "Where are my phone's photos backed up? Is there a copy in another place?"

## Trainer tips

- Type commands **slowly** on the projector and read each part aloud: "rclone, copy, from here, to there".
- Windows paths use `\`; bucket keys always use `/`. Point this out: "The laptop uses one kind of slash; the store uses the other."
- rclone has many more storage types (Google Drive and others). We use only S3 here.
- If the class has stronger Python learners, Session 6 does the same uploads from a program and writes the key into the database.
- The rclone settings file holds the keys in plain text. That's why step F matters on shared laptops.
