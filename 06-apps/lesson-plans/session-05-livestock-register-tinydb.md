# Session 5: Livestock Register, Part 2 (Saving with TinyDB)

**Length:** 90 minutes · **Internet:** needed · **Outcomes:** AP5, AP1, AP3 · **Check:** A5 · **Video:** 6.5

## Objectives

Learners can:

1. Explain the difference between **memory** (lost when the app closes) and **storage** (kept) (AP1, AP5).
2. Save a list with **`TinyDB1.StoreValue`** (AP5).
3. Load the list when the app opens with **`Screen1.Initialize`** and **`TinyDB1.GetValue`** (AP5).
4. Make a **procedure** (a named set of steps used many times) (AP3).
5. Delete one record after asking "Are you sure?" (AP5).
6. Explain how TinyDB differs from the shared database and the storage bucket of the last two topics (AP5).

## Materials

- Laptops, phones with Companion, internet, same Wi-Fi
- Each group's `LivestockRegister` project from Session 4 (or trainer's `LivestockRegister_part1.aia` to import)
- A small box or tin with a lid, and a few paper slips (for the warm-up)
- Handout: `../handouts/app-inventor-quick-guide.md` (TinyDB section)

## Timed plan

| Time | Activity |
|---|---|
| 0–10 min | Warm-up: the water on your hand and the locked box |
| 10–15 min | Repeat: what went wrong last time? |
| 15–35 min | Add TinyDB: save when ADD is pressed |
| 35–42 min | Make a procedure: `refreshList` |
| 42–50 min | Load when the app opens (Screen1.Initialize) |
| 50–60 min | Test: restart and see the animals come back |
| 60–75 min | Delete one animal with "Are you sure?" |
| 75–82 min | Where does the data live? TinyDB, shared database, bucket |
| 82–90 min | Check for understanding, export, homework |

## Trainer script

**Warm-up (0–10 min).** Write `Goat 12` on your hand with a wet finger. Wait. It dries.

> "That is **memory**. Fast, but it disappears. Last time our goats disappeared like this."

Now write `Goat 12` on a paper slip, put it in the tin, and close the lid.

> "This is **storage**. The paper stays in the box until you take it out. Even tomorrow. In App Inventor the box is called **TinyDB**. *DB* means *database*: a place that keeps information."

> "Every box needs a **label**, so you know which box to open. We call the label a **tag**. Our tag will be `animals`."

Then show the two actions:

| Real life | App Inventor block |
|---|---|
| Put the paper in the box labelled *animals* | `call TinyDB1.StoreValue tag "animals" valueToStore …` |
| Open the box labelled *animals* and take out the paper. If the box is empty, take a clean sheet | `call TinyDB1.GetValue tag "animals" valueIfTagNotThere create empty list` |

> "When do we put in the box? **Every time we add an animal.** When do we take out of the box? **Every time the app opens.**"

## Hands-on activity

### Part A: Add TinyDB (15–35 min)

1. Open the `LivestockRegister` project (**Projects → My projects**). If it is missing, import the trainer's `.aia`.
2. **Designer:** from **Palette → Storage**, drag a **TinyDB** onto the screen. It goes below the phone as `TinyDB1`.
3. **Blocks:** find your `when ButtonAdd.Click` block. Inside `else`, after `add items to list`, add:

```
call TinyDB1.StoreValue
     tag           "animals"
     valueToStore  get global animals
```

> "Spelling matters! The tag `animals` must be the same every time. `Animals` with a capital A is a **different box**. Remember from Computer Basics: capitals matter to computers."

### Part B: Make a procedure (35–42 min)

We will need "show the list and the count" in many places. Instead of building it 3 times, we make it once and give it a name.

> "A procedure is like a song everyone knows. You don't teach all the words each time; you just say *sing the welcome song*."

From **Built-in → Procedures**, drag **`to procedure do`**. Rename it `refreshList`. Move the two blocks from ButtonAdd into it:

```
to refreshList
do  set ListViewAnimals.Elements to  get global animals
    set LabelCount.Text to  join "Animals: "  length of list  list get global animals
```

In `ButtonAdd.Click`, put **`call refreshList`** (from Procedures) where those blocks were.

### Part C: Load when the app opens (42–50 min)

Click **Screen1** in the Blocks list. Drag **`when Screen1.Initialize do`**. *Initialize* means "when the app starts".

```
when Screen1.Initialize
do  set global animals to  call TinyDB1.GetValue
                                tag                 "animals"
                                valueIfTagNotThere  create empty list
    call refreshList
```

(`set global animals to` is in **Built-in → Variables**.)

The full `ButtonAdd.Click` now reads:

```
when ButtonAdd.Click
do  if  is empty  TextBoxTag.Text
    then  call Notifier1.ShowAlert notice "Please type the tag or name"
    else  add items to list  list get global animals
                             item join SpinnerType.Selection " | " TextBoxTag.Text " | age " TextBoxAge.Text
          call TinyDB1.StoreValue  tag "animals"  valueToStore get global animals
          call refreshList
          set TextBoxTag.Text to ""
          set TextBoxAge.Text to ""
```

### Part D: Test (50–60 min)

1. Add 3 animals.
2. **Connect → Reset Connection**, then connect again (the app restarts).
3. The 3 animals are **still there**. Clap!

> "Now it is written in ink."

### Part E: Delete an animal, safely (60–75 min)

Tapping an item in a ListView fires `AfterPicking`. We ask first, because deleting by mistake is bad.

```
when ListViewAnimals.AfterPicking
do  call Notifier1.ShowChooseDialog
         message      join "Delete this animal? "  ListViewAnimals.Selection
         title        "Delete"
         button1Text  "Yes"
         button2Text  "No"
         cancelable   false

when Notifier1.AfterChoosing  choice
do  if  compare texts  get choice  =  "Yes"
    then  remove list item  list   get global animals
                            index  ListViewAnimals.SelectionIndex
          call TinyDB1.StoreValue  tag "animals"  valueToStore get global animals
          call refreshList
```

(`compare texts` is in **Text**. `get choice`: hover over the word `choice` on the event block.)

Test: tap an animal, press **No** (nothing happens), tap again, press **Yes** (it is gone, and stays gone after restart).

### Part F: Where does the data live? (75–82 min)

Draw three pictures on the board, side by side: a small notebook in a pocket, the co-op's big register book on the office table, and the store room with numbered sacks.

> "**TinyDB** is the notebook in **your** pocket. Only you can read it. If you lose the phone, you lose the notebook. If your neighbour has the same app, her notebook is different from yours."

> "In the **Databases** topic we built the co-op's **register book**: one shared book, with rules, that many clerks use at the same time. A big app does not keep the records in each phone. Each phone **asks** the shared database: *give me the animals of member 42*, or *save this new animal*. Then every phone sees the same records."

> "In the **Storage Buckets** topic we put photos in the **store room**: the bucket. The register book only keeps the label of the sack, the **key**, like `farms/0042/goat-12.jpg`. A big herd-book app would do the same: the photo of the goat goes in the bucket, and its key goes in the database row."

| | TinyDB (today) | Shared database (Databases topic) | Storage bucket (Storage Buckets topic) |
|---|---|---|---|
| Like | Notebook in your pocket | The co-op register book | The store room with labelled sacks |
| Keeps | Small values with a tag, e.g. the `animals` list | Rows in tables, with rules (`NOT NULL`, `CHECK`) | Big files: photos, videos, documents |
| Who sees it | Only this app on this phone | Every phone and computer allowed in | Anyone with the key and permission (or a share link) |
| Needs internet or a network | No | Yes, to reach the shared server | Yes, to reach the bucket |
| Lost if the phone is lost? | Yes | No | No |

> "So TinyDB is perfect for **one farmer's** herd book. For the whole **co-op**, with many phones, we would use the shared database and the bucket. Same idea, bigger box."

The full link (an app talking to a shared database and a bucket over the network) is beyond App Inventor in this course. Topics 8 (Websites) and 9 (Docker) show a website, database and bucket working together.

## Crop price variant

Same steps. Use tag `"prices"` and global `prices`. Fast groups: add a **Clear all** button that asks "Are you sure?" and then calls `TinyDB1.ClearAll` and sets `global prices` to `create empty list`. Warn: **ClearAll** deletes everything in that TinyDB. Use a second Notifier (`Notifier2`) for the "Clear all?" question, so its `AfterChoosing` does not mix with the delete question.

## Important facts about TinyDB (tell learners simply)

- The data stays **only on that phone**, inside that app. Another phone does not see it.
- If you **uninstall** the app, the data is gone.
- Data saved while testing in the **Companion** is separate from the installed app (Session 7). Don't be surprised if the installed app starts empty.
- TinyDB is not secret. Anyone who can open the phone can open the app. **Lock your phone.**

## Unplugged / no-computer fallback

- **The box game.** Use a real tin labelled `animals`. One learner is **ADD**: each time an animal is added, they write it on a slip and put it in the tin (StoreValue). Then the trainer says "The app closes!" and wipes the board (memory). "The app opens!" (Screen1.Initialize): a learner opens the tin and copies the slips back onto the board (GetValue). If the tin is empty, they start with a clean board (valueIfTagNotThere).
- Try a **wrong label**: put the slips in a tin labelled `Animals`, then look in `animals`. Nothing! Lesson: tags must match exactly.
- **Three boxes.** Put the tin (TinyDB) in one learner's pocket. Put a big book (the shared database) on the trainer's table and a box of photos (the bucket) beside it. Ask: *"A second learner wants to see your goats. Which one can she open?"* Only the book on the table.
- **Delete game:** a learner points at one line. The "Notifier" asks "Delete Goat 12? Yes or No?" Only on "Yes" is the slip removed from the tin.

## Check for understanding

| # | Question | Answer |
|---|---|---|
| 1 | What is the difference between memory and storage? | Memory is lost when the app closes; storage (TinyDB) keeps data. |
| 2 | When do we call `StoreValue`? | Every time the list changes (add or delete). |
| 3 | When do we call `GetValue`? | When the app opens: in `Screen1.Initialize`. |
| 4 | I saved with tag `"Animals"` and loaded with tag `"animals"`. What happens? | Nothing loads: they are different tags (capitals matter). |
| 5 | Two farmers have the herd-book app on their own phones. Can farmer A see farmer B's goats? Why? | No. TinyDB keeps data only on that phone, in that app. To share, the app would need a shared database. |
| 6 | In a big app, where would the photo of goat 12 go, and what would the database keep? | The photo goes in a storage bucket; the database row keeps its key (its label). |
| 7 | Practical: restart the app and show your saved animals. | Animals appear after restart. |

Tick **A5** (AP5) when the learner shows saved records after a restart **and** answers question 5 or 6 in their own words.

## Homework / practice

1. On paper, write the blocks for: *"When the app opens, show a message: Welcome back! You have X animals."* (Hint: `Notifier1.ShowAlert` and `length of list`, inside `Screen1.Initialize`, after `call refreshList`.)
2. Enter your real herd (or 5 crop prices) on the app if your group can lend you the phone.
3. Think: the water-point log needs the same pieces (list, save, load). Which ones?

## Trainer tips

- The commonest bug: `StoreValue` placed **outside** the `else`, or the tag typed differently in two places. Ask groups to read both tags aloud.
- Second commonest: `Screen1.Initialize` missing, so data is saved but never shown.
- If a group's old test data is messy, they can add a temporary button with `TinyDB1.ClearAll`, press it once, then delete the button.
- Video 6.5 (*Records app*) shows the whole herd book growing: text boxes, Save, TinyDB, a list that grows. Learners can rewatch it at home before Session 6.
- Don't rush the procedure idea. Repeat: *"Same steps many times? Make a procedure."* It is the same as a Scratch "My Block".
- Export `.aia` at the end. Next session starts a new app; this one is for Sessions 7–8.
