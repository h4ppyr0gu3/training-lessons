# Session 8: Text vs Numbers, and Capital Letters

**Time:** 90 minutes · **Internet:** not needed · **Outcomes:** CB8, CB9 · **Handout:** [Keyboard & text cheat sheet](../handouts/keyboard-and-text-cheat-sheet.md) (sections 3 and 4) · **Videos:** 1.9 Text vs numbers, 1.10 Capitals and searching

## Objectives

By the end, each learner can:

1. Say whether something should be stored as **text** or as a **number** (price, phone number, ID number, count). **(CB8)**
2. Explain why `"1"` and `1` are different (`"1"` joined to `"1"` gives `"11"`), and why text sorts `"10"` before `"9"`. **(CB8)**
3. Keep the first `0` of a phone number in a spreadsheet. **(CB8)**
4. Explain where capital letters matter (passwords: yes; email addresses: usually no). **(CB9)**
5. Find names written in different ways (`John`, `JOHN`, `john `) by searching without "match case". **(CB9)**
6. Read a simple database search with `=`, `LIKE` and `ILIKE`, and the `%` and `_` wildcards, done on the board with name cards. **(CB9)** Everyone does the card version; the full table is for stronger learners.

## Materials

- Laptops with **LibreOffice Calc** (spreadsheet) and **LibreOffice Writer** (free; install before class)
- Cheat sheet, sections 3 and 4
- **Number cards:** cards with `2`, `9`, `10`, `100`, `21` written large
- **Name cards:** `John`, `JOHN`, `john ` (draw a small box after it to show the hidden space), `Joan`, `Mary`, `josephine`, `Peter`
- A practice file `names.odt` in `Practice` (or type it in class; AutoCorrect must be off, see session 3, or Writer will change `john` to `John`):
  ```
  John
  JOHN
  john
  Joan
  Mary
  josephine
  Peter
  ```

## Timed plan

| Time | What happens |
|---|---|
| 0-10 min | Warm-up: find `prices-notice.pdf` from last session and open it (review). |
| 10-20 min | Market talk: what do we add, and what do we never add? Text vs number. |
| 20-40 min | Hands on in Calc: phone number loses its 0; sorting text vs numbers; joining. |
| 40-50 min | Capital letters: password demo, email. |
| 50-65 min | Hands on in Writer: find names with and without "Match case"; the hidden space. |
| 65-80 min | Card games (sorting and searching), including the name-card "database" search. Full database table for stronger learners. |
| 80-90 min | Check, homework. |

## Trainer script

**Text vs numbers (market talk):**

> "At the market you add prices: 50 and 30 makes 80. Those are **numbers**: you do sums with them. Now, your phone number: 0712 345 678. Do you ever add two phone numbers together? No! It is not a quantity. It is a **name made of digits**. The computer calls this **text**."

> "To the computer, **text** is like letters painted on a sign. `1` painted on a sign is just a shape. A **number** is like a pile of stones: you can count it, add, take away."

**The missing 0:**

> "If you tell the computer a phone number is a number, it says: 'a number never starts with 0', and throws the 0 away. `0712345678` becomes `712345678`. Now the number is wrong! So phone numbers, ID numbers, number plates: keep them as text."

**Sorting:**

> "Text is sorted like names in a register: look at the **first letter** first. `"10"` starts with `1`, and `"9"` starts with `9`. `1` comes before `9`, so `"10"` comes before `"9"`. Like `Abel` comes before `Bob` even though Abel is a longer name. Numbers are sorted by **size**: 2, 9, 10."

**Joining text:**

> "When you put two texts together, the computer **joins** them, like tying two ropes: `"1"` and `"1"` makes `"11"`. When you add two numbers, 1 and 1 makes 2. In programming (next topic) you will see `"1" + "1"` gives `"11"`. That surprise comes from here."

**Capital letters:**

> "To the computer, big `A` and small `a` are different letters, like a goat and a sheep: they look similar but they are not the same animal."
> "**Passwords:** capitals matter. `Market5` and `market5` are two different passwords. If your password is right but does not work, look at the Caps Lock light."
> "**Email addresses:** capitals usually do not matter. `Amina@example.com` and `amina@example.com` reach the same person. Still, type them in small letters to be safe."

**Names typed in many ways:**

> "Imagine three clerks write the same customer in the book: one writes `John`, one writes `JOHN`, one writes `john` with an extra space after it. To a person it is the same man. To the computer, they are three different words. Many forms on computers do not check this. That is why we search carefully, and why we type carefully."

## Hands-on activity (step by step)

Driver changes at each ⟳.

**A. The missing 0 (LibreOffice Calc, 10 min)**

1. Open **LibreOffice Calc** (Super, type `calc`, choose LibreOffice Calc, not Calculator).
2. Click cell **A1**. Type `0712345678`. Press **Enter**.
3. Look: it shows `712345678`. The 0 is gone!
4. Click **A2**. Type `'0712345678` (an apostrophe `'` first). Press **Enter**. The 0 stays. The apostrophe tells Calc: "this is text". (The `'` is not shown in the cell.)
5. Look: numbers sit on the **right** of the cell, text sits on the **left**. A quick way to see which is which.

⟳

**B. Sorting (10 min)**

1. In column **C**, type these as **numbers** (one per cell, C1 to C5): `10`, `2`, `9`, `100`, `21`.
2. Leave column **D** empty. In column **E**, type them as **text** (with apostrophe): `'10`, `'2`, `'9`, `'100`, `'21`. (The empty column matters: if the next column has data, Calc asks whether to sort it too. If that box appears, click **Current selection**.)
3. Select C1:C5 (drag). Menu **Data > Sort Ascending**. Result: `2, 9, 10, 21, 100`.
4. Select E1:E5. **Data > Sort Ascending**. Result: `10, 100, 2, 21, 9`. Sorted like words!
5. Discuss: which is right for prices? (Numbers.) For phone numbers? (Text, and we do not sort them by size anyway.)

⟳

**C. Joining vs adding (5 min)**

1. In **G1** type `=1+1` Enter. Result: `2`.
2. In **G2** type `="1"&"1"` Enter. Result: `11`, sitting on the **left** of the cell: it is text. The `&` joins text.
3. Say: "Adding stones makes a bigger pile. Joining signs makes a longer sign."

⟳

**D. Find names with and without capitals (LibreOffice Writer, 15 min)**

1. Open `names.odt` from `Practice` (or type the list: `John`, `JOHN`, `john ` with a space at the end, `Joan`, `Mary`, `josephine`, `Peter`, one per line).
2. Press **Ctrl+F**. The Find bar appears at the bottom.
3. Type `john`. Click **Find All**. Three are found: `John`, `JOHN`, `john`. (By default, Find ignores capitals.)
4. Tick **Match Case**. Click **Find All** again. Only `john` is found.
5. Untick **Match Case**. Press **Esc**.
6. **The hidden space:** click at the end of the `john ` line and press **Backspace** once. The space is removed (the cursor moves left but no letter disappears). That invisible space is why the computer may think `john ` and `john` are different.

**E. Password demo (trainer at the front, 5 min)**

On one laptop, lock the screen (Super+L). Turn **Caps Lock** on, type the practice password: it fails. Turn Caps Lock off, type it again: it works. Ask: "Why?"

## Card games (unplugged; also the fallback for the whole session)

**Sort the cards two ways (10 min):**

1. Give each group the number cards `2`, `9`, `10`, `100`, `21`.
2. "Sort them like **numbers**, smallest to biggest." → `2, 9, 10, 21, 100`.
3. "Now sort them like **words** in a register: look only at the first digit, then the second." → `10, 100, 2, 21, 9`.

**Text or number? (5 min):** Trainer holds up or says an item. Learners raise **one hand** for number (we do sums) or **both hands** for text (a name made of digits).

| Item | Answer |
|---|---|
| Price of a bag of maize | Number |
| Phone number | Text |
| National ID number | Text |
| Number of goats | Number |
| Car number plate | Text |
| Age | Number |
| Mobile money transaction code | Text |
| Litres of milk | Number |

**Search the name cards (5 min):** spread the name cards on the table. "Find `john`, capitals matter!" → only `john `. "Find `john`, capitals do not matter!" → `John`, `JOHN`, `john `. Point at the small box (hidden space) on `john `.

**Phone number fallback:** write `0712345678` on the board, then rub out the first 0 and ask "Can you call this number now?"

## Searching a database (everyone: the card version; stronger learners: the full table)

CB9 asks every learner to find `John` / `JOHN` / `john` with `=`, `LIKE`, `ILIKE`, `%` and `_`. No database software is needed: do it on the board with the name cards. **Everyone** does the `=`, `LIKE` and `ILIKE` rows below by moving cards ("exactly this", "starts with, capitals matter", "starts with, capitals don't matter") and says what `%` and `_` mean. Stronger learners read the SQL words too. Cheat sheet section 4 has the same idea with a slightly shorter list.

> "A **database** is a big, tidy register book kept by a computer. You ask it questions like 'show me everyone called John'. How you ask decides what you get."

| Search | Means | Finds (from the name cards) |
|---|---|---|
| `WHERE name = 'John'` | Exactly `John`, capitals and all | `John` |
| `WHERE name = 'john'` | Exactly `john` (no space) | nothing! (`john ` has a hidden space) |
| `WHERE name LIKE 'Jo%'` | Starts with `Jo`, capitals matter | `John`, `Joan` (not `JOHN`: `JO` ≠ `Jo`) |
| `WHERE name ILIKE 'jo%'` | Starts with `jo`, capitals do **not** matter | `John`, `JOHN`, `john `, `Joan`, `josephine` |
| `WHERE name LIKE 'J_hn'` | `J`, any **one** letter, `hn` | `John` |

Points to make:

- `%` = any number of letters (even none). `_` = exactly one letter.
- `ILIKE` works in **PostgreSQL**. Other databases do not have it; there you write `WHERE LOWER(name) LIKE 'jo%'` (make everything small letters first). `LOWER()` works almost everywhere.
- Some databases (for example MySQL with its usual settings) ignore capitals by default, and others do not. **Never assume. Test with `John` and `john`.**
- Hidden spaces: `'john '` is not equal to `'john'`. Some systems ignore spaces at the end in `=` comparisons, others do not. Cleaning data with `TRIM()` removes them.
- The real fix is at the start: forms that **check** what is typed (validation), and people who type carefully.

## Check for understanding

| # | Question / task | Answer |
|---|---|---|
| 1 | "Is a phone number text or a number? Why?" | Text: we never add phone numbers, and a number would lose the first 0. |
| 2 | "Sorted as text, which comes first: `"10"` or `"9"`?" | `"10"`, because `1` comes before `9`. |
| 3 | "Your password is correct but does not work. What do you check first?" | Caps Lock. |
| 4 | "Do capitals matter in an email address?" | Usually no. |
| 5 | Practical: "In Calc, type the phone number 0700 111 222 so the 0 stays." | Learner types `'0700111222` (or formats the cell as text). |
| 6 | Name cards on the table: "Which cards does `ILIKE 'jo%'` find? And `= 'John'`? What does `_` mean?" | `ILIKE 'jo%'`: `John`, `JOHN`, `john `, `Joan`, `josephine`. `= 'John'`: only `John`. `_` = exactly one letter. |

## Homework / practice

- Make a list of 10 things from your life with numbers in them (prices, ages, phone numbers, ID, plot number, bus number). Mark each **T** (text) or **N** (number).
- Look at your phone contacts: do you have the same person saved twice with different spellings? That is the `John`/`JOHN` problem in real life.
- Cheat sheet sections 3 and 4: read them with a partner.

## Trainer tips

- This session is about **ideas**, not keys. Use the market and the register book a lot.
- Calc can also keep the 0 if you format the cell as text first (right-click > Format Cells > Numbers > Category: Text). The apostrophe is quicker for beginners.
- In some countries, spreadsheets use `;` instead of `,` between values in formulas. The formulas here have none, so they work everywhere.
- Calc and Excel sometimes change things you type into dates (for example `3-4` may become a date). If learners see this, it is another example of "the computer guessing the type": same lesson.
- Keep the database part at card level for most learners. What every learner must show (CB9): exact match finds one spelling only; "ignore capitals" finds them all; `%` is any letters, `_` is one letter. The SQL words themselves come back in topic 4 (Databases).
