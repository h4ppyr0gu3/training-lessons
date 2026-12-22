# Session 9: Going Online, Fast and for Everyone

**Time:** 90 minutes · **Computer needed:** Helpful · **Internet:** Helpful for the hosting demo, not required · **Handouts:** [Web Page Cheat Sheet](../handouts/web-page-cheat-sheet.md), [Farm Site Build Card](../handouts/farm-site-build-card.md)

## Objectives

Outcomes from the plan: **WB2, WB4, WB8, WB10** (see the [overview](00-overview.md#1-outcomes)).

By the end, learners can:
- Explain a **domain name** (the shop's name, rented each year) and **hosting** (the plot where the shop stands). (WB8)
- Say that free hosting for **static** sites exists (for example GitHub Pages) and that dynamic sites need a server that runs code. (WB8)
- Check that a site uses **HTTPS** (the padlock). (WB2, WB8)
- Make a page **faster** on slow connections: smaller pictures, fewer files, less data. (WB4)
- Make a page **easier for everyone**: alt text, headings in order, good contrast, big buttons, the right `lang`, short clear words, and a focus ring you can always see when using the keyboard. (WB4, WB10)
- Present their own site from a phone (final project). (all, final check)

## Materials

- Laptops with each group's `farm-site`.
- Phones, and a Wi-Fi router or phone hotspot (for the show-and-tell with `python -m http.server`, as in session 7).
- A photo straight from a phone camera (big file), for the "shrink the picture" activity.
- Free picture tools already on the laptop: **Paint** (Windows), **Preview** (Mac), or **GIMP** / **Shotwell** (Linux, free). Or on Android, many gallery apps have **Resize** or **Edit → Save as copy** at a smaller size.
- Assessment checklist (from the overview), one per group.
- Flip chart: a market plot with a shop on it and a sign with the shop's name.

## Timed plan

| Time | Activity |
|---|---|
| 0-10 min | Warm-up: a name for the shop and a plot to build on (domains and hosting) |
| 10-25 min | Hands-on 1: shrink the picture; compare file sizes and load time |
| 25-40 min | Hands-on 2: accessibility check with a partner ("read me the page") |
| 40-50 min | Trainer talk: hosting choices, free static hosting, HTTPS, what to check |
| 50-80 min | Final project: improve, then show-and-tell from phones |
| 80-90 min | Check for understanding, what comes next (Docker) |

## Trainer script

**Domains and hosting:**

> "To open a shop in town you need two things. A **plot** where the shop stands, and a **name** on the signboard so people can find it.
>
> On the web, the plot is **hosting**: a computer that is always on, always connected, that keeps your files and answers requests day and night. Our laptop server from session 7 is not good hosting: it sleeps, it moves, it has no fixed address on the internet.
>
> The signboard name is a **domain name**, like `tumainicoop.example`. You **rent** a domain, usually one year at a time, from a company called a **registrar**. Then you tell DNS, the phonebook from the Internet topic: 'this name points to my hosting's IP address'.
>
> How much does a domain or hosting cost? It changes, and it depends on the ending (`.com`, your country's ending, and others) and the company. **Always check current prices** on the company's own website, and check the price for the **second** year too, because the first year is often cheaper."

**Free hosting for static sites:**

> "Our farm page is **static**: just files. Static sites are cheap to host, because the server only hands out files, it does not think. Some services host static sites **for free**. One example is **GitHub Pages**: you put your files in a GitHub project and it gives you an address that ends in `github.io`. Others exist too. They have rules and limits, which can change, so read them before you choose.
>
> A **dynamic** site, like our Flask order app, needs hosting that can **run code** and keep a **database**. That is more work and usually costs money. In the next topic, Docker, we will learn a neat way to pack an app so it runs the same on any server."

**HTTPS:**

> "Any real site should use **https**. Look for the padlock. Most hosting today gives HTTPS free and sets it up for you. The padlock means the letters between the phone and the server are **sealed**. It does **not** mean the shop is honest; a bad site can have a padlock too. Check the name in the address bar carefully."

**Fast pages:**

> "Many of your customers use **mobile data bundles** and slow networks in the village. Every picture eats data. A big photo from a phone camera can be bigger than the whole rest of the page many times over. A heavy page is like a matatu loaded with too many sacks: it moves slowly and costs more.
>
> Make the load light: small pictures, few files, no videos that play by themselves, no huge fonts or decorations from other websites."

**Pages for everyone:**

> "Some customers cannot see well. Some read slowly. Some use a phone that **reads the page aloud** (a screen reader). Some have old phones with small screens. A good page works for all of them:
> - **Alt text** on every picture.
> - **Headings in order**: one `h1`, then `h2` sections. A screen reader uses them like a table of contents.
> - **Strong contrast**: dark letters on a light background. No grey on grey, no red on green.
> - **Big buttons and big letters**: easy for a thumb and for older eyes.
> - **Labels** on every box in a form.
> - **The right language** in `<html lang="...">`, so the reading phone uses the right voice.
> - **Short, clear words.** Pictures and icons next to words help people who read slowly.
> - **A page that works without a mouse**: the focus ring from session 6 shows keyboard users where they are."

## Hands-on activity (step by step)

Roles: Driver, Navigator, Checker. Swap after each part.

**Hands-on 1: Shrink the picture**

1. In the file manager, right-click `images/maize.jpg` → **Properties** (Mac: **Get Info**). Write down the **size** (in KB or MB). A phone photo is often several MB.
2. Make a smaller copy:
   - **Windows Paint:** open the photo → **Resize** → choose **Pixels**, keep "Maintain aspect ratio" ticked, set **Horizontal** to `800` → OK → **File → Save as → JPEG picture** → name it `maize-small.jpg` in `images`.
   - **Mac Preview:** **Tools → Adjust Size...** → width `800` → OK → **File → Export...** → JPEG, move the **Quality** slider to the middle → save as `maize-small.jpg`.
   - **Linux GIMP:** **Image → Scale Image...** → width `800` → **Scale** → **File → Export As...** → `maize-small.jpg` → **Export** → quality about `75` → **Export**.
3. Check the new file's size. Write it down next to the old one. Compare: how many times smaller?
4. In `index.html`, change `src="images/maize.jpg"` to `src="images/maize-small.jpg"`. Save, refresh. Does it look any worse on a phone-size screen? (F12 → Ctrl+Shift+M.) Usually not.
5. See the difference in loading: start the server (`python -m http.server 8000`), open `http://localhost:8000`, press **F12 → Network**. At the top of the Network panel, find the **throttling** menu (it says **No throttling**). Choose **Slow 3G** or **3G** (names differ a little by browser). Press **Ctrl+F5** (reload without using saved copies). Watch how long the page takes. Now swap back to the big photo and do it again. Then set throttling back to **No throttling**.

> When the group is happy, rename: keep the small one as `maize.jpg` so it matches the build card (delete or move the big original out of the `farm-site` folder, keep it somewhere else).

Other ways to make pages light (say them, tick the ones the farm site already does):
- One CSS file and one JavaScript file, not many. ✓
- No fonts or libraries loaded from other websites. ✓
- Pictures only where they help, and small. (Now ✓)
- Text as text, not text inside pictures (a screen reader cannot read words in a photo, and text is much smaller in data).

**Hands-on 2: "Read me the page" (accessibility check)**

1. One learner closes their eyes (or turns away). Another learner reads the page **only as a screen reader would**: headings, text, alt text of pictures, link words, labels of boxes. Do not describe colours or what is on the screen.
2. The listener says: Did I understand what the co-op sells, the prices, and how to contact it? Did any part make no sense ("click here", a picture with no alt text, a box with no label)?
3. Use the checklist and fix what fails:

| Check | How to test | Fix |
|---|---|---|
| Language set | Look at `<html lang="...">` | Use `en` for English, `sw` for Kiswahili, and so on |
| Every picture has alt text | Look at every `<img>` | Add `alt="what the picture shows"` |
| Headings in order | Only one `<h1>`; sections use `<h2>` | Change heading levels |
| Links make sense alone | Read only the link words | Change "click here" to "See our prices" |
| Every form box has a label | Each `<input>` and `<select>` has a `<label for="...">` | Add labels |
| Contrast | Look at the page in bright light, or on a dim phone | Darker text, lighter background |
| Big enough | On a phone, can a thumb press the button easily? | Larger `font-size` and `padding` |
| Zoom | Press **Ctrl +** a few times. Does the page still work? | Avoid fixed widths; use `max-width` |
| Keyboard only | Put the mouse away. Press **Tab** through the page. Can you always see where you are? Do Enter and Space work? | Keep the `:focus-visible` rules from session 6; never write `outline: none` without a new focus style |
| Honest cursors | Move the mouse over everything. Does every hand cursor lead to a real action? | Remove `cursor: pointer` from things that do nothing |

4. Optional with Chrome or Edge: F12 → **Lighthouse** tab → tick **Accessibility** → **Analyze page load**. It lists problems in English. Use it as a helper, not as the judge; the "read me the page" test matters more.

**Final project: show-and-tell**

1. Each group improves its own site for 20 minutes: their own farm, shop, church, savings group or school. Requirements (from the overview): heading, picture with alt text, list, table, CSS file, one working button, jump links and a phone or email link, and clear hover and focus states. It must be light (small picture) and pass the accessibility checklist.
2. Each group starts its server with `python -m http.server 8000 --bind 0.0.0.0` and writes its address on the board, for example `http://192.168.1.23:8000`.
3. Other learners visit from their phones. Each visitor gives: one thing that is good, one thing to improve, and checks one item on the accessibility checklist.
4. Every group stops its server with **Ctrl+C** at the end.

## Paper fallback (no power or no laptops)

- **Domains and hosting** role-play: one learner is the **registrar** with a "name book"; a group "rents" a name for one year (write the name and the date). Another learner is the **host** with a plot drawn on the floor in chalk. The group's paper website is placed on the plot. The **DNS** learner writes in the phonebook: name → plot number. A visitor uses the phonebook to find the plot. At the end of the "year", if the group does not renew, the registrar crosses out the name and gives it to another group.
- **Heavy and light pages:** two "matatus" (learners) carry paper pages to a "phone" across the room. One carries a page with 10 heavy books taped to it (big photos); the other a single sheet. Who arrives first?
- **Accessibility:** do "Read me the page" with the paper posters from sessions 3 and 4.
- **Show-and-tell:** groups present their paper websites as a gallery walk.

## Check for understanding

1. **What is the difference between a domain and hosting?**
   The domain is the name (signboard), rented from a registrar. Hosting is the always-on computer (the plot) that keeps your files and answers visitors.
2. **Where do you find out how much a domain costs?**
   On the company's own website, today. Prices change. Check the renewal price too.
3. **Can a static site be hosted for free?**
   Yes, some services do it, for example GitHub Pages. Read their rules and limits.
4. **Why does our Flask app need different hosting from the farm page?**
   It is dynamic: it needs to run Python code and keep a database.
5. **Name three ways to make a page faster on a slow network.**
   Smaller pictures; fewer files; no autoplay videos; no fonts or libraries from other sites; text as text.
6. **Name three things that make a page easier for everyone.**
   Alt text; headings in order; strong contrast; big buttons and letters; labels on boxes; the right `lang`; clear words.
7. **The padlock is there. Does it mean the site is honest?**
   No. It means the connection is sealed. Still check the name in the address bar.
8. **A designer wrote `outline: none;` to hide the "ugly" ring around buttons. Who has a problem now?**
   People who use the keyboard (Tab) instead of a mouse or finger: they cannot see where they are on the page. Keep the focus ring, or give a new, clear one.

## Practice / homework

- Make all pictures in your site under a few hundred KB each. Write down the size before and after.
- Translate your page into a local language. Change `lang` to match. Ask someone in your family to read it on your phone.
- Write a short plan for a real site for a group in your village: who will visit, on what phones, what they need to find, static or dynamic, and what to check before paying for a domain or hosting.

## Trainer tips

- Do not recommend a paid company or quote prices. Show learners **how to compare** (first-year price, renewal price, what is included, where support is). Prices and free plans change often.
- If you show GitHub Pages, do it on the trainer's own account, projected. Creating accounts is optional for learners and needs an email address and the person's own decision.
- The throttling menu in the Network panel is a powerful way to show "village speed" in a city classroom. Use it.
- Next topic: **Docker**. Tell learners: "Bring your `farm-site` and `coop-app` folders. In Docker we will serve the farm site with a real web server called nginx, and pack the Flask app, the database and a storage bucket into containers."
