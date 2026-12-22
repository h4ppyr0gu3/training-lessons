# Normalisation: A Worked Example

*Print in large font (at least 14 pt). Answers are at the end. Try first, then check!*

See also: [SQL cheat sheet](sql-cheat-sheet.md) · [Practice exercises](practice-exercises-with-answers.md)

---

## Remember

**One fact, one place.**

**The key, the whole key, and nothing but the key.**

| Step | Rule |
|---|---|
| **1NF** | One value in each cell. No repeating columns (`part1`, `part2`). |
| **2NF** | Every column depends on the **whole** key. |
| **3NF** | Every column depends on **nothing but** the key. |

Two questions that always help:

- **"What is this fact about?"**
- **"If this fact changes, how many places must I change?"** More than one → split the table.

---

## The flat sheet: water-point repairs

The water committee keeps one sheet. One row = one repair. (Names, places and numbers are made up.)

| repair_id | point_no | point_name | village | district | caretaker_phone | part1 | qty1 | part2 | qty2 | repaired_on |
|---|---|---|---|---|---|---|---|---|---|---|
| R1 | WP01 | Riverside borehole | Riverside | North | 0700000101 | pump handle | 1 | bolt | 4 | 2026-02-03 |
| R2 | WP02 | Hillside tap | Hillside | North | 0700000102 | tap washer | 2 | | | 2026-03-11 |
| R3 | WP01 | Riverside borehole | Riverside | North | 0700000101 | chain | 1 | | | 2026-05-20 |
| R4 | WP03 | Valley well | Valley | South | 0700000106 | rope | 1 | bucket | 1 | 2026-06-02 |
| R5 | WP02 | Hillside tap | Hillside | North | 0700000120 | tap washer | 1 | bolt | 2 | 2026-09-14 |
| R6 | WP01 | Riverside borehole | Riverside | North | 0700000101 | bolt | 6 | | | 2026-11-30 |

---

## Part 1: What goes wrong? (session 5)

**1.1** How many times is "Riverside borehole, Riverside, North, 0700000101" written?

**1.2** **Update problem:** which water point has two different caretaker phones? On which rows?

**1.3** **Insert problem:** a new **School tap** (WP04) is built in Valley today. It has had no repairs. Can you write it in this sheet? What goes wrong?

**1.4** **Delete problem:** repair R4 was typed by mistake, so the row is deleted. What else is lost?

---

## Part 2: First normal form (session 5)

**2.1** Which columns break 1NF? Why?

**2.2** A third part is used in a repair. Where do you write it?

**2.3** Make a new table **repair_parts** with columns `repair_id`, `part`, `qty`: one row per part used. How many rows?

---

## Part 3: Relationships (session 5)

**3.1** One water point, many repairs. What kind of relationship?

**3.2** One repair uses many parts; one part (bolt) is used in many repairs. What kind? What do you need?

---

## Part 4: Second normal form (session 6)

**4.1** What is the key of `repair_parts`?

**4.2** Someone wants these columns in `repair_parts`: `part_name`, `repaired_on`, `qty`. Which may stay? Which must go, and where?

---

## Part 5: Third normal form (session 6)

**5.1** In a `water_points` table (key `point_no`), which column depends on something that is **not** the key?

**5.2** Where does it go?

---

## Part 6: Build it and join it back (session 6)

**6.1** List the 5 tables, with the key of each.

**6.2** Open a new database in DB Browser and build them. (Check with the script in the answers.)

**6.3** Write the JOIN that rebuilds the flat sheet, one row per part used.

**6.4** How many bolts were used in total? Which water point was repaired most often?

**6.5** Is it fine to print a flat report for the water committee meeting? Why?

---
---

## ANSWERS

### Part 1

**1.1** 3 times (rows R1, R3, R6).

**1.2** WP02, Hillside tap: `0700000102` on R2, `0700000120` on R5. You cannot tell which is right; ask the caretaker.

**1.3** Not properly. Every row is a repair. You would have to make a fake "repair" row with no parts and no date.

**1.4** The Valley well (WP03) disappears: its name, village, district and caretaker phone were only on row R4.

### Part 2

**2.1** `part1, qty1, part2, qty2`: a **repeating group**. Also "Who used a bolt?" means looking in two columns.

**2.2** There is no column for it. That is the problem 1NF fixes.

**2.3** 9 rows:

| repair_id | part | qty |
|---|---|---|
| R1 | pump handle | 1 |
| R1 | bolt | 4 |
| R2 | tap washer | 2 |
| R3 | chain | 1 |
| R4 | rope | 1 |
| R4 | bucket | 1 |
| R5 | tap washer | 1 |
| R5 | bolt | 2 |
| R6 | bolt | 6 |

### Part 3

**3.1** One-to-many.

**3.2** Many-to-many. You need a linking table: `repair_parts`.

### Part 4

**4.1** The pair `repair_id` + `part_id`.

**4.2** `qty` stays: it depends on both (how many bolts **in this repair**). `part_name` goes to a **parts** table: it depends only on `part_id`. `repaired_on` goes to a **repairs** table: it depends only on `repair_id`. (Both broke "the whole key".)

### Part 5

**5.1** `district`: it depends on the **village**, not on the water point.

**5.2** In a **villages** table: `village` (key), `district`. The water_points table keeps `village` and points to it.

### Part 6

**6.1**

| Table | Key |
|---|---|
| villages | village |
| water_points | point_no |
| parts | part_id |
| repairs | repair_id |
| repair_parts | repair_id + part_id |

**6.2** The script (WP02's phone: the caretaker said `0700000102` is right):

```sql
CREATE TABLE villages (
  village  TEXT PRIMARY KEY,
  district TEXT NOT NULL
);

CREATE TABLE water_points (
  point_no        TEXT PRIMARY KEY,
  point_name      TEXT NOT NULL,
  village         TEXT NOT NULL REFERENCES villages(village),
  caretaker_phone TEXT
);

CREATE TABLE parts (
  part_id   INTEGER PRIMARY KEY,
  part_name TEXT NOT NULL UNIQUE
);

CREATE TABLE repairs (
  repair_id   TEXT PRIMARY KEY,
  point_no    TEXT NOT NULL REFERENCES water_points(point_no),
  repaired_on TEXT NOT NULL
);

CREATE TABLE repair_parts (
  repair_id TEXT NOT NULL REFERENCES repairs(repair_id),
  part_id   INTEGER NOT NULL REFERENCES parts(part_id),
  qty       INTEGER NOT NULL CHECK (qty > 0),
  PRIMARY KEY (repair_id, part_id)
);

INSERT INTO villages (village, district) VALUES
('Riverside', 'North'),
('Hillside',  'North'),
('Valley',    'South');

INSERT INTO water_points (point_no, point_name, village, caretaker_phone) VALUES
('WP01', 'Riverside borehole', 'Riverside', '0700000101'),
('WP02', 'Hillside tap',       'Hillside',  '0700000102'),
('WP03', 'Valley well',        'Valley',    '0700000106');

INSERT INTO parts (part_id, part_name) VALUES
(1, 'pump handle'),
(2, 'bolt'),
(3, 'tap washer'),
(4, 'chain'),
(5, 'rope'),
(6, 'bucket');

INSERT INTO repairs (repair_id, point_no, repaired_on) VALUES
('R1', 'WP01', '2026-02-03'),
('R2', 'WP02', '2026-03-11'),
('R3', 'WP01', '2026-05-20'),
('R4', 'WP03', '2026-06-02'),
('R5', 'WP02', '2026-09-14'),
('R6', 'WP01', '2026-11-30');

INSERT INTO repair_parts (repair_id, part_id, qty) VALUES
('R1', 1, 1),
('R1', 2, 4),
('R2', 3, 2),
('R3', 4, 1),
('R4', 5, 1),
('R4', 6, 1),
('R5', 3, 1),
('R5', 2, 2),
('R6', 2, 6);
```

Check: villages 3, water_points 3, parts 6, repairs 6, repair_parts 9.

**6.3**

```sql
SELECT r.repair_id, w.point_no, w.point_name, w.village, v.district,
       w.caretaker_phone, p.part_name, rp.qty, r.repaired_on
FROM repair_parts AS rp
JOIN repairs      AS r ON rp.repair_id = r.repair_id
JOIN parts        AS p ON rp.part_id = p.part_id
JOIN water_points AS w ON r.point_no = w.point_no
JOIN villages     AS v ON w.village = v.village
ORDER BY r.repair_id, p.part_name;
```

Result: 9 rows, starting `R1, WP01, Riverside borehole, Riverside, North, 0700000101, bolt, 4, 2026-02-03` and ending `R6, WP01, Riverside borehole, Riverside, North, 0700000101, bolt, 6, 2026-11-30`. WP02's phone is now the same on every row.

**6.4**

```sql
SELECT p.part_name, SUM(rp.qty) AS used
FROM repair_parts AS rp
JOIN parts AS p ON rp.part_id = p.part_id
GROUP BY p.part_name
ORDER BY used DESC;
```

→ **bolt 12** (4 + 2 + 6), then tap washer 3, and 1 each of the others.

```sql
SELECT w.point_name, COUNT(*) AS repairs
FROM repairs AS r
JOIN water_points AS w ON r.point_no = w.point_no
GROUP BY w.point_no
ORDER BY repairs DESC;
```

→ **Riverside borehole 3**, Hillside tap 2, Valley well 1.

**6.5** Yes. A printed report is a picture for reading, made from the tables on one day. Nobody types into it. The true copy of each fact stays in one place in the database.

**Bonus check, the problems are gone:**

- Insert: `INSERT INTO water_points (point_no, point_name, village, caretaker_phone) VALUES ('WP04', 'School tap', 'Valley', '0700000130');` works with no repair.
- Delete: removing repair R4 (first its `repair_parts` rows, then the `repairs` row) leaves the Valley well in `water_points`.
- The foreign keys protect the links: `DELETE FROM repairs WHERE repair_id = 'R1';` is refused (`FOREIGN KEY constraint failed`) while R1 still has parts in `repair_parts`.
