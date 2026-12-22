# Session 1: Where Do Files Live? The Register and the Store Room

**Time:** 75 minutes · **Internet:** not needed · **Computer:** optional (one laptop for part C) · **Handout:** [Object storage words and key naming](../handouts/object-storage-words-and-key-naming.md) (section 1) · **Video:** 5.1 Where do photos live? (and 5.3 as a preview at the end)

## Objectives

By the end, each learner can:

1. Name 4 kinds of files that are **not** short text: photos, videos, PDF documents, voice notes. (SB1)
2. Explain why these files are kept in a **store room** (a bucket), not written into the **register** (the database): size, speed, backups. (SB1)
3. Say what the register keeps instead: **who, when, what, and the label (key)** of the file. (SB1, SB2)
4. Say the difference between "files on my own laptop" and "files on a shared server". (SB1)
5. Tell the full story in order: paper book → spreadsheet → database → bucket. (SB1)

## Materials

- Wall poster: the register-and-store-room picture (see [00-overview.md](00-overview.md))
- The cooperative register book (or any exercise book with a members list)
- A thick bundle of paper (old newspapers, 2-3 cm thick): "one video"
- 6 envelopes, a cardboard box labelled `coop-photos`, a marker
- 4 printed or drawn crop pictures (maize, beans, cassava, tomatoes)
- A register sheet drawn on flipchart paper with these columns:

  | photo_id | member_no | object_key | taken_on | crop | note |
  |---|---|---|---|---|---|

- Optional: one laptop with `coop.db` (from the database topic) open in DB Browser for SQLite, and a phone

## Timed plan

| Time | What happens |
|---|---|
| 0-5 min | Welcome. The story so far: book → spreadsheet → database. |
| 5-20 min | **Hands on (unplugged): the heavy register.** Try to "write a photo" into the register. |
| 20-35 min | Register + store room. Act out the full flow with envelopes and the box. |
| 35-45 min | How big are files? Look at file sizes on a phone or laptop. |
| 45-60 min | My laptop vs a shared server. Who can reach the files? |
| 60-70 min | Check for understanding. |
| 70-75 min | Homework. |

## Trainer script

**The story so far (5 min):**

> "Remember our journey. First the cooperative kept everything in a **paper book**. Then we put it in a **spreadsheet**, so the computer adds the totals. Then many people needed to share it, with rules, so we moved it into a **database**: one shared register where no member number appears twice."

> "Today a farmer, Peter Phiri, member M004, says: 'My maize leaves are turning yellow. Here is a **photo**.' Where do we keep the photo?"

Let them answer. Some will say "in the database". Good: test that idea.

**The heavy register:**

> "Look at our register. Each line is short: a member number, a name, a village, a date. Now, a photo is not a few words. To the computer, one photo is like this." *(Lift the thick bundle of paper.)* "And a short video is like ten of these bundles."

> "If we glue every photo and every video into the register book, what happens?"

Lead them to these answers:

- The book becomes **too heavy to carry**: slow to open, slow to search.
- **Copying the book** (a backup) takes all day.
- If the book is damaged, we lose **everything**: the names and the photos together.
- The person who wants only the totals must still carry all the photos.

> "So we do what every cooperative does with **sacks of grain**. We don't put the grain inside the register book! The sacks go in the **store room**. Each sack has a **label number** painted on it. The register writes down the label number: 'Sack 42 belongs to Peter, maize, 22 December.'"

**The new words:**

> "On computers, the store room is called a **bucket**. Each sack is an **object**: one file. The label painted on the sack is the **key**. The register is our **database**. The database keeps the key, not the photo."

Write on the board:

```
DATABASE = register book   -> keeps short facts + the KEY
BUCKET   = store room       -> keeps the heavy FILE
KEY      = label on the sack, also written in the register
```

**My laptop vs a shared server:**

> "If I save the photo on **my** laptop, only people at my laptop can see it. If my laptop is stolen or breaks, the photo is gone. If the chairperson in the next village wants it, I must walk there with a USB stick."

> "A **server** is a computer that stays on and that many people and apps can reach. It is like the cooperative's **central store**: everyone brings sacks there, and anyone with permission can collect them. A storage server holds buckets."

> "Can a database hold a photo? Yes, it is possible: databases have a type called **BLOB** for files. But for many photos it is not the good habit, for the reasons we just saw. Real apps, like the ones you will build, keep files in buckets and keep the key in the database."

## Hands-on activity (unplugged, step by step)

Groups of 4. Roles: **farmer**, **store keeper**, **clerk** (writes the register), **app** (asks to see photos). Change roles at each ⟳.

**A. Try to put a photo in the register (5 min)**

1. Give the clerk the register sheet and a crop picture.
2. Say: "Copy the whole picture into the `note` box of the register, with every leaf."
3. After one minute, stop. Ask: "How long would 500 photos take? Could the register still fit on the shelf?"

⟳

**B. The right way: sack + label + register line (15 min)**

1. **Farmer** (M004, Peter Phiri) hands over the maize picture.
2. **Store keeper** puts it in an envelope (the sack).
3. Together they write the **key** on the envelope, exactly:
   `farmers/M004/2026-12-22-maize.jpg`
4. Store keeper puts the envelope in the `coop-photos` box (the bucket).
5. **Clerk** writes one line in the register:

   | photo_id | member_no | object_key | taken_on | crop | note |
   |---|---|---|---|---|---|
   | 1 | M004 | farmers/M004/2026-12-22-maize.jpg | 2026-12-22 | maize | leaves yellow |

6. **App** says: "Show me Peter's photos." The clerk finds `M004` in the register, reads the key, and the store keeper finds the envelope with that exact label in the box.
7. Repeat with: M002 beans, M007 cassava, M004 tomatoes (a second photo for Peter).

⟳

**C. How big are files? (10 min, needs one laptop or a phone)**

- **On a phone:** open **Files** (or **Gallery** → a photo → ⋮ → **Details**). Read the size of one photo (often a few MB) and one video.
- **On a laptop:** open `Documents/coop/` and right-click `coop.db` → **Properties**. Read its size. Then right-click a photo from `storage-kit/` → **Properties**.
- Write the sizes on the board. Compare them: one photo is often bigger than the whole register of names.

Don't invent numbers. Use the sizes your class actually sees.

## Paper fallback

The whole session is unplugged except part C. If there is no phone or laptop, skip C and use the bundle of paper: one page = the register line, the bundle = one photo.

## Check for understanding

| # | Question / task | Answer |
|---|---|---|
| 1 | "Name 4 kinds of files we keep in a bucket." | Photos, videos, PDF documents, voice notes (also scanned receipts, audio). |
| 2 | "Why don't we glue photos into the register book?" | It gets too heavy and slow; backups take too long; one accident loses everything. |
| 3 | "What does the register keep about the photo?" | Who (member number), when (date), what (crop, note) and the **key** (label). |
| 4 | "What is a key?" | The label on the sack: the full name of the file in the bucket, e.g. `farmers/M004/2026-12-22-maize.jpg`. |
| 5 | "Photo on my laptop vs on the server: which can the chairperson in the next village see?" | The server (if they have permission). |
| 6 | Practical: "Act it out: M003 brings a bean photo today." | Envelope labelled `farmers/M003/<today>-beans.jpg`, put in the box, line written in the register. |

## Homework / practice

- Watch video 5.1 again and do its pause task.
- Look at your phone's gallery. Count how many photos and videos you have. Where are they kept: on the phone only, or also "in the cloud" (Google Photos, WhatsApp backup)? Ask: "If I lose my phone, do I lose them?"
- Think of 3 files your cooperative, school or water committee would want to keep: e.g. receipts, meeting minutes (PDF), photos of the water point. Write them down for Session 2.
- Handout section 1: read it with a partner.

## Trainer tips

- Keep the bundle of paper and the box for the whole topic. You'll use them again.
- Don't say "the cloud" yet as if it were magic. A cloud bucket is just **someone else's store room**, which you rent (Session 7).
- If a learner asks "Can SQLite hold a photo?": yes, in a BLOB column. Say it is fine for tiny things, like a small icon, but not the habit for many photos and videos.
- Use real cooperative words in the local language: "store room", "sack", "label", "register". The English words come second.
