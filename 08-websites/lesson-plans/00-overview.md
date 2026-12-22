# 08 Websites: Course Overview (Trainer)

**Teach after:** 07 Internet. Learners must know what an IP address, DNS, a port, a client and a server are. **Teach before:** 09 Docker (Docker will run the website and the Flask app built here).

**Big idea for learners:** *A website is a set of files that a server sends to your browser. HTML builds the walls and rooms, CSS paints and decorates, and JavaScript is the electricity that makes things happen when you click. A good page also talks to you: it changes when you rest the mouse on it, press it or reach it with the keyboard, and its cursor makes honest promises. Some sites are just files (static). Others have a back office behind them with a program, a database and a storage bucket (dynamic).*

## 1. Outcomes

These are the codes from the plan ([LEARNING-PLAN.md](../../LEARNING-PLAN.md), section "8 · How Websites Work"). Tick them per learner on the tick sheet (part 8).

| Code | Learners can... | Taught in session | Checked in session |
|---|---|---|---|
| WB1 | Describe the steps from typing an address to seeing a page (DNS → request → response → drawing) | 1 | 1 (role-play), 9 (final explanation) |
| WB2 | Read a URL: `https://`, domain, path, `?query` | 1 (and the padlock in 9) | 1 (URL cut-and-sort) |
| WB3 | Build a page with HTML (headings, paragraphs, image, list, link, table) and open it offline | 2, 3 | 3, 9 |
| WB4 | Style it with CSS, and make it work on a phone screen | 4 (and light, readable pages in 9) | 4, 9 |
| WB5 | Add JavaScript that responds to a click (a price calculator) | 5 (and the tick box in 6) | 5, 9 |
| WB6 | Use developer tools (F12 / Inspect) to look inside any page | 1, 2, 4, 5, 7 | 5 (Console bug hunt) |
| WB7 | Explain static vs dynamic, front end vs back end, GET vs POST, and status codes 200/404/500 | 7, 8 | 7, 8 |
| WB8 | Run a tiny Python web server, and explain domains and hosting | 7, 8, 9 | 7, 9 |
| WB9 | Explain and style the interface states: hover, focus, active, visited, disabled, checked (`:hover`, `:focus-visible`, `:active`, `:visited`, `:disabled`, `:checked`) | 6 | 6 (mouse and keyboard test), 9 |
| WB10 | Explain why the cursor changes (each shape is a promise), set it with `cursor:`, never fake it, and keep focus outlines for keyboard users | 6 (and the accessibility check in 9) | 6, 9 |
| WB11 | Write links: absolute, relative, `#section`, `tel:`, `mailto:`, and `target="_blank" rel="noopener"` | 3 (absolute, relative), 6 (all kinds) | 6 |

**In everyday words**, by the end of this topic each learner can:

1. Explain, step by step, what happens when they type a web address: DNS finds the IP, the browser connects, sends a request, gets a response, and draws the page.
2. Point to the parts of a web address: `https://`, the domain, the path and the `?query`.
3. Write a web page in a text editor and open it in a browser **with no internet**, with headings, paragraphs, an image, a list, links and a price table.
4. Add a CSS file to change colours, fonts and spacing, and make the page fit a phone screen.
5. Add a JavaScript button that works out a price (kg × price per kg).
6. Write links to another site, to their own pages, to a part of the same page, to a phone number and to an email address.
7. Make every button, box and link show what is happening (hover, focus, pressed, visited, disabled, ticked), use honest cursors, and use the whole page with the keyboard only.
8. Open the browser developer tools (F12) and use **Inspect**, **Console** and **Network**.
9. Explain static vs dynamic websites, and front end vs back end (server code + database + storage bucket).
10. Serve a folder with Python's built-in web server and open it from a phone on the same Wi-Fi.
11. Run a tiny Flask back end with an order form that saves orders into an SQLite database, and explain GET vs POST and the status codes 200, 404 and 500.
12. Explain domains and hosting, and give 3 ways to make a page fast on slow connections and easy for everyone to use.

## 2. Sessions

| # | Session | Main idea | Outcomes | Videos | Computer needed? |
|---|---|---|---|---|---|
| 1 | [What Happens When You Type a Web Address](session-01-what-happens-when-you-type-an-address.md) | DNS → connect → request → response → draw; parts of a URL | WB1, WB2, WB6 | 8.1, 8.2 | Helpful (role-play works without) |
| 2 | [HTML: Your First Page](session-02-html-first-page.md) | Tags, headings, paragraphs; open a page offline; Inspect | WB3, WB6 | 8.3, 8.6 | Yes |
| 3 | [Lists, Images, Links and Tables](session-03-lists-images-links-tables.md) | Build the co-op page: picture, list, absolute and relative links, price table | WB3, WB11 | 8.3, 8.9 | Yes |
| 4 | [CSS: Paint and Decoration](session-04-css-paint-and-decoration.md) | Colours, fonts, spacing; fit the page to a phone | WB4, WB6 | 8.4 | Yes |
| 5 | [JavaScript: The Price Calculator](session-05-javascript-price-calculator.md) | A button that does something; the Console | WB5, WB6 | 8.5, 8.6 | Yes |
| 6 | [States, Cursors and Links: the Basics of Good Design](session-06-states-cursors-and-links.md) | Jump, phone, email and new-tab links; hover, focus, active, visited, disabled, checked; cursor promises; the mouse and keyboard test | WB9, WB10, WB11 | 8.9, 8.10, 8.11 | Yes (paper fallback works) |
| 7 | [Static and Dynamic Websites](session-07-static-and-dynamic-sites.md) | Front end vs back end; serve the site; status codes | WB7, WB8, WB6 | 8.7 | Yes |
| 8 | [A Tiny Back End with Flask: Forms](session-08-flask-back-end-forms.md) | Order form, GET vs POST, saving to SQLite | WB7, WB8 | 8.7 | Yes |
| 9 | [Going Online: Fast and for Everyone](session-09-going-online-fast-and-for-everyone.md) | Domains, hosting, accessibility (with the keyboard test), slow connections; show-and-tell | WB8, WB4, WB10, final check | 8.8 | Helpful |

**9 sessions**, each **60 to 90 minutes** (about 12 hours, as in [CURRICULUM.md](../../CURRICULUM.md)). If a group is slow, split a session into two: session 6 has a ready-made split. It is better to repeat than to rush.

Suggested pace: 2 to 3 sessions per week, so 3 to 5 weeks.

All learners build **one project** that grows each session: the web page of the fictional **Tumaini Farmers Co-op**. Groups may change it to their own farm, shop or group once the code works.

> The plan's section for this topic says "Sessions: 8". It was written before the three new outcomes WB9 to WB11 were added. Those outcomes need their own session (6), so the topic now has 9, which matches the programme table in CURRICULUM.md.

## 3. Prerequisites

- 01 Computer Basics: saving a file into a folder and finding it again; showing file extensions (see "Before the first lesson" in part 4); the mouse cursor shapes (session 6 builds on them).
- 02 Programming: Python basics (`print`, variables, `if`, running a `.py` file) and the terminal (PR11). JavaScript in session 5 will feel familiar.
- 04 Databases: what a table, a row and SQLite are (DB4). Session 8 saves rows into SQLite.
- 05 Storage Buckets: what a bucket and an object are, and that the database keeps the object's key (SB6). Session 7 uses this to explain where photos live.
- 07 Internet: IP address, DNS, ports, client and server (IN3 to IN6). Revise with [Internet Words and Pictures](../../07-internet/handouts/internet-words-and-pictures.md).

## 4. Materials and equipment

Free and offline tools first.

| Item | How many | Notes |
|---|---|---|
| Laptops | 1 per 3-4 learners | Any laptop that runs a modern browser is fine |
| Web browser | On every laptop | Firefox, Chromium, Chrome or Edge. All have developer tools (F12). Works with no internet for local files |
| Text editor | On every laptop | Any plain text editor works: **gedit / Text Editor** (Linux), **Notepad** (Windows), **TextEdit** in plain-text mode (Mac). A free code editor such as **VS Code** helps (it colours the code and closes tags); download it once and copy the installer by USB. Do **not** use a word processor (LibreOffice Writer or Word): it adds hidden formatting |
| Python 3 | On every laptop | From topic 02. Thonny's Python works too. Needed for sessions 7 and 8 |
| Flask | On every laptop for session 8 | Install before class while there is internet, or copy by USB (see session 8) |
| A mouse | 1 per laptop if possible | Hover and pressed states are easier to see with a mouse than a touchpad (session 6) |
| Android phones | Learners' own | To open the page from a phone on the same Wi-Fi, and to try a `tel:` link (sessions 4, 6, 7, 8, 9) |
| Wi-Fi router or phone hotspot | 1 | Only for phone testing. It does **not** need internet; a local network is enough |
| One photo per group | 1 | A small photo of maize or any crop, called `maize.jpg`. Take it on a phone and copy by cable, Bluetooth or USB. The trainer brings a spare on a USB stick |
| USB stick | 1-2 | Installers, photos, `cursors.html`, and the finished example files from the handouts |
| Printed handouts | 1 set per learner | See below |
| Flip chart, markers | 1 | For the "house" drawing, the shop door, and the request/response diagram |
| Paper, cards, envelopes, tape, a torch | Plenty | Role-plays and paper fallbacks |
| Projector | Optional | Helps a lot, but groups can crowd around one laptop |

**Before the first lesson (trainer):**
- Copy the [Farm Site Build Card](../handouts/farm-site-build-card.md) files and [Flask Co-op App Build Card](../handouts/flask-coop-app-build-card.md) files onto your own laptop and test them. You need working copies to rescue stuck groups.
- On every laptop, make sure **file name extensions are shown** (Windows File Explorer: View → Show → File name extensions). Otherwise learners save `index.html.txt` by mistake.

## 5. Handouts for learners

| Handout | Use in sessions |
|---|---|
| [Web Page Cheat Sheet](../handouts/web-page-cheat-sheet.md) | All sessions (keep it) |
| [Farm Site Build Card](../handouts/farm-site-build-card.md) | 2, 3, 4, 5, 6 and homework |
| [Flask Co-op App Build Card](../handouts/flask-coop-app-build-card.md) | 8 |
| [Internet Words and Pictures](../../07-internet/handouts/internet-words-and-pictures.md) (from topic 07) | 1, 7 |

Video scripts for the 11 topic videos (8.1 to 8.11): [videos/video-scripts.md](../videos/video-scripts.md).

## 6. How to assess (practical, no written exams)

**The plan's check ("How we check"):** each learner builds a one-page site for a co-op or stall (with a table, an image and a working calculator button) and explains to the class what happens when someone opens it.

We run it as the **final project in session 9**: each group shows its own page (their farm, shop, church group, savings group) to the class from a phone. It must have: a heading, a picture with alt text, a list, a table, a CSS style file, one working button, jump links and a phone or email link, and clear hover and focus states. **Each learner** (not only the group) then explains the 5 steps of a web visit using their own page, and answers one question about it from the trainer (for example "Which part is the front end?" or "Show me the focus ring").

Watch each learner do the tasks below during the sessions. Tick when they can do it with no help (or only by looking at the cheat sheet). Each person in a group must do it, not only the fastest typist.

| # | Practical task | Pass when the learner... | Codes |
|---|---|---|---|
| 1 | Explain a web visit | Walks through the 5 steps (DNS, connect, request, response, draw) in their own words or language, using the role-play cards | WB1 |
| 2 | Read a URL | Points to the scheme, domain, path and query in `https://shop.example.com/maize?size=10kg` | WB2 |
| 3 | Make a page from nothing | Creates a new `.html` file with a heading, paragraph and list, and opens it offline in the browser | WB3 |
| 4 | Add a picture and a table | Adds an image with `alt` text and a 3-row price table that shows correctly | WB3 |
| 5 | Change the look | Changes the heading colour and the page background in `style.css`, and the page fits a phone-size screen (Ctrl+Shift+M) | WB4 |
| 6 | Make a button work | Changes a price in the calculator and shows that the button gives the new correct total | WB5 |
| 7 | Use the tools | Opens F12, uses Inspect to find the `<h1>`, and finds an error in the Console | WB6 |
| 8 | Write links | Adds a jump link to a new `id`, and says which of `https://www.fao.org`, `eggs.html`, `#prices`, `tel:...`, `mailto:...` is absolute, relative, same page, phone and email | WB11 |
| 9 | Show every state | On their page, shows hover, active, visited, disabled and checked with the mouse, and names the CSS for each | WB9 |
| 10 | Keyboard only | With no mouse, reaches the calculator, ticks the box, presses Calculate and says where the focus ring is at every step | WB9, WB10 |
| 11 | Honest cursors | Points to 3 cursor shapes on their page, says each promise, and explains why a hand on plain text is wrong | WB10 |
| 12 | Serve a site | Starts `python -m http.server 8000` in the site folder, opens `http://localhost:8000`, and reads a 200 and a 404 in the terminal | WB7, WB8 |
| 13 | Back end | Runs the Flask app, sends an order with the form, and shows it on `/orders` | WB8 |
| 14 | Explain | Says which parts are front end and which are back end in a market-shop drawing, and why a form uses POST | WB7 |
| 15 | Domains and hosting | Explains the difference between a domain (signboard name) and hosting (the plot) | WB8 |

## 7. Common difficulties

| Difficulty | What to do |
|---|---|
| File saved as `index.html.txt` | Show file extensions. In Notepad, choose **Save as type: All files** and type `index.html` |
| Page does not change after editing | They forgot to **save** (Ctrl+S) or to **refresh** the browser (F5). Teach the rhythm: *Save, switch, refresh* |
| Picture does not show | Wrong file name or folder. `Maize.JPG` is not `maize.jpg` on many servers. Keep names small letters, no spaces |
| Tag not closed, everything goes bold or big | Find the opening tag and its partner. "Every room needs a door to close." A code editor such as VS Code shows the partner tag |
| CSS does nothing | Check the `<link>` line, the file name, and the `{ }` and `;`. Missing `;` breaks the next line |
| JavaScript button does nothing | Open F12 → Console. Read the red error. Usually a spelling mismatch between the `id` in HTML and in `getElementById` |
| Jump link does not jump | The `id` and the `#` name must match exactly: `href="#prices"` and `id="prices"`, no spaces, same small letters |
| A state does not show | Check the colon (`button:hover`), the order of rules (`:disabled` last; links in LoVe HAte order: link, visited, hover, active), and test focus with **Tab**, not a mouse click |
| Grey button turns green under the mouse | The `button:disabled` rule is above `button:hover`. Move it to the end of `style.css` |
| Visited link stays blue | Private windows forget visits, and some browsers only count links clicked from the same site. Click the link from the page itself |
| Learners think the focus ring is ugly and want to remove it | Do the "hidden focus ring" bad example in session 6. Offer to change its colour instead, never remove it |
| `python` not found on Windows | Use `py` instead of `python` |
| "Address already in use" | Another server is still running. Close the other terminal, press Ctrl+C, or use another port number (8001, 5001) |
| Port 5000 busy on a Mac | macOS uses port 5000 for AirPlay. Use port 5001 (see session 8) |
| Phone cannot open the laptop's page | Phone and laptop must be on the **same** Wi-Fi. Use the laptop's IP, not `localhost`. Allow Python through the firewall when asked (private network only) |
| Low reading level | Learners in a group read aloud; code is copied from big printed cards; the Navigator points, the Driver types |
| Fear of breaking things | Say often: "You cannot break the computer with HTML. If it goes wrong, undo with Ctrl+Z." |

## 8. Tick sheet (one per group; one row per learner)

Write the learners' names down the side. Tick (✓) when a learner **shows** the outcome on their own; write the date.

| Learner | WB1 | WB2 | WB3 | WB4 | WB5 | WB6 | WB7 | WB8 | WB9 | WB10 | WB11 | Final project |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| | | | | | | | | | | | | |
| | | | | | | | | | | | | |
| | | | | | | | | | | | | |
| | | | | | | | | | | | | |

What to look for, in short:

| Code | Tick when the learner... |
|---|---|
| WB1 | Says the 5 steps in order, in their own words |
| WB2 | Splits a URL into how, domain, path and query |
| WB3 | Makes a page with heading, paragraph, list, image with alt, link and table, and opens it offline |
| WB4 | Changes colours in `style.css`, and the page fits a phone-size screen |
| WB5 | Makes the calculator button give the right total after changing a price |
| WB6 | Uses Inspect and finds a Console error |
| WB7 | Explains static vs dynamic, front vs back end, GET vs POST, and 200/404/500 |
| WB8 | Serves the site with Python and explains domain vs hosting |
| WB9 | Shows the six states on their page and names the CSS for each |
| WB10 | Says 3 cursor promises, explains why a fake hand is wrong, and passes the keyboard-only test with a visible focus ring |
| WB11 | Writes a `#section` link and sorts the link kinds (absolute, relative, same page, `tel:`, `mailto:`, new tab with `rel="noopener"`) |
