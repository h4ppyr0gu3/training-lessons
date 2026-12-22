# Flask Co-op App Build Card

A tiny **back end** for the Tumaini Farmers Co-op. People fill an order form; the server code saves each order as a row in an SQLite database; a second page lists all orders. Use with session 8.

## 1. The folder

```
coop-app/
  app.py             the server code (the shopkeeper)
  requirements.txt   the list of Python packages this app needs
  orders.db          the database (the order book). Python makes it by itself the first time
```

Make the folder `coop-app` in **Documents** (next to `farm-site`, not inside it).

## 2. requirements.txt

One line only:

```
flask
```

## 3. app.py

Type it carefully, or copy it from the trainer's USB stick. Small letters and capitals matter. Spaces at the start of lines matter (like all Python).

```python
# Tumaini Farmers Co-op: a tiny back end with Flask
import sqlite3
from flask import Flask, request, render_template_string

app = Flask(__name__)
DB_FILE = "orders.db"


def get_db():
    conn = sqlite3.connect(DB_FILE)
    conn.row_factory = sqlite3.Row
    return conn


def make_table():
    conn = get_db()
    conn.execute(
        "CREATE TABLE IF NOT EXISTS orders ("
        "id INTEGER PRIMARY KEY AUTOINCREMENT, "
        "name TEXT, phone TEXT, product TEXT, kg REAL)"
    )
    conn.commit()
    conn.close()


HOME_PAGE = """
<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Tumaini Co-op Orders</title></head>
<body>
  <h1>Tumaini Farmers Co-op</h1>
  <h2>Order form</h2>
  <form action="/order" method="post">
    <p><label>Your name <input name="name" required></label></p>
    <p><label>Phone <input name="phone" required></label></p>
    <p><label>Product
      <select name="product">
        <option>Maize</option>
        <option>Beans</option>
        <option>Tomatoes</option>
      </select></label></p>
    <p><label>Kg <input name="kg" type="number" min="1" value="1"></label></p>
    <p><button type="submit">Send order</button></p>
  </form>
  <p><a href="/orders">See all orders</a></p>
</body>
</html>
"""

THANKS_PAGE = """
<h1>Thank you, {{ name }}!</h1>
<p>We saved your order: {{ kg }} kg of {{ product }}.</p>
<p><a href="/">Back to the form</a> | <a href="/orders">See all orders</a></p>
"""

ORDERS_PAGE = """
<h1>All orders</h1>
<table border="1" cellpadding="6">
  <tr><th>No.</th><th>Name</th><th>Phone</th><th>Product</th><th>Kg</th></tr>
  {% for o in orders %}
  <tr><td>{{ o.id }}</td><td>{{ o.name }}</td><td>{{ o.phone }}</td>
      <td>{{ o.product }}</td><td>{{ o.kg }}</td></tr>
  {% endfor %}
</table>
<p><a href="/">Back to the form</a></p>
"""


@app.route("/")
def home():
    return HOME_PAGE


@app.route("/order", methods=["POST"])
def order():
    name = request.form["name"]
    phone = request.form["phone"]
    product = request.form["product"]
    kg = float(request.form["kg"])
    conn = get_db()
    conn.execute(
        "INSERT INTO orders (name, phone, product, kg) VALUES (?, ?, ?, ?)",
        (name, phone, product, kg),
    )
    conn.commit()
    conn.close()
    return render_template_string(THANKS_PAGE, name=name, kg=kg, product=product)


@app.route("/orders")
def orders():
    conn = get_db()
    rows = conn.execute("SELECT * FROM orders ORDER BY id").fetchall()
    conn.close()
    return render_template_string(ORDERS_PAGE, orders=rows)


make_table()

if __name__ == "__main__":
    app.run(debug=True)
```

## 4. Install Flask (once per laptop)

Pick **one** way.

| Way | Steps |
|---|---|
| **Thonny** (easiest) | Tools → **Manage packages...** → type `flask` → **Search** → **Install**. Then use Tools → **Open system shell...** for the commands in part 5 |
| **Windows terminal** | `py -m pip install -r requirements.txt` (inside `coop-app`) |
| **Linux / Mac terminal** | Inside `coop-app`: `python3 -m venv venv` then `source venv/bin/activate` then `pip install -r requirements.txt`. Next time you only need `source venv/bin/activate`. (On Ubuntu, if `venv` is missing: `sudo apt install python3-venv`) |
| **No internet in class** | On a computer **with** internet, of the **same kind** (Windows/Linux/Mac) and **same Python version**: `pip download flask -d wheels`. Copy the `wheels` folder by USB into `coop-app`. Then: `pip install --no-index --find-links wheels flask` (Windows: `py -m pip install --no-index --find-links wheels flask`) |

Check it worked: `python -c "import flask"` (Windows: `py -c "import flask"`). No message = good.

## 5. Run it

In a terminal **inside** `coop-app`:

```
python app.py
```

(Windows: `py app.py`. Linux/Mac: `python3 app.py`, with the venv switched on.)

You see:

```
 * Serving Flask app 'app'
 * Debug mode: on
WARNING: This is a development server. Do not use it in a production deployment. Use a production WSGI server instead.
 * Running on http://127.0.0.1:5000
Press CTRL+C to quit
```

Open the browser at **http://127.0.0.1:5000** (or `http://localhost:5000`).

Stop the server: click the terminal, press **Ctrl+C**.

## 6. The pages (routes)

| Address | Method | What happens |
|---|---|---|
| `/` | GET | Shows the order form |
| `/order` | POST | Saves the form into `orders.db`, shows "Thank you" |
| `/order` | GET | Not allowed: **405** (orders must come from the form) |
| `/orders` | GET | Reads all rows from the database and shows a table |
| `/anything-else` | GET | **404** Not Found |

## 7. Check the database

The orders are in `orders.db`. Open it like in topic 04:
- **DB Browser for SQLite**: File → Open Database → `orders.db` → **Browse Data** → table `orders`.
- Or with the `sqlite3` tool: `sqlite3 orders.db` then `SELECT * FROM orders;` then `.quit`

## 8. Problems and fixes

| Problem | Fix |
|---|---|
| `ModuleNotFoundError: No module named 'flask'` | Flask is not installed for this Python. Install again (part 4). On Linux/Mac, switch on the venv first |
| `Address already in use` / `Port 5000 is in use` | Another program uses door 5000 (on a Mac, often AirPlay Receiver). Change the last line to `app.run(debug=True, port=5001)` and open `http://127.0.0.1:5001` |
| Red error page in the browser after pressing **Send order** | That is a **500** error. Read the last line of the error page and the terminal, and the line number in `app.py` |
| `IndentationError` | A line has the wrong spaces at the start. Line up the code like the card |
| Phone cannot open the app | `app.run()` listens only on this laptop. For a phone test use: `flask --app app run --host 0.0.0.0` then open `http://<laptop IP>:5000` on the phone. Stop it with Ctrl+C after |

> **Safety:** `debug=True` is only for learning on your own laptop. The debug error page lets the person looking at it run code on the server. Never use debug mode on a real public website.
