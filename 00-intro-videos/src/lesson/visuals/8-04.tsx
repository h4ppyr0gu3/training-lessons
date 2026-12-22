import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import {appear, colors, mono, pop} from '../../theme';
import type {Visual} from '../registry';
import {Mark} from './1-13';
import {CHROME, COOP_CSS, COOP_HTML, COOP_RULES, CodeAndPage, CodePane, HtmlPage, House, PhoneFrame, SiteBrowser, Tag, between, charW, clamp, codeSpot, makeCues, measurePage, pageScroll, quizReveal, typed} from './8-03';
import type {CodeState, PageOpts} from './8-03';
import lesson from '../../lessons/8-04.json';

/*
 * Lesson 8.4 "CSS: the paint". Reusable:
 *   RuleAnatomy   a css rule in large letters with WHO / WHAT / HOW labels
 *   BoxSpace      padding (green, inside) and margin (orange, outside)
 */

const PURPLE = '#7A3E9D';
const PARTS = {who: '#7A3E9D', what: '#A14A00', how: '#1F5FA8'};
const Stage: React.FC<{children: React.ReactNode}> = ({children}) => <div style={{position: 'relative', width: 1700, height: 640, margin: '0 auto'}}>{children}</div>;

/* ---------------- hook ---------------- */

const TwoHouses: Visual = ({beatFrame: f, beats}) => {
	const d = beats[0].dur;
	const paint = interpolate(f, [d * 0.3, d * 0.46], [0, 1], clamp);
	const css = appear(f, d * 0.82);
	return (
		<div style={{position: 'relative', width: 760, height: 460}}>
			<div style={{position: 'absolute', left: -10, top: 80}}>
				<House w={370} paint={paint} id="a" />
			</div>
			<div style={{position: 'absolute', left: 375, top: 80}}>
				<House w={370} id="b" glow={between(f, d * 0.5, d * 0.6)} />
			</div>
			<Tag x={90} y={14} o={css} text="🎨 with CSS" size={36} />
			<Tag x={470} y={14} o={css} text="no CSS" color={colors.muted} size={36} />
		</div>
	);
};

/* ---------------- beat 1: its own file ---------------- */

const HEAD0 = `<head>
  <meta charset="UTF-8">
  <title>Tumaini Farmers Co-op</title>
</head>`;
const LINK = '  <link rel="stylesheet" href="style.css">\n';
const HEAD1 = HEAD0.replace('</head>', `${LINK}</head>`);
const TINS = `body { background-color: #fdf8ec; }
h1 { color: green; }`;
const PAGE1 = '<h1>Tumaini Farmers Co-op</h1><p>Fresh food from our village farms.</p>';
const PAGE2 = '<h1>Our eggs</h1><p>Fresh eggs from village hens, every morning.</p>';

const cues1 = makeCues(lesson, '8-04/OwnFile');
const OwnFile: Visual = ({beatFrame, beats}) => {
	const {fps} = useVideoConfig();
	const g = beats[0].from + beatFrame;
	const at = cues1(beats);
	const store = at(0, 'its own file');
	const link = at(0, 'One line');
	const css = typed(g, [[0, ''], [store, TINS, 70]]);
	const head = typed(g, [[0, HEAD0], [link, HEAD1, 60]]);
	const wire = between(g, link + 62, 1e9, 22);
	const eggs = at(0, 'can decorate');
	const W = 860;
	const spot = codeSpot(HEAD1, 'style.css', 0, W, 32);
	const x1 = spot.x + spot.w / 2;
	const y1 = spot.y + spot.h;
	const path = `M${x1} ${y1} C${x1} ${y1 + 60} ${x1 + 60} 360 330 362`;
	const paint2 = g > eggs + 24;
	return (
		<Stage>
			<CodePane w={W} h={310} code={head.code} lang="html" fs={32} caret={head.typing ? head.caret : undefined} marks={[{find: LINK.trim(), o: between(g, link + 30), color: '#EBDDF3'}, {find: 'style.css', o: wire}]} />
			<div style={{position: 'absolute', left: 0, top: 330, opacity: between(g, store - 14), transform: `translateY(${(1 - between(g, store - 14)) * 30}px)`}}>
				<CodePane w={W} h={310} code={css.code} lang="css" files={['style.css']} fs={36} caret={css.typing ? css.caret : undefined} />
			</div>
			<div style={{position: 'absolute', left: 270, top: 492, display: 'flex', alignItems: 'center', gap: 28, opacity: between(g, at(0, 'like paint tins')), transform: `scale(${pop(g, fps, at(0, 'like paint tins'))})`}}>
				<div style={{display: 'flex', gap: 12, justifyContent: 'center'}}>
					{['#2E7D32', '#FDF8EC', '#F9A825'].map((c) => (
						<svg key={c} width={80} height={96} viewBox="0 0 80 96">
							<path d="M10 30 C10 0 70 0 70 30" fill="none" stroke="#59636A" strokeWidth={5} />
							<path d="M8 28 L72 28 L68 92 L12 92 Z" fill="#B9C2C7" stroke="#59636A" strokeWidth={4} />
							<ellipse cx={40} cy={28} rx={32} ry={10} fill={c} stroke="#59636A" strokeWidth={4} />
							<rect x={22} y={48} width={36} height={26} fill={c} />
						</svg>
					))}
				</div>
				<div style={{fontSize: 40, fontWeight: 800}}>the paint store</div>
			</div>
			<svg width={1700} height={640} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', zIndex: 10}}>
				<path d={path} fill="none" stroke={PURPLE} strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - wire} opacity={wire > 0 ? 1 : 0} />
				{wire > 0.95 ? <circle cx={330} cy={362} r={13} fill={PURPLE} /> : null}
			</svg>
			<div style={{position: 'absolute', left: 900, top: 0}}>
				<SiteBrowser w={800} h={310} url="index.html" tabs={['Tumaini Farmers Co-op']} tabW={390}>
					<HtmlPage html={PAGE1} css={head.typing || g < link ? '' : TINS} width={420} scale={1.89} height={198} />
				</SiteBrowser>
			</div>
			<div style={{position: 'absolute', left: 900, top: 330, opacity: between(g, eggs - 30)}}>
				<SiteBrowser w={800} h={310} url="eggs.html" tabs={['Our eggs']} tabW={390}>
					<HtmlPage html={PAGE2} css={paint2 ? TINS : ''} width={420} scale={1.89} height={198} />
				</SiteBrowser>
			</div>
			{[[link + 62, 90], [eggs + 24, 420]].map(([a, y]) => (
				<div key={y} style={{position: 'absolute', left: interpolate(g, [a - 12, a + 16], [880, 1660], clamp), top: y + 60, fontSize: 90, opacity: between(g, a - 12, a + 14, 5)}}>🖌️</div>
			))}
		</Stage>
	);
};

/* ---------------- a rule, taken apart ---------------- */

export type RulePart = {text: string; label: string; o: number; color: string};
/** One css rule in large letters, with a label under each part. Height is about fs * 3. */
export const RuleAnatomy: React.FC<{rule: string; parts: RulePart[]; fs?: number; glow?: {text: string; o: number}[]; chars?: number}> = ({rule, parts, fs = 68, glow = [], chars = 1e9}) => {
	const cw = charW(fs);
	const find = (t: string) => (t === '{}' ? 0 : rule.indexOf(t));
	return (
		<div style={{position: 'relative', width: rule.length * cw, height: fs * 3, fontFamily: mono, fontSize: fs, fontWeight: 700, whiteSpace: 'pre', color: colors.ink}}>
			{glow.map((m, i) => (m.o > 0 ? <div key={i} style={{position: 'absolute', left: find(m.text) * cw - 4, top: 0, width: m.text.length * cw + 8, height: fs * 1.3, background: '#FFE08A', borderRadius: 12, opacity: m.o}} /> : null))}
			{parts.map((p) => (
				<React.Fragment key={p.label}>
					<div style={{position: 'absolute', left: find(p.text) * cw - 4, top: 0, width: p.text.length * cw + 8, height: fs * 1.3, borderRadius: 12, background: p.color, opacity: p.o * 0.16}} />
					<div style={{position: 'absolute', left: find(p.text) * cw, top: fs * 1.42, width: p.text.length * cw, height: 8, borderRadius: 4, background: p.color, opacity: p.o}} />
					<div style={{position: 'absolute', left: find(p.text) * cw + (p.text.length * cw) / 2, top: fs * 1.42 + 22 - (1 - p.o) * 40, transform: 'translateX(-50%)', background: p.color, color: 'white', fontFamily: '"Ubuntu Sans", sans-serif', fontSize: Math.min(44, fs * 0.72), lineHeight: 1.2, fontWeight: 800, borderRadius: 14, padding: '4px 18px', opacity: p.o}}>{p.label}</div>
				</React.Fragment>
			))}
			<div style={{position: 'absolute', left: 0, top: 0, lineHeight: 1.3}}>
				{rule.split('').slice(0, chars).map((c, i) => {
					const p = parts.find((x) => i >= find(x.text) && i < find(x.text) + x.text.length);
					return <span key={i} style={{color: p && p.o > 0.3 ? p.color : undefined}}>{c}</span>;
				})}
			</div>
		</div>
	);
};

const HEADS = '<h1>Tumaini Farmers Co-op</h1><h2>About us</h2><p>We are 30 farmers who sell together at the market.</p><h2>What we sell</h2><p>Maize, beans, tomatoes, eggs.</p><h2>Contact</h2>';

const cues2 = makeCues(lesson, '8-04/WhoWhatHow');
const WhoWhatHow: Visual = ({beatFrame, beats}) => {
	const {fps} = useVideoConfig();
	const g = beats[0].from + beatFrame;
	const at = cues2(beats);
	const who = at(0, 'Who to paint');
	const what = at(0, 'What to change');
	const how = at(0, 'How: green');
	const us = at(0, 'And C S S');
	const braces = between(g, at(0, 'The curly'), at(0, 'Each instruction'));
	const semi = between(g, at(0, 'with a semicolon'), us);
	const seeWho = between(g, who + 10, what);
	const RULE = 'h2 { color: green; }';
	const tall = interpolate(g, [us - 16, us], [1, 0], clamp);
	return (
		<Stage>
			<div style={{position: 'absolute', left: 0, top: 0, width: 880, height: 330 + 310 * tall, background: 'white', border: `4px solid ${colors.line}`, borderRadius: 26, boxSizing: 'border-box'}}>
				<div style={{position: 'absolute', left: 58, top: 60 + 130 * tall}}>
					<RuleAnatomy
						rule={RULE}
						chars={Math.floor(interpolate(g, [beats[0].from + 4, who + 4], [0, RULE.length], clamp))}
						parts={[
							{text: 'h2', label: 'WHO', o: between(g, who), color: PARTS.who},
							{text: 'color', label: 'WHAT', o: between(g, what), color: PARTS.what},
							{text: 'green', label: 'HOW', o: between(g, how), color: PARTS.how},
						]}
						glow={[{text: '{', o: braces}, {text: '}', o: braces}, {text: ';', o: semi}]}
					/>
				</div>
				{braces > 0 ? <div style={{position: 'absolute', left: 380, top: 400, fontSize: 170, opacity: braces, transform: `scale(${pop(g, fps, at(0, 'like a basket') - 10)})`}}>🧺</div> : null}
				{semi > 0 ? (
					<div style={{position: 'absolute', left: 0, right: 0, top: 440, fontSize: 60, fontWeight: 800, textAlign: 'center', opacity: semi, color: PURPLE}}>; ends it, like a full stop .</div>
				) : null}
			</div>
			<div style={{position: 'absolute', left: 0, top: 360, width: 880, height: 280, display: 'flex', gap: 30, opacity: between(g, us)}}>
				{[['color', true, at(0, 'color the American')], ['colour', false, at(0, 'without a U')]].map(([t, ok, a]) => (
					<div key={t as string} style={{flex: 1, position: 'relative', background: 'white', border: `6px solid ${ok ? colors.good : colors.bad}`, borderRadius: 26, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontSize: 84, fontWeight: 700, opacity: between(g, a as number), transform: `scale(${pop(g, fps, a as number)})`}}>
						{ok ? 'color' : (
							<span>colo<span style={{color: colors.bad, textDecoration: 'line-through'}}>u</span>r</span>
						)}
						<Mark x={365} y={26} ok={ok as boolean} size={84} />
					</div>
				))}
			</div>
			<div style={{position: 'absolute', left: 920, top: 0}}>
				<SiteBrowser w={780} h={640} url="index.html" tabs={['Tumaini Farmers Co-op']} tabW={390}>
					<HtmlPage html={HEADS} css={g > how ? RULE : ''} extraCss={seeWho ? `h2{background:rgba(255,224,138,${seeWho})}` : ''} width={408} scale={1.9} height={526} />
				</SiteBrowser>
			</div>
		</Stage>
	);
};

/* ---------------- beat 3: rule by rule ---------------- */

/** The page after session 4: the finished walls, no calculator yet. */
export const COOP_HTML_4 = COOP_HTML.replace(/ {4}<h2>Price calculator[\s\S]*?<p id="answer">Total: 0<\/p>\n\n/, '').replace(/\n {2}<script[^\n]*\n/, '\n');

const R = COOP_RULES;
const cues3 = makeCues(lesson, '8-04/PaintHouse');
const PaintHouse: Visual = ({beatFrame, beats}) => {
	const g = beats[0].from + beatFrame;
	const at = cues3(beats);
	const H2 = 'h2 {\n  color: green;\n}';
	const seq: [number, string, number][] = [
		[at(0, 'Now the'), R.body, 55],
		[at(0, 'The header'), R.header, 90],
		[at(0, 'The main', -6), R.main, 60],
		[at(0, 'The table', -6), R.table, 65],
		[at(0, 'a yellow'), R.th, 26],
		[at(0, 'The footer', -4), R.footer, 60],
	];
	const css: CodeState[] = [[0, H2]];
	seq.forEach(([f, r, len]) => css.push([f, `${css[css.length - 1][1]}\n\n${r}`, len]));
	return (
		<CodeAndPage
			g={g}
			html={[[0, COOP_HTML_4]]}
			css={css}
			show="css"
			editorW={600}
			fs={32}
			pageScale={1.2}
			tab="Tumaini Farmers Co-op"
			scroll={[[0, 'h1'], [at(0, 'The table', -10), 'h2', 2], [at(0, 'The footer', -10), 'footer'], [at(0, 'Watch', 20), 'h1']]}
		/>
	);
};

/* ---------------- beats 4-5: space, class ---------------- */

/** Padding pushes the furniture off the wall; margin pushes the next house away. pad, mar: 0..1 */
export const BoxSpace: React.FC<{pad: number; mar: number; f: number}> = ({pad, mar, f}) => {
	const P = pad * 74;
	const M = mar * 92;
	const cw = 380;
	const ch = 150;
	const boxW = cw + 2 * P + 24;
	const boxH = ch + 2 * P + 24;
	const x = 560 - boxW / 2;
	const y = 300 - boxH / 2;
	const nx = x + boxW + M + 6;
	const wob = Math.sin(f / 6) * 3;
	const arrow = (x1: number, x2: number, yy: number, c: string, o: number) => (
		<g stroke={c} strokeWidth={7} strokeLinecap="round" fill="none" opacity={o}>
			<path d={`M${x1 + 8} ${yy} L${x2 - 8} ${yy} M${x1 + 22} ${yy - 12} L${x1 + 8} ${yy} L${x1 + 22} ${yy + 12} M${x2 - 22} ${yy - 12} L${x2 - 8} ${yy} L${x2 - 22} ${yy + 12}`} />
		</g>
	);
	return (
		<Stage>
			<div style={{position: 'absolute', left: x - M, top: y - M, width: boxW + 2 * M, height: boxH + 2 * M, background: '#F7B267', borderRadius: 10, opacity: mar ? 1 : 0}} />
			<div style={{position: 'absolute', left: x, top: y, width: boxW, height: boxH, boxSizing: 'border-box', border: '12px solid #6B4A2F', background: '#9CD3A0', borderRadius: 6}} />
			<div style={{position: 'absolute', left: x + 12 + P, top: y + 12 + P, width: cw, height: ch, background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, fontSize: 40, fontWeight: 800}}>
				<span style={{fontSize: 76}}>🪑🛏️</span>
			</div>
			<div style={{position: 'absolute', left: nx, top: 300 - 160, width: 300, height: 320, boxSizing: 'border-box', border: '12px solid #6B4A2F', background: '#FFF6DD', borderRadius: 6, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontSize: 38, fontWeight: 800}}>
				<span style={{fontSize: 110, lineHeight: 1.1}}>🏠</span>next house
			</div>
			<svg width={1700} height={640} style={{position: 'absolute', left: 0, top: 0}}>
				{pad > 0.9 ? arrow(x + 12, x + 12 + P, 300 + wob, '#1B5E20', 1) : null}
				{pad > 0.9 ? arrow(x + 12 + P + cw, x + boxW - 12, 300 + wob, '#1B5E20', 1) : null}
				{mar > 0.9 ? arrow(x + boxW, nx, 300 - wob, '#9A4B00', 1) : null}
			</svg>
			{[
				['padding: 16px;', 'space inside', '#2E7D32', pad, 60],
				['margin: 16px;', 'space outside', '#B45F06', mar, 330],
			].map(([c, t, col, o, yy]) => (
				<div key={c as string} style={{position: 'absolute', left: 1240, top: yy as number, width: 440, background: 'white', border: `6px solid ${col}`, borderRadius: 24, padding: '20px 26px', boxSizing: 'border-box', opacity: Math.min(1, (o as number) * 3)}}>
					<div style={{fontFamily: mono, fontSize: 46, fontWeight: 700, color: col as string, whiteSpace: 'nowrap'}}>{c}</div>
					<div style={{fontSize: 44, fontWeight: 800, marginTop: 10}}>{t}</div>
				</div>
			))}
		</Stage>
	);
};

const NOTE_P0 = '<h2>Prices</h2>\n<p>Example prices only. Use your local prices.</p>\n<table>';
const NOTE_P1 = NOTE_P0.replace('<p>', '<p class="note">');
const cues4 = makeCues(lesson, '8-04/SpaceAndClass');
const SpaceAndClass: Visual = ({beat, beatFrame, beats}) => {
	const g = beats[beat].from + beatFrame;
	const at = cues4(beats);
	if (beat === 0) {
		const pad = interpolate(g, [at(0, 'Padding is'), at(0, 'Padding is', 40)], [0, 1], clamp);
		const mar = interpolate(g, [at(0, 'Margin is'), at(0, 'Margin is', 40)], [0, 1], clamp);
		return <BoxSpace pad={pad} mar={mar} f={g} />;
	}
	const cls = at(1, 'give it a name');
	const dot = at(1, 'In C S S');
	const h = typed(g, [[0, NOTE_P0], [cls, NOTE_P1, 40]]);
	const c = typed(g, [[0, ''], [dot, R.note, 70]]);
	const o: PageOpts = {html: COOP_HTML_4, css: `${COOP_CSS.replace(R.note, '')}\n${c.css}`, width: 455};
	const sy = (measurePage(o, 'h2', 2)?.y ?? 0) - 30;
	const p = measurePage(o, '.note');
	const s = 1.75;
	const rib = between(g, cls + 40, 1e9, 14);
	return (
		<Stage>
			<CodePane w={860} h={320} code={h.code} lang="html" fs={34} caret={h.typing ? h.caret : undefined} marks={[{find: 'class="note"', o: between(g, cls + 20), color: '#F7C9C9'}]} />
			<div style={{position: 'absolute', left: 0, top: 345}}>
				<CodePane w={860} h={295} code={c.code} lang="css" files={['style.css']} fs={40} caret={c.caret} caretOn={c.typing} marks={[{find: '.', o: between(g, dot + 10), color: '#FFC93C'}, {find: 'note', o: between(g, dot + 14), color: '#F7C9C9', label: 'a dot = a class'}]} />
			</div>
			<div style={{position: 'absolute', left: 900, top: 0}}>
				<SiteBrowser w={800} h={640} url="index.html" tabs={['Tumaini Farmers Co-op']} tabW={390}>
					<HtmlPage {...o} scale={s} height={526} scrollY={sy} />
				</SiteBrowser>
			</div>
			{p ? (
				<>
					<div style={{position: 'absolute', left: 903 + p.x * s - 8, top: CHROME.TOP + (p.y - sy) * s - 4, width: p.w * s + 16, height: p.h * s + 8, border: '6px solid #D64545', borderRadius: 12, boxSizing: 'border-box', opacity: rib}} />
					<div style={{position: 'absolute', left: 903 + (p.x + p.w) * s - 60, top: CHROME.TOP + (p.y - sy) * s - 62, fontSize: 76, opacity: rib}}>🎀</div>
				</>
			) : null}
		</Stage>
	);
};

/* ---------------- beat 6: a phone ---------------- */

const DAYS = ['Product', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const WIDE = `<table><tr>${DAYS.map((d) => `<th>${d}</th>`).join('')}</tr>${[['Maize', 50], ['Beans', 120], ['Tomatoes', 80]].map(([n, p]) => `<tr><td>${n}</td>${DAYS.slice(1).map(() => `<td>${p}</td>`).join('')}</tr>`).join('')}</table>`;
const phonePage = (box: boolean) =>
	COOP_HTML_4.replace(/<div class="table-box">[\s\S]*?<\/div>/, box ? `<div class="table-box">${WIDE}</div>` : WIDE);
const FIXES = ['<meta name="viewport"\n  content="width=device-width,\n  initial-scale=1">', 'img { max-width: 100%; }', '.table-box { overflow-x: auto; }'];

const cues6 = makeCues(lesson, '8-04/FitPhone');
const FitPhone: Visual = ({beatFrame, beats}) => {
	const {fps} = useVideoConfig();
	const g = beats[0].from + beatFrame;
	const at = cues6(beats);
	const a = [at(0, 'The viewport line'), at(0, 'Max width'), at(0, 'And a box')];
	const fix = [a[0] + 45, a[1] + 45, a[2] + 45];
	const ok = fix.map((x) => g >= x);
	const PW = 460;
	const inner = PW - 28;
	const vp = interpolate(g, [fix[0], fix[0] + 14], [0, 1], clamp);
	// Without the viewport line a phone draws the page 980 px wide and shrinks it.
	const width = ok[0] ? 340 : 980;
	const scale = inner / width;
	const css = ok[1] ? COOP_CSS : COOP_CSS.replace('  max-width: 100%;\n', '');
	const slide = interpolate(g, [fix[2] + 20, fix[2] + 60, fix[2] + 74, fix[2] + 110], [0, 1, 1, 0.35], clamp);
	const o: PageOpts = {html: phonePage(ok[2]), css, width, extraCss: ok[2] ? `.table-box table{position:relative;left:${-slide * 170}px}.table-box{overflow:hidden}` : ''};
	const view = 572 / scale;
	const sy = ok[0] ? pageScroll(g, o, view, [[0, 'h1'], [a[1] - 30, 'img'], [a[2] - 16, 'h2', 2]], 40) : 0;
	const tb = measurePage(o, 'table');
	const im = measurePage(o, 'img');
	const wide = [null, ok[0] && !ok[1] && g > a[1] - 10 ? im : null, !ok[2] && g > a[2] ? tb : null];
	const bad = wide.find(Boolean);
	return (
		<Stage>
			<div style={{position: 'absolute', left: 0, top: 0, width: 1010}}>
				{FIXES.map((c, i) => {
					const s = between(g, a[i] - 6);
					return (
						<div key={i} style={{position: 'relative', marginBottom: 24, height: i === 0 ? 236 : 176, background: 'white', border: `5px solid ${ok[i] ? colors.good : PURPLE}`, borderRadius: 24, padding: '14px 26px', boxSizing: 'border-box', opacity: 0.12 + 0.88 * s, display: 'flex', alignItems: 'center', gap: 24}}>
							<div style={{fontSize: 74}}>{['📏', '🖼️', '📋'][i]}</div>
							<div style={{opacity: s}}>
								<div style={{fontSize: 38, fontWeight: 800}}>{['Use your real width', 'Pictures stay inside the screen', 'The table slides in its own box'][i]}</div>
								<div style={{fontFamily: mono, fontSize: 38, lineHeight: 1.25, whiteSpace: 'pre', color: PURPLE, marginTop: 4}}>{c}</div>
							</div>
							{ok[i] ? <Mark x={972} y={30} ok s={pop(g, fps, fix[i])} size={78} /> : null}
						</div>
					);
				})}
			</div>
			<div style={{position: 'absolute', left: 1150, top: 0}}>
				<PhoneFrame w={PW} h={640}>
					<div style={{transform: `scale(${ok[0] ? 0.85 + 0.15 * vp : 1})`, transformOrigin: '50% 30%'}}>
						<HtmlPage {...o} scale={scale} height={572} scrollY={sy} />
					</div>
				</PhoneFrame>
				{!ok[0] ? <Tag x={90} y={440} o={between(g, beats[0].from + 60)} text="too tiny to read" color={colors.bad} size={36} /> : null}
				{bad ? <Tag x={120} y={530} o={1} text="too wide →" color={colors.bad} size={40} /> : null}
				{slide > 0 && ok[2] ? <div style={{position: 'absolute', left: 300 - slide * 170, top: 34 + ((tb?.y ?? 0) + (tb?.h ?? 0) - sy) * scale - 40, fontSize: 100}}>👆🏾</div> : null}
			</div>
		</Stage>
	);
};

/* ---------------- try, quiz ---------------- */

/** props.answer: drop the WHO / WHAT / HOW labels, and paint the footer. */
const FooterRule: Visual = ({beatFrame: f, beats, answer}) => {
	const d = beats[0].dur;
	const t = answer ? [d * 0.05, d * 0.32, d * 0.66] : [1e9, 1e9, 1e9];
	const RULE = 'footer { background-color: #333333; }';
	const fs = answer ? 76 : 46;
	return (
		<div style={{position: 'relative', width: answer ? 1700 : 1060, margin: '0 auto', paddingTop: answer ? 20 : 20}}>
			<div style={{background: 'white', border: `4px solid ${colors.line}`, borderRadius: 26, boxSizing: 'border-box', padding: answer ? '40px 40px 10px' : '34px 30px', height: answer ? 290 : 130}}>
				<RuleAnatomy
					rule={RULE}
					fs={fs}
					parts={[
						{text: 'footer', label: 'WHO', o: between(f, t[0]), color: PARTS.who},
						{text: 'background-color', label: 'WHAT', o: between(f, t[1]), color: PARTS.what},
						{text: '#333333', label: 'HOW', o: between(f, t[2]), color: PARTS.how},
					]}
				/>
			</div>
			{answer ? (
				<div style={{marginTop: 30, borderRadius: 14, overflow: 'hidden', border: `4px solid ${colors.line}`}}>
					<HtmlPage html="<footer><p>Tumaini Farmers Co-op</p></footer>" css={`body{margin:0;font-family:Arial, sans-serif}footer{text-align:center;padding:8px;color:${f > t[2] + 8 ? 'white' : 'black'}} ${f > t[2] + 8 ? RULE : ''}`} width={850} scale={2} height={126} />
				</div>
			) : null}
		</div>
	);
};

const ColourBug: Visual = ({beatFrame: f, beats}) => {
	const r = quizReveal(lesson, beats[0].dur) + 20;
	const t = typed(f, [[0, 'h1 { colour: red }'], [r, 'h1 { color: red }', 1], [r + 60, 'h1 { color: red; }', 4]]);
	const ok = f >= r;
	return (
		<div style={{position: 'relative', width: 1700, height: 240, display: 'flex', gap: 30}}>
			<div style={{width: 830, height: 220, background: 'white', border: `5px solid ${ok ? colors.good : colors.line}`, borderRadius: 24, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontWeight: 700, fontSize: 72, whiteSpace: 'pre'}}>{t.code}</div>
			<SiteBrowser w={840} h={220} url="index.html" tabs={['index.html']} tabW={260}>
				<HtmlPage html="<h1>Fresh eggs today</h1>" css={`body{margin:0 12px}h1{margin:12px 0}${t.code}`} width={440} scale={1.9} height={108} />
			</SiteBrowser>
		</div>
	);
};

export const visuals = {TwoHouses, OwnFile, WhoWhatHow, PaintHouse, SpaceAndClass, FitPhone, FooterRule, ColourBug};
