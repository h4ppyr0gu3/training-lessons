# Session 4: Private vs Public, Share Links That Expire, and Versioning

**Time:** 75 minutes · **Internet:** not needed (a Wi-Fi router or phone hotspot is helpful, internet off is fine) · **Handout:** [Object storage words and key naming](../handouts/object-storage-words-and-key-naming.md) (section 6) and [RustFS and rclone step by step](../handouts/rustfs-and-rclone-step-by-step.md) (part 4) · **Video:** 5.5 Private, public and share links (and 5.6 for versioning)

## Objectives

By the end, each learner can:

1. Explain **private** (the default) and **public**, and choose the right one for an example. (SB5)
2. Make a **share link** that expires and say who can open it and for how long. (SB5)
3. Turn on **versioning**, replace a file, and find the older version. (SB2, SB7)
4. Say why we never set the whole `coop-photos` bucket to public. (SB7)
5. Reach a **shared** server on the trainer's laptop from another laptop or phone (if a network is available). (SB5)

## Materials

- Laptops with RustFS from Session 3
- **Trainer laptop as the class server** (optional but recommended), plus a Wi-Fi router or a phone hotspot. Internet is **not** needed: the hotspot only joins the devices.
- Cards: padlock (private), market stall (public), "gate pass" cards with a time written on them
- Two versions of one picture: `2026-12-22-maize.jpg` (green leaves) and a different picture saved with the **same name** in a folder `storage-kit/photos/new/` (yellow leaves)
- A "market prices" poster picture: `storage-kit/photos/2026-12-price-list.jpg` (a photo of a hand-written price list; **no people in it**)
- For part D (trainer only): Python with boto3 on the trainer laptop (see Session 6, part 2A) and the program `bucket_access.py` (full text in part D), because the RustFS 1.1.0 console shows the access policy but, in our test, had no button to change it

## Timed plan

| Time | What happens |
|---|---|
| 0-10 min | **Hands on:** start the server, log in (review). Trainer starts the shared server. |
| 10-20 min | Private vs public: the locked store and the market stall. Card game. |
| 20-35 min | Share links that expire (gate passes). Open one on another device. |
| 35-45 min | A public bucket for notices. |
| 45-65 min | Versioning: don't pour over the old sack. |
| 65-75 min | Check and homework. |

## Trainer script

**Private and public:**

> "Our store room is **locked** (private). Only people with the store keeper's key can go in. That is the **default** for a new bucket, and it's right for farmers' photos, receipts and voice notes."

> "Some things we **want** everyone to see, like the price list on the market notice board. That is a **market stall** (public): anyone walking past can look. In a bucket, public means: anyone who knows the address can open it, **with no password**."

> "Rule: **keep it private unless you have a good reason**. Never make people's photos public. Once a photo is public, anyone can copy it, and you can't take the copy back."

**Share links (gate passes):**

> "Sometimes the extension officer needs to see Peter's maize photo. Do we give her the store keeper's key? No! We give her a **gate pass**: a paper that says 'let her collect sack `farmers/M004/2026-12-22-maize.jpg`, valid until 5 o'clock today'. After 5 o'clock, the pass is useless."

> "On a computer the gate pass is a **share link**, also called a **presigned link**. It's a long web address with a secret signature in it. Anyone who has the link can open **that one file**, until it **expires**. So choose a short time and send it only to the right person."

**Versioning:**

> "What happens if someone uploads a new photo with the **same key**? Without versioning, the old one is gone: the new grain was poured over the old. With **versioning**, the store keeper keeps the old sack in the back, marked 'old version'. We can always get it back."

> "Versioning uses more space, because old sacks are kept. That's a fair price for not losing things."

## Hands-on activity (step by step)

Groups at their laptops. Driver changes at each ⟳. Steps match the handout part 4.

### A. (Trainer) Start a shared class server, 5 min

Do this on the trainer laptop while groups start their own servers (Session 3 steps).

1. Join the trainer laptop and learners' devices to the same Wi-Fi or phone hotspot.
2. Find the trainer laptop's address: Windows `ipconfig` (read **IPv4 Address**, e.g. `192.168.43.20`); Linux `hostname -I`.
3. Start RustFS with **your own** keys (not the defaults, because others can now reach it) and listen on all network cards (`0.0.0.0`):
   - Windows PowerShell:
     ```powershell
     $env:RUSTFS_ACCESS_KEY = "trainer-tumaini"
     $env:RUSTFS_SECRET_KEY = "choose-a-long-class-secret"
     $env:RUSTFS_ADDRESS = "0.0.0.0:9000"
     $env:RUSTFS_CONSOLE_ENABLE = "true"
     $env:RUSTFS_CONSOLE_ADDRESS = "0.0.0.0:9001"
     .\rustfs.exe C:\rustfs-class
     ```
   - Linux: the same with `export NAME=value` and `./rustfs "$HOME/rustfs-class"`.
   - If Windows asks, click **Allow** for **Private networks** only.
4. Write on the board: `http://192.168.43.20:9001` (your address). Learners' laptops and phones can now open the class console. **Don't share the secret key with the class.** You log in; they watch.
5. Stop it at the end of the session (Ctrl + C). It isn't for real data.

### B. Private by default (5 min)

1. On a group laptop, in the console, upload `2026-12-22-maize.jpg` to `farmers/M004/` in `coop-photos` (if not there from Session 3).
2. Open a **private/incognito window** (Ctrl + Shift + N in Chrome/Edge, Ctrl + Shift + P in Firefox). Type:
   `http://127.0.0.1:9000/coop-photos/farmers/M004/2026-12-22-maize.jpg`
3. You get a message in code (XML) that says `<Code>AccessDenied</Code>`. Good: the store is locked. No key, no photo.

⟳

### C. Make a share link (gate pass), 10 min

1. In the console, open `coop-photos` → `farmers` → `M004` and click the name `2026-12-22-maize.jpg`. The **Object Details** panel opens.
2. Scroll down to **Temporary URL Expiration**. It has three boxes: **Days**, **Hours**, **Minutes**. Set **0** days, **1** hour, **0** minutes. The line under it says **Total Duration: 1 Hours**.
3. Click **Generate URL**. A green message says **URL generated successfully**, and a long link appears in the box below. Click the **copy** icon next to it.
4. Paste the link in the incognito window. The photo opens, with no login.
5. Look at the link: find `X-Amz-Expires=3600` (3600 seconds = 1 hour) and `X-Amz-Signature=...` (the signature). Change one letter of the signature and press Enter: the server answers `SignatureDoesNotMatch`. The pass is forged!
6. **On another laptop or phone** (shared class server only): the trainer opens the class console with the network address (`http://192.168.43.20:9001`), makes a share link and sends it (e.g. over the local chat, or as a QR code). The link opens on any device on the same network, until it expires.

**Where does the link point?** A link from the console starts with the address you typed in the browser, for example `http://127.0.0.1:9001/coop-photos/...`. `127.0.0.1` means "this same device". On a phone, "this same device" is the phone, which has no store! So a link made on a group laptop only opens on that laptop. A link only works where its address can be reached.

**When does a link stop working?** When it expires; when the server is stopped; and, for links made in the console, also when your console login ends (log in again and make a new link). After it expires the server answers `Request has expired`.

**If your console has no temporary URL boxes:** make the link with rclone (Session 5, part D) or Python (Session 6). Use the gate-pass cards to practise the idea.

⟳

### D. A public bucket for notices, 10 min

We never make `coop-photos` public. For things everybody may see, we make a **separate** bucket.

1. Create a bucket `coop-notices`.
2. Upload `2026-12-price-list.jpg` to it (leave **Current Prefix** empty).
3. In the incognito window open `http://127.0.0.1:9000/coop-notices/2026-12-price-list.jpg`. **AccessDenied**: a new bucket is private.
4. Look at the bucket's settings: **Buckets** → the **Settings** button on the `coop-notices` row (or open the bucket and click the **Bucket Settings** tab). Under **Access & Sharing** you see **Access Policy: Private**.
5. **Change it to public (trainer, on the projector).** In our test of RustFS 1.1.0 the settings page showed the policy but had **no button to change it**. If your version has one, choose **Public** and save. If not, the trainer runs this small program on the trainer laptop (with boto3 installed as in Session 6, part 2A):

   ```python
   # bucket_access.py - make a bucket public (anyone can download) or private again.
   # Classroom only. Never make a bucket of people's photos public.
   import json
   import boto3
   from botocore.config import Config

   ENDPOINT = "http://127.0.0.1:9000"     # the storage server (S3 API port)
   ACCESS_KEY = "rustfsadmin"              # classroom only
   SECRET_KEY = "rustfsadmin"              # classroom only

   s3 = boto3.client("s3", endpoint_url=ENDPOINT,
                     aws_access_key_id=ACCESS_KEY, aws_secret_access_key=SECRET_KEY,
                     region_name="us-east-1",
                     config=Config(s3={"addressing_style": "path"}))

   bucket = input("Bucket name (e.g. coop-notices): ").strip()
   choice = input("public or private? ").strip().lower()

   if choice == "public":
       policy = {
           "Version": "2012-10-17",
           "Statement": [{
               "Effect": "Allow",
               "Principal": {"AWS": ["*"]},
               "Action": ["s3:GetObject"],
               "Resource": [f"arn:aws:s3:::{bucket}/*"],
           }],
       }
       s3.put_bucket_policy(Bucket=bucket, Policy=json.dumps(policy))
       print(bucket, "is now PUBLIC: anyone with the address can download.")
   elif choice == "private":
       s3.delete_bucket_policy(Bucket=bucket)
       print(bucket, "is now PRIVATE again.")
   else:
       print("Type public or private. Nothing changed.")
   ```

   Run it (Windows `py bucket_access.py`, Linux `~/coop-venv/bin/python bucket_access.py`) and answer `coop-notices`, then `public`. It prints:
   ```
   coop-notices is now PUBLIC: anyone with the address can download.
   ```
   On the trainer's class server, change `ENDPOINT` and the keys to the class server's own.
6. Reload the incognito window: the picture opens with no login and no expiry. The console's settings page now says **Access Policy: Custom**.
7. Run the program again with `private`. It prints `coop-notices is now PRIVATE again.` Reload: **AccessDenied**.

**Public for only one prefix (show on the projector, don't type):** an advanced bucket policy can make only `coop-photos/public/` readable by everyone. The policy is written in a text format called JSON:

```json
{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Principal": {"AWS": ["*"]},
    "Action": ["s3:GetObject"],
    "Resource": ["arn:aws:s3:::coop-photos/public/*"]
  }]
}
```

Read it aloud: "**Allow** **everyone** (`*`) to **get** (download) objects in the bucket `coop-photos` whose key starts with `public/`." (`2012-10-17` is the version of the policy language, not today's date.) Easy to get wrong, so a separate public bucket is simpler for beginners.

⟳

### E. Versioning, 20 min

1. Click **+ Create Bucket**. Name: `coop-photos-v`. Switch **Version** on (the switch moves to the right). Read the line under it: once on, versioning can only be **suspended**, not removed. Click **Create**. (We use a new bucket so the old one stays as it was.)
2. Open `coop-photos-v` → **Upload File/Folder** → **Current Prefix** `farmers/M004/` → **Select File** `storage-kit/photos/2026-12-22-maize.jpg` (green leaves) → **Start Upload**.
3. Do it again with `storage-kit/photos/new/2026-12-22-maize.jpg` (yellow leaves), same prefix. Same key!
4. Click the photo's name → **Download**: you get the **yellow** one (the newest).
5. In **Object Details** click **Versions**. A box **Object Versions** shows **Versions: 2**. Each line has a long **VersionID** and a time. The newest is marked **Current**.
6. On the older line click **Download**: the green leaves are back. You can also click **Restore** on that line to make it the newest again.
7. Close the boxes. Click the **⋮** at the end of the photo's row → **Delete**. In the **Warning** box leave **Delete All Versions** unticked → **Delete**. The photo disappears from the list.
8. Tick **Show Deleted Objects** above the list. The photo is back, crossed out, size **0 B**. That is the **delete marker** (a "this sack was removed" note). Click it → **Versions**: the old versions are still there.

**Now in `coop-photos` (no versioning):** upload the yellow picture with the same key `farmers/M004/2026-12-22-maize.jpg`. Click it → **Versions**: only one. The green photo is gone for ever. Discuss: "Which bucket would you trust with the cooperative's records?"

**If your console has no versioning screen:** see Session 5 part E (rclone `--s3-versions`), or act it out on paper (below).

## Paper fallback

- **Private/public card game (10 min):** trainer reads an item; groups hold up the **padlock** (private) or the **market stall** (public). Answers in the check table below.
- **Gate pass:** the store keeper writes a pass: "Key: `farmers/M004/2026-12-22-maize.jpg`. Valid until 11:00." The trainer plays the store keeper who checks passes. Before 11:00: hand over the envelope. After 11:00: "Pass expired." A pass with the time crossed out and rewritten: "Forged, refused."
- **Versioning:** put the new envelope **in front** of the old one with the same label, and write `v1`, `v2` on the corners. Without versioning: take the old envelope out and tear it up (use scrap paper).

## Check for understanding

| # | Question / task | Answer |
|---|---|---|
| 1 | Private or public: Peter's crop photo? | Private (share a link only when needed). |
| 2 | Private or public: this week's market price list? | Public is fine (no personal data). |
| 3 | Private or public: a scanned receipt with a member's phone number? | Private. |
| 4 | Private or public: photo of the new water point pump for the notice board? | Public is fine if no people's faces; otherwise private. |
| 5 | "Who can open a share link?" | **Anyone** who has the link, until it expires. |
| 6 | "You uploaded a new photo with the same key. With versioning off, where is the old one?" | Gone (replaced). |
| 7 | "Why not make the whole `coop-photos` bucket public?" | Then anyone who guesses or finds a key sees farmers' photos. People's privacy; copies can't be taken back. |
| 8 | "A link that starts with `http://127.0.0.1` doesn't work on my phone. Why?" | `127.0.0.1` (like `localhost`) means the phone itself. Use the server's network address. |

## Homework / practice

- Handout section 6: private or public, 6 examples (answers at the end).
- Think about a WhatsApp group: when you post a photo there, is it "public" or "shared with a link"? Can you take it back?
- Write 3 things your cooperative could make public, and 3 that must stay private.

## Trainer tips

- Never use the default `rustfsadmin` keys on a server others can reach (part A). Teach that by doing it.
- The **Delete All Versions** box in the delete warning removes the old versions too. Tell learners to leave it unticked.
- Share-link lengths: a link signed by the server's keys usually can't last more than 7 days (that's the S3 rule). Short is better.
- A share link stops working if the server is stopped, even before it expires. The store is closed.
- If learners ask "Can I cancel a link early?": generally no. You'd change the keys that signed it, or move or delete the object. That's why we keep links short.
- Versioning can't be turned fully off once on, only "suspended". That's why we practise in a separate bucket.
