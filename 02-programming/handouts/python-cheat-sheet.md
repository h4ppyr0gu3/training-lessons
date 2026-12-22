# Python Cheat Sheet

Keep this next to the computer.
We write Python in **Thonny**. Save in your `programs` folder. Press **F5** (or the green ▶ button) to run.
Or run it from the terminal: `python market.py` (Linux: `python3 market.py`). See the [Terminal Cheat Sheet](terminal-cheat-sheet.md).

**Python rules, like a password:**
- **Capitals matter.** `print` works. `Print` does not.
- **Pairs.** Every `(` needs a `)`. Every `"` needs another `"`.
- **Colon and push in.** After `if`, `else`, `for`, `while` put a `:`. The next lines are pushed in 4 spaces.

Keys you need: see the [Keyboard & Text Cheat Sheet](../../01-computer-basics/handouts/keyboard-and-text-cheat-sheet.md). Hold **Shift** for `( ) " : + *`.

---

## 1. Show something: `print`

```python
print("Hello")
print(2 + 3)
print("2 + 3")
print("Goats:", 12)
```

Output:
```
Hello
5
2 + 3
Goats: 12
```

In quotes = **text**, shown as it is. No quotes = **number**, Python works it out.

---

## 2. Tins: variables

`=` means **put into the tin**.

```python
goats = 12
goats = goats + 1
print(goats)
```

Output:
```
13
```

Good tin names: small letters, no spaces. Use `_` to join words: `bag_price`, `milk_litres`.

---

## 3. Ask a question: `input`

```python
name = input("What is your name? ")
print("Welcome,", name)
```

Output (you type `Joseph` and press Enter):
```
What is your name? Joseph
Welcome, Joseph
```

### Text or number?

`input` **always gives text**. Text `+` text **joins**:

| Code | Output | Why |
|---|---|---|
| `print("1" + "1")` | `11` | Text is joined |
| `print(1 + 1)` | `2` | Numbers are added |
| `print("1" + 1)` | `TypeError` | Text and number can't mix |
| `print("5" * 3)` | `555` | Text is repeated |
| `print(int("5") + 1)` | `6` | `int()` turns text into a whole number |
| `print(str(7) + " goats")` | `7 goats` | `str()` turns a number into text |

**For numbers, wrap `input` in `int()` or `float()`:**

```python
age = int(input("Your age? "))        # whole number: 25
price = float(input("Price? "))       # number with a dot: 2.5
```

`#` starts a **note for people**. Python skips everything after `#` on that line.

### The four types

| Type | Example | `type()` says |
|---|---|---|
| **string** (text) | `"goat"`, `"12"` | `<class 'str'>` |
| **integer** (whole number) | `12` | `<class 'int'>` |
| **float** (number with a dot) | `2.5` | `<class 'float'>` |
| **boolean** (yes/no) | `True`, `False` | `<class 'bool'>` |

```python
print(type("goat"))
print(type(2.5))
```

Output:
```
<class 'str'>
<class 'float'>
```

`int(2.9)` gives `2` (cuts off). `round(2.9)` gives `3` (rounds).

---

## 4. Maths

| Code | Output | Meaning |
|---|---|---|
| `print(7 + 2)` | `9` | add |
| `print(7 - 2)` | `5` | take away |
| `print(7 * 2)` | `14` | times |
| `print(7 / 2)` | `3.5` | divide |
| `print(7 // 2)` | `3` | divide, whole part only |
| `print(7 % 2)` | `1` | what is left over (remainder). **Not** percent! |
| `print(round(2.567, 2))` | `2.57` | keep 2 numbers after the dot |
| `print(0.1 + 0.2)` | `0.30000000000000004` | decimals are not exact: round money |

**Even or odd?** `if n % 2 == 0:` means `n` is even.

**Trays and leftovers:** 100 eggs, 30 in a tray: `100 // 30` is `3` trays, `100 % 30` is `10` eggs left.

**Never divide by 0.** Check first:

```python
if count != 0:
    print(total / count)
else:
    print("Nothing to divide by")
```

---

## 5. Decide: `if`, `elif`, `else`

```python
goats = 8
if goats >= 20:
    print("Big herd")
elif goats >= 5:
    print("Good herd")
else:
    print("Small herd")
```

Output:
```
Good herd
```

| Sign | Means |
|---|---|
| `==` | the same as (**two** `=`) |
| `!=` | not the same as |
| `>` `<` | bigger than, smaller than |
| `>=` `<=` | bigger or same, smaller or same |

**Capitals and spaces:** `"Blue" == "blue"` is **False**. Clean the answer first:

```python
token = input("Token colour: ").strip().lower()
```

`.strip()` removes spaces at the ends. `.lower()` makes small letters. `"  JoHN "` becomes `"john"`.

---

## 6. Repeat: loops

**Repeat a number of times: `for`**

```python
for i in range(1, 4):
    print("Round", i)
```

Output:
```
Round 1
Round 2
Round 3
```

`range(1, 4)` counts 1, 2, 3. It stops **before** 4. `range(3)` counts 0, 1, 2.

**Repeat while something is true: `while`**

```python
litres = 0
while litres < 20:
    litres = litres + 5
print("Full:", litres)
```

Output:
```
Full: 20
```

**Leave a loop early: `break`**

```python
while True:
    item = input("Item (Enter to finish): ")
    if item == "":
        break
    print("You typed", item)
print("Finished")
```

Output (you type `maize`, `beans`, then just Enter):
```
Item (Enter to finish): maize
You typed maize
Item (Enter to finish): beans
You typed beans
Item (Enter to finish): 
Finished
```

`while True:` repeats for ever, like Scratch's `forever`. `break` = leave the loop now. `continue` = go back to the top of the loop now.

Stuck in a loop that never ends? Press the red **Stop** button in Thonny, or **Ctrl+C** in the terminal.

---

## 7. Lists

```python
crops = ["maize", "beans"]
crops.append("cassava")
print(crops)
print(crops[0])
print(len(crops))
for crop in crops:
    print("Plant", crop)
```

Output:
```
['maize', 'beans', 'cassava']
maize
3
Plant maize
Plant beans
Plant cassava
```

`crops[0]` is the **first** item. Python counts from 0.

---

## 8. Errors are helpers

Read the **last red line**. Look for the **line number**. More help: [Common Errors and Fixes](common-errors-and-fixes.md).

| Error word | Usual reason | Fix |
|---|---|---|
| `NameError` | Spelling or capital letter wrong (`Print`), or tin not made yet | Check spelling and capitals |
| `SyntaxError` | Missing `)`, `"` or `:` | Check the pairs and the colon |
| `IndentationError` | Lines not pushed in correctly | Push in 4 spaces after `:` |
| `TypeError` | Mixing text and numbers: `"Age: " + 30` | Use a comma: `print("Age:", 30)` or `str(30)` |
| `ValueError` | `int("abc")`: a word where a number was needed | Type a number, or use `try` / `except ValueError:` |
| `ZeroDivisionError` | Dividing by 0: `300 / 0` | Check first: `if count != 0:` |

**The big three mistakes:** forgot the `:` · forgot to push in · `=` instead of `==`.

---

## 9. Every program does 3 things

1. **Ask** → `input`
2. **Think** → maths, `if`, loops
3. **Tell** → `print`
