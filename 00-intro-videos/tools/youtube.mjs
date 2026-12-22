/* Lay out checked videos for YouTube Studio, which takes up to 15 files at a time
 * and uses the file name as the title.
 *   node tools/youtube.mjs 2-09 2-10    add these, or replace them with the newest render
 *   node tools/youtube.mjs              only rewrite descriptions.md
 * Each topic gets its own batch folders (15 at most). Files not named are left alone,
 * so it is safe to run while an upload is going on. */
import fs from 'node:fs';
import path from 'node:path';
import {COURSE, outputs, readLesson} from './lib.mjs';

const OUT = path.join(COURSE, 'youtube-upload');
const TOPICS = ['Basic Maths', 'Computer Basics', 'Programming', 'Spreadsheets', 'Databases', 'Storage Buckets', 'Apps', 'How the Internet Works', 'How Websites Work', 'Docker', 'AI and Algorithms', 'Speed and Big O', 'Drones'];
fs.mkdirSync(OUT, {recursive: true});
const listFile = path.join(OUT, 'batches.json');
const batches = fs.existsSync(listFile) ? JSON.parse(fs.readFileSync(listFile, 'utf8')) : [];
const add = process.argv.slice(2);
for (const k of add) {
	if (!fs.existsSync(outputs(k).master)) throw new Error(`${k} is not rendered yet`);
	if (batches.flat().includes(k)) continue;
	const topic = k.split('-')[0];
	let batch = batches.find((b) => b.length < 15 && b.every((x) => x.split('-')[0] === topic));
	if (!batch) batches.push((batch = []));
	batch.push(k);
	batch.sort();
}
fs.writeFileSync(listFile, JSON.stringify(batches, null, 1));

let md = '# YouTube titles and descriptions\n\nThe file name is already the title. Copy each description into YouTube Studio.\n';
batches.forEach((keys, i) => {
	const name = `batch-${String(i + 1).padStart(2, '0')}`;
	const dir = path.join(OUT, name);
	fs.mkdirSync(dir, {recursive: true});
	md += `\n## ${name}\n`;
	for (const k of keys) {
		const l = readLesson(k);
		const title = `${l.id} ${l.title} | ${TOPICS[l.topic]}`;
		const file = path.join(dir, `${title.replace(/[/\\:*?"<>]/g, '').replace(/ \| /, ' - ')}.mp4`);
		if (add.includes(k) || !fs.existsSync(file)) {
			fs.rmSync(file, {force: true});
			fs.linkSync(outputs(k).master, file); // same file on disk, no extra space
		}
		const recap = l.scenes.find((s) => s.kind === 'recap');
		md += `\n### ${path.basename(file, '.mp4')}\n\nPlaylist: ${l.topic} · ${TOPICS[l.topic]}\n\n\`\`\`text\nLesson ${l.id} of a free technology course for complete beginners.\nDo the practice for this lesson: https://h4ppyr0gu3.github.io/training-lessons/\n\nIn this video:\n${(recap?.points ?? []).map((p) => `- ${p}`).join('\n')}\n\`\`\`\n`;
	}
	console.log(name, keys.length, 'videos');
});
fs.writeFileSync(path.join(OUT, 'descriptions.md'), md);
