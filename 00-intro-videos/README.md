# Video builder

The Remotion project that makes every course video. To *watch* the course, go to the [main page](../README.md).

## Set up once

You need Node.js 22, Python 3 and ffmpeg. The commands below use [mise](https://mise.jdx.dev) for Node.

```bash
cd 00-intro-videos
mise trust && mise install
mise exec -- npm install
sh tts/setup.sh                              # offline voice, about 100 MB
tts/venv/bin/python tts/build_audio.py       # all narration
```

## Everyday commands

```bash
mise exec -- npm run studio                  # preview and edit in the browser
mise exec -- node tools/stills.mjs 0-04      # contact sheet of one lesson
mise exec -- node tools/render.mjs           # render every new or changed lesson
mise exec -- npm run render:all              # render the short topic intros
mise exec -- node tools/youtube.mjs          # lay out videos for YouTube, 15 per folder
mise exec -- node tools/readme.mjs           # rebuild the main README
```

How a lesson is written: [LESSON-VIDEOS.md](LESSON-VIDEOS.md).

## Adding YouTube links

Put each video's link in [`youtube-links.json`](youtube-links.json), for example `"0.1": "https://youtu.be/…"`, then run `tools/readme.mjs`. The main README will link to YouTube, and keep the small file as a download.
