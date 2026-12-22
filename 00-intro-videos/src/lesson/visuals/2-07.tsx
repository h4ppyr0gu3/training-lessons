import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {BLUE, Btn, Cursor, Dialog, Field, Ripple} from './1-13';
import {
	AskBox,
	Ball,
	Blocks,
	Bubble,
	Program,
	S,
	Spr,
	SpriteList,
	StageView,
	TinJar,
	boundsOf,
	buildState,
	clamp,
	cueClock,
	cursorAt,
	geoById,
	inOut,
	layoutScripts,
	lerp,
	quizReveal,
	withId as id,
	type Block,
	type Cat,
	type Script,
	type Step,
} from './2-05';
import {CodePanel, panelGeo, pull, railAt} from './2-06';
import lessonJson from '../../lessons/2-07.json';

const CAT = '🐈';
const ANSWER_TONE = '#4FB4DA';
const typedTo = (v: string, f: number, at: number, step = 4) => v.slice(0, Math.max(0, Math.min(v.length, Math.floor((f - at) / step) + 1)));
const caretOn = (f: number) => Math.floor(f / 8) % 2 === 0;

/* ------------------------------------------------------------------ */
/* Hook: a market stall with a scale and a price card                   */
/* ------------------------------------------------------------------ */

export const MarketScale: Visual = ({beatFrame: f}) => {
	const {fps} = useVideoConfig();
	const n = 7;
	const spots = [[-105, 0], [-35, 0], [35, 0], [105, 0], [-70, 58], [0, 58], [70, 58]];
	const landed = spots.filter((_, i) => f > 30 + i * 9 + 8).length;
	const kg = landed === n ? '2.5' : ((2.5 * landed) / n).toFixed(1);
	return (
		<div style={{position: 'relative', width: 760, height: 460}}>
			<svg width={740} height={460} style={{position: 'absolute', left: 0, top: 0}}>
				{Array.from({length: 8}).map((_, i) => (
					<path key={i} d={`M${20 + i * 87},0 h87 v44 a43.5,30 0 0 1 -87,0 Z`} fill={i % 2 ? '#FFFFFF' : '#D9482F'} stroke="#B53A24" strokeWidth={2} />
				))}
				<path d="M34,74 V440 M702,74 V440" stroke="#8A5A33" strokeWidth={14} />
				<rect x={10} y={392} width={716} height={60} rx={10} fill="#B07A47" stroke="#8A5A33" strokeWidth={4} />
				{/* scale */}
				<path d="M86,246 H414 L390,276 H110 Z" fill="#C9D0DA" stroke="#7D879B" strokeWidth={4} strokeLinejoin="round" />
				<path d="M250,276 V300" stroke="#7D879B" strokeWidth={16} />
				<path d="M150,298 H350 L376,392 H124 Z" fill="#3F5BA9" stroke="#2B417F" strokeWidth={4} strokeLinejoin="round" />
				<rect x={172} y={314} width={156} height={58} rx={10} fill="#EAF3FF" />
			</svg>
			<div style={{position: 'absolute', left: 172, top: 314, width: 156, height: 58, lineHeight: '58px', textAlign: 'center', fontSize: 42, fontWeight: 800, color: BLUE}}>{kg} kg</div>
			{spots.map(([x, y], i) => {
				const s = pop(f, fps, 30 + i * 9);
				return f < 30 + i * 9 ? null : (
					<div key={i} style={{position: 'absolute', left: 250 + x - 36, top: 178 - y - (1 - s) * 120, fontSize: 66, lineHeight: 1.1}}>🍅</div>
				);
			})}
			<div style={{position: 'absolute', left: 448, top: 196, width: 226, height: 150, background: '#FFF7D6', border: '6px solid #8A5A33', borderRadius: 14, boxSizing: 'border-box', textAlign: 'center', transform: `scale(${pop(f, fps, 100)}) rotate(-3deg)`}}>
				<div style={{fontSize: 74, fontWeight: 800, color: BLUE, lineHeight: 1.05}}>120</div>
				<div style={{fontSize: 42, fontWeight: 800}}>per kg</div>
			</div>
			<div style={{position: 'absolute', left: 448, top: 352, width: 226, textAlign: 'center', fontSize: 30, fontWeight: 700, color: colors.muted, opacity: appear(f, 116)}}>Example prices</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* The program                                                          */
/* ------------------------------------------------------------------ */

const ASK_KG = 'How many kg?';
const ASK_P = 'Price per kg?';
const mul = (a: boolean, b: boolean) => id('mul', S.op(a ? id('vkg', S.variable('kg')) : '', '*', b ? id('vprice', S.variable('price')) : ''));

/** n = how many blocks of the program are there. */
const calc = (n: number, last?: Block): Block[] => {
	const all = [
		id('flag', S.whenFlag()),
		id('ask1', S.ask(ASK_KG)),
		id('set1', S.setVar('kg', id('ans1', S.answer()))),
		id('ask2', S.ask(ASK_P)),
		id('set2', S.setVar('price', id('ans2', S.answer()))),
	].slice(0, n);
	return last ? [...all, last] : all;
};

/** A phone calculator: types a sum, then shows the result and a tick. */
export const PhoneCalc: React.FC<{x: number; y: number; w: number; sum: string; result: string; f: number; at: number}> = ({x, y, w, sum, result, f, at}) => {
	const {fps} = useVideoConfig();
	const s = appear(f, at, 14);
	if (s <= 0) return null;
	const done = f > at + 14 + sum.length * 2.4;
	return (
		<div style={{position: 'absolute', left: x, top: y + (1 - s) * 220, width: w, height: 176, borderRadius: 26, background: '#27302C', opacity: s, boxSizing: 'border-box', padding: 14, zIndex: 25}}>
			<div style={{height: '100%', borderRadius: 16, background: '#E9F1EA', padding: '6px 20px', boxSizing: 'border-box', textAlign: 'right', position: 'relative'}}>
				<div style={{position: 'absolute', left: 14, top: 36, fontSize: 70}}>📱</div>
				<div style={{fontSize: 46, fontWeight: 700, color: colors.ink, height: 62}}>{typedTo(sum, f, at + 12, 2.4)}</div>
				<div style={{fontSize: 62, fontWeight: 800, color: BLUE, lineHeight: 1.1, opacity: done ? 1 : 0}}>
					= {result} <span style={{color: colors.good, display: 'inline-block', transform: `scale(${pop(f, fps, at + 26 + sum.length * 2.4)})`}}>✓</span>
				</div>
			</div>
		</div>
	);
};

const PN = panelGeo(866, 520);

/** Beats: two tins · ask · answer into the tin · times · say the total. */
export const CalcBuild: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const D = beats[beat].dur;
	const cue = cueClock(lessonJson, '2-07/CalcBuild', beat, D);
	const FS = 35;
	const X = PN.CX + 22;
	const Y = 40;
	const LOOSE = {x: X + 20, y: 530};
	const prog = (blocks: Block[], loose?: Block): Script[] => [{x: X, y: Y, blocks}, ...(loose ? [{...LOOSE, blocks: [loose]}] : [])];

	let steps: Step[] = [];
	let clicks: {at: number; x: number; y: number}[] = [];
	let cat: Cat | null = null;
	let run = false;
	const glow: Record<string, number> = {};
	const stage: React.ReactNode[] = [];
	const extra: React.ReactNode[] = [];
	// tins in the right-hand column
	const TW = 158;
	const TX = PN.PX + (PN.W - PN.PX - TW) / 2;
	const tinY = {answer: 14, kg: 226, price: 438};
	const tinC = (k: keyof typeof tinY) => ({x: TX + TW / 2, y: tinY[k] + TW * 0.48});
	let vals: {answer: string | null; kg: string | null; price: string | null} = {answer: null, kg: null, price: null};
	let tinS = {answer: 1, kg: 1, price: 1};
	const tg = {answer: 0, kg: 0, price: 0};
	const box = {x: PN.SX + 90, y: PN.SY + PN.SW * 0.75 - 46};

	if (beat === 0) {
		cat = f > cue('make two', 0.3) ? 'variables' : null;
		const m = cue('make two', 0.3);
		const k = cue('k g', 0.5);
		const p = cue('and price', 0.6) + 8;
		const t = cue('two tins', 0.72);
		tinS = {answer: 0, kg: 0, price: 0};
		extra.push(<div key="new" style={{position: 'absolute', left: 240, top: 210, fontSize: 64, fontWeight: 800, color: '#3F5BA9', opacity: appear(f, 6) * (1 - appear(f, m - 8, 8))}}>File → New</div>);
		if (f >= m) extra.push(<div key="make" style={{position: 'absolute', left: 170, top: 70, background: '#E4E8F2', border: '4px solid #B7C2DE', borderRadius: 14, padding: '10px 28px', fontSize: 42, fontWeight: 700, transform: `scale(${pop(f, fps, m)})`}}>Make a Variable</div>);
		const second = f >= p - 4;
		const open = appear(f, m + 12, 8) * (1 - appear(f, t - 2, 8)) * (second ? appear(f, p - 4, 6) : 1);
		if (open > 0.01)
			extra.push(
				<Dialog key="dlg" x={210} y={190} w={600} h={330} title="New Variable" opacity={open} scale={0.92 + 0.08 * open}>
					<div style={{position: 'absolute', left: 34, top: 26, fontSize: 38, fontWeight: 700}}>Name:</div>
					<div style={{position: 'absolute', left: 34, top: 84, transform: 'scale(1.7)', transformOrigin: '0 0'}}>
						<Field value={second ? typedTo('price', f, p, 3) : f > k ? typedTo('kg', f, k, 4) : ''} w={312} caret={caretOn(f)} />
					</div>
					<div style={{position: 'absolute', right: 34, bottom: 22}}>
						<Btn label="OK" primary w={150} />
					</div>
				</Dialog>,
			);
		clicks = [{at: m - 4, ...railAt('variables')}, {at: m + 10, x: 350, y: 110}, {at: p - 8, x: 705, y: 475}, {at: t - 4, x: 705, y: 475}];
		([['kg', p - 6], ['price', t - 2]] as const).forEach(([n, at]) => {
			if (f < at) return;
			const g = inOut(f, Math.max(t + 26, at + 20), Math.max(t + 46, at + 40));
			const x0 = n === 'kg' ? 180 : 470;
			const w = lerp(230, TW, g);
			extra.push(<TinJar key={n} label={n} value={null} x={lerp(x0, TX, g)} y={lerp(280, tinY[n], g)} w={w} s={pop(f, fps, at)} />);
		});
		stage.push(<Spr key="c" x={-90} y={-30} size={150} emoji={CAT} flip />);
	}

	if (beat === 1) {
		const a = cue('ask:', 0.25);
		const c = cue('the cat asks', 0.56);
		const b = cue('a box opens', 0.72);
		tinS = {answer: 0, kg: 1, price: 1};
		steps = [
			pull(6, 26, 'events', prog(calc(1))),
			pull(a - 8, 34, 'sensing', prog(calc(2))),
		];
		clicks = [{at: Math.min(c - 6, a + 50), x: PN.flag.x, y: PN.flag.y + 8}];
		run = f >= c - 4;
		if (run) glow.ask1 = 1;
		stage.push(<Spr key="c" x={-90} y={-30} size={150} emoji={CAT} flip />, <Bubble key="b" x={-60} y={40} text={ASK_KG} s={f > c ? pop(f, fps, c) : 0} fs={36} />, <AskBox key="a" value="" s={f > b ? pop(f, fps, b) : 0} caret={caretOn(f)} />);
	}

	if (beat === 2) {
		const ty = cue('whatever', 0) + 6;
		const inA = cue('goes into', 0.12);
		const tin = cue('a special tin', 0.18);
		const cp = cue('we copy', 0.32);
		const s1 = cue('set k g', 0.48);
		const a2 = cue('then ask', 0.62);
		const s2 = cue('and set price', 0.83);
		tinS = {answer: f >= tin - 6 ? pop(f, fps, tin - 6) : 0, kg: 1, price: 1};
		steps = [
			{at: -99, scripts: prog(calc(2))},
			pull(cp, Math.max(24, s1 - cp + 8), 'variables', prog(calc(3))),
			pull(a2, 24, 'sensing', prog(calc(4))),
			pull(s2 - 8, 26, 'variables', prog(calc(5))),
		];
		clicks = [{at: -5, x: 640, y: 470}];
		const phase2 = f >= a2 + 14;
		// first value: box -> answer -> kg
		const p1 = inOut(f, tin, tin + 24);
		const q1 = inOut(f, s1 + 6, s1 + 30);
		// second value
		const ty2 = a2 + 28;
		const go2 = Math.max(ty2 + 14, s2 - 22);
		const p2 = inOut(f, go2, go2 + 20);
		const q2 = inOut(f, s2 + 16, s2 + 36);
		vals = {answer: p2 >= 1 ? '120' : p1 >= 1 ? '2.5' : null, kg: q1 >= 1 ? '2.5' : null, price: q2 >= 1 ? '120' : null};
		const A = tinC('answer');
		const fly = (v: string, t: number, from: {x: number; y: number}, to: {x: number; y: number}, bow: number) =>
			t > 0 && t < 1 ? <Ball key={`${v}${from.y}`} v={v} r={42} x={lerp(from.x, to.x, t) - Math.sin(t * Math.PI) * bow} y={lerp(from.y, to.y, t)} /> : null;
		extra.push(fly('2.5', p1, box, A, 0), fly('2.5', q1, A, tinC('kg'), 90), fly('120', p2, box, A, 0), fly('120', q2, A, tinC('price'), 90));
		if (p1 > 0 && p1 < 1) tg.answer = 1;
		if (q1 > 0 && f < s1 + 40) (tg.kg = 1), (glow.set1 = 1), (glow.ans1 = 1);
		if (p2 > 0 && p2 < 1) tg.answer = 1;
		if (q2 > 0) (tg.price = 1), (glow.set2 = 1), (glow.ans2 = 1);
		if (!phase2 && f < tin) glow.ask1 = 1;
		if (phase2 && f < s2 - 8 && f > a2 + 26) glow.ask2 = 1;
		const boxOn = !phase2 ? f < tin + 4 : f < go2 + 4;
		stage.push(
			<Spr key="c" x={-90} y={-30} size={150} emoji={CAT} flip />,
			<Bubble key="b" x={-60} y={40} text={phase2 ? ASK_P : ASK_KG} s={boxOn ? (phase2 ? pop(f, fps, a2 + 14) : 1) : 0} fs={36} />,
			<AskBox key="a" value={phase2 ? (f > ty2 ? typedTo('120', f, ty2) : '') : f > ty ? typedTo('2.5', f, ty, 5) : ''} s={boxOn ? (phase2 ? pop(f, fps, a2 + 18) : 1) : 0} caret={caretOn(f)} />,
		);
		void inA;
		run = true;
	}

	if (beat === 3) {
		vals = {answer: '120', kg: '2.5', price: '120'};
		const a = 4;
		const b = cue('k g times', 0.42);
		const c = cue('times price', 0.52);
		const d = cue('the star', 0.7);
		steps = [
			{at: -99, scripts: prog(calc(5))},
			pull(a, 30, 'operators', prog(calc(5), mul(false, false))),
			pull(Math.min(b - 6, 56), 20, 'variables', prog(calc(5), mul(true, false))),
			pull(c, 18, 'variables', prog(calc(5), mul(true, true))),
		];
		clicks = [{at: -5, x: 640, y: 470}];
		const geos = layoutScripts(steps[3].scripts, FS);
		const g = geoById(geos, 'mul')!;
		const gk = geoById(geos, 'vkg')!;
		const gp = geoById(geos, 'vprice')!;
		const t = inOut(f, c + 20, c + 44);
		const merge = inOut(f, Math.max(d, c + 46), Math.max(d, c + 46) + 14);
		const out = Math.max(d, c + 46) + 12;
		const fly = (from: {x: number; y: number}, to: {x: number; w: number}, v: string) => {
			const tx = lerp(to.x + to.w / 2, g.x + g.w / 2, merge);
			return t > 0 && f < out ? <Ball key={v} v={v} r={40} x={lerp(from.x, tx, t)} y={lerp(from.y, g.y - 48, t)} /> : null;
		};
		extra.push(fly(tinC('kg'), gk, '2.5'), fly(tinC('price'), gp, '120'));
		if (t > 0 && t < 1) (tg.kg = 1), (tg.price = 1);
		if (f > c + 18) glow.mul = 1;
		if (f >= out) {
			const s = pop(f, fps, out);
			extra.push(
				<div key="eq" style={{position: 'absolute', left: g.x + g.w + 20, top: g.y - 16, display: 'flex', alignItems: 'center', gap: 16, transform: `scale(${s})`, transformOrigin: '0 50%', fontSize: 64, fontWeight: 800, color: colors.ink, zIndex: 26}}>
					→ <span style={{background: BLUE, color: 'white', borderRadius: 50, padding: '4px 34px'}}>300</span>
				</div>,
			);
			extra.push(<div key="star" style={{position: 'absolute', left: g.x, top: g.y - 78, fontSize: 48, fontWeight: 800, color: '#2F8C38', opacity: s, whiteSpace: 'nowrap'}}>* means ×</div>);
		}
		stage.push(<Spr key="c" x={-90} y={-30} size={150} emoji={CAT} flip />, <Spr key="t" x={20} y={90} size={120} emoji="💭" scale={pop(f, fps, 10)} />);
	}

	if (beat === 4) {
		const s0 = 2;
		const j0 = cue('join', 0.13);
		const t0 = cue('total colon', 0.17);
		const n0 = cue('and the answer', 0.25);
		const fl = cue('click the green', 0.35) + 16;
		const v1 = cue('two point five', 0.53);
		const v2 = cue('one hundred and twenty', 0.68);
		const say = cue('total: three', 0.88) - 8;
		const loose = mul(true, true);
		steps = [
			{at: -99, scripts: prog(calc(5), loose)},
			pull(s0, 22, 'looks', prog(calc(5, id('say', S.say('Hello!'))), loose)),
			pull(Math.max(j0 - 6, s0 + 24), 16, 'operators', prog(calc(5, id('say', S.say(id('join', S.join('apple ', 'banana'))))), loose)),
			{at: Math.max(t0 + 2, s0 + 42), len: 8, scripts: prog(calc(5, id('say', S.say(id('join', S.join('Total: ', 'banana'))))), loose)},
			{at: Math.max(n0, s0 + 52), len: 24, scripts: prog(calc(5, id('say', S.say(id('join', S.join('Total: ', loose))))))},
		];
		clicks = [{at: -5, x: 640, y: 470}, {at: fl, x: PN.flag.x, y: PN.flag.y + 8}];
		run = f >= fl;
		const pr = f > v2 - 14;
		const inA1 = inOut(f, v1 + 18, v1 + 30);
		const inA2 = inOut(f, v2 + 18, v2 + 30);
		if (!run) vals = {answer: '120', kg: '2.5', price: '120'};
		// the tins keep their old values until they are set again
		else vals = {answer: inA2 >= 1 ? '120' : inA1 >= 1 ? '2.5' : '120', kg: '2.5', price: '120'};
		([['2.5', v1, 'kg'], ['120', v2, 'price']] as const).forEach(([v, at, k]) => {
			const p = inOut(f, at + 18, at + 30);
			const q = inOut(f, at + 31, at + 44);
			const A = tinC('answer');
			const T = tinC(k);
			if (p > 0 && p < 1) extra.push(<Ball key={`p${v}`} v={v} r={42} x={lerp(box.x, A.x, p)} y={lerp(box.y, A.y, p)} />);
			if (q > 0 && q < 1) extra.push(<Ball key={`q${v}`} v={v} r={42} x={A.x - Math.sin(q * Math.PI) * 90} y={lerp(A.y, T.y, q)} />);
			if (f > at + 40 && f < at + 56) tg[k] = 1;
		});
		if (run) {
			if (f < v1 + 18) glow.ask1 = 1;
			else if (f < v2 - 14) glow.set1 = 1;
			else if (f < v2 + 18) glow.ask2 = 1;
			else if (f < say) glow.set2 = 1;
			else glow.say = 1;
		}
		const told = f >= say;
		stage.push(
			<Spr key="c" x={-90} y={-30} size={150} emoji={CAT} flip />,
			<Bubble key="q" x={-60} y={40} text={pr ? ASK_P : ASK_KG} s={run && !told && !(f > v1 + 20 && !pr) && f < v2 + 20 ? pop(f, fps, pr ? v2 - 14 : fl + 4) : 0} fs={36} />,
			<AskBox key="a" value={pr ? (f > v2 ? typedTo('120', f, v2) : '') : f > v1 ? typedTo('2.5', f, v1) : ''} s={run && !told && !(f > v1 + 20 && !pr) && f < v2 + 20 ? pop(f, fps, pr ? v2 - 12 : fl + 6) : 0} caret={caretOn(f)} />,
			<Bubble key="t" x={-60} y={40} text={<>Total: <span style={{color: BLUE}}>300</span></>} s={told ? pop(f, fps, say) : 0} fs={46} />,
		);
		extra.push(<PhoneCalc key="pc" x={PN.SX} y={PN.LY} w={PN.SW} sum="2.5 × 120" result="300" f={f} at={v2 + 34} />);
	}

	const st = buildState(f, steps, FS);
	const cur = cursorAt(f, steps, FS, clicks);
	return (
		<CodePanel g={PN} cat={st.cat ?? cat} owner="🐈 Cat" run={run}>
			<StageView x={PN.SX} y={PN.SY} w={PN.SW}>{stage}</StageView>
			<SpriteList x={PN.SX} y={PN.LY + 16} w={PN.SW} h={140} tiles={[{name: 'Cat', art: CAT}]} />
			{(['answer', 'kg', 'price'] as const).map((k) =>
				tinS[k] > 0 ? <TinJar key={k} x={TX} y={tinY[k]} w={TW} label={k} value={vals[k]} glow={tg[k]} s={tinS[k]} tone={k === 'answer' ? ANSWER_TONE : undefined} /> : null,
			)}
			<Blocks f={f} steps={steps} fs={FS} glow={glow} />
			{extra}
			{clicks.filter((c) => c.at > 0).map((c, i) => (
				<Ripple key={i} x={c.x} y={c.y} f={f} at={c.at} />
			))}
			<Cursor x={cur.x} y={cur.y} size={50} kind="hand" />
		</CodePanel>
	);
};

/* ------------------------------------------------------------------ */
/* Ask -> Think -> Tell, then save                                      */
/* ------------------------------------------------------------------ */

export const AskThinkTell: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = cueClock(lessonJson, '2-07/AskThinkTell', beat, beats[beat].dur);
	const t = [cue('ask,', 0) + 2, cue('think,', 0.05) + 6, cue('tell.', 0.1) + 12];
	const every = cue('every useful', 0.15);
	const save = cue('save it', 0.52);
	const next = cue('next week', 0.64);
	const up = inOut(f, save - 14, save + 4);
	const cards = [
		{icon: '❓', name: 'Ask', block: S.ask(ASK_KG)},
		{icon: '💭', name: 'Think', block: S.op(S.variable('kg'), '*', S.variable('price'))},
		{icon: '💬', name: 'Tell', block: S.say(S.join('Total: ', '300'))},
	];
	const on = f > every ? Math.floor((f - every) / 16) % 3 : -1;
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			{cards.map((c, i) => {
				const s = f < t[i] ? 0 : pop(f, fps, t[i]);
				const fs = 29;
				const g = layoutScripts([{x: 0, y: 0, blocks: [c.block]}], fs);
				const b = boundsOf(g);
				return (
					<React.Fragment key={c.name}>
						<div style={{position: 'absolute', left: i * 600, top: lerp(120, 0, up), width: 500, height: 360, borderRadius: 34, background: 'white', border: `6px solid ${topic.accent}`, boxSizing: 'border-box', transform: `scale(${s * (on === i && f < save - 14 ? 1.05 : 1)})`, boxShadow: `0 14px 0 ${topic.soft}`}}>
							<div style={{textAlign: 'center', fontSize: 110, lineHeight: 1.25}}>{c.icon}</div>
							<div style={{textAlign: 'center', fontSize: 68, fontWeight: 800, color: topic.accent, lineHeight: 1.1}}>{c.name}</div>
							<div style={{position: 'absolute', left: (488 - b.w) / 2, top: 292 - b.h / 2}}>
								<Program scripts={[{x: 0, y: 0, blocks: [c.block]}]} fs={fs} />
							</div>
						</div>
						{i < 2 ? (
							<svg width={90} height={70} style={{position: 'absolute', left: i * 600 + 505, top: lerp(120, 0, up) + 145, opacity: appear(f, t[i + 1] - 6, 8)}}>
								<path d="M6,35 H58" stroke={topic.accent} strokeWidth={16} strokeLinecap="round" />
								<path d="M52,8 L84,35 L52,62 Z" fill={topic.accent} />
							</svg>
						) : null}
					</React.Fragment>
				);
			})}
			<div style={{position: 'absolute', left: 0, top: 412, width: 1100, height: 190, borderRadius: 28, background: 'white', border: '5px solid #B7C2DE', boxSizing: 'border-box', padding: '20px 30px', opacity: appear(f, save), transform: `translateY(${(1 - appear(f, save)) * 60}px)`}}>
				<div style={{fontSize: 44, fontWeight: 800}}>File → Save to your computer</div>
				<div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 12, fontSize: 38, fontWeight: 700}}>
					<span style={{whiteSpace: 'nowrap'}}>📁 Scratch-Projects →</span>
					<span style={{fontFamily: mono, color: BLUE, fontSize: 40, whiteSpace: 'nowrap'}}>{typedTo('group-name-market-calculator', f, save + 12, 1.6)}</span>
				</div>
			</div>
			<div style={{position: 'absolute', left: 1130, top: 412, width: 570, height: 190, borderRadius: 28, background: '#1E2420', color: 'white', boxSizing: 'border-box', padding: '22px 30px', display: 'flex', alignItems: 'center', gap: 24, transform: `scale(${f < next ? 0 : pop(f, fps, next)})`}}>
				<span style={{fontSize: 96}}>🐍</span>
				<div>
					<div style={{fontSize: 40, fontWeight: 700, color: '#AEB8B1'}}>Next week</div>
					<div style={{fontSize: 60, fontWeight: 800}}>Python</div>
				</div>
			</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* The answer to the try-it                                             */
/* ------------------------------------------------------------------ */

export const RunAgain: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cueClock(lessonJson, '2-07/RunAgain', beat, beats[beat].dur);
	const a = cue('four', 0.06);
	const b = cue('fifty', 0.18) + 10;
	const say = cue('total:', 0.45);
	const calcAt = cue('the phone', 0.68) - 20;
	const second = f > a + 18;
	const told = f >= say;
	const k = inOut(f, a + 10, a + 26);
	const p = inOut(f, b + 12, b + 28);
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			<StageView x={0} y={0} w={840}>
				<Spr x={-110} y={-25} size={160} emoji={CAT} flip />
				<Bubble x={-75} y={48} text={second ? ASK_P : ASK_KG} s={told || f > b + 20 ? 0 : second ? pop(f, fps, a + 18) : 1} fs={34} />
				<AskBox value={second ? (f > b ? typedTo('50', f, b) : '') : f > a ? '4' : ''} s={told || f > b + 20 ? 0 : 1} caret={caretOn(f)} />
				<Bubble x={-75} y={48} text={<>Total: <span style={{color: BLUE}}>200</span></>} s={told ? pop(f, fps, say) : 0} fs={50} />
			</StageView>
			<TinJar x={950} y={40} w={270} label="kg" value={k >= 1 ? '4' : null} glow={k > 0 && k < 1 ? 1 : 0} />
			<div style={{position: 'absolute', left: 1240, top: 120, width: 100, textAlign: 'center', fontSize: 110, fontWeight: 800, color: '#2F8C38', transform: `scale(${f > p ? pop(f, fps, b + 28) : 0})`}}>×</div>
			<TinJar x={1360} y={40} w={270} label="price" value={p >= 1 ? '50' : null} glow={p > 0 && p < 1 ? 1 : 0} />
			{k > 0 && k < 1 ? <Ball v="4" r={48} x={lerp(170, 1085, k)} y={lerp(560, 170, k)} /> : null}
			{p > 0 && p < 1 ? <Ball v="50" r={48} x={lerp(170, 1495, p)} y={lerp(560, 170, p)} /> : null}
			<PhoneCalc x={950} y={430} w={680} sum="4 × 50" result="200" f={f} at={calcAt} />
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* Quiz: the next answer pushes the first one out of the answer tin     */
/* ------------------------------------------------------------------ */

export const AnswerQuiz: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const r = quizReveal(lessonJson, beats[0].dur);
	const go = r + 14;
	const drop = inOut(f, go, go + 20);
	const push = interpolate(f, [go + 16, go + 50], [0, 1], clamp);
	const after = f >= go + 16;
	return (
		<div style={{position: 'relative', height: 240}}>
			<div style={{position: 'absolute', left: 40, top: 84, background: 'white', border: '4px solid #B8C0D4', borderRadius: 24, padding: '10px 26px', fontSize: 46, fontWeight: 700, color: '#4A3420', transform: `scale(${pop(f, fps, 16)})`, whiteSpace: 'nowrap'}}>
				🐈 {ASK_P}
			</div>
			<div style={{position: 'absolute', left: 508, top: 70, fontSize: 80, fontWeight: 800, color: colors.muted}}>→</div>
			<TinJar x={640} y={20} w={190} label="answer" value={after ? (drop >= 1 ? '120' : null) : '2.5'} vs={drop >= 1 ? 1 + Math.max(0, 1 - (f - go - 20) / 12) * 0.4 : 1} tone={ANSWER_TONE} glow={after && f < go + 50 ? 1 : 0} />
			{f >= go && drop < 1 ? <Ball v="120" r={40} x={lerp(480, 735, drop)} y={lerp(110, 105, drop) - Math.sin(drop * Math.PI) * 50} /> : null}
			{after && push < 1 ? (
				<div style={{position: 'absolute', left: 0, top: 0, opacity: 1 - push * push}}>
					<Ball v="2.5" r={40} x={735 + push * 190} y={110 - Math.sin(push * Math.PI) * 70 + push * 90} />
				</div>
			) : null}
			<TinJar x={1130} y={20} w={190} label="kg" value="2.5" glow={f > go + 44 ? 1 : 0} />
			<div style={{position: 'absolute', left: 1345, top: 82, fontSize: 48, fontWeight: 800, color: colors.good, transform: `scale(${f > go + 48 ? pop(f, fps, go + 48) : 0})`, transformOrigin: '0 50%', whiteSpace: 'nowrap'}}>✓ kept</div>
		</div>
	);
};

export const visuals = {MarketScale, CalcBuild, AskThinkTell, RunAgain, AnswerQuiz};
