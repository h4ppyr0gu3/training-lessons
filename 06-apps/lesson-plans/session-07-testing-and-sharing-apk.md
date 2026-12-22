# Session 7: Testing and Sharing the App (APK)

**Length:** 90 minutes · **Internet:** needed to build the APK · **Outcomes:** AP7 (build and share an APK), AP3 · **Check:** A7 · **Video:** 6.6

## Objectives

Learners can:

1. Test an app carefully with a test checklist (try to break it!) (AP3).
2. Set the app's name, icon and version (AP7).
3. Build an **APK** file and install it on a phone (AP7).
4. Explain the "install unknown apps" warning and when it is safe (AP7).
5. Share an APK by USB cable, Bluetooth or a messaging app, and keep a backup `.aia` (AP7).

## Materials

- Laptops, phones, internet, same Wi-Fi
- USB cables (phone to laptop), a USB stick
- The groups' finished projects: `LivestockRegister` / crop price, and `WaterPointLog`
- A simple icon picture (PNG or JPG, square), for example a goat or a water tap drawn with a thick marker and photographed with a phone
- Printed test checklist (below), one per group

## Timed plan

| Time | Activity |
|---|---|
| 0–10 min | Warm-up: testing a new borehole before the village uses it |
| 10–30 min | Test with the Companion using the checklist; fix bugs |
| 30–40 min | Name, icon and version |
| 40–55 min | Build the APK and install it |
| 55–70 min | Share it: USB, Bluetooth, messaging app |
| 70–80 min | Safety talk: unknown apps |
| 80–90 min | Check for understanding, backups, homework |

## Trainer script

**Warm-up (0–10 min).**

> "When a new borehole is drilled, does the village drink straight away? No. First they test: is the water clean? Does the pump work when many people use it? Does it work in the dry season? Then they open it to everyone."

> "Apps are the same. A mistake in an app is called a **bug**. Today we hunt bugs. Then we make the **APK**. An APK is the app packed in one file, like maize packed in a sack, ready to carry to another phone."

> "Up to now we used the Companion. The Companion is like a **practice field**: you see your app, but only while the laptop is connected. The APK is the **real harvest**: the app lives on the phone by itself, with its own icon, even with no internet."

## Hands-on activity

### Part A: Bug hunt with the Companion (10–30 min)

Connect with **Connect → AI Companion**. One learner tests, one writes, one fixes. Swap for each app.

**Test checklist**

| # | Test | Expected | OK? |
|---|---|---|---|
| 1 | Herd book: press ADD with every box empty. Water log: choose **Broken**, leave the note empty, press SAVE | A message asks you to fill it in; nothing saved | |
| 2 | Type only spaces in the tag (herd book) or the note (water log, status Slow) and press the button | Water log: same message, thanks to `trim`. Herd book: if it saves a blank animal, that is a bug. Fix it with `trim` inside `is empty` | |
| 3 | Add 3 records | All 3 appear; count is 3 | |
| 4 | Restart the app (Reset Connection, connect again) | All 3 still there | |
| 5 | Water log: type a very long note (5+ lines) | It saves; tap it to read it all | |
| 6 | Type letters in a NumbersOnly box (age, price) | Phone shows number keyboard only | |
| 7 | Turn the phone sideways | Still usable (or set Screen1 **ScreenOrientation** to Portrait) | |
| 8 | Give the phone to someone outside your group with **no help** | They can add a record | |

Write every bug down. Fix it in Blocks or Designer. Test again.

> If you cannot connect, work through the checklist on paper using the blocks: "If I press Save with an empty box, which block runs?"

**Other ways to test (trainer information):**

- **Connect → USB**: needs a USB cable and the *aiStarter* program installed on the laptop, plus USB debugging turned on in the phone's developer options. Only set this up if Wi-Fi does not work.
- **Connect → Emulator**: a pretend phone on the laptop. Also needs *aiStarter*, and is slow on old laptops. Usually not worth it in our classes.

### Part B: Name, icon, version (30–40 min)

In the **Designer**, click the **Project Properties** button (near the top of the Designer). Set these:

| Property | What to put | Why |
|---|---|---|
| **AppName** | `Herd Book` or `Water Log` | The name under the icon on the phone |
| **Icon** | Upload your square picture (first **Media → Upload File**, then choose it here) | So users find it with a picture, not words |
| **VersionCode** | `1` (a whole number) | The phone uses it to know which is newer. Increase by 1 each time you share a new APK |
| **VersionName** | `1.0` | The version people see. Next time `1.1` |

Then click **Screen1** in the Components list and, in its **Properties**, set:

| Property | What to put | Why |
|---|---|---|
| **ScreenOrientation** | Portrait | Stops the screen turning sideways |

> "VersionCode is like the number on a school exercise book: Book 1, Book 2. If you share a new APK, give it a bigger number, or phones may refuse to update."

Note: in the Project Properties box, AppName and Icon are on the **General** page; the version numbers may be on another page of the same box (look through the pages on its left). Older App Inventor versions show all of these in **Screen1**'s Properties instead. Look in both places.

### Part C: Build and install the APK (40–55 min)

1. Top menu: **Build → Android App (.apk)**.
   (Do **not** choose *Android App Bundle (.aab)*. That is for the Play Store.)
2. Wait. A progress bar shows. It can take a few minutes on slow internet.
3. When done, a box shows a **QR code** and a **Download .apk now** button.
4. **Way 1, QR code:** on the phone, scan the QR code with the Companion's *scan QR code* button or the phone's camera / a QR reader. The phone downloads the APK. (The QR link only works for a short time, about 2 hours.)
5. **Way 2, download:** click **Download .apk now**. The file goes to the laptop's **Downloads** folder. Copy it to the phone by USB cable (phone set to *File transfer*), then open it on the phone with the **Files** app.
6. On the phone, tap the APK. Android shows a warning like *"For your security, your phone is not allowed to install unknown apps from this source."* Tap **Settings**, switch on **Allow from this source** for that app only (e.g. Files or Chrome), go back, tap **Install**.
7. Google Play Protect may also warn that the app is from an unknown developer. For **your own app**, you can choose to install anyway. Read the screen with the learners.
8. Open the app from its new icon. Add a record. Close it fully and open it again.

> Remember: the installed app has its **own** TinyDB. Records you made in the Companion will not be in it. It starts empty.

After installing, **turn the "Allow from this source" switch off again** (Settings → Apps → Special app access → Install unknown apps). Exact menu names differ between phones.

### Part D: Sharing (55–70 min)

| Way | How | Needs internet? | Notes |
|---|---|---|---|
| USB cable | Laptop → phone, copy the `.apk` file | No | Safest and cheapest |
| Bluetooth | Files app → long-press the APK → **Share** → **Bluetooth** → choose the other phone | No | Both phones must turn Bluetooth on and accept |
| Nearby / Quick Share | Files app → Share → Quick Share (or Nearby Share) | No | Only on phones that have it |
| Messaging app (e.g. WhatsApp) | Send it **as a document/file** | Yes (uses data) | Some apps or phones block APK files |
| USB stick / SD card | Copy the APK | No | Good for sharing with many phones |

**Backups:** also export the project: **Projects → Export selected project (.aia) to my computer.** The `.aia` is the *recipe*; the `.apk` is the *cooked food*. You can't change cooked food back into the recipe. **Always keep the .aia.**

## Safety talk: unknown apps (70–80 min)

> "Today we switched on 'install unknown apps'. That door lets apps in that did not come from the Play Store. Our own app is safe, because we built it. But thieves also send APK files: *'Install this to get free data'* or *'Your bank app update'*. Those can steal your money and messages."

Rules (write on the board):

1. Only install an APK from **someone you know and trust**, who **built it** or got it from the real source.
2. If a message says "urgent", "free money", "your account is blocked, install this", **do not install**.
3. Turn the "unknown apps" switch **off** after installing.
4. Never give an app permission it does not need. Our apps need **none**.

## Unplugged / no-computer fallback

- **Bug hunt on paper:** one group gives its paper prototype and block cards to another group. The second group tries to "break" it using the test checklist. They write each bug on a sticky note.
- **The sack game:** the recipe card (`.aia`) and a bowl of "cooked food" (`.apk`). Discuss: which one can you change? Which one can you give to a neighbour to eat? Which must you keep safe?
- **Safety role-play:** the trainer reads fake messages ("Install SuperData.apk for free bundles!"). Learners shout **"Install"** or **"Don't install"** and say why.

## Check for understanding

| # | Question | Answer |
|---|---|---|
| 1 | What is an APK? | The app packed in one file, ready to install on an Android phone. |
| 2 | What is the difference between `.aia` and `.apk`? | `.aia` is the project (recipe) you can edit in App Inventor; `.apk` is the finished app you install. |
| 3 | You share version 2 of your app. What must you change? | Increase VersionCode (e.g. 1 → 2) and VersionName (1.0 → 1.1). |
| 4 | A stranger sends you "FreeAirtime.apk". What do you do? | Don't install. Delete it. |
| 5 | Practical: install your app from the APK and open it from its icon. | App runs without the Companion. |

Tick **A7** (AP7) when the learner shows the installed app running from its own icon, and names one safe way to share it (USB, Bluetooth, Quick Share, USB stick).

## Homework / practice

1. Install your group's app on a second phone (a family member's, with their permission) using Bluetooth or USB.
2. Ask that person to use it with no help. Watch. Write down one thing that confused them. Bring it to Session 8.
3. Check: did you turn "install unknown apps" off again?

## Trainer tips

- Video 6.6 (*Test and share*) shows the whole road: QR code → Companion → APK → sharing. Play it before Part C.
- Build one APK yourself **before** class to know how long it takes on your internet.
- If the build fails, try again once. If it fails again, export the `.aia`, and build later on better internet.
- If an older version is installed with a **different signature** (built from another Google account), Android may refuse to update it. Uninstall the old one first (this deletes its data).
- Some phones are managed by an employer and block unknown apps. Do not try to get around company rules; use another phone.
- Keep all `.aia` and `.apk` files of the course on one USB stick, named by group and version, e.g. `WaterPointLog_GroupB_v1.apk`.
