import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {BLUE, StepCounter, cueAt, linear, tween} from './11-01';
import {nestedSteps} from './11-02';
import {CodeView, codeMetrics} from './2-13';

/*
 * PairGrid (exported): an n × n grid of checks. `done` boxes are filled row by row; boxes where
 * the row name equals the column name turn green. `quarter` outlines the old, smaller grid.
 */

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const MAIZE = ['Ada', 'Joe', 'Rose', 'Ben', 'Ruth', 'Musa'];
export const GOATS = ['Rose', 'Sam', 'Ada', 'Eve', 'Musa', 'Jane'];
const BOTH = MAIZE.filter((m) => GOATS.includes(m));

export const PairGrid: React.FC<{
	n: number;
	done: number;
	size: number;
	rows?: string[];
	cols?: string[];
	labelW?: number;
	/** row and column lit now */
	row?: number;
	col?: number;
	/** side of the old grid drawn as one quarter */
	quarter?: number;
	fill?: (r: number, c: number) => number;
	accent?: string;
}> = ({n, done, size, rows, cols, labelW = 0, row = -1, col = -1, quarter, fill, accent}) => {
	const topic = useTopic();
	const c = size / n;
	const color = accent ?? topic.accent;
	const top = cols ? 54 : 0;
	return (
		<svg width={labelW + size + 8} height={top + size + 8} style={{overflow: 'visible', display: 'block'}}>
			{rows?.map((t, r) => <text key={t} x={labelW - 14} y={top + (r + 0.5) * c + 13} textAnchor="end" fontSize={38} fontWeight={r === row ? 800 : 600} fill={r === row ? color : colors.ink}>{t}</text>)}
			{cols?.map((t, i) => <text key={t} x={labelW + (i + 0.5) * c} y={36} textAnchor="middle" fontSize={38} fontWeight={i === col ? 800 : 600} fill={i === col ? BLUE : colors.ink}>{t}</text>)}
			{Array.from({length: n * n}).map((_, i) => {
				const r = Math.floor(i / n);
				const k = i % n;
				const a = fill ? fill(r, k) : i < done ? 1 : 0;
				const same = rows && cols && rows[r] === cols[k];
				const old = quarter !== undefined && r < quarter && k < quarter;
				return (
					<g key={i}>
						<rect x={labelW + k * c + 2} y={top + r * c + 2} width={c - 4} height={c - 4} rx={Math.min(10, c * 0.16)} fill="white" stroke={r === row || k === col ? '#D98E04' : '#CFC4AE'} strokeWidth={r === row && k === col ? 7 : 3} />
						{a > 0 ? <rect x={labelW + k * c + 4 + ((1 - a) * (c - 8)) / 2} y={top + r * c + 4 + ((1 - a) * (c - 8)) / 2} width={(c - 8) * a} height={(c - 8) * a} rx={Math.min(8, c * 0.14)} fill={same ? colors.good : old ? color : quarter !== undefined ? '#D9845F' : color} /> : null}
						{a > 0.7 && same ? <path d={`M${labelW + (k + 0.28) * c} ${top + (r + 0.52) * c} l${c * 0.16} ${c * 0.17} l${c * 0.29} ${-c * 0.36}`} fill="none" stroke="white" strokeWidth={c * 0.1} strokeLinecap="round" strokeLinejoin="round" /> : null}
					</g>
				);
			})}
			{quarter !== undefined ? <rect x={labelW} y={top} width={quarter * c} height={quarter * c} rx={12} fill="none" stroke={BLUE} strokeWidth={8} /> : null}
		</svg>
	);
};

/* --------------- hook: two lists --------------- */

export const TwoLists: Visual = ({beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const at = cueAt(cues, 0, beats[0].dur);
	const q = f >= at(2, 0.5);
	const list = (names: string[], e: string, title: string, x: number, t: number) => (
		<div style={{position: 'absolute', left: x, top: 0, width: 340, height: 450, background: 'white', borderRadius: 24, border: `5px solid ${colors.line}`, boxSizing: 'border-box', transform: `scale(${pop(f, fps, t)})`, boxShadow: '0 10px 0 rgba(0,0,0,.05)'}}>
			<div style={{fontSize: 44, fontWeight: 800, textAlign: 'center', height: 74, lineHeight: '74px', borderBottom: `4px solid ${colors.line}`}}>{e} {title}</div>
			{names.map((n, i) => <div key={n} style={{height: 60, lineHeight: '58px', fontSize: 40, fontWeight: 600, paddingLeft: 60, opacity: appear(f, t + 8 + i * 5)}}>{n}</div>)}
		</div>
	);
	return (
		<div style={{position: 'relative', width: 760, height: 460}}>
			{list(MAIZE, '🌽', 'Maize', 0, at(0, 0.1))}
			{list(GOATS, '🐐', 'Goats', 420, at(1, 0.3))}
			{q ? <div style={{position: 'absolute', left: 320, top: 150, width: 120, height: 120, borderRadius: 60, background: BLUE, color: 'white', fontSize: 90, fontWeight: 800, textAlign: 'center', lineHeight: '116px', transform: `scale(${pop(f, fps, at(2, 0.5)) * (1 + Math.sin(f / 8) * 0.04)})`}}>?</div> : null}
		</div>
	);
};

/* --------------- the grid: 6 × 6, then 12 × 12 --------------- */

export const NestedLoopGrid: Visual = ({beat, beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const at = cueAt(cues, beat, beats[beat].dur);
	if (beat === 0) {
		/* row 1 slowly, row 2 a little faster, then the rest */
		const pts = [at(0), at(1) - 8, at(2) - 4, at(3)];
		const d = Math.floor(interpolate(f, [pts[0], Math.max(pts[0] + 1, pts[1]), Math.max(pts[0] + 2, pts[2]), Math.max(pts[0] + 3, pts[3])], [0, 6, 12, 36], clamp));
		const run = f >= at(0) && d < 36;
		const r = run ? Math.floor(d / 6) : -1;
		const k = run ? d % 6 : -1;
		const phase = tween(f, 0, 12);
		return (
			<div style={{position: 'relative', height: 640, width: 1700, margin: '0 auto', opacity: phase}}>
				<div style={{position: 'absolute', left: 190, top: 0}}><PairGrid n={6} done={d} size={570} rows={MAIZE} cols={GOATS} labelW={160} row={r} col={k} /></div>
				<div style={{position: 'absolute', left: 0, top: 270, fontSize: 130, lineHeight: 1.1}}>🌽</div>
				<div style={{position: 'absolute', left: 940, top: 0, fontSize: 90, lineHeight: 1}}>🐐</div>
				<StepCounter value={d} label="checks" sum={d >= 36 ? '6 × 6 checks' : undefined} width={560} height={270} style={{position: 'absolute', left: 1100, top: 60}} />
				<div style={{position: 'absolute', left: 1100, top: 380, width: 560, height: 200, borderRadius: 28, background: 'white', border: `5px solid ${colors.line}`, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontSize: 50, fontWeight: 800, whiteSpace: 'nowrap', textAlign: 'center'}}>
					{run ? <><div>{MAIZE[r]} = {GOATS[k]}?</div><div style={{color: MAIZE[r] === GOATS[k] ? colors.good : colors.muted}}>{MAIZE[r] === GOATS[k] ? 'same ✓' : 'no'}</div></> : d >= 36 ? <><div style={{color: colors.good}}>On both lists:</div><div style={{fontSize: 42}}>{BOTH.join(', ')}</div></> : 'Who is on both?'}
				</div>
			</div>
		);
	}
	const g = tween(f, at(0), at(0) + 26);
	const old = 570 - 285 * g;
	const q = linear(f, at(1), at(2));
	const filled = 36 + Math.floor(q * 108);
	const fill = (r: number, c: number) => {
		if (r < 6 && c < 6) return 1;
		const quarter = r < 6 ? 0 : c < 6 ? 1 : 2;
		const idx = quarter * 36 + (r % 6) * 6 + (c % 6);
		return idx < q * 108 ? 1 : 0;
	};
	return (
		<div style={{position: 'relative', height: 640, width: 1700, margin: '0 auto'}}>
			<div style={{position: 'absolute', left: 350, top: 54}}>
				{g < 1 ? <div style={{transform: `scale(${old / 570})`, transformOrigin: '0 0'}}><PairGrid n={6} done={36} size={570} quarter={6} /></div> : <PairGrid n={12} done={0} size={570} fill={fill} quarter={6} />}
			</div>
			<div style={{position: 'absolute', left: 350, width: 570, top: -4, textAlign: 'center', fontSize: 44, fontWeight: 800}}>🐐 <span style={{color: BLUE}}>{g < 0.5 ? 6 : 12}</span></div>
			<div style={{position: 'absolute', left: 130, width: 190, top: 300, textAlign: 'right', fontSize: 44, fontWeight: 800}}>🌽 <span style={{color: BLUE}}>{g < 0.5 ? 6 : 12}</span></div>
			<StepCounter value={filled} label="checks" sum={f >= at(2) ? '12 × 12 checks' : undefined} width={560} height={270} badge="×4" badgeP={pop(f, fps, at(4))} style={{position: 'absolute', left: 1100, top: 60}} />
			<div style={{position: 'absolute', left: 1100, top: 380, width: 560, fontSize: 50, fontWeight: 800, lineHeight: 1.5}}>
				<div style={{opacity: appear(f, at(3))}}>Lists: 6 → 12 <span style={{color: BLUE}}>×2</span></div>
				<div style={{opacity: appear(f, at(4))}}>Checks: 36 → 144 <span style={{color: BLUE}}>×4</span></div>
			</div>
		</div>
	);
};

/* --------------- the code drives the grid --------------- */

const CODE = ['def both_nested(maize, goats):', '    found = []', '    for m in maize:', '        for g in goats:', '            if m == g:', '                found.append(m)', '    return found'];

export const CodeGrid: Visual = ({beat, beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const at = cueAt(cues, beat, beats[beat].dur);
	const S = 44;
	const {lh, bar, pad} = codeMetrics(S);
	const H = bar + pad * 2 + 7 * lh;
	/* first the three lines are pointed at, then the loops run */
	const runFrom = at(3);
	const runTo = at(4);
	const u = linear(f, runFrom, runTo);
	const d = nestedSteps(u, 6, 6, 0.4);
	const running = f >= runFrom && d < 36;
	const r = running ? Math.floor(d / 6) : f >= at(0) && f < runFrom ? 0 : -1;
	const k = running ? d % 6 : f >= at(1) && f < runFrom ? Math.min(5, Math.floor(linear(f, at(1), at(2)) * 6)) : -1;
	const frac = u < 0.4 ? (u / 0.4) * 6 % 1 : (((u - 0.4) / 0.6) * 30) % 1;
	const isSame = r >= 0 && k >= 0 && MAIZE[r] === GOATS[k];
	const line = running ? (k === 0 && frac < 0.25 ? 2 : frac < 0.4 ? 3 : isSame && frac > 0.7 ? 5 : 4) : f >= runFrom ? null : f >= at(2) ? 4 : f >= at(1) ? 3 : f >= at(0) ? 2 : null;
	const found = BOTH.filter((m) => {
		const i = MAIZE.indexOf(m) * 6 + GOATS.indexOf(m);
		return i < d;
	});
	const fence = f >= runFrom ? tween(f, runFrom, runFrom + 20) : 0;
	return (
		<div style={{position: 'relative', height: 640, width: 1700, margin: '0 auto'}}>
			<CodeView rows={CODE.map((t) => ({t}))} width={920} height={H} size={S} title="nested_and_hidden.py" current={line} fences={[{from: 2, to: 5, indent: 4, width: 28, p: fence}, {from: 3, to: 5, indent: 8, width: 23, p: fence, color: BLUE}]} />
			<div style={{position: 'absolute', left: 0, top: H + 16, width: 920, display: 'flex', gap: 26, alignItems: 'center'}}>
				<div style={{fontFamily: mono, fontSize: 38, fontWeight: 700, whiteSpace: 'nowrap', background: 'white', border: `4px solid ${colors.line}`, borderRadius: 18, padding: '14px 20px', color: colors.good, opacity: appear(f, runFrom)}}>found: {found.join(', ')}</div>
				<div style={{background: '#8E3FB0', color: 'white', fontSize: 62, fontWeight: 800, borderRadius: 20, padding: '6px 28px', transform: `scale(${pop(f, fps, at(4))})`}}>O(n²)</div>
			</div>
			<div style={{position: 'absolute', left: 950, top: 0}}><PairGrid n={6} done={d} size={560} rows={MAIZE} cols={GOATS} labelW={150} row={r} col={k} accent={topic.accent} /></div>
		</div>
	);
};

/* --------------- the timings on our test laptop --------------- */

const RUN: [string, string, number, string][] = [
	['1000', 'both_nested ', 90, '0.0207'], ['1000', 'both_hidden ', 90, '0.0085'], ['1000', 'both_set    ', 90, '0.0001'],
	['2000', 'both_nested ', 191, '0.0707'], ['2000', 'both_hidden ', 191, '0.0389'], ['2000', 'both_set    ', 191, '0.0002'],
	['4000', 'both_nested ', 405, '0.2601'], ['4000', 'both_hidden ', 405, '0.1448'], ['4000', 'both_set    ', 405, '0.0004'],
];

export const Timings: Visual = ({beat, beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const at = cueAt(cues, beat, beats[beat].dur);
	const cmd = 'python nested_and_hidden.py';
	const L = 43;
	const lines: {t: React.ReactNode; hot: string | null; dim: boolean}[] = [];
	const b0 = beat === 0;
	RUN.forEach(([n, job, found, time], i) => {
		if (i % 3 === 0) lines.push({t: `n = ${n}`, hot: null, dim: false});
		const nested = i % 3 === 0;
		const set = i % 3 === 2;
		let hot: string | null = null;
		if (b0 && i === 3 && f >= at(1)) hot = '#FFD76A';
		if (b0 && i === 6 && f >= at(2)) hot = '#FFD76A';
		if (!b0 && i === 6) hot = '#FFD76A';
		if (!b0 && i === 8) hot = '#7FD18B';
		if (!b0 && i === 5 && f >= at(2)) hot = '#7FD18B';
		const tick = !b0 && f >= at(1) && i === 6;
		const tick2 = !b0 && f >= at(1) && i === 8;
		lines.push({t: <>{'    '}{job} {found} found in {time} s{tick || tick2 ? <span style={{color: hot ? '#14663B' : '#7FD18B', fontWeight: 700}}> ✓</span> : null}</>, hot, dim: b0 ? (f >= at(1) && !nested) : !(nested || set)});
	});
	const start = b0 ? 36 : -100;
	const y = (i: number) => 112 + i * L;
	return (
		<div style={{position: 'relative', width: 1700, height: 640, margin: '0 auto'}}>
			<div style={{position: 'absolute', left: 0, top: 0, width: 1130, height: 640, background: '#1E2420', borderRadius: 26, overflow: 'hidden', fontFamily: mono, fontSize: 39, color: '#E8EDE9', whiteSpace: 'pre'}}>
				<div style={{height: 52, background: '#2C3430', color: '#AEB8B1', fontSize: 30, lineHeight: '50px', paddingLeft: 26}}>Terminal</div>
				<div style={{position: 'absolute', left: 30, top: 60}}><span style={{color: '#7FD18B'}}>$ </span>{b0 ? cmd.slice(0, Math.round(linear(f, 4, 28) * cmd.length)) : cmd}</div>
				{lines.map((l, i) => f >= start + i * 1.5 ? (
					<div key={i} style={{position: 'absolute', left: 18, right: 18, top: y(i), height: L, lineHeight: `${L}px`, paddingLeft: 12, borderRadius: 10, background: l.hot ?? undefined, color: l.hot ? '#1E2420' : '#E8EDE9', fontWeight: l.hot ? 700 : 400, opacity: l.dim ? 0.4 : 1}}>{l.t}</div>
				) : null)}
			</div>
			{b0 ? (
				<div style={{position: 'absolute', left: 1170, top: 0, width: 530, height: 640}}>
					<div style={{fontSize: 38, fontWeight: 800, color: colors.muted, textAlign: 'center', opacity: appear(f, at(0))}}>💻 our test laptop</div>
					{[[2000, 0.0707, at(1), '0.07 s'], [4000, 0.2601, at(2), '0.26 s']].map(([n, t, s, lab], i) => {
						const h = ((t as number) / 0.2601) * 350 * tween(f, s as number, (s as number) + 20);
						return (
							<div key={i}>
								<div style={{position: 'absolute', left: 50 + i * 270, width: 160, top: 560 - h, height: h, background: '#8E3FB0', borderRadius: '14px 14px 0 0'}} />
								<div style={{position: 'absolute', left: 0 + i * 270, width: 260, top: 560 - h - 66, textAlign: 'center', fontSize: 50, fontWeight: 800, color: BLUE, opacity: appear(f, s as number)}}>{lab}</div>
								<div style={{position: 'absolute', left: 0 + i * 270, width: 260, top: 572, textAlign: 'center', fontSize: 42, fontWeight: 800, opacity: appear(f, s as number)}}>n = {(n as number).toLocaleString('en-US')}</div>
							</div>
						);
					})}
					<div style={{position: 'absolute', left: 30, right: 0, top: 560, height: 8, background: colors.ink, borderRadius: 4}} />
					<div style={{position: 'absolute', left: 20, top: 190, width: 220, textAlign: 'center', transform: `scale(${pop(f, fps, at(4))})`}}>
						<div style={{fontSize: 40, fontWeight: 800}}>nearly</div>
						<div style={{fontSize: 96, lineHeight: 1, fontWeight: 800, color: BLUE}}>×4</div>
						<svg width={180} height={60} viewBox="0 0 180 60"><path d="M20 52 Q90 -8 158 28 M136 8 L160 29 L132 44" fill="none" stroke={BLUE} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" /></svg>
					</div>
				</div>
			) : (
				<div style={{position: 'absolute', left: 1170, top: 0, width: 530}}>
					<div style={{background: 'white', border: `5px solid ${colors.good}`, borderRadius: 28, height: 190, boxSizing: 'border-box', textAlign: 'center', transform: `scale(${pop(f, fps, at(1))})`}}>
						<div style={{fontSize: 90, lineHeight: 1.15, fontWeight: 800, color: BLUE}}>405 = 405</div>
						<div style={{fontSize: 44, fontWeight: 800, color: colors.good}}>Same answer ✓</div>
					</div>
					<div style={{background: 'white', border: `5px solid ${colors.line}`, borderRadius: 28, height: 200, boxSizing: 'border-box', textAlign: 'center', marginTop: 24, transform: `scale(${pop(f, fps, at(2))})`, paddingTop: 16}}>
						<div style={{fontSize: 42, fontWeight: 800}}>Set version: only <span style={{color: BLUE}}>×2</span></div>
						<div style={{fontSize: 50, fontWeight: 800, color: colors.good, marginTop: 16, whiteSpace: 'nowrap'}}>0.0002 → 0.0004 s</div>
					</div>
					<div style={{display: 'flex', gap: 20, marginTop: 24}}>
						{[['1. Correct', 3], ['2. Fast', 4]].map(([t, c]) => <div key={t} style={{flex: 1, height: 170, borderRadius: 28, background: colors.good, color: 'white', fontSize: 46, fontWeight: 800, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: `scale(${pop(f, fps, at(c as number))})`}}><span style={{fontSize: 62}}>{c === 3 ? '✅' : '⚡'}</span>{t}</div>)}
					</div>
				</div>
			)}
		</div>
	);
};

/* --------------- try it: 8 × 8, empty; then the answer --------------- */

export const EmptyGrid: Visual = ({beatFrame: f}) => (
	<div style={{display: 'flex', alignItems: 'center', gap: 50}}>
		<PairGrid n={8} done={0} size={284} row={Math.floor(f / 24) % 8} col={-1} />
		<div style={{fontSize: 52, fontWeight: 800, lineHeight: 1.5}}>🌽 <span style={{color: BLUE}}>8</span> names<br />🐐 <span style={{color: BLUE}}>8</span> names</div>
	</div>
);

export const FillGrid: Visual = ({beat, beatFrame: f, beats, cues, n = 8}) => {
	const at = cueAt(cues, beat, beats[beat].dur);
	const N = n as number;
	const d = nestedSteps(linear(f, at(0), at(1)), N, N, 0.4);
	const run = f >= at(0) && d < N * N;
	return (
		<div style={{position: 'relative', height: 640, width: 1700, margin: '0 auto'}}>
			<div style={{position: 'absolute', left: 230, top: 10}}><PairGrid n={N} done={d} size={600} row={run ? Math.floor(d / N) : -1} col={run ? d % N : -1} /></div>
			<StepCounter value={d} label="checks" sum={d >= N * N ? `${N} × ${N} checks` : undefined} width={560} height={300} style={{position: 'absolute', left: 960, top: 150}} />
		</div>
	);
};

/* --------------- quiz: two for lines and a grid that flashes --------------- */

export const QuizGrid: Visual = ({beatFrame: f, beats, cues}) => {
	const at = cueAt(cues, 0, beats[0].dur);
	const rev = at(2, 0.7);
	const on = f >= rev;
	const line = !on && f >= at(1) ? 1 : !on && f >= at(0) ? 0 : null;
	return (
		<div style={{display: 'flex', gap: 80, alignItems: 'center'}}>
			<CodeView rows={[{t: 'for a in members:'}, {t: '    for b in members:'}]} width={850} height={232} size={58} title="Python" current={line} />
			<PairGrid n={6} done={on ? Math.floor(linear(f, rev, rev + 40) * 36) : 0} size={224} accent={on && Math.floor((f - rev) / 10) % 2 && f < rev + 100 ? '#D9845F' : colors.good} />
		</div>
	);
};

export const visuals = {TwoLists, NestedLoopGrid, CodeGrid, Timings, EmptyGrid, FillGrid, QuizGrid};
