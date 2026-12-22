# Session 3: App Inventor and the Talking Greeting App

**Length:** 90 minutes · **Internet:** needed · **Outcomes:** AP3, AP4 · **Check:** A3 · **Videos:** 6.3, 6.4

## Objectives

Learners can:

1. Open MIT App Inventor in a browser and sign in (AP3).
2. Start a new project (AP3).
3. Tell the difference between the **Designer** (how it looks) and **Blocks** (what it does) (AP3).
4. Add a **Label**, **TextBox**, **Button** and **TextToSpeech** (AP3, AP4).
5. Connect a phone using the **MIT AI2 Companion** and see the app live (AP3).
6. Make a button speak a greeting (AP4).

## Materials

- 1 laptop per group, with Chrome or Firefox
- 1 Android phone per group, with **MIT AI2 Companion** already installed from the Play Store
- Internet; laptop and phone on the **same Wi-Fi**
- 1 Google account per group (created before the session)
- Group's paper prototype of the greeting app (from Session 2)
- Handout: `../handouts/app-inventor-quick-guide.md`
- Trainer: a finished greeting app exported as `greeting.aia` (backup)

## Before the session (trainer)

1. Make one Google account per group. Learners choose and type the password themselves. Write only the **email** on a card.
2. Install **MIT AI2 Companion** on every phone and open it once.
3. Test the Wi-Fi: open ai2.appinventor.mit.edu on a laptop, start a project, and connect one phone.
4. Export your finished greeting app as `.aia` to a USB stick.

## Timed plan

| Time | Activity |
|---|---|
| 0–10 min | Warm-up: Designer and Blocks = the shop and the shopkeeper |
| 10–25 min | Sign in, new project, tour of the screen |
| 25–45 min | Designer: build the greeting screen |
| 45–55 min | Connect the phone with the Companion |
| 55–75 min | Blocks: make the button work and speak |
| 75–85 min | Check for understanding (each group shows its phone) |
| 85–90 min | Export .aia, homework |

## Trainer script

**Warm-up (0–10 min).**

> "Think of a small shop in the market. There is the **shop front**: the shelves, the sign, the counter. Customers see it. And there is the **shopkeeper**: she listens, counts money, gives change. Customers do not see her thinking."

> "App Inventor has two sides. The **Designer** is the shop front: what the app looks like, the buttons and boxes. The **Blocks** side is the shopkeeper: what the app does when someone presses a button. You switch with two buttons at the top right: **Designer** and **Blocks**."

> "Remember Scratch? The blocks snap together like puzzle pieces. Same here."

**The magic sentence.** Write on the board:

```
WHEN  something happens   DO  something
when  Button1.Click       do  speak "Hello"
```

> "When the cock crows, do wake up. When the customer pays, do give the goods. When Button1 is clicked, do say hello. Every app is made of **when… do…**"

## Hands-on activity

### Part A: Sign in and start (10–25 min)

1. Open Chrome. In the address bar type: `ai2.appinventor.mit.edu` and press **Enter**.
2. Sign in with the group's Google account. The owner of the password types it.
3. If asked, accept the terms of service (read them together briefly).
4. Click **Projects → Start new project** (or the **Start new project** button).
5. Name: `Greeting` (no spaces). Click **OK**.

Tour of the Designer (point at the projector):

| Area | Where | What it is |
|---|---|---|
| **Palette** | Left | The "shop shelf" of parts: Button, Label, TextBox… |
| **Viewer** | Middle | A picture of the phone screen |
| **Components** | Right-middle | A list of everything you added |
| **Properties** | Far right | Settings for the selected part: text, colour, size |

### Part B: Build the screen in the Designer (25–45 min)

Follow the paper prototype.

1. From **Palette → User Interface**, drag a **Label** onto the Viewer.
   - In **Properties**, change **Text** to `Welcome!`. Set **FontSize** to `24`.
2. Drag a **TextBox** under it.
   - Set **Hint** to `Type your name`. Clear the **Text** box.
3. Drag a **Button** under it.
   - Set **Text** to `Say hello`. **FontSize** `20`. **Width** → **Fill parent**.
4. Drag another **Label** under the button. Clear its **Text**. Set **FontSize** `24`.
5. From **Palette → Media**, drag **TextToSpeech** onto the Viewer. It drops **below** the phone as a "Non-visible component". This is normal: it has no picture, it only speaks.

**Rename the parts (important).** In **Components**, select each one and click **Rename**:

| Old name | New name |
|---|---|
| Label1 | `LabelTitle` |
| TextBox1 | `TextBoxName` |
| Button1 | `ButtonHello` |
| Label2 | `LabelAnswer` |

> "If your goats all have the name *Goat*, you cannot say which one is sick. Give every part a clear name."

### Part C: Connect the phone (45–55 min)

1. On the laptop: **Connect → AI Companion**. A box with a **QR code** and a **6-letter code** appears.
2. On the phone: open **MIT AI2 Companion**.
3. Tap **scan QR code** and point the camera at the laptop screen, **or** type the 6 letters and tap **connect with code**.
4. Wait. The app appears on the phone. Change the Label text on the laptop. Watch the phone change!

If it does not connect:

- Check both are on the **same Wi-Fi**.
- On the laptop: **Connect → Reset Connection**, then try again.
- Make sure the Companion app is up to date.
- Backup: **Connect → USB** works with a cable, but the laptop needs the *aiStarter* program installed. Prepare that before class if you need it.

### Part D: Blocks (55–75 min)

Click **Blocks** (top right).

1. On the left, click **ButtonHello**. Drag out the gold block **`when ButtonHello.Click do`**.
2. Click **LabelAnswer**. Drag the green **`set LabelAnswer.Text to`** block into the `do` gap.
3. Click **Built-in → Text**. Drag the **`join`** block and plug it into `set LabelAnswer.Text to`.
4. Click **Text** again. Drag an empty **`" "`** block into the top of `join`. Click it and type `Hello, ` (with the space).
5. Click **TextBoxName**. Drag **`TextBoxName.Text`** into the bottom of `join`.
6. Click **TextToSpeech1**. Drag **`call TextToSpeech1.Speak message`** under the `set` block (still inside `do`).
7. Click **LabelAnswer**. Drag **`LabelAnswer.Text`** and plug it into `message`.

The finished blocks read like this:

```
when ButtonHello.Click
do  set LabelAnswer.Text to  join  "Hello, "
                                   TextBoxName.Text
    call TextToSpeech1.Speak  message  LabelAnswer.Text
```

Test on the phone: type your name, press **Say hello**. The phone shows and **speaks** "Hello, Amina". Turn the phone volume up.

**Extra (fast groups):** add an `if` so the app does not say "Hello, " to nobody:

```
when ButtonHello.Click
do  if  is empty  TextBoxName.Text
    then  set LabelAnswer.Text to "Please type your name"
    else  set LabelAnswer.Text to join "Hello, " TextBoxName.Text
    call TextToSpeech1.Speak message LabelAnswer.Text
```

(`is empty` is in **Built-in → Text**. `if then else`: drag `if` from **Control**, then click its blue gear to add `else`.)

### Save a copy (85–90 min)

**Projects → Export selected project (.aia) to my computer.** Copy the file to the USB stick. Name it with the group name, e.g. `Greeting_GroupA.aia`.

## Unplugged / no-computer fallback

If there is no internet or no connection:

- **Block cards.** Write the blocks on paper cards with the block colours: gold card `when ButtonHello.Click do`, green card `set LabelAnswer.Text to`, pink card `join`, `"Hello, "`, `TextBoxName.Text`, purple card `call TextToSpeech1.Speak`. Groups put the cards in the right order on the table.
- **Act it out.** One learner is the TextBox (holds a paper with a name). One is the Button. One is the Label (holds a blank paper). One is TextToSpeech. When the Button is "clicked" (tapped on the shoulder), the Label writes "Hello, ___" and the TextToSpeech person says it out loud.
- Next time the internet works, import the trainer's `greeting.aia` (**Projects → Import project (.aia) from my computer**) and test it.

## Check for understanding

| # | Question | Answer |
|---|---|---|
| 1 | What is the Designer for? | How the app looks (the shop front). |
| 2 | What is Blocks for? | What the app does (the shopkeeper). |
| 3 | Why does TextToSpeech1 appear below the phone and not on it? | It is non-visible: it has no picture, it only speaks. |
| 4 | What must be true for the QR code to connect? | Phone and laptop on the same Wi-Fi; Companion app open. |
| 5 | Practical: change the greeting to your local language ("Habari, …", "Mwaramutse, …", etc.) and make it speak. | Learner edits the text block and tests. |

Tick **A3** (AP3, AP4) for each learner who made the phone speak (each person in the group should press the button and explain one block).

## Homework / practice

1. Draw the blocks for a **"Goodbye"** button on paper (`when ButtonBye.Click do …`).
2. Think: what should your app say to a farmer arriving at the co-op? Example: *"Good morning, Mama Neema. Your maize delivery is recorded."* Write it down.
3. Read page 1 of `app-inventor-quick-guide.md`.

## Trainer tips

- Videos 6.3 (*App Inventor tour*) and 6.4 (*First app: say hello*) follow this session step by step. Groups that fall behind can watch them on a phone and catch up.
- **Rotate the mouse** every 10 minutes so everyone builds. Others read the steps aloud.
- The TextToSpeech voice and accent depend on the phone. Some phones speak local languages poorly. That is fine; it is the idea that matters. Session 8 covers this.
- If Google sign-in needs a phone code, the account owner handles it. Never type a learner's password for them.
- If the Companion keeps disconnecting, do not waste the session. Keep building on the laptop; the Viewer shows the design. Test at the end.
- Celebrate loudly the first time a phone speaks. This is the "hook" for the whole topic.
