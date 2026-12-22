# Python Practice Projects

Type each program in **Thonny**. Save it in your `programs` folder. Press **F5** to run, or run it from the terminal: `cd programs`, then `python market2.py` (Linux: `python3 market2.py`). See the [Terminal Cheat Sheet](terminal-cheat-sheet.md).

**Prices in this sheet are examples only.** Use the price at **your** market.

Every program does 3 things: **Ask** (input) → **Think** (maths, if) → **Tell** (print).

Need help? Look at the [Python Cheat Sheet](python-cheat-sheet.md) and [Common Errors and Fixes](common-errors-and-fixes.md).

**Start with the Market Calculator v2.** Everyone does it. Then choose one of Projects A-D.

**Test every program** with a normal number, a big number, **0**, a minus number and a word. Zero breaks programs most often.

---

## Warm-up exercises

Write each one. Guess the answer **before** you run it.

**1. Eggs**
```python
chickens = int(input("How many chickens? "))
eggs = int(input("Eggs from one chicken in a week? "))
print("Eggs this week:", chickens * eggs)
```
Type 6 and 4. You should see: `Eggs this week: 24`

**2. Saving money**
```python
saved = 0
for week in range(1, 5):
    saved = saved + 200
    print("Week", week, "saved", saved)
```
You should see:
```
Week 1 saved 200
Week 2 saved 400
Week 3 saved 600
Week 4 saved 800
```
Change 200 to the amount **you** can save.

**3. Family greeting**
```python
family = ["Amina", "Joseph", "Grace"]
for person in family:
    print("Hello", person)
```
Put in the names of your family.

---

## Market Calculator v2 (everyone)

Your `market.py` asked about **one** item. A customer buys many things. This program asks again and again until you press **Enter** on an empty line.

```python
print("=== Market Calculator v2 ===")
print("Press Enter on an empty line when you have finished.")

amounts = []
total = 0
total_kg = 0

while True:
    kg_text = input("How many kg? ")
    if kg_text == "":
        break
    try:
        kg = float(kg_text)
        price = float(input("Price per kg? "))
    except ValueError:
        print("Please type a number, like 2.5. Let's do that item again.")
        continue
    amount = kg * price
    amounts.append(amount)
    total = total + amount
    total_kg = total_kg + kg
    print("This item:", round(amount, 2))
    print("Total so far:", round(total, 2))

print("Number of items:", len(amounts))
print("Total to pay:", round(total, 2))
if total_kg > 0:
    print("Average price per kg:", round(total / total_kg, 2))
else:
    print("No kg entered, so there is no average price.")
```

**What the lines do**
- `while True:`: ask again and again, like Scratch's `forever`.
- `if kg_text == "":` then `break`: an empty answer means "that's all". `break` leaves the loop.
- `try:` / `except ValueError:`: a word instead of a number does **not** crash the program. `continue` goes back and asks again.
- `amounts.append(amount)`: keep each item's money in a **list**. `len(amounts)` counts the items.
- `if total_kg > 0:`: **check before you divide.** No items means 0 kg.

**Example** (example prices only: 2.5 kg at 120, 3 kg at 80, 1.5 kg at 200, then Enter). Between your answers, the program prints:
```
This item: 300.0
Total so far: 300.0
This item: 240.0
Total so far: 540.0
This item: 300.0
Total so far: 840.0
Number of items: 3
Total to pay: 840.0
Average price per kg: 120.0
```

**Check by hand:** 300 + 240 + 300 = 840. Kg: 2.5 + 3 + 1.5 = 7. 840 ÷ 7 = ______ (Answer: 120)

**Test it**
- [ ] Type `two` for the kg. It says `Please type a number, like 2.5. Let's do that item again.`
- [ ] Press Enter straight away (no items). It says `No kg entered, so there is no average price.`
- [ ] Run it from the terminal: `python market2.py`.

**Change it**
- [ ] Ask for the name of each item and print it.
- [ ] At the end, print every amount: `for a in amounts:` then `print(a)`.
- [ ] Print the biggest amount: `print("Biggest item:", max(amounts))`. (Careful: with no items, `max()` gives an error. Put it inside the `if`.)

---

## Project A: Goat Calculator

```python
print("=== Goat Calculator ===")
goats = int(input("How many goats do you have? "))
price = int(input("Price of one goat at your market: "))
sell = int(input("How many goats do you want to sell? "))

if sell > goats:
    print("You cannot sell more goats than you have!")
else:
    money = sell * price
    left = goats - sell
    print("Money from the sale:", money)
    print("Goats left:", left)
    if left < 5:
        print("Warning: your herd is getting small.")
```

**What the lines do**
- Lines 2-4: **ask** three questions. `int()` makes the answers numbers.
- `if sell > goats`: you cannot sell goats you don't have.
- `money = sell * price`: **think**, the maths.
- `print`: **tell** the answer.
- `if left < 5`: a warning if few goats are left.

**Example** (12 goats, example price 5000, sell 4):
```
Money from the sale: 20000
Goats left: 8
```

**Change it**
- [ ] Use chickens, cows or sheep.
- [ ] Ask for the transport cost and take it away from the money.
- [ ] Change the warning number 5 to your own number.

---

## Project B: Market Price Converter

You buy a full bag. You sell by the kg.

```python
print("=== Market Price Converter ===")
bag_price = float(input("Price of one full bag: "))
bag_kg = float(input("How many kg in one bag? "))

price_per_kg = bag_price / bag_kg
print("Price for 1 kg:", round(price_per_kg, 2))

want_kg = float(input("How many kg does the customer want? "))
cost = want_kg * price_per_kg
print("Customer pays:", round(cost, 2))
```

**Example** (example bag price 4500, bag of 90 kg, customer wants 5 kg):
```
Price for 1 kg: 50.0
Customer pays: 250.0
```

`float()` lets you type numbers with a dot, like `2.5` kg.

**Change it**
- [ ] Add your profit: ask "Profit per kg?" and add it to `price_per_kg`.
- [ ] Use your local measure (tin, cup, basin) instead of kg.

---

## Project C: Quiz

```python
print("=== Farm and Computer Quiz ===")
questions = [
    "How many legs does a goat have? ",
    "Which key undoes a mistake together with Z? (Ctrl or Alt) ",
    "Is a phone number text or number? ",
]
answers = ["4", "ctrl", "text"]

score = 0
for i in range(len(questions)):
    reply = input(questions[i]).strip().lower()
    if reply == answers[i]:
        print("Correct!")
        score = score + 1
    else:
        print("Not quite. The answer is:", answers[i])

print("Your score:", score, "out of", len(questions))
```

**What the lines do**
- `questions` and `answers`: two **lists**. Question 0 goes with answer 0.
- `for i in range(len(questions))`: one round for each question.
- `.strip().lower()`: `Ctrl`, `CTRL` and `ctrl ` all count.
- `score = score + 1`: add a point to the tin.

**Important:** write the answers in **small letters**.

**Change it**
- [ ] Write 5 questions about your farm, your work or your village.
- [ ] Write the questions in your own language.
- [ ] Questions for your neighbours about crops, animals or prices.

---

## Project D: Market Stall Profit Calculator

You sell at the market 3 days a week. Money taken minus costs = profit.

```python
print("=== Market Stall Profit ===")
days = ["Tuesday", "Thursday", "Saturday"]
total = 0

for day in days:
    takings = int(input(day + " - money taken: "))
    costs = int(input(day + " - costs: "))
    profit = takings - costs
    print(day, "profit:", profit)
    total = total + profit

print("Total profit for the week:", total)
if total > 0:
    print("Well done. The stall made money.")
elif total == 0:
    print("No profit, no loss.")
else:
    print("Loss. Check your prices and your costs.")
```

**What the lines do**
- `days`: a **list** of market days.
- `for day in days`: ask the same 2 questions for each day.
- `profit = takings - costs`: **think**, the maths.
- `total = total + profit`: add each day's profit to the tin.
- `if / elif / else`: advice at the end.

**Example** (example numbers only):
```
=== Market Stall Profit ===
Tuesday - money taken: 3000
Tuesday - costs: 2000
Tuesday profit: 1000
Thursday - money taken: 2500
Thursday - costs: 2800
Thursday profit: -300
Saturday - money taken: 4000
Saturday - costs: 2500
Saturday profit: 1500
Total profit for the week: 2200
Well done. The stall made money.
```

**A minus number is a loss.** On Thursday the costs (2800) were more than the money taken (2500).

**Check by hand:** 1000 - 300 + 1500 = ______ (Answer: 2200)

**Change it**
- [ ] Put in your own market days.
- [ ] Use your real money taken and costs for one week.
- [ ] Dairy farmers: change it to litres of milk, morning and evening, for each cow.

---

## Challenge: stop the crash

Type a word like `ten` where a number is needed. The program crashes:
```
ValueError: invalid literal for int() with base 10: 'ten'
```

Fix: keep asking until the person types a number.

```python
text = input("How many goats? ")
while not text.isdigit():
    print("Please type a number, like 12")
    text = input("How many goats? ")
goats = int(text)
print("You have", goats, "goats")
```

Example:
```
How many goats? ten
Please type a number, like 12
How many goats? 12
You have 12 goats
```

`.isdigit()` asks: "Is this text only the digits 0-9?" (It does not accept a dot or a minus sign.)

Another way: **try**, and catch the error (from the error museum, session 9):

```python
try:
    goats = int(input("How many goats? "))
    print("You have", goats, "goats")
except ValueError:
    print("Please type a number, like 12")
```

Example:
```
How many goats? ten
Please type a number, like 12
```

---

## Challenge: stop the zero crash

In Project B, type `0` for the kg in one bag. The program crashes:
```
ZeroDivisionError: float division by zero
```

You cannot share a price among 0 kg. Fix: **check before you divide.**

```python
print("=== Market Price Converter ===")
bag_price = float(input("Price of one full bag: "))
bag_kg = float(input("How many kg in one bag? "))

if bag_kg > 0:
    price_per_kg = bag_price / bag_kg
    print("Price for 1 kg:", round(price_per_kg, 2))
    want_kg = float(input("How many kg does the customer want? "))
    cost = want_kg * price_per_kg
    print("Customer pays:", round(cost, 2))
else:
    print("A bag must hold more than 0 kg. Please start again.")
```

Example:
```
=== Market Price Converter ===
Price of one full bag: 4500
How many kg in one bag? 0
A bag must hold more than 0 kg. Please start again.
```

Test it again with 4500 and 90 and 5. You should still see `Price for 1 kg: 50.0` and `Customer pays: 250.0`.

---

## Challenge: bundles and leftovers

Pack eggs into trays. Use `//` for full trays and `%` for what is left.

```python
eggs = int(input("How many eggs? "))
tray = int(input("Eggs in one tray? "))
if tray > 0:
    print("Full trays:", eggs // tray)
    print("Eggs left over:", eggs % tray)
else:
    print("A tray must hold at least 1 egg.")
```

Type 100 and 30. You should see:
```
Full trays: 3
Eggs left over: 10
```
Change it for your own goods: bananas in bunches, tomatoes in crates, maize in bags.

---

## My own project

What problem could a small program solve for **you**?

| | My idea |
|---|---|
| **Ask** (what questions?) | |
| **Think** (what maths or decision?) | |
| **Tell** (what answer?) | |
