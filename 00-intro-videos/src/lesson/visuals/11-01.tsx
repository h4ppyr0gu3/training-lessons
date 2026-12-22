import React from 'react';
import {Easing, interpolate, useVideoConfig} from 'remotion';
import {appear, colors, font, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {ShellPanel} from './2-13';

/*
 * Shared Big O pieces for Topic 11 (import them from './11-01'):
 *   RUNNERS, RunnerIcon   the six runners: colour, symbol, icon, growth function
 *   GrowthChart           curves drawn as n grows; a runner rides the tip of each one
 *   StepCounter           big blue step counter, with an optional badge ("×4") and runner
 *   Sack, Bean, BeanTray, Stopwatch, tween, useCues
 * As visuals in JSON: "11-01/GrowthCurves" (props below).
 * The code panel that counts steps is "11-02/CodeStepper".
 */

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const BLUE = '#1F5FA8';
export const fmt = (n: number) => Math.round(n).toLocaleString('en-US');

/** 0 → 1 between two frames, eased. Safe when b <= a. */
export const tween = (f: number, a: number, b: number) =>
	interpolate(f, [a, Math.max(a + 1, b)], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
/** 0 → 1 between two frames, steady speed. */
export const linear = (f: number, a: number, b: number) => interpolate(f, [a, Math.max(a + 1, b)], [0, 1], clamp);

/** props.cues[beat][i] = fraction of the beat; gives the frame of cue i (the beat's end if missing). */
export const cueAt = (cues: unknown, beat: number, dur: number) => (i: number, fallback = 1) =>
	((cues as number[][] | undefined)?.[beat]?.[i] ?? fallback) * dur;

/* ------------------------------------------------------------------ */
/* The six runners (same colours and icons as the race in 0-10)        */
/* ------------------------------------------------------------------ */

export type RunnerKey = 'one' | 'log' | 'n' | 'nlogn' | 'n2' | 'exp';
export const RUNNERS: Record<RunnerKey, {f: (n: number) => number; sym: string; name: string; icon: string; color: string; how: string}> = {
	one: {f: () => 1, sym: 'O(1)', name: '1', icon: '🧍🏾', color: '#5B6660', how: 'stands still'},
	log: {f: (n) => Math.log2(n), sym: 'O(log n)', name: 'log n', icon: '🐢', color: '#23867A', how: 'tortoise'},
	n: {f: (n) => n, sym: 'O(n)', name: 'n', icon: '🚶🏾', color: '#3567C9', how: 'walking'},
	nlogn: {f: (n) => n * Math.log2(n), sym: 'O(n log n)', name: 'n log n', icon: '🚶🏾', color: '#B07A06', how: 'fast walking'},
	n2: {f: (n) => n * n, sym: 'O(n²)', name: 'n²', icon: '🏃🏾', color: '#8E3FB0', how: 'running'},
	exp: {f: (n) => Math.pow(2, n), sym: 'O(2ⁿ)', name: '2ⁿ', icon: '🚀', color: '#E0550B', how: 'rocket'},
};
export const RUNNER_ORDER: RunnerKey[] = ['one', 'log', 'n', 'nlogn', 'n2', 'exp'];

/** The runner facing right. Pass a frame to make it move on the spot. */
export const RunnerIcon: React.FC<{k: RunnerKey; size?: number; frame?: number}> = ({k, size = 56, frame}) => {
	const speed = {one: 0, log: 26, n: 11, nlogn: 7, n2: 4, exp: 2.5}[k];
	const bob = frame === undefined || !speed ? 0 : Math.abs(Math.sin(frame / speed)) * size * 0.07;
	const flip = k === 'n' || k === 'nlogn' || k === 'n2' || k === 'log';
	return (
		<span style={{display: 'inline-block', position: 'relative', fontSize: size, lineHeight: 1.15, transform: `translateY(${-bob}px)`}}>
			{k === 'nlogn' ? (
				<svg width={size * 0.34} height={size * 0.6} style={{position: 'absolute', left: -size * 0.2, top: size * 0.32}}>
					{[0.1, 0.45, 0.8].map((y, i) => (
						<line key={y} x1={i === 1 ? 0 : size * 0.09} x2={size * 0.32} y1={size * 0.6 * y} y2={size * 0.6 * y} stroke={RUNNERS.nlogn.color} strokeWidth={Math.max(3, size * 0.07)} strokeLinecap="round" />
					))}
				</svg>
			) : null}
			<span style={{display: 'inline-block', transform: k === 'exp' ? 'rotate(-45deg)' : flip ? 'scaleX(-1)' : undefined}}>{RUNNERS[k].icon}</span>
		</span>
	);
};

/* ------------------------------------------------------------------ */
/* GrowthChart: the curves are drawn as n grows (p goes 0 → 1).        */
/*   keys     which runners           p       how far along the n axis */
/*   xMax     largest n               yMax    top of the steps axis    */
/*   focus    one key drawn strong, the others faint                   */
/*   labels   text on the tags (default O(...)); tags=false hides them */
/* ------------------------------------------------------------------ */

export const GrowthChart: React.FC<{
	keys: RunnerKey[];
	p: number;
	frame?: number;
	xMax?: number;
	yMax?: number;
	width?: number;
	height?: number;
	focus?: RunnerKey | null;
	labels?: Partial<Record<RunnerKey, string>>;
	tags?: boolean;
	tagSize?: number;
	/** the axis words */
	xText?: string;
	yText?: string;
	style?: React.CSSProperties;
}> = ({keys, p, frame, xMax = 10, yMax = 30, width = 1700, height = 600, focus = null, labels = {}, tags = true, tagSize = 40, xText = 'n  (how many) →', yText = 'steps', style}) => {
	const small = height < 340;
	const ox = small ? 22 : 80;
	const top = tags ? tagSize * 2.1 : 14;
	const bottom = small ? 48 : 58;
	const right = tags ? tagSize * 6.8 : 24;
	const W = width - ox - right;
	const H = height - top - bottom;
	const X = (n: number) => ox + ((n - 1) / (xMax - 1)) * W;
	const Y = (v: number) => top + H - (v / yMax) * H;
	const nNow = 1 + Math.max(0, Math.min(1, p)) * (xMax - 1);
	const id = `gc-${keys.join('')}-${width}-${height}`;
	const defs = keys.map((k) => {
		const d = RUNNERS[k];
		let exit = nNow;
		const off = d.f(nNow) > yMax;
		if (off) {
			let lo = 1;
			let hi = nNow;
			for (let i = 0; i < 30; i++) {
				const m = (lo + hi) / 2;
				if (d.f(m) > yMax) hi = m;
				else lo = m;
			}
			exit = lo;
		}
		return {k, d, off, x: X(exit), y: off ? top : Y(d.f(nNow))};
	});
	const op = (k: RunnerKey) => (focus && focus !== k ? 0.22 : 1);
	const tagH = tagSize * 1.5;
	/* tags on the right of a tip: spread them so they never overlap */
	const side = defs.filter((t) => !t.off).sort((a, b) => b.y - a.y);
	let floor = top + H + tagH * 0.5;
	const sideY: Record<string, number> = {};
	for (const t of side) {
		const y = Math.min(t.y, floor - tagH * 0.5);
		sideY[t.k] = y;
		floor = y - tagH * 0.5;
	}
	const above = defs.filter((t) => t.off).sort((a, b) => a.x - b.x);
	return (
		<div style={{position: 'relative', width, height, ...style}}>
			<svg width={width} height={height} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
				<defs>
					<clipPath id={id}>
						<rect x={ox - 6} y={top} width={W + 20} height={H + 8} />
					</clipPath>
				</defs>
				{small ? null : [0.25, 0.5, 0.75, 1].map((g) => <line key={g} x1={ox} x2={ox + W} y1={top + H - g * H} y2={top + H - g * H} stroke={colors.line} strokeWidth={3} />)}
				<line x1={ox} y1={top + H} x2={ox + W} y2={top + H} stroke={colors.ink} strokeWidth={5} strokeLinecap="round" />
				<line x1={ox} y1={top} x2={ox} y2={top + H} stroke={colors.ink} strokeWidth={5} strokeLinecap="round" />
				<g clipPath={`url(#${id})`}>
					{defs.map(({k, d}) => (
						<polyline
							key={k}
							points={Array.from({length: 121}).map((_, i) => {
								const n = 1 + ((nNow - 1) * i) / 120;
								return `${X(n).toFixed(1)},${Math.max(-3000, Y(d.f(n))).toFixed(1)}`;
							}).join(' ')}
							fill="none" stroke={d.color} strokeWidth={focus === k ? 13 : 9} strokeLinecap="round" strokeLinejoin="round" opacity={op(k)}
						/>
					))}
				</g>
			</svg>
			<div style={{position: 'absolute', left: ox, width: W, top: top + H + 6, textAlign: 'right', fontSize: small ? 34 : 38, fontWeight: 800, color: colors.muted, whiteSpace: 'pre'}}>{small ? 'n →' : xText}</div>
			<div style={{position: 'absolute', left: ox - 46, top: top + H - 6, height: H, width: 0, transform: 'rotate(-90deg)', transformOrigin: 'left top', fontSize: small ? 0 : 38, fontWeight: 800, color: colors.muted, whiteSpace: 'nowrap'}}>{yText} →</div>
			{tags && p > 0 ? defs.map((t) => {
				const text = labels[t.k] ?? t.d.sym;
				const i = above.indexOf(t);
				const left = t.off && i === 0 && above.length > 1;
				return (
					<div
						key={t.k}
						style={{
							position: 'absolute', height: tagH, display: 'flex', alignItems: 'center', gap: tagSize * 0.25, whiteSpace: 'nowrap',
							fontSize: tagSize, fontWeight: 800, color: t.d.color, opacity: op(t.k),
							...(t.off
								? {top: top - tagH - 8, ...(left ? {right: width - t.x - tagSize * 0.8} : {left: t.x - tagSize * 0.3})}
								: {top: sideY[t.k] - tagH * 0.5, left: t.x + 10}),
							flexDirection: left ? 'row-reverse' : 'row',
							paddingLeft: t.k === 'nlogn' ? tagSize * 0.3 : 0,
						}}
					>
						<RunnerIcon k={t.k} size={tagSize * (focus === t.k ? 1.6 : 1.25)} frame={frame} />
						<span>{text}</span>
					</div>
				);
			}) : null}
		</div>
	);
};

/**
 * GrowthCurves: GrowthChart as a lesson visual, data only.
 * props: keys, xMax, yMax, labels, window[beat] = [from, to] when the curves are drawn
 * (a later beat without a window keeps them), focus[beat] = keys lit one after another,
 * at the fractions in cues[beat] ('' = all).
 */
export const GrowthCurves: Visual = ({beat, beatFrame, beats, keys = RUNNER_ORDER, xMax = 10, yMax = 30, labels = {}, window = [[0.05, 0.8]], focus = [], cues}) => {
	const dur = beats[beat].dur;
	const at = cueAt(cues, beat, dur);
	const w = (window as ([number, number] | null)[])[beat];
	const p = w ? linear(beatFrame, w[0] * dur, w[1] * dur) : 1;
	const list = (focus as string[][])[beat] ?? [];
	let now = '';
	list.forEach((k, i) => {
		if (beatFrame >= at(i)) now = k;
	});
	return <GrowthChart keys={keys as RunnerKey[]} p={p} frame={beatFrame} xMax={xMax as number} yMax={yMax as number} labels={labels as Partial<Record<RunnerKey, string>>} focus={(now || null) as RunnerKey | null} height={640} tagSize={46} />;
};

/* ------------------------------------------------------------------ */
/* StepCounter: the big blue number                                    */
/* ------------------------------------------------------------------ */

export const StepCounter: React.FC<{
	value: number | string;
	label?: string;
	width?: number;
	height?: number;
	/** 0..1: a small bounce when it ticks */
	tick?: number;
	/** e.g. "×4"; badgeP 0..1 (use pop) */
	badge?: string;
	badgeP?: number;
	runner?: RunnerKey;
	runnerP?: number;
	frame?: number;
	/** small line under the number, e.g. "10 × 10" */
	sum?: string;
	style?: React.CSSProperties;
}> = ({value, label = 'steps', width = 460, height = 250, tick = 0, badge, badgeP = 0, runner, runnerP = 0, frame, sum, style}) => {
	const topic = useTopic();
	const txt = typeof value === 'number' ? fmt(value) : value;
	const size = Math.min(height * 0.52, (width - (runnerP > 0 ? 170 : 60)) / (txt.length * 0.6));
	return (
		<div style={{position: 'relative', width, height, boxSizing: 'border-box', background: 'white', border: `5px solid ${topic.accent}`, borderRadius: 28, boxShadow: `0 10px 0 ${topic.soft}`, ...style}}>
			<div style={{position: 'absolute', left: 0, right: runnerP > 0 ? 130 * Math.min(1, runnerP) : 0, top: 0, bottom: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
				<div style={{fontSize: size, lineHeight: 1.05, fontWeight: 800, color: BLUE, transform: `scale(${1 + 0.08 * tick})`, fontVariantNumeric: 'tabular-nums'}}>{txt}</div>
				<div style={{fontSize: Math.min(40, height * 0.18), fontWeight: 800, color: colors.muted, whiteSpace: 'nowrap'}}>{sum ?? label}</div>
			</div>
			{runner && runnerP > 0 ? (
				<div style={{position: 'absolute', right: 18, top: 0, bottom: 0, width: 130, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: `scale(${runnerP})`}}>
					<RunnerIcon k={runner} size={96} frame={frame} />
					<div style={{fontSize: 44, fontWeight: 800, color: RUNNERS[runner].color, whiteSpace: 'nowrap'}}>{RUNNERS[runner].name}</div>
				</div>
			) : null}
			{badge && badgeP > 0 ? (
				<div style={{position: 'absolute', left: -34, top: -30, background: BLUE, color: 'white', borderRadius: 20, fontSize: 58, fontWeight: 800, padding: '0 22px', transform: `scale(${badgeP}) rotate(-6deg)`}}>{badge}</div>
			) : null}
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* Small farm things                                                   */
/* ------------------------------------------------------------------ */

export const Sack: React.FC<{size?: number; glow?: number; label?: string}> = ({size = 80, glow = 0, label}) => (
	<svg width={size} height={size * 1.15} viewBox="0 0 60 69" style={{overflow: 'visible', display: 'block'}}>
		{glow > 0 ? <ellipse cx={30} cy={40} rx={33} ry={33} fill="#FFD76A" opacity={glow} /> : null}
		<path d="M20 14 Q14 4 20 3 Q30 8 40 3 Q46 4 40 14 Z" fill="#E6CB98" stroke="#A9713A" strokeWidth={2.5} strokeLinejoin="round" />
		<path d="M19 16 Q3 34 6 58 Q8 66 30 66 Q52 66 54 58 Q57 34 41 16 Z" fill="#DDBB82" stroke="#A9713A" strokeWidth={2.5} />
		<rect x={17} y={12.5} width={26} height={5} rx={2.5} fill="#8B5E34" />
		{label ? <text x={30} y={50} textAnchor="middle" fontSize={24} fontWeight={800} fill={colors.ink} fontFamily={font}>{label}</text> : null}
	</svg>
);

/** A bean for use inside an <svg>. */
export const Bean: React.FC<{x: number; y: number; r: number; color?: string; opacity?: number}> = ({x, y, r, color = '#8A3B1C', opacity = 1}) => (
	<g transform={`translate(${x} ${y}) rotate(-28)`} opacity={opacity}>
		<ellipse rx={r} ry={r * 0.68} fill={color} />
		{r > 5 ? <ellipse cx={-r * 0.25} cy={-r * 0.24} rx={r * 0.34} ry={r * 0.14} fill="white" opacity={0.5} /> : null}
	</g>
);

/** cols × rows places; `count` of them hold a bean, filled row by row. One bean = one step. */
export const BeanTray: React.FC<{cols: number; rows: number; count: number; width: number; height: number; style?: React.CSSProperties}> = ({cols, rows, count, width, height, style}) => {
	const c = Math.min((width - 40) / cols, (height - 40) / rows, 58);
	const ox = (width - c * cols) / 2;
	const oy = (height - c * rows) / 2;
	return (
		<svg width={width} height={height} style={{background: '#EAD9B8', borderRadius: 28, border: '5px solid #C9A56B', boxSizing: 'border-box', ...style}} viewBox={`0 0 ${width} ${height}`}>
			{Array.from({length: cols * rows}).map((_, i) => {
				const x = ox + ((i % cols) + 0.5) * c;
				const y = oy + (Math.floor(i / cols) + 0.5) * c;
				return i < count ? <Bean key={i} x={x} y={y} r={c * 0.42} /> : <circle key={i} cx={x} cy={y} r={Math.max(1.5, c * 0.1)} fill="#C9A56B" />;
			})}
		</svg>
	);
};

export const Stopwatch: React.FC<{size?: number; /** turns of the hand */ turns: number; color?: string}> = ({size = 120, turns, color = colors.ink}) => (
	<svg width={size} height={size * 1.12} viewBox="0 0 100 112" style={{display: 'block'}}>
		<rect x={43} y={1} width={14} height={12} rx={3} fill={color} />
		<circle cx={50} cy={61} r={44} fill="white" stroke={color} strokeWidth={8} />
		{Array.from({length: 12}).map((_, i) => <line key={i} x1={50} y1={24} x2={50} y2={29} stroke={color} strokeWidth={3} transform={`rotate(${i * 30} 50 61)`} />)}
		<path d={`M50 61 L50 27`} stroke={colors.bad} strokeWidth={6} strokeLinecap="round" transform={`rotate(${turns * 360} 50 61)`} />
		<circle cx={50} cy={61} r={6} fill={color} />
	</svg>
);

/* ------------------------------------------------------------------ */
/* 11.1 hook: one thin book becomes a stack up to the ceiling          */
/* ------------------------------------------------------------------ */

const BOOKS = ['#9A3412', '#2E7D4F', '#1F5FA8', '#B07A06', '#8E3FB0'];

export const BookStack: Visual = ({beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const at = cueAt(cues, 0, beats[0].dur);
	const p = tween(f, at(0, 0.5), at(1, 0.7));
	const N = 13;
	const shown = 1 + p * (N - 1);
	const members = Math.round(40 * Math.pow(1250, p));
	return (
		<div style={{position: 'relative', width: 760, height: 460}}>
			<div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 16, background: '#B9AE97', borderRadius: 8}} />
			<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 16, background: '#8B5E34', borderRadius: 8}} />
			<div style={{position: 'absolute', left: 60, bottom: 12, fontSize: 230, lineHeight: 1.1, transform: `scale(${pop(f, fps, 6)})`, transformOrigin: '50% 100%'}}>👩🏾‍💼</div>
			{p > 0.6 ? <div style={{position: 'absolute', left: 285, bottom: 220, fontSize: 80, transform: `scale(${pop(f, fps, at(1, 0.7))})`}}>😰</div> : null}
			{Array.from({length: N}).map((_, i) => {
				const a = Math.max(0, Math.min(1, shown - i));
				if (a <= 0) return null;
				return (
					<div key={i} style={{position: 'absolute', left: 440 + ((i * 37) % 30) - 15, bottom: 16 + i * 32.4 + (1 - a) * 90, width: 260, height: 32, opacity: a, borderRadius: '8px 4px 4px 8px', background: BOOKS[i % 5], borderRight: '14px solid #F3EBD8', boxSizing: 'border-box', borderBottom: '3px solid rgba(0,0,0,.25)'}} />
				);
			})}
			<div style={{position: 'absolute', left: 40, top: 40, width: 380, textAlign: 'center', fontSize: 50, fontWeight: 800, color: BLUE}}>{fmt(members)} <span style={{color: colors.ink, fontSize: 40}}>members</span></div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* 11.1 beats 1-2: three ways to do the same job                       */
/* ------------------------------------------------------------------ */

export const ThreeWays: Visual = ({beat, beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const at = cueAt(cues, beat, beats[beat].dur);
	const dur = beats[beat].dur;
	const start = beat === 0 ? at(3) : at(0) + 26;
	const ends = beat === 0 ? [start + 8, start + 8, start + 8] : [at(1) + 14, at(2) + 24, 1e9];
	const n = beat === 0 ? 10 : Math.round(10 * Math.pow(100000, tween(f, at(0), at(0) + 24)));
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			<div style={{position: 'absolute', left: 0, top: 0, fontSize: 64, fontWeight: 800}}>📒 <span style={{color: BLUE}}>{fmt(n)}</span> records</div>
			{beat === 1 ? (
				<div style={{position: 'absolute', right: 0, top: 6, display: 'flex', gap: 16}}>
					{['Same computer', 'Same data', 'Different method'].map((t, i) => (
						<div key={t} style={{fontSize: 38, fontWeight: 800, borderRadius: 18, padding: '10px 20px', background: i === 2 ? topic.accent : 'white', color: i === 2 ? 'white' : colors.ink, border: `4px solid ${i === 2 ? topic.accent : colors.line}`, transform: `scale(${pop(f, fps, at(5 + i))})`}}>{t}</div>
					))}
				</div>
			) : null}
			{[0, 1, 2].map((i) => {
				const p = i === 2 && beat === 1 ? 0.09 * linear(f, start, dur) : beat === 0 ? tween(f, start, ends[i]) : linear(f, start, ends[i]);
				const done = f >= ends[i];
				const named = beat === 0 ? f >= at(i) : f >= at(1 + i);
				const nameNow = beat === 0 ? f >= at(i) && f < at(i + 1) : false;
				const s = nameNow ? 1 + 0.03 * pop(f, fps, at(i)) : 1;
				const turning = Math.max(0, Math.min(f, ends[i]) - start) / 40;
				return (
					<div key={i} style={{position: 'absolute', left: 0, right: 0, top: 112 + i * 178, height: 160, borderRadius: 28, background: 'white', border: `5px solid ${nameNow ? topic.accent : done ? colors.good : colors.line}`, display: 'flex', alignItems: 'center', gap: 34, padding: '0 34px', boxSizing: 'border-box', opacity: beat === 0 && !named ? 0.35 : 1, transform: `scale(${s})`}}>
						<div style={{fontSize: 54, fontWeight: 800, width: 160, whiteSpace: 'nowrap'}}>Way {i + 1}</div>
						<div style={{flex: 1, height: 64, borderRadius: 32, background: '#EFE8DA', overflow: 'hidden'}}>
							<div style={{height: '100%', width: `${p * 100}%`, borderRadius: 32, background: done ? colors.good : '#D98E04'}} />
						</div>
						<Stopwatch size={112} turns={turning} />
						<div style={{width: 290, fontSize: 42, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 14, color: done ? colors.good : '#A86A00'}}>
							{done ? <><span style={{fontSize: 76, transform: `scale(${pop(f, fps, ends[i])})`}}>✓</span> done</> : f > start ? <><span style={{display: 'inline-block', fontSize: 60, transform: `rotate(${Math.floor(f / 24) * 180}deg)`}}>⏳</span>{i === 2 && beat === 1 && f > at(3) ? 'still running' : 'running'}</> : null}
						</div>
					</div>
				);
			})}
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* 11.1 beat 3: not seconds, but what happens when the data doubles    */
/* ------------------------------------------------------------------ */

const Laptop: React.FC<{text: string; turns: number; children?: React.ReactNode}> = ({text, turns}) => (
	<div style={{width: 560, textAlign: 'center'}}>
		<div style={{margin: '0 auto', width: 440, height: 270, borderRadius: 24, background: '#2C3430', padding: 18, boxSizing: 'border-box'}}>
			<div style={{background: '#EAF2FB', borderRadius: 12, height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24}}>
				<Stopwatch size={120} turns={turns} />
				<span style={{fontSize: 60, fontWeight: 800, color: BLUE, width: 170, textAlign: 'left'}}>{text}</span>
			</div>
		</div>
		<div style={{height: 26, borderRadius: '0 0 26px 26px', background: '#56615B', margin: '0 10px'}} />
	</div>
);

/** A tin cup with beans. */
export const Cup: React.FC<{beans: number; width?: number; color?: string}> = ({beans, width = 220, color = '#7E8C96'}) => {
	const per = 6;
	return (
		<svg width={width} height={width * 0.95} viewBox="0 0 200 190" style={{overflow: 'visible', display: 'block'}}>
			<path d="M160 70 Q202 72 192 112 Q182 142 152 138" fill="none" stroke={color} strokeWidth={13} />
			<path d="M20 34 L34 178 Q36 186 46 186 L140 186 Q150 186 152 178 L166 34 Z" fill="#F4F7F9" stroke={color} strokeWidth={7} />
			{Array.from({length: Math.floor(beans)}).map((_, i) => {
				const row = Math.floor(i / per);
				return <Bean key={i} x={48 + (i % per) * 18 + (row % 2) * 6 - row * 0.6} y={172 - row * 16} r={10} />;
			})}
			<ellipse cx={93} cy={34} rx={74} ry={12} fill="none" stroke={color} strokeWidth={7} />
		</svg>
	);
};

export const DoubleQuestion: Visual = ({beat, beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const at = cueAt(cues, beat, beats[beat].dur);
	const sw = at(2) - 12;
	if (f < sw) {
		const run = (stop: number) => Math.min(f / 60, stop);
		const cross = tween(f, at(1), at(1) + 14);
		return (
			<div style={{height: 640, opacity: 1 - tween(f, sw - 8, sw), textAlign: 'center'}}>
				<div style={{fontSize: 52, fontWeight: 800, marginTop: 20}}>Same program, two laptops</div>
				<div style={{display: 'flex', justifyContent: 'center', gap: 160, marginTop: 36}}>
					{[['New laptop', 0.25], ['Old laptop', 0.85]].map(([t, s], i) => (
						<div key={i} style={{transform: `scale(${pop(f, fps, 6 + i * 10)})`}}><Laptop text={f / 60 >= (s as number) ? 'done' : '…'} turns={run(s as number)} /><div style={{fontSize: 44, fontWeight: 800, marginTop: 8}}>{t as string}</div></div>
					))}
				</div>
				<div style={{fontSize: 60, fontWeight: 800, marginTop: 24, color: colors.bad, opacity: cross}}>✗ Seconds change from laptop to laptop</div>
			</div>
		);
	}
	const dbl = tween(f, at(2), at(2) + 24);
	const opts = [{b: 5, t: 'the same?'}, {b: 10, t: 'double?'}, {b: 20, t: 'four times?'}];
	return (
		<div style={{position: 'relative', height: 640, opacity: appear(f, sw, 10)}}>
			<div style={{position: 'absolute', left: 0, width: 610, top: 0, height: 630, background: 'white', borderRadius: 32, border: `5px solid ${colors.line}`, boxSizing: 'border-box'}}>
				<div style={{textAlign: 'center', fontSize: 50, fontWeight: 800, marginTop: 22}}>Data: <span style={{color: BLUE}}>{dbl > 0.5 ? 20 : 10}</span> sacks {dbl > 0.5 ? <span style={{color: topic.accent}}>×2</span> : null}</div>
				{Array.from({length: 20}).map((_, i) => {
					const a = i < 10 ? 1 : dbl;
					return a > 0 ? <div key={i} style={{position: 'absolute', left: 40 + (i % 5) * 108, top: 112 + Math.floor(i / 5) * 124 - (1 - a) * 50, opacity: a}}><Sack size={92} /></div> : null;
				})}
			</div>
			<div style={{position: 'absolute', left: 660, top: 280, fontSize: 90, fontWeight: 800, color: topic.accent, transform: `scale(${pop(f, fps, at(2) + 20)})`}}>→</div>
			<div style={{position: 'absolute', left: 790, top: 0, right: 0, textAlign: 'center', fontSize: 50, fontWeight: 800, opacity: appear(f, at(2) + 24)}}>Work? (beans = steps)</div>
			{opts.map((o, i) => {
				const s = pop(f, fps, at(2) + 34 + i * 8);
				const named = appear(f, at(3 + i));
				return (
					<div key={i} style={{position: 'absolute', left: 790 + i * 306, top: 90, width: 290, height: 540, borderRadius: 32, background: 'white', border: `5px solid ${named > 0 ? topic.accent : colors.line}`, boxSizing: 'border-box', transform: `scale(${s})`, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
						<div style={{fontSize: 150, fontWeight: 800, color: topic.accent, lineHeight: 1.1, transform: `rotate(${Math.sin((f + i * 20) / 14) * 6}deg)`}}>?</div>
						<Cup beans={o.b * linear(f, at(3 + i) + 4, at(3 + i) + 26)} width={210} />
						<div style={{fontSize: 46, fontWeight: 800, marginTop: 34, whiteSpace: 'nowrap', opacity: named}}>{o.t}</div>
					</div>
				);
			})}
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* 11.1 beat 5: 1 second or 11 and a half days                         */
/* ------------------------------------------------------------------ */

export const TwoClocks: Visual = ({beat, beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const at = cueAt(cues, beat, beats[beat].dur);
	const days = 11.574 * tween(f, at(3) + 10, at(4) + 30);
	const page = Math.min(12, Math.floor(days) + 1);
	const flip = days % 1;
	const card = (color: string, start: number, children: React.ReactNode) => (
		<div style={{width: 825, height: 520, background: 'white', borderRadius: 34, border: `6px solid ${color}`, boxSizing: 'border-box', position: 'relative', opacity: 0.25 + 0.75 * appear(f, start), overflow: 'hidden'}}>{children}</div>
	);
	return (
		<div style={{height: 640}}>
			<div style={{height: 100, fontSize: 48, fontWeight: 800, textAlign: 'center', transform: `scale(${pop(f, fps, at(0))})`}}>💻 Pretend: <span style={{color: BLUE}}>1,000,000</span> steps every second</div>
			<div style={{display: 'flex', justifyContent: 'space-between'}}>
				{card(RUNNERS.n.color, at(1), <>
					<div style={{position: 'absolute', left: 30, top: 14, display: 'flex', gap: 18, alignItems: 'center', fontSize: 64, fontWeight: 800, color: RUNNERS.n.color}}><RunnerIcon k="n" size={90} frame={f < at(2) + 20 && f > at(1) ? f : undefined} /> n</div>
					<div style={{position: 'absolute', left: 290, top: 120}}><Stopwatch size={230} turns={tween(f, at(2) - 6, at(2) + 6) / 60 * 5} /></div>
					<div style={{position: 'absolute', left: 0, right: 0, top: 380, textAlign: 'center', fontSize: 38, fontWeight: 700, color: colors.muted, opacity: appear(f, at(1))}}>1,000,000 steps</div>
					<div style={{position: 'absolute', left: 0, right: 0, top: 432, lineHeight: 1.1, textAlign: 'center', fontSize: 64, fontWeight: 800, color: colors.good, transform: `scale(${pop(f, fps, at(2))})`}}>1 second</div>
				</>)}
				{card(RUNNERS.n2.color, at(3), <>
					<div style={{position: 'absolute', left: 30, top: 14, display: 'flex', gap: 18, alignItems: 'center', fontSize: 64, fontWeight: 800, color: RUNNERS.n2.color}}><RunnerIcon k="n2" size={90} frame={f > at(3) ? f : undefined} /> n²</div>
					<div style={{position: 'absolute', left: 120, top: 120}}><Stopwatch size={230} turns={days * 2} /></div>
					<div style={{position: 'absolute', left: 460, top: 118, width: 240, height: 256, borderRadius: 22, background: '#FBF8F1', border: `5px solid ${colors.ink}`, boxSizing: 'border-box', overflow: 'hidden'}}>
						<div style={{height: 62, background: colors.bad, color: 'white', fontSize: 40, fontWeight: 800, textAlign: 'center', lineHeight: '60px'}}>Day</div>
						<div style={{fontSize: 130, fontWeight: 800, textAlign: 'center', lineHeight: '180px', color: BLUE}}>{page}</div>
						{page < 12 && days > 0 ? <div style={{position: 'absolute', left: 0, right: 0, top: 62, height: `${(1 - flip) * 60}%`, background: 'rgba(31,42,36,0.08)'}} /> : null}
						{page === 12 ? <div style={{position: 'absolute', left: 0, bottom: 0, height: 16, width: `${flip * 100}%`, background: colors.bad}} /> : null}
					</div>
					<div style={{position: 'absolute', left: 0, right: 0, top: 380, textAlign: 'center', fontSize: 38, fontWeight: 700, color: colors.muted, opacity: appear(f, at(3))}}>1,000,000 × 1,000,000 steps</div>
					<div style={{position: 'absolute', left: 0, right: 0, top: 432, lineHeight: 1.1, textAlign: 'center', fontSize: 64, fontWeight: 800, color: colors.bad, transform: `scale(${pop(f, fps, at(4) + 8)})`}}>about 11½ days</div>
				</>)}
			</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* 11.1 beat 6: slow and fast duplicate finder                         */
/* ------------------------------------------------------------------ */

export const BeforeAfter: Visual = ({beat, beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const at = cueAt(cues, beat, beats[beat].dur);
	const runs = [
		{file: 'find_duplicates_slow.py', time: '30.2 seconds', s: 8, e: at(0), bad: true},
		{file: 'find_duplicates_fast.py', time: '0.011 seconds', s: at(1) - 40, e: at(1), bad: false},
	];
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			{runs.map((r, i) => {
				const cmd = `python ${r.file}`;
				const on = i === 0 ? appear(f, r.s - 6) : 0.3 * appear(f, 20) + 0.7 * appear(f, r.s - 6);
				const bar = i === 0 ? linear(f, r.s + 26, r.e) : f >= r.e ? 1 : 0;
				return (
					<div key={r.file} style={{position: 'absolute', left: 0, right: 0, top: i * 322, opacity: on}}>
						<ShellPanel width={1080} height={306} size={42} title="Terminal" rows={[
							{t: '$ ', input: cmd, typed: linear(f, r.s, r.s + 24)},
							{t: 'Records checked: 50000', show: appear(f, r.e - 2, 4)},
							{t: 'Duplicates found: 400', show: appear(f, r.e - 1, 4)},
							{t: `Time: ${r.time}`, kind: r.bad ? 'err' : 'good', show: appear(f, r.e, 4)},
						]} />
						<div style={{position: 'absolute', left: 1120, top: 0, width: 580, height: 306, background: 'white', borderRadius: 28, border: `5px solid ${f >= r.e ? (r.bad ? colors.bad : colors.good) : colors.line}`, boxSizing: 'border-box', padding: '22px 30px'}}>
							<div style={{fontSize: 46, fontWeight: 800}}>{r.bad ? '🐌 Slow method' : '⚡ Better method'}</div>
							<div style={{height: 50, borderRadius: 25, background: '#EFE8DA', marginTop: 24, overflow: 'hidden'}}>
								<div style={{height: '100%', width: r.bad ? `${bar * 100}%` : bar * 5, background: r.bad ? colors.bad : colors.good, borderRadius: r.bad ? 25 : 0}} />
							</div>
							<div style={{fontSize: 68, fontWeight: 800, marginTop: 20, color: r.bad ? colors.bad : colors.good, transform: `scale(${pop(f, fps, r.e)})`, transformOrigin: '0 50%'}}>{r.time}</div>
						</div>
					</div>
				);
			})}
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* 11.1 try: gate, cow, wedding                                        */
/* ------------------------------------------------------------------ */

export const ThreeJobs: Visual = ({beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const at = cueAt(cues, 0, beats[0].dur);
	const jobs = [
		{e: <svg width={150} height={104} viewBox="0 0 150 104">{[8, 128].map((x) => <rect key={x} x={x} y={4} width={14} height={98} rx={4} fill="#8B5E34" />)}{[20, 46, 72].map((y) => <rect key={y} x={22} y={y} width={106} height={11} fill="#C98B4E" />)}<path d="M26 82 L124 22" stroke="#C98B4E" strokeWidth={10} /></svg>, t: 'Open the gate', a: 'same'},
		{e: '🐄', t: 'Milk each cow', a: 'double'},
		{e: '👰🏾🤵🏾', t: 'All guests meet', a: 'much worse'},
	];
	return (
		<div style={{display: 'flex', gap: 20}}>
			{jobs.map((j, i) => (
				<div key={j.t} style={{width: 320, height: 278, background: 'white', borderRadius: 28, border: `5px solid ${topic.accent}`, boxSizing: 'border-box', textAlign: 'center', transform: `scale(${pop(f, fps, at(i, 0.3 + i * 0.15))})`}}>
					<div style={{height: 134, fontSize: 96, display: 'flex', alignItems: 'center', justifyContent: 'center', whiteSpace: 'nowrap'}}>{j.e}</div>
					<div style={{fontSize: 36, fontWeight: 700, whiteSpace: 'nowrap'}}>{j.t}</div>
					<div style={{fontSize: 44, fontWeight: 800, color: BLUE}}>{j.a}</div>
				</div>
			))}
		</div>
	);
};

export const visuals = {GrowthCurves, BookStack, ThreeWays, DoubleQuestion, TwoClocks, BeforeAfter, ThreeJobs};
