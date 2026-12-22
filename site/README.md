# Course website

Builds https://h4ppyr0gu3.github.io/training-lessons/ from the lesson plans, handouts and videos in this repo. Needs Node.js 22 and ffmpeg.

```bash
cd site
npm install          # once
node build.mjs       # writes _site/ and reports broken links
sh publish.sh        # builds, then puts _site/ on the gh-pages branch
```

The order of the steps is in `../00-intro-videos/tools/course.mjs`. YouTube links come from `../00-intro-videos/youtube-links.json`.
