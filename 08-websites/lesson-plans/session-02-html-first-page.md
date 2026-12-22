# Session 2: HTML, Your First Page

**Time:** 90 minutes · **Computer needed:** Yes · **Internet:** Not needed · **Handouts:** [Web Page Cheat Sheet](../handouts/web-page-cheat-sheet.md), [Farm Site Build Card](../handouts/farm-site-build-card.md)

## Objectives

Outcomes from the plan: **WB3, WB6** (see the [overview](00-overview.md#1-outcomes)).

By the end, learners can:
- Explain HTML as the **walls and rooms** of a page. (WB3)
- Say what a **tag** is: an opening tag `<p>` and a closing tag `</p>`, like a door in and a door out. (WB3)
- Make a folder `farm-site` and a file `index.html` in a text editor. (WB3)
- Write a page with a title, headings (`<h1>`, `<h2>`) and paragraphs (`<p>`). (WB3)
- Open the page in the browser with **no internet**, change it, save and refresh. (WB3)
- Use **right-click → Inspect** to see the page's rooms. (WB6)

## Materials

- Laptops with a browser and a text editor (VS Code if possible; Notepad, TextEdit or gedit otherwise).
- File extensions shown on every laptop (see the overview).
- Printed [Farm Site Build Card](../handouts/farm-site-build-card.md), one per group.
- Flip chart: a drawing of a simple house (see Trainer script).
- Paper "tag cards" for the fallback: cards saying `<h1>`, `</h1>`, `<p>`, `</p>`, `<h2>`, `</h2>`, and blank cards.

## Timed plan

| Time | Activity |
|---|---|
| 0-8 min | Warm-up: "A house has walls, paint and electricity" |
| 8-25 min | Hands-on 1: make the folder and the file; first page in the browser |
| 25-40 min | Trainer explains tags with the house drawing; learners label their code |
| 40-60 min | Hands-on 2: add more headings and paragraphs; *Save, switch, refresh* |
| 60-70 min | Hands-on 3: right-click → Inspect |
| 70-80 min | Bug hunt: fix a broken page |
| 80-90 min | Check for understanding, homework |

## Trainer script

**Warm-up: the house**

Draw a house on the flip chart: walls and rooms, paint on the walls, a light bulb and a switch.

> "Think about building a house in the village. First you build the **walls and rooms**: here is the sitting room, here is the kitchen, here is the store. Then you **paint and decorate**: colours, curtains. Then you bring **electricity**: you press the switch and the light comes on.
>
> A web page is built the same way, with three languages:
> - **HTML** is the walls and rooms. It says: this is a heading, this is a paragraph, this is a picture.
> - **CSS** is the paint and decoration: colours, sizes, spaces.
> - **JavaScript** is the electricity: you click a button and something happens.
>
> Today we build the walls. HTML is not hard. It is just words with labels around them."

**Tags are doors:**

> "In HTML we label each part with a **tag**. A tag sits inside the signs `<` and `>`. Most tags come in pairs, like the door you go in and the door you go out.
>
> `<h1>` opens a big heading. `</h1>`, with a slash `/`, closes it. Everything in between is the heading.
>
> `<p>` opens a paragraph. `</p>` closes it.
>
> If you forget to close a door, everything after it becomes part of that room. The whole page becomes one big heading. We will see that in the bug hunt."

**The parts of every page:**

> "Every HTML page has the same skeleton, like every house has a foundation and a roof:
> - `<!DOCTYPE html>` at the top says: this is a modern web page.
> - `<html lang="en">` is the whole house. `lang` says which language the words are in. If you write the page in Kiswahili, use `lang="sw"`.
> - `<head>` is the **office in the back**: things the visitor does not see on the page, like the title on the browser tab.
> - `<body>` is the **shop floor**: everything the visitor sees."

## Hands-on activity (step by step)

Roles: **Driver** types, **Navigator** reads from the build card, **Checker** checks every `<` `>` `/` and every closing tag. Swap every step.

**Step 1: Make the folder (2 minutes)**

1. Open the file manager (Windows: File Explorer, **Super+E**).
2. Open **Documents**.
3. Right-click an empty space → **New** → **Folder**. Name it `farm-site` (small letters, a dash, no spaces). Press Enter.

**Step 2: Make the file**

*With VS Code:*
1. Open VS Code. Click **File → Open Folder...** and choose `Documents/farm-site`. If it asks "Do you trust the authors?", click **Yes, I trust the authors** (you are the author).
2. Click **File → New File...**, type `index.html`, press Enter, and choose the `farm-site` folder if asked.

*With Notepad (Windows):*
1. Open Notepad.
2. Type the code in Step 3 first, then **File → Save As**.
3. Go to `Documents\farm-site`. At **Save as type** choose **All files (\*.\*)**. File name: `index.html`. Encoding: **UTF-8**. Click **Save**.

*With TextEdit (Mac):* first click **Format → Make Plain Text**. Save as `index.html`, and if asked, choose **Use .html**.

*With gedit / Text Editor (Linux):* type the code, then save as `index.html` in `Documents/farm-site`.

**Step 3: Type the first page**

Type exactly (the spaces at the start of lines are not needed, but they help us see which room is inside which):

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Tumaini Farmers Co-op</title>
</head>
<body>
  <h1>Tumaini Farmers Co-op</h1>
  <p>Fresh food from our village farms.</p>
</body>
</html>
```

Save: **Ctrl+S**.

> `<meta charset="UTF-8">` lets the page show all letters and signs correctly, for example letters with accents and words in local languages. It has no closing tag: some tags are single, like a window, not a door.

**Step 4: Open it in the browser (no internet needed)**

1. Go to the `farm-site` folder in the file manager.
2. **Double-click** `index.html`. It opens in the browser.
3. Look at the address bar. It starts with `file:///`, not `https://`. Say: "No server, no internet. The browser is reading the file straight from this laptop."
4. Look at the browser **tab**: it shows the words from `<title>`.

**Step 5: Add more rooms**

Go back to the editor. Under the first paragraph, inside `<body>`, add:

```html
  <h2>About us</h2>
  <p>We are 30 farmers who sell together at the market. We grow maize, beans and vegetables.</p>

  <h2>Contact</h2>
  <p>Visit us at the Tuesday market, near the matatu stage.</p>
```

Now teach the rhythm and say it aloud together every time:

> "**Save, switch, refresh.**" Ctrl+S in the editor → Alt+Tab to the browser → F5 to refresh.

The page now shows one big heading, two smaller headings and three paragraphs.

**Step 6: Try the heading sizes**

Change `<h2>About us</h2>` to `<h3>About us</h3>`, then `<h6>About us</h6>`. Save, switch, refresh each time. Then put it back to `<h2>`.

> "Headings go from `h1`, the biggest, to `h6`, the smallest. Use **one** `h1` per page, the name of the page. Use `h2` for each section. Like a newspaper: one big headline, then smaller ones."

**Step 7: Inspect (developer tools)**

1. In the browser, right-click on the words "About us" → **Inspect**. (Or press **F12**.)
2. A panel opens. The line `<h2>About us</h2>` is highlighted.
3. Move the mouse slowly over other lines in the panel. The matching part of the page lights up on the left.
4. Double-click the words "About us" inside the panel, type "Who we are", press Enter. The page changes!
5. Press **F5**. It goes back to "About us". Ask: "Why?" (We changed only the copy in the browser, not the file. The file on the laptop is the real one.)
6. Close the panel with **F12**.

**Step 8: Bug hunt**

Write this broken code on the flip chart (or put it on the USB stick as `broken.html`). Groups type it into a new file `broken.html` in `farm-site`, open it, and fix it:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Egg prices</title>
</head>
<body>
  <h1>Egg prices
  <p>Brown eggs are fresh every morning.</p>
  <p>White eggs come on Monday.</P>
  <h2>Order</h2
  <p>Call Mary at the shop.</p>
</body>
</html>
```

Bugs and fixes:
1. `<h1>Egg prices` has no closing tag, so the paragraphs after it look huge. Fix: `<h1>Egg prices</h1>`.
2. `</P>` with a capital P works in HTML (browsers forgive it), but we always use small letters to be neat. Fix: `</p>`.
3. `</h2` is missing `>`, so the next line disappears into the tag. Fix: `</h2>`.

## Paper fallback (no power or no laptops)

1. Give each group the tag cards and blank paper strips.
2. Groups write sentences about their farm on strips: one heading and two paragraphs.
3. They place an opening card before each strip and the matching closing card after it, on the table, in order: `<h1>` "Mama Grace's Farm" `</h1>`, `<p>` "We keep goats." `</p>`...
4. The trainer acts as the **browser**: reads the cards and draws the page on the flip chart. `h1` written big, `p` written small. If a closing card is missing, the trainer keeps writing everything big, to show the bug.
5. Groups swap tables and check each other's doors.

## Check for understanding

1. **In the house picture, which part is HTML, which is CSS, which is JavaScript?**
   HTML: walls and rooms. CSS: paint and decoration. JavaScript: electricity.
2. **What is wrong with `<p>Fresh maize<p>`?**
   The second tag should be a closing tag: `</p>`.
3. **What goes in `<head>` and what goes in `<body>`?**
   `<head>`: things the visitor does not see on the page, like the title on the tab. `<body>`: everything the visitor sees.
4. **You changed the file but the browser shows the old page. What two things do you check?**
   Did you save (Ctrl+S)? Did you refresh (F5)?
5. **The address bar says `file:///...`. Is the page coming from the internet?**
   No. It is a file on this laptop. No internet is needed.
6. **How many `<h1>` headings should a page have?**
   One, the main name of the page.

## Practice / homework

- Add a new section to your page: `<h2>Our story</h2>` and a paragraph about when the co-op started (make it up).
- Write on paper the HTML for a page about your own farm, shop or family: one `h1`, two `h2`, and a paragraph under each. Bring it next time; you will type it.
- Each person in the group must make the page from an **empty** file once, without copying from the screen of another learner.

## Trainer tips

- The most common problem is `index.html.txt`. Check every laptop's file name in the file manager before Step 4.
- In VS Code, typing `!` then pressing **Tab** in an empty `.html` file creates the whole skeleton. Show this only **after** learners have typed it once by hand.
- Mixed literacy: the Navigator can read the code letter by letter ("less-than, h, one, greater-than"). Agree on local names for `<`, `>` and `/` (for example "open beak", "close beak", "slash").
- If a learner writes the page in a local language, celebrate it and set `lang` to that language's code.
- Keep the `farm-site` folder on each laptop. Every session builds on it. Also copy it to a USB stick at the end of each session in case a laptop is wiped.
