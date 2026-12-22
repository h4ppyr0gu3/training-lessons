/* Build the course website from the lesson plans, handouts and videos.
 *   cd site && npm install && node build.mjs      -> site/_site/
 *   sh publish.sh                                 -> GitHub Pages            */
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {marked} from 'marked';
import {course} from '../00-intro-videos/tools/course.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.dirname(HERE);
const OUT = path.join(HERE, '_site');
const REPO = 'https://github.com/h4ppyr0gu3/training-lessons';
const COLOURS = ['#B83A0A', '#2E7D4F', '#3F5BA9', '#1B7F79', '#8A4B2A', '#A63D57', '#A9540C', '#2C6E9B', '#7A3E9D', '#0F6E8C', '#6A4C93', '#9A3412', '#1F6FB2'];
const SOFT = ['#FBE3D3', '#DCEFE3', '#DFE5F5', '#D3EEEB', '#F1E0D4', '#F6DCE2', '#F8E3CC', '#D8E9F3', '#EBDDF3', '#D3EAF0', '#E7DEF2', '#F7DFD2', '#D7E8F6'];
const STAGES = [['Foundations', [0, 1, 2]], ['Data', [3, 4, 5]], ['Building', [6, 7, 8, 9]], ['Going further', [10, 11, 12]]];

const read = (...p) => fs.readFileSync(path.join(...p), 'utf8');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const slug = (s) => s.toLowerCase().replace(/<[^>]+>|&\w+;/g, '').replace(/[^\w\s-]/g, '').trim().replace(/\s/g, '-');
const links = JSON.parse(read(ROOT, '00-intro-videos/youtube-links.json'));
const problems = new Set();

/* ---------- what exists ---------- */
const folders = fs.readdirSync(ROOT);
const planned = {};
for (const m of read(ROOT, 'LEARNING-PLAN.md').matchAll(/^\| (\d+\.\d+b?) \| ([^|]+) \|/gm)) planned[m[1]] = m[2].trim().replace(/`/g, '');

const topics = course.map((t) => {
	const folder = folders.find((f) => f.startsWith(`${String(t.n).padStart(2, '0')}-`) && f !== '00-intro-videos');
	const plans = fs.readdirSync(path.join(ROOT, folder, 'lesson-plans'));
	const dir = folder.slice(3);
	return {...t, folder, dir, colour: COLOURS[t.n], soft: SOFT[t.n], steps: t.steps.map(([title, videos, session], i) => {
		const want = typeof session === 'number' ? `session-${String(session).padStart(2, '0')}-` : session;
		return {title, videos, n: i + 1, id: `${t.n}.${i + 1}`, plan: plans.find((p) => p.startsWith(want)), url: `${dir}/step-${i + 1}/`};
	})};
});
const allSteps = topics.flatMap((t) => t.steps.map((s) => ({...s, topic: t})));
// repo path -> page on this site
const pages = new Map();
for (const t of topics) {
	t.steps.forEach((s) => pages.set(`${t.folder}/lesson-plans/${s.plan}`, s.url));
	for (const f of fs.readdirSync(path.join(ROOT, t.folder, 'handouts'))) if (f.endsWith('.md')) pages.set(`${t.folder}/handouts/${f}`, `${t.dir}/sheet/${f.replace('.md', '')}/`);
	pages.set(`${t.folder}/lesson-plans/00-overview.md`, `${t.dir}/`);
}

/* ---------- videos ---------- */
fs.rmSync(OUT, {recursive: true, force: true});
fs.mkdirSync(path.join(OUT, 'v'), {recursive: true});
fs.mkdirSync(path.join(HERE, 'posters'), {recursive: true});
const media = {};
const videoInfo = (id, t) => {
	if (media[id]) return media[id];
	const key = `${t.n}-${id.split('.')[1].replace(/^\d+/, (d) => d.padStart(2, '0'))}`;
	const src = path.join(ROOT, '00-intro-videos/src/lessons', `${key}.json`);
	const v = {id, key, title: fs.existsSync(src) ? JSON.parse(fs.readFileSync(src, 'utf8')).title : planned[id], youtube: links[id]};
	const dir = path.join(ROOT, t.folder, 'videos');
	const file = fs.readdirSync(dir).find((f) => f.startsWith(`${key}-`) && f.endsWith('.mp4') && !f.endsWith('.part.mp4'));
	if (file) {
		const full = path.join(dir, file);
		const s = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', full]));
		const poster = path.join(HERE, 'posters', `${key}.jpg`);
		if (!fs.existsSync(poster) || fs.statSync(poster).mtimeMs < fs.statSync(full).mtimeMs) execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-ss', String(posterTime(key)), '-i', full, '-frames:v', '1', '-vf', 'scale=960:-2', '-q:v', '6', poster]);
		fs.linkSync(full, path.join(OUT, 'v', file));
		fs.linkSync(poster, path.join(OUT, 'v', `${key}.jpg`));
		Object.assign(v, {file, mins: `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`, mb: (fs.statSync(full).size / 1e6).toFixed(1)});
	}
	return (media[id] = v);
};
// Late in the opening scene, when its picture and lines are all on screen.
const posterTime = (key) => {
	try {
		const d = JSON.parse(read(ROOT, '00-intro-videos/public/audio/en', key, 'durations.json'));
		const first = Object.values(d)[0];
		return Math.max(4, (typeof first === 'number' ? first : 10) - 0.5);
	} catch { return 9; }
};

/* ---------- Markdown ---------- */
const md = (tokens, ctx) => {
	const r = new marked.Renderer();
	r.link = function ({href, tokens: tk}) {
		const text = this.parser.parseInline(tk);
		if (/^(https?:|mailto:|#)/.test(href)) return `<a href="${esc(href)}">${text}</a>`;
		const [p, hash] = href.split('#');
		const target = path.posix.normalize(path.posix.join(path.posix.dirname(ctx.src), p));
		const page = pages.get(target.replace(/\/$/, ''));
		if (page) return `<a href="${ctx.up}${page}${hash ? `#${hash}` : ''}">${text}</a>`;
		if (!fs.existsSync(path.join(ROOT, target))) problems.add(`${ctx.src}: broken link ${href}`);
		return `<a href="${REPO}/blob/main/${target}">${text}</a>`;
	};
	r.heading = function ({tokens: tk, depth}) {
		const html = this.parser.parseInline(tk);
		return `<h${Math.min(depth, 6)} id="${slug(html)}">${html}</h${Math.min(depth, 6)}>\n`;
	};
	const table = r.table;
	r.table = function (t) { return `<div class="table" tabindex="0" role="region" aria-label="Table">${table.call(this, t)}</div>`; };
	return marked.parser(tokens, {renderer: r});
};
const lex = (src) => { const t = marked.lexer(src); return t; };
const mdText = (s, ctx) => md(lex(s), ctx);
const inline = (s, ctx) => mdText(s, ctx).replace(/^<p>|<\/p>\s*$/g, '');

const qa = (q, a) => `<li><details class="qa"><summary>${q}</summary><div class="answer">${a}</div></details></li>`;
/** Turn "Question | Answer" tables and "1. **Q** Answer: A" lists into questions with a hidden answer. */
const questions = (tokens, ctx) => tokens.map((t) => {
	if (t.type === 'table' && /answer/i.test(t.header.at(-1).text)) {
		const qi = t.header.length - 2;
		return `<ol class="questions">${t.rows.map((r) => qa(inline(r[qi].text, ctx), inline(r.at(-1).text, ctx))).join('')}</ol>`;
	}
	if (t.type === 'list' && t.items.length > 2 && t.items.every((i) => /^\*\*[^\n]+?\*\*\s*\S/s.test(i.text))) {
		return `<ol class="questions">${t.items.map((i) => {
			const [, q, a] = i.text.match(/^\*\*([^\n]+?)\*\*\s*(.*)$/s);
			return qa(inline(q, ctx), mdText(a.replace(/^(Answer:|→)\s*/, ''), ctx));
		}).join('')}</ol>`;
	}
	return md([t], ctx);
}).join('');

const splitSections = (src) => {
	const out = [{title: '', tokens: []}];
	for (const t of lex(src)) {
		if (t.type === 'heading' && t.depth === 1 && out.length === 1) out[0].h1 = t.text;
		else if (t.type === 'heading' && t.depth === 2) out.push({title: t.text, tokens: []});
		else if (t.type !== 'hr') out.at(-1).tokens.push(t);
	}
	return out;
};

/* ---------- page parts ---------- */
const page = ({up, title, desc, topic, body, cls = ''}) => `<!doctype html>
<html lang="en"${topic ? ` style="--topic:${topic.colour};--soft:${topic.soft}"` : ''}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="${topic ? topic.colour : '#F7F2E8'}">
<link rel="icon" href="${up}icon.svg" type="image/svg+xml">
<link rel="preload" href="${up}ubuntu.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${up}style.css">
</head>
<body class="${cls}" data-up="${up}">
<a class="skip" href="#main">Skip to the lesson</a>
${body}
<footer class="foot"><p>Free to use. Your ticks are saved on this device only.</p><p><a href="${up}">All topics</a> <a href="${REPO}">Files on GitHub</a></p></footer>
<script src="${up}app.js" defer></script>
</body>
</html>
`;
const tick = '<svg class="tick" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const arrow = '<svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const squares = (t, up, here) => `<ol class="squares">${t.steps.map((s) => `<li><a href="${up}${s.url}" data-step="${s.id}"${s.n === here ? ' aria-current="page"' : ''} aria-label="Step ${s.n}: ${esc(s.title)}" title="${esc(s.title)}"><span>${s.n}</span>${tick}</a></li>`).join('')}</ol>`;
const player = (v, up) => v.file
	? `<figure class="video"><video controls playsinline preload="none" poster="${up}v/${v.key}.jpg" width="1280" height="720" src="${up}v/${encodeURIComponent(v.file)}" aria-label="${esc(v.title)}"></video>
<figcaption><strong>${esc(v.title)}</strong><span>${v.mins} · <a href="${up}v/${encodeURIComponent(v.file)}" download>Download, ${v.mb} MB</a>${v.youtube ? ` · <a href="${esc(v.youtube)}">YouTube</a>` : ''}</span></figcaption></figure>`
	: `<p class="soon"><strong>${esc(v.title)}</strong> This video is still being made. You can already do the practice below.</p>`;
const write = (url, html) => { const d = path.join(OUT, url); fs.mkdirSync(d, {recursive: true}); fs.writeFileSync(path.join(d, 'index.html'), html); };
const bar = (up, t) => `<nav class="bar" aria-label="Course"><a href="${up}">All topics</a>${t ? `<a href="${up}${t.dir}/">${esc(t.name)}</a>` : ''}</nav>`;

/* ---------- steps ---------- */
allSteps.forEach((s, i) => {
	const t = s.topic, up = '../../';
	const src = `${t.folder}/lesson-plans/${s.plan}`;
	const ctx = {src, up};
	const parts = splitSections(read(ROOT, src));
	const g = {goals: [], explain: [], work: [], check: [], more: [], trainer: []};
	for (const p of parts.slice(1)) {
		const h = p.title;
		const k = /^Objectives/i.test(h) ? 'goals' : /^Trainer script/i.test(h) ? 'explain' : /^Check for understanding/i.test(h) ? 'check'
			: /homework/i.test(h) ? 'more' : /^(Timed plan|Materials|Paper fallback|Unplugged|If there is no|Before class|Trainer)/i.test(h) ? 'trainer' : 'work';
		g[k].push(p);
	}
	const sec = (p, h = true) => (h ? `<h3>${inline(p.title, ctx)}</h3>` : '') + md(p.tokens, ctx);
	const goals = g.goals.map((p) => md(p.tokens.filter((x) => x.type === 'list'), ctx).replace(/\s*<strong>\((?:[A-Z]{2,3}\d+[a-z]?(?:,\s*)?)+\)<\/strong>\s*/g, ' ')).join('');
	const vids = s.videos.map((id) => videoInfo(id, t));
	const next = allSteps[i + 1], prev = allSteps[i - 1];
	const explainOpen = !g.work.length || vids.some((v) => !v.file);
	const body = `<header class="top">${bar(up, t)}<h1>${esc(s.title)}</h1><p class="where">Step ${s.n} of ${t.steps.length}</p>${squares(t, up, s.n)}</header>
<main id="main" class="lesson">
${vids.length ? `<section class="watch" aria-label="Videos">${vids.map((v) => player(v, up)).join('\n')}</section>` : ''}
<div class="prose">
${goals ? `<section><h2>After this step you can</h2>${goals}</section>` : ''}
${g.work.length ? `<section><h2>Now you do it</h2>${g.work.map((p) => sec(p, g.work.length > 1)).join('')}</section>` : ''}
${g.explain.length ? `<details class="fold"${explainOpen ? ' open' : ''}><summary>Read the explanation in words</summary><div>${g.explain.map((p) => sec(p, g.explain.length > 1)).join('')}</div></details>` : ''}
${g.check.length ? `<section><h2>Check yourself</h2><p>Say your answer out loud. Then open the question to see if you were right.</p>${g.check.map((p) => questions(p.tokens, ctx)).join('')}</section>` : ''}
${g.more.length ? `<section><h2>Practise at home</h2>${g.more.map((p) => sec(p, false)).join('')}</section>` : ''}
${g.trainer.length ? `<details class="fold"><summary>For trainers: plan, materials, teaching without power</summary><div>${g.trainer.map((p) => sec(p)).join('')}</div></details>` : ''}
</div>
<nav class="onward" aria-label="Next step">
<a class="go" data-finish="${s.id}" href="${up}${next ? next.url : ''}"><span>${next ? 'I can do this. Next:' : 'I can do this. Finish the course'}${next ? ` <b>${esc(next.title)}</b>` : ''}</span>${arrow}</a>
${prev ? `<a class="back" href="${up}${prev.url}">Back to ${esc(prev.title)}</a>` : ''}
</nav>
</main>`;
	write(s.url, page({up, topic: t, title: `${s.title} · ${t.name}`, desc: `Step ${s.n} of ${t.name}. ${t.why}`, body}));
});

/* ---------- topics and handouts ---------- */
for (const t of topics) {
	const sheets = [...new Set([...t.sheets, ...fs.readdirSync(path.join(ROOT, t.folder, 'handouts')).filter((f) => f.endsWith('.md')).map((f) => f.replace('.md', ''))])];
	t.sheetPages = sheets.map((f) => {
		const src = `${t.folder}/handouts/${f}.md`;
		const parts = lex(read(ROOT, src));
		const h1 = parts.find((x) => x.type === 'heading' && x.depth === 1);
		const title = h1 ? h1.text.replace(/`/g, '') : f;
		const up = '../../../';
		write(`${t.dir}/sheet/${f}/`, page({up, topic: t, title: `${title} · ${t.name}`, desc: `${title}. A help page for ${t.name}.`, body: `<header class="top">${bar(up, t)}<h1>${esc(title)}</h1></header><main id="main" class="lesson"><div class="prose sheet">${md(parts.filter((x) => x !== h1), {src, up})}</div></main>`}));
		return [title, `sheet/${f}/`];
	});
	const up = '../';
	write(`${t.dir}/`, page({up, topic: t, title: `${t.name} · Learn technology from the beginning`, desc: t.why, body: `<header class="top">${bar(up)}<h1>${esc(t.name)}</h1><p class="lead">${esc(t.why)}</p></header>
<main id="main" class="topic"><p class="need"><strong>You need:</strong> ${esc(t.need)}.</p>
<ol class="steps">${t.steps.map((s) => `<li><a href="step-${s.n}/" data-step="${s.id}"><span class="num"><span>${s.n}</span>${tick}</span><span class="what"><b>${esc(s.title)}</b>${s.videos.length ? `<small>${s.videos.map((id) => { const v = videoInfo(id, t); return `${esc(v.title)} ${v.file ? v.mins : '(video coming)'}`; }).join('<br>')}</small>` : '<small>Practice only</small>'}</span></a></li>`).join('')}</ol>
<section class="sheets"><h2>Help pages to keep beside you</h2><ul>${t.sheetPages.map(([n, u]) => `<li><a href="${u}">${esc(n)}</a></li>`).join('')}</ul></section></main>`}));
}

/* ---------- home ---------- */
const count = (t) => { const ids = t.steps.flatMap((s) => s.videos), ready = ids.filter((id) => videoInfo(id, t).file).length; return `${t.steps.length} steps, ${ids.length} videos${ready === ids.length ? '' : ready ? ` (${ready} ready so far)` : ' (coming soon)'}`; };
const first = allSteps[0], v1 = videoInfo(first.videos[0], first.topic);
const stepData = allSteps.map((s) => [s.id, s.title, s.url]);
write('', page({up: '', cls: 'home', title: 'Learn technology from the beginning', desc: 'A free, self-paced course for people who have never used a computer: short videos, hands-on practice and answers.', body: `<header class="hero"><div class="say"><h1>Learn technology from the beginning</h1>
<p class="lead">Free lessons for people who have never used a computer. Watch a short video, try it with your hands, check yourself, go on.</p>
<a class="go" id="start" href="${first.url}"><span>Start with step 1 <b>${esc(first.title)}</b></span>${arrow}</a></div>
<div class="show">${player(v1, '')}</div></header>
<main id="main"><p class="how">Each numbered square is one step, with one or more short videos inside. Take an hour or two for each, at your own speed. When you can do it, it gets a tick. Start at the top. Maths and Computer Basics can go side by side.</p>
${STAGES.map(([name, ns]) => `<section class="stage"><h2>${name}</h2>${ns.map((n) => { const t = topics[n]; return `<article style="--topic:${t.colour};--soft:${t.soft}"><div><h3><a href="${t.dir}/">${esc(t.name)}</a></h3><p>${esc(t.why)}</p><p class="count">${count(t)}</p></div>${squares(t, '')}</article>`; }).join('')}</section>`).join('')}
<section class="data"><h2>Using little data</h2><p>A video is about 2 to 3 MB and loads only when you press play. You can also download it once, and watch it many times without internet. The pages themselves are very small.</p></section>
<section class="data"><h2>Teaching a group?</h2><p>Every step has a plan for the trainer, with materials and a way to teach it without power. See also the <a href="${REPO}/blob/main/CURRICULUM.md">curriculum</a> and the <a href="${REPO}/blob/main/LEARNING-PLAN.md">learning plan</a>.</p></section></main>
<script type="application/json" id="steps">${JSON.stringify(stepData).replace(/</g, '\\u003c')}</script>`}));

for (const [a, b] of [['style.css', 'style.css'], ['app.js', 'app.js'], ['icon.svg', 'icon.svg'], ['fonts/ubuntu.woff2', 'ubuntu.woff2'], ['fonts/UBUNTU-FONT-LICENCE.txt', 'UBUNTU-FONT-LICENCE.txt']]) fs.copyFileSync(path.join(HERE, a), path.join(OUT, b));
fs.writeFileSync(path.join(OUT, '.nojekyll'), '');
fs.writeFileSync(path.join(OUT, '404.html'), page({up: '/training-lessons/', title: 'Page not found', desc: 'Page not found', body: '<header class="top plain"><h1>We cannot find that page</h1></header><main id="main" class="topic"><p>The address may have a mistake in it. <a href="/training-lessons/">Go to all topics</a>.</p></main>'}));

// every local link must lead somewhere
const files = fs.readdirSync(OUT, {recursive: true}).map(String).filter((f) => f.endsWith('index.html'));
for (const f of files) for (const m of read(OUT, f).matchAll(/(?:href|src|poster)="([^"#:]+?)(#[^"]*)?"/g)) {
	const target = path.join(OUT, path.dirname(f), decodeURIComponent(m[1]));
	if (!fs.existsSync(target)) problems.add(`${f}: dead link ${m[1]}`);
}
console.log(`${files.length} pages, ${Object.values(media).filter((v) => v.file).length} of ${Object.keys(media).length} videos`);
problems.forEach((p) => console.log('PROBLEM', p));
