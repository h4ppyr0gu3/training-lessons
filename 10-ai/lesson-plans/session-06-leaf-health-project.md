# Session 6: Project: Healthy or Sick Leaf?

**Time:** 90 minutes · **Group size:** 3–4 per laptop · **Computer:** Yes + learners' phones · **Outcomes:** AI4

## Objectives

By the end, learners can:

1. Plan a small AI project: what question, what classes, what photos.
2. Move photos from a phone to a laptop and **upload** them into Teachable Machine.
3. Train a 2-class leaf model (Healthy / Sick) and test it on **new** leaves.
4. Keep a simple score: how many right out of how many tested.

## Materials

- Laptops with Teachable Machine open (Image Project → Standard image model)
- Learners' phones with their leaf photos from homework
- USB cables for phones, or Bluetooth, or a USB stick
- **Backup photo folder** prepared by the trainer on a USB stick (see Trainer tips), in case learners have no photos
- Real leaves (healthy and sick) from the homework bags, for live testing with the webcam
- Project sheet (paper, template below), 1 per group
- Handout: `ai-basics-and-teachable-machine-guide.md`

## Timed plan

| Time | Activity |
|---|---|
| 0–10 min | Why farmers want this; plan the project |
| 10–25 min | Sort and copy photos: phone → laptop folders |
| 25–50 min | **Hands-on:** upload, train, test |
| 50–70 min | Test on new leaves (live, with the webcam) and fill in the score |
| 70–85 min | Group presentations |
| 85–90 min | Check for understanding; homework |

## Trainer script

**Opening (say):**
> "A farmer walks the field and sees a spot on a leaf. Is it a disease? Which one? An extension officer knows, but she is not always near. People have built phone apps that look at a leaf photo and guess the disease. Today we build a small one ourselves. Ours will only answer one question: **healthy or sick?** It will not tell you the medicine. That is a job for a person who knows."

**Planning (say):**
> "Every AI project starts with three questions. Write them on your project sheet."

### Project sheet

| Question | Our answer |
|---|---|
| 1. What do we want the computer to guess? | e.g. "Is this bean leaf healthy or sick?" |
| 2. What are our classes (baskets)? | e.g. Healthy, Sick |
| 3. Where do the examples come from? | e.g. Our phones, 10+ photos per person |
| Photos in Healthy | |
| Photos in Sick | |
| Test leaves right / tested | ___ / ___ |
| Where did it go wrong? | |

> **Keep it to one crop.** A model trained on bean leaves knows nothing about maize leaves.

## Hands-on activity (40 min)

### Part A: Get the photos onto the laptop (15 min)

1. On the laptop, make a folder on the Desktop with your group name, e.g. `group-2-beans`.
2. Inside it, make three folders: `healthy`, `sick`, `test`.
3. Connect a phone with the USB cable. On the phone, choose **File transfer** when it asks. (Or use Bluetooth, or a USB stick.)
4. Open the phone in the laptop's file manager → `DCIM` → `Camera`. Copy the photos into the right folder.
5. **Put 2 healthy and 2 sick photos in the `test` folder.** Do not use these for training.

> No photos? Use the trainer's backup folder. Copy it to the Desktop.

### Part B: Upload and train (10 min)

1. In Teachable Machine, rename the classes: **Healthy** and **Sick**.
2. Under **Healthy**, click **Upload** → **Choose images from your files, or drag & drop here** → go to your `healthy` folder → select all (**Ctrl + A**) → **Open**. (Or drag the photos from the folder window onto that box.)
3. Do the same for **Sick** with the `sick` folder.
4. Checker writes the number of photos in each class. If one class has many more, add photos to the smaller one.
5. Click **Train Model**. Wait. Do not close the tab.

### Part C: Test (15 min)

1. In **Preview**, check that **Input** is **ON**, then change the drop-down from **Webcam** to **File**. Drag in each photo from the `test` folder, one at a time (or click to choose it).
2. Checker fills in the table: guess, confidence, right or wrong.
3. Switch back to **Webcam**. Hold real leaves from the bags (ones that were not photographed) in front of the camera.
4. Count the score: **___ right out of ___ tested**.

| Test leaf | Really is | Model says | % | ✓ / ✗ |
|---|---|---|---|---|
| test photo 1 | Healthy | | | |
| test photo 2 | Healthy | | | |
| test photo 3 | Sick | | | |
| test photo 4 | Sick | | | |
| real leaf 1 | | | | |
| real leaf 2 | | | | |

## Presentations (15 min)

Each group's Speaker answers in 2 minutes:

1. What crop and what classes?
2. How many photos in each class?
3. Score: right out of tested.
4. One leaf it got wrong, and **why you think** it went wrong.

Trainer collects the "why" answers on the flip chart. Typical answers: "photo too dark", "different background", "the leaf was dirty", "only a little spot", "it was a different plant". Say: "**Next session is all about these problems.**"

## Unplugged fallback

**Paper "model" from photos or real leaves:**

1. Groups lay out real leaves (or printed photos) on two sheets of paper: Healthy and Sick. This is the "training".
2. Each group writes **3 rules** they think the computer would learn, e.g. "brown spots = sick", "all green = healthy", "holes = sick".
3. Swap with another group. Use the other group's 3 rules to sort a new pile of 6 leaves. Count right and wrong.
4. Discuss: "Which rule failed? Which leaves broke the rules?" (A leaf with insect holes but no disease; an old yellow leaf; a leaf in shadow.)

## Check for understanding (with answers)

| Question | Answer |
|---|---|
| Why do we keep test photos in a separate folder? | So we test on leaves the model has never seen. Otherwise it is like giving the exam answers before the exam |
| Healthy has 80 photos and Sick has 10. Is that a problem? | Yes. The model will mostly guess Healthy. Try to have about the same number in each class |
| Our model says "Sick". Should the farmer spray chemicals now? | No. The model only says healthy or sick. Ask an extension officer or agro-dealer which treatment is right, and follow the label |
| Can our bean model check maize leaves? | No. It only learned bean leaves |
| Name two reasons a model gets a leaf wrong. | Any two: dark photo, different background, too few photos, dirty leaf, very small spot, a different plant |

## Practice / homework

- Take **10 more photos** of leaves, this time in **places you did not use before**: deep shade, evening, on the ground, in a hand, with a busy background.
- Ask a farmer or extension officer: "What is the most common leaf disease on this crop here?" Bring the name.
- Save your project (☰ → **Download project as file**) if the trainer says so.

## Trainer tips

- **Prepare a backup folder** before class: take 30+ photos yourself of healthy and sick leaves of one local crop (in good light, mixed backgrounds) and put them on USB sticks. Learners' homework photos are often too few, blurry or all the same leaf.
- Taking photos of the farm is fine. Do not include **people's faces** in project photos. That is a good habit for every data project.
- Phones show a **USB mode** message when plugged in. Many learners miss it. Show it on one phone first.
- If uploads are slow on old laptops, use 20–30 photos per class.
- Some learners will expect the model to name the disease. Keep the focus on **healthy vs sick**. A 3-class model (Healthy / Spots / Holes) is a good stretch task for fast groups.
- **Do not let the model's answer become farming advice.** Repeat: "AI helps you notice. A person who knows decides the treatment."
