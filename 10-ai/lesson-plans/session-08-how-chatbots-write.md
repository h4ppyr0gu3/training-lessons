# Session 8: How a Chatbot Writes: One Word at a Time

**Time:** 75 minutes · **Group size:** 3–4 · **Computer:** Not needed (learners' phones help) · **Outcomes:** AI6

## Objectives

By the end, learners can:

1. Explain how a chatbot **generates** text: it looks at the words so far, gives every possible next word-piece a **chance** (a probability), picks one, adds it, and does it again, one piece at a time.
2. Play the "next word" game with probability cups and build sentences the same way.
3. Explain why this makes a chatbot **sound sure but sometimes be wrong**: it picks words that are **likely**, not words it has **checked**.
4. Say that image generators also learn from huge numbers of examples (pictures with words), and can get details wrong.

## Materials

- **Probability cups:** 4 cups (or tins, or envelopes) per group, each with **10 paper slips**. Write the words and counts on the outside of each cup too, as a bar chart (see the tables below).
- **Probability bar cards** drawn on the flip chart: one bar per word, as long as its chance (41%, 22%, ...).
- Learners' phones (any phone with a keyboard that suggests words; no internet needed).
- Optional: 2 printed AI-made pictures with a mistake in them (six fingers, wrong writing). Prepare before class.
- Handout: `how-ai-works-fundamentals.md` (section 4).

## Timed plan

| Time | Activity |
|---|---|
| 0–10 min | Phone keyboard game: let the phone write a sentence |
| 10–20 min | How it works: chances for the next word |
| 20–40 min | **Hands-on:** the "next word" game with probability cups |
| 40–55 min | Sure but wrong: the co-op meeting game |
| 55–65 min | Pictures too: how image generators learn |
| 65–75 min | Check for understanding; homework |

## Trainer script

**Phone keyboard game (10 min). Say:**
> "Take out your phone. Open messages, but do not send anything. Type the word **'I'**. Look above the keyboard: the phone suggests 3 words. Tap the **middle** one. Again. Again. Ten times."

Learners read out their sentences. They are often strange but sound like real messages.

> "Your phone just **wrote**. It does not know what you want to say. It learned from many, many messages which word **usually comes next**. A chatbot is the same idea, but much, much bigger. It learned from a huge amount of writing: books, websites, news, conversations."

**How it works (10 min). Say, drawing on the flip chart:**
> "A chatbot reads the words so far. For example: **'The maize is'**. Then it asks: what word usually comes next? It gives every word a **chance**."

Draw the bars:

| Next word | Chance |
|---|---|
| ready | 41% |
| dry | 22% |
| green | 15% |
| tall | 12% |
| expensive | 10% |

> "'Ready' has the biggest chance, 41 out of 100. But the chatbot does not always take the biggest. It picks one, a bit like pulling a paper from a cup where 'ready' has more papers than the others. Then it adds that word: 'The maize is **ready**'. And it starts again: what comes after 'The maize is ready'? One word at a time, very fast, until the answer is finished."

Write on the flip chart, and leave it on the wall:

> **Words so far → chances for the next word → pick one → add it → repeat**

**Word-pieces (say):**
> "To be exact, it works with **pieces** of words. A long word like 'unripe' may be two pieces: 'un' + 'ripe'. That helps it handle new words. For us, 'next word' is close enough."

**Where do the chances come from? (say, pointing to the loop on the wall from session 3):**
> "From training. The computer read huge amounts of text. Again and again it **guessed** the next word, **checked** the real next word, and **turned its dials** a little. Billions of dials. The same loop you played with the string. After that, its dials give good chances for the next word."

## Hands-on activity: the "next word" game (20 min)

Each group has 4 cups. Each cup has 10 slips. **The number of slips is the chance**: 4 slips out of 10 = 40%.

| Cup | Words so far | Slips inside (out of 10) |
|---|---|---|
| A | "The maize is ..." | ready ×4, dry ×2, green ×2, tall ×1, expensive ×1 |
| B | "... ready ..." | for ×5, to ×3, now ×2 |
| C | "... for / to / now ..." | harvest ×4, sell ×3, eat ×2, the ×1 |
| D | "... harvest / sell / eat / the ..." | today ×4, tomorrow ×3, market ×2, goats ×1 |

1. The **Picker** shakes cup A and pulls one slip without looking. The **Writer** writes the word. Put the slip back.
2. Go to the next cup. Pull a slip. Add the word. Continue to cup D.
3. Read the sentence aloud. Examples: "The maize is ready for harvest today." "The maize is ready to sell tomorrow." "The maize is green now eat goats."
4. Play 3 times. Groups compare sentences across the room.

**Ask and draw out:**
- "Did every group get the same sentence?" (No. The picks are partly chance. That is why a chatbot can give a **different answer** to the same question.)
- "Which words came most often?" (The ones with more slips: ready, for, harvest, today.)
- "Was any sentence nonsense?" ("...the goats" or "eat goats".) "Did the cups know it was nonsense?" (No. The cups only know chances. They do not understand maize.)
- "Did the sentence **sound** sure?" (Yes. Every sentence sounds like a normal sentence, even the wrong ones.)

**Say:**
> "That is all a chatbot does: words so far, chances, pick, add, repeat. Real chatbots are much better at it than our cups, because they look at **all** the words so far, not only the last one, and they learned from far more text. But the idea is the same."

## Sure but wrong: the co-op meeting game (15 min)

Make one more cup:

| Cup | Words so far | Slips inside |
|---|---|---|
| E | "Our co-op meeting is on ..." | Saturday ×4, Monday ×3, Friday ×2, Sunday ×1 |

1. Ask a learner: "When is **our** co-op meeting really?" (Say it is on **Thursday**, or use the real local day.)
2. The Picker pulls a slip from cup E. "Our co-op meeting is on **Saturday**." Read it in a strong, confident voice.
3. Ask: "Is it true?" (No.) "Is there a 'Thursday' slip in the cup?" (No!) "Did it **sound** true?" (Yes.)

**Say:**
> "The cups have never seen **our** co-op's notice board. So they pick a word that is **common** in many co-ops, and say it smoothly. A chatbot does the same with things it never read, or read wrongly: a small village, a local price, a medicine dose, a date. It does not check. It does not say 'I don't know' unless it was trained to. So it can be **sure and wrong** in the same voice.
> That is why we have the rule: **AI guesses. You check.**"

Make the link to programming:
> "In Python, a wrong line gives a red error. A chatbot has no red error for a wrong fact. The wrong sentence looks exactly like a right one. **You** are the error message."

## Pictures too: image generators (10 min)

**Say:**
> "Some AI makes **pictures** from words. You type 'a goat on a bicycle' and it makes a new picture. How? Again: **many examples**. It learned from huge numbers of pictures that had words with them: 'goat', 'bicycle', 'market'. With training, it learned what goats look like, what bicycles look like.
> To make a new picture, it starts from a mess of random dots, like a TV with no signal, and cleans it up a little at a time, many times, until it looks like the words. A bit like the string moving closer to the points, round after round."

If you have them, show the 2 AI-made pictures. Ask: "What is wrong?" (Six fingers, writing that is not real letters, a shadow going the wrong way.)

> "It learned what things **usually** look like, not how they **really** work. So hands, writing and small details are often wrong. Remember this for session 12: fake photos and videos are made this way."

## Unplugged fallback

The whole session is unplugged except the phone keyboard game. Without phones: the trainer says "I ..." and learners call out the next word that "usually comes next", one at a time, round the circle. Without paper slips: use beans of different colours in cups, with a colour key on the outside (red bean = "ready", black bean = "dry"...).

## Check for understanding (with answers)

| Question | Answer |
|---|---|
| How does a chatbot write an answer? | One word-piece at a time. It gives every possible next word a chance, picks one, adds it, and repeats |
| Where do the chances come from? | From training on a huge amount of text: guess the next word, check, turn the dials, repeat |
| Why can you get a different answer to the same question? | The next word is picked partly by chance, so a different word can be picked, and the rest follows from it |
| Why can a chatbot be sure but wrong? | It picks **likely** words, not **checked** facts. A wrong sentence sounds just as smooth as a right one |
| The chatbot tells you your co-op meeting is on Saturday. What do you do? | Check with the co-op notice board or the chairperson. The chatbot cannot know |
| How do picture-making AIs learn? | From huge numbers of pictures with words. They make new pictures that look like the examples, and often get hands, writing and small details wrong |

## Practice / homework

- Play the phone keyboard game with a family member. Explain: "The phone is guessing the next word. A chatbot does the same, but bigger."
- Make your own probability cup at home for "Today the weather is ...". Which words would you put in, and how many slips each?
- Look at one photo shared on WhatsApp this week. Could it be AI-made? Look at the hands, writing and shadows.

## Trainer tips

- The percentages in the tables are **made up** for the game. Say so. Real chatbots have chances for tens of thousands of word-pieces at every step.
- Keep it concrete. Do not explain "neural networks" or "transformers". "Words so far → chances → pick → add → repeat" is the whole message.
- Some learners will say "So it is lying." Answer: "It is not lying, because it does not know what is true. It is guessing likely words. That is why **we** check."
- Some chatbots can search the internet or say "I am not sure". That helps, but they can still be wrong. The rule stays: check important answers.
- Keep the cups. Session 10 (chatbot limits) and session 11 (AI writes code) both refer back to this game.
