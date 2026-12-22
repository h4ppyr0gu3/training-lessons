import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import {appear, colors, mono, pop} from '../../theme';
import type {Visual} from '../registry';
import {Cursor, KeyCombo, Menu, Mark, Ripple, glide, menuRowY} from './1-13';
import {BLUE, CHROME, COOP_CSS, COOP_HTML, COOP_JS, CodePane, FILE_URL, HtmlPage, SiteBrowser, Tag, UI, between, clamp, colourCode, makeCues, measurePage, pageScroll, quizReveal, typed} from './8-03';
import type {PageOpts, Rect} from './8-03';
import {ConsoleError} from './8-05';
import lesson from '../../lessons/8-06.json';

/*
 * Lesson 8.6 "Look inside any page". Reusable:
 *   DevTools   the developer tools panel: Elements + Styles, or Console
 *   ELEMENTS   the co-op page's lines, each with the element it belongs to
 *   lightUp    css that lights an element the way Inspect does
 */

const W = 1700;
const H = 640;
const CO = 'Tumaini Farmers Co-op';
const Stage: React.FC<{children: React.ReactNode}> = ({children}) => <div style={{position: 'relative', width: W, height: H, margin: '0 auto'}}>{children}</div>;

/* ---------------- hook: the radio ---------------- */

const RadioBack: Visual = ({beatFrame: f, beats}) => {
	const d = beats[0].dur;
	const off = interpolate(f, [d * 0.06, d * 0.2], [0, 1], clamp);
	const four = d * 0.8;
	const wires: [string, string][] = [
		['#D64545', 'M150 250 C210 170 260 330 330 230'],
		['#2E7D32', 'M150 290 C240 340 260 200 400 200'],
		['#F9A825', 'M330 260 C400 330 460 300 520 330'],
		['#1F5FA8', 'M420 170 C470 130 540 190 590 240'],
	];
	return (
		<svg width={760} height={460} viewBox="0 0 760 460">
			<path d="M560 96 L660 6" stroke="#59636A" strokeWidth={8} strokeLinecap="round" />
			<rect x={80} y={90} width={580} height={310} rx={30} fill="#7A4B2A" stroke="#4A2C17" strokeWidth={8} />
			<rect x={112} y={122} width={516} height={246} rx={14} fill="#2F3B33" />
			<rect x={270} y={150} width={330} height={190} rx={8} fill="#3F7A52" />
			{[0, 1, 2, 3, 4].map((i) => (
				<rect key={i} x={300 + i * 56} y={i % 2 ? 176 : 292} width={34} height={22} rx={4} fill={i % 2 ? '#1E2420' : '#D8B65A'} />
			))}
			<circle cx={186} cy={262} r={52} fill="#8C979D" stroke="#59636A" strokeWidth={6} />
			<circle cx={186} cy={262} r={22} fill="#59636A" />
			{wires.map(([c, p], i) => {
				const hot = f > four + i * 7;
				return <path key={c} d={p} fill="none" stroke={c} strokeWidth={hot ? 17 : 10} strokeLinecap="round" opacity={hot || f < four ? 1 : 0.6} />;
			})}
			{wires.map(([c], i) => {
				const x = [250, 300, 440, 540][i];
				const y = [150, 330, 370, 130][i];
				return (
					<g key={c} opacity={appear(f, four + i * 7, 8)}>
						<circle cx={x} cy={y} r={27} fill="white" stroke={c} strokeWidth={6} />
						<text x={x} y={y + 13} textAnchor="middle" fontSize={36} fontWeight={800} fill={BLUE}>
							{i + 1}
						</text>
					</g>
				);
			})}
			<g transform={`translate(${off * 90} ${off * 330}) rotate(${off * 24} 370 245)`} opacity={1 - interpolate(off, [0.75, 1], [0, 1], clamp)}>
				<rect x={100} y={110} width={540} height={270} rx={18} fill="#8F5B35" stroke="#4A2C17" strokeWidth={6} />
				{[0, 1, 2, 3, 4, 5].map((i) => (
					<path key={i} d={`M190 ${165 + i * 32} L550 ${165 + i * 32}`} stroke="#4A2C17" strokeWidth={10} strokeLinecap="round" />
				))}
				{[[124, 134], [616, 134], [124, 356], [616, 356]].map(([x, y]) => (
					<circle key={`${x}${y}`} cx={x} cy={y} r={9} fill="#D3CEC4" />
				))}
			</g>
		</svg>
	);
};

/* ---------------- 1 · source ---------------- */

const cues1 = makeCues(lesson, '8-06/PageSource');
const PageSource: Visual = ({beatFrame, beats}) => {
	const g = beats[0].from + beatFrame;
	const at = cues1(beats);
	const press = at(0, 'Press', 6);
	const tab = at(0, 'A new tab');
	const sent = at(0, 'That text');
	const turn = at(0, 'Your browser');
	const src = g >= tab - 6;
	const split = interpolate(g, [turn, turn + 24], [0, 1], clamp);
	const o: PageOpts = {html: COOP_HTML, css: COOP_CSS, width: 900};
	const fs = 33;
	const lh = 45;
	const lines = COOP_HTML.split('\n');
	const col = colourCode(COOP_HTML, 'html');
	let pos = 0;
	const scroll = interpolate(g, [tab + 20, turn], [0, 7], clamp);
	const code = (w: number) => {
		pos = 0;
		return (
			<div style={{position: 'relative', width: w, height: H - CHROME.TOP, background: 'white', overflow: 'hidden'}}>
				{lines.slice(0, 26).map((ln, i) => {
					const start = pos;
					pos += ln.length + 1;
					const y = 10 + (i - scroll) * lh;
					const spans: React.ReactNode[] = [];
					let s = 0;
					for (let k = 0; k <= ln.length; k++) {
						if (k === ln.length || col[start + k] !== col[start + s]) {
							spans.push(<span key={s} style={{color: col[start + s]}}>{ln.slice(s, k)}</span>);
							s = k;
						}
					}
					return (
						<div key={i} style={{position: 'absolute', left: 0, top: y, height: lh, lineHeight: `${lh}px`, whiteSpace: 'pre', fontFamily: mono, fontSize: fs, opacity: between(g, tab + i * 2, 1e9, 6)}}>
							<span style={{display: 'inline-block', width: 64, marginRight: 22, textAlign: 'right', color: '#B3AA99', fontSize: 26}}>{i + 1}</span>
							{spans}
						</div>
					);
				})}
			</div>
		);
	};
	const url = 'https://co-op.example';
	const w1 = W - split * 890;
	return (
		<Stage>
			<SiteBrowser w={w1} h={H} url={src ? `view-source:${url}` : url} tabs={src ? [CO, 'view-source:…'] : [CO]} active={src ? 1 : 0} tabW={360} tabGlow={between(g, tab, sent)}>
				{src ? code(w1) : <HtmlPage {...o} scale={(W - 6) / 900} height={H - CHROME.TOP} />}
			</SiteBrowser>
			{split > 0 ? (
				<div style={{position: 'absolute', left: 890, top: 0, opacity: split, transform: `translateX(${(1 - split) * 120}px)`}}>
					<SiteBrowser w={810} h={H} url={url} tabs={[CO]} tabW={390}>
						<HtmlPage html={COOP_HTML} css={COOP_CSS} width={536} scale={1.5} height={H - CHROME.TOP} />
					</SiteBrowser>
				</div>
			) : null}
			{split > 0.9 ? (
				<svg width={150} height={90} style={{position: 'absolute', left: 776, top: 300, zIndex: 20}} viewBox="0 0 150 90">
					<path d="M10 32 L90 32 L90 8 L142 45 L90 82 L90 58 L10 58 Z" fill="#7A3E9D" stroke="white" strokeWidth={6} strokeLinejoin="round" />
				</svg>
			) : null}
			<Tag x={1130} y={250} o={between(g, sent, turn - 4)} text="🗄️ sent by the server" size={46} />
			<KeyCombo keys={['Ctrl', 'U']} f={g} at={press} hold={Math.max(34, tab - press + 20)} x={620} y={250} size={78} />
		</Stage>
	);
};

/* ---------------- the developer tools ---------------- */

export type ElementLine = {text: string; indent: number; sel: string; nth?: number};
/** Lines of the Elements panel for the co-op page. */
export const ELEMENTS: ElementLine[] = [
	{text: '▸<header> … </header>', indent: 1, sel: 'header'},
	{text: '▾<main>', indent: 1, sel: 'main'},
	{text: '<h2>About us</h2>', indent: 3, sel: 'h2'},
	{text: '<p>We are 30 farmers …</p>', indent: 3, sel: 'main p'},
	{text: '<img src="images/maize.jpg" …>', indent: 3, sel: 'img'},
	{text: '<h2>What we sell</h2>', indent: 3, sel: 'h2', nth: 1},
];
export const DT = {TAB: 56, ROW: 46, STYLES: 42};
/** y of the middle of an Elements line inside the panel. */
export const elementY = (i: number) => DT.TAB + 8 + i * DT.ROW + DT.ROW / 2;

/** The effect Inspect puts on the page: light blue over the element. */
export const lightUp = (l: ElementLine | null) => (l ? {sel: l.sel, nth: l.nth ?? 0} : null);

export const DevTools: React.FC<{
	w: number;
	h: number;
	tab: 'Elements' | 'Console';
	tabGlow?: number;
	/** Elements: selected line, hovered line, and words changed by hand {line: text}. */
	lines?: ElementLine[];
	selected?: number;
	hover?: number;
	edited?: {line: number; text: string; editing: boolean} | null;
	/** Styles box: the rule of the selected element. */
	styles?: {rule: string; prop: string; value: string; editing?: boolean; glow?: number} | null;
	children?: React.ReactNode;
}> = ({w, h, tab, tabGlow = 0, lines = ELEMENTS, selected = -1, hover = -1, edited, styles, children}) => (
	<div style={{position: 'relative', width: w, height: h, background: 'white', borderLeft: '4px solid #C9C3B6', boxSizing: 'border-box', overflow: 'hidden', fontFamily: UI}}>
		<div style={{height: DT.TAB, background: '#EFF1F3', display: 'flex', alignItems: 'center', gap: 34, padding: '0 24px', fontSize: 31, fontWeight: 700, color: '#6A7278', boxSizing: 'border-box', borderBottom: '2px solid #DADDE0'}}>
			{['Elements', 'Console', 'Sources', 'Network'].map((t) => (
				<span key={t} style={{height: DT.TAB - 2, lineHeight: `${DT.TAB - 2}px`, padding: '0 8px', boxSizing: 'border-box', color: t === tab ? '#1967D2' : undefined, borderBottom: t === tab ? '5px solid #1967D2' : 'none', borderRadius: 4, boxShadow: t === tab && tabGlow ? `0 0 0 ${6 * tabGlow}px #F2B705` : undefined}}>{t}</span>
			))}
		</div>
		{tab === 'Elements' ? (
			<>
				<div style={{paddingTop: 8}}>
					{lines.map((l, i) => {
						const ed = edited && edited.line === i ? edited : null;
						const m = /^(<\w+>)(.*)(<\/\w+>)$/.exec(l.text);
						const txt = ed && m ? `${m[1]}${ed.text}${m[3]}` : l.text;
						const cs = colourCode(txt, 'html');
						return (
							<div key={i} style={{height: DT.ROW, lineHeight: `${DT.ROW}px`, paddingLeft: 14 + l.indent * 22, fontFamily: mono, fontSize: 33, whiteSpace: 'pre', background: i === selected ? '#CFE3FC' : i === hover ? '#EAF2FD' : 'transparent', borderLeft: `8px solid ${i === selected ? '#1967D2' : 'transparent'}`}}>
								{ed && m ? (
									<>
										<span style={{color: '#7A3E9D'}}>{m[1]}</span>
										<span style={{background: ed.editing ? 'white' : 'transparent', outline: ed.editing ? '3px solid #1967D2' : 'none', padding: '2px 4px'}}>
											{ed.text}
											{ed.editing ? <span style={{color: '#1967D2'}}>|</span> : null}
										</span>
										<span style={{color: '#7A3E9D'}}>{m[3]}</span>
									</>
								) : (
									txt.split('').map((c, k) => <span key={k} style={{color: cs[k]}}>{c}</span>)
								)}
							</div>
						);
					})}
				</div>
				<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: h - DT.TAB - 16 - lines.length * DT.ROW, borderTop: '3px solid #DADDE0', background: '#FBFBFC', boxShadow: styles?.glow ? `inset 0 0 0 ${6 * styles.glow}px #F2B705` : undefined}}>
					<div style={{height: DT.STYLES, background: '#EFF1F3', fontSize: 27, fontWeight: 700, color: '#1967D2', padding: '0 24px', lineHeight: `${DT.STYLES}px`}}>Styles</div>
					{styles ? (
						<div style={{fontFamily: mono, fontSize: 32, lineHeight: 1.25, padding: '4px 24px', whiteSpace: 'pre'}}>
							<span style={{color: '#7A3E9D'}}>{styles.rule}</span> {'{'}
							<br />
							{'  '}
							<span style={{color: '#A14A00'}}>{styles.prop}</span>:{' '}
							<span style={{display: 'inline-block', width: 26, height: 26, background: styles.value, border: '2px solid #777', verticalAlign: '-3px', boxSizing: 'border-box'}} />{' '}
							<span style={{color: BLUE, background: styles.editing ? 'white' : undefined, outline: styles.editing ? '3px solid #1967D2' : 'none', padding: '0 4px'}}>{styles.value}</span>;
							<br />
							{'}'}
						</div>
					) : null}
				</div>
			</>
		) : (
			children
		)}
	</div>
);

/** Page on the left, developer tools on the right. */
const PAGE_W = 850;
const PS = 1.5;

/* ---------------- 2 · inspect, and change it live ---------------- */

const MENU = ['Back', 'Reload', '-', 'View page source', 'Inspect'];
const MS = 1.45;
const MENU_H = (menuRowY(MENU, 4) + 27) * MS;
/** The right-click menu, large; (x, y) is its bottom left corner. */
const PageMenu: React.FC<{x: number; y: number; hot: boolean; opacity?: number}> = ({x, y, hot, opacity = 1}) => (
	<div style={{position: 'absolute', left: x, top: y - MENU_H, transform: `scale(${MS})`, transformOrigin: '0 0', zIndex: 40, opacity}}>
		<Menu x={0} y={0} items={MENU} active={hot ? 4 : -1} w={270} />
	</div>
);
const cues2 = makeCues(lesson, '8-06/Inspect');
const Inspect: Visual = ({beat, beatFrame, beats}) => {
	const {fps} = useVideoConfig();
	const g = beats[beat].from + beatFrame;
	const at = cues2(beats);
	const right = at(0, 'Right-click', 18);
	const choose = at(0, 'choose inspect', 14);
	const panel = at(0, 'A panel opens');
	const lit = at(0, "The heading's line");
	const move = at(0, 'Move the mouse');
	const matching = at(0, 'and the matching');
	const b1 = beats[1]?.from ?? 1e9;
	const dbl = at(1, 'Double-click', 14);
	const type = at(1, 'type who');
	const enter = at(1, 'press Enter');
	const styl = at(1, 'In styles');
	const purple = at(1, 'to purple', 6);
	const f5 = at(1, 'Now press', 14);
	const back = at(1, 'Everything goes', -6);
	const copy = at(1, 'You only');
	const keep = at(1, 'To keep');

	const open = interpolate(g, [panel - 6, panel + 14], [0, 1], clamp);
	const vis = W - 6 - open * (W - 6 - PAGE_W);
	const width = open > 0 ? Math.round(PAGE_W / PS) : Math.round((W - 6) / PS);

	// which Elements line is under the mouse
	const hoverStops: [number, number][] = [[move, 3], [matching - 6, 0], [matching + (b1 - matching) * 0.5, 1]];
	let hover = -1;
	if (g >= move && g < b1) hoverStops.forEach(([f, i]) => (g >= f ? (hover = i) : 0));
	const selected = g < lit ? -1 : g >= styl && g < back ? 0 : 2;
	const reverted = g >= back;

	const words = 'Who we are';
	const typedWords = words.slice(0, Math.round(interpolate(g, [type, enter - 6], [0, words.length], clamp)));
	const edited = g >= dbl && !reverted ? {line: 2, text: g < type ? 'About us' : g < enter ? typedWords : words, editing: g < enter + 4} : null;
	const changed = g >= enter + 4 && !reverted;
	const isPurple = g >= purple && !reverted;
	const lightLine = hover >= 0 ? ELEMENTS[hover] : g >= lit && g < move ? ELEMENTS[2] : null;

	const css = isPurple ? COOP_CSS.replace('header {\n  background-color: #2e7d32', 'header {\n  background-color: purple') : COOP_CSS;
	const html = changed ? COOP_HTML.replace('<h2>About us</h2>', '<h2>Who we are</h2>') : COOP_HTML;
	const o: PageOpts = {html, css, width};
	const scr = (sel: string, nth = 0): Rect => {
		const r = measurePage(o, sel, nth)!;
		return {x: 3 + r.x * PS, y: CHROME.TOP + r.y * PS, w: r.w * PS, h: r.h * PS};
	};
	const h2 = scr('h2');
	const light = lightLine ? scr(lightLine.sel, lightLine.nth ?? 0) : null;
	const mx = 330;
	const my = h2.y + 24;
	const px = PAGE_W + 3;
	const ly = (i: number) => CHROME.TOP + elementY(i);
	const itemY = my - MENU_H + menuRowY(MENU, 4) * MS;
	const sty = CHROME.TOP + DT.TAB + 16 + ELEMENTS.length * DT.ROW + DT.STYLES + 72;
	const c = glide(g, [
		[beats[0].from + 4, 900, 560],
		[right - 4, mx, my],
		[right + 8, mx, my],
		[choose - 4, mx + 120, itemY],
		[panel, mx + 120, itemY],
		[lit, px + 330, ly(2)],
		// rest on each line until just before the next one
		...hoverStops.flatMap(([f, i], k) => [
			[Math.max(f - 2, lit + 10), px + 420, ly(i)],
			[(hoverStops[k + 1]?.[0] ?? b1) - 16, px + 420, ly(i)],
		] as [number, number, number][]),
		[b1, px + 420, ly(1)],
		[dbl - 4, px + 220, ly(2)],
		[styl, px + 220, ly(2)],
		[styl + 16, px + 200, ly(0)],
		[purple - 16, px + 560, sty],
	]);
	const menu = between(g, right + 2, choose + 6, 5);
	return (
		<Stage>
			<SiteBrowser w={W} h={H} url={FILE_URL} tabs={[CO]} tabW={390} reload={interpolate(g, [f5 + 8, back + 8], [0, 1], clamp)}>
				<div style={{position: 'absolute', left: 0, top: 0, width: vis, height: H, overflow: 'hidden', background: '#fdf8ec'}}>
					<HtmlPage {...o} scale={PS} height={H - CHROME.TOP} />
				</div>
				{open > 0 ? (
					<div style={{position: 'absolute', left: vis, top: 0}}>
						<DevTools
							w={W - 6 - PAGE_W}
							h={H - CHROME.TOP}
							tab="Elements"
							selected={selected}
							hover={hover}
							edited={edited}
							styles={
								g < lit
									? null
									: selected === 0
										? {rule: 'header', prop: 'background-color', value: isPurple ? 'purple' : '#2e7d32', editing: g > purple - 14 && g < purple + 12, glow: between(g, styl, purple)}
										: {rule: 'h2', prop: 'color', value: '#2e7d32'}
							}
						/>
					</div>
				) : null}
			</SiteBrowser>
			{light ? (
				<>
					<div style={{position: 'absolute', left: Math.max(3, light.x), top: light.y, width: Math.min(light.w, PAGE_W - light.x), height: Math.min(light.h, H - light.y - 4), background: 'rgba(96,158,230,0.5)', outline: '3px solid #1967D2', zIndex: 10}} />
					<div style={{position: 'absolute', left: Math.max(3, light.x) + 8, top: light.y > 200 ? light.y - 46 : light.y + light.h + 6, background: '#1F2A24', color: 'white', fontFamily: mono, fontSize: 32, fontWeight: 700, padding: '2px 16px', borderRadius: 8, zIndex: 11}}>{lightLine!.sel.split(' ').pop()}</div>
				</>
			) : null}
			{changed && g < styl ? <div style={{position: 'absolute', left: h2.x - 6, top: h2.y - 2, width: 330, height: h2.h, border: '6px solid #F2B705', borderRadius: 12, boxSizing: 'border-box', opacity: between(g, enter + 4)}} /> : null}
			{menu > 0 ? <PageMenu x={mx} y={my} hot={g > choose - 14} opacity={menu} /> : null}
			<Ripple x={mx} y={my} f={g} at={right} />
			<Ripple x={mx + 120} y={itemY} f={g} at={choose} />
			<Ripple x={px + 220} y={ly(2)} f={g} at={[dbl, dbl + 8]} />
			<Ripple x={px + 560} y={sty} f={g} at={purple - 14} />
			<Tag x={mx + 440} y={my - 40} o={between(g, right, choose)} text="right-click" size={42} />
			{g < f5 - 4 ? <Cursor x={c.x} y={c.y} size={58} kind={edited?.editing ? 'ibeam' : 'arrow'} /> : null}
			<KeyCombo keys={['F12']} f={g} at={at(0, 'or press')} hold={36} x={1000} y={260} size={84} />
			<KeyCombo keys={['Enter']} f={g} at={enter} hold={24} x={1220} y={440} size={56} />
			<KeyCombo keys={['F5']} f={g} at={f5} hold={36} x={760} y={280} size={90} />
			<div style={{position: 'absolute', left: 250, top: 270, width: 1200, opacity: between(g, copy, keep), transform: `scale(${pop(g, fps, copy)})`, zIndex: 40, display: 'flex', justifyContent: 'center'}}>
				<div style={{background: 'white', border: '6px solid #F2B705', borderRadius: 30, padding: '26px 44px', fontSize: 58, fontWeight: 800, boxShadow: '0 20px 40px rgba(0,0,0,0.25)'}}>
					Only the browser's copy: <span style={{background: '#FFE066', borderRadius: 10, padding: '0 14px'}}>not saved</span>
				</div>
			</div>
			{g >= keep ? (
				<div style={{position: 'absolute', left: 440, top: 180, zIndex: 41, opacity: between(g, keep), transform: `translateY(${(1 - between(g, keep, 1e9, 14)) * 60}px)`, boxShadow: '0 20px 50px rgba(0,0,0,0.35)', borderRadius: 16}}>
					<CodePane w={820} h={330} files={['style.css']} lang="css" fs={42} {...(() => {
						const t = typed(g, [[0, 'header {\n  background-color: #2e7d32;\n}'], [keep + 14, 'header {\n  background-color: purple;\n}', 34]]);
						return {code: t.code, caret: t.caret};
					})()} />
					<div style={{position: 'absolute', right: 24, top: 0, height: 56, display: 'flex', alignItems: 'center', fontSize: 36, fontWeight: 800, opacity: between(g, at(1, 'and save')), color: colors.good, zIndex: 9}}>💾 saved ✓</div>
				</div>
			) : null}
			<KeyCombo keys={['Ctrl', 'S']} f={g} at={at(1, 'and save', -10)} hold={60} x={700} y={390} size={60} />
		</Stage>
	);
};

/* ---------------- 3 · console ---------------- */

const JS_BAD = COOP_JS.replace('"calc-button"', '"calc-buton"');
const cues3 = makeCues(lesson, '8-06/ConsoleTab');
const ConsoleTab: Visual = ({beatFrame, beats}) => {
	const {fps} = useVideoConfig();
	const g = beats[0].from + beatFrame;
	const at = cues3(beats);
	const red = at(0, 'Red means');
	const file = at(0, 'with the file');
	const here = at(0, 'Here, line');
	const why = at(0, 'because its');
	const fix = at(0, 'Fix the');
	const save = at(0, 'save, refresh');
	const ref = at(0, 'refresh, and');
	const gone = at(0, 'the error is gone');
	const ok = g >= ref + 16;
	const out = ok && g > gone + 6;
	const o: PageOpts = {html: COOP_HTML, css: COOP_CSS, width: Math.round(PAGE_W / PS), values: {'#product': '120', '#kg': '3'}, js: ok ? COOP_JS : JS_BAD, clicks: out ? 1 : 0, clickSel: '#calc-button', extraCss: out ? '#answer{background:#FFE08A}' : ''};
	const view = (H - CHROME.TOP) / PS;
	const y0 = measurePage(o, 'h2', 3)!.y + 6;
	const btn = measurePage(o, '#calc-button')!;
	const sy = Math.min(y0, measurePage(o, 'page')!.h - view);
	const by = CHROME.TOP + (btn.y + btn.h / 2 - sy) * PS;
	const bx = 3 + (btn.x + btn.w / 2) * PS;
	const edit = between(g, here, gone - 4, 12);
	const pw = W - 6 - PAGE_W;
	const t = typed(g, [[0, JS_BAD], [fix, COOP_JS, 16]]);
	const early = beats[0].from + 26;
	return (
		<Stage>
			<SiteBrowser w={W} h={H} url={FILE_URL} tabs={[CO]} tabW={390} reload={interpolate(g, [ref + 4, ref + 22], [0, 1], clamp)}>
				<HtmlPage {...o} scale={PS} height={H - CHROME.TOP} scrollY={sy} />
				<div style={{position: 'absolute', left: PAGE_W, top: 0}}>
					<DevTools w={pw} h={H - CHROME.TOP} tab="Console" tabGlow={between(g, beats[0].from + 8, red)}>
						{!ok ? (
							<div style={{opacity: 1, boxShadow: between(g, red, here) ? `0 0 0 ${7 * between(g, red, here)}px ${colors.bad}` : undefined, position: 'relative'}}>
								<ConsoleError w={pw - 4} fs={34} />
							</div>
						) : out ? (
							<div style={{fontFamily: mono, fontSize: 34, padding: '14px 20px', borderBottom: '2px solid #E1E1E1', display: 'flex', justifyContent: 'space-between'}}>
								<span>Price 120 x 3 kg = 360</span>
								<span style={{color: '#1967D2', textDecoration: 'underline'}}>script.js:10</span>
							</div>
						) : null}
						<div style={{fontFamily: mono, fontSize: 38, color: '#1967D2', padding: '14px 20px', opacity: Math.floor(g / 14) % 2 ? 1 : 0.4}}>›</div>
					</DevTools>
				</div>
			</SiteBrowser>
			<Ripple x={bx} y={by} f={g} at={[early, early + 22, gone + 6]} />
			<Cursor x={bx + 8} y={by + 8} size={56} kind="hand" />
			<Tag x={bx + 110} y={by - 34} o={between(g, early, red)} text="nothing happens" color={colors.bad} size={36} />
			<Tag x={bx + 110} y={by - 34} o={between(g, gone + 10)} text="it works!" color={colors.good} size={38} />
			{g > file && g < here + 8 ? (
				<div style={{position: 'absolute', left: 1130, top: 360, opacity: between(g, file, here), transform: `scale(${pop(g, fps, file)})`, background: 'white', border: `8px solid ${colors.bad}`, borderRadius: 24, padding: '16px 34px', fontFamily: mono, fontWeight: 800, fontSize: 72, textAlign: 'center', zIndex: 30}}>
					script.js<span style={{color: BLUE}}>:5</span>
					<div style={{fontFamily: UI, fontSize: 36, display: 'flex', justifyContent: 'space-between', gap: 30}}>
						<span>the file</span>
						<span style={{color: BLUE}}>the line</span>
					</div>
				</div>
			) : null}
			{edit > 0 ? (
				<div style={{position: 'absolute', left: 610, top: 300, opacity: edit, transform: `translateY(${(1 - edit) * 40}px)`, zIndex: 32, boxShadow: '0 18px 44px rgba(0,0,0,0.3)', borderRadius: 16}}>
					<CodePane
						w={1090}
						h={340}
						code={t.code}
						lang="js"
						files={['script.js']}
						fs={33}
						caret={g > fix - 10 ? t.caret : undefined}
						marks={[
							{find: 'button.addEventListener("click", function () {', o: between(g, here + 6, why), block: true, color: '#FAD4CF', label: 'no button!', labelSize: 30},
							{find: '"calc-buton"', o: between(g, why, fix + 14), color: '#FAD4CF'},
							{find: '"calc-button"', o: between(g, fix + 16), color: '#A5E0BC'},
						]}
					/>
					{g >= fix + 18 ? <Mark x={1010} y={76} ok s={pop(g, fps, fix + 18)} size={80} /> : null}
				</div>
			) : null}
			{edit > 0 && g > why && g < fix + 16 ? <Tag x={1180} y={560} o={between(g, why, fix + 8)} text="one t is missing" color={colors.bad} size={38} /> : null}
			<KeyCombo keys={['Ctrl', 'S']} f={g} at={save} hold={Math.max(24, ref - save - 14)} x={330} y={300} size={62} />
			<KeyCombo keys={['F5']} f={g} at={ref} hold={24} x={420} y={300} size={62} />
		</Stage>
	);
};

/* ---------------- 4 · phone size ---------------- */

const cues4 = makeCues(lesson, '8-06/PhoneView');
const PhoneView: Visual = ({beatFrame, beats}) => {
	const {fps} = useVideoConfig();
	const g = beats[0].from + beatFrame;
	const at = cues4(beats);
	const press = at(0, 'Press', 4);
	const small = at(0, 'The page shows');
	const pic = at(0, 'the picture');
	const tab = at(0, 'and table', -4);
	const p = interpolate(g, [small - 8, small + 14], [0, 1], clamp);
	const PW = 400;
	const w = Math.round(PAGE_W - p * (PAGE_W - PW));
	const scale = PS - p * (PS - PW / 375);
	const o: PageOpts = {html: COOP_HTML, css: COOP_CSS, width: Math.round(w / scale)};
	const h = H - CHROME.TOP - p * 70;
	const sy = pageScroll(g, o, h / scale, [[0, 'h1'], [pic - 26, 'img'], [tab, 'h2', 2]], 40);
	const box = (sel: string) => {
		const r = measurePage(o, sel)!;
		return {x: 3 + (PAGE_W - w) / 2 + r.x * scale, y: CHROME.TOP + 56 * p + (r.y - sy) * scale, w: r.w * scale, h: r.h * scale};
	};
	const I = box('img');
	const T = box('table');
	const ok = (r: Rect, a: number, b: number) =>
		between(g, a, b) > 0 ? (
			<>
				<div style={{position: 'absolute', left: r.x - 5, top: r.y - 5, width: r.w + 10, height: r.h + 10, border: `7px solid ${colors.good}`, borderRadius: 14, boxSizing: 'border-box', opacity: between(g, a, b), zIndex: 20}} />
				<Mark x={r.x + r.w} y={r.y} ok s={pop(g, fps, a) * between(g, a, b)} size={76} />
			</>
		) : null;
	const icon = p > 0;
	return (
		<Stage>
			<SiteBrowser w={W} h={H} url={FILE_URL} tabs={[CO]} tabW={390}>
				<div style={{position: 'absolute', left: 0, top: 0, width: PAGE_W, height: H, background: '#D5D9DD'}}>
					<div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 48, textAlign: 'center', fontSize: 31, fontWeight: 700, lineHeight: '48px', color: '#3A4146', opacity: p}}>
						Phone · <span style={{color: BLUE}}>375</span> wide
					</div>
					<div style={{position: 'absolute', left: (PAGE_W - w) / 2, top: 56 * p, boxShadow: p ? '0 8px 24px rgba(0,0,0,0.3)' : undefined, borderRadius: 14 * p, overflow: 'hidden'}}>
						<HtmlPage {...o} scale={scale} height={h} scrollY={sy} />
					</div>
				</div>
				<div style={{position: 'absolute', left: PAGE_W, top: 0}}>
					<DevTools w={W - 6 - PAGE_W} h={H - CHROME.TOP} tab="Elements" selected={2} styles={{rule: 'h2', prop: 'color', value: '#2e7d32'}} />
				</div>
				<div style={{position: 'absolute', right: 26, top: 6, width: 66, height: 46, borderRadius: 10, background: icon ? '#CFE3FC' : 'transparent', boxShadow: `0 0 0 ${5 * between(g, small, pic)}px #F2B705`}}>
					<svg width={66} height={46} viewBox="0 0 66 46">
						<rect x={12} y={7} width={30} height={32} rx={4} fill="none" stroke={icon ? '#1967D2' : '#6A7278'} strokeWidth={4} />
						<rect x={36} y={17} width={18} height={24} rx={4} fill="white" stroke={icon ? '#1967D2' : '#6A7278'} strokeWidth={4} />
					</svg>
				</div>
			</SiteBrowser>
			{ok(I, pic, tab - 4)}
			{ok(T, tab + 22, 1e9)}
			<KeyCombo keys={['Ctrl', 'Shift', 'M']} f={g} at={press} hold={Math.max(30, small - press)} x={520} y={280} size={78} />
		</Stage>
	);
};

/* ---------------- quiz ---------------- */

const SavedOrNot: Visual = ({beatFrame: f, beats}) => {
	const r = quizReveal(lesson, beats[0].dur) + 26;
	const back = f >= r + 14;
	return (
		<div style={{position: 'relative', width: 1700, height: 230, display: 'flex', gap: 40}}>
			<div style={{width: 830, height: 230, borderRadius: 20, border: `4px solid ${colors.line}`, overflow: 'hidden', boxSizing: 'border-box'}}>
				<HtmlPage html={COOP_HTML.replace(/<main>[\s\S]*<\/footer>/, '')} css={back ? COOP_CSS : COOP_CSS.replace('header {\n  background-color: #2e7d32', 'header {\n  background-color: purple')} width={520} scale={1.6} height={230} />
			</div>
			<div style={{width: 830, position: 'relative'}}>
				<CodePane w={830} h={230} code={'header {\n  background-color: #2e7d32;\n}'} lang="css" files={['style.css']} fs={40} marks={[{find: '#2e7d32', o: between(f, r)}]} />
				<Tag x={500} y={6} o={between(f, r)} text="never changed" size={32} />
			</div>
			<KeyCombo keys={['F5']} f={f} at={r} hold={40} x={340} y={60} size={64} />
		</div>
	);
};

/** Try it: the right-click menu on a big heading. */
const TryMenu: Visual = ({beatFrame: f, beats}) => {
	const at = beats[0].dur * 0.22;
	return (
		<div style={{position: 'relative', width: 1060, height: 290, borderRadius: 20, border: `4px solid ${colors.line}`, overflow: 'hidden', boxSizing: 'border-box', background: 'white'}}>
			<HtmlPage html="<h1>My first page</h1>" width={526} scale={2} height={290} />
			<PageMenu x={320} y={282} hot={f > at + 30} opacity={between(f, at)} />
			<Ripple x={300} y={74} f={f} at={at - 4} />
			<Cursor {...glide(f, [[0, 760, 230], [at - 10, 300, 74], [at + 6, 300, 74], [at + 30, 470, 282 - MENU_H + menuRowY(MENU, 4) * MS]])} size={54} />
		</div>
	);
};

export const visuals = {TryMenu, RadioBack, PageSource, Inspect, ConsoleTab, PhoneView, SavedOrNot};
