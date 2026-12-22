import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {BLUE, Bean, GrowthChart, RUNNERS, RUNNER_ORDER, RunnerIcon, Sack, StepCounter, cueAt, fmt, linear, tween, type RunnerKey} from './11-01';
import {TopSack} from './11-02';

/*
 * BigOCards ("11-03/BigOCards"): six cards along the top, the active one opens below with a
 * farm picture, its runner and its curve. props.cards[beat] = 'one' | 'log' | 'n' | ...
 * OCard (one symbol + runner) and Handshakes are exported for other lessons.
 */

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
type SceneProps = {f: number; dur: number; at: (i: number, fallback?: number) => number};
const SW = 1190;
const SH = 470;

export const OCard: React.FC<{k: RunnerKey; width?: number; height?: number; on?: boolean; seen?: boolean; frame?: number; children?: React.ReactNode}> = ({k, width = 268, height = 108, on, seen = true, frame, children}) => {
	const r = RUNNERS[k];
	return (
		<div style={{width, height, boxSizing: 'border-box', borderRadius: 24, border: `5px solid ${seen ? r.color : colors.line}`, background: on ? r.color : 'white', color: on ? 'white' : r.color, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, fontSize: k === 'nlogn' ? 37 : Math.min(44, height * 0.42), fontWeight: 800, whiteSpace: 'nowrap', opacity: seen ? 1 : 0.35, overflow: 'hidden'}}>
			{children ?? <><span style={{background: on ? 'white' : undefined, borderRadius: 20, width: 66, height: 72, display: 'flex', alignItems: 'center', justifyContent: 'center', paddingLeft: k === 'nlogn' ? 12 : 0, boxSizing: 'border-box', flexShrink: 0}}><RunnerIcon k={k} size={k === 'nlogn' ? 44 : Math.min(52, height * 0.5)} frame={frame} /></span>{r.sym}</>}
		</div>
	);
};

/* --------------- hook: name badges at the market --------------- */

export const NameBadges: Visual = ({beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const at = cueAt(cues, 0, beats[0].dur);
	const flip = tween(f, at(2, 0.72), at(2, 0.72) + 18);
	const people = [
		{e: '👩🏾', good: '🍅🍅🍅', n: 'Ma Tomato'},
		{e: '👨🏿', good: '🐟🐟🐟', n: 'Fish King'},
		{e: '🧔🏾', good: '🥭🥭🥭', n: 'Mr Mango'},
	];
	return (
		<div style={{position: 'relative', width: 760, height: 460}}>
			{people.map((p, i) => {
				const mid = i === 1;
				const fl = mid ? flip : 0;
				return (
					<div key={i} style={{position: 'absolute', left: i * 256, top: 0, width: 246, height: 460, transform: `scale(${pop(f, fps, 6 + i * 8)})`}}>
						<svg width={246} height={74} style={{position: 'absolute', top: 0}}>{[0, 1, 2, 3, 4, 5].map((s) => <path key={s} d={`M${s * 41} 0 h41 v48 a20.5 20.5 0 0 1 -41 0 Z`} fill={s % 2 ? 'white' : topic.accent} />)}</svg>
						<div style={{position: 'absolute', left: 6, top: 40, width: 10, height: 350, background: '#8B5E34'}} />
						<div style={{position: 'absolute', right: 6, top: 40, width: 10, height: 350, background: '#8B5E34'}} />
						<div style={{position: 'absolute', left: 0, right: 0, top: 78, textAlign: 'center', fontSize: 120, lineHeight: 1.15}}>{p.e}</div>
						<div style={{position: 'absolute', left: 8, right: 8, top: 226, height: 92, transform: `scale(${pop(f, fps, at(0, 0.1) + i * 10)}) scaleY(${Math.abs(Math.cos(fl * Math.PI))})`, background: fl > 0.5 ? BLUE : '#FFE9A3', border: `4px solid ${fl > 0.5 ? BLUE : '#D98E04'}`, borderRadius: 16, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: fl > 0.5 ? 60 : 35, fontWeight: 800, color: fl > 0.5 ? 'white' : colors.ink, whiteSpace: 'nowrap', zIndex: 2}}>{fl > 0.5 ? 'O(n)' : p.n}</div>
						<div style={{position: 'absolute', left: 0, right: 0, top: 326, textAlign: 'center', fontSize: 60, whiteSpace: 'nowrap'}}>{p.good}</div>
						<div style={{position: 'absolute', left: 0, right: 0, top: 404, height: 50, background: '#A9713A', borderRadius: 8}} />
					</div>
				);
			})}
		</div>
	);
};

/* --------------- what the letters mean --------------- */

export const LettersMean: Visual = ({beat, beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const at = cueAt(cues, beat, beats[beat].dur);
	const drop = (t: number) => interpolate(pop(f, fps, t), [0, 1], [-260, 0]);
	const things = [{e: null, t: 'sacks'}, {e: '🧑🏾‍🌾', t: 'members'}, {e: '📒', t: 'records'}];
	const which = f >= at(4) ? 2 : f >= at(3) ? 1 : 0;
	const last = f >= at(5);
	const p = linear(f, at(6), at(6) + 40);
	return (
		<div style={{position: 'relative', height: 640}}>
			<div style={{position: 'absolute', left: 0, top: 0, width: 820, height: 400, textAlign: 'center'}}>
				<div style={{fontSize: 300, fontWeight: 800, lineHeight: 1.1, display: 'flex', justifyContent: 'center'}}>
					<span style={{color: topic.accent, transform: `translateY(${drop(4)}px)`, opacity: appear(f, 4, 6)}}>O</span>
					<span style={{opacity: appear(f, at(1) - 6)}}>(</span>
					<span style={{color: BLUE, transform: `translateY(${drop(at(1))}px)`, opacity: appear(f, at(1), 6)}}>n</span>
					<span style={{opacity: appear(f, at(1) - 6)}}>)</span>
				</div>
				<div style={{display: 'flex', justifyContent: 'center', gap: 34, fontSize: 52, fontWeight: 800}}>
					<div style={{border: `5px solid ${topic.accent}`, color: topic.accent, background: 'white', borderRadius: 20, padding: '8px 26px', transform: `scale(${pop(f, fps, at(0))})`}}>O = order</div>
					<div style={{border: `5px solid ${BLUE}`, color: BLUE, background: 'white', borderRadius: 20, padding: '8px 26px', transform: `scale(${pop(f, fps, at(1) + 10)})`}}>n = how many</div>
				</div>
			</div>
			<div style={{position: 'absolute', left: 870, top: 0, width: 830, height: 430, background: 'white', borderRadius: 32, border: `5px solid ${colors.line}`, boxSizing: 'border-box', opacity: appear(f, at(2) - 8)}}>
				<div style={{display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', padding: '26px 40px 0', rowGap: 6, justifyItems: 'center'}}>
					{Array.from({length: 18}).map((_, i) => {
						const t = [at(2), at(3), at(4)][which];
						const s = pop(f, fps, t + i * 0.8);
						return <div key={`${which}-${i}`} style={{transform: `scale(${s})`, height: 98, fontSize: 76, lineHeight: 1.2}}>{things[which].e ?? <Sack size={78} />}</div>;
					})}
				</div>
				<div style={{textAlign: 'center', fontSize: 54, fontWeight: 800, marginTop: 6}}><span style={{color: BLUE}}>n = 18</span> {things[which].t}</div>
			</div>
			{last ? (
				<div style={{position: 'absolute', left: 0, right: 0, top: 460, display: 'flex', gap: 40}}>
					<div style={{flex: 1, height: 170, borderRadius: 28, background: '#FBE9E6', border: `5px solid ${colors.bad}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 30, fontSize: 56, fontWeight: 800, color: colors.bad, transform: `scale(${pop(f, fps, at(5))})`}}><span style={{fontSize: 90}}>⏱️</span> Not seconds ✗</div>
					<div style={{flex: 1, height: 170, borderRadius: 28, background: '#E3F3EA', border: `5px solid ${colors.good}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 34, fontSize: 56, fontWeight: 800, color: colors.good, transform: `scale(${pop(f, fps, at(6))})`}}>
						<svg width={200} height={130}><path d="M8 4 V122 H192" fill="none" stroke={colors.ink} strokeWidth={6} /><path d="M10 118 Q130 112 184 10" fill="none" stroke={colors.good} strokeWidth={11} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} /></svg>
						The shape ✓
					</div>
				</div>
			) : null}
		</div>
	);
};

/* --------------- the six farm pictures --------------- */

const TopScene: React.FC<SceneProps & {beats: {from: number; dur: number}[]}> = ({f, dur, at}) => (
	<TopSack beat={0} beatFrame={f} beats={[{from: 0, dur}]} cues={[[at(0) / dur, at(1) / dur]]} piles={[10, 10000]} width={SW} height={SH} cut="white" />
);

/** Sizes still left before each look, as in search_race.py's binary search. */
export const looks = (n: number) => {
	const out: number[] = [];
	for (let k = n; k > 0; k = Math.floor(k / 2)) out.push(k);
	return out;
};

const HalvingScene: React.FC<SceneProps> = ({f, at}) => {
	const {fps} = useVideoConfig();
	const col = (n: number, i: number, x: number, w: number) => {
		const L = looks(n);
		const start = at(i);
		const speed = n > 5000 ? 3 : 6;
		const k = Math.max(0, Math.min(L.length, Math.floor((f - start) / speed) + 1));
		const rowH = 290 / 21;
		return (
			<div style={{position: 'absolute', left: x, top: 0, width: w, height: SH, opacity: appear(f, start - 8)}}>
				<div style={{fontSize: 44, fontWeight: 800, textAlign: 'center', whiteSpace: 'nowrap'}}><span style={{color: BLUE}}>{fmt(n)}</span> sacks</div>
				<div style={{position: 'absolute', left: 0, right: 0, top: 66}}>
					{L.slice(0, k).map((v, j) => {
						const bw = Math.max(5, (v / n) * w);
						return <div key={j} style={{height: rowH - 3, marginBottom: 3, width: bw, background: j === k - 1 ? '#FFB84D' : '#DDBB82', borderRadius: 4, border: '2px solid #A9713A', boxSizing: 'border-box'}} />;
					})}
				</div>
				<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, textAlign: 'center', fontSize: 60, fontWeight: 800, color: BLUE, whiteSpace: 'nowrap'}}>{k} <span style={{fontSize: 42, color: colors.ink}}>looks</span></div>
			</div>
		);
	};
	return (
		<div style={{position: 'relative', width: SW, height: SH}}>
			{col(1000, 0, 20, 340)}
			{col(1000000, 1, 420, 340)}
			{f > at(2) - 10 ? col(2000000, 2, 820, 340) : null}
			<div style={{position: 'absolute', left: 1030, top: 200, background: BLUE, color: 'white', borderRadius: 18, fontSize: 50, fontWeight: 800, padding: '0 20px', transform: `scale(${pop(f, fps, at(3))}) rotate(-5deg)`}}>+1</div>
			{f < at(0) ? (() => {
				/* 16 sacks: throw away half, again and again, until one is left */
				const t = linear(f, 14, at(0) - 16) * 4.4;
				const left = Math.pow(2, 4 - Math.min(4, Math.floor(t)));
				return (
					<div style={{position: 'absolute', left: 0, right: 0, top: 90, opacity: 1 - tween(f, at(0) - 8, at(0))}}>
						<div style={{display: 'flex', justifyContent: 'center', gap: 6}}>
							{Array.from({length: 16}).map((_, i) => {
								const going = i >= left / 2 && i < left && t < 4 ? tween(t % 1, 0.45, 1) : 0;
								const a = i < left ? 1 - going : 0;
								return <div key={i} style={{opacity: 0.12 + 0.88 * a, transform: `translateY(${(1 - a) * 46}px)`}}><Sack size={66} glow={i === 0 && left === 1 ? 1 : 0} /></div>;
							})}
						</div>
						<div style={{textAlign: 'center', fontSize: 54, fontWeight: 800, marginTop: 90}}>Throw away half: <span style={{color: BLUE}}>{left}</span> left</div>
					</div>
				);
			})() : null}
		</div>
	);
};

const GateScene: React.FC<SceneProps> = ({f, at}) => {
	const {fps} = useVideoConfig();
	const run = (n: number, start: number, end: number, y: number) => {
		const c = Math.max(0, Math.min(n, ((f - start) / (end - start)) * n));
		return Array.from({length: n}).map((_, i) => {
			/* goat i passes the gate at x=430 when c = i + 0.5 */
			const u = c - i - 0.5;
			const x = 430 + (c >= n ? n - i - 0.5 : u) * 74;
			const show = x > -60 && x < 800 ? Math.min(1, (800 - x) / 90) : 0;
			return show > 0 ? <div key={`${y}-${i}`} style={{position: 'absolute', left: x - 40, top: y - (c > 0 && c < n ? Math.abs(Math.sin((f + i * 5) / 4)) * 8 : 0), fontSize: 74, lineHeight: 1.15, transform: 'scaleX(-1)', opacity: show * appear(f, start - 20)}}>🐐</div> : null;
		});
	};
	const second = f >= at(1) - 10;
	const s0 = at(0);
	const e0 = at(1) - 26;
	const s1 = at(1) + 6;
	const e1 = at(2) + 10;
	const c = second ? Math.floor(Math.max(0, Math.min(20, ((f - s1) / (e1 - s1)) * 20))) : Math.floor(Math.max(0, Math.min(10, ((f - s0) / (e0 - s0)) * 10)));
	return (
		<div style={{position: 'relative', width: SW, height: SH, overflow: 'hidden'}}>
			<div style={{position: 'absolute', left: 0, width: 800, top: 330, height: 14, background: '#8DB07A', borderRadius: 7}} />
			<div style={{position: 'absolute', left: 20, top: 10, fontSize: 48, fontWeight: 800}}><span style={{color: BLUE}}>{second ? 20 : 10}</span> goats {second ? <span style={{color: RUNNERS.n.color}}>×2</span> : null}</div>
			{second ? run(20, s1, e1, 244) : run(10, s0, e0, 244)}
			{[360, 480].map((x) => <div key={x} style={{position: 'absolute', left: x, top: 130, width: 20, height: 214, background: '#8B5E34', borderRadius: 6}} />)}
			<div style={{position: 'absolute', left: 340, top: 118, width: 180, height: 26, background: '#A9713A', borderRadius: 8}} />
			<div style={{position: 'absolute', left: 540, top: 74, fontSize: 38, fontWeight: 800, color: colors.muted}}>gate</div>
			<StepCounter value={c} label="steps" width={350} height={230} badge="×2" badgeP={second ? pop(f, fps, at(2) + 12) : 0} style={{position: 'absolute', left: 820, top: 120}} />
			<div style={{position: 'absolute', left: 0, width: 800, top: 372, textAlign: 'center', fontSize: 48, fontWeight: 800}}>{second ? '20 goats → 20 steps' : '10 goats → 10 steps'}</div>
		</div>
	);
};

const WEIGHTS = [14, 8, 30, 21, 5, 26, 17, 11];
const LEFT = [8, 14, 21, 30];
const RIGHT = [5, 11, 17, 26];
const MERGED = [...WEIGHTS].sort((a, b) => a - b);

const MergeScene: React.FC<SceneProps> = ({f, at}) => {
	const {fps} = useVideoConfig();
	const split = tween(f, at(0), at(0) + 20);
	const sort = tween(f, at(1), at(1) + 24);
	const m0 = at(2);
	const per = Math.max(6, (at(3) - m0 - 10) / 8);
	const cx = (i: number) => 60 + i * 134;
	const label = f < at(0) ? '8 baskets, mixed up' : f < at(1) ? 'Split in halves' : f < m0 ? 'Sort each half' : f < at(3) ? 'Merge: take the smaller front one' : 'n < n log n < n²';
	return (
		<div style={{position: 'relative', width: SW, height: SH}}>
			<div style={{position: 'absolute', left: 0, right: 0, top: 4, textAlign: 'center', fontSize: 48, fontWeight: 800}}>{label}</div>
			<div style={{position: 'absolute', left: 30, width: 540, top: 236, borderTop: `6px dashed ${RUNNERS.nlogn.color}`, opacity: split * 0.7}} />
			<div style={{position: 'absolute', left: 620, width: 540, top: 236, borderTop: `6px dashed ${RUNNERS.nlogn.color}`, opacity: split * 0.7}} />
			{WEIGHTS.map((w, i) => {
				const left = i < 4;
				const gap = left ? -24 : 34;
				const x1 = cx(i) + gap;
				const sorted = left ? LEFT.indexOf(w) : 4 + RIGHT.indexOf(w);
				const x2 = cx(sorted) + gap;
				const x = cx(i) + (x1 - cx(i)) * split + (x2 - x1) * sort;
				const rank = MERGED.indexOf(w);
				const g = tween(f, m0 + rank * per, m0 + rank * per + Math.max(7, per * 0.9));
				const fx = x + (cx(rank) - x) * g;
				const fy = 92 + 184 * g;
				const s = pop(f, fps, 6 + i * 3);
				return (
					<div key={w} style={{position: 'absolute', left: fx, top: fy, width: 124, height: 142, transform: `scale(${s})`}}>
						<div style={{fontSize: 104, lineHeight: 1.2, textAlign: 'center'}}>🧺</div>
						<div style={{position: 'absolute', left: 22, right: 22, top: 66, background: 'white', borderRadius: 12, border: `4px solid ${g >= 1 ? colors.good : RUNNERS.nlogn.color}`, textAlign: 'center', fontSize: 42, lineHeight: 1.1, fontWeight: 800, color: BLUE}}>{w}</div>
					</div>
				);
			})}
			<div style={{position: 'absolute', left: 250, top: 418, width: 700, textAlign: 'center', fontFamily: mono, fontSize: 48, lineHeight: '54px', fontWeight: 700, transform: `scale(${pop(f, fps, at(4))})`}}><span style={{background: '#1E2420', color: '#E8EDE9', borderRadius: 14, padding: '2px 26px'}}>sorted(baskets)</span></div>
		</div>
	);
};

const FACES = ['👩🏾', '👨🏿', '👵🏾', '🧔🏾', '👩🏿', '👨🏾', '👴🏿', '👧🏾', '🧑🏿', '👦🏾'];

/** n people in a circle; lines join pairs one after another. */
export const Handshakes: React.FC<{n: number; p: number; size?: number; color?: string}> = ({n, p, size = 440, color = RUNNERS.n2.color}) => {
	const face = n > 12 ? 44 : 66;
	const R = size / 2 - face * 0.62;
	const pt = (i: number) => {
		const a = (i / n) * Math.PI * 2 - Math.PI / 2;
		return [size / 2 + R * Math.cos(a), size / 2 + R * Math.sin(a)];
	};
	const pairs: [number, number][] = [];
	for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) pairs.push([i, j]);
	const k = Math.floor(p * pairs.length);
	return (
		<div style={{position: 'relative', width: size, height: size}}>
			<svg width={size} height={size} style={{position: 'absolute'}}>
				{pairs.slice(0, k).map(([a, b], i) => {
					const [x1, y1] = pt(a);
					const [x2, y2] = pt(b);
					return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={n > 12 ? 1.8 : 3.5} opacity={i === k - 1 ? 1 : 0.55} />;
				})}
			</svg>
			{Array.from({length: n}).map((_, i) => {
				const [x, y] = pt(i);
				return <div key={i} style={{position: 'absolute', left: x - face * 0.75, width: face * 1.5, textAlign: 'center', top: y - face * 0.6, fontSize: face, lineHeight: 1.2}}>{FACES[i % 10]}</div>;
			})}
		</div>
	);
};

const ShakeScene: React.FC<SceneProps> = ({f, at}) => {
	const {fps} = useVideoConfig();
	const p1 = linear(f, at(0), at(1) - 10);
	const p2 = linear(f, at(1) + 14, at(2) + 30);
	const col = (n: number, p: number, start: number, x: number) => (
		<div style={{position: 'absolute', left: x, top: 0, width: 420, height: SH, opacity: appear(f, start)}}>
			<div style={{marginLeft: 27}}><Handshakes n={n} p={p} size={366} /></div>
			<div style={{textAlign: 'center', fontSize: 40, fontWeight: 800, marginTop: 2, lineHeight: 1.15}}><span style={{color: BLUE}}>{n}</span> members<br /><span style={{color: BLUE}}>{Math.floor(p * (n * (n - 1)) / 2)}</span> handshakes</div>
		</div>
	);
	return (
		<div style={{position: 'relative', width: SW, height: SH}}>
			{col(10, p1, 0, 20)}
			{f > at(1) - 8 ? col(20, p2, at(1) - 8, 740) : null}
			<div style={{position: 'absolute', left: 440, width: 300, top: 120, textAlign: 'center', transform: `scale(${pop(f, fps, at(2))})`}}>
				<div style={{fontSize: 40, fontWeight: 800}}>about</div>
				<div style={{fontSize: 110, lineHeight: 1.1, fontWeight: 800, color: RUNNERS.n2.color}}>×4</div>
				<div style={{fontSize: 40, fontWeight: 800}}>the work</div>
			</div>
		</div>
	);
};

const TreeScene: React.FC<SceneProps & {dur: number}> = ({f, at, dur}) => {
	const {fps} = useVideoConfig();
	const color = RUNNERS.exp.color;
	/* goats: 1..4 with the tree, then up to 10 with the counter */
	const L = 4;
	const t1 = at(0);
	const t2 = at(1);
	const t10 = at(2);
	let g = 0;
	if (f >= t1) g = 1;
	if (f >= t2) g = 2;
	const step = (t10 - t2) / 9;
	if (f >= t2) g = Math.min(10, 2 + Math.floor((f - t2) / Math.max(1, step)));
	const total = Math.pow(2, g);
	const TW = 760;
	const y = (l: number) => 24 + l * 92;
	const x = (l: number, i: number) => ((i + 0.5) / Math.pow(2, l)) * TW;
	const shake = f > at(3) ? Math.sin(f) * 4 : 0;
	const rocket = tween(f, at(3) + 4, Math.min(dur, at(3) + 60));
	const dots = Math.min(1024, total);
	return (
		<div style={{position: 'relative', width: SW, height: SH, overflow: 'hidden'}}>
			<svg width={TW} height={SH} style={{position: 'absolute', left: 70, top: 0}}>
				{Array.from({length: L}).map((_, l) => {
					const on = l < g ? 1 : 0;
					return on ? Array.from({length: Math.pow(2, l)}).map((__, i) => [0, 1].map((s) => <line key={`${l}-${i}-${s}`} x1={x(l, i)} y1={y(l)} x2={x(l + 1, i * 2 + s)} y2={y(l + 1)} stroke={s ? '#B5AE9F' : colors.good} strokeWidth={7 - l} />)) : null;
				})}
				{Array.from({length: L}).map((_, l) => {
					const on = l < g ? 1 : 0;
					return on ? Array.from({length: Math.pow(2, l)}).map((__, i) => [0, 1].map((s) => (
						<g key={`${l}-${i}-${s}`}>
							<circle cx={x(l + 1, i * 2 + s)} cy={y(l + 1)} r={[0, 34, 31, 19, 15][l + 1]} fill={s ? '#F1ECE1' : '#CFEBDA'} stroke={s ? '#B5AE9F' : colors.good} strokeWidth={4} />
							{l < 2 ? <text x={x(l + 1, i * 2 + s)} y={y(l + 1) + 11} textAnchor="middle" fontSize={34} fontWeight={800} fill={colors.ink}>{s ? 'no' : 'yes'}</text> : null}
						</g>
					))) : null;
				})}
				<circle cx={TW / 2} cy={y(0)} r={16} fill={color} />
			</svg>
			{Array.from({length: L}).map((_, l) => <div key={l} style={{position: 'absolute', left: 0, top: y(l) + 16, fontSize: 60, lineHeight: 1.2, opacity: g > l ? 1 : 0.15}}>🐐</div>)}
			<div style={{position: 'absolute', left: 0, top: 418, width: 830, textAlign: 'center', fontSize: 46, lineHeight: 1.1, fontWeight: 800, opacity: appear(f, t1)}}><span style={{color: BLUE}}>{g}</span> {g === 1 ? 'goat' : 'goats'} → <span style={{color: BLUE}}>{fmt(total)}</span> choices</div>
			<div style={{position: 'absolute', left: 856, top: 0, width: 330, transform: `translate(${shake}px, 0)`}}>
				<svg width={330} height={330} style={{background: '#EAD9B8', border: '5px solid #C9A56B', borderRadius: 24, boxSizing: 'border-box'}}>
					{Array.from({length: dots}).map((_, i) => <Bean key={i} x={10 + (i % 32) * 9.7} y={10 + Math.floor(i / 32) * 9.7} r={4.4} />)}
				</svg>
			</div>
			<div style={{position: 'absolute', left: 856, width: 330, top: 340, textAlign: 'center', fontSize: 66, fontWeight: 800, color: BLUE, lineHeight: 1.1}}>{fmt(total)}<div style={{fontSize: 40, color: colors.ink}}>beans</div></div>
			<div style={{position: 'absolute', left: 930, top: interpolate(rocket, [0, 1], [500, -260]), fontSize: 170, lineHeight: 1.1, transform: `rotate(-45deg) scale(${pop(f, fps, at(3))})`}}>🚀</div>
		</div>
	);
};

export const BigOCards: Visual = ({beat, beatFrame: f, beats, cues, cards = RUNNER_ORDER}) => {
	const {fps} = useVideoConfig();
	const list = cards as RunnerKey[];
	const k = list[beat];
	const r = RUNNERS[k];
	const dur = beats[beat].dur;
	const at = cueAt(cues, beat, dur);
	const n = ((cues as number[][] | undefined)?.[beat] ?? []).length;
	const p = {f, dur, at};
	const runnerAt = at(n - 1); /* the last cue is always the runner */
	const Scene = {one: TopScene, log: HalvingScene, n: GateScene, nlogn: MergeScene, n2: ShakeScene, exp: TreeScene}[k] as React.FC<SceneProps & {beats: unknown}>;
	return (
		<div style={{position: 'relative', width: 1700, height: 640, margin: '0 auto'}}>
			<div style={{display: 'flex', justifyContent: 'space-between'}}>
				{RUNNER_ORDER.map((c) => <OCard key={c} k={c} width={272} height={96} on={c === k} seen={list.indexOf(c) <= beat} frame={c === k ? f : undefined} />)}
			</div>
			<div style={{position: 'absolute', left: 0, top: 118, width: 440, height: 510, background: 'white', borderRadius: 32, border: `6px solid ${r.color}`, boxSizing: 'border-box', textAlign: 'center', transform: `scale(${0.94 + 0.06 * pop(f, fps, 0)})`}}>
				<div style={{fontSize: k === 'nlogn' ? 72 : 88, fontWeight: 800, color: r.color, lineHeight: 1.1, marginTop: 12, whiteSpace: 'nowrap', height: 100}}>{r.sym}</div>
				<GrowthChart keys={[k]} p={linear(f, 10, dur * 0.7)} width={420} height={250} xMax={10} yMax={k === 'n2' || k === 'exp' ? 60 : k === 'one' ? 9 : k === 'log' ? 15 : 30} tags={false} />
				<div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, height: 120, paddingLeft: k === 'nlogn' ? 24 : 0, transform: `scale(${pop(f, fps, runnerAt)})`}}>
					<RunnerIcon k={k} size={94} frame={f} />
					<span style={{fontSize: 42, fontWeight: 800, color: r.color, whiteSpace: 'nowrap'}}>{r.how}</span>
				</div>
			</div>
			<div style={{position: 'absolute', left: 464, top: 118, width: 1236, height: 510, background: 'white', borderRadius: 32, border: `5px solid ${colors.line}`, boxSizing: 'border-box', padding: '16px 18px', opacity: appear(f, 2, 10)}}>
				<Scene {...p} beats={beats} />
			</div>
		</div>
	);
};

/* --------------- beat 8: all six on the chart, and a million records --------------- */

const MILLION: Record<RunnerKey, [string, string]> = {
	one: ['1', 'instant'], log: ['about 20', 'instant'], n: ['1,000,000', '1 second'], nlogn: ['20,000,000', '20 seconds'], n2: ['1,000,000,000,000', '11½ days'], exp: ['too big', 'impossible'],
};

export const RaceNumbers: Visual = ({beat, beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const at = cueAt(cues, beat, beats[beat].dur);
	const slide = tween(f, 8, 34);
	const when: Record<RunnerKey, number> = {one: at(1) - 14, log: at(1) - 7, n: at(2), nlogn: at(3), n2: at(4), exp: at(5)};
	const now = [...RUNNER_ORDER].reverse().find((k) => f >= when[k]);
	const hot = f >= at(2) ? now : null;
	return (
		<div style={{position: 'relative', width: 1700, height: 640, margin: '0 auto'}}>
			<div style={{opacity: slide}}><GrowthChart keys={RUNNER_ORDER} p={linear(f, 26, at(1))} frame={f} xMax={10} yMax={30} width={1700} height={420} tagSize={36} focus={hot ?? null} yText="steps" /></div>
			<div style={{position: 'absolute', left: 0, right: 0, top: interpolate(slide, [0, 1], [180, 430]), display: 'flex', justifyContent: 'space-between'}}>
				{RUNNER_ORDER.map((k) => {
					const r = RUNNERS[k];
					const a = appear(f, when[k]);
					const bad = k === 'n2' || k === 'exp';
					return (
						<div key={k} style={{width: k === 'n2' ? 330 : 264, height: 206, borderRadius: 24, border: `5px solid ${r.color}`, background: hot === k ? '#FFF6D6' : 'white', boxSizing: 'border-box', textAlign: 'center', overflow: 'hidden', transform: `scale(${hot === k ? 1.03 : 1})`}}>
							<div style={{background: r.color, color: 'white', fontSize: 40, fontWeight: 800, height: 60, lineHeight: '56px'}}>{r.sym}</div>
							<div style={{opacity: a}}>
								<div style={{fontSize: 35, fontWeight: 800, color: BLUE, marginTop: 14, whiteSpace: 'nowrap'}}>{MILLION[k][0]}</div>
								<div style={{fontSize: 44, fontWeight: 800, color: bad ? colors.bad : colors.good, marginTop: 6, whiteSpace: 'nowrap'}}>{MILLION[k][1]}</div>
							</div>
						</div>
					);
				})}
			</div>
			<div style={{position: 'absolute', left: 0, top: -14, fontSize: 36, fontWeight: 800, background: '#FFF6D6', border: '4px solid #E2B93B', borderRadius: 16, padding: '4px 20px', transform: `scale(${pop(f, fps, at(0))})`, transformOrigin: '0 0', lineHeight: 1.15}}>n = <span style={{color: BLUE}}>1,000,000</span> records<br /><span style={{fontSize: 34, color: colors.muted}}>1,000,000 steps a second</span></div>
		</div>
	);
};

/* --------------- try it: four cards to put in order --------------- */

export const OrderCards: Visual = ({beat, beatFrame: f, beats, cues, sort = false}) => {
	const {fps} = useVideoConfig();
	const mixed: RunnerKey[] = ['n2', 'one', 'n', 'log'];
	const right: RunnerKey[] = ['one', 'log', 'n', 'n2'];
	const at = cueAt(cues, beat, beats[beat].dur);
	const S = sort as boolean;
	const w = S ? 380 : 236;
	const gap = S ? 60 : 18;
	const go = S ? tween(f, 8, 34) : 0;
	return (
		<div style={{position: 'relative', height: S ? 640 : 260, width: S ? 1700 : 1060}}>
			{mixed.map((k, i) => {
				const j = right.indexOf(k);
				const x = (i + (j - i) * go) * (w + gap);
				const lit = S && f >= at(j);
				const s = pop(f, fps, S ? 0 : 20 + i * 10);
				const lift = S ? Math.sin(go * Math.PI) * (i % 2 ? 50 : -50) : 0;
				return (
					<div key={k} style={{position: 'absolute', left: x, top: (S ? 60 : 10) + lift, transform: `scale(${s * (lit ? 1.03 : 1)})`}}>
						{S ? (
							<div style={{width: w, height: 480, borderRadius: 32, background: 'white', border: `7px solid ${lit ? colors.good : RUNNERS[k].color}`, boxSizing: 'border-box', textAlign: 'center', paddingTop: 24}}>
								<div style={{fontSize: 40, fontWeight: 800, color: colors.good, height: 56, opacity: lit ? 1 : 0}}>{j + 1} ✓</div>
								<RunnerIcon k={k} size={120} frame={f} />
								<div style={{fontSize: 78, fontWeight: 800, color: RUNNERS[k].color, whiteSpace: 'nowrap'}}>{RUNNERS[k].sym}</div>
								<GrowthChart keys={[k]} p={lit ? linear(f, at(j), at(j) + 20) : 0} width={w - 30} height={150} tags={false} xMax={10} yMax={k === 'one' ? 9 : k === 'log' ? 15 : 30} />
							</div>
						) : <OCard k={k} width={w} height={150}><span style={{fontSize: 52}}>{RUNNERS[k].sym}</span></OCard>}
					</div>
				);
			})}
			{S ? <div style={{position: 'absolute', left: 0, right: 0, top: 566, display: 'flex', justifyContent: 'space-between', fontSize: 46, fontWeight: 800, color: colors.muted}}><span>grows slowest</span><span>→</span><span>grows fastest</span></div> : null}
		</div>
	);
};

/* --------------- quiz: double both sides of a square, four blocks --------------- */

export const FourBlocks: Visual = ({beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const at = cueAt(cues, 0, beats[0].dur);
	const rev = at(2, 0.7);
	const s = 88;
	const color = RUNNERS.n2.color;
	const sq = (x: number, y: number, a: number, key: number) => <div key={key} style={{position: 'absolute', left: x, top: y, width: s, height: s, background: color, opacity: 0.8, border: '4px solid white', borderRadius: 14, boxSizing: 'border-box', transform: `scale(${a})`, color: 'white', fontSize: 36, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>1 s</div>;
	return (
		<div style={{position: 'relative', height: 240, width: 1500}}>
			<div style={{position: 'absolute', left: 40, top: 6, width: 480, textAlign: 'center'}}>
				<div style={{fontSize: 44, fontWeight: 800}}><span style={{color: BLUE}}>1,000</span> records</div>
			</div>
			{sq(236, 84, pop(f, fps, at(0)), 9)}
			<div style={{position: 'absolute', left: 590, top: 84, fontSize: 80, fontWeight: 800, color: colors.muted, opacity: appear(f, at(1))}}>→</div>
			<div style={{position: 'absolute', left: 760, top: 6, width: 480, textAlign: 'center', opacity: appear(f, at(1))}}>
				<div style={{fontSize: 44, fontWeight: 800}}><span style={{color: BLUE}}>2,000</span> records</div>
			</div>
			{f < rev ? <div style={{position: 'absolute', left: 760, width: 480, top: 66, textAlign: 'center', fontSize: 110, fontWeight: 800, color, opacity: appear(f, at(1) + 8)}}>?</div> : [0, 1, 2, 3].map((i) => sq(912 + (i % 2) * s, 62 + Math.floor(i / 2) * s, pop(f, fps, rev + 6 + i * 7), i))}
			{f >= rev ? <div style={{position: 'absolute', left: 1120, top: 104, fontSize: 58, fontWeight: 800, color: colors.good, whiteSpace: 'nowrap', opacity: appear(f, rev + 34)}}>2 × 2 = 4</div> : null}
		</div>
	);
};

export const visuals = {NameBadges, LettersMean, BigOCards, RaceNumbers, OrderCards, FourBlocks};
