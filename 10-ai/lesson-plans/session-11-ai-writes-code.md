# Session 11: AI Writes Code; You Check It

**Time:** 90 minutes · **Group size:** 3–4 per laptop · **Computer:** Yes (Thonny; a chatbot is optional) · **Outcomes:** AI8 (assessment task 3)

**Before this:** Programming sessions 7–10: `input`, `if`, loops, `//` and `%`, and the error museum (`ZeroDivisionError`, `TypeError`, `NameError`). Learners should have the [Common Errors and Fixes](../../02-programming/handouts/common-errors-and-fixes.md) handout.

## Objectives

By the end, learners can:

1. Ask a chatbot for a small **algorithm or Python function**, with a clear question.
2. **Read** the code line by line and say what each line does **before** running it.
3. Write a **test table**: normal cases and **edge cases** (zero, empty, negative), with the answer they **expect** worked out by hand.
4. Run the tests, find the bug (`ZeroDivisionError` with 0 members, nonsense with a minus number), and **fix** it.
5. Follow the rule: **never run code you don't understand.**

## Materials

- Laptops with Thonny and the `Python-Projects` folder.
- On a USB stick: `harvest.py` and `fee.py` exactly as below (the "AI answers"), in case there is no internet or the chatbot gives different code.
- Optional: a chatbot on the trainer laptop with a projector, or on learners' phones.
- Printed **test table** per group (below).
- The probability cups from session 8 (for the warm-up).
- Handouts: `how-ai-works-fundamentals.md` (section 5), and Common Errors and Fixes from Programming.

## Timed plan

| Time | Activity |
|---|---|
| 0–10 min | Warm-up: "The chatbot writes code the same way it writes words" |
| 10–20 min | A function is a named recipe; ask the chatbot for one |
| 20–35 min | **Read** the code and **trace** it by hand |
| 35–60 min | **Hands-on:** write the tests, run them, find the bugs, fix |
| 60–75 min | Practice: the fee calculator with a hidden bug |
| 75–80 min | The safety rule: never run code you don't understand |
| 80–90 min | Check for understanding; homework |

## Trainer script

**Warm-up (say, holding up a probability cup):**
> "Remember the next-word game? A chatbot writes **code** the same way it writes sentences: one piece at a time, choosing likely pieces. It learned from huge amounts of code that people put online. So its code usually **looks** right. But it does not run the code to check. It can forget a case, like zero, exactly as it can get a meeting day wrong.
> Today you are the **checker**. The AI is a fast helper who writes a first draft. You read it, test it and fix it. You are responsible for the code you run, the same as for a message you send."

**A function is a named recipe (say):**
> "Chatbots usually give code as a **function**. A function is a recipe with a name. `def` means 'here is a new recipe'. Inside the brackets are the things the recipe needs, like ingredients. `return` means 'hand back the answer'. You **use** the recipe by writing its name with the ingredients: `share_harvest(50, 4)`."

## Ask the chatbot (10 min)

Show a good question with the 4 parts from session 9 (Who, What, How simple, How long):

> `I am learning Python. Write a short Python function for a farmers' co-op. It shares bags of maize equally among the members and says how many bags each member gets and how many are left over. Use simple code with no extra libraries.`

If you have a chatbot, ask it on the projector. Its answer will differ a little each time (the next-word game). Use this printed "AI answer" for the lesson, so every group has the same code:

```python
def share_harvest(bags, members):
    """Share bags of maize equally among co-op members.
    Returns the bags for each member and the bags left over."""
    each = bags // members
    left = bags % members
    return each, left
```

## Read and trace it (15 min)

**Rule 1: read before you run.** The Navigator reads each line aloud; the group says what it does in their own words:

| Line | What it does |
|---|---|
| `def share_harvest(bags, members):` | A recipe called `share_harvest`. It needs two things: the number of bags and the number of members |
| `"""Share bags ..."""` | A note for people. Python skips it |
| `each = bags // members` | Whole bags for each member (Basic Maths: whole-group division) |
| `left = bags % members` | Bags left over (the remainder) |
| `return each, left` | Hand back both answers |

**Trace by hand** with 50 bags and 4 members: `50 // 4 = 12`, `50 % 4 = 2`. So each member gets 12 and 2 bags are left. Check: 12 × 4 + 2 = 50. Good.

Ask: "Is there any line we do not understand?" (If yes, stop and ask the chatbot "Explain this line simply", or ask the trainer. **Do not run code you do not understand.**)

Ask: "Do you see anything dangerous?" (Look back at the error museum. Where is there a division? What if `members` is 0?) Let learners guess before testing.

## Hands-on: test, find the bug, fix (25 min)

**Step 1: write the test table first** (on paper, before typing). Work out the **expected** answer by hand.

| # | Test | Kind | Bags | Members | Expected | Got | ✓ / ✗ |
|---|---|---|---|---|---|---|---|
| 1 | Normal | normal | 50 | 4 | 12 each, 2 left | | |
| 2 | Shares exactly | normal | 10 | 5 | 2 each, 0 left | | |
| 3 | Empty harvest | edge: zero / empty | 0 | 4 | 0 each, 0 left | | |
| 4 | Minus members (a typing mistake) | edge: negative | 50 | -4 | a warning, not a share | | |
| 5 | No members yet | edge: zero | 50 | 0 | a warning, not a crash | | |

Say:
> "Normal tests check that it works on a good day. **Edge tests** check the strange days: nothing, zero, minus. Bugs hide at the edges. Zero is the most common troublemaker."

**Step 2: type the function and the tests.** Save as `harvest.py`:
```python
def share_harvest(bags, members):
    """Share bags of maize equally among co-op members.
    Returns the bags for each member and the bags left over."""
    each = bags // members
    left = bags % members
    return each, left

# Tests: normal cases first, then edge cases
print(share_harvest(50, 4))    # normal: expect (12, 2)
print(share_harvest(10, 5))    # shares exactly: expect (2, 0)
print(share_harvest(0, 4))     # empty harvest: expect (0, 0)
print(share_harvest(50, -4))   # negative members: expect a warning
print(share_harvest(50, 0))    # zero members: expect a warning
```

**Step 3: run it.** Output (Python 3.12; in Thonny the `File` lines show the full folder path):
```
(12, 2)
(2, 0)
(0, 0)
(-13, -2)
Traceback (most recent call last):
  File "harvest.py", line 13, in <module>
    print(share_harvest(50, 0))    # zero members: expect a warning
          ^^^^^^^^^^^^^^^^^^^^
  File "harvest.py", line 4, in share_harvest
    each = bags // members
           ~~~~~^^~~~~~~~~
ZeroDivisionError: integer division or modulo by zero
```

`(12, 2)` means "12 each, 2 left". Fill in the "Got" column.

Note: in the Programming error museum, dividing with `/` said `ZeroDivisionError: division by zero`. Here we divide with `//`, so Python 3.12 says `integer division or modulo by zero`. Other Python versions may word it a little differently. The key word on the last line is the same: `ZeroDivisionError`.

**Step 4: find the bugs.** Ask each group:
- "Which tests passed?" (1, 2 and 3.)
- "Test 4 gave `(-13, -2)`. Does that make sense?" (No. You cannot give minus 13 bags. It did not crash, so it is a **quiet** bug: the most dangerous kind, because nobody notices.)
- "Test 5: read the last line. Which museum station?" (`ZeroDivisionError`. Sharing among nobody.) "Which line?" (Line 4, inside `share_harvest`. The error shows **two** places: where we called the recipe, line 13, and the line inside it that broke, line 4.)

**Step 5: fix it.** Check **before** dividing, the habit from Programming session 9 (the error museum). Change the function:
```python
def share_harvest(bags, members):
    """Share bags of maize equally among co-op members.
    Returns the bags for each member and the bags left over."""
    if members <= 0:
        print("Nobody to share with. All bags stay in the store.")
        return 0, bags
    if bags < 0:
        print("Bags cannot be less than 0. Check the number.")
        return 0, 0
    each = bags // members
    left = bags % members
    return each, left

# Tests: normal cases first, then edge cases
print(share_harvest(50, 4))    # normal: expect (12, 2)
print(share_harvest(10, 5))    # shares exactly: expect (2, 0)
print(share_harvest(0, 4))     # empty harvest: expect (0, 0)
print(share_harvest(50, -4))   # negative members: expect a warning
print(share_harvest(50, 0))    # zero members: expect a warning
print(share_harvest(-5, 4))    # negative bags: expect a warning
```

**Step 6: run all the tests again.** Output:
```
(12, 2)
(2, 0)
(0, 0)
Nobody to share with. All bags stay in the store.
(0, 50)
Nobody to share with. All bags stay in the store.
(0, 50)
Bags cannot be less than 0. Check the number.
(0, 0)
```

Say:
> "We ran **all** the tests again, not only the broken one. A fix can break something that worked before. The normal tests still give 12 and 2, and 2 and 0. Now the edges are safe too."

Optional: tell the chatbot, "Your function crashes with 0 members. Fix it." It will usually add a check. **Read and test its new version too.** It is still a draft.

**Assessment task 3 (tick per learner):** the learner points to the line that breaks, says why ("sharing among 0 members has no answer"), adds the check, and shows all tests passing.

## Practice: the fee calculator (15 min)

Another "AI answer". The question was: "Write a Python function for a 3% mobile money fee." Save as `fee.py`. **Read it first. Work out the expected answers by hand.**

```python
def mobile_money_fee(amount):
    """Work out a 3% fee on a payment."""
    return amount * 0.3

print(mobile_money_fee(1000))   # expect 30
print(mobile_money_fee(250))    # expect 7.5
print(mobile_money_fee(0))      # expect 0
```
Output:
```
300.0
75.0
0.0
```

Ask: "Did it crash?" (No.) "Is it right?" (No! 3% of 1000 is 30, not 300. `0.3` is 30%, not 3%. Basic Maths: 3% = 3 ÷ 100 = 0.03.) "Would you have seen this without your expected answers?" (Probably not. It looks fine and runs fine.)

Fix it, and round money to 2 places:
```python
def mobile_money_fee(amount):
    """Work out a 3% fee on a payment."""
    return round(amount * 3 / 100, 2)

print(mobile_money_fee(1000))   # expect 30
print(mobile_money_fee(250))    # expect 7.5
print(mobile_money_fee(0))      # expect 0
print(mobile_money_fee(333))    # expect 9.99
```
Output:
```
30.0
7.5
0.0
9.99
```

Fast groups: what should happen with a **negative** amount, like `-500`? Add a test and a check.

## The safety rule (5 min)

Write on the flip chart:

> **Never run code you don't understand.**

**Say:**
> "Code can do more than maths. It can delete files, send messages, or send your data to the internet. On a shared laptop, one bad program can spoil everybody's work. So before you run code from a chatbot, a website or a stranger:
> 1. **Read** every line. Can you say what it does?
> 2. If not, ask the chatbot 'Explain each line simply', or ask a person who knows.
> 3. If it deletes, sends, downloads, or asks for a password, PIN or code: **stop**. Do not run it.
> 4. Still not sure? Do not run it."

## Unplugged fallback

1. Give each group the `share_harvest` code on paper and the test table.
2. One learner is "Python": they work out `bags // members` and `bags % members` for each test with beans and a phone calculator.
3. At test 5 (0 members), "Python" tries to share 50 beans among 0 people, cannot, and holds up a red card: `ZeroDivisionError`.
4. Groups write the fix on paper and run all the tests again by hand.
5. The fee calculator works the same way: work out `1000 × 0.3` and compare with the expected 30.

## Check for understanding (with answers)

| Question | Answer |
|---|---|
| A chatbot writes code. Is it always right? Why not? | No. It writes likely-looking code, one piece at a time, and does not run it to check. It can miss cases like zero |
| What is an edge case? Give 3 examples. | A strange or extreme input where bugs hide: zero, empty (nothing), a negative number. Also a very big number or a word instead of a number |
| Why write the expected answer **before** running the test? | So you can see if the answer is wrong, even when the program does not crash (like the fee giving 300 instead of 30) |
| `share_harvest(50, 0)` crashes. Which error, and how do you fix it? | `ZeroDivisionError`. Check before dividing: `if members <= 0:` give a message instead of dividing |
| After you fix one bug, what do you do? | Run **all** the tests again, normal and edge |
| A chatbot gives you code that deletes old files to "clean up". You don't understand it. Do you run it? | No. Never run code you don't understand. Ask for an explanation, or ask a person who knows |

## Practice / homework

- On paper, write a test table (normal, zero, empty, negative) for a function that works out the **average** price of goats sold. What is the edge case that crashes? (0 goats.)
- If you have a chatbot: ask it for a Python function for something at your market or co-op. Read it, write 4 tests with expected answers, and bring it next time. Do **not** run it before you can explain every line.

## Trainer tips

- Run `harvest.py` and `fee.py` on the class laptops before the session. The output should match exactly, except Thonny shows full folder paths in the `File` lines.
- A live chatbot may already add a zero check. That is fine: say "Good. This time it remembered. Next time it may not. We test anyway." Then use the printed version for the exercise.
- Do not spend long on `def`. "A recipe with a name; `return` hands back the answer" is enough for today.
- Praise **finding** bugs more than writing code. In real work, checking AI code is now a very common job.
- Keep learners' real member lists and phone numbers out of all prompts (session 10 rules). Use made-up numbers.
