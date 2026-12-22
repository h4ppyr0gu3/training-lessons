# Session 10: Python Projects for Real Life

**Time:** 90 minutes (best as two sessions of 60-90 minutes) · **Computer needed:** Yes · **Internet:** Not needed · **Outcomes:** PR7, PR8, PR9, practice of PR6 and PR11 · **Handouts:** [Python Practice Projects](../handouts/python-practice-projects.md), [Python Cheat Sheet](../handouts/python-cheat-sheet.md), [Common Errors and Fixes](../handouts/common-errors-and-fixes.md), [Terminal Cheat Sheet](../handouts/terminal-cheat-sheet.md)

## Objectives

By the end, learners can:
- Build **market calculator v2**, the grown-up version of the market calculator from sessions 5 and 7: several items in a loop until a blank line, the amounts kept in a list, a running total, the number of items and the average price per kg. It does not crash on a word instead of a number (`try` / `except ValueError`) or when there are no items (check before dividing).
- Run it from the terminal with `python market2.py`.
- Type, run and test a second small program that solves a real problem (optional projects A-D).
- Change a program to fit their own life (their crop, their market, their market days).
- Test a program with normal answers and edge cases (zero, a word, a minus number), and fix bugs using the error museum skills from session 9.
- Show their program to the group and explain what 2-3 lines do.

## Materials

- Laptops with Thonny, the `programs` folder and the terminal.
- Printed **Python Practice Projects** handout (the full code for market calculator v2 and the 4 option projects).
- USB stick with the project files already typed (`market2.py`, `goat.py`, `price.py`, `quiz.py`, `stall.py`), for groups whose typing is slow.
- Each group's `market.py` from session 7, and their market lists from the session 5 homework (items, kg, price per kg).
- Flip chart: the "test table" (below).
- Calculators or phones, to check the program's answers by hand.

## Timed plan

| Time | Activity |
|---|---|
| 0-10 min | Warm-up: "A customer buys more than one thing. What must `market.py` do now?" |
| 10-25 min | Market calculator v2, step 1: a loop until a blank line, with a running total |
| 25-45 min | Step 2: the list, the count, the average with a zero check, and `try` / `except` |
| 45-55 min | Test v2 with the test table; run it from the terminal |
| 55-75 min | Option projects A-D: choose one, type or load it, run, test, change it to fit your life |
| 75-90 min | Show-and-tell: each group runs v2 or its option project for everyone, from the terminal |

If you use two sessions: session A = market calculator v2, all of it, tested and run from the terminal. Session B = one option project, change it, show-and-tell, and the check for understanding.

## Trainer script

**Warm-up:**

> "You have learned all the tools: print, input, tins, types, int, if, loops and lists, and you know how to read an error. A carpenter who knows the saw, the hammer and the nails can now build a chair. Today we build real things.
>
> Every program is: **ask** (input), **think** (calculate and decide), **tell** (print). Like a market trader: the customer asks for 3 kg, the trader works out the price, the trader tells the price."

**Testing:**

> "Before you trust a program, test it. A farmer checks the water tank for leaks before the dry season; you don't wait until the water is gone. We test with a normal answer, a big answer, a zero, a minus number, and a wrong answer like a word instead of a number. Zero is the one that most often breaks a program. Then we check the answer with a phone calculator."

**Market calculator v2:**

> "Remember `market.py`? It asks for one item: kg, price, total. But a real customer buys tomatoes **and** onions **and** beans. We need the questions again and again (a **loop**), a tin that grows (a **total**), a row of tins for every amount (a **list**), and a way to stop when the customer has finished: she presses Enter on an empty line, like saying 'that's all'.
>
> And it must never crash in front of a customer. Remember the error museum: a word instead of a number gives `ValueError`, sharing among nothing gives `ZeroDivisionError`. Today we put a net under both."

**Your own numbers:**

> "The prices in the examples are only examples. Prices change from market to market and month to month. When you use the program, type **your** local price."

## Headline project: Market Calculator v2 (`market2.py`), everyone

Every group builds this first. It is the program in the learning plan's milestones: the market calculator grows up. Build it in two steps. Keep `market.py` as it is; save the new program as `market2.py` in `programs`.

### Step 1: many items, a running total (`market2.py`, first version)

```python
total = 0
while True:
    kg_text = input("How many kg? ")
    if kg_text == "":
        break
    kg = float(kg_text)
    price = float(input("Price per kg? "))
    total = total + kg * price
    print("Total so far:", total)
print("Total to pay:", total)
```

Test run (example prices only; press Enter on the empty line to finish):
```
How many kg? 2.5
Price per kg? 120
Total so far: 300.0
How many kg? 3
Price per kg? 80
Total so far: 540.0
How many kg? 
Total to pay: 540.0
```

New words:
- `while True:` is a loop that goes on and on, like Scratch's `forever`.
- `kg_text == ""` asks: "Did she type nothing at all?" Two quotes with nothing between them is **empty text**.
- `break` means **leave the loop now**. The program jumps to the first line after the loop (the line that is not pushed in).
- We keep the answer as text first (`kg_text`), because an empty answer cannot become a number: `float("")` is a `ValueError`.

Now break it on purpose: type `two` for the kg. The program crashes with `ValueError: could not convert string to float: 'two'`. Ask: "Which museum station was this?" Step 2 fixes it.

### Step 2: the full program (`market2.py`)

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

**What the new lines do**
- `amounts = []`: an empty **list**, a row of tins with nothing in it yet. `amounts.append(amount)` adds each item's money to the end of the row.
- `total_kg`: a second tin that adds up all the kg.
- `try:` / `except ValueError:`: "Try to turn the answers into numbers. If someone types a word, do not crash: say so instead." (The net under the ladder, from the error museum.)
- `continue`: **go back to the top of the loop now** and ask again. The bad item is not added.
- `len(amounts)`: how many tins are in the row, so how many items.
- `if total_kg > 0:`: **check before you divide.** With no items, `total_kg` is 0, and you cannot share money among 0 kg.
- `round(..., 2)`: money with 2 numbers after the dot.
- Average price per kg = all the money ÷ all the kg. That is the price she paid for 1 kg, on average.

**Test run 1, a normal customer** (example prices only):
```
=== Market Calculator v2 ===
Press Enter on an empty line when you have finished.
How many kg? 2.5
Price per kg? 120
This item: 300.0
Total so far: 300.0
How many kg? 3
Price per kg? 80
This item: 240.0
Total so far: 540.0
How many kg? 1.5
Price per kg? 200
This item: 300.0
Total so far: 840.0
How many kg? 
Number of items: 3
Total to pay: 840.0
Average price per kg: 120.0
```
Check by hand: 300 + 240 + 300 = 840. All the kg: 2.5 + 3 + 1.5 = 7. 840 ÷ 7 = 120.

**Test run 2, words instead of numbers:**
```
=== Market Calculator v2 ===
Press Enter on an empty line when you have finished.
How many kg? two
Please type a number, like 2.5. Let's do that item again.
How many kg? 2
Price per kg? ten
Please type a number, like 2.5. Let's do that item again.
How many kg? 2
Price per kg? 50
This item: 100.0
Total so far: 100.0
How many kg? 
Number of items: 1
Total to pay: 100.0
Average price per kg: 50.0
```

**Test run 3, no items at all** (press Enter straight away):
```
=== Market Calculator v2 ===
Press Enter on an empty line when you have finished.
How many kg? 
Number of items: 0
Total to pay: 0
No kg entered, so there is no average price.
```
No crash. Without the `if total_kg > 0:` check, this run ends in `ZeroDivisionError: division by zero`. Try it: put a `#` in front of the `if`, `else` and last `print` lines, take the 4 spaces off the average line, and run again. Then put it back.

Point out: `Total to pay: 0` (no dot) in run 3 but `840.0` in run 1. The tin started as the integer `0`; adding a float made it a float. Same amount, different type.

**Run it from the terminal:**
```
cd programs
python market2.py
```
(Linux: `python3 market2.py`.) Use ↑ to run it again for the next customer. Ctrl+C stops it at any time.

**Change it** (fast groups):
- Ask for the item name too (`name = input("Item: ")`) and print it with each line.
- At the end, print every amount in the list with a `for` loop: `for a in amounts:`.
- Print the most expensive item with `max(amounts)`.

## Option projects (choose one after v2)

Each group picks **one**. Fast groups can do a second. Full code with explanations is on the handout. Here is the code and a test run for the trainer.

### Project A: Goat Calculator (`goat.py`)

Ask how many goats, the price, and how many to sell. Tell the money and how many are left.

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

Test run (example numbers only):
```
=== Goat Calculator ===
How many goats do you have? 12
Price of one goat at your market: 5000
How many goats do you want to sell? 4
Money from the sale: 20000
Goats left: 8
```

Ideas to change it: chickens instead of goats; add the cost of transport to market and take it away from the money; change the warning number.

### Project B: Market Price Converter (`price.py`)

A trader buys a full bag and sells by the kg. The program works out the price per kg and what a customer pays.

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

Test run (example numbers only):
```
=== Market Price Converter ===
Price of one full bag: 4500
How many kg in one bag? 90
Price for 1 kg: 50.0
How many kg does the customer want? 5
Customer pays: 250.0
```

`round(x, 2)` keeps 2 numbers after the dot, like cents. Ideas to change it: add a profit amount per kg; use the local measure (tin, cup, basin) instead of kg.

### Project C: Quiz (`quiz.py`)

Questions and answers in two lists. The program counts the score.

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

Test run:
```
=== Farm and Computer Quiz ===
How many legs does a goat have? 4
Correct!
Which key undoes a mistake together with Z? (Ctrl or Alt) Ctrl
Correct!
Is a phone number text or number? number
Not quite. The answer is: text
Your score: 2 out of 3
```

Note: `Ctrl ` with a capital and a space is still correct, because of `.strip().lower()`. Answers in the `answers` list must be written in **small letters**. Ideas to change it: questions in the local language; questions about crops, animals or the market.

### Project D: Market Stall Profit Calculator (`stall.py`)

A trader goes to market 3 days a week. Each day: money taken minus costs (stock, transport, stall fee) = profit. The program adds the days up and gives advice.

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

Test run (example numbers only):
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

Explain the minus number on Thursday: costs were bigger than the money taken, so the profit is `-300`. A minus profit is a **loss**. Check it by hand with the group: 1000 - 300 + 1500 = 2200.

Point out the three ideas working together: a **list** of days, a **loop** that asks the same questions for each day, and a **tin** `total` that grows each time round. `day + " - money taken: "` joins two pieces of **text** to make the question.

Ideas to change it: use your own market days; add a fourth day with `.append()`; for a dairy farmer, change it to litres of milk per cow (morning + evening) and the total for the week.

## Hands-on activity (step by step)

1. **Market calculator v2 first:** every group types Step 1, runs it, breaks it with a word, then types Step 2. Slow typists load `market2.py` from the USB stick and read it line by line. Fill in the test table below for v2 (normal, a word, nothing at all, a big number, 0 kg). Then run it **from the terminal**.
2. **Choose:** each group chooses A, B, C or D. Write the group name and project on the board.
3. **Type or load:** the Driver types from the handout while the Navigator reads each line out loud, including the symbols ("open bracket, quote..."). Slow typists: load the file from the USB stick and read it line by line instead.
4. **Save** in `programs` with the project name, then **Run** (F5). Run the finished program once from the terminal too: `python goat.py` (Linux: `python3 goat.py`).
5. **Fix errors:** read the last red line; find the line number; check the "big three" (colon, indent, `=` vs `==`) and pairs of brackets and quotes.
6. **Test table:** copy this on paper and fill it in:

   | Test | What I typed | What the program said | Correct? (check with a phone calculator) |
   |---|---|---|---|
   | Normal | | | |
   | Big number | | | |
   | Zero | | | |
   | A minus number | | | |
   | A word instead of a number | | | |

   For "a word instead of a number" the program crashes with `ValueError`. For "zero", Project B (bag of 0 kg) crashes with `ZeroDivisionError`. Ask: "Which museum station was this?" Fast groups fix it with what they learned in session 9: `if bag_kg > 0:` or `try` / `except`. See the challenges on the handout.
7. **Change it:** change at least **one** thing to fit your life: a question, a number, a message, the language.
8. **Show-and-tell:** each group runs their program **from the terminal** on one laptop, everyone watches. The group explains 2-3 lines. Others ask one question.

## Unplugged fallback

1. Each group gets the project code on paper.
2. One learner is "Python", one is the "user", one keeps the tins (variables), one is the "screen" and writes the output on paper.
3. Walk through the program line by line with real numbers. Check the result with a phone calculator.
4. Then the group writes the **changed** version on paper and walks through it again.
5. Show-and-tell works the same: the group "runs" their paper program in front of everyone.

## Check for understanding

| Question | Answer |
|---|---|
| 1. Every program we wrote does three things. What are they? | Ask (input), think (calculate / decide), tell (print). |
| 1a. In `market2.py`, how does the customer say "that's all"? Which line notices it? | She presses Enter on an empty line. `if kg_text == "":` then `break` leaves the loop. |
| 1b. In `market2.py`, what happens if she types `two` for the kg? Which lines stop the crash? | It says "Please type a number..." and asks again. `try:` / `except ValueError:` catch the error; `continue` goes back to the top of the loop. |
| 1c. Why do we check `if total_kg > 0:` before the average? | With no items, `total_kg` is 0. Dividing by 0 gives `ZeroDivisionError`. |
| 1d. What does `len(amounts)` tell us? | How many items are in the list, so how many items she bought. |
| 2. In `stall.py`, on one day the money taken is 2500 and the costs are 2800. What profit is printed? What does it mean? | `-300`. A minus profit means a loss: the costs were bigger than the money taken. |
| 3. In `quiz.py`, why do we use `.strip().lower()`? | So `Text`, `TEXT` and `text ` with a space all count as correct. |
| 4. In `goat.py`, what happens if you try to sell 15 goats but have 12? | It says "You cannot sell more goats than you have!" |
| 5. In `price.py` you type `0` for the kg in one bag. What happens? How do you fix it? | It crashes with `ZeroDivisionError: float division by zero`. Check first: `if bag_kg > 0:` before dividing, `else:` print a message. |
| 6. Practical: change one project so it fits your life, run it, and explain one line. | Program runs; learner explains the line correctly. |
| 7. Practical: run `market2.py` from the terminal for your own 3 market items, then once with no items. | `python market2.py`; the totals match a phone calculator; no crash with no items. |

## Homework / practice

- Finish the change you started. Write down on paper what you changed.
- Think of one more problem in your life a small program could help with (counting eggs, saving money each week, water used per day). Write the **ask / think / tell** for it.
- Try the extra challenges on the Python Practice Projects handout.

## Trainer tips

- Market calculator v2 is the headline: every learner should run it and explain at least the `break`, the `try` / `except` and the `if total_kg > 0:` lines. The option projects are extra.
- `break` and `continue` are new. Act them out: a learner walks round a circle of chairs (the loop); "break" = walk out of the circle; "continue" = go straight back to the first chair.
- Hand-typed code is good practice, but don't let slow typing kill the fun. Load from USB if a group is stuck after 20 minutes.
- Prices in examples are **made up**. Always tell learners to use their own local prices.
- For the stall project, let learners use their own real (or realistic) takings and costs. Do not suggest what a "normal" profit is; it differs by market and product.
- The quiz is the most popular with mixed-literacy groups: they can record questions in the local language.
- Keep the best programs from each group on the USB stick and show them to the next class.
- Run the [final check](final-check.md) (spoken request + three planted bugs) after this session, or in its second half if you split it.
- Optional next step for keen groups: [Session 11, micro:bit](session-11-optional-microbit.md).
