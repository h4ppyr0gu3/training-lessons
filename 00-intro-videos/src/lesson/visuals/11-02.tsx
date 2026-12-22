import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {Bean, BeanTray, BLUE, Cup, Sack, StepCounter, cueAt, fmt, linear, tween, type RunnerKey} from './11-01';
import {CodeView, codeMetrics, wrapCode, type CodeRow} from './2-13';

/*
 * CodeStepper ("11-02/CodeStepper"): a code panel where the current line glows while a
 * big blue counter counts the steps, with one bean per step. Data only, for any Big O lesson:
 *   code, title, size, codeWidth
 *   runs[beat] = {
 *     n, m?          loop sizes. With m it is a loop inside a loop: n × m steps
 *     lines          the lines run for each item, 1-based, in order (single loop)
 *     outer, inner   line numbers of the two loops, and count: the line that adds the step
 *     from, to       when the counting starts and ends: a cue index (cues[beat][i])
 *     grow?          cue index when the items double from n/2 to n
 *     slow?          share of the time used for the first outer pass (default 0.35)
 *     runner?, badge?, extraAt?   shown at that cue once the counting is over
 *     item?          'bean' or an emoji for the items (default: a sack)
 *   }
 * StepperPicture (items row) is exported too.
 */

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export type StepRun = {
	n: number; m?: number; lines?: number[]; outer?: number; inner?: number; count?: number;
	from: number; to: number; grow?: number; slow?: number; runner?: RunnerKey; badge?: string; extraAt?: number; item?: string;
};

/** Steps done at time u (0..1) for an n × m loop whose first pass is shown slowly. */
export const nestedSteps = (u: number, n: number, m: number, slow = 0.35) => {
	if (u <= 0) return 0;
	if (u >= 1 || n < 2) return u >= 1 ? n * m : Math.floor(u * m);
	return u < slow ? Math.floor((u / slow) * m) : m + Math.floor(((u - slow) / (1 - slow)) * (n - 1) * m);
};

/** The items in a row, with a pointer over item `a` and (for nested loops) one under item `b`. */
export const StepperPicture: React.FC<{n: number; shown?: number; a: number; b?: number; width: number; item?: string; an?: string; bn?: string}> = ({n, shown = n, a, b, width, item, an = '', bn = ''}) => {
	const topic = useTopic();
	const c = width / n;
	const s = Math.min(82, c * 0.86);
	const tri = (x: number, up: boolean, color: string, name: string) => (
		<div style={{position: 'absolute', left: x - 60, width: 120, top: up ? 172 : 0, textAlign: 'center', color, fontFamily: mono, fontWeight: 700, fontSize: 40, lineHeight: '40px'}}>
			{up ? <><div style={{height: 26}}>▲</div><div style={{marginTop: 8}}>{name}</div></> : <><div>{name}</div><div style={{height: 26, marginTop: -6}}>▼</div></>}
		</div>
	);
	return (
		<div style={{position: 'relative', width, height: 250}}>
			{Array.from({length: n}).map((_, i) => {
				const v = Math.max(0, Math.min(1, shown - i));
				const hot = i === a || i === b;
				return v > 0 ? (
					<div key={i} style={{position: 'absolute', left: i * c + (c - s) / 2, top: 74 + (82 - s) / 2, opacity: v, transform: `translateY(${(1 - v) * -40 - (hot ? 4 : 0)}px)`}}>
						{item === 'bean' ? <svg width={s} height={s} viewBox="-24 -24 48 48"><circle r={23} fill="#FFD76A" opacity={hot ? 1 : 0} /><Bean x={0} y={0} r={19} /></svg> : item ? <span style={{fontSize: s * 0.85, lineHeight: 1}}>{item}</span> : <Sack size={s} glow={hot ? 1 : 0} />}
					</div>
				) : null;
			})}
			{a >= 0 ? tri((a + 0.5) * c, false, topic.accent, an) : null}
			{b !== undefined && b >= 0 ? tri((b + 0.5) * c, true, BLUE, bn) : null}
		</div>
	);
};

export const CodeStepper: Visual = ({beat, beatFrame: f, beats, cues, code = [], title = 'count_steps.py', runs = [], size = 34, codeWidth = 1120, names = ['', '']}) => {
	const {fps} = useVideoConfig();
	const R = (runs as StepRun[])[beat];
	const at = cueAt(cues, beat, beats[beat].dur);
	const S = size as number;
	const W = codeWidth as number;
	const m = codeMetrics(S);
	const rows: CodeRow[] = wrapCode(code as string[], Math.floor((W - m.gutter - 16) / m.ch));
	const H = m.bar + m.pad * 2 + rows.length * m.lh;
	const a = at(R.from);
	const z = at(R.to);
	const u = linear(f, a, z);
	const M = R.m ?? 1;
	const total = R.n * M;
	const nested = R.m !== undefined;
	const steps = nested ? nestedSteps(u, R.n, M, R.slow) : Math.min(total, Math.floor(u * total + (u >= 1 ? 1 : 0)));
	const running = f >= a && f < z;
	let line: number | null = null;
	let A = -1;
	let B: number | undefined;
	if (running) {
		if (nested) {
			A = Math.min(R.n - 1, Math.floor(steps / M));
			B = steps % M;
			const count = R.count ?? R.inner!;
			const passU = u < (R.slow ?? 0.35) ? u / (R.slow ?? 0.35) : -1;
			line = passU >= 0 ? (passU < 0.06 ? R.outer! : (passU * M) % 1 < 0.45 ? R.inner! : count) : B === 0 ? R.outer! : Math.floor(f / 2) % 2 ? R.inner! : count;
		} else {
			const x = u * R.n;
			A = Math.min(R.n - 1, Math.floor(x));
			const L = R.lines ?? [R.count ?? 1];
			line = L[Math.min(L.length - 1, Math.floor((x - A) * L.length))];
		}
	}
	const countRow = (R.count ?? 0) - 1;
	const tick = running && line === R.count ? 1 : 0;
	const grown = R.grow === undefined ? R.n : R.n / 2 + (R.n / 2) * tween(f, at(R.grow), at(R.grow) + 20);
	const ex = R.extraAt === undefined ? 0 : pop(f, fps, at(R.extraAt));
	const cols = nested ? M : Math.min(10, R.n);
	const rw = 1700 - W - 40;
	return (
		<div style={{position: 'relative', width: 1700, height: 640, margin: '0 auto'}}>
			<CodeView
				rows={rows.map((r, i) => (i === countRow ? {...r, glow: 0.35 + 0.65 * tick, glowColor: '#D5E6F8'} : r))}
				width={W} height={H} size={S} title={title as string} current={line === null ? null : line - 1}
			/>
			<div style={{position: 'absolute', left: 0, top: H + (640 - H - 250) / 2 + 4}}>
				<StepperPicture n={R.n} shown={grown} a={A} b={B} width={W} item={R.item} an={(names as string[])[0]} bn={(names as string[])[1]} />
			</div>
			<StepCounter
				value={f < a ? 0 : steps} width={rw} height={232} tick={tick} frame={f} runner={R.runner} runnerP={R.runner ? ex : 0} badge={R.badge} badgeP={R.badge ? ex : 0}
				sum={f >= z ? (nested ? `${R.n} × ${M} steps` : `${R.n} sacks → ${R.n} steps`) : 'steps'}
				style={{position: 'absolute', left: W + 40, top: 0}}
			/>
			<BeanTray cols={cols} rows={total / cols} count={f < a ? 0 : steps} width={rw} height={384} style={{position: 'absolute', left: W + 40, top: 256}} />
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* Hook: the clerk drops one bean in the cup for every slip            */
/* ------------------------------------------------------------------ */

export const ClerkBeans: Visual = ({beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const at = cueAt(cues, 0, beats[0].dur);
	const N = 8;
	const a = at(0, 0.1);
	const z = at(1, 0.65);
	const per = (z - a) / N;
	const done = Math.max(0, Math.min(N, (f - a) / per));
	const k = Math.floor(done);
	const u = done - k;
	return (
		<div style={{position: 'relative', width: 760, height: 460}}>
			<div style={{position: 'absolute', left: 280, top: 0, fontSize: 210, lineHeight: 1.15}}>👩🏾‍💼</div>
			<div style={{position: 'absolute', left: 0, right: 0, top: 398, height: 24, borderRadius: 10, background: '#8B5E34'}} />
			{Array.from({length: N - k}).map((_, i) => {
				const last = i === N - k - 1 && k < N;
				const lift = last ? tween(u, 0, 0.45) : 0;
				const go = last ? tween(u, 0.55, 1) : 0;
				const x = 30 + lift * 250 + go * 30;
				const y = 360 - i * 13 - lift * 130 + i * 13 * lift + go * 170;
				return (
					<div key={i} style={{position: 'absolute', left: x, top: y, width: 170, height: 36 + lift * 56, background: 'white', border: '4px solid #B9AE97', borderRadius: 8, boxSizing: 'border-box', opacity: 1 - go, padding: '6px 12px'}}>
						{[0, 1, 2].map((q) => <div key={q} style={{height: 6, width: `${90 - q * 20}%`, background: '#CFC4AE', marginBottom: 8, borderRadius: 3, opacity: q === 0 ? 1 : lift}} />)}
					</div>
				);
			})}
			<div style={{position: 'absolute', left: 540, top: 200}}><Cup beans={k} width={210} /></div>
			{k < N && u > 0.5 ? <svg width={40} height={40} style={{position: 'absolute', left: 617, top: interpolate(u, [0.5, 1], [90, 340], clamp)}} viewBox="-20 -20 40 40"><ellipse rx={12} ry={8} fill="#8A3B1C" transform="rotate(-28)" /></svg> : null}
			<div style={{position: 'absolute', left: 510, top: 60, width: 250, textAlign: 'center', fontSize: 76, fontWeight: 800, color: BLUE, transform: `scale(${1 + 0.15 * (k > 0 ? 1 - linear(u, 0, 0.3) : 0)})`}}>{k}<div style={{fontSize: 38, color: colors.ink, marginTop: -10}}>{k === 1 ? 'bean' : 'beans'}</div></div>
			<div style={{position: 'absolute', left: 0, width: 240, top: 170, textAlign: 'center', fontSize: 38, fontWeight: 800, opacity: pop(f, fps, 8)}}>slips</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* What is a step: look, compare, add; and steps against seconds       */
/* ------------------------------------------------------------------ */

export const WhatIsStep: Visual = ({beat, beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const at = cueAt(cues, beat, beats[beat].dur);
	const steps = [0, 1, 2].filter((i) => f >= at(i)).length;
	const eye = Math.sin(f / 12) * 12;
	const pics = [
		<div key="a" style={{position: 'relative', height: 190, width: 300, margin: '0 auto'}}>
			<div style={{position: 'absolute', left: 60, top: 80, width: 180, height: 104, background: '#FBF8F1', border: '5px solid #B9AE97', borderRadius: 10, padding: 14, boxSizing: 'border-box'}}>{[90, 70, 50].map((w) => <div key={w} style={{width: `${w}%`, height: 9, background: '#B9AE97', borderRadius: 4, marginBottom: 14}} />)}</div>
			<div style={{position: 'absolute', left: 98 + eye, top: -16, fontSize: 96}}>👁️</div>
		</div>,
		<div key="b" style={{height: 190, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22, fontSize: 92, fontWeight: 800, color: BLUE}}>7 <span style={{color: topic.accent}}>= ?</span> 9</div>,
		<div key="c" style={{height: 190, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 26, fontSize: 92, fontWeight: 800, color: BLUE}}>40 <span style={{color: colors.good, transform: `scale(${1 + Math.sin(f / 7) * 0.06})`}}>+ 1</span></div>,
	];
	const names = ['Look at one slip', 'Compare 2 numbers', 'Add one number'];
	const same = f >= at(3);
	return (
		<div style={{position: 'relative', height: 640}}>
			<div style={{display: 'flex', gap: 40}}>
				{pics.map((p, i) => (
					<div key={i} style={{flex: 1, height: 390, background: 'white', borderRadius: 34, border: `6px solid ${topic.accent}`, boxSizing: 'border-box', paddingTop: 26, textAlign: 'center', transform: `scale(${pop(f, fps, at(i))})`}}>
						{p}
						<div style={{fontSize: 46, fontWeight: 800, marginTop: 14, whiteSpace: 'nowrap'}}>{names[i]}</div>
						<div style={{fontSize: 46, fontWeight: 800, color: BLUE}}>1 step</div>
					</div>
				))}
			</div>
			<div style={{position: 'absolute', left: 0, right: 0, top: 430, display: 'flex', justifyContent: 'center', alignItems: 'center', height: 190}}>
				{!same ? (
					<div style={{fontSize: 72, fontWeight: 800, opacity: appear(f, at(0) + 6)}}>Counter: <span style={{color: BLUE}}>{steps}</span></div>
				) : (
					<div style={{display: 'flex', gap: 50}}>
						{[['steps', true], ['seconds', false]].map(([t, ok], i) => (
							<div key={i} style={{width: 800, height: 160, borderRadius: 28, boxSizing: 'border-box', background: ok ? '#E3F3EA' : '#FBE9E6', border: `5px solid ${ok ? colors.good : colors.bad}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24, fontSize: 48, fontWeight: 800, color: ok ? colors.good : colors.bad, transform: `scale(${pop(f, fps, i === 0 ? at(4) : at(3) + 4)})`}}>
								<span style={{fontSize: 76}}>💻💻</span> {ok ? 'Steps: the same ✓' : 'Seconds: change ✗'}
							</div>
						))}
					</div>
				)}
			</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* TopSack: lift the top sack of piles of any size: 1 step             */
/* props.piles: numbers; the cues[beat][i] = when each pile is served  */
/* ------------------------------------------------------------------ */

const LyingSack: React.FC<{w?: number; h?: number; hot?: boolean}> = ({w = 170, h = 24, hot}) => (
	<div style={{width: w, height: h, borderRadius: h / 2, background: hot ? '#FFD76A' : '#DDBB82', border: '3px solid #A9713A', boxSizing: 'border-box'}} />
);

export const TopSack: Visual = ({beat, beatFrame: f, beats, cues, piles = [10, 20, 1000000], width = 1700, height = 640, cut = colors.bg}) => {
	const {fps} = useVideoConfig();
	const at = cueAt(cues, beat, beats[beat].dur);
	const P = piles as number[];
	const W = width as number;
	const H = height as number;
	const base = H - 74;
	const cw = W / P.length;
	const top = 190;
	return (
		<div style={{position: 'relative', width: W, height: H, margin: '0 auto'}}>
			<div style={{position: 'absolute', left: 0, right: 0, top: base, height: 14, borderRadius: 7, background: '#8B5E34'}} />
			{P.map((n, i) => {
				const huge = n > 40;
				const room = base - top;
				const lay = huge ? Math.floor(room / 12) : n;
				const lh = huge ? 12 : Math.min(18, room / 21);
				const cx = cw * (i + 0.5) - 60;
				const t0 = at(i);
				const lift = tween(f, t0, t0 + 18);
				const topY = base - lay * lh;
				const wob = Math.sin(f / 16) * 4 * (lift < 1 ? 1 : 0);
				return (
					<div key={n} style={{opacity: 0.35 + 0.65 * appear(f, Math.min(t0 - 8, 6 + i * 6))}}>
						{Array.from({length: lay}).map((_, j) => {
							const isTop = j === lay - 1;
							const side = huge ? (j % 3) * 8 - 8 : (j % 2) * 8 - 4;
							return <div key={j} style={{position: 'absolute', left: cx - 90 + side, top: base - (j + 1) * lh - (isTop ? lift * 58 : 0)}}><LyingSack w={180} h={lh + 3} hot={isTop} /></div>;
						})}
						{huge ? (
							<svg width={250} height={46} style={{position: 'absolute', left: cx - 125, top: (base + topY) / 2 - 10}} viewBox="0 0 250 46"><path d="M0 30 L42 12 L84 34 L126 12 L168 34 L210 12 L250 30" fill="none" stroke={cut as string} strokeWidth={20} /></svg>
						) : null}
						<div style={{position: 'absolute', left: cx - 52, top: topY - 104 - lift * 58 + wob - (1 - Math.min(1, linear(f, t0 - 20, t0))) * 50, fontSize: 86, lineHeight: 1.1}}>🫳🏾</div>
						<div style={{position: 'absolute', left: cx + 112, top: base - 172, width: cw / 2 - 40, textAlign: 'center', transform: `scale(${pop(f, fps, t0 + 14)})`}}>
							<div style={{fontSize: 110, lineHeight: 1, fontWeight: 800, color: BLUE}}>1</div>
							<div style={{fontSize: 42, fontWeight: 800}}>step</div>
						</div>
						<div style={{position: 'absolute', left: cw * i, width: cw - 120 + 0, top: base + 18, textAlign: 'center', fontSize: 42, fontWeight: 800, whiteSpace: 'nowrap'}}><span style={{color: BLUE}}>{fmt(n)}</span> sacks</div>
					</div>
				);
			})}
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* The real run of count_steps.py                                      */
/* ------------------------------------------------------------------ */

export const StepsTerminal: Visual = ({beat, beatFrame: f, beats, cues}) => {
	const at = cueAt(cues, beat, beats[beat].dur);
	const P1 = '~/Documents$ ';
	const P2 = '~/Documents/speed-lab$ ';
	const c1 = 'cd speed-lab';
	const c2 = 'python count_steps.py';
	const t1 = 6;
	const t2 = Math.max(at(0), t1 + 30);
	const enter = t2 + 34;
	const type = (s: string, a: number) => s.slice(0, Math.round(linear(f, a, a + s.length * 1.4) * s.length));
	const out: [number, number, number, number][] = [[10, 1, 10, 100], [20, 1, 20, 400], [40, 1, 40, 1600], [80, 1, 80, 6400]];
	const num = (v: number, on: boolean) => <span style={{color: on ? '#1E2420' : '#8EC5FF', background: on ? '#FFD76A' : undefined, borderRadius: 8, padding: '0 6px', margin: '0 -6px'}}>{v}</span>;
	return (
		<div style={{width: 1700, height: 640, background: '#1E2420', borderRadius: 26, overflow: 'hidden'}}>
			<div style={{display: 'flex', gap: 12, padding: '16px 24px', background: '#2C3430', alignItems: 'center', height: 40}}>
				{['#E5534B', '#E2B93B', '#57AB5A'].map((c) => <div key={c} style={{width: 20, height: 20, borderRadius: 10, background: c}} />)}
				<div style={{color: '#AEB8B1', fontSize: 30, marginLeft: 16, fontFamily: mono}}>Terminal</div>
			</div>
			<div style={{padding: '26px 40px', fontFamily: mono, fontSize: 50, lineHeight: 1.5, color: '#E8EDE9', whiteSpace: 'pre'}}>
				<div><span style={{color: '#7FD18B'}}>{P1}</span>{type(c1, t1)}</div>
				{f >= t1 + 26 ? <div><span style={{color: '#7FD18B'}}>{P2}</span>{type(c2, t2)}{f < enter && Math.floor(f / 8) % 2 === 0 ? <span style={{background: '#E8EDE9'}}> </span> : null}</div> : null}
				{out.map(([n, a, b, c], i) => {
					/* the real program prints all four lines at once */
					const on = (j: number) => i < 3 && f >= at(1 + i * 3 + j);
					return f >= enter + i * 2 ? (
						<div key={n} style={{marginTop: i === 0 ? 24 : 0, opacity: i < 3 && f < at(1 + i * 3) - 6 ? 0.75 : 1}}>
							n = {n} | top sack: {num(a, on(0))} | total: {num(b, on(1))} | every pair: {num(c, on(2))}
						</div>
					) : null;
				})}
			</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* Try it: five beans, a loop inside a loop (and its answer)           */
/* ------------------------------------------------------------------ */

const TRY = ['for x in items:', '    for y in items:', '        steps = steps + 1'];

export const FiveBeans: Visual = ({beatFrame: f}) => {
	const {fps} = useVideoConfig();
	return (
		<div style={{display: 'flex', gap: 40, alignItems: 'center'}}>
			<CodeView rows={TRY.map((t) => ({t}))} width={610} height={226} size={36} title="Python" />
			<div style={{textAlign: 'center'}}>
				<svg width={340} height={70}>{[0, 1, 2, 3, 4].map((i) => <Bean key={i} x={36 + i * 67} y={35} r={26 * pop(f, fps, 20 + i * 8)} />)}</svg>
				<div style={{fontSize: 44, fontWeight: 800, marginTop: 10}}>n = <span style={{color: BLUE}}>5</span></div>
			</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* Quiz: 100 → 400 → ?                                                 */
/* ------------------------------------------------------------------ */

export const StepsPattern: Visual = ({beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const at = cueAt(cues, 0, beats[0].dur);
	const shown = at(2, 0.75);
	const cells = [[10, 100], [20, 400], [40, 1600]];
	return (
		<div style={{display: 'flex', alignItems: 'center', height: 240}}>
			{cells.map(([n, s], i) => {
				const q = i === 2 && f < shown;
				return (
					<React.Fragment key={n}>
						{i ? (
							<div style={{width: 210, textAlign: 'center', color: colors.good}}>
								<div style={{fontSize: 52, fontWeight: 800, height: 64, transform: `scale(${pop(f, fps, shown + 6 + (i - 1) * 14)})`}}>×4</div>
								<svg width={150} height={36}><path d="M4 18 H128 M112 4 L136 18 L112 32" fill="none" stroke={f > shown ? colors.good : '#B5AE9F'} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" /></svg>
							</div>
						) : null}
						<div style={{width: 370, height: 200, background: 'white', borderRadius: 28, border: `5px solid ${i === 2 && !q ? colors.good : colors.line}`, boxSizing: 'border-box', textAlign: 'center', transform: `scale(${pop(f, fps, i < 2 ? at(i) : at(1) + 20)})`}}>
							<div style={{fontSize: 40, fontWeight: 700, marginTop: 10}}>{n} records</div>
							<div style={{fontSize: 72, lineHeight: 1.05, fontWeight: 800, color: q ? '#A86A00' : i === 2 ? colors.good : BLUE}}>{q ? '?' : fmt(s)}</div>
							<div style={{fontSize: 36, fontWeight: 700, color: colors.muted, marginTop: -4}}>steps</div>
						</div>
					</React.Fragment>
				);
			})}
		</div>
	);
};

export const visuals = {CodeStepper, ClerkBeans, WhatIsStep, TopSack, StepsTerminal, FiveBeans, StepsPattern};
