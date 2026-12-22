/* Render lesson videos, one after another.
 *   node tools/render.mjs               every lesson that is new or changed
 *   node tools/render.mjs 2-01 2-02     these lessons, if new or changed
 *   node tools/render.mjs --force 2-01  render again anyway
 * Makes a 1080p master in ../_masters/ (for YouTube) and a small 720p copy
 * in the topic's videos/ folder (for sharing and GitHub). */
import {renderMedia} from '@remotion/renderer';
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {ROOT, allKeys, bundleLesson, getComposition, lessonFile, outputs, visualStems} from './lib.mjs';

const args = process.argv.slice(2);
const force = args.includes('--force');
const picked = args.filter((a) => !a.startsWith('--'));
const keys = picked.length ? picked : allKeys();
const mtime = (f) => (fs.existsSync(f) ? fs.statSync(f).mtimeMs : 0);
let failed = 0;

for (const key of keys) {
	const {small, master} = outputs(key);
	const durations = path.join(ROOT, 'public/audio/en', key, 'durations.json');
	if (!fs.existsSync(durations)) {
		console.log(`${key}: no narration yet, skipped (run tts/build_audio.py ${key})`);
		failed++;
		continue;
	}
	const newest = Math.max(mtime(lessonFile(key)), mtime(durations), ...visualStems(key).map((s) => mtime(path.join(ROOT, 'src/lesson/visuals', `${s}.tsx`))));
	try {
		if (force || mtime(master) < newest) {
			fs.mkdirSync(path.dirname(master), {recursive: true});
			const t = Date.now();
			const serveUrl = await bundleLesson(key);
			const composition = await getComposition(serveUrl, key);
			const tmp = master.replace(/\.mp4$/, '.part.mp4');
			await renderMedia({serveUrl, composition, codec: 'h264', crf: 20, outputLocation: tmp, inputProps: {}, concurrency: 8, overwrite: true});
			fs.renameSync(tmp, master);
			fs.rmSync(serveUrl, {recursive: true, force: true});
			console.log(`${key}: rendered in ${((Date.now() - t) / 1000).toFixed(0)} s`);
		}
		if (force || mtime(small) < mtime(master)) {
			fs.mkdirSync(path.dirname(small), {recursive: true});
			const tmp = small.replace(/\.mp4$/, '.part.mp4');
			execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-i', master, '-vf', 'scale=-2:720', '-c:v', 'libx264', '-preset', 'slow', '-crf', '28', '-tune', 'animation', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '56k', '-ac', '1', '-movflags', '+faststart', tmp]);
			fs.renameSync(tmp, small);
			console.log(`${key}: ${path.basename(small)} ${(fs.statSync(small).size / 1e6).toFixed(1)} MB (master ${(fs.statSync(master).size / 1e6).toFixed(1)} MB)`);
		}
	} catch (e) {
		failed++;
		console.log(`${key}: FAILED ${String(e?.message ?? e).slice(0, 400)}`);
	}
}
console.log(failed ? `${failed} not rendered` : 'all up to date');
process.exit(failed ? 1 : 0);
