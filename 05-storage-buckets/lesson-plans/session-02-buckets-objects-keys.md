# Session 2: Bucket, Object, Key, Metadata, and Good Key Names

**Time:** 75 minutes · **Internet:** not needed · **Computer:** not needed (optional laptop for part D) · **Handout:** [Object storage words and key naming](../handouts/object-storage-words-and-key-naming.md) (sections 2-4) · **Video:** 5.2 Buckets, objects and keys

## Objectives

By the end, each learner can:

1. Use the words **bucket**, **object**, **key**, **prefix** and **metadata** correctly. (SB2)
2. Explain that the bucket is **flat**: the `/` in a key is part of the label, and "folders" are only a way of showing keys. (SB2)
3. Write good keys that follow the rules: small letters, no spaces, date as `YYYY-MM-DD`, member number, never reuse a key, so keys **never clash**. (SB2, SB7)
4. Write a correct bucket name (3-63 characters, small letters, numbers, `-`). (SB2)
5. Fix bad keys and bad bucket names. (SB7)

## Materials

- Box `coop-photos`, envelopes, sticky labels, markers
- Crop pictures; one picture of a water point; one "receipt" (a paper slip); one "voice note" card (a drawing of a phone with a sound wave)
- "Bad key" cards (list in part C)
- "Sack tag" cards with these lines: `type: ____ size: ____ date: ____ member: ____ crop: ____`
- Handout sections 2-4

## Timed plan

| Time | What happens |
|---|---|
| 0-5 min | Review: register vs store room (one learner acts it out). |
| 5-20 min | **Hands on:** label sacks for different kinds of files (keys with prefixes). |
| 20-30 min | The flat store room: prefixes are not real folders. |
| 30-45 min | Key rules and the bad-key game. |
| 45-55 min | Metadata: the tag on the sack. |
| 55-65 min | Bucket names. |
| 65-75 min | Check and homework. |

## Trainer script

**Keys with a pattern:**

> "In a big store, the store keeper doesn't write random labels. He uses a **pattern**: farmer number, date, crop. Then anyone can find a sack without asking him. Our pattern is:"

```
farmers/<member number>/<date YYYY-MM-DD>-<crop>.jpg
farmers/M004/2026-12-22-maize.jpg
```

> "Read it like an address: in the **farmers** area, in **M004**'s corner, the **maize photo of 22 December 2026**."

**Why the date is written year-month-day:**

> "Remember from spreadsheets and databases: text sorts by the first letter, then the second. If we write `2026-12-22`, sorting by name also sorts by date. If we write `22-12-2026`, all the 22nds of every month come together. That is a mess."

**The flat store room:**

> "Here is a surprise. In a bucket there are **no real shelves or folders**. All the sacks sit on one big flat floor. The `/` signs are just part of the label. But because the labels start the same way, `farmers/M004/...`, the console can **show** them as if they were in folders. The first part of a key, like `farmers/M004/`, is called a **prefix**."

> "It is like a store where all sacks are on the floor, but every label starts with the farmer's number. If you ask 'show me every sack whose label starts with M004', you get Peter's sacks."

**Rules for keys:**

> "The computer is strict. Remember `John`, `JOHN` and `john`? To the bucket, `Maize.jpg` and `maize.jpg` are **two different sacks**. A space is a real letter too. So we agree on rules and everybody follows them."

1. Small letters only: `maize`, not `Maize`.
2. No spaces. Use `-` between words: `sweet-potato`.
3. Member number in capitals as in the database: `M004`. That's the one exception, because it must match the register exactly.
4. Date as `YYYY-MM-DD`.
5. Only letters, numbers, `-`, `.` and `/`. Avoid `# ? % & + :` and accents.
6. **Never reuse a key.** If Peter sends two maize photos on the same day, the second is `2026-12-22-maize-2.jpg`. Writing to the same key **replaces** the old sack. The old grain is poured out!

**Metadata:**

> "Every sack has a small **tag**: what is inside, the weight, the date it came in. In a bucket every object has **metadata** too. The server writes some of it by itself: the **size**, the **date uploaded**, the **type** (photo, PDF, video). You can add your own lines too, like `member: M004`, `crop: maize`."

> "But remember: the **register** is where we search and add up. The tag only travels with the sack. So the important facts go in the database row as well."

**Bucket names:**

> "The store room itself also needs a name. Bucket names are even stricter: 3 to 63 characters, small letters, numbers and `-`. No spaces, no capitals, no `_`. Start and end with a letter or a number."

| Good bucket name | Bad bucket name | Why bad |
|---|---|---|
| `coop-photos` | `Coop Photos` | capitals, space |
| `coop-docs` | `coop_docs` | `_` not allowed |
| `waterpoint-photos-2026` | `wp` | too short (under 3) |
| `school-records` | `-school-` | starts and ends with `-` |

## Hands-on activity (unplugged, step by step)

Groups of 3-4. One box per group. Change the writer at each ⟳.

**A. Label different kinds of files (15 min)**

Give each group these items. They must write the key on the envelope and put it in the box.

| Item | Key to write |
|---|---|
| Peter (M004) maize photo, 22 Dec 2026 | `farmers/M004/2026-12-22-maize.jpg` |
| Peter's second maize photo, same day | `farmers/M004/2026-12-22-maize-2.jpg` |
| John (M002) bean photo, 3 Jan 2027 | `farmers/M002/2027-01-03-beans.jpg` |
| Receipt for fertiliser delivery, 15 Dec 2026 (PDF) | `docs/receipts/2026-12-15-fertiliser-delivery.pdf` |
| Minutes of the members' meeting, 20 Dec 2026 | `docs/minutes/2026-12-20-members-meeting.pdf` |
| Voice note from M007 about a sick goat, 21 Dec 2026 | `voice-notes/M007/2026-12-21-sick-goat.m4a` |
| Photo of water point WP03 pump, 18 Dec 2026 | `waterpoints/WP03/2026-12-18-pump.jpg` |

(Check: they used the same pattern for every one.)

⟳

**B. Find by prefix (5 min)**

Trainer says a prefix, the group pulls out every envelope whose label **starts with** it:

- `farmers/M004/` → 2 envelopes
- `docs/` → 2 envelopes
- `farmers/` → 3 envelopes
- `waterpoints/WP03/` → 1 envelope

Ask: "Did we need real shelves? No. The start of the label was enough."

⟳

**C. Bad-key game (15 min)**

Hold up a bad key. Groups write the good version. First correct group wins a point.

| Bad key | Problem | Good key |
|---|---|---|
| `Peter Maize Photo.JPG` | spaces, capitals, no member number, no date | `farmers/M004/2026-12-22-maize.jpg` |
| `farmers/m004/22-12-2026-maize.jpg` | member number must match `M004`; date order | `farmers/M004/2026-12-22-maize.jpg` |
| `farmers/M004/photo.jpg` | no date, no crop; the next photo will overwrite it | `farmers/M004/2026-12-22-maize.jpg` |
| `docs/Receipt #5.pdf` | capital, space, `#` | `docs/receipts/2026-12-15-receipt-5.pdf` |
| `farmers/M004/2026-12-22-Sweet Potato.jpg` | capitals, space | `farmers/M004/2026-12-22-sweet-potato.jpg` |
| `farmers//M004/2026-12-22-maize.jpg` | double `/` makes an empty "folder" | `farmers/M004/2026-12-22-maize.jpg` |

⟳

**D. Write the tag (metadata) (10 min)**

Each group fills a sack tag card for Peter's maize photo and pins it to the envelope:

```
type: image/jpeg     size: (from the phone, e.g. Session 1)   date uploaded: 2026-12-22
member: M004         crop: maize
```

Ask: "Which of these lines does the server write by itself?" (type, size, date uploaded) "Which do we add?" (member, crop).

Optional with a laptop: right-click a photo → **Properties** (Windows: **Details** tab) to see size, type and dates. That is the same idea as metadata.

## Paper fallback

All activities above are paper. If envelopes are short, use folded paper with the key written on the outside.

## Check for understanding

| # | Question / task | Answer |
|---|---|---|
| 1 | "Write the key: member M006, tomatoes, 9 February 2027." | `farmers/M006/2027-02-09-tomatoes.jpg` |
| 2 | "Is `farmers/M004/` a real folder?" | No. It is a **prefix**, the start of the keys. The console shows it like a folder. |
| 3 | "Are `maize.jpg` and `Maize.jpg` the same object?" | No. Capitals matter in keys. |
| 4 | "What happens if you upload a new photo with a key that is already used?" | It **replaces** the old one (unless versioning is on: Session 4). |
| 5 | "Is `Coop_Photos` a good bucket name? Fix it." | No: capitals and `_`. Use `coop-photos`. |
| 6 | "Name two kinds of metadata the server writes by itself." | Size, type (content type), date uploaded (last modified). |

## Homework / practice

- Watch video 5.2 again and do its pause task.
- Write keys for the 3 files you listed last session (receipts, minutes, water point photos...).
- Handout section 5: practice keys (answers at the end of the handout).
- Look at a photo's name on your phone (e.g. `IMG_20261222_093011.jpg`). Notice: the phone also puts the date as year-month-day so the photos sort well!

## Trainer tips

- The "pouring over the old sack" picture is the most important one today. Bring it back in Session 4 (versioning).
- Learners from the database topic will ask: "Why is the member number in capitals when everything else is small?" Because it must match `members.member_no` exactly (`M004`). Consistency beats any single rule.
- Some servers technically allow capitals and spaces in keys. We still don't use them: web links break and searches get confusing.
- Keep the group's box with its labelled envelopes. In Session 3 they'll upload the same items for real.
