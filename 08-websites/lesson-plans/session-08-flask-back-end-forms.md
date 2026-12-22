# Session 8: A Tiny Back End with Flask, Forms

**Time:** 90 minutes · **Computer needed:** Yes · **Internet:** Not needed if Flask is installed before class · **Handouts:** [Flask Co-op App Build Card](../handouts/flask-coop-app-build-card.md), [Web Page Cheat Sheet](../handouts/web-page-cheat-sheet.md)

## Objectives

Outcomes from the plan: **WB7, WB8** (see the [overview](00-overview.md#1-outcomes)).

By the end, learners can:
- Install Flask (or check it is installed) and run a small Flask app. (WB8)
- Explain a **route**: an address on the server that runs a piece of Python code. (WB8)
- Build an HTML **form** and explain `action`, `method` and `name`. (WB7)
- Explain **GET** (asking; details in the address) and **POST** (handing in a sealed envelope; details hidden in the body). (WB7)
- Save each order as a row in an **SQLite** database with Python's built-in `sqlite3`, and show all rows on a page. (WB7, WB8)
- Cause and read a **404**, a **405** and a **500**. (WB7)

## Materials

- Laptops with Python 3. **Flask installed before class** (see "Before class" below).
- A folder `coop-app` on each laptop, with `requirements.txt` and `app.py` from the [Flask Co-op App Build Card](../handouts/flask-coop-app-build-card.md). Groups may type `app.py`, or the trainer copies it by USB if time is short (then groups read it and change it).
- DB Browser for SQLite (from topic 04), or the `sqlite3` tool.
- Role-play: paper order forms, envelopes, an exercise book (the order book), a postcard.
- Flip chart: the request/response picture from session 1, now with a back office.

**Before class (trainer):**
1. On each laptop, install Flask while you have internet. Choose one way from part 4 of the build card. Thonny's **Tools → Manage packages** is the easiest for beginners.
2. No internet at the training centre? On any computer with internet, of the same kind (Windows/Linux/Mac) and same Python version as the class laptops, run:
   ```
   pip download flask -d wheels
   ```
   Copy the `wheels` folder to a USB stick. On each class laptop, inside `coop-app`:
   ```
   pip install --no-index --find-links wheels flask
   ```
   (Windows: `py -m pip install --no-index --find-links wheels flask`. Linux/Mac: switch on the venv first, see the build card.)
3. Run the finished app on your own laptop and test every step below.

## Timed plan

| Time | Activity |
|---|---|
| 0-8 min | Warm-up: notice board vs shopkeeper, again; GET vs POST with a postcard and an envelope |
| 8-20 min | Hands-on 1: run the app, open the form |
| 20-35 min | Read the code together: routes, form, database |
| 35-50 min | Hands-on 2: send orders; see them in `/orders` and in DB Browser |
| 50-62 min | Hands-on 3: GET vs POST in the address bar and the Network tab |
| 62-75 min | Hands-on 4: make a 404, a 405 and a 500, and read them |
| 75-82 min | Role-play recap (or paper fallback) |
| 82-90 min | Check for understanding, homework |

## Trainer script

**Warm-up:**

> "Last time our laptop was a **notice board** server: it handed out the same files to everyone. Today we build a **shopkeeper**: a small Python program that takes orders and writes them in an order book. This is a real back end.
>
> We use **Flask**. Flask is a free Python tool for making web servers. You already know Python and SQLite, so you know most of this already."

**GET and POST** (hold up a postcard and a sealed envelope):

> "There are two main ways a browser talks to a server.
>
> **GET** is like a **postcard**, or shouting a question across the market: 'Do you have maize?' Everything is written on the outside. On the web, GET puts the details in the **address**, after the `?`. Anyone who sees the address sees the details. GET is for **asking** and reading: show me the page, show me the prices, search.
>
> **POST** is like a **sealed envelope** you hand in at the counter: 'Here is my order form.' The details are inside, in the body of the message, not in the address. POST is for **sending** something that changes things on the server: a new order, a new customer, a photo.
>
> Rule: **reading → GET. Saving → POST.**"

**Routes:**

> "In Flask, each address on the server has a small Python function. `@app.route("/orders")` means: when someone asks for `/orders`, run the function below. It is like the counters in a big post office: counter 1 for letters, counter 2 for parcels. Each route is a counter."

## Hands-on activity (step by step)

Roles: Driver, Navigator, Checker. Swap after each part.

**Hands-on 1: Run the app**

1. Make the folder `Documents/coop-app` (next to `farm-site`, **not** inside it).
2. Create `requirements.txt` with one line: `flask`
3. Create `app.py` and type (or copy) the code from the [build card](../handouts/flask-coop-app-build-card.md).
4. Open a terminal inside `coop-app` (same way as session 7). If you use Thonny, open `app.py` in Thonny and use **Tools → Open system shell...**
5. Type:
   ```
   python app.py
   ```
   (Windows: `py app.py`. Linux/Mac: `python3 app.py`, with the venv on.)
6. You see:
   ```
    * Serving Flask app 'app'
    * Debug mode: on
   WARNING: This is a development server. Do not use it in a production deployment. Use a production WSGI server instead.
    * Running on http://127.0.0.1:5000
   Press CTRL+C to quit
   ```
   > "The warning is normal. It means: this small server is for learning, not for a big real shop. And look: **port 5000**. Our shopkeeper sits at door 5000."
7. Open the browser at `http://127.0.0.1:5000`. The order form appears.
8. Look in the `coop-app` folder: a new file `orders.db` appeared. The program made the order book by itself (`CREATE TABLE IF NOT EXISTS`).

**Read the code together (trainer at the flip chart or projector)**

Walk through `app.py` from top to bottom. Point and say:

| Code | Say |
|---|---|
| `import sqlite3` | "Python's own SQLite tool, from topic 04. No install needed." |
| `from flask import ...` | "Bring in the Flask tools." |
| `app = Flask(__name__)` | "Make the shop." |
| `def get_db():` | "Open the order book." |
| `CREATE TABLE IF NOT EXISTS orders (...)` | "Make the table, if it is not there yet. Same SQL as topic 04." |
| `HOME_PAGE = """..."""` | "The form page. It is just HTML, inside a Python text." |
| `<form action="/order" method="post">` | "When you press Send, put everything in an envelope (POST) and take it to the `/order` counter." |
| `<input name="name" required>` | "`name` is the label on each part of the form. The server reads the form by these names. `required` means the browser will not send it empty." |
| `@app.route("/")` | "Counter for the front page: give the form." |
| `@app.route("/order", methods=["POST"])` | "Counter for orders. It only accepts envelopes (POST)." |
| `request.form["name"]` | "Open the envelope and read the part labelled `name`." |
| `float(request.form["kg"])` | "Turn the text into a number, like `int()` and `float()` in Python and `Number()` in JavaScript." |
| `INSERT INTO orders ... VALUES (?, ?, ?, ?)` | "Write a new row. The `?` marks are empty spaces that Python fills **safely** with the values. Never glue the customer's words into the SQL yourself." |
| `conn.commit()` | "Save the page of the order book. Without commit, nothing is kept." |
| `render_template_string(THANKS_PAGE, name=name, ...)` | "Fill the blanks `{{ name }}` in the thank-you page with this customer's details. That is the **dynamic** part." |
| `SELECT * FROM orders ORDER BY id` | "Read all rows, in order." |
| `{% for o in orders %}` | "A loop inside the HTML: one table row for each order." |
| `app.run(debug=True)` | "Open the shop. Debug mode shows helpful error pages and restarts when you save." |

**Hands-on 2: Send orders**

1. In the form, type a name, a phone number, choose **Beans**, type `5`. Click **Send order**.
2. The page says: `Thank you, Amina! We saved your order: 5.0 kg of Beans.`
3. Click **See all orders**. The table shows the order.
4. Each learner in the group sends one order with their own name. Refresh `/orders` each time.
5. Look at the terminal. Each visit is a line, for example:
   ```
   127.0.0.1 - - [22/Dec/2026 11:02:10] "POST /order HTTP/1.1" 200 -
   127.0.0.1 - - [22/Dec/2026 11:02:14] "GET /orders HTTP/1.1" 200 -
   ```
6. Open `orders.db` in **DB Browser for SQLite** → **Browse Data** → table `orders`. The same rows are there. (Close DB Browser before sending more orders, or click **Close Database**, so the two programs do not fight over the file.)
7. Stop the server (**Ctrl+C**) and start it again (`python app.py`). Go to `/orders`. The orders are **still there**. "The database is a file on the disk. It remembers, even when the program stops. That is the order book."

**Hands-on 3: GET vs POST you can see**

1. Press **F12** → **Network**. Send one more order.
2. Click the `order` line. In **Headers**: **Request Method: POST**. Click **Payload** (Chrome/Edge) or **Request** (Firefox): you see the form data `name`, `phone`, `product`, `kg`. Look at the address bar: it says only `/order`. The details are **inside** the envelope.
3. Now an experiment. In `app.py`, in `HOME_PAGE`, change `method="post"` to `method="get"`. Save. (Debug mode restarts the server by itself; watch the terminal say `Restarting`.)
4. Refresh the form page and send an order.
5. Look at the address bar:
   ```
   http://127.0.0.1:5000/order?name=Amina&phone=0700000000&product=Beans&kg=5
   ```
   The details are on the **outside**, like a postcard: in the address, in the browser history, in the server log.
6. The page says **405 Method Not Allowed**. "The `/order` counter only accepts envelopes (POST). We sent a postcard (GET). The server refuses."
7. Change it back to `method="post"`. Save. Refresh the form page.

> "So: GET for reading pages and searching. POST for sending forms that save things. Never put passwords or private details in a GET address."

**Hands-on 4: 404 and 500**

1. **404:** go to `http://127.0.0.1:5000/goats`. "Not Found." The terminal shows `404`. "There is no `/goats` counter."
2. **500:** go back to the form. Fill in the name and phone, then **delete** everything in the Kg box so it is empty. Click **Send order**.
3. A page with red and grey error text appears. This is the **debug page**, because we are in debug mode. Scroll to the **bottom** and read the last line:
   ```
   ValueError: could not convert string to float: ''
   ```
   Find the line in the error that points to `app.py`: `kg = float(request.form["kg"])`.
4. The terminal shows `"POST /order HTTP/1.1" 500`.
   > "500 means the **server** had a problem, not the visitor. Our code tried to turn an empty box into a number and failed. The shopkeeper dropped the order book."
5. Fix in HTML: in `HOME_PAGE`, add `required` to the kg box:
   ```html
   <p><label>Kg <input name="kg" type="number" min="1" value="1" required></label></p>
   ```
   Save, refresh the form, and try an empty box again: now the **browser** stops you before sending. "Check in the front end to be kind to the customer. A real back end also checks again, because not every request comes from our form."

> Safety: the debug page can run code typed into it. It is only for learning on your own laptop. Real websites never run with `debug=True`.

**Extra for fast groups: open it on a phone**

`app.run()` only listens on this laptop. To test from a phone on the same Wi-Fi, stop the server and run:

```
flask --app app run --host 0.0.0.0
```

Then on the phone open `http://<laptop IP>:5000` (for example `http://192.168.1.23:5000`). Send an order from the phone. Stop with **Ctrl+C** when done.

## Role-play recap (or full paper fallback if there is no power)

Roles: `BROWSER`, `FLASK (shopkeeper)` sitting at three labelled counters `/`, `/order`, `/orders`, and `DATABASE` with the order book (columns: id, name, phone, product, kg).

1. BROWSER at counter `/`: "GET /". FLASK hands over a blank paper order form. "200."
2. BROWSER fills it, seals it in an **envelope** marked `POST /order`, hands it in. FLASK opens it, reads each labelled box, asks DATABASE to write a row (DATABASE writes the next id number). FLASK writes a thank-you note with the customer's name filled in. "200."
3. BROWSER at `/orders`: "GET /orders". FLASK asks DATABASE to read all rows, copies them onto a fresh paper table, hands it over.
4. BROWSER writes an order on a **postcard** marked `GET /order?name=...`. FLASK refuses: "405, this counter only takes envelopes." Everyone in the room could read the postcard.
5. BROWSER hands in an envelope with the kg box empty. FLASK tries to write "nothing" as a number, gets confused and says "500!"
6. BROWSER asks for counter `/goats`. FLASK: "404, no such counter."

Run it twice; the second time, the quietest learners play FLASK and DATABASE.

## Check for understanding

1. **What is Flask?**
   A free Python tool for making a web server (a back end).
2. **What is a route?**
   An address on the server, like `/orders`, that runs one Python function.
3. **When do we use GET and when POST?**
   GET for reading or asking (details go in the address). POST for sending data that is saved (details go inside the message body).
4. **In `<input name="phone">`, why is `name` important?**
   The server reads the form by these names: `request.form["phone"]`.
5. **Where are the orders kept? What happens to them when the server stops?**
   In the SQLite file `orders.db`. They stay; the database remembers.
6. **What do the `?` marks in `VALUES (?, ?, ?, ?)` do?**
   They are spaces that Python fills safely with the values. We never glue user words into SQL.
7. **You get 405 Method Not Allowed. What happened?**
   You used the wrong method, like GET on a counter that only accepts POST.
8. **A 500 error: whose problem, and where do you look?**
   The server's (our code). Look at the last line of the error and the line number in `app.py`, and the terminal.

## Practice / homework

- Add a new product (for example "Groundnuts") to the `<select>` in `HOME_PAGE`. Restart, order it, check `/orders`.
- Add the farm page's look: in `HOME_PAGE`, inside `<head>`, add a `<style>` block with two or three rules from your `style.css` (for example `body { font-family: Arial, sans-serif; font-size: 18px; }`).
- Hard: add a new route `/count` that shows how many orders there are. Hint: `SELECT COUNT(*) FROM orders` and `conn.execute(...).fetchone()[0]`.
- Paper: draw the path of one order from the phone to the database: form → POST → Flask route → INSERT → orders.db → thank-you page.
- Think: if customers could also send a **photo** of their maize, where should the photo go? (In a storage bucket, like RustFS in topic 05. The database row keeps only the photo's name.)

## Trainer tips

- Install Flask **before** class. Installing during class on slow internet wastes the session.
- On new Linux systems, `pip install` outside a venv gives `externally-managed-environment`. Use the venv steps on the build card, or Thonny.
- Most errors are typing: missing `:` after `def` or `@app.route(...)` lines, wrong spaces (`IndentationError`), or `"""` not closed. The debug page and the terminal give the line number.
- If two groups share one laptop, each group should have its own folder (`coop-app-group1`), or they will share one `orders.db`.
- Keep `coop-app` safe on the USB stick. In topic 09 (Docker) we will put this same app, plus its database and a storage bucket, into containers.
- Do not let learners put this app on the public internet. It has no logins and runs in debug mode. It is for learning.
