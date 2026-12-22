/* Lay out finished videos for YouTube Studio, which takes up to 15 files at a time
 * and uses the file name as the title.
 *   node tools/youtube.mjs
 * Makes ../youtube-upload/batch-01/, batch-02/ ... and descriptions.md.
 * A video keeps its batch, so running this again only adds new videos. */
import fs from 'node:fs';
import path from 'node:path';
import {COURSE, allKeys, outputs, readLesson} from './lib.mjs';

const OUT = path.join(COURSE, 'youtube-upload');
const TOPICS = ['Basic Maths', 'Computer Basics', 'Programming', 'Spreadsheets', 'Databases', 'Storage Buckets', 'Apps', 'How the Internet Works', 'How Websites Work', 'Docker', 'AI and Algorithms', 'Speed and Big O', 'Drones'];
fs.mkdirSync(OUT, {recursive: true});
const listFile = path.join(OUT, 'batches.json');
const batches = fs.existsSync(listFile) ? JSON.parse(fs.readFileSync(listFile, 'utf8')) : [];
const placed = new Set(batches.flat());
const ready = allKeys().filter((k) => fs.existsSync(outputs(k).master));
for (const k of ready) {
	if (placed.has(k)) continue;
	if (!batches.length || batches.at(-1).length >= 15) batches.push([]);
	batches.at(-1).push(k);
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
		fs.rmSync(file, {force: true});
		fs.linkSync(outputs(k).master, file); // same file on disk, no extra space
		const recap = l.scenes.find((s) => s.kind === 'recap');
		md += `\n### ${path.basename(file, '.mp4')}\n\nPlaylist: ${l.topic} · ${TOPICS[l.topic]}\n\n\`\`\`text\nLesson ${l.id} of a free technology course for complete beginners.\n\nIn this video:\n${(recap?.points ?? []).map((p) => `- ${p}`).join('\n')}\n\`\`\`\n`;
	}
	console.log(name, keys.length, 'videos');
});
fs.writeFileSync(path.join(OUT, 'descriptions.md'), md);
