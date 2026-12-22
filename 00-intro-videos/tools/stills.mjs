/* Contact sheet of one lesson, to check layout without rendering the video.
 *   node tools/stills.mjs 2-01              24 evenly spaced frames
 *   node tools/stills.mjs 2-01 400 900      these frames, larger
 * Prints the sheet paths, and the start frame of every scene and beat. */
import os from 'node:os';
import {openBrowser, renderStill} from '@remotion/renderer';
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {bundleLesson, getComposition} from './lib.mjs';

os.setPriority(10); // previews give way to the final renders

const [key, ...rest] = process.argv.slice(2);
const out = `/tmp/lesson-stills/${key}`;
fs.mkdirSync(out, {recursive: true});
const serveUrl = await bundleLesson(key);
const composition = await getComposition(serveUrl, key);
const n = composition.durationInFrames;
const frames = rest.length ? rest.map(Number) : Array.from({length: 24}, (_, i) => Math.floor(((i + 0.6) * n) / 24));
const browser = await openBrowser('chrome');
const files = [];
for (const frame of frames) {
	const output = path.join(out, `f${String(frame).padStart(5, '0')}.png`);
	await renderStill({serveUrl, composition, frame, output, scale: 0.5, puppeteerInstance: browser, overwrite: true, inputProps: {}});
	files.push(output);
}
await browser.close({silent: true});
const per = rest.length ? 4 : 8;
for (let i = 0; i < files.length; i += per) {
	const part = files.slice(i, i + per);
	const sheet = path.join(out, `sheet-${i / per + 1}.png`);
	const rows = Math.ceil(part.length / 2);
	const args = ['-loglevel', 'error', '-y', ...part.flatMap((f) => ['-i', f])];
	const chain = part.map((_, j) => `[${j}]`).join('');
	args.push('-filter_complex', `${chain}concat=n=${part.length}:v=1,scale=${rest.length ? 960 : 700}:-1,tile=2x${rows}:padding=6`, '-frames:v', '1', sheet);
	execFileSync('ffmpeg', args);
	console.log(sheet, part.map((f) => Number(path.basename(f).slice(1, -4))).join(' '));
}
console.log(`total ${n} frames (${(n / 30).toFixed(0)} s)`);
fs.rmSync(serveUrl, {recursive: true, force: true});
process.exit(0);
