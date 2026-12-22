import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import {appear, colors, mono, pop} from '../../theme';
import type {Visual} from '../registry';
import {Cursor, Mark, Ripple, glide} from './1-13';
import {BLUE, CHROME, COOP_CSS, COOP_HTML, COOP_JS, CodePane, FILE_URL, HtmlPage, PhoneFrame, SiteBrowser, Tag, between, clamp, codeRows, codeSpot, makeCues, measurePage, quizReveal, typed, charW} from './8-03';
import type {PageOpts, Rect} from './8-03';
import lesson from '../../lessons/8-05.json';

/*
 * Lesson 8.5 "JavaScript: the electricity". The calculator is the build card's
 * own html, css and script.js, really running: the totals are computed, not typed.
 * Reusable:
 *   calcPage(product, kg, clicks)   options for HtmlPage / measurePage
 *   Tin                             a labelled tin holding a number (a variable)
 *   ServerRack                      a server, lit or asleep
 *   ConsoleError                    the red Console line
 */

const PURPLE = '#7A3E9D';
const Stage: React.FC<{children: React.ReactNode}> = ({children}) => <div style={{position: 'relative', width: 1700, height: 640, margin: '0 auto'}}>{children}</div>;

const CALC = /<h2>Price calculator[\s\S]*?<p id="answer">Total: 0<\/p>/.exec(COOP_HTML)![0];
/** The calculator part of the co-op page. clicks > 0 runs script.js and presses Calculate. */
export const calcPage = (product: '50' | '120' | '80', kg: string, clicks: number, width = 440, extra: Partial<PageOpts> = {}): PageOpts => ({
	html: `<main>${CALC}</main>`,
	css: `${COOP_CSS}\nmain { padding: 4px 16px; }\nh2 { margin: 6px 0 4px; }`,
	width,
	values: {'#product': product, '#kg': kg},
	js: COOP_JS,
	clicks,
	clickSel: '#calc-button',
	...extra,
});

/* ---------------- hook ---------------- */

const SwitchBulb: Visual = ({beatFrame: f, beats}) => {
	const d = beats[0].dur;
	const press = d * 0.15;
	const off = d * 0.34;
	const press2 = d * 0.55;
	const lit = (f > press + 8 && f < off) || f > press2 + 40;
	const down = (f > press && f < off) || f > press2;
	const run = interpolate(f, [press2 + 4, press2 + 40], [0, 1], clamp);
	const hand = Math.max(between(f, press - 14, press + 26, 12), between(f, off - 12, off + 16, 10), between(f, press2 - 14, press2 + 50, 12));
	const wire = 'M170 300 L170 420 L560 420 L560 330';
	return (
		<svg width={760} height={460} viewBox="0 0 760 460">
			<path d={wire} fill="none" stroke="#6B6458" strokeWidth={9} strokeLinejoin="round" />
			{f > press2 && run < 1 ? <path d={wire} fill="none" stroke="#FFC107" strokeWidth={14} pathLength={1} strokeDasharray="0.16 1" strokeDashoffset={-run * 0.9} strokeLinecap="round" /> : null}
			<rect x={95} y={120} width={150} height={190} rx={18} fill="white" stroke="#B9B0A0" strokeWidth={5} />
			<rect x={138} y={162} width={64} height={106} rx={10} fill="#EFEAE0" stroke="#8C867B" strokeWidth={4} />
			<rect x={142} y={down ? 214 : 166} width={56} height={50} rx={8} fill={down ? PURPLE : '#B9B0A0'} />
			{lit ? <circle cx={560} cy={190} r={150 + Math.sin(f / 6) * 6} fill="#FFE27A" opacity={0.45} /> : null}
			<path d="M560 90 C490 90 466 146 492 196 C508 226 524 240 526 274 L594 274 C596 240 612 226 628 196 C654 146 630 90 560 90 Z" fill={lit ? '#FFD94A' : '#E7E3DA'} stroke="#8C867B" strokeWidth={5} />
			<path d="M538 268 L544 206 L560 226 L576 206 L582 268" fill="none" stroke={lit ? '#B8860B' : '#A39C8F'} strokeWidth={5} />
			<path d="M528 282 L592 282 M530 300 L590 300 M536 318 L584 318" stroke="#6B6458" strokeWidth={11} strokeLinecap="round" />
			<g opacity={hand} transform={`translate(${196 + (1 - hand) * 80} ${(down ? 300 : 260) + (1 - hand) * 70})`}>
				<text fontSize={120} textAnchor="middle" y={60}>👆🏾</text>
			</g>
		</svg>
	);
};

/* ---------------- beat 1: using it ---------------- */

const cues1 = makeCues(lesson, '8-05/Calculator');
const PRODUCTS = ['Maize', 'Beans', 'Tomatoes'];
const Calculator: Visual = ({beatFrame, beats}) => {
	const {fps} = useVideoConfig();
	const g = beats[0].from + beatFrame;
	const at = cues1(beats);
	const choose = at(0, 'Choose');
	const pick = choose + 34;
	const type = at(0, 'Type how', 12);
	const press = at(0, 'Press calculate', 12);
	const inside = at(0, "Let's see");
	const BW = 1130;
	const s = 1.42;
	const o = calcPage(g >= pick ? '120' : '50', g >= type ? '3' : '1', 0, Math.floor((BW - 6) / s), {
		states: g > press - 14 ? {'#calc-button': 'hover'} : undefined,
		extraCss: g > press && g < press + 10 ? '#calc-button{transform:translateY(2px);background:#0b3d0f}' : '',
	});
	const scr = (sel: string): Rect => {
		const r = measurePage(o, sel)!;
		return {x: 570 + 3 + r.x * s, y: CHROME.TOP + r.y * s, w: r.w * s, h: r.h * s};
	};
	const P = scr('#product');
	const K = scr('#kg');
	const B = scr('#calc-button');
	const open = g > choose + 10 && g < pick + 4;
	const c = glide(g, [[choose - 24, 1500, 560], [choose + 4, P.x + P.w - 30, P.y + P.h / 2], [choose + 14, P.x + P.w - 30, P.y + P.h / 2], [pick - 4, P.x + 70, P.y + P.h + 90], [type - 26, P.x + 70, P.y + P.h + 90], [type - 8, K.x + 120, K.y + K.h / 2], [press - 24, K.x + 120, K.y + K.h / 2], [press - 4, B.x + B.w / 2, B.y + B.h / 2]]);
	const steps: [string, string, number][] = [['1', 'Choose a product', choose], ['2', 'Type how many kg', at(0, 'Type how')], ['3', 'Press Calculate', at(0, 'Press calculate')]];
	return (
		<Stage>
			{steps.map(([n, t, a], i) => {
				const on = g >= a;
				return (
					<div key={n} style={{position: 'absolute', left: 0, top: 60 + i * 150, width: 520, height: 118, display: 'flex', alignItems: 'center', gap: 24, background: on ? 'white' : 'transparent', border: `5px solid ${on ? PURPLE : colors.line}`, borderRadius: 26, padding: '0 24px', boxSizing: 'border-box', fontSize: 42, fontWeight: 800, color: on ? colors.ink : '#B5AE9F', transform: `scale(${on ? 0.96 + 0.04 * pop(g, fps, a) : 0.96})`}}>
						<span style={{color: on ? BLUE : '#B5AE9F', fontSize: 58}}>{n}</span>
						{t}
					</div>
				);
			})}
			<div style={{position: 'absolute', left: 570, top: 0}}>
				<SiteBrowser w={BW} h={640} url={FILE_URL} tabs={['Tumaini Farmers Co-op']} tabW={390}>
					<HtmlPage {...o} scale={s} height={526} />
				</SiteBrowser>
			</div>
			{open ? (
				<div style={{position: 'absolute', left: P.x, top: P.y + P.h + 2, width: Math.max(P.w, 220), background: 'white', border: '2px solid #767676', boxShadow: '0 10px 20px rgba(0,0,0,0.25)', fontFamily: 'Arial, sans-serif', fontSize: 30, zIndex: 20}}>
					{PRODUCTS.map((p, i) => (
						<div key={p} style={{height: 50, lineHeight: '50px', padding: '0 18px', background: i === (g > choose + 24 ? 1 : 0) ? '#1967D2' : 'white', color: i === (g > choose + 24 ? 1 : 0) ? 'white' : '#222'}}>{p}</div>
					))}
				</div>
			) : null}
			<Ripple x={P.x + P.w - 30} y={P.y + P.h / 2} f={g} at={choose + 8} />
			<Ripple x={P.x + 70} y={P.y + P.h + 78} f={g} at={pick} />
			<Ripple x={K.x + 120} y={K.y + K.h / 2} f={g} at={type - 6} />
			<Ripple x={B.x + B.w / 2} y={B.y + B.h / 2} f={g} at={press} />
			<Cursor x={c.x} y={c.y} size={60} kind={g > type - 14 && g < press - 18 ? 'ibeam' : g > choose ? 'hand' : 'arrow'} opacity={between(g, choose - 26)} />
			<div style={{position: 'absolute', left: B.x + B.w + 90, top: B.y - 50, opacity: between(g, inside), transform: `scale(${pop(g, fps, inside)})`, background: PURPLE, color: 'white', borderRadius: 28, padding: '18px 32px', fontSize: 46, fontWeight: 800, textAlign: 'center'}}>
				🔍 What happens<br />inside?
			</div>
		</Stage>
	);
};

/* ---------------- beats 2-3: the id, the click ---------------- */

const HTML_ID = '<p id="answer">Total: 0</p>';
const JS_ID = 'document\n  .getElementById("answer")';
const LISTEN = `button.addEventListener("click", function () {
  // do these steps
});`;

const cues2 = makeCues(lesson, '8-05/FindAndListen');
const FindAndListen: Visual = ({beat, beatFrame, beats}) => {
	const {fps} = useVideoConfig();
	const g = beats[beat].from + beatFrame;
	const at = cues2(beats);
	if (beat === 0) {
		const id = at(0, 'We give it an id');
		const js = at(0, 'In JavaScript,');
		const found = at(0, 'means: find');
		const match = at(0, 'The two names');
		const h = typed(g, [[0, '<p>Total: 0</p>'], [id, HTML_ID, 34]]);
		const j = typed(g, [[0, ''], [js, JS_ID, 60]]);
		const wrong = between(g, match + 26);
		const a = codeSpot(HTML_ID, 'answer', 0, 830, 40);
		const b = codeSpot(JS_ID, 'answer', 0, 830, 40);
		const ax = a.x + a.w / 2;
		const bx = 870 + b.x + b.w / 2;
		const w = between(g, found, 1e9, 24);
		const houses = ['product', 'kg', 'answer'];
		const seek = g < id ? 1 + Math.sin((g - beats[0].from) / 16) : interpolate(g, [found - 6, found + 14, found + 30, found + 48], [0, 1, 2, 2], clamp);
		return (
			<Stage>
				<CodePane w={830} h={215} code={h.code} lang="html" fs={40} caret={h.typing ? h.caret : undefined} marks={[{find: 'answer', o: between(g, id + 30)}]} />
				<div style={{position: 'absolute', left: 870, top: 0, opacity: between(g, js - 12)}}>
					<CodePane w={830} h={215} code={j.code} lang="js" files={['script.js']} fs={40} caret={j.typing ? j.caret : undefined} marks={[{find: 'answer', o: between(g, js + 54)}]} />
				</div>
				<svg width={1700} height={640} style={{position: 'absolute', left: 0, top: 0, zIndex: 8, overflow: 'visible'}}>
					<path d={`M${bx} ${b.y + b.h + 4} C${bx} 290 ${ax} 290 ${ax} ${a.y + a.h + 6}`} fill="none" stroke={PURPLE} strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - w} opacity={w > 0 ? 1 : 0} />
				</svg>
				{houses.map((n, i) => {
					const hot = i === 2 && g > found + 26;
					return (
						<div key={n} style={{position: 'absolute', left: 60 + i * 300, top: 300, width: 260, textAlign: 'center', opacity: between(g, beats[0].from + i * 6), transform: `scale(${hot ? 1.06 : 1})`}}>
							<div style={{fontSize: 170, lineHeight: 1.15, filter: hot ? 'drop-shadow(0 0 18px #F2B705)' : undefined}}>🏠</div>
							<div style={{display: 'inline-block', background: hot ? '#FFE08A' : 'white', border: `5px solid ${hot ? '#D98E04' : '#8C867B'}`, borderRadius: 12, padding: '4px 20px', fontFamily: mono, fontWeight: 800, fontSize: 42, transform: `scale(${g > id + i * 8 ? pop(g, fps, id + i * 8) : 1})`}}>{g > id + i * 8 ? n : '?'}</div>
						</div>
					);
				})}
				{(g > found - 8 || g < id + 6) && g < beats[1].from ? <div style={{position: 'absolute', left: 150 + seek * 300, top: 390, fontSize: 110, opacity: g < id + 6 ? between(g, beats[0].from + 14, id - 4) : between(g, found - 8)}}>🔎</div> : null}
				<div style={{position: 'absolute', left: 1010, top: 330, display: 'flex', flexDirection: 'column', gap: 26}}>
					{[['answer', 'answer', true, match], ['answer', 'Answer', false, match + 26]].map(([x, y, ok, f0]) => (
						<div key={y as string} style={{width: 640, height: 120, background: 'white', border: `6px solid ${ok ? colors.good : colors.bad}`, borderRadius: 24, display: 'flex', alignItems: 'center', gap: 28, padding: '0 34px', boxSizing: 'border-box', fontFamily: mono, fontWeight: 800, fontSize: 52, opacity: ok ? between(g, f0 as number) : wrong, transform: `scale(${pop(g, fps, f0 as number)})`, position: 'relative'}}>
							{x}
							<span style={{color: ok ? colors.good : colors.bad}}>{ok ? '=' : '≠'}</span>
							<span>{(y as string)[0] === 'A' ? <span style={{color: colors.bad}}>A</span> : 'a'}nswer</span>
							<Mark x={590} y={54} ok={ok as boolean} size={74} />
						</div>
					))}
				</div>
			</Stage>
		);
	}
	const b1 = at(1);
	const wait = at(1, 'means: wait');
	const when = at(1, 'When this button');
	const like = at(1, 'Like telling');
	const ring = at(1, 'when a customer');
	const bring = at(1, 'bring the price');
	const L = typed(g, [[0, ''], [b1 + 4, LISTEN, 90]]);
	const s = 2.3;
	const bx = 1000;
	const o: PageOpts = {html: `<main><button id="calc-button">Calculate</button></main>`, css: COOP_CSS, width: Math.floor(694 / s), states: g > when ? {'#calc-button': 'hover'} : undefined};
	const r = measurePage(o, '#calc-button')!;
	const B = {x: bx + 3 + r.x * s, y: CHROME.TOP + r.y * s, w: r.w * s, h: r.h * s};
	const click = when + 34;
	const c = glide(g, [[when - 6, 1600, 560], [click - 4, B.x + B.w / 2, B.y + B.h / 2 + 10]]);
	const steps = between(g, click, like);
	const boy = interpolate(g, [bring - 6, bring + 40], [740, 420], clamp);
	const wig = g > ring && g < ring + 40 ? Math.sin((g - ring) * 1.1) * 18 : 0;
	return (
		<Stage>
			<CodePane w={960} h={270} code={L.code} lang="js" files={['script.js']} fs={36} caret={L.typing ? L.caret : undefined} marks={[{find: '"click"', o: between(g, wait)}, {find: '// do these steps', o: steps, color: '#A5E0BC'}]} />
			<div style={{position: 'absolute', left: bx, top: 0}}>
				<SiteBrowser w={700} h={640} url="index.html" tabs={['Tumaini Farmers…']} tabW={330}>
					<HtmlPage {...o} scale={s} height={526} />
				</SiteBrowser>
			</div>
			<div style={{position: 'absolute', left: B.x + B.w + 14, top: B.y + 4, fontSize: 90, opacity: between(g, wait), transform: `scale(${pop(g, fps, wait) * (1 + 0.06 * Math.sin(g / 6))})`}}>👂🏾</div>
			<Tag x={B.x + 10} y={B.y + 190} o={between(g, wait, click)} text="… waiting …" color={colors.muted} size={44} />
			<Tag x={B.x + 10} y={B.y + 190} o={between(g, click + 4)} text="Click! Do the steps" color={colors.good} size={44} />
			<Ripple x={B.x + B.w / 2} y={B.y + B.h / 2} f={g} at={click} />
			<Cursor x={c.x} y={c.y} size={64} kind={c.x < B.x + B.w ? 'hand' : 'arrow'} opacity={between(g, when - 6)} />
			<div style={{position: 'absolute', left: 0, top: 300, width: 960, height: 340, background: '#FFF6DD', border: `4px solid ${colors.line}`, borderRadius: 26, boxSizing: 'border-box', opacity: between(g, b1)}}>
				<div style={{position: 'absolute', left: 30, right: 30, bottom: 26, height: 60, background: '#A9753F', borderRadius: 10}} />
				<div style={{position: 'absolute', left: 60, top: 60, fontSize: 170, opacity: between(g, like - 4)}}>👩🏾</div>
				<div style={{position: 'absolute', left: 290, top: 150, fontSize: 110, transform: `rotate(${wig}deg)`, transformOrigin: '50% 10%'}}>🔔</div>
				{wig ? <div style={{position: 'absolute', left: 270, top: 80, fontSize: 48, fontWeight: 800, color: '#B45F06'}}>ring ring!</div> : null}
				<div style={{position: 'absolute', left: boy, top: 60, fontSize: 170}}>👦🏾</div>
				<div style={{position: 'absolute', left: boy - 80, top: 120, fontSize: 110, opacity: between(g, bring - 4)}}>📋</div>
				<Tag x={650} y={20} o={between(g, bring + 30)} text="price list" size={38} />
			</div>
		</Stage>
	);
};

/* ---------------- beat 4: read, multiply, show ---------------- */

/** A tin with a label and a number inside: a variable. */
export const Tin: React.FC<{x: number; y: number; label: string; value?: string; o?: number; hot?: number; w?: number}> = ({x, y, label, value, o = 1, hot = 0, w = 190}) => (
	<div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, textAlign: 'center'}}>
		<svg width={w} height={w * 0.86} viewBox="0 0 190 163" style={{overflow: 'visible', filter: hot ? `drop-shadow(0 0 ${16 * hot}px #F2B705)` : undefined}}>
			<path d="M10 24 L10 140 C10 164 180 164 180 140 L180 24" fill="#E3E8EB" stroke="#59636A" strokeWidth={5} />
			<ellipse cx={95} cy={24} rx={85} ry={17} fill="#F7F9FA" stroke="#59636A" strokeWidth={5} />
			<text x={95} y={112} textAnchor="middle" fontSize={64} fontWeight={800} fill={BLUE} fontFamily='"Ubuntu Sans", sans-serif'>
				{value ?? ''}
			</text>
		</svg>
		<div style={{display: 'inline-block', marginTop: 4, background: PURPLE, color: 'white', borderRadius: 12, padding: '2px 20px', fontFamily: mono, fontSize: 38, fontWeight: 800}}>{label}</div>
	</div>
);

const cues3 = makeCues(lesson, '8-05/ReadMultiplyShow');
const ReadMultiplyShow: Visual = ({beatFrame, beats}) => {
	const {fps} = useVideoConfig();
	const g = beats[0].from + beatFrame;
	const at = cues3(beats);
	const steps = at(0, 'Now the steps');
	const price = at(0, 'Read the price');
	const num120 = at(0, 'one hundred and twenty.');
	const kg = at(0, 'Read the kilos');
	const num3 = at(0, 'three.');
	const N = at(0, 'Number turns');
	const mul = at(0, 'Multiply');
	const res = at(0, 'is three hundred', 10);
	const show = at(0, 'Show it');
	const land = show + 36;
	const ex = at(0, 'These are');
	const EW = 930;
	const fs = 32;
	const cols = Math.floor((EW - 80) / charW(fs));
	const rows = codeRows(COOP_JS, cols);
	const top = Math.max(0, rows.length - Math.floor((640 - 74) / (fs * 1.36)));
	const s = 1.42;
	const bx = 960;
	const o = calcPage('120', '3', g >= land ? 1 : 0, Math.floor(734 / s), {extraCss: `h2{display:none}${g >= land ? '#answer{background:#FFE08A;border-radius:6px}' : ''}`});
	const view = 326 / s;
	const sy = interpolate(g, [show - 4, show + 14], [0, Math.max(0, measurePage(o, 'page')!.h - view)], clamp);
	const pr = (sel: string) => {
		const r = measurePage(o, sel)!;
		return {x: bx + 3 + (r.x + 30) * s, y: CHROME.TOP + (r.y + r.h / 2 - sy) * s};
	};
	const fly = (a: number, from: {x: number; y: number}, to: {x: number; y: number}, text: string, len = 26) => {
		const t = interpolate(g, [a, a + len], [0, 1], clamp);
		if (g < a || t >= 1) return null;
		const e = t * t * (3 - 2 * t);
		return <div style={{position: 'absolute', left: from.x + (to.x - from.x) * e - 40, top: from.y + (to.y - from.y) * e - 40 - Math.sin(e * Math.PI) * 60, fontSize: 64, fontWeight: 800, color: BLUE, zIndex: 40, textShadow: '0 0 10px white, 0 0 10px white'}}>{text}</div>;
	};
	const T1 = 990;
	const T2 = 1232;
	const T3 = 1484;
	const ty = 462;
	const hasP = g >= num120 + 26;
	const hasK = g >= num3 + 26;
	const total = g >= res + 26;
	const line = (find: string, a: number, b: number) => ({find, o: between(g, a, b), block: true, color: '#FFEDB8'});
	return (
		<Stage>
			<CodePane
				w={EW}
				h={640}
				code={COOP_JS}
				lang="js"
				files={['script.js']}
				fs={fs}
				scrollRow={top}
				dimOthers={between(g, price, ex)}
				marks={[
					line('  let price = Number(document.getElementById("product").value);', price, kg),
					line('  let kg = Number(document.getElementById("kg").value);', kg, mul),
					{find: 'Number', nth: 0, o: between(g, N, mul), color: '#FFC93C'},
					{find: 'Number', nth: 1, o: between(g, N, mul), color: '#FFC93C'},
					line('  let total = price * kg;', mul, show),
					line('  document.getElementById("answer").textContent = "Total: " + total;', show, ex),
				]}
			/>
			<div style={{position: 'absolute', left: bx, top: 0}}>
				<SiteBrowser w={740} h={440} url="index.html" tabs={['Tumaini Farmers Co-op']} tabW={390}>
					<HtmlPage {...o} scale={s} height={326} scrollY={sy} />
				</SiteBrowser>
			</div>
			<Tin x={T1} y={ty} w={176} label="price" value={hasP ? '120' : ''} o={between(g, steps)} hot={between(g, num120 + 26, num120 + 60)} />
			<Tin x={T2} y={ty} w={176} label="kg" value={hasK ? '3' : ''} o={between(g, steps + 6)} hot={between(g, num3 + 26, num3 + 60)} />
			<Tin x={T3} y={ty} w={176} label="total" value={total ? '360' : ''} o={between(g, steps + 12)} hot={between(g, res + 26, ex)} />
			<div style={{position: 'absolute', left: T1 + 176, top: ty + 40, width: T2 - T1 - 176, textAlign: 'center', fontSize: 68, fontWeight: 800, color: PURPLE, opacity: between(g, mul)}}>×</div>
			<div style={{position: 'absolute', left: T2 + 176, top: ty + 40, width: T3 - T2 - 176, textAlign: 'center', fontSize: 68, fontWeight: 800, color: PURPLE, opacity: between(g, mul)}}>=</div>
			{fly(num120, pr('#product'), {x: T1 + 80, y: ty + 80}, '120')}
			{fly(num3, pr('#kg'), {x: T2 + 90, y: ty + 80}, '3')}
			{fly(res, {x: T2, y: ty + 40}, {x: T3 + 80, y: ty + 80}, '360')}
			{fly(show + 8, {x: T3 + 80, y: ty + 80}, pr('#answer'), '360', 28)}
			<div style={{position: 'absolute', left: 170, top: 350, opacity: between(g, N, mul), transform: `scale(${pop(g, fps, N)})`, transformOrigin: '50% 100%', background: 'white', border: `5px solid ${PURPLE}`, borderRadius: 24, padding: '16px 32px', display: 'flex', alignItems: 'center', gap: 26, fontSize: 48, fontWeight: 800, zIndex: 30}}>
				<span style={{fontFamily: mono, color: '#2E7D32'}}>"3"</span>
				<span style={{fontSize: 34, color: colors.muted}}>text</span>
				<span style={{color: PURPLE}}>→ Number( ) →</span>
				<span style={{color: BLUE}}>3</span>
			</div>
			<Tag x={1400} y={135} o={between(g, ex)} text="example prices" size={36} />
		</Stage>
	);
};

/* ---------------- beats 5-6: where it goes, where it runs ---------------- */

/** A server cabinet; lit 0..1 */
export const ServerRack: React.FC<{lit?: number; w?: number}> = ({lit = 1, w = 260}) => (
	<svg width={w} height={w * 1.35} viewBox="0 0 260 351">
		<rect x={10} y={10} width={240} height={331} rx={18} fill={lit > 0.5 ? '#3D4A52' : '#59605F'} />
		{[0, 1, 2, 3].map((i) => (
			<g key={i}>
				<rect x={30} y={32 + i * 76} width={200} height={58} rx={8} fill={lit > 0.5 ? '#23292D' : '#474D4C'} />
				<circle cx={54} cy={61 + i * 76} r={8} fill={lit > 0.5 ? '#57D98A' : '#6E7473'} />
				<circle cx={80} cy={61 + i * 76} r={8} fill={lit > 0.5 ? '#FFC93C' : '#6E7473'} />
				<path d={`M120 ${52 + i * 76} L212 ${52 + i * 76} M120 ${70 + i * 76} L212 ${70 + i * 76}`} stroke="#6E7A80" strokeWidth={6} strokeLinecap="round" />
			</g>
		))}
	</svg>
);

const OUTLINE = `<body>
  <header> … </header>
  <main> … </main>
  <footer> … </footer>
  <script src="script.js"></script>
</body>`;
const SHORT = `<header><h1>Tumaini Farmers Co-op</h1></header><main>${CALC}</main><footer><p>Tumaini Farmers Co-op</p></footer>`;

const cues5 = makeCues(lesson, '8-05/WhereItRuns');
const WhereItRuns: Visual = ({beat, beatFrame, beats}) => {
	const {fps} = useVideoConfig();
	const g = beats[beat].from + beatFrame;
	const at = cues5(beats);
	if (beat === 0) {
		const line = at(0, 'line goes');
		const walls = at(0, 'so the walls');
		const comes = at(0, 'before the electrician');
		const lines = ['<header> … </header>', '<main> … </main>', '<footer> … </footer>'];
		const st = (i: number) => walls + i * Math.max(8, (comes - walls) / 3.2);
		const parts = [0, 1, 2].map((i) => between(g, st(i), 1e9, 12));
		const come = interpolate(g, [comes, comes + 40], [1700, 1520], clamp);
		const work = g > comes + 46;
		const o: PageOpts = {
			html: SHORT,
			css: `${COOP_CSS}\nh1{margin:0;font-size:26px}header{padding:8px}h2{margin:4px 0}main{padding:4px 16px}#answer{margin:8px 0}footer{padding:0}`,
			extraCss: ['header', 'main', 'footer'].map((x, i) => `${x}{opacity:${parts[i]}}`).join(''),
			width: 600,
			values: {'#product': '120', '#kg': '3'},
			js: COOP_JS,
			clicks: work ? 1 : 0,
			clickSel: '#calc-button',
		};
		return (
			<Stage>
				<CodePane w={880} h={640} code={OUTLINE} lang="html" fs={38} marks={[...lines.map((t, i) => ({find: t, o: between(g, st(i), comes), color: '#D9EEDD', block: true, label: '🧱'})), {find: '<script src="script.js"></script>', o: Math.max(between(g, line, walls), between(g, comes)), block: true}]} />
				<Tag x={90} y={450} o={between(g, line, walls)} text="↑ last line, at the bottom" size={42} />
				<Tag x={90} y={450} o={between(g, comes)} text="👷🏾 the electrician comes last" size={42} />
				<div style={{position: 'absolute', left: 920, top: 0}}>
					<SiteBrowser w={780} h={640} url="index.html" tabs={['Tumaini Farmers Co-op']} tabW={390}>
						<HtmlPage {...o} scale={1.29} height={526} />
					</SiteBrowser>
				</div>
				<div style={{position: 'absolute', left: come, top: 380, fontSize: 160, opacity: between(g, comes)}}>👷🏾</div>
				<div style={{position: 'absolute', left: 1560, top: 260, fontSize: 110, opacity: between(g, comes + 46), transform: `scale(${pop(g, fps, comes + 46)})`}}>💡</div>
			</Stage>
		);
	}
	const run = at(1, 'runs in');
	const phone = at(1, 'on the visitor');
	const srv = at(1, 'The server');
	const s = 1.18;
	const PW = 500;
	const o = calcPage('120', '3', g > phone + 14 ? 1 : 0, Math.floor((PW - 28) / s), {extraCss: `main{padding:6px 14px}#answer{background:${g > phone + 14 ? '#FFE08A' : 'transparent'};border-radius:6px}`});
	return (
		<Stage>
			<div style={{position: 'absolute', left: 120, top: 0}}>
				<PhoneFrame w={PW} h={640}>
					<HtmlPage {...o} scale={s} height={572} />
				</PhoneFrame>
			</div>
			<div style={{position: 'absolute', left: 660, top: 40, width: 520, background: 'white', border: `6px solid ${colors.good}`, borderRadius: 30, padding: '22px 30px', boxSizing: 'border-box', textAlign: 'center', opacity: between(g, run), transform: `scale(${pop(g, fps, run)})`}}>
				<div style={{fontSize: 42, fontWeight: 800}}>The sum happens here</div>
				<div style={{fontSize: 62, fontWeight: 800, color: BLUE, opacity: between(g, phone + 14), whiteSpace: 'nowrap'}}>120 × 3 = 360</div>
			</div>
			<svg width={1700} height={640} style={{position: 'absolute', left: 0, top: 0}}>
				<path d="M660 440 L1290 440" stroke="#B5AE9F" strokeWidth={8} strokeDasharray="6 26" strokeLinecap="round" opacity={between(g, srv - 10)} />
			</svg>
			<div style={{position: 'absolute', left: 900, top: 385, opacity: between(g, srv + 16), transform: `scale(${pop(g, fps, srv + 16)})`, background: colors.muted, color: 'white', borderRadius: 18, padding: '10px 26px', fontSize: 40, fontWeight: 800, whiteSpace: 'nowrap'}}>no message</div>
			<div style={{position: 'absolute', left: 1330, top: 190, opacity: 0.35 + 0.65 * between(g, srv - 10), textAlign: 'center'}}>
				<ServerRack lit={0} w={270} />
				<div style={{fontSize: 42, fontWeight: 800}}>server</div>
			</div>
			<div style={{position: 'absolute', left: 1560, top: 110, fontSize: 90, opacity: between(g, srv + 20), transform: `translateY(${Math.sin(g / 12) * 8}px)`}}>💤</div>
		</Stage>
	);
};

/* ---------------- try, quiz ---------------- */

/** props.answer: press the button and show the total. */
const MaizeTen: Visual = ({beatFrame: f, beats, answer}) => {
	const {fps} = useVideoConfig();
	const d = beats[0].dur;
	const W = answer ? 1000 : 1060;
	const H = answer ? 640 : 400;
	const click = answer ? d * 0.2 : 1e9;
	const s = answer ? 1.62 : 1.0;
	const o = calcPage('50', '10', f >= click ? 1 : 0, Math.floor((W - 6) / s), {states: f > click - 10 ? {'#calc-button': 'hover'} : undefined, extraCss: `h2{display:none}${f >= click + 6 ? '#answer{background:#FFE08A;border-radius:6px}' : ''}`});
	if (!answer) {
		return (
			<div style={{position: 'relative', width: W, height: 300, background: 'white', borderRadius: 20, border: `4px solid ${colors.line}`, overflow: 'hidden', boxSizing: 'border-box'}}>
				<HtmlPage {...calcPage('50', '10', 0, 728, {extraCss: 'h2,#answer,button{display:none}main{max-width:none}'})} scale={1.45} height={300} />
				<div style={{position: 'absolute', right: 60, top: 70, fontSize: 64, fontWeight: 800}}>Total: <span style={{color: BLUE}}>?</span></div>
			</div>
		);
	}
	const r = measurePage(o, '#calc-button')!;
	const bx = 3 + (r.x + r.w / 2) * s;
	const by = CHROME.TOP + (r.y + r.h / 2) * s;
	const c = glide(f, [[4, 800, 560], [click - 4, bx, by]]);
	const sum = d * 0.36;
	return (
		<Stage>
			<SiteBrowser w={W} h={H} url="index.html" tabs={['Tumaini Farmers Co-op']} tabW={390}>
				<HtmlPage {...o} scale={s} height={H - CHROME.TOP} />
			</SiteBrowser>
			<Ripple x={bx} y={by} f={f} at={click} />
			<Cursor x={c.x} y={c.y} size={60} kind={f > click - 12 ? 'hand' : 'arrow'} />
			<Tin x={1090} y={120} label="price" value="50" w={230} o={appear(f, sum - 10)} />
			<div style={{position: 'absolute', left: 1330, top: 170, width: 100, textAlign: 'center', fontSize: 84, fontWeight: 800, color: PURPLE, opacity: appear(f, sum)}}>×</div>
			<Tin x={1440} y={120} label="kg" value="10" w={230} o={appear(f, sum)} />
			<div style={{position: 'absolute', left: 1090, top: 450, width: 580, textAlign: 'center', fontSize: 100, fontWeight: 800, color: BLUE, transform: `scale(${pop(f, fps, sum + 24)})`}}>= 500</div>
		</Stage>
	);
};

/** The red line in the Console. */
export const ConsoleError: React.FC<{w: number; fs?: number}> = ({w, fs = 32}) => (
	<div style={{width: w, boxSizing: 'border-box', background: '#FDECEA', borderTop: '2px solid #F3B8B2', borderBottom: '2px solid #F3B8B2', padding: '12px 18px', display: 'flex', gap: 14, fontFamily: mono, fontSize: fs, lineHeight: 1.3, color: '#B3261E'}}>
		<span style={{fontWeight: 800}}>⊗</span>
		<span style={{flex: 1}}>Uncaught TypeError: Cannot read properties of null (reading 'addEventListener')</span>
		<span style={{color: '#1967D2', textDecoration: 'underline', whiteSpace: 'nowrap', fontWeight: 700}}>script.js:5</span>
	</div>
);

const DeadButton: Visual = ({beatFrame: f, beats}) => {
	const r = quizReveal(lesson, beats[0].dur) + 26;
	const open = between(f, r, 1e9, 14);
	const wait = beats[0].dur * 0.1;
	const presses = [wait, wait + 24, wait + 48];
	const o: PageOpts = {html: '<button id="calc-button">Calculate</button> <p id="answer">Total: 0</p>', css: `${COOP_CSS}\nbody{padding:16px 24px}button{margin:0;display:inline-block}#answer{display:inline-block;margin:0 0 0 30px}`, width: 480, states: {'#calc-button': 'hover'}};
	return (
		<div style={{position: 'relative', width: 1700, height: 220, display: 'flex', gap: 30}}>
			<div style={{width: 700, height: 220, border: `5px solid ${colors.line}`, borderRadius: 22, overflow: 'hidden', position: 'relative', boxSizing: 'border-box', flexShrink: 0}}>
				<HtmlPage {...o} scale={1.45} height={220} />
				<Ripple x={110} y={60} f={f} at={presses} />
				<Cursor x={120} y={66} size={54} kind="hand" />
				<div style={{position: 'absolute', left: 40, top: 118, fontSize: 44, fontWeight: 800, color: colors.muted, opacity: appear(f, wait + 60)}}>click, click… nothing 🤷🏾</div>
			</div>
			<div style={{position: 'absolute', left: 730, top: 0, width: 970, height: 220, border: `5px dashed ${colors.line}`, borderRadius: 22, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 30, fontSize: 110, opacity: 1 - open}}>🔎 ❓</div>
			<div style={{flex: 1, height: 220, border: `5px solid ${colors.line}`, borderRadius: 22, overflow: 'hidden', background: 'white', boxSizing: 'border-box', opacity: open, transform: `translateY(${(1 - open) * 30}px)`}}>
				<div style={{height: 54, background: '#EFF1F3', display: 'flex', gap: 40, padding: '0 26px', alignItems: 'center', fontSize: 32, fontWeight: 700, color: colors.muted}}>
					Elements <span style={{color: '#1967D2', borderBottom: '5px solid #1967D2', height: 49, lineHeight: '49px'}}>Console</span>
				</div>
				<ConsoleError w={960} fs={33} />
			</div>
		</div>
	);
};

export const visuals = {SwitchBulb, Calculator, FindAndListen, ReadMultiplyShow, WhereItRuns, MaizeTen, DeadButton};
