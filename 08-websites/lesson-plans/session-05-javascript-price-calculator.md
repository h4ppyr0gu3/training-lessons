# Session 5: JavaScript, the Price Calculator

**Time:** 90 minutes · **Computer needed:** Yes · **Internet:** Not needed · **Handouts:** [Web Page Cheat Sheet](../handouts/web-page-cheat-sheet.md), [Farm Site Build Card](../handouts/farm-site-build-card.md)

## Objectives

Outcomes from the plan: **WB5, WB6** (see the [overview](00-overview.md#1-outcomes)).

By the end, learners can:
- Explain JavaScript as the **electricity** of the house: things happen when you click. (WB5)
- Add a `script.js` file to the page. (WB5)
- Give an HTML part an `id` and find it from JavaScript with `document.getElementById`. (WB5)
- Make a button do something with `addEventListener("click", ...)`. (WB5)
- Build a price calculator: price per kg × kg = total. (WB5)
- Use the **Console** (F12) to see messages and read errors. (WB6)

## Materials

- Laptops with each group's `farm-site` folder from session 4.
- Printed [Farm Site Build Card](../handouts/farm-site-build-card.md) (session 5 = the finished site).
- Python cheat sheet from topic 02 (to compare).
- For the role-play: a torch or a bell, cards labelled `BUTTON`, `PRICE BOX`, `KG BOX`, `ANSWER BOARD`, a small chalkboard or paper for the answer board, a calculator or phone calculator.

## Timed plan

| Time | Activity |
|---|---|
| 0-8 min | Warm-up: the switch and the bulb |
| 8-20 min | Hands-on 1: first script: a button that changes words |
| 20-30 min | Role-play: the calculator as people |
| 30-55 min | Hands-on 2: the price calculator |
| 55-70 min | Hands-on 3: the Console and a bug hunt |
| 70-80 min | Groups change prices and products to their own |
| 80-90 min | Check for understanding, homework, USB backup |

## Trainer script

**Warm-up:**

> "Our house has walls (HTML) and paint (CSS). Now we bring **electricity**. When you press a switch, the bulb lights. Nothing happens until someone presses the switch. Then the wire carries the message to the bulb.
>
> **JavaScript** is the electricity of a web page. It waits. When someone **clicks** a button, it runs a few instructions: read the numbers, do the sum, show the answer.
>
> You already know programming from Python. JavaScript is a different language, but the ideas are the same: variables, sums, if. Only the spelling is different. JavaScript is not the same as Java; the names are just similar."

**How JavaScript finds things:**

> "To change something on the page, JavaScript must find it first. We give that part an **id**: a unique name, like a house number in the village. Only one house has number 12. In HTML we write `id="answer"`. In JavaScript we say `document.getElementById("answer")`: 'in this page, find the thing called answer'. The two names must match **exactly**, small and capital letters too."

**Listening for the click:**

> "`addEventListener("click", ...)` means: 'listen; when this button is clicked, do these steps'. It is like telling the shop boy: 'when a customer rings the bell, bring the price list'. He waits until the bell rings."

## Hands-on activity (step by step)

Roles: Driver, Navigator, Checker. Swap after each part.

**Hands-on 1: The first switch**

1. In `index.html`, inside `<main>`, before the Contact heading, add:

```html
    <h2>Price calculator</h2>
    <button id="calc-button">Calculate</button>
    <p id="answer">Total: 0</p>
```

2. Just before `</body>` (after the footer), add:

```html
  <script src="script.js"></script>
```

> "We put the script at the **bottom**, so the walls are built before the electrician comes. If the script runs first, the button does not exist yet."

3. Make a new file `script.js` in `farm-site`:

```javascript
// Tumaini Farmers Co-op: the electricity

let button = document.getElementById("calc-button");

button.addEventListener("click", function () {
  document.getElementById("answer").textContent = "The button works!";
});
```

4. Save all files. Switch, refresh. Click **Calculate**. The words change to "The button works!"

Explain line by line:
- `//` is a note for people (like `#` in Python).
- `let button = ...` makes a variable (a labelled tin), like `button = ...` in Python.
- `textContent` is the words inside that part of the page. We put new words in.
- Each instruction ends with `;`.

**Hands-on 2: The price calculator**

1. In `index.html`, change the calculator part so it has a product choice and a kg box:

```html
    <h2>Price calculator</h2>
    <label for="product">Product</label>
    <select id="product">
      <option value="50">Maize</option>
      <option value="120">Beans</option>
      <option value="80">Tomatoes</option>
    </select>
    <label for="kg">How many kg?</label>
    <input type="number" id="kg" min="0" value="1">
    <button id="calc-button">Calculate</button>
    <p id="answer">Total: 0</p>
```

> "`<select>` makes a drop-down list. Each `<option>` has a `value`: the price per kg that the computer uses. The words between the tags are what the person sees. `<label for="kg">` is the name written next to a box; `for` must match the box's `id`. Then tapping the label also selects the box, which helps on phones and for screen readers. `<input type="number">` makes a box where a phone shows the number keypad."

Use the **same prices** as in your price table.

2. Replace everything in `script.js` with:

```javascript
// Tumaini Farmers Co-op: the electricity

let button = document.getElementById("calc-button");

button.addEventListener("click", function () {
  let price = Number(document.getElementById("product").value);
  let kg = Number(document.getElementById("kg").value);
  let total = price * kg;
  document.getElementById("answer").textContent = "Total: " + total;
  console.log("Price " + price + " x " + kg + " kg = " + total);
});
```

3. Save, switch, refresh. Choose **Beans**, type `3`, click **Calculate**. It shows `Total: 360`.
4. Try Maize, 10 kg → `Total: 500`. Tomatoes, 2.5 kg → `Total: 200`.

Explain:
- `.value` reads what is chosen or typed.
- `Number(...)` turns text into a number. "Remember Python's `int()`? A box on a web page always gives **text**, like `input()` in Python. Without `Number`, `"50" * "2"` still works in JavaScript, but `"50" + "2"` gives `"502"`. To be safe, always turn it into a number first."
- `*` multiplies, as in Python.
- `"Total: " + total` joins words and the number into one sentence.

5. Add the CSS for the new parts. At the end of `style.css` add:

```css
label {
  display: block;
  margin-top: 12px;
  font-weight: bold;
}

select, input, button {
  font-size: 18px;
  padding: 10px;
  margin-top: 4px;
}

button {
  display: block;
  margin-top: 16px;
  background-color: #2e7d32;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

button:hover {
  background-color: #1b5e20;
}

#answer {
  font-size: 22px;
  font-weight: bold;
}
```

> "`#answer` with a `#` paints the one thing with `id="answer"`. A dot `.` is for a class, a `#` is for an id. `button:hover` is the colour when the mouse is over the button. Big buttons are easier to tap on a phone."

Save, refresh. Your site now matches the finished [Farm Site Build Card](../handouts/farm-site-build-card.md).

**Hands-on 3: The Console and a bug hunt**

1. Press **F12** and click the **Console** tab.
2. Click **Calculate**. The Console shows the line from `console.log`, for example `Price 120 x 3 kg = 360`. "`console.log` is like Python's `print`, but it prints into this hidden panel. Programmers use it to check what is happening."
3. Type in the Console: `5 * 120` and press Enter. It answers `600`. The Console is also a calculator that speaks JavaScript.
4. **Make a bug on purpose.** In `script.js`, change `"calc-button"` to `"calc-buton"` (one `t`). Save, refresh.
5. Look at the Console: a red error appears, something like `Cannot read properties of null (reading 'addEventListener')` (Firefox: `button is null`), with `script.js:5` (line 5). "The computer says: I looked for `calc-buton` and found **nothing** (`null`). On line 5 I could not connect the switch to nothing."
6. Fix the spelling, save, refresh. The error is gone and the button works.

More bugs to try (one at a time, then fix):

| Bug | What you see | Fix |
|---|---|---|
| In HTML change `id="answer"` to `id="Answer"` | Console error, the answer does not change | Ids must match exactly, small letters |
| Remove the `<script src="script.js"></script>` line | Nothing happens, no error | The electricity is not connected; put it back |
| Remove `Number(` and its `)` around the kg line, type `2` and choose Maize | Still `100`; JavaScript turns text into a number for `*`. Then change `*` to `+`: shows `502` | Keep `Number()` so the sum is always right |
| Remove the last `});` | Console: `Unexpected end of input` | Every `(` and `{` needs its partner |

## Role-play: the calculator as people (no computer needed)

Four learners stand in a line with cards: `PRICE BOX` (holds a paper with a price, e.g. 120), `KG BOX` (holds a paper with a number, e.g. 3), `ANSWER BOARD` (holds the chalkboard), and the `JAVASCRIPT` worker (holds the phone calculator). A fifth learner is `BUTTON` with the bell.

1. The trainer reads the script slowly, line by line. The JAVASCRIPT worker does only what is read, nothing more.
2. Nothing happens until the BUTTON rings the bell. ("addEventListener: wait for the click.")
3. Bell! "`let price = Number(... product ...)`": JAVASCRIPT walks to PRICE BOX, reads 120, writes it on hand: price = 120.
4. "`let kg = ...`": walks to KG BOX, reads 3.
5. "`let total = price * kg`": uses the calculator: 360.
6. "`answer.textContent = "Total: " + total`": writes `Total: 360` on the ANSWER BOARD and shows the class.
7. Second round with a bug: the trainer says "find `answr`". JAVASCRIPT looks for a card called `answr`, finds nobody, stops and raises a hand: "Error on line 9!"

## Check for understanding

1. **In the house picture, what is JavaScript?**
   The electricity: things happen when you click.
2. **Why do we write `id="kg"` in HTML?**
   So JavaScript can find that one box with `document.getElementById("kg")`.
3. **What does `addEventListener("click", ...)` do?**
   It waits, and when the button is clicked it runs the steps inside.
4. **Why do we use `Number(...)`?**
   What you type in a box is text. `Number` turns it into a number so the maths is right.
5. **The button does nothing. Where do you look first?**
   F12 → Console, read the red error and the line number.
6. **What is the JavaScript version of Python's `print`?**
   `console.log(...)`.
7. **Beans cost 120 per kg in our example. What should 4 kg show?**
   `Total: 480`.

## Practice / homework

- Add a fourth product to the `<select>` (for example eggs by the tray, or groundnuts) with your local price. Also add it to the price table.
- Hard: show a message if the kg is 0 or empty. Add before the `total` line:
  ```javascript
  if (kg <= 0) {
    document.getElementById("answer").textContent = "Please type how many kg.";
    return;
  }
  ```
  (`if` works like in Python, but uses `( )` and `{ }` instead of `:` and indentation. `return` stops the steps here.)
- Paper: write the steps of the calculator as a recipe in your own language, like in topic 02.

## Trainer tips

- The commonest error by far is an `id` mismatch. Teach learners to copy-paste ids between files instead of retyping.
- If learners mix Python and JavaScript (`print` instead of `console.log`, `:` instead of `{`), praise the link: "Yes, same idea, different spelling."
- JavaScript runs **in the browser**, on the visitor's own phone or laptop. The server is not involved. This matters in session 7: the calculator works even on a static site.
- The prices in the `<option value="...">` must be numbers only: no currency signs, no commas.
- Learners who finish early: add a second button "Clear" that sets the kg box back to 1 and the answer to `Total: 0`.
