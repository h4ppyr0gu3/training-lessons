# 05 Storage Buckets: Video Scripts (5.1 to 5.6)

These scripts follow the lesson shape in [LEARNING-PLAN.md](../../LEARNING-PLAN.md) (Part A): Hook, Show, Try it, Check, Recap, Next. Facts match the lesson plans in [../lesson-plans/](../lesson-plans/00-overview.md).

**How to read these scripts**

- **ON-SCREEN TEXT** goes in `i18n/<lang>.json`. Keep it short and large. Text is brown, numbers are blue.
- **NARRATION** is written for a text-to-speech voice first, then for human voices in each language. Numbers, symbols and keys are spelled the way they should be spoken. Aim for about 130 words per minute.
- **VISUAL** names the Remotion component from the plan's Components table. New components are marked **(new)**.
- Times are targets. Narration length sets the real timing (`calculateMetadata`).
- **How to say a key aloud.** Say every part, with "slash" and "dash": `farmers/M004/2026-12-22-maize.jpg` is "farmers, slash, M zero zero four, slash, twenty twenty-six, dash, twelve, dash, twenty-two, dash, maize, dot, J P G". On screen, the key is always shown in full, in a monospace label.
- **Names used everywhere:** the co-op is the Tumaini Farmers Cooperative. Member M004 is Peter Phiri. Member M002 is John Banda. These match `coop.db` from the database topic.

---

## 5.1 Where do photos live?

**Goal:** the learner can explain that heavy files go in a storage bucket, and the database keeps only each file's label (its key).
**Outcomes:** SB1 (main), SB2 (first meeting with the words bucket and key).
**Narration length:** about 2 minutes 40 seconds (about 340 words), plus pause and countdown time.

### Scene 1 · Hook (12 s)

- **ON-SCREEN TEXT:** "Where does the photo go?"
- **NARRATION:** "Peter's maize leaves are turning yellow. He takes a photo with his phone. The co-op wants to keep it. But where? You already know the answer. You just don't know it yet."
- **VISUAL:** `AnalogyCard`. A phone shows a photo of a maize plant with yellow leaves. A question mark pulses beside it.

### Scene 2 · Show (85 s)

**Beat 1: the register (12 s)**
- **ON-SCREEN TEXT:** "Register = short facts"
- **NARRATION:** "Think of the co-op's register book. Each line is short. A member number. A name. A village. A date. The database is the same: one short line for each fact."
- **VISUAL:** `DbTable` with three rows of `members`: M zero zero one, M zero zero two, M zero zero four. Each row lights up in turn.

**Beat 2: a photo is heavy (14 s)**
- **ON-SCREEN TEXT:** "A photo is heavy"
- **NARRATION:** "Now look at a photo. To the computer, one photo is like a thick bundle of paper. A short video is like ten bundles. Imagine gluing all of them into the register book."
- **VISUAL:** `AnalogyCard`. One thin page (a register line) next to a thick bundle of paper (one photo). Ten bundles stack up beside it (one video).

**Beat 3: what goes wrong (16 s)**
- **ON-SCREEN TEXT:** "Too heavy · slow · one accident loses all"
- **NARRATION:** "The book becomes too heavy to carry. It is slow to open and slow to search. Copying it for a backup takes all day. And if the book is damaged, we lose the names and the photos together."
- **VISUAL:** The register book grows fat with glued photos. Three red ✗ icons appear one by one: a heavy weight, a snail, a torn book.

**Beat 4: the store room (16 s)**
- **ON-SCREEN TEXT:** "Sacks go in the store room"
- **NARRATION:** "So we do what every co-op does with grain. The sacks do not go inside the register. They go in the store room. Each sack has a label painted on it. The register writes down the label."
- **VISUAL:** A store room with sacks. One sack slides in. A label appears on it. A matching line is written in the register.

**Beat 5: the computer words (15 s)**
- **ON-SCREEN TEXT:** "Store room = bucket · Label = key"
- **NARRATION:** "On a computer, the store room is called a bucket. Each file in it is an object, like one sack. The label on the sack is called the key. The register is our database."
- **VISUAL:** `BucketView`. The store room turns into a bucket shape. The sack turns into a file icon with a key tag.

**Beat 6: the whole picture (12 s)**
- **ON-SCREEN TEXT:** "Database keeps the key. Bucket keeps the file."
- **NARRATION:** "Remember this one picture. The database keeps the key. The bucket keeps the file. To see the photo, read the key, then fetch the file."
- **VISUAL:** `PersistFlow` (simple version). Register on the left, bucket on the right. An arrow labelled "key" joins the register line to the file.

### Scene 3 · Try it (20 s)

- **ON-SCREEN TEXT:** "⏸ Pause. Name 3 heavy files."
- **NARRATION:** "Pause the video. Look at your phone or think of your co-op. Name three kinds of heavy files that should go in a bucket, not in the register. Say them out loud. Then press play."
- **VISUAL:** `PauseAndTry` with a countdown ring. Small icons drift past as hints: a camera, a video clip, a PDF page, a voice-note wave.

### Scene 4 · Check (18 s)

- **ON-SCREEN TEXT:** "What does the database keep for Peter's photo?"
- **NARRATION:** "Question. What does the database keep for Peter's photo? A: the whole photo. B: the photo's key, with who and when. Think. Five, four, three, two, one."
- **VISUAL:** `Quiz` with two answer cards and a 5-second timer.
  - A. The whole photo ✗
  - B. The key, plus who and when ✓
- **Why (narrated after the reveal):** "B. The database keeps short facts and the key. The heavy photo stays in the bucket."

### Scene 5 · Recap (12 s)

- **ON-SCREEN TEXT:** 1. "Heavy files → bucket" 2. "Database → short facts + key" 3. "Key = label on the sack"
- **NARRATION:** "Heavy files go in the bucket. The database keeps short facts and the key. The key is the label on the sack."
- **VISUAL:** `Recap` card with three points, each with a small icon.

### Scene 6 · Next (5 s)

- **ON-SCREEN TEXT:** "Next: Buckets, objects and keys"
- **NARRATION:** "Next video: buckets, objects and keys. How to write a good label."
- **VISUAL:** `Closing`.

---

## 5.2 Buckets, objects and keys

**Goal:** the learner can name the parts (bucket, object, key, prefix, metadata) and write a good key that never clashes.
**Outcomes:** SB2 (main), SB7 (keys that never clash).
**Narration length:** about 3 minutes (about 380 words), plus pause and countdown time.

### Scene 1 · Hook (12 s)

- **ON-SCREEN TEXT:** "A good label finds the sack"
- **NARRATION:** "In a big store, nobody writes random labels. The store keeper uses a pattern. Then anyone can find a sack without asking him. Today you learn our pattern."
- **VISUAL:** `AnalogyCard`. A store keeper points at neat rows of labelled sacks.

### Scene 2 · Show (90 s)

**Beat 1: bucket and object (12 s)**
- **ON-SCREEN TEXT:** "Bucket · Object"
- **NARRATION:** "Our bucket is called coop dash photos. Small letters, and a dash between the words. Each file we put in it is an object."
- **VISUAL:** `BucketView`. A bucket with the name tag `coop-photos`. Two files drop in.

**Beat 2: the key pattern (18 s)**
- **ON-SCREEN TEXT:** `farmers/M004/2026-12-22-maize.jpg`
- **NARRATION:** "Every object has a key. Our pattern is: farmers, slash, the member number, slash, the date, dash, the crop. For Peter it is farmers, slash, M zero zero four, slash, twenty twenty-six, dash, twelve, dash, twenty-two, dash, maize, dot, J P G."
- **VISUAL:** `BucketView`. The key tag builds part by part. Each part is labelled under it: "area", "member", "date", "crop", "type".

**Beat 3: year first (12 s)**
- **ON-SCREEN TEXT:** "Year - month - day"
- **NARRATION:** "We write the date year first, then month, then day. Then sorting by name also sorts by date. The same idea you met in the spreadsheet and database topics."
- **VISUAL:** A list of three keys sorts itself into date order. A second list with day-first dates sorts into a mess, with a red ✗.

**Beat 4: the rules (16 s)**
- **ON-SCREEN TEXT:** "small letters · no spaces · use -"
- **NARRATION:** "The computer is strict. Capital M maize and small m maize are two different objects. A space is a real letter too. So we use small letters, no spaces, and a dash between words. Only the member number keeps its capital M, to match the database."
- **VISUAL:** `CaseMatching` shows `Maize.jpg` and `maize.jpg` as two different sacks. A space turns into a dash: `sweet potato` → `sweet-potato`.

**Beat 5: never reuse a key (14 s)**
- **ON-SCREEN TEXT:** "Same key = old file replaced"
- **NARRATION:** "Never reuse a key. If you upload a new file with the same key, it replaces the old one. The new grain is poured over the old. A second photo on the same day gets a dash two at the end."
- **VISUAL:** `BucketView`. A new file lands on top of the old one with the same key; the old one fades away with a red ✗. Then a second file with key ending `maize-2.jpg` lands next to the first with a green ✓.

**Beat 6: prefixes are not real folders (10 s)**
- **ON-SCREEN TEXT:** "Prefix = start of the key"
- **NARRATION:** "The slashes are just part of the label. The start of a key, like farmers slash M zero zero four slash, is called a prefix. The screen shows it like a folder, to help us."
- **VISUAL:** `BucketView`. All sacks lie on one flat floor. A highlight picks out every sack whose label starts with `farmers/M004/`.

**Beat 7: metadata (8 s)**
- **ON-SCREEN TEXT:** "Metadata = the tag"
- **NARRATION:** "Each object also has a small tag called metadata: its size, its type, the date it was uploaded."
- **VISUAL:** A tag swings out from a sack: `type: image/jpeg`, `size`, `date`.

### Scene 3 · Try it (25 s)

- **ON-SCREEN TEXT:** "⏸ Write the key: M006 · tomatoes · 9 Feb 2027"
- **NARRATION:** "Pause the video. Write the key for member M zero zero six, a tomatoes photo, taken on the ninth of February twenty twenty-seven. Use our pattern. Then press play and check."
- **VISUAL:** `PauseAndTry` with a countdown ring. After play, the answer types itself: `farmers/M006/2027-02-09-tomatoes.jpg`, with a green ✓.

### Scene 4 · Check (18 s)

- **ON-SCREEN TEXT:** "Which is a good key?"
- **NARRATION:** "Which is a good key? A: Peter Maize Photo dot J P G, with spaces. B: farmers, slash, M zero zero four, slash, twenty twenty-six, dash, twelve, dash, twenty-two, dash, maize, dot, J P G. Five, four, three, two, one."
- **VISUAL:** `Quiz`, two cards.
  - A. `Peter Maize Photo.JPG` ✗
  - B. `farmers/M004/2026-12-22-maize.jpg` ✓
- **Why:** "B. It has the member number and the date, small letters and no spaces. A has spaces, capitals, and no date."

### Scene 5 · Recap (12 s)

- **ON-SCREEN TEXT:** 1. "Bucket holds objects" 2. "Key = farmers/member/date-crop" 3. "Never reuse a key"
- **NARRATION:** "A bucket holds objects. Each key follows our pattern: area, member, date, crop. And never reuse a key."
- **VISUAL:** `Recap`.

### Scene 6 · Next (5 s)

- **ON-SCREEN TEXT:** "Next: The database and the bucket together"
- **NARRATION:** "Next video: the database and the bucket, working together."
- **VISUAL:** `Closing`.

---

## 5.3 The database and the bucket together

**Goal:** the learner can follow the full flow: upload a photo, store its key in a row of the `photos` table, then show the photo from that row.
**Outcomes:** SB6 (main), SB1.
**Narration length:** about 2 minutes 40 seconds (about 340 words), plus pause and countdown time.

### Scene 1 · Hook (12 s)

- **ON-SCREEN TEXT:** "Every sack has a line"
- **NARRATION:** "In a good store, every sack has a line in the register. And every line in the register has a sack. Today we join the two."
- **VISUAL:** `AnalogyCard`. Register on one side, store room on the other. Thin threads join each line to one sack.

### Scene 2 · Show (85 s)

**Beat 1: the photos table (14 s)**
- **ON-SCREEN TEXT:** "Table: photos"
- **NARRATION:** "In the database we add a new table called photos. It has a photo number, the member number, the key, the date, the crop and a note. There is no photo inside. Only its key."
- **VISUAL:** `DbTable` with empty columns: `photo_id`, `member_no`, `object_key`, `taken_on`, `crop`, `note`. The `object_key` column glows.

**Beat 2: step one, check the member (12 s)**
- **ON-SCREEN TEXT:** "1. Is M004 a member?"
- **NARRATION:** "Step one. Ask the register: is M zero zero four a real member? Yes, it is Peter Phiri. If not, we stop. No photo for a member who doesn't exist."
- **VISUAL:** `PersistFlow`. The phone sends "M004". The `members` table lights up the row `M004 | Peter Phiri` with a green ✓.

**Beat 3: step two, make the key (12 s)**
- **ON-SCREEN TEXT:** "2. Make the key"
- **NARRATION:** "Step two. Make the key from our pattern, and check that the key is not used yet."
- **VISUAL:** `PersistFlow`. The key builds: `farmers/M004/2026-12-22-maize.jpg`. A small check mark: "free".

**Beat 4: step three, upload (12 s)**
- **ON-SCREEN TEXT:** "3. Upload to the bucket"
- **NARRATION:** "Step three. Put the photo in the bucket, coop dash photos, with that key."
- **VISUAL:** `PersistFlow`. The photo flies from the phone into the bucket and gets the key tag.

**Beat 5: step four, write the row (12 s)**
- **ON-SCREEN TEXT:** "4. Write the key in the table"
- **NARRATION:** "Step four. Write one new row in the photos table, with the same key. Now the register and the store agree."
- **VISUAL:** `DbTable`. A new row appears: `1 | M004 | farmers/M004/2026-12-22-maize.jpg | 2026-12-22 | maize | leaves yellow`.

**Beat 6: showing the photo (15 s)**
- **ON-SCREEN TEXT:** "Row → key → photo"
- **NARRATION:** "Later, the app wants Peter's photos. It asks the database for M zero zero four's rows. It reads the key. It fetches the file from the bucket with that key. The photo appears."
- **VISUAL:** `PersistFlow` in reverse. The row lights up, the key travels along the arrow to the bucket, the photo comes back and fills the phone screen.

**Beat 7: if only one half happens (8 s)**
- **ON-SCREEN TEXT:** "Both steps, every time"
- **NARRATION:** "If the upload works but the row is never written, we get a lost sack with no line. So always do both steps."
- **VISUAL:** A sack sits alone in the store with a red question mark: "orphan".

### Scene 3 · Try it (25 s)

- **ON-SCREEN TEXT:** "⏸ Row 2 says: farmers/M002/2027-01-03-beans.jpg. Whose photo? Which crop?"
- **NARRATION:** "Pause the video. Look at this row. The key is farmers, slash, M zero zero two, slash, twenty twenty-seven, dash, zero one, dash, zero three, dash, beans, dot, J P G. Whose photo is it, and which crop? Say it, then press play."
- **VISUAL:** `PauseAndTry` beside a `DbTable` row. After play: "M002 = John Banda · beans · 3 January 2027" with a green ✓.

### Scene 4 · Check (18 s)

- **ON-SCREEN TEXT:** "The trainer points at a row. How do you find the photo?"
- **NARRATION:** "The trainer points at a row in the photos table. How do you find the photo? A: look through every photo in the bucket. B: read the key in the row, and open the object with that key. Five, four, three, two, one."
- **VISUAL:** `Quiz`.
  - A. Look through every photo ✗
  - B. Read the key, open that object ✓
- **Why:** "B. The key in the row is the exact label of the file in the bucket."

### Scene 5 · Recap (12 s)

- **ON-SCREEN TEXT:** 1. "Check member · make key · upload · write row" 2. "Row → key → photo" 3. "Every sack has a line"
- **NARRATION:** "Four steps: check the member, make the key, upload, write the row. To show it: row, then key, then photo. Every sack has a line."
- **VISUAL:** `Recap`.

### Scene 6 · Next (5 s)

- **ON-SCREEN TEXT:** "Next: RustFS, hands on"
- **NARRATION:** "Next video: we run a real storage server on a laptop, called RustFS."
- **VISUAL:** `Closing`.

---

## 5.4 RustFS, hands on

**Goal:** the learner can start RustFS, log in to the console, create a bucket, upload with a key, download, and delete a test object.
**Outcomes:** SB4 (main), SB3.
**Narration length:** about 3 minutes (about 400 words), plus pause and countdown time.
**Recording note:** record the real RustFS 1.1.0 console with OBS on a clean laptop (Linux or Windows), at `http://127.0.0.1:9001`. Use the practice login only. Button names below are those checked on RustFS 1.1.0; if your version differs, re-record and update the on-screen text.

### Scene 1 · Hook (12 s)

- **ON-SCREEN TEXT:** "Your laptop becomes the store"
- **NARRATION:** "Today your laptop becomes the co-op's store. We start a free program called RustFS. While its window is open, the store is open."
- **VISUAL:** `AnalogyCard`. A laptop turns into a small store building with an "OPEN" sign.

### Scene 2 · Show (120 s)

**Beat 1: why RustFS, and what S3 is (14 s)**
- **ON-SCREEN TEXT:** "S3 = the common language"
- **NARRATION:** "Storage servers and apps speak a common language called S3. Many servers speak it. Big cloud companies, and free programs too. We use RustFS. It is free, and what you learn works with all of them."
- **VISUAL:** `AnalogyCard`. Several store buildings, each with the same standard sack size painted on the door: "S3".

**Beat 2: start the server (20 s)**
- **ON-SCREEN TEXT:** "Start RustFS · keep the window open"
- **NARRATION:** "Open the storage kit folder. Unzip RustFS. Open a terminal in that folder and type the start lines from your handout, exactly. After the last line, the window goes quiet. No new prompt comes back. That means the store is open. Don't close it."
- **VISUAL:** `TerminalDemo` with the lines from handout Part 1 or 2 typed one by one. After the last line the cursor just blinks; no prompt returns. A green "store open" badge appears.

**Beat 3: two doors (14 s)**
- **ON-SCREEN TEXT:** "9000 = programs · 9001 = people"
- **NARRATION:** "The store has two doors, called ports. Door nine thousand is for programs. Door nine thousand and one is the console, for people, in the browser."
- **VISUAL:** A store with two doors: a truck at 9000, a person at 9001.

**Beat 4: log in (16 s)**
- **ON-SCREEN TEXT:** `http://127.0.0.1:9001`
- **NARRATION:** "Open the browser. Type h t t p, colon, slash, slash, one two seven dot zero dot zero dot one, colon, nine thousand and one. The address grows longer by itself. That's fine. In Account and Key, type the practice login from your handout, and click Login."
- **VISUAL:** `ScreenRecording` of the RustFS 1.1.0 login page (tab **Key Login**), zoomed to the address bar, then the **Account** and **Key** boxes and the **Login** button with a yellow click ripple.

**Beat 5: create the bucket (16 s)**
- **ON-SCREEN TEXT:** "Create Bucket → coop-photos"
- **NARRATION:** "Click Create Bucket. Type the name coop dash photos. Small letters, a dash, no spaces. With a capital letter, the console says no. Click Create. The new, empty bucket appears in the list."
- **VISUAL:** `ScreenRecording`: the **+ Create Bucket** button, the name box, a quick cut of `Coop Photos` with the red message "Bucket names must not contain uppercase letters", then `coop-photos` and **Create**. Green "Create Success" toast; highlight box on the bucket name in the list.

**Beat 6: upload with a key (22 s)**
- **ON-SCREEN TEXT:** "Upload → Current Prefix: farmers/M004/"
- **NARRATION:** "Open the bucket. Click Upload File or Folder. In Current Prefix, type farmers, slash, M zero zero four, slash. Click Select File and pick the maize photo. Click Start Upload. The full key is farmers, slash, M zero zero four, slash, the file name."
- **VISUAL:** `ScreenRecording` of the bucket page: **Upload File/Folder**, the **Current Prefix** box being typed, **Select File**, **Start Upload**, the **Task Management** panel showing "Upload · Success". Then click into `farmers/` and `M004/`; the breadcrumb `coop-photos > farmers > M004` is highlighted. A `BucketView` key tag slides in beside it with the full key.

**Beat 7: download and delete (18 s)**
- **ON-SCREEN TEXT:** "Download · Delete only tests"
- **NARRATION:** "Click the photo's name to see its details: the full key, size, type and date. Click Download and open it: it is the same photo. Delete only test files. Real photos are never deleted without asking."
- **VISUAL:** `ScreenRecording` of the **Object Details** panel (zoom on **Object Name**, **Object Size**, **Object Type**), the **Download** button, then a test object deleted from the row's **⋮** menu → **Delete**, and the **Warning** box with **Delete All Versions** left unticked.

### Scene 3 · Try it (30 s)

- **ON-SCREEN TEXT:** "⏸ Upload one photo for your own member number"
- **NARRATION:** "Pause the video. Upload one photo with the prefix farmers, slash, your member number, slash. Click it, and read its full key out loud. Then press play."
- **VISUAL:** `PauseAndTry` with a countdown ring, over a frozen frame of the bucket page.

### Scene 4 · Check (18 s)

- **ON-SCREEN TEXT:** "The console won't open. What do you check first?"
- **NARRATION:** "The console won't open in the browser. What do you check first? A: is the RustFS window still open? B: buy a new laptop. Five, four, three, two, one."
- **VISUAL:** `Quiz`.
  - A. Is the RustFS window still open? ✓
  - B. Buy a new laptop ✗
- **Why:** "A. Window closed means the store is closed. Start it again. Your files are still on the disk."

### Scene 5 · Recap (12 s)

- **ON-SCREEN TEXT:** 1. "Window open = store open" 2. "9001 = console" 3. "Folder + file = key"
- **NARRATION:** "Window open means store open. The console is on door nine thousand and one. The folder plus the file name make the key."
- **VISUAL:** `Recap`.

### Scene 6 · Next (5 s)

- **ON-SCREEN TEXT:** "Next: Private, public and share links"
- **NARRATION:** "Next video: private, public, and share links that run out."
- **VISUAL:** `Closing`.

---

## 5.5 Private, public and share links

**Goal:** the learner can explain private and public, choose the right one, and make a share link that expires.
**Outcomes:** SB5 (main), SB7 (protect people's photos).
**Narration length:** about 2 minutes 40 seconds (about 340 words), plus pause and countdown time.

### Scene 1 · Hook (12 s)

- **ON-SCREEN TEXT:** "Locked store or market stall?"
- **NARRATION:** "The co-op store is locked. Only the store keeper has the key. But the price list on the market board? Everyone may see it. Today: when to lock, and when to open."
- **VISUAL:** `AnalogyCard`. A padlocked store on the left, an open market stall on the right.

### Scene 2 · Show (85 s)

**Beat 1: private is the default (14 s)**
- **ON-SCREEN TEXT:** "Private = the default"
- **NARRATION:** "A new bucket is private. Only people with the keys can open it. If a stranger types the address of Peter's photo, the server says: Access Denied. Good. The store is locked."
- **VISUAL:** `BucketView` with a padlock. A browser tries the photo address and gets a red "Access Denied".

**Beat 2: public (14 s)**
- **ON-SCREEN TEXT:** "Public = anyone, no password"
- **NARRATION:** "Public means anyone who knows the address can open it, with no password and no time limit. Use it only for things like the price list. Never for people's photos."
- **VISUAL:** A second bucket `coop-notices` with an open stall icon. The price list opens in a browser. Peter's photo is shown with a red ✗ over a "public" sign.

**Beat 3: once public, can't take it back (10 s)**
- **ON-SCREEN TEXT:** "Copies can't be taken back"
- **NARRATION:** "Once a photo is public, anyone can copy it. You cannot take the copies back."
- **VISUAL:** One photo multiplies into many copies flying away.

**Beat 4: the gate pass (16 s)**
- **ON-SCREEN TEXT:** "Share link = gate pass"
- **NARRATION:** "The extension officer needs to see Peter's photo. We don't give her the store keeper's key. We give her a gate pass, valid until five o'clock. On a computer, the gate pass is a share link."
- **VISUAL:** `AnalogyCard`. A paper gate pass: "Sack: farmers/M004/2026-12-22-maize.jpg · valid until 17:00".

**Beat 5: the link has a timer (16 s)**
- **ON-SCREEN TEXT:** "Anyone with the link · until it expires"
- **NARRATION:** "Anyone who has the link can open that one file, until it expires. After that, the server says: request has expired. A link can last one week at most. Choose a short time, and send it only to the right person."
- **VISUAL:** A link card with a timer ring counting down from 1 hour. When it reaches zero, the card turns grey with a red "expired" stamp.

**Beat 6: the signature (15 s)**
- **ON-SCREEN TEXT:** "Change one letter → refused"
- **NARRATION:** "The link has a secret signature in it. If anyone changes even one letter, the server refuses it: the signature does not match. A forged gate pass does not work."
- **VISUAL:** The long link scrolls by. The `X-Amz-Signature` part glows. One letter changes and the browser shows `SignatureDoesNotMatch` with a red ✗.

### Scene 3 · Try it (25 s)

- **ON-SCREEN TEXT:** "⏸ Make a 1-hour share link"
- **NARRATION:** "Pause the video. In the console, click your photo. Under Temporary URL Expiration, set zero days, one hour, zero minutes. Click Generate URL and copy the link. Open it in a private browser window. Then press play."
- **VISUAL:** `PauseAndTry` with a short `ScreenRecording` loop of the RustFS 1.1.0 **Object Details** panel: the **Days / Hours / Minutes** boxes, **Generate URL**, and the copy icon.

### Scene 4 · Check (18 s)

- **ON-SCREEN TEXT:** "Who can open a share link?"
- **NARRATION:** "Who can open a share link? A: only the person you sent it to. B: anyone who has the link, until it expires. Five, four, three, two, one."
- **VISUAL:** `Quiz`.
  - A. Only the person you sent it to ✗
  - B. Anyone who has the link, until it expires ✓
- **Why:** "B. The link itself is the pass. If it is forwarded, the next person can open it too. So keep the time short."

### Scene 5 · Recap (12 s)

- **ON-SCREEN TEXT:** 1. "Private unless there's a good reason" 2. "Never make people's photos public" 3. "Share links: short time, right person"
- **NARRATION:** "Keep buckets private unless there is a good reason. Never make people's photos public. Share links: a short time, to the right person."
- **VISUAL:** `Recap`.

### Scene 6 · Next (5 s)

- **ON-SCREEN TEXT:** "Next: Keeping files safe"
- **NARRATION:** "Next video: keeping files safe, with versions and backups."
- **VISUAL:** `Closing`.

---

## 5.6 Keeping files safe

**Goal:** the learner can explain versioning, a backup copy in a second place, keys that never clash, and the main privacy rules.
**Outcomes:** SB7 (main), SB2 (versioning).
**Narration length:** about 2 minutes 30 seconds (about 315 words), plus pause and countdown time.

### Scene 1 · Hook (12 s)

- **ON-SCREEN TEXT:** "Keep seed in two places"
- **NARRATION:** "A wise farmer never keeps all the seed in one place. If the store burns, there is seed in another village. Files are the same."
- **VISUAL:** `AnalogyCard`. Two stores in two villages, each with a seed sack.

### Scene 2 · Show (90 s)

**Beat 1: versioning (18 s)**
- **ON-SCREEN TEXT:** "Versioning keeps the old copy"
- **NARRATION:** "Someone uploads a new photo with the same key. Without versioning, the old photo is gone. With versioning switched on when you create the bucket, the bucket keeps the old copy in the back, as an older version. Click the photo, click Versions, and you can download it again."
- **VISUAL:** `BucketView`. Left: no versioning, the old file disappears with a red ✗. Right: versioning on, the new file goes in front, the old one slides back labelled "older version" with a green ✓. Short `ScreenRecording` inset: the **Version** switch in **Create Bucket**, then the **Object Versions** box with "Versions: 2" and the **Current** label.

**Beat 2: delete with versioning (12 s)**
- **ON-SCREEN TEXT:** "Delete = a 'removed' note"
- **NARRATION:** "With versioning on, even a delete only puts a note on top that says removed. The old versions are still there."
- **VISUAL:** A "removed" card drops over the sack; the versions behind it stay visible.

**Beat 3: a copy in a second place (18 s)**
- **ON-SCREEN TEXT:** "rclone copy → backup"
- **NARRATION:** "Versioning does not help if the laptop breaks. So we copy the whole bucket to a second place, like a USB stick, with a program called rclone. Then we check the copy. A backup you have never checked is only a hope."
- **VISUAL:** `TerminalDemo`: `rclone copy coop:coop-photos E:\backup\coop-photos`, then `rclone check ...` printing `0 differences found`. Sacks fly from one store to a second store.

**Beat 4: three, two, one (14 s)**
- **ON-SCREEN TEXT:** "3 copies · 2 kinds · 1 elsewhere"
- **NARRATION:** "Remember three, two, one. Three copies. On two different kinds of storage. With one copy in another place."
- **VISUAL:** `Points` with three big blue numbers 3, 2, 1, each with a small picture: three sacks, a laptop and a USB stick, a second village.

**Beat 5: copy, not sync (12 s)**
- **ON-SCREEN TEXT:** "Backup: use copy"
- **NARRATION:** "For backups use copy. Another command, sync, can delete files in the backup. If the first store is empty by mistake, sync empties the backup too."
- **VISUAL:** `TerminalDemo` shows `copy` with a green ✓ and `sync` with a red warning. Backup sacks vanish in the sync example.

**Beat 6: names that never clash, and privacy (16 s)**
- **ON-SCREEN TEXT:** "Member number + date + crop · no names"
- **NARRATION:** "Keys that never clash use the member number, the date and the crop, and a dash two for a second photo. Never put names or phone numbers in keys. Ask before you photograph people, and delete on request."
- **VISUAL:** `BucketView` with two keys side by side, `...-maize.jpg` and `...-maize-2.jpg`, both green. A key containing a name and phone number gets a red ✗.

### Scene 3 · Try it (25 s)

- **ON-SCREEN TEXT:** "⏸ Where are your phone's photos copied?"
- **NARRATION:** "Pause the video. Think about the photos on your phone. Is there a second copy anywhere else? If you lost the phone today, would you lose them? Tell a partner. Then press play."
- **VISUAL:** `PauseAndTry` with a phone and a question mark over a second location.

### Scene 4 · Check (18 s)

- **ON-SCREEN TEXT:** "Best command for a backup?"
- **NARRATION:** "Which command is safer for a backup? A: rclone copy. B: rclone sync. Five, four, three, two, one."
- **VISUAL:** `Quiz`.
  - A. `rclone copy` ✓
  - B. `rclone sync` ✗
- **Why:** "A. Copy only adds files. Sync can delete files in the backup."

### Scene 5 · Recap (12 s)

- **ON-SCREEN TEXT:** 1. "Versioning keeps old copies" 2. "Back up with copy, then check" 3. "Keys never clash, no names"
- **NARRATION:** "Versioning keeps old copies. Back up with copy, then check it. Keys never clash, and never hold names."
- **VISUAL:** `Recap`.

### Scene 6 · Next (5 s)

- **ON-SCREEN TEXT:** "Next topic: Apps"
- **NARRATION:** "That is the end of storage buckets. Next, you build your own phone app."
- **VISUAL:** `Closing`.
