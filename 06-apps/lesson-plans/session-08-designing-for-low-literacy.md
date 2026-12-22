# Session 8: Apps for Everyone (Icons, Big Buttons, Sound, Local Language)

**Length:** 90 minutes · **Internet:** needed for building; the design work is offline · **Outcomes:** AP7 (design for low literacy), AP2, AP3 · **Check:** A8, then the topic check · **Video:** 6.7

## Objectives

Learners can:

1. Name 5 ways to make an app easy for people who read little or see poorly (AP7).
2. Replace words with **icons** (pictures) and make **big buttons** (AP7).
3. Use **colour** carefully (green = go/save, red = stop/delete) but never colour alone (AP7).
4. Make the app **speak** its buttons and messages with **TextToSpeech** (AP7, AP4).
5. Change the app's words into the **local language** (AP7).
6. Test the app with a real user and improve it (AP2, AP7).

## Materials

- Laptops, phones (Companion or installed APK), internet for building
- The groups' apps from Sessions 4–7
- Paper, markers, sticky notes
- Small, simple pictures for icons: draw them on paper and photograph them with a phone, then upload. (Or use free icon sets you have downloaded in advance and checked the licence.)
- A "real user" or two if possible: a farmer, a market seller, a water committee member who is not in the class

## Timed plan

| Time | Activity |
|---|---|
| 0–10 min | Warm-up: the market without words |
| 10–25 min | Five rules for apps everyone can use |
| 25–40 min | Paper redesign of one screen |
| 40–70 min | Build: icons, big buttons, speaking buttons, local language |
| 70–85 min | Test with a real user; improve |
| 85–90 min | Check for understanding, celebrate |

## Trainer script

**Warm-up (0–10 min).**

> "Think of the market. How do you know which stall sells meat, even if you cannot read the sign? You see the meat. You hear the seller shouting. You know the red bucket is for tomatoes. You do not need to read."

> "Many people in our villages read a little, or not at all, or read better in our own language. Many older people cannot see small writing. If our app only has small English words, they cannot use it. Today we make our apps work **like the market**: pictures, colours, sound, and our own language."

> "This is not 'making the app simple for simple people'. It makes the app **faster for everyone**. Even a professor finds the green button faster than reading."

## Five rules (10–25 min)

Write on the board with a small drawing next to each:

| # | Rule | How in App Inventor |
|---|---|---|
| 1 | **Pictures, not only words** | Button **Image** property: upload an icon. Keep a short word too if you can. |
| 2 | **Big buttons** | Button **Width**: Fill parent; **Height**: 80+ pixels; **FontSize**: 24+ |
| 3 | **Colour helps, but never alone** | Green Save with a ✓ picture; red Delete with an ✗ picture. Some people cannot tell red from green. (A button with an **Image** does not show its BackgroundColor, so draw the colour into the picture: a ✓ on a green square.) |
| 4 | **The app talks** | `TextToSpeech1.Speak` when a button is pressed or a message appears |
| 5 | **Our language, few words** | Change every Text, Hint and message to the local language. One idea per screen. |

Extra good habits:

- Put the most-used button at the **bottom**, where the thumb is.
- Use **Spinners** (choices) instead of typing wherever you can.
- Confirm actions with sound **and** a picture ("Saved ✓" + voice "Saved").
- Use numbers people know: animal counts, prices in the local currency.

## Paper redesign (25–40 min)

Each group takes its paper prototype from Session 2 and redraws ONE screen with the five rules. No English allowed except numbers! Show it to another group: can they guess what every button does without being told?

## Hands-on activity: build it (40–70 min)

Choose at least **two** of these changes. Strong groups do all.

**1. Icon buttons.**

1. Draw a simple icon on paper (a goat, a floppy disk/tick for Save, a tap). Photograph it, keep it square and small.
2. Copy the photo to the laptop (USB cable).
3. Designer → **Media → Upload File** → choose the picture.
4. Select `ButtonAdd` (or `ButtonSave`). Set **Image** to the picture. Keep **Text** short, e.g. `+` or the local word for "Add".
5. Note: when a button has an **Image**, its **BackgroundColor** no longer shows. If you want a green Save button with a picture, draw the tick on a green square.

**2. Big buttons.** For every button: **Width** Fill parent, **Height** 80 pixels, **FontSize** 24. For TextBoxes: **FontSize** 22.

**3. Speaking app.** Add **TextToSpeech** (Media) if not already there. Then:

```
when Screen1.Initialize
do  ... (the loading blocks from before) ...
    call TextToSpeech1.Speak  message  "Welcome. Press the green button to add an animal."

when ButtonAdd.Click
do  if  is empty  TextBoxTag.Text
    then  call Notifier1.ShowAlert  notice "Please type the tag or name"
    else  ... (the add and save blocks from before) ...
          call TextToSpeech1.Speak  message  "Saved"
```

Put "Saved" inside the **`else`** part, after `call refreshList`. If it is outside the `if`, the phone says "Saved" even when nothing was saved.

Change the `Notifier1.ShowAlert` messages to also speak, for example inside the `then` part:

```
    call TextToSpeech1.Speak  message  "Please choose the animal and type its tag"
```

Speak a choice when it is picked:

```
when SpinnerType.AfterSelecting  selection
do  call TextToSpeech1.Speak  message  get selection
```

**4. Local language.** Change every Text, Hint, Spinner choice and message to the local language. Try the TextToSpeech1 **Language** property (a language code such as `sw` for Swahili, if the phone supports it). Phones only speak languages their text-to-speech engine has installed; many local languages are not available. If the voice sounds wrong, keep the local-language **text** on screen and choose the closest voice, or record short sounds instead:

- Record a voice clip on the phone (a voice recorder app), copy it to the laptop, **Media → Upload File**.
- Add a **Player** or **Sound** component (Media), set its **Source** to the clip, and `call Sound1.Play` when the button is pressed.

**5. Colours with meaning.** Save = green with a ✓ (a ✓ drawn on a green picture, or a green BackgroundColor with the word and no image). Clear = grey. Delete (if any) = red with an ✗ picture and an "Are you sure?" question.

## Test with a real user (70–85 min)

1. Give the phone to someone who did **not** build the app. Better: a real farmer, seller or water committee member.
2. Say only: *"Please add one goat"* (or *"Please record that Borehole 2 is broken"*). **Do not help. Do not point.**
3. Watch. Write down: Where did they stop? What did they press first? Did they smile or frown?
4. Ask: *"What was hard? What would make it easier?"*
5. Fix one thing. Build a new APK with **VersionCode 2**, **VersionName 1.1** if time allows.

## Unplugged / no-computer fallback

- **Market without words.** Learners make paper "buttons" using only pictures and colours for a herd book or water-point log. Another group must use them while the makers stay silent.
- **Speaking app role-play.** One learner is the TextToSpeech: every time a paper button is pressed, they say the message in the local language.
- **Translate the app.** Groups write a table: English text → local language, for every word on their screens. Use it when the internet returns.

## Check for understanding

| # | Question | Answer |
|---|---|---|
| 1 | Name 3 ways to help a user who reads little. | Icons/pictures, big buttons, speaking (TextToSpeech), local language, colours with pictures, choices instead of typing. |
| 2 | Why not use colour alone? | Some people cannot tell colours apart (e.g. red/green); pictures and words help too. |
| 3 | Where do you change a button's picture? | Designer → select the button → **Image** property (upload first via Media). |
| 4 | The phone speaks our language badly. What can you do? | Keep local-language text; pick the closest voice; or record your own voice clips and play them with a Sound/Player. |
| 5 | Practical: show one change you made and how a real user reacted. | Learner demonstrates and explains. |

Tick **A8** (AP7, low-literacy part) for learners who made a change and tested it with a real person.

## Topic check (practice session or an extra 30 minutes)

This is the "How we check" task from the learning plan; see section 7 of [00-overview.md](00-overview.md). Each learner (or pair) presents an app they built:

1. **Save and reload on a phone:** add a record, close the app fully (swipe it away), open it from its icon, and show the record is still there.
2. **One design choice for users who read slowly:** point to it and explain it, e.g. *"The status is a choice, so nobody has to spell it"*, *"The phone says 'Saved'"*, *"The big green button with the tick is Save"*.
3. Answer one question from the trainer: *"Can another phone see this data?"* (No, it is in TinyDB on this phone; a shared database would let every phone see it.)

Tick the two topic-check columns on the tick-sheet.

## Optional final project (extra session)

Each group presents its best app in 5 minutes:

1. **Who** is it for? (farmer, seller, water committee…)
2. **What** problem does it solve?
3. **Show** it working on a phone (installed APK).
4. **What did the real user say?** What did you change?
5. **What next?** One idea for version 2.

The class and trainer give one "star" (something good) and one "wish" (something to improve). No marks, only praise and ideas.

## Homework / practice

1. Install the improved app on a phone of someone who will really use it. Ask them to use it for one week.
2. After one week, ask: *"Did you use it? What was useful? What was annoying?"*
3. Write (or draw) one idea for a new app for your village or work. Bring it to the next topic.

## Trainer tips

- Learners with low literacy are the experts today. Ask them first: *"What would make this easier for you?"*
- Video 6.7 (*Apps for everyone*) shows a before/after: small text versus big buttons with icons. Play it after the warm-up.
- Keep icons very simple, drawn with thick lines. A small detailed photo is hard to see on a phone.
- Check that every voice message is short. Long messages are annoying after the third time.
- Free icons from the internet have licences. If you download icons, use sets clearly marked free to use, and download them in advance. Drawing your own avoids the question.
- End the topic with a celebration: each group's app icon on the board, with their names. They are now app makers.
