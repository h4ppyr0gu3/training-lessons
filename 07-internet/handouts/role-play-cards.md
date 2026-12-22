# Role-Play Cards (print once, cut out, reuse)

*For the trainer. Print on thick paper if you can. Punch two holes and tie string so learners can hang signs round their neck. Write big. Add a picture to each sign for learners who read slowly.*

`.example` names and `203.0.113.x`, `198.51.100.x`, `192.0.2.x` addresses are made up for teaching. They are kept for examples, so they never belong to a real website.

---

## Part A: Device signs (Session 1)

| Sign | Picture to draw |
|---|---|
| PHONE | a phone |
| LAPTOP | a laptop |
| PRINTER | a printer |
| WI-FI ROUTER | a box with 2 antennas and the Wi-Fi fan |
| MOBILE MAST | a tall tower on a hill |
| ISP (internet company) | a matatu with a company name |
| FIBRE CABLE | a long thin line with light |
| UNDERSEA CABLE | a cable under waves and a fish |
| DATA CENTRE / SERVER: WhatsApp | a big building with rows of boxes |

---

## Part B: Router cards with "next stop" tables (Session 3)

Each router knows only its next stop.

**ROUTER: Home** (`192.168.1.1`)
| If TO is... | Give to |
|---|---|
| `192.168.1.x` (our street) | Walk it to that person directly |
| anything else | ROUTER: Kijiji Mast |

**ROUTER: Kijiji Mast**
| If TO is... | Give to |
|---|---|
| anything on the internet | ROUTER: ISP Town |

**ROUTER: ISP Town**
| If TO is... | Give to |
|---|---|
| `203.0.113.x` | ROUTER: City A **or** ROUTER: City B (whoever is free) |
| back to `192.168.1.x` | ROUTER: Kijiji Mast |

**ROUTER: City A** and **ROUTER: City B**
| If TO is... | Give to |
|---|---|
| `203.0.113.x` | ROUTER: Data Centre |
| back to `192.168.1.x` | ROUTER: ISP Town |

**ROUTER: Data Centre**
| If TO is... | Give to |
|---|---|
| `203.0.113.5` | SERVER: Tumaini Co-op |
| anything else | ROUTER: City A |

**Envelope template (copy 40 times):**
```
TO: ________________   PORT: _____
FROM: ______________
PIECE: ___ of ___
```

**Torn Letter message (8 words, one per envelope):**
`PLEASE` · `SEND` · `TEN` · `BAGS` · `OF` · `MAIZE` · `ON` · `FRIDAY`

---

## Part C: DNS phonebook (Session 4)

Give this sheet to the learner who is the **DNS SERVER**.

| Name | IP address |
|---|---|
| `tumaini-coop.example` | `203.0.113.5` |
| `market-prices.example` | `203.0.113.9` |
| `school.example` | `198.51.100.20` |
| `bank.example` | `198.51.100.7` |
| `weather.example` | `192.0.2.33` |
| `clinic.example` | `192.0.2.40` |
| `bus-times.example` | `198.51.100.61` |
| `farm-advice.example` | `203.0.113.77` |

**Server signs** (one per learner acting as a server):
- `203.0.113.5`: "Welcome to Tumaini Co-op! Maize, beans and eggs. See our price list."
- `203.0.113.9`: "Today's market prices: (use your local prices)."
- `192.0.2.33`: "Weather: rain expected in the afternoon."
- `198.51.100.61`: "Next bus to town: 2 o'clock."

**Name cards for the "phone"** (ask for these): `tumaini-coop.example`, `weather.example`, `bus-times.example`, `tumaini-coop.example` (again, to show the **cache**), `mangos-are-free.example` (not in the book).

---

## Part D: Door signs for the District Office (Session 5)

Big label for the wall: **BUILDING 192.168.1.100**

| Door sign | What the learner at this door says |
|---|---|
| **80**: WEB PAGES | "Here is the co-op home page." |
| **443**: SECURE WEB PAGES 🔒 | "Here is your page, in a sealed envelope." |
| **22**: REMOTE CONTROL (SSH) | "Type your command, I will run it on this computer." |
| **53**: PHONEBOOK (DNS) | "That name's number is ..." |
| **5432**: DATABASE (PostgreSQL) | "Member saved in the table." |
| **9000**: STORAGE BUCKET (RustFS, S3 API, for programs) | "Photo stored in the bucket." |
| **9001**: STORAGE CONSOLE (RustFS, for people) | "Here is the page to see your buckets." |

**Client task cards:**
- Get the co-op home page → `192.168.1.100 : 80`
- Log in to the bank page safely → `192.168.1.100 : 443`
- Save a new member → `192.168.1.100 : 5432`
- Upload a photo of the maize → `192.168.1.100 : 9000`
- Open the storage console → `192.168.1.100 : 9001`
- Get something from door 8000 → (nobody there: "connection refused")

---

## Part E: Data cards (Session 6)

Cut out. Groups sort from **eats most data** to **eats least**.

- Downloading a film
- Watching videos for 10 minutes
- Video call for 10 minutes
- Phone or app update
- Listening to music online for 10 minutes
- Sending 5 photos on WhatsApp
- Opening a news website with pictures
- Sending a WhatsApp voice note
- Sending a WhatsApp text message
- Checking mobile money balance

*General order (it depends on quality settings and apps): film / long video → video call → updates → music → photos → news site → voice note → text / balance.*

---

## Part F: Padlock game cards (Session 7)

Sort into **OK to type my password** / **NOT OK**.

1. `https://www.mybank.example/login`
2. `http://www.mybank.example/login`
3. `https://www.mybank.example.free-bonus.example/login`
4. `https://www.rnybank.example/login` (r + n looks like m)
5. `https://mybank-secure-update.example`
6. `https://www.mybank.example/help`
7. SMS: "Your account is closed, click https://bit.example/x"
8. `https://www.wikipedia.org`

*Answers: 1 OK. 2 NOT OK (no https). 3 NOT OK (real name is `free-bonus.example`). 4 NOT OK (look-alike name). 5 NOT OK (not the real name). 6 OK to read; log in only if you went there yourself. 7 NOT OK (surprise link). 8 OK, but only type a password if you made an account there.*

---

## Part G: Final check: deliver a web page (Session 7)

Five signs, big letters:

| Sign | The learner holds | The learner says |
|---|---|---|
| **PHONE** `192.168.1.10` | Blank envelopes, a pen | "I don't know the number. I ask DNS." Then: "I send a sealed envelope to 203.0.113.5, door 443." |
| **WI-FI ROUTER** `192.168.1.1` | Nothing | "Not our street. I pass it to the ISP." |
| **ISP ROUTER** | Nothing | "203.0.113.x goes that way. One more hop." |
| **DNS** | The phonebook sheet (Part C) | "`tumaini-coop.example` is `203.0.113.5`." |
| **SERVER** `203.0.113.5 : 443` | A paper home page: *Welcome to Tumaini Co-op* | "Door 443, secure web. Here is the page, sealed." |

**Envelope the phone writes:**
```
TO: 203.0.113.5    PORT: 443
FROM: 192.168.1.10
PIECE: 1 of 1      (sealed = HTTPS)
"Please send your home page"
```
