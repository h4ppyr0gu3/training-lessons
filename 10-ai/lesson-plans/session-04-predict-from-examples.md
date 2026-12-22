# Session 4: Predict from Examples: w, x, y → z

**Time:** 90 minutes · **Group size:** 3–4 · **Computer:** Yes for parts (1 laptop per group with LibreOffice Calc; Thonny on one laptop or a projector). Paper fallback for everything · **Outcomes:** AI10 (uses AI3; first look at AI5 and AI9)

## Objectives

By the end, learners can:

1. Read a table of past examples: the **inputs** (also called **features**) *w, x, y*, and the **answer** (the **target**) *z*.
2. Explain **prediction from examples** (**supervised learning**): the model learns the pattern from rows where the answer is known. Then, given a new *w, x, y*, it **predicts** *z*.
3. Keep some rows back as **testing rows**, so the model is never marked on its own homework.
4. Make a prediction in LibreOffice Calc with `=TREND()`, and read the dials with `=LINEST()`.
5. Watch the training loop from session 3 learn **four dials** at once in Python.
6. Explain how **Facebook and other free apps make money** with the same kind of table: they predict who will click an advert, and the advertiser pays. Give one benefit and one cost.

## Materials

- The **past seasons table** below, printed once per group, or copied onto the flip chart. Put rows 9 and 10 in an **envelope** marked "TEST ROWS: do not open".
- The **who clicks the advert?** table (Part 5), printed or on the flip chart.
- 1 laptop per group with **LibreOffice Calc** (formula syntax already set to **Excel A1**, as in Spreadsheets).
- 1 laptop with **Thonny** and `predict_harvest.py` (code below) on a USB stick. A projector helps.
- Phone calculators, pencils, paper.
- The **loop circle** from session 3, still on the wall.
- Handout: `how-ai-works-fundamentals.md` (sections 3 and 3b).

### The past seasons table

> **All numbers are invented for practice.** They are not real farm data and not farming advice.

One farmer's maize field, one row per season:

| Season | Rain days (w) | Fertiliser bags (x) | Seed kg (y) | Harvest kg (z) |
|---|---|---|---|---|
| 1 | 22 | 1 | 10 | 1100 |
| 2 | 35 | 3 | 15 | 2400 |
| 3 | 28 | 2 | 12 | 1700 |
| 4 | 40 | 4 | 20 | 3400 |
| 5 | 25 | 0 | 14 | 1250 |
| 6 | 33 | 5 | 18 | 3050 |
| 7 | 30 | 2 | 16 | 2050 |
| 8 | 38 | 3 | 11 | 2300 |
| *9 (test, in the envelope)* | 27 | 4 | 19 | 2700 |
| *10 (test, in the envelope)* | 36 | 1 | 13 | 1900 |
| **11 (new season)** | 32 | 3 | 15 | **?** |

## Timed plan

| Time | Activity |
|---|---|
| 0–10 min | Recap the dial game; "what if the price depended on three things?" |
| 10–30 min | **Hands-on 1 (paper):** guess the harvest; explain how you guessed; open the test envelope |
| 30–40 min | The words: input, answer, training rows, testing rows, prediction |
| 40–60 min | **Hands-on 2 (Calc):** `TREND` predicts; `LINEST` shows the dials |
| 60–68 min | Python demo: the loop from session 3 with four dials |
| 68–83 min | How Facebook and other free apps make money; more w, x, y → z examples |
| 83–90 min | Check for understanding; homework |

## Trainer script

**Recap (say, pointing to the loop circle):**
> "Last time the bean seller found **one** dial: the price per kg. Guess, measure how wrong, turn the dial a little, repeat.
> But a harvest does not depend on one thing. It depends on rain, on fertiliser, on seed, and more. Today the computer learns from a table with **many** things in each row. This is the most common kind of AI in the world. Banks use it. Weather forecasts use it. Facebook uses it to make money. By the end of today you will know how."

## Hands-on 1: guess the harvest (20 min, paper)

1. Give each group the past seasons table with rows 1 to 8 showing. Rows 9 and 10 stay in the envelope.
2. Read the table aloud together. "Season 1 had 22 rain days, 1 bag of fertiliser, 10 kg of seed. The harvest was 1100 kg."
3. Say: "**Season 9** had 27 rain days, 4 bags, 19 kg of seed. Do not open the envelope. Guess the harvest. Write your guess."
4. Then: "**Explain how you guessed.**" Write the reasons on the flip chart. Expect:
   - "More rain days, bigger harvest."
   - "More fertiliser, bigger harvest."
   - "Season 9 looks a bit like season 6, so I guessed near 3000."
   - "I took the middle of seasons 3 and 6."
5. Say: "**That reasoning is your model.** You did not have a rule. You learned it from the rows. The computer does the same, but with numbers: how much does each rain day add? Each bag? Each kg of seed?"
6. Now **open the envelope**. Read the real harvest for season 9 (2700) and season 10 (1900). Each group scores itself: how far off was the guess?
7. Ask: "Why did we hide rows 9 and 10?" (So we test on rows the model never saw. If you mark your own homework with the answers in front of you, you always pass. That tells you nothing.)
8. Finally, each group guesses **season 11**, the new season: 32 rain days, 3 bags, 15 kg. Keep the guesses for later.

## The words (10 min)

Write on the flip chart, with the table next to it, and point to the columns:

> **w, x, y → z**
> **Inputs (features)** → **answer (target)**

| Word | Meaning | In our table |
|---|---|---|
| **Input** or **feature** (w, x, y) | Something we know **before** | Rain days, fertiliser bags, seed kg |
| **Answer** or **target** (z) | What we want to know | Harvest kg |
| **Training rows** | Rows the model learns from. The answer is known | Seasons 1 to 8 |
| **Testing rows** | Rows kept back to check the model. It never learns from them | Seasons 9 and 10 (the envelope) |
| **Prediction** | The model's guess of z for a new row | Season 11 |
| **Supervised learning** | Learning from examples that **come with the answer** | Every training row has its harvest |

**Say:**
> "Supervised means 'with a teacher'. Every example comes with the right answer, like the buyers' book in session 3 had the price paid. The computer learns from the answers, then predicts for a row with no answer."

## Hands-on 2: predict in LibreOffice Calc (20 min)

1. Open **LibreOffice Calc**. Type the table: headings in row 1 (`Season`, `Rain days`, `Fertiliser bags`, `Seed kg`, `Harvest kg`), seasons 1 to 10 in rows 2 to 11, and season 11 in row 12 with **no** harvest. Typing it takes about 10 minutes; fast typists help slow ones. (Or open the trainer's `seasons.ods` from the USB stick.)

   | | A | B | C | D | E | F |
   |---|---|---|---|---|---|---|
   | 1 | Season | Rain days | Fertiliser bags | Seed kg | Harvest kg | Predicted |
   | 2–9 | 1 … 8 | | | | | |
   | 10 | 9 | 27 | 4 | 19 | 2700 | |
   | 11 | 10 | 36 | 1 | 13 | 1900 | |
   | 12 | 11 | 32 | 3 | 15 | | |

2. In **F10** type:
   ```
   =ROUND(TREND($E$2:$E$9,$B$2:$D$9,B10:D10),0)
   ```
   Read it aloud: "TREND: learn from the **answers** in E2 to E9 and the **inputs** in B2 to D9. Then predict for the inputs in B10 to D10. ROUND to whole kg." The `$` signs keep the training rows fixed when we copy (Spreadsheets: absolute references).
3. Drag the fill handle from F10 down to **F12**. You get:

   | Season | Real harvest | Predicted |
   |---|---|---|
   | 9 (test) | 2700 | **2649** |
   | 10 (test) | 1900 | **1909** |
   | 11 (new) | ? | **2337** |

4. **Test it:** the model never saw seasons 9 and 10. Season 9: 51 kg too low. Season 10: 9 kg too high. Close, not perfect. Now we can trust season 11 a little: **about 2337 kg**. Compare with the paper guesses from Hands-on 1.
5. **See the dials** with `LINEST`. Select the four cells **H2:K2**. Type:
   ```
   =ROUND(LINEST(E2:E9,B2:D9),1)
   ```
   and press **Ctrl + Shift + Enter** (not just Enter), because the answer fills four cells. You get:

   | H2 | I2 | J2 | K2 |
   |---|---|---|---|
   | 77.9 | 226.9 | 45.4 | -963.4 |

6. **Read the dials.** Careful: `LINEST` gives them **backwards**, last input first:
   - **77.9**: each extra kg of **seed** adds about 78 kg of harvest (dial c)
   - **226.9**: each extra bag of **fertiliser** adds about 227 kg (dial b)
   - **45.4**: each extra **rain day** adds about 45 kg (dial a)
   - **-963.4**: the starting number (dial d)

   So: **harvest ≈ 45.4 × rain days + 226.9 × bags + 77.9 × seed kg − 963.4**. Check season 11 by hand on a phone calculator: 45.4 × 32 + 226.9 × 3 + 77.9 × 15 − 963.4 = 2338.6. Nearly the same as `TREND` (2337). The small difference is because we rounded the dials to one decimal place.
7. Say: "`TREND` and `LINEST` found the four dials for us in one step. Inside, the idea is the same as the bean game: make the total miss as small as possible."

**Warning (say):** "The minus 963 does not mean a field with no rain gives minus 963 kg. A model only works for rows **like its examples**: 22 to 40 rain days, 0 to 5 bags. Ask it about 0 rain days or 50 bags and it will give nonsense, in a confident voice."

## Python demo: the loop with four dials (8 min, one laptop)

Open `predict_harvest.py` in Thonny. It is the bean game from session 3 with **four** dials instead of one. Read the comments aloud.

```python
# Invented numbers for practice, not real farm data.
# Training rows: seasons 1 to 8
rain = [22, 35, 28, 40, 25, 33, 30, 38]               # w: rainy days
fert = [1, 3, 2, 4, 0, 5, 2, 3]                       # x: fertiliser bags
seed = [10, 15, 12, 20, 14, 18, 16, 11]               # y: seed kg
harvest = [1100, 2400, 1700, 3400, 1250, 3050, 2050, 2300]   # z: harvest kg

# The four dials: harvest is about a*rain + b*fert + c*seed + d
a = 0
b = 0
c = 0
d = 0
step = 0.0015     # how far we turn the dials each round

for round_number in range(1, 400001):
    # 1. Guess every row, and 2. measure how wrong we are
    push_a = 0
    push_b = 0
    push_c = 0
    push_d = 0
    total_size = 0
    for i in range(len(harvest)):
        guess = a * rain[i] + b * fert[i] + c * seed[i] + d
        miss = guess - harvest[i]          # minus = too low, plus = too high
        push_a = push_a + miss * rain[i]   # a big input gets more of the blame
        push_b = push_b + miss * fert[i]
        push_c = push_c + miss * seed[i]
        push_d = push_d + miss
        total_size = total_size + abs(miss)
    if round_number in [1, 10, 100, 1000, 10000, 100000, 400000]:
        print("Round", round_number, "average miss:", round(total_size / len(harvest)), "kg")
    # 3. Turn every dial a little, the opposite way to its push
    a = a - step * push_a / len(harvest)
    b = b - step * push_b / len(harvest)
    c = c - step * push_c / len(harvest)
    d = d - step * push_d / len(harvest)

print("Learned dials: a =", round(a, 1), " b =", round(b, 1), " c =", round(c, 1), " d =", round(d, 1))

# Test rows: seasons 9 and 10 were held back. The model never saw them.
print("Season 9 predicted:", round(a * 27 + b * 4 + c * 19 + d), "kg  (really 2700)")
print("Season 10 predicted:", round(a * 36 + b * 1 + c * 13 + d), "kg  (really 1900)")

# A new season: 32 rainy days, 3 bags of fertiliser, 15 kg of seed
print("New season predicted:", round(a * 32 + b * 3 + c * 15 + d), "kg")
```

Output (Python 3.12; it takes a few seconds, longer on old laptops):
```
Round 1 average miss: 2156 kg
Round 10 average miss: 634 kg
Round 100 average miss: 276 kg
Round 1000 average miss: 105 kg
Round 10000 average miss: 82 kg
Round 100000 average miss: 38 kg
Round 400000 average miss: 38 kg
Learned dials: a = 45.4  b = 226.9  c = 77.9  d = -963.4
Season 9 predicted: 2649 kg  (really 2700)
Season 10 predicted: 1909 kg  (really 1900)
New season predicted: 2337 kg
```

Point out:
- All four dials start at **0**. Nobody typed 45.4 or 226.9. The program **found** them.
- The average miss falls: 2156, 634, 276, ... 38 kg. Then it stops falling. The data is a bit messy, so 38 kg is the best it can do.
- The dials are **the same** as `LINEST` in Calc, and the predictions are the same as `TREND`: 2649, 1909, 2337. Two tools, one idea.
- 400,000 rounds sounds like a lot. A computer does them in seconds. Real models do millions.
- **For later, not needed now:** programmers often use a free Python library called scikit-learn that does this loop for them in a few lines. The idea inside is the same.

## How Facebook and other free apps make money (15 min)

**Ask first:** "Facebook, WhatsApp, TikTok, YouTube and Google search cost you nothing. The companies are very big. Who pays them?" (Let them guess.)

**Say:**
> "**Advertisers** pay them. A seed seller, a phone shop, a bank, a big drinks company. They pay the app to show their advert, and often they pay **each time someone clicks** it, or for every so many people who see it.
> So the app wants to show each advert to the people **most likely to click**. How does it know? With the same kind of table we used today."

Show the table (invented):

| Person | Age (w) | Farming pages liked (x) | Minutes online per day (y) | Past clicks on farm adverts | Clicked the seed advert? (z) |
|---|---|---|---|---|---|
| A | 34 | 12 | 90 | 5 | Yes |
| B | 52 | 0 | 20 | 0 | No |
| C | 27 | 8 | 150 | 3 | Yes |
| D | 45 | 2 | 40 | 0 | No |
| E | 38 | 15 | 60 | 4 | Yes |
| F | 23 | 1 | 200 | 1 | No |
| G | 41 | 10 | 30 | 2 | Yes |
| H | 60 | 3 | 10 | 0 | No |
| **I (new)** | 30 | 9 | 120 | 2 | **?** |

1. Groups guess: will person I click? (Most say **yes**: many farming pages liked, clicked farm adverts before.)
2. "How did you guess?" (People who like farming pages and clicked before usually click.) "That is the app's model. It learned it from millions of rows, not 8."
3. The app shows the seed advert to people like I, not to people like B and H. The seed seller pays when I clicks.

**Write it big and say it twice:**
> **If the app is free, your attention is what is being sold.**

**Be fair. Both sides are true:**

| Good for us | The cost to us |
|---|---|
| The app is free to use | We pay with our **time and attention** |
| A small seller can reach buyers cheaply, only the people who might buy, not a whole country | The app collects **data** about us: what we like, click, watch, share, and where we are |
| We often see adverts for things we really need | Adverts are designed to make us want things; the app wants us to stay online longer |

**Link to bias (AI5):**
> "What if the training rows had only young town people? Then the model may decide older village farmers never click. A good loan or seed offer would never be shown to them. One-sided examples, one-sided model. You will see this again in session 7."

**Link to privacy (AI9):**
> "Every like, every click, every video you watch to the end becomes a new **training row** about you. So think before you click. Look at the app's privacy settings and advert settings. You can see why you were shown an advert in many apps: look for a menu (⋮ or …) next to the advert. We say more in sessions 10 and 12."

Do **not** give money figures for any company. If learners ask how much Facebook earns: "Big companies publish their results every year. Look at the company's latest reports. The numbers change."

**More w, x, y → z all around us (5 min).** Groups name the inputs and the answer:

| Where | Inputs (w, x, y...) | Answer (z) | Watch out |
|---|---|---|---|
| **Mobile money loan apps** | How often you top up, how much money moves through your account, past loans repaid on time | "Will this person repay?" → loan or no loan, and how much | If it says no, ask why. One-sided examples can be unfair |
| **Weather forecasts** | Air pressure, wind, wetness of the air, temperature, yesterday's rain | Rain tomorrow, and how much | A guess with a chance, e.g. "70% chance of rain" |
| **Market price prediction** | Last weeks' prices, the season, the rain, how much was planted | Price next month | Often wrong. Nobody knows the future |

## Unplugged fallback

The paper parts (Hands-on 1, the words, the advert table, the "more examples" table) need no computer. Instead of Calc and Python:

1. **Be the model by hand.** Give the dials from `LINEST` on a card: 45.4 per rain day, 226.9 per bag, 77.9 per kg of seed, minus 963.4. Groups predict seasons 9, 10 and 11 with a phone calculator: about 2650, 1911 and 2339 kg (Calc gave 2649, 1909 and 2337; the small difference comes from rounding the dials). Then open the envelope and score seasons 9 and 10.
2. **Turn one dial by hand.** Fix three dials at the card values and give the fertiliser dial a wrong start: 100. Groups work out season 6 (33 rain days, 5 bags, 18 kg). With 100 the guess is 45.4 × 33 + 100 × 5 + 77.9 × 18 − 963.4 = 2437.0, and the real harvest is 3050: too low, so turn the fertiliser dial up. Try 200 (2937.0), then 226.9 (3071.5). Close. That is one dial of the training loop, done by hand.
3. No electricity at all: read the advert table aloud and let learners stand on a YES or NO side of the room for person I.

## Check for understanding (with answers)

| Question | Answer |
|---|---|
| In "rain days, fertiliser bags, seed kg → harvest", which are the inputs and which is the answer? | Inputs (features): rain days, fertiliser bags, seed kg. Answer (target): harvest |
| What does "supervised learning" mean? | Learning from examples that come with the right answer, then predicting the answer for a new row |
| Why did we keep seasons 9 and 10 in an envelope? | They are testing rows. The model must be checked on rows it never learned from, or it marks its own homework |
| `TREND` predicted 2649 kg for season 9. The real harvest was 2700. Is the model useless? | No. It is 51 kg off: close, not perfect. Real examples are messy |
| `LINEST` gave 77.9, 226.9, 45.4, -963.4. Which number is for rain days? | 45.4. `LINEST` lists the dials backwards: seed, fertiliser, rain, then the starting number |
| Can we ask the model about a season with 0 rain days? | No. It only learned from 22 to 40 rain days. Far outside its examples it gives nonsense |
| How does a free app like Facebook make money? | Advertisers pay to show adverts, often per click or per view. The app predicts who is likely to click from age, likes, time online and past clicks, and shows the advert to them |
| "If the app is free, ..." finish the sentence. | "...your attention is what is being sold" |
| Name one good thing and one cost of free apps with adverts. | Good: free to use; small sellers can reach buyers cheaply. Cost: your time, attention and data; adverts push you to buy and to stay online |
| Name one other w, x, y → z prediction in daily life. | Any one: a mobile money loan app deciding if you will repay; a weather forecast; a market price prediction |

## Practice / homework

- Make your own small table at home (on paper): 5 rows of something you know. For example: hours of sun, cups of water → how fast a seedling grows; or price, day of the week → eggs sold. Mark which columns are the inputs and which is the answer. Bring it.
- Open Facebook, WhatsApp, TikTok or YouTube if you use them. Find one advert. Ask: "Why was this shown to **me**? What do they know about me?" If the app has a "Why am I seeing this ad?" option in the advert menu, read it.
- **Collect 10 leaves** from one crop (from session 3's homework) if you have not yet: 5 healthy, 5 sick. Bring them to session 5. Wash your hands after touching sick plants.

## Trainer tips

- Say often: "**These numbers are invented.**" Learners may take the dials as farming advice ("each bag adds 227 kg!"). It is a practice table. Real fields differ, and an extension officer gives fertiliser advice.
- `TREND` and `LINEST` give exactly the numbers above in LibreOffice Calc 24.2 (and in Excel and Google Sheets). Without `ROUND`, Calc shows more decimals, e.g. 2648.61883752158. If the column is narrow, Calc shows fewer digits or `###`; widen the column.
- If `LINEST` shows only one number, the learner pressed Enter instead of **Ctrl + Shift + Enter**. Select the four cells again and redo it. (Or use one cell per dial: `=ROUND(INDEX(LINEST($E$2:$E$9,$B$2:$D$9),1,3),1)` gives 45.4, the rain dial; change the 3 to 1, 2 or 4 for the others.)
- If your Calc uses `;` between function parts instead of `,`, type `;`. Tools → Options → LibreOffice Calc → Formula sets this.
- Run `predict_harvest.py` on the class laptop before the session. On an old laptop 400,000 rounds may take half a minute. To make it faster, change `400001` to `100001` and `400000]` to `100000]`. Then the last lines are: `Learned dials: a = 43.4  b = 233.7  c = 76.2  d = -894.5`, `Season 9 predicted: 2661 kg`, `Season 10 predicted: 1894 kg`, `New season predicted: 2340 kg`. Not quite finished learning, but close.
- Fast groups, turning too far (session 3 again): change `step = 0.0015` to `step = 0.002`. The miss grows instead of shrinking (`Round 10 average miss: 76342 kg`), the numbers explode, and Python stops with `ValueError: cannot convert float NaN to integer`. Small turns matter.
- Keep the Facebook part fair and calm. Many learners use these apps for family, church, business and news. The message is "know how it works", not "delete it". Do not shame anyone.
- Do not name real people in the advert table, and do not use learners' real profiles as examples.
- Keep the advert table and the past seasons table on the wall. Session 7 (bias) and session 10 (privacy) come back to them.
