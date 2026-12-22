# How AI Works: The Fundamentals

Keep this sheet. Use it in Sessions 1, 2, 3, 4, 8 and 11, and at home.

## 1. An algorithm: rules a person writes

> **Algorithm = exact steps, written by people. Same start → same steps → same answer, every time.**

**You have written algorithms already:**

| Where | Your algorithm |
|---|---|
| Robot game | FORWARD, FORWARD, TURN RIGHT, FORWARD, FORWARD, PICK UP |
| Tea recipe | Take a cup, add 1 tea bag, pour hot water... |
| Spreadsheet | A formula, e.g. `=B2*3/100` (a 3% fee) |
| Python | The goat calculator: ask, think, tell |

A good algorithm is **exact** ("2 spoons", not "some"), **in order**, and it **stops**.

**Sorting sacks, lightest first:**
1. Look at every sack in the old row.
2. Find the lightest one.
3. Move it to the end of the new row.
4. If there are sacks left, go back to step 1.
5. Stop.

## 2. Write the rule, or learn from examples?

| Hand-written algorithm | Learned model (AI) |
|---|---|
| A **person** writes the rules | The **computer** finds the rules from many examples |
| Same answer every time | A **guess**. Can be wrong |
| Needs someone who knows the rule | Needs **many good examples** |
| You can read it and check it | Hard to see **why** it guessed |
| A fee, a total, sharing bags, a due date | A sick leaf in a photo, a voice, tomorrow's rain |

> **If you know the rule, write the rule.** It is cheaper, exact, and anyone can check it.
> Learn from examples only when the rule is too hard to write down.

**Ask yourself:**
- Can I write exact steps that always work? → **Write the rule.**
- Can I only say "I know it when I see it", after seeing many? → **Learn from examples.**

## 3. How a machine learns: the training loop

```
   1. GUESS
      ↓
   2. MEASURE HOW WRONG
      ↓
   3. TURN THE DIALS A LITTLE
      ↓
   4. REPEAT  → (back to 1)
```

**The bean price game:** the buyers' book says 1 kg → 52, 2 kg → 98, 4 kg → 199.

| Round | Dial (price per kg) | Guess for 2 kg | Too high or too low? |
|---|---|---|---|
| 1 | 10 | 20 | Far too low: turn up a lot |
| 2 | 30 | 60 | Too low: turn up |
| 3 | 45 | 90 | A bit low: turn up a little |
| 4 | 50 | 100 | Close: stop |

- The **dial** is called a **weight**. A small model has a few. A chatbot has **billions**.
- Turn the dial **a little** each time. Turn too far and you miss the other way.
- At the end you can guess something new: 6 kg → about 300.

## 3b. Predict from examples: w, x, y → z

> **Inputs (w, x, y) → answer (z).** Learn from rows where the answer is known. Then predict the answer for a new row.

| Rain days (w) | Fertiliser bags (x) | Seed kg (y) | Harvest kg (z) |
|---|---|---|---|
| 22 | 1 | 10 | 1100 |
| 35 | 3 | 15 | 2400 |
| ... | ... | ... | ... |
| 32 | 3 | 15 | **? → about 2337** |

(Invented numbers for practice.)

- **Training rows:** the model learns from them. **Testing rows:** kept back to check it. Never mark your own homework.
- In LibreOffice Calc: `=TREND(answers, inputs, new inputs)` predicts. `=LINEST(answers, inputs)` shows the dials (backwards: last input first).
- Only predict for rows **like** the examples.
- **Free apps** use the same idea: age, likes, minutes online, past clicks → "will this person click the advert?" Advertisers pay per click or view. **If the app is free, your attention is what is being sold.** What you like and click becomes training data.

## 4. How a chatbot writes: one word at a time

> **Words so far → chances for the next word → pick one → add it → repeat**

"The maize is ..."

| Next word | Chance |
|---|---|
| ready | ████████ 41% |
| dry | ████ 22% |
| green | ███ 15% |
| tall | ██ 12% |
| expensive | ██ 10% |

(Example numbers only.)

- It learned the chances from a **huge amount of text**, with the same training loop.
- It works with **word-pieces** ("un" + "ripe"), one at a time, very fast.
- The pick is partly chance, so the same question can get a **different answer**.
- It picks **likely** words, not **checked** facts. So it can sound **sure and still be wrong**.
- Picture-making AI also learned from huge numbers of examples. It often gets **hands, writing and shadows** wrong.

> **AI guesses. You check.**

## 5. AI can write code. You check it.

**Read → Trace → Test → Fix**

1. **Read** every line. Can you say what it does? If not, ask "Explain each line simply".
2. **Trace** it by hand with easy numbers.
3. **Test** it. Write the **expected** answer first. Use **normal** cases and **edge cases**: **0**, **empty**, **minus**.
4. **Fix** what is wrong. Then run **all** the tests again.

**Example: share bags of maize among members** (code from a chatbot):

```python
def share_harvest(bags, members):
    each = bags // members
    left = bags % members
    return each, left
```

| Test | Bags | Members | Expected | Got |
|---|---|---|---|---|
| Normal | 50 | 4 | 12 each, 2 left | `(12, 2)` ✓ |
| Empty harvest | 0 | 4 | 0 each, 0 left | `(0, 0)` ✓ |
| Minus | 50 | -4 | a warning | `(-13, -2)` ✗ |
| Zero members | 50 | 0 | a warning | `ZeroDivisionError` ✗ |

**Fix: check before you divide.**

```python
    if members <= 0:
        print("Nobody to share with. All bags stay in the store.")
        return 0, bags
```

**My test table:**

| Test | Kind (normal / zero / empty / minus) | Input | Expected | Got | ✓ / ✗ |
|---|---|---|---|---|---|
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |

> **Never run code you don't understand.** If it deletes, sends, downloads, or asks for a password, PIN or code: **stop**.

## 6. Words

| Word | Meaning |
|---|---|
| **Algorithm** | Exact steps written by people |
| **Model** | What the computer learned from examples |
| **Training** | The loop: guess, measure how wrong, turn the dials, repeat |
| **Weight** | A dial inside the model |
| **Error / loss** | How wrong the guesses are |
| **Probability** | A chance, out of 100 |
| **Generative AI** | AI that makes new text, pictures or code |
| **Edge case** | A strange input where bugs hide: 0, empty, minus |

Write the words in your language:

| English | My language |
|---|---|
| Rule | |
| Example | |
| Guess | |
| Chance | |
| Check | |
