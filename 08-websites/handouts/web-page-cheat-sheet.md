# Web Page Cheat Sheet

## The house

| Part | Language | Like... | File |
|---|---|---|---|
| Walls and rooms | **HTML** | Building the house | `index.html` |
| Paint and decoration | **CSS** | Painting and curtains | `style.css` |
| Electricity | **JavaScript** | Press the switch, the light comes on | `script.js` |

**Save (Ctrl+S) → switch (Alt+Tab) → refresh (F5).**

## When you type a web address: 5 steps

1. **DNS**: find the number (IP) for the name. Like the phonebook.
2. **Connect**: go to that IP, door (port) 443 for `https`, 80 for `http`.
3. **Request**: "GET /prices": please give me this page.
4. **Response**: "200 OK" and the file.
5. **Draw**: the browser builds the page, and asks for the pictures, CSS and JavaScript too.

## Parts of a web address (URL)

```
https://shop.example.com/maize/prices?size=10kg&day=tuesday
\_____/ \______________/\___________/ \____________________/
  how       domain          path            query
```

| Part | Means |
|---|---|
| `https://` | How to talk. `s` = sealed (secure). Look for the padlock |
| `shop.example.com` | The name. DNS turns it into an IP address |
| `:8000` (sometimes) | The port, the door number |
| `/maize/prices` | Which page inside the site |
| `?size=10kg&day=tuesday` | Extra questions. Starts with `?`, joined with `&` |

## HTML tags

Most tags come in pairs: `<p>` opens, `</p>` closes.

| Tag | What it is |
|---|---|
| `<!DOCTYPE html>` | First line: "this is a modern web page" |
| `<html lang="en">` ... `</html>` | The whole page. `lang` = language (`sw` Kiswahili, `en` English...) |
| `<head>` ... `</head>` | Hidden information (title, links to CSS) |
| `<meta charset="UTF-8">` | Show all letters correctly |
| `<meta name="viewport" content="width=device-width, initial-scale=1">` | Fit phone screens |
| `<title>` ... `</title>` | Words on the browser tab |
| `<link rel="stylesheet" href="style.css">` | Use this paint file |
| `<body>` ... `</body>` | Everything people see |
| `<header>`, `<main>`, `<footer>` | Top part, main part, bottom part |
| `<h1>` ... `<h6>` | Headings, big to small. One `h1` per page |
| `<p>` | Paragraph |
| `<ul>` + `<li>` | List with dots |
| `<ol>` + `<li>` | List with numbers |
| `<img src="images/maize.jpg" alt="Maize field">` | Picture. No closing tag. Always write `alt` |
| `<a href="eggs.html">Our eggs</a>` | Link. `href` = where it goes (see Links below) |
| `<nav>` | The menu of links |
| `<table>`, `<tr>`, `<th>`, `<td>` | Table, row, heading cell, data cell |
| `<div class="...">` | A plain box |
| `<label for="kg">`, `<input id="kg">` | Label and a box to type in |
| `<select>` + `<option value="50">` | Drop-down list |
| `<input type="checkbox" id="delivery">` | Tick box |
| `<button disabled>` | A button that cannot be used now (grey) |
| `<button id="...">` | Button |
| `<form action="/order" method="post">` | A form that sends data to the server |
| `<script src="script.js"></script>` | Use this JavaScript file. Put it just before `</body>` |

## CSS

```css
h2 {
  color: green;
}
```
**Who** `{` **what**`:` **how**`;` `}`

| Who (selector) | Means |
|---|---|
| `h1` | All `<h1>` |
| `.note` | Things with `class="note"` (dot) |
| `#answer` | The one thing with `id="answer"` (hash) |
| `th, td` | Both (comma = and) |
| `button:hover` | Button when the mouse is over it |
| `.tick:checked + label` | The label right after a ticked box (`+` = right after) |

| Property | Example | Does |
|---|---|---|
| `color` | `color: white;` | Letter colour (spelled `color`) |
| `background-color` | `background-color: #2e7d32;` | Background colour |
| `font-family` | `font-family: Arial, sans-serif;` | Letter style |
| `font-size` | `font-size: 18px;` | Letter size |
| `font-weight` | `font-weight: bold;` | Thick letters |
| `text-align` | `text-align: center;` | left / center / right |
| `padding` | `padding: 16px;` | Space **inside** the box |
| `margin` | `margin: 0 auto;` | Space **outside** the box (`0 auto` = centre) |
| `border` | `border: 1px solid #999999;` | A line around |
| `border-radius` | `border-radius: 8px;` | Round corners |
| `max-width` | `max-width: 100%;` | Never wider than this |
| `overflow-x` | `overflow-x: auto;` | Slide sideways if too wide |

Colours: `white`, `black`, `green` or codes: `#2e7d32` green, `#f9a825` yellow, `#1565c0` blue, `#fdf8ec` cream, `#333333` dark grey.

## Links

| Kind | Example | Goes to |
|---|---|---|
| Absolute (another site) | `<a href="https://www.fao.org">FAO</a>` | The full address, with `https://` and the domain |
| Relative (our own site) | `<a href="eggs.html">Eggs</a>` | A file in the same folder as this page |
| Same page | `<a href="#prices">Prices</a>` | The part with `id="prices"`. `#top` = the top |
| Phone | `<a href="tel:+254700000000">0700 000 000</a>` | Opens the dialler. Country code, no spaces in `href` |
| Email | `<a href="mailto:orders@tumaini.example">Email us</a>` | Opens the email app |
| New tab | `<a href="https://www.fao.org" target="_blank" rel="noopener">FAO (opens in a new tab)</a>` | Only for other sites. Say "new tab" in the words |

## States (how a thing shows what is happening)

| State | Means | CSS |
|---|---|---|
| Hover | The mouse rests on it | `a:hover`, `button:hover` |
| Focus | Selected for the keyboard: the ring after **Tab**, the blinking caret in a box | `button:focus-visible` |
| Active | Being pressed right now | `button:active` |
| Visited | A link you already opened (only colours can change) | `a:visited` |
| Disabled | Grey, cannot be used now. Say why | `button:disabled` |
| Checked | A tick box that is ticked | `input:checked` |

Order for links: **LoVe HAte**: `a`, `a:visited`, `a:hover`, `a:active`. Put `:disabled` after `:hover` and `:active`.

**Never** write `outline: none` on focus. Keyboard users need the ring.

## Cursors are promises

| CSS | Shape | Promise |
|---|---|---|
| `cursor: pointer;` | Hand | "Click me and something happens" |
| `cursor: text;` | I-beam (tall thin line) | "You can type or select words here" |
| `cursor: not-allowed;` | Circle with a line across | "This will not work now" |
| `cursor: wait;` | Spinning circle or hourglass | "I am busy, wait" |
| `cursor: grab;` | Open hand | "Hold and drag me" |

Never put a hand on something that does nothing.

## Keyboard only

**Tab** next · **Shift+Tab** back · **Enter** follow a link or press a button · **Space** press a button or tick a box · **↑ ↓** change a choice in a list

## JavaScript

```javascript
let button = document.getElementById("calc-button");   // find a thing by its id

button.addEventListener("click", function () {         // when clicked, do this
  let kg = Number(document.getElementById("kg").value); // read a box, make it a number
  document.getElementById("answer").textContent = "Total: " + kg * 50; // show words
  console.log(kg);                                       // print to the Console (F12)
});
```

| JavaScript | Python |
|---|---|
| `let x = 5;` | `x = 5` |
| `console.log(x);` | `print(x)` |
| `Number("5")` | `int("5")` or `float("5")` |
| `if (x > 0) { ... }` | `if x > 0:` |
| `// note` | `# note` |

## Developer tools (F12)

| Tab | Use it to |
|---|---|
| **Elements** / **Inspector** | See the HTML; right-click any part → **Inspect** |
| **Styles** / **Rules** | Try CSS changes live (not saved!) |
| **Console** | See errors (red) with line numbers, and `console.log` messages |
| **Network** | See every file, its **status** and size. Throttling = test a slow network |
| **Ctrl+Shift+M** | Phone-size view |
| **Ctrl+U** | See the page source |

## Status codes

| Code | Means |
|---|---|
| **200** | OK, here it is |
| **304** | Not changed, use your saved copy |
| **404** | Not found (wrong address or file name) |
| **405** | Wrong method (GET where only POST is allowed) |
| **500** | Server error (the server code has a problem) |

2xx = good · 4xx = the visitor asked wrong · 5xx = the server has a problem

## GET and POST

| | GET | POST |
|---|---|---|
| Like | A postcard: words on the outside | A sealed envelope handed in |
| Details go | In the address, after `?` | Inside the message body |
| Use for | Reading pages, searching | Sending forms that save things |

## Static and dynamic

| Static | Dynamic |
|---|---|
| Same files for everyone (notice board) | Server makes a page for each visitor (shopkeeper) |
| HTML, CSS, JavaScript only | Front end **+** back end |
| Cheap or free hosting | Needs a server that runs code |

**Back end** = server code (the shopkeeper) + database (the order book) + storage bucket (the store room for photos).

## Commands

| Do | Windows | Linux / Mac |
|---|---|---|
| Serve a folder | `py -m http.server 8000` | `python3 -m http.server 8000` |
| Let phones on the same Wi-Fi see it | add `--bind 0.0.0.0` | add `--bind 0.0.0.0` |
| Run the Flask app | `py app.py` | `python3 app.py` |
| Stop a server | **Ctrl+C** | **Ctrl+C** |
| Find my IP | `ipconfig` | `ip addr` (Mac: `ipconfig getifaddr en0`) |

Open: `http://localhost:8000` (this laptop) or `http://192.168.x.x:8000` (from a phone). **Stop the server when you finish.**

## Good pages

- Small pictures (resize to about 800 wide). Few files.
- Alt text on every picture. One `h1`, then `h2`s.
- Dark letters on a light background. Big letters, big buttons.
- A `<label>` for every box. The right `lang`.
- Use `https` and look for the padlock.
