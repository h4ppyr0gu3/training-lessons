# Farm Site Build Card

The web page of the **Tumaini Farmers Co-op**, built in sessions 2 to 6. Use it to check your work or to rescue a broken file. All prices are **examples only**: use your local prices.

## 1. The folder

```
Documents/
  farm-site/
    index.html      the walls and rooms (HTML)
    style.css       the paint and decoration (CSS)
    script.js       the electricity (JavaScript)
    eggs.html       a second page (session 3)
    cursors.html    a practice page of cursor shapes (session 6)
    images/
      maize.jpg     a small photo of maize or any crop
```

Rules: small letters, no spaces in file names, `index.html` is always the front page.

The rhythm: **Save (Ctrl+S) → switch (Alt+Tab) → refresh (F5).**

## 2. Checkpoints

| After session | You should have |
|---|---|
| 2 | `index.html` with a title, `<h1>`, and `<h2>` + `<p>` for "About us" and "Contact" |
| 3 | Picture, list, link(s), price table (code in part 3 below) |
| 4 | `style.css` linked; `header`, `main`, `footer`; viewport line; table inside `<div class="table-box">`; the CSS in part 5 **without** the rules from `label` to `#answer` |
| 5 | The calculator and `script.js`: the files in parts 4, 5 and 6 |
| 6 | Jump links, phone and email links, a tick box, a grey "coming soon" button, and a style for every state: the finished files in part 7 |

## 3. index.html after session 3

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

  <h2>About us</h2>
  <p>We are 30 farmers who sell together at the market. We grow maize, beans and vegetables.</p>
  <img src="images/maize.jpg" alt="Green maize plants growing in a field" width="400">

  <h2>What we sell</h2>
  <ul>
    <li>Maize</li>
    <li>Beans</li>
    <li>Tomatoes</li>
    <li><a href="eggs.html">Eggs</a></li>
  </ul>

  <h2>Prices</h2>
  <p>Example prices only. Use your local prices.</p>
  <table border="1">
    <tr>
      <th>Product</th>
      <th>Price per kg</th>
    </tr>
    <tr>
      <td>Maize</td>
      <td>50</td>
    </tr>
    <tr>
      <td>Beans</td>
      <td>120</td>
    </tr>
    <tr>
      <td>Tomatoes</td>
      <td>80</td>
    </tr>
  </table>

  <h2>Contact</h2>
  <p>Visit us at the Tuesday market, near the matatu stage.</p>
  <p><a href="https://www.fao.org">Learn more about farming (FAO website)</a></p>
</body>
</html>
```

## 4. index.html after session 5

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Tumaini Farmers Co-op</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header>
    <h1>Tumaini Farmers Co-op</h1>
    <p>Fresh food from our village farms.</p>
  </header>

  <main>
    <h2>About us</h2>
    <p>We are 30 farmers who sell together at the market. We grow maize, beans and vegetables.</p>
    <img src="images/maize.jpg" alt="Green maize plants growing in a field" width="400">

    <h2>What we sell</h2>
    <ul>
      <li>Maize</li>
      <li>Beans</li>
      <li>Tomatoes</li>
      <li><a href="eggs.html">Eggs</a></li>
    </ul>

    <h2>Prices</h2>
    <p class="note">Example prices only. Use your local prices.</p>
    <div class="table-box">
      <table>
        <tr>
          <th>Product</th>
          <th>Price per kg</th>
        </tr>
        <tr>
          <td>Maize</td>
          <td>50</td>
        </tr>
        <tr>
          <td>Beans</td>
          <td>120</td>
        </tr>
        <tr>
          <td>Tomatoes</td>
          <td>80</td>
        </tr>
      </table>
    </div>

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

    <h2>Contact</h2>
    <p>Visit us at the Tuesday market, near the matatu stage.</p>
    <p><a href="https://www.fao.org">Learn more about farming (FAO website)</a></p>
  </main>

  <footer>
    <p>Tumaini Farmers Co-op</p>
  </footer>

  <script src="script.js"></script>
</body>
</html>
```

## 5. style.css after session 5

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

## 6. script.js after session 5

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

## 7. The finished site (after session 6)

### index.html

New in session 6: `<nav>` with jump links, `id` on three headings, the tick box, the grey button, phone and email links, a new-tab link, and "Back to top".

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Tumaini Farmers Co-op</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header>
    <h1>Tumaini Farmers Co-op</h1>
    <p>Fresh food from our village farms.</p>
  </header>

  <nav>
    <a href="#prices">Prices</a>
    <a href="#calculator">Calculator</a>
    <a href="#contact">Contact</a>
  </nav>

  <main>
    <h2>About us</h2>
    <p>We are 30 farmers who sell together at the market. We grow maize, beans and vegetables.</p>
    <img src="images/maize.jpg" alt="Green maize plants growing in a field" width="400">

    <h2>What we sell</h2>
    <ul>
      <li>Maize</li>
      <li>Beans</li>
      <li>Tomatoes</li>
      <li><a href="eggs.html">Eggs</a></li>
    </ul>

    <h2 id="prices">Prices</h2>
    <p class="note">Example prices only. Use your local prices.</p>
    <div class="table-box">
      <table>
        <tr>
          <th>Product</th>
          <th>Price per kg</th>
        </tr>
        <tr>
          <td>Maize</td>
          <td>50</td>
        </tr>
        <tr>
          <td>Beans</td>
          <td>120</td>
        </tr>
        <tr>
          <td>Tomatoes</td>
          <td>80</td>
        </tr>
      </table>
    </div>

    <h2 id="calculator">Price calculator</h2>
    <label for="product">Product</label>
    <select id="product">
      <option value="50">Maize</option>
      <option value="120">Beans</option>
      <option value="80">Tomatoes</option>
    </select>
    <label for="kg">How many kg?</label>
    <input type="number" id="kg" min="0" value="1">
    <p class="tick-row">
      <input type="checkbox" id="delivery" class="tick">
      <label for="delivery">Deliver to my village (+100)</label>
    </p>
    <button id="calc-button">Calculate</button>
    <p id="answer">Total: 0</p>
    <button id="order-button" disabled>Order online (coming soon)</button>

    <h2 id="contact">Contact</h2>
    <p>Visit us at the Tuesday market, near the matatu stage.</p>
    <p>Call us: <a href="tel:+254700000000">0700 000 000</a></p>
    <p>Email us: <a href="mailto:orders@tumaini.example">orders@tumaini.example</a></p>
    <p><a href="https://www.fao.org" target="_blank" rel="noopener">Learn more about farming (FAO website, opens in a new tab)</a></p>
  </main>

  <footer>
    <p>Tumaini Farmers Co-op · <a href="#top">Back to top</a></p>
  </footer>

  <script src="script.js"></script>
</body>
</html>
```

### style.css

Keep everything in part 5, and add this at the **end**. The order matters: `:disabled` must come after `button:hover` and `button:active`.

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

/* The drop-down list can be clicked, so promise it with the hand */
select {
  cursor: pointer;
}

/* Button being pressed: it moves down a little */
button:active {
  background-color: #0b3d0f;
  transform: translateY(2px);
}

/* A button that cannot be used yet: grey, no hand, no movement */
button:disabled {
  background-color: #cccccc;
  color: #555555;
  cursor: not-allowed;
  transform: none;
}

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

### script.js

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

### eggs.html

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Eggs - Tumaini Farmers Co-op</title>
</head>
<body>
  <h1>Our eggs</h1>
  <p>Fresh eggs from village hens, every morning.</p>
  <p><a href="index.html">Back to the home page</a></p>
</body>
</html>
```

## 8. Test it

1. Double-click `index.html`. The page opens with no internet.
2. Choose **Beans**, type `3`, click **Calculate**. You should see `Total: 360`. Tick **Deliver to my village** and click again: `Total: 460`.
3. Put the mouse away. Press **Tab** through the page: a dark blue ring shows where you are, the grey button is skipped, **Enter** follows links and presses buttons, **Space** ticks the box.
4. Make the browser narrow, or press F12 then Ctrl+Shift+M: the picture and table fit a phone.
5. Serve it (session 7): open a terminal in `farm-site` and type `python -m http.server 8000` (Windows: `py -m http.server 8000`). Open `http://localhost:8000`.

## 9. Make it your own

- Change the name, the words, the products and the prices. Keep the `option value` prices the **same** as the table prices.
- Change the colours in `style.css` (the codes starting with `#`).
- Change `lang="en"` if you write in another language.
- Replace `maize.jpg` with your own small photo, and write new alt text.
- Put your co-op's real phone number and email in the `tel:` and `mailto:` links, only if the co-op agrees they can be public. Keep the country code in `tel:`.
