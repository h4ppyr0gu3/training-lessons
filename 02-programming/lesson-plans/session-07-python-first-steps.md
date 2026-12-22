# Session 7: Python, First Steps

**Time:** 90 minutes · **Computer needed:** Yes · **Internet:** Not needed · **Outcomes:** PR3, PR4 (first part), PR8, practice of PR11 · **Handouts:** [Python Cheat Sheet](../handouts/python-cheat-sheet.md), [Terminal Cheat Sheet](../handouts/terminal-cheat-sheet.md), [Keyboard & Text Cheat Sheet](../../01-computer-basics/handouts/keyboard-and-text-cheat-sheet.md)

## Objectives

By the end, learners can:
- Read the **market calculator** in Python next to the same program in Scratch, and say which Python line matches which block.
- Open Thonny, type a program, save it in the `programs` folder and run it, with **Run (F5)** and from the terminal (`python market.py`).
- Use `print()` to show words and numbers.
- Use variables (labelled tins) in Python.
- Use `input()` to ask a question.
- Turn text into a number with `int()` and explain why `"1" + "1"` gives `"11"`.
- Use `type()` to see that `input()` gives text (a **string**), and see that `"1" + 1` is a `TypeError`.
- Read an error message and find the line with the mistake.

## Materials

- Laptops with **Thonny** installed. Thonny is a free Python editor for beginners. The Windows and macOS installers from thonny.org include Python, so one install is enough. On Linux, install Thonny from the software centre or package manager (it uses the Python that is already on the computer). Download once, copy by USB.
- The `programs` folder each group made in session 6 (the terminal). If a laptop does not have it, make it now: open the terminal, `mkdir programs`.
- Each group's **Scratch market calculator** from session 5 (`group-name-market-calculator.sb3` in `Scratch-Projects`), or the trainer's copy on USB.
- Flip chart: the "same program, two ways" table (below), Scratch blocks on the left, Python lines on the right, each pair in the same colour.
- Printed Python Cheat Sheet and Terminal Cheat Sheet, one per learner.
- Labelled tins from session 3.
- Flip chart with the keys learners need: `( ) " : = + - * /` and where to find them (Shift for `( ) " : + *`).

## Timed plan

| Time | Activity |
|---|---|
| 0-15 min | Warm-up: **same program, two ways**: the market calculator in Scratch and in Python; run it in Thonny and from the terminal |
| 15-22 min | Thonny tour, first line `print("Hello")` |
| 22-35 min | Variables: tins in Python |
| 35-55 min | `input()`: the program asks a question |
| 55-70 min | Text vs number: the `"1" + "1"` surprise, `type()`, and `int()` |
| 70-80 min | Errors are helpers: fix 3 broken lines |
| 80-90 min | Check for understanding, homework |

## Trainer script

**Warm-up: same program, two ways** (open the Scratch market calculator on one laptop; point to the flip chart):

> "Last week the cat asked 'How many kg?', then 'Price per kg?', and said the total. In session 6 you ran a file called `market.py` in the terminal and it did the same job. Today we see why. It is **the same program**, written two ways. Like a song you know, sung in a new language: the tune is the same, only the words change. You already know this program. Only the writing is new."

> "In Scratch we snapped blocks. Now we will **type** instructions, like grown-up programmers. The language is called **Python**. Python is a real language used by big companies, banks and scientists, and it is free.
>
> Python is very strict, like a mobile money PIN. Capital letters matter: `print` works, `Print` does not. Every bracket you open, you must close. Every quote you open, you must close. Think of a pair of shoes: one left, one right, always together."

**Thonny tour:**

> "The big white area at the top is where we write the program, like writing a letter. The area at the bottom, called **Shell**, is where the computer answers us. The green **Run** button (or the F5 key) tells the computer to follow our program."

**Variables:**

> "Remember the tins? In Python we make a tin by writing the label, then `=`, then the thing to put inside. `goats = 12` means: take a tin, write `goats` on it, put 12 inside. Remember, `=` means **put into**."

**Text vs number:**

> "In Computer Basics we learned that `"1"` with quotes is **text** and `1` without quotes is a **number**. Python is the same. A phone number is text. A price is a number.
>
> Here is a trap: `input()` always gives you **text**, even if the person types a number. It is like a market trader who writes every price on a paper slip. The slip says '50', but it is just a paper. To do maths, we must turn the paper into real money. In Python we use `int()` for whole numbers and `float()` for numbers with a dot, like 2.5."

**Errors:**

> "When Python does not understand, it shows red writing. This is not the computer being angry. It is the computer saying 'I did not understand line 3'. Look for the **line number**, go to that line, check the pairs and the capitals."

## Hands-on activity (step by step)

Roles: Driver (types), Navigator (reads from the sheet), Checker (watches for pairs and capitals). Swap every exercise.

**Step 0: The market calculator, two ways** (whole group, 15 minutes)

1. On one laptop, open the Scratch market calculator (**File > Load from your computer** > `Scratch-Projects`). Click the green flag. Type `2.5` and `120`. The cat says **Total: 300**.
2. Open Thonny (Start menu / Super key, type `thonny`, Enter). **File > Open** > your home folder > `programs` > `market.py` (the file from session 6). If it is not there, type it now and save it as `market.py` in `programs`:
   ```python
   kg = float(input("How many kg? "))
   price = float(input("Price per kg? "))
   print("Total:", kg * price)
   ```
3. Put the two side by side and read them together, one pair at a time:

   | Scratch (session 5) | Python (today) | What it does |
   |---|---|---|
   | `when green flag clicked` | Press **Run (F5)**, or type `python market.py` | Start |
   | `ask [How many kg?] and wait` | `input("How many kg? ")` | **Ask** and wait for the answer |
   | `set [kg] to (answer)` | `kg = float(...)` | Put the answer in the tin `kg` |
   | `ask [Price per kg?] and wait` + `set [price] to (answer)` | `price = float(input("Price per kg? "))` | Ask, then put the answer in the tin `price` |
   | `((kg) * (price))` | `kg * price` | **Think**: multiply |
   | `say (join [Total: ] ...)` | `print("Total:", ...)` | **Tell** the answer |

   > Say: "Only one thing is new: `float( )`. Scratch quietly turns `2.5` into a number for you. Python does not; it waits for us to ask. `float` means 'a number that can have a dot'. In Step 5 we see what happens without it."
4. **Run it in Thonny:** press **F5**. In the Shell at the bottom, type `2.5`, Enter, `120`, Enter:
   ```
   How many kg? 2.5
   Price per kg? 120
   Total: 300.0
   ```
   Ask: "Scratch said `300`. Python says `300.0`. Why the `.0`?" (We used `float`, a number with a dot, so Python shows the dot. It is the same amount.)
5. **Run it from the terminal:** open the terminal, `cd programs`, then `python market.py` (Linux: `python3 market.py`). Same questions, same answer, in the terminal window. Use ↑ to run it again with the prices from your homework list.

> Say: "Run (F5) and `python market.py` do the same thing. Today we mostly press F5. At the end of the session, each group runs **one** of today's programs from the terminal."

**Step 1: First program**
1. In Thonny, click **File > New**.
2. In the top area type exactly:
   ```python
   print("Hello, my name is Amina")
   ```
3. Click **Run** (green button) or press **F5**. Thonny asks you to save. Go to your `programs` folder, name it `hello.py`, click Save.
4. In the Shell you see:
   ```
   Hello, my name is Amina
   ```
5. Change the name to your own. Run again.

**Step 2: Print numbers and sums**
```python
print(5 + 3)
print("5 + 3")
print(10 * 4)
print(100 / 4)
```
Output:
```
8
5 + 3
40
25.0
```
Ask: "Why does the second line not do the sum?" (It is in quotes, so it is text. Python just shows it.) "Why `25.0`?" (Dividing with `/` always gives a number with a dot in Python.) Learners met three kinds of division in Topic 0 Basic Maths; `//` and `%` come in session 9. Do not teach them today.

**Step 3: Variables (tins)**
```python
goats = 12
price = 50
print(goats)
goats = goats + 1
print(goats)
print("Goats:", goats)
print("Value:", goats * price)
```
Output:
```
12
13
Goats: 13
Value: 650
```
Use the tins: a learner changes the paper as each line runs.

> Note: `print("Goats:", goats)` puts a space between the two things automatically.

**Step 4: input(), the program asks**

Save as `greet.py`:
```python
name = input("What is your name? ")
print("Welcome,", name)
```
Run it. Click in the Shell, type your name, press **Enter**.
```
What is your name? Joseph
Welcome, Joseph
```

**Step 5: The "1" + "1" surprise**

Save as `add.py`:
```python
a = input("First number: ")
b = input("Second number: ")
print(a + b)
```
Run. Type `1` and `1`.
```
First number: 1
Second number: 1
11
```
Ask: "Why 11?" (Because `input()` gives text. Text `+` text **joins** them, like `"1" + "1" = "11"` on the Computer Basics cheat sheet.)

Prove it: add this line at the end and run again.
```python
print(type(a))
```
```
First number: 1
Second number: 1
11
<class 'str'>
```
Say: "`str` is short for **string**. A string is Python's word for text. Whatever the person types, `input()` gives a string."

Now try mixing text and a number. Type this in the Shell (after `>>>`):
```python
"1" + 1
```
The last red line says:
```
TypeError: can only concatenate str (not "int") to str
```
Say: "*Concatenate* means **join**. Python can join text to text, or add a number to a number, but not mix them. We will see this error again in session 9."


Fix it with `int()`:
```python
a = int(input("First number: "))
b = int(input("Second number: "))
print(a + b)
```
```
First number: 1
Second number: 1
2
```
Now try `2.5` as an input. Error! `int()` only takes whole numbers. Change `int` to `float`:
```python
a = float(input("First number: "))
b = float(input("Second number: "))
print(a + b)
```
```
First number: 2.5
Second number: 1
3.5
```

**Step 6: Errors are helpers**

Type each broken line one at a time, run it, read the error, fix it.

| Broken line | Error you see (last line) | Fix |
|---|---|---|
| `Print("Hello")` | `NameError: name 'Print' is not defined. Did you mean: 'print'?` | Small `p`: `print("Hello")` |
| `print("Hello)` | `SyntaxError: unterminated string literal (detected at line 1)` | Close the quote: `print("Hello")` |
| `print("Hello"` | `SyntaxError: '(' was never closed` | Close the bracket |
| `print("Age: " + 30)` | `TypeError: can only concatenate str (not "int") to str` | Use a comma: `print("Age:", 30)` |

(These messages come from Python 3.12. Wording can differ a little between Python versions. Look for the key word: NameError, SyntaxError, TypeError. Session 9 has a full "error museum".)

## Unplugged fallback

1. Write programs on paper. One learner is "Python": they read each line and do exactly what it says, writing the "output" on a second paper.
2. Use the tins for variables. Use a paper slip for `input()`: the "user" writes their answer on a slip and hands it to "Python". Show that the slip is text: two slips "1" and "1" placed side by side read "11".
3. For `int()`: exchange the slip for real beans/counters. Now you can add them: 1 bean + 1 bean = 2 beans.
4. Error game: the trainer writes lines with mistakes on the board; groups race to find them.

## Check for understanding

| Question | Answer |
|---|---|
| 1. What does `print("5 + 5")` show? And `print(5 + 5)`? | `5 + 5` (text) and `10` (number). |
| 2. `x = 7`, then `x = x + 3`. What is in `x`? | 10 |
| 3. Why does `input()` + `input()` give `11` when you type 1 and 1? | `input()` gives text; text + text joins the pieces. |
| 4. How do you fix it? | Wrap the input in `int()` (or `float()` for numbers with a dot). |
| 5. What does `type(input("Age? "))` say, whatever you type? | `<class 'str'>`: `input()` always gives a string (text). |
| 6. Practical: write a program that asks for your age and prints your age next year. | `age = int(input("Your age? "))` then `print("Next year you will be", age + 1)` |
| 7. Which Python line does the same job as Scratch's `say (join [Total: ] ((kg) * (price)))`? | `print("Total:", kg * price)` |
| 8. Practical: run `greet.py` from the terminal. | `cd programs`, then `python greet.py` (Linux: `python3 greet.py`); the program asks the name in the terminal. |

## Homework / practice

- Run `market.py` with the 3 items from your session 5 homework list. Do the answers match what you worked out by hand?
- Copy the Python Cheat Sheet section 1-3 examples. Predict the output on paper **before** running.
- Write a program that asks for the number of chickens and the number of eggs per chicken per week, and prints the total eggs per week.
- No computer: write the program on paper and "be Python" with a family member as the user.

## Trainer tips

- Before class, practise finding `"` `(` `)` `:` on these laptops. Keyboard layouts differ.
- Thonny's Shell shows `>>>`. Learners can also type one line there and press Enter to try it out quickly. Good for quick tests, but programs must be written in the top area and saved.
- When the program waits for `input()`, learners often think it is "stuck". Tell them: "The cursor is blinking in the Shell. It is waiting for you to type and press Enter."
- Use names and numbers from the learners' lives: goats, maize bags, local currency, litres of milk.
- Do not teach f-strings yet. Commas in `print()` are enough for now.
- Celebrate the first red error: "Good! Now you are a real programmer."
- Keep the Scratch and Python market calculators side by side on the flip chart for the next sessions. In session 10 this same program grows into **market calculator v2**.
- Learners who type into the wrong window: Thonny's Shell shows `>>>`; the terminal shows the prompt with the folder (`PS C:\Users\...>` or `...$`). Programs run from the **terminal** start with `python`; lines tried in Thonny's **Shell** do not.
