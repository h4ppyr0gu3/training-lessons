# Session 11 (Optional): micro:bit, Code That Touches the Real World

**Time:** 75-90 minutes · **Device needed:** BBC micro:bit (optional) · **Internet:** see notes below · **Outcomes:** practice of PR3, PR4, PR7 (optional, not assessed)

Use this session only if you have micro:bits or a laptop with a micro:bit simulator. It is a reward session after the Python projects. If you have neither, skip it; the course is complete without it.

## Objectives

By the end, learners can:
- Say what a micro:bit is: "a tiny computer with lights, buttons and sensors".
- Make the micro:bit show a picture and scroll a message.
- Use a button press as an input and a loop to count.
- Build a simple "egg counter" or "chicken-house thermometer".

## Materials

| Item | Notes |
|---|---|
| BBC micro:bit (V2 if possible) | 1 per group of 3-4. Check local price and suppliers. V2 has a built-in speaker and microphone; V1 has no speaker |
| Micro-USB cable | One per micro:bit, must be a **data** cable (some phone charging cables only charge) |
| Battery pack (2 x AAA) | Optional, so the micro:bit works away from the laptop |
| Laptop | To write the code |
| Editor | **MakeCode** (blocks, like Scratch) at makecode.microbit.org, or the **micro:bit Python Editor** at python.microbit.org. Both run in a web browser and have a built-in **simulator** (a picture of a micro:bit that works on screen). **Thonny** can also send MicroPython to a micro:bit (Tools > Options > Interpreter > choose the micro:bit option) and does not need internet. Test whichever you choose **before** class; offline use of the web editors depends on the browser, so don't rely on it without testing |

## Timed plan

| Time | Activity |
|---|---|
| 0-10 min | Warm-up: "Where are tiny computers in your life?" |
| 10-20 min | Tour of the micro:bit; connect it |
| 20-35 min | First program: show a picture, scroll a name |
| 35-55 min | Project 1: egg counter (button A counts, B shows total) |
| 55-70 min | Project 2: chicken-house thermometer (temperature sensor) |
| 70-80 min | Check for understanding |
| 80-90 min | Pack up, homework |

## Trainer script

**Warm-up:**

> "A computer is not only a laptop. Your phone is a computer. There is a tiny computer in a mobile money agent's card machine, in a modern solar charge controller, in a digital weighing scale and in an egg incubator. These tiny computers read **sensors** (like your eyes and ears) and control **outputs** (like lights and sounds)."

**Tour (hold it up):**

> "This is a micro:bit. On the front: 25 small red lights in a square, 5 by 5. Two buttons, A and B. Inside: a sensor that feels movement and shaking, and a thermometer. It is a computer the size of a matchbox. We write the program on the laptop, then send it down the cable, like loading airtime onto a phone."

**Sending the program:**

> "When you plug it in, the laptop sees the micro:bit like a USB stick, called MICROBIT. We **download** our program file (it ends in `.hex`) and copy it onto that drive. The yellow light flashes, then our program runs."

(The web editors can also send the program directly with a "Send to micro:bit" button in some browsers, such as Chrome or Edge.)

## Hands-on activity (step by step)

We show **MicroPython** (same as Python from sessions 7-10). If your group is more comfortable with blocks, use MakeCode: the blocks have the same names (`on button A pressed`, `show icon`, `show number`, `temperature`).

**Step 1: Hello**
```python
from microbit import *

display.show(Image.HAPPY)
sleep(2000)
display.scroll("Hello Amina")
```
What happens: a smiling face shows for 2 seconds (2000 milliseconds), then "Hello Amina" scrolls across. Change the name.

**Step 2: Egg counter**

A farmer collects eggs. Press **A** for each egg put in the tray. Press **B** to scroll the total.

```python
from microbit import *

eggs = 0
display.show(eggs)

while True:
    if button_a.was_pressed():
        eggs = eggs + 1
        display.show(eggs)
    if button_b.was_pressed():
        display.scroll("Eggs: " + str(eggs))
```

What happens: it shows `0`. Press A three times: it shows `1`, `2`, `3`. Press B: "Eggs: 3" scrolls.

Point out: `while True:` is Python's **forever** (like Scratch). `eggs` is a tin. `str(eggs)` turns the number into text, so it can be joined to `"Eggs: "`. (Text vs number again! Without `str()` you get the `TypeError` from the error museum in session 9.)

**Step 3: Chicken-house thermometer**

Young chicks need warmth, but too much heat is also bad. The micro:bit has a thermometer inside. This program shows a happy face when it is not too hot, and a sad face when it is over 30 °C, then scrolls the number.

```python
from microbit import *

while True:
    t = temperature()
    if t > 30:
        display.show(Image.SAD)
    else:
        display.show(Image.HAPPY)
    sleep(2000)
    display.scroll(str(t))
```

What happens: a face shows for 2 seconds, then the temperature scrolls (for example `27`), again and again. Hold the micro:bit in your warm hand or put it in the sun for a minute and watch the number go up.

Note: the micro:bit measures the temperature of its own chip, so it is only roughly right. It is good for learning, not for a real farm decision. The number 30 is an example; ask a local animal health worker what temperature is right for your animals.

Discuss: "A **sensor** gives an input, the program **decides**, an **output** shows the result. Many real machines work this way: an automatic water pump, a solar charge controller, an incubator for eggs."

## Unplugged fallback

1. Draw a 5x5 grid on paper for each group: the micro:bit lights. Learners colour squares to design pictures (a goat head, a tick, an X).
2. Egg counter game: one learner is the micro:bit with a paper 5x5 grid and an `eggs` tin. Others press "button A" by tapping their shoulder. The "micro:bit" adds a bean to the tin and holds up the number. "Button B": the micro:bit says the total.
3. Thermometer game: one learner is the micro:bit. The trainer calls out temperatures ("25", "33", "29"). The "micro:bit" checks the rule `IF over 30 THEN sad face ELSE happy face` and holds up a drawn sad or happy face (output).

## Check for understanding

| Question | Answer |
|---|---|
| 1. What is a sensor? Name one on the micro:bit. | Something that feels the world and gives an input. Buttons, temperature, movement (accelerometer), light. |
| 2. What does `while True:` mean? | Repeat forever (like Scratch's forever block). |
| 3. Why `str(eggs)` in the counter? | To turn the number into text so it can be joined to "Eggs: ". |
| 4. Practical: change the counter so button B sets the count back to 0. | In the B part: `eggs = 0` then `display.show(eggs)`. |

## Homework / practice

- Design 3 pictures on a paper 5x5 grid that would be useful signs (OK, danger, water).
- Think: what other sensor would help on a farm or at the market? (Soil moisture, rain, light, weight.)

## Trainer tips

- Test cables before class: many phone cables do not carry data, and the laptop will not see the micro:bit.
- If no micro:bits are available but you have internet, the **simulator** in the web editors is enough for this session.
- Do not let learners rely on the micro:bit thermometer for real animal care. It is for learning.
- micro:bits are small and easy to lose. Count them in and out.
