import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import lesson from '../../lessons/11-10.json';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {BLUE, GrowthChart, StepCounter, fmt, linear, tween} from './11-01';
import {CodeView, ShellPanel, Values, codeMetrics} from './2-13';
import {hookCue, quizRevealAt, timeline} from './4-01';

/*
 * Lesson 11.10 "The exponential trap". Pieces to reuse (import from './11-10'):
 *   fibTree(n)     every call of naive fib(n): depth, x place, parent, order of calling
 *   FibTreeView    draws it; per call: shown 0..1, tint, fade. Works for any small n
 *   QueueRow       people in a queue at the borehole with speech bubbles
 */

const W = 1700;
const H = 640;
const ORANGE = '#F2994A';
const YELLOW = '#F7D44C';

/* ------------------------------ call tree ---------------------------- */

export type Call = {id: number; n: number; depth: number; x: number; parent: number; /** answers written down already when this call starts */ hit: boolean; /** below a call that the memo answers */ cut: boolean};
export const fibTree = (n: number) => {
	const calls: Call[] = [];
	let leaf = 0;
	const known = new Set<number>();
	const go = (k: number, depth: number, parent: number, cut: boolean): Call => {
		const c: Call = {id: calls.length, n: k, depth, x: 0, parent, hit: !cut && known.has(k), cut};
		calls.push(c);
		if (k < 2) {
			c.x = leaf++;
		} else {
			const a = go(k - 1, depth + 1, c.id, cut || c.hit);
			const b = go(k - 2, depth + 1, c.id, cut || c.hit);
			c.x = (a.x + b.x) / 2;
		}
		if (!cut) known.add(k);
		return c;
	};
	go(n, 0, -1, false);
	return {calls, leaves: leaf, levels: Math.max(...calls.map((c) => c.depth)) + 1};
};

export const FibTreeView: React.FC<{
	n: number; w: number; h: number;
	shown?: (c: Call) => number;
	fill?: (c: Call) => string | undefined;
	fade?: (c: Call) => number;
	scale?: (c: Call) => number;
	/** box height; the width follows. short = only the number, in a circle */
	box?: number; short?: boolean;
}> = ({n, w, h, shown = () => 1, fill, fade = () => 1, scale = () => 1, box = 66, short}) => {
	const topic = useTopic();
	const {calls, leaves, levels} = fibTree(n);
	const bw = short ? box : box * 2.05;
	const X = (c: Call) => bw / 2 + 4 + (leaves > 1 ? (c.x / (leaves - 1)) * (w - bw - 8) : 0);
	const Y = (c: Call) => box / 2 + 4 + (c.depth / (levels - 1)) * (h - box - 12);
	return (
		<div style={{position: 'relative', width: w, height: h}}>
			<svg width={w} height={h} style={{position: 'absolute', overflow: 'visible'}}>
				{calls.map((c) => {
					const s = shown(c);
					if (c.parent < 0 || s <= 0) return null;
					const q = calls[c.parent];
					const t = Math.min(1, s * 1.5);
					return <line key={c.id} x1={X(q)} y1={Y(q)} x2={X(q) + (X(c) - X(q)) * t} y2={Y(q) + (Y(c) - Y(q)) * t} stroke={colors.muted} strokeWidth={5} opacity={fade(c)} />;
				})}
			</svg>
			{calls.map((c) => {
				const s = shown(c);
				if (s <= 0) return null;
				const f = fill?.(c);
				return (
					<div key={c.id} style={{position: 'absolute', left: X(c) - bw / 2, top: Y(c) - box / 2, width: bw, height: box, boxSizing: 'border-box', borderRadius: short ? box : box * 0.28, background: f ?? 'white', border: `4px solid ${f ? colors.ink : topic.accent}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontWeight: 700, fontSize: short ? box * 0.72 : box * 0.53, opacity: fade(c) * Math.min(1, s * 2), transform: `scale(${(0.6 + 0.4 * s) * scale(c)})`}}>
						{short ? c.n : <>fib(<span style={{color: BLUE}}>{c.n}</span>)</>}
					</div>
				);
			})}
		</div>
	);
};

/* ------------------------------- queue -------------------------------- */

/** Bubble with a tail pointing down. */
const Bubble: React.FC<{x: number; y: number; s: number; children: React.ReactNode; tone?: 'ask' | 'say'; size?: number}> = ({x, y, s, children, tone = 'ask', size = 40}) => (
	<div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -100%) scale(${s})`, transformOrigin: '50% 100%', opacity: Math.min(1, Math.max(0, s * 2)), zIndex: 6}}>
		<div style={{background: tone === 'ask' ? 'white' : BLUE, color: tone === 'ask' ? colors.ink : 'white', border: `5px solid ${BLUE}`, borderRadius: 26, padding: '6px 22px', fontSize: size, fontWeight: 800, whiteSpace: 'nowrap', textAlign: 'center', lineHeight: 1.2}}>{children}</div>
		<div style={{width: 0, height: 0, margin: '-2px auto 0', borderLeft: '14px solid transparent', borderRight: '14px solid transparent', borderTop: `20px solid ${BLUE}`}} />
	</div>
);

const Pump: React.FC<{size?: number}> = ({size = 200}) => (
	<svg width={size} height={size * 1.15} viewBox="0 0 200 230" style={{overflow: 'visible', display: 'block'}}>
		<rect x={20} y={206} width={160} height={22} rx={8} fill="#A8A29A" />
		<rect x={80} y={70} width={40} height={140} rx={8} fill="#2F7F86" />
		<rect x={70} y={56} width={60} height={26} rx={8} fill="#23646A" />
		<path d="M100 60 L186 22" stroke="#23646A" strokeWidth={14} strokeLinecap="round" />
		<path d="M82 112 H40 V140" fill="none" stroke="#2F7F86" strokeWidth={18} />
		<path d="M20 164 H64 L58 206 H26 Z" fill="#E0B43A" stroke="#A8801B" strokeWidth={4} />
		<path d="M40 144 q-7 12 0 16 q7 -4 0 -16" fill="#4AA3DF" />
	</svg>
);

/** People from the front (left, at the pump) to you (right, at the back). */
const PEOPLE = [{e: '👨🏿', n: 'front'}, {e: '👩🏾', n: ''}, {e: '👴🏾', n: ''}, {e: '👩🏿‍🦱', n: ''}, {e: '🧑🏾', n: 'you'}];

const Person: React.FC<{e: string; size: number; hot?: number; tone?: string}> = ({e, size, hot = 0, tone = YELLOW}) => (
	<div style={{position: 'relative', width: size, height: size * 1.55}}>
		<div style={{position: 'absolute', left: -size * 0.12, right: -size * 0.12, top: -size * 0.08, bottom: 0, borderRadius: size * 0.4, background: tone, opacity: hot * 0.85}} />
		<svg width={size} height={size * 0.75} viewBox="0 0 100 75" style={{position: 'absolute', left: 0, bottom: 0}}><path d="M12 75 Q10 8 50 8 Q90 8 88 75 Z" fill="#B4532A" /><path d="M12 75 Q12 50 18 36 L82 36 Q88 50 88 75 Z" fill="#E0A93F" opacity={0.45} /></svg>
		<div style={{position: 'absolute', left: 0, right: 0, top: 0, textAlign: 'center', fontSize: size * 0.8, lineHeight: 1.15}}>{e}</div>
	</div>
);

const BoreholeHook: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = hookCue(lesson)(beats);
	const see = c('You can only see');
	const ask = c('How can you');
	return (
		<div style={{position: 'relative', width: 760, height: 460}}>
			<div style={{position: 'absolute', left: 0, right: 0, bottom: 20, height: 14, borderRadius: 7, background: '#C9A56B'}} />
			<div style={{position: 'absolute', left: 0, bottom: 28}}><Pump size={170} /></div>
			{PEOPLE.map((p, i) => {
				const hid = i < 3 ? tween(f, see, see + 16) : 0;
				return (
					<div key={i} style={{position: 'absolute', left: 190 + i * 112, bottom: 30, transform: `scale(${pop(f, fps, 4 + (4 - i) * 5)})`, transformOrigin: '50% 100%', filter: hid ? `brightness(${1 - 0.55 * hid}) grayscale(${hid})` : undefined, opacity: 1 - 0.55 * hid}}>
						<Person e={p.e} size={104} hot={i === 4 ? 1 : i === 3 ? tween(f, see, see + 16) : 0} tone={i === 4 ? '#BFD7F2' : YELLOW} />
					</div>
				);
			})}
			<div style={{position: 'absolute', left: 638, bottom: -30, width: 104, textAlign: 'center', fontSize: 40, fontWeight: 800, color: BLUE}}>you</div>
			<Bubble x={622} y={252} s={pop(f, fps, ask)} size={46}>How many?</Bubble>
		</div>
	);
};

const RECURSION = [
	'def people_in_front(queue):',
	'    if len(queue) == 0:     # nobody in front of me',
	'        return 0',
	'    return 1 + people_in_front(queue[1:])   # 1 + "ask the next person"',
];

const QueueChain: Visual = (p) => {
	const {fps} = useVideoConfig();
	const {F, at, start} = timeline(lesson, '11-10/QueueChain')(p);
	const s1 = start(1);
	const small = p.beat === 0 ? 0 : tween(F, s1, s1 + 22);
	const X = (i: number) => 440 + i * 285;
	// questions: you (4) ask 3, 3 asks 2, 2 asks 1, 1 asks 0
	const askAt = [at(0, 'You ask'), at(0, 'She asks'), at(0, 'And so on'), at(0, 'And so on') + 22];
	const zero = at(0, 'She says');
	const back = at(0, 'Then the answers') + 14;
	const words = ['one', 'two', 'three', 'four'].map((w) => at(0, w === 'one' ? 'one, two' : w));
	const seesNobody = at(0, 'The person at the front');
	const asked = askAt.filter((a) => F >= a).length;
	const answers = words.filter((a) => F >= a).length;
	const S = 170;
	const Cy = 640;
	const stop2 = p.beat === 1 ? at(1, 'The person at the front') : 1e9;
	const without = p.beat === 1 ? at(1, 'Without it') : 1e9;
	const same = p.beat === 1 ? at(1, 'Each person') : 1e9;
	const calls = p.beat === 1 ? at(1, 'calls itself') : 1e9;
	const hotRow = F >= stop2 ? 1 : F >= calls ? 3 : null;
	const {lh, bar, pad} = codeMetrics(40);
	const ch = bar + pad * 2 + 4 * lh;
	return (
		<div style={{position: 'relative', width: W, height: H}}>
			<div style={{position: 'absolute', left: 0, top: 0, width: W, height: Cy, transform: `translateY(${-small * 8}px) scale(${1 - 0.47 * small})`, transformOrigin: '50% 0'}}>
				<div style={{position: 'absolute', left: 60, right: 20, top: 516, height: 16, borderRadius: 8, background: '#C9A56B'}} />
				<div style={{position: 'absolute', left: 90, top: 270}}><Pump size={214} /></div>
				{PEOPLE.map((q, i) => {
					const speaking = p.beat === 0 && ((asked > 0 && 4 - i === asked - 1 && F < zero) || (F >= zero && answers === 0 && i === 0) || (answers > 0 && i === answers));
					const wave = p.beat === 1 && F >= same && F < calls ? Math.max(0, Math.sin(((F - same) / 10 - (4 - i)) * 1.1)) : 0;
					const hot = speaking ? 1 : wave || (i === 0 && F >= stop2 ? 1 : 0);
					return (
						<React.Fragment key={i}>
							<div style={{position: 'absolute', left: X(i) - S / 2, top: 260, transform: `scale(${pop(F, fps, 2 + i * 3)})`, transformOrigin: '50% 100%'}}><Person e={q.e} size={S} hot={hot} tone={i === 0 && F >= stop2 ? '#F5B7AE' : YELLOW} /></div>
							{q.n ? <div style={{position: 'absolute', left: X(i) - 90, width: 180, top: 536, textAlign: 'center', fontSize: 50 + 22 * small, fontWeight: 800, color: BLUE}}>{q.n}</div> : null}
							{/* the answer each one gives stays on a badge */}
							{F >= (i === 0 ? zero : words[i - 1]) ? <Bubble x={X(i)} y={236} s={pop(F, fps, i === 0 ? zero : words[i - 1])} tone="say" size={76}>{i}</Bubble> : null}
						</React.Fragment>
					);
				})}
				{/* questions hop forward */}
				{askAt.map((a, k) => {
					const i = 4 - k;
					const gone = F >= (i === 4 ? words[3] : words[i - 1]) - 2;
					return F >= a && !gone ? <Bubble key={k} x={X(i) - (i === 4 && k === asked - 1 ? 90 : 0)} y={236} s={pop(F, fps, a) * (k < asked - 1 ? 0.62 : 1)} size={k === 0 ? 46 : 56}>{k === 0 && asked <= 1 ? <>How many are<br />in front of you?</> : '?'}</Bubble> : null;
				})}
				{askAt.map((a, k) => {
					const q = tween(F, a + 4, a + 20);
					const i = 4 - k;
					return q > 0 && F < back ? <svg key={k} width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}><path d={`M ${X(i) - 95} 330 h ${-95 * q}`} stroke={BLUE} strokeWidth={10} strokeLinecap="round" /><path d={`M ${X(i) - 95 - 95 * q - 16} 330 l 22 -15 v 30 Z`} fill={BLUE} opacity={q} /></svg> : null;
				})}
				{words.map((a, k) => {
					const q = tween(F, a - 12, a + 2);
					return q > 0 ? <svg key={k} width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}><path d={`M ${X(k) + 95} 330 h ${90 * q}`} stroke={colors.good} strokeWidth={10} strokeLinecap="round" /><path d={`M ${X(k) + 95 + 90 * q + 16} 330 l -22 -15 v 30 Z`} fill={colors.good} opacity={q} /><text x={X(k) + 143} y={308} textAnchor="middle" fontSize={44} fontWeight={800} fill={colors.good} opacity={q * (1 - small)}>+1</text></svg> : null;
				})}
				{F >= seesNobody && F < zero ? <Bubble x={X(0)} y={236} s={pop(F, fps, seesNobody)} size={46}>nobody! 👀</Bubble> : null}
				{F >= without ? [0, 1, 2, 3].map((k) => {
					const a = without + 10 + k * 9;
					return <div key={k} style={{position: 'absolute', left: X(0) - 260 - k * 170, top: 150, fontSize: 110, fontWeight: 800, color: colors.bad, transform: `scale(${pop(F, fps, a)})`}}>?</div>;
				}) : null}
			</div>
			{small > 0 ? (
				<div style={{position: 'absolute', left: 0, top: H - ch - 4, opacity: small}}>
					<CodeView rows={RECURSION.map((t) => ({t}))} width={W} height={ch} size={40} title="recursion_basics.py" current={hotRow} currentRows={hotRow === 1 ? 2 : 1} tone={hotRow === 1 ? 'bad' : 'now'} />
					<div style={{position: 'absolute', right: 26, top: bar + pad + lh * 0.55, background: colors.bad, color: 'white', borderRadius: 16, padding: '4px 22px', fontSize: 44, fontWeight: 800, transform: `scale(${pop(F, fps, stop2)})`}}>✋ stopping rule</div>
					<div style={{position: 'absolute', right: 26, top: 8, background: '#D98E04', color: 'white', borderRadius: 14, padding: '0 20px', fontSize: 38, fontWeight: 800, transform: `scale(${pop(F, fps, at(1, 'is called recursion'))})`}}>recursion: it calls itself</div>
				</div>
			) : null}
		</div>
	);
};

/* ---------------------------- Fibonacci numbers ----------------------- */

const FIB = [0, 1, 1, 2, 3, 5, 8, 13];
const FIB_CODE = ['def fib(n):', '    if n < 2:', '        return n', '    return fib(n - 1) + fib(n - 2)'];
const FibNumbers: Visual = (p) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const {F, at} = timeline(lesson, '11-10/FibNumbers')(p);
	const cues = [at(0, 'Zero, one'), at(0, 'one, one'), at(0, 'one, two'), at(0, 'two, three'), at(0, 'three, five'), at(0, 'five, eight'), at(0, 'eight, thirteen'), at(0, 'thirteen.')];
	const code = at(0, 'Here is a short');
	const c1 = at(0, 'is fib of n minus one');
	const c2 = at(0, 'plus fib of n minus two');
	const S = 160;
	const X = (i: number) => 58 + i * 206;
	const now = cues.filter((c) => F >= c).length - 1;
	const m = codeMetrics(46);
	const row = m.bar + m.pad + 3 * m.lh;
	return (
		<div style={{position: 'relative', width: W, height: H}}>
			{FIB.map((v, i) => {
				const s = pop(F, fps, cues[i]);
				const used = i === now - 1 || i === now - 2;
				return (
					<React.Fragment key={i}>
						<div style={{position: 'absolute', left: X(i), top: 120, width: S, height: S, boxSizing: 'border-box', borderRadius: 34, border: `6px dashed ${colors.line}`}} />
						<div style={{position: 'absolute', left: X(i), top: 120, width: S, height: S, boxSizing: 'border-box', borderRadius: 34, background: i === now && F < code ? '#FCE9A8' : used && now > 1 && F < code ? topic.soft : 'white', border: `6px solid ${topic.accent}`, fontSize: 92, fontWeight: 800, color: BLUE, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${s})`}}>{v}</div>
						{i >= 2 ? (
							<svg width={W} height={130} style={{position: 'absolute', left: 0, top: 0, opacity: i === now && F < code ? 1 : 0}}>
								{[i - 2, i - 1].map((k) => {
									const x1 = X(k) + S / 2;
									const x2 = X(i) + S / 2 - 10 + (k === i - 1 ? -14 : 6);
									const q = tween(F, cues[i] - 6, cues[i] + 6);
									return <path key={k} d={`M ${x1} 114 Q ${(x1 + x2) / 2} ${k === i - 2 ? -30 : 34} ${x2} 108`} fill="none" stroke={topic.accent} strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - q} />;
								})}
							</svg>
						) : null}
					</React.Fragment>
				);
			})}
			{now >= 2 && F < code ? <div style={{position: 'absolute', left: 0, right: 0, top: 400, textAlign: 'center', fontSize: 110, fontWeight: 800, color: BLUE}}>{FIB[now - 2]} <span style={{color: colors.ink}}>+</span> {FIB[now - 1]} <span style={{color: colors.ink}}>=</span> {FIB[now]}</div> : null}
			{F < cues[0] ? <div style={{position: 'absolute', left: 0, right: 0, top: 400, textAlign: 'center', fontSize: 72, fontWeight: 800, opacity: appear(F, at(0, 'Each number'))}}>the two before, <span style={{color: topic.accent}}>added</span></div> : null}
			{F >= code - 4 ? (
				<div style={{position: 'absolute', left: 250, top: 300, opacity: appear(F, code - 4)}}>
					<CodeView
						rows={FIB_CODE.map((t, i) => ({t, typed: i === 3 ? linear(F, code + 26, c2 + 24) : linear(F, code + i * 8, code + 10 + i * 8)}))}
						width={1200} height={m.bar + m.pad * 2 + 4 * m.lh} size={46} title="fib.py" current={F >= c1 - 6 ? 3 : null}
						marks={{3: [{from: 11, to: 21, color: '#FAD3A8', p: appear(F, c1)}, {from: 24, to: 34, color: '#FBEBA0', p: appear(F, c2)}]}}
					/>
					<div style={{position: 'absolute', right: 26, top: row - m.lh * 1.35, fontSize: 40, fontWeight: 800, color: colors.muted, opacity: appear(F, c2 + 10)}}>the two before, added</div>
				</div>
			) : null}
		</div>
	);
};

/* ------------------------------ fib(5) -------------------------------- */

const CallTree: Visual = (p) => {
	const {fps} = useVideoConfig();
	const {F, at} = timeline(lesson, '11-10/CallTree')(p);
	const root = at(0, 'Fib of five calls');
	const kids = at(0, 'fib of four and');
	const l2 = at(0, 'Fib of four calls');
	const l3 = at(0, 'And on and on');
	const l4 = l3 + 20;
	const total = at(0, 'Fifteen calls');
	const three = at(0, 'fib of three is worked');
	const two = at(0, 'Fib of two, three');
	const {calls} = fibTree(5);
	const when = (c: Call) => (c.depth === 0 ? 2 : c.depth === 1 ? kids + (c.n === 3 ? 18 : 0) : c.depth === 2 ? l2 + 8 + c.x * 4 : c.depth === 3 ? l3 + c.x * 3 : l4 + c.x * 6);
	const count = calls.filter((c) => F >= when(c) + 3).length;
	const last = Math.max(...calls.filter((c) => F >= when(c)).map(when));
	const pulse = 1 + 0.06 * Math.abs(Math.sin(F / 7));
	const key = (color: string, t: React.ReactNode, a: number, top: number) => (
		<div style={{position: 'absolute', left: 1300, width: 400, top, background: 'white', borderRadius: 24, border: `6px solid ${color}`, boxSizing: 'border-box', padding: '10px 18px', textAlign: 'center', transform: `scale(${pop(F, fps, a)})`}}>{t}</div>
	);
	return (
		<div style={{position: 'relative', width: W, height: H}}>
			<FibTreeView
				n={5} w={1240} h={H} box={72}
				shown={(c) => tween(F, when(c), when(c) + 12)}
				fill={(c) => (c.n === 3 && F >= three ? ORANGE : c.n === 2 && F >= two ? YELLOW : undefined)}
				scale={(c) => ((c.n === 3 && F >= three && F < two) || (c.n === 2 && F >= two) ? pulse : 1)}
			/>
			<StepCounter value={count} label="calls" width={400} height={230} tick={F - last < 5 ? 1 : 0} style={{position: 'absolute', left: 1300, top: 0, boxShadow: F >= total ? '0 0 0 12px #FFE08A' : undefined}} />
			{key(ORANGE, <span style={{fontSize: 46, fontWeight: 800}}><span style={{fontFamily: mono}}>fib(3)</span><br />worked out <span style={{color: BLUE}}>2×</span></span>, three, 280)}
			{key('#D9A90E', <span style={{fontSize: 46, fontWeight: 800}}><span style={{fontFamily: mono}}>fib(2)</span><br />worked out <span style={{color: BLUE}}>3×</span></span>, two, 450)}
		</div>
	);
};

/* ------------------------------ it explodes --------------------------- */

const callsOf = (n: number): number => {
	let a = 1;
	let b = 1;
	for (let i = 2; i <= n; i++) [a, b] = [b, 1 + a + b];
	return b;
};
/** Only the lines of a tree, for trees too big to read. */
const TREES = Array.from({length: 10}, (_, i) => fibTree(4 + i));
const DenseTree: React.FC<{n: number; w: number; h: number}> = ({n, w, h}) => {
	const t = TREES[n - 4];
	const X = (c: Call) => 10 + (c.x / (t.leaves - 1)) * (w - 20);
	const Y = (c: Call) => 10 + (c.depth / (t.levels - 1)) * (h - 20);
	const r = Math.max(2.4, 15 - n);
	return (
		<svg width={w} height={h} style={{display: 'block'}}>
			<path d={t.calls.filter((c) => c.parent >= 0).map((c) => `M${X(t.calls[c.parent]).toFixed(1)} ${Y(t.calls[c.parent]).toFixed(1)}L${X(c).toFixed(1)} ${Y(c).toFixed(1)}`).join('')} stroke="#9A3412" strokeWidth={Math.max(1.4, 6 - n * 0.4)} fill="none" opacity={0.75} />
			{t.calls.map((c) => <circle key={c.id} cx={X(c)} cy={Y(c)} r={r} fill={c.n === 3 ? ORANGE : c.n === 2 ? '#D9A90E' : BLUE} />)}
		</svg>
	);
};

const TreeExplodes: Visual = (p) => {
	const {F, at} = timeline(lesson, '11-10/TreeExplodes')(p);
	const t30 = at(0, 'Fib of thirty makes');
	const sec = at(0, 'about two tenths');
	const t32 = at(0, 'Fib of thirty two');
	const rocket = at(0, 'This is the rocket');
	const o = at(0, 'big O');
	const n = F < t30 ? Math.min(10, 5 + Math.floor(linear(F, 14, t30 - 6) * 6)) : Math.min(30, 10 + Math.floor(linear(F, t30, t30 + 50) * 20.01));
	const nn = F >= t32 ? 30 + Math.min(2, Math.floor((F - t32) / 12) + 1) : n;
	const big = tween(F, t30, t30 + 40);
	const TW = 760;
	return (
		<div style={{position: 'relative', width: W, height: H}}>
			<div style={{position: 'absolute', left: 0, top: 0, width: TW, height: H, background: 'white', borderRadius: 30, border: `5px solid ${colors.line}`, boxSizing: 'border-box', overflow: 'hidden'}}>
				<div style={{position: 'absolute', left: 30, right: 30, top: 14, display: 'flex', justifyContent: 'space-between', fontSize: 58, fontWeight: 800}}>
					<span style={{fontFamily: mono}}>fib(<span style={{color: BLUE}}>{nn}</span>)</span>
					<span><span style={{color: BLUE}}>{fmt(callsOf(nn))}</span> calls</span>
				</div>
				<div style={{position: 'absolute', left: 20, top: 110}}><DenseTree n={Math.min(13, nn)} w={TW - 50} h={440} /></div>
				<div style={{position: 'absolute', left: 0, right: 0, bottom: 10, textAlign: 'center', fontSize: 38, fontWeight: 700, color: colors.muted, opacity: big}}>…and thousands of times more below</div>
			</div>
			<ShellPanel width={910} height={210} size={34} title="fib.py" style={{position: 'absolute', left: 790, top: 0}} rows={[
				{t: `fib(30) = 832040 | 2692537 calls${F >= sec ? ' | 0.18 s' : ''}`, show: appear(F, t30 + 46, 6)},
				{t: 'fib(32) = 2178309 | 7049155 calls | 0.386 s', show: appear(F, t32 + 26, 6)},
			]} />
			{F >= rocket - 6 ? <div style={{position: 'absolute', left: 790, top: 226, opacity: appear(F, rocket - 6)}}>
				<GrowthChart keys={['log', 'n', 'n2', 'exp']} focus="exp" p={linear(F, rocket, o + 30)} frame={F} width={910} height={414} yMax={60} xMax={9} tagSize={38} xText="n →" />
			</div> : (
				<div style={{position: 'absolute', left: 790, top: 250, width: 910, textAlign: 'center'}}>
					<div style={{fontSize: 54, fontWeight: 800, marginTop: 30}}>One step up in n:</div>
					<div style={{fontSize: 110, fontWeight: 800, color: colors.bad, transform: `scale(${1 + 0.05 * Math.sin(F / 6)})`}}>almost ×2</div>
					<div style={{fontSize: 46, fontWeight: 700, color: colors.muted}}>and all that for <span style={{color: BLUE}}>one</span> number</div>
				</div>
			)}
		</div>
	);
};

/* ---------------------------- the notebook ---------------------------- */

const MemoNotebook: Visual = (p) => {
	const {fps} = useVideoConfig();
	const {F, at} = timeline(lesson, '11-10/MemoNotebook')(p);
	const open = at(0, 'write the answer down');
	const first = at(0, 'The first time');
	const write = at(0, 'we write it');
	const next = at(0, 'Next time');
	const read = at(0, 'we just read');
	const called = at(0, 'This is called');
	const line = at(0, 'at l r u');
	const {calls} = fibTree(5);
	const threes = calls.filter((c) => c.n === 3);
	const cutAt = (c: Call) => {
		// the branch under the second fib(3) goes first, then the other repeats
		let q: Call | undefined = c;
		let under = false;
		while (q && q.parent >= 0) {
			if (q.id === threes[1].id) under = true;
			q = calls[q.parent];
		}
		return under ? (c.id === threes[1].id ? called + 12 : read + 10) : called + 12;
	};
	const extra = (c: Call) => c.hit || c.cut;
	const notes: [string, number][] = [['fib(1) = 1', first], ['fib(0) = 0', first + 10], ['fib(2) = 1', first + 22], ['fib(3) = 2', write], ['fib(4) = 3', called + 4], ['fib(5) = 5', called + 16]];
	const m = codeMetrics(42);
	const left = calls.filter((c) => !(extra(c) && F >= cutAt(c) + 12)).length;
	return (
		<div style={{position: 'relative', width: W, height: H}}>
			<FibTreeView
				n={5} w={1100} h={420} box={58}
				fade={(c) => (extra(c) ? 1 - tween(F, cutAt(c), cutAt(c) + 18) : 1)}
				fill={(c) => (extra(c) && F >= cutAt(c) - 6 ? '#D9D4C8' : c.id === threes[0].id && F >= first && F < called + 30 ? ORANGE : c.id === threes[1].id && F >= next ? ORANGE : F >= called + 30 && !extra(c) ? '#CFEBDA' : undefined)}
				scale={(c) => ((c.id === threes[0].id && F >= first && F < next) || (c.id === threes[1].id && F >= next && F < called) ? 1 + 0.08 * Math.abs(Math.sin(F / 7)) : 1)}
			/>
			{F >= read && F < called + 14 ? <div style={{position: 'absolute', left: 985, top: 60, fontSize: 40, fontWeight: 800, background: YELLOW, borderRadius: 16, padding: '4px 16px', transform: `scale(${pop(F, fps, read)})`}}>📓 2</div> : null}
			<div style={{position: 'absolute', left: 640, top: 336, width: 470, textAlign: 'center', transform: `scale(${pop(F, fps, called + 34)})`}}>
				<div style={{fontSize: 42, fontWeight: 800, color: colors.good, background: 'white', borderRadius: 20, border: `5px solid ${colors.good}`, padding: '6px 14px', whiteSpace: 'nowrap'}}>{left} answers, each once</div>
			</div>
			{/* notebook */}
			<div style={{position: 'absolute', left: 1160, top: 0, width: 540, height: H, transform: `perspective(1600px) rotateY(${(1 - tween(F, open - 14, open + 10)) * -80}deg)`, transformOrigin: '100% 50%', opacity: tween(F, open - 14, open)}}>
				<div style={{position: 'absolute', inset: 0, background: '#1F5FA8', borderRadius: 26}} />
				<div style={{position: 'absolute', left: 44, right: 14, top: 14, bottom: 14, background: '#FFFDF4', borderRadius: 12, backgroundImage: 'repeating-linear-gradient(#FFFDF4 0 78px, #BFD3EA 78px 82px)', backgroundPositionY: 76}}>
					<div style={{fontSize: 48, fontWeight: 800, textAlign: 'center', height: 80, lineHeight: '84px', color: '#9A3412'}}>📓 Memo</div>
					{notes.map(([t, a]) => {
						const hot = t.startsWith('fib(3)');
						return <div key={t} style={{height: 82, lineHeight: '82px', paddingLeft: 40, fontFamily: mono, fontSize: 56, fontWeight: 700, whiteSpace: 'pre'}}><span style={{background: hot && F >= read && F < called + 20 ? YELLOW : hot && F >= write && F < next ? '#FAD3A8' : undefined, borderRadius: 10, padding: '0 10px', color: '#27408B'}}>{t.slice(0, Math.round(linear(F, a, a + 14) * t.length))}</span>{hot && F >= write && F < write + 16 ? '✏️' : ''}</div>;
					})}
				</div>
			</div>
			<div style={{position: 'absolute', left: 0, top: H - (m.bar + m.pad * 2 + 2 * m.lh) - 4}}>
				<CodeView
					rows={[{t: '@lru_cache(maxsize=None)', grow: tween(F, line - 14, line), dx: (1 - tween(F, line - 8, line + 12)) * 30, glow: appear(F, line + 8), glowColor: '#FFE9A3'}, {t: 'def fib_memo(n):'}]}
					width={1100} height={m.bar + m.pad * 2 + 2 * m.lh} size={42} title="fib.py"
				/>
			</div>
		</div>
	);
};

/* ------------------------------- instant ------------------------------ */

const LOOP = ['def fib_loop(n):', '    a, b = 0, 1', '    for step in range(n):', '        a, b = b, a + b', '    return a'];
const InstantFib: Visual = (p) => {
	const {fps} = useVideoConfig();
	const {F, at} = timeline(lesson, '11-10/InstantFib')(p);
	const t30 = at(0, 'takes about');
	const t100 = at(0, 'answers at once');
	const loop = at(0, 'And a plain');
	const best = at(0, 'For Fibonacci');
	const end = p.beats[0].dur - 14;
	const m = codeMetrics(44);
	const h = m.bar + m.pad * 2 + 5 * m.lh;
	// fib_loop(5): a, b after each step
	const pairs = [[0, 1], [1, 1], [1, 2], [2, 3], [3, 5], [5, 8]];
	const go = loop + 26;
	const u = linear(F, go, end - 22) * 5;
	const step = Math.min(5, Math.floor(u));
	const per = (end - 22 - go) / 5;
	const age = F < go ? 99 : F - go - step * per;
	const frac = u - step;
	return (
		<div style={{position: 'relative', width: W, height: H}}>
			<ShellPanel width={1140} height={208} size={42} title="fib.py" rows={[
				{t: 'fib_memo(30) = 832040 | 0.022 ms', show: appear(F, t30, 5)},
				{t: 'fib_memo(100) = 354224848179261915075', show: appear(F, t100, 5)},
			]} />
			<div style={{position: 'absolute', left: 1180, top: 0, width: 520, height: 208, background: 'white', borderRadius: 28, border: `5px solid ${colors.good}`, boxSizing: 'border-box', textAlign: 'center', transform: `scale(${pop(F, fps, 2)})`}}>
				<div style={{fontSize: 44, fontWeight: 700, color: colors.muted, marginTop: 14}}>no memo: <span style={{color: colors.bad, textDecoration: F >= t30 + 6 ? 'line-through' : undefined}}>180 ms</span></div>
				<div style={{transform: `scale(${pop(F, fps, t30 + 6)})`, fontSize: 82, fontWeight: 800, color: colors.good, lineHeight: 1.2}}>⚡ 0.022 ms</div>
			</div>
			<div style={{position: 'absolute', left: 0, top: 236, opacity: appear(F, loop - 6)}}>
				<CodeView rows={LOOP.map((t) => ({t}))} width={960} height={h} size={44} title="recursion_basics.py" current={F < go ? null : step >= 5 ? 4 : frac < 0.4 ? 2 : 3} tone={step >= 5 ? 'good' : 'now'} />
			</div>
			<div style={{position: 'absolute', left: 1000, top: 236, width: 700, opacity: appear(F, loop + 6)}}>
				<div style={{fontSize: 48, fontWeight: 800, marginBottom: 16, fontFamily: mono}}>fib_loop(<span style={{color: BLUE}}>5</span>)</div>
				<div style={{display: 'flex', alignItems: 'center', gap: 34}}>
					<Values scale={1.3} tins={[{name: 'a', value: String(pairs[step][0]), age}, {name: 'b', value: String(pairs[step][1]), age}]} />
				</div>
				<div style={{display: 'flex', gap: 12, marginTop: 24}}>
					{[1, 2, 3, 4, 5].map((k) => <div key={k} style={{width: 70, height: 58, borderRadius: 14, background: step >= k ? BLUE : '#EFE8DA', color: step >= k ? 'white' : '#A79F8E', fontSize: 40, fontWeight: 800, textAlign: 'center', lineHeight: '58px'}}>{k}</div>)}
					<div style={{fontSize: 42, fontWeight: 800, lineHeight: '58px', marginLeft: 8}}>steps</div>
				</div>
				<div style={{fontSize: 50, fontWeight: 800, color: colors.good, marginTop: 18, transform: `scale(${pop(F, fps, best)})`, transformOrigin: '0 50%', whiteSpace: 'nowrap'}}>✓ no tree: the clearest</div>
			</div>
		</div>
	);
};

/* ------------------------------ the answer ---------------------------- */

const TreeFour: Visual = (p) => {
	const {fps} = useVideoConfig();
	const {F, at} = timeline(lesson, '11-10/TreeFour')(p);
	const a = at(0, 'fib of three and');
	const b = at(0, 'fib of two.');
	const deep = at(0, 'Keep going');
	const nine = at(0, 'Nine boxes');
	const {calls} = fibTree(4);
	const when = (c: Call) => (c.depth === 0 ? 4 : c.depth === 1 ? (c.n === 3 ? a : b) : c.depth === 2 ? deep + c.x * 6 : deep + 34 + c.x * 8);
	const seen = calls.filter((c) => F >= when(c));
	return (
		<div style={{position: 'relative', width: W, height: H}}>
			<FibTreeView n={4} w={1200} h={H} box={92} shown={(c) => tween(F, when(c), when(c) + 12)} fill={(c) => (F >= nine ? '#CFEBDA' : c.n < 2 && F >= deep + 40 ? '#E4ECF6' : undefined)} />
			<StepCounter value={seen.length} label="calls" width={400} height={260} tick={F - Math.max(...seen.map(when)) < 5 ? 1 : 0} style={{position: 'absolute', left: 1290, top: 60}} />
			<div style={{position: 'absolute', left: 1290, top: 370, width: 400, textAlign: 'center', fontSize: 84, fontWeight: 800, color: colors.good, transform: `scale(${pop(F, fps, nine)})`}}>✓ 9</div>
		</div>
	);
};

const QuizTree: Visual = ({beatFrame: f, beats}) => {
	const r = quizRevealAt(lesson, '11-10/QuizTree', beats[0].dur);
	const flash = f >= r;
	return (
		<div style={{position: 'relative', width: 1700, height: 240, display: 'flex', gap: 60, alignItems: 'center', justifyContent: 'center'}}>
			<FibTreeView n={5} w={1000} h={240} box={42} short shown={(c) => tween(f, 16 + c.depth * 10, 28 + c.depth * 10)} fill={(c) => (flash ? (c.n === 3 ? ORANGE : c.n === 2 ? YELLOW : undefined) : undefined)} scale={(c) => (flash && (c.n === 3 || c.n === 2) ? 1.08 + 0.12 * Math.sin(f / 5) : 1)} />
			<div style={{width: 440, fontSize: 46, fontWeight: 800, lineHeight: 1.35}}>
				<div><span style={{fontFamily: mono}}>fib(5)</span>: <span style={{color: BLUE}}>15</span> calls</div>
				<div style={{opacity: appear(f, r)}}><span style={{background: ORANGE, borderRadius: 12, padding: '0 12px'}}>3</span> two times</div>
				<div style={{opacity: appear(f, r + 10)}}><span style={{background: YELLOW, borderRadius: 12, padding: '0 12px'}}>2</span> three times</div>
			</div>
		</div>
	);
};

export const visuals = {BoreholeHook, QueueChain, FibNumbers, CallTree, TreeExplodes, MemoNotebook, InstantFib, TreeFour, QuizTree};
