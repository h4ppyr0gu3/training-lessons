# Building a lesson video

Each lesson video is **data plus a few custom visuals**:

| File | What it holds |
|---|---|
| `src/lessons/<topic>-<NN>.json` | The words and scene order (hook, show, try, quiz, recap, next). Picked up automatically. |
| `src/lesson/visuals/<topic>-<NN>.tsx` | The animated visuals this lesson needs. It exports `visuals = {Name: Component}`, picked up automatically. In the JSON, refer to your own visuals as `"<topic>-<NN>/<Name>"` (e.g. `"0-05/ClockWrap"`), so parallel builders never collide. |
| `public/audio/en/<topic>-<NN>/*.wav` | Narration, made by `tts/build_audio.py`. The length of each scene comes from its audio. |

The shared frame is in `src/lesson/` and is the same for every lesson: header and progress chips, captions, the Pause-and-try countdown, Quiz, Recap and Next. **Don't edit `src/lesson/*.tsx` or `types.ts` from a lesson.** If you need a change there, ask for it.

Generic visuals in `registry.tsx` are available to every lesson:
- `Cards`: one card per beat, earlier cards dim.
- `BigLine`: one large line per beat.

Reusable ones in `visuals/0-04.tsx`, usable by any lesson as `0-04/MangoShare` etc.:
- `MangoShare`: share N things between K children; modes deal, cut, whole, mod, check.
- `LorryTrips`: shows rounding up.
- `TerminalDemo`: typed Python or terminal lines, with output and notes.

## Lesson JSON

See `src/lesson/types.ts` and the example `src/lessons/0-04.json`.
- A **show** scene has one visual and 1–8 **beats**. The visual gets `beat` (index), `beatFrame` (frames since this beat began) and `beats` (start and length of each beat), plus your `props`. Each beat has its own narration clip; its on-screen `text` appears as a chip top-right (keep it under about 28 characters).
- Long Shows can be split into several show scenes, each with its own visual.
- **try**: `task` (one short sentence), `hint`, `seconds` (usually 10), `narration`.
- **quiz**: 2–4 short `options`, the `correct` index, `why`, `narration` (the question) and `reveal` (the spoken answer).
- Narration is spoken by TTS. Write numbers and symbols the way they should be said ("seven divided by two", "B two").

## Visual rules

These keep everything looking like one course:
- Use the colours in `src/theme.ts`: text `colors.ink`, numbers in blue `#1F5FA8`, right answers `colors.good`, wrong `colors.bad`, and the topic accent from `useTopic()`.
- Use the fonts `font` and `mono` from theme. Text is big: at least 34 px, with 56–90 px for the key idea.
- The visual area is about 1700 × 600 px (below the heading, above the captions). Keep everything inside it.
- Animate with `spring`, `interpolate` or `appear`/`pop` from theme, driven only by `beatFrame`. No CSS transitions, `Date` or random values; use `random(seed)` from remotion if you need randomness.
- Each beat should *show* what the narration *says*, at the moment it is said. Avoid walls of text.
- Use emoji for objects (🥭 🐐 🌽 🧺 📱 🖱️ ⌨️), which render through Noto Color Emoji. Use skin tones `🏾`/`🏿` for people.

## Spoken words and written captions

The captions are made from the narration. Common spoken spellings are converted for you: "P D F" shows as PDF, "market dot p y" as market.py, "kay gee" as kg. For anything else that would read oddly in a caption, write both forms as `{shown|spoken}`: `"Type {kg_text|kay gee text}."` or `"{ls -l|L S dash L}"`. Use it for code, commands, formulas, addresses and file names; plain sentences with numbers in words are fine as they are. Check the captions on your stills.

## Optional extras in the shared frame

- **hook** `picture: {"visual": "...", "props": {}}` replaces the emoji with an animated visual (about 760 × 460 px). Use it when the script describes a hook picture.
- **try** `steps: ["...", "..."]` shows a numbered list; `picture` adds a visual under the text (about 1000 × 300 px); `task` may contain `\n`.
- **quiz** `picture` adds a visual under the question (about 1000 × 240 px). Keep the options short so everything fits.
- **next** `end: true` on the last video of a topic shows "WELL DONE!" instead of "NEXT VIDEO".
- To show the answer after a Try-it, add a short **show** scene after it (see 0-04).

A picture gets `beat = 0` and `beatFrame` running for the whole scene.

## Visuals you can reuse

Use them by name in the JSON (`"0-05/ClockWrap"`), or import exported helpers from the file. Read the file for its props.

| From | What |
|---|---|
| `0-04` | `TerminalDemo` (typed commands, output, notes), `MangoShare`, `LorryTrips` |
| `0-01`, `0-06` | `SheetGrid`: LibreOffice Calc window with a formula being typed |
| `0-11` | `PriceBars`, `ChartReading`, `SheetCalc` (several formulas), `SortNumbers` |
| `0-05`, `0-07` | `ClockWrap`, `RoundingLine` |
| `0-09`, `0-10` | `HalvingCards`, `GuessLine` (binary search), `GrowthRace` (runner labels can be changed; n log n line) |
| `0-12` | `BinaryLights`, `ByteBox`, `SizeNest` |
| `1-13` (exports) | `CursorGallery`, `CursorShape`, `Cursor`, `MockWindow` (Writer), `BrowserWindow`, `Desktop`, `Dialog`, `Menu`, `Btn`, `Field`, `KeyCombo`, `Tip`, `Callout`, `Mark`, `Ripple`, keyframe helpers `kf`, `glide`, `beatClock` |
| `1-05` (exports) | `Keycap`, `Keyboard`, `KeysOverlay`, `Pointer`, timing helpers |
| `1-08`, `1-11`, `1-12` | file manager window, `BrowserDemo`, `MessageCard`, `PassphraseBuilder` |

## Known traps

- `interpolate` crashes if two input frames are equal. Guard short beats.
- `↙ ↔ ↗` and similar arrows render as emoji boxes. Draw the arrow or use words. `→ ← ↑ ↓` are fine.
- Time events as fractions of the beat's length, so recorded voices of other lengths still line up.

## Commands

Run from `00-intro-videos/`.

```bash
mise exec -- npx tsc --noEmit -p .                  # typecheck
tts/venv/bin/python tts/build_audio.py 0-04         # make or refresh narration
mise exec -- node tools/stills.mjs 0-04             # contact sheets of 24 frames, in /tmp/lesson-stills/0-04/
mise exec -- node tools/stills.mjs 0-04 600 900     # chosen frames, larger
mise exec -- node tools/render.mjs 0-04             # final video
mise exec -- node tools/youtube.mjs                 # lay out finished videos for YouTube
```

`render.mjs` makes a 1080p master in `_masters/` (not in git) and a 720p copy of about 2.5 MB in the topic's `videos/` folder.
