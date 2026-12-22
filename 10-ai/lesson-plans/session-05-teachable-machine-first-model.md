# Session 5: Training a Computer with Teachable Machine

**Time:** 90 minutes · **Group size:** 3–4 per laptop · **Computer:** Yes (browser + webcam) · **Outcomes:** AI4 (uses AI3)

## Objectives

By the end, learners can:

1. Open Google Teachable Machine and start an **Image Project**.
2. Make 2 classes, give them names, and add examples with the webcam or by uploading photos.
3. Press **Train Model** and test the model with new objects in **Preview**.
4. Read the confidence bars and explain that "high confidence" does not mean "always right".

## Materials

- Laptops with Chrome, Edge or Firefox and a webcam, 1 per group
- Teachable Machine already open on every laptop: **teachablemachine.withgoogle.com** → **Get Started** → **Image Project** → **Standard image model**. Do this **before class** while the internet works.
- Real objects per group: e.g. 5–6 **ripe tomatoes** and 5–6 **green tomatoes**; or **maize cobs** and **bean pods**; or **eggs** and **stones**. Two kinds of thing that look clearly different.
- Plain background: a sheet of white paper or a cloth
- Handout: `ai-basics-and-teachable-machine-guide.md`
- Role cards: **Mouse**, **Camera**, **Checker**, **Speaker**

## Timed plan

| Time | Activity |
|---|---|
| 0–10 min | Recap sessions 2, 3 and 4; homework stories |
| 10–20 min | Trainer demo on one laptop (whole class watches) |
| 20–55 min | **Hands-on:** groups train "Ripe vs Not ripe" |
| 55–70 min | Testing game: try to trick your model |
| 70–80 min | Groups share results |
| 80–90 min | Check for understanding; homework |

## Trainer script

**Recap (say):**
> "In session 2 we sorted leaves into two bowls. In sessions 3 and 4 we saw how a computer learns: guess, see how wrong, turn the dials a little, again and again. Last time the examples were rows of numbers in a table. Today the examples are photos. Today we teach the **computer** to sort, and it will do that loop for us when we press **Train Model**. We will show it examples, like showing a young herder many cows: 'This one is healthy, this one is sick.' Then we test: can it guess a cow it has never seen?"

**Introduce Teachable Machine (say):**
> "This is a free website from Google. It is called Teachable Machine. Teachable means 'can be taught'. There is no coding. The photos stay on this laptop unless we choose to save them online."

Point to the three parts of the screen and name them with a farm picture:

| Part of the screen | Farm picture | What it does |
|---|---|---|
| **Class 1, Class 2** boxes (left) | Two baskets | Where we put examples |
| **Training** box (middle), button **Train Model** | The teacher | The computer studies the examples |
| **Preview** box (right) | The exam | We show something new and it guesses. It stays empty until the model is trained |

## Trainer demo (10 min)

1. Click on the words **Class 1** (the pencil icon) and type **Ripe**. Click **Class 2** and type **Not ripe**.
2. Under **Ripe**, click **Webcam**. Allow the camera if the browser asks.
3. Hold a ripe tomato in front of the camera on the white paper. **Hold down** the **Hold to Record** button and slowly turn the tomato. Let go after about 3 seconds. Say: "Look, about 30 photos already!"
4. Do the same for **Not ripe** with a green tomato.
5. Click **Train Model**. Say: "Do not change tabs or close the window while it trains." While it works, say: "Inside, it is playing our string game from session 3: guess, measure how wrong, turn many dials a little, and again, many times. We cannot see the dials, but they are there."
6. When training ends, **Preview** (right) switches on by itself: **Input** is **ON** and the drop-down says **Webcam**. Hold up a new tomato. Show the bars, for example "Ripe 97%". Say: "It is very sure. Now let us see if it is right."

## Hands-on activity: Ripe vs Not ripe (35 min)

Give roles. Swap roles every 10 minutes so everybody uses the mouse.

- **Mouse**: clicks the buttons
- **Camera**: holds the objects in front of the webcam
- **Checker**: counts photos and writes results on paper
- **Speaker**: reports to the class at the end

Steps (also on the handout):

1. Rename **Class 1** to **Ripe** and **Class 2** to **Not ripe**.
2. **Ripe:** click **Webcam**, hold the button, turn the fruit slowly. Use **3 different ripe tomatoes**. Aim for about **50–100 photos**.
3. **Not ripe:** the same, with **3 different green tomatoes**. Try to get about the same number of photos as Ripe.
4. Checker writes: "Ripe: ___ photos, Not ripe: ___ photos."
5. Click **Train Model**. Wait. Do not close the tab.
6. Test with the **tomatoes you did not use** for training (keep 1 ripe and 1 green aside from the start). Checker writes each guess and whether it was right.

| Test object | Model guess | Confidence % | Right? ✓ / ✗ |
|---|---|---|---|
| Ripe tomato (new) | | | |
| Green tomato (new) | | | |
| Half-ripe tomato | | | |
| Nothing (empty paper) | | | |

## Testing game: Try to trick your model (15 min)

Each group tries to make its model wrong. Ideas:

- Show **nothing**: an empty background. What does it say? (It **must** choose one of the two classes, because it only knows two baskets.)
- Show a **red cloth** or a red cup. Does it say "Ripe"? (It may have learned "red = ripe", not "tomato".)
- Show a **half-ripe** tomato. Do the bars go to about 50/50?
- Cover the camera with a hand or switch off the light.

Say:
> "The model is not wrong because it is stupid. It is wrong because it only learned from what we showed it. It thinks 'red thing = ripe'. If you only ever saw red ripe tomatoes, you might think the same."

**Fix it:** add a third class called **Nothing** with photos of the empty background, then train again. Does the empty paper now say "Nothing"?

## Sharing (10 min)

Each Speaker answers:
1. How many photos did you use for each class?
2. How many test objects did it get right?
3. How did you trick it?

## Saving the work (optional)

- Menu (☰ top left) → **Download project as file** saves a `.tm` file to the laptop. Next time: ☰ → **Open project from file**. No account needed.
- ☰ → **Save project to Drive** needs a Google account and internet.
- If neither is possible, that is fine: retraining takes only a few minutes.

## Unplugged fallback

**"The Trainee" game** (no computer):

1. One learner is "the computer". They sit with their eyes closed.
2. The group shows them 6 real objects one at a time, saying "Ripe" or "Not ripe" for each. ("Training".)
3. Then they show 4 new objects and the learner must guess. The Checker scores right and wrong on paper.
4. Trick them: show a red stone. Did they say "Ripe"? Ask: "Why?" Answer: they learned "red = ripe".
5. Draw the Teachable Machine screen on the flip chart (two baskets, a teacher, an exam paper) so learners know what they will see later.

## Check for understanding (with answers)

| Question | Answer |
|---|---|
| What is a "class" in Teachable Machine? | A group or basket of examples, e.g. "Ripe" |
| What do we press to teach the computer? | **Train Model** |
| What is the computer doing while it trains? | The training loop from session 3: guess, measure how wrong, turn the dials (weights) a little, repeat, many times |
| Why do we keep some tomatoes aside and not use them for training? | To test the model on things it has never seen. Like an exam with new questions |
| The model says "Ripe 99%" for a red cup. Is the model right? | No. It is very sure but wrong. Confidence is not the same as correct |
| When we showed empty paper, why did it still say Ripe or Not ripe? | It only knows the classes we gave it. It must choose one. We can add a "Nothing" class |
| Why use 3 different tomatoes, not 1? | So it learns "tomato that is ripe", not "this one tomato" |

## Practice / homework

- Take **20 photos** on your phone of the leaves you collected: **10 healthy, 10 sick**. Rules:
  - One leaf per photo, filling most of the picture.
  - Different leaves, not the same leaf 10 times.
  - Some in sunshine, some in shade (we will see why in session 7).
- Put healthy and sick photos in two different albums or folders if you can.
- Wash your hands after handling sick leaves.

## Trainer tips

- **Internet:** open Teachable Machine on every laptop **before** learners arrive. Once the page has loaded, training works on the laptop. If a page is closed by mistake, it may need internet again to reopen.
- If laptops are old and slow, use fewer photos (about 30 per class) and the training will be faster.
- If there is no webcam, use the **Upload** button with photos copied from phones by USB cable.
- If the browser asks "Allow camera?" click **Allow**. If it was blocked, click the camera icon in the address bar to allow it. If the camera still does not work, Teachable Machine shows "There was an error opening your webcam": use **Upload** instead.
- **Advanced** (under Train Model) shows **Epochs** and **Learning Rate**. Leave them alone. If a fast group asks: Epochs = how many rounds of the training loop; Learning Rate = how big each turn of the dial is (Session 3: too big and it jumps past). If someone changed them, click **Reset Defaults**.
- Fast groups, after training: **Advanced** → **Under the hood** shows a "Loss per epoch" graph. Loss means "how wrong". It goes down round after round, just like the total gap in the string game. Teachable Machine also keeps about 15 out of every 100 photos aside to test itself (it calls them "test samples"). We still test with our **own** new objects.
- Teachable Machine crops every photo to a square from the centre. Keep the fruit or leaf in the **middle** of the picture.
- The small gear next to **Hold to Record** has camera settings. Leave them as they are; if someone switched "Hold to record" off, the button says **Record 6 Seconds** instead. Switch it back on, or just click and wait.
- Watch for one learner doing everything. Call "**Swap!**" every 10 minutes.
- Praise groups who find a mistake. Finding mistakes is the real skill.
