# Session 6: Photo → Bucket → Key in the Register → Photo Back

**Time:** 90 minutes · **Internet:** not needed (boto3 copied by USB for the Python part) · **Level:** Part 1 is for **everyone**. Part 2 (Python) is for learners who are comfortable with Python and SQL; the others do more rounds of Part 1. · **Handout:** [RustFS and rclone step by step](../handouts/rustfs-and-rclone-step-by-step.md) (part 7) · **Video:** 5.3 The database and the bucket together

This session joins all three topics: **spreadsheet → database → bucket**. It is the practice for the topic's main assessment task: *upload three crop photos for a member, record the keys in a `photos` table, and produce the right photo when the trainer picks a row.*

## Objectives

By the end, each learner can:

1. Add a `photos` table to `coop.db` with a **foreign key** to `members`. (SB6)
2. Upload three photos for one member, and write each key into a row of `photos`. (SB6)
3. Given any row, read the key and **produce the right photo** from the bucket. (SB6)
4. Explain why the table keeps only the key, not the photo. (SB1)
5. Say what goes wrong if only one of the two steps (upload, insert) happens. (SB6, SB7)
6. Stronger learners: run a Python program that does the four steps (check member, make key, upload, insert), then shows the photos with a `JOIN` and share links. (SB6, SB5)

## Materials

- Laptops with: RustFS running (Session 3), the bucket `coop-photos`, DB Browser for SQLite, `coop.db` in `Documents/coop/` (from the database topic)
- Sample photos in `storage-kit/photos/`
- "Pick a row" cards: small slips with the numbers 1, 2 and 3 (one set per pair)
- For Part 2 only: Python 3, `storage-kit/wheels/` (boto3 and the packages it needs, downloaded by the trainer on an online computer with `pip download boto3 -d wheels`, same Python version and system as the class laptops), and `storage-kit/python/save_photo.py` and `show_photos.py` (full text below; the trainer types them in once and copies them by USB)
- Paper: box, envelopes, register sheet (fallback)

## Timed plan

| Time | What happens |
|---|---|
| 0-10 min | **Hands on:** start RustFS; log in to the console. Python group: install boto3 from the USB folder. |
| 10-20 min | Everyone: add the `photos` table in DB Browser. |
| 20-45 min | **Part 1 (everyone):** three photos for one member → bucket; three rows in `photos`; the "pick a row" game in pairs. |
| 45-70 min | **Part 2 (stronger learners):** read and run `save_photo.py` and `show_photos.py`. The others: a second round of Part 1 with another member, then make a share link from a row with rclone (Session 5). |
| 70-80 min | Everyone: what if it breaks halfway? Orphans and broken links. How a phone app does this. |
| 80-90 min | Check and homework. |

## Trainer script

> "Remember the role play in Session 1: the **farmer** brings the photo, the **store keeper** labels the sack and stores it, the **clerk** writes the line in the register, the **app** asks to see the photos. Today you do all the jobs on the laptop: the console is the store keeper, DB Browser is the clerk's register."

> "There are always four steps, in this order:
> 1. Ask the register: is M004 a real member?
> 2. Make the label: `farmers/M004/2026-12-22-maize.jpg`, and check that label isn't used yet.
> 3. Put the sack in the store: upload.
> 4. Write the line in the register: insert a row with the key."

> "Why check the member first? It's the same rule as the foreign key: no contribution, and no photo, for a member who doesn't exist."

> "And to **show** a photo, we go backwards: find the row, read the key, open the object with that exact key."

**For the Python group:**

> "Python can do all four jobs in a few seconds. A real app works like this."

**How phone apps do it (end of session):**

> "Next you'll build phone apps in App Inventor. A phone app should **not** carry the store keeper's keys: anyone could take the phone apart and find them. Instead the phone sends the photo to a small **web service** (a program on a server, like our Python program). The service checks, uploads to the bucket and writes the row. When the app wants to show the photo, the service gives it a **share link** that expires. You'll learn how web services work in the internet and websites topics."

## Hands-on activity (step by step)

Driver changes at each ⟳.

### Add the `photos` table (everyone, 10 min)

1. Open **DB Browser for SQLite** → **Open Database** → `Documents/coop/coop.db`.
2. Tab **Execute SQL**. Type and run (▶ or Ctrl + Return):
   ```sql
   CREATE TABLE IF NOT EXISTS photos (
       photo_id   INTEGER PRIMARY KEY,
       member_no  TEXT NOT NULL REFERENCES members(member_no),
       object_key TEXT NOT NULL UNIQUE,
       taken_on   TEXT,
       crop       TEXT,
       note       TEXT
   );
   ```
3. Click **Write Changes** (Ctrl + S).

Explain each line using the database topic: `photo_id` = row number; `member_no` must be a real member (foreign key); `object_key` = the label, `UNIQUE` because two rows must never point to the same sack; no photo inside the table, only its key.

**If `coop.db` is missing** (learner missed the database topic): make it now in DB Browser (**New Database** → `Documents/coop/coop.db`) and run the starter script from the database handout [DB Browser step by step](../../04-databases/handouts/db-browser-step-by-step.md), section 9. Then create `photos` as above.

⟳

### Part 1 (everyone). Three photos, three rows, pick a row (25 min)

Each pair chooses **one member** (e.g. M004, Peter Phiri). We use M004 below.

**1. Check the member (step 1).** In **Execute SQL**:
```sql
SELECT member_no, full_name FROM members WHERE member_no = 'M004';
```
One row: `M004 | Peter Phiri`. No row? Choose a real member.

**2. Write the three keys on paper (step 2)** before you upload, using today's date and three crops, e.g.:
```
farmers/M004/2026-12-22-maize.jpg
farmers/M004/2026-12-22-beans.jpg
farmers/M004/2026-12-22-cassava.jpg
```
If a key is already in the bucket (look in `farmers/M004/` in the console), add `-2`.

**3. Upload (step 3).** In the console (`http://127.0.0.1:9001`): open `coop-photos` → **Upload File/Folder** → **Current Prefix** `farmers/M004/` → **Select File** → choose a photo → **Start Upload**. The file name must be the last part of your key, e.g. `2026-12-22-maize.jpg`. Rename the photo on the laptop first if needed (Computer Basics). Do this for all three photos. Then open `farmers` → `M004`, click each photo, and check that its **Object Name** matches your paper exactly.

**4. Write the rows (step 4).** In DB Browser → **Execute SQL**:
```sql
INSERT INTO photos (member_no, object_key, taken_on, crop, note) VALUES
('M004', 'farmers/M004/2026-12-22-maize.jpg',   '2026-12-22', 'maize',   'leaves yellow'),
('M004', 'farmers/M004/2026-12-22-beans.jpg',   '2026-12-22', 'beans',   ''),
('M004', 'farmers/M004/2026-12-22-cassava.jpg', '2026-12-22', 'cassava', '');
```
Copy each key **exactly** from the console: one wrong letter and the row points to nothing. Click **Write Changes**. Then look:
```sql
SELECT photo_id, member_no, object_key, crop FROM photos;
```
On a fresh table this shows rows 1, 2 and 3.

**5. Pick a row (the assessment game).** Partner A turns the laptop away. Partner B picks a number card (1, 2 or 3) and says it. Partner A must **produce that photo**:
1. In DB Browser run `SELECT object_key FROM photos WHERE photo_id = 2;` (with the number B picked).
2. Read the key, e.g. `farmers/M004/2026-12-22-beans.jpg`.
3. In the console open `coop-photos` → `farmers` → `M004` → click `2026-12-22-beans.jpg` → **Download** (or **Generate URL** under **Temporary URL Expiration**) → open it.
4. B checks: is it the beans photo? Swap roles. Do three rounds.

Say: "The row didn't hold the photo. It held the **label**. The label led us to the sack."

⟳

### Part 2 (stronger learners). The same four steps in Python

The others do a second round of Part 1 with another member, then make a share link for one row with rclone: `rclone link --expire 1h coop:coop-photos/<the key from the row>` (Session 5, part D).

### 2A. Install boto3 without internet (5 min)

**Windows (PowerShell, in `Documents\storage-kit`):**
```powershell
py -m pip install --no-index --find-links wheels boto3
```

**Linux (terminal, in `~/Documents/storage-kit`):** newer Ubuntu refuses to install into the system Python, so make a small private Python first (a "virtual environment"):
```bash
python3 -m venv ~/coop-venv
~/coop-venv/bin/pip install --no-index --find-links wheels boto3
```
On Linux, run the programs below with `~/coop-venv/bin/python` instead of `python`.

Test: `py -c "import boto3; print(boto3.__version__)"` (Linux: `~/coop-venv/bin/python -c "..."`). It prints a version number.

### 2B. Close the database first (1 min)

The `photos` table is already made (above). In DB Browser click **Write Changes**, then **File → Close Database**, so Python can write to it. (SQLite lets only one writer at a time.)

### 2C. The program `save_photo.py` (read together, then run)

Copy from `storage-kit/python/` into `Documents/coop/`. Here is the full text:

```python
# save_photo.py - Tumaini Farmers Cooperative
# Puts one crop photo in the bucket, then writes its key in the register (SQLite).
import os
import mimetypes
import sqlite3
import datetime

import boto3
from botocore.config import Config
from botocore.exceptions import ClientError

# ---- settings (change these) ----
ENDPOINT = "http://127.0.0.1:9000"           # the storage server (S3 API port)
ACCESS_KEY = "rustfsadmin"                    # classroom only
SECRET_KEY = "rustfsadmin"                    # classroom only
BUCKET = "coop-photos"
DB_FILE = os.path.join(os.path.expanduser("~"), "Documents", "coop", "coop.db")


def make_key(member_no, taken_on, crop, ext="jpg"):
    """Build the label for the sack: farmers/M004/2026-12-22-maize.jpg"""
    member_no = member_no.strip().upper()
    crop = crop.strip().lower().replace(" ", "-")
    ext = ext.strip().lower().lstrip(".")
    return f"farmers/{member_no}/{taken_on}-{crop}.{ext}"


def connect_storage():
    return boto3.client(
        "s3",
        endpoint_url=ENDPOINT,
        aws_access_key_id=ACCESS_KEY,
        aws_secret_access_key=SECRET_KEY,
        region_name="us-east-1",
        config=Config(
            signature_version="s3v4",
            s3={"addressing_style": "path"},
            request_checksum_calculation="when_required",
            response_checksum_validation="when_required",
        ),
    )


def key_exists(s3, key):
    try:
        s3.head_object(Bucket=BUCKET, Key=key)
        return True
    except ClientError:
        return False


def save_photo(s3, db, photo_path, member_no, crop, note=""):
    member_no = member_no.strip().upper()
    crop = crop.strip().lower()                       # "Maize " -> "maize"
    taken_on = datetime.date.today().isoformat()      # e.g. 2026-12-22

    # 1. Is this a real member? Ask the register first.
    row = db.execute("SELECT full_name FROM members WHERE member_no = ?",
                     (member_no,)).fetchone()
    if row is None:
        print("No member", member_no, "- nothing saved.")
        return None

    # 2. Make the label (key). Never pour over an old sack.
    ext = os.path.splitext(photo_path)[1] or ".jpg"
    key = make_key(member_no, taken_on, crop, ext)
    if key_exists(s3, key):
        print("Key already used:", key, "- add a note or a number, e.g. maize-2")
        return None

    # 3. Put the sack in the store room (upload the file).
    content_type = mimetypes.guess_type(photo_path)[0] or "application/octet-stream"
    s3.upload_file(photo_path, BUCKET, key,
                   ExtraArgs={"ContentType": content_type,
                              "Metadata": {"member": member_no, "crop": crop}})

    # 4. Write the label in the register (insert a row).
    db.execute("INSERT INTO photos (member_no, object_key, taken_on, crop, note) "
               "VALUES (?, ?, ?, ?, ?)", (member_no, key, taken_on, crop, note))
    db.commit()
    print("Saved for", row[0], "->", key)
    return key


def share_link(s3, key, seconds=3600):
    """A gate pass that expires: anyone with the link can see the photo until it expires."""
    return s3.generate_presigned_url("get_object",
                                     Params={"Bucket": BUCKET, "Key": key},
                                     ExpiresIn=seconds)


if __name__ == "__main__":
    db = sqlite3.connect(DB_FILE)
    db.execute("PRAGMA foreign_keys = ON")
    s3 = connect_storage()
    photo = input("Photo file (e.g. maize.jpg): ").strip()
    member = input("Member number (e.g. M004): ").strip()
    crop = input("Crop (e.g. maize): ").strip()
    note = input("Note (optional): ").strip()
    key = save_photo(s3, db, photo, member, crop, note)
    if key:
        print("Share link (1 hour):")
        print(share_link(s3, key))
    db.close()
```

**Read it aloud together (10 min).** Point to:

- **Settings at the top:** the store's address (door 9000), the keys, the bucket name, the database file. A real program reads the keys from a safe place, not from the code. Classroom only!
- **`make_key`:** our key rules from Session 2, done by the computer: `.strip()` removes spaces, `.upper()` makes `m004` into `M004`, `.lower()` makes `Maize` into `maize`. (Same idea as cleaning `John`/`JOHN`/`john ` in Computer Basics.)
- **The `Config` lines:** they make boto3 (written for Amazon) talk politely to other S3 servers like RustFS: use the modern signature (`s3v4`), use the address style `http://server/bucket/key` (RustFS 1.1.0 expects this style unless it is set up otherwise), and don't add extra checks some servers don't understand. Copy them; don't worry about the details.
- **The `?` in SQL:** Python fills them in safely. Never glue user typing into SQL text yourself.
- **The 4 numbered steps:** the same 4 jobs as the role play.

⟳

### 2D. Run it (15 min)

1. Make sure RustFS is running and `coop-photos` exists.
2. In PowerShell, in `Documents\coop`, copy a photo here, then run:
   ```powershell
   copy ..\storage-kit\photos\2027-01-03-beans.jpg beans.jpg
   py save_photo.py
   ```
   (Linux: `cp ../storage-kit/photos/2027-01-03-beans.jpg beans.jpg` then `~/coop-venv/bin/python save_photo.py`.)
3. Answer the four questions: `beans.jpg`, `m002`, `Beans`, and press **Enter** for no note. The screen shows:
   ```
   Photo file (e.g. maize.jpg): beans.jpg
   Member number (e.g. M004): m002
   Crop (e.g. maize): Beans
   Note (optional):
   Saved for John Banda -> farmers/M002/2026-12-22-beans.jpg
   Share link (1 hour):
   http://127.0.0.1:9000/coop-photos/farmers/M002/2026-12-22-beans.jpg?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=...
   ```
   (Your date will be today's date. The end of the link is different every time.) Notice: `m002` became `M002` and `Beans` became `beans`, by the program.
4. **Check the store:** in the console (`http://127.0.0.1:9001`), open `coop-photos` → `farmers` → `M002`. The photo is there. Click it → **Metadata** tab: you see the tags the program added, `member` and `crop`.
5. **Check the register:** open `coop.db` in DB Browser → **Browse Data** → table `photos`. One new row with the same key. Close the database again before the next run.
6. **Try the checks:**
   - Run again with the same answers → `Key already used: farmers/M002/2026-12-22-beans.jpg - add a note or a number, e.g. maize-2`. Nothing was poured over. (To save a second beans photo today, type the crop as `beans-2`.)
   - Run with member `M999` → `No member M999 - nothing saved.`
   - Run with member `M004` and crop `sweet potato` → `Saved for Peter Phiri -> farmers/M004/2026-12-22-sweet-potato.jpg`.
   - If you did Part 1 today with M004 maize, then M004 + maize gives `Key already used`, because that key is already in the bucket. Good: the program checked first.
7. Each learner saves one photo for a different member (M001-M008).

⟳

### 2E. The "app" side: `show_photos.py` (10 min)

```python
# show_photos.py - the "app": look up a member's photos in the register,
# then make a short share link for each one from the store room.
import os
import sqlite3
from save_photo import connect_storage, share_link, DB_FILE

member = input("Member number (e.g. M004): ").strip().upper()

db = sqlite3.connect(DB_FILE)
rows = db.execute(
    "SELECT m.full_name, p.taken_on, p.crop, p.object_key "
    "FROM photos AS p JOIN members AS m ON m.member_no = p.member_no "
    "WHERE p.member_no = ? ORDER BY p.taken_on",
    (member,)).fetchall()
db.close()

if not rows:
    print("No photos for", member)
else:
    s3 = connect_storage()
    for full_name, taken_on, crop, key in rows:
        print(full_name, taken_on, crop)
        print("   ", share_link(s3, key, 600))   # link works for 10 minutes
```

1. Run `py show_photos.py` (Linux: `~/coop-venv/bin/python show_photos.py`), answer `m004`. For each of Peter's rows it prints a line and a link, e.g.:
   ```
   Member number (e.g. M004): m004
   Peter Phiri 2026-12-22 sweet potato
       http://127.0.0.1:9000/coop-photos/farmers/M004/2026-12-22-sweet-potato.jpg?X-Amz-Algorithm=...
   ```
   A member with no rows gives `No photos for M008`.
2. Copy one link into the browser: Peter's photo opens. These links contain `X-Amz-Expires=600`: they work for 10 minutes.
3. Say what happened: **ask the database** (JOIN members and photos) → **get the key** → **make a gate pass** for the store → the browser fetches the file from the bucket. Draw it on the board with arrows.

Same question in DB Browser (Execute SQL), to show it's normal SQL:
```sql
SELECT m.full_name, m.village, p.taken_on, p.crop, p.object_key
FROM photos AS p
JOIN members AS m ON m.member_no = p.member_no
ORDER BY m.member_no, p.taken_on;
```

⟳

### What if it breaks halfway? (everyone, 10 min, discussion)

Ask the groups, and write the answers on the board:

| What went wrong | Result | Name | Fix |
|---|---|---|---|
| Upload worked, then the laptop died before the insert | A sack in the store with no line in the register | **orphan object** | A monthly check: list keys with rclone (`rclone lsf -R coop:coop-photos`) and compare with `SELECT object_key FROM photos` |
| Somebody deleted the photo in the console | A line in the register pointing to an empty spot | **broken link** | Never delete in the console without also updating the register; keep versioning on and backups |
| Two people saved the same key | The second would pour over the first | (prevented) | `key_exists` check + `UNIQUE` in the table |

> "The register and the store must agree. Real apps add extra checks, but the idea is the same: **every sack has a line, and every line has a sack**."

## Paper fallback

Do the Session 1 role play again, but **strictly in the 4 steps**, with a learner as "Python" who reads each step from a card:

1. Card 1: "Find the member in the register. Not found? Stop."
2. Card 2: "Write the key `farmers/<member>/<date>-<crop>.jpg`. Already in the box? Stop."
3. Card 3: "Put the envelope in the box."
4. Card 4: "Write a register line with the key."

Then play the "app": ask for M004's photos → read the keys from the register → the store keeper gives a gate pass for each.
Break it on purpose: do card 3 and "fall asleep" before card 4. Who finds the orphan envelope?

## Check for understanding

| # | Question / task | Answer |
|---|---|---|
| 1 | "What does the `photos` table keep, and what does it NOT keep?" | Member, date, crop, note and the **key**; not the photo itself. |
| 2 | "Why is `object_key` UNIQUE?" | Two rows must never point to the same object. |
| 3 | "Why does the program check the member first?" | Like a foreign key: no photo for a member who doesn't exist. |
| 4 | "What is an orphan object?" | A file in the bucket with no row in the database. |
| 5 | "Should a phone app hold the bucket's secret key?" | No. It asks a web service, which checks and gives back a short share link. |
| 6 | Practical (everyone): "Here is row 2 of `photos`. Show me that photo." | Reads `object_key` from the row, opens exactly that object in the console (or makes a link with rclone), and the right photo appears. |
| 7 | Practical (Python group): "Save a groundnuts photo for M008 and show it with `show_photos.py`." | Row with key `farmers/M008/<today>-groundnuts.jpg`; the link opens the photo. |

## Homework / practice

- Change `show_photos.py` so it also prints the `note`. (Add `p.note` to the SELECT and to the `for` line.)
- Stronger learners: change `make_key` so voice notes go to `voice-notes/<member>/...` when the file ends in `.m4a`. (Hint: `if ext == "m4a":`.)
- On paper: draw the flow from phone to bucket to register to app, with arrows and the words key, bucket, row, share link.

## Trainer tips

- `pip download boto3 -d wheels` gives 7 files (boto3, botocore, jmespath, python-dateutil, s3transfer, tzdata, urllib3 when checked in December 2026). They are all "pure Python" (`py3-none-any`), so the same folder works on Windows and Linux. If the install still fails, the laptop's Python is probably too old for the newest boto3: install a current Python 3, or download on a computer with the same Python version.
- "database is locked" = DB Browser still has the file open with unsaved changes. Write Changes or close it.
- `taken_on` uses **today's** date, not the date the photo was taken. Good enough for class. Real apps read the date from the photo or ask the user.
- The `minio` Python package also exists; we use `boto3` because it works with every S3 server and cloud. The code is the same idea in both.
- If uploads fail with an error about checksums or "XAmzContentSHA256Mismatch", check the `Config(...)` lines are there exactly.
- Part 1 is the assessment task. Every learner must be able to do it by hand. Python is a bonus.
