# Storage Buckets: Practice Sheet

*Print in large font (at least 14 pt). Try every question first. The answers are at the end.*

---

## A. Match the word to the farm picture

Draw a line.

| Word | | Farm picture |
|---|---|---|
| 1. Bucket | | a. The label on the sack |
| 2. Object | | b. The register book |
| 3. Key | | c. A gate pass until 5 o'clock |
| 4. Database | | d. The store room |
| 5. Share link | | e. One sack |
| 6. Metadata | | f. Keep the old sack, don't pour over it |
| 7. Versioning | | g. The tag on the sack: weight, date, type |

---

## B. True or false?

1. We put the photo itself inside the `photos` table.
2. The `photos` table keeps the key of the photo.
3. `Maize.jpg` and `maize.jpg` are the same object.
4. `farmers/M004/` is a real folder inside the bucket.
5. Uploading a new file with an old key replaces the old file (if versioning is off).
6. Anyone who has a share link can open the file until it expires.
7. A new bucket is public by default.
8. `rclone sync` is the safest way to make a backup.
9. The console uses port 9001 and programs use port 9000.
10. When the RustFS window is closed, the photos are deleted.

---

## C. Write the key

Pattern: `farmers/<member>/<YYYY-MM-DD>-<crop>.jpg`

1. M005, cassava, 14 March 2027.
2. M008, groundnuts, 1 April 2027.
3. M008, a second groundnuts photo, the same day.
4. Water point WP02, photo of the new pump, 22 December 2026 (area `waterpoints`).
5. Minutes of the committee meeting on 10 January 2027 (area `docs/minutes`, a PDF).

---

## D. Find the mistakes

What is wrong? Write the good version.

1. Bucket name: `Tumaini_Photos`
2. Key: `farmers/M004/Maize Photo.jpg` (taken 22 December 2026)
3. Key: `farmers/M004/22-12-2026-maize.jpg`
4. Key: `farmers/peter-phiri-0991234567/2026-12-22-maize.jpg`
5. Key: `farmers/M004/photo.jpg`

---

## E. Read the register, find the sack

The `photos` table:

| photo_id | member_no | object_key | taken_on | crop |
|---|---|---|---|---|
| 1 | M004 | farmers/M004/2026-12-22-maize.jpg | 2026-12-22 | maize |
| 2 | M002 | farmers/M002/2027-01-03-beans.jpg | 2027-01-03 | beans |
| 3 | M004 | farmers/M004/2027-01-10-tomatoes.jpg | 2027-01-10 | tomatoes |
| 4 | M007 | farmers/M007/2027-01-12-cassava.jpg | 2027-01-12 | cassava |

1. How many photos does M004 have?
2. What is the key of John's (M002) bean photo?
3. Which prefix would you list to see all of Peter's (M004) photos?
4. Write the SQL to list all keys of M004, oldest first.
5. Somebody deleted `farmers/M007/2027-01-12-cassava.jpg` from the bucket, but row 4 is still in the table. What is this problem called, and what happens when the app tries to show it?

---

## F. rclone commands

Write the command.

1. Show all my buckets (remote name `coop`).
2. Upload `beans.jpg` to the key `farmers/M002/2027-01-03-beans.jpg` in `coop-photos`.
3. Make a share link for that photo that works for 2 hours.
4. Copy the whole bucket `coop-photos` to `E:\backup\coop-photos`.
5. Check that the backup is the same as the bucket.

---

## G. Think

1. Give two reasons why we keep photos in a bucket and not inside the database.
2. A member asks you to delete all her photos. Where must you delete?
3. Name three things a cloud storage company may charge for. Where do you find the price?
4. Why should a phone app **not** contain the bucket's secret key?

---
---

## Answers

**A.** 1-d, 2-e, 3-a, 4-b, 5-c, 6-g, 7-f.

**B.**
1. False. Only the key and the facts go in the table.
2. True.
3. False. Capitals matter.
4. False. It's a prefix (the start of keys). The console shows it like a folder.
5. True.
6. True.
7. False. Private is the default.
8. False. `rclone copy` is safer; `sync` can delete files in the backup.
9. True.
10. False. The server stops, but the files stay on the disk.

**C.**
1. `farmers/M005/2027-03-14-cassava.jpg`
2. `farmers/M008/2027-04-01-groundnuts.jpg`
3. `farmers/M008/2027-04-01-groundnuts-2.jpg`
4. `waterpoints/WP02/2026-12-22-new-pump.jpg`
5. `docs/minutes/2027-01-10-committee-meeting.pdf`

**D.**
1. Capitals and `_` are not allowed → `tumaini-photos`
2. Capitals and a space; no date → `farmers/M004/2026-12-22-maize.jpg`
3. Date must be year-month-day → `farmers/M004/2026-12-22-maize.jpg`
4. Name and phone number in the key (privacy!) → `farmers/M004/2026-12-22-maize.jpg`
5. No date or crop; the next photo would replace it → `farmers/M004/2026-12-22-maize.jpg`

**E.**
1. Two (rows 1 and 3).
2. `farmers/M002/2027-01-03-beans.jpg`
3. `farmers/M004/`
4. ```sql
   SELECT object_key FROM photos WHERE member_no = 'M004' ORDER BY taken_on;
   ```
5. A **broken link**: the register points to a sack that isn't there. The app can't show the photo (the server says the key does not exist). Get it back from versions or the backup, or fix the register.

**F.**
1. `rclone lsd coop:`
2. `rclone copyto beans.jpg coop:coop-photos/farmers/M002/2027-01-03-beans.jpg`
3. `rclone link --expire 2h coop:coop-photos/farmers/M002/2027-01-03-beans.jpg`
4. `rclone copy coop:coop-photos E:\backup\coop-photos`
5. `rclone check coop:coop-photos E:\backup\coop-photos`

**G.**
1. Any two: the database would get very big and slow; backups of the database would take too long; one accident would lose names and photos together; buckets serve files to apps and browsers easily.
2. In the bucket, in the register (the table rows), and in the backups.
3. Storage per month, downloads (egress), requests (also minimum storage time, old versions). On the provider's own **current** price page.
4. Anyone could take the key out of the app and open every file. The app should ask a web service, which gives back a short share link.
