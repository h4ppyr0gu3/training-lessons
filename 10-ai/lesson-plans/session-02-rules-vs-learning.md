# Session 2: Rules vs Learning: What is AI?

**Time:** 90 minutes · **Group size:** 3–4 · **Computer:** Not needed · **Outcomes:** AI2 (and the start of AI4)

## Objectives

By the end, learners can:

1. Say in their own words: "AI learns from many examples, then it guesses about something new."
2. Explain the difference between a **hand-written algorithm** (a person writes the rules) and a **learned model** (the computer finds its own rules from examples).
3. Sort ten everyday tasks into **"write the rule"** and **"learn from examples"**, and explain two. Remember: **if you already know the rule, just write the rule.**
4. Sort real objects or cards into groups (classes) and explain the rule they used.
5. Explain why more and better examples give better guesses.
6. Name 2 places they already meet AI (phone keyboard, translation, photo search).

## Materials

- 1 basket per group with **mixed real things**: e.g. good and bad maize cobs or beans, green and ripe tomatoes, healthy and spotted leaves, small and big seeds. Free from the farm or market.
- If no real objects: **sorting cards** (draw or print 20 cards per group: 10 healthy leaves, 10 sick leaves with spots/yellow edges/holes; or ripe vs unripe fruit). Make 4 "tricky" cards: a leaf half in shadow, a leaf with dirt not disease, a yellow old leaf, a leaf of a different plant.
- 2 baskets, bowls or circles of string per group (the "classes")
- Flip chart and markers
- **"Rule or learn?" task cards:** 10 cards per group (list below), plus 2 bonus cards. Draw a small picture on each for non-readers.
- Two big labels on the floor or table: **WRITE THE RULE** (a pencil) and **LEARN FROM EXAMPLES** (a pile of photos).
- Handouts: `ai-basics-and-teachable-machine-guide.md` (front page only today) and `how-ai-works-fundamentals.md` (section 2)

## Timed plan

| Time | Activity |
|---|---|
| 0–10 min | Story: two farmers, one with a written rule and one who reads the sky |
| 10–30 min | **Hands-on:** Sorting game, round 1 and round 2 |
| 30–40 min | Talk: "You just did what AI does" |
| 40–55 min | Game: "Human AI" (guess from examples) |
| 55–75 min | **Hands-on:** "Rule or learn?" card sort (assessment task 1) |
| 75–82 min | AI already in your pocket (phone demo) |
| 82–90 min | Check for understanding; homework |

## Trainer script

**Opening story (10 min). Say:**
> "Last session you wrote algorithms: exact steps, written by a person. Today, meet two farmers.
> The first farmer has a **written rule** from the extension officer: 'Plant when there have been 3 days of good rain.' Anybody can follow it. It is exact. It is an **algorithm**.
> The second farmer is the oldest farmer in your village. Before the rain comes, she looks at the sky, feels the wind, watches the ants and the birds. She says: 'Rain tomorrow.' And often she is right.
> How did she learn this? Did someone give her a book of rules? (Let them answer.) No. She watched **many, many seasons**. Every time she saw dark clouds from the east and the ants moving, it rained. After many seasons, her head made a rule by itself.
> Is she always right? (No.) When is she wrong? (Let them answer: strange years, new weather, a place she does not know.)
> **AI is the same.** We give a computer many, many examples. It finds the pattern by itself. Then it makes a guess about something new. And sometimes the guess is wrong."

Write on the flip chart, with a drawing of a cloud and a computer:

> **Many examples → find the pattern → guess about something new**

**Link to programming (they know this). Say:**
> "In Scratch and Python **you** wrote the rules: `if` the number is bigger than 10, `then` say 'big'. That is a **hand-written algorithm**. With AI we do not write the rule. We give examples, and the computer makes its own rule. What it learned is called a **model**. That is the big difference.
> The first farmer has an algorithm. The second farmer has a model in her head."

| Hand-written algorithm (normal program) | Learned model (AI) |
|---|---|
| Person writes the rules | Computer finds the rules from examples |
| `if spots then sick` | 100 photos of sick leaves + 100 photos of healthy leaves |
| Does exactly what you wrote, every time | Makes a guess, can be wrong |
| Needs no examples, only a person who knows the rule | Needs many good examples |
| You can read it and check it | Hard to see **why** it guessed |
| Best when **you know the rule** | Best when the rule is too hard to write down |

## Hands-on activity: Sorting game (20 min)

**Round 1: You choose the rule (10 min)**

1. Give each group a basket of mixed objects (or 20 cards) and 2 empty bowls.
2. Say: "Sort these into **two groups**. You choose how. There is no wrong answer."
3. Each group shows their groups and says their rule. Write the rules on the flip chart. Expect: big/small, green/yellow, good/bad, by plant type.
4. Say: "Every group found a different rule from the same things. A computer also finds *a* rule. It may not be the rule *you* wanted."

**Round 2: The trainer chooses the classes (10 min)**

1. Name the bowls: **"Healthy"** and **"Sick"** (or "Ripe" / "Not ripe"). Put a label or a drawing on each.
2. Groups sort again. Then they **turn over 4 tricky cards / objects** the trainer kept hidden: a healthy leaf in dark shade, a leaf with mud (not disease), an old yellow leaf, a leaf from a different plant.
3. Ask: "Was it easy? Which ones did you argue about? Why?"
4. Draw out these points:
   - "The shade made a healthy leaf look sick." → **light matters**
   - "Mud looks like spots." → **things that look alike confuse us**
   - "We never saw that plant before." → **new things are hard**
5. Say: "Remember these three problems. The computer will have **exactly** the same problems in Session 7."

## Talk: You just did what AI does (10 min)

Say:
> "When you sorted, your eyes looked at colour, spots, holes and shape. These are called **features**. The computer also looks for features in the picture: colours, edges, shapes. Each bowl is called a **class**. The examples are called **data**. Teaching it with examples is called **training**."

Write the four words with drawings: **data** (a pile of leaves), **class** (a bowl), **train** (a teacher pointing), **model** (a head with a light bulb).

## Game: Human AI (15 min)

1. Choose one volunteer to be "the AI". They leave the room or turn their back.
2. The group invents a **secret rule**, e.g. "Red things are YES, other things are NO" or "Seeds bigger than a bean are YES".
3. The AI comes back. The group shows 6 examples, saying "YES" or "NO" for each.
4. Now show a **new** object. The AI must guess YES or NO, then guess the rule.
5. Play 2–3 rounds. The last round, show only 2 examples. Ask: "Was it harder with only 2 examples? Why?"

Key message:
> "With few examples, the AI guesses badly. With many **and different** examples, it guesses better."

## Hands-on: "Rule or learn?" card sort (20 min)

This is **assessment task 1** from the overview. Watch each learner and tick it.

**Say:**
> "Here is the most important question in this whole topic. Before anybody builds AI, they should ask: **Do we already know the rule?** If you know the rule, just write the rule. It is cheaper, it is exact, and you can check it. Only when the rule is too hard to write down do we learn from examples."

Write the test on the flip chart:

> **Can I write exact steps that always work?** → **WRITE THE RULE**
> **Can I only say "I know it when I see it", after seeing many?** → **LEARN FROM EXAMPLES**

1. Each group gets the 10 cards. They place each card under **WRITE THE RULE** or **LEARN FROM EXAMPLES**.
2. For every card under WRITE THE RULE, they say the rule out loud in one sentence.
3. Then each learner explains **two** cards to the trainer: one of each kind, and why.

| # | Task card | Answer | Why |
|---|---|---|---|
| 1 | Work out the 3% fee on a mobile money payment | **Write the rule** | Fee = amount × 3 ÷ 100. Exact, always the same (Basic Maths) |
| 2 | Add up one member's co-op contributions for the year | **Write the rule** | Add the numbers. A spreadsheet `SUM` does it |
| 3 | Share 50 bags of maize equally among the members | **Write the rule** | Bags `//` members each, `%` left over (Programming session 9) |
| 4 | Decide if a member paid late | **Write the rule** | If paid date is after the due date, then late |
| 5 | Sort sacks from lightest to heaviest | **Write the rule** | A sorting algorithm: find the lightest, put it first, repeat (session 1) |
| 6 | Tell a healthy leaf from a sick leaf in a photo | **Learn from examples** | Spots, colours and shapes change too much to write every rule. Show many photos |
| 7 | Understand what a farmer says in a voice note | **Learn from examples** | Every voice and accent is different. Needs many recordings |
| 8 | Guess if it will rain tomorrow | **Learn from examples** | Many years of weather; no simple exact rule. It is still a guess |
| 9 | Spot a scam SMS | **Learn from examples** (with some rules) | Scammers keep changing the words. A rule like "asks for a PIN = scam" helps, but learning from many scam messages catches more |
| 10 | Guess the next word when you type a message | **Learn from examples** | Learned from millions of messages what usually comes next |

**Bonus cards for fast groups (no single right answer; discuss):**
- "Is this tomato ripe?" A rule "red = ripe" works for one variety. For many varieties and light, learning from examples works better.
- "Price of maize next month." Learning from past prices can give a guess, but it is often wrong. Nobody can write the rule.

Key message (say it twice):
> "**If you know the rule, write the rule.** A learned model is for jobs where the rule is too hard to write. It needs many good examples, and it can be wrong, so we must test it."

## AI already in your pocket (7 min)

Ask learners to take out their phones (no internet needed for the first two):

1. **Keyboard:** start typing a message: "I am going to the ..." See the words the phone suggests? "The phone learned from many messages what usually comes next."
2. **Photos:** in the Gallery app, many phones group photos by faces or by things (food, plants). "It learned what a face looks like from many photos."
3. If there is internet: **Google Lens** or the camera search on a leaf: "What plant is this?" (Trainer demo is fine.)

## Unplugged fallback

This session is fully unplugged. If there is no paper for task cards, read each task aloud and let learners walk to the WRITE THE RULE or LEARN FROM EXAMPLES side of the room. If phones are not available, skip the pocket demo and ask: "Who has seen the phone guess your next word?" and draw it on the flip chart.

## Check for understanding (with answers)

Ask out loud. Let groups discuss for 30 seconds before answering.

| Question | Answer |
|---|---|
| What is AI, in one sentence? | A computer that learns from many examples and then guesses about something new |
| How is AI different from the Scratch/Python programs we wrote? | In our programs we wrote the rules (a hand-written algorithm). In AI the computer finds the rules from examples (a learned model) |
| Working out a 3% fee: write the rule or learn from examples? Why? | Write the rule. We know it exactly: amount × 3 ÷ 100. If you know the rule, write the rule |
| Telling a sick leaf from a healthy one in a photo: which, and why? | Learn from examples. The rule is too hard to write; many photos teach the pattern |
| Name one good thing about each. | Rule: exact, cheap, you can check it. Learned model: can do jobs where nobody can write the rule |
| The old farmer predicts rain. What is her "data"? | All the seasons she has watched: clouds, wind, ants, birds |
| Is AI always right? | No. It guesses. It can be wrong, like the farmer in a strange year |
| Why was the leaf in the shade hard to sort? | The dark made it look different. Light changes how things look |
| Which is better: 5 examples or 50 different examples? | 50 different examples |

## Practice / homework

- At home, **sort something** into two groups: beans, eggs, mangoes, clothes. Tell your family your rule. Ask them: "Can you guess my rule?"
- Find **one place your phone guesses** for you (keyboard, photos, voice typing, maps). Bring it next time.
- Write down **one job at home or at the market** where you know the rule exactly, and **one job** where you only learned it by seeing many examples. Bring both next time.

## Trainer tips

- Use crops the learners grow: maize, beans, cassava, tomatoes, coffee, bananas. Their knowledge is the best teaching tool.
- Do **not** say "AI thinks" or "AI knows". Say "AI guesses" or "AI predicts". This helps people avoid trusting it too much later.
- If a learner asks "Is AI alive?" say: "No. It is like a very fast calculator that learned from examples. It has no feelings."
- Collect the best tricky cards and objects. You will use them again in Session 7.
- Put the flip chart sentence "Many examples → find the pattern → guess" on the wall and leave it there for the whole course. Next to it put: "If you know the rule, write the rule."
- Learners often say "AI" for anything a computer does. Use the card sort to correct this kindly: a fee calculator is an algorithm, not AI.
- Keep the card-sort results on the assessment sheet (task 1). Learners who missed it can do it at the start of session 3.
