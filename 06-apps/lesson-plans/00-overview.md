# 6 · Apps: Topic Overview (Trainer)

**Big idea:** An app is like a notebook that can think. A paper notebook only keeps what you write. An app keeps it, and it can also count, remind, speak and search.

Learners build real Android apps with **MIT App Inventor**. It is free, and you build with coloured blocks, not typed code. The apps use the same ideas as the last three topics: **a screen in front, data saved behind it.**

**Objective (from the learning plan):** learners design and build a working Android app that solves a local problem, and see that it uses the same ideas as before: a screen in front, data saved behind it.

---

## 1. Outcomes: what learners can DO at the end

Each outcome has a code. Tick it on the tick-sheet (section 8) only when the learner **shows** it.

| Code | Outcome | Taught in session | Checked by |
|---|---|---|---|
| AP1 | Explain what an app is: screens, buttons, and data it remembers | 1 (repeated in 4, 5) | A1 |
| AP2 | Sketch an app's screens on paper and test the idea with a partner | 2 (used again in 6, 8) | A2 |
| AP3 | Build in MIT App Inventor (Designer + Blocks) and test live on a phone with AI2 Companion | 3, 4, 5, 6, 7 | A3, A4 |
| AP4 | Make a greeting app that speaks | 3 | A3 |
| AP5 | Make a records app that saves with TinyDB, and explain how it differs from a shared database and bucket | 4, 5 (link again in 6) | A4, A5 |
| AP6 | Build the water-point log (date/time, status, newest first) | 6 | A6 |
| AP7 | Build an APK and share it; design for low literacy (icons, big buttons, speech, local language) | 7 (APK, sharing), 8 (low literacy) | A7, A8 |

**Key words:** app, screen, component, button, event, block, TinyDB, APK. (Also used: Designer, Blocks, Companion, label, text box, list, variable, procedure, tag.)

The three apps we build:

- (a) a **greeting app** that speaks (Session 3),
- (b) a **livestock register** (or crop price list) that saves records with TinyDB (Sessions 4–5),
- (c) a **water-point log**: date/time, water point, status, note, save, newest first (Session 6).

---

## 2. Sessions

8 sessions of 60–90 minutes, as in the learning plan. Do one or two per week. Repeat a session if most groups are not ready.

| # | File | Title | Outcomes | Check | Internet? |
|---|---|---|---|---|---|
| 1 | [session-01-what-is-an-app.md](session-01-what-is-an-app.md) | What is an app? A notebook that can think | AP1 | A1 | No |
| 2 | [session-02-paper-prototypes.md](session-02-paper-prototypes.md) | Draw your app on paper | AP2 | A2 | No |
| 3 | [session-03-app-inventor-setup-and-greeting-app.md](session-03-app-inventor-setup-and-greeting-app.md) | App Inventor + the talking greeting app | AP3, AP4 | A3 | **Yes** |
| 4 | [session-04-livestock-register-part-1.md](session-04-livestock-register-part-1.md) | Livestock register: screen and list | AP3, AP5 (part) | A4 | **Yes** |
| 5 | [session-05-livestock-register-tinydb.md](session-05-livestock-register-tinydb.md) | Livestock register: saving with TinyDB | AP5, AP1 | A5 | **Yes** |
| 6 | [session-06-water-point-log-app.md](session-06-water-point-log-app.md) | Water-point log app | AP6, AP5 | A6 | **Yes** |
| 7 | [session-07-testing-and-sharing-apk.md](session-07-testing-and-sharing-apk.md) | Testing and sharing the APK | AP7, AP3 | A7 | **Yes** (to build) |
| 8 | [session-08-designing-for-low-literacy.md](session-08-designing-for-low-literacy.md) | Apps for everyone: icons, sound, local language | AP7 | A8 | Part |

The **topic check** (section 7) is held in the week's practice session, or in an extra 30-minute slot after Session 8. It is not a ninth teaching session.

Handouts (in `../handouts/`):

- [app-inventor-quick-guide.md](../handouts/app-inventor-quick-guide.md): the screens, components and blocks we use
- [paper-prototype-templates.md](../handouts/paper-prototype-templates.md): phone outlines and planning sheets to print
- [water-point-log-build-card.md](../handouts/water-point-log-build-card.md): step-by-step build card for the water-point log

Videos (in `../videos/`): `06-apps-intro.mp4`, and the scripts for videos 6.1–6.7 in [video-scripts.md](../videos/video-scripts.md).

| Video | Title | Use with session |
|---|---|---|
| 6.1 | What is an app? | 1 |
| 6.2 | Draw it first | 2 |
| 6.3 | App Inventor tour | 3 |
| 6.4 | First app: say hello | 3 |
| 6.5 | Records app | 4, 5 (and 6 as revision) |
| 6.6 | Test and share | 7 |
| 6.7 | Apps for everyone | 8 |

---

## 3. Prerequisites

From the learning plan, "Before this":

- **Must have: Programming** ([02-programming](../../02-programming/lesson-plans/00-overview.md)), especially **PR2** (sequence, loops, decisions, variables, first in Scratch) and **PR7** (`if/elif/else`, loops and lists). App Inventor blocks snap together like Scratch, and the ideas are the same: *event → action*, *if/else*, *variables*, *lists*.
- **Must have: Spreadsheets, Databases and Storage Buckets** ([03](../../03-spreadsheets/lesson-plans/00-overview.md), [04](../../04-databases/lesson-plans/00-overview.md), [05](../../05-storage-buckets/lesson-plans/00-overview.md)). Sessions 5 and 6 link back to them: TinyDB is a small database inside **one** phone, while real shared apps keep records in a shared database (DB1, DB12: "how an app asks a database for data") and keep photos in a storage bucket with the key in a database row (SB2, SB6, using RustFS).
- **Must have: Computer Basics** ([01](../../01-computer-basics/lesson-plans/00-overview.md)): mouse, drag, typing, Ctrl+Z, browser, passwords, files and folders (CB7, for `.aia` and `.apk` files).
- At least one Android phone per group. A learner's own phone is fine.

If a group is weak on Programming, spend 10 extra minutes in Session 3 on "event → action": *"When the cock crows, the farmer wakes up."* `When` something happens, `do` something.

---

## 4. Important facts about App Inventor (read before you teach)

| Fact | What it means for you |
|---|---|
| It runs in a **web browser** at **ai2.appinventor.mit.edu** | Use Chrome or Firefox on the laptop. Nothing to install on the laptop for normal use. (The address may forward to a similar one, such as `ai2a.appinventor.mit.edu`. That is normal.) |
| It **needs internet** | The building happens online. Plan for this (see section 6). |
| You sign in with a **Google account** | Each group needs one Google account. Create the accounts **before** Session 3. Learners type their own passwords. |
| You test on a phone with the **MIT AI2 Companion** app | Install it from the Google Play Store **before** Session 3 (it needs data or Wi-Fi to download). |
| Phone and laptop must be on the **same Wi-Fi** to connect by QR code or 6-letter code | A cheap Wi-Fi router or a phone hotspot can make one shared network. If Wi-Fi is a problem, use **Connect → USB** (needs the *aiStarter* program on the laptop and a USB cable). |
| It makes **Android** apps | iPhones cannot install the APK files we build. |
| App name, icon and version are set in **Project Properties** | Newer versions have a **Project Properties** button near the top of the Designer. Older versions show these under Screen1's Properties. See Session 7. |
| Projects can be saved as **.aia** files | **Projects → Export selected project (.aia) to my computer**. Keep backups on a USB stick. Import them later with **Projects → Import project (.aia) from my computer**. |

> The App Inventor website changes from time to time. Menu names may look a little different. Before the course, open it yourself and walk through Sessions 3–7 once.

---

## 5. Materials and equipment (cost-conscious)

Check local prices. Borrow before you buy.

**Must have**

| Item | How many | Notes |
|---|---|---|
| Laptop with Chrome or Firefox | 1 per group of 3–4 | Any laptop that can open web pages. Old laptops are fine. |
| Android phone | 1 per group | Learners' own phones work. Needs space for the Companion app. |
| Internet | For Sessions 3–7 | Wi-Fi router with a data bundle, or a phone hotspot. See section 6. |
| One Google account per group | 1 per group | Write the email address (not the password) on the group's card. |
| Paper, pens, pencils, sticky notes | Lots | For paper prototypes and planning. |
| Printed handouts | 1 per learner | Print the three handouts in large text. |
| A tin or box with a lid, paper slips | 1 | For the TinyDB "box" game in Session 5. |

**Nice to have**

| Item | Why |
|---|---|
| Projector or large TV | So everyone can see your screen when you demonstrate. If none, gather each group around your laptop in turn. |
| USB cables (phone to laptop) | Backup way to connect, and for copying APK files. |
| USB stick | Back up `.aia` and `.apk` files. |
| Extension cord / power strip | Phones and laptops die quickly when testing. |
| Cardboard and markers | Big phone shapes for paper prototypes. |

---

## 6. Plan for limited or unreliable internet

There is no simple, official fully offline App Inventor for most classes. So:

1. **Do the thinking offline.** Sessions 1, 2 and the design part of 8 work without internet. Every session also has an unplugged fallback.
2. **Plan on paper first.** Each group draws its screens and writes its blocks on paper *before* touching the laptop. Then the online time is short.
3. **Prepare starter projects.** Before class, build each app yourself and export the `.aia` files. If the internet is slow, groups import your half-built starter and finish it, instead of starting from empty.
4. **Do downloads in advance.** Install the AI2 Companion on all phones on a day when you have good internet. Test one APK build.
5. **Group the online sessions.** If you only have internet on certain days, do Sessions 3–7 on those days and the offline sessions on other days.
6. **Save often.** App Inventor saves automatically, but if the internet drops, recent changes may be lost. Teach: *"After a few blocks, wait a moment."* Export `.aia` at the end of each session.

---

## 7. How we check (practical, no written exams)

### Session checks

Watch and tick. A learner passes a check when they can **show** it, with words or with their hands. Reading is not required.

| Check | Session | Outcomes | The learner can show… |
|---|---|---|---|
| A1 | 1 | AP1 | Open 3 apps on their phone, say what each is for, and name its screens, buttons and the data it remembers |
| A2 | 2 | AP2 | A paper prototype with at least 2 screens, "tested" with a partner and changed once |
| A3 | 3 | AP3, AP4 | A button that makes the phone speak a greeting, running live through the Companion |
| A4 | 4 | AP3, AP5 | Typing an animal into a box and seeing it appear in a list |
| A5 | 5 | AP5 | Closing the app, opening it again, and the records are still there; and saying one way TinyDB differs from a shared database or bucket |
| A6 | 6 | AP6 | A saved water-point check with date/time, water point and status, shown newest first after a restart |
| A7 | 7 | AP7 | The app installed from an APK on a phone (not through the Companion), and one safe way to share it |
| A8 | 8 | AP7 | One change that helps a low-literacy user, tested with a real person |

Let learners try again as many times as they need.

### Topic check (from the learning plan)

Each learner (or pair) **presents an app they built**, and:

1. **Shows it saving and reloading data on a phone:** add a record, close the app fully, open it again, the record is still there.
2. **Explains one design choice for users who read slowly** (for example: "The status is a choice, not typing", "The Save button is big and green with a tick", "The phone speaks 'Saved'").

The trainer also asks one of these and listens for a sensible answer:

- *"Where is this data kept? Can another phone see it?"* (Only on this phone, in TinyDB. Another phone cannot see it. A shared database would let every phone see it.)
- *"If you wanted a photo of a broken pump, where would the photo go in a big system?"* (In a storage bucket; the database row keeps its key.)
- *"How did you get the app onto the phone?"* (APK built in App Inventor, then installed or shared by USB, Bluetooth, etc.)

Where possible, invite a "real user" (a farmer, a market seller or a water committee member) to try the app during the presentation. See "Optional final project" in Session 8 for a longer version.

---

## 8. Tick-sheet

Print one per group. Learner names down the side. Tick when the learner **shows** it; write the date.

| Learner | AP1 (A1) | AP2 (A2) | AP3 (A3/A4) | AP4 (A3) | AP5 (A4+A5) | AP6 (A6) | AP7 APK (A7) | AP7 low literacy (A8) | Topic check: save + reload | Topic check: design choice |
|---|---|---|---|---|---|---|---|---|---|---|
| | | | | | | | | | | |
| | | | | | | | | | | |
| | | | | | | | | | | |
| | | | | | | | | | | |

A learner has finished the topic when every column is ticked. Learners who need more time repeat a session or catch up in the practice session.

---

## 9. Common difficulties and how to handle them

| Difficulty | What to do |
|---|---|
| Companion will not connect | Check: same Wi-Fi on both? Code typed correctly? Companion app up to date? Try **Connect → Reset Connection**, then connect again. Otherwise use USB, or work on paper and connect later. |
| "My blocks disappeared" / wrong screen | They are probably on the **Designer** side. Show the **Designer / Blocks** buttons at the top right. |
| Block will not snap in | The shapes must fit like puzzle pieces. A round plug goes in a round hole. Drag it closer until you see it snap. |
| Component name confusion (Button1, Button2…) | Teach renaming from Session 3: `ButtonSave`, `TextBoxAnimal`. Clear names = fewer mistakes. |
| Text box looks empty but the app says it is not | Hidden spaces. Remind them of `"john "` from Computer Basics. Use the `trim` text block. |
| Typing is slow | Pair a faster typist with a slower one. Rotate the "mouse driver" every 10 minutes. Keep text short. |
| Some learners read very little | Use pictures on the board, colours of blocks ("the yellow block", "the orange block"), and show, don't tell. Session 8 helps them make apps for people like them. |
| Internet drops | Switch to the unplugged fallback in that session. Do not lose the lesson waiting for the network. |
| Phone storage full | Clear old photos or videos with the owner's permission, or use another phone in the group. |
| Fear of "breaking" the phone or laptop | Say: *"You cannot break it with blocks. Ctrl+Z undoes. Your project is saved online."* |
| Data saved in TinyDB vanishes | It stays only on that phone and in that app. Uninstalling the app loses the data. A project saved under a new name (**Save project as**) becomes a new app with an empty store. Testing in the Companion uses a separate store from the installed APK. |
| Tags do not match | `"animals"` and `"Animals"` are different boxes. Ask the group to read both tags aloud. |
| "Why not keep everything in TinyDB?" | Good question. TinyDB is one phone's notebook. Many phones sharing records need a shared database (Databases topic); photos go in a bucket (Storage Buckets topic). |

---

## 10. Safety and good practice (say this more than once)

- Never type another person's password. Each group keeps its own Google password private.
- Only install APK files from **people you trust** (your trainer, your group). APKs from strangers can steal data.
- These are **practice** apps. Do not put other people's private details (ID numbers, phone numbers) into a practice app.
- Lock your phone (PIN or pattern). Data in your apps is only as safe as your phone.
