# Technology Skills Curriculum

A practical technology course for adults who are starting from scratch. It begins with numbers and the mouse. By the end, learners have built a small working system: a spreadsheet, a database, file storage, a phone app and a website, running in containers. They also understand how AI, efficient code and drones work.

- **Who it is for:** adults from rural backgrounds, many of whom have never used a computer. Most have a phone.
- **Entry requirements:** none. Some reading helps but is not required; the videos and trainers carry the lessons in the local language.
- **How it is taught:** short hands-on sessions (60–90 min), groups of 3–4 per laptop, everyday examples (market, farm, co-op, water point, mobile money), and an unplugged fallback for every activity.
- **Detailed design:** [LEARNING-PLAN.md](LEARNING-PLAN.md) has every topic's objective, coded outcomes, checks and video list. Each topic folder holds the session-by-session lesson plans and printable handouts.

---

## Programme at a glance

The course runs in four stages. Each stage ends with a practical check, and learners move on when they can *do* the outcomes, not after a fixed number of weeks.

| Stage | Topic | Sessions | Hours* | Ends with |
|---|---|---|---|---|
| **1 · Foundations** | [0 · Basic Maths](00-basic-maths/lesson-plans/00-overview.md) | 9 | 9 | Market-day maths stations |
| | [1 · Computer Basics + LibreOffice Writer](01-computer-basics/lesson-plans/00-overview.md) | 10 | 15 | Cursor, keyboard, Writer and files station test |
| | [2 · Programming (Scratch, terminal, Python)](02-programming/lesson-plans/00-overview.md) | 11 | 14 | Catch the Mangoes; no-mouse terminal task; market calculator |
| **2 · Data** | [3 · Spreadsheets (LibreOffice Calc)](03-spreadsheets/lesson-plans/00-overview.md) | 13 | 16 | The co-op ledger workbook |
| | [4 · Databases](04-databases/lesson-plans/00-overview.md) | 10 | 13 | Normalise and query the co-op data |
| | [5 · Storage Buckets](05-storage-buckets/lesson-plans/00-overview.md) | 7 | 9 | Photo in the bucket, key in the database |
| **3 · Building** | [6 · Apps](06-apps/lesson-plans/00-overview.md) | 8 | 10 | A working app on a phone |
| | [7 · How the Internet Works](07-internet/lesson-plans/00-overview.md) | 8 | 10.5 | Role-play and network commands |
| | [8 · How Websites Work](08-websites/lesson-plans/00-overview.md) | 9 | 12 | A co-op web page with links, states and a calculator |
| | [9 · Docker & Containers](09-docker/lesson-plans/00-overview.md) | 8 | 11 | The whole system from one `docker compose up` |
| **4 · Advanced & applied** | [10 · AI and Algorithms](10-ai/lesson-plans/00-overview.md) | 12 | 17 | Rule or learn? A model that works in sun and shade; checking AI code |
| | [11 · Advanced Programming: Speed and Big O](11-advanced-programming/lesson-plans/00-overview.md) | 9 | 13 | The 50,000-record duplicate finder |
| | [12 · Drones](12-drones/lesson-plans/00-overview.md) | 9 | 12.5 | Pre-flight checklist and a supervised flight or Python mission |
| | **Total** | **≈ 125** | **≈ 161** | |

\* Hours are approximate: 60-minute sessions for maths and 75–90 minutes for hands-on computer work. Add time for repeats; that is normal, not failure.

**Order:** teach in number order. Topics 0 and 1 can run side by side (maths in the morning, computer in the afternoon). Topic 12 (Drones) comes last on purpose: it drops the everyday comparisons and uses the technical words, numbers and code learned earlier.

```
Stage 1  Foundations      0 Maths ─┬─ 1 Computer Basics ── 2 Programming
                                   │
Stage 2  Data                      └──────────── 3 Spreadsheets ── 4 Databases ── 5 Storage
                                                                                    │
Stage 3  Building                     6 Apps ── 7 Internet ── 8 Websites ── 9 Docker ┘
                                                                                    │
Stage 4  Advanced & applied            10 AI & Algorithms ── 11 Speed & Big O ── 12 Drones
```

---

## Suggested timetables

| Pace | Sessions per week | Length |
|---|---|---|
| Part-time (evenings or two mornings) | 3 | about 40 weeks |
| Standard | 4 | about 30 weeks |
| Intensive (daily) | 5 | about 24 weeks |

Each week should hold:
- new sessions
- one **practice session** with no new material (learners redo the week's tasks; the trainer helps those who are behind)
- the week's videos, watched again at home or on a shared phone

---

## One project runs through the course

A **farm co-operative's records** grow from topic to topic, so learners see how everything connects:

> paper ledger → **Calc workbook** with formulas and tabs → **database** (normalised) → member photos in a **storage bucket** → a **phone app** for new entries → a **website** with prices and links → everything in **containers** → made **fast** for 50,000 records.

---

## Assessment and progression

- **Practical checks, not written exams.** Every outcome has a code (e.g. `SS7`, `PR11`). Trainers keep a tick sheet per learner. A tick means the learner *showed* it.
- **End-of-stage checks** (see the table above) decide when a group moves to the next stage. Learners who need more time repeat sessions or join the next group.
- **Certificates** (optional, issued by the training provider): one per stage, listing the outcomes achieved. This gives learners proof of progress even if they stop early.
- **Showcase:** at the end of Stages 2, 3 and 4, learners show their work to family or the community (the co-op workbook, the app, the website).

---

## Equipment and setup

| Item | Minimum | Better |
|---|---|---|
| Laptops | 1 per 3–4 learners, 8 GB RAM for Docker | 1 per 2 learners |
| Phones | Learners' own Android phones | A class phone for demos |
| Projector or large screen | 1 | |
| Internet | Needed for App Inventor, Teachable Machine and installing software | A local network and offline copies of everything else |
| Printing | Handouts in large print | Laminated cheat sheets |
| Drones | 1 small trainer drone (e.g. Tello) for the class | 1 per group, plus a kit for the build |

**Software, all free, installed before the course** (see "Tools we teach with" in [LEARNING-PLAN.md](LEARNING-PLAN.md)):
- LibreOffice (Writer and Calc). On each laptop set Calc → Tools → Options → LibreOffice Calc → Formula → **Excel A1** syntax.
- Scratch 3 offline editor, Thonny (Python), DB Browser for SQLite, PostgreSQL, RustFS + rclone, Docker, a text editor, a modern browser.

**Offline kit:** keep a USB stick with every installer, every handout (PDF), every video (720p) and the course's practice files, so a class can carry on when the internet is down.

---

## Teaching videos

Every topic has a short series of 2–4 minute videos that follow the same shape: hook, show, try it (pause), check (quiz), recap. They are made with Remotion in [`00-intro-videos/`](00-intro-videos/) and saved to each topic's `videos/` folder. The full list per topic, and how each video shows its idea, is in [LEARNING-PLAN.md](LEARNING-PLAN.md).

**Status:** there are 144 lesson videos, one series for each topic, 0 to 12. Watch them in order from the [README](README.md) or on the [course website](https://h4ppyr0gu3.github.io/training-lessons/). Trainers can use them in class or as revision.
