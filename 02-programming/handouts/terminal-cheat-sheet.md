# Terminal Cheat Sheet

Keep this next to the computer.

**The terminal = talking to the computer by typing commands.**
Like dialling a code on your phone instead of tapping an app.

Type the command. Press **Enter**. Read the answer.

---

## 1. Open the terminal

| Computer | How |
|---|---|
| Windows 10 / 11 | Press the **Windows key**, type `terminal`, press **Enter** (Windows Terminal, with PowerShell). Older Windows: type `powershell` instead |
| Linux | Press **Ctrl+Alt+T** |
| Mac | Press **Cmd+Space**, type `terminal`, press **Enter** |
| From Thonny | **Tools > Open system shell...** (use this if `python` is not found) |

---

## 2. The prompt

The prompt says: **"I am ready. I am in this folder."**

| Computer | Prompt in your home folder | Prompt inside `programs` |
|---|---|---|
| Windows (PowerShell) | `PS C:\Users\Amina>` | `PS C:\Users\Amina\programs>` |
| Linux | `amina@laptop3:~$` | `amina@laptop3:~/programs$` |

`~` means your home folder. Your name is different.

---

## 3. Commands

| Command | What it does in plain words | Windows (PowerShell) | Linux/Mac | Example |
|---|---|---|---|---|
| Where am I? | Shows the folder you are in | `pwd` | `pwd` | `pwd` → `/home/amina` |
| List | Shows what is in this folder | `ls` or `dir` | `ls` | `ls` → `Documents  Pictures  programs` |
| Make a folder | Makes a new, empty folder here | `mkdir programs` | `mkdir programs` | `mkdir eggs` |
| Go into a folder | Walks into a folder | `cd programs` | `cd programs` | `cd programs` (look: the prompt changes) |
| Go back up | Walks out to the bigger folder | `cd ..` | `cd ..` | `cd ..` (a space before the two dots) |
| Go home | Goes straight to your home folder | `cd ~` | `cd ~` | `cd ~` |
| Check Python | Shows the Python number, if Python is there | `python --version` or `py --version` | `python3 --version` | → `Python 3.12.3` |
| Run a program | Starts a Python file in this folder | `python market.py` or `py market.py` | `python3 market.py` | `python market.py` |
| Stop a program | Stops a running program | **Ctrl+C** | **Ctrl+C** | Stops a program that never ends |
| Last command | Brings back the command you typed before | **↑** | **↑** | ↑ then Enter runs it again |
| Finish a name | Completes a file or folder name | **Tab** | **Tab** | `python mar` + Tab → `python market.py` |
| Clear the screen | Cleans the screen (files are not changed) | `clear` or `cls` | `clear` | `cls` |

**Command Prompt** (the old black `cmd` window): use `cd` alone to see where you are, `dir` to list, `cls` to clear. It does not know `pwd` or `ls`.

---

## 4. Every day in class

```
cd programs
python market.py
```
Linux: `python3 market.py`. If you see "not found", look at section 6.

---

## 5. Stay safe

- **Never paste a command from a stranger.** "Type this for free data" is a trick, like a stranger telling you which code to dial.
- **Delete commands** (`rm`, `del`) delete for ever. No Recycle Bin. **We don't use these in class.**
- Not sure what a command does? Don't run it. Ask the trainer.
- Ctrl+C in the terminal means **stop**, not copy.

---

## 6. When the terminal complains

Read the **last line** first.

| You see | What it means | Fix |
|---|---|---|
| `No such file or directory` | The file is not in this folder, or the name is spelt wrong | Look at the prompt or type `pwd`. Then `cd programs`. Type `ls` to see the name. Use Tab |
| `command not found` / `is not recognized` | The computer does not know that command word | Check the spelling: `python`, not `pyhton`. Linux: try `python3`. Windows: try `py` |
| `Python was not found` (Windows) | The terminal cannot find Python | Use `py`, or open the terminal from Thonny: **Tools > Open system shell...** |
| `File exists` / `already exists` | The folder is already there | Fine. Just `cd` into it |
| `ValueError: could not convert string to float: 'two'` | Your program got a word where it wanted a number | Run again and type a number, like `2` |
| `KeyboardInterrupt` | You pressed Ctrl+C | Not a mistake. The program stopped |
| `SyntaxError` after typing `python market.py` | You typed it in Thonny's Shell (`>>>`), not in the terminal | Type it in the terminal window |

**Three questions when something goes wrong:**
1. Is the spelling right?
2. Am I in the right folder? (`pwd`)
3. Is the file there? (`ls` or `dir`)
