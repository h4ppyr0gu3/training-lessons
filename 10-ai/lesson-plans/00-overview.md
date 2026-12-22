# AI and Algorithms: Course Overview (Trainer)

> **Big idea for the whole course:** An **algorithm** is rules a person writes. A **learned model** finds its own rules from many examples, the way a farmer learns to read the sky after many seasons. Training is a loop of guessing and correcting. A chatbot writes by guessing the next word. AI can be very useful, and it can be wrong, so a person must always check, including the code it writes.

## Who this is for

Adults who have finished Basic Maths, Computer Basics, Programming (Scratch and Python, including types and common errors) and Spreadsheets. Most have an Android phone. Many come from farming families. Some read slowly or not at all in English, so every activity can be done by talking, pointing and sorting.

## Outcomes: what learners can DO at the end

These are the outcome codes from the learning plan ([LEARNING-PLAN.md](../../LEARNING-PLAN.md), "10 · AI and Algorithms"). Tick them per learner.

| Code | Outcome | Sessions |
|---|---|---|
| AI1 | Explain an **algorithm** as exact steps written by people (a recipe, a sorting method, a formula), and give examples they've already written | 1 |
| AI2 | Explain the difference between a **hand-written algorithm** (we write the rules) and a **learned model** (rules found from examples), and when each is the right tool. If you already know the rule, just write it | 2 |
| AI3 | Describe **training as a loop**: guess → measure how wrong → adjust the "dials" (weights) a little → repeat, using a hands-on line-fitting or price-guessing game | 3 (used again in 4–8) |
| AI4 | Train and test an image model in Teachable Machine (ripe vs unripe, healthy vs sick leaves) | 5, 6 |
| AI5 | Show how narrow or bad examples cause wrong answers (bias), and fix it with better data | 7 (first seen in 4) |
| AI6 | Explain how a chatbot **generates** text: it predicts the next word-piece from probabilities, one at a time. This is why it can sound sure and still be wrong. Know that image generators also learn from huge numbers of examples | 8 (used again in 9–11) |
| AI7 | Ask a chatbot clear questions (who, what, how simple, how long) for explanations, translations and drafts | 9 |
| AI8 | Use AI to **generate an algorithm or code** (e.g. a Python fee calculator), then read it, test it with normal and edge cases (zero, empty, negative), find the bug, and fix it. Never run code you don't understand | 11 |
| AI9 | Check important answers; never type passwords, PINs, ID numbers or personal details; recognise AI fakes and voice scams (Stop, Check, Call back) | 10, 12 (first seen in 4) |
| AI10 | Explain **prediction from examples (supervised learning)**: a table of past rows where inputs *w, x, y* led to a known answer *z*; the model learns the pattern; given a new *w, x, y* it **predicts** *z*. Build one in LibreOffice Calc (`LINEST`/`TREND`) or Python: maize harvest from rain, fertiliser and seed. Explain how **Facebook and other free apps make money** the same way: age, likes, time online and past clicks → "will this person click this advert?" → advertisers pay per click. "If the app is free, your attention is what's being sold." | 4 |

## Sessions (12 × 75–90 minutes)

| # | Session | Main hands-on activity | Outcomes | Computer? |
|---|---|---|---|---|
| 1 | [What is an algorithm?](session-01-what-is-an-algorithm.md) | Robot game replay, sort the sacks, a formula as steps | AI1 | No |
| 2 | [Rules vs learning: what is AI?](session-02-rules-vs-learning.md) | Two farmers; seed and leaf sorting game; "Rule or learn?" card sort | AI2 | No |
| 3 | [How a machine learns](session-03-how-a-machine-learns.md) | "Guess my price" game; string line on a chart; optional Python demo | AI3 | No (1 laptop optional) |
| 4 | [Predict from examples: w, x, y → z](session-04-predict-from-examples.md) | Paper table of past seasons → guess the harvest; `TREND`/`LINEST` in Calc; Python loop with 4 dials; how free apps predict clicks | AI10 (AI5, AI9) | Yes (Calc, Thonny); paper fallback |
| 5 | [Training a computer: Teachable Machine](session-05-teachable-machine-first-model.md) | First model: ripe vs unripe fruit (or maize vs beans) | AI4 | Yes (1 per group) |
| 6 | [Project: healthy or sick leaf?](session-06-leaf-health-project.md) | Collect leaf photos, train, test, present | AI4 | Yes + phones |
| 7 | [Good data, bad data: why AI fails](session-07-data-quality-and-bias.md) | "Sunshine-only" model fails in shade; fix it | AI5 | Yes |
| 8 | [How a chatbot writes](session-08-how-chatbots-write.md) | Phone keyboard game; "next word" probability cups; sure but wrong | AI6 | No (phones help) |
| 9 | [Using chatbots well](session-09-chatbots-good-questions.md) | Bad question vs good question; translate; draft a co-op notice | AI7 | Yes or 1 projector |
| 10 | [Chatbot limits and keeping safe](session-10-chatbot-limits-and-privacy.md) | "Catch the mistake" + "Safe or not safe to type?" cards | AI9 | Partly |
| 11 | [AI writes code; you check it](session-11-ai-writes-code.md) | Harvest-sharing function: read, test with 0 members, fix | AI8 | Yes (Thonny) |
| 12 | [AI in our world: apps, ethics and scams](session-12-ai-in-our-world.md) | Real or fake? scam stories; final showcase and assessment | AI9 | Partly |

The learning plan sets **12 sessions** and asks for a shorter route as well. The 12 sessions above add up to about 17½ hours (two of 75 minutes, ten of 90 minutes). Check the hours given for this topic in CURRICULUM.md; if you must fit fewer hours, trim the "Sharing" and "Presentations" parts or use the 9-session route.

**9-session route:** join Session 6 to Session 5 (one leaf model instead of fruit then leaves); teach Sessions 9 and 10 as one 90-minute session (the bad/good question demo, explain and draft tasks only, then "Catch the mistake" and "Safe to type?"); and give Session 12 as a 30-minute closing at the end of Session 11. That gives 1, 2, 3, 4, 5+6, 7, 8, 9+10, 11+12. Keep Session 4: it is the only place AI10 is taught. If time is still short, the core is Sessions 1, 2, 3, 4, 5, 7, 8, 10 and 11.

### Videos and where they fit

Show each video in the session it belongs to (or the evening before), and again at home on a shared phone. Scripts: [../videos/video-scripts.md](../videos/video-scripts.md).

| Video | Title | Show in session | Outcomes |
|---|---|---|---|
| 10.1 | What is an algorithm? | 1 | AI1 |
| 10.2 | Rules vs learning | 2 | AI2 |
| 10.3 | What is AI? | 2 (again at the start of 5) | AI2, AI4 |
| 10.4 | How a machine learns | 3 | AI3 |
| 10.4b | Predict from examples: w, x, y → z | 4 | AI10 |
| 10.5 | Good examples, bad examples | 7 | AI5 |
| 10.6 | Teachable Machine | 5, 6 | AI4 |
| 10.7 | How a chatbot writes | 8 | AI6 |
| 10.8 | Asking a chatbot well | 9 | AI7 |
| 10.9 | AI writes code; you check it | 11 | AI8 |
| 10.10 | Staying safe with AI | 10, 12 | AI9 |

## Prerequisites

From the learning plan: **Basic Maths (MA3, MA8–MA10), Programming (PR1–PR7), Spreadsheets (data and examples).**

- **Basic Maths:** percentages (MA3) for the fee examples; powers and big numbers (MA8: "thousands" and "billions" of dials); averages and reading a chart (MA10) for the training game. Also used: whole-group division and remainders (MA4–MA5) for sharing a harvest, and why you cannot divide by zero (MA6). MA9 (halving and doubling) is not needed here; it returns in Topic 11. Do not re-teach these; give a 2-minute reminder if needed.
- **Programming:** exact steps and finding bugs (PR1), `if / else`, loops and variables (PR2, PR7), reading Python and its errors, especially `ZeroDivisionError` (PR3–PR6, PR8; the error museum is Programming session 9). Session 11 needs Thonny and the [Common Errors and Fixes](../../02-programming/handouts/common-errors-and-fixes.md) handout.
- **Spreadsheets:** learners wrote percentage and fee formulas (Spreadsheets sessions 7 and 9). Session 1 uses a simple one, `=B2*3/100`, as an algorithm of the kind they already wrote.
- **Computer Basics:** mouse, keyboard, opening a browser, typing a web address, saving a file into a folder.
- Can take a photo with an Android phone and send it to a laptop (cable, Bluetooth, or a shared drive).

## Materials and equipment (cost-conscious)

Free tools first. **Prices change; check the local price before buying anything.**

| Item | How many | Notes |
|---|---|---|
| Laptops with a modern browser (Chrome, Edge or Firefox) and a webcam | 1 per 3–4 learners | Shared laptops are fine. Teachable Machine runs in the browser |
| Internet | At least for loading the pages | Teachable Machine needs internet to **open** the page. After it is open, training happens on the laptop itself. Load the page before class |
| Learners' own Android phones | Most learners | For taking photos of leaves and fruit, and for trying chatbots and crop apps |
| USB cables or a shared folder | 1 per laptop | To move photos from phones to laptops without internet |
| Projector or a big screen | 1 (optional) | Useful for chatbot demos. Without it, groups gather round one laptop |
| Robot game cards and sacks (or weight cards) | 1 set per group | Session 1. Reuse the Programming robot cards |
| Printed sorting cards | 1 set per group | Make from photos or drawings: see Session 2. Real seeds, leaves and fruit are even better |
| "Rule or learn?" task cards | 10 + 2 bonus per group | Session 2 (assessment task 1) |
| Chart paper, string (about 1 m), bottle tops or stickers | 1 per group | Session 3 line-fitting game |
| Printed "past seasons" table (10 rows) and "who clicks the advert?" table | 1 per group | Session 4. Copy from the session plan. The numbers are invented |
| LibreOffice Calc on the laptops | 1 per laptop | Session 4 (`TREND`, `LINEST`). Offline. Formula syntax set to Excel A1 |
| Probability cups (cups, tins or envelopes) with 10 paper slips each | 5 per group | Session 8 "next word" game. Keep them for Sessions 10 and 11 |
| Thonny on the laptops | 1 per laptop | Session 3 (optional demo), Session 4 and Session 11. Offline, same as in Programming |
| Real leaves, fruit, seeds | A basket per group | Free from the farm or market. Include healthy and sick leaves |
| Flip chart paper, markers, sticky tape | Some | For posters and score tables |
| Handouts | 1 per learner | See `../handouts/` |
| A folder of example photos on a USB stick | 1 per laptop | Trainer prepares: see Session 6 trainer tips. Saves internet |
| `learn_price.py`, `predict_harvest.py`, `harvest.py` and `fee.py`, and `seasons.ods`, on a USB stick | 1 | Copy the code from Sessions 3, 4 and 11. Test them on the class laptops before use |

### Handouts

| Handout | Use in sessions |
|---|---|
| [How AI Works: The Fundamentals](../handouts/how-ai-works-fundamentals.md) | 1, 2, 3, 4, 8, 11 (keep for all) |
| [AI Basics & Teachable Machine Guide](../handouts/ai-basics-and-teachable-machine-guide.md) | 2, 5, 6, 7 |
| [Chatbots: Good Questions & Safety Rules](../handouts/chatbots-good-questions-and-safety.md) | 9, 10, 11 |
| [Spot the AI Scam](../handouts/spot-the-ai-scam.md) | 12 |
| [Common Errors and Fixes](../../02-programming/handouts/common-errors-and-fixes.md) (from Programming) | 11 |

### Free tools used

| Tool | What for | Needs |
|---|---|---|
| **Google Teachable Machine** (teachablemachine.withgoogle.com) | Train an image model with no coding | Browser + webcam or photos. Internet to load. No account needed to train; a Google account only to save to Drive |
| **LibreOffice Calc** | Predict with `TREND` and `LINEST` from a table of past seasons (Session 4) | Already installed from Spreadsheets. No internet. Excel A1 syntax |
| **Thonny** (thonny.org) | Run the training demos and test AI-written code | Already installed from Programming. No internet |
| **A free chatbot** (for example ChatGPT, Google Gemini, Microsoft Copilot, Meta AI inside WhatsApp, Claude) | Questions, explanations, translation, drafts, a first draft of code | Internet. Most need an account and have age rules. Check which ones work in your country |
| **Google Lens** or the phone's camera search | "What is this plant?" | Android phone + internet |
| **A crop disease app** (for example Plantix or PlantVillage Nuru; check what is available and free in your country) | Diagnose leaf problems | Android phone; some work partly offline |
| **Phone keyboard and Google Translate** | Everyday AI: word guessing, translation | Already on most phones. Some languages can be downloaded for offline use |

> **Accounts:** do not make learners create accounts in class unless they want to and are old enough under the service rules. The trainer can demo chatbots from one trainer account on the projector.

## Assessment (practical)

Each learner is checked by watching and listening, not by a written test. Learners who do not read can answer out loud.

### The three tasks from the plan ("How we check")

| # | Task | When | Pass when the learner... |
|---|---|---|---|
| 1 | Sort ten everyday tasks into **"write the rule"** vs **"learn from examples"** and explain two | Session 2 | Places at least 8 of 10 cards correctly and explains one of each kind in their own words |
| 2 | Train a model that works in **both sun and shade** | Session 7 | With the group, gets most shade / hand / soil tests right after the fix (e.g. 4 of 6) and says what data they added and why |
| 3 | Ask a chatbot (or use the printed "AI answer") for a Python function that **splits a harvest among members**, test it with **0 members**, and fix the `ZeroDivisionError` | Session 11 | Writes expected answers first, finds the crash, adds the check, and re-runs all tests |

Anyone who missed a task does it in Session 12. Tasks 1 and 3 also work on paper.

### Checklist per outcome

| Code | Task | Pass when the learner... |
|---|---|---|
| AI1 | Explain an algorithm | Says "exact steps written by people" and names 2 algorithms they wrote (robot cards, recipe, formula, Python program) |
| AI2 | Rule or learn | Task 1 above. Can say "If you know the rule, write the rule" |
| AI3 | Training loop | Names the 4 steps (guess, measure how wrong, turn the dials a little, repeat) and shows them with the string or the price game |
| AI4 | Train and test | In a group, trains a Teachable Machine model with 2 classes and at least 20 photos per class, and tests it on 5 **new** photos, counting right and wrong |
| AI5 | Fix bias | Task 2 above. Names one reason the model failed (dark, background, too few photos, only one kind of leaf) and adds data to fix it |
| AI6 | How a chatbot writes | Explains "words so far → chances for the next word → pick → add → repeat", and why that can be sure but wrong |
| AI7 | Ask well | Rewrites a bad chatbot question into a good one (who, what, how simple, how long) |
| AI8 | Check AI code | Task 3 above. Says "never run code you don't understand" |
| AI10 | Predict from examples | In Session 4: points to the inputs (w, x, y) and the answer (z) in a table; says why some rows are held back for testing; makes a prediction for a new row with `TREND` (or on paper) and compares a test row with its real answer; explains in one or two sentences how a free app predicts "will this person click?" and who pays (the advertiser) |
| AI9 | Check, privacy, scams | Says which answers must be checked with a person (medicine, chemicals, money, law); sorts 10 "Safe to type?" cards with no more than 1 mistake (all password/PIN/ID cards correct); says 2 signs of a fake voice call or video and what to do (Stop, Check, Call back, Code word) |

**Group project (Sessions 6–7):** a leaf or fruit model shown to the class: how many photos, how they tested it, where it failed, how they fixed it.

### Tick-sheet (one row per learner)

Print one per group. Tick (✓) only when the learner **showed** it. Write the session number next to the tick. Use "R" for "repeat needed".

| Learner | AI1 | AI2 (task 1) | AI3 | AI10 | AI4 | AI5 (task 2) | AI6 | AI7 | AI8 (task 3) | AI9 | Notes |
|---|---|---|---|---|---|---|---|---|---|---|---|
| | | | | | | | | | | | |
| | | | | | | | | | | | |
| | | | | | | | | | | | |
| | | | | | | | | | | | |
| | | | | | | | | | | | |
| | | | | | | | | | | | |

**End-of-topic check passed** when all ten boxes are ticked. Stage 4 certificates list AI1–AI10.

## Common difficulties and what to do

| Difficulty | What to do |
|---|---|
| "AI is a robot / it thinks like a person" | Come back to the rain farmer: "It learned from examples. It does not understand like you." |
| Fear: "AI will take our jobs" | Be honest: some tasks change. People who **use** AI well and **check** it are needed. The farmer still decides |
| Too much trust: "The computer said so" | Show a wrong chatbot answer (Session 10) and replay the co-op meeting cup (Session 8). Repeat: "AI guesses. You check." |
| "Everything a computer does is AI" | Go back to Session 1 and 2: a fee formula is an algorithm a person wrote. AI is only when the rules are learned from examples |
| "The computer knows the future harvest" (Session 4) | It only knows the past rows. Show the test rows: close, not exact. Never predict for a row unlike the examples (0 rainy days, 50 bags of fertiliser) |
| "Facebook is evil" or "Facebook is free, so it costs nothing" (Session 4) | Keep both sides: cheap adverts help small sellers; you pay with your attention and data. Then: "what you like and click becomes training data" |
| The training loop feels like maths | Use the string and the radio dial, not numbers. The Python demo is optional |
| Running chatbot code without reading it | Stop the group. "Read, trace, test, fix." Never run code you don't understand (Session 11) |
| Slow or no internet | Load Teachable Machine before class. Bring photos on USB. Use the unplugged version of every session |
| Shared laptops: one person does everything | Give roles: **Mouse**, **Camera**, **Checker** (counts and writes results). Swap every 10 minutes |
| Mixed reading levels | Use pictures and real objects. Read questions out loud. Pair a strong reader with a learner who reads less |
| Teachable Machine shows "100%" and learners think it is perfect | "Confidence is not the same as correct. A loud person can still be wrong." Always test on new photos |
| Webcam photos are dark or blurry | Use phone photos and **Upload** instead. Sit near a window |
| Learners open **Advanced** under Train Model and change the numbers | Click **Reset Defaults**. Explain: Epochs = how many rounds of the loop; Learning Rate = how big each turn of the dial is (Session 3). The defaults are fine |
| The error text in Thonny looks a little different from the lesson plan | Python versions word some errors differently. Read the **last line** and look for the key word: `ZeroDivisionError` |
| English words: model, class, train, data | Use the local word and the farm meaning: **data** = examples, **class** = group/basket, **train** = teach, **model** = what it learned |

## Word list (say it in the local language too)

| Word | Simple meaning | Farm picture |
|---|---|---|
| **Algorithm** | Exact steps written by people to finish a job | A recipe; the robot cards |
| **Rule** | One exact instruction a person wrote | "Plant after 3 days of good rain" |
| **AI** (Artificial Intelligence) | A computer that learns from examples and then guesses | The farmer who reads the sky |
| **Data** | The examples | Many seasons of weather |
| **Class** | A group or basket | "Good maize" basket, "bad maize" basket |
| **Train** | Teach the computer with examples | Showing a young herder many sick cows |
| **Model** | What the computer learned | The farmer's experience |
| **Weight** | A dial inside the model that training turns a little at a time | The volume knob on a radio |
| **Error / loss** | How wrong the guesses are | The gaps between the string and the points |
| **Predict** | Make a guess about something new | "It will rain tomorrow" |
| **Confidence** | How sure the guess is | "I am very sure" vs "maybe" |
| **Probability** | The chance of something, out of 100 | 4 slips out of 10 in the cup = 40% |
| **Generative AI** | AI that makes new text, pictures or code | The chatbot picking the next word, again and again |
| **Prompt** | The question or instruction you type to a chatbot | What you ask the market talker |
| **Input / feature** | A thing we know before: w, x, y | Rainy days, fertiliser bags, seed kg |
| **Target / answer** | The thing we want to know: z | The harvest |
| **Training rows / testing rows** | Rows the model learns from / rows kept back to check it | Last year's records / two seasons hidden in an envelope |
| **Supervised learning** | Learning from examples that come with the right answer | Learning prices from a book where every sale has its price |
| **Edge case** | A strange input where bugs hide: zero, empty, minus | Sharing a harvest among 0 members |
| **Bias** | The model learned a wrong or one-sided lesson from poor examples | Only seeing cows in the dry season |
| **Chatbot** | An AI you talk to with words | A very fast talker who has read many books but has never farmed |
| **Deepfake** | A fake photo, voice or video made with AI | A mask that looks and sounds like your cousin |
