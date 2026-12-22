import React from 'react';
import {interpolate, random, useVideoConfig} from 'remotion';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {BLUE, GrowthChart, RUNNERS, RunnerIcon, Sack, StepCounter, cueAt, fmt, linear, tween} from './11-01';
import {Badge} from './11-05';

/*
 * Binary search pieces (import from './11-06'):
 *   halvingPath(items, target)   the looks of a binary search: index, low, high, direction
 *   SackLine                     sacks hanging on a string; thrown-away ones fall and fade
 * As a visual, data only: "11-06/HalvingSearch"
 *   items, target, plan[beat] = [["look", cue, sayCue?], ["cut", cue], ...], sortAt (cue: mixed → sorted)
 */

export const halvingPath = (items: number[], target: number) => {
	const out: {i: number; lo: number; hi: number; dir: 'right' | 'left' | 'hit'}[] = [];
	let lo = 0;
	let hi = items.length - 1;
	while (lo <= hi) {
		const i = Math.floor((lo + hi) / 2);
		const dir = items[i] === target ? 'hit' : items[i] < target ? 'right' : 'left';
		out.push({i, lo, hi, dir});
		if (dir === 'hit') break;
		if (dir === 'right') lo = i + 1;
		else hi = i - 1;
	}
	return out;
};

/** The same "random" order every time, with `mid` in the middle and `last` at the end. */
export const jumble = (items: number[], mid?: number, last?: number) => {
	const a = [...items].sort((x, y) => random(`j${x}`) - random(`j${y}`));
	const put = (v: number | undefined, k: number) => {
		if (v === undefined) return;
		const i = a.indexOf(v);
		[a[i], a[k]] = [a[k], a[i]];
	};
	put(mid, Math.floor(a.length / 2));
	put(last, a.length - 1);
	return a;
};

export const SackLine: React.FC<{
	items: number[];
	/** where each item hangs (slot, may be a fraction); default: its index */
	slot?: (v: number, i: number) => number;
	/** 0..1: thrown away */
	gone?: (i: number) => number;
	hot?: number;
	hotP?: number;
	found?: boolean;
	width?: number;
	maxSize?: number;
	numSize?: number;
}> = ({items, slot, gone, hot = -1, hotP = 1, found, width = 1700, maxSize = 90, numSize = 34}) => {
	const c = width / items.length;
	const s = Math.min(maxSize, c - 3);
	return (
		<div style={{position: 'relative', width, height: s * 1.15 + numSize * 1.4 + 40}}>
			<div style={{position: 'absolute', left: 0, right: 0, top: 6, height: 7, borderRadius: 4, background: '#A9713A'}} />
			{items.map((v, i) => {
				const x = (slot ? slot(v, i) : i) * c + c / 2;
				const g = gone ? gone(i) : 0;
				const h = i === hot ? hotP : 0;
				const good = found && i === hot;
				return (
					<div key={v} style={{position: 'absolute', left: x - s / 2, top: 0, width: s, opacity: 1 - 0.84 * g, zIndex: h > 0 ? 3 : 1, transform: `translateY(${g * 34}px)`}}>
						<div style={{position: 'absolute', left: s / 2 - 2, top: 8, width: 4, height: 24, background: '#8B5E34'}} />
						<div style={{position: 'absolute', left: 0, top: 28, transform: `scale(${1 + 0.45 * h})`, transformOrigin: '50% 0'}}>
							<Sack size={s} glow={h} />
							{good ? <div style={{position: 'absolute', left: 0, width: s, top: s * 0.42, textAlign: 'center', fontSize: s * 0.6, lineHeight: 1, fontWeight: 800, color: colors.good}}>✓</div> : null}
						</div>
						<div style={{position: 'absolute', left: -30, width: s + 60, top: 30 + s * 1.15 + h * s * 0.52, textAlign: 'center', fontSize: numSize * (1 + 0.5 * h), lineHeight: 1.25, fontWeight: 800, color: good ? colors.good : BLUE}}>{v}</div>
					</div>
				);
			})}
		</div>
	);
};

/* --------------- hook: 1,000 cards halve to one --------------- */

export const HalvingHook: Visual = ({beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const at = cueAt(cues, 0, beats[0].dur);
	const seq = [1000, 500, 250, 125, 63, 32, 16, 8, 4, 2, 1];
	const u = linear(f, at(0), at(1)) * 10;
	const k = Math.min(10, Math.floor(u));
	const part = k >= 10 ? 0 : u - k;
	const h = (n: number) => 18 + 340 * Math.sqrt(n / 1000);
	const now = h(seq[k]);
	const next = k < 10 ? h(seq[k + 1]) : now;
	const slide = part > 0.35 ? Math.min(1, (part - 0.35) / 0.6) : 0;
	return (
		<div style={{position: 'relative', width: 760, height: 460}}>
			<div style={{position: 'absolute', left: 20, width: 420, bottom: 0, height: 14, background: '#8B5E34', borderRadius: 7}} />
			{[0, 1].map((half) => {
				if (half === 1 && (k >= 10 || f < at(0))) return null;
				const y = half === 0 ? next : now - next;
				const full = half === 0 ? (f < at(0) || k >= 10 ? now : next) : y;
				return <div key={half} style={{position: 'absolute', left: 90 + (half ? slide * 260 : 0), bottom: 14 + (half ? next : 0), width: 240, height: full, boxSizing: 'border-box', borderRadius: 8, border: `4px solid ${k >= 10 ? colors.good : '#B9AE97'}`, background: 'repeating-linear-gradient(180deg, #FFFFFF 0 6px, #CFC4AE 6px 8px)', opacity: half ? 1 - slide : 1}} />;
			})}
			<div style={{position: 'absolute', left: 0, width: 420, bottom: 24 + now, textAlign: 'center', fontSize: 72, lineHeight: 1.1, fontWeight: 800, color: BLUE}}>{fmt(seq[k])}{k >= 10 ? <span style={{color: colors.good}}> ✓</span> : ''}</div>
			<StepCounter value={k} label="guesses" width={280} height={210} style={{position: 'absolute', left: 470, top: 190}} />
			<div style={{position: 'absolute', left: 470, top: 60, fontSize: 90, lineHeight: 1.1, width: 280, textAlign: 'center', transform: `scale(${pop(f, fps, 10)})`}}>🤫</div>
		</div>
	);
};

/* --------------- linear search in a mixed pile --------------- */

const SACKS = Array.from({length: 31}).map((_, i) => 2 * (i + 1));
const MIXED = jumble(SACKS, 10, 46);

export const MixedPile: Visual = ({beat, beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const at = cueAt(cues, beat, beats[beat].dur);
	const u = linear(f, at(1), at(2) + 6);
	const n = f < at(1) ? 0 : Math.min(31, 1 + Math.floor(u * 31));
	const found = u >= 1;
	const per = 11;
	const pos = (i: number) => ({x: 30 + (i % per) * 107 + Math.floor(i / per) * 14, y: 20 + Math.floor(i / per) * 196});
	const cur = pos(Math.max(0, n - 1));
	return (
		<div style={{position: 'relative', width: 1700, height: 640, margin: '0 auto'}}>
			{MIXED.map((v, i) => {
				const p = pos(i);
				const seen = i < n - 1;
				const hot = i === n - 1;
				const s = pop(f, fps, 2 + i * 0.8);
				return (
					<div key={v} style={{position: 'absolute', left: p.x, top: p.y, opacity: seen ? 0.4 : 1, zIndex: hot ? 3 : 1, transform: `scale(${s * (hot ? 1.18 : 1)}) rotate(${hot ? 0 : (random(`m${v}`) - 0.5) * 24}deg)`}}>
						<Sack size={100} glow={hot ? 1 : 0} />
						<div style={{position: 'absolute', left: 0, width: 100, top: 44, textAlign: 'center', fontSize: 48, lineHeight: 1, fontWeight: 800, color: hot && found ? colors.good : BLUE}}>{v}</div>
					</div>
				);
			})}
			{n > 0 ? <div style={{position: 'absolute', left: cur.x + 34, top: cur.y + 106, fontSize: 84, lineHeight: 1.1, zIndex: 4}}>👆🏾</div> : null}
			<div style={{position: 'absolute', left: 1290, top: 0, width: 410, height: 110, borderRadius: 24, background: '#FCE9A8', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 54, fontWeight: 800, transform: `scale(${pop(f, fps, at(0))})`}}>Find&nbsp;<span style={{color: BLUE}}>46</span></div>
			<StepCounter value={n} label="looks" width={410} height={250} style={{position: 'absolute', left: 1290, top: 140}} />
			<div style={{position: 'absolute', left: 1290, top: 420, width: 410, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, opacity: appear(f, at(2) + 20)}}>
				<div style={{fontSize: 46, fontWeight: 800}}>Linear search</div>
				<div style={{display: 'flex', alignItems: 'center', gap: 20, transform: `scale(${pop(f, fps, at(3))})`}}><RunnerIcon k="n" size={96} frame={f} /><Badge text="O(n)" p={1} color={RUNNERS.n.color} size={64} /></div>
			</div>
		</div>
	);
};

/* --------------- the halving search, step by step --------------- */

type PlanStep = ['look' | 'cut', number, number?];

export const HalvingSearch: Visual = ({beat, beatFrame: f, beats, cues, items = SACKS, target = 46, plan = [], sortAt}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const at = cueAt(cues, beat, beats[beat].dur);
	const I = items as number[];
	const T = target as number;
	const path = halvingPath(I, T);
	const P = plan as PlanStep[][];
	const before = P.slice(0, beat).flat();
	const time = (kind: 'look' | 'cut', k: number, arg: 1 | 2 = 1) => {
		const old = before.filter((s) => s[0] === kind).length;
		if (k < old) return -999;
		const s = (P[beat] ?? []).filter((x) => x[0] === kind)[k - old];
		if (!s) return 1e9;
		return s[arg] === undefined ? 1e9 : at(s[arg]!);
	};
	const looks = path.filter((_, k) => f >= time('look', k)).length;
	const k = looks - 1;
	const cutP = path.map((_, j) => tween(f, time('cut', j), time('cut', j) + 16));
	const cur = k >= 0 ? path[k] : null;
	const found = cur?.dir === 'hit' && f >= time('cut', k);
	const sayT = cur ? Math.min(time('look', k, 2), time('cut', k) - 10) : 1e9;
	const say = cur ? appear(f, sayT) : 0;
	const mix = jumble(I);
	const sorted = sortAt === undefined || beat > 0 ? 1 : tween(f, at(sortAt as number) - 6, at(sortAt as number) + 30);
	const gone = (i: number) => {
		let g = 0;
		path.forEach((p, j) => {
			if (p.dir === 'hit') return;
			const out = p.dir === 'right' ? i <= p.i : i >= p.i;
			if (out) g = Math.max(g, cutP[j]);
		});
		return g;
	};
	const c = 1700 / I.length;
	let lo = 0;
	let hi = I.length - 1;
	path.forEach((p, j) => {
		if (p.dir === 'right') lo = interpolate(cutP[j], [0, 1], [lo, p.i + 1]);
		if (p.dir === 'left') hi = interpolate(cutP[j], [0, 1], [hi, p.i - 1]);
		if (p.dir === 'hit' && found) {
			const q = tween(f, time('cut', j), time('cut', j) + 10);
			lo = interpolate(q, [0, 1], [lo, p.i]);
			hi = interpolate(q, [0, 1], [hi, p.i]);
		}
	});
	return (
		<div style={{position: 'relative', width: 1700, height: 640, margin: '0 auto'}}>
			<SackLine items={I} slot={(v, i) => interpolate(sorted, [0, 1], [mix.indexOf(v), i])} gone={gone} hot={cur ? cur.i : -1} hotP={cur ? pop(f, fps, time('look', k)) : 0} found={found} />
			<div style={{position: 'absolute', left: lo * c + 2, width: Math.max(20, (hi - lo + 1) * c - 4), top: 208, height: 18, borderRadius: 9, background: found ? colors.good : topic.accent, opacity: sorted}} />
			<div style={{position: 'absolute', left: 0, top: 262, fontSize: 48, fontWeight: 800, background: '#FCE9A8', borderRadius: 20, padding: '6px 28px'}}>Find <span style={{color: BLUE}}>{T}</span></div>
			{cur ? (
				<div style={{position: 'absolute', left: 260, width: 960, top: 252, textAlign: 'center', fontSize: 66, fontWeight: 800, whiteSpace: 'nowrap', opacity: say}}>
					{found || cur.dir === 'hit' ? <span style={{color: colors.good}}>{I[cur.i]} = {T}. Found! ✓</span> : <><span style={{color: BLUE}}>{I[cur.i]}</span> is too {cur.dir === 'right' ? 'small' : 'big'} <span style={{color: topic.accent}}>{cur.dir === 'right' ? '→ go right' : '← go left'}</span></>}
				</div>
			) : null}
			<div style={{position: 'absolute', left: 0, top: 440, width: 1220, display: 'flex', gap: 14, alignItems: 'center'}}>
				{path.slice(0, looks).map((p, j) => (
					<React.Fragment key={j}>
						{j ? <span style={{fontSize: 56, fontWeight: 800, color: topic.accent}}>→</span> : null}
						<div style={{width: 154, height: 120, boxSizing: 'border-box', borderRadius: 22, background: 'white', border: `5px solid ${p.dir === 'hit' && found ? colors.good : j === k ? '#D98E04' : colors.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 66, fontWeight: 800, color: p.dir === 'hit' && found ? colors.good : BLUE, transform: `scale(${pop(f, fps, time('look', j))})`}}>{I[p.i]}</div>
					</React.Fragment>
				))}
			</div>
			<StepCounter value={looks} label="looks" sum={found ? `for ${I.length} sacks` : undefined} width={400} height={240} style={{position: 'absolute', left: 1290, top: 370}} />
		</div>
	);
};

/* --------------- why it is so fast --------------- */

export const FewLooks: Visual = ({beat, beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const at = cueAt(cues, beat, beats[beat].dur);
	const p = linear(f, at(1) - 10, at(4) - 10);
	const row = (n: string, looks: number, t: number, top: number, note?: string) => (
		<div key={n} style={{position: 'absolute', left: 0, top, width: 740, height: 118, boxSizing: 'border-box', borderRadius: 26, background: 'white', border: `5px solid ${note ? colors.good : colors.line}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 30px', fontSize: 54, fontWeight: 800, transform: `scale(${pop(f, fps, t)})`}}>
			<span style={{color: BLUE}}>{n}</span>
			<span style={{color: topic.accent}}>→</span>
			<span><span style={{color: BLUE, fontSize: 72}}>{looks}</span> looks{note ? <span style={{color: colors.good}}> {note}</span> : null}</span>
		</div>
	);
	/* a bar that loses half, again and again */
	const cyc = Math.max(0, f - at(0)) / 13;
	const k = Math.floor(cyc) % 9;
	const wide = 740 / Math.pow(2, k);
	return (
		<div style={{position: 'relative', width: 1700, height: 640, margin: '0 auto'}}>
			<div style={{position: 'absolute', left: 0, top: 10, width: 740, height: 74, borderRadius: 16, background: '#E9E1D0', overflow: 'hidden'}}>
				<div style={{position: 'absolute', right: 0, top: 0, bottom: 0, width: wide, background: topic.accent, borderRadius: 16}} />
			</div>
			<div style={{position: 'absolute', left: 0, top: 96, fontSize: 42, fontWeight: 800, color: colors.muted}}>½ away, ½ away, ½ away…</div>
			{row('1,000', 10, at(1), 180)}
			{row('1,000,000', 20, at(2), 484)}
			{row('2,000', 11, at(3), 332, '+1')}
			<div style={{position: 'absolute', left: 800, top: 0}}>
				<GrowthChart keys={['log', 'n']} p={p} frame={f} xMax={32} yMax={32} width={900} height={600} focus={f >= at(4) ? 'log' : null} labels={{log: f >= at(5) ? 'O(log n)' : 'log n', n: 'n'}} tagSize={42} xText="sacks →" yText="looks" />
			</div>
		</div>
	);
};

/* --------------- one rule: sorted --------------- */

const WRONG = jumble(SACKS, 10);

export const MustBeSorted: Visual = ({beat, beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const at = cueAt(cues, beat, beats[beat].dur);
	const m = tween(f, at(1) - 4, at(1) + 26);
	const mixed = f >= at(1);
	const hot = f >= at(2);
	const wob = Math.sin(f / 9) * 14;
	return (
		<div style={{position: 'relative', width: 1700, height: 640, margin: '0 auto'}}>
			<SackLine items={SACKS} slot={(v, i) => interpolate(m, [0, 1], [i, WRONG.indexOf(v)])} hot={hot ? SACKS.indexOf(10) : -1} hotP={pop(f, fps, at(2))} />
			<div style={{position: 'absolute', left: 0, right: 0, top: 220, display: 'flex', justifyContent: 'center'}}>
				{hot ? <div style={{fontSize: 110, lineHeight: 1, fontWeight: 800, color: colors.bad, transform: `scale(${pop(f, fps, at(2) + 12)})`}}>✗</div> : <Badge text={mixed ? 'mixed ✗' : 'SORTED ✓'} p={pop(f, fps, mixed ? at(1) : at(0))} color={mixed ? colors.bad : colors.good} size={72} />}
			</div>
			<div style={{position: 'absolute', left: 0, right: 0, top: 390, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 50, fontSize: 64, fontWeight: 800, opacity: appear(f, at(2) + 16)}}>
				<span style={{color: topic.accent, transform: `translateX(${-wob}px)`}}>← left?</span>
				<span style={{background: '#FCE9A8', borderRadius: 22, padding: '10px 34px'}}>Where is <span style={{color: BLUE}}>46</span>?</span>
				<span style={{color: topic.accent, transform: `translateX(${wob}px)`}}>right? →</span>
			</div>
			<div style={{position: 'absolute', left: 0, right: 0, top: 520, textAlign: 'center', fontSize: 50, fontWeight: 800, color: colors.bad, opacity: appear(f, at(2) + 30)}}>The middle sack tells you nothing</div>
		</div>
	);
};

/* --------------- the real run --------------- */

const RUN = ['n = 1000', '   linear: 1000 steps, 0.048 ms', '   binary: 10 steps, 0.005 ms', 'n = 100000', '   linear: 100000 steps, 4.383 ms', '   binary: 17 steps, 0.008 ms', 'n = 1000000', '   linear: 1000000 steps, 61.972 ms', '   binary: 20 steps, 0.011 ms'];

export const SearchTerminal: Visual = ({beat, beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const at = cueAt(cues, beat, beats[beat].dur);
	const cmd = 'python search_race.py';
	const L = 54;
	const lin = linear(f, at(1), at(2) - 14);
	const bin = linear(f, at(2), at(2) + 20);
	const lane = (top: number, name: string, k: 'n' | 'log', steps: number, ms: string, t: number, p: number, bar: number, done: boolean) => (
		<div style={{position: 'absolute', left: 980, top, width: 720, height: 238, boxSizing: 'border-box', borderRadius: 26, background: 'white', border: `5px solid ${done ? RUNNERS[k].color : colors.line}`, padding: '14px 28px', opacity: 0.3 + 0.7 * appear(f, t)}}>
			<div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}><span style={{fontSize: 46, fontWeight: 800, color: RUNNERS[k].color}}>{name}</span><span style={{fontSize: 46, fontWeight: 800, color: BLUE, opacity: done ? 1 : 0}}>{ms}</span></div>
			<div style={{fontSize: 66, lineHeight: 1.2, fontWeight: 800, color: BLUE}}>{fmt(steps)} <span style={{fontSize: 42, color: colors.muted}}>steps</span></div>
			<div style={{position: 'absolute', left: 28, bottom: 24, height: 18, width: 640, borderRadius: 9, background: '#EFE8DA'}} />
			<div style={{position: 'absolute', left: 28, bottom: 24, height: 18, width: Math.max(5, bar * 640 * p), borderRadius: 9, background: RUNNERS[k].color}} />
			<div style={{position: 'absolute', left: 6 + bar * 610 * p, bottom: 34}}><RunnerIcon k={k} size={58} frame={p > 0 && p < 1 ? f : undefined} /></div>
		</div>
	);
	return (
		<div style={{position: 'relative', width: 1700, height: 640, margin: '0 auto'}}>
			<div style={{position: 'absolute', left: 0, top: 0, width: 940, height: 640, background: '#1E2420', borderRadius: 26, overflow: 'hidden', fontFamily: mono, fontSize: 42, color: '#E8EDE9', whiteSpace: 'pre'}}>
				<div style={{height: 52, background: '#2C3430', color: '#AEB8B1', fontSize: 30, lineHeight: '50px', paddingLeft: 26}}>Terminal</div>
				<div style={{position: 'absolute', left: 30, top: 62}}><span style={{color: '#7FD18B'}}>$ </span>{cmd.slice(0, Math.round(linear(f, 2, 30) * cmd.length))}</div>
				{RUN.map((t, i) => {
					if (f < 36 + i * 2) return null;
					const hot = (i === 6 && f >= at(0)) || (i === 7 && f >= at(1)) || (i === 8 && f >= at(2));
					return <div key={t} style={{position: 'absolute', left: 16, right: 16, top: 122 + i * (L + 1), height: L, lineHeight: `${L}px`, paddingLeft: 12, borderRadius: 10, background: hot ? (i === 8 ? '#7FD18B' : '#FFD76A') : undefined, color: hot ? '#1E2420' : '#E8EDE9', fontWeight: hot ? 700 : 400, opacity: !hot && f >= at(0) ? 0.45 : 1}}>{t}</div>;
				})}
			</div>
			{lane(0, 'Linear search', 'n', 1000000 * lin, '61.972 ms', at(1), lin, 1, lin >= 1)}
			{lane(258, 'Binary search', 'log', 20 * bin, '0.011 ms', at(2), bin, 0.0002, bin >= 1)}
			<div style={{position: 'absolute', left: 980, width: 720, top: 526, display: 'flex', justifyContent: 'center'}}><Badge text="Same answer ✓" p={pop(f, fps, at(3))} color={colors.good} size={60} /></div>
		</div>
	);
};

/* --------------- try it and quiz pictures --------------- */

export const GuessTry: Visual = ({beatFrame: f}) => {
	const topic = useTopic();
	const p = appear(f, 40, 24);
	return (
		<div style={{position: 'relative', width: 1000, height: 260}}>
			<div style={{position: 'absolute', left: 40, width: 900, top: 120, height: 30, borderRadius: 15, background: '#D9D2C3'}} />
			<div style={{position: 'absolute', left: 40, width: 900 * p, top: 120, height: 30, borderRadius: 15, background: topic.accent}} />
			{[[1, 40], [100, 940]].map(([v, x]) => <div key={v} style={{position: 'absolute', left: x - 80, width: 160, top: 166, textAlign: 'center', fontSize: 56, fontWeight: 800, color: BLUE}}>{v}</div>)}
			<div style={{position: 'absolute', left: 390, width: 200, top: 0, textAlign: 'center', fontSize: 50, fontWeight: 800, opacity: p}}>middle?<div style={{height: 60, width: 8, background: colors.ink, margin: '0 auto', borderRadius: 4, transform: `scaleY(${1 + 0.1 * Math.sin(f / 8)})`}} /></div>
		</div>
	);
};

const SEVEN = [3, 8, 15, 21, 30, 42, 57];

export const QuizSacks: Visual = ({beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const at = cueAt(cues, 0, beats[0].dur);
	/* cues: [reveal, "the middle", "bigger", "whose middle"] */
	const [a, b, c] = [at(1), at(2), at(3)];
	const cut = tween(f, b + 10, b + 26);
	const hot = f >= c ? 5 : f >= a ? 3 : -1;
	return (
		<div style={{position: 'relative', display: 'flex', gap: 60, alignItems: 'center'}}>
			<SackLine items={SEVEN} width={1080} maxSize={96} numSize={48} gone={(i) => (i <= 3 ? cut : 0)} hot={hot} hotP={hot < 0 ? 0 : pop(f, fps, hot === 5 ? c : a)} found={hot === 5 && f >= c + 12} />
			{hot >= 0 ? <StepCounter value={hot === 5 ? 2 : 1} label="looks" width={260} height={190} /> : <div style={{fontSize: 56, fontWeight: 800, background: '#FCE9A8', borderRadius: 22, padding: '10px 30px'}}>Find <span style={{color: BLUE}}>42</span></div>}
		</div>
	);
};

export const visuals = {HalvingHook, MixedPile, HalvingSearch, FewLooks, MustBeSorted, SearchTerminal, GuessTry, QuizSacks};
