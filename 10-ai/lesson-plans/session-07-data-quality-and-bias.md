# Session 7: Good Data, Bad Data: Why AI Fails

**Time:** 90 minutes · **Group size:** 3–4 per laptop · **Computer:** Yes · **Outcomes:** AI5 (assessment task 2: a model that works in sun **and** shade)

## Objectives

By the end, learners can:

1. Explain "garbage in, garbage out" with a farm example.
2. Show a model that fails because of **one-sided data** (only sunshine, only one background, only one kind of leaf).
3. Fix the model by adding **varied** examples, and measure that it got better.
4. Explain **bias** in simple words and give one example where it is unfair to people.

## Materials

- Laptops with Teachable Machine open
- Group project files from Session 6 (`.tm` file or photo folders) or the trainer's backup folder
- The "sunshine-only" and "mixed" photo sets (see Trainer tips) on USB sticks
- Real leaves, a torch, a dark cloth or box (to make "night" or shade)
- The tricky cards from Session 2
- Flip chart, markers

## Timed plan

| Time | Activity |
|---|---|
| 0–10 min | Story: the herder who only saw cows in the dry season |
| 10–35 min | **Hands-on 1:** Break it: the sunshine-only model |
| 35–60 min | **Hands-on 2:** Fix it: add varied data, test again |
| 60–75 min | Bias: when one-sided data is unfair to people |
| 75–90 min | Check for understanding; homework |

## Trainer script

**Opening story (say):**
> "A young herder works only in the dry season. All his cows are thin and brown from dust. Then the rains come. The cows get fat and shiny and their coats look darker. He says: 'These are not my cows!' Was he stupid? (No.) He only ever saw his cows **one way**. His examples were **one-sided**.
> Computers are the same. If we only show it leaves in bright sunshine, then at evening or in shade, it gets confused. We say: **rubbish in, rubbish out.** Bad examples in, bad guesses out."

Write on the flip chart:

> **Good examples = many + different + correct + fair**

| Good data is... | Farm meaning | Problem if not |
|---|---|---|
| **Many** | Many seasons, not one | Guesses badly |
| **Different** (varied) | Sun and shade, morning and evening, young and old leaves, many fields | Fails on anything new |
| **Correct** (labelled right) | A sick leaf is not put in the Healthy basket | Learns the wrong lesson |
| **Fair** (balanced) | Same number in each basket; all kinds of farms and people | Favours one answer or one group |

## Hands-on 1: Break it (25 min)

1. Start a new Image Project. Classes: **Healthy**, **Sick**.
2. Upload only the **sunshine-only** photo set (bright light, plain background).
3. Train. Test with the sunshine test photos. Score: it should do well. Say: "Looks perfect!"
4. Now test with:
   - a real leaf held **in shade** or under a dark cloth, lit only by a phone torch
   - a leaf held **in a hand** (skin in the background)
   - a leaf lying **on soil**
   - a **healthy old yellow leaf**
5. Checker writes the score for "sun tests" and "new place tests" separately.

| | Right | Tested |
|---|---|---|
| Sun tests | | |
| Shade / hand / soil tests | | |

Ask: "Where did it fail? Why?" Expected: "It only saw bright leaves on white paper. Dark looks strange to it." Some models learn **the background** instead of the leaf, e.g. "white paper = healthy".

> **Say:** "This is like a farmer who only knows one field. Put him in a new field with different soil and he cannot tell good plants from bad. A model only knows the world we showed it."

## Hands-on 2: Fix it (25 min)

1. In the **same** project, add photos to **both** classes from the **mixed** set: shade, evening, in a hand, on soil, different leaf ages. Or use the webcam: hold real leaves in shade and in light, on different backgrounds.
2. Keep the two classes about the same size.
3. Check for **wrong labels**: open each class and look. Is there a sick leaf in Healthy? Remove it: point at the photo with the mouse and click the bin icon that appears. (Big classes: click **See all samples** first.)
4. Train again.
5. Run the **same** tests as before. Fill in the score again.

| | Before fix | After fix |
|---|---|---|
| Sun tests | | |
| Shade / hand / soil tests | | |

Ask: "Did it get better? Is it perfect now?" (Usually better, not perfect.) Say:
> "We never finish. When the model is used in a new place, we test again and add examples again. Like a farmer who learns something every season."

**Assessment task 2 (tick per learner):** the group's model gets most of the shade / hand / soil tests right **after** the fix (for example at least 4 out of 6), and each learner can say **what** they added and **why** it helped. Also link back to session 3: "Training again with better examples moves the dials to a better place."

## Bias: when it is unfair to people (15 min)

Say:
> "**Bias** means the model learned a one-sided lesson. With leaves, bias means bad guesses. With **people**, bias can be **unfair**."

Tell these short stories and ask "What went wrong? Who is hurt?"

1. **The loan app.** A phone app decides who gets a small loan. It learned from past borrowers, who were mostly men in town. A woman farmer in the village is refused, even though she always pays her debts. *(The examples did not include people like her.)*
2. **The voice assistant.** A voice-typing app was trained mostly on city accents in a big language. It cannot understand an older farmer's accent or local language. *(Missing examples of some people.)*
3. **The crop app from far away.** A disease app was trained on photos from another country. Our local varieties and local diseases are not in it. It guesses wrong. *(Data from a different place.)*

Key message:
> "AI is not fair or unfair by itself. It copies the examples. If some people or places are missing, it can be wrong about them, and nobody notices unless we check. So we ask: **Who made it? What examples? Was someone like me in the examples?**"

## Unplugged fallback

**"Sunshine only" card game:**

1. Give each group 10 cards showing leaves drawn **brightly** (or real leaves on white paper in the sun). They sort and make their 3 rules (e.g. "bright green = healthy").
2. Then give 6 **"night" cards**: the same leaves drawn with grey/dark shading, on soil, in a hand.
3. Groups sort with their old rules only. Many will go wrong ("dark = sick").
4. Now groups look at the night cards and **improve their rules** ("Look at the spots, not the colour"). Sort again. Count the improvement.
5. Tell the three bias stories above out loud.

## Check for understanding (with answers)

| Question | Answer |
|---|---|
| What does "rubbish in, rubbish out" mean? | Bad examples give bad guesses |
| Our model works in the sun but fails in shade. Why? | It only saw sunny photos. It never learned what a leaf in shade looks like |
| How do we fix it? | Add many photos in shade, evening and other places to **both** classes, then train and test again |
| What is bias, in simple words? | The model learned a one-sided lesson because the examples were one-sided |
| A sick leaf was put in the Healthy folder by mistake. What happens? | The model learns a wrong lesson. Check the labels and remove or move it |
| Why can bias be unfair to people? | If some people are missing from the examples, the AI can make wrong decisions about them (loans, voice, jobs) |
| What three questions do we ask about any AI? | Who made it? What examples did it learn from? Were people or places like ours in the examples? |

## Practice / homework

- Look at your phone's keyboard suggestions or voice typing. Does it understand your local language? Your accent? Write or say one example.
- Think of a time a person judged you or someone else **only from one-sided examples** ("people from that village always..."). How is that like bias in AI? Be ready to share (optional; personal stories are not required).
- Groups: finish your leaf model with varied data. Be ready to show the "before" and "after" scores.

## Trainer tips

- **Prepare two photo sets** before the course:
  - **Sunshine-only:** 30+ healthy and 30+ sick leaves of one crop, all in bright sun on white paper.
  - **Mixed:** 30+ of each in shade, in a hand, on soil, evening light, young and old leaves.
- The "break it" result is not guaranteed every time. If the sunshine-only model still does well in shade, make the test harder (very dark, busy background) or put all healthy leaves on white paper and all sick leaves on soil: the model will learn "background", and the lesson is even clearer.
- Keep the bias stories as stories, not as facts about any real company.
- If learners share painful personal stories about unfair treatment, thank them and move on gently. Do not push.
