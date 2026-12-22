# Storage Buckets: Words and Good Key Names

*Print in large font (at least 14 pt).*

See also: [RustFS and rclone step by step](rustfs-and-rclone-step-by-step.md) · [Practice with answers](practice-with-answers.md)

---

## 1. The big idea

```
 REGISTER (database)                 STORE ROOM (bucket)
 short facts + the LABEL             the heavy FILES

 M004 | 2026-12-22 | maize | farmers/M004/2026-12-22-maize.jpg  ---->  [ sack with that label ]
```

- **Photos, videos, PDFs, voice notes** are big and heavy.
- They go in the **bucket** (the store room).
- The **database** (the register) keeps **who, when, what** and the **label** (the key).
- To see the photo: read the key in the register, then fetch it from the bucket.

---

## 2. The words

| Word | Means | Like |
|---|---|---|
| **Bucket** | A named container for files | The store room |
| **Object** | One file in the bucket | One sack |
| **Key** | The full name of the object | The label on the sack |
| **Prefix** | The start of a key, shown like a folder | One corner of the store |
| **Metadata** | Facts about the file: size, type, date | The tag on the sack |
| **Versioning** | Keeps old copies when a file is replaced | Keep the old sack |
| **Private** | Only people with the keys can open | Locked store |
| **Public** | Anyone with the address can open | Market stall |
| **Share link** | Opens one file until it **expires** | A gate pass until 5 o'clock |
| **Endpoint** | The server's address, e.g. `http://127.0.0.1:9000` | The address of the store |
| **Access key + secret key** | Name and password for programs | The store keeper's name and key |
| **S3** | The common language of storage servers | The standard sack size |

**Two doors (ports):** `9000` = for programs. `9001` = the console, for people, in the browser.

---

## 3. Rules for keys

Our pattern:

```
farmers / M004 / 2026-12-22-maize.jpg
  area   member    date (YYYY-MM-DD) - crop . type
```

1. **Small letters:** `maize`, not `Maize`.
2. **No spaces.** Use `-`: `sweet-potato`.
3. **Member number exactly as in the database:** `M004`.
4. **Date as year-month-day:** `2026-12-22`. Then dates sort in order.
5. **Only** letters, numbers, `-`, `.`, `/`. No `# ? % & + :`.
6. **Never reuse a key.** Same key = the old file is replaced. Second photo the same day: `2026-12-22-maize-2.jpg`.
7. **No names or phone numbers in keys.** Use member numbers or codes.

More examples:

| What | Key |
|---|---|
| Receipt | `docs/receipts/2026-12-15-fertiliser-delivery.pdf` |
| Meeting minutes | `docs/minutes/2026-12-20-members-meeting.pdf` |
| Voice note | `voice-notes/M007/2026-12-21-sick-goat.m4a` |
| Water point photo | `waterpoints/WP03/2026-12-18-pump.jpg` |

---

## 4. Rules for bucket names

- **3 to 63** characters.
- **Small letters, numbers and `-`** only.
- **No** spaces, **no** capitals, **no** `_`.
- Start and end with a letter or number.

| Good ✓ | Bad ✗ |
|---|---|
| `coop-photos` | `Coop Photos` |
| `coop-docs` | `coop_docs` |
| `waterpoint-photos` | `wp` |

---

## 5. Practice: write the key

Write the key for each. Answers are at the end.

1. Member M001, maize photo, 2 January 2027.
2. Member M006, tomatoes photo, 9 February 2027.
3. Member M006, a second tomatoes photo, the same day.
4. Water point WP01, photo of a leaking tap, 30 December 2026.
5. Voice note from member M003 about the meeting date, 5 January 2027.
6. Fix this bad key: `John Beans Photo.JPG` (John is M002, photo of 3 January 2027).

---

## 6. Practice: private or public?

Write **PRIVATE** or **PUBLIC**. Answers are at the end.

1. A farmer's crop photo.
2. This week's market price list (no people in it).
3. A scanned receipt with a member's phone number.
4. A voice note from a member.
5. The cooperative's poster for the open day.
6. Children's school photos.

---

## 7. Cloud storage: what can cost money

Before you use a cloud store room, read the provider's **current** price page. Look for:

- [ ] **Storage:** how much you keep, per month
- [ ] **Downloads** ("egress", "data transfer out")
- [ ] **Requests:** uploads, lists, downloads
- [ ] **Minimum storage time**
- [ ] **Old versions** (if versioning is on)
- [ ] Your own **mobile data** for uploading

**Check current prices. They change.**

---

## 8. Privacy rules for people's photos and voices

1. **Ask first.**
2. **Private** by default.
3. **Short share links,** only to the right person.
4. **No names or phone numbers** in keys.
5. **Delete on request:** in the bucket, the register and the backups.
6. Phone photos can hold the **GPS location**. Turn it off for public photos.
7. **Few people** hold the keys.

---

## Answers

**Section 5:**

1. `farmers/M001/2027-01-02-maize.jpg`
2. `farmers/M006/2027-02-09-tomatoes.jpg`
3. `farmers/M006/2027-02-09-tomatoes-2.jpg`
4. `waterpoints/WP01/2026-12-30-leaking-tap.jpg`
5. `voice-notes/M003/2027-01-05-meeting-date.m4a`
6. `farmers/M002/2027-01-03-beans.jpg` (no name, no spaces, no capitals except the member number, date added)

**Section 6:**

1. PRIVATE (send a share link when needed)
2. PUBLIC is fine
3. PRIVATE
4. PRIVATE
5. PUBLIC is fine
6. PRIVATE (and ask the parents first)
