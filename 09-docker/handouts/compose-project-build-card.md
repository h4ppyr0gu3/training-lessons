# Compose Project Build Card: The Whole Co-op System

One command starts **three boxes** that work together:

| Service (box) | What it is | From topic | Door (port) |
|---|---|---|---|
| `web` | Our Flask co-op app, version 2 | 08 Websites | 5000 |
| `db` | PostgreSQL, keeps the orders | 04 Databases | 5432 (inside only) |
| `storage` | RustFS, keeps the produce photos in a bucket (the same storage server as topic 05) | 05 Storage Buckets | 9000 (S3, for programs), 9001 (console, for people) |

Use with sessions 6, 7 and 8.

## 1. The folder

```
coop-project/
  compose.yaml       the plan for all three boxes
  .env               the passwords (secret, never share, never pack)
  .env.example       a copy with fake values, safe to share
  .gitignore         tells Git never to save .env
  coop-app/
    Dockerfile       the recipe for the web image
    .dockerignore    things NOT to pack in the image
    requirements.txt the Python packages
    app.py           the app, version 2
```

Make `coop-project` in **Documents**. Copy your `coop-app` folder from topic 08 **into** it, then change `requirements.txt` and `app.py` as below. (Keep your old topic 08 folder too.)

Files that start with a dot (`.env`, `.gitignore`, `.dockerignore`) are hidden on some computers. In VS Code you can still see and make them. In Windows Notepad, save with "Save as type: **All files**" and the name in quotes, e.g. `".env"`.

## 2. coop-app/Dockerfile

Same as session 6.

```dockerfile
FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
EXPOSE 5000
CMD ["flask", "--app", "app", "run", "--host=0.0.0.0", "--port=5000"]
```

## 3. coop-app/.dockerignore

```
__pycache__/
*.pyc
.env
orders.db
.venv/
venv/
wheels/
```

## 4. coop-app/requirements.txt

```
flask
psycopg[binary]
boto3
```

- `flask`: the web app (topic 08)
- `psycopg[binary]`: lets Python talk to PostgreSQL
- `boto3`: lets Python put files into an S3 bucket (the same package as topic 05, session 6)

## 5. coop-app/app.py (version 2)

Same pages as topic 08 (`/`, `/order`, `/orders`), plus a photo. Orders go to **PostgreSQL**, photos go to the bucket `produce-photos` in **RustFS**. Each photo's key goes into the order's row, just like topic 05. All settings come from environment variables (delivery notes), so there are **no passwords in the code**.

```python
# Tumaini Farmers Co-op: order app, version 2
# Orders go to PostgreSQL. Produce photos go to a bucket in RustFS (S3).
import os
import time
import uuid

import boto3
import psycopg
from botocore.config import Config
from flask import Flask, Response, redirect, render_template_string, request

app = Flask(__name__)

# All settings come from environment variables (the "delivery note").
DATABASE_URL = os.environ["DATABASE_URL"]
BUCKET = os.environ.get("S3_BUCKET", "produce-photos")
store = boto3.client(
    "s3",
    endpoint_url=os.environ["S3_ENDPOINT"],      # for example "http://storage:9000"
    aws_access_key_id=os.environ["S3_ACCESS_KEY"],
    aws_secret_access_key=os.environ["S3_SECRET_KEY"],
    region_name="us-east-1",
    config=Config(
        s3={"addressing_style": "path"},
        request_checksum_calculation="when_required",
        response_checksum_validation="when_required",
    ),
)


def setup():
    """Make the table and the bucket. Wait if db or storage is still starting."""
    for attempt in range(30):
        try:
            with psycopg.connect(DATABASE_URL) as conn:
                conn.execute(
                    """CREATE TABLE IF NOT EXISTS orders (
                           id SERIAL PRIMARY KEY,
                           name TEXT NOT NULL,
                           phone TEXT NOT NULL,
                           product TEXT NOT NULL,
                           kg NUMERIC NOT NULL,
                           photo TEXT)"""
                )
            names = [b["Name"] for b in store.list_buckets().get("Buckets", [])]
            if BUCKET not in names:
                store.create_bucket(Bucket=BUCKET)
            print("Database and bucket are ready.", flush=True)
            return
        except Exception as error:
            print("Waiting for db and storage...", error, flush=True)
            time.sleep(2)
    raise SystemExit("Could not reach the database or storage.")


setup()

PAGE = """<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Tumaini Farmers Co-op</title>
</head>
<body>
  <h1>Tumaini Farmers Co-op</h1>
  {{ body|safe }}
</body>
</html>"""

FORM = """
<h2>Place an order</h2>
<form action="/order" method="post" enctype="multipart/form-data">
  <p><label>Name <input name="name" required></label></p>
  <p><label>Phone <input name="phone" required></label></p>
  <p><label>Product
    <select name="product">
      <option>Maize</option><option>Beans</option><option>Tomatoes</option>
    </select></label></p>
  <p><label>Kilograms <input name="kg" type="number" min="1" step="0.5" required></label></p>
  <p><label>Photo (optional) <input name="photo" type="file" accept="image/*"></label></p>
  <p><button type="submit">Send order</button></p>
</form>
<p><a href="/orders">See all orders</a></p>
"""


@app.route("/")
def home():
    return render_template_string(PAGE, body=FORM)


@app.route("/order", methods=["POST"])
def order():
    photo_key = None
    photo = request.files.get("photo")
    if photo and photo.filename:
        # A key that never clashes (topic 05): a random part + the file name.
        photo_key = uuid.uuid4().hex + "-" + photo.filename.replace(" ", "_")
        store.put_object(
            Bucket=BUCKET,
            Key=photo_key,
            Body=photo.read(),
            ContentType=photo.mimetype or "application/octet-stream",
        )
    with psycopg.connect(DATABASE_URL) as conn:
        conn.execute(
            "INSERT INTO orders (name, phone, product, kg, photo) VALUES (%s, %s, %s, %s, %s)",
            (request.form["name"], request.form["phone"], request.form["product"],
             request.form["kg"], photo_key),
        )
    return redirect("/orders")


@app.route("/orders")
def orders():
    with psycopg.connect(DATABASE_URL) as conn:
        rows = conn.execute(
            "SELECT id, name, phone, product, kg, photo FROM orders ORDER BY id"
        ).fetchall()
    body = render_template_string(
        """<h2>All orders</h2>
<table border="1" cellpadding="6">
  <tr><th>#</th><th>Name</th><th>Phone</th><th>Product</th><th>kg</th><th>Photo</th></tr>
  {% for r in rows %}
  <tr><td>{{ r[0] }}</td><td>{{ r[1] }}</td><td>{{ r[2] }}</td><td>{{ r[3] }}</td><td>{{ r[4] }}</td>
      <td>{% if r[5] %}<a href="/photo/{{ r[5] }}">view</a>{% endif %}</td></tr>
  {% endfor %}
</table>
<p><a href="/">New order</a></p>""",
        rows=rows,
    )
    return render_template_string(PAGE, body=body)


@app.route("/photo/<key>")
def photo(key):
    result = store.get_object(Bucket=BUCKET, Key=key)
    return Response(result["Body"].read(), mimetype=result.get("ContentType"))


if __name__ == "__main__":
    app.run(debug=True)
```

## 6. compose.yaml

```yaml
services:
  web:
    build: ./coop-app            # build our own image from coop-app/Dockerfile
    ports:
      - "5000:5000"
    environment:
      # "db" and "storage" are the names of the other services below.
      # Docker's own phonebook (DNS) turns them into the right addresses.
      DATABASE_URL: postgresql://${POSTGRES_USER}:${POSTGRES_PASSWORD}@db:5432/${POSTGRES_DB}
      S3_ENDPOINT: http://storage:9000
      S3_ACCESS_KEY: ${RUSTFS_ACCESS_KEY}
      S3_SECRET_KEY: ${RUSTFS_SECRET_KEY}
      S3_BUCKET: produce-photos
    depends_on:
      - db
      - storage
    restart: unless-stopped

  db:
    image: postgres:16-alpine
    environment:
      POSTGRES_USER: ${POSTGRES_USER}
      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD}
      POSTGRES_DB: ${POSTGRES_DB}
    volumes:
      - dbdata:/var/lib/postgresql/data   # store room for the database
    # No "ports:" here: only the web app needs to reach the database.
    restart: unless-stopped

  storage:
    image: rustfs/rustfs:1.1.0           # the same RustFS as topic 05
    environment:
      RUSTFS_ACCESS_KEY: ${RUSTFS_ACCESS_KEY}
      RUSTFS_SECRET_KEY: ${RUSTFS_SECRET_KEY}
      RUSTFS_CONSOLE_ENABLE: "true"
    ports:
      - "9000:9000"    # the bucket door (S3 API), for programs, as in topic 05
      - "9001:9001"    # the RustFS web console, for people
    volumes:
      - photodata:/data                    # store room for the photos
    restart: unless-stopped

volumes:            # the named store rooms (session 5)
  dbdata:
  photodata:
```

## 7. .env.example (copy it to .env, then change the passwords)

```
POSTGRES_USER=coop
POSTGRES_PASSWORD=change-me-db-123
POSTGRES_DB=coop
RUSTFS_ACCESS_KEY=coopadmin
RUSTFS_SECRET_KEY=change-me-store-123
```

Rules for `.env`:
- Copy: Mac/Linux `cp .env.example .env`; Windows PowerShell `Copy-Item .env.example .env`. Then change both passwords.
- Use only letters, numbers and dashes in passwords here (signs like `@`, `:` or `/` break the database address).
- `RUSTFS_ACCESS_KEY` is the console user name and `RUSTFS_SECRET_KEY` its password. Make the secret key **at least 8 characters**.
- **Never** put `.env` in an image, a WhatsApp message, or on GitHub.

## 8. .gitignore

```
.env
__pycache__/
*.pyc
venv/
.venv/
```

## 9. Run it

In a terminal, inside `coop-project` (where `compose.yaml` is):

| Do this | Command |
|---|---|
| Build and start everything in the background | `docker compose up -d --build` |
| See the three boxes | `docker compose ps` |
| Read the web app's diary | `docker compose logs web` |
| Follow the diary live (Ctrl+C to stop watching) | `docker compose logs -f web` |
| Stop and remove the boxes (store rooms are **kept**) | `docker compose down` |
| Stop, remove **and delete all data** (careful!) | `docker compose down -v` |

When it works, `docker compose logs web` shows:

```
web-1  | Database and bucket are ready.
web-1  |  * Serving Flask app 'app'
web-1  |  * Debug mode: off
web-1  | WARNING: This is a development server. Do not use it in a production deployment. Use a production WSGI server instead.
web-1  |  * Running on all addresses (0.0.0.0)
```

A few `Waiting for db and storage...` lines first are normal: the app waits while PostgreSQL and RustFS start.

## 10. Test it

1. Open `http://localhost:5000`. Fill the form, choose a photo (any small `.jpg`, e.g. `maize.jpg` from `farm-site/images`), press **Send order**.
2. You land on `/orders`. Your order is in the table with a **view** link. Click it: your photo opens. It came from the bucket.
3. **Find the order in PostgreSQL:**
   ```
   docker compose exec db psql -U coop -d coop -c "SELECT * FROM orders;"
   ```
4. **Find the photo in RustFS:** open `http://localhost:9001` (it moves on to `/rustfs/console/` by itself). Log in: **Account** = `RUSTFS_ACCESS_KEY`, **Key** = `RUSTFS_SECRET_KEY` from your `.env`. Open the bucket `produce-photos`: the object's key is the same as the `photo` column. If the console does not load, step 2 already proved the photo is in the bucket.
5. **Prove the data survives:** `docker compose down`, then `docker compose up -d`. Open `/orders`: everything is still there (volumes `dbdata` and `photodata`).
6. On a phone on the same Wi-Fi: `http://<laptop IP>:5000`. Take a photo of a real crop and send an order.

## 11. Problems and fixes

| Problem | Fix |
|---|---|
| `port is already allocated` on 5000 | Another program uses it (on a Mac often AirPlay Receiver). In `compose.yaml` change `"5000:5000"` to `"5050:5000"` and open `http://localhost:5050` |
| `docker compose logs web` keeps saying `Waiting for db and storage...` | Run `docker compose logs db` and `docker compose logs storage`. Usual cause: the storage box stops at once because the secret key is too short. Its log says `RUSTFS_SECRET_KEY must be at least 8 bytes`. Make it longer in `.env`, then `docker compose up -d` |
| `pull access denied` or `not found` for the storage image | Check the spelling `rustfs/rustfs:1.1.0`. Ask the trainer which RustFS version topic 05 uses and change `image:` under `storage` |
| `port is already allocated` on 9000 or 9001 | Another storage server (maybe the RustFS you started in topic 05) is still running. Close it, or change only the left numbers, e.g. `"9100:9000"` and `"9101:9001"`, and open `http://localhost:9101` |
| `password authentication failed` | You changed `POSTGRES_PASSWORD` in `.env` **after** the first start. The database keeps the first password. For practice: `docker compose down -v` (this deletes the data!) then `up -d` again |
| `KeyError: 'DATABASE_URL'` in the web logs | You ran `python app.py` by itself. Version 2 must run with `docker compose`, which gives it its delivery notes |
| Changes to `app.py` do not show | Rebuild: `docker compose up -d --build` |
