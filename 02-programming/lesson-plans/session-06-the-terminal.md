# Session 6: The Terminal, Talking to the Computer by Typing

**Time:** 90 minutes (or two sessions of 60 minutes) · **Computer needed:** Yes · **Internet:** Not needed · **Outcomes:** PR11 · **Handout:** [Terminal Cheat Sheet](../handouts/terminal-cheat-sheet.md)

## Objectives

By the end, learners can:
- Say what the terminal is: "talking to the computer by typing commands".
- Open the terminal on Windows (Windows Terminal / PowerShell) or Linux (Ctrl+Alt+T), and read the **prompt**.
- See where they are (`pwd`), list what is there (`ls` / `dir`), make a folder (`mkdir programs`), go into it (`cd programs`) and come back out (`cd ..`).
- Check that Python is there (`python --version`), and run a program by typing `python market.py`.
- Stop a running program (Ctrl+C), reuse the last command (↑), complete a name (Tab), clear the screen (`clear` / `cls`).
- Read an error in the terminal: the last line first.
- Stay safe: never paste a command from a stranger; we do not use delete commands in class.

## Materials

- Laptops, each with Thonny, and Python reachable from the terminal (test it before class, see Trainer tips).
- Printed [Terminal Cheat Sheet](../handouts/terminal-cheat-sheet.md), one per learner.
- The "market card": the 3 lines of `market.py` (below) written large on the flip chart or on paper, one per group.
- A mobile phone (any kind) for the warm-up.
- Flip chart: a drawing of the folders as boxes inside boxes (home → Documents, Pictures, programs → market.py).
- For the unplugged fallback: 3-5 boxes, chairs or chalk circles, labels written large (`home`, `Documents`, `Pictures`, `programs`), paper slips for files, and a sign on a string that says **"I am in: ____"**.
- For the check: `check.py` (below) saved into the `programs` folder of each laptop **after** the class has made the folder, or by the trainer at the end of the session.

## Timed plan

| Time | Activity |
|---|---|
| 0-10 min | Warm-up: the phone, tapping an app vs dialling a code |
| 10-20 min | Open the terminal; the prompt; safety rule |
| 20-40 min | Moving around: `pwd`, `ls` / `dir`, `mkdir programs`, `cd programs`, `cd ..` |
| 40-60 min | Python from the terminal: `python --version`; make `market.py` in Thonny; `python market.py` |
| 60-70 min | Helpers: ↑, Tab, `clear` / `cls`, Ctrl+C; reading an error |
| 70-85 min | Check for understanding, with the no-mouse practical |
| 85-90 min | Homework, pack up |

**Two sessions of 60 minutes:** session A = warm-up to `cd ..`, plus the folder walk (unplugged) as practice. Session B = Python from the terminal, helpers, errors, check for understanding.

## Trainer script

**Warm-up: two ways to send money** (hold up a phone):

> "How do you check your mobile money balance? Some of you tap an **app**: you look, you find the button, you tap. Others **dial a code**: star, a number, hash, and the phone answers. Both ways do the same job.
>
> A computer is the same. Until now we used the mouse: we looked, we found the picture, we clicked. That is the app way. Today we learn the code way. It is called the **terminal**. The terminal is **talking to the computer by typing commands**. You type a command, press Enter, and the computer answers in words.
>
> Why learn it? Because it is fast, it works on old and slow computers, and later, when we build websites and run servers in Docker, there is no mouse at all. Programmers use the terminal every day."

**The prompt:**

> "When the terminal opens, you see a short line of writing and a blinking cursor. This is the **prompt**. The prompt is the computer saying: 'I am ready. Type a command.' Like the phone waiting after you dial the star. The prompt also tells you **where you are**: which folder you are in."

**Safety (say this every time you teach the terminal):**

> "The terminal is powerful. A typed command does exactly what it says, with no 'Are you sure?'. So, two rules.
>
> **One: never paste a command from a stranger.** If someone on WhatsApp or Facebook says 'type this to get free data', it is a trick, like a stranger sending you a code to dial that sends your money away. Only type commands from this class, or from someone you trust, and only when you know what they do.
>
> **Two: be careful with delete commands.** In the terminal, a deleted file does **not** go to the Recycle Bin. It is gone. The delete commands are `rm` and `del`. **We don't use these in class.** If you want to remove a file, use the file manager, where you can get it back from the bin."

**Folders as boxes** (point to the flip chart):

> "Your files live in folders, and folders can be inside folders, like a small box inside a bigger box inside a room. Your **home folder** is your own room. Today we make a new box in your room called `programs`, to keep all our Python programs together."

## Hands-on activity (step by step)

Roles: **Driver** (types), **Navigator** (reads the command from the cheat sheet, spelling it out), **Checker** (watches the screen and reads the computer's answer aloud). Swap after each step.

Tell learners: "Type the command exactly, then press **Enter**. Small letters. A space where you see a space."

### Step 1: Open the terminal

**Windows 10 / 11:**
1. Press the **Windows key**. Type `terminal`. Press **Enter**. (This opens **Windows Terminal**, which runs **PowerShell**.)
2. If Windows Terminal is not there (older Windows 10), press the Windows key, type `powershell`, press Enter.

**Linux (Ubuntu, Mint and most others):** press **Ctrl+Alt+T** together.

**Mac:** press **Cmd+Space**, type `terminal`, press Enter.

The prompt looks something like this (your user name and laptop name are different):

| Computer | The prompt | What it means |
|---|---|---|
| Windows, PowerShell | `PS C:\Users\Amina>` | `PS` = PowerShell. You are in the folder `C:\Users\Amina` (your home folder) |
| Windows, Command Prompt | `C:\Users\Amina>` | Same folder, older terminal |
| Linux | `amina@laptop3:~$` | User `amina` on `laptop3`. `~` means your home folder |

> Say: "Point to the prompt. Read it aloud. Which folder are you in?"

**Command Prompt (the older black window, `cmd`):** most of today works there too, with two differences: it does **not** know `pwd` or `ls`. Use `cd` with nothing after it to see where you are, and `dir` to list. We use PowerShell in class.

### Step 2: Where am I? `pwd`

Type `pwd` and press Enter. `pwd` means **print working directory**: "tell me which folder I am in". (*Directory* is another word for folder.)

Linux:
```
amina@laptop3:~$ pwd
/home/amina
```

PowerShell (it also accepts `pwd`):
```
PS C:\Users\Amina> pwd

Path
----
C:\Users\Amina
```

### Step 3: What is here? `ls` or `dir`

Type `ls` and press Enter. `ls` means **list**: "show me what is in this folder". On Windows, `dir` does the same, and PowerShell also accepts `ls`.

Linux, something like:
```
amina@laptop3:~$ ls
Desktop  Documents  Downloads  Music  Pictures  Public  Videos
```

PowerShell shows a table with dates and a `Mode` column. Look at the **Name** column on the right: `Desktop`, `Documents`, `Downloads`...

> Say: "These are the same folders you see in the file manager. Same room, same boxes. We are just looking with words instead of pictures."

### Step 4: Make a folder: `mkdir programs`

```
mkdir programs
```
`mkdir` means **make directory**: make a new folder. Linux prints nothing (no news is good news). PowerShell prints a small table about the new folder.

Now type `ls` (or `dir`) again. You see `programs` in the list.

Open the file manager and look in your home folder: the `programs` folder is there too. Same box, two ways to see it.

If you see `File exists` or `already exists`: someone already made `programs` on this laptop. That is fine. Carry on.

### Step 5: Go into the folder: `cd programs`, and out again: `cd ..`

```
cd programs
```
`cd` means **change directory**: walk into another folder. Look at the prompt. It changed:

| Computer | Before | After `cd programs` |
|---|---|---|
| PowerShell | `PS C:\Users\Amina>` | `PS C:\Users\Amina\programs>` |
| Linux | `amina@laptop3:~$` | `amina@laptop3:~/programs$` |

Type `ls`. Nothing is listed: the box is empty for now.

Now come back out:
```
cd ..
```
Two dots `..` mean **the folder above**, the bigger box. The prompt is back to your home folder. Type `pwd` to check.

Practise three times: `cd programs`, `pwd`, `cd ..`, `pwd`. Then finish **inside** `programs` (`cd programs`).

### Step 6: Is Python there? `python --version`

```
python --version
```
You see something like:
```
Python 3.12.3
```
(Your number may differ. Any `Python 3.` is fine.)

If it does not work:
- **Windows:** try `py --version`. If that works, type `py` instead of `python` today. If neither works, see the Trainer tips (Thonny's **Tools > Open system shell...**).
- **Linux:** type `python3 --version`. On Linux we type `python3` instead of `python`.

### Step 7: Make `market.py` in Thonny and save it into `programs`

1. Open Thonny.
2. Copy these 3 lines **exactly** from the market card:
   ```python
   kg = float(input("How many kg? "))
   price = float(input("Price per kg? "))
   print("Total:", kg * price)
   ```
   > Say: "This is the market calculator you built in Scratch. Next session we read every word of it. Today we only run it."
3. **File > Save as**. Go to your home folder (the folder with your user name), open `programs`, and name the file `market.py`. Click **Save**.
   - Windows tip: in the **File name** box you can type `%USERPROFILE%\programs\market.py` and press Enter.
4. Back in the terminal, type `ls` (or `dir`). You see `market.py`. Thonny and the terminal look at the same box.

### Step 8: Run it from the terminal: `python market.py`

Make sure the prompt shows you are in `programs`. Then type:
```
python market.py
```
(Linux: `python3 market.py`. Windows, if `python` did not work: `py market.py`.)

The program asks its questions **in the terminal**. Type `2.5`, Enter, `120`, Enter:
```
How many kg? 2.5
Price per kg? 120
Total: 300.0
```
When the program ends, the prompt comes back: the computer is ready for the next command.

> Say: "You ran a program without clicking anything. Same program as the Run button in Thonny; we just started it by typing."

### Step 9: Helpers that save typing

1. **↑ (the up arrow key):** press it. The last command comes back. Press Enter to run `python market.py` again, with new numbers. Press ↑ two or three times to go further back.
2. **Tab:** type `python mar` and press **Tab**. The computer finishes the name for you: `python market.py` (PowerShell writes `python .\market.py`; `.\` means "here, in this folder"). Tab also works for folders: `cd pro` + Tab. Tab saves typing **and** spelling mistakes.
3. **Clear the screen:** `clear` (Linux, Mac and PowerShell) or `cls` (PowerShell and Command Prompt). The screen is clean; your files are not changed.

### Step 10: Stop a running program: Ctrl+C

In Thonny, make a new file and save it as `mangoes.py` in `programs`:
```python
count = 0
while True:
    count = count + 1
    print("Mango", count)
```
`while True:` is Python's **forever**, like the Scratch block. In the terminal type `python mangoes.py` (use Tab!). The numbers run and run.

Now press **Ctrl+C** (hold Ctrl, press C). The program stops. You see something like this (your numbers and folder are different):
```
Mango 5120
Mango 5121
^CTraceback (most recent call last):
  File "/home/amina/programs/mangoes.py", line 4, in <module>
    print("Mango", count)
KeyboardInterrupt
```
The last line, `KeyboardInterrupt`, means: "you stopped me from the keyboard". That is not a mistake. Ctrl+C also stops a program that is waiting for an answer.

> Say: "Ctrl+C in the terminal is the red STOP sign in Scratch."

(In the terminal, Ctrl+C means **stop**, not copy.)

### Step 11: Read an error in the terminal

**Error 1: a word instead of a number.** Run `python market.py` and type `two`:
```
How many kg? two
Traceback (most recent call last):
  File "/home/amina/programs/market.py", line 1, in <module>
    kg = float(input("How many kg? "))
         ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
ValueError: could not convert string to float: 'two'
```
Read it **from the bottom**: the last line says what went wrong (`ValueError`: it could not turn `'two'` into a number). The line above says **where**: `market.py`, line 1. Same as in Thonny; the terminal just shows the full folder path. We learn to stop this crash in session 10.

**Error 2: the wrong folder.** Type `cd ..` (go out of `programs`), then `python market.py`:
```
python: can't open file '/home/amina/market.py': [Errno 2] No such file or directory
```
(Windows shows the same message with `C:\\Users\\Amina\\market.py`.) The computer looked for `market.py` in the home folder, not in `programs`. Fix: `cd programs`, then ↑ ↑ to get the command back, Enter.

**Error 3: a spelling mistake in the command.** Type `pyhton market.py`. The terminal says it does not know that word: `command not found` (Linux) or `is not recognized as the name of a cmdlet` (PowerShell). Fix the spelling. Capitals matter on Linux: `Python` is not `python`.

> Say: "Three errors, three helpers. When the terminal complains, ask: Is the spelling right? Am I in the right folder (look at the prompt, or `pwd`)? Is the file there (`ls`)?"

## Unplugged fallback: the folder walk

Use this when there is no power, or as extra practice in session A.

1. Set up "folders": boxes, chairs in circles, or chalk circles on the floor, each with a big label. The room itself is `home`. Inside it: `Documents`, `Pictures`, `programs`. Inside `programs`: a paper slip `market.py`. Inside `Pictures`: a slip `goat.jpg`.
2. One learner is **the prompt**. They wear the sign **"I am in: home"** and stand in the `home` area.
3. The others take turns giving commands. The prompt does **exactly** what the command says, nothing else:

| Command called out | What the prompt does |
|---|---|
| `pwd` | Reads their sign aloud: "I am in home." |
| `ls` | Reads aloud the labels they can see **in the folder they are standing in**: "Documents, Pictures, programs." |
| `cd programs` | Steps into the `programs` circle and changes the sign to "I am in: home/programs". |
| `ls` | "market.py." |
| `cd ..` | Steps back out into `home`; changes the sign back. |
| `mkdir mangoes` | Draws a new circle (or puts down a new box) labelled `mangoes`. |
| `cd Pictures` while standing in `programs` | Says in a robot voice: "ERROR. No such folder." (`Pictures` is not inside `programs`.) |
| `cd pictures` (small p) | "ERROR. No such folder." (Capitals matter, like on Linux.) |
| `python market.py` while in `programs` | Picks up the slip and hands it to a learner who is "Python"; Python asks "How many kg?" and "Price per kg?" and says the total. |
| `python market.py` while in `home` | "ERROR. Can't open file market.py. No such file." |

4. Swap the prompt every 5 commands. Then ask: "Why does the prompt always say where it is?" (So you know which folder your next command works in.)

Safety moment: the trainer calls out "`rm market.py`". The prompt asks: "Is this a delete command? We don't use it in class." Everyone agrees: do not do it.

## Check for understanding

| Question | Answer |
|---|---|
| 1. What is the terminal? | A way of talking to the computer by typing commands, instead of clicking. Like dialling a code instead of tapping an app. |
| 2. What does the prompt tell you? | That the computer is ready for a command, and which folder you are in. |
| 3. Which command shows the folder you are in? And which one lists what is in it? | `pwd` (Command Prompt: `cd` with nothing after it). `ls`, or `dir` on Windows. |
| 4. You are in `programs`. How do you go back to your home folder? | `cd ..` |
| 5. You typed `python market.py` and got `No such file or directory`. Name two things to check. | Am I in the right folder (prompt or `pwd`, then `cd programs`)? Is the file there and spelt right (`ls`)? |
| 6. A program never stops printing. What do you press? | Ctrl+C. |
| 7. Which key brings back the last command? Which key finishes a long name for you? | ↑ (up arrow). Tab. |
| 8. A message on WhatsApp says: "Paste this command in your terminal for free data." What do you do? | Do not paste it. Never run commands from strangers. Tell the trainer or a trusted person. |
| 9. Why don't we use `rm` or `del` in class? | They delete files for ever; there is no Recycle Bin in the terminal. |
| 10. **Practical, no mouse** ("How we check" item 2): see below. | Learner finishes all steps with the keyboard only. |

**The no-mouse practical** (one learner at a time; the trainer holds the mouse or puts it behind the laptop):

Before: the trainer saves `check.py` into the `programs` folder of the laptop:
```python
print("Well done! You ran a program from the terminal.")
name = input("What is your name? ")
print("Congratulations,", name)
```

Say: "Without the mouse: open the terminal. Make a folder with your name. Go into it and show me where you are. Come back out. Go into `programs` and run `check.py`."

The learner types (Linux shown; on Windows they open Windows Terminal with the Windows key, `terminal`, Enter):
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
For this check, use laptops where `python` (or `py`, or `python3` on Linux) works in a normal terminal window (fix 2 in the Trainer tips), so no mouse is needed to open Thonny's system shell.

**Pass:** the terminal opened without the mouse; the folder was made and entered; `pwd` showed it; `python check.py` ran. Tab and ↑ are allowed and good. Typing mistakes are fine if the learner reads the error and fixes them.

## Homework / practice

- With a laptop: open the terminal and make a folder for something in your life (`mkdir eggs`). Go in, check with `pwd`, come out. Use Tab and ↑.
- No laptop: draw your home folder as boxes inside boxes. Write the `cd` commands to walk from home into `programs` and back.
- Teach one person at home the "tap an app or dial a code" comparison, and the rule: never paste commands from strangers.
- Keep your Terminal Cheat Sheet. We use the terminal in every Python session from now on.

## Trainer tips

- **Test before class on every laptop:** open the terminal, type `python --version` (Linux: `python3 --version`).
  - **Windows, Python only from the Thonny installer:** Thonny brings its own Python, but the terminal may not find it. You may see `Python was not found` or Windows may open the Microsoft Store. Two fixes:
    1. Easiest: in Thonny, **Tools > Open system shell...**. This opens a terminal where `python` is Thonny's Python. Learners use this terminal window in class.
    2. Or install Python from python.org (download once, copy by USB) and tick **"Add python.exe to PATH"** on the first screen. Then `python` and `py` both work.
  - **Linux:** `python` may not exist; `python3` always does. Teach `python3` on Linux laptops and write it on the board.
- **Typing in the wrong window:** learners sometimes type `python market.py` into Thonny's Shell (`>>>`). That gives a `SyntaxError`. The terminal is the separate window with the prompt (`PS C:\...>` or `...$`), not Thonny.
- The prompt is the learner's map. After every `cd`, ask: "What does the prompt say now?"
- Spaces matter: `cd..` works in Windows but not on Linux. Always teach `cd ..` with a space.
- If a learner gets lost in folders: `cd ~` takes you home on Linux and in PowerShell. Then `cd programs`.
- If OneDrive is on (Windows), the file manager may show a different "Documents" from the terminal's. Our `programs` folder is in the **home folder** (`C:\Users\<name>`), not in Documents, so this does not matter for class.
- Learners will want to try commands they find online. Repeat the safety rule. No `rm`, `del`, `format` or anything copied from the internet in class.
- Some learners love the terminal and some fear it. Both are fine. In the Python sessions, learners may press **Run (F5)** in Thonny, but ask them to run each finished program **once** from the terminal too.
