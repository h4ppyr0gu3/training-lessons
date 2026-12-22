# Topic 10 · AI and Algorithms: Video Scripts

Scripts for videos 10.1 to 10.10 (with 10.4b) in [LEARNING-PLAN.md](../../LEARNING-PLAN.md) ("10 · AI and Algorithms"). The facts, numbers and words match the lesson plans in [../lesson-plans/](../lesson-plans/00-overview.md). The existing `10-ai-intro.mp4` stays as the topic trailer.

**How to read these scripts**

- Every video follows the lesson shape: Hook → Show (beats) → Try it → Check → Recap → Next.
- **ON-SCREEN TEXT** goes in `i18n/<lang>.json`. Keep it short and large. Text is brown, numbers are blue, right is a green ✓, wrong is a red ✗.
- **NARRATION** is written for a text-to-speech voice first: numbers and symbols are spelled the way they are spoken. About 130 words per minute. The "Narration" time under each title counts spoken words only; the pause countdown and quiz timer add about 30 seconds. Timings are estimates; `calculateMetadata` stretches each scene to fit the recorded voice.
- **VISUAL** names the Remotion component from the plan's Components table. Components marked *(new)* are not in the table yet; they are described where first used.
- `PauseAndTry` shows a ⏸ icon and a countdown ring. `Quiz` shows a 5-second countdown, then the answer with a green ✓ and the reason.
- The made-up numbers (prices, chances) are the same as in the lessons. Say on screen once per video that they are example numbers.

**New components used in this topic** (now listed in the Components table of the learning plan):

| Component | What it shows | Used in |
|---|---|---|
| `StepList` *(new)* | A numbered list of steps; each step lights up as it is followed, with a small picture next to it | 10.1, 10.2, 10.9 |
| `SackSort` *(new)* | Six sacks with blue weight labels; the lightest is found and slides to a new row; a tally counts each compare | 10.1 |
| `TwoFarmers` *(new)* | Split screen: left farmer holds a written rule card, right farmer looks at the sky with a "many seasons" calendar flipping behind her | 10.2 |
| `MockChat` *(new)* | A simple chat window: the learner's message on the right, the chatbot's answer typing in on the left | 10.8, 10.9, 10.10 |
| `PredictTable` | Rows of inputs → one answer column; testing rows hidden; four dials set; a new row's "?" becomes the prediction; an advert mode with coins (described in 10.4b) | 10.4b |

---

## 10.1 What is an algorithm?

**Goal:** Learners see that an algorithm is exact steps written by people, and that they have written several already.
**Outcomes:** AI1 · **Lesson:** Session 1 · **Narration:** about 2 minutes 30 seconds

### 1. Hook (12 s)
- **ON-SCREEN TEXT:** "You have written algorithms already."
- **NARRATION:** "You have already written algorithms. Many of them. You may not know the word yet. By the end of this video, you will."
- **VISUAL:** `AnalogyCard`: a hand writing a recipe on paper; the word "algorithm" appears above it.

### 2. Show (85 s)

**Beat 1: the word**
- **ON-SCREEN TEXT:** "Algorithm = exact steps, written by people"
- **NARRATION:** "An algorithm is exact steps, written by people, to finish a job. Same start, same steps, same answer. Every time."
- **VISUAL:** `TitleCard` with the sentence. Under it, three small icons: a start flag, a list, a ✓.

**Beat 2: the tea recipe**
- **ON-SCREEN TEXT:** "Tea recipe"
- **NARRATION:** "Remember the tea recipe from Programming? Take a cup. Add one tea bag. Pour hot water. That is an algorithm."
- **VISUAL:** `StepList` *(new)*: three steps light up one by one, a cup filling beside them.

**Beat 3: the robot game**
- **ON-SCREEN TEXT:** "FORWARD · FORWARD · TURN RIGHT · FORWARD · FORWARD · PICK UP"
- **NARRATION:** "The robot game was an algorithm too. Forward, forward, turn right, forward, forward, pick up. The robot did not think. It followed the steps. If the steps are wrong, it is wrong every time. The mistake belongs to the person who wrote the steps."
- **VISUAL:** a three by three grid; a robot token moves card by card to a jerrycan in the top right corner. A second run with TURN LEFT shows the robot walking off the grid and a red ✗ "CRASH".

**Beat 4: a formula**
- **ON-SCREEN TEXT:** "=B2*3/100 → 30"
- **NARRATION:** "In Spreadsheets you wrote formulas. This one works out a three percent fee. Read the amount in B two. Multiply by three. Divide by one hundred. One thousand gives a fee of thirty. That is an algorithm, written in a short way."
- **VISUAL:** `MockWindow` (Calc) with `SheetGrid`: B2 shows 1000 in blue; the formula is typed in C2; `StepList` beside it shows the four steps; C2 becomes 30.

**Beat 5: sorting**
- **ON-SCREEN TEXT:** "Lightest first"
- **NARRATION:** "Sorting is an algorithm too. Look at every sack. Find the lightest. Move it to the new row. If sacks are left, do it again. Then stop. With six sacks, that is about fifteen compares."
- **VISUAL:** `SackSort` *(new)*: six sacks labelled 12, 7, 20, 3, 15 and 9 kilograms; the lightest slides across each round; a tally in the corner counts 5, 4, 3, 2, 1, total 15.

**Beat 6: three rules of a good algorithm**
- **ON-SCREEN TEXT:** "Exact · In order · Stops"
- **NARRATION:** "A good algorithm has three things. Every step is exact. Two spoons, not some sugar. The steps are in the right order. And it stops. If one is missing, the algorithm has a bug."
- **VISUAL:** `Points` with three items appearing; "some sugar" crossed out in red, "2 spoons" in green.

### 3. Try it (25 s)
- **ON-SCREEN TEXT:** "⏸ Write 5 exact steps for one farm job"
- **NARRATION:** "Pause the video. Choose one job on your farm or at the market. Write five exact steps for it, with real amounts. Make sure it stops. Then ask someone to follow your steps exactly."
- **VISUAL:** `PauseAndTry` with a pencil and paper icon and the countdown ring.

### 4. Check (18 s)
- **ON-SCREEN TEXT:** "Which step is NOT exact?"
- **NARRATION:** "Which step is not exact? A: add two spoons of sugar. B: add some water. C: pour one cup of milk."
- **VISUAL:** `Quiz` with three answers:
  - A: "Add 2 spoons of sugar"
  - **B: "Add some water" ✓**
  - C: "Pour 1 cup of milk"
- **Why (narrated after the reveal):** "B. 'Some' does not say how much. A person, or a computer, cannot follow it exactly."

### 5. Recap (12 s)
- **ON-SCREEN TEXT:** "Exact steps, by people · Same start → same answer · You wrote many already"
- **NARRATION:** "An algorithm is exact steps, written by people. Same start, same steps, same answer. And you have written many already."
- **VISUAL:** `Recap` card with three points.

### 6. Next (5 s)
- **ON-SCREEN TEXT:** "Next: Rules vs learning"
- **NARRATION:** "Next video: rules, or learning from examples?"
- **VISUAL:** `Closing` with the next title.

---

## 10.2 Rules vs learning

**Goal:** Learners tell a hand-written rule from a learned model and know when each is the right tool.
**Outcomes:** AI2 · **Lesson:** Session 2 · **Narration:** about 2 minutes 50 seconds

### 1. Hook (14 s)
- **ON-SCREEN TEXT:** "Two farmers. Two ways to know."
- **NARRATION:** "Two farmers both want to know when to plant. One has a written rule. The other has never read a rule. Both are often right. How?"
- **VISUAL:** `TwoFarmers` *(new)*: both farmers appear, a question mark between them.

### 2. Show (90 s)

**Beat 1: the rule farmer**
- **ON-SCREEN TEXT:** "Plant when 3 days of rain"
- **NARRATION:** "The first farmer has a rule from the extension officer. Plant when there have been three days of good rain. Anybody can follow it. It is exact. It is an algorithm."
- **VISUAL:** left side of `TwoFarmers`; the rule card enlarges; `StepList` *(new)* counts rain day one, two, three, then "Plant ✓".

**Beat 2: the learning farmer**
- **ON-SCREEN TEXT:** "20 seasons"
- **NARRATION:** "The second farmer is the oldest in the village. She watches the clouds, the wind and the ants. Nobody gave her a rule. She watched twenty seasons, and her head found the pattern by itself."
- **VISUAL:** right side; a calendar flips through 20 seasons; clouds, ants and birds appear and fade; a light bulb glows.

**Beat 3: the names**
- **ON-SCREEN TEXT:** "Algorithm: a person writes the rules · Model: rules found from examples"
- **NARRATION:** "The first farmer has an algorithm. A person wrote the rules. The second farmer has a model. The rules were found from many examples. Computers can do both. A computer that learns from examples is what we call AI."
- **VISUAL:** a label slides under each farmer: "Algorithm" (pencil icon) and "Learned model" (pile of photos icon).

**Beat 4: when each is best**
- **ON-SCREEN TEXT:** "Rule: exact, cheap, easy to check · Model: for rules too hard to write"
- **NARRATION:** "A rule is exact, cheap, and anyone can check it. But some jobs have no simple rule. Is this leaf sick? Spots, colours and shapes change too much. For jobs like that, we learn from many examples. The model guesses, and it can be wrong."
- **VISUAL:** a two-column table builds row by row: "Same answer every time" vs "A guess, can be wrong"; "You can read it" vs "Hard to see why".

**Beat 5: the golden question**
- **ON-SCREEN TEXT:** "If you know the rule, write the rule."
- **NARRATION:** "So always ask first: do we already know the rule? If you know the rule, write the rule. Learn from examples only when the rule is too hard to write down."
- **VISUAL:** the sentence in large brown text, a green ✓ beside it.

**Beat 6: sort three jobs**
- **ON-SCREEN TEXT:** "3% fee → RULE · Sick leaf photo → LEARN · Next word on your phone → LEARN"
- **NARRATION:** "A three percent fee? Write the rule: amount times three, divided by one hundred. A sick leaf in a photo? Learn from examples. Guessing the next word when you type? Learn from examples. Your phone learned it from millions of messages."
- **VISUAL:** three task cards drop into two baskets labelled WRITE THE RULE and LEARN FROM EXAMPLES.

### 3. Try it (25 s)
- **ON-SCREEN TEXT:** "⏸ Rule or learn? · Share 50 bags among members · Understand a voice note"
- **NARRATION:** "Pause the video. Two jobs. Sharing fifty bags of maize equally among the members. And understanding what a farmer says in a voice note. Which one has a rule you can write? Which one must learn from examples? Say why."
- **VISUAL:** `PauseAndTry`; the two cards hover over the two baskets.

### 4. Check (18 s)
- **ON-SCREEN TEXT:** "Deciding if a member paid late: which?"
- **NARRATION:** "Deciding if a member paid late. Is it A: write the rule, or B: learn from examples?"
- **VISUAL:** `Quiz`:
  - **A: "Write the rule" ✓**
  - B: "Learn from examples"
- **Why:** "A. If the paid date is after the due date, the member is late. We know the rule exactly, so we write it."

Answer to the Try it (shown on the Check reveal): sharing bags → rule (bags divided by members, remainder left over); voice note → learn from examples (every voice and accent is different).

### 5. Recap (12 s)
- **ON-SCREEN TEXT:** "Algorithm: we write the rules · Model: learns from examples · Know the rule? Write it."
- **NARRATION:** "An algorithm: we write the rules. A model: it finds the rules from examples. If you know the rule, write the rule."
- **VISUAL:** `Recap`.

### 6. Next (5 s)
- **ON-SCREEN TEXT:** "Next: What is AI?"
- **NARRATION:** "Next video: what is AI, and how does it guess?"
- **VISUAL:** `Closing`.

---

## 10.3 What is AI?

**Goal:** Learners say "AI learns from many examples, then guesses about something new" and name the parts: data, class, train, model.
**Outcomes:** AI2, AI4 · **Lesson:** Session 2 (shown again at the start of Session 5) · **Narration:** about 2 minutes 20 seconds

### 1. Hook (12 s)
- **ON-SCREEN TEXT:** "Rain tomorrow?"
- **NARRATION:** "The old farmer looks at the sky and says: rain tomorrow. Often she is right. A computer can learn in the same way."
- **VISUAL:** `AnalogyCard`: the farmer looking at dark clouds from the east; ants moving in a line.

### 2. Show (95 s)

**Beat 1: the sentence**
- **ON-SCREEN TEXT:** "Many examples → find the pattern → guess something new"
- **NARRATION:** "This is AI in one sentence. Many examples. Find the pattern. Guess about something new."
- **VISUAL:** three boxes linked by arrows appear one at a time.

**Beat 2: examples go in**
- **ON-SCREEN TEXT:** "Data = examples"
- **NARRATION:** "We give the computer examples. A hundred photos of healthy leaves. A hundred photos of sick leaves. The examples are called data."
- **VISUAL:** `AIClassifier`: leaf photos fly into two baskets labelled Healthy and Sick.

**Beat 3: classes**
- **ON-SCREEN TEXT:** "Class = a basket"
- **NARRATION:** "Each basket is called a class. Here we have two classes: Healthy and Sick."
- **VISUAL:** `AIClassifier`: the two baskets glow with their labels.

**Beat 4: training**
- **ON-SCREEN TEXT:** "Train = teach with examples"
- **NARRATION:** "Then the computer trains. It studies the examples and looks for what makes them different: colour, spots, holes, shapes. What it learned is called the model."
- **VISUAL:** `AIClassifier`: the "model" box in the middle fills up; small feature icons (colour, spot, hole) appear inside.

**Beat 5: a guess**
- **ON-SCREEN TEXT:** "Sick 92%"
- **NARRATION:** "Now show it a new leaf it has never seen. It guesses: sick, ninety-two percent sure. That number is how sure it is. It is not a promise."
- **VISUAL:** `AIClassifier`: a new leaf enters; confidence bars grow, "Sick" to 92 in blue.

**Beat 6: it can be wrong**
- **ON-SCREEN TEXT:** "Sure is not the same as right"
- **NARRATION:** "A healthy leaf in dark shade might look sick to it. Like the farmer in a strange year, AI can be wrong. AI guesses. You check."
- **VISUAL:** a leaf in shade enters; the bars say "Sick 88%"; a red ✗ appears because it is really healthy.

**Beat 7: AI you already use**
- **ON-SCREEN TEXT:** "Keyboard · Photo gallery · Translation · Photo search"
- **NARRATION:** "You already meet AI every day. Your phone keyboard guesses the next word. Your photo gallery groups faces and plants. Translation apps and photo search learned from many examples too. Each one guesses. Each one can be wrong."
- **VISUAL:** `PhoneApp`: four app screens slide past, each with a small "learned from examples" badge.

### 3. Try it (20 s)
- **ON-SCREEN TEXT:** "⏸ Type \"I am going to the\" on your phone"
- **NARRATION:** "Pause the video. On your phone, open messages, but do not send. Type: I am going to the. Look at the words the phone suggests. It learned them from many messages. That is AI in your pocket."
- **VISUAL:** `PauseAndTry`; a phone mock-up (`PhoneApp`) with three suggested words above the keyboard.

### 4. Check (18 s)
- **ON-SCREEN TEXT:** "In AI, what is the data?"
- **NARRATION:** "In AI, what is the data? A: the guess it makes. B: the examples it learns from. C: the basket."
- **VISUAL:** `Quiz`:
  - A: "The guess"
  - **B: "The examples" ✓**
  - C: "The basket"
- **Why:** "B. Data means the examples. The basket is a class, and the guess is a prediction."

### 5. Recap (12 s)
- **ON-SCREEN TEXT:** "Examples → pattern → guess · Data, class, train, model · AI guesses. You check."
- **NARRATION:** "AI learns from many examples, then guesses. Remember data, class, train and model. AI guesses. You check."
- **VISUAL:** `Recap`.

### 6. Next (5 s)
- **ON-SCREEN TEXT:** "Next: How a machine learns"
- **NARRATION:** "Next video: what happens inside, when a machine learns."
- **VISUAL:** `Closing`.

---

## 10.4 How a machine learns

**Goal:** Learners describe training as a loop: guess, measure how wrong, turn the dial a little, repeat.
**Outcomes:** AI3 · **Lesson:** Session 3 · **Narration:** about 3 minutes

### 1. Hook (14 s)
- **ON-SCREEN TEXT:** "Price per kg = ?"
- **NARRATION:** "A young woman starts selling beans. Nobody tells her the price per kilo. But she has a book of what buyers paid. Can she find the price from the book alone?"
- **VISUAL:** `AnalogyCard`: a market stall with a sack of beans and an open notebook.

### 2. Show (100 s)

**Beat 1: the examples**
- **ON-SCREEN TEXT:** "1 kg → 52 · 2 kg → 98 · 3 kg → 151 · 4 kg → 199 · 5 kg → 250"
- **NARRATION:** "The book says: one kilo, fifty-two. Two kilos, ninety-eight. Three kilos, one hundred and fifty-one. Four kilos, one hundred and ninety-nine. Five kilos, two hundred and fifty. These are example numbers."
- **VISUAL:** `TrainingLoop`: five points drop onto a chart, kilograms along the bottom, money up the side.

**Beat 2: a dial**
- **ON-SCREEN TEXT:** "Dial = weight"
- **NARRATION:** "Her guess is one number: the price per kilo. Think of it as a dial, like the volume knob on a radio. Computer people call a dial a weight."
- **VISUAL:** `TrainingLoop`: a round dial appears beside the chart, set to 10; the guess line lies almost flat.

**Beat 3: guess and measure**
- **ON-SCREEN TEXT:** "Guess · Measure how wrong"
- **NARRATION:** "First guess: ten per kilo. Then four kilos would be forty. But the book says one hundred and ninety-nine. Far too low. The red gaps show how wrong the line is."
- **VISUAL:** `TrainingLoop`: red vertical gaps run from each point down to the line; a "total gap" counter shows a large number.

**Beat 4: turn the dial a little**
- **ON-SCREEN TEXT:** "Too low → turn up"
- **NARRATION:** "Too low, so turn the dial up. Far off, so a bigger turn. Close, so a small turn. Thirty. Forty-five. Fifty. Each round, the line gets steeper and the red gaps get smaller."
- **VISUAL:** `TrainingLoop`: the dial turns 10 → 30 → 45 → 50; the line rises; red gaps shrink; the total gap counter drops each round.

**Beat 5: the loop**
- **ON-SCREEN TEXT:** "1 Guess → 2 Measure how wrong → 3 Turn the dial a little → 4 Repeat"
- **NARRATION:** "That is training. Guess. Measure how wrong. Turn the dial a little. Repeat. Again and again, until the guesses are good."
- **VISUAL:** a circle with four arrows; each step lights up in turn, twice round.

**Beat 6: not too far**
- **ON-SCREEN TEXT:** "Small turns"
- **NARRATION:** "Why only a little? If you turn too far, you jump past the right answer, then past it again the other way. The misses get bigger, not smaller. Small turns, many times."
- **VISUAL:** `TrainingLoop`: the line swings wildly above and below the points; the red gaps grow; a red ✗. Then it calms with small turns and a green ✓.

**Beat 7: guess something new**
- **ON-SCREEN TEXT:** "6 kg → about 300"
- **NARRATION:** "Now she knows: about fifty per kilo. A buyer asks for six kilos. That was never in the book. Six times fifty is about three hundred. She learned from examples, and now she can guess something new."
- **VISUAL:** a new point at 6 kilograms appears on the line at 300 in blue.

**Beat 8: many dials**
- **ON-SCREEN TEXT:** "Leaf model: thousands of dials · Chatbot: billions"
- **NARRATION:** "Our game had one dial. A model that looks at leaves has thousands. A chatbot has billions. Nobody turns them by hand. The computer turns them all, with this same loop."
- **VISUAL:** one dial multiplies into a wall of small dials, all turning slightly.

### 3. Try it (25 s)
- **ON-SCREEN TEXT:** "⏸ Dial = 30. 2 kg → ? Book says 98."
- **NARRATION:** "Pause the video. The dial is at thirty. What is the guess for two kilos? The book says ninety-eight. Is the guess too high or too low? Which way do you turn the dial?"
- **VISUAL:** `PauseAndTry`; the dial at 30 and the point at 2 kilograms.

### 4. Check (18 s)
- **ON-SCREEN TEXT:** "Your guess is far too HIGH. What do you do?"
- **NARRATION:** "Your guess is far too high. What do you do? A: turn the dial up. B: turn the dial down. C: stop, it is good enough."
- **VISUAL:** `Quiz`:
  - A: "Turn the dial up"
  - **B: "Turn the dial down" ✓**
  - C: "Stop"
- **Why:** "B. Too high means turn down. And because it is far off, turn it a bit more. Answer to the try it: thirty times two is sixty. Too low, so turn up."

### 5. Recap (12 s)
- **ON-SCREEN TEXT:** "Guess · Measure · Turn a little · Repeat"
- **NARRATION:** "Training is a loop. Guess. Measure how wrong. Turn the dials a little. Repeat."
- **VISUAL:** `Recap` with the loop circle.

### 6. Next (5 s)
- **ON-SCREEN TEXT:** "Next: Predict from examples"
- **NARRATION:** "Next video: how a computer predicts from a table of examples."
- **VISUAL:** `Closing`.

---

## 10.4b Predict from examples: w, x, y → z

**Goal:** Learners explain prediction from examples (inputs w, x, y → answer z, training and testing rows), and how free apps use the same idea to sell adverts.
**Outcomes:** AI10 (uses AI3; touches AI5 and AI9) · **Lesson:** Session 4 · **Narration:** about 3 minutes 40 seconds

All numbers are the invented ones from Session 4. Show "Example numbers" in a small label on every table.

**`PredictTable`** *(new)*: a table with input columns (brown headings, blue numbers) and one answer column on the right, set apart by a thick line and a "z" label. Rows slide in one at a time. Testing rows can be shown face down, like cards in an envelope, and turned over later. A row of four dials (a, b, c, d) sits under the table and turns to its learned value. A new row arrives with "?" in the answer column; the "?" spins, then the predicted number fills in. Option `mode="advert"`: the same table with advert columns and a Yes/No answer column, plus coins that flow from an advertiser icon to an app icon.

### 1. Hook (14 s)
- **ON-SCREEN TEXT:** "How big will this harvest be?"
- **NARRATION:** "How big will this harvest be? An old farmer can guess from the rain, the fertiliser and the seed, because she remembers many past seasons. A computer can learn the same way."
- **VISUAL:** `AnalogyCard`: a maize field; three small icons (rain cloud, fertiliser bag, seed packet) point to a sack with a question mark.

### 2. Show (150 s)

**Beat 1: the table of past seasons**
- **ON-SCREEN TEXT:** "Rain days · Fertiliser bags · Seed kg → Harvest kg"
- **NARRATION:** "Here is one farmer's record, one row per season. Season one: twenty-two rain days, one bag of fertiliser, ten kilos of seed. Harvest: one thousand one hundred kilos. These are example numbers."
- **VISUAL:** `PredictTable`: eight rows slide in one by one; the first row is read out with each cell lighting up.

**Beat 2: inputs and answer**
- **ON-SCREEN TEXT:** "w, x, y → z · Inputs → answer"
- **NARRATION:** "The first three columns are things we know before the harvest. We call them inputs, or features: w, x and y. The last column is what we want to know: the answer, z."
- **VISUAL:** `PredictTable`: the three input headings get the letters w, x, y; the harvest heading gets z; a large arrow points from the inputs to the answer.

**Beat 3: hide the testing rows**
- **ON-SCREEN TEXT:** "Testing rows: hidden"
- **NARRATION:** "We hide two more seasons in an envelope. These are testing rows. The computer never learns from them. Later we check it on them, so it can never mark its own homework."
- **VISUAL:** `PredictTable`: rows nine and ten flip face down and slide into an envelope labelled "TEST".

**Beat 4: training turns the dials**
- **ON-SCREEN TEXT:** "Guess · Measure · Turn 4 dials · Repeat"
- **NARRATION:** "Now the training loop from the bean game, with four dials: rain, fertiliser, seed, and a starting number. Guess every row. Measure how wrong. Turn all four dials a little. Repeat, many thousands of times."
- **VISUAL:** `PredictTable` with an inset `TrainingLoop`; the four dials under the table turn; a counter "average miss" falls: 2156, 634, 276, 105, 38 kilograms.

**Beat 5: the learned dials**
- **ON-SCREEN TEXT:** "Rain day +45 · Bag +227 · Seed kg +78"
- **NARRATION:** "The dials settle. Each extra rain day adds about forty-five kilos. Each bag of fertiliser, about two hundred and twenty-seven. Each kilo of seed, about seventy-eight. The computer found these numbers in the rows."
- **VISUAL:** `PredictTable`: the dials stop at 45.4, 226.9, 77.9 and minus 963.4; the numbers glow blue.

**Beat 6: test it**
- **ON-SCREEN TEXT:** "Season 9: 2649 (really 2700) · Season 10: 1909 (really 1900)"
- **NARRATION:** "Open the envelope. Season nine: it predicts two thousand six hundred and forty-nine. The real harvest was two thousand seven hundred. Close, not perfect."
- **VISUAL:** `PredictTable`: the test rows turn face up; the predicted and real numbers appear side by side; two small green ticks with "close" labels.

**Beat 7: predict something new**
- **ON-SCREEN TEXT:** "32 · 3 · 15 → ? → about 2337 kg"
- **NARRATION:** "Now a new season. Thirty-two rain days, three bags, fifteen kilos of seed. The model predicts about two thousand three hundred and thirty-seven kilos. In LibreOffice Calc, the function TREND does this in one cell."
- **VISUAL:** `PredictTable`: a new row with "?"; the "?" spins and becomes 2337. Then a quick `MockWindow` (Calc) with `SheetGrid`: cell F12 shows `=ROUND(TREND($E$2:$E$9,$B$2:$D$9,B12:D12),0)` and the value 2337.

**Beat 8: the same table sells adverts**
- **ON-SCREEN TEXT:** "Age · Pages liked · Minutes online · Past clicks → Clicked?"
- **NARRATION:** "Free apps like Facebook use the same idea. The inputs are you: your age, the pages you like, your minutes online, the adverts you clicked before. The answer: will this person click the advert?"
- **VISUAL:** `PredictTable mode="advert"`: the harvest columns morph into the advert columns; the answer column fills with Yes and No.

**Beat 9: who pays**
- **ON-SCREEN TEXT:** "If the app is free, your attention is what is being sold."
- **NARRATION:** "The app shows the advert to the people most likely to click, and the advertiser pays for each click or view. Small sellers can reach buyers cheaply. But you pay with your attention and your data. If the app is free, your attention is what is being sold."
- **VISUAL:** a new person row with "?" becomes "Yes, likely"; the advert appears on their phone; coins flow from a seed-shop icon to the app icon. The sentence fills the screen in brown.

**Beat 10: your clicks are training rows**
- **ON-SCREEN TEXT:** "Like · Click · Share → new training rows"
- **NARRATION:** "Every like, click and share becomes a new training row about you. Think before you click."
- **VISUAL:** a thumbs-up, a tap and a share arrow each drop a new row into the table.

### 3. Try it (25 s)
- **ON-SCREEN TEXT:** "⏸ Loan app: inputs? answer?"
- **NARRATION:** "Pause the video. A mobile money loan app decides who gets a loan. What could its inputs be? What answer does it predict?"
- **VISUAL:** `PauseAndTry`; an empty `PredictTable` with three input columns and one answer column, all headings blank.

### 4. Check (18 s)
- **ON-SCREEN TEXT:** "Why hide the testing rows?"
- **NARRATION:** "Why do we hide some rows from the model while it learns? A: to make training faster. B: to check it on rows it has never seen. C: because those rows are wrong."
- **VISUAL:** `Quiz`:
  - A: "Faster training"
  - **B: "To check it on rows it never saw" ✓**
  - C: "Those rows are wrong"
- **Why:** "B. Checked on rows it learned from, it would mark its own homework. And the loan app? Inputs like top-ups and past loans repaid. The answer: will this person repay?"

### 5. Recap (12 s)
- **ON-SCREEN TEXT:** "w, x, y → z · Learn from rows with answers · Test on hidden rows · Free app: your attention is sold"
- **NARRATION:** "Inputs w, x and y lead to an answer z. Learn from rows with answers, and test on hidden rows. Free apps use the same idea to sell your attention."
- **VISUAL:** `Recap`.

### 6. Next (5 s)
- **ON-SCREEN TEXT:** "Next: Good examples, bad examples"
- **NARRATION:** "Next video: why the examples matter so much."
- **VISUAL:** `Closing`.

---

## 10.5 Good examples, bad examples

**Goal:** Learners see that one-sided examples cause wrong answers (bias) and that more varied examples fix it.
**Outcomes:** AI5 · **Lesson:** Session 7 · **Narration:** about 2 minutes 45 seconds

### 1. Hook (14 s)
- **ON-SCREEN TEXT:** "These are not my cows!"
- **NARRATION:** "A young herder only ever saw his cows in the dry season, thin and dusty. When the rains came, they looked fat and shiny. He said: these are not my cows!"
- **VISUAL:** `AnalogyCard`: thin brown cows morph into shiny dark cows; the herder scratches his head.

### 2. Show (85 s)

**Beat 1: sunny photos only**
- **ON-SCREEN TEXT:** "Trained on: ☀ only"
- **NARRATION:** "We train a leaf model with photos taken only in bright sunshine, on white paper."
- **VISUAL:** `AIClassifier`: only bright photos on white backgrounds fly into Healthy and Sick.

**Beat 2: it looks perfect**
- **ON-SCREEN TEXT:** "Sun tests: ✓ ✓ ✓ ✓"
- **NARRATION:** "We test it with more sunny photos. It gets them all right. It looks perfect."
- **VISUAL:** four sunny test leaves; four green ticks.

**Beat 3: dusk and shade**
- **ON-SCREEN TEXT:** "Shade, hand, soil: ✗ ✗ ✓ ✗"
- **NARRATION:** "Now we test at dusk, in shade, in a hand, on soil. It fails. A healthy leaf in shade? It says sick. It never saw a leaf in shade, so dark looks strange to it."
- **VISUAL:** `AIClassifier`: darker photos enter; the bars jump the wrong way; red crosses.

**Beat 4: why**
- **ON-SCREEN TEXT:** "One-sided examples → one-sided lesson = bias"
- **NARRATION:** "The model only knows the world we showed it. One-sided examples teach a one-sided lesson. This is called bias. Rubbish in, rubbish out."
- **VISUAL:** a narrow funnel: only sun photos go in; only "sun knowledge" comes out.

**Beat 5: the fix**
- **ON-SCREEN TEXT:** "Add: shade · evening · hand · soil · old and young leaves"
- **NARRATION:** "The fix: more examples, and different ones. Add photos in shade, in the evening, in a hand, on soil, young leaves and old leaves. Add them to both baskets, keep the baskets about the same size, and check no photo is in the wrong basket. Then train again."
- **VISUAL:** `AIClassifier`: varied photos join both baskets; a balance scale shows the two baskets equal.

**Beat 6: test again**
- **ON-SCREEN TEXT:** "Before: 1 of 4 · After: 3 of 4"
- **NARRATION:** "Same tests again. Now it gets three out of four right. Better, not perfect. When we use it in a new place, we test again."
- **VISUAL:** a before and after score card; numbers in blue; three green ticks and one red cross in the after row.

**Beat 7: people too**
- **ON-SCREEN TEXT:** "Was someone like me in the examples?"
- **NARRATION:** "With people, bias can be unfair. A loan app that learned only from men in town may refuse a woman farmer who always pays. So ask: who made it, what examples, and was someone like me in them?"
- **VISUAL:** `Points` with the three questions.

### 3. Try it (25 s)
- **ON-SCREEN TEXT:** "⏸ Plan 4 photos your model is missing"
- **NARRATION:** "Pause the video. Your leaf model only has photos from the morning, on the ground. Name four new kinds of photos you would add to make it work everywhere."
- **VISUAL:** `PauseAndTry`; four empty photo frames.

### 4. Check (18 s)
- **ON-SCREEN TEXT:** "Works in sun, fails in shade. Best fix?"
- **NARRATION:** "The model works in sun but fails in shade. What is the best fix? A: add shade photos to both classes and train again. B: test it only in the sun. C: trust it, it said ninety-nine percent."
- **VISUAL:** `Quiz`:
  - **A: "Add shade photos to both classes, train again" ✓**
  - B: "Only test in the sun"
  - C: "Trust it: 99%"
- **Why:** "A. It failed because it never saw shade. More varied examples teach it. Ninety-nine percent sure is not the same as right."

### 5. Recap (12 s)
- **ON-SCREEN TEXT:** "Many · Different · Correct · Fair"
- **NARRATION:** "Good examples are many, different, correct and fair. One-sided examples give a one-sided model. Fix it with better data, then test again."
- **VISUAL:** `Recap`.

### 6. Next (5 s)
- **ON-SCREEN TEXT:** "Next: Teachable Machine"
- **NARRATION:** "Next video: train your own model in Teachable Machine."
- **VISUAL:** `Closing`.

---

## 10.6 Teachable Machine

**Goal:** Learners can make two classes, add photos, train, and test on new objects in Teachable Machine.
**Outcomes:** AI4 (uses AI3) · **Lesson:** Sessions 5 and 6 · **Narration:** about 3 minutes 35 seconds

Record with OBS on the real site (Teachable Machine 2.4, checked December 2026). Labels below are the ones on screen. Re-check them before recording; if the site changes, update the lesson plans and handout too.

### 1. Hook (12 s)
- **ON-SCREEN TEXT:** "Teach a computer. No coding."
- **NARRATION:** "Today you teach a computer to tell ripe tomatoes from green ones. No coding. Just examples."
- **VISUAL:** `AnalogyCard`: a ripe and a green tomato side by side; a laptop with a webcam.

### 2. Show (110 s)

**Beat 1: open it**
- **ON-SCREEN TEXT:** "teachablemachine.withgoogle.com"
- **NARRATION:** "Open the browser and go to teachable machine dot with google dot com. Click Get Started. Choose Image Project, then Standard image model. Open it before class, while the internet works. After that, training happens on the laptop."
- **VISUAL:** `ScreenRecording`: zoom on the address bar; yellow click ripples on Get Started, Image Project and Standard image model.

**Beat 2: three parts**
- **ON-SCREEN TEXT:** "Baskets · Teacher · Exam"
- **NARRATION:** "The screen has three parts. On the left, the classes. These are your baskets. In the middle, Training. That is the teacher. On the right, Preview. That is the exam."
- **VISUAL:** `ScreenRecording` with highlight boxes on Class 1 and Class 2, Training, and Preview, each with a small farm picture.

**Beat 3: name the classes**
- **ON-SCREEN TEXT:** "Ripe · Not ripe"
- **NARRATION:** "Click the pencil next to Class one. Type: Ripe. Click the pencil next to Class two. Type: Not ripe."
- **VISUAL:** `ScreenRecording`: zoom on the pencil icon; keycaps appear in the corner as the names are typed.

**Beat 4: add photos with the webcam**
- **ON-SCREEN TEXT:** "Webcam → Hold to Record"
- **NARRATION:** "Under Ripe, click Webcam. If the browser asks to use the camera, click Allow. Hold a ripe tomato in front of the camera. Press and hold Hold to Record, and turn the tomato slowly. Let go. Many photos already. Use three different tomatoes."
- **VISUAL:** `ScreenRecording`: the button held down; the sample counter climbing; thumbnails filling the class.

**Beat 5: or upload photos**
- **ON-SCREEN TEXT:** "Upload → Choose images from your files"
- **NARRATION:** "No webcam? Click Upload, then Choose images from your files. Open your folder and press control A to pick all the photos. Keep the fruit in the middle of the picture, because the photos are cut to a square."
- **VISUAL:** `ScreenRecording`: the upload panel; keycaps Ctrl and A; the "Images will be cropped to square" note highlighted.

**Beat 6: same number in each**
- **ON-SCREEN TEXT:** "Ripe ≈ Not ripe"
- **NARRATION:** "Do the same for Not ripe, with green tomatoes. Try to have about the same number of photos in each class."
- **VISUAL:** two sample counters side by side, both near 60, in blue.

**Beat 7: train**
- **ON-SCREEN TEXT:** "Train Model · Don't close the tab"
- **NARRATION:** "Click Train Model. Wait, and do not close the tab. Inside, it plays the dial game: guess, measure how wrong, turn many dials a little, again and again."
- **VISUAL:** `ScreenRecording` of the progress; a small inset of `TrainingLoop` turning dials.

**Beat 8: test with new things**
- **ON-SCREEN TEXT:** "Test with NEW tomatoes"
- **NARRATION:** "Preview starts by itself. Hold up a tomato you did not use for training. Read the bars. Ripe, ninety-seven percent. Write down the guess, and whether it was right. To test a photo, change Webcam to File."
- **VISUAL:** `ScreenRecording`: the Preview bars; zoom on the Webcam drop-down changing to File; a paper score table being ticked.

**Beat 9: try to trick it**
- **ON-SCREEN TEXT:** "Red cup → Ripe 99%? ✗"
- **NARRATION:** "Now try to trick it. Show a red cup. It may say ripe. It learned red means ripe, not tomato. Show empty paper. It still picks one, because it only knows two baskets. Add a third class called Nothing, and train again."
- **VISUAL:** red cup in Preview, bars "Ripe 99%", red ✗; then a third class "Nothing" added.

**Beat 10: save**
- **ON-SCREEN TEXT:** "☰ → Download project as file"
- **NARRATION:** "To keep your work, open the menu at the top left and choose Download project as file. Next time, choose Open project from file. No account needed."
- **VISUAL:** `ScreenRecording`: the ☰ menu opens; both menu items highlighted.

### 3. Try it (30 s)
- **ON-SCREEN TEXT:** "⏸ Train 2 classes. Test on 4 new things."
- **NARRATION:** "Pause the video. With your group, make two classes. Add about fifty photos to each. Train. Then test on four things you did not use: a new ripe one, a new green one, a half-ripe one, and empty paper. Count how many are right."
- **VISUAL:** `PauseAndTry` with the paper score table.

### 4. Check (18 s)
- **ON-SCREEN TEXT:** "Why test with tomatoes you did NOT train with?"
- **NARRATION:** "Why do we test with tomatoes we did not use for training? A: to make training faster. B: to see if it works on things it has never seen. C: because the webcam needs it."
- **VISUAL:** `Quiz`:
  - A: "Faster training"
  - **B: "To see if it works on new things" ✓**
  - C: "The webcam needs it"
- **Why:** "B. It is like an exam with new questions. Old photos only show what it already memorised."

### 5. Recap (12 s)
- **ON-SCREEN TEXT:** "Classes · Train Model · Test on NEW things"
- **NARRATION:** "Make two classes. Add many, different photos. Train. Then test on new things, and count right and wrong."
- **VISUAL:** `Recap`.

### 6. Next (5 s)
- **ON-SCREEN TEXT:** "Next: How a chatbot writes"
- **NARRATION:** "Next video: how a chatbot writes, one word at a time."
- **VISUAL:** `Closing`.

---

## 10.7 How a chatbot writes

**Goal:** Learners explain that a chatbot writes by giving chances to the next word-piece, picking one, adding it and repeating, and why that can be sure but wrong.
**Outcomes:** AI6 · **Lesson:** Session 8 · **Narration:** about 2 minutes 55 seconds

### 1. Hook (14 s)
- **ON-SCREEN TEXT:** "Your phone can write."
- **NARRATION:** "Type one word on your phone. It suggests the next word. Tap it. Again. Again. Your phone is writing. A chatbot works the same way, but much bigger."
- **VISUAL:** `PhoneApp`: a keyboard with three suggestions; taps build a sentence word by word.

### 2. Show (95 s)

**Beat 1: words so far**
- **ON-SCREEN TEXT:** "The maize is …"
- **NARRATION:** "A chatbot reads the words so far. The maize is. Then it asks: what word usually comes next?"
- **VISUAL:** `NextWordBars`: the sentence on a line, a blinking gap after it.

**Beat 2: chances**
- **ON-SCREEN TEXT:** "ready 41% · dry 22% · green 15% · tall 12% · expensive 10%"
- **NARRATION:** "It gives every word a chance. Ready, forty-one percent. Dry, twenty-two. Green, fifteen. Tall, twelve. Expensive, ten. These are example numbers."
- **VISUAL:** `NextWordBars`: five bars grow to their sizes; numbers in blue.

**Beat 3: pick one**
- **ON-SCREEN TEXT:** "Pick → ready"
- **NARRATION:** "It picks one. Ready has the most chance, but it is not always picked. It is like pulling a paper from a cup where ready has more papers."
- **VISUAL:** a cup with ten slips (four "ready", two "dry", two "green", one "tall", one "expensive"); a hand pulls "ready".

**Beat 4: add and repeat**
- **ON-SCREEN TEXT:** "Words so far → chances → pick → add → repeat"
- **NARRATION:** "It adds the word. The maize is ready. Then it starts again. What comes after ready? For, to, now. Pick. Add. Repeat. One piece at a time, very fast, until the answer is finished."
- **VISUAL:** `NextWordBars`: new bars for "for", "to", "now"; then "harvest", "sell", "eat"; the sentence grows to "The maize is ready for harvest today."

**Beat 5: word-pieces**
- **ON-SCREEN TEXT:** "unripe = un + ripe"
- **NARRATION:** "To be exact, it uses pieces of words. Unripe may be two pieces: un, and ripe. For us, next word is close enough."
- **VISUAL:** the word splits into two coloured blocks.

**Beat 6: where the chances come from**
- **ON-SCREEN TEXT:** "Guess the next word · check · turn the dials"
- **NARRATION:** "Where do the chances come from? Training. It read a huge amount of text. It guessed the next word, checked the real one, and turned its billions of dials a little. The same loop as the bean price game."
- **VISUAL:** small inset of `TrainingLoop`; a flood of pages flowing into it.

**Beat 7: sure but wrong**
- **ON-SCREEN TEXT:** "Our meeting is on … Saturday ✗ (really Thursday)"
- **NARRATION:** "Now ask it: our co-op meeting is on? Saturday is common, so it may say Saturday. Our meeting is really on Thursday. It never saw our notice board. It picked a likely word, not a checked fact. And it sounds just as sure."
- **VISUAL:** `NextWordBars`: Saturday, Monday, Friday, Sunday; no bar for Thursday; "Saturday" is picked; a red ✗ and a notice board showing "Thursday".

**Beat 8: pictures too**
- **ON-SCREEN TEXT:** "Picture AI: hands, writing, shadows"
- **NARRATION:** "AI that makes pictures also learned from huge numbers of examples. It often gets hands, writing and shadows wrong."
- **VISUAL:** a cartoon picture with a hand of six fingers circled in red.

### 3. Try it (25 s)
- **ON-SCREEN TEXT:** "⏸ Type \"I\". Tap the middle word 10 times."
- **NARRATION:** "Pause the video. On your phone, type the word I. Tap the middle suggestion ten times. Do not send it. Read your sentence. Does it sound real? Is it true?"
- **VISUAL:** `PauseAndTry` with a phone keyboard; the middle suggestion highlighted.

### 4. Check (18 s)
- **ON-SCREEN TEXT:** "Why can a chatbot be sure but wrong?"
- **NARRATION:** "Why can a chatbot sound sure but still be wrong? A: it picks likely words, not checked facts. B: it wants to trick you. C: the internet was slow."
- **VISUAL:** `Quiz`:
  - **A: "Likely words, not checked facts" ✓**
  - B: "It wants to trick you"
  - C: "Slow internet"
- **Why:** "A. It does not lie and it does not check. It picks words that usually come next, so a wrong sentence sounds as smooth as a right one."

### 5. Recap (12 s)
- **ON-SCREEN TEXT:** "Chances → pick → add → repeat · Likely, not checked · AI guesses. You check."
- **NARRATION:** "A chatbot writes one piece at a time from chances. It picks likely words, not checked facts. AI guesses. You check."
- **VISUAL:** `Recap`.

### 6. Next (5 s)
- **ON-SCREEN TEXT:** "Next: Asking a chatbot well"
- **NARRATION:** "Next video: how to ask a chatbot a good question."
- **VISUAL:** `Closing`.

---

## 10.8 Asking a chatbot well

**Goal:** Learners turn a vague question into a clear one with the four parts: who I am, what I need, how simple, how long.
**Outcomes:** AI7 · **Lesson:** Session 9 · **Narration:** about 2 minutes 25 seconds

### 1. Hook (12 s)
- **ON-SCREEN TEXT:** "\"Tomato?\""
- **NARRATION:** "You meet the extension officer and say only: tomato? She cannot help you. A chatbot is the same. A clear question gets a useful answer."
- **VISUAL:** `AnalogyCard`: a farmer holding up one tomato; the officer shrugs.

### 2. Show (85 s)

**Beat 1: a vague question**
- **ON-SCREEN TEXT:** "tomato"
- **NARRATION:** "Here someone types just one word: tomato. The answer is long and general. History, recipes, how to grow it. Not about their problem."
- **VISUAL:** `MockChat` *(new)*: the one-word message; a long answer scrolls past; a red ✗.

**Beat 2: the four parts**
- **ON-SCREEN TEXT:** "Who I am · What I need · How simple · How long"
- **NARRATION:** "A good question has four parts. Who I am. What I need. How simple. How long."
- **VISUAL:** four boxes appear, each with an icon: a person, a leaf with a question mark, a child, a ruler.

**Beat 3: build it**
- **ON-SCREEN TEXT:** "I am a small farmer… · yellow edges, brown spots, 3 reasons? · like for a 12-year-old · 5 short sentences"
- **NARRATION:** "Who I am: I am a small farmer and I do not know science words. What I need: my tomato leaves have yellow edges and brown spots. What are three possible reasons? How simple: explain like for a twelve-year-old. How long: five short sentences or less."
- **VISUAL:** each part fills its box, then the four boxes slide together into one message in `MockChat`.

**Beat 4: a better answer**
- **ON-SCREEN TEXT:** "Same chatbot. Better question. Better answer."
- **NARRATION:** "Same chatbot. Better question. The answer is short, simple and about your leaves."
- **VISUAL:** `MockChat`: a short five-line answer appears; a green ✓.

**Beat 5: still check**
- **ON-SCREEN TEXT:** "Check with the extension officer"
- **NARRATION:** "Would you buy a chemical just because the chatbot said so? No. Take these ideas to the extension officer or agro-dealer, and follow the label."
- **VISUAL:** an arrow from the chat to an extension officer icon.

**Beat 6: ask again**
- **ON-SCREEN TEXT:** "Shorter · Friendlier · Simpler words · Translate"
- **NARRATION:** "A chatbot is a conversation. Ask again. Make it shorter. Make it friendlier. Use simpler words. Translate it into your language. Each time the answer improves."
- **VISUAL:** `MockChat`: follow-up messages; the answer shrinks and changes each time.

**Beat 7: drafts are yours**
- **ON-SCREEN TEXT:** "Check names, dates, times, numbers"
- **NARRATION:** "It can draft a notice for the co-op. But you check the names, dates, times and numbers. You are responsible for what you send."
- **VISUAL:** a draft notice; "Saturday 10 am" circled and ticked by a hand with a pen.

### 3. Try it (25 s)
- **ON-SCREEN TEXT:** "⏸ Make \"fertiliser\" a good question"
- **NARRATION:** "Pause the video. Someone typed only one word: fertiliser. Rewrite it with the four parts. Who are you? What do you need? How simple? How long?"
- **VISUAL:** `PauseAndTry`; four empty boxes beside the word "fertiliser".

### 4. Check (18 s)
- **ON-SCREEN TEXT:** "Which part is missing?"
- **NARRATION:** "Which part is missing from this question? I am a small maize farmer. When is the best time to add fertiliser? A: who I am. B: how long. C: what I need."
- **VISUAL:** `Quiz`:
  - A: "Who I am"
  - **B: "How long" ✓**
  - C: "What I need"
- **Why:** "B. It says who and what, but not how long the answer should be. Add: explain simply in four sentences."

### 5. Recap (12 s)
- **ON-SCREEN TEXT:** "Who · What · How simple · How long · Ask again · You check"
- **NARRATION:** "Ask with four parts: who, what, how simple, how long. Ask again to improve it. And check before you use it."
- **VISUAL:** `Recap`.

### 6. Next (5 s)
- **ON-SCREEN TEXT:** "Next: AI writes code; you check it"
- **NARRATION:** "Next video: a chatbot writes code, and you check it."
- **VISUAL:** `Closing`.

---

## 10.9 AI writes code; you check it

**Goal:** Learners read AI-written code, test it with normal and edge cases, find the zero-members crash and fix it.
**Outcomes:** AI8 · **Lesson:** Session 11 · **Narration:** about 3 minutes 25 seconds

The code and output are exactly the ones in Session 11 (run with Python 3.12). Show file names without folder paths.

### 1. Hook (14 s)
- **ON-SCREEN TEXT:** "Looks right. Is it right?"
- **NARRATION:** "A chatbot can write code in seconds. It usually looks right. But it writes code the same way it writes words: likely pieces, not checked. So you are the checker."
- **VISUAL:** `AnalogyCard`: a fast helper hands over a paper; a farmer with a magnifying glass.

### 2. Show (120 s)

**Beat 1: ask**
- **ON-SCREEN TEXT:** "Share bags of maize among members"
- **NARRATION:** "We ask: write a short Python function for a farmers' co-op. It shares bags of maize equally among the members, and says how many each gets and how many are left."
- **VISUAL:** `MockChat` *(new)*: the question; a Python function types in as the answer.

**Beat 2: read it**
- **ON-SCREEN TEXT:** "each = bags // members · left = bags % members"
- **NARRATION:** "Read before you run. The function is a recipe called share harvest. It needs bags and members. Each is bags divided into whole groups by members. Left is the remainder. Then it hands back both."
- **VISUAL:** `StepList` *(new)* next to the code: each line lights up with its plain meaning.

**Beat 3: expected answers first**
- **ON-SCREEN TEXT:** "50 bags, 4 members → 12 each, 2 left"
- **NARRATION:** "Before running, write what you expect. Fifty bags, four members: twelve each, two left. Twelve times four plus two is fifty. Good."
- **VISUAL:** a paper test table: Normal, Shares exactly, Empty harvest, Minus members, No members; the Expected column fills in.

**Beat 4: edge cases**
- **ON-SCREEN TEXT:** "Edge cases: 0 · empty · minus"
- **NARRATION:** "Normal tests check a good day. Edge tests check the strange days. Zero. Empty. Minus. Bugs hide at the edges."
- **VISUAL:** the three edge rows of the table glow orange.

**Beat 5: run the tests**
- **ON-SCREEN TEXT:** "(12, 2) ✓ · (2, 0) ✓ · (0, 0) ✓"
- **NARRATION:** "Run it. Fifty and four gives twelve and two. Right. Ten and five gives two and zero. Right. Zero bags gives zero and zero. Right."
- **VISUAL:** `TerminalDemo`: `python harvest.py`; three lines appear with green ticks in the Got column.

**Beat 6: a quiet bug**
- **ON-SCREEN TEXT:** "50, -4 → (-13, -2) ✗"
- **NARRATION:** "Fifty bags and minus four members gives minus thirteen and minus two. Nobody can get minus thirteen bags. It did not crash, so nobody notices. A quiet bug."
- **VISUAL:** `TerminalDemo`: `(-13, -2)` in red; a red ✗ in the table.

**Beat 7: the crash**
- **ON-SCREEN TEXT:** "ZeroDivisionError · line 4"
- **NARRATION:** "Fifty bags and zero members. It crashes. Read the last line first: zero division error. Then find the line: line four, each equals bags divided by members. You cannot share among nobody."
- **VISUAL:** `TerminalDemo`: the traceback; an arrow points from the last line to line 4 in the code.

**Beat 8: fix it**
- **ON-SCREEN TEXT:** "if members <= 0:"
- **NARRATION:** "Fix it. Check before you divide. If members is zero or less, say: nobody to share with, all bags stay in the store. Also check that bags are not less than zero."
- **VISUAL:** the code panel; the two `if` checks type in above the division, highlighted in green.

**Beat 9: run all the tests again**
- **ON-SCREEN TEXT:** "All tests again ✓"
- **NARRATION:** "Now run all the tests again, not only the broken one. A fix can break something that worked. Normal tests still pass. The edges give a message, not a crash."
- **VISUAL:** `TerminalDemo`: the full new output; every row of the table gets a green ✓.

**Beat 10: the safety rule**
- **ON-SCREEN TEXT:** "Never run code you don't understand."
- **NARRATION:** "And one rule above all. Never run code you do not understand. If it deletes, sends, downloads, or asks for a password, PIN or code, stop."
- **VISUAL:** the sentence in large brown text; small icons of a bin, an envelope and a key, each crossed in red.

### 3. Try it (30 s)
- **ON-SCREEN TEXT:** "⏸ fee = amount * 0.3 · 1000 → ?"
- **NARRATION:** "Pause the video. A chatbot wrote this for a three percent fee: amount times zero point three. Work out by hand what the fee on one thousand should be. Then work out what this code gives. Are they the same?"
- **VISUAL:** `PauseAndTry`; the fee function on a code panel.

### 4. Check (18 s)
- **ON-SCREEN TEXT:** "Why write the expected answer BEFORE running?"
- **NARRATION:** "Why do we write the expected answer before running the test? A: so we can see a wrong answer even when nothing crashes. B: because Python needs it. C: to make the code faster."
- **VISUAL:** `Quiz`:
  - **A: "To catch wrong answers that don't crash" ✓**
  - B: "Python needs it"
  - C: "Faster code"
- **Why:** "A. The fee code gives three hundred, not thirty. It runs without a crash. Only your expected answer shows it is wrong. Three percent is zero point zero three, not zero point three."

### 5. Recap (12 s)
- **ON-SCREEN TEXT:** "Read · Trace · Test (0, empty, minus) · Fix · Test all again"
- **NARRATION:** "Read it. Trace it by hand. Test with normal cases and edges: zero, empty, minus. Fix it, then test everything again."
- **VISUAL:** `Recap`.

### 6. Next (5 s)
- **ON-SCREEN TEXT:** "Next: Staying safe with AI"
- **NARRATION:** "Next video: staying safe with AI."
- **VISUAL:** `Closing`.

---

## 10.10 Staying safe with AI

**Goal:** Learners check important answers, never type private details, and handle fake voices and photos with Stop, Check, Call back, Code word.
**Outcomes:** AI9 · **Lesson:** Sessions 10 and 12 · **Narration:** about 3 minutes 15 seconds

### 1. Hook (14 s)
- **ON-SCREEN TEXT:** "Sounds like your nephew. Is it?"
- **NARRATION:** "A voice note from a new number. It sounds exactly like your nephew. He says: I am in trouble, send money now, do not tell Mum. What do you do?"
- **VISUAL:** `PhoneApp`: an incoming voice note with a waveform; a worried face.

### 2. Show (95 s)

**Beat 1: the more important, the more you check**
- **ON-SCREEN TEXT:** "Low · Medium · HIGH: medicine, chemicals, money, law"
- **NARRATION:** "First, answers. A chatbot can be sure and wrong. Names for your shop? Use them freely. Medicine, animal medicine, chemicals, money, loans or the law? Always check with an expert or an official source."
- **VISUAL:** a three-step ladder; the top step glows red with icons for medicine, a chemical bottle, money and a law book.

**Beat 2: the notice board rule**
- **ON-SCREEN TEXT:** "Would you write it on the market notice board?"
- **NARRATION:** "Second, privacy. What you type leaves your phone and goes to a company's computers. So ask: would I write this on the market notice board? If not, do not type it."
- **VISUAL:** text flies from a phone to a distant building; then a notice board at the market.

**Beat 3: quiz: safe or never?**
- **ON-SCREEN TEXT:** "PIN ✗ · Password ✗ · SMS code ✗ · ID number ✗ · Sick leaf photo ✓ · \"Explain a spreadsheet\" ✓"
- **NARRATION:** "Never type passwords, PINs, the code from an SMS, ID numbers, bank details, other people's details, health details, or work secrets. Safe: general questions, ideas, translations, and a photo of a leaf with no people in it."
- **VISUAL:** `MockChat` *(new)*: cards slide toward the chat box; private ones bounce off with a red ✗; safe ones go in with a green ✓.

**Beat 4: use blanks**
- **ON-SCREEN TEXT:** "Name: ______"
- **NARRATION:** "Need a letter? Ask for a template with blanks. Then fill in your own details on paper or on your own phone."
- **VISUAL:** a letter with blank lines; a pen fills them in away from the chat.

**Beat 5: deepfakes**
- **ON-SCREEN TEXT:** "Deepfake = fake voice, photo or video"
- **NARRATION:** "AI can make fake voices, photos and videos that look and sound real. A few seconds of a voice note can be enough. This is called a deepfake. It is like a mask of someone you trust."
- **VISUAL:** a face and a mask that matches it; a waveform copied from one phone to another.

**Beat 6: warning signs**
- **ON-SCREEN TEXT:** "Hurry · Secret · Money, PIN, code · New number · Too good to be true"
- **NARRATION:** "Watch for the warning signs. Hurry. Secret. Money, a PIN or a code. A new number. Too good to be true. In photos, look at hands, writing and shadows."
- **VISUAL:** `Points`; each sign appears with a red flag icon.

**Beat 7: the four steps**
- **ON-SCREEN TEXT:** "STOP · CHECK · CALL BACK · CODE WORD"
- **NARRATION:** "Then use four steps. Stop. Do not hurry. Check. Is something strange? Call back. Hang up and call the person on the number you already saved. Code word. Agree a secret family word. The real person knows it."
- **VISUAL:** `ChecklistTicker` ticks the four steps one by one.

**Beat 8: honest people don't ask**
- **ON-SCREEN TEXT:** "No bank asks for your PIN or SMS code."
- **NARRATION:** "Remember: a bank, a mobile money company or a government office does not ask for your PIN or your SMS code. A real relative can wait two minutes while you call back."
- **VISUAL:** a bank building with a speech bubble "PIN?" crossed in red.

### 3. Try it (25 s)
- **ON-SCREEN TEXT:** "⏸ Choose your family code word"
- **NARRATION:** "Pause the video. Think of a family code word, something a stranger could not guess. Do not write it where others can see it. Tell your family about it this week."
- **VISUAL:** `PauseAndTry`; a padlock and a family of four.

### 4. Check (18 s)
- **ON-SCREEN TEXT:** "\"The bank\" calls and asks for the code from your SMS."
- **NARRATION:** "A video call from the bank. The person asks you to read the code from your SMS. What do you do? A: read the code quickly. B: hang up and call the bank's official number. C: send a photo of your bank card instead."
- **VISUAL:** `Quiz`:
  - A: "Read the code"
  - **B: "Hang up, call the official number" ✓**
  - C: "Send a card photo"
- **Why:** "B. Banks do not ask for SMS codes. Hang up and call back on the official number you already know."

### 5. Recap (12 s)
- **ON-SCREEN TEXT:** "Check important answers · Never type private things · Stop, Check, Call back, Code word"
- **NARRATION:** "Check important answers with a person who knows. Never type private things. And for strange calls: stop, check, call back, code word."
- **VISUAL:** `Recap`.

### 6. Next (5 s)
- **ON-SCREEN TEXT:** "Next topic: Speed and Big O"
- **NARRATION:** "That is the end of AI and Algorithms. Next topic: making code fast."
- **VISUAL:** `Closing`.
