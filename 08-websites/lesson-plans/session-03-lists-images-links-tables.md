# Session 3: Lists, Images, Links and Tables

**Time:** 90 minutes · **Computer needed:** Yes · **Internet:** Not needed (one link needs internet to follow) · **Handouts:** [Web Page Cheat Sheet](../handouts/web-page-cheat-sheet.md), [Farm Site Build Card](../handouts/farm-site-build-card.md)

## Objectives

Outcomes from the plan: **WB3, WB11** (see the [overview](00-overview.md#1-outcomes)).

By the end, learners can:
- Add a list with `<ul>` and `<li>`. (WB3)
- Add a picture with `<img>`, and explain why `alt` text matters. (WB3)
- Add a link with `<a href="...">`, to another site and to another page in their own folder. (WB3, WB11: absolute and relative links)
- Build a price table with `<table>`, `<tr>`, `<th>` and `<td>`. (WB3)
- Keep files tidy: an `images` folder, small letters, no spaces in file names. (WB3)

## Materials

- Laptops with each group's `farm-site` folder from session 2.
- One photo per group, named `maize.jpg` (a crop, a field, the market). Learners take it on a phone and copy it by USB cable, Bluetooth or USB stick. Trainer brings spare photos on a USB stick.
- Printed [Farm Site Build Card](../handouts/farm-site-build-card.md).
- Flip chart with a drawn price table: Product | Price per kg, with 3 rows.
- Paper fallback: a big sheet of paper per group, scissors, glue or tape, old magazine pictures or drawings.

## Timed plan

| Time | Activity |
|---|---|
| 0-8 min | Warm-up: a shopping list, a shop sign, a price board |
| 8-25 min | Hands-on 1: a list of what we sell |
| 25-45 min | Hands-on 2: copy in the photo and add it with alt text |
| 45-55 min | Hands-on 3: links (another site, and our own second page) |
| 55-75 min | Hands-on 4: the price table |
| 75-82 min | Check for understanding |
| 82-90 min | Homework, back up `farm-site` to USB |

## Trainer script

**Warm-up:**

> "When you go to the market, what do you carry? A **list**: sugar, salt, soap. A list is many small things, one under the other. On a web page we make a list with two tags: `<ul>` is the whole list, the paper. `<li>` is each **list item**, each line.
>
> At the shop, there is a **price board** on the wall: product on one side, price on the other, in rows. That is a **table**.
>
> Next to the shop door there is a sign with a picture of a bag of maize. That is an **image**.
>
> And when someone at the bus stage says 'for maize, go to Mama Joy's shop', that is a **link**: it sends you to another place."

**Pictures and alt text:**

> "The picture is **not inside** the HTML file. The HTML only says where to find it, like a note saying 'the photo is in the box on the shelf'. The browser goes and gets it.
>
> We also write **alt text**: a few words saying what the picture shows. Why? Some people cannot see well and use a phone that **reads the page aloud**. Alt text is what it reads. And when the network is slow and the picture does not arrive, the alt text shows instead. It is like writing on a parcel what is inside."

**Tables:**

> "A table is rows and cells. `<table>` is the whole board. `<tr>` is one **row**. Inside a row, `<th>` is a **heading cell** (bold, at the top), `<td>` is a normal **data cell**. You already know this from spreadsheets: a row, cells across."

## Hands-on activity (step by step)

Roles: Driver, Navigator, Checker. Swap after each hands-on part. Open the `farm-site` folder in the editor and `index.html` in the browser, side by side if the screen is big enough.

**Hands-on 1: A list**

After the "About us" paragraph, add:

```html
  <h2>What we sell</h2>
  <ul>
    <li>Maize</li>
    <li>Beans</li>
    <li>Tomatoes</li>
    <li>Eggs</li>
  </ul>
```

Save, switch, refresh. Each item has a dot (a bullet) in front.

Try: change `<ul>` and `</ul>` to `<ol>` and `</ol>`. Save, switch, refresh. Now the items have numbers. "`ul` = list with dots (unordered). `ol` = list with numbers (ordered), good for steps, like a recipe." Change it back to `ul`.

**Hands-on 2: A picture**

1. In the file manager, open `farm-site`. Make a new folder inside it called `images`.
2. Copy your photo into `images`. Rename it `maize.jpg` (small letters).
   - If Windows hides the end of the name, check that it is not `maize.jpg.jpg`.
   - If the photo ends in `.jpeg` or `.png`, that is fine, but then use that exact name in the code.
3. In `index.html`, after the "About us" paragraph and **before** "What we sell", add:

```html
  <img src="images/maize.jpg" alt="Green maize plants growing in a field" width="400">
```

4. Save, switch, refresh. The picture appears.
5. Test the alt text: change `maize.jpg` to `maze.jpg` (a wrong name). Save, refresh. The picture breaks and the alt words show instead. This is what a person on a very slow network may see. Change it back.

Explain the parts:
- `img` has **no closing tag** (it is a window, not a door).
- `src` = source, where the picture is: in the `images` folder, called `maize.jpg`. Use `/` between the folder and file, even on Windows.
- `alt` = words that describe the picture.
- `width="400"` = make it 400 dots (pixels) wide, so a big phone photo does not fill the screen. In session 4 CSS will make it fit phones too.

**Hands-on 3: Links**

*A link to another website.* Under the Contact paragraph, add:

```html
  <p><a href="https://www.fao.org">Learn more about farming (FAO website)</a></p>
```

Save, refresh. The words are blue and underlined. Click it. With internet, the FAO (Food and Agriculture Organization) site opens. Without internet, the browser shows an error: that is fine, the link is correct, the road is just closed today. Press the **Back** button.

> "`a` stands for **anchor**. `href` is **where it goes**. The words between `<a>` and `</a>` are what people click. Write clear words like 'Our prices', never 'click here'."

*A link to our own second page (works with no internet).*
1. Make a new file `eggs.html` in `farm-site`:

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

2. In `index.html`, change the line `<li>Eggs</li>` to:

```html
    <li><a href="eggs.html">Eggs</a></li>
```

3. Save both files. Refresh. Click "Eggs", then "Back to the home page". "Two pages, joined by links. That is a web site."

> "Look at the two kinds of address we used. `https://www.fao.org` is a **full** address, with the `https://` and the domain: we call it an **absolute** link. It is like giving a visitor the whole address: town, street, house. `eggs.html` has no domain. It means 'in the same folder as this page': we call it a **relative** link. It is like saying 'the house next door'. Use relative links for your own pages, so the site still works when you move the whole folder to a USB stick or a server. In session 6 we meet more kinds of link: jumping down the same page, calling a phone and writing an email."

**Hands-on 4: The price table**

After the list, add:

```html
  <h2>Prices</h2>
  <p>Example prices only. Use your local prices.</p>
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
```

Save, refresh. The table shows, but with no lines. "The walls are built but not painted. Next session CSS will draw the lines and colours."

Quick fix to see it now: change `<table>` to `<table border="1">`. Refresh. Lines appear. (In session 4 we take `border="1"` out and use CSS instead, which is the modern way.)

Now groups **change the prices to real local prices** that they agree on, and add one more row (for example "Groundnuts" or "Sukuma").

Compare your page with the session 3 checkpoint on the [Farm Site Build Card](../handouts/farm-site-build-card.md).

## Paper fallback (no power or no laptops)

Each group makes the web page on a big sheet of paper, as a poster, **with the tags written in the margin**:
1. Write `<h1>` in the margin and the co-op name big next to it.
2. Glue or draw a picture; in the margin write `<img src="images/maize.jpg" alt="...">` and write the alt words under the picture.
3. Make a list with dots; in the margin write `<ul>` at the top, `<li>` beside each line, `</ul>` at the end.
4. Draw a price table with lines; mark `<tr>`, `<th>` and `<td>`.
5. Draw a link as underlined blue words with an arrow to a second sheet of paper ("eggs page").

Then **cover the picture** with a piece of paper. Can a partner still know what the picture was, from the alt text? If not, improve the alt text.

## Check for understanding

1. **What is the difference between `<ul>` and `<li>`?**
   `<ul>` is the whole list. `<li>` is one item in it.
2. **Your picture does not show. Name 3 things to check.**
   The file name is exactly the same (small letters, `.jpg` vs `.jpeg`). The picture is in the `images` folder. The `src` says `images/maize.jpg` with a forward slash `/`.
3. **Why do we write alt text?**
   So people who use a screen reader hear what the picture shows, and so words show if the picture does not load on a slow network.
4. **In `<a href="eggs.html">Our eggs</a>`, what does the person click, and where do they go?**
   They click "Our eggs" and go to the `eggs.html` page.
   Is it an absolute or a relative link? Relative: there is no `https://` and no domain, so the browser looks in the same folder.
5. **In a table, what is `<tr>`? `<th>`? `<td>`?**
   A row. A heading cell. A normal data cell.
6. **Which tags have no closing tag?**
   `<img>` and `<meta>` (also `<br>` and `<input>`, which we meet later).

## Practice / homework

- Add a second picture (for example `images/beans.jpg`) with good alt text.
- Add a table of **opening days**: Day | Place (for example Tuesday | Town market, Friday | Village centre).
- Make one more page (`contact.html`) and link to it from the home page.
- No computer at home: draw your page on paper with the tags in the margin (like the paper fallback).

## Trainer tips

- Most picture problems are names: `Maize.JPG`, `maize.jpg.jpg`, `maize .jpg` (a space). On a laptop it may work, but on a real server capital letters matter. Make "small letters, no spaces" a class rule.
- Phone photos are big files (several megabytes). That is fine today. In session 9 we will shrink them, because a big photo eats data bundles.
- Learners who finish early: make the eggs page nicer, add a list of egg sizes, and a table.
- Spreadsheet link: remind learners that a table in HTML is the same idea as a sheet in topic 03; the difference is that here you type the rows by hand.
- End every session with a USB backup of `farm-site`.
