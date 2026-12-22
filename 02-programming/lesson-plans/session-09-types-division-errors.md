# Session 9: Types, Division and Errors (the Error Museum)

**Time:** 90 minutes (or two sessions of 60 minutes) · **Computer needed:** Yes · **Internet:** Not needed · **Outcomes:** PR4, PR5, PR6, PR8 · **Handouts:** [Common Errors and Fixes](../handouts/common-errors-and-fixes.md), [Python Cheat Sheet](../handouts/python-cheat-sheet.md)

**Maths first:** this session is the **code side** of Topic 0 Basic Maths: three kinds of division and remainders (MA4, MA5), why you cannot divide by zero (MA6), rounding and the `0.1 + 0.2` surprise (MA7). Do **not** teach the maths again. If learners have forgotten, use the 2-minute mango reminder in the warm-up and move on.

## Objectives

By the end, learners can:
- Name the four basic **data types**: **string** (text) `"goat"`, **integer** (whole number) `12`, **float** (number with a dot) `2.5`, **boolean** (yes/no) `True`/`False`.
- Check a type with `type()` and change it with `int()`, `float()` and `str()`.
- Explain why `"1" + "1"` gives `11`, `1 + 1` gives `2`, and `"1" + 1` is a `TypeError`. Say that `input()` **always** gives a string.
- Use `/`, `//` and `%` in code: share mangoes, pack eggs into trays, find even and odd numbers.
- Trigger, read and fix six common errors: `ZeroDivisionError`, `TypeError`, `ValueError`, `NameError`, `IndentationError`, `SyntaxError`.
- Stop a divide-by-zero crash with `if count != 0:`, and with a simple `try` / `except`.
- Use `round()` because floats are not exact (`0.1 + 0.2`).

## Materials

- Laptops with Thonny, and the `programs` folder from session 6.
- Printed **Common Errors and Fixes** handout, one per learner.
- Four boxes or tins with a big label and a shape drawn on each:
  - **string** (a speech bubble): papers with `"goat"`, `"Neema"`, `"12"`
  - **integer** (a whole mango): `12`, `0`, `-3`
  - **float** (a cut mango): `2.5`, `0.1`
  - **boolean** (a tick and a cross): `True`, `False`
- 7 mangoes or 7 stones, and beans (for division).
- **Error museum station cards:** 7 sheets of paper, one per station (code below). Put each on a table next to a laptop, or tape it to the wall.
- Flip chart: the "How to read an error" picture (below).

## Timed plan

| Time | Activity |
|---|---|
| 0-10 min | Warm-up: four boxes, four types |
| 10-30 min | Types in Python: `type()`, `int()`, `float()`, `str()`, the `"1" + 1` error |
| 30-45 min | Division in code: `/`, `//`, `%` (trays, even/odd, every 3rd sack) |
| 45-50 min | How to read an error (whole group) |
| 50-80 min | **Error museum:** groups visit 7 stations, break the code on purpose, read, fix |
| 80-90 min | Check for understanding, homework |

Two sessions of 60 minutes: **A** = warm-up, types, division (0-45 min, plus check questions 1-4). **B** = how to read an error, error museum, check questions 5-8.

## Trainer script

**Warm-up: four boxes (say this):**

> "In session 3 we used tins. A tin has a label and one thing inside. Today we learn that the **thing inside** has a **type**. Python has four basic types.
>
> This box is for **strings**. A string is text, like words on a paper slip. It always has quotes: `"goat"`. A phone number is a string too.
>
> This box is for **integers**. An integer is a whole number: 12 goats. No dot.
>
> This box is for **floats**. A float is a number with a dot: 2.5 kg of beans. Think of a mango cut in half.
>
> This box is for **booleans**. A boolean is only **True** or **False**. Yes or no. Is the goat sold? True or False."

Hold up papers one by one: `"Neema"`, `12`, `2.5`, `True`, `"12"`. Learners point to the right box. Stop at `"12"`:

> "This one has quotes. So it is a string, not a number. It looks like a number, but it is a paper slip with 1 and 2 written on it. Python cannot do maths with a paper slip."

**Types in Python:**

> "Python can tell you the type. We write `type()` and put the thing inside the brackets. It answers with a short name: `str` means string, `int` means integer, `float` means float, `bool` means boolean."

> "Remember session 7: `input()` **always** gives a string. Even when the person types 12, Python gets the paper slip `"12"`. We change the slip into a number with `int()` or `float()`. We change a number into text with `str()`."

**Division in code (say):**

> "In Basic Maths you shared 7 mangoes between 2 children three ways. Python has a sign for each way.
> One slash `/` cuts the mango: 3.5 each.
> Two slashes `//` gives whole mangoes only: 3 each.
> The percent sign `%` gives what is **left over**: 1 mango.
> In Python, `%` does **not** mean percent. It means **remainder**."

**How to read an error (say, pointing to the flip chart):**

> "Red writing is not the computer being angry. It is a note from the computer. Read it from the **bottom**.
> The **last line** has two parts: the **name** of the error, then a colon, then **what went wrong**.
> Above it, Python shows the **line number** and the line itself. Small marks `^` or `~` point to the exact place.
> So: read the last line, find the line number, look at that line, fix it, run again.
> If that line looks right, look at the line **above** it. The line number shows where Python stopped, and sometimes the mistake was made one line earlier. You will see this at Station 2."

Draw this on the flip chart:

```
Traceback (most recent call last):
  File "share.py", line 3, in <module>       <- 2. which line
    print(total / members)                    <- 3. the line itself
          ~~~~~~^~~~~~~~~                     <- 4. the exact place
ZeroDivisionError: division by zero           <- 1. READ THIS FIRST
```

**Before the museum (say):**

> "Today we break programs **on purpose**. A museum shows things so we can learn from them. Our museum shows errors. At each station you make the error happen, read it, say what it means in your own words, then fix it. A programmer who has seen an error before is not afraid of it."

## Hands-on activity (step by step)

Roles as always: **Driver** (types), **Navigator** (reads the card), **Checker** (reads the error out loud). Swap at every station.

### Part 1: Types (20 min)

**Step 1: Ask Python the type.** Save as `four_types.py` (not `types.py`: a file with the same name as a part of Python can confuse it):
```python
print(type("goat"))
print(type(12))
print(type(2.5))
print(type(True))
```
Output:
```
<class 'str'>
<class 'int'>
<class 'float'>
<class 'bool'>
```
Ask: "Change `12` to `"12"`. What type now?" (`str`, because of the quotes.)

**Step 2: Booleans come from questions.** A comparison is a yes/no question, so its answer is a boolean:
```python
goats = 12
print(goats > 10)
print(goats == 5)
sold = False
print(type(sold))
```
```
True
False
<class 'bool'>
```
`True` and `False` start with a **capital** letter and have **no quotes**.

**Step 3: Change the type.**
```python
print(int("12") + 1)
print(float("2.5") * 2)
print(str(12) + " goats")
print(int(2.9))
print(round(2.9))
```
```
13
5.0
12 goats
2
3
```
Point out the last two: `int(2.9)` **cuts off** the part after the dot (2). It does not round. To round, use `round()` (3).

**Step 4: The three ones.** Save as `ones.py`:
```python
print("1" + "1")
print(1 + 1)
print("1" + 1)
```
```
11
2
Traceback (most recent call last):
  File "ones.py", line 3, in <module>
    print("1" + 1)
          ~~~~^~~
TypeError: can only concatenate str (not "int") to str
```
Say: "Text plus text **joins**. Number plus number **adds**. Text plus number: Python does not know if you want to join or to add, so it stops. *Concatenate* is a long word for **join**." Fix: `print(int("1") + 1)` gives `2`, or `print("1" + str(1))` gives `11`. You choose what you mean.

**Step 5: `input()` is always a string.**
```python
answer = input("How many goats? ")
print(type(answer))
```
```
How many goats? 12
<class 'str'>
```

### Part 2: Division in code (15 min)

**Step 6: Three ways to divide.** Save as `divide.py`. Put 7 mangoes on the table first.
```python
mangoes = 7
children = 2
print(mangoes / children)
print(mangoes // children)
print(mangoes % children)
```
```
3.5
3
1
```

**Step 7: Eggs into trays.** One tray holds 30 eggs.
```python
eggs = 100
trays = eggs // 30
left = eggs % 30
print("Full trays:", trays)
print("Eggs left over:", left)
```
```
Full trays: 3
Eggs left over: 10
```
Ask: "Change `eggs` to 90. What do you expect?" (3 trays, 0 left.) Then: "Change 30 to the number in **your** tray or crate."

**Step 8: Even or odd.** A number is even when `% 2` is 0. Save as `evenodd.py`:
```python
goats = int(input("How many goats? "))
if goats % 2 == 0:
    print(goats, "is even: the goats pair up exactly")
else:
    print(goats, "is odd: one goat has no partner")
```
```
How many goats? 12
12 is even: the goats pair up exactly
```
```
How many goats? 7
7 is odd: one goat has no partner
```

**Step 9: Every 3rd sack.** The co-op checks every 3rd sack for weevils.
```python
for sack in range(1, 11):
    if sack % 3 == 0:
        print("Check sack", sack)
```
```
Check sack 3
Check sack 6
Check sack 9
```

### Part 3: The error museum (30 min)

Set up 7 stations. Each group spends about 4 minutes at a station, then claps and moves on. At each station the group:
1. **Types** the broken code from the card and runs it. The error must appear.
2. **Reads** the last line out loud.
3. **Says** in their own words (any language) what it means.
4. **Fixes** it and runs again.
5. **Ticks** the station on their Common Errors and Fixes handout.

The traceback lines below show `File "....py"`. In Thonny you will see the full folder path there; that is normal. The **last line** is what matters. (These outputs come from Python 3.12. Another version may word a message a little differently, or not show the `^` marks. The error **name** is always the same.)

**Station 1: ZeroDivisionError.** The co-op shares 300 kg among its members, but nobody has joined yet. Save as `share.py`:
```python
total = 300
members = 0
print(total / members)
```
```
Traceback (most recent call last):
  File "share.py", line 3, in <module>
    print(total / members)
          ~~~~~~^~~~~~~~~
ZeroDivisionError: division by zero
```
Plain words: "You tried to share among nobody." (Basic Maths: there is no answer.)

**Fix A: check first** (the main way; learn this one):
```python
total = 300
members = 0
if members != 0:
    print("Each member gets", total / members)
else:
    print("No members, so we cannot share.")
```
```
No members, so we cannot share.
```

**Fix B: try, and catch the error** (show it, don't drill it):
```python
total = 300
members = 0
try:
    print("Each member gets", total / members)
except ZeroDivisionError:
    print("No members, so we cannot share.")
```
```
No members, so we cannot share.
```
Say: "`try` means: try this. `except ZeroDivisionError` means: if that error happens, do this instead of crashing. It is like a net under a person on a ladder." Change `members` to 4 and run both fixes: `Each member gets 75.0`.

**Station 2: TypeError.** Save as `age.py`:
```python
age = input("Your age? ")
print(age + 1)
```
```
Your age? 30
Traceback (most recent call last):
  File "age.py", line 2, in <module>
    print(age + 1)
          ~~~~^~~
TypeError: can only concatenate str (not "int") to str
```
Plain words: "You mixed text and a number." Fix: `age = int(input("Your age? "))`. Now it prints `31`. Point out: the error shows **line 2**, but the fix is on **line 1**, where the text came in. Python stops where it trips, not always where the mistake was made.

**Station 3: ValueError.** Save as `five.py`:
```python
goats = int("five")
```
```
Traceback (most recent call last):
  File "five.py", line 1, in <module>
    goats = int("five")
            ^^^^^^^^^^^
ValueError: invalid literal for int() with base 10: 'five'
```
Plain words: "`int()` can only change digits into a number, not a word." Fix: `goats = int("5")`. Then try the safe way with a person typing. Save as `askgoats.py`:
```python
try:
    goats = int(input("How many goats? "))
    print("You have", goats, "goats")
except ValueError:
    print("Please type a number, like 12")
```
```
How many goats? five
Please type a number, like 12
```
```
How many goats? 12
You have 12 goats
```

**Station 4: NameError.** Save as `name.py`:
```python
goats = 12
print(goat)
```
```
Traceback (most recent call last):
  File "name.py", line 2, in <module>
    print(goat)
          ^^^^
NameError: name 'goat' is not defined. Did you mean: 'goats'?
```
Plain words: "There is no tin with that label. Check the spelling." Python even suggests the right name. Fix: `print(goats)`. Also try `Print(goats)` with a capital P: the same error, because capitals matter.

**Station 5: IndentationError.** Save as `indent.py`:
```python
goats = 30
if goats > 20:
print("Big herd")
```
```
  File "indent.py", line 3
    print("Big herd")
    ^
IndentationError: expected an indented block after 'if' statement on line 2
```
Plain words: "The line after the `if` must be inside the kraal: pushed in 4 spaces." Fix: put 4 spaces before `print`.

Note: this error and the next have **no** "Traceback" line. Python found the mistake **before** running anything.

**Station 6: SyntaxError.** Save as `colon.py`:
```python
goats = 30
if goats > 20
    print("Big herd")
```
```
  File "colon.py", line 2
    if goats > 20
                 ^
SyntaxError: expected ':'
```
Plain words: "Python cannot read this line. Something is missing." Fix: add the colon: `if goats > 20:`.

**Station 7: Floats are not exact.** Save as `floaty.py`:
```python
print(0.1 + 0.2)
print(0.1 + 0.2 == 0.3)
print(round(0.1 + 0.2, 2))
```
```
0.30000000000000004
False
0.3
```
This is not an error message, but it is a surprise (Basic Maths MA7). Plain words: "The computer keeps some decimals a tiny bit wrong. For money, round to 2 places." Fix: use `round(x, 2)` before you show money, and do not use `==` to compare two floats.

**After the museum (5 min, whole group):** each group says which error was the hardest to read, and what the last line told them.

## Unplugged fallback

1. **Types:** play the four-boxes game with paper slips. Add tricky slips: `"12"`, `"True"`, `0`, `-3`, `2.0`. (`"12"` and `"True"` are strings because of the quotes; `2.0` is a float because of the dot.)
2. **`"1" + 1`:** a learner holds a paper slip `"1"` and a bean. "Join them or add them?" Nobody can say. That is the `TypeError`. Swap the slip for a bean (`int()`): now 1 bean + 1 bean = 2 beans.
3. **Division:** share 7 stones between 2 learners: cut (`/`), whole (`//`), left over (`%`). Pack 100 beans into groups of 30 on the table.
4. **Error museum on paper:** write each station's broken code and its last error line on a card. Groups match each error card to a code card, then write the fix on the card in pencil. The trainer reads the errors aloud for non-readers.

## Check for understanding

| Question | Answer |
|---|---|
| 1. Name the type: `"maize"`, `40`, `2.5`, `True`, `"40"`. | string, integer, float, boolean, string (it has quotes). |
| 2. What does `print("1" + "1")` show? And `print(1 + 1)`? And `print("1" + 1)`? | `11` (text is joined); `2` (numbers are added); a `TypeError` (text and number cannot be mixed). |
| 3. A person types `25` into `input()`. What type does the program get? How do you make it a number? | A string, `"25"`. Use `int(input(...))`, or `float()` for a number with a dot. |
| 4. 100 eggs, 30 in a tray. Write the code for full trays and eggs left over. | `100 // 30` gives 3 trays; `100 % 30` gives 10 eggs left. |
| 5. How does a program check if `n` is even? | `if n % 2 == 0:` |
| 6. `average = total / count` crashes with `ZeroDivisionError`. Fix it. | Check first: `if count != 0:` then divide, `else:` print a message. (Or `try:` / `except ZeroDivisionError:`.) |
| 7. Match the error to the cause: `ValueError`, `NameError`, `IndentationError`. | `ValueError`: a word where a number was needed (`int("five")`). `NameError`: a spelling mistake or capital in a name. `IndentationError`: the line after `:` is not pushed in. |
| 8. `print(0.1 + 0.2)` shows `0.30000000000000004`. Is Python broken? What do you do? | No. Computers store some decimals a tiny bit wrong. Use `round(x, 2)` for money. |

## Homework / practice

- Fill in the "My own example" column on the Common Errors and Fixes handout: make each error happen once more at home or on paper.
- Write a program that asks for the number of bananas and how many go in one bunch, then prints the full bunches and the bananas left over. Make it safe when the bunch size is 0.
- No computer: write 5 values on paper (`"goat"`, `7`, `0.5`, `False`, `"7"`) and write the type next to each.

## Trainer tips

- Practise every station on the class laptops **before** the session. Thonny may use a different Python version; check the messages it shows and correct the station cards if needed.
- The museum works best if errors are **fun**: "Who can make the computer complain first?" Celebrate each red message.
- Keep `try` / `except` light. The main habit is **check before you divide**: `if count != 0:`. `try` is shown so learners recognise it later.
- `%` means **remainder** in Python, not percent. Say it every time; learners from Basic Maths may expect a percentage.
- Do not teach why floats are inexact (binary) here. "The computer stores some decimals a tiny bit wrong; round money to 2 places" is enough.
- Leave the "How to read an error" picture on the wall for sessions 10 and 11.
