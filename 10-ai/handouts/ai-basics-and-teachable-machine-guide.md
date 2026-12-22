# AI Basics & Teachable Machine Guide

Keep this sheet. Use it in Sessions 2 and 5–7 and at home.

## 1. What is AI?

> **AI learns from many examples, then it guesses about something new.**

The old farmer watched many seasons. Now she can guess when rain is coming. She is often right, but not always. AI is the same.

| Many examples | → | Find the pattern | → | Guess something new |
|---|---|---|---|---|
| 100 photos of healthy leaves + 100 of sick leaves | | Spots, colour, holes | | "This new leaf is sick" |

**Normal program vs AI**

| Normal program (Scratch, Python) | AI |
|---|---|
| **You** write the rules: `if spots then "sick"` | The computer finds the rules from examples |
| Always does the same thing | Makes a guess. **Can be wrong** |

> **If you know the rule, write the rule.** More on algorithms, training and chatbots: see the sheet **How AI Works: The Fundamentals**.

## 2. AI words

| Word | Meaning | Farm picture |
|---|---|---|
| **Data** | Examples | Many seasons of weather |
| **Class** | A group, a basket | "Ripe" basket, "Not ripe" basket |
| **Train** | Teach with examples | Showing a young herder many sick cows |
| **Model** | What the computer learned | The farmer's experience |
| **Weight** | A dial the computer turns a little while it trains | The volume knob on a radio |
| **Predict** | Guess about something new | "Rain tomorrow" |
| **Confidence** | How sure the guess is | "Very sure" or "maybe" |
| **Bias** | A one-sided lesson from one-sided examples | Only seeing cows in the dry season |

> **Sure is not the same as right.** A model can say 99% and still be wrong.

## 3. Teachable Machine: step by step

Website: **teachablemachine.withgoogle.com** (free, no coding, no account needed to train)

| Step | Do this |
|---|---|
| 1 | Click **Get Started** → **Image Project** → **Standard image model** |
| 2 | Click the pencil next to **Class 1**. Type a name, e.g. **Healthy**. Do the same for **Class 2**, e.g. **Sick** |
| 3 | Add examples. **Webcam:** hold the leaf in front of the camera and **hold down** "Hold to Record". **Upload:** click "Choose images from your files" and pick photos from a folder (Ctrl + A selects all). Photos are cut to a square from the middle, so keep the leaf in the centre |
| 4 | Add about the **same number** of photos to each class |
| 5 | Click **Train Model**. Wait. **Do not close the tab**. (Inside, it guesses, measures how wrong, and turns its dials, many times) |
| 6 | **Preview** (right side) starts after training. **Input** must be **ON**. Show a **new** leaf (one you did not use) to the webcam, or change **Webcam** to **File** and drag in a test photo |
| 7 | Read the bars. Write the guess and whether it was right |
| 8 | Save: ☰ menu → **Download project as file**. Next time: ☰ → **Open project from file** |

Leave the **Advanced** settings alone. (If someone changed them, click **Reset Defaults**.)

Add a third class called **Nothing** (empty background) if the model guesses even when nothing is there.

## 4. Test score sheet

| Test leaf / fruit | Really is | Model says | % sure | Right? ✓ / ✗ |
|---|---|---|---|---|
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |
| 6 | | | | |
| **Score** | | | | ___ right out of ___ |

## 5. Good examples (good data)

> **Rubbish in, rubbish out.** Bad examples give bad guesses.

| Good data is... | Do this |
|---|---|
| **Many** | 20+ photos per class. More is better |
| **Different** | Sun **and** shade, morning **and** evening, young **and** old leaves, different backgrounds, many plants |
| **Correct** | Check each basket. No sick leaf in the Healthy basket |
| **Fair** | Same number in each class. Include all kinds of farms and people |
| **Kept apart for testing** | Keep some photos in a `test` folder. **Never** train with them |

**Why did my model get it wrong?** Check this list:

- ☐ Photo too dark or too bright
- ☐ Background different from training photos
- ☐ Too few photos
- ☐ All photos of the same leaf
- ☐ One class has many more photos than the other
- ☐ A different plant or variety
- ☐ A photo in the wrong class

## 6. Remember

- AI **guesses**. **You** check.
- A model only knows what you showed it.
- Our leaf model says **healthy or sick**. It does **not** say which medicine. Ask an **extension officer** or **agro-dealer**, and follow the label.
- No people's faces in project photos.
- Wash your hands after touching sick plants.
