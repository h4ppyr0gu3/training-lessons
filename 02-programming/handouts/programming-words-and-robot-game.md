# Programming Words and the Robot Game

Keep this sheet. We use these words in every lesson.

---

## 1. The big idea

**A computer is like a new herd boy.**
It is strong and fast.
It knows **nothing**.
It does **exactly** what you say.

A **program** = exact steps for a computer.

---

## 2. Programming words

| Word | Simple meaning | Picture from life |
|---|---|---|
| **Program** | Exact steps for a computer | Instructions for a new herd boy |
| **Algorithm** | Steps in the right order to finish a job | A recipe for ugali or tea |
| **Sequence** | The order of the steps | Socks first, then shoes |
| **Bug** | A mistake in a program | A hole in the fence |
| **Debug** | Find and fix the mistake | Mend the fence |
| **Loop** | Do the same steps again | Pump, pump, pump... until the bucket is full |
| **Decision (if / else)** | Choose what to do | IF it rains, don't water. ELSE water the garden |
| **Variable** | A labelled tin that holds one thing. The thing can change | A tin with "goats" on it. Inside: 12. Tomorrow: 13 |
| **Input** | What goes **into** the computer | A customer asks for 3 kg |
| **Output** | What comes **out** | The trader says the price |
| **List** | Many things in a row | A shopping list |
| **Type** | What kind of thing is in the tin | A paper slip, whole mangoes, a cut mango, a tick |
| **String** | Text, in quotes: `"goat"` | Words on a paper slip |
| **Integer** | A whole number: `12` | 12 whole mangoes |
| **Float** | A number with a dot: `2.5` | Two and a half mangoes |
| **Boolean** | Only `True` or `False` | Yes or no: is the goat sold? |
| **Error** | The computer's note: "I could not do this line" | A note left on the gate: "Gate is locked" |
| **Event** | Something that happens and starts some steps | When the cock crows, the farmer wakes up |
| **Sprite** | A character or object in Scratch | A player on the football field |
| **Random** | The computer picks, and you can't know which | Pulling one bottle top from a shaken tin |
| **Terminal** | Talking to the computer by typing commands | Dialling a code on your phone instead of tapping an app |
| **Command** | One instruction typed in the terminal | The star-number-hash code you dial |
| **Prompt** | The terminal saying "I'm ready" and where you are | The phone waiting after you dial the star |
| **Folder (directory)** | A box that holds files and other folders | A small box inside a bigger box inside your room |

Write the word in your language here:

| English | My language |
|---|---|
| Step | |
| Repeat | |
| If | |
| Else | |
| Tin / box | |
| Mistake | |
| Text | |
| Whole number | |
| Left over | |
| Folder | |
| Command | |

---

## 3. The Robot Game

The robot only knows **4 commands**:

| Card | Command | What the robot does |
|---|---|---|
| ↑ | **FORWARD** | One step forward |
| ↺ | **TURN LEFT** | Turn on the spot, to the left. No step |
| ↻ | **TURN RIGHT** | Turn on the spot, to the right. No step |
| ✋ | **PICK UP** | Pick up the thing in front |

Anything else? The robot says **"ERROR"**.

**How to play (groups of 3-4)**

1. The **programmer** lays all the cards in a line.
2. The **robot** closes their eyes.
3. The **checker** reads the cards, one by one.
4. The robot does **exactly** what each card says.
5. Wrong place? Find the bug. Fix the card. Try again.
6. Swap jobs.

**New cards (lesson 3)**

| Card | Meaning |
|---|---|
| **REPEAT 4 TIMES ... END** | Do the cards inside 4 times |
| **IF ... ELSE ... END** | Check something, then choose |

---

## 4. Practice

**A. Where does the robot end?**

The robot starts at **S**, facing **up** (↑). Follow the cards.

```
. . . .
. . . .
. . . .
S . . .
```

Cards: `FORWARD, FORWARD, TURN RIGHT, FORWARD, FORWARD, FORWARD`

Mark the end square with **X**.  (Answer: 2 rows up from S, at the right edge.)

**B. Find the bug.**
The robot must go 2 up and then 1 right to the goat **G**:

```
. G .
. . .
S . .
```

Cards: `FORWARD, FORWARD, TURN LEFT, FORWARD, PICK UP`

Which card is wrong? ______  (Answer: TURN LEFT must be TURN RIGHT.)

**C. Make it shorter with a loop.**

`FORWARD, FORWARD, FORWARD, FORWARD, FORWARD`

Shorter: ______________________  (Answer: REPEAT 5 TIMES: FORWARD. END)

**D. Write a decision for the borehole.**

IF the person has a water token,
THEN ______________________
ELSE ______________________

**E. The tins.** What is in each tin at the end?

```
goats = 10
goats = goats + 2
money = 500
money = money - 200
```

`goats` = ____ `money` = ____  (Answer: 12 and 300.)

Remember: **`=` means "put into the tin"**.

**F. Write an algorithm** (at least 8 steps) for a job you do every day.

1. ______________________
2. ______________________
3. ______________________
4. ______________________
5. ______________________
6. ______________________
7. ______________________
8. ______________________

Now ask someone to follow it **exactly**. Did you miss a step?
