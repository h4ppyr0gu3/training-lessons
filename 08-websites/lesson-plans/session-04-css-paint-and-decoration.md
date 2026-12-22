# Session 4: CSS, Paint and Decoration

**Time:** 90 minutes · **Computer needed:** Yes · **Internet:** Not needed · **Handouts:** [Web Page Cheat Sheet](../handouts/web-page-cheat-sheet.md), [Farm Site Build Card](../handouts/farm-site-build-card.md)

## Objectives

Outcomes from the plan: **WB4, WB6** (see the [overview](00-overview.md#1-outcomes)).

By the end, learners can:
- Explain CSS as the **paint and decoration** of the house. (WB4)
- Link a `style.css` file to `index.html`. (WB4)
- Write a CSS rule: **who** `{ what: how; }`. (WB4)
- Change colours, font size, spacing and borders. (WB4)
- Use a **class** to paint one thing differently. (WB4)
- Make the page fit a phone screen (viewport line, `max-width`, pictures that shrink, a table that can scroll). (WB4)
- Change CSS live in the developer tools and test a phone-size screen. (WB4, WB6)

## Materials

- Laptops with each group's `farm-site` folder from session 3.
- Printed [Farm Site Build Card](../handouts/farm-site-build-card.md) (session 4 checkpoint).
- Colour cards or crayons: green, yellow, white, dark grey (for the fallback).
- Flip chart: the CSS rule drawing (see Trainer script).
- A phone, to compare a page that does and does not fit a small screen (trainer's).

## Timed plan

| Time | Activity |
|---|---|
| 0-8 min | Warm-up: same house, new paint |
| 8-20 min | Hands-on 1: make `style.css`, link it, paint the background |
| 20-30 min | Trainer explains rules: who, what, how |
| 30-55 min | Hands-on 2: header, main, footer; colours, fonts, table lines, a class |
| 55-70 min | Hands-on 3: fit a phone screen; device toolbar |
| 70-78 min | Hands-on 4: play with CSS live in the developer tools |
| 78-85 min | Check for understanding |
| 85-90 min | Homework, USB backup |

## Trainer script

**Warm-up:**

> "Two houses in the village are built exactly the same: same walls, same rooms. One is painted green with a yellow door. The other is plain grey. Same HTML, different CSS.
>
> CSS means **Cascading Style Sheets**. Forget the long name. Remember: **CSS = paint and decoration.** We keep the paint in its own file, `style.css`, like keeping the paint tins in the store, not mixed with the bricks. Then one paint file can decorate all the pages of the site."

**The CSS rule** (write on the flip chart):

```css
h1 {
  color: green;
}
```

> "Every CSS rule says three things:
> - **Who** to paint: `h1`, all the big headings. This part is called the **selector**.
> - **What** to change: `color`.
> - **How**: `green`.
>
> The curly brackets `{ }` are like a basket that holds the instructions. Each instruction ends with a semicolon `;` like a full stop. If you forget the `;`, the next line breaks. Note: CSS uses the American spelling `color`, without a `u`. `colour` will not work."

**Classes:**

> "Sometimes you want to paint only **one** paragraph, not all of them. Give it a name tag: `<p class="note">`. In CSS, a name tag starts with a dot: `.note { ... }`. It is like painting only the doors that have a red ribbon."

**Phones:**

> "Most people in the village will open your page on a **phone**, not a laptop. A phone screen is narrow. If the page is too wide, people must pinch and slide sideways, and they give up. We add three things: a line that tells the phone 'use your real width', a rule that pictures may never be wider than the screen, and a box that lets a wide table slide sideways on its own."

## Hands-on activity (step by step)

Roles: Driver, Navigator, Checker. Swap after each part.

**Hands-on 1: Make the paint file**

1. In the `farm-site` folder, make a new file `style.css` (VS Code: File → New File; Notepad: Save as type **All files**).
2. Type:

```css
body {
  background-color: #fdf8ec;
}
```

3. In `index.html`, inside `<head>`, under the `<title>` line, add the link:

```html
  <link rel="stylesheet" href="style.css">
```

4. Save **both** files. Switch, refresh. The background turns a soft cream colour.

> "`#fdf8ec` is a colour code. The `#` and 6 signs say how much red, green and blue to mix. You can also write simple names: `white`, `green`, `yellow`. The cheat sheet has some colour codes."

If nothing changes: check the file is really `style.css` (not `style.css.txt`), it is in the same folder as `index.html`, and the `<link>` line is inside `<head>`.

**Hands-on 2: Name the rooms, then paint them**

First, give the big parts of the page names. In `index.html`:

1. Wrap the `<h1>` and the first paragraph in a `<header>`:

```html
  <header>
    <h1>Tumaini Farmers Co-op</h1>
    <p>Fresh food from our village farms.</p>
  </header>
```

2. Put `<main>` right after `</header>`, and `</main>` just before `</body>`. Everything else goes inside `main`.
3. After `</main>`, add a footer:

```html
  <footer>
    <p>Tumaini Farmers Co-op</p>
  </footer>
```

4. On the "Example prices" paragraph add a class: `<p class="note">Example prices only. Use your local prices.</p>`
5. Remove `border="1"` from the `<table>` tag. Then put the table inside a box so that it can slide on small phones:

```html
    <div class="table-box">
      <table>
        ...the rows stay the same...
      </table>
    </div>
```

> "`header`, `main` and `footer` are like the veranda, the main house and the back yard. `div` is a plain box with no special meaning; we use it to hold the table."

Now replace everything in `style.css` with this, **one rule at a time**. After each rule: save, switch, refresh, and say what changed.

```css
/* Tumaini Farmers Co-op: paint and decoration */

body {
  font-family: Arial, sans-serif;
  font-size: 18px;
  line-height: 1.5;
  color: #222222;
  background-color: #fdf8ec;
  margin: 0;
}

header {
  background-color: #2e7d32;
  color: white;
  padding: 16px;
  text-align: center;
}

main {
  max-width: 700px;
  margin: 0 auto;
  padding: 16px;
}

h2 {
  color: #2e7d32;
  border-bottom: 2px solid #f9a825;
}

img {
  max-width: 100%;
  height: auto;
  border-radius: 8px;
}

.note {
  font-style: italic;
  color: #555555;
}

.table-box {
  overflow-x: auto;
}

table {
  border-collapse: collapse;
  width: 100%;
}

th, td {
  border: 1px solid #999999;
  padding: 8px;
  text-align: left;
}

th {
  background-color: #f9a825;
}

a {
  color: #1565c0;
}

footer {
  background-color: #333333;
  color: white;
  text-align: center;
  padding: 8px;
}
```

What each new word means (say it as you go):

| CSS | Means |
|---|---|
| `/* ... */` | A note for people. The browser ignores it |
| `font-family` | The letter style. Arial is easy to read |
| `font-size: 18px` | Letter size. 18 is good for phones and for older eyes |
| `line-height: 1.5` | Space between lines, so text is not squashed |
| `padding` | Space **inside** the box, between the wall and the things in the room |
| `margin` | Space **outside** the box, between this house and the next |
| `margin: 0 auto` | No space top and bottom; equal space left and right, so the box sits in the middle |
| `max-width: 700px` | On a wide laptop screen, the text does not stretch too wide to read |
| `border-bottom` | A line under the heading: thickness, style, colour |
| `border-radius` | Round corners |
| `border-collapse: collapse` | Table lines join into one line, not double lines |
| `th, td` | The same rule for both: a comma means "and" |

**Hands-on 3: Fit a phone screen**

1. In `index.html`, inside `<head>`, under the `<meta charset>` line, add:

```html
  <meta name="viewport" content="width=device-width, initial-scale=1">
```

> "Without this line, a phone pretends to be a wide computer screen and shows everything tiny. This line says: 'use the real width of the phone'."

2. Save, refresh. In the browser press **F12**, then press **Ctrl+Shift+M** (Chrome, Edge and Firefox). The page shows at phone size. (Or click the small phone-and-tablet icon at the top of the panel.)
3. At the top, choose a phone size, or drag the edge to make it narrow.
4. Check: the picture gets smaller to fit (`max-width: 100%`). The text wraps. The table fits, or slides sideways inside its box.
5. Test: in `style.css`, delete `max-width: 100%;` from `img`. Save, refresh. The picture sticks out on the phone. Put it back.
6. Press **Ctrl+Shift+M** again to go back to normal size.

We will open the page on a real phone in session 7, when we use a web server.

**Hands-on 4: Paint live with the developer tools**

1. Right-click the green header → **Inspect**.
2. In the panel, find the **Styles** area (Chrome/Edge) or **Rules** (Firefox). You see `header { background-color: #2e7d32; ... }`.
3. Click on the colour value and type `purple`. Press Enter. The header changes at once.
4. Click the small coloured square next to a colour: a colour picker opens. Try colours.
5. Refresh. It goes back. "The developer tools are for **trying**. When you like a colour, write it in `style.css` and save."

Each group now chooses its **own** colours and writes them in `style.css`.

## Paper fallback (no power or no laptops)

1. Use the paper page (poster) from session 3, or draw the plain page again in pencil only.
2. On a separate card, the group writes its CSS rules by hand, for example:
   ```
   header { background-color: green; color: white; }
   h2 { color: green; }
   th { background-color: yellow; }
   ```
3. Swap cards with another group. Each group must **paint the other group's poster** with crayons, following the card **exactly**. If the card says `colour` (wrong spelling) or forgets a `}`, the painter must refuse to paint that part, like the browser does.
4. Phone test on paper: fold the poster in half lengthways (a narrow phone). What no longer fits? Which CSS from Hands-on 3 would fix it?

## Check for understanding

1. **In the house picture, what is CSS?**
   Paint and decoration: colours, sizes and spaces.
2. **In `h2 { color: green; }`, which part says who, what and how?**
   Who: `h2`. What: `color`. How: `green`.
3. **What is wrong here: `h1 { colour: red }`?**
   CSS spells it `color`. (Also add `;` after `red`, as good habit.)
4. **What is the difference between padding and margin?**
   Padding is space inside the box. Margin is space outside the box.
5. **How do you paint only one paragraph?**
   Give it a class, `<p class="note">`, and in CSS write `.note { ... }` with a dot.
6. **Name two things that help a page fit a phone.**
   The viewport `<meta>` line; `img { max-width: 100%; }`; a table in a box with `overflow-x: auto`; `max-width` on `main`.
7. **You changed the colour in the developer tools. Is it saved?**
   No. Refresh and it is gone. Write it in `style.css` and save.

## Practice / homework

- Choose 3 colours for your own page (for example the colours of your co-op, church or school). Find their codes in the cheat sheet or by using the colour picker in the developer tools.
- Make the `eggs.html` page use the same paint: add the same `<link rel="stylesheet" href="style.css">` line in its `<head>`. One paint file, two pages.
- Look at 3 websites on your phone. Which ones are easy to read on the small screen? Why? (Big letters? One column? Pictures that fit?)

## Trainer tips

- Add CSS **one rule at a time** with *save, switch, refresh*. If learners paste everything at once, they cannot see what each rule does, and one missing `}` breaks everything after it.
- Colour blindness and low vision: keep dark text on a light background (or light on dark). Avoid red text on green.
- Learners who finish early: try `font-family: Georgia, serif;`, change `border-radius` on the header, or make the footer a different colour. The cheat sheet lists more properties.
- If the table goes off the screen on phones even with `overflow-x: auto`, check the `<div class="table-box">` really wraps the table and both tags are closed.
- Compare with the session 4 checkpoint on the build card if a group's page looks very different.
