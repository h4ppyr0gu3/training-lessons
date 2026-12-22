# Session 9: The Internet, Searching and Hyperlinks

**Time:** 90 minutes · **Internet:** a little (see "Limited internet plan") · **Outcomes:** CB10 (searching), CB13, practice of CB11 (hand cursor, hover) · **Handouts:** [Safe internet & passwords](../handouts/safe-internet-and-passwords.md) (parts 1 and 2), [LibreOffice Writer basics](../handouts/libreoffice-writer-basics.md) (section 11) · **Videos:** 1.11 The internet and searching, 1.16 Hyperlinks

## Objectives

By the end, each learner can:

1. Explain in their own words what the internet, a website, a web address and a browser are. **(CB10)**
2. Open a browser, type a web address in the address bar, and go to it; use Back, Refresh (F5), tabs and zoom. **(CB10)**
3. Search for useful information with a few good words, and choose a trustworthy result. **(CB10)**
4. Recognise a **hyperlink** (hand cursor, underline or colour) and **hover** to read where it really goes before clicking. **(CB13, CB11)**
5. Open a link in a new tab (Ctrl+click) and copy a link to paste somewhere else. **(CB13)**
6. Make a link in Writer with **Ctrl+K**. **(CB13)**
7. Explain why the words of a link can lie but the address cannot (link to phishing, session 10). **(CB13, CB10)**

## Materials

- Laptops with a browser (Firefox or Chrome, free) and LibreOffice Writer
- **Internet:** a phone hotspot or Wi-Fi for at least one laptop. Check the data cost in advance (check the local price of bundles).
- Pages saved for offline use (see below)
- The links practice page `links-practice.html` in `Practice` on every laptop (see below; it was also used in session 2)
- Handouts: Safe internet & passwords (parts 1 and 2), LibreOffice Writer basics (section 11)
- For unplugged: paper "web pages", string or rope, envelopes (see fallback)

## Before class

### Limited internet plan

| Situation | What to do |
|---|---|
| Good internet | Every group browses live. |
| Weak or costly internet | Trainer's laptop browses live on the projector or with a group around it. Other groups use **saved pages**. |
| No internet at all | Use saved pages, the links practice page and the unplugged game. Do the live search on a later day. |

**How to save pages beforehand:** open the page in the browser, press **Ctrl+S**, choose "Web page, complete" (or "Webpage, Complete"), save into **Practice > saved-pages**. In class, double-click the saved file and it opens in the browser **without internet**. Save 3-4 useful pages, for example a weather page, a Wikipedia article on goats or maize, and a search results page.

**Optional, free offline library:** **Kiwix** lets you download Wikipedia (and other reference sites) once, then read it offline on a laptop or Android phone. Download it where internet is good, then copy it by USB. Files can be large, so choose a smaller edition.

### Make the links practice page (once, then copy it to every laptop by USB)

1. Open a **plain text editor**, not Writer: **Notepad** on Windows, **Text Editor** on Ubuntu.
2. Type or paste exactly this:

```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Links practice</title>
<style>
  body { font-family: sans-serif; font-size: 26px; line-height: 1.6; margin: 40px; max-width: 900px; }
  li { margin-bottom: 24px; }
</style>
</head>
<body>
<h1>Hillside Co-op: links practice</h1>
<ol>
  <li>A link on this page: <a href="#prices">Go to the price list</a></li>
  <li>A link to a website (needs internet): <a href="https://en.wikipedia.org/wiki/Maize">Wikipedia: maize</a></li>
  <li>A message says: <a href="http://co-op-bank-login.example/verify-pin">Co-op Bank: log in to keep your account open</a></li>
  <li>Another message says: <a href="http://free-prize.example/claim">www.hillside-coop.example</a></li>
</ol>
<h2 id="prices">Price list</h2>
<p>Write this week's prices from your market on the board.</p>
<p><a href="#">Back to the top</a></p>
</body>
</html>
```

3. Save it as `links-practice.html` in **Desktop > Practice**. In Notepad, set **Save as type: All files** and **Encoding: UTF-8**, or Notepad adds `.txt`.
4. Double-click the file: it opens in the browser. Hover each link and check the address at the bottom-left of the browser.

The addresses ending in `.example` are made-up addresses that can never be a real website, so clicking them is safe: the browser just says it cannot find the site. Links 3 and 4 are the "lying links" for the phishing part.

## Timed plan

| Time | What happens |
|---|---|
| 0-8 min | Warm-up: "What do you do on the internet on your phone?" (WhatsApp, Facebook, YouTube, mobile money). |
| 8-15 min | Analogy: roads, houses, addresses. Unplugged rope demo (short). |
| 15-30 min | Hands on: open the browser, type an address, Back, Refresh, zoom, tabs. |
| 30-45 min | Hands on: search for useful things. Pick good results. Data costs. |
| 45-55 min | Hyperlinks: what they are; hover to read the real address. |
| 55-70 min | Hands on: links practice page: hover, Ctrl+click, copy a link, catch the lying link. |
| 70-80 min | Hands on: make a link in Writer with Ctrl+K. |
| 80-90 min | Check for understanding, homework. |

## Trainer script

**What is the internet?**

> "Think of the roads that join all the villages and towns in the country, and other countries. The **internet** is like those roads, but for messages and pictures instead of lorries. When you send a WhatsApp, it travels on these roads."

> "Along the roads are houses and shops. On the internet, these are **websites**. Each one has an **address**, like a shop sign or a plot number, for example `wikipedia.org`."

> "To travel on the roads you need a vehicle. To visit websites you need a **browser**: Firefox, Chrome or Edge. The browser is your motorbike for the internet."

> "And when you do not know which shop sells what you need, you ask someone who knows the whole market. That is a **search engine**, like Google or Bing. You tell it what you want, and it shows you a list of places."

**Data costs money:**

> "Every page you open uses data from your bundle, like fuel for the motorbike. Videos use a lot of fuel. Text uses little. So: open what you need, close what you don't."

**Choosing a good result:**

> "The search gives many answers. Not all are true. At the market, not every seller is honest. Look at the address under the title. Is it a name you know: the government, a known newspaper, a university, Wikipedia? Be careful with pages that shout 'AMAZING! CLICK HERE!'. Results marked **Ad** or **Sponsored** are paid adverts, not always the best answer."

**Hyperlinks:**

> "A **hyperlink**, or just **link**, is words or a picture that take you to another page when you click. It is like a signpost on the road: 'Market, 2 km, this way'. Follow the sign, and you arrive."

> "How do you know it is a link? Three clues. One: the words are often **blue** or another colour. Two: they are often **underlined**. Three, the best clue: **hover** on it, and the pointer becomes a **hand**. Remember the hand from session 2? It means: you can click here."

> "Every link has two parts: the **words** you see, and the **address** it really goes to. When you hover, the browser shows the real address in a small box at the **bottom-left corner** of the window. The words are like the name painted on a minibus. The address is where the driver will really take you. Anybody can paint any name. So before you click, **hover and read the address**."

> "**The words of a link can lie. The address can't.**" (Write it on the board. We use it again in session 10.)

> "Want to open a link but keep your page? Hold **Ctrl** and click: the link opens in a **new tab**, and your page stays. Like sending a friend to fetch something while you keep your place in the queue."

> "To share a link, **right-click** it and choose **Copy Link** (Firefox) or **Copy link address** (Chrome). Then paste it with **Ctrl+V** in a message or a document."

> "On your phone there is no hovering. **Press and hold** a link instead: the phone shows the real address before you open it."

**Links in Writer:**

> "You can make links in your own documents. Select the words, press **Ctrl+K**, type the address, OK. In Writer you must hold **Ctrl** and click to open a link. Writer does that on purpose, so you don't open a link by accident while you are typing."

## Hands-on activity (step by step)

Driver changes at each ⟳.

**A. Open the browser and go to an address (10 min)**

1. Open the browser: double-click its icon, or Super, type `firefox` (or `chrome`), Enter.
2. Click in the **address bar** at the top (the long box). The text inside becomes selected.
3. Type `wikipedia.org` and press **Enter**.
4. The page loads. Point at the address bar: this is where you are.
5. Click a link (hover first: the hand). A new page opens.
6. Click the **Back** arrow ← (top left), or press **Alt+←**. You go back.
7. Press **F5**: the page reloads (refresh).

⟳

**B. Make it easier to read; tabs (5 min)**

1. Hold **Ctrl**, tap **+** two times: the page gets bigger. **Ctrl** and **-** makes it smaller. **Ctrl+0** (zero) returns to normal.
2. Press **Ctrl+T**: a new **tab** opens (like a second page in the same book). Type an address there.
3. Click between the tabs at the top. Close a tab with its small **x** or **Ctrl+W**.

⟳

**C. Search (15 min)** each group chooses 2 of these:

1. Click in the address bar (or the search box on the page). Type your question in a few simple words, for example:
   - `weather [your town] tomorrow`
   - `goat diarrhoea treatment`
   - `maize price [your country]`
   - `[your district] bus to [big town]`
   - `tomato planting dry season`
2. Press **Enter**. Look at the list of results.
3. For each of the first 3 results, **hover** on the title and read the address. Decide together: which one do we trust most? Why?
4. Click it. Read a little. Press **Back** to try another.
5. To find a word on a long page: **Ctrl+F**, type the word (for example `price`), Enter.

**Tips for better searches (say and practise):**

| Instead of | Try |
|---|---|
| `my goat is sick what can I do please help` | `goat sick not eating` |
| `tomato` | `tomato planting dry season` |
| One try only | Change the words and try again |

**Offline version** (groups without internet): double-click the saved pages in **Practice > saved-pages**. Do A4-A7, B1, and C5 (Ctrl+F) on the saved pages.

⟳

**D. Links practice page (15 min, works without internet)**

1. Open **Desktop > Practice** and double-click `links-practice.html`. It opens in the browser.
2. **Recognise:** which words are links? (Blue and underlined.) Hover on each: the pointer becomes a **hand**.
3. **Read the real address:** hover on link 1 and look at the **bottom-left** corner of the browser: it shows the address. Do the same for links 2, 3 and 4. **Do not click yet.**
4. Click link 1, `Go to the price list`. The page jumps down. Click `Back to the top`.
5. **New tab:** hold **Ctrl** and click link 2, `Wikipedia: maize`. A new tab opens; your practice page stays. (No internet? The new tab says it cannot reach the site. That is fine: the tab still opened.) Close the new tab with **Ctrl+W**.
6. **Catch the lying link:** link 3 says "Co-op Bank". Hover: the address is `co-op-bank-login.example`, not the co-op bank. Link 4's **words** even look like an address, `www.hillside-coop.example`, but hover: it really goes to `free-prize.example`. Say together: **"The words can lie. The address can't."**
7. **Copy a link:** right-click link 2 > **Copy Link** (Firefox) or **Copy link address** (Chrome). Keep it for part E.

⟳

**E. Make a link in Writer (10 min)** ⟳ each learner makes one link

1. Open Writer. Type: `Read about maize on Wikipedia.`
2. On the next line, paste the link you copied: **Ctrl+V**. The address appears as text.
3. Now make a link the proper way: select the words `Wikipedia` in the first line (double-click).
4. Press **Ctrl+K** (or menu **Insert > Hyperlink...**). The Hyperlink window opens on **Internet**.
5. In **URL**, type `https://en.wikipedia.org/wiki/Maize` (or paste with Ctrl+V). The **Text** box already shows `Wikipedia`. Click **OK**.
6. The word `Wikipedia` is now coloured and underlined. **Hover** on it: a small box shows the address and says to Ctrl-click to open it.
7. Hold **Ctrl** and click it: the browser opens the page (or tries to, without internet).
8. Right-click the link: see **Edit Hyperlink...**, **Copy Hyperlink Location** and **Remove Hyperlink**. Press **Esc**.
9. Save as `links` in your folder. Close Writer.

## Unplugged fallback

**The rope internet:**

1. Learners stand in a circle holding a long rope or string: the "internet roads".
2. Some learners hold a paper "website" with an address written on it: `weather.example`, `goats.example`, `market.example`.
3. One learner is the "browser". Another tells them an address. The browser walks along the rope to the right person and brings back the "page" (the paper).
4. One learner is the "search engine". The browser asks "Who knows about goats?" The search engine points to two or three people.

**Envelope links (hyperlinks and hovering):**

1. Make 4 envelopes. On the **front** write the link words: `Co-op prices`, `Weather`, `Co-op Bank`, `Free prize`. **Inside** put a card with the real address: `hillside-coop.example/prices`, `weather.example`, `thief-bank.example`, `free-prize.example`.
2. "Hover" = look inside the envelope **without** going there. "Click" = walk to the person holding that address.
3. Learners hover every envelope first and decide which ones are safe to "click". The `Co-op Bank` envelope with `thief-bank.example` inside is the lying link.
4. "Ctrl+click" = keep your place in line and send a helper to fetch the page.

**Paper browser:** draw a big browser window on the board: address bar, back arrow, refresh, tabs, search box, and the **bottom-left corner** where the link address appears. Learners come up and point to each part when called.

## Check for understanding

| # | Question / task | Answer |
|---|---|---|
| 1 | "What is a browser?" | The program you use to visit websites (Firefox, Chrome, Edge). |
| 2 | "Where do you type a web address?" | In the address bar at the top. |
| 3 | "How do you know some words are a link?" | Coloured or underlined, and when you hover the pointer becomes a hand. |
| 4 | "How can you see where a link really goes without clicking?" | Hover and read the address at the bottom-left of the browser (on a phone: press and hold). |
| 5 | "A link says `Co-op Bank` but the address at the bottom is `co-op-bank-login.example`. Do you click?" | No. The words can lie; the address shows it is not the bank. |
| 6 | "How do you open a link in a new tab?" | Hold Ctrl and click it. |
| 7 | Practical: "Find tomorrow's weather for our town" (or open the saved weather page and say what it shows). | Learner does it, reading the result's address before clicking. |
| 8 | Practical: "Copy the Wikipedia link from the practice page and make the word `maize` in Writer a link to it." | Learner right-clicks > Copy Link, selects `maize` in Writer, Ctrl+K, pastes, OK, then hovers to show the address. |

## Homework / practice

- On your phone: open the browser. Find the address bar. Search for one thing that helps your work or farm. Tell the group next time what you found and how you knew it was a good page.
- On your phone: in a WhatsApp message or SMS with a link, **press and hold** the link (do not tap). Read the address. Is it the same as the words?
- Write 3 good search phrases (3-5 words each) for things you want to know.

## Trainer tips

- Many learners know "Google" and "the internet" as the same thing, or think the internet is only Facebook or WhatsApp. That is normal: build from it.
- The address box at the bottom-left appears only while hovering, and disappears fast. Tell learners: "Keep the mouse still on the link, then look down."
- Ctrl+click opens the new tab **behind** the current one in most browsers. Learners think nothing happened. Point to the new tab at the top.
- Middle-clicking a link (pressing the wheel) also opens a new tab. Mention it only to fast learners.
- Turn off auto-play videos where you can, and close tabs to save data.
- Before class, check that the search pages and saved pages are suitable for adults in a classroom.
- If a site asks to accept cookies, show learners to choose the option that refuses non-essential cookies, or "Reject all" if offered.
- Do not let learners log in to their own social media accounts on shared laptops in this session. If they do later, teach them to **log out** (next session).
- In Writer, AutoCorrect (switched off since session 3) would turn a typed web address into a link by itself. With it off, use Ctrl+K: it also lets the link have friendly words.
