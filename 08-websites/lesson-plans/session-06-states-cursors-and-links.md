# Session 6: States, Cursors and Links, the Basics of Good Design

**Time:** 90 minutes (or two sessions of 60 minutes: see "Split into two" below) · **Computer needed:** Yes · **Internet:** Not needed (the FAO link needs internet to open) · **Handouts:** [Web Page Cheat Sheet](../handouts/web-page-cheat-sheet.md), [Farm Site Build Card](../handouts/farm-site-build-card.md) (part 7)

## Objectives

Outcomes from the plan: **WB9, WB10, WB11** (see the [overview](00-overview.md#1-outcomes)).

By the end, learners can:
- Write links of every kind: to another site (**absolute**), to another page of their own site (**relative**), to a part of the same page (`#prices`), to a phone number (`tel:`) and to an email address (`mailto:`). (WB11)
- Open a link in a new tab with `target="_blank" rel="noopener"`, and say why we add `rel="noopener"`. (WB11)
- Name the six **interface states** and show each one on their own page: **hover**, **focus**, **active**, **visited**, **disabled**, **checked**. (WB9)
- Style each state with CSS: `:hover`, `:focus-visible`, `:active`, `:visited`, `:disabled`, `:checked`. (WB9)
- Explain that each **cursor** shape is a promise (hand = "click me", I-beam = "type here", no-entry sign = "this will not work"), set it with `cursor:`, and never fake it. (WB10)
- Use the whole page **with the keyboard only** (Tab, Shift+Tab, Enter, Space, arrows) and keep the focus ring for keyboard users. (WB9, WB10)

## Materials

- Laptops with each group's `farm-site` folder from session 5 (the working calculator).
- Printed [Farm Site Build Card](../handouts/farm-site-build-card.md), part 7 (the finished files after this session).
- `cursors.html` on the trainer's USB stick (the code is in Hands-on 3 below), one copy per group into `farm-site`.
- Flip chart: a drawing of the co-op shop door with a **PUSH** sign, a door handle, a "CLOSED" sign and a bell (see Trainer script).
- For the paper fallback: 6 cards per group (A6 size or a quarter of a page), coloured pens, sticky notes or small paper squares, a torch (or a phone torch), and a large drawing of the co-op page with its buttons, boxes and links.
- Tick sheet for this session (one per group, see "Mouse and keyboard test").

## Timed plan

| Time | Activity |
|---|---|
| 0-8 min | Warm-up: the shop door tells you what to do (states, cursors, promises) |
| 8-28 min | Hands-on 1: links of every kind (jump menu, phone, email, new tab) |
| 28-58 min | Hands-on 2: style every state (visited, hover, active, focus, disabled, checked) |
| 58-70 min | Hands-on 3: cursor promises, and two bad examples (a fake hand, a hidden focus ring) |
| 70-82 min | Hands-on 4: the mouse and keyboard test, group swap |
| 82-90 min | Check for understanding, homework, USB backup |

**Split into two (for slower groups):** Part A (60 min) = warm-up, Hands-on 1, and Hands-on 2 steps 1 to 4 (visited, hover, active, focus). Part B (60 min) = a 5-minute recap, Hands-on 2 steps 5 to 6 (disabled, checked), Hands-on 3, Hands-on 4, and the check. The overview counts this as one session; add the extra one to your timetable if you need it.

## Trainer script

**Warm-up: the shop door** (point to the flip chart drawing)

> "Look at the co-op shop door. Before you touch it, it already talks to you. A flat plate says **push**. A handle says **pull**. A sign says **closed**: don't even try. When you press the bell, it goes **down** under your finger, so you know your press was felt. Designers have a word for this: **affordance**. It means: the thing shows you what you can do with it.
>
> A web page must talk to you in the same way. When you rest the mouse on a button, it changes colour: 'yes, you can press me'. When you press it, it moves down a little: 'I felt that'. When a box is ready for typing, a small line blinks inside it. When a button is grey, it says: 'not now'. These are called **states**. A good page shows every state clearly, so nobody has to guess."

**The six states** (write them on the flip chart, one line each, with a small drawing):

> "There are six states to know:
> 1. **Hover**: the mouse is **resting on** it, not pressing. Like a hand that hovers over the mangoes before choosing.
> 2. **Focus**: it is **selected** and ready for the keyboard. In a text box you see the blinking line, the **caret**. When you press the **Tab** key, a ring or outline jumps from thing to thing. That ring is the focus.
> 3. **Active**: it is **being pressed** right now, while the finger or mouse button is down.
> 4. **Visited**: a link you **already opened**. It changes colour, like ticking a name on a list.
> 5. **Disabled**: greyed out, it **cannot be used** now. Like a water point with a 'closed' sign.
> 6. **Checked**: a tick box that is **ticked**, or a round choice that is chosen.
>
> In CSS, a state is written with a colon after the name: `button:hover`, `a:visited`. You met `button:hover` in session 5 already."

**Cursors are promises:**

> "The mouse arrow also changes shape. Each shape is a **promise**:
> - The **hand** (`pointer`) promises: 'click here and something will happen'.
> - The **I-beam**, a tall thin line (`text`), promises: 'you can type or pick words here'.
> - A **circle with a line across** (`not-allowed`) says: 'this will not work now'.
> - The **spinning circle or hourglass** (`wait`) says: 'I am busy, wait'.
> - An **open hand** (`grab`) says: 'hold and drag me', like a map you can move.
>
> If a shopkeeper promises 'come back tomorrow, the maize will be here' and it is never there, you stop trusting him. A page is the same. **Never** put the hand on something that does nothing."

**Keyboard users:**

> "Not everyone uses a mouse. Some people cannot hold a mouse because of their hands. Some people cannot see the screen and use the keyboard with a voice that reads the page. Some laptops have a broken touchpad. These people use **Tab** to move and **Enter** or **Space** to press. For them, the focus ring is like the torch in a dark room: it shows where they are. Some designers hide the ring because they think it is ugly. That is like switching off the torch. **Keep the focus ring.**"

## Hands-on activity (step by step)

Roles: **Driver** types, **Navigator** reads from this plan or the build card, **Checker** tests every change with the mouse **and** with the keyboard. Swap after each hands-on part. Rhythm: **Save, switch, refresh.**

### Hands-on 1: Links of every kind (WB11)

> "In session 3 we made two kinds of link. `https://www.fao.org` is an **absolute** link: the full address with the domain, like a full postal address. `eggs.html` is a **relative** link: 'in the same folder as this page', like saying 'the house next door'. Today we add four more kinds."

**Step 1: Name the places to jump to.** In `index.html`, give three headings an `id` (a name, like a house number):

```html
    <h2 id="prices">Prices</h2>
```

```html
    <h2 id="calculator">Price calculator</h2>
```

```html
    <h2 id="contact">Contact</h2>
```

**Step 2: A jump menu.** Just after `</header>` and before `<main>`, add:

```html
  <nav>
    <a href="#prices">Prices</a>
    <a href="#calculator">Calculator</a>
    <a href="#contact">Contact</a>
  </nav>
```

Save, switch, refresh. Click **Prices**: the page jumps down to the price table. Look at the address bar: it now ends with `#prices`.

> "The `#` means 'a place on **this same page**'. `#prices` means 'jump to the thing with `id="prices"`'. On a long page on a small phone, this saves a lot of scrolling. `<nav>` means 'the menu of the site'; screen readers announce it as navigation."

**Step 3: Put the eggs link back (if it is missing).** In "What we sell", the eggs line should be the relative link from session 3:

```html
      <li><a href="eggs.html">Eggs</a></li>
```

**Step 4: Phone and email links.** In the Contact part, under the market paragraph, add:

```html
    <p>Call us: <a href="tel:+254700000000">0700 000 000</a></p>
    <p>Email us: <a href="mailto:orders@tumaini.example">orders@tumaini.example</a></p>
```

> "`tel:` opens the phone's **dialler** with the number ready. The person only presses the green button. Write the number with the country code and no spaces inside `href`: `+254` is Kenya's code (use your own country's code). The words between `<a>` and `</a>` can have spaces, so they are easy to read. `mailto:` opens the email app with the address filled in. This number and email are **examples**: put your co-op's real ones."

On the laptop, clicking the phone link may show a window asking which app to use, or do nothing. That is normal: a laptop is not a phone. Click **Cancel**. We will try it on a real phone in session 7.

**Step 5: A link that opens in a new tab.** Change the FAO link to:

```html
    <p><a href="https://www.fao.org" target="_blank" rel="noopener">Learn more about farming (FAO website, opens in a new tab)</a></p>
```

> "`target="_blank"` opens the link in a **new tab**, so our page stays open behind it. Use it only for other people's sites, and **say so** in the link words ('opens in a new tab'); a sudden new tab confuses people. `rel="noopener"` closes a back door: the new site gets no handle to change our page. New browsers do this by themselves, but old phones may not, so we always write it."

**Step 6: Back to the top.** In the footer, change the paragraph to:

```html
    <p>Tumaini Farmers Co-op · <a href="#top">Back to top</a></p>
```

> "`#top` is a special name: every browser understands it as 'the very top of the page', even with no `id`."

Test all the links with the mouse. Then ask: "Which links are absolute, which are relative, which jump on the same page?" (Absolute: FAO. Relative: `eggs.html`. Same page: `#prices`, `#calculator`, `#contact`, `#top`. Special: `tel:` and `mailto:`.)

### Hands-on 2: Style every state (WB9)

First add the calculator's last two parts in `index.html`. After the kg box (`<input type="number" id="kg" ...>`) and **before** the Calculate button, add a tick box:

```html
    <p class="tick-row">
      <input type="checkbox" id="delivery" class="tick">
      <label for="delivery">Deliver to my village (+100)</label>
    </p>
```

After `<p id="answer">Total: 0</p>`, add a button that is not ready yet:

```html
    <button id="order-button" disabled>Order online (coming soon)</button>
```

Make the tick box do something real. In `script.js`, replace the click function so the whole file is:

```javascript
// Tumaini Farmers Co-op: the electricity

let button = document.getElementById("calc-button");

button.addEventListener("click", function () {
  let price = Number(document.getElementById("product").value);
  let kg = Number(document.getElementById("kg").value);
  let total = price * kg;
  console.log("Price " + price + " x " + kg + " kg = " + total);
  if (document.getElementById("delivery").checked) {
    total = total + 100;
    console.log("Delivery + 100 = " + total);
  }
  document.getElementById("answer").textContent = "Total: " + total;
});
```

> "`.checked` is `true` when the box is ticked, like a `bool` in Python. A tick box that does nothing would be a broken promise, so we make it add the delivery price. 100 is an example: use your own delivery price."

Save, refresh, test: **Beans**, `3` kg, tick the box, **Calculate** → `Total: 460`. Untick → `Total: 360`.

Now the paint. Add each rule at the **end** of `style.css`, one step at a time. After each step: save, switch, refresh, and **test it**.

**Step 1: The menu strip.**

```css
/* ===== Session 6: links, states and cursors ===== */

/* The menu of jump links */
nav {
  background-color: #e8f5e9;
  text-align: center;
  padding: 8px;
}

nav a {
  display: inline-block;
  margin: 4px 8px;
  padding: 8px 12px;
}
```

> "`padding` on the links makes them **bigger targets**: easier for a thumb on a phone."

**Step 2: Visited, hover and active links.**

```css
/* Links: visited, hover, active (keep this order) */
a:visited {
  color: #6a1b9a;
}

a:hover {
  background-color: #fff3c4;
}

a:active {
  color: #b71c1c;
}

footer a,
footer a:visited {
  color: white;
}

footer a:hover {
  color: #222222;
}
```

Test:
- **Visited:** click **Eggs**, then **Back to the home page**. The Eggs link is now purple: "you have been there".
- **Hover:** rest the mouse on any link, do not click. A light yellow background appears.
- **Active:** press and **hold** the mouse button on a link. While you hold, it turns red. Move the mouse away before you let go, so the link does not open.

> "The order matters. Remember **LoVe HAte**: **L**ink, **V**isited, **H**over, **A**ctive. If `:visited` comes after `:hover`, the hover colour may never show on visited links. For privacy, browsers only let `:visited` change **colours**, so other websites cannot find out which pages you have opened."

**Step 3: Focus, the ring for the keyboard.**

```css
/* Focus: the ring that shows where the keyboard is */
a:focus-visible,
button:focus-visible,
select:focus-visible,
input:focus-visible {
  outline: 3px solid #0d47a1;
  outline-offset: 3px;
}

footer a:focus-visible {
  outline-color: white;
}
```

Test: click once on an empty part of the page. Now press **Tab** again and again. A thick dark blue ring jumps from link to link, then to the drop-down, the kg box, the tick box and the button. Press **Shift+Tab** to go back.

> "`:focus-visible` means: 'show the ring when the person **needs** it'. When you **click** a button with the mouse, you already know where you are, so the browser does not show the ring. When you use **Tab**, it does. And in a **text box** it always shows, because you are about to type there: look for the blinking **caret** too. The dark blue ring stands out on the cream page and outside the green button. In the dark footer we make it white, so it is still easy to see."

**Step 4: Pressing a button.**

```css
/* The drop-down list can be clicked, so promise it with the hand */
select {
  cursor: pointer;
}

/* Button being pressed: it moves down a little */
button:active {
  background-color: #0b3d0f;
  transform: translateY(2px);
}
```

Test: press and hold **Calculate**. It goes darker and moves down 2 dots, like a real bell push. Let go: it comes back.

> "`transform: translateY(2px)` moves it down 2 pixels without moving anything else on the page. Small, but the hand feels it."

**Step 5: A disabled button.**

```css
/* A button that cannot be used yet: grey, no hand, no movement */
button:disabled {
  background-color: #cccccc;
  color: #555555;
  cursor: not-allowed;
  transform: none;
}
```

Test: rest the mouse on **Order online (coming soon)**. It stays grey and the cursor is a circle with a line across: "not allowed". Click it: nothing happens. Press **Tab** through the page: the ring **skips** it.

> "This rule must come **after** `button:hover` and `button:active`, so it wins. Otherwise a grey button would turn green under the mouse and make a false promise. Always say **why** a button is disabled, here with the words 'coming soon'. A grey button with no reason makes people think the page is broken."

**Step 6: A checked tick box.**

```css
/* The tick box and its words */
.tick-row label {
  display: inline;
  margin-left: 8px;
  cursor: pointer;
}

.tick {
  width: 24px;
  height: 24px;
  vertical-align: middle;
  accent-color: #2e7d32;
  cursor: pointer;
}

.tick:checked + label {
  color: #2e7d32;
  text-decoration: underline;
}
```

Test: click the words "Deliver to my village". The box ticks (because the `label` is joined to the box by `for="delivery"`), and the words turn green and underlined. Click again: back to normal.

> "`:checked` means 'the box is ticked'. The `+` means 'the thing **right after** it'. So `.tick:checked + label` says: 'the label right after a ticked box'. `accent-color` paints the tick in our green. A bigger box (24 by 24) is easier to hit with a thumb."

Your page and `style.css` should now match part 7 of the [Farm Site Build Card](../handouts/farm-site-build-card.md).

### Hands-on 3: Cursor promises and two bad examples (WB10)

**Step 1: The cursor gallery.** Copy `cursors.html` from the USB stick into `farm-site` (or type it):

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Cursor promises</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      font-size: 20px;
      background-color: #fdf8ec;
      padding: 16px;
    }
    .box {
      border: 2px solid #333333;
      border-radius: 8px;
      padding: 16px;
      margin: 12px 0;
      background-color: white;
    }
    .pointer { cursor: pointer; }
    .text { cursor: text; }
    .not-allowed { cursor: not-allowed; }
    .wait { cursor: wait; }
    .grab { cursor: grab; }
    .grab:active { cursor: grabbing; }
    .default { cursor: default; }
  </style>
</head>
<body>
  <h1>Cursor promises</h1>
  <p>Move the mouse slowly over each box. Watch the cursor change.</p>
  <p>These boxes only show the shapes. On a real page, every shape must keep its promise.</p>
  <div class="box pointer">pointer: "Click me and something happens."</div>
  <div class="box text">text: "You can type or select words here."</div>
  <div class="box not-allowed">not-allowed: "This will not work now."</div>
  <div class="box wait">wait: "I am busy. Please wait."</div>
  <div class="box grab">grab: "Hold the button down and drag me."</div>
  <div class="box default">default (the arrow): "Nothing special here."</div>
</body>
</html>
```

Open it (double-click). Move the mouse slowly over each box. The Navigator says each promise aloud. On the **grab** box, press and hold: the open hand closes (`grabbing`). The shapes look a little different on Windows, Linux and Mac, but the promise is the same.

> "`<style>` inside the page is CSS written straight into the HTML file. It is fine for a small practice page. For a real site, keep the paint in `style.css`."

**Step 2: Find the cursors on our own page.** Go back to `index.html`. Move the mouse over: a link (hand), the drop-down (hand, from our new rule), the kg box (I-beam: the browser gives it by itself), the Calculate button (hand, from session 5), the grey button (not allowed), plain text (I-beam: "you can select these words"), and empty space (arrow).

**Step 3: The wait cursor.** Press **F12** → **Console**. Type and press Enter:

```javascript
document.body.style.cursor = "wait";
```

Move the mouse over the page: it says "busy". Now put it back:

```javascript
document.body.style.cursor = "";
```

> "A real site shows 'wait' while it is really working, for example while it sends an order, and takes it away the moment it finishes. A wait cursor that never stops is another broken promise."

**Step 4: Bad example 1, a fake hand.** At the end of `style.css`, add for a moment:

```css
.note {
  cursor: pointer;
}
```

Save, refresh, move the mouse over "Example prices only...". The hand appears instead of the I-beam. Click. Nothing happens. Ask: "How do you feel?" (Confused; I think the page is broken.) "That is a **lie**. Delete these lines now." Save, refresh.

**Step 5: Bad example 2, a hidden focus ring.** At the end of `style.css`, add for a moment:

```css
button:focus-visible {
  outline: none;
}
```

Save, refresh. Put the mouse away and press **Tab** until you reach the Calculate button. Where are you? You cannot tell. Press **Enter**: something happens, but you did not know where you were. "This is what many websites do to keyboard users. Delete these lines now." Save, refresh, and check the ring is back.

### Hands-on 4: The mouse and keyboard test

Each group tests its own page first, then swaps laptops with another group and tests theirs. Fill in the tick sheet:

**Mouse test**

| # | Do this | You should see | Tick |
|---|---|---|---|
| 1 | Rest the mouse on a link, then on Calculate | Yellow behind the link; the button gets darker; hand cursor | |
| 2 | Press and hold Calculate | It goes darker and moves down | |
| 3 | Click Eggs, then come back | Eggs link is purple (visited) | |
| 4 | Rest the mouse on the grey button and click it | Not-allowed cursor; nothing happens | |
| 5 | Click the words "Deliver to my village" | The box ticks; the words go green and underlined | |
| 6 | Click in the kg box | Blinking caret, I-beam cursor, blue ring | |
| 7 | Click Prices, Calculator, Contact, Back to top | The page jumps to the right place | |
| 8 | Move over all plain text and pictures | No hand anywhere that does nothing | |

**Keyboard-only test** (turn the mouse over or put it in a bag; do not touch the touchpad)

| # | Do this | You should see | Tick |
|---|---|---|---|
| 1 | Click the address bar once, then press **Tab** until the ring is on the page | The ring is on the first link, "Prices" | |
| 2 | **Tab** to "Calculator", press **Enter** | The page jumps to the calculator | |
| 3 | **Tab** to the drop-down, press **↓** (Down arrow) to choose Beans (on a Mac the list opens: press ↓ then **Enter**) | The ring is on the drop-down and "Beans" shows | |
| 4 | **Tab** to the kg box, delete the number with **Backspace**, type `3` | Caret and ring in the box | |
| 5 | **Tab** to the tick box, press **Space** | It ticks; the words go green | |
| 6 | **Tab** to Calculate, press **Enter** (or Space) | `Total: 460` | |
| 7 | Press **Tab** again | The ring skips the grey button and goes to the phone link | |
| 8 | **Shift+Tab** back one step | The ring goes back to Calculate | |
| 9 | **Tab** to "Back to top" (white ring in the dark footer), press **Enter** | The page goes to the top | |
| 10 | At every step: could you always see where you were? | Yes, always | |

> On a Mac with Safari, **Tab** may skip links. Press **Option+Tab** instead, or use Chrome or Firefox.

Keys to remember: **Tab** = next, **Shift+Tab** = back, **Enter** = follow a link or press a button, **Space** = press a button or tick a box, **arrows** = change a choice in a list.

Finish: each group writes on the board one thing another group's page did well and one state that was missing or unclear.

## Paper fallback (no power or no laptops)

1. **The human button (states).** One learner is the BUTTON and holds 4 cards, drawn by the group: a green button (normal), a darker green button (hover), a darker button drawn lower (active), a grey button with "coming soon" (disabled). Another learner is the MOUSE: a hand moving slowly towards the button. When the hand **hovers** above, BUTTON shows the hover card. When the hand **presses**, the active card. If the trainer says "disabled", BUTTON shows the grey card and does nothing, whatever the hand does.
2. **The torch walk (focus and the keyboard).** Put the big drawing of the co-op page on the wall. Learners stick numbered notes on every link, box and button in the order Tab would visit them (top to bottom, left to right). Cross out the grey "Order online" button: Tab skips it. One learner holds a torch: that is the focus ring. Another learner says "Tab", "Shift+Tab", "Enter", "Space", and the torch moves to the next number, back, or "presses" it. Then switch the torch off and try again: "Where are we now?" Nobody knows. That is a page with `outline: none`.
3. **Promise cards (cursors).** Draw the 5 cursor shapes on cards (hand, I-beam, circle with a line, hourglass, open hand). The trainer holds one up; learners shout its promise. Then the trainer points to things in the room: "Should the light switch get a hand? The wall? The door handle? The broken tap?" (The broken tap gets "not allowed".)
4. **Link sorting.** On strips: `https://www.fao.org`, `eggs.html`, `#prices`, `tel:+254700000000`, `mailto:orders@tumaini.example`, `#top`. Groups sort them into: ANOTHER SITE (absolute) · OUR OWN SITE (relative) · SAME PAGE (`#`) · PHONE · EMAIL.

## Check for understanding

1. **What is the difference between hover and focus?**
   Hover: the mouse is resting on it. Focus: it is selected for the keyboard (the ring after Tab, or the blinking caret in a text box).
2. **Which CSS state is "being pressed right now"?**
   `:active`.
3. **Why do we use `:focus-visible` and never delete the focus ring?**
   Keyboard users need the ring to see where they are. `:focus-visible` shows it when it is needed (Tab, text boxes) and hides it after a mouse click on a button.
4. **A link has `href="#contact"`. Where does it go?**
   To the part of the same page with `id="contact"`.
5. **Absolute or relative: `https://www.fao.org` and `eggs.html`?**
   `https://www.fao.org` is absolute (full address with the domain). `eggs.html` is relative (in the same folder as this page).
6. **What does `tel:` do on a phone? What does `mailto:` do?**
   `tel:` opens the dialler with the number ready. `mailto:` opens the email app with the address filled in.
7. **What do `target="_blank"` and `rel="noopener"` do?**
   `target="_blank"` opens the link in a new tab. `rel="noopener"` stops the new page from reaching back to change our page.
8. **A designer puts `cursor: pointer` on a heading that does nothing. What is wrong?**
   The hand promises "click me and something happens". Nothing happens, so the page lies and people stop trusting it.
9. **The grey "Order online" button: which state, which cursor, and what does Tab do?**
   Disabled; `not-allowed`; Tab skips it.
10. **Which keys press a button? Which key ticks a box?**
    Enter or Space presses a button. Space ticks a box.

## Practice / homework

- Do the keyboard-only test on 3 websites you use (a laptop at a cyber café, a school, or at home). Write down: could you see the focus ring all the time? Did any site fail?
- On your phone, find one `tel:` link on a real site (a bank, a clinic, a bus company). Tap it: does the dialler open? (Press back; you do not need to call.)
- Add a jump link to "What we sell" in your `<nav>`. Remember the `id`.
- Draw 3 things in your home or market that "promise" what to do (a door handle, a tap, a switch). Which ones keep their promise? Which are broken?
- No computer: draw your page's buttons in all six states on paper, with the CSS state name under each one.

## Trainer tips

- **Test with the keyboard every time**, not only with the mouse. Make the Checker hold the mouse in the air during Hands-on 4.
- **Phones have no hover.** A finger cannot rest above the screen. Never hide important information so it only shows on hover. The focus and active states still matter on phones.
- **Visited link stays blue?** Some browsers forget visited links in private windows, and new Chrome only remembers a link as visited if you clicked it from the same site. Click Eggs from the page itself, not by typing the address. If it still stays blue, move on: the rule is right.
- **The ring does not show after a mouse click on a button.** That is correct: it is `:focus-visible`, not `:focus`. Use Tab to see it.
- **A state does not work:** check the colon (`button:hover`, no space before the colon), the rule order (disabled last, LoVe HAte for links), and that the rule is in `style.css`, which is saved.
- **The tick does not change the words:** the `<label>` must come **right after** the `<input>` for the `+` to work, and `for="delivery"` must match `id="delivery"`.
- **Phone numbers:** use the co-op's real number only if the co-op agrees it can be public on the internet. A web page can be seen by anyone. The same goes for the email address.
- **Learners who finish early:** add a `:hover` and `:focus-visible` style for `select` and the kg box (for example a green border); add a second disabled control with the words explaining why; try `cursor: help` on an `<abbr title="kilogram">kg</abbr>`.
- **Link to topic 01:** learners met cursor shapes when they learned the mouse. Now they know who sets them: the person who writes the CSS.
- End with a USB backup of `farm-site`.
