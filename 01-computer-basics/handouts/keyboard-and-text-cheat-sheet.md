# Computer Basics: Keyboard & Text Cheat Sheet

Keep this next to your computer. Practise one row every day.

## 1. The special keys

The blinking line in your text is the **text cursor**: it shows where the next letter goes. (The mouse pointer is different: see [Cursor shapes](cursor-shapes.md).)

| Key | What it does | Try it |
|---|---|---|
| **Esc** (Escape) | Cancel, close a menu, get out of full screen | Open a menu, press Esc |
| **F1 – F12** (Function keys) | Special jobs. **F1** help · **F2** rename a file · **F5** refresh a web page · **F11** full screen | Press F5 on a web page |
| **Tab** | Jump to the next box in a form | Fill a form without the mouse |
| **Caps Lock** | Turns ALL CAPITALS on or off. A small light shows when it is on | Type your name with it on, then off |
| **Shift** | Hold it for ONE capital letter or the top symbol on a key: `a → A`, `1 → !`, `2 → @` | Type your email address (`@`) |
| **Ctrl** (Control) | Does nothing alone. Hold it with another key for shortcuts | See section 2 |
| **Super / Windows ⊞** | Opens the menu where you find your apps. Type an app's name to search | Press it, type "calc", press Enter |
| **Alt** (Alternate) | Opens menus; used in shortcuts like Alt + Tab | See section 2 |
| **Num Lock** | For the number pad on the right. **On:** it types numbers. **Off:** the keys move like arrows | Turn it off and try typing 7 8 9 |
| **Backspace** | Deletes the letter to the **left** of the text cursor | |
| **Delete** | Deletes the letter to the **right** of the text cursor | |
| **Enter** | Confirms, or starts a new line | |
| **Space bar** | A gap between words | |
| **Arrow keys** | Move the text cursor without the mouse | |

> **Caps Lock or Shift?** Use **Shift** for one capital (the start of a name). Use **Caps Lock** only for a long word in capitals, then turn it **off** again.

## 2. Shortcuts (hold the first key, tap the second, let go)

| Shortcut | Job |
|---|---|
| **Ctrl + C** | Copy |
| **Ctrl + V** | Paste |
| **Ctrl + X** | Cut (copy and remove) |
| **Ctrl + Z** | Undo a mistake. Your best friend! |
| **Ctrl + Y** | Redo (undo the undo) |
| **Ctrl + S** | Save |
| **Ctrl + A** | Select everything |
| **Ctrl + F** | Find a word on the page |
| **Ctrl + P** | Print |
| **Alt + Tab** | Switch between open windows |
| **Alt + F4** | Close the window |
| **Super / ⊞** | Open the apps menu |
| **Super + L** | Lock the computer when you walk away (Windows and Ubuntu). **Always do this!** |
| **Ctrl + Alt + Delete** | Lock, switch user, or open Task Manager when something is stuck (Windows) |
| **Ctrl + click** on a link | Open the link in a **new tab** (browser). In Writer: open the link |

**In LibreOffice Writer** (more in the [Writer handout](libreoffice-writer-basics.md)):

| Shortcut | Job |
|---|---|
| **Ctrl + B** / **Ctrl + I** / **Ctrl + U** | **Bold** / *italic* / underline |
| **Ctrl + 1** / **Ctrl + 0** | Heading 1 / back to normal text |
| **Ctrl + K** | Make a link |
| **F7** | Check spelling |
| **Ctrl + Shift + S** | Save As (a new name or type) |

## 3. Text and numbers are different

A computer stores `"1"` (**text**, in quotes) differently from `1` (a **number**).

| | Text | Number |
|---|---|---|
| Looks like | `"1"` | `1` |
| `+` does | Joins: `"1" + "1" = "11"` | Adds: `1 + 1 = 2` |
| Sorting `10, 2, 9` | `"10", "2", "9"` (it looks at the first character) | `2, 9, 10` |
| Use it for | Names, **phone numbers**, ID numbers, number plates | Amounts, counts, prices, ages |

> **Why phone numbers are text:** save `0712 345 678` as a number and the computer drops the first `0`. You never add or multiply phone numbers, so keep them as text.

## 4. Capital letters: sometimes they matter, sometimes not

To a computer, `A` and `a` are **different letters**.

| Where | Do capitals matter? |
|---|---|
| **Passwords** | **Yes.** `Gate2024` ≠ `gate2024`. If a correct password fails, check Caps Lock first |
| Usernames | Depends on the system |
| Email addresses | Usually **no**: `John@mail.com` reaches the same person as `john@mail.com` |
| Web addresses (the site name) | **No** |
| Searching a database | Depends on **how** you search (see below) |

### Searching a database: `=`, `LIKE` and `ILIKE`

Imagine a table `people` with these names: `John`, `JOHN`, `Joan`, `Mary`, `josephine`, `Peter`.

| Search | Finds | Why |
|---|---|---|
| `WHERE name = 'john'` | nothing | `=` needs an **exact** match, capitals included |
| `WHERE name = 'John'` | `John` | Exact match |
| `WHERE name LIKE 'Jo%'` | `John`, `Joan` | `%` means "anything after". In PostgreSQL `LIKE` still checks capitals, so `JOHN` and `josephine` are missed (SQLite's `LIKE` ignores capitals) |
| `WHERE name ILIKE 'john'` | `John`, `JOHN` | `ILIKE` = "LIKE, **ignoring** capitals" |
| `WHERE name ILIKE 'jo%'` | `John`, `JOHN`, `Joan`, `josephine` | Ignores capitals **and** allows anything after `jo` |

Wildcards:
- `%` = any number of characters (`'jo%'` → John, Joan, josephine)
- `_` = exactly one character (`'J_hn'` → John)

Notes for the trainer:
- `ILIKE` is a **PostgreSQL** keyword. In other databases, use `LOWER(name) = LOWER('John')`, which works almost everywhere.
- Some systems (MySQL by default, many search boxes) ignore capitals automatically. Others don't. **Never assume. Test with a capital and a small letter.**
- Many forms have **no checking (validation)**, so the same person may be typed as `John`, `JOHN` and `john `, sometimes with a hidden space at the end. That is why ignoring-capitals search matters, and why we type carefully.

## 5. Daily practice (10 minutes)

1. Type your full name, using **Shift** for the capitals only.
2. Type your phone number and email address, and find the `@` key.
3. Copy a sentence (**Ctrl + C**) and paste it 3 times (**Ctrl + V**). Undo once (**Ctrl + Z**).
4. Open two apps (for example Writer and Calculator) and switch between them with **Alt + Tab**.
5. Lock the computer with **Super + L** before you walk away.
