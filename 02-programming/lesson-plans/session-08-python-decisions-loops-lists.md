# Session 8: Python, Decisions, Loops and Lists

**Time:** 90 minutes (or two sessions of 60 minutes) · **Computer needed:** Yes · **Internet:** Not needed · **Outcomes:** PR7, PR8 · **Handout:** [Python Cheat Sheet](../handouts/python-cheat-sheet.md)

## Objectives

By the end, learners can:
- Write an `if / elif / else` decision in Python, with the colon `:` and the 4-space indent.
- Compare numbers with `>`, `<`, `>=`, `<=`, `==`, `!=`.
- Repeat with `for ... in range(...)` and with `while`.
- Keep many things in a **list** and go through the list with a loop.

## Materials

- Laptops with Thonny, and the `programs` folder from session 6.
- Printed Python Cheat Sheet.
- Flip chart: a drawing of a kraal (fence) for indentation; a list drawn as a row of tins joined together.
- Labelled tins, beans, the "Borehole queue" token papers from session 3.

## Timed plan

| Time | Activity |
|---|---|
| 0-10 min | Warm-up: "Borehole queue" as IF / ELSE on the board |
| 10-35 min | Decisions in Python: `if`, `else`, `elif`, comparisons |
| 35-55 min | Loops: `for` with `range`, then `while` |
| 55-75 min | Lists: market list, loop over a list |
| 75-85 min | Check for understanding |
| 85-90 min | Homework |

## Trainer script

**Decisions and the colon:**

> "Remember the borehole rule: IF the person shows a blue token, THEN they fill the jerrycan, ELSE they buy a token first. In Python we write `if`, then the question, then a **colon** `:`. The colon means 'here comes what to do'.
>
> The lines that belong to the `if` are pushed in by 4 spaces. Think of a kraal: the goats **inside** the fence belong to this farmer. Lines pushed in are **inside** the `if`. Lines not pushed in are outside the fence; they always run. Thonny pushes in for you after you type the colon and press Enter."

**`=` vs `==`:**

> "One `=` means **put into the tin**. Two `==` means **ask: are these the same?** Like a teacher calling the register: is this name the same as the name on the list?"

**Loops:**

> "`for i in range(5):` means **repeat 5 times**. Like counting 5 bags of maize onto the lorry: bag 0, bag 1, bag 2, bag 3, bag 4. Python starts counting at 0, which is strange, but you get used to it.
>
> `while` means **repeat as long as something is true**. Like pumping water **while** the bucket is not full."

**Lists:**

> "A tin holds one thing. A **list** is like a row of tins tied together, or a shopping list: maize, beans, salt, oil. In Python we use square brackets `[ ]` and commas. We can go through the list one by one with a `for` loop, like a trader checking each item on the list."

## Hands-on activity (step by step)

Save each program in your `programs` folder. Swap Driver / Navigator / Checker for each program.

**Program 1: borehole.py (if / else)**
```python
token = input("Token colour: ")
if token == "blue":
    print("Welcome, fill your jerrycan")
else:
    print("Please buy a token first")
```
Run it twice:
```
Token colour: blue
Welcome, fill your jerrycan
```
```
Token colour: Blue
Please buy a token first
```
Ask: "Why did `Blue` fail?" (Capital letters matter. `"Blue"` is not the same as `"blue"`.) This is the same lesson as passwords on the Computer Basics cheat sheet.

Fix: change the first line so capitals and extra spaces do not matter:
```python
token = input("Token colour: ").strip().lower()
```
`.strip()` removes spaces at the start and end. `.lower()` makes all letters small. Now `Blue`, `BLUE` and ` blue ` all work.

**Program 2: goats.py (comparisons and elif)**
```python
goats = int(input("How many goats do you have? "))
if goats >= 20:
    print("Big herd. Think about selling some.")
elif goats >= 5:
    print("Good herd. Keep them healthy.")
else:
    print("Small herd. Keep the young females.")
```
```
How many goats do you have? 8
Good herd. Keep them healthy.
```
Try 25, 8, 3. Ask: "What happens if you type exactly 20? Exactly 5?" (20 → Big herd; 5 → Good herd, because `>=` means "bigger than or the same as".)

Comparison table (copy on the flip chart):

| Python | Means |
|---|---|
| `==` | is the same as |
| `!=` | is not the same as |
| `>` | bigger than |
| `<` | smaller than |
| `>=` | bigger than or the same |
| `<=` | smaller than or the same |

**Program 3: count.py (for loop)**
```python
for i in range(5):
    print("Bag number", i)
print("Lorry is loaded")
```
```
Bag number 0
Bag number 1
Bag number 2
Bag number 3
Bag number 4
Lorry is loaded
```
Ask: "Why is 'Lorry is loaded' printed once only?" (It is not pushed in, so it is outside the loop.)

Change to count from 1 to 5: `range(1, 6)`. (The last number is not included: stop **before** 6.)

**Program 4: pump.py (while loop)**
```python
litres = 0
while litres < 20:
    litres = litres + 5
    print("Bucket has", litres, "litres")
print("Bucket full!")
```
```
Bucket has 5 litres
Bucket has 10 litres
Bucket has 15 litres
Bucket has 20 litres
Bucket full!
```
Warning: if you forget `litres = litres + 5`, the bucket never fills and the loop never stops. Press the red **Stop** button in Thonny (or Ctrl+F2 in Thonny, or Ctrl+C in the Shell).

**Program 5: shopping.py (lists)**
```python
items = ["maize", "beans", "salt", "oil"]
print(items)
print("First item:", items[0])
print("Number of items:", len(items))
items.append("sugar")
for item in items:
    print("Buy", item)
```
```
['maize', 'beans', 'salt', 'oil']
First item: maize
Number of items: 4
Buy maize
Buy beans
Buy salt
Buy oil
Buy sugar
```
Point out: `items[0]` is the **first** item (counting from 0 again). `.append()` adds to the end of the list.

**Program 6: total.py (list of numbers + loop)**
```python
eggs = [12, 9, 15, 10, 11, 8, 14]
total = 0
for day in eggs:
    total = total + day
print("Eggs this week:", total)
print("Best day:", max(eggs))
```
```
Eggs this week: 79
Best day: 15
```

## Unplugged fallback

- **Decisions:** play "Borehole queue" again, but the rules are written in Python on the board (`if token == "blue":`). Someone says "Blue" with a capital and the "attendant" must refuse. Then add the `.lower()` rule and let them in.
- **Indentation:** draw a kraal on the board. Write lines inside and outside the fence. Ask which lines run every time.
- **for loop:** a learner moves beans one at a time into a tin while the group counts 0, 1, 2, 3, 4.
- **while loop:** pour cups of water (or pretend) into a bucket while it is not at the line.
- **Lists:** tie 4 labelled envelopes in a row with string. Label them 0, 1, 2, 3. Ask "What is in item 2?" (the third envelope).

## Check for understanding

| Question | Answer |
|---|---|
| 1. What is the difference between `=` and `==`? | `=` puts a value into a variable. `==` asks if two things are the same. |
| 2. What does `for i in range(3): print("Hi")` show? | `Hi` three times. |
| 3. `prices = [50, 80, 30]`. What is `prices[1]`? | 80 (counting starts at 0). |
| 4. Why must the lines after `if ... :` be pushed in? | To show they belong to the `if`. They only run when the answer is yes. |
| 5. Practical: write a program that asks for the temperature and prints "Hot" if it is over 30, else "OK". | `t = int(input("Temperature: "))` / `if t > 30:` / `    print("Hot")` / `else:` / `    print("OK")` |

## Homework / practice

- Change `goats.py` to use your own numbers and advice (for chickens, cows or bags of maize).
- Make a list of 5 people in your family. Print "Hello" and each name using a loop.
- Python Cheat Sheet sections 4-6: predict the output before running.

## Trainer tips

- The most common errors today: missing `:` after `if`, `else`, `for`, `while`; wrong indentation; `=` instead of `==`. Write these three on the board as "the big three".
- `else` is **not** pushed in. It lines up with its `if`.
- Thonny highlights matching brackets; show learners how to click next to a bracket to see its partner.
- Some learners find counting from 0 confusing. Don't fight it: "Python counts like a lift in a building: the ground floor is floor 0."
- Link `.lower()` back to Computer Basics: forms with no checking store `John`, `JOHN` and `john `. Programs must clean the text before comparing.
- Comparisons like `goats >= 20` give `True` or `False`. Next session (session 9) names this type: a **boolean**. Plant the word now: "`True` or `False` is a yes/no answer."
