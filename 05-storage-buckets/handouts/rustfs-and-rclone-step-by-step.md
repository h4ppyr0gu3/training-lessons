# RustFS and rclone: Step by Step

*Print in large font (at least 14 pt). Keep it next to the laptop.*

**RustFS** = a free storage server (the store). **rclone** = a free program that carries files to and from the store (the truck). Both are in the `storage-kit` folder.

> Button names in the console can change with new versions. If you can't find a button, look for words like **Bucket**, **Upload**, **Download**, **Generate URL**, **Versions**. These steps were checked on RustFS **1.1.0**.

See also: [Words and key names](object-storage-words-and-key-naming.md) · [Practice with answers](practice-with-answers.md)

---

## Part 1. Start the server: Windows

1. **⊞ + E** → `Documents` → `storage-kit`.
2. Right-click `rustfs-windows-x86_64-v1.1.0.zip` → **Extract All** → **Extract**.
3. In the new folder, click the **address bar**, type `powershell`, press **Enter**.
4. Type each line, then **Enter**:

```powershell
mkdir C:\rustfs-data
$env:RUSTFS_ACCESS_KEY = "rustfsadmin"
$env:RUSTFS_SECRET_KEY = "rustfsadmin"
$env:RUSTFS_ADDRESS = "127.0.0.1:9000"
$env:RUSTFS_CONSOLE_ENABLE = "true"
$env:RUSTFS_CONSOLE_ADDRESS = "127.0.0.1:9001"
.\rustfs.exe C:\rustfs-data
```

5. The window goes **quiet** (no new prompt). That means it is running. **Leave this window open.** Window open = store open.

## Part 2. Start the server: Linux

1. In `Documents/storage-kit`, right-click the `rustfs-linux-...zip` → **Extract Here**. A big file `rustfs` appears.
2. Right-click in the folder → **Open in Terminal**.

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

The terminal goes **quiet**. That means it is running. Leave it open.

**Stop the server:** click its window and press **Ctrl + C**. Your files stay on the disk.

**Problems?**
- Run `./rustfs server --help` (Windows: `.\rustfs.exe server --help`) to see how your version wants the data folder.
- Start RustFS **only once**. Two copies at the same time make files seem to come and go.

> These keys (`rustfsadmin`) are **for practice on one laptop only**. A server that others can reach needs your own long keys.

---

## Part 3. The console (for people)

1. Browser → address bar → `http://127.0.0.1:9001` → **Enter**. (It moves by itself to `.../rustfs/console/...`.)
2. **Key Login** · **Account:** `rustfsadmin` · **Key:** `rustfsadmin` → **Login**.
3. **+ Create Bucket** → name `coop-photos` → **Create**.
4. Click `coop-photos` → **Upload File/Folder**.
5. **Current Prefix:** `farmers/M004/` (end with `/`) → **Select File** → choose the photo → **Start Upload**. Close the **Task Management** panel (**×**).
6. Click `farmers/` → `M004/` → click the photo's name. **Object Details** shows its key (**Object Name**), size, type and date: the metadata.
7. **Download:** in **Object Details** → **Download**.
8. **Delete:** only test files! **⋮** at the end of the row → **Delete** → leave **Delete All Versions** unticked → **Delete**.

---

## Part 4. Private, public, share links, versions

**Private** is the normal setting. Test it in an incognito window (**Ctrl + Shift + N**):
`http://127.0.0.1:9000/coop-photos/farmers/M004/2026-12-22-maize.jpg` → `AccessDenied`. Good.

**Share link (gate pass):** click the file → **Object Details** → **Temporary URL Expiration**: **0** Days, **1** Hours, **0** Minutes → **Generate URL** → click the copy icon → paste it in the incognito window. It opens until it expires.

**Public bucket** (only for things everybody may see, like a price list):
1. Create bucket `coop-notices` and upload the price list.
2. Bucket **Settings** → **Access & Sharing** → **Access Policy** shows **Private**.
3. The trainer makes it public (with the console if it has a button, or with `bucket_access.py`, Session 4).
4. `http://127.0.0.1:9000/coop-notices/2026-12-price-list.jpg` opens with no login.
5. The trainer sets it back to **private** when done.

**Versioning:** **+ Create Bucket** → switch **Version** on → **Create**. Upload a file again with the same key → click the file → **Versions** → **Download** the older one (or **Restore** it).

---

## Part 5. rclone (the truck)

Open PowerShell (or Terminal) in the rclone folder. Windows: type `.\rclone.exe`. Linux: `chmod +x rclone` once, then type `./rclone`. Below, just `rclone`.

**Set up once** (all one line):
```
rclone config create coop s3 provider=Other access_key_id=rustfsadmin secret_access_key=rustfsadmin endpoint=http://127.0.0.1:9000
```

| I want to... | Type |
|---|---|
| See my buckets | `rclone lsd coop:` |
| Make a bucket | `rclone mkdir coop:coop-photos` |
| List all keys | `rclone lsf -R coop:coop-photos` |
| List one member's files | `rclone ls coop:coop-photos/farmers/M004` |
| Upload one file with an exact key | `rclone copyto maize.jpg coop:coop-photos/farmers/M004/2026-12-22-maize.jpg` |
| Upload a whole folder, never overwrite | `rclone copy harvest-M001 coop:coop-photos/farmers/M001 --immutable` |
| See first, do nothing | add `--dry-run` |
| Download a prefix | `rclone copy coop:coop-photos/farmers/M004 downloads\M004` |
| Share link for 1 hour | `rclone link --expire 1h coop:coop-photos/farmers/M004/2026-12-22-maize.jpg` |
| Share link for 2 hours | `rclone link --expire 2h coop:coop-photos/<key>` |
| See old versions | `rclone ls coop:coop-photos-v --s3-versions` |
| Remove my settings (shared laptop) | `rclone config delete coop` |

> Laptop folders use `\` (Windows). Keys in the bucket always use `/`.

---

## Part 6. Backups

**Copy the bucket to a USB stick (E:):**
```
rclone copy coop:coop-photos E:\backup\coop-photos --progress
```
**Check the copy:**
```
rclone check coop:coop-photos E:\backup\coop-photos
```
→ `0 differences found` ✓

⚠ **Use `copy` for backups.** `sync` can **delete** files in the backup.

**3-2-1:** **3** copies · **2** kinds of storage · **1** in another place.

**My backup plan:**

| What to back up | Where | How often | Who checks |
|---|---|---|---|
| | | | |
| | | | |

---

## Part 7. Photo → key in the register → photo back

**A. By hand (everyone)**

1. DB Browser → `coop.db` → **Execute SQL**: make the `photos` table (Session 6) → **Write Changes**.
2. Check the member: `SELECT member_no, full_name FROM members WHERE member_no = 'M004';`
3. Write 3 keys on paper, e.g. `farmers/M004/2026-12-22-maize.jpg`.
4. Upload the 3 photos in the console with **Current Prefix** `farmers/M004/`.
5. Write 3 rows with `INSERT INTO photos (member_no, object_key, taken_on, crop, note) VALUES (...);` → **Write Changes**.
6. **Pick a row:** `SELECT object_key FROM photos WHERE photo_id = 2;` → find that exact key in the console → **Download** → open it.

**B. Python (stronger learners)**

1. Install boto3 from the USB folder:
   - Windows: `py -m pip install --no-index --find-links wheels boto3`
   - Linux: `python3 -m venv ~/coop-venv` then `~/coop-venv/bin/pip install --no-index --find-links wheels boto3`
2. In DB Browser, add the `photos` table (Session 6), **Write Changes**, close the database.
3. Run `py save_photo.py` (Linux: `~/coop-venv/bin/python save_photo.py`) → photo file, member number, crop, note.
4. Check: the console shows the photo; DB Browser shows the new row with the same key.
5. Run `py show_photos.py` (Linux: `~/coop-venv/bin/python show_photos.py`) → member number → open a link.

**The 4 steps the program does:**
1. Is the member in the register? 2. Make the key; is it free? 3. Upload. 4. Insert the row.
