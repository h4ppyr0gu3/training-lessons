# 05 Storage Buckets: Course Overview (Trainer)

**Comes after:** 03 Spreadsheets and 04 Databases. **Comes before:** 06 Apps (MIT App Inventor), then 07 Internet, 08 Websites and 09 Docker.

**Objective (from the learning plan):** learners understand where photos, videos and documents are kept in real systems. The files go in a storage bucket, and the database only keeps each file's label (its key). This completes the picture of how an app remembers everything.

## The story so far: where do we keep things?

This topic finishes the story of "how we keep data safe and shared" (persistence):

| Step | Where the data lives | Like... |
|---|---|---|
| 1 | Paper book | The cooperative's register book on the shelf |
| 2 | Spreadsheet (03) | The same book, but the computer adds the totals |
| 3 | Database (04) | One shared register with rules: no member number twice, every contribution belongs to a real member |
| 4 | **Storage bucket (this topic)** | **The store room or silo.** The big, heavy things (photos, videos, PDFs, voice notes) go here. Each one gets a **label**, and the register writes down that label. |

The one picture to keep on the wall for the whole topic:

```
   PHONE PHOTO                STORE ROOM (bucket: coop-photos)          REGISTER (database: coop.db)
  [ maize.jpg ]  --upload-->  sack labelled                    <-----   photos table
                              farmers/M004/2026-12-22-maize.jpg          member_no | object_key                         | taken_on
                                                                         M004      | farmers/M004/2026-12-22-maize.jpg  | 2026-12-22
```

- The **database** keeps short facts: who, when, which crop, and the **label (key)**.
- The **bucket** keeps the heavy file itself.
- To show the photo later, the app reads the key from the register, then fetches the sack from the store room.

**About the key pattern.** The learning plan's example key is `farms/0042/2026-12-22-maize.jpg`. In these lessons we use `farmers/M004/2026-12-22-maize.jpg`, because the `coop.db` from the database topic numbers members `M001` to `M008`. The idea is the same: area, member, date, crop. Member M004 is Peter Phiri and M002 is John Banda, as in `coop.db`.

## Words we use (same words in every session)

| Word | Meaning | Farm picture |
|---|---|---|
| **Object storage** | Keeping files as objects in buckets, on a storage server | The co-op's store |
| **Bucket** | A named container for files on a storage server | The store room or silo |
| **Object** | One file kept in a bucket, plus its tag information | One sack |
| **Key** | The full name of the object, like a path: `farmers/M004/2026-12-22-maize.jpg` | The label painted on the sack, also written in the register |
| **Prefix** | The first part of a key, used like a folder: `farmers/M004/` | One corner of the store room for one farmer |
| **Metadata** | Facts about the object: size, type, date, your own notes | The tag on the sack: weight, date, type of grain |
| **Versioning** | Keep old copies when a file is replaced | Keep the old sack; don't pour new grain on top of it |
| **Private** | Only people with the keys can open it (the default) | The locked store |
| **Public** | Anyone with the address can see it | An open market stall |
| **Share link (presigned link)** | A link that lets someone open one object until it expires | A gate pass, valid until 5 o'clock |
| **S3** | The common "language" that storage servers and apps use | The standard size of sack every store can take |
| **Endpoint** | The address of the storage server, e.g. `http://127.0.0.1:9000` | The address of the store |
| **Access key / secret key** | The username and password for programs | The store keeper's name and his key |

## Outcomes and where they are taught

| Code | Outcome (from the learning plan) | Taught in | Checked in |
|---|---|---|---|
| SB1 | Explain why files don't go inside database tables (size, speed, backups) | S1, S6 | S1 check, assessment task 1 |
| SB2 | Use the words bucket, object, key, metadata and versioning | S2 (bucket, object, key, prefix, metadata), S3 (metadata on screen), S4 (versioning) | S2 and S4 checks, task 2 |
| SB3 | Know S3 is the common standard, and that S3-compatible servers can be run for free (the course uses RustFS) | S3, S7 (cloud) | S3 and S7 checks, task 3 |
| SB4 | Run RustFS, create a bucket, upload, download and delete objects in the web console | S3 | S3 check, tasks 4-5 |
| SB5 | Set a bucket private or public, and make a share link that expires | S4, S5 (link with rclone) | S4 check, task 6 |
| SB6 | Upload a photo, store its key in a database row, then show the photo from that row | S6 (everyone by hand; stronger learners also in Python) | S6 check, **main task** (below) |
| SB7 | Name keys so they never clash, keep copies and backups, and protect people's photos | S2 (keys), S4 (versioning, private), S5 (backups), S7 (privacy) | S5 and S7 checks, tasks 7-8 |

## Goals: at the end, learners can DO this

1. Explain, with the register-and-store-room picture, why photos and videos are kept in a bucket and only the **key** is kept in the database. (SB1)
2. Make good keys: `farmers/M004/2026-12-22-maize.jpg` (small letters, no spaces, date as YYYY-MM-DD, never reuse a key). (SB2, SB7)
3. Say what S3 is, and start a free S3 server (RustFS) on a laptop. (SB3, SB4)
4. Create a bucket, upload, download, find files by prefix, and delete a test file in the console. (SB4)
5. Explain private vs public, make a share link that expires, and say when to use each. (SB5)
6. Turn on versioning and get back an old version. (SB2, SB7)
7. Use **rclone** to copy files to and from a bucket and to make a backup copy. (SB7)
8. Upload three photos, write their keys in the `photos` table, and find the right photo from any row. (SB6) Stronger learners do the same with a Python program.
9. Follow good habits: ask before photographing people, keep people's photos private, delete on request, keep backups, check costs before using cloud storage. (SB7)

## Sessions

7 sessions, 75-90 minutes each (about 9 hours, as in the curriculum). This matches the learning plan. Sessions 1-2 need no computer at all.

| # | File | Topic | Outcomes | Time | Internet? |
|---|---|---|---|---|---|
| 1 | [session-01-where-files-live.md](session-01-where-files-live.md) | Where do files live? Register vs store room | SB1 | 75 min | No |
| 2 | [session-02-buckets-objects-keys.md](session-02-buckets-objects-keys.md) | Bucket, object, key, metadata; naming keys | SB2, SB7 | 75 min | No |
| 3 | [session-03-run-rustfs-and-console.md](session-03-run-rustfs-and-console.md) | S3 and RustFS; run a storage server; the console | SB3, SB4, SB2 | 90 min | No (after setup) |
| 4 | [session-04-private-public-links-versions.md](session-04-private-public-links-versions.md) | Private vs public, share links, versioning | SB5, SB2, SB7 | 75 min | No |
| 5 | [session-05-rclone-and-backups.md](session-05-rclone-and-backups.md) | rclone client, backups, a second copy | SB7, SB5 | 90 min | No |
| 6 | [session-06-photo-key-database.md](session-06-photo-key-database.md) | Photo → bucket → key in the `photos` table → photo back (by hand; Python for stronger learners) | SB6, SB1 | 90 min | No |
| 7 | [session-07-project-cloud-privacy-assessment.md](session-07-project-cloud-privacy-assessment.md) | Project, cloud storage and costs, privacy, assessment | SB3, SB7, all | 90 min | A little (optional) |

## Prerequisites

From the learning plan: **Databases DB2-DB4** and **Computer Basics CB7**.

- **Computer Basics (CB7):** save a file into a named folder, then find, rename and move it. Also: capitals matter, copy and paste.
- **Databases (DB2-DB4):** a table with a primary key, a foreign key (`members` ↔ `contributions`), `CREATE TABLE`, `INSERT`, `SELECT ... WHERE ... ORDER BY`. Helpful: `JOIN` (DB6). The `coop.db` file in `Documents/coop/` with the `members` table (M001 to M008), made from the starter script in the database topic's handout [DB Browser step by step](../../04-databases/handouts/db-browser-step-by-step.md), section 9.
- **Programming (only for the Python part of Session 6):** variables, `if/else`, functions, running a `.py` file.

## Software status (checked 22 December 2026; check again before you teach)

- **RustFS** is what we use. It is a free S3-compatible server under the Apache-2.0 licence. Version **1.1.0** came out on 18 December 2026. GitHub Releases (`github.com/rustfs/rustfs/releases`) has ready-made files: `rustfs-windows-x86_64-v1.1.0.zip`, `rustfs-linux-x86_64-musl-v1.1.0.zip` (also `gnu`, ARM `aarch64`, macOS, `.deb` and `.rpm`) and a `SHA256SUMS` file. Each zip holds one program file (`rustfs` or `rustfs.exe`). It uses S3 port `9000`, the web console at `http://127.0.0.1:9001`, and default login `rustfsadmin` / `rustfsadmin`. The zips are large (about 220-260 MB), so download them once and copy them by USB.
- **Why not MinIO?** Many books and videos use MinIO. Its free edition has stopped: the `minio/minio` and `minio/mc` code is archived on GitHub (no more fixes), and the old download site `dl.min.io` answers "410 Gone" for the free files. The company now sells a product called AIStor. If your centre has an old MinIO program file, don't keep real data in it: it will never get fixes.
- **Other free S3-compatible servers (just name them):** Garage and SeaweedFS.
- **Cloud services that speak S3:** Amazon S3, Cloudflare R2, Backblaze B2, Wasabi and others. They charge for storage and often for downloads. **Check current prices.** We don't give numbers here.
- **Clients (programs that talk to a bucket):**
  - **rclone:** free, one program file, Windows, Linux and macOS. Checked with v1.76.1.
  - **Python `boto3`:** used in Session 6 (stronger learners). Checked with boto3 1.45.6.
- **Docker (topic 09):** RustFS also comes as a Docker image, `rustfs/rustfs`. Learners meet it in the Docker topic. Teach the plain program file here.

**What was tested (22 December 2026, on Linux, RustFS 1.1.0 musl zip, rclone 1.76.1, boto3 1.45.6, Python 3.12):** starting RustFS with the Session 3 lines; the console login, create bucket (and its capital-letter error), upload with **Current Prefix**, object details, download button, delete with the warning box, **Temporary URL** share links (and a changed signature being refused); versioning from the **Create Bucket** switch, the **Versions** box and the delete marker; private access refused; public access with `bucket_access.py`; every rclone command in Session 5; the Python programs and SQL in Session 6; stop with Ctrl + C and restart with the files still there; the Docker image `rustfs/rustfs` with the default login. **Not tested:** the Windows steps (PowerShell lines, `rustfs.exe`, firewall message), the shared class server reached from other devices over Wi-Fi, and a share link opened on a phone.

**Known RustFS 1.1.0 quirks (found in testing):**
- The window prints nothing while the server runs. Quiet = running.
- On Linux a second copy on the same port starts without any error, and the two share the port. Start it only once.
- The console's **Bucket Settings** page shows **Access Policy** but had no button to change it. Session 4 gives a small Python program for the trainer instead.
- Share links made in the console point to the console door (`:9001`) and also stop when your console login ends. Links from rclone or Python point to `:9000`.

**Teaching point:** we teach **S3 ideas** (bucket, object, key, share link). Those stay the same whichever server you use. Server names come and go, as MinIO just showed. The skill stays.

## Materials

**For every session:**
- Wall poster: the register-and-store-room picture above
- The words table above, printed large
- Handouts (one per learner, at least 14 pt):

| Handout | Use in sessions |
|---|---|
| [Object storage words and key naming](../handouts/object-storage-words-and-key-naming.md) | 1, 2, 3, 4, 7 |
| [RustFS and rclone step by step](../handouts/rustfs-and-rclone-step-by-step.md) | 3, 4, 5, 6 |
| [Practice with answers](../handouts/practice-with-answers.md) | homework, 7 |

- Videos 5.1-5.6 (scripts: [../videos/video-scripts.md](../videos/video-scripts.md)):

| Video | Watch in or after session |
|---|---|
| 5.1 Where do photos live? | 1 |
| 5.2 Buckets, objects and keys | 2 |
| 5.3 The database and the bucket together | 6 (also as a preview at the end of 1) |
| 5.4 RustFS, hands on | 3 |
| 5.5 Private, public and share links | 4 |
| 5.6 Keeping files safe | 5 |

**Unplugged kit (the paper fallback for every session):**
- A cardboard box labelled `coop-photos` (the bucket) and a second box `coop-photos-backup`
- 20 envelopes or small paper bags (the sacks / objects), sticky labels, markers
- Drawings or printed photos of crops (maize, beans, cassava, tomatoes), one water point, one receipt
- A "register" sheet with the `photos` table columns: `photo_id | member_no | object_key | taken_on | crop | note`
- "Gate pass" cards with a time written on them (share links)
- A padlock picture card (private) and a market stall picture card (public)

**Computer setup (trainer, before Session 3, with internet once):**
1. On the trainer laptop, download from the RustFS GitHub Releases page (`github.com/rustfs/rustfs/releases`) the zip file for your laptops (Windows: `rustfs-windows-x86_64-v1.1.0.zip`; Linux: `rustfs-linux-x86_64-musl-v1.1.0.zip`) and `SHA256SUMS`.
2. Check the file is not damaged:
   - Linux: `sha256sum -c SHA256SUMS --ignore-missing`. It must say `rustfs-linux-x86_64-musl-v1.1.0.zip: OK`.
   - Windows PowerShell: `Get-FileHash .\rustfs-windows-x86_64-v1.1.0.zip`. Compare the long code with the line in `SHA256SUMS` (capitals don't matter in this code).
3. Download **rclone** from `rclone.org/downloads` (zip for Windows or Linux).
4. For Session 6 (Python part): on an online computer run `pip download boto3 -d wheels` (use the same Python version and system as the class laptops) and copy the `wheels` folder.
5. Put everything on a USB stick in a folder `storage-kit/`, together with 10 sample photos (crop photos taken by the trainer, **no faces**), renamed like `2026-12-22-maize.jpg`. Also make a folder `storage-kit/photos/new/` with a **different** maize picture saved with the **same** name (for versioning in Session 4), and `storage-kit/photos/2026-12-price-list.jpg` (a photo of a hand-written price list, no people).
6. Copy `storage-kit/` to every class laptop, into `Documents`. **Rehearse Sessions 3-6 on one class laptop.** Console button names change between versions, so check the click paths in the lesson plans against what you see, and correct the handout by hand if needed.

**Projector** if available; otherwise groups gather round one laptop.

## Assessment (from "How we check")

**Main task (SB6, every learner):** the learner uploads **three crop photos for one member** into the bucket, records the three keys in a `photos` table, and the trainer **picks a row**. The learner must **produce the right photo** from that row (read the key, find the object in the console, download or share-link it, and open it). Session 6 practises exactly this; Session 7 assesses it.

**Supporting tasks (tick on the sheet):**

| # | Task | Pass looks like | Code |
|---|---|---|---|
| 1 | Explain, with the box and envelopes, why the photo goes in the bucket and the key goes in the register | Says "the database keeps the label, the store room keeps the sack" or similar, and one reason (size, speed or backups) | SB1 |
| 2 | Write the key for: member M007, beans photo, taken 5 January 2027. Name the bucket, the object and the key in it | `farmers/M007/2027-01-05-beans.jpg`; points to each part | SB2, SB7 |
| 3 | Say what S3 is, and start RustFS and log in to the console | "The common language of storage servers"; console open at `127.0.0.1:9001` | SB3, SB4 |
| 4 | Create a bucket and upload a photo with a correct key (into prefix `farmers/M00x/`) | Object visible under the right prefix | SB4 |
| 5 | Download the photo back and open it; delete a test object | Picture opens; only the test object is gone | SB4 |
| 6 | Make a share link that expires in 1 hour, and say who can open it | Link works in a private window; "anyone who has the link, until it expires" | SB5 |
| 7 | Copy the bucket to a backup folder with rclone, and check it | `rclone copy` runs; `rclone check` says `0 differences found` | SB7 |
| 8 | Say two privacy rules for photos of people | Ask first; keep private; delete on request; no names in keys | SB7 |

**Passing:** the main task, plus at least 6 of the 8 supporting tasks. Stronger learners may also show the Python way (`save_photo.py`, then `show_photos.py`); this is a bonus, not needed to pass.

### Tick-sheet (one row per learner)

Copy this onto paper. Tick a box only when the learner **showed** it.

| Learner | SB1 | SB2 | SB3 | SB4 | SB5 | SB6 (main task) | SB7 | Python bonus | Notes |
|---|---|---|---|---|---|---|---|---|---|
| | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | |
| | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | |
| | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | |

## Common difficulties

| Difficulty | What to do |
|---|---|
| "Why not just put the photo in the database?" | Session 1: the register book would weigh as much as the store room. Let them hold a thick bundle of paper vs one register page. |
| Thinks folders really exist in the bucket | Say: "The slashes are just part of the label. The console shows them like folders to help us." Show that deleting the last object makes the "folder" disappear. |
| Keys with spaces and capitals (`Peter Maize Photo.JPG`) | Practise the key rules every session. Use the "bad key / good key" game. |
| Bucket name refused | Bucket names: 3-63 characters, small letters, numbers, `-` and `.` only; no spaces, no `_`, no capitals. |
| Console won't open | Is the RustFS window still running? Is it port `9001`, not `9000`? Type `http://`, not `https://`. |
| Login fails | Capitals matter in keys and passwords (Computer Basics). Check Caps Lock. |
| Share link stops working | It expired, or the server was stopped, or the link was made with `127.0.0.1` and opened on another device (see Session 4). |
| Fear of deleting | Good! Teach: test bucket first, versioning on, backup before deleting. |
| Shared laptop: everyone wants to upload | Each learner uses their own prefix: `farmers/M001/`, `farmers/M002/`... |
| Windows asks about the firewall when RustFS starts | On the learners' laptops click **Cancel**: we only use `127.0.0.1` (this laptop). Only the trainer's shared server (Session 4) needs **Allow on private networks**. |
| "database is locked" in Session 6 | DB Browser still has unsaved changes. Click **Write Changes** or close the database. |
