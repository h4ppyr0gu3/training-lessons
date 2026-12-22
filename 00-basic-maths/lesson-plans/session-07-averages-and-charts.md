# Session 7: Averages and Charts

**Time:** 60 minutes · **Computer needed:** No (one trainer laptop for the 5-minute computer link, optional) · **Handout:** [Maths Cheat Sheet](../handouts/maths-cheat-sheet.md) section 7 · **Video:** 0.11

## Objectives

By the end, learners can:
- Find the **mean**, **median**, **mode** and **range** of a short list, like this week's tomato prices. **(MA10)**
- Say which average is fairer when one number is very different from the rest. **(MA10)**
- Read a bar chart and a line chart: the biggest, the smallest, going up or down. **(MA10)**

## Materials

- 7 paper slips with the tomato prices: 40, 45, 50, 45, 60, 45, 80.
- Beans (for "levelling" the mean).
- Flip chart: one bar chart and one line chart drawn before class (see below).
- Phone calculators.

## Timed plan

| Time | Activity |
|---|---|
| 0-5 min | Warm-up: "What is the price of tomatoes this week?" |
| 5-25 min | Mean, median, mode, range with the price slips |
| 25-35 min | Hands-on: levelling beans; the rich man joins the group |
| 35-47 min | Reading charts |
| 47-52 min | Check for understanding |
| 52-57 min | Computer link |
| 57-60 min | Homework |

## Trainer script

**Warm-up.**

> "Tomatoes this week cost a different price every day. If your neighbour asks 'what is the price of tomatoes this week?', what do you say? You give **one number** that stands for all of them. That is an **average**. There are a few kinds."

Stick the 7 slips on the board in day order: Mon 40, Tue 45, Wed 50, Thu 45, Fri 60, Sat 45, Sun 80 (price per kg).

**Mean (the "fair share" average):**

> "Add all the prices, then share equally among the days. Total: `40 + 45 + 50 + 45 + 60 + 45 + 80 = 365`. Seven days: `365 ÷ 7 = 52.14`. The **mean** is about **52**. It is like pouring all the money into one pot and sharing it equally between the days."

**Median (the "middle" average):**

> "Put the prices in order, smallest to biggest: 40, 45, 45, **45**, 50, 60, 80. The one in the **middle** is the **median**: 45. Three prices on each side."

Physically move the slips into order on the board.

> "If there is an even number of prices, there are two in the middle. Take halfway between them. Prices 30, 40, 60, 90: the middle two are 40 and 60, so the median is 50."

**Mode (the "most common"):**

> "Which price came up most often? 45, three times. That is the **mode**. If every number is different, there is no mode."

**Range (how spread out):**

> "Biggest minus smallest: `80 − 40 = 40`. The **range** is 40. A big range means prices jumped around a lot this week."

**Which average is fair?**

> "The mean is 52, but on 6 of the 7 days the price was 60 or less, and the usual price was 45. Sunday's 80 pulled the mean up. When one number is very different, the **median** tells the truth about a normal day better."

## Hands-on activity (step by step)

**A. Levelling beans: what the mean really is (groups, 5 minutes).**
1. Five learners in a group each take a different number of beans: 2, 4, 5, 6, 8 (total 25).
2. Without adding new beans, move beans from the rich to the poor until everyone has the same.
3. Everyone ends with 5. "That is the mean: `25 ÷ 5 = 5`."

**B. The rich man joins (whole class, 5 minutes).**
1. Five farmers' monthly incomes on the board: 3,000, 4,000, 4,000, 5,000, 6,000. Mean = `22,000 ÷ 5 = 4,400`. Median = 4,000.
2. "A rich trader with 100,000 a month joins the group." Six incomes now. Mean = `122,000 ÷ 6 = 20,333`. Median = halfway between 4,000 and 5,000 = 4,500.
3. Ask: "Does the average farmer here earn 20,333?" (No! The mean is pulled up by one person. The median, 4,500, is fairer.)

## Reading charts (whole class, 12 minutes)

**Bar chart.** Draw before class: "Bags of maize the co-op sold", bars for Jan 20, Feb 35, Mar 50, Apr 30. Number marks on the left side: 0, 10, 20, 30, 40, 50.

> "Each bar is one month. The taller the bar, the more bags. To read a bar, go to the top of the bar, then go **across to the left** to the numbers."

Questions: "Which month sold most?" (March, 50.) "Least?" (January, 20.) "How many more in March than February?" (15.) "Total for the 4 months?" (135.)

**Line chart.** Draw: "Price of a goat over 6 months": Jan 5,000, Feb 5,200, Mar 5,500, Apr 6,000, May 5,800, Jun 6,500.

> "A line chart joins points with a line. It shows **change over time**. Going up to the right: price rising. Going down: price falling."

Questions: "When did the price fall?" (April to May.) "Biggest rise between two months?" (May to June, 700.) "Is the overall trend up or down?" (Up.)

**Warning about charts:** Draw a second bar chart where the number side starts at 18, not 0. Jan's bar (20) looks tiny and March (50) looks huge. "Always check the numbers on the side. Does it start at zero? Charts can make small differences look big."

## Computer link (5 minutes, trainer shows)

In LibreOffice Calc, type the 7 prices in A1:A7, then:

| Formula | Shows |
|---|---|
| `=AVERAGE(A1:A7)` | 52.142857... (more or fewer decimals, depending on column width) |
| `=MEDIAN(A1:A7)` | 45 |
| `=MODE(A1:A7)` | 45 |
| `=MAX(A1:A7)-MIN(A1:A7)` | 40 |

Select the 7 prices and insert a column (bar) chart. "One click and the computer draws our chart."

In Python (Thonny shell):
```python
>>> import statistics
>>> prices = [40, 45, 50, 45, 60, 45, 80]
>>> statistics.mean(prices)
52.142857142857146
>>> statistics.median(prices)
45
>>> statistics.mode(prices)
45
>>> max(prices) - min(prices)
40
```
> "The computer gives many decimals. We round: 52.14."

## If there is no power / no phone

Do all sums on the board. Dividing 365 by 7 by hand: 7 × 50 = 350, 15 left, 7 × 2 = 14, 1 left, so "52 and a bit". That is enough. Draw charts with chalk.

## Check for understanding

Use eggs collected in one week: 12, 9, 15, 10, 11, 8, 14.

| Question | Answer |
|---|---|
| 1. Total eggs? | 79 |
| 2. Mean per day (rounded to 1 decimal)? | 11.3 (79 ÷ 7 = 11.29) |
| 3. Median? | 11 (in order: 8, 9, 10, **11**, 12, 14, 15) |
| 4. Mode? | No mode: every number is different |
| 5. Range? | 7 (15 − 8) |
| 6. On the goat price chart, in which month was the price highest? | June, 6,500 |
| 7. ★ Prices 20, 22, 21, 23, 200. Which average better describes a normal price, mean or median? Why? | Median (22). The 200 pulls the mean up to 57.2 |

## Practice / homework

- Write down the price of one thing (tomatoes, sugar, airtime) every day for a week. Find the mean, median, mode and range.
- Draw a bar chart of your week's prices by hand: one bar per day.

## Trainer tips

- Many people say "average" for the mean only. Teach "mean" as "the fair-share average" and keep the other words as "other kinds of average".
- Sorting first is the most forgotten step of the median. Always physically move the slips into order.
- If no number repeats, LibreOffice Calc's `MODE` shows the error `#VALUE!` (Excel shows `#N/A`), and Python's `statistics.mode` quietly returns the first value (for the eggs list it would say `12`). Avoid "no mode" lists in the computer link.
- Chart reading needs no numeracy beyond comparing heights. Let learners with low literacy lead this part.
