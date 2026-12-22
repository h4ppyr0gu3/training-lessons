# Session 4: Livestock Register, Part 1 (Screen and List)

**Length:** 90 minutes · **Internet:** needed · **Outcomes:** AP3, AP5 (part 1) · **Check:** A4 · **Video:** 6.5

> Groups that chose the **crop price list** in Session 2 follow the same steps. Swap the words: *animal type* → *crop*, *tag* → *market*, *age* → *price*. See the box at the end.

## Objectives

Learners can:

1. Build a screen from their paper prototype (AP2, AP3).
2. Use a **Spinner** (drop-down choice), **TextBox**, **Button** and **ListView** (AP3).
3. Use a **variable** that holds a **list** (like the herd book that holds many lines) (AP5).
4. Add a record to the list and show the list on the screen (AP5).
5. Show a pop-up message with **Notifier** if a box is empty (AP3).

## Materials

- Laptops, phones with Companion, internet, same Wi-Fi
- Group's paper prototype from Session 2
- Handout: `../handouts/app-inventor-quick-guide.md`
- Trainer: finished `LivestockRegister_part1.aia` as backup / starter

## Timed plan

| Time | Activity |
|---|---|
| 0–10 min | Warm-up: the herd book |
| 10–15 min | Quick repeat: Designer vs Blocks, when…do… |
| 15–40 min | Designer: build the register screen |
| 40–70 min | Blocks: add an animal to the list |
| 70–80 min | The surprise: close the app, the animals are gone! |
| 80–90 min | Check for understanding, export .aia, homework |

## Trainer script

**Warm-up (0–10 min).**

> "Who keeps goats, cows or chickens? How do you remember which goat is which? Some farmers have a **herd book**: one line for each animal. *Goat, tag 12, brown, 2 years.* Each line is one **record**. All the lines together are a **list**."

Draw a page of the herd book on the board:

| Type | Tag / name | Age (years) |
|---|---|---|
| Goat | 12 | 2 |
| Cow | Bella | 5 |
| Goat | 13 | 1 |

> "Today we build this herd book inside the phone. The page with many lines is called a **list**. The name we give to the page is a **variable**. A variable is like a labelled tin: the label says *animals*, and inside are all the lines."

**Quick repeat (10–15 min).** Ask: *"Designer is the…?"* (shop front) *"Blocks is the…?"* (shopkeeper) *"Every app is made of when… do…"*

## Hands-on activity

### Part A: Designer (15–40 min)

1. **Projects → Start new project.** Name: `LivestockRegister`.
2. Select **Screen1**. In Properties set **Title** to `My Herd Book`.
3. Add these from **Palette → User Interface**, top to bottom, and rename them:

| Component | New name | Properties to set |
|---|---|---|
| Label | `LabelTitle` | Text: `Add an animal` · FontSize: 22 |
| Spinner | `SpinnerType` | ElementsFromString: `Goat,Cow,Sheep,Chicken,Pig` |
| TextBox | `TextBoxTag` | Hint: `Tag number or name` · Text: (empty) |
| TextBox | `TextBoxAge` | Hint: `Age in years` · **NumbersOnly**: ticked |
| Button | `ButtonAdd` | Text: `ADD` · FontSize: 20 · Width: Fill parent · BackgroundColor: Green |
| Label | `LabelCount` | Text: `Animals: 0` |
| ListView | `ListViewAnimals` | Height: Fill parent |

4. From **Palette → User Interface**, drag a **Notifier** (it goes below the phone as non-visible).
5. Connect the phone (**Connect → AI Companion**). Tap the Spinner: you should see the 5 animal types.

> "The Spinner is like a closed hand with choices inside. Tap it, it opens, you pick one. Fewer mistakes than typing: nobody will type *Goaat*."

### Part B: Blocks (40–70 min)

**Step 1: Make the tin (the variable).**

From **Built-in → Variables**, drag **`initialize global name to`**. Click `name` and type `animals`. From **Built-in → Lists**, plug **`create empty list`** into it.

```
initialize global animals to  create empty list
```

**Step 2: When ADD is pressed.**

```
when ButtonAdd.Click
do  if  is empty  TextBoxTag.Text
    then  call Notifier1.ShowAlert  notice "Please type the tag or name"
    else  add items to list  list  get global animals
                             item  join  SpinnerType.Selection
                                         " | "
                                         TextBoxTag.Text
                                         " | age "
                                         TextBoxAge.Text
          set ListViewAnimals.Elements to  get global animals
          set LabelCount.Text to  join "Animals: "  length of list  list get global animals
          set TextBoxTag.Text to ""
          set TextBoxAge.Text to ""
```

Where to find the blocks:

| Block | Drawer |
|---|---|
| `when ButtonAdd.Click` | ButtonAdd |
| `if then else` | Built-in → Control (click the blue gear to add `else`) |
| `is empty` | Built-in → Text |
| `call Notifier1.ShowAlert` | Notifier1 |
| `add items to list` | Built-in → Lists |
| `get global animals` | Built-in → Variables (`get`, then choose `global animals`), or hover over the name in the `initialize` block |
| `join` | Built-in → Text. Click its blue gear and drag more `string` slots in, to get 5 slots |
| `SpinnerType.Selection` | SpinnerType |
| `set ListViewAnimals.Elements to` | ListViewAnimals |
| `length of list` | Built-in → Lists |
| `""` (empty text) | Built-in → Text |

**Step 3: Test on the phone.**

1. Press ADD with an empty tag. You should see the alert.
2. Choose Goat, type `12`, age `2`, press ADD. The list shows `Goat | 12 | age 2`. The count says `Animals: 1`.
3. Add 3 more animals.

### Part C: The surprise (70–80 min)

On the laptop, click **Connect → Reset Connection**, then connect the phone again. (This restarts the app, like closing and opening it.)

> "Where are our goats? Gone! The tin was only in the phone's short memory, like writing on your hand with water. When the app closes, it dries. Next session we learn to write in **ink**: we will save the herd book so it stays. That is called **TinyDB**."

Export: **Projects → Export selected project (.aia) to my computer.**

## Crop price variant

| Livestock app | Crop price app |
|---|---|
| `SpinnerType`: `Goat,Cow,Sheep,Chicken,Pig` | `SpinnerCrop`: `Maize,Beans,Tomatoes,Onions,Cassava` (use local crops) |
| `TextBoxTag` (tag or name) | `TextBoxMarket` (market name) |
| `TextBoxAge` (NumbersOnly) | `TextBoxPrice` (NumbersOnly), price per unit (kg, bag, basket) |
| global `animals` | global `prices` |
| item: `Goat | 12 | age 2` | item: `Maize | Town market | 1200 per bag` (learners type real prices they know) |

## Unplugged / no-computer fallback

- **Herd book game.** One learner is the **list variable** and holds a blank paper titled *animals*. Others are "users" who call out an animal: *"Goat, tag 12, age 2."* The **ADD button** learner checks: is the tag empty? If yes, says "Please type the tag" (the Notifier). If not, tells the list learner to write one line. The **LabelCount** learner counts the lines and says the total.
- Then the trainer "closes the app": takes the paper away. *"Gone!"* Discuss how to keep it (put it in a safe drawer = TinyDB).
- Write the blocks on coloured cards and put them in order.

## Check for understanding

| # | Question | Answer |
|---|---|---|
| 1 | What is a list? | Many items kept together, like the lines in a herd book. |
| 2 | What is a variable? | A named place (a labelled tin) that keeps a value or a list. |
| 3 | Why use a Spinner for the animal type instead of a TextBox? | Users choose instead of typing: faster, no spelling mistakes, works for people who read little. |
| 4 | Why did the animals disappear when the app restarted? | The list was only in memory. It was not saved. |
| 5 | Practical: add "Donkey" to the Spinner choices and test it. | Learner edits ElementsFromString to `Goat,Cow,Sheep,Chicken,Pig,Donkey`. |

Tick **A4** (AP3, first half of AP5) for learners who added an animal and saw it in the list.

## Homework / practice

1. Write your real animals (or your family's) as a herd book on paper: type, tag/name, age.
2. Think: what else should the register keep? (vaccination date? colour? male/female?) Add one more box to your paper prototype.
3. Crop groups: ask the price of 3 crops at the market this week and write them down.

## Trainer tips

- The long `join` block is where most groups struggle. Build it once on the projector, slowly, while everyone watches. Then let them build.
- If `get global animals` will not appear, check the variable block is named exactly `animals` and is **outside** any event block.
- If the list shows nothing, check `set ListViewAnimals.Elements to` is inside the `else`.
- A ListView with Height *Fill parent* scrolls by itself when the list is long.
- Fast groups: add a **Spinner** for Male/Female, or show the newest animal first (see Lists → `insert list item` at index 1 instead of `add items to list`).
