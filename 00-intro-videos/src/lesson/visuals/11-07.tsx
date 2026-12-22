import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {BLUE, RUNNERS, RunnerIcon, Sack, StepCounter, cueAt, linear, tween} from './11-01';
import {Badge} from './11-05';
import {ShellPanel} from './2-13';

/*
 * Sorting pieces (import from './11-07'):
 *   bubbleSim(items)   every comparison of sort_race.py's bubble_sort: slot, swap or not, pass
 *   BubbleLane         a row of cards after `t` comparisons (a fraction shows the swap happening)
 */

const N2 = RUNNERS.n2.color;

type Ev = {i: number; swap: boolean; pass: number; end: number};

export const bubbleSim = (items: number[]) => {
	const a = [...items];
	const ev: Ev[] = [];
	const states: number[][] = [[...a]];
	let pass = 0;
	for (let end = a.length - 1; end > 0; end--) {
		pass++;
		let swapped = false;
		for (let i = 0; i < end; i++) {
			const swap = a[i] > a[i + 1];
			if (swap) {
				[a[i], a[i + 1]] = [a[i + 1], a[i]];
				swapped = true;
			}
			ev.push({i, swap, pass, end});
			states.push([...a]);
		}
		if (!swapped) break;
	}
	return {ev, states};
};

export const Card: React.FC<{v: number | string; w: number; h?: number; tone?: 'plain' | 'hot' | 'swap' | 'good'; style?: React.CSSProperties}> = ({v, w, h = w * 1.2, tone = 'plain', style}) => {
	const c = {plain: ['white', '#CFC4AE'], hot: ['#FFE9A3', '#D98E04'], swap: ['#FAD9D3', colors.bad], good: ['#CFEBDA', colors.good]}[tone];
	return (
		<div style={{width: w, height: h, boxSizing: 'border-box', borderRadius: w * 0.16, background: c[0], border: `${Math.max(3, w * 0.04)}px solid ${c[1]}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: w * (String(v).length > 1 ? 0.5 : 0.62), fontWeight: 800, color: tone === 'good' ? colors.good : BLUE, boxShadow: '0 5px 0 rgba(0,0,0,.06)', ...style}}>{v}</div>
	);
};

export const BubbleLane: React.FC<{items: number[]; t: number; pitch: number; size: number; lock?: boolean; lift?: (v: number) => number}> = ({items, t, pitch, size, lock = true, lift}) => {
	const {ev, states} = bubbleSim(items);
	const k = Math.max(0, Math.min(ev.length, Math.floor(t)));
	const u = Math.max(0, Math.min(1, t - k));
	const st = states[k];
	const e = t > 0 && k < ev.length ? ev[k] : null;
	const done = k >= ev.length;
	const pass = done ? 1e9 : ev[k].pass;
	const lockedFrom = done ? 0 : items.length - (pass - 1);
	const m = Math.max(0, Math.min(1, (u - 0.4) / 0.55));
	const g = e?.swap ? m * m * (3 - 2 * m) : 0;
	return (
		<div style={{position: 'relative', width: items.length * pitch, height: size * 1.2}}>
			{st.map((v, s) => {
				const left = e && s === e.i;
				const right = e && s === e.i + 1;
				const active = (left || right) && u > 0.02;
				const x = s + (left ? g : right ? -g : 0);
				const y = active && e!.swap ? (left ? -1 : 0.35) * Math.sin(g * Math.PI) * size * 0.42 : 0;
				const tone = lock && s >= lockedFrom ? 'good' : active ? (e!.swap && u > 0.3 ? 'swap' : 'hot') : 'plain';
				return <div key={v} style={{position: 'absolute', left: x * pitch + (pitch - size) / 2, top: y - (lift ? lift(v) : 0), zIndex: left ? 3 : active ? 2 : 1}}><Card v={v} w={size} tone={tone} /></div>;
			})}
		</div>
	);
};

/* --------------- hook: sacks for the lorry --------------- */

export const LorryHook: Visual = ({beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const at = cueAt(cues, 0, beats[0].dur);
	const kg = [80, 35, 60, 25, 50];
	const order = [...kg].sort((a, b) => a - b);
	const m = tween(f, at(0), at(0) + 36);
	const come = tween(f, 0, 40);
	return (
		<div style={{position: 'relative', width: 760, height: 460}}>
			<div style={{position: 'absolute', left: 0, right: 0, top: 196, height: 12, background: '#B9AE97', borderRadius: 6}} />
			<div style={{position: 'absolute', left: interpolate(come, [0, 1], [-260, 230]), top: 4 + Math.sin(f / 3) * (come < 1 ? 3 : 0), fontSize: 180, lineHeight: 1.12, transform: 'scaleX(-1)'}}>🚚</div>
			{kg.map((k, i) => {
				const slot = interpolate(m, [0, 1], [i, order.indexOf(k)]);
				const s = 74 + k * 0.8;
				return (
					<div key={k} style={{position: 'absolute', left: slot * 150 + 5, width: 140, bottom: 0 + Math.sin(m * Math.PI) * (i % 2 ? 26 : 0), transform: `scale(${pop(f, fps, 6 + i * 4)})`}}>
						<div style={{width: s, margin: '0 auto'}}><Sack size={s} /></div>
						<div style={{textAlign: 'center', fontSize: 44, fontWeight: 800, color: BLUE}}>{k} <span style={{fontSize: 34}}>kg</span></div>
					</div>
				);
			})}
		</div>
	);
};

/* --------------- bubble sort, one pass and then the rest --------------- */

const ROW = [7, 3, 8, 1, 6, 2, 5, 4];

export const BubbleSort: Visual = ({beat, beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const dur = beats[beat].dur;
	const at = cueAt(cues, beat, dur);
	const {ev, states} = bubbleSim(ROW);
	const t = beat === 0
		? interpolate(f, [at(0), at(0) + 12, at(1), at(1) + 22, at(2), Math.max(at(2) + 10, at(3) + 6)], [0, 0.35, 0.36, 1, 1, 7], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})
		: f < at(1) ? 7 : f < at(2) ? 7 + linear(f, at(1), at(2)) * 15 : 22 + linear(f, at(2), dur - 14) * 3;
	const k = Math.floor(t);
	const u = t - k;
	const e = (beat === 0 ? k < 7 : k < 25) && t > 0 && (beat === 0 || f >= at(1)) ? ev[k] : null;
	const st = states[Math.min(k, states.length - 1)];
	const pass = beat === 0 ? 1 : k >= 25 ? 5 : ev[k].pass - (f < at(1) ? 1 : 0);
	const rise = beat === 1 ? tween(f, at(0) - 6, at(0) + 16) - tween(f, at(0) + 40, at(0) + 56) : 0;
	const locked = beat === 0 ? f >= at(3) + 20 : true;
	const noSwap = beat === 1 && f >= at(2);
	const pitch = 172;
	return (
		<div style={{position: 'relative', width: 1700, height: 640, margin: '0 auto'}}>
			<div style={{position: 'absolute', left: 160, top: 190}}>
				<BubbleLane items={ROW} t={beat === 0 ? Math.min(t, 6.999) : t} pitch={pitch} size={146} lock={locked && beat > 0} lift={(v) => (v === 8 ? rise * 120 : 0)} />
			</div>
			{rise > 0 ? <div style={{position: 'absolute', left: 160 + 7 * pitch - 16, top: 190 - rise * 120 - 20, width: 204, height: 216, borderRadius: '50%', border: '8px solid #7FB7E8', background: 'rgba(127,183,232,.18)', opacity: rise, zIndex: 5}} /> : null}
			{rise > 0 ? [0, 1, 2].map((i) => <div key={i} style={{position: 'absolute', left: 160 + 7 * pitch + 20 + i * 54, top: 330 - ((f * 3 + i * 60) % 160), width: 22, height: 22, borderRadius: 11, border: '5px solid #7FB7E8', opacity: rise}} />) : null}
			<div style={{position: 'absolute', left: 160, top: 0, display: 'flex', gap: 14}}>
				{[1, 2, 3, 4, 5].map((p) => (beat === 0 && p > 1 ? null : <div key={p} style={{fontSize: 44, fontWeight: 800, borderRadius: 18, padding: '6px 26px', background: p === pass ? topic.accent : p < pass ? '#CFEBDA' : 'white', color: p === pass ? 'white' : p < pass ? colors.good : '#8D8574', border: `4px solid ${p === pass ? topic.accent : p < pass ? colors.good : colors.line}`}}>Pass {p}</div>))}
			</div>
			<div style={{position: 'absolute', left: 0, right: 0, top: 440, textAlign: 'center', fontSize: 72, fontWeight: 800, whiteSpace: 'nowrap'}}>
				{e && !(beat === 0 && t >= 6.99) ? (
					<><span style={{color: BLUE}}>{st[e.i]}</span> {e.swap ? '>' : '<'} <span style={{color: BLUE}}>{st[e.i + 1]}</span> <span style={{color: e.swap ? colors.bad : colors.good, opacity: u > 0.3 || (beat === 1) ? 1 : 0}}>{e.swap ? '→ swap' : '→ leave them'}</span></>
				) : beat === 0 && f >= at(3) ? <span style={{color: topic.accent, display: 'inline-block', transform: `scale(${pop(f, fps, at(3) + 6)})`}}>7 comparisons = 1 pass</span>
					: beat === 1 && k >= 25 ? <span style={{color: colors.good}}>No swap. All in order! ✓</span>
						: beat === 1 ? <span style={{color: colors.good}}>8 is in place ✓</span> : null}
			</div>
			{noSwap && k < 25 ? <div style={{position: 'absolute', left: 0, right: 0, top: 540, textAlign: 'center', fontSize: 48, fontWeight: 800, color: colors.muted}}>a pass with no swap</div> : null}
		</div>
	);
};

/* --------------- 25, 28 and 120 comparisons --------------- */

const REV8 = [8, 7, 6, 5, 4, 3, 2, 1];
const REV16 = Array.from({length: 16}).map((_, i) => 16 - i);

export const CountCompare: Visual = ({beat, beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const at = cueAt(cues, beat, beats[beat].dur);
	const rows: [string, number[], number, number, number, number][] = [
		['8 cards, mixed', ROW, 0, at(0) + 12, 104, 25],
		['8 cards, in reverse', REV8, at(1), at(2) + 12, 104, 28],
		['16 cards, in reverse', REV16, at(3), at(4) + 24, 74, 120],
	];
	return (
		<div style={{position: 'relative', width: 1700, height: 640, margin: '0 auto'}}>
			{rows.map(([label, items, a, z, pitch, total], i) => {
				const t = linear(f, a, z) * total;
				const show = i === 0 ? 1 : appear(f, a - 8);
				return (
					<div key={label} style={{position: 'absolute', left: 0, top: i * 216, width: 1700, height: 200, opacity: show}}>
						<div style={{fontSize: 40, fontWeight: 800}}>{label}</div>
						<div style={{position: 'absolute', left: 0, top: 66}}><BubbleLane items={items} t={t} pitch={pitch} size={pitch - 10} /></div>
						<StepCounter value={Math.floor(t)} label="comparisons" width={290} height={186} style={{position: 'absolute', left: 1220, top: 0}} />
					</div>
				);
			})}
			<div style={{position: 'absolute', left: 1530, top: 230, width: 170, height: 380, opacity: appear(f, at(5))}}>
				<svg width={90} height={300} style={{position: 'absolute', left: 0, top: 60, overflow: 'visible'}}><path d="M 0 0 C 70 40 70 170 8 210" fill="none" stroke={BLUE} strokeWidth={10} strokeLinecap="round" /><path d="M -4 216 L 34 208 L 10 178 Z" fill={BLUE} /></svg>
				<div style={{position: 'absolute', left: 62, top: 116, fontSize: 76, fontWeight: 800, color: BLUE, transform: `scale(${pop(f, fps, at(5))})`}}>×4</div>
				<div style={{position: 'absolute', left: 66, top: 206, fontSize: 38, fontWeight: 800, color: colors.muted}}>about</div>
			</div>
			<div style={{position: 'absolute', left: 1540, top: 0, width: 160, textAlign: 'center', transform: `scale(${pop(f, fps, at(6))})`}}>
				<RunnerIcon k="n2" size={96} frame={f} />
				<div style={{fontSize: 56, fontWeight: 800, color: N2, whiteSpace: 'nowrap'}}>O(n²)</div>
			</div>
		</div>
	);
};

/* --------------- split, sort, merge --------------- */

const DECK = [7, 3, 12, 1, 16, 9, 5, 14, 2, 11, 8, 15, 4, 13, 6, 10];
const GAPS = [0, 130, 74, 42, 25];
const sortGroups = (a: number[], s: number) => a.flatMap((_, i) => (i % s === 0 ? a.slice(i, i + s).sort((x, y) => x - y) : []));

export const MergeSort: Visual = ({beat, beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const at = cueAt(cues, beat, beats[beat].dur);
	const P = 82;
	const xAt = (slot: number, level: number) => {
		const s = 16 / Math.pow(2, level);
		const wide = 16 * P + (Math.pow(2, level) - 1) * GAPS[level];
		return (1700 - wide) / 2 + slot * P + Math.floor(slot / s) * GAPS[level];
	};
	const chain = [16, 8, 4, 2, 1];
	const bottom = (upTo: number, count: number, sum: string, log: number) => (
		<>
			<div style={{position: 'absolute', left: 0, top: 446, fontSize: 66, fontWeight: 800, whiteSpace: 'nowrap'}}>
				{chain.map((n, i) => <span key={n} style={{opacity: i <= upTo ? 1 : 0}}>{i ? <span style={{color: topic.accent}}> → </span> : null}<span style={{color: BLUE}}>{n}</span></span>)}
				<div style={{fontSize: 42, color: colors.muted}}>cards in each group</div>
			</div>
			<Badge text="log₂ 16 = 4" p={log} color={RUNNERS.log.color} size={66} style={{position: 'absolute', left: 850, top: 456}} />
			<StepCounter value={count} label={sum} width={340} height={200} style={{position: 'absolute', left: 1360, top: 420}} />
		</>
	);
	if (beat === 0) {
		const t = [at(0) - 4, at(1) - 6, at(1) + (at(2) - at(1)) * 0.35, at(1) + (at(2) - at(1)) * 0.7];
		const L = t.map((x) => tween(f, x, x + 16));
		const level = L.filter((x) => x > 0.5).length;
		return (
			<div style={{position: 'relative', width: 1700, height: 640, margin: '0 auto'}}>
				{DECK.map((v, i) => {
					let x = xAt(i, 0);
					L.forEach((p, j) => {
						x += (xAt(i, j + 1) - xAt(i, j)) * p;
					});
					const s = 16 / Math.pow(2, level);
					const last = L[Math.max(0, level - 1)];
					return <div key={v} style={{position: 'absolute', left: x, top: 170 - Math.sin((level ? last : 0) * Math.PI) * 24, transform: `scale(${pop(f, fps, i)})`}}><Card v={v} w={76} h={120} style={{background: Math.floor(i / s) % 2 ? topic.soft : 'white'}} /></div>;
				})}
				{bottom(level, level, 'splits', 0)}
			</div>
		);
	}
	/* four rounds of merging, the last ones slower */
	const a0 = at(0) - 4;
	const span = at(1) + 24 - a0;
	const cut = [0, 0.17, 0.37, 0.63, 1].map((x) => a0 + x * span);
	const r = f < cut[0] ? -1 : Math.min(3, cut.filter((c) => f >= c).length - 1);
	const u = r < 0 ? 0 : linear(f, cut[r], cut[r + 1]);
	const rounds = r < 0 ? 0 : r + (u > 0.78 ? 1 : 0);
	const size = r < 0 ? 1 : Math.pow(2, r);
	const from = sortGroups(DECK, size);
	const to = sortGroups(DECK, size * 2);
	const level0 = r < 0 ? 4 : 4 - r;
	const level1 = Math.max(0, level0 - 1);
	const per = 0.72 / (size * 2);
	const last = r === 3;
	const low = 236;
	const high = 40;
	const picked = (v: number) => {
		const rank = to.indexOf(v) % (size * 2);
		return Math.max(0, Math.min(1, (u - 0.03 - rank * per) / Math.max(per, 0.1)));
	};
	return (
		<div style={{position: 'relative', width: 1700, height: 640, margin: '0 auto'}}>
			{from.map((v, i) => {
				const p = r < 0 ? 0 : picked(v);
				const e = p * p * (3 - 2 * p);
				const j = to.indexOf(v);
				const x = interpolate(e, [0, 1], [xAt(i, level0), xAt(j, level1)]);
				const fall = last || r < 0 ? 0 : Math.max(0, Math.min(1, (u - 0.88) / 0.12));
				const y = interpolate(e, [0, 1], [low, high]) + (low - high) * fall;
				/* the two front cards of the queues of this group */
				const half = Math.floor(i / size) * size;
				const front = r >= 0 && p <= 0 && !from.slice(half, i).some((w) => picked(w) <= 0);
				return <div key={v} style={{position: 'absolute', left: x, top: y, zIndex: p > 0 && p < 1 ? 3 : 1}}><Card v={v} w={76} h={120} tone={last && u >= 0.98 ? 'good' : front || (p > 0 && p < 1) ? 'hot' : 'plain'} /></div>;
			})}
			{bottom(4, rounds, rounds === 1 ? 'merge round' : 'merge rounds', pop(f, fps, at(2)))}
		</div>
	);
};

/* --------------- the race on the laptop --------------- */

const RACE: [string, number, number][] = [['1,000', 0.026, 0.075], ['2,000', 0.11, 0.156], ['4,000', 0.534, 0.363], ['8,000', 2.003, 0.691]];

export const RaceBars: Visual = ({beat, beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const at = cueAt(cues, beat, beats[beat].dur);
	const mid = at(1) - at(0);
	const starts = [at(0), at(0) + mid * 0.5, at(0) + mid * 0.72, at(1)];
	const W = 1060;
	return (
		<div style={{position: 'relative', width: 1700, height: 640, margin: '0 auto'}}>
			<div style={{position: 'absolute', left: 0, top: 0, display: 'flex', gap: 40, fontSize: 44, fontWeight: 800}}>
				<span style={{color: N2}}>■ bubble sort</span><span style={{color: colors.good}}>■ sorted()</span>
			</div>
			{RACE.map(([n, b, s], i) => {
				const t0 = starts[i];
				const p = linear(f, t0, t0 + 10 + 40 * b);
				const t1 = i === 3 ? at(2) : t0 + 10;
				return (
					<div key={n} style={{position: 'absolute', left: 0, top: 78 + i * 140, width: 1700, height: 124, opacity: appear(f, 4 + i * 5)}}>
						<div style={{position: 'absolute', left: 0, top: 30, width: 190, textAlign: 'right', fontSize: 54, fontWeight: 800, color: BLUE}}>{n}</div>
						<div style={{position: 'absolute', left: 214, top: 0, width: 6, height: 124, background: colors.ink, borderRadius: 3}} />
						<div style={{position: 'absolute', left: 222, top: 4, height: 56, width: p > 0 ? Math.max(4, (b / 2.003) * W * p) : 0, background: N2, borderRadius: '0 12px 12px 0'}} />
						<div style={{position: 'absolute', left: 240 + (b / 2.003) * W * p, top: 2, fontSize: 46, lineHeight: '60px', fontWeight: 800, whiteSpace: 'nowrap', opacity: p >= 1 ? 1 : 0}}>{b} s</div>
						<div style={{position: 'absolute', left: 222, top: 66, height: 52, width: 4, background: colors.good, opacity: appear(f, t1)}} />
						<div style={{position: 'absolute', left: 240, top: 62, fontSize: 46, lineHeight: '60px', fontWeight: 800, color: colors.good, whiteSpace: 'nowrap', opacity: appear(f, t1)}}>{s} ms{i === 3 ? <span style={{color: colors.muted, fontSize: 40, fontWeight: 700}}>  = 0.000691 s, too thin to see</span> : null}</div>
					</div>
				);
			})}
			<div style={{position: 'absolute', left: 990, top: 40, width: 700, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26}}>
				<Badge text="≈ 2,900 times faster" p={pop(f, fps, at(3))} color={BLUE} size={60} />
				<div style={{fontFamily: mono, fontSize: 58, fontWeight: 700, color: colors.good, border: `7px solid ${colors.good}`, borderRadius: 20, padding: '8px 28px', background: 'white', transform: `scale(${pop(f, fps, at(4))}) rotate(-3deg)`, whiteSpace: 'nowrap'}}>assert a == b ✓</div>
			</div>
		</div>
	);
};

/* --------------- use the built-in --------------- */

export const BuiltIn: Visual = ({beat, beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const at = cueAt(cues, beat, beats[beat].dur);
	const kg = [450, 120, 800, 300];
	const order = [...kg].sort((a, b) => a - b);
	const go = at(0) + 44;
	const m = tween(f, go, go + 26);
	const box = (t: string, sub: string, e: string, on: number, good: boolean, left: number) => (
		<div style={{position: 'absolute', left, top: 452, width: 830, height: 176, boxSizing: 'border-box', borderRadius: 28, background: 'white', border: `6px solid ${good ? colors.good : topic.accent}`, display: 'flex', alignItems: 'center', gap: 28, padding: '0 34px', transform: `scale(${pop(f, fps, on)})`}}>
			<span style={{fontSize: 100, lineHeight: 1.1}}>{e}</span>
			<div><div style={{fontSize: 50, fontWeight: 800, color: good ? colors.good : topic.accent, whiteSpace: 'nowrap'}}>{t}</div><div style={{fontSize: 42, fontWeight: 700, whiteSpace: 'nowrap'}}>{sub}</div></div>
		</div>
	);
	return (
		<div style={{position: 'relative', width: 1700, height: 640, margin: '0 auto'}}>
			<ShellPanel width={1700} height={236} size={60} title="Python" rows={[{t: '>>> ', input: 'sorted([450, 120, 800, 300])', typed: linear(f, 8, go - 10)}, {t: '[120, 300, 450, 800]', kind: 'good', show: appear(f, go, 6)}]} />
			{kg.map((k, i) => {
				const slot = interpolate(m, [0, 1], [i, order.indexOf(k)]);
				return <div key={k} style={{position: 'absolute', left: 360 + slot * 250, top: 262 - Math.sin(m * Math.PI) * (i % 2 ? 18 : -10), transform: `scale(${pop(f, fps, 6 + i * 4)})`}}><Sack size={140} /><div style={{position: 'absolute', left: 0, width: 140, top: 74, textAlign: 'center', fontSize: 54, lineHeight: 1, fontWeight: 800, color: BLUE}}>{k}</div></div>;
			})}
			{box('Bubble sort', 'to learn, or for 10 items', '📚', at(1), false, 0)}
			{box('sorted()', 'for real work', '✅', at(2), true, 870)}
		</div>
	);
};

/* --------------- try it: one pass; and the answer --------------- */

const PRICES = [50, 20, 40, 10, 60, 30];

export const PriceRow: Visual = ({beatFrame: f}) => {
	const pair = Math.sin(f / 10) > 0;
	return (
		<div style={{position: 'relative', height: 230, width: 980, paddingTop: 10}}>
			<div style={{display: 'flex', gap: 20}}>{PRICES.map((v, i) => <Card key={v} v={v} w={136} tone={i < 2 && pair ? 'hot' : 'plain'} />)}</div>
			<div style={{position: 'absolute', left: 104, top: 176, fontSize: 70, lineHeight: 1.1}}>👆🏾</div>
		</div>
	);
};

export const OnePass: Visual = ({beat, beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const at = cueAt(cues, beat, beats[beat].dur);
	const {ev, states} = bubbleSim(PRICES);
	const t = linear(f, 6, at(1)) * 5;
	const k = Math.min(4, Math.floor(t));
	const done = t >= 5;
	const e = ev[k];
	const st = states[k];
	return (
		<div style={{position: 'relative', width: 1700, height: 640, margin: '0 auto'}}>
			<div style={{position: 'absolute', left: 40, top: 100}}><BubbleLane items={PRICES} t={t} pitch={186} size={160} lock={f >= at(2)} /></div>
			<StepCounter value={Math.min(5, Math.floor(t))} label="comparisons" width={420} height={260} style={{position: 'absolute', left: 1240, top: 60}} />
			<div style={{position: 'absolute', left: 40, width: 1116, top: 370, textAlign: 'center', fontSize: 72, fontWeight: 800}}>
				{!done ? <><span style={{color: BLUE}}>{st[e.i]}</span> {e.swap ? '>' : '<'} <span style={{color: BLUE}}>{st[e.i + 1]}</span> <span style={{color: e.swap ? colors.bad : colors.good}}>{e.swap ? '→ swap' : '→ leave them'}</span></> : <span style={{color: colors.good, display: 'inline-block', transform: `scale(${pop(f, fps, at(2))})`}}>60 is in place ✓</span>}
			</div>
		</div>
	);
};

/* --------------- quiz: one block of time, then four --------------- */

export const QuizBlocks: Visual = ({beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const at = cueAt(cues, 0, beats[0].dur);
	const rev = at(2, 0.7);
	const on = f >= rev;
	const block = (key: number, p: number) => <div key={key} style={{width: 100, height: 100, borderRadius: 16, background: N2, color: 'white', fontSize: 46, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${p})`}}>2 s</div>;
	return (
		<div style={{display: 'flex', alignItems: 'center', gap: 50, height: 230, fontSize: 60, fontWeight: 800}}>
			<div style={{color: BLUE}}>8,000</div>
			{block(0, pop(f, fps, at(0)))}
			<div style={{width: 6, height: 190, background: colors.line, marginLeft: 40, marginRight: 40}} />
			<div style={{color: BLUE, opacity: appear(f, at(1))}}>16,000</div>
			{on ? <><div style={{display: 'grid', gridTemplateColumns: '100px 100px', gap: 12}}>{[0, 1, 2, 3].map((i) => block(i, pop(f, fps, rev + 14 + i * 9)))}</div><div style={{color: colors.good, transform: `scale(${pop(f, fps, rev + 54)})`}}>= 8 s</div></> : <div style={{fontSize: 130, color: N2, opacity: appear(f, at(1)), transform: `scale(${1 + 0.06 * Math.sin(f / 9)})`}}>?</div>}
		</div>
	);
};

export const visuals = {LorryHook, BubbleSort, CountCompare, MergeSort, RaceBars, BuiltIn, PriceRow, OnePass, QuizBlocks};
