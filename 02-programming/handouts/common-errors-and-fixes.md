# Common Errors and Fixes

Keep this sheet next to the computer. **An error is a helper.** It tells you what went wrong and where.

## How to read an error

Read from the **bottom**.

```
Traceback (most recent call last):
  File "share.py", line 3, in <module>       <- 2. which line
    print(total / members)                    <- 3. the line itself
          ~~~~~~^~~~~~~~~                     <- 4. the exact place
ZeroDivisionError: division by zero           <- 1. READ THIS FIRST
```

1. Read the **last line**: the error **name**, then what went wrong.
2. Find the **line number**.
3. Look at that line. The `^` or `~` marks point to the place. If the line looks right, look at the line **above** it too.
4. Fix it. Run again. A new error? Good: you are one step closer.

---

## The errors

| Error | What it means in plain words | Example that breaks | Fix | ✓ I made it happen | My own example |
|---|---|---|---|---|---|
| **ZeroDivisionError** | You tried to share among nobody. Dividing by 0 has no answer | `print(300 / 0)` | Check first: `if members != 0:` | ☐ | |
| **TypeError** | You mixed text and a number | `print("1" + 1)` or `age = input("Age? ")` then `age + 1` | Change the type: `int("1") + 1`, or `int(input("Age? "))` | ☐ | |
| **ValueError** | Right type, wrong value: a word where a number was needed | `int("five")` | Type digits: `int("5")`. Or catch it with `try` / `except ValueError:` | ☐ | |
| **NameError** | No tin has that name. A spelling mistake or a capital letter | `goats = 12` then `print(goat)` | Copy the exact name: `print(goats)`. `print`, not `Print` | ☐ | |
| **IndentationError** | A line is not pushed in (or pushed in wrongly) | `if goats > 20:` then `print("Big herd")` with no spaces in front | Push the line in 4 spaces after the `:` | ☐ | |
| **SyntaxError** | Python cannot read the line. Something is missing | `if goats > 20` (no colon), `print("Hello)` (no closing quote) | Add the missing `:`, `)` or `"` | ☐ | |

**Last lines you will see** (Python 3.12; other versions may word them a little differently):

```
ZeroDivisionError: division by zero
TypeError: can only concatenate str (not "int") to str
ValueError: invalid literal for int() with base 10: 'five'
NameError: name 'goat' is not defined. Did you mean: 'goats'?
IndentationError: expected an indented block after 'if' statement on line 2
SyntaxError: expected ':'
```

*Concatenate* means **join**. *Literal* means the value you typed.

---

## Stop the divide-by-zero crash

**Way 1: check first** (use this one):
```python
total = 300
members = 0
if members != 0:
    print("Each member gets", total / members)
else:
    print("No members, so we cannot share.")
```
Output:
```
No members, so we cannot share.
```

**Way 2: try, and catch the error:**
```python
total = 300
members = 0
try:
    print("Each member gets", total / members)
except ZeroDivisionError:
    print("No members, so we cannot share.")
```
Output:
```
No members, so we cannot share.
```

`try` = "try this". `except` = "if this error happens, do this instead of crashing". Like a net under a ladder.

---

## Not an error, but a surprise: decimals

```python
print(0.1 + 0.2)
print(round(0.1 + 0.2, 2))
```
Output:
```
0.30000000000000004
0.3
```

The computer keeps some decimals a tiny bit wrong. **For money, round to 2 places** with `round(x, 2)`. Do not use `==` to compare two decimals.

---

## The four types (why TypeError happens)

| Type | Python name | Example | Picture |
|---|---|---|---|
| string (text) | `str` | `"goat"`, `"12"` | A paper slip with writing |
| integer (whole number) | `int` | `12`, `0`, `-3` | Whole mangoes |
| float (number with a dot) | `float` | `2.5`, `0.1` | A cut mango |
| boolean (yes/no) | `bool` | `True`, `False` | A tick or a cross |

- `type(x)` tells you the type.
- `input()` **always** gives a string. Use `int()` or `float()` to do maths.
- `str(12)` turns a number into text, so you can join it: `str(12) + " goats"`.

---

## Before you ask for help

- ☐ I read the **last line**.
- ☐ I found the **line number**.
- ☐ I checked the pairs: `( )` and `" "`.
- ☐ I checked the `:` and the 4 spaces.
- ☐ I checked spelling and capitals.
- ☐ I checked: text or number?
- ☐ I tested with **0**.
