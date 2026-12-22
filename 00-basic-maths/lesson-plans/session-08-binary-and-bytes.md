# Session 8: Binary and Bytes

**Time:** 60 minutes · **Computer needed:** No (one trainer laptop for the 5-minute computer link, optional) · **Handout:** [Maths Cheat Sheet](../handouts/maths-cheat-sheet.md) section 8 · **Video:** 0.12

## Objectives

By the end, learners can:
- Count from 0 to 15 in binary using four "lights" (bottle tops face up = 1, face down = 0). **(MA11)**
- Turn a small binary number into a normal number and back (13 = `1101`). **(MA11)**
- Say what a bit, byte, KB, MB and GB are, and use them to think about data bundles and file sizes. **(MA11)**

## Materials

- 4 bottle tops (or cups) per group, with labels **8, 4, 2, 1** written on paper under them.
- A torch or phone light (optional) to show "on/off".
- Flip chart with the 0-15 table, answers hidden.
- A phone with "Storage" settings to look at file sizes (optional).

## Timed plan

| Time | Activity |
|---|---|
| 0-5 min | Warm-up: a light switch has two answers |
| 5-25 min | Hands-on: four bottle-top lights count 0-15 |
| 25-32 min | Binary to normal numbers and back |
| 32-45 min | Bits, bytes, KB, MB, GB and data bundles |
| 45-52 min | Check for understanding |
| 52-57 min | Computer link |
| 57-60 min | Homework |

## Trainer script

**Warm-up.**

Switch a torch on and off.

> "A light switch has only two answers: **on** or **off**. Inside a computer there are billions of tiny switches. Each switch is on or off. We write on as **1** and off as **0**. Everything a computer keeps, photos, money, music, messages, is stored as long rows of 0s and 1s. Counting with only 0 and 1 is called **binary**."

**Why the labels are 8, 4, 2, 1:**

> "We normally count with ten digits, 0 to 9. When we pass 9, we start a new column: 10. In binary we have only two digits, 0 and 1. So we need a new column very quickly. Each column is worth **double** the one on its right: 1, 2, 4, 8. Doubling again, like in session 5!"

## Hands-on activity: four lights (groups, 20 minutes)

1. Each group lays 4 bottle tops in a row, all **face down** (off). Under them, from left to right, the labels **8 4 2 1**.
2. "All off is **0**."
3. Turn on the **1**: face up. "That is **1**. We write `0001`."
4. For **2**: turn off the 1, turn on the 2. `0010`.
5. For **3**: 2 + 1 both on. `0011`.
6. Keep counting. Rule: **add up the labels of the tops that are face up.**
7. Groups fill the table on paper. The trainer reveals the flip chart after each group reaches 15.

| Number | 8 | 4 | 2 | 1 | Binary |
|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 0000 |
| 1 | 0 | 0 | 0 | 1 | 0001 |
| 2 | 0 | 0 | 1 | 0 | 0010 |
| 3 | 0 | 0 | 1 | 1 | 0011 |
| 4 | 0 | 1 | 0 | 0 | 0100 |
| 5 | 0 | 1 | 0 | 1 | 0101 |
| 6 | 0 | 1 | 1 | 0 | 0110 |
| 7 | 0 | 1 | 1 | 1 | 0111 |
| 8 | 1 | 0 | 0 | 0 | 1000 |
| 9 | 1 | 0 | 0 | 1 | 1001 |
| 10 | 1 | 0 | 1 | 0 | 1010 |
| 11 | 1 | 0 | 1 | 1 | 1011 |
| 12 | 1 | 1 | 0 | 0 | 1100 |
| 13 | 1 | 1 | 0 | 1 | 1101 |
| 14 | 1 | 1 | 1 | 0 | 1110 |
| 15 | 1 | 1 | 1 | 1 | 1111 |

> "With 4 lights, the biggest number is 15: all on, `8 + 4 + 2 + 1`. How many different patterns? 0 to 15 is **16** patterns, which is `2⁴`. Each new light doubles the patterns. 8 lights give `2⁸ = 256` patterns: 0 to 255."

**Binary to normal (reading):**

> "`1101`: under each 1, read the label. 8 is on, 4 is on, 2 is off, 1 is on. `8 + 4 + 1 = 13`."

**Normal to binary (writing):** "Make 10. Start from the biggest light. Does 8 fit in 10? Yes, turn it on, 2 left. Does 4 fit in 2? No, off. Does 2 fit in 2? Yes, on, 0 left. 1? Off. So `1010`."

Quick fire: the trainer calls a number, groups show it with tops: 5 (`0101`), 9 (`1001`), 12 (`1100`), 7 (`0111`).

## Trainer script (continued): bits and bytes

> "One switch, one 0 or 1, is called a **bit**. Eight bits together make a **byte**. One byte can hold one letter, like 'A'.
>
> Now the big words. You hear them when buying a data bundle."

| Name | Short | About how much | Picture |
|---|---|---|---|
| bit | b | one 0 or 1 | one bottle top |
| byte | B | 8 bits | one letter of a text message |
| kilobyte | KB | 1,000 bytes | a short text message is well under 1 KB; a page of plain writing is a few KB |
| megabyte | MB | 1,000 KB = 1 million bytes | a phone photo is about 2-5 MB; a song about 3-5 MB |
| gigabyte | GB | 1,000 MB = 1,000 million bytes | many hours of web browsing; a film is about 1 GB or more |

> "Kilo means a thousand, like a kilogram is a thousand grams. Mega means a million. Giga means a thousand million. Computers sometimes use 1,024 instead of 1,000, because `2¹⁰ = 1,024`. Remember from session 5! For planning, **1,000 is close enough**."

**Data bundles:**

> "You buy a bundle of 1 GB. That is about 1,000 MB. Chat apps usually shrink photos before sending, often to about 0.2 MB (200 KB). Then 1 GB sends about `1,000 ÷ 0.2 = 5,000` photos. But one 10-minute video at good quality may be 50-100 MB. Videos eat bundles. Text messages use almost nothing."

Calculate together: "Our course videos at 720p are about 10-30 MB each (check the files on the USB stick). How many fit in a 500 MB bundle?" (If 20 MB each: `500 ÷ 20 = 25` videos.)

> "Watch the letters: small **b** is bits, big **B** is bytes. Internet speed is often in **Mb**ps, mega**bits** per second. A file of 8 MB needs 64 Mb to send, because each byte is 8 bits."

## Computer link (5 minutes, trainer shows)

In LibreOffice Calc:
- `=DEC2BIN(13)` shows **1101**. `=BIN2DEC(1101)` shows **13**.

In Python (Thonny shell):
```python
>>> bin(13)
'0b1101'
>>> int('1101', 2)
13
>>> 2 ** 8
256
>>> 500 / 20
25.0
```
> "Python puts `0b` in front, which means 'binary follows'. Then 1101, same as our bottle tops."

On a phone or laptop: open the file manager, look at a photo's details. "Size: 2.4 MB" (or whatever it shows). Read it together.

## If there is no power / no phone

Bottle tops and the table are fully unplugged. For file sizes, write a list on the flip chart of typical sizes ("about" numbers from the table above).

## Check for understanding

| Question | Answer |
|---|---|
| 1. Bottle tops 8 4 2 1 show: up, down, up, down. What number? | 10 (`1010` = 8 + 2) |
| 2. Write 6 in binary with 4 lights. | `0110` |
| 3. What is the biggest number with 4 lights? | 15 (`1111`) |
| 4. How many bits in a byte? | 8 |
| 5. Which is bigger, 1 GB or 500 MB? | 1 GB (about 1,000 MB) |
| 6. A bundle has 1 GB. Each video is 50 MB. About how many videos? | About 20 (1,000 ÷ 50) |
| 7. ★ With 5 lights (16, 8, 4, 2, 1), what is the biggest number? | 31 (16 + 8 + 4 + 2 + 1) |

## Practice / homework

- Write your age in binary with the lights 32, 16, 8, 4, 2, 1. (Example: 37 = 32 + 4 + 1 = `100101`.)
- Look at your phone: Settings → Storage. How many GB does the phone have? How many are used?
- Check your last data bundle: how many MB or GB did you buy, and what did it cost? Work out the cost of 1 MB (cost ÷ MB).

## Trainer tips

- Some learners find it easier to say "on/off" than "1/0". Let them, then add the digits.
- Do not try to teach binary addition. Counting and reading is enough for MA11.
- Bundle sizes and app data use change a lot. Use "about" and real numbers from learners' own phones when possible.
- The 1,000 vs 1,024 difference is real (phones and companies differ) but not important. If asked: "1 KB is 1,000 or 1,024 bytes, depending on who counts. Both are fine for planning."
- This is the last teaching session. Next session is the market day station test: tell learners it is a fun day of showing what they can do, not an exam.
