# 6 · Apps: Video Scripts (6.1–6.7)

Scripts for the Apps lesson videos listed in [LEARNING-PLAN.md](../../LEARNING-PLAN.md) (section "6 · Apps"). Every video follows the lesson shape: **Hook → Show → Try it → Check → Recap → Next**. Facts match the lesson plans in [../lesson-plans/](../lesson-plans/00-overview.md).

**Notes for the video team**

- NARRATION is written for a text-to-speech voice first: numbers and symbols are spelled the way they should be spoken. Component names are split into words ("Button Hello", "Text to Speech one") so the voice reads them clearly. On-screen text keeps the real names (`ButtonHello`, `TextToSpeech1`).
- Narration speed: about 130 words per minute. Each video's narration is 2–4 minutes; word counts are given as a guide.
- Colours follow Part A: text brown, numbers blue, right = green ✓, wrong = red ✗. App Inventor blocks keep their real colours (events gold, setters green, calls purple, text pink, lists light blue, variables orange).
- Components named in VISUAL come from the Components table in the learning plan. New ones proposed here:
  - `PaperToPhone`: a pencil sketch of a phone screen that morphs, part by part, into a clean phone mock-up (reuses the `PhoneApp` frame).
  - `BlockSnap`: App Inventor-style blocks that slide in and snap together, with the slot that is filling highlighted. Use it when a real `ScreenRecording` is too busy.
  - `BeforeAfterPhone`: two `PhoneApp` frames side by side with a sliding divider.
- `ScreenRecording` clips should be recorded fresh from App Inventor before rendering, because the website changes. If a menu name differs from the script, change the ON-SCREEN TEXT and NARRATION to match the real screen and update the lesson plan too.

---

## 6.1 What is an app?

**Goal:** Learners can say that an app is a notebook that can think, with screens, buttons and data it remembers.
**Outcomes:** AP1 · **Session:** 1 · **Narration:** about 330 words (about 2 minutes 30 seconds)

### Hook (about 12 s)

- **ON-SCREEN TEXT:** A notebook that can think
- **NARRATION:** Here is a farmer's notebook. Monday, twelve goats. Tuesday, sold two. How many are left? The notebook cannot tell you. You must count. Now look at the phone. It can count for you. An app is a notebook that can think.
- **VISUAL:** `AnalogyCard`: left, a paper exercise book with "12 goats" and "sold 2" written in it and a question mark; right, a phone (`PhoneApp` frame) showing "10 goats left" in blue.

### Show (about 80 s)

**Beat 1: apps you already use**
- **ON-SCREEN TEXT:** You already use apps
- **NARRATION:** You already use apps every day. Mobile money. The calculator. The torch. The camera. WhatsApp. Each one is a small program on your phone. We call each one an app.
- **VISUAL:** `PhoneApp` home screen. Simple icons pop in one by one: money, calculator, torch, camera, chat bubble.

**Beat 2: input, thinking, output**
- **ON-SCREEN TEXT:** IN → THINK → OUT
- **NARRATION:** Most apps do three things. Something goes in. The app thinks. Something comes out. In mobile money, you type the number and the amount. That goes in. The app checks: is there enough money? That is the thinking. Then it shows: Sent. That comes out.
- **VISUAL:** Three boxes with arrows: IN, THINK, OUT. A phone number and an amount (blue numbers) slide into IN; a small gear turns in THINK; a green ✓ "Sent" appears in OUT.

**Beat 3: the calculator**
- **ON-SCREEN TEXT:** 5 + 3 → 8
- **NARRATION:** The calculator is the same. Five plus three goes in. The app adds. Eight comes out.
- **VISUAL:** The same three boxes. "5 + 3" in blue enters IN, "8" in blue leaves OUT.

**Beat 4: screens**
- **ON-SCREEN TEXT:** Screens
- **NARRATION:** Every app has three things. First, screens. A screen is what you see, like a page of the notebook.
- **VISUAL:** `PhoneApp` frame; the screen area glows and the label "Screen" appears.

**Beat 5: buttons**
- **ON-SCREEN TEXT:** Buttons
- **NARRATION:** Second, buttons. A button is where you press to make something happen. Send. Call. Save.
- **VISUAL:** A big "Save" button on the phone glows and is pressed by a finger; a ripple spreads.

**Beat 6: data it remembers**
- **ON-SCREEN TEXT:** Data it remembers
- **NARRATION:** Third, data it remembers. Close the contacts app and open it again. The names are still there. The app remembers. A screen in front. Data saved behind it.
- **VISUAL:** `PhoneApp` form fills in (animal, date, note) and the "Saved" tick appears. Then a small box labelled "data" slides out from behind the phone, holding the saved line.

### Try it (about 25 s)

- **ON-SCREEN TEXT:** ⏸ Open 3 apps. Say what each one is for.
- **NARRATION:** Your turn. Pause the video. Open three apps on your phone. For each one, say out loud: what goes in, what comes out, and what does it remember? Then press play.
- **VISUAL:** `PauseAndTry` with countdown ring and ⏸ icon; three empty app-icon outlines tick green one by one.

### Check (about 20 s)

- **ON-SCREEN TEXT:** What three things does every app have?
  - A. Screens, buttons, data it remembers ✓
  - B. A battery, a SIM card, a charger
  - C. Only pictures
- **NARRATION:** Quick question. What three things does every app have? A. Screens, buttons, and data it remembers. B. A battery, a SIM card, and a charger. C. Only pictures. … The answer is A. Screens to see, buttons to press, and data it keeps for you. The battery and SIM belong to the phone, not to the app.
- **VISUAL:** `Quiz` with a five-second countdown; A turns green ✓, B and C fade with red ✗.

### Recap (about 10 s)

- **ON-SCREEN TEXT:** 1. An app = a notebook that thinks · 2. In → think → out · 3. Screens, buttons, data
- **NARRATION:** Remember. An app is a notebook that can think. Something goes in, it thinks, something comes out. And every app has screens, buttons, and data it remembers.
- **VISUAL:** `Recap` card with three points.

### Next (about 5 s)

- **ON-SCREEN TEXT:** Next: Draw it first
- **NARRATION:** Next video: before we build an app, we draw it on paper.
- **VISUAL:** `Closing` card with a pencil and a phone outline.

---

## 6.2 Draw it first

**Goal:** Learners can sketch an app's screens on paper, name the parts, and test the sketch with a partner.
**Outcomes:** AP2 (prepares AP3) · **Session:** 2 · **Narration:** about 340 words (about 2 minutes 40 seconds)

### Hook (about 12 s)

- **ON-SCREEN TEXT:** Plan first. Build second.
- **NARRATION:** A builder does not start with bricks. First he draws the house. If the door is in the wrong place, he rubs it out. That is cheap. Breaking a wall is expensive. Apps are the same.
- **VISUAL:** `AnalogyCard`: a house plan on paper; an eraser rubs out a door and redraws it. Beside it, a finished wall with a hammer and a red ✗.

### Show (about 85 s)

**Beat 1: a paper prototype**
- **ON-SCREEN TEXT:** Paper prototype = first try
- **NARRATION:** We draw the app on paper first. We call it a paper prototype. Prototype means first try. Paper is cheap. A pencil can be rubbed out.
- **VISUAL:** `PaperToPhone` starts as an empty pencil outline of a phone on paper.

**Beat 2: Label**
- **ON-SCREEN TEXT:** Label = words to read
- **NARRATION:** At the top, we draw words to read. Welcome! In App Inventor, this is called a Label.
- **VISUAL:** Pencil writes "Welcome!" at the top; the tag "Label" pops beside it.

**Beat 3: TextBox**
- **ON-SCREEN TEXT:** TextBox = type in it
- **NARRATION:** Under it, a box to type in. Type your name. This is a Text Box.
- **VISUAL:** Pencil draws a rectangle with grey hint "Type your name"; tag "TextBox".

**Beat 4: Button**
- **ON-SCREEN TEXT:** Button = press it
- **NARRATION:** Then something to press. Say hello. This is a Button. Make it big, as big as your thumb.
- **VISUAL:** Pencil draws a big rounded button "SAY HELLO"; a thumb outline fits over it; tag "Button".

**Beat 5: what happens**
- **ON-SCREEN TEXT:** When I press… the app…
- **NARRATION:** Now draw an arrow. When I press Say hello, the phone says, Hello, Amina. Every button needs an arrow to what happens next.
- **VISUAL:** A pencil arrow from the button to an empty label at the bottom, which fills with "Hello, Amina!". A speech bubble appears.

**Beat 6: more parts**
- **ON-SCREEN TEXT:** Spinner · ListView · Notifier
- **NARRATION:** Bigger apps need more parts. A Spinner lets you choose: Goat, Cow, Sheep. A List View shows many lines. A Notifier is a pop-up, like Saved. On paper, use a sticky note.
- **VISUAL:** Second sketch: the herd book from the handout. A drop-down "Goat ▼" (tag Spinner), lines of animals (tag ListView), and a yellow sticky note "Saved!" slapped on (tag Notifier).

**Beat 7: paper becomes a phone**
- **ON-SCREEN TEXT:** Same parts on the computer
- **NARRATION:** Learn these names. Next time, you will find the same names on the computer, and your drawing becomes a real app.
- **VISUAL:** `PaperToPhone` morphs the pencil greeting sketch into a clean phone screen, part by part, each tag staying in place.

**Beat 8: test with a partner**
- **ON-SCREEN TEXT:** One person plays the phone
- **NARRATION:** Now test it. The user presses with a finger. One person is the phone. The phone does not talk. It only puts down the next screen. Watch where the user gets stuck, then change your drawing.
- **VISUAL:** Two cartoon hands: one taps the paper button; the other slides a new paper screen on top. A small note "Got stuck here" appears, then the eraser fixes it.

### Try it (about 25 s)

- **ON-SCREEN TEXT:** ⏸ Draw the greeting app. Draw the arrow.
- **NARRATION:** Pause the video. Draw the greeting app on paper: a Label, a Text Box, a big Button, and an empty Label for the answer. Draw the arrow: what happens when I press the button? Then press play.
- **VISUAL:** `PauseAndTry` with countdown ring; the four parts appear as ghost outlines.

### Check (about 20 s)

- **ON-SCREEN TEXT:** Why draw on paper first?
  - A. It looks nicer
  - B. It is cheap and quick to change ✓
  - C. The computer needs a drawing
- **NARRATION:** Why do we draw the app on paper first? A. It looks nicer. B. It is cheap and quick to change. C. The computer needs a drawing. … The answer is B. We find mistakes on paper, before we build, when fixing them is cheap.
- **VISUAL:** `Quiz`, five-second countdown, B turns green ✓.

### Recap (about 10 s)

- **ON-SCREEN TEXT:** 1. Draw it first · 2. Label, TextBox, Button · 3. Test with a partner, then change
- **NARRATION:** Remember. Draw your app first. Use the right names: Label, Text Box, Button. Test it with a partner, then change one thing.
- **VISUAL:** `Recap` card.

### Next (about 5 s)

- **ON-SCREEN TEXT:** Next: App Inventor tour
- **NARRATION:** Next video: we open App Inventor and find these parts on the computer.
- **VISUAL:** `Closing` card.

---

## 6.3 App Inventor tour

**Goal:** Learners can find their way around MIT App Inventor: sign in, start a project, tell Designer from Blocks, and connect a phone with the AI2 Companion.
**Outcomes:** AP3 · **Session:** 3 · **Narration:** about 350 words (about 2 minutes 40 seconds)

### Hook (about 12 s)

- **ON-SCREEN TEXT:** Shop front + shopkeeper
- **NARRATION:** Think of a shop at the market. Customers see the shop front: the shelves, the sign, the counter. Behind it is the shopkeeper. She listens, counts the money and gives the change. App Inventor has both.
- **VISUAL:** `AnalogyCard`: a market stall front on the left; a shopkeeper counting coins on the right.

### Show (about 90 s)

**Beat 1: open the website**
- **ON-SCREEN TEXT:** ai2.appinventor.mit.edu
- **NARRATION:** Open Chrome. Type a i two dot app inventor dot m i t dot e d u, and press Enter. Sign in with your group's Google account.
- **VISUAL:** `ScreenRecording` of the browser; the address is typed; zoom on the address bar; `Keycap` "Enter" in the corner. The password field is blurred.

**Beat 2: start a project**
- **ON-SCREEN TEXT:** Projects → Start new project
- **NARRATION:** Click Projects, then Start new project. Name it Greeting, with no spaces. Click OK.
- **VISUAL:** `ScreenRecording` with yellow click ripples on Projects and Start new project; the name "Greeting" is typed.

**Beat 3: the Designer**
- **ON-SCREEN TEXT:** Designer = shop front
- **NARRATION:** This is the Designer, the shop front: how the app looks. On the left, the Palette: the shelf of parts. In the middle, the Viewer: a picture of the phone. On the right, Components, your list of parts, and Properties, their settings.
- **VISUAL:** `ScreenRecording` zoomed; a highlight box moves to Palette, Viewer, Components, Properties in turn, each with its label.

**Beat 4: drag a part in**
- **ON-SCREEN TEXT:** Drag. Then rename.
- **NARRATION:** Drag a Button onto the phone. In Components, click Rename and give it a clear name: Button Hello. If all your goats are called Goat, which one is sick?
- **VISUAL:** Button dragged onto the Viewer; the Rename box changes "Button1" to "ButtonHello".

**Beat 5: the Blocks**
- **ON-SCREEN TEXT:** Blocks = shopkeeper
- **NARRATION:** Now click Blocks, at the top right. This is the shopkeeper: what the app does. Blocks snap together like Scratch. Click Designer to go back.
- **VISUAL:** Highlight on the Designer and Blocks buttons at the top right; the screen switches to the Blocks editor and back.

**Beat 6: connect the phone**
- **ON-SCREEN TEXT:** Connect → AI Companion
- **NARRATION:** To see your app on a phone, click Connect, then A I Companion. A QR code appears. On the phone, open the A I two Companion app and tap scan QR code, or type the six letters.
- **VISUAL:** `ScreenRecording` of the Connect menu; then split screen with a phone (`PhoneApp` frame) showing the Companion app scanning the QR code.

**Beat 7: same Wi-Fi**
- **ON-SCREEN TEXT:** Same Wi-Fi!
- **NARRATION:** Phone and laptop must be on the same Wi-Fi. If it fails, click Reset Connection and try again.
- **VISUAL:** A laptop and a phone both linked to one Wi-Fi router icon with green ✓; then the router is split into two and a red ✗ appears.

**Beat 8: live**
- **ON-SCREEN TEXT:** Change it here → see it there
- **NARRATION:** Change a Label on the laptop. The phone changes too. That is live testing.
- **VISUAL:** Split screen: Label text changed in Properties; the phone screen updates a moment later.

### Try it (about 25 s)

- **ON-SCREEN TEXT:** ⏸ Start a project. Add a Button. Rename it.
- **NARRATION:** Pause the video. Start a new project. Drag in one Button and rename it Button Hello. Then switch to Blocks and back to Designer. Press play when you are done.
- **VISUAL:** `PauseAndTry` with countdown ring.

### Check (about 20 s)

- **ON-SCREEN TEXT:** Where do you choose what the app DOES?
  - A. Designer
  - B. Blocks ✓
  - C. Palette
- **NARRATION:** Where do you tell the app what to do when a button is pressed? A. The Designer. B. The Blocks. C. The Palette. … The answer is B. Blocks is the shopkeeper: what the app does. The Designer, with its Palette, is the shop front: how it looks.
- **VISUAL:** `Quiz`, B turns green ✓.

### Recap (about 10 s)

- **ON-SCREEN TEXT:** 1. Designer = how it looks · 2. Blocks = what it does · 3. Companion + same Wi-Fi
- **NARRATION:** Remember. The Designer is how it looks. The Blocks are what it does. Connect the phone with the Companion, on the same Wi-Fi.
- **VISUAL:** `Recap` card.

### Next (about 5 s)

- **ON-SCREEN TEXT:** Next: First app, say hello
- **NARRATION:** Next video: we make the phone say hello.
- **VISUAL:** `Closing` card.

---

## 6.4 First app: say hello

**Goal:** Learners can build the greeting app: type a name, press a button, and the phone shows and speaks "Hello".
**Outcomes:** AP4, AP3 · **Session:** 3 · **Narration:** about 330 words (about 2 minutes 30 seconds)

### Hook (about 12 s)

- **ON-SCREEN TEXT:** WHEN … DO …
- **NARRATION:** When the cock crows, the farmer wakes up. When the customer pays, the seller gives the goods. Every app works the same way. When something happens, do something.
- **VISUAL:** `AnalogyCard`: a cock crowing → a farmer sitting up. The words WHEN and DO in large gold letters.

### Show (about 90 s)

**Beat 1: the screen**
- **ON-SCREEN TEXT:** Label · TextBox · Button · Label
- **NARRATION:** In the Designer, build the screen from our drawing. A Label: Welcome. A Text Box: Type your name. A Button: Say hello. And an empty Label for the answer.
- **VISUAL:** `ScreenRecording`: parts dragged onto the Viewer, each with its zoom and click ripple.

**Beat 2: rename**
- **ON-SCREEN TEXT:** TextBoxName · ButtonHello · LabelAnswer
- **NARRATION:** Rename them. Text Box Name. Button Hello. Label Answer.
- **VISUAL:** Components list; the three names change one by one.

**Beat 3: the speaking part**
- **ON-SCREEN TEXT:** Media → TextToSpeech
- **NARRATION:** From Media, drag in Text to Speech. It drops below the phone. It has no picture. It only speaks.
- **VISUAL:** `ScreenRecording`: TextToSpeech1 lands under the Viewer under "Non-visible components"; a small speaker icon pulses.

**Beat 4: the event block**
- **ON-SCREEN TEXT:** when ButtonHello.Click
- **NARRATION:** Now click Blocks. Click Button Hello and drag out the gold block: when Button Hello dot Click, do. This is our when.
- **VISUAL:** `BlockSnap`: the gold event block slides onto the workspace.

**Beat 5: set the label**
- **ON-SCREEN TEXT:** set LabelAnswer.Text to join "Hello, " TextBoxName.Text
- **NARRATION:** Inside do, put the green block: set Label Answer dot Text to. Plug in a pink join block. In the top of join, a text block that says Hello, comma, space. In the bottom, Text Box Name dot Text, the name the person typed.
- **VISUAL:** `BlockSnap`: green setter snaps into "do"; pink `join` snaps in; the two slots fill one after the other, each glowing as it fills.

**Beat 6: speak it**
- **ON-SCREEN TEXT:** call TextToSpeech1.Speak message LabelAnswer.Text
- **NARRATION:** Under it, the purple block: call Text to Speech one dot Speak. For the message, plug in Label Answer dot Text. Now the phone says what the label shows.
- **VISUAL:** `BlockSnap`: purple call block snaps under the setter; the getter plugs into "message". The full stack glows.

**Beat 7: test it**
- **ON-SCREEN TEXT:** Hello, Amina!
- **NARRATION:** Turn the volume up. Type a name: Amina. Press Say hello. The phone shows Hello, Amina, and says it out loud.
- **VISUAL:** Split screen: the blocks on the left; `PhoneApp` frame on the right. "Amina" is typed, the button is pressed, "Hello, Amina!" appears, a speech wave animates. Audio: the phone's voice says "Hello, Amina".

**Beat 8: save a copy**
- **ON-SCREEN TEXT:** Projects → Export (.aia)
- **NARRATION:** Last, keep a copy. Projects, Export selected project, dot a i a, to my computer. Copy it to a USB stick.
- **VISUAL:** `ScreenRecording` of the Projects menu; a file "Greeting_GroupA.aia" drops into a USB stick icon.

### Try it (about 25 s)

- **ON-SCREEN TEXT:** ⏸ Greet in your own language
- **NARRATION:** Pause the video. Change the greeting to your own language. Click the text block and type your word for hello. Test it on the phone. Does it speak? Then press play.
- **VISUAL:** `PauseAndTry`; the text block "Hello, " flickers into "Habari, " then "Mwaramutse, ".

### Check (about 20 s)

- **ON-SCREEN TEXT:** Why is TextToSpeech1 below the phone?
  - A. It is broken
  - B. It has no picture. It only speaks ✓
  - C. It is hidden by mistake
- **NARRATION:** Why does Text to Speech one appear below the phone, not on it? A. It is broken. B. It has no picture, it only speaks. C. It is hidden by mistake. … The answer is B. It is a non-visible component. You hear it; you do not see it.
- **VISUAL:** `Quiz`, B green ✓.

### Recap (about 10 s)

- **ON-SCREEN TEXT:** 1. when … do … · 2. join "Hello, " + name · 3. TextToSpeech speaks
- **NARRATION:** Remember. Every app is when, do. Join puts Hello and the name together. Text to Speech makes the phone talk.
- **VISUAL:** `Recap` card.

### Next (about 5 s)

- **ON-SCREEN TEXT:** Next: Records app
- **NARRATION:** Next video: an app that remembers your animals.
- **VISUAL:** `Closing` card.

---

## 6.5 Records app

**Goal:** Learners can build a records app (the livestock register) that adds records to a list and saves them with TinyDB, and say how TinyDB differs from a shared database and a bucket.
**Outcomes:** AP5 (also AP3, AP6 as preparation) · **Sessions:** 4, 5 (revision for 6) · **Narration:** about 365 words (about 2 minutes 50 seconds)

### Hook (about 12 s)

- **ON-SCREEN TEXT:** Water on your hand, or ink in a box?
- **NARRATION:** Write Goat twelve on your hand with water. Wait. It dries. Gone. Now write it on paper and put it in a box with a lid. Tomorrow it is still there. Today our app learns to keep things in the box.
- **VISUAL:** `AnalogyCard`: a wet finger writes on a hand and the text fades; a paper slip goes into a tin labelled "animals" and the lid closes.

### Show (about 90 s)

**Beat 1: the screen**
- **ON-SCREEN TEXT:** Spinner · TextBox · ADD · ListView
- **NARRATION:** Here is the herd book. A Spinner for the animal, boxes for tag and age, a big green ADD button, and a List View.
- **VISUAL:** `PhoneApp` frame builds the herd book screen part by part, matching the Session 4 table.

**Beat 2: the list in a tin**
- **ON-SCREEN TEXT:** initialize global animals to create empty list
- **NARRATION:** In Blocks, we make a variable called animals, starting as an empty list. A variable is a labelled tin. Inside are all the lines of the herd book.
- **VISUAL:** `VariableJar` labelled "animals", empty; the orange `initialize global` block appears with a light blue `create empty list` block.

**Beat 3: ADD a line**
- **ON-SCREEN TEXT:** add items to list
- **NARRATION:** When ADD is pressed: if the tag is empty, show a message. If not, join animal, tag and age into one line, and add it to the list.
- **VISUAL:** `BlockSnap` of the `ButtonAdd.Click` stack. On the phone: "Goat | 12 | age 2" drops into the jar and into the ListView; "Animals: 1" with the 1 in blue.

**Beat 4: the surprise**
- **ON-SCREEN TEXT:** Restart… gone!
- **NARRATION:** Add three animals. Restart the app. Gone! The list was only in memory, like water on your hand.
- **VISUAL:** The phone flickers off and on; the list empties; the jar empties; a red ✗.

**Beat 5: TinyDB stores**
- **ON-SCREEN TEXT:** TinyDB1.StoreValue tag "animals"
- **NARRATION:** So we add Tiny D B, from Storage. D B means database. Every time the list changes, call Store Value, with the tag animals. The tag is the label on the box.
- **VISUAL:** A tin labelled "TinyDB · animals" appears beside the phone; on each ADD, a copy of the list flies into the tin. `BlockSnap` shows the purple StoreValue block inside `else`.

**Beat 6: load when the app opens**
- **ON-SCREEN TEXT:** when Screen1.Initialize → GetValue
- **NARRATION:** When the app opens, Get Value takes the list out of the box. Restart now. The animals come back. Written in ink.
- **VISUAL:** The phone restarts; lines fly from the tin back into the ListView; green ✓; "Animals: 3".

**Beat 7: same spelling**
- **ON-SCREEN TEXT:** "animals" ≠ "Animals"
- **NARRATION:** Careful. Small a animals and big A Animals are two different boxes.
- **VISUAL:** Two tins, "animals" and "Animals"; a slip goes in one, the hand opens the other and finds it empty; red ✗.

**Beat 8: where the data lives**
- **ON-SCREEN TEXT:** One phone · Shared database · Bucket
- **NARRATION:** Tiny D B is a notebook in your pocket. Only this phone can read it. For the whole co-op, many phones share one database, like the register book. And a goat's photo goes in a storage bucket. The database keeps its key.
- **VISUAL:** Three panels: a phone with a small tin; several phones linked to one `DbTable` labelled "shared database"; `PersistFlow` showing a goat photo going into a `BucketView` with the key `farms/0042/goat-12.jpg` and the key written into a table row.

### Try it (about 25 s)

- **ON-SCREEN TEXT:** ⏸ Add 3 animals. Restart. Still there?
- **NARRATION:** Pause the video. Add three animals to your app. Then restart it: Connect, Reset Connection, and connect again. Are your three animals still there? Press play when you have checked.
- **VISUAL:** `PauseAndTry`; three green ticks fill in one by one.

### Check (about 20 s)

- **ON-SCREEN TEXT:** Farmer A and farmer B each have the app. Can A see B's goats?
  - A. Yes, always
  - B. No. TinyDB stays on one phone ✓
  - C. Only on Sundays
- **NARRATION:** Two farmers each have the herd book app on their own phone. Can farmer A see farmer B's goats? A. Yes, always. B. No, Tiny D B stays on one phone. C. Only on Sundays. … The answer is B. To share records, the app would need a shared database.
- **VISUAL:** `Quiz`, B green ✓.

### Recap (about 10 s)

- **ON-SCREEN TEXT:** 1. Memory forgets · 2. StoreValue saves, GetValue loads · 3. TinyDB = one phone only
- **NARRATION:** Remember. Memory forgets when the app closes. Store Value saves, Get Value loads when the app opens. And Tiny D B lives on one phone only.
- **VISUAL:** `Recap` card.

### Next (about 5 s)

- **ON-SCREEN TEXT:** Next: Test and share
- **NARRATION:** Next video: we test the app and put it on other phones.
- **VISUAL:** `Closing` card.

---

## 6.6 Test and share

**Goal:** Learners can test an app, build an APK, install it, share it safely, and keep the `.aia` backup.
**Outcomes:** AP7 (build and share), AP3 · **Session:** 7 · **Narration:** about 370 words (about 2 minutes 50 seconds)

### Hook (about 12 s)

- **ON-SCREEN TEXT:** Test before the village drinks
- **NARRATION:** When a new borehole is drilled, does the village drink straight away? No. First they test it. Is the water clean? Does the pump work? Apps are the same. We test first, then we share.
- **VISUAL:** `AnalogyCard`: a new borehole with a water-test bottle and a green ✓.

### Show (about 90 s)

**Beat 1: hunt the bugs**
- **ON-SCREEN TEXT:** Bug = a mistake in an app
- **NARRATION:** A mistake in an app is a bug. Try to break your app. Press Save with empty boxes. Restart, and check your records are still there.
- **VISUAL:** `ChecklistTicker` showing the test checklist; items tick green one by one; one item shows a small bug icon that is then fixed.

**Beat 2: practice field and real harvest**
- **ON-SCREEN TEXT:** Companion = practice · APK = real
- **NARRATION:** The Companion is the practice field: the app runs only while the laptop is connected. The A P K is the harvest: the app packed in one file, like maize in a sack.
- **VISUAL:** Left: a phone tied to a laptop by a dotted Wi-Fi line. Right: a sack labelled "APK" with the app icon.

**Beat 3: name, icon, version**
- **ON-SCREEN TEXT:** Project Properties: AppName · Icon · VersionCode 1
- **NARRATION:** Open Project Properties. Name the app, Herd Book. Choose a square icon. Version Code one, Version Name one point zero. Next time, a bigger number.
- **VISUAL:** `ScreenRecording` of the Project Properties box; zoom on each field. (If the recorded App Inventor version shows these in Screen1's Properties, record that instead and change the on-screen text.)

**Beat 4: build**
- **ON-SCREEN TEXT:** Build → Android App (.apk)
- **NARRATION:** Click Build, then Android App, dot a p k. Not the App Bundle; that is for the Play Store.
- **VISUAL:** `ScreenRecording` of the Build menu with a red ✗ on "Android App Bundle (.aab)" and a green ✓ on "Android App (.apk)".

**Beat 5: onto the phone**
- **ON-SCREEN TEXT:** Scan the QR code, or download
- **NARRATION:** Scan the QR code with the phone, and the A P K downloads. Or download it, and copy it to the phone with a USB cable.
- **VISUAL:** Split screen: the QR code on the laptop; the phone scans and a download arrow fills. Then a USB cable alternative.

**Beat 6: the warning**
- **ON-SCREEN TEXT:** Allow from this source → Install → turn it OFF again
- **NARRATION:** The phone warns about unknown apps. For your own app, tap Settings, allow this source, and tap Install. Afterwards, turn that switch off again.
- **VISUAL:** `PhoneApp` frame showing a generic warning screen; a switch flips on, Install is tapped, the app icon appears on the home screen, then the switch flips off with a green ✓.

**Beat 7: share it**
- **ON-SCREEN TEXT:** USB · Bluetooth · Quick Share · USB stick
- **NARRATION:** To share it, use a USB cable, Bluetooth, Quick Share, or a USB stick. No internet needed.
- **VISUAL:** One phone in the centre; arrows to other phones with small icons for cable, Bluetooth, Quick Share and USB stick.

**Beat 8: keep the recipe**
- **ON-SCREEN TEXT:** .aia = recipe · .apk = cooked food
- **NARRATION:** Always keep the dot a i a. It is the recipe; you can change it. The A P K is the cooked food; it cannot become the recipe again.
- **VISUAL:** A recipe card labelled ".aia" and a bowl of food labelled ".apk"; a pencil edits the card; an arrow from bowl back to card gets a red ✗.

### Try it (about 25 s)

- **ON-SCREEN TEXT:** ⏸ Install your APK. Open it from its icon.
- **NARRATION:** Pause the video. Build your A P K and install it on a phone. Open the app from its own icon. Remember: it starts empty, because it has its own Tiny D B. Add one record. Then press play.
- **VISUAL:** `PauseAndTry` with countdown; the app icon on a home screen glows.

### Check (about 20 s)

- **ON-SCREEN TEXT:** A stranger sends "FreeAirtime.apk". You…
  - A. Install it quickly
  - B. Do not install it. Delete it ✓
  - C. Send it to friends
- **NARRATION:** A stranger sends you a file called Free Airtime dot a p k. What do you do? A. Install it quickly. B. Do not install it, and delete it. C. Send it to your friends. … The answer is B. Only install A P K files from people you know and trust. Files from strangers can steal your money and messages.
- **VISUAL:** `Quiz`, B green ✓; A and C red ✗.

### Recap (about 10 s)

- **ON-SCREEN TEXT:** 1. Test first · 2. Build the APK, share it · 3. Keep the .aia
- **NARRATION:** Remember. Test first and fix the bugs. Build the A P K and share it safely. Keep the dot a i a recipe.
- **VISUAL:** `Recap` card.

### Next (about 5 s)

- **ON-SCREEN TEXT:** Next: Apps for everyone
- **NARRATION:** Next video: making apps that everyone can use, even people who read little.
- **VISUAL:** `Closing` card.

---

## 6.7 Apps for everyone

**Goal:** Learners can change an app so people who read little can use it: icons, big buttons, colour with pictures, speech and the local language, then test it with a real user.
**Outcomes:** AP7 (design for low literacy), AP2 · **Session:** 8 · **Narration:** about 330 words (about 2 minutes 35 seconds)

### Hook (about 12 s)

- **ON-SCREEN TEXT:** The market has no small print
- **NARRATION:** At the market, how do you find the meat stall, even without reading the sign? You see the meat. You hear the seller. You know the red bucket is for tomatoes. Good apps work like the market.
- **VISUAL:** `AnalogyCard`: a market scene with stalls; icons of meat, a shouting seller (sound waves) and a red bucket of tomatoes.

### Show (about 80 s)

**Beat 1: before**
- **ON-SCREEN TEXT:** Before
- **NARRATION:** Here is our app before. Small English words. Small buttons. Can a grandmother with weak eyes use it? Not easily.
- **VISUAL:** `BeforeAfterPhone`: left phone shows the herd book with tiny text and thin buttons; a squinting face icon.

**Beat 2: pictures**
- **ON-SCREEN TEXT:** 1. Pictures, not only words
- **NARRATION:** Rule one. Pictures, not only words. Draw a simple icon, photograph it, upload it, and set it as the button's Image.
- **VISUAL:** A thick-marker drawing of a goat is photographed, then appears on the Add button. The divider slides to show the "after" phone.

**Beat 3: big buttons**
- **ON-SCREEN TEXT:** 2. Big buttons
- **NARRATION:** Rule two. Big buttons. Fill parent wide, eighty pixels high, font size twenty-four. At the bottom, where the thumb reaches.
- **VISUAL:** The Save button grows to full width; a thumb outline fits it; the numbers 80 and 24 appear in blue.

**Beat 4: colour, never alone**
- **ON-SCREEN TEXT:** 3. Colour + picture
- **NARRATION:** Rule three. Colour helps, but never alone. Some people cannot tell red from green. Save is green with a tick. Delete is red with a cross.
- **VISUAL:** Two buttons, green with ✓ and red with ✗; then the same buttons in grey (as some people see them) where the ✓ and ✗ still make the meaning clear.

**Beat 5: the app talks**
- **ON-SCREEN TEXT:** 4. The app talks
- **NARRATION:** Rule four. The app talks. Use Text to Speech. After saving, the phone says: Saved.
- **VISUAL:** `BlockSnap`: a purple `call TextToSpeech1.Speak` block snaps into the `else` part; the phone shows sound waves and the word "Saved ✓".

**Beat 6: our language**
- **ON-SCREEN TEXT:** 5. Our language, few words
- **NARRATION:** Rule five. Our language, few words. If the phone's voice speaks it badly, record your own voice and play it with a Sound component.
- **VISUAL:** Button labels flip from English to a local-language placeholder (taken from the language file); a microphone records a clip that is attached to a Sound component.

**Beat 7: after**
- **ON-SCREEN TEXT:** After
- **NARRATION:** Here is the app after. Faster for everyone, not only for people who read little.
- **VISUAL:** `BeforeAfterPhone`: the divider slides fully to the "after" phone; a smiling face icon.

**Beat 8: test with a real user**
- **ON-SCREEN TEXT:** Don't help. Don't point. Watch.
- **NARRATION:** Now give the phone to a real user, a farmer or a water committee member. Say only: please add one goat. Do not help. Do not point. Watch where they stop. Then fix one thing.
- **VISUAL:** Cartoon: a user holds the phone; the maker stands back with hands behind the back; a note "Stopped here" appears, then a fix.

### Try it (about 25 s)

- **ON-SCREEN TEXT:** ⏸ Make one change. Test it with someone.
- **NARRATION:** Pause the video. Choose one rule. Change your app: a picture, a bigger button, a spoken message, or your own language. Then give the phone to someone who did not build it, and watch. Press play when you are done.
- **VISUAL:** `PauseAndTry` with five small rule icons; one lights up.

### Check (about 20 s)

- **ON-SCREEN TEXT:** Why not use colour alone?
  - A. Colour is too expensive
  - B. Some people cannot tell colours apart ✓
  - C. Phones have no colour
- **NARRATION:** Why should we never use colour alone? A. Colour is too expensive. B. Some people cannot tell colours apart. C. Phones have no colour. … The answer is B. Some people cannot tell red from green. A tick or a cross makes the meaning clear for everyone.
- **VISUAL:** `Quiz`, B green ✓.

### Recap (about 10 s)

- **ON-SCREEN TEXT:** 1. Pictures + big buttons · 2. The app talks, in our language · 3. Test with a real user
- **NARRATION:** Remember. Pictures and big buttons. An app that talks, in our language. And always test with a real user.
- **VISUAL:** `Recap` card.

### Next (about 5 s)

- **ON-SCREEN TEXT:** Next topic: How the Internet Works
- **NARRATION:** Well done. You are app makers now. Next topic: how the internet works.
- **VISUAL:** `Closing` card with each group's app icon on a board.
