# App Inventor: Quick Guide

**An app is a notebook that can think.**

Keep this sheet next to the laptop.

---

## 1. Open App Inventor

1. Open **Chrome**.
2. Type: **ai2.appinventor.mit.edu**
3. Press **Enter**.
4. Sign in with your **group's Google account**.
5. **Projects → My projects** to open an old app.
6. **Projects → Start new project** to make a new app.

> Needs **internet**. No internet? Work on **paper** first.

---

## 2. Two sides

| Button (top right) | It is like… | What you do there |
|---|---|---|
| **Designer** | The **shop front** | What the app **looks** like |
| **Blocks** | The **shopkeeper** | What the app **does** |

---

## 3. The Designer

| Place | What is there |
|---|---|
| **Palette** (left) | Parts to drag in |
| **Viewer** (middle) | Picture of the phone |
| **Components** (right) | List of your parts. **Rename** here |
| **Properties** (far right) | Text, size, colour |

**Always rename:** `Button1` → `ButtonSave`

---

## 4. The parts we use

| Part | Drawer | What it does |
|---|---|---|
| **Label** | User Interface | Words to read |
| **TextBox** | User Interface | A box to type in |
| **Button** | User Interface | Something to press |
| **Spinner** | User Interface | Choose from a list |
| **ListView** | User Interface | Shows a list |
| **Notifier** | User Interface | Pop-up message |
| **Image** | User Interface | A picture |
| **HorizontalArrangement** | Layout | Puts parts side by side |
| **TextToSpeech** | Media | The phone **talks** |
| **Sound** / **Player** | Media | Plays a recorded sound |
| **Clock** | Sensors | Date and time |
| **TinyDB** | Storage | **Saves** data on the phone |

Some parts go **under** the phone picture (TextToSpeech, Clock, TinyDB, Notifier). That is normal. They have no picture.

---

## 5. Useful properties

| Property | Use |
|---|---|
| **Text** | The words shown |
| **Hint** | Grey help words inside a TextBox |
| **FontSize** | Size of words. Use **20 or more** |
| **Width → Fill parent** | Make it as wide as the screen |
| **BackgroundColor** | Colour of a button |
| **NumbersOnly** | TextBox takes numbers only |
| **MultiLine** | TextBox takes many lines |
| **ElementsFromString** | Spinner choices: `Goat,Cow,Sheep` |
| **Image** | Picture on a button |

---

## 6. Connect your phone

1. Phone and laptop on the **same Wi-Fi**.
2. Laptop: **Connect → AI Companion**.
3. Phone: open **MIT AI2 Companion**.
4. **Scan QR code**, or type the **6 letters**.

Not working?

- Check the Wi-Fi on both.
- Laptop: **Connect → Reset Connection**. Try again.

---

## 7. Blocks: the magic sentence

```
WHEN  something happens
DO    something
```

```
when ButtonHello.Click
do   call TextToSpeech1.Speak  message "Hello"
```

| Block colour | Drawer | Examples |
|---|---|---|
| Gold / brown | Click a part | `when Button1.Click` |
| Green | Click a part | `set Label1.Text to` |
| Purple | Click a part | `call TinyDB1.StoreValue` |
| Pale gold | Built-in → **Control** | `if then else` |
| Pink | Built-in → **Text** | `" "`, `join`, `is empty`, `trim` |
| Light blue | Built-in → **Lists** | `create empty list`, `add items to list` |
| Orange | Built-in → **Variables** | `initialize global`, `get`, `set` |
| Purple | Built-in → **Procedures** | `to refreshList do` |

**Tips**

- Blocks snap like puzzle pieces.
- Blue **gear** on a block = add more slots.
- **Ctrl + Z** = undo.
- Delete a block: drag it to the **bin**.

---

## 8. Save data (TinyDB)

**Put in the box:**

```
call TinyDB1.StoreValue
     tag          "animals"
     valueToStore  get global animals
```

**Take out of the box when the app opens:**

```
when Screen1.Initialize
do  set global animals to call TinyDB1.GetValue
         tag                "animals"
         valueIfTagNotThere  create empty list
```

> The **tag** must be spelled the **same** every time. `animals` is not `Animals`.

---

## 9. Keep your work safe

| Do this | How |
|---|---|
| Back up the project (**.aia**) | **Projects → Export selected project (.aia) to my computer** |
| Open a backup | **Projects → Import project (.aia) from my computer** |
| Set app name, icon, version | **Project Properties** button (older versions: Screen1's Properties) |
| Make the app file (**.apk**) | **Build → Android App (.apk)** |

> **.aia** = the recipe. **.apk** = the cooked food. **Keep the recipe!**

---

## 10. Practice

1. Make a new project called `Practice`.
2. Add a **Button** and a **Label**. Rename them `ButtonCount` and `LabelCount`.
3. Make the button add 1 each time:

```
initialize global count to 0

when ButtonCount.Click
do  set global count to  get global count + 1
    set LabelCount.Text to  get global count
```

(`0` and `+` are in Built-in → **Math**.)

4. Press the button 5 times. Does it say **5**?
5. Make the phone **say** the number too.
