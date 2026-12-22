# Session 7: Project, Cloud Storage and Costs, Privacy, and Assessment

**Time:** 90 minutes · **Internet:** not needed (optional: 10 minutes to look at a cloud provider's price page) · **Handout:** [Practice with answers](../handouts/practice-with-answers.md) and [Object storage words and key naming](../handouts/object-storage-words-and-key-naming.md) (sections 7-8)

## Objectives

By the end, each learner can:

1. Plan storage for a real project: bucket name, key pattern, private/public, table columns, backup plan. (SB2, SB5, SB7)
2. Explain what changes and what stays the same when the bucket is in the **cloud** (a rented store room): S3 is the same language everywhere. (SB3)
3. List the things a cloud provider can charge for, and say "check current prices" before choosing. (SB3)
4. Follow privacy rules for photos and voice notes of people. (SB7)
5. Pass the practical assessment, including the main task: from any row of the `photos` table, produce the right photo (see [00-overview.md](00-overview.md)). (SB1-SB7)

## Materials

- Laptops with RustFS, rclone and (for some) Python from Sessions 3-6
- Project cards (below), flipchart paper, markers
- Assessment checklist (one per learner, from the overview)
- Unplugged kit: boxes, envelopes, register sheets, gate-pass cards
- Optional, with internet: one cloud provider's price page on the projector

## Timed plan

| Time | What happens |
|---|---|
| 0-10 min | **Hands on:** groups pick a project card and start the plan sheet. |
| 10-30 min | Project: plan on paper, then build it on the laptop (or the paper store). |
| 30-42 min | Cloud storage: same S3 words, someone else's store, costs. |
| 42-50 min | Privacy rules for people's photos. |
| 50-85 min | Assessment stations, including the main task. |
| 85-90 min | Closing: the whole story from paper book to bucket. What comes next. |

## Project (20 min)

Each group picks a card. They fill this **plan sheet** on flipchart paper first, then build it.

```
PROJECT: ______________________
Bucket name:            ______________   (rules: small letters, 3-63, no spaces, no _)
Key pattern:            ______________/______________/______________
Example key:            ______________________________________________
Private or public?      ______   Why? ________________________________
Table name and columns: ______________________________________________
Who may see it?         ______________________________________________
Backup: where? how often? who checks? ________________________________
```

**Project cards (with a model answer for the trainer):**

| Card | Model answer |
|---|---|
| **1. Water point photo log.** The water committee photographs each water point every month to see broken pumps and leaks. | Bucket `waterpoint-photos`. Key `waterpoints/<point id>/<YYYY-MM-DD>-<what>.jpg`, e.g. `waterpoints/WP03/2026-12-18-pump.jpg`. Private (public only if no people in the photos and the committee agrees). Table `waterpoint_photos(photo_id INTEGER PRIMARY KEY, point_id TEXT NOT NULL, object_key TEXT NOT NULL UNIQUE, taken_on TEXT, status TEXT, note TEXT)`. Backup: copy to a USB stick monthly, kept by the secretary at home. |
| **2. Cooperative receipts and minutes.** Scan or photograph receipts and meeting minutes. | Bucket `coop-docs`. Keys `docs/receipts/<YYYY-MM-DD>-<what>.pdf`, `docs/minutes/<YYYY-MM-DD>-<meeting>.pdf`. Private. Table `documents(doc_id, kind, object_key UNIQUE, doc_date, amount, note)`. Versioning **on** (never lose a receipt). Backup: weekly `rclone copy` to a second laptop's server (replication). |
| **3. Farmers' crop photos for the extension officer.** | Bucket `coop-photos`. Key `farmers/<member_no>/<YYYY-MM-DD>-<crop>.jpg`. Private; share links of 1 day to the officer. Table `photos` (Session 6). Backup: 3-2-1. |
| **4. Voice notes from members who don't write.** Members record a question by voice; the secretary listens later. | Bucket `coop-voice`. Key `voice-notes/<member_no>/<YYYY-MM-DD>-<topic>.m4a`. Private (voices are personal). Table `voice_notes(note_id, member_no REFERENCES members, object_key UNIQUE, recorded_on, answered TEXT)`. Delete on request. |
| **5. School: pupils' artwork for the parents' day.** | Bucket `school-artwork`. Key `artwork/<class>/<YYYY-MM-DD>-<pupil code>.jpg` (a **code**, not the child's name). Private; share links only to each pupil's parents. Ask parents' permission first. No faces. |

**Build it:** on the laptop, create the bucket, upload 3 files with correct keys (console or rclone), set private/public as planned, make one share link, and back up with `rclone copy`. Stronger groups: create the table in SQLite and insert the 3 rows (by hand in DB Browser, or by changing `save_photo.py`).

**Paper version:** a box labelled with the bucket name, 3 envelopes with keys, a register sheet with 3 lines, a gate pass, and a second box for the backup.

Each group presents in 2 minutes: "our bucket, our key pattern, private or public and why, our backup."

## Trainer script: cloud storage and costs (12 min)

> "Until now our store was on **our own laptop**. Big companies also rent out store rooms: this is **cloud storage**. Amazon S3 was the first big one, and that's why the language is called **S3**. Others are Cloudflare R2, Backblaze B2, Wasabi, and the big cloud companies all have one."

> "**What stays the same:** buckets, objects, keys, private and public, share links, versioning. rclone and Python work the same way. Only the **endpoint** (the address) and the **keys** change. That's why we learned the S3 words and not one company's buttons."

> "**What changes:**
> - You don't have to keep a laptop running. The company keeps the store open and makes copies.
> - You need **internet** to put files in and take them out. Each photo you upload uses mobile data.
> - You **pay**, usually every month.
> - Bucket names on Amazon S3 must be unique in the **whole world**: `coop-photos` is surely taken. Use something like `tumaini-coop-photos-2026`."

> "**What can cost money?** Read the price page and look for each of these:
> 1. **Storage:** how much you keep, per month.
> 2. **Downloads** (also called 'egress' or 'data transfer out'): each time someone looks at a photo.
> 3. **Requests:** each upload, list or download can count.
> 4. **Minimum time:** some cheap storage charges for days or months even if you delete sooner.
> 5. **Old versions:** with versioning on, old copies take space and cost too.
> Prices change, and 'free tiers' change. **Always check current prices** on the provider's own page, and set a spending alert if they offer one."

Do **not** write prices on the board. If there is internet, open one provider's pricing page and find the 5 items together.

> "**Your own server or the cloud?** Own server: no monthly bill, works without internet, but you must keep it running, keep backups, and replace broken disks. Cloud: no machine to care for, reachable from anywhere, but needs internet and money. Many cooperatives start with their own, and keep a backup copy in the cloud."

## Trainer script: privacy rules (8 min)

> "A photo of a person is **their** photo too. A voice note is their voice. Treat them like money in the cooperative's box: careful, counted, private."

Write these rules on the board and on the handout:

1. **Ask first.** Before you photograph a person (or their child, or their house), ask. If they say no, don't.
2. **Private by default.** People's photos and voice notes never go in a public bucket.
3. **Short share links,** sent only to the person who needs them. A link pasted into a big WhatsApp group is like a public stall.
4. **No names or phone numbers in keys.** Use member numbers (`M004`) or codes. The key is often visible in links.
5. **Delete on request,** in the bucket **and** the register, **and** the backups when they're next refreshed.
6. **Watch hidden information:** phone photos can hold the **GPS location** where they were taken (in the photo's details). For public photos, switch off location in the camera settings or remove it.
7. **Few keys, few people.** Only the people who need the store keeper's keys get them. Change them when someone leaves the committee.
8. **Follow the law of your country** about personal data. Ask the cooperative's leaders or the extension office if you're not sure.

Quick check: show the phone camera settings → find **Location tags** / **Save location** and show how to turn it off.

## Assessment stations (35 min)

Set up 5 stations. Learners rotate in pairs. The trainer (and helpers) tick the tick-sheet from [00-overview.md](00-overview.md). Station 5 is the **main task** and every learner must do it.

| Station | Task (supporting task # from the overview) | Paper version |
|---|---|---|
| 1. The story | Explain with box and envelopes why the photo goes in the bucket and the key in the register (1). Write the key for M007, beans, 5 Jan 2027, and point to the bucket, object and key (2). | Same |
| 2. The console | Say what S3 is; start RustFS, log in (3); upload to `farmers/M00x/` (4); download and open; delete a test object (5). | Act as server with the box |
| 3. Links | Make a 1-hour share link and open it in incognito; say who can open it (6). Say two privacy rules (8). | Write a gate pass; say rules |
| 4. Backup | `rclone copy` to the USB folder and `rclone check` (7). | Copy envelopes to the backup box and compare |
| 5. **Main task** | The learner uploads **three crop photos for one member** (console or rclone) and writes the three keys in `photos` (DB Browser, as in Session 6 Part 1). The trainer **picks a row** by `photo_id`. The learner reads the key and produces that photo (download or share link) and opens it. Stronger: the same with `save_photo.py` and `show_photos.py` (bonus). | Three envelopes in the box, three lines on the register sheet; the trainer points at a line, the learner brings the right envelope |

**Main task pass looks like:** three objects under `farmers/<member>/`, three rows whose `object_key` matches them letter for letter, and the photo that opens is the one in the row the trainer picked.

Learners who don't pass a station repeat it in the next review session. Use the handout's practice exercises meanwhile.

## Closing (5 min)

> "We started with a paper book. Then the spreadsheet did our sums. Then the database gave us one shared register with rules. Now the bucket keeps our photos, videos and documents, and the register keeps their labels. **Register and store room, working together.** Every app you use on your phone, WhatsApp, mobile money, the photo gallery, works like this inside."

> "Next: you build your own **phone apps** in App Inventor. Then you learn how the **internet and websites** carry these requests from the phone to the server. Then **Docker**, which makes starting servers like RustFS one line."

## Check for understanding

| # | Question | Answer |
|---|---|---|
| 1 | "What changes when the bucket is in the cloud?" | The endpoint (address) and keys; it needs internet; you pay; names may need to be unique worldwide. |
| 2 | "Name 3 things a cloud provider may charge for." | Storage per month, downloads (egress), requests; also minimum storage time, old versions. |
| 3 | "Where do you find the price?" | On the provider's own current price page. Check it each time. |
| 4 | "A member asks you to delete her photos. Where must you delete?" | In the bucket, in the register (table rows), and in backups. |
| 5 | "Why use `M004` and not `peter-phiri` in the key?" | The key can be seen in links; a code protects the person's name. |
| 6 | "What hidden information can a phone photo hold?" | The GPS location (and the date and phone model). |

## Homework / practice

- Finish the [Practice with answers](../handouts/practice-with-answers.md) handout. Check your answers at the end.
- Write a one-page storage plan for a real group you belong to (cooperative, church, school, water committee) using the plan sheet.
- At home: check your phone camera's location setting.

## Trainer tips

- Let groups pick the project closest to their life. The water point and receipts cards work well for people who are not farmers.
- In the cloud discussion, avoid naming a "best" provider. Teach how to compare, not what to buy.
- If someone already uses Google Drive or similar, connect it: "Drive is a store room too, with a friendlier front office. Underneath, the same ideas: files, names, sharing links, who can see."
- Keep the boxes, envelopes and register sheets. They are useful again in the App Inventor topic, when you draw how the app talks to the server.
