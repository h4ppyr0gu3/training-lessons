# Final Check: Terminal, Goats, Total and Average (Trainer Only)

**Time:** 55-75 minutes · **Computer needed:** Yes (1 laptop per learner or pair, taking turns) · **Internet:** Not needed · **Outcomes checked:** PR11, PR3, PR4, PR5, PR6, PR7, PR8, PR9

This is the "How we check" task from the learning plan. Run it after [session 10](session-10-python-projects.md). It has three parts:

1. **Terminal, no mouse:** open the terminal, make a folder, go into it, and run a Python file you give them.
2. **Write:** the learner writes a small program from a **spoken** request and runs it **from the terminal**.
3. **Fix:** the learner gets a program with **three planted bugs** and makes it work.

The Scratch part of "How we check" (Catch the Mangoes working, plus one change the learner made, PR10) is ticked at the end of [session 5](session-05-scratch-project.md). If a learner missed it, let them show it before Part 1.

Do **not** hand out this sheet. It has the answers. Before the check, put `check.py` and `goats_buggy.py` into the `programs` folder of each laptop (from the USB stick), and test that `python --version` works in the terminal (see [session 6](session-06-the-terminal.md), Trainer tips).

## Before you start (say this)

> "This is not an exam on paper. You will show me you can make a program work. You may use the Python Cheat Sheet and the Common Errors and Fixes sheet. You may ask me to say the request again as many times as you like. Errors are normal. I want to see you read them and fix them."

Learners who read slowly may work with a partner who types, but **they** must direct every line and explain it. Part 1 is done by each learner alone.

## Part 1: The terminal, with no mouse (5-10 min)

This is the no-mouse practical from [session 6](session-06-the-terminal.md). Take the mouse away (or turn off the touchpad), then say:

> "Without the mouse: open the terminal. Make a folder with your name. Go into it and show me where you are. Come back out. Go into `programs` and run `check.py`."

`check.py` (already in `programs`):
```python
print("Well done! You ran a program from the terminal.")
name = input("What is your name? ")
print("Congratulations,", name)
```

What a learner types (Linux shown; on Windows: Windows key, `terminal`, Enter; `dir` instead of `ls` is fine; `py` or `python3` instead of `python` where that laptop needs it):
```
mkdir amina
cd amina
pwd
cd ..
cd programs
python check.py
```
The program shows:
```
Well done! You ran a program from the terminal.
What is your name? Amina
Congratulations, Amina
```

Tick PR11 when the terminal was opened with the keyboard, the folder was made and entered, `pwd` (or the prompt) shows it, and `check.py` ran. Typing mistakes are fine if the learner reads the terminal's message and fixes them. Tab and ↑ are good signs.

## Part 2: Write a program from a spoken request (20-30 min)

**Say the request slowly, twice. Do not write it on the board:**

> "Write a program for a goat trader. Ask how many goats she sold. Then ask the price of each goat, one by one. At the end, print the total value of all the goats, and the average price of one goat."

If a learner is stuck after 5 minutes, give one hint at a time:
1. "Ask, think, tell. What must the program ask first?"
2. "You need a tin for the total that starts at 0."
3. "Repeat the price question once for each goat. Which loop?"
4. "Average = total divided by the number of goats."

**One good answer** (other correct answers are fine):
```python
goats = int(input("How many goats? "))
total = 0
for i in range(goats):
    price = int(input("Price of goat " + str(i + 1) + ": "))
    total = total + price
print("Total value:", total)
if goats != 0:
    print("Average price:", round(total / goats, 2))
else:
    print("No goats, so there is no average price.")
```

Save it as `goats.py` in `programs`. **Run it from the terminal** (`cd programs`, then `python goats.py`). Testing in Thonny first is fine, but the tick needs one run from the terminal.

**Test it with the learner** (example prices only):
```
How many goats? 3
Price of goat 1: 5000
Price of goat 2: 4500
Price of goat 3: 6000
Total value: 15500
Average price: 5166.67
```
Check by hand together: 5000 + 4500 + 6000 = 15500; 15500 ÷ 3 = 5166.67 (rounded).

Then ask: **"What if she sold 0 goats?"** Let the learner type `0`:
```
How many goats? 0
Total value: 0
No goats, so there is no average price.
```
If the learner's program has no zero check, it crashes with `ZeroDivisionError`. That is fine in Part 2: note whether they **recognise** it and can add the check. A learner who adds `if goats != 0:` (or `try` / `except`) without help gets the "edge case" tick.

## Part 3: Fix three planted bugs (15-20 min)

The learner opens `goats_buggy.py` from `programs` in Thonny. Say:

> "Someone wrote this program for the same job. It has three bugs. Run it, read each error, fix it, and run again until it works for 3 goats **and** for 0 goats."

```python
goats = int(input("How many goats? "))
total = 0
for i in range(goats):
    price = input("Price of goat " + str(i + 1) + ": ")
    total = total + price
print("Total value:", totl)
print("Average price:", total / goats)
```

The three bugs (do not tell the learner):

| # | Line | Bug | Error the learner sees |
|---|---|---|---|
| 1 | 4 | `input()` not converted, so `price` is a string | `TypeError: unsupported operand type(s) for +: 'int' and 'str'` (on line 5) |
| 2 | 6 | `totl` misspelt | `NameError: name 'totl' is not defined. Did you mean: 'total'?` |
| 3 | 7 | No check before dividing | `ZeroDivisionError: division by zero` (only when 0 goats) |

**What the learner sees, step by step** (Python 3.12; in Thonny and in the terminal the `File` line shows the full folder path, for example `/home/amina/programs/goats_buggy.py`):

Run 1, with 3 goats. It stops at the first price:
```
How many goats? 3
Price of goat 1: 5000
Traceback (most recent call last):
  File "goats_buggy.py", line 5, in <module>
    total = total + price
            ~~~~~~^~~~~~~
TypeError: unsupported operand type(s) for +: 'int' and 'str'
```
Fix: line 4 becomes `price = int(input("Price of goat " + str(i + 1) + ": "))`.

Run 2, with 3 goats:
```
How many goats? 3
Price of goat 1: 5000
Price of goat 2: 4500
Price of goat 3: 6000
Traceback (most recent call last):
  File "goats_buggy.py", line 6, in <module>
    print("Total value:", totl)
                          ^^^^
NameError: name 'totl' is not defined. Did you mean: 'total'?
```
Fix: line 6 becomes `print("Total value:", total)`.

Run 3, with 3 goats, now works:
```
How many goats? 3
Price of goat 1: 5000
Price of goat 2: 4500
Price of goat 3: 6000
Total value: 15500
Average price: 5166.666666666667
```
Ask: "Is it finished?" A strong learner tests 0 goats without being told. Otherwise say: "Try 0 goats."

Run 4, with 0 goats:
```
How many goats? 0
Total value: 0
Traceback (most recent call last):
  File "goats_buggy.py", line 7, in <module>
    print("Average price:", total / goats)
                            ~~~~~~^~~~~~~
ZeroDivisionError: division by zero
```
Fix: check before dividing (and round the money, a bonus):
```python
if goats != 0:
    print("Average price:", round(total / goats, 2))
else:
    print("No goats, so there is no average price.")
```

**The fixed program** is the same as the good answer in Part 2. It gives `Average price: 5166.67` for the 3 goats above, and `No goats, so there is no average price.` for 0 goats.

## Checklist (tick per learner)

| Code | Learner can... | ✓ |
|---|---|---|
| PR10 | (From session 5) Show Catch the Mangoes working, plus one change they made | |
| PR11 | Part 1 with no mouse: open the terminal, `mkdir`, `cd`, `pwd`, `cd ..`, run `check.py`; and run `goats.py` from the terminal | |
| PR3 | Write, save and run the program with `input` and `print` | |
| PR4 | Convert `input()` with `int()` and explain why (it is a string) | |
| PR5 | Use `/` for the average (and `round()` for money) | |
| PR6 | Fix the `TypeError`, the `NameError` and the `ZeroDivisionError` | |
| PR7 | Use a loop and a total tin correctly | |
| PR8 | Point to the line number in each error before fixing it | |
| PR9 | Make the program work alone for 3 goats **and** for 0 goats | |

**Pass:** Part 1 is done with no mouse, **and** the program from Part 2 runs correctly from the terminal for a normal number of goats, **and** all three bugs in Part 3 are fixed, with the learner saying in their own words what each error meant. Help with typing is allowed; help with **thinking** is noted on the checklist.

## Unplugged fallback

If there is no power: for Part 1, do the "folder walk" from session 6: the learner calls out the commands (`mkdir`, `cd`, `pwd`, `cd ..`, `cd programs`, `python check.py`) while another learner acts as the prompt; tick the terminal part again on a laptop when the power is back. For Part 2, read the request and let the learner **say** or **write** the program on paper, then act as "Python" while you give the inputs. For Part 3, give the buggy program and the four error messages above on paper. The learner matches each error to its line and writes the fix.

## Trainer tips

- Use the learners' own animal or crop if they prefer (chickens and egg prices, bags of maize and bag prices). Keep the three bugs the same.
- Do not rush learners who read slowly. Reading the error **aloud** with them is allowed; finding the fix is their job.
- A learner who fails one part can try again next week with different numbers. The aim is that everyone gets there.
