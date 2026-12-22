/* Build the course's main README.md: a self-paced path linking every video.
 *   node tools/readme.mjs */
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {course} from './course.mjs';
import {COURSE, ROOT, topicFolder} from './lib.mjs';

const links = JSON.parse(fs.readFileSync(path.join(ROOT, 'youtube-links.json'), 'utf8'));
const planned = {};
for (const line of fs.readFileSync(path.join(COURSE, 'LEARNING-PLAN.md'), 'utf8').split('\n')) {
	const m = line.match(/^\| (\d+\.\d+b?) \| ([^|]+) \|/);
	if (m) planned[m[1]] = m[2].trim().replace(/`/g, '');
}
const problems = [];
const used = new Set();
let done = 0, total = 0, secs = 0;

const video = (id, folder) => {
	total++;
	used.add(id);
	const [t, n] = id.split('.');
	const key = `${t}-${n.replace(/^\d+/, (d) => d.padStart(2, '0'))}`;
	const src = path.join(ROOT, 'src/lessons', `${key}.json`);
	const title = fs.existsSync(src) ? JSON.parse(fs.readFileSync(src, 'utf8')).title : planned[id];
	if (!title) problems.push(`no title for video ${id}`);
	const dir = path.join(COURSE, folder, 'videos');
	const file = fs.readdirSync(dir).find((f) => f.startsWith(`${key}-`) && f.endsWith('.mp4') && !f.endsWith('.part.mp4'));
	if (!file && !links[id]) return `${id} ${title} *(coming soon)*`;
	done++;
	let len = '';
	if (file) {
		const s = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path.join(dir, file)]));
		secs += s;
		len = ` (${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')})`;
	}
	const rel = file && `${folder}/videos/${file}`;
	return links[id] ? `▶ [${id} ${title}](${links[id]})${len}${rel ? ` · [download](${rel})` : ''}` : `▶ [${id} ${title}](${rel})${len}`;
};

const anchor = (h) => h.toLowerCase().replace(/[^\w\s-]/g, '').trim().replace(/ /g, '-');
const pretty = (f) => { const s = f.replace(/-/g, ' '); return s[0].toUpperCase() + s.slice(1); };
const overview = [], body = [];

for (const t of course) {
	const folder = topicFolder(t.n);
	const plans = fs.readdirSync(path.join(COURSE, folder, 'lesson-plans'));
	const head = `Topic ${t.n}: ${t.name}`;
	const count = t.steps.flatMap((s) => s[1]).length;
	overview.push(`| ${t.n} | [${t.name}](#${anchor(head)}) | ${t.why} | ${count} |`);
	body.push(`## ${head}`, '', t.why, '', `**You need:** ${t.need}.`, '', '| Step | Watch | Then practise |', '|---|---|---|');
	t.steps.forEach(([title, vids, session], i) => {
		const want = typeof session === 'number' ? `session-${String(session).padStart(2, '0')}-` : session;
		const plan = plans.find((p) => p.startsWith(want));
		if (!plan) problems.push(`topic ${t.n}: no session ${session}`);
		body.push(`| ${i + 1} | ${vids.map((v) => video(v, folder)).join('<br>') || '—'} | [${title}](${folder}/lesson-plans/${plan}) |`);
	});
	const sheets = t.sheets.map((s) => {
		if (!fs.existsSync(path.join(COURSE, folder, 'handouts', `${s}.md`))) problems.push(`topic ${t.n}: no handout ${s}`);
		return `[${pretty(s)}](${folder}/handouts/${s}.md)`;
	});
	body.push('', `**Keep beside you:** ${sheets.join(' · ')}`, '', '[Back to the topics](#the-topics)', '');
}
for (const id of Object.keys(planned)) if (!used.has(id)) problems.push(`planned video ${id} is not in the path`);

const readme = `<!-- Built by 00-intro-videos/tools/readme.mjs. Change course.mjs or readme.mjs, not this file. -->

# Learn technology from the beginning

A free course for people who have never used a computer. You start with numbers and the mouse. You finish with your own spreadsheet, database, phone app and website, and you know how AI and drones work.

Learn at your own speed. There are no dates and no exams.

## ▶ [Open the course website](https://h4ppyr0gu3.github.io/training-lessons/)

The videos play right on the page, with the practice under each one. It works on a phone.

Or use the list on this page: [Topic 0, step 1](#topic-0-basic-maths).

## How to use this page

1. **Go in order**, one step at a time. Each step has short videos of 2 to 4 minutes.
2. **Watch.** When a video says *pause and try it*, pause, and try it.
3. **Practise.** Open the page beside the video and do the hands-on part.
4. **Check.** Answer the questions at the end of that page. The answers are there too. If you miss some, watch again.
5. **Move on** when you can do it without looking.

The practice pages are written for a trainer with a group. If you are learning alone, do the hands-on steps and the check questions, and play the group games with family or friends.

**Little data?** Each video file is about 2 to 3 MB. Download them once and watch them offline.

## The topics

| | Topic | Why learn it | Videos |
|---|---|---|---|
${overview.join('\n')}

Topics 0 and 1 are for everyone, and you can do them side by side. After Topic 2 you may skip ahead to Drones for fun.

${body.join('\n')}
## For trainers

- [Curriculum](CURRICULUM.md): stages, hours, timetables, equipment and assessment.
- [Learning plan](LEARNING-PLAN.md): what each topic teaches, and how it is checked.
- Each topic's \`lesson-plans/00-overview.md\` has the materials list and a tick-sheet.
- [Website builder](site/README.md): how the course website is made.
- [Video builder](00-intro-videos/README.md): change a video, or record it in your own language.
`;
fs.writeFileSync(path.join(COURSE, 'README.md'), readme);
console.log(`${done} of ${total} videos linked, ${(secs / 60).toFixed(0)} min`);
problems.forEach((p) => console.log('PROBLEM', p));
