# DB Browser for SQLite: Step by Step

*Print in large font (at least 14 pt).*

See also: [SQL cheat sheet](sql-cheat-sheet.md) · [Practice exercises](practice-exercises-with-answers.md)

DB Browser for SQLite is a free program. It is a **window into a database file** (like `coop.db`). It works with **no internet**.

---

## 1. Open DB Browser and a database

1. Press **Super / Windows ⊞**. Type `DB Browser`. Press **Enter**.
2. Click **Open Database** (or **Ctrl+O**).
3. Go to **Documents → coop**. Click `coop.db`. Click **Open**.

The 4 tabs at the top:

| Tab | What it is for |
|---|---|
| **Database Structure** | See the tables and their columns |
| **Browse Data** | Look at the rows, like a spreadsheet |
| **Edit Pragmas** | Settings (you can see **Foreign Keys** here) |
| **Execute SQL** | Type SQL and run it |

---

## 2. Look at the rows (Browse Data)

1. Click **Browse Data**.
2. Next to **Table:** choose `members`.
3. At the bottom you see how many rows: `1 - 8 of 8`.
4. **Sort:** click a column heading. Click again for the other way.

---

## 3. Find rows with the filter boxes

1. Under each heading there is a small box: **Filter**.
2. Click the box under `village`. Type `Valley`.
3. Only Valley rows stay.
4. To see all rows again: delete the word in the box.

You can also type `>500` in the `amount` filter box to see only amounts bigger than 500.

---

## 4. Make a new database

1. Click **New Database** (or **Ctrl+N**).
2. Go to **Documents → coop**. Type a name, e.g. `my-coop`. Click **Save**.
3. A window **Edit table definition** opens. Click **Cancel**. (We will use SQL.)

---

## 5. Run SQL and SAVE

1. Click **Execute SQL**.
2. Type your SQL in the big white box.
3. Run it: press **Ctrl+Return** (or **F5**, or **Ctrl+R**, or the ▶ button).
   - Run only **one line**: click in it, press **Shift+F5**.
   - Run only **part**: select it with the mouse, then **Ctrl+Return**.
4. Read the message box under the results:
   - `Execution finished without errors.` → good
   - an error → read it: it says what is wrong
5. **SAVE: press Ctrl+S (Write Changes).**

> **Nothing goes into the file until you press Write Changes (Ctrl+S).**
> Remember: **Run, check, Ctrl+S.**

To keep your SQL text for next time: the **Save SQL file** button (above the white box) saves it as a `.sql` file.

---

## 6. Undo a mistake

| Situation | What to do |
|---|---|
| You have **not** pressed Write Changes | Click **Revert Changes**. Everything goes back. |
| You **already** pressed Write Changes | Close DB Browser. Copy your backup file back (section 7). |
| Python says "database is locked" | In DB Browser press Write Changes or Revert Changes, or close DB Browser. |

---

## 7. Backup

**Copy the file (the easy way):**

1. **Close DB Browser.**
2. Open the file manager (**⊞ + E** on Windows, **Files** on Ubuntu). Go to **Documents → coop**.
3. Click `coop.db`. **Ctrl+C**, then **Ctrl+V**.
4. Rename the copy (**F2**) with the date: `coop-backup-2026-12-22.db`.
5. Also copy it to a **USB stick** kept in another place.

**Bring a backup back:**

1. Close DB Browser.
2. Rename the broken `coop.db` to `coop-broken.db` (keep it, just in case).
3. Copy `coop-backup-2026-12-22.db`, paste, rename the copy to `coop.db`.

**Backup as SQL text:** **File → Export → Database to SQL file...** → **OK** → save as `coop-backup-2026-12-22.sql`.

---

## 8. Import a CSV file (from the spreadsheet)

**First**, open the CSV in a text editor (right-click → **Open With** → Text Editor / Notepad) and check:

- First line = the headings
- Phones start with `0`
- Dates look like `2026-03-15`
- No "TOTAL" line and no empty lines at the end

**Then:**

1. Make the real table **with rules** first (`CREATE TABLE ...`).
2. **File → Import → Table from CSV file...** → choose the file → **Open**.
3. **Table name:** a waiting-room name, e.g. `members_import`.
4. Tick **Column names in first line**. Separator: **,** (comma). Encoding: **UTF-8**.
5. Check the preview at the bottom. Click **OK**.
6. Move the rows in (the rules check every row):

```sql
INSERT INTO members (member_no, full_name, village, phone, joined)
SELECT TRIM(member_no), TRIM(full_name), TRIM(village), TRIM(phone), TRIM(joined)
FROM members_import;
```

7. If there is an error, find and fix the bad rows in `members_import`, then run step 6 again.
8. Remove the waiting room: `DROP TABLE members_import;`
9. **Ctrl+S.**

**Export a table to CSV:** **File → Export → Table(s) as CSV file...** → choose the table → **Save**.

---

## 9. The starter script (makes the class `coop.db`)

For the trainer, or to start again. **New Database** → `coop` → **Cancel** the table window → **Execute SQL** → paste all of this → **F5** → **Ctrl+S**.

> Warning: the first two lines **throw away** the old tables and all their rows. Use this only for the class practice file.

```sql
DROP TABLE IF EXISTS contributions;
DROP TABLE IF EXISTS members;

CREATE TABLE members (
  member_no TEXT PRIMARY KEY,
  full_name TEXT NOT NULL,
  village   TEXT,
  phone     TEXT,
  joined    TEXT
);
CREATE TABLE contributions (
  contribution_id INTEGER PRIMARY KEY,
  member_no TEXT NOT NULL REFERENCES members(member_no),
  paid_on   TEXT,
  amount    INTEGER CHECK (amount > 0),
  method    TEXT CHECK (method IN ('cash', 'mobile money'))
);
INSERT INTO members (member_no, full_name, village, phone, joined) VALUES
('M001', 'Amina Okello',  'Riverside', '0700000101', '2024-01-15'),
('M002', 'John Banda',    'Hillside',  '0700000102', '2024-01-15'),
('M003', 'Grace Mwangi',  'Valley',    '0700000103', '2024-02-03'),
('M004', 'Peter Phiri',   'Riverside', '0700000104', '2024-03-10'),
('M005', 'Mary Achieng',  'Hillside',  '0700000105', '2024-03-10'),
('M006', 'Joseph Tembo',  'Valley',    '0700000106', '2024-05-21'),
('M007', 'Esther Njeri',  'Riverside', '0700000107', '2024-06-02'),
('M008', 'Samuel Mensah', 'Hillside',  '0700000108', '2024-08-19');
INSERT INTO contributions (member_no, paid_on, amount, method) VALUES
('M001', '2026-01-10', 500,  'cash'),
('M002', '2026-01-12', 500,  'mobile money'),
('M003', '2026-01-15', 300,  'cash'),
('M004', '2026-02-05', 500,  'mobile money'),
('M001', '2026-02-10', 500,  'cash'),
('M005', '2026-02-20', 200,  'cash'),
('M002', '2026-03-08', 500,  'mobile money'),
('M006', '2026-03-15', 400,  'mobile money'),
('M007', '2026-04-02', 300,  'cash'),
('M001', '2026-04-11', 500,  'mobile money'),
('M003', '2026-05-06', 300,  'cash'),
('M004', '2026-06-18', 1000, 'mobile money'),
('M007', '2026-07-01', 300,  'mobile money'),
('M005', '2026-08-09', 200,  'cash'),
('M002', '2026-09-14', 500,  'cash');
```

Check: `SELECT COUNT(*), SUM(amount) FROM contributions;` → **15, 6500**. `SELECT COUNT(*) FROM members;` → **8**.

---

## 10. Settings to check once

- **Edit → Preferences → Database**: **Foreign keys** must be ticked. (Then close and open the database again.)
- **Edit Pragmas** tab: **Foreign Keys** should be ticked.
