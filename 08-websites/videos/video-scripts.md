# Topic 8 · How Websites Work: Video Scripts (8.1 to 8.11)

These are the scripts for the eleven lesson videos in [LEARNING-PLAN.md](../../LEARNING-PLAN.md), "8 · How Websites Work", Videos table. The lesson plans are in [../lesson-plans/](../lesson-plans/00-overview.md); every fact, number, code line and result here is the same as in the session plans and the [Farm Site Build Card](../handouts/farm-site-build-card.md). The finished co-op page (session 6 version) was opened and tested in a browser, with the mouse and with the keyboard only.

## How to use these scripts

- **One video = one lesson script file** in Remotion: `lessons/8-01-from-address-to-page.ts` to `lessons/8-11-why-the-cursor-changes.ts`. Each scene below becomes one scene in that file.
- **Lesson shape:** Hook (10-15 s) · Show (40-90 s, in beats) · Try it (pause, 15-30 s) · Check (quiz, with a 5-second countdown) · Recap (2-3 points) · Next.
- **Three parts per scene:**
  - **ON-SCREEN TEXT:** very few words, large. Goes into `i18n/<lang>.json`, so it can be translated. Code shown on screen stays in English (it is code).
  - **NARRATION:** read first by a text-to-speech voice, then recorded by people in each language. It is written the way it should be **spoken**: numbers in words, symbols spoken. About 130 words a minute.
  - **VISUAL:** what moves on screen, with the Remotion component name from the plan's Components table. Components marked **new** are not in the table yet; a one-line description says what they do.
- **Course look:** text is always brown, numbers always blue; keys look like keycaps (`Keycap`); right is a green tick, wrong is a red cross. Code is shown in a large monospace font on a light panel. Error lines are red. The co-op page always uses the build card's colours: green header `#2e7d32`, cream background `#fdf8ec`, yellow `#f9a825`, dark blue focus ring `#0d47a1`.
- **Narration timings are estimates** at 130 words a minute. `calculateMetadata` stretches each scene to the real voice file. Hold text on screen long enough to read twice.
- **Countdowns:** the `PauseAndTry` ring and the `Quiz` 5-second countdown run **after** the narration of that scene ends; they are not counted in the narration time.
- **Addresses:** only the practice names from the lesson plans: `co-op.example`, `shop.example.com`, `tumainicoop.example`, `orders@tumaini.example`, IP `203.0.113.10`, and the example phone number. The only real site shown is `https://www.fao.org`. Prices are **examples only**; videos that show money say so once.

### Saying code out loud (for the voice and the translators)

| Written | Say |
|---|---|
| `<h1>` | "the H one tag" (on first use: "less-than, H one, greater-than") |
| `</h1>` | "close H one" ("less-than, slash, H one, greater-than") |
| `https://` | "H T T P S" (do not read the colon and slashes) |
| `.com`, `.example` | "dot com", "dot example" |
| `/maize/prices` | "slash maize slash prices" |
| `?size=10kg` | "question mark, size equals ten kay gee" |
| `#prices` | "hash prices" |
| `:hover` | "colon hover" |
| `{ }` | "curly brackets" |
| `;` | "semicolon" |
| `#2e7d32` (a colour) | do not read it; say "a dark green" |
| `tel:` / `mailto:` | "tel colon" / "mail to colon" |
| `target="_blank"` | "target blank" |
| `rel="noopener"` | "rel no opener" |
| `localhost:8000` | "localhost, port eight thousand" |
| `200`, `404`, `500` | "two hundred", "four oh four", "five hundred" |
| F12, Ctrl+U | "F twelve", "control U" |

### The eleven videos

| # | Title | Session | Outcomes | Narration |
|---|---|---|---|---|
| 8.1 | From address to page | 1 | WB1 | about 2.7 min |
| 8.2 | Reading a URL | 1 | WB2 | about 2.7 min |
| 8.3 | HTML: the walls | 2, 3 | WB3 | about 3.4 min |
| 8.4 | CSS: the paint | 4 | WB4 | about 3.0 min |
| 8.5 | JavaScript: the electricity | 5 | WB5 | about 2.4 min |
| 8.6 | Look inside any page | 2, 4, 5 | WB6 | about 2.4 min |
| 8.7 | Front end and back end | 7, 8 | WB7, WB8 | about 3.1 min |
| 8.8 | Putting it online | 7, 9 | WB8 | about 3.0 min |
| 8.9 | Links | 3, 6 | WB11 | about 3.3 min |
| 8.10 | Hover, focus, active, disabled | 6 | WB9, WB10 | about 3.3 min |
| 8.11 | Why the cursor changes | 6 | WB10 | about 3.2 min |

---

## 8.1 From address to page

**Goal:** Learners can say the five steps from typing a web address to seeing the page: DNS, connect, request, response, draw.
**Outcomes:** WB1 · **Session:** 1, What Happens When You Type a Web Address · **Script file:** `lessons/8-01-from-address-to-page.ts`

### Scene 1 · Hook (about 13 s)

- **ON-SCREEN TEXT:** "Not magic. Five steps."
- **NARRATION:** "You type a web address, press Enter, and a page appears. It feels like magic. It is not magic. It is five small steps, and you already know most of them from the market."
- **VISUAL:** `MockDesktop` with a browser; an address is typed, Enter key (`Keycap`) pressed, the page pops in. The word "magic?" appears and is crossed out.

### Scene 2 · Show (about 90 s)

**Beat 1: a page is just files**
- **ON-SCREEN TEXT:** "A page = files"
- **NARRATION:** "First, a web page is not a TV channel. It is a set of files, like papers in an envelope. One file has the words. One has the colours. Some are pictures. A server keeps the files. Your browser asks for them and puts them together."
- **VISUAL:** `RequestFlow`: three paper icons labelled index dot html, style dot css, maize dot jpg sit on a server counter. They fly into an envelope.

**Beat 2: step one, DNS**
- **ON-SCREEN TEXT:** "1 · DNS: name → number"
- **NARRATION:** "Step one: DNS. You want the Tumaini co-op, but you only know its name. The browser asks DNS, the phonebook: what is the number for co-op dot example? DNS answers with the IP address: two oh three, dot nought, dot one one three, dot ten."
- **VISUAL:** `RequestFlow` + `IpAddress`: the browser walks to a phonebook; the line "co-op.example → 203.0.113.10" lights up, the number in blue.

**Beat 3: step two, connect**
- **ON-SCREEN TEXT:** "2 · Connect: door 443"
- **NARRATION:** "Step two: connect. The browser goes to that address, to door four four three for H T T P S, or door eighty for plain H T T P. Remember, ports are the doors of a building."
- **VISUAL:** `PacketJourney`: a small envelope hops through two routers to a building with numbered doors; door 443 opens.

**Beat 4: step three, request**
- **ON-SCREEN TEXT:** "3 · Request: GET /prices"
- **NARRATION:** "Step three: the request. At the counter, the browser says: GET slash prices. GET means please give me."
- **VISUAL:** `RequestFlow`: a speech bubble "GET /prices" goes from the browser to the server.

**Beat 5: step four, response**
- **ON-SCREEN TEXT:** "4 · Response: 200 OK"
- **NARRATION:** "Step four: the response. The server hands back the file with a number. Two hundred means OK, here it is. Four oh four means not found. Five hundred means a problem in the back office."
- **VISUAL:** An envelope returns stamped "200 OK" in green. Two smaller stamps fade in beside it: "404 Not found", "500 Server error".

**Beat 6: step five, draw**
- **ON-SCREEN TEXT:** "5 · Draw"
- **NARRATION:** "Step five: draw. The browser reads the file and draws the page. The file says, I also need the colours and the picture. So the browser asks again for each one, and the page fills in."
- **VISUAL:** The co-op page paints in: plain text first, then colours, then the maize photo. Each extra file shows a small "GET" arrow.

### Scene 3 · Try it (about 20 s)

- **ON-SCREEN TEXT:** "Pause. Say the 5 steps."
- **NARRATION:** "Your turn. Pause the video. Say the five steps out loud, in order, in your own language. Use your fingers to count. Then press play and check."
- **VISUAL:** `PauseAndTry`: countdown ring, pause icon, a hand with five fingers. When play resumes: DNS, Connect, Request, Response, Draw appear on the five fingers.

### Scene 4 · Check (about 20 s)

- **ON-SCREEN TEXT:** "What does DNS do?"
- **NARRATION:** "Quick question. What does DNS do? A: it draws the page. B: it turns a name into an IP address. C: it stores the pictures. Five seconds."
- **Answers:** A: "Draws the page" · B: "Name → IP address" **(correct)** · C: "Stores the pictures"
- **After the countdown, NARRATION:** "B is right. DNS is the phonebook. It turns a name into a number, so the browser knows where to go."
- **VISUAL:** `Quiz`: three picture answers (a paint brush, a phonebook, a photo box). B turns green with a tick.

### Scene 5 · Recap (about 10 s)

- **ON-SCREEN TEXT:** "DNS → Connect → Request → Response → Draw"
- **NARRATION:** "Remember. A page is files. Five steps: DNS, connect, request, response, draw. Two hundred means OK."
- **VISUAL:** `Recap` with the five steps as boxes and arrows.

### Scene 6 · Next (about 5 s)

- **ON-SCREEN TEXT:** "Next: Reading a URL"
- **NARRATION:** "Next video: reading a web address, part by part."
- **VISUAL:** `Closing` with a long web address teasing in.

---

## 8.2 Reading a URL

**Goal:** Learners can point to the parts of a web address: how (`https://`), the domain, the path and the query.
**Outcomes:** WB2 · **Session:** 1 · **Script file:** `lessons/8-02-reading-a-url.ts`

### Scene 1 · Hook (about 12 s)

- **ON-SCREEN TEXT:** "An address has parts"
- **NARRATION:** "A letter needs a full address: the town, the street, the house, and the name of the person. A web address is the same. It has parts, and each part has a job."
- **VISUAL:** `AnalogyCard`: an envelope with a handwritten address; each line gets a coloured underline.

### Scene 2 · Show (about 85 s)

**Beat 1: the whole address**
- **ON-SCREEN TEXT:** "https://shop.example.com/maize/prices?size=10kg"
- **NARRATION:** "Here is a web address. People call it a U R L. It looks long, but we can split it into four parts."
- **VISUAL:** **new** `UrlSplit` (a URL in large monospace that splits into coloured, labelled blocks). The whole address appears in brown.

**Beat 2: how to talk**
- **ON-SCREEN TEXT:** "https:// = how · padlock"
- **NARRATION:** "The first part, H T T P S, says how to talk. The S means secure: the envelope is sealed, so nobody on the way can read it. You see a padlock in the address bar."
- **VISUAL:** `UrlSplit`: "https://" turns orange and drops a label "HOW". A padlock appears in a mock address bar.

**Beat 3: the name**
- **ON-SCREEN TEXT:** "shop.example.com = the name (domain)"
- **NARRATION:** "Next is the name of the shop: shop dot example dot com. This is the domain. DNS turns it into an IP address."
- **VISUAL:** The domain block turns green and drops the label "NAME". A small arrow points to "203.0.113.10" in blue.

**Beat 4: where inside**
- **ON-SCREEN TEXT:** "/maize/prices = where inside (path)"
- **NARRATION:** "Then the path: slash maize slash prices. It says which shelf, which paper inside the shop. Just a slash on its own means the front page."
- **VISUAL:** The path turns blue-grey; a shop with shelves, the "maize" shelf lights up, then the "prices" paper.

**Beat 5: extra questions**
- **ON-SCREEN TEXT:** "?size=10kg = extra questions (query)"
- **NARRATION:** "Last, the query. It starts with a question mark: size equals ten kay gee. These are extra questions, like saying: the ten kilo bag, please. More questions are joined with the and sign."
- **VISUAL:** The query block turns purple; a second example adds "&day=tuesday" with the "&" glowing.

**Beat 6: a port and an IP**
- **ON-SCREEN TEXT:** "http://192.168.1.20:8000/index.html"
- **NARRATION:** "Sometimes you see a number instead of a name, and a colon with a door number. This one has no name, so no DNS is needed. Port eight thousand is the door. You will use addresses like this soon."
- **VISUAL:** `UrlSplit` on the second address: the IP is blue, ":8000" gets a door icon.

### Scene 3 · Try it (about 25 s)

- **ON-SCREEN TEXT:** "Pause. Find the path."
- **NARRATION:** "Your turn. Pause the video. Look at this address: H T T P S, market dot example, slash vegetables slash tomatoes, question mark, day equals tuesday. Point to the domain, the path and the query. Then press play."
- **VISUAL:** `PauseAndTry` with "https://market.example/vegetables/tomatoes?day=tuesday". On play: domain `market.example`, path `/vegetables/tomatoes`, query `day=tuesday` light up in their colours.

### Scene 4 · Check (about 20 s)

- **ON-SCREEN TEXT:** "https://farm.example/eggs?colour=brown · The path?"
- **NARRATION:** "Quick question. In farm dot example, slash eggs, question mark, colour equals brown: what is the path? A: farm dot example. B: slash eggs. C: colour equals brown. Five seconds."
- **Answers:** A: "farm.example" · B: "/eggs" **(correct)** · C: "colour=brown"
- **After the countdown, NARRATION:** "B is right. Slash eggs is the path: where inside the site. Farm dot example is the name, and colour equals brown is the query."
- **VISUAL:** `Quiz` with three text answers; B turns green.

### Scene 5 · Recap (about 10 s)

- **ON-SCREEN TEXT:** "How · Name · Where inside · Extra questions"
- **NARRATION:** "Remember. H T T P S is how to talk; look for the padlock. The domain is the name. The path is where inside. The query starts with a question mark."
- **VISUAL:** `Recap`: the coloured URL blocks with their four labels.

### Scene 6 · Next (about 5 s)

- **ON-SCREEN TEXT:** "Next: HTML, the walls"
- **NARRATION:** "Next video: we start building our own page, with HTML."
- **VISUAL:** `Closing` with a house frame being built.

---

## 8.3 HTML: the walls

**Goal:** Learners see that HTML builds the walls and rooms of a page with tags, and can write a page with headings, paragraphs, a list, a picture with alt text, a link and a table, and open it with no internet.
**Outcomes:** WB3 · **Session:** 2, HTML: Your First Page and 3, Lists, Images, Links and Tables · **Script file:** `lessons/8-03-html-the-walls.ts`

### Scene 1 · Hook (about 14 s)

- **ON-SCREEN TEXT:** "Walls · Paint · Electricity"
- **NARRATION:** "When you build a house, first come the walls and rooms. Then the paint. Then the electricity. A web page is built the same way. Today: the walls. They are called H T M L."
- **VISUAL:** `AnalogyCard`: a village house drawn in three layers: walls (labelled HTML), paint (CSS), a bulb and switch (JavaScript). The walls layer glows.

### Scene 2 · Show (about 95 s)

**Beat 1: a tag is a door**
- **ON-SCREEN TEXT:** "<h1> … </h1>"
- **NARRATION:** "In H T M L we label each part with a tag. A tag sits between a less-than and a greater-than sign. Most tags come in pairs, like a door in and a door out. The H one tag opens a big heading. Close H one, with a slash, closes it."
- **VISUAL:** `CodeToPage`: on the left `<h1>Tumaini Farmers Co-op</h1>` types; the two tags glow like doors. On the right, a big heading appears.

**Beat 2: the skeleton**
- **ON-SCREEN TEXT:** "head = back office · body = shop floor"
- **NARRATION:** "Every page has the same skeleton. Doctype says: this is a modern web page. The head is the back office: things the visitor does not see, like the title on the tab. The body is the shop floor: everything the visitor sees."
- **VISUAL:** `CodeToPage`: the skeleton from session 2 types on the left; `<head>` is shaded grey, `<body>` cream. The browser tab on the right shows "Tumaini Farmers Co-op".

**Beat 3: headings and paragraphs**
- **ON-SCREEN TEXT:** "<h2> section · <p> paragraph"
- **NARRATION:** "H two is a smaller heading, for each section, like About us. P is a paragraph. Use one H one per page, like one headline in a newspaper."
- **VISUAL:** `CodeToPage`: About us and Contact sections type in; the page builds on the right.

**Beat 4: a list and a picture**
- **ON-SCREEN TEXT:** "<ul> <li> · <img alt=\"…\">"
- **NARRATION:** "U L is a list with dots, and each L I is one item: maize, beans, tomatoes, eggs. The I M G tag shows a picture. It has no closing tag. S R C says where the picture is. Alt is a few words that say what it shows. A phone that reads the page aloud reads the alt words. And if the picture does not arrive, the words show instead."
- **VISUAL:** The list types and bullets appear. The `img` line types; the maize photo appears; then the photo is "lost" (grey box) and the alt text "Green maize plants growing in a field" shows in its place.

**Beat 5: a link and a table**
- **ON-SCREEN TEXT:** "<a href> · <table> <tr> <th> <td>"
- **NARRATION:** "The A tag makes a link. H ref is where it goes. A table is rows and cells, like a price board. T R is a row. T H is a heading cell. T D is a normal cell. Maize, fifty. Beans, one hundred and twenty. These are example prices only."
- **VISUAL:** The eggs link types and turns blue and underlined. The price table builds row by row, the numbers in blue. A small tag reads "example prices".

**Beat 6: no internet needed**
- **ON-SCREEN TEXT:** "file:/// = no internet"
- **NARRATION:** "Save the file as index dot html, and double-click it. The page opens, with no internet. The address starts with file, not H T T P S. The browser reads the file straight from your laptop. Save, switch, refresh: that is the rhythm."
- **VISUAL:** `MockDesktop`: a file icon `index.html` is double-clicked; the browser opens with `file:///` in the address bar. Three `Keycap` groups: Ctrl+S, Alt+Tab, F5.

### Scene 3 · Try it (about 25 s)

- **ON-SCREEN TEXT:** "Pause. Fix the bug."
- **NARRATION:** "Your turn. Pause the video. This heading has no closing tag, so everything after it looks huge. Write the missing closing tag on paper or in your editor. Then press play."
- **VISUAL:** `PauseAndTry`: `<h1>Egg prices` and two paragraphs that render huge on the right. On play: `</h1>` types in green and the page shrinks back to normal.

### Scene 4 · Check (about 20 s)

- **ON-SCREEN TEXT:** "Why do we write alt text?"
- **NARRATION:** "Quick question. Why do we write alt text on a picture? A: to make the picture bigger. B: so people who cannot see it still know what it shows. Five seconds."
- **Answers:** A: "Bigger picture" · B: "People who cannot see it still know what it shows" **(correct)**
- **After the countdown, NARRATION:** "B is right. A screen reader reads the alt words aloud, and they show when the picture does not load on a slow network."
- **VISUAL:** `Quiz`: A shows a zoom icon, B shows a phone with a speaker. B turns green.

### Scene 5 · Recap (about 10 s)

- **ON-SCREEN TEXT:** "Tags = doors · One h1 · Always alt"
- **NARRATION:** "Remember. H T M L is the walls and rooms. Tags open and close like doors. One H one per page, and alt text on every picture."
- **VISUAL:** `Recap` card with three icons: a door, a headline, a picture with a speech bubble.

### Scene 6 · Next (about 5 s)

- **ON-SCREEN TEXT:** "Next: CSS, the paint"
- **NARRATION:** "Next video: we paint the house, with C S S."
- **VISUAL:** `Closing` with a paint roller.

---

## 8.4 CSS: the paint

**Goal:** Learners see that CSS paints and arranges the page, can read a rule (who, what, how), and know three things that make a page fit a phone.
**Outcomes:** WB4 · **Session:** 4, CSS: Paint and Decoration · **Script file:** `lessons/8-04-css-the-paint.ts`

### Scene 1 · Hook (about 12 s)

- **ON-SCREEN TEXT:** "Same walls, new paint"
- **NARRATION:** "Two houses in the village are built exactly the same. One is painted green with a yellow door. The other is plain grey. Same walls, different paint. On the web, the paint is called C S S."
- **VISUAL:** `AnalogyCard`: two identical houses; one is painted green and yellow as we watch.

### Scene 2 · Show (about 95 s)

**Beat 1: its own file**
- **ON-SCREEN TEXT:** "style.css + <link>"
- **NARRATION:** "We keep the paint in its own file, style dot css, like paint tins in the store, not mixed with the bricks. One line in the head of the page links it. Then one paint file can decorate every page of the site."
- **VISUAL:** `CodeToPage`: two file tabs, `index.html` and `style.css`. The `<link rel="stylesheet" href="style.css">` line types; a wire connects the two files.

**Beat 2: who, what, how**
- **ON-SCREEN TEXT:** "h2 { color: green; }"
- **NARRATION:** "Every rule says three things. Who to paint: H two, all the section headings. What to change: color. How: green. The curly brackets hold the instructions like a basket. Each instruction ends with a semicolon, like a full stop. And C S S spells color the American way, without a U."
- **VISUAL:** The rule types; labels "WHO", "WHAT", "HOW" drop onto the three parts. On the page, the H two headings turn green. A wrong version `colour` flashes with a red cross.

**Beat 3: the co-op colours**
- **ON-SCREEN TEXT:** "header · main · footer"
- **NARRATION:** "Now the whole house. The header gets a dark green background and white letters. The main part stays in the middle of wide screens. The table gets lines and a yellow top row. The footer is dark grey. Watch the page change, one rule at a time."
- **VISUAL:** `CodeToPage`: the build card's rules type one by one; after each, the right side updates: cream background, green header, centred main, table lines, yellow `th`, dark footer.

**Beat 4: padding and margin**
- **ON-SCREEN TEXT:** "padding = inside · margin = outside"
- **NARRATION:** "Two words to know. Padding is space inside the box, between the wall and the furniture. Margin is space outside the box, between this house and the next."
- **VISUAL:** A box with a green inner band (padding) and an orange outer band (margin), labelled.

**Beat 5: a class**
- **ON-SCREEN TEXT:** ".note { … }"
- **NARRATION:** "To paint only one paragraph, give it a name tag: class equals note. In C S S, a class starts with a dot. Like painting only the doors with a red ribbon."
- **VISUAL:** `<p class="note">` highlights; the paragraph "Example prices only" turns grey and italic.

**Beat 6: fit a phone**
- **ON-SCREEN TEXT:** "viewport · max-width: 100% · table box"
- **NARRATION:** "Most people will open your page on a phone. Three things help. The viewport line tells the phone: use your real width. Max width one hundred percent stops pictures from being wider than the screen. And a box around the table lets it slide sideways on its own."
- **VISUAL:** The page shown in a phone frame (`PhoneApp`): first too wide and tiny, then each fix snaps it into place; the table slides sideways inside its box.

### Scene 3 · Try it (about 25 s)

- **ON-SCREEN TEXT:** "Pause. Find who, what, how."
- **NARRATION:** "Your turn. Pause the video. Look at this rule: footer, curly bracket, background color, dark grey. Say which part is who, which is what, and which is how. Then press play."
- **VISUAL:** `PauseAndTry` with `footer { background-color: #333333; }`. On play: WHO on `footer`, WHAT on `background-color`, HOW on `#333333`.

### Scene 4 · Check (about 20 s)

- **ON-SCREEN TEXT:** "h1 { colour: red } · What is wrong?"
- **NARRATION:** "Quick question. This rule does nothing. What is wrong? A: H one cannot be red. B: C S S spells it color, without a U. Five seconds."
- **Answers:** A: "h1 cannot be red" · B: "It must be color" **(correct)**
- **After the countdown, NARRATION:** "B is right. C S S only knows color, without a U. And add a semicolon after red, as a good habit."
- **VISUAL:** `Quiz`; B turns green, the rule fixes itself and the heading turns red.

### Scene 5 · Recap (about 10 s)

- **ON-SCREEN TEXT:** "Who { what: how; } · Fit the phone"
- **NARRATION:** "Remember. C S S is the paint. Every rule says who, what and how. And check your page at phone size."
- **VISUAL:** `Recap` with a paint roller, the rule shape, and a phone.

### Scene 6 · Next (about 5 s)

- **ON-SCREEN TEXT:** "Next: JavaScript, the electricity"
- **NARRATION:** "Next video: we bring in the electricity, with JavaScript."
- **VISUAL:** `Closing` with a light switch.

---

## 8.5 JavaScript: the electricity

**Goal:** Learners see that JavaScript waits for a click and then runs steps, and can follow the price calculator from the click to the answer.
**Outcomes:** WB5 · **Session:** 5, JavaScript: The Price Calculator · **Script file:** `lessons/8-05-javascript-the-electricity.ts`

### Scene 1 · Hook (about 12 s)

- **ON-SCREEN TEXT:** "Press the switch → light"
- **NARRATION:** "You press a switch and the bulb lights. Nothing happens until someone presses. Then the wire carries the message. JavaScript is the electricity of a web page."
- **VISUAL:** `AnalogyCard`: a finger presses a wall switch; a bulb lights.

### Scene 2 · Show (about 95 s)

**Beat 1: the calculator**
- **ON-SCREEN TEXT:** "Product · kg · Calculate"
- **NARRATION:** "Here is the co-op's price calculator. Choose a product. Type how many kilos. Press calculate. Let's see what happens inside."
- **VISUAL:** `CodeToPage`, right side only: the calculator with the drop-down, the kg box and the green Calculate button.

**Beat 2: an id is a house number**
- **ON-SCREEN TEXT:** "id=\"answer\" ↔ getElementById(\"answer\")"
- **NARRATION:** "To change something, JavaScript must find it first. We give it an id, a unique name, like a house number. In JavaScript, get element by id, answer, means: find the thing called answer. The two names must match exactly."
- **VISUAL:** A line connects `<p id="answer">` in the HTML panel to `getElementById("answer")` in the JavaScript panel. Both names glow.

**Beat 3: listen for the click**
- **ON-SCREEN TEXT:** "addEventListener(\"click\", …)"
- **NARRATION:** "Add event listener, click, means: wait. When this button is clicked, do these steps. Like telling the shop boy: when a customer rings the bell, bring the price list."
- **VISUAL:** The Calculate button with a small ear icon. A bell rings when the cursor clicks it.

**Beat 4: read, multiply, show**
- **ON-SCREEN TEXT:** "price × kg = total"
- **NARRATION:** "Now the steps. Read the price of the product: beans, one hundred and twenty. Read the kilos: three. Number turns the typed text into a number, like float in Python. Multiply: one hundred and twenty times three is three hundred and sixty. Show it: Total, three hundred and sixty. These are example prices only."
- **VISUAL:** The `script.js` lines light up one by one as numbers (blue) travel from the boxes into a `VariableJar` style tin, then into the answer line: "Total: 360".

**Beat 5: the script goes at the bottom**
- **ON-SCREEN TEXT:** "<script src=\"script.js\"> before </body>"
- **NARRATION:** "The script line goes at the bottom of the page, so the walls are built before the electrician comes."
- **VISUAL:** The page builds top to bottom; the electrician icon arrives last.

**Beat 6: it runs on your phone**
- **ON-SCREEN TEXT:** "Runs in the browser"
- **NARRATION:** "This calculator runs in the browser, on the visitor's own phone or laptop. The server does not do the sum."
- **VISUAL:** The calculator inside a phone frame; the sum happens on the phone, the server far away stays dark.

### Scene 3 · Try it (about 25 s)

- **ON-SCREEN TEXT:** "Pause. Maize 50 × 10 kg = ?"
- **NARRATION:** "Your turn. Pause the video. Maize is fifty per kilo in our example. What does the calculator show for ten kilos? Work it out, then press play."
- **VISUAL:** `PauseAndTry`; on play the calculator shows "Total: 500".

### Scene 4 · Check (about 20 s)

- **ON-SCREEN TEXT:** "Button does nothing. Look where?"
- **NARRATION:** "Quick question. You press calculate and nothing happens. Where do you look first? A: the Console, after pressing F twelve. B: buy a new laptop. Five seconds."
- **Answers:** A: "F12 → Console" **(correct)** · B: "A new laptop"
- **After the countdown, NARRATION:** "A is right. The Console shows the red error and the line number. Most often, an id is spelled differently in the two files."
- **VISUAL:** `Quiz`; A turns green; a red error line appears with "script.js:5".

### Scene 5 · Recap (about 10 s)

- **ON-SCREEN TEXT:** "id · click · Number()"
- **NARRATION:** "Remember. JavaScript waits for the click. It finds things by their id. Use Number before you do sums."
- **VISUAL:** `Recap` with a house number, a bell, and a number tin.

### Scene 6 · Next (about 5 s)

- **ON-SCREEN TEXT:** "Next: Look inside any page"
- **NARRATION:** "Next video: how to look inside any page, with the developer tools."
- **VISUAL:** `Closing` with a magnifying glass.

---

## 8.6 Look inside any page

**Goal:** Learners can open the developer tools (F12) and use Inspect, Styles, the Console and the phone-size view, and know that changes there are not saved.
**Outcomes:** WB6 · **Sessions:** 2, 4 and 5 · **Script file:** `lessons/8-06-look-inside-any-page.ts`

### Scene 1 · Hook (about 12 s)

- **ON-SCREEN TEXT:** "The back of the radio"
- **NARRATION:** "Open the back of a radio and you see the wires. Every web page has a back too, and every browser lets you open it. You do not need to understand every wire. Today we look at four."
- **VISUAL:** `AnalogyCard`: a radio's back cover lifts off to show wires.

### Scene 2 · Show (about 85 s)

**Beat 1: a page is text**
- **ON-SCREEN TEXT:** "Ctrl+U = page source"
- **NARRATION:** "Press control U. A new tab shows plain text: words with tags. That is the HTML the server sent. Your browser turned it into the page."
- **VISUAL:** `ScreenRecording` of the co-op page; `Keycap` Ctrl+U; the source tab opens with a click ripple.

**Beat 2: Inspect**
- **ON-SCREEN TEXT:** "Right-click → Inspect (F12)"
- **NARRATION:** "Right-click on a heading and choose inspect, or press F twelve. A panel opens. The heading's line is highlighted. Move the mouse over other lines, and the matching part of the page lights up."
- **VISUAL:** `ScreenRecording`: right-click on "About us" → Inspect; the panel opens; zoom on the highlighted `<h2>` line; hovering lines lights up page parts.

**Beat 3: change it live**
- **ON-SCREEN TEXT:** "Try it here. Save it in the file."
- **NARRATION:** "Double-click the words, type who we are, press Enter. The page changes. In styles, change the header colour to purple. It changes too. Now press F five. Everything goes back. You only changed the copy in the browser. To keep a change, write it in your file and save."
- **VISUAL:** `ScreenRecording`: text edit, then the Styles panel colour change; F5 `Keycap`; the page snaps back. A yellow highlight on the words "not saved".

**Beat 4: the Console**
- **ON-SCREEN TEXT:** "Console = errors + messages"
- **NARRATION:** "The console tab shows messages and errors. Red means an error, with the file and line number. Here, line five did not find the button, because its id was spelled wrong. Fix the spelling, save, refresh, and the error is gone."
- **VISUAL:** `ScreenRecording`: Console tab; a red line "Cannot read properties of null (reading 'addEventListener')" with "script.js:5" zoomed and boxed.

**Beat 5: phone size**
- **ON-SCREEN TEXT:** "Ctrl+Shift+M = phone view"
- **NARRATION:** "Press control shift M. The page shows at phone size. Check that the picture and table fit."
- **VISUAL:** `ScreenRecording`: `Keycap` Ctrl+Shift+M; the page narrows to a phone frame.

### Scene 3 · Try it (about 25 s)

- **ON-SCREEN TEXT:** "Pause. Inspect your h1."
- **NARRATION:** "Your turn. Pause the video. Open your own page. Right-click your big heading and choose inspect. Find the H one line. Change the words in the panel, then press F five and watch them come back."
- **VISUAL:** `PauseAndTry` with a small picture of the right-click menu.

### Scene 4 · Check (about 20 s)

- **ON-SCREEN TEXT:** "Changed in F12. Saved?"
- **NARRATION:** "Quick question. You changed a colour in the developer tools. Is it saved in your file? A: yes. B: no, it goes when you refresh. Five seconds."
- **Answers:** A: "Yes" · B: "No, refresh and it is gone" **(correct)**
- **After the countdown, NARRATION:** "B is right. The developer tools are for trying. Write the change in your file and save."
- **VISUAL:** `Quiz`; B turns green.

### Scene 5 · Recap (about 10 s)

- **ON-SCREEN TEXT:** "Ctrl+U · F12 · Console · Ctrl+Shift+M"
- **NARRATION:** "Remember. Control U shows the source. F twelve opens the tools. The console shows errors. Try changes there, then save them in your file."
- **VISUAL:** `Recap` with four `Keycap` groups.

### Scene 6 · Next (about 5 s)

- **ON-SCREEN TEXT:** "Next: Front end and back end"
- **NARRATION:** "Next video: the front and the back of a website."
- **VISUAL:** `Closing` with a shop counter and a back office door.

---

## 8.7 Front end and back end

**Goal:** Learners can explain static vs dynamic, front end vs back end (server code, database, storage bucket), GET vs POST, and the status codes 200, 404 and 500.
**Outcomes:** WB7, WB8 · **Sessions:** 7, Static and Dynamic Websites and 8, A Tiny Back End with Flask · **Script file:** `lessons/8-07-front-end-and-back-end.ts`

### Scene 1 · Hook (about 14 s)

- **ON-SCREEN TEXT:** "Notice board or shopkeeper?"
- **NARRATION:** "At the village centre, the notice board shows the same paper to everyone. At the co-op shop, the shopkeeper writes your order in a book and gives you your own receipt. Websites come in these two kinds."
- **VISUAL:** `AnalogyCard`: left, a notice board with one paper; right, a shopkeeper writing in an order book.

### Scene 2 · Show (about 95 s)

**Beat 1: static**
- **ON-SCREEN TEXT:** "Static = same files for everyone"
- **NARRATION:** "A static site is the notice board. The server sends the same files to every visitor. Our farm page is static. Even the calculator is static, because it runs on the visitor's phone."
- **VISUAL:** `RequestFlow`: three browsers ask; the same page copy goes to each.

**Beat 2: dynamic**
- **ON-SCREEN TEXT:** "Dynamic = made fresh, can remember"
- **NARRATION:** "A dynamic site is the shopkeeper. The server makes a page for each visitor, and it can remember things. Bus booking, mobile money, a chat group: all dynamic."
- **VISUAL:** Each browser gets a different page with its own name on it.

**Beat 3: front and back**
- **ON-SCREEN TEXT:** "Front end · Back end"
- **NARRATION:** "Every shop has a front and a back. The front end is what you see and touch: H T M L, C S S and JavaScript, in your browser. The back end is the back office. It has three parts. Server code, the shopkeeper. A database, the order book. And a storage bucket, the store room for photos."
- **VISUAL:** A shop drawing: counter at the front labelled HTML, CSS, JavaScript; behind a wall, a shopkeeper (server code), an order book (`DbTable`) and a store room (`BucketView`).

**Beat 4: an order travels**
- **ON-SCREEN TEXT:** "Form → server → row + photo"
- **NARRATION:** "Amina fills the order form: beans, five kilos, with a photo. The server code puts the photo in the bucket and writes a new row in the database, with the photo's name. Then it makes a thank-you page just for her."
- **VISUAL:** `PersistFlow`: a form on a phone; on Send, the photo flies into the bucket and returns a key "orders/amina-sack.jpg"; a new `DbTable` row appears with that key; the page updates "Thank you, Amina!".

**Beat 5: GET and POST**
- **ON-SCREEN TEXT:** "GET = postcard · POST = sealed envelope"
- **NARRATION:** "There are two ways to talk to the server. GET is a postcard: the details are written in the address, for everyone to see. Use it for reading pages. POST is a sealed envelope handed in at the counter. Use it for forms that save things. Reading, GET. Saving, POST."
- **VISUAL:** A postcard with "/order?name=Amina…" on the outside; an envelope marked POST with the form inside.

**Beat 6: the answer numbers**
- **ON-SCREEN TEXT:** "200 OK · 404 Not found · 500 Server error"
- **NARRATION:** "The server always answers with a number. Two hundred: OK. Four oh four: not found, the visitor asked for something that is not there. Five hundred: a problem in the back office, the server code broke."
- **VISUAL:** `TerminalDemo` showing three log lines ending in 200, 404 and 500, each with a market icon.

### Scene 3 · Try it (about 25 s)

- **ON-SCREEN TEXT:** "Pause. Static or dynamic?"
- **NARRATION:** "Your turn. Pause the video. Sort these: a co-op price page, a bus booking site, a recipe page, a mobile money statement. Static or dynamic? Then press play."
- **VISUAL:** `PauseAndTry` with four cards. On play: price page and recipe page go to STATIC; bus booking and mobile money go to DYNAMIC.

### Scene 4 · Check (about 20 s)

- **ON-SCREEN TEXT:** "Order + photo: where do they go?"
- **NARRATION:** "Quick question. A farmer sends an order with a photo. Where does the photo go? A: in the database row. B: in the storage bucket, with its name in the database row. Five seconds."
- **Answers:** A: "In the database row" · B: "In the bucket; its name in the row" **(correct)**
- **After the countdown, NARRATION:** "B is right. Files go in the bucket, the store room. The database keeps the photo's name, so it can find it again."
- **VISUAL:** `Quiz`; B turns green; `PersistFlow` arrow from the row to the bucket.

### Scene 5 · Recap (about 10 s)

- **ON-SCREEN TEXT:** "Front = browser · Back = code + database + bucket"
- **NARRATION:** "Remember. The front end runs in the browser. The back end is server code, a database and a bucket. Reading uses GET, saving uses POST."
- **VISUAL:** `Recap` with the shop drawing.

### Scene 6 · Next (about 5 s)

- **ON-SCREEN TEXT:** "Next: Putting it online"
- **NARRATION:** "Next video: putting your site online, for everyone."
- **VISUAL:** `Closing` with a signboard on a plot.

---

## 8.8 Putting it online

**Goal:** Learners can serve their folder from a laptop to a phone, and explain a domain (the name, rented), hosting (the plot), and why to check prices and the padlock.
**Outcomes:** WB8 · **Sessions:** 7 and 9, Going Online: Fast and for Everyone · **Script file:** `lessons/8-08-putting-it-online.ts`

### Scene 1 · Hook (about 13 s)

- **ON-SCREEN TEXT:** "A plot and a name"
- **NARRATION:** "To open a shop in town, you need two things. A plot where the shop stands, and a name on the signboard so people can find it. A website needs the same two things."
- **VISUAL:** `AnalogyCard`: an empty plot; a shop rises; a signboard "Tumaini Co-op" goes up.

### Scene 2 · Show (about 85 s)

**Beat 1: the laptop as a server**
- **ON-SCREEN TEXT:** "python -m http.server 8000"
- **NARRATION:** "First, a test. A server is just a program that waits at a door and hands out files. In the farm site folder, type python, space, minus M, space, H T T P dot server, space, eight thousand. Open localhost, port eight thousand. Localhost means this same computer."
- **VISUAL:** `TerminalDemo`: the command types, "Serving HTTP on 0.0.0.0 port 8000" appears; the browser opens `http://localhost:8000` and the farm page shows.

**Beat 2: a phone on the same Wi-Fi**
- **ON-SCREEN TEXT:** "http://192.168.1.23:8000"
- **NARRATION:** "A phone on the same Wi-Fi can open it too, with the laptop's IP address and the door number. The phone and the laptop both show the page. Stop the server with control C when you finish: a running server is an open door."
- **VISUAL:** A laptop and a phone side by side, both showing the page. `Keycap` Ctrl+C; the door closes.

**Beat 3: hosting is the plot**
- **ON-SCREEN TEXT:** "Hosting = always-on computer"
- **NARRATION:** "But a laptop sleeps and moves. A real site lives on hosting: a computer that is always on and always connected, answering visitors day and night. That is the plot."
- **VISUAL:** The laptop yawns and closes; a server building with a steady green light appears on a plot.

**Beat 4: the domain is the name**
- **ON-SCREEN TEXT:** "Domain = name, rented each year"
- **NARRATION:** "The name is a domain, like tumaini coop dot example. You rent it, usually one year at a time, from a company called a registrar. Then DNS points the name to your hosting. Prices change, so always check on the company's own website, and check the price for the second year too."
- **VISUAL:** A signboard with "tumainicoop.example"; a calendar page "1 year"; a phonebook line linking the name to the hosting plot. A note "check today's price + renewal".

**Beat 5: static is cheap, dynamic needs more**
- **ON-SCREEN TEXT:** "Static: free hosting exists · Dynamic: needs a server that runs code"
- **NARRATION:** "A static site is just files, so it is cheap to host, and some services, like GitHub Pages, host it for free. Read their rules. A dynamic site needs hosting that runs code and keeps a database."
- **VISUAL:** Two plots: a small notice board (static) and a shop with a back office (dynamic).

**Beat 6: the padlock**
- **ON-SCREEN TEXT:** "Padlock = sealed, not honest"
- **NARRATION:** "A real site should use H T T P S. The padlock means the letters are sealed on the way. It does not mean the shop is honest. Still check the name in the address bar."
- **VISUAL:** An address bar with a padlock; the name is zoomed and checked letter by letter.

### Scene 3 · Try it (about 25 s)

- **ON-SCREEN TEXT:** "Pause. Domain or hosting?"
- **NARRATION:** "Your turn. Pause the video. Which one is the signboard name, and which one is the plot? Point to each picture and say domain or hosting. Then press play."
- **VISUAL:** `PauseAndTry` with two pictures: a signboard and a plot with a server. On play: labels DOMAIN and HOSTING drop on.

### Scene 4 · Check (about 20 s)

- **ON-SCREEN TEXT:** "How much is a domain?"
- **NARRATION:** "Quick question. How do you find out how much a domain costs? A: guess. B: check the company's own website today, including the renewal price. Five seconds."
- **Answers:** A: "Guess" · B: "Check the company's site today, and the renewal" **(correct)**
- **After the countdown, NARRATION:** "B is right. Prices change, and the first year is often cheaper. Check today, and check year two."
- **VISUAL:** `Quiz`; B turns green.

### Scene 5 · Recap (about 10 s)

- **ON-SCREEN TEXT:** "Hosting = plot · Domain = name · Padlock"
- **NARRATION:** "Remember. Hosting is the plot. The domain is the name you rent. Use H T T P S, and check prices yourself."
- **VISUAL:** `Recap` with the plot, the signboard and the padlock.

### Scene 6 · Next (about 5 s)

- **ON-SCREEN TEXT:** "Next: Links"
- **NARRATION:** "Next video: links, the roads between pages."
- **VISUAL:** `Closing` with roads joining houses.

---

## 8.9 Links

**Goal:** Learners can write links to another site (absolute), to their own pages (relative), to a part of the same page (`#prices`), to a phone (`tel:`) and to an email (`mailto:`), and open another site in a new tab with `target="_blank" rel="noopener"`.
**Outcomes:** WB11 · **Sessions:** 3 and 6, States, Cursors and Links · **Script file:** `lessons/8-09-links.ts`

### Scene 1 · Hook (about 13 s)

- **ON-SCREEN TEXT:** "A link sends you somewhere"
- **NARRATION:** "At the bus stage, someone says: for maize, go to Mama Joy's shop. That is a link. It sends you to another place. On a web page, links can send you to another site, another page, further down the same page, or even to a phone call."
- **VISUAL:** `AnalogyCard`: a person points down a road to a shop. Arrows branch to a globe, a page, a down arrow, a phone.

### Scene 2 · Show (about 100 s)

**Beat 1: the A tag**
- **ON-SCREEN TEXT:** "<a href=\"…\">words</a>"
- **NARRATION:** "A link is the A tag. H ref is where it goes. The words in between are what people click. Write clear words, like our prices. Never click here."
- **VISUAL:** `CodeToPage`: the tag types; the words turn blue and underlined. "click here" appears and gets a red cross.

**Beat 2: absolute**
- **ON-SCREEN TEXT:** "Absolute: https://www.fao.org"
- **NARRATION:** "A link to another website has the full address, with H T T P S and the domain. We call it absolute. Like giving the whole postal address: town, street, house."
- **VISUAL:** `CodeToPage`: the FAO link; a full address card appears beside it.

**Beat 3: relative**
- **ON-SCREEN TEXT:** "Relative: eggs.html"
- **NARRATION:** "A link to your own page needs only the file name: eggs dot html. It means: in the same folder as this page. We call it relative. Like saying: the house next door. Your site still works when you move the whole folder."
- **VISUAL:** Two pages, `index.html` and `eggs.html`, side by side in a folder; a road joins them. The folder moves to a USB stick and the road still works.

**Beat 4: the same page**
- **ON-SCREEN TEXT:** "href=\"#prices\" → id=\"prices\""
- **NARRATION:** "A hash means: a place on this same page. First give the heading a name: id equals prices. Then the link, hash prices, jumps straight there. On a long page on a small phone, that saves a lot of scrolling. Hash top always goes back to the top."
- **VISUAL:** `CodeToPage`: a `<nav>` strip with Prices, Calculator, Contact. Click Prices: the page jumps down to the price table; the address bar gains "#prices".

**Beat 5: phone and email**
- **ON-SCREEN TEXT:** "tel: · mailto:"
- **NARRATION:** "Tel colon opens the phone's dialler with the number ready. Write the country code and no spaces in the address part. Mail to colon opens the email app with the address filled in. On a laptop, the phone link may do nothing. That is normal."
- **VISUAL:** `PhoneApp`: a finger taps "0700 000 000"; the dialler opens with "+254700000000" in blue. Then an email app opens with "orders@tumaini.example". A small label "example number".

**Beat 6: a new tab**
- **ON-SCREEN TEXT:** "target=\"_blank\" rel=\"noopener\""
- **NARRATION:** "Target blank opens the link in a new tab, so your page stays open behind it. Use it only for other sites, and say so in the words: opens in a new tab. Always add rel no opener. It closes a back door, so the new site cannot change your page."
- **VISUAL:** `CodeToPage`: the FAO link gains the two attributes; a new tab slides in front; the co-op tab stays behind. A small door closes on "noopener".

### Scene 3 · Try it (about 25 s)

- **ON-SCREEN TEXT:** "Pause. Add a jump link."
- **NARRATION:** "Your turn. Pause the video. Add a link in your menu that jumps to What we sell. Remember: the heading needs an id, and the link needs a hash with the same name. Then press play."
- **VISUAL:** `PauseAndTry`. On play: `<h2 id="sell">What we sell</h2>` and `<a href="#sell">What we sell</a>` appear, the matching names glowing.

### Scene 4 · Check (about 20 s)

- **ON-SCREEN TEXT:** "Which link is relative?"
- **NARRATION:** "Quick question. Which link is relative? A: H T T P S, www dot fao dot org. B: eggs dot html. C: tel colon, plus two five four, and so on. Five seconds."
- **Answers:** A: "https://www.fao.org" · B: "eggs.html" **(correct)** · C: "tel:+254700000000"
- **After the countdown, NARRATION:** "B is right. Eggs dot html has no domain, so the browser looks in the same folder. A is absolute, and C opens the dialler."
- **VISUAL:** `Quiz`; B turns green.

### Scene 5 · Recap (about 10 s)

- **ON-SCREEN TEXT:** "Absolute · Relative · # · tel: · mailto:"
- **NARRATION:** "Remember. Absolute for other sites. Relative for your own pages. Hash for the same page. Tel and mail to for calls and email. New tab? Add rel no opener."
- **VISUAL:** `Recap` with five small road signs.

### Scene 6 · Next (about 5 s)

- **ON-SCREEN TEXT:** "Next: Hover, focus, active, disabled"
- **NARRATION:** "Next video: how buttons and links show you what is happening."
- **VISUAL:** `Closing` with a button changing colour.

---

## 8.10 Hover, focus, active, disabled

**Goal:** Learners can name and recognise the six interface states (hover, focus, active, visited, disabled, checked), match each to its CSS, and test a page with the keyboard only.
**Outcomes:** WB9, WB10 · **Session:** 6, States, Cursors and Links · **Script file:** `lessons/8-10-hover-focus-active-disabled.ts`

### Scene 1 · Hook (about 14 s)

- **ON-SCREEN TEXT:** "The door talks to you"
- **NARRATION:** "Before you touch the shop door, it already talks to you. A plate says push. A handle says pull. A sign says closed. The bell goes down under your finger. A good web page talks to you in the same way."
- **VISUAL:** `AnalogyCard`: the co-op door with a PUSH plate, a handle, a CLOSED sign and a bell that moves down when pressed.

### Scene 2 · Show (about 110 s)

**Beat 1: one button, many states**
- **ON-SCREEN TEXT:** "States"
- **NARRATION:** "A button, a link or a box changes when something happens to it. Each change is called a state. Here is our Calculate button in its states, side by side."
- **VISUAL:** `StateDemo`: the green Calculate button repeated in a row: normal, hover, focus, active, disabled. Labels appear under each.

**Beat 2: hover**
- **ON-SCREEN TEXT:** ":hover = the mouse rests on it"
- **NARRATION:** "Hover: the mouse rests on it, without pressing. Like a hand above the mangoes before choosing. Our button goes darker green. In C S S: button colon hover."
- **VISUAL:** `StateDemo`: the cursor slides over the button; it darkens. Beside it, `button:hover { background-color: #1b5e20; }` types.

**Beat 3: active**
- **ON-SCREEN TEXT:** ":active = being pressed"
- **NARRATION:** "Active: it is being pressed right now. Our button goes even darker and moves down two dots, like the bell. It says: I felt that. Button colon active."
- **VISUAL:** The cursor presses; the button drops 2 pixels and darkens; a click ripple. The `button:active` rule types.

**Beat 4: focus**
- **ON-SCREEN TEXT:** ":focus-visible = ready for the keyboard"
- **NARRATION:** "Focus: it is selected for the keyboard. Press tab, and a thick blue ring jumps from link to link, box to box. In a text box you also see the caret, the blinking line. The ring is a torch for people who use the keyboard. Colon focus visible shows the ring when it is needed."
- **VISUAL:** `StateDemo` on the whole co-op calculator: `Keycap` Tab pressed again and again; the dark blue ring moves from the drop-down to the kg box (caret blinking) to the tick box to the button. The `:focus-visible` rule types.

**Beat 5: visited and checked**
- **ON-SCREEN TEXT:** ":visited · :checked"
- **NARRATION:** "Visited: a link you already opened turns purple, like ticking a name on a list. Checked: a tick box that is ticked. Ours turns its words green: deliver to my village, plus one hundred. Beans, three kilos, with delivery: four hundred and sixty."
- **VISUAL:** The Eggs link turns from blue to purple after a click and return. The tick box is ticked; the label turns green and underlined; the answer changes from "Total: 360" to "Total: 460".

**Beat 6: disabled**
- **ON-SCREEN TEXT:** ":disabled = not now"
- **NARRATION:** "Disabled: grey, it cannot be used now. The cursor shows a circle with a line across: not allowed. Tab skips it. Always say why, like coming soon. And put this rule last, so a grey button never turns green under the mouse."
- **VISUAL:** The grey "Order online (coming soon)" button; the cursor becomes not-allowed; a click does nothing; the Tab ring jumps past it to the phone link.

**Beat 7: never switch off the torch**
- **ON-SCREEN TEXT:** "outline: none ✗"
- **NARRATION:** "Some designers hide the ring because they think it is ugly. Now press tab. Where are you? Nobody knows. Keep the focus ring. Change its colour if you like, but never take it away."
- **VISUAL:** `outline: none;` types in red; Tab is pressed and the ring is gone; a question mark floats over the page. The line is deleted; the ring returns with a green tick.

### Scene 3 · Try it (about 30 s)

- **ON-SCREEN TEXT:** "Pause. Mouse away. Use Tab."
- **NARRATION:** "Your turn. Pause the video. Put the mouse away. Use only the keyboard. Tab to go forward, shift tab to go back, enter or space to press, space to tick. Reach the calculator, tick delivery and press calculate. Can you always see where you are?"
- **VISUAL:** `PauseAndTry` with `Keycap` Tab, Shift+Tab, Enter, Space and the arrow keys.

### Scene 4 · Check (about 20 s)

- **ON-SCREEN TEXT:** "Mouse resting, not pressing?"
- **NARRATION:** "Quick question. The mouse is resting on a button, not pressing. Which state is it? A: hover. B: active. C: disabled. Five seconds."
- **Answers:** A: "Hover" **(correct)** · B: "Active" · C: "Disabled"
- **After the countdown, NARRATION:** "A is right. Hover means resting on it. Active means being pressed. Disabled means it cannot be used."
- **VISUAL:** `Quiz` with three small `StateDemo` buttons; A turns green.

### Scene 5 · Recap (about 12 s)

- **ON-SCREEN TEXT:** "Hover · Focus · Active · Visited · Disabled · Checked"
- **NARRATION:** "Remember. Every control shows its state: hover, focus, active, visited, disabled, checked. Test with the mouse and with the keyboard. Keep the focus ring."
- **VISUAL:** `Recap` with the six-button row from Beat 1 and a keyboard icon.

### Scene 6 · Next (about 5 s)

- **ON-SCREEN TEXT:** "Next: Why the cursor changes"
- **NARRATION:** "Next video: why the cursor changes shape, and the promise each shape makes."
- **VISUAL:** `Closing` with a hand cursor turning into an I-beam.

---

## 8.11 Why the cursor changes

**Goal:** Learners can say the promise of each cursor shape (pointer, text, not-allowed, wait, grab), set it with the CSS `cursor` property, and explain why a fake hand cursor breaks trust.
**Outcomes:** WB10 · **Session:** 6, States, Cursors and Links · **Script file:** `lessons/8-11-why-the-cursor-changes.ts`

### Scene 1 · Hook (about 13 s)

- **ON-SCREEN TEXT:** "A promise"
- **NARRATION:** "The shopkeeper says: come back tomorrow, the maize will be here. If it is there, you trust him. If it is never there, you stop believing him. The mouse cursor makes promises too."
- **VISUAL:** `AnalogyCard`: a shopkeeper pointing to an empty sack; the next day the sack is full (green tick). A second version: empty again (red cross).

### Scene 2 · Show (about 95 s)

**Beat 1: the hand**
- **ON-SCREEN TEXT:** "pointer = click me"
- **NARRATION:** "Move the mouse over a link or a button. The arrow becomes a hand. The hand promises: click here and something will happen. In C S S: cursor colon pointer."
- **VISUAL:** `CursorGallery` on the co-op page: the cursor glides over the Calculate button and becomes a hand; a speech bubble "Click me!". `cursor: pointer;` types beside it.

**Beat 2: the I-beam**
- **ON-SCREEN TEXT:** "text = type or select here"
- **NARRATION:** "Over the kilos box, the cursor becomes a tall thin line, the I-beam. It promises: you can type here. Over normal words it says: you can select these words. Cursor colon text."
- **VISUAL:** `CursorGallery`: the cursor over the kg box becomes an I-beam; click, a caret blinks inside. Then over a paragraph; a few words get selected.

**Beat 3: not allowed**
- **ON-SCREEN TEXT:** "not-allowed = this will not work"
- **NARRATION:** "Over the grey button, the cursor shows a circle with a line across. It says: this will not work now. Cursor colon not allowed. The promise is kept: a click does nothing."
- **VISUAL:** `CursorGallery`: over "Order online (coming soon)" the not-allowed cursor shows; a click does nothing.

**Beat 4: wait and grab**
- **ON-SCREEN TEXT:** "wait = busy · grab = drag me"
- **NARRATION:** "A spinning circle says: I am busy, please wait. A real site shows it only while it is working, and takes it away when it finishes. An open hand says: hold and drag me, like a map you can move. Press, and the hand closes."
- **VISUAL:** `CursorGallery` with the practice page `cursors.html`: the wait box (spinner), then the grab box (open hand, closes to grabbing on press).

**Beat 5: who sets the cursor**
- **ON-SCREEN TEXT:** "cursor: pointer;"
- **NARRATION:** "Who decides the shape? The browser gives some by itself, like the I-beam in a text box. The rest are set by the person who writes the C S S. In our page, we gave the drop-down list the hand, because it can be clicked."
- **VISUAL:** `CodeToPage`: `select { cursor: pointer; }` types; the cursor over the drop-down changes from arrow to hand.

**Beat 6: the bad example**
- **ON-SCREEN TEXT:** "A hand that does nothing ✗"
- **NARRATION:** "Now a bad example. Someone puts cursor pointer on a plain sentence. The hand appears. You click. Nothing happens. You think the page is broken. That is a broken promise. Never fake the hand. Delete that rule."
- **VISUAL:** `.note { cursor: pointer; }` types in red; the hand appears over "Example prices only..."; a click with a ripple; nothing happens; a confused face. The rule is deleted; the I-beam returns. Green tick.

**Beat 7: keyboard users**
- **ON-SCREEN TEXT:** "No mouse? The ring is the cursor."
- **NARRATION:** "Some people use no mouse at all. For them, there is no cursor. The focus ring is their cursor. So keep it."
- **VISUAL:** The mouse slides away; Tab moves the dark blue ring through the menu links.

### Scene 3 · Try it (about 25 s)

- **ON-SCREEN TEXT:** "Pause. Find 3 cursors."
- **NARRATION:** "Your turn. Pause the video. Open your own page. Move the mouse slowly over a link, the kilos box and the grey button. Say each cursor's promise out loud. Is there a hand anywhere that does nothing?"
- **VISUAL:** `PauseAndTry` with three small cursor icons: hand, I-beam, not-allowed.

### Scene 4 · Check (about 20 s)

- **ON-SCREEN TEXT:** "Hand on a heading that does nothing?"
- **NARRATION:** "Quick question. A heading shows the hand cursor, but clicking it does nothing. Is that good? A: yes, it looks nice. B: no, the hand promises a click that does nothing. Five seconds."
- **Answers:** A: "Yes, it looks nice" · B: "No, it is a broken promise" **(correct)**
- **After the countdown, NARRATION:** "B is right. The hand means: click me and something happens. If nothing happens, people stop trusting the page."
- **VISUAL:** `Quiz`; B turns green.

### Scene 5 · Recap (about 12 s)

- **ON-SCREEN TEXT:** "Hand · I-beam · Not allowed · Wait · Grab"
- **NARRATION:** "Remember. Every cursor is a promise. Set it with cursor in C S S. Never fake the hand. And keep the focus ring for keyboard users."
- **VISUAL:** `Recap` with the five cursor shapes and their one-word promises.

### Scene 6 · Next (about 5 s)

- **ON-SCREEN TEXT:** "Next topic: Docker"
- **NARRATION:** "That is the end of the websites videos. Next topic: Docker, where we pack the whole co-op system into containers."
- **VISUAL:** `Closing` with a container ship carrying the co-op page.
