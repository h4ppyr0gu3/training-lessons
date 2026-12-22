# Topic 11 Video Scripts: Speed and Big O

Scripts for videos 11.1 to 11.11 (see "### 11 · Advanced Programming: Speed and Big O" in [LEARNING-PLAN.md](../../LEARNING-PLAN.md)). Each video follows the lesson shape: Hook, Show, Try it, Check, Recap, Next.

**How to read these scripts**

- **ON-SCREEN TEXT** goes in `i18n/<lang>.json`. Keep it short and large. Text is brown, numbers are blue, right is green ✓, wrong is red ✗.
- **NARRATION** is for the text-to-speech voice first, then a human voice per language. It is written the way it should be spoken: "big O of n squared", "fifty thousand", "zero point one seven seconds". About 130 words per minute.
- **VISUAL** names the Remotion component. Components from the plan's Components table: `TitleCard`, `AnalogyCard`, `Points`, `Closing`, `PauseAndTry`, `Quiz`, `Recap`, `GrowthRace`, `DoublingGrains`, `HalvingCards`, `NestedLoopGrid`, `HalvingSearch`, `SortRace`, `CallTree`, `TerminalDemo`, `DbTable`, `SqlQuery`, `MockWindow`, `ScreenRecording`. New components are marked **(new)** and described the first time they appear.
- **Timings** shown in the videos are the same "on our test laptop" numbers as the lesson plans. Always say "on our test laptop" once per video when seconds appear. Steps and answers (counts, duplicates, totals) are the same on every laptop.
- Code on screen is copied exactly from the [Speed Lab Code](../handouts/speed-lab-code.md) handout.

**Recurring pictures from Topic 0.** The `GrowthRace` chart has the four runners from Basic Maths session 6: a **tortoise** (log n), a person **walking** (n), a person **running** (n²) and a **rocket** (2ⁿ). In this topic we add a person **standing still** (1) and a **fast walker** (n log n). Use the same drawings and colours in every video.

**New components used in this topic**

| Component | What it shows |
|---|---|
| `CodeStepper` (new) | A code panel. The current line glows; a big blue step counter on the right ticks up each time the marked line runs. Can show a second, faint "hidden loop" arrow around a word like `in` |
| `BigOCards` (new) | Six cards in a row, O(1) to O(2ⁿ), each with a farm picture, its runner and a small curve. A card can flip, grow or slide onto the `GrowthRace` chart |
| `HashBins` (new) | Ten labelled bins (0 to 9). Slips fly from a pile into the bin of their last digit; a lookup arrow goes straight to one bin |
| `BookIndex` (new) | A book whose pages flip one by one (scan) next to the same book opened at its index, with an arrow jumping to one page (search) |
| `QueueChain` (new) | Five people in a line; a question bubble passes forward, the answers "0", "1", "2"… pass back |

---

## 11.1 Why speed changes with size

**Goal:** Learners see that the same job can be instant with 10 records and painfully slow with a million, because what matters is how the work grows when the data grows.
**Outcomes:** AV1 (and a first look at AV2). **Shown in:** session 1. **Narration:** about 2 minutes 50 seconds (plus the "Try it" pause).

### Hook (12 s)

- **ON-SCREEN TEXT:** 40 members → 50,000 members
- **NARRATION:** Last year our co-op had forty members. The treasurer read the whole book on a Sunday afternoon. Now the co-op has joined a union. Fifty thousand members. Can she still read them all on a Sunday?
- **VISUAL:** `AnalogyCard`: a treasurer with one thin book; the book multiplies into a tall stack that reaches the ceiling.

### Show (85 s)

**Beat 1: small data hides everything**
- **ON-SCREEN TEXT:** 10 records: all instant
- **NARRATION:** Here are three ways to do a job on ten records. Way one. Way two. Way three. All three finish at once. With small data, every method looks good.
- **VISUAL:** Three lanes, each with a progress bar and a stopwatch. All three bars fill instantly; three green ✓.

**Beat 2: big data shows the difference**
- **ON-SCREEN TEXT:** 1,000,000 records
- **NARRATION:** Now give the same three ways one million records. Way one finishes. Way two finishes after a short wait. Way three is still running. And running. Same computer. Same data. Different method.
- **VISUAL:** Same lanes. Bar one fills fast, bar two fills slowly, bar three crawls; its stopwatch keeps ticking with a spinning wait cursor.

**Beat 3: we ask a different question**
- **ON-SCREEN TEXT:** Data doubles → work?
- **NARRATION:** So we don't ask, how many seconds? Seconds change from laptop to laptop. We ask: when the data doubles, what happens to the work? Does it stay the same? Does it double? Does it grow four times?
- **VISUAL:** A pile of 10 sacks doubles to 20. Three question marks over three cups of beans.

**Beat 4: you already know this race**
- **ON-SCREEN TEXT:** The growth race
- **NARRATION:** You already know this from Basic Maths. Remember the growth race? The tortoise, log n, hardly moves. Walking, n, goes steadily. Running, n squared, speeds away. And the rocket, two to the power n, shoots off the chart.
- **VISUAL:** `GrowthRace` from video 0.10, the four runners racing up the chart.

**Beat 5: what it means in seconds**
- **ON-SCREEN TEXT:** 1 second vs 11½ days
- **NARRATION:** Let us pretend the computer does one million steps every second. A walking method on a million records takes one second. A running method, n squared, takes about eleven and a half days. That is why a program that was fine at the start can become painfully slow.
- **VISUAL:** Two clocks. The "n" clock ticks once. The "n²" clock spins; a calendar flips through 11 pages and stops halfway through the 12th.

**Beat 6: the good news**
- **ON-SCREEN TEXT:** Better method → fast again
- **NARRATION:** The good news: a better method fixes it. At the end of this topic, you will take a duplicate finder that needs thirty seconds on our test laptop, and make it finish in about one hundredth of a second.
- **VISUAL:** `TerminalDemo`: `Time: 30.2 seconds` in red, then `Time: 0.011 seconds` in green.

### Try it (20 s)

- **ON-SCREEN TEXT:** ⏸ Pause. Name 3 jobs: same / double / much worse
- **NARRATION:** Pause the video. Think of three jobs from your farm or market. One that takes the same time however big it is, like opening the gate. One that doubles when the size doubles, like milking each cow. And one that gets much worse, like introducing every wedding guest to every other guest.
- **VISUAL:** `PauseAndTry` with a countdown ring; three small icons: gate, cow, wedding crowd.

### Check (18 s)

- **ON-SCREEN TEXT:** Why don't we measure cost only in seconds?
- **NARRATION:** Why don't we measure cost only in seconds? A: seconds are too short. B: seconds change from laptop to laptop, but how the work grows stays the same. C: computers have no clocks.
- **Answers:** A. Seconds are too short ✗ · **B. Seconds change; the growth stays the same ✓** · C. Computers have no clocks ✗
- **Why:** A fast laptop and a slow laptop give different seconds, but the same growth shape.
- **VISUAL:** `Quiz` with a 5-second countdown; B turns green.

### Recap (10 s)

- **ON-SCREEN TEXT:** 1. Small data hides slow methods · 2. Ask: data doubles → work? · 3. It's the growth race
- **NARRATION:** Small data hides slow methods. Always ask: when the data doubles, what happens to the work? It is the growth race from Basic Maths.
- **VISUAL:** `Recap` card with three points.

### Next (5 s)

- **ON-SCREEN TEXT:** Next: Counting steps
- **NARRATION:** Next video: counting steps.
- **VISUAL:** `Closing`.

---

## 11.2 Counting steps

**Goal:** Learners count the steps in a simple loop and a loop inside a loop, and see what happens to the steps when the data doubles.
**Outcomes:** AV1. **Shown in:** session 1. **Narration:** about 2 minutes 20 seconds (plus the "Try it" pause).

### Hook (12 s)

- **ON-SCREEN TEXT:** One bean = one step
- **NARRATION:** At the co-op desk, every time the clerk looks at one slip, she drops one bean in a cup. At the end, we count the beans. The beans are the cost of the job.
- **VISUAL:** `AnalogyCard`: a clerk, a pile of slips, a cup filling with beans, one bean per slip.

### Show (90 s)

**Beat 1: what is a step**
- **ON-SCREEN TEXT:** Step = one small piece of work
- **NARRATION:** A step is one small piece of work. Look at one slip. Compare two numbers. Add one number. We count steps, not seconds, because steps are the same on every laptop.
- **VISUAL:** Three tiny icons appear: an eye on a slip, two numbers with "=", a "+1".

**Beat 2: one loop**
- **ON-SCREEN TEXT:** 10 sacks → 10 steps
- **NARRATION:** Here is a loop that adds up the sacks. It looks at every sack once. Ten sacks, ten steps. Watch the counter.
- **VISUAL:** `CodeStepper` **(new)** with `total_sacks` from `count_steps.py`. The line `steps = steps + 1` glows ten times; the blue counter goes 1 to 10.

**Beat 3: double the sacks**
- **ON-SCREEN TEXT:** 20 sacks → 20 steps
- **NARRATION:** Double the sacks to twenty. Twenty steps. Double the data, double the work. This is our walking runner, n.
- **VISUAL:** The sack row doubles; the counter runs to 20. A small "walking" runner icon appears beside it.

**Beat 4: a loop inside a loop**
- **ON-SCREEN TEXT:** 10 × 10 = 100
- **NARRATION:** Now a loop inside a loop. For every sack, we look at every sack again. Ten sacks: for each one, ten looks. Ten times ten. One hundred steps.
- **VISUAL:** `CodeStepper` with `compare_every_pair`. The outer line glows once, the inner line flickers ten times, repeated; the counter races to 100.

**Beat 5: double again**
- **ON-SCREEN TEXT:** 20 × 20 = 400 (×4)
- **NARRATION:** Double the sacks to twenty. Twenty times twenty is four hundred. The data doubled, but the work grew four times. Two times two is four. This is our running runner, n squared.
- **VISUAL:** 100 jumps to 400; a blue "×4" badge pops. A "running" runner icon appears.

**Beat 6: take the top sack**
- **ON-SCREEN TEXT:** Top sack: always 1 step
- **NARRATION:** And taking the top sack? One step. Ten sacks or a million sacks, still one step.
- **VISUAL:** A hand lifts the top sack; the counter shows 1 for piles of 10, 20 and 1,000,000.

**Beat 7: the computer agrees**
- **ON-SCREEN TEXT:** python count_steps.py
- **NARRATION:** Now we run count steps dot p y in the terminal, like in Programming session six. Ten: one, ten, one hundred. Twenty: one, twenty, four hundred. Forty: one, forty, one thousand six hundred. The same as our beans.
- **VISUAL:** `TerminalDemo`: `cd speed-lab`, then `python count_steps.py`; the four output lines appear one by one; the numbers 1 / 10 / 100 and 1 / 20 / 400 light up blue.

### Try it (25 s)

- **ON-SCREEN TEXT:** ⏸ Pause. n = 5, a loop inside a loop. How many steps?
- **NARRATION:** Pause the video. Here is a loop inside a loop over five items. How many steps? Use beans, or your fingers.
- **VISUAL:** `PauseAndTry` with the code `for x in items:` / `    for y in items:` / `        steps = steps + 1` and five beans. After the pause, 5 × 5 = 25 appears in green.

### Check (18 s)

- **ON-SCREEN TEXT:** 10 records → 100 steps. 20 records → 400 steps. 40 records → ?
- **NARRATION:** A method takes one hundred steps for ten records, and four hundred steps for twenty. How many for forty? A: eight hundred. B: one thousand six hundred. C: four hundred.
- **Answers:** A. 800 ✗ · **B. 1,600 ✓** · C. 400 ✗
- **Why:** It grows four times each time the data doubles: 400 × 4 = 1,600. That is n squared.
- **VISUAL:** `Quiz`; B turns green; "×4" arrows between 100 → 400 → 1,600.

### Recap (10 s)

- **ON-SCREEN TEXT:** 1. Count steps, not seconds · 2. One loop: ×2 · 3. Loop in a loop: ×4
- **NARRATION:** Count steps, not seconds. One loop: double the data, double the steps. A loop inside a loop: double the data, four times the steps.
- **VISUAL:** `Recap`.

### Next (5 s)

- **ON-SCREEN TEXT:** Next: Big O in plain words
- **NARRATION:** Next video: Big O in plain words.
- **VISUAL:** `Closing`.

---

## 11.3 Big O in plain words

**Goal:** Learners name the six common growth shapes, each with a farm picture, and put them in order.
**Outcomes:** AV2, AV1. **Shown in:** session 2. **Narration:** about 2 minutes 55 seconds (plus the "Try it" pause).

### Hook (12 s)

- **ON-SCREEN TEXT:** Big O = a nickname
- **NARRATION:** At the market, people have nicknames. You don't need a long story about the person; the nickname tells you who they are. Big O is a nickname for how the work grows.
- **VISUAL:** `AnalogyCard`: market stall holders with name badges; one badge flips to show "O(n)".

### Show (90 s)

**Beat 1: what the letters mean**
- **ON-SCREEN TEXT:** O = order · n = how many
- **NARRATION:** O is for order. n just means how many: how many sacks, members, records. Big O is not seconds. It is the shape of the growth.
- **VISUAL:** "O" and "n" drop in; a pile of sacks labelled "n".

**Beat 2: big O of one**
- **ON-SCREEN TEXT:** O(1) · take the top sack
- **NARRATION:** Big O of one. Take the top sack. Ten sacks or ten thousand sacks: one step. This runner stands still.
- **VISUAL:** `BigOCards` **(new)**: card 1 grows; a hand lifts the top sack; a flat line on a small chart.

**Beat 3: big O of log n**
- **ON-SCREEN TEXT:** O(log n) · halving search
- **NARRATION:** Big O of log n. Halving search, like guess my number. One thousand sacks: about ten looks. A million sacks: about twenty. Double the data, just one more step. This is the tortoise.
- **VISUAL:** Card 2; `HalvingCards` shows a line of sacks halving; the tortoise appears.

**Beat 4: big O of n**
- **ON-SCREEN TEXT:** O(n) · check every sack once
- **NARRATION:** Big O of n. Check every sack once, like counting goats through the gate. Double the goats, double the work. This is walking.
- **VISUAL:** Card 3; goats pass a gate one by one with a counter; the walker appears.

**Beat 5: big O of n log n**
- **ON-SCREEN TEXT:** O(n log n) · good sorting
- **NARRATION:** Big O of n log n. Good sorting. Split the baskets in halves, sort them, and merge two queues into one. A bit more than n, much less than n squared. Python's sorted works like this.
- **VISUAL:** Card 4; two short sorted queues of baskets merge into one; the fast walker appears.

**Beat 6: big O of n squared**
- **ON-SCREEN TEXT:** O(n²) · compare every member with every other
- **NARRATION:** Big O of n squared. Compare every member with every other member, like everyone shaking hands at the meeting. Double the members, four times the work. This is running.
- **VISUAL:** Card 5; people in a circle, lines join every pair; the runner appears.

**Beat 7: big O of two to the n**
- **ON-SCREEN TEXT:** O(2ⁿ) · try every combination
- **NARRATION:** Big O of two to the power n. Try every combination: which goats do I take to market, yes or no for each goat? One more goat doubles the work. Ten goats: one thousand and twenty four choices. This is the rocket, the most dangerous one.
- **VISUAL:** Card 6; a yes/no tree splits again and again; `DoublingGrains` beans overflow; the rocket launches.

**Beat 8: the race in numbers**
- **ON-SCREEN TEXT:** 1,000,000 records: 1 second vs 11½ days
- **NARRATION:** Pretend the computer does a million steps a second. With a million records, big O of n takes one second. Big O of n log n, about twenty seconds. Big O of n squared, about eleven and a half days. Big O of two to the n, impossible.
- **VISUAL:** All six cards slide onto the `GrowthRace` chart as six curves, ordered from flat to steep; the n = 1,000,000 row of the session 2 table appears under them.

### Try it (25 s)

- **ON-SCREEN TEXT:** ⏸ Pause. Put in order, slowest-growing first
- **NARRATION:** Pause the video. Put these four in order, from the slowest-growing to the fastest-growing: n squared, one, n, log n.
- **VISUAL:** `PauseAndTry`: four shuffled cards O(n²), O(1), O(n), O(log n). After the pause they slide into order: O(1), O(log n), O(n), O(n²).

### Check (18 s)

- **ON-SCREEN TEXT:** O(n²) took 1 second for 1,000 records. 2,000 records?
- **NARRATION:** A big O of n squared program took one second for one thousand records. The data grows to two thousand. About how long now? A: two seconds. B: four seconds. C: one second.
- **Answers:** A. 2 seconds ✗ · **B. 4 seconds ✓** · C. 1 second ✗
- **Why:** The data doubled, and n squared grows two times two: four times.
- **VISUAL:** `Quiz`; B turns green; a 2 × 2 square of four blocks appears.

### Recap (10 s)

- **ON-SCREEN TEXT:** 1. Big O = shape, not seconds · 2. O(1) → O(log n) → O(n) → O(n log n) → O(n²) → O(2ⁿ) · 3. Picture first, symbol second
- **NARRATION:** Big O is the shape of growth, not seconds. From best to worst: one, log n, n, n log n, n squared, two to the n. Remember the farm picture first.
- **VISUAL:** `Recap` with the six cards in a small row.

### Next (5 s)

- **ON-SCREEN TEXT:** Next: Loops inside loops
- **NARRATION:** Next video: loops inside loops.
- **VISUAL:** `Closing`.

---

## 11.4 Loops inside loops

**Goal:** Learners see that comparing every item with every item fills an n × n grid, so doubling n makes four times the work.
**Outcomes:** AV3, AV2. **Shown in:** session 3. **Narration:** about 2 minutes 10 seconds (plus the "Try it" pause).

### Hook (12 s)

- **ON-SCREEN TEXT:** Who grows maize AND keeps goats?
- **NARRATION:** The co-op has a list of maize growers and a list of goat keepers. Who is on both lists? Let us find out the simple way, and count the work.
- **VISUAL:** `AnalogyCard`: two lists side by side, one with a maize icon, one with a goat icon.

### Show (85 s)

**Beat 1: the grid**
- **ON-SCREEN TEXT:** 6 × 6 = 36 checks
- **NARRATION:** Take the first maize grower. Check her against every goat keeper. Then the second maize grower, against every goat keeper again. Each check fills one box. Six by six. Thirty six boxes.
- **VISUAL:** `NestedLoopGrid`: six names down the side, six across the top; boxes fill row by row; a counter reaches 36.

**Beat 2: double the lists**
- **ON-SCREEN TEXT:** 12 × 12 = 144 (×4)
- **NARRATION:** Now both lists double to twelve. The grid is twelve by twelve. One hundred and forty four boxes. The lists doubled, but the grid is four times bigger.
- **VISUAL:** The grid grows to 12 × 12; the old 6 × 6 is shown as one quarter, then three more quarters fill. "×4" badge.

**Beat 3: the code**
- **ON-SCREEN TEXT:** A loop inside a loop
- **NARRATION:** In code, it looks like this. For each maize grower, for each goat keeper, check if they are the same. A loop inside a loop over the lists. That is big O of n squared.
- **VISUAL:** `CodeStepper` with `both_nested` from `nested_and_hidden.py`. The outer `for` lights one row of the grid; the inner `for` sweeps across it.

**Beat 4: the timings**
- **ON-SCREEN TEXT:** 2,000 → 4,000: 0.07 s → 0.26 s
- **NARRATION:** Here are the real times on our test laptop. Two thousand members on each list: about seven hundredths of a second. Four thousand: about twenty six hundredths. The data doubled. The time went up nearly four times.
- **VISUAL:** `TerminalDemo` running `python nested_and_hidden.py`; the `both_nested` lines highlight: `0.0707 s` and `0.2601 s`. An arrow labelled "×4" joins them.

**Beat 5: same answer, faster road**
- **ON-SCREEN TEXT:** Same answer: 405 found
- **NARRATION:** The fast set version finds the same four hundred and five members, and it only doubles. We learn how in a later video. First: correct. Then: fast.
- **VISUAL:** The `both_set` line glows: `405 found in 0.0004 s`. Green ✓ next to "405" on both lines.

### Try it (25 s)

- **ON-SCREEN TEXT:** ⏸ Pause. Two lists of 8. How many checks?
- **NARRATION:** Pause the video. Two lists with eight names each. You check every name on the first list against every name on the second. How many checks?
- **VISUAL:** `PauseAndTry` with an empty 8 × 8 grid. After the pause it fills: 8 × 8 = 64.

### Check (18 s)

- **ON-SCREEN TEXT:** `for a in members:` / `for b in members:` · Big O?
- **NARRATION:** For a in members, and inside it, for b in members. What is the big O? A: big O of n. B: big O of n squared. C: big O of one.
- **Answers:** A. O(n) ✗ · **B. O(n²) ✓** · C. O(1) ✗
- **Why:** A loop inside a loop over the same list fills an n by n grid.
- **VISUAL:** `Quiz`; B turns green; the grid flashes.

### Recap (10 s)

- **ON-SCREEN TEXT:** 1. Loop in a loop = a grid · 2. Double n → ×4 · 3. Correct first, then fast
- **NARRATION:** A loop inside a loop fills a grid. Double the data, four times the work. And always check the fast way gives the same answer.
- **VISUAL:** `Recap`.

### Next (5 s)

- **ON-SCREEN TEXT:** Next: Hidden loops
- **NARRATION:** Next video: hidden loops. Some loops you cannot see.
- **VISUAL:** `Closing`.

---

## 11.5 Hidden loops

**Goal:** Learners spot loops hidden inside `in` on a list, `list.index()` and a database query inside a loop (the N+1 problem).
**Outcomes:** AV3. **Shown in:** session 3 (and the N+1 part again in session 7). **Narration:** about 3 minutes 5 seconds (plus the "Try it" pause).

### Hook (12 s)

- **ON-SCREEN TEXT:** Is this phone number in the pile?
- **NARRATION:** Here is a pile of two hundred slips with phone numbers. Is zero seven one two, three four five, six seven eight in the pile? How will you find out?
- **VISUAL:** `AnalogyCard`: an untidy pile of 200 slips; one phone number on a sign above it.

### Show (95 s)

**Beat 1: the walk**
- **ON-SCREEN TEXT:** Slip… by slip… by slip
- **NARRATION:** You look at the first slip. Not it. The second. Not it. Slip after slip. That walk along the pile is a loop.
- **VISUAL:** A hand turns slips one by one; a step counter ticks.

**Beat 2: in on a list is a walk**
- **ON-SCREEN TEXT:** `in` on a list = a walk
- **NARRATION:** In Python, if phone in seen phones looks like one small line. But when seen phones is a list, Python does exactly what you did. It walks the list, one by one. The loop is hidden inside the little word in.
- **VISUAL:** `CodeStepper` with `if m in goats:`. A faint second loop arrow draws itself around the word `in` and lights up as a loop.

**Beat 3: hidden loop inside a loop**
- **ON-SCREEN TEXT:** Hidden loop inside a loop = O(n²)
- **NARRATION:** Now put that line inside a for loop over all the members. For every member, a walk along the whole list. A loop inside a loop. Big O of n squared. It just doesn't look like one.
- **VISUAL:** The outer `for m in maize:` loop arrow appears; the hidden arrow inside it spins once per member; `NestedLoopGrid` fills behind the code.

**Beat 4: index is a walk too**
- **ON-SCREEN TEXT:** `crops.index(crop)` = a walk
- **NARRATION:** The same with index. Crops dot index tells you where a crop is in the list. To find it, Python walks the list. Inside a loop over twenty thousand sales, on our test laptop it took about one and a half seconds. With a dictionary, about one thousandth of a second. Same total.
- **VISUAL:** `TerminalDemo` running `python hidden_index.py`: `with list.index(): 5990000 1.437 s` then `with a dictionary: 5990000 0.0013 s`. Both totals glow green.

**Beat 5: the clerk and the records office**
- **ON-SCREEN TEXT:** 1 query per member = N + 1 trips
- **NARRATION:** One more hidden loop. The clerk needs the total paid by ten members. The records office is at the far end of the building. She walks there for member one, and back. Then for member two. Ten walks, plus one walk at the start to get the list. N plus one.
- **VISUAL:** A clerk walks back and forth along a corridor; a counter shows 1, 2, … 10, then "+1".

**Beat 6: the database is the office**
- **ON-SCREEN TEXT:** 50,000 members → 50,000 trips
- **NARRATION:** A database is like that office. Every query is a walk. A query inside a loop over fifty thousand members is fifty thousand walks. If each walk over a network costs just two thousandths of a second, that is one hundred seconds of waiting. The good way: walk once and say, give me all the totals, please.
- **VISUAL:** `SqlQuery`: the per-member query repeats in a blur; then one `GROUP BY member_no` query goes once and the clerk returns with a full sheet.

### Try it (25 s)

- **ON-SCREEN TEXT:** ⏸ Pause. Find the hidden loop
- **NARRATION:** Pause the video. Here are three lines of code. Point at the hidden loop. Old phones list is a list.
- **VISUAL:** `PauseAndTry` with `for p in new_phones:` / `    if p in old_phones_list:` / `        print(p)`. After the pause the word `in` is circled with a red loop arrow.

### Check (18 s)

- **ON-SCREEN TEXT:** Why is `names.index(x)` inside a loop slow?
- **NARRATION:** Why is names dot index of x slow when it is inside a loop? A: index walks the list to find x, so there is a loop inside the loop. B: index is always one step. C: the names are too long.
- **Answers:** **A. It walks the list: a hidden loop ✓** · B. It is one step ✗ · C. The names are too long ✗
- **Why:** To say where x is, Python must look through the list until it finds it.
- **VISUAL:** `Quiz`; A turns green.

### Recap (10 s)

- **ON-SCREEN TEXT:** 1. `in` on a list is a walk · 2. `.index()` is a walk · 3. No queries inside loops
- **NARRATION:** In on a list is a walk. Index is a walk. A query inside a loop is many walks to the database. Inside another loop, they make big O of n squared.
- **VISUAL:** `Recap`.

### Next (5 s)

- **ON-SCREEN TEXT:** Next: Binary search
- **NARRATION:** Next video: binary search, the halving game on a computer.
- **VISUAL:** `Closing`.

---

## 11.6 Binary search

**Goal:** Learners see how binary search finds an item in a sorted list by halving, needing about 10 looks for 1,000 items and about 20 for a million.
**Outcomes:** AV4, AV2. **Shown in:** session 4. **Narration:** about 2 minutes 40 seconds (plus the "Try it" pause).

### Hook (12 s)

- **ON-SCREEN TEXT:** Guess my number: 1 to 1,000
- **NARRATION:** Remember guess my number from Basic Maths? I think of a number from one to one thousand. You always guess the middle. Ten guesses are always enough.
- **VISUAL:** `HalvingCards` from video 0.9: 1,000 cards halve until one is left; the step counter stops at 10.

### Show (90 s)

**Beat 1: a mixed pile**
- **ON-SCREEN TEXT:** Mixed pile: look at every sack
- **NARRATION:** Here are thirty one sacks in a mixed pile. Find sack forty six. There is no clever way. Look at sack after sack. If it is the last one, that is thirty one looks. This is linear search. Big O of n.
- **VISUAL:** 31 sacks in a jumble; a hand checks them one by one; a step counter runs.

**Beat 2: a sorted line**
- **ON-SCREEN TEXT:** Sorted line: look at the middle
- **NARRATION:** Now the same sacks hang on a line, in order, smallest on the left. Look at the middle sack. It is thirty two. Forty six is bigger, so it must be on the right. Throw away the whole left half.
- **VISUAL:** `HalvingSearch`: 31 sacks numbered 2 to 62 on a string; the middle (32) lights up; the left half and the middle fade.

**Beat 3: halve again**
- **ON-SCREEN TEXT:** 32 → 48 → 40 → 44 → 46 ✓
- **NARRATION:** The middle of what is left is forty eight. Too big: throw away the right. Then forty. Too small. Then forty four. Too small. Then forty six. Found! Five looks for thirty one sacks.
- **VISUAL:** Each middle sack lights up in turn; the halves fade; the counter shows 5; sack 46 turns green.

**Beat 4: why it is so fast**
- **ON-SCREEN TEXT:** 1,000 → 10 looks · 1,000,000 → 20 looks
- **NARRATION:** Each look throws away half. One thousand sacks: ten looks. A million sacks: twenty looks. Double the sacks, just one more look. This is the tortoise from the growth race. Big O of log n.
- **VISUAL:** `GrowthRace`: the tortoise line stays almost flat while the n line climbs.

**Beat 5: the rule**
- **ON-SCREEN TEXT:** The list must be SORTED
- **NARRATION:** But there is one rule. The line must be sorted. In a mixed pile, the middle sack tells you nothing.
- **VISUAL:** The line shuffles; the middle sack lights up with a big red ✗ and a question mark.

**Beat 6: the race on the laptop**
- **ON-SCREEN TEXT:** 1,000,000 items: 1,000,000 steps vs 20 steps
- **NARRATION:** On the laptop we race both searches on a million sorted sacks, looking for the last one. Linear search: one million steps, about sixty milliseconds on our test laptop. Binary search: twenty steps, about one hundredth of a millisecond. Same answer.
- **VISUAL:** `TerminalDemo` running `python search_race.py`; the `n = 1000000` block glows: `linear: 1000000 steps, 61.972 ms` and `binary: 20 steps, 0.011 ms`.

### Try it (25 s)

- **ON-SCREEN TEXT:** ⏸ Pause. 1 to 100: how many guesses?
- **NARRATION:** Pause the video. Guess my number from one to one hundred. If you always guess the middle, how many guesses are always enough? Halve one hundred until one is left, and count.
- **VISUAL:** `PauseAndTry`. After the pause: 100 → 50 → 25 → 13 → 7 → 4 → 2 → 1, and a blue "7".

### Check (18 s)

- **ON-SCREEN TEXT:** Binary search in 3, 8, 15, 21, 30, 42, 57 for 42. Which numbers does it look at?
- **NARRATION:** Binary search in the sorted list three, eight, fifteen, twenty one, thirty, forty two, fifty seven. We look for forty two. Which numbers does it look at? A: three, eight, fifteen, twenty one, thirty, forty two. B: twenty one, then forty two. C: fifty seven, then forty two.
- **Answers:** A. All of them in order ✗ · **B. 21, then 42 ✓** · C. 57, then 42 ✗
- **Why:** The middle is twenty one; forty two is bigger, so it looks in the right half, whose middle is forty two. Two looks.
- **VISUAL:** `Quiz`; then `HalvingSearch` replays on the seven numbers.

### Recap (10 s)

- **ON-SCREEN TEXT:** 1. Look at the middle, throw away half · 2. 1,000,000 → about 20 looks · 3. Only on a sorted list
- **NARRATION:** Look at the middle and throw away half. A million items take about twenty looks. And it only works on a sorted list.
- **VISUAL:** `Recap`.

### Next (5 s)

- **ON-SCREEN TEXT:** Next: The sorting race
- **NARRATION:** Next video: the sorting race.
- **VISUAL:** `Closing`.

---

## 11.7 Sorting race

**Goal:** Learners see bubble sort's O(n²) growth against Python's `sorted()` (O(n log n)) and why we use the built-in.
**Outcomes:** AV5, AV10. **Shown in:** session 5. **Narration:** about 2 minutes 40 seconds (plus the "Try it" pause).

### Hook (12 s)

- **ON-SCREEN TEXT:** Sort the sacks for the lorry
- **NARRATION:** The lorry is coming. The sacks must go on in order of weight, lightest first. You could sort them the simple way, or the clever way. Let us race.
- **VISUAL:** `AnalogyCard`: a lorry, a row of sacks with weights in blue.

### Show (90 s)

**Beat 1: the bubble sort rule**
- **ON-SCREEN TEXT:** Compare neighbours. Bigger one → right
- **NARRATION:** Bubble sort. Start at the left. Compare two cards next to each other. If the left one is bigger, swap them. Move one place right and do it again, to the end. That is one pass.
- **VISUAL:** `SortRace` (left lane only): eight cards 7 3 8 1 6 2 5 4. Two neighbours glow, swap, the glow moves right.

**Beat 2: the biggest bubbles up**
- **ON-SCREEN TEXT:** After pass 1: 8 is in place
- **NARRATION:** After one pass, the biggest card, eight, has bubbled up to the right end, like a bubble rising in water. Then we do another pass, and another, until a pass makes no swap.
- **VISUAL:** The 8 rises like a bubble to the end and locks green. Passes 2 to 5 run quickly; 7, 6, 5… lock in turn.

**Beat 3: count the comparisons**
- **ON-SCREEN TEXT:** 8 cards: 25 comparisons
- **NARRATION:** We counted every comparison. Twenty five for these eight cards. Cards in reverse order are the worst: twenty eight. Sixteen cards in reverse: one hundred and twenty. Double the cards, about four times the work. Big O of n squared.
- **VISUAL:** A tally counter shows 25, then 28 for 8 7 6 5 4 3 2 1, then 120 for sixteen cards; a "×4" badge between 28 and 120.

**Beat 4: the clever way**
- **ON-SCREEN TEXT:** Split, sort, merge
- **NARRATION:** The clever way: split the cards in half, again and again, until each card is alone. Then merge them back two queues at a time, always taking the smaller front card, like two queues at the borehole joining into one. Sixteen cards: four rounds of merging. Log two of sixteen is four, from our growth table.
- **VISUAL:** Sixteen cards split 16 → 8 → 4 → 2 → 1, then merge back up; a round counter shows 4. A small `HalvingCards` echo appears beside it.

**Beat 5: the race on the laptop**
- **ON-SCREEN TEXT:** 8,000 sacks: 2 seconds vs 0.7 milliseconds
- **NARRATION:** Now the race on our test laptop. One thousand sacks: bubble sort, about three hundredths of a second. Eight thousand sacks: about two seconds. Python's sorted, eight thousand sacks: less than one millisecond. Nearly three thousand times faster. And the same answer.
- **VISUAL:** `SortRace`: two lanes, "bubble" and "sorted()". Bars grow for n = 1,000, 2,000, 4,000, 8,000 using the session 5 numbers (0.026, 0.11, 0.534, 2.003 s vs 0.075, 0.156, 0.363, 0.691 ms). A green "assert a == b ✓" stamp.

**Beat 6: use the built-in**
- **ON-SCREEN TEXT:** Use `sorted()`
- **NARRATION:** People spent years making sorted fast and correct. One short line, clear and fast. Bubble sort is fine for learning and for ten items. For real work, use the built-in.
- **VISUAL:** `sorted([450, 120, 800, 300])` → `[120, 300, 450, 800]` types out in a code panel.

### Try it (25 s)

- **ON-SCREEN TEXT:** ⏸ Pause. Bubble sort 50 20 40 10 60 30. One pass.
- **NARRATION:** Pause the video. Do one pass of bubble sort on these six prices: fifty, twenty, forty, ten, sixty, thirty. Write the row after the pass.
- **VISUAL:** `PauseAndTry`. After the pause: 20 40 10 50 30 **60**, with "5 comparisons".

### Check (18 s)

- **ON-SCREEN TEXT:** Bubble sort: 2 seconds for 8,000. 16,000?
- **NARRATION:** Bubble sort took two seconds for eight thousand sacks. About how long for sixteen thousand? A: four seconds. B: eight seconds. C: two seconds.
- **Answers:** A. 4 seconds ✗ · **B. 8 seconds ✓** · C. 2 seconds ✗
- **Why:** Bubble sort is n squared: double the data, four times the time. Our test laptop took about seven and a half seconds.
- **VISUAL:** `Quiz`; B turns green.

### Recap (10 s)

- **ON-SCREEN TEXT:** 1. Bubble sort: O(n²) · 2. `sorted()`: O(n log n) · 3. Use the built-in
- **NARRATION:** Bubble sort is big O of n squared. Python's sorted is big O of n log n. Use the built-in: it is fast, tested and clear.
- **VISUAL:** `Recap`.

### Next (5 s)

- **ON-SCREEN TEXT:** Next: Dictionaries and sets
- **NARRATION:** Next video: dictionaries and sets, the one-look trick.
- **VISUAL:** `Closing`.

---

## 11.8 Dictionaries and sets

**Goal:** Learners understand hashing as labelled bins, so a set or dictionary answers "is it there?" in about one look, and see a hidden-loop duplicate finder rewritten with a set.
**Outcomes:** AV6, AV7, AV10. **Shown in:** session 6. **Narration:** about 3 minutes 10 seconds (plus the "Try it" pause).

Note for the editor: session 6 asks trainers **not** to show the fixed 50,000-record duplicate finder before the capstone. This video shows the same idea on the smaller "who is on both lists?" job from `nested_and_hidden.py`, and leaves the 50,000 records for the learners.

### Hook (12 s)

- **ON-SCREEN TEXT:** One pile, or ten bins?
- **NARRATION:** The co-op store has one hundred phone slips in one big pile. To find one slip, you walk the pile. But what if the store had labelled bins?
- **VISUAL:** `AnalogyCard`: a messy pile of slips next to ten neat bins labelled 0 to 9.

### Show (100 s)

**Beat 1: the bin rule**
- **ON-SCREEN TEXT:** Last digit → bin
- **NARRATION:** Here is the rule. Put each slip in the bin that matches the last digit of its phone number. Zero seven one two, three four five, six seven eight ends in eight. Bin eight. Remember Basic Maths? The last digit is the remainder when you divide by ten.
- **VISUAL:** `HashBins` **(new)**: slips fly from the pile into bins by last digit; "678 mod 10 = 8" in blue.

**Beat 2: one look**
- **ON-SCREEN TEXT:** Go straight to bin 8
- **NARRATION:** Now, is this number here? Don't walk the pile. Work out the bin, go straight there, and look only inside. With enough bins, that is about one look, however many slips there are.
- **VISUAL:** An arrow goes straight from the number to bin 8; only bin 8 opens. Counter shows 1.

**Beat 3: sets and dictionaries**
- **ON-SCREEN TEXT:** set = bins of values · dict = label → value
- **NARRATION:** Python does this for us with a rule called a hash. A set is a store of bins holding values. A dictionary is a store of bins where each label has something attached, like maize with its price, four hundred and fifty. Looking in a set or a dictionary is about big O of one.
- **VISUAL:** Code panel: `seen = set()`, `seen.add("0712345678")`, `"0712345678" in seen` → `True`; then `price_of = {"maize": 450, "beans": 900}`, `price_of["maize"]` → `450`.

**Beat 4: careful with the brackets**
- **ON-SCREEN TEXT:** `set()` = empty set · `{}` = empty dictionary
- **NARRATION:** Careful. Set with round brackets makes an empty set. Two curly brackets make an empty dictionary. Easy to mix up. Write it on your cheat sheet.
- **VISUAL:** Two boxes side by side; the `{}` box gets a dictionary label tag.

**Beat 5: how much faster**
- **ON-SCREEN TEXT:** 100 looks: list 161 ms · set 0.004 ms
- **NARRATION:** On our test laptop, we looked for a missing number one hundred times. In a list of one hundred thousand phones: about one hundred and sixty milliseconds. In a set: four thousandths of a millisecond. Thousands of times faster.
- **VISUAL:** `TerminalDemo` running `python timeit_demo.py`, showing the three output lines from session 6.

**Beat 6: a hidden loop fixed**
- **ON-SCREEN TEXT:** `in goats` → `in goat_set`
- **NARRATION:** Remember the members on both the maize list and the goat list? The slow way had in on a list, a hidden loop. The fix: make a set once, before the loop. Then each check is one look. Same four hundred and five members found, in four ten-thousandths of a second instead of about one seventh of a second.
- **VISUAL:** `both_hidden` code morphs into `both_set`: the line `goat_set = set(goats)` slides in, `in goats` becomes `in goat_set`; the hidden loop arrow fades away. Timings `0.1448 s` → `0.0004 s` with "405 found" ✓ on both.

**Beat 7: the price**
- **ON-SCREEN TEXT:** More memory, less time
- **NARRATION:** The bins take space. On our test laptop, one hundred thousand phones took about zero point eight megabytes as a list, and about four point two megabytes as a set. We usually happily pay memory to save time. But it is a trade.
- **VISUAL:** Two boxes: a small "list 0.8 MB" and a bigger "set 4.2 MB", on a balance scale against a stopwatch.

### Try it (25 s)

- **ON-SCREEN TEXT:** ⏸ Pause. Which bin for 0712 345 673?
- **NARRATION:** Pause the video. Using the last digit rule, which bin does zero seven one two, three four five, six seven three go in?
- **VISUAL:** `PauseAndTry` with `HashBins`. After the pause, the slip flies into bin 3.

### Check (18 s)

- **ON-SCREEN TEXT:** `s = set()` · `s.add(5)` twice · `len(s)` = ?
- **NARRATION:** We make an empty set, s. We add five to it, twice. What is the length of s? A: two. B: one. C: zero.
- **Answers:** A. 2 ✗ · **B. 1 ✓** · C. 0 ✗
- **Why:** A set keeps no repeats. Adding five again does nothing.
- **VISUAL:** `Quiz`; B turns green; the second 5 bounces off the set.

### Recap (10 s)

- **ON-SCREEN TEXT:** 1. Sets and dicts: one look · 2. Make the set once, before the loop · 3. Memory for speed
- **NARRATION:** Sets and dictionaries find things in about one look. Make the set once, before the loop. We pay a little memory to save a lot of time.
- **VISUAL:** `Recap`.

### Next (5 s)

- **ON-SCREEN TEXT:** Next: Database indexes
- **NARRATION:** Next video: database indexes.
- **VISUAL:** `Closing`.

---

## 11.9 Database indexes

**Goal:** Learners explain a database index as a book's index, and see `EXPLAIN QUERY PLAN` change from `SCAN` to `SEARCH ... USING INDEX`.
**Outcomes:** AV8, AV7. **Shown in:** session 7. **Narration:** about 2 minutes 50 seconds (plus the "Try it" pause).

### Hook (12 s)

- **ON-SCREEN TEXT:** Where is "maize stalk borer"?
- **NARRATION:** You have a farming book with four hundred pages. You need the page about maize stalk borer. Do you read from page one? Or do you turn to the back?
- **VISUAL:** `AnalogyCard`: a thick farming book; a question mark over it.

### Show (90 s)

**Beat 1: reading every page**
- **ON-SCREEN TEXT:** Scan: read every page
- **NARRATION:** Way one. Start at page one and read every page until you find it. Up to four hundred pages. That is a scan. Big O of n.
- **VISUAL:** `BookIndex` **(new)**: pages flip one by one; a counter climbs toward 400.

**Beat 2: using the index**
- **ON-SCREEN TEXT:** Search: index → page 212
- **NARRATION:** Way two. Turn to the index at the back. It is sorted from A to Z, so you find maize stalk borer in a few looks, like binary search. It says page two hundred and twelve. Jump straight there.
- **VISUAL:** `BookIndex`: the book opens at the index, a finger runs down the sorted list, an arrow jumps to page 212.

**Beat 3: a database index**
- **ON-SCREEN TEXT:** `CREATE INDEX`
- **NARRATION:** A database index is exactly this. An extra, sorted list of one column, pointing to each row. We make it with create index. After that, the database uses it by itself. We don't change our question at all.
- **VISUAL:** `DbTable` of `contributions` with a narrow sorted `member_no` strip beside it; pointer lines join strip entries to rows. `SqlQuery` types `CREATE INDEX idx_contrib_member ON contributions(member_no);`.

**Beat 4: ask the database how**
- **ON-SCREEN TEXT:** SCAN → SEARCH … USING INDEX
- **NARRATION:** Explain query plan asks the database: how would you answer this? Before the index it says scan contributions: read every row. After the index it says search contributions using index. Jump straight there.
- **VISUAL:** `MockWindow` of DB Browser for SQLite, Execute SQL tab. The plan line `SCAN contributions` turns into `SEARCH contributions USING INDEX idx_contrib_member (member_no=?)`.

**Beat 5: the time**
- **ON-SCREEN TEXT:** 100 totals: 2.41 s → 0.0025 s
- **NARRATION:** We asked for one hundred member totals from half a million payments. On our test laptop, before the index: about two and a half seconds. After: about two and a half thousandths of a second. About eight hundred times faster, and the same answers.
- **VISUAL:** `TerminalDemo` running `python index_demo.py` with the session 7 output; the two times highlight.

**Beat 6: the price**
- **ON-SCREEN TEXT:** Index = extra pages
- **NARRATION:** The index is extra pages at the back of the book. Our database file grew by about seven and a half megabytes. And every new row must update the index too. So we index the columns we search by often, like member number. Not every column.
- **VISUAL:** The book gets a thicker back section; a file-size bar grows from about 19 MB to about 26.6 MB.

### Try it (25 s)

- **ON-SCREEN TEXT:** ⏸ Pause. Index on member_no. Does it help `WHERE amount = 500`?
- **NARRATION:** Pause the video. We made an index on member number. Now we ask: how many payments were exactly five hundred? Will the index help? Think about the book: does a topic index help you find every page with a picture?
- **VISUAL:** `PauseAndTry`. After the pause, the plan shows `SCAN contributions` with a red ✗: "the index is on member_no, not amount".

### Check (18 s)

- **ON-SCREEN TEXT:** Did we change the SELECT to use the index?
- **NARRATION:** After create index, did we change our select question so it uses the index? A: yes, we added the index name. B: no, the database chooses to use it by itself. C: yes, we wrote search instead of select.
- **Answers:** A. Yes, we added its name ✗ · **B. No, the database uses it by itself ✓** · C. Yes, SEARCH instead of SELECT ✗
- **Why:** The query text stays exactly the same; only the plan changes from scan to search.
- **VISUAL:** `Quiz`; B turns green; the unchanged query glows.

### Recap (10 s)

- **ON-SCREEN TEXT:** 1. Index = the book's index · 2. SCAN → SEARCH · 3. Index columns you search often
- **NARRATION:** An index is like the index of a book. Explain query plan shows scan before and search after. Index the columns you search by often.
- **VISUAL:** `Recap`.

### Next (5 s)

- **ON-SCREEN TEXT:** Next: The exponential trap
- **NARRATION:** Next video: the exponential trap.
- **VISUAL:** `Closing`.

---

## 11.10 The exponential trap

**Goal:** Learners recognise recursion, see naive Fibonacci's call tree explode, and see memoisation remove the repeated work.
**Outcomes:** AV9, AV10. **Shown in:** session 8. **Narration:** about 3 minutes 15 seconds (plus the "Try it" pause).

### Hook (12 s)

- **ON-SCREEN TEXT:** How many people are in front of me?
- **NARRATION:** You are at the back of the queue at the borehole. You can only see the person just in front. How can you find out how many people are ahead of you?
- **VISUAL:** `AnalogyCard`: a queue of five people at a borehole, seen from the back.

### Show (95 s)

**Beat 1: the queue game**
- **ON-SCREEN TEXT:** Ask the one in front, add one
- **NARRATION:** You ask the person in front: how many are in front of you? She asks the next person. And so on. The person at the front sees nobody. She says zero. Then the answers come back: one, two, three, four.
- **VISUAL:** `QueueChain` **(new)**: a question bubble passes forward; "0" comes back from the front and grows to "4" at the back.

**Beat 2: recursion**
- **ON-SCREEN TEXT:** Recursion + a stopping rule
- **NARRATION:** Each person does the same small job. A function that calls itself with a smaller job is called recursion. The person at the front is the stopping rule. Without it, the asking never ends.
- **VISUAL:** Code panel with `people_in_front` from `recursion_basics.py`; the `if len(queue) == 0:` line glows as "stopping rule".

**Beat 3: Fibonacci**
- **ON-SCREEN TEXT:** 0 1 1 2 3 5 8 13…
- **NARRATION:** Fibonacci numbers. Each number is the sum of the two before it. Zero, one, one, two, three, five, eight, thirteen. Here is a short way to write it: fib of n is fib of n minus one plus fib of n minus two.
- **VISUAL:** The numbers appear one by one, each made from the two before; then the naive `fib` code from session 8.

**Beat 4: the call tree**
- **ON-SCREEN TEXT:** fib(5) = 15 calls
- **NARRATION:** Let us see what it does for fib of five. Fib of five calls fib of four and fib of three. Fib of four calls fib of three and fib of two. And on and on. Fifteen calls. Look: fib of three is worked out twice. Fib of two, three times.
- **VISUAL:** `CallTree`: the fib(5) tree grows down one level at a time; a counter reaches 15; repeated fib(3) nodes glow orange, fib(2) nodes glow yellow.

**Beat 5: it explodes**
- **ON-SCREEN TEXT:** fib(30): 2,692,537 calls
- **NARRATION:** Each step up almost doubles the tree. Fib of thirty makes more than two and a half million calls, to get one number. On our test laptop, about two tenths of a second. Fib of thirty two: seven million calls. This is the rocket from the growth race. About big O of two to the n.
- **VISUAL:** `CallTree` zooms out until it is a dense triangle; `TerminalDemo` shows `fib(30) = 832040 | 2692537 calls | 0.18 s` and `fib(32) = 2178309 | 7049155 calls | 0.386 s`; the rocket from `GrowthRace` launches.

**Beat 6: write it down**
- **ON-SCREEN TEXT:** Memo: write the answer down
- **NARRATION:** The fix: write the answer down. The first time we work out fib of three, we write it in a notebook. Next time, we just read the notebook. This is called memoisation. In Python, one line does it: at l r u cache, above the function.
- **VISUAL:** A notebook opens; fib(3) = 2 is written in it. In `CallTree`, every repeated branch turns grey and vanishes, leaving one straight line fib(5) → fib(4) → fib(3) → fib(2) → fib(1) → fib(0). The line `@lru_cache(maxsize=None)` slides above the function.

**Beat 7: instant**
- **ON-SCREEN TEXT:** fib_memo(30): 0.022 ms
- **NARRATION:** With the memo, fib of thirty takes about two hundredths of a millisecond. Fib of one hundred answers at once. And a plain loop works too, with no tree at all. For Fibonacci, the loop is the clearest.
- **VISUAL:** `TerminalDemo`: `fib_memo(30) = 832040 | 0.022 ms` and `fib_memo(100) = 354224848179261915075`; then `fib_loop` from `recursion_basics.py` in a code panel.

### Try it (25 s)

- **ON-SCREEN TEXT:** ⏸ Pause. Draw fib(4). Count the calls.
- **NARRATION:** Pause the video. On paper, draw the call tree for fib of four. Each call is one box. How many boxes?
- **VISUAL:** `PauseAndTry`. After the pause, the fib(4) tree draws itself: 9 calls.

### Check (18 s)

- **ON-SCREEN TEXT:** Why is naive Fibonacci slow?
- **NARRATION:** Why is the short Fibonacci function so slow? A: adding big numbers is slow. B: it works out the same small answers again and again. C: Python is slow at recursion.
- **Answers:** A. Adding is slow ✗ · **B. Same answers worked out again and again ✓** · C. Python is slow at recursion ✗
- **Why:** The call tree repeats the same work, and the tree almost doubles with each step up in n.
- **VISUAL:** `Quiz`; B turns green; the repeated nodes flash.

### Recap (10 s)

- **ON-SCREEN TEXT:** 1. Recursion needs a stopping rule · 2. Repeated work → exponential · 3. Memo: write it down
- **NARRATION:** Recursion needs a stopping rule. Repeating the same work makes an exponential trap. Memoisation writes the answer down, so each one is worked out only once.
- **VISUAL:** `Recap`.

### Next (5 s)

- **ON-SCREEN TEXT:** Next: Measure first
- **NARRATION:** Next video: measure first.
- **VISUAL:** `Closing`.

---

## 11.11 Measure first

**Goal:** Learners measure each part of a program from the terminal, fix only the slow part, and follow "correct, then clear, then fast".
**Outcomes:** AV7, AV10, AV6 (and the whole capstone). **Shown in:** session 9. **Narration:** about 3 minutes 35 seconds (plus the "Try it" pause).

### Hook (12 s)

- **ON-SCREEN TEXT:** Which part is slow? Don't guess.
- **NARRATION:** A lorry is late to market. Is it the engine, the tyres, or the road? A good mechanic does not guess. She checks. Programs are the same.
- **VISUAL:** `AnalogyCard`: a lorry by the road; a mechanic with a checklist ticking engine, tyres, road.

### Show (100 s)

**Beat 1: three rules**
- **ON-SCREEN TEXT:** Correct → Clear → Fast
- **NARRATION:** Three rules, in this order. Correct: a fast wrong answer is worthless. Clear: write it so another person can read it. Fast: only if it is too slow for the real job, and only the slow part.
- **VISUAL:** `Points`: three big words appear one by one, each with a tick.

**Beat 2: measure each part**
- **ON-SCREEN TEXT:** python measure_parts.py
- **NARRATION:** This report has four parts: read the file, tidy the names, count villages, find duplicates. We run it in the terminal. On our test laptop: reading, about nine hundredths of a second. Tidying, and counting, a few thousandths each. Finding duplicates: one point seven three seconds.
- **VISUAL:** `TerminalDemo`: `cd speed-lab`, `python measure_parts.py`; the four timing lines print; line 4 grows a long red bar, lines 1 to 3 have tiny green bars.

**Beat 3: fix only that part**
- **ON-SCREEN TEXT:** Fix only the slow part
- **NARRATION:** Part four takes more time than all the others together, many times over. If we spent a day on part two, the report would be just as slow. Measure, then fix only the part you measured as slow.
- **VISUAL:** A spanner hovers over line 2, gets a red ✗, then moves to line 4 and gets a green ✓.

**Beat 4: time it as the data grows**
- **ON-SCREEN TEXT:** 5,000 → 10,000 → 20,000
- **NARRATION:** Now the slow duplicate finder. We start small, and press up arrow to run it again each time we change the size. Five thousand records: about seventeen hundredths of a second. Ten thousand: about eighty five hundredths. Twenty thousand: about three and a half seconds. Double the data, about four times the time.
- **VISUAL:** `TerminalDemo`: `python find_duplicates_slow.py` three times, using ↑ (a keycap "↑" flashes in the corner); the times 0.174, 0.852 and 3.55 s line up with "×4" arrows.

**Beat 5: name the runner**
- **ON-SCREEN TEXT:** `in` on a list inside a loop → O(n²)
- **NARRATION:** Four times when the data doubles. That is the running runner from the growth race, n squared. Why? In on a list is a hidden walk, inside the for loop.
- **VISUAL:** `GrowthRace` with the n² runner highlighted; the line `if record["phone"] in seen_phones:` with the hidden loop arrow.

**Beat 6: change two words**
- **ON-SCREEN TEXT:** `[]` → `set()` · `append` → `add`
- **NARRATION:** The fix is small. The list becomes a set. Append becomes add. Now each check is one look.
- **VISUAL:** Code panel: `seen_phones = []` morphs to `seen_phones = set()`, `.append(` morphs to `.add(`; the hidden loop arrow fades.

**Beat 7: prove it**
- **ON-SCREEN TEXT:** 400 = 400 ✓ · 30 s → 0.01 s
- **NARRATION:** Is it still correct? Both versions find the same four hundred duplicates, with the same member numbers. On our test laptop the slow one took about thirty seconds for fifty thousand records. The set version: about one hundredth of a second. Double the records, double the time. That is walking, n.
- **VISUAL:** Two terminal panes side by side: `Duplicates found: 400` in both (green ✓); `Time: 30.2 seconds` vs `Time: 0.011 seconds`. The n² runner and the n walker on `GrowthRace`.

**Beat 8: fast enough is a real answer**
- **ON-SCREEN TEXT:** 300 members? Leave it.
- **NARRATION:** And fast enough is a real answer. With three hundred members, even the slow version takes less than a thousandth of a second. Don't touch it. Go and help a farmer instead.
- **VISUAL:** A small co-op office with 300 member cards; a stopwatch shows under 0.001 s; a green ✓.

### Try it (25 s)

- **ON-SCREEN TEXT:** ⏸ Pause. 20,000 took 3.55 s. Predict 50,000.
- **NARRATION:** Pause the video. The slow version took three point five five seconds for twenty thousand records. Fifty thousand is two and a half times more. It is n squared, so multiply by two and a half, times two and a half. Predict the time.
- **VISUAL:** `PauseAndTry`. After the pause: 2.5 × 2.5 = 6.25; 3.55 × 6.25 ≈ 22 s. Then "our test laptop: 30.2 s, the same mountain shape".

### Check (18 s)

- **ON-SCREEN TEXT:** Parts: 0.20 s · 0.03 s · 48.10 s · 0.40 s. Fix which first?
- **NARRATION:** A program has four parts. They took zero point two seconds, zero point zero three seconds, forty eight point one seconds, and zero point four seconds. Which part do you fix first? A: part four, because writing files is slow. B: part three. C: all four at once.
- **Answers:** A. Part 4: writing files is slow ✗ · **B. Part 3 ✓** · C. All four at once ✗
- **Why:** We measured: part three takes almost all the time. Making any other part instant would save less than one second.
- **VISUAL:** `Quiz`; B turns green; part 3's bar dwarfs the others.

### Recap (10 s)

- **ON-SCREEN TEXT:** 1. Correct, clear, fast · 2. Measure first · 3. Prove it: same answer
- **NARRATION:** Correct, then clear, then fast. Measure first, and fix only the slow part. And prove the fast version gives the same answer.
- **VISUAL:** `Recap`.

### Next (5 s)

- **ON-SCREEN TEXT:** Now: your capstone!
- **NARRATION:** Now it is your turn. Take the slow duplicate finder, measure it, fix it, and prove it. Well done for finishing this topic.
- **VISUAL:** `Closing` with the four runners from the growth race crossing a finish line.
