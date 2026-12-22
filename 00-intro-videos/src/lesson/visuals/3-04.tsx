import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {beatClock, kf} from './1-13';
import {BLUE, Calc, calcGeom, CalcGeom, CELL_TEXT, CellSpec, HAND, Paper, PEN, quizReveal, Rect, Ring, SALES, salesCell, splitAddr, Tag, YELLOW} from './3-01';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const TOTALS = SALES.map((s) => s[2] * s[3]);

/* ------------------------------------------------------------------ */
/* LongSum (hook): a pen sum of 12 sales that runs off the page.       */
/* ------------------------------------------------------------------ */

export const LongSum: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const D = beats[0].dur - 65;
	const t = (p: number) => 20 + p * D;
	const n = interpolate(f, [t(0.02), t(0.72)], [0, 12], clamp);
	const word = pop(f, fps, t(0.8));
	const k = Math.min(11, Math.floor(n));
	return (
		<div style={{position: 'relative', width: 760, height: 460}}>
			<div style={{position: 'absolute', inset: 0, transform: 'rotate(-1.5deg)'}}>
				<Paper x={10} y={0} w={440} h={440} line={56} top={60} margin={50}>
					{TOTALS.map((v, i) => (
						<div key={i} style={{position: 'absolute', left: 90, width: 280, textAlign: 'right', top: 10 + i * 56, fontFamily: HAND, fontSize: 52, lineHeight: '56px', color: PEN, opacity: interpolate(n, [i, i + 0.6], [0, 1], clamp)}}>
							{i ? '+ ' : ''}
							{v}
						</div>
					))}
				</Paper>
			</div>
			{/* the sum does not fit: the rest falls off below the page */}
			{TOTALS.slice(8).map((v, j) => {
				const i = j + 8;
				const p = interpolate(n, [i, i + 1], [0, 1], clamp);
				return p > 0 && word < 0.05 ? (
					<div key={i} style={{position: 'absolute', left: 190 + j * 6, top: 430 + p * 46, fontFamily: HAND, fontSize: 48, color: PEN, opacity: p < 1 ? 1 - p * 0.8 : 0}}>
						+ {v}
					</div>
				) : null;
			})}
			{n < 12 ? <div style={{position: 'absolute', left: 390, top: Math.min(385, 8 + k * 55), fontSize: 80}}>🖊️</div> : null}
			<div style={{position: 'absolute', left: 500, top: 30, textAlign: 'center', width: 220, opacity: appear(f, t(0.43), 10)}}>
				<div style={{fontSize: 130}}>{word > 0.5 ? '😀' : '😓'}</div>
			</div>
			<div style={{position: 'absolute', left: 480, top: 250, transform: `scale(${word})`, transformOrigin: 'center', background: topic.accent, color: 'white', fontFamily: mono, fontSize: 100, fontWeight: 800, borderRadius: 26, padding: '4px 40px'}}>SUM</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* SumFriends: 12 sales on the left; formulas and the summary box on   */
/* the right (rows 16-20 of the same sheet, drawn larger).             */
/* ------------------------------------------------------------------ */

const FULL = (x = 0, y = 0) =>
	calcGeom({
		x,
		y,
		w: 56 + 200 + 160 + 80 + 196 + 148,
		h: 38 + 13 * 46,
		cols: [['A', 200], ['B', 160], ['C', 80], ['D', 196], ['E', 148]],
		rows: 13,
		rowH: 46,
		hdrH: 38,
		hdrW: 56,
	});

const SUMBOX = calcGeom({
	x: 910,
	y: 244,
	w: 70 + 420 + 300,
	h: 46 + 5 * 68,
	cols: [['A', 420], ['B', 300]],
	first: 16,
	rows: 5,
	rowH: 68,
	hdrH: 46,
	hdrW: 70,
});

const LABELS: Record<number, string> = {16: 'Total money', 17: 'Average sale', 18: 'Smallest sale', 19: 'Biggest sale', 20: 'Number of sales'};

const Fly: React.FC<{g: CalcGeom; to: Rect; f: number; at: number; step: number}> = ({g, to, f, at, step}) => (
	<>
		{TOTALS.map((v, i) => {
			const p = kf(f, [[at + i * step, 0], [at + i * step + 20, 1]]);
			if (p <= 0 || p >= 1) return null;
			const a = g.cell(`E${i + 2}`);
			return (
				<div key={i} style={{position: 'absolute', left: a.cx + (to.cx - a.cx) * p, top: a.cy + (to.cy - a.cy) * p - Math.sin(p * Math.PI) * 60, transform: 'translate(-50%, -50%)', background: 'white', border: `3px solid ${BLUE}`, borderRadius: 12, padding: '0 12px', fontSize: 34, fontWeight: 800, color: BLUE, zIndex: 20}}>
					{v}
				</div>
			);
		})}
	</>
);

const Path: React.FC<{a: Rect; b: Rect; p: number; color: string; fade?: number}> = ({a, b, p, color, fade = 0}) => {
	if (p <= 0.01) return null;
	const x1 = a.x + a.w + 6;
	const x2 = b.x + b.w - 200;
	const d = `M ${x1} ${a.cy} C ${x1 + 60} ${a.cy}, ${x2 - 160} ${b.cy}, ${x2} ${b.cy}`;
	return (
		<svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', zIndex: 15, opacity: 1 - fade}} width={1} height={1}>
			<path d={d} pathLength={1000} stroke={color} strokeWidth={8} fill="none" strokeLinecap="round" strokeDasharray={1000} strokeDashoffset={1000 * (1 - p)} />
			{p > 0.95 ? <path d={`M ${x2} ${b.cy} l -24 -16 M ${x2} ${b.cy} l -24 16`} stroke={color} strokeWidth={8} fill="none" strokeLinecap="round" /> : null}
		</svg>
	);
};

const Stage: React.FC<{children: React.ReactNode; h?: number; o?: number}> = ({children, h = 190, o = 1}) => {
	const topic = useTopic();
	return (
		<div style={{position: 'absolute', left: 910, top: 0, width: 790, height: h, boxSizing: 'border-box', background: 'white', border: `5px solid ${topic.accent}`, borderRadius: 26, opacity: o}}>{children}</div>
	);
};

export const SumFriends: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const t = beatClock(beats, beat);
	const g = FULL();
	const range = g.range('E2', 'E13');
	const pulse = (Math.sin(f / 6) + 1) / 2;

	const cells: Record<string, CellSpec> = {};
	let colB = 0;
	let boxO = 1;
	const box: Record<number, CellSpec | undefined> = {};
	let rowsShown = 0;
	let right: React.ReactNode = null;
	let over: React.ReactNode = null;
	let rangeO = 0;

	if (beat === 0) {
		// E2, then ':' , then E13, one cell after another
		const lit = f < t(0.32) ? (f >= t(0.11) ? 1 : 0) : interpolate(f, [t(0.33), t(0.48)], [1, 12], clamp);
		for (let i = 0; i < 12; i++) if (lit >= i + 1) cells[`E${i + 2}`] = {v: String(TOTALS[i]), bg: '#A9DAD5', bold: true};
		if (f >= t(0.2) && f < t(0.32)) cells.E13 = {v: '3250', bg: '#A9DAD5', bold: true};
		rangeO = appear(f, t(0.5), 10);
		const part = (s: string, at: number, c: string) => <span style={{color: c, display: 'inline-block', transform: `scale(${pop(f, fps, t(at))})`}}>{s}</span>;
		right = (
			<>
				<div style={{position: 'absolute', left: 910, top: 20, width: 790, textAlign: 'center', fontFamily: mono, fontSize: 170, fontWeight: 800, lineHeight: 1.1}}>
					{part('E2', 0.1, BLUE)}
					{part(':', 0.15, colors.bad)}
					{part('E13', 0.2, BLUE)}
				</div>
				<div style={{position: 'absolute', left: 910, top: 240, width: 790, display: 'flex', justifyContent: 'center', gap: 26, alignItems: 'center', fontSize: 60, fontWeight: 800}}>
					<span style={{opacity: appear(f, t(0.3), 8)}}>from <span style={{fontFamily: mono, color: BLUE}}>E2</span></span>
					<span style={{opacity: appear(f, t(0.38), 8), color: topic.accent, fontSize: 80}}>↓</span>
					<span style={{opacity: appear(f, t(0.4), 8)}}>to <span style={{fontFamily: mono, color: BLUE}}>E13</span></span>
				</div>
				<div style={{position: 'absolute', left: 1040, top: 370, width: 530, height: 110, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 26, background: 'white', borderRadius: 26, border: `5px solid ${colors.bad}`, fontSize: 56, fontWeight: 800, transform: `scale(${pop(f, fps, t(0.51))})`}}>
					<span style={{fontFamily: mono, color: colors.bad, fontSize: 90, lineHeight: 1}}>:</span> from … to
				</div>
				<Tag x={910} y={570} text="← the whole Total column" size={50} s={pop(f, fps, t(0.84))} />
			</>
		);
	} else if (beat === 1) {
		const F = '=SUM(E2:E13)';
		const n = f < t(0.33) ? 0 : f < t(0.41) ? Math.floor(interpolate(f, [t(0.3), t(0.36)], [0, 4], clamp)) : f < t(0.45) ? 5 : 5 + Math.floor(interpolate(f, [t(0.44), t(0.56)], [0, 6], clamp));
		const txt = F.slice(0, f > t(0.56) ? (f > t(0.58) ? 12 : 11) : n);
		rangeO = appear(f, t(0.65), 8);
		const at = t(0.66);
		const step = Math.max(1, (t(0.8) - at) / 12);
		const count = interpolate(f, [at + 16, t(0.86)], [0, 12], clamp);
		const sum = TOTALS.reduce((s, v, i) => s + v * Math.min(1, Math.max(0, count - i)), 0);
		rowsShown = 1;
		if (count > 0) box[16] = {v: String(Math.round(sum)), bold: true, bg: count >= 12 ? '#CFEBDB' : YELLOW};
		for (let i = 0; i < 12; i++) if (rangeO > 0.5) cells[`E${i + 2}`] = {v: String(TOTALS[i]), bg: '#A9DAD5', bold: true};
		over = <Fly g={g} to={SUMBOX.cell('B16')} f={f} at={at} step={step} />;
		boxO = appear(f, t(0.58), 12);
		right = (
			<Stage>
				<div style={{position: 'absolute', left: 0, right: 0, top: 8, textAlign: 'center', fontFamily: mono, fontSize: 104, fontWeight: 800, lineHeight: '120px', whiteSpace: 'pre'}}>
					{txt ? (
						<>
							<span>{txt.slice(0, 1)}</span>
							<span style={{color: topic.accent}}>{txt.slice(1, 4)}</span>
							<span>{txt.slice(4, 5)}</span>
							<span style={{color: BLUE}}>{txt.slice(5, 11)}</span>
							<span>{txt.slice(11)}</span>
						</>
					) : (
						<span style={{color: topic.accent, transform: `scale(${pop(f, fps, t(0.05))})`, display: 'inline-block'}}>SUM</span>
					)}
				</div>
				<div style={{position: 'absolute', left: 0, right: 0, top: 128, textAlign: 'center', fontSize: 40, fontWeight: 800, color: colors.muted}}>
					{f < t(0.33) ? (
						<span style={{opacity: appear(f, t(0.12), 8)}}>a ready-made formula with a name</span>
					) : (
						<span style={{opacity: appear(f, t(0.36), 8)}}><span style={{color: topic.accent}}>name</span> ( <span style={{color: BLUE}}>from : to</span> )</span>
					)}
				</div>
			</Stage>
		);
	} else if (beat === 2) {
		const which = f < t(0.42) ? 0 : f < t(0.68) ? 1 : 2;
		const name = ['AVERAGE', 'MIN', 'MAX'][which];
		const a0 = [0, t(0.42), t(0.68)][which];
		const note = ['21500 ÷ 12 sales', 'the smallest', 'the biggest'][which];
		rowsShown = 4;
		box[16] = {v: '21500', bold: true};
		if (f >= t(0.2)) box[17] = {v: '1791.67', bold: true, bg: which === 0 ? '#CFEBDB' : undefined};
		if (f >= t(0.6)) box[18] = {v: '900', bold: true, bg: which === 1 ? '#CFEBDB' : undefined};
		if (f >= t(0.85)) box[19] = {v: '3250', bold: true, bg: which === 2 ? '#CFEBDB' : undefined};
		rangeO = 1;
		if (f >= t(0.5)) cells.E5 = {v: '900', bold: true, bg: YELLOW, color: '#A05A00'};
		if (f >= t(0.76)) cells.E13 = {v: '3250', bold: true, bg: '#CFEBDB', color: colors.good};
		over = (
			<>
				{f >= t(0.5) && f < t(0.72) ? <Ring r={g.cell('E5')} color="#E0A100" pulse={pulse} w={7} /> : null}
				{f >= t(0.76) ? <Ring r={g.cell('E13')} color={colors.good} pulse={pulse} w={7} /> : null}
				<Path a={g.cell('E5')} b={SUMBOX.cell('B18')} p={kf(f, [[t(0.52), 0], [t(0.59), 1]]) * (1 - appear(f, t(0.7), 8))} color="#E0A100" />
				<Path a={g.cell('E13')} b={SUMBOX.cell('B19')} p={kf(f, [[t(0.77), 0], [t(0.84), 1]])} color={colors.good} fade={appear(f, t(0.9), 12)} />
			</>
		);
		right = (
			<Stage>
				<div style={{position: 'absolute', left: 0, right: 0, top: 12, textAlign: 'center', fontFamily: mono, fontSize: which === 0 ? 76 : 96, fontWeight: 800, lineHeight: '112px', whiteSpace: 'pre', transform: `scale(${0.8 + 0.2 * pop(f, fps, a0)})`}}>
					=<span style={{color: topic.accent}}>{name}</span>(<span style={{color: BLUE}}>E2:E13</span>)
				</div>
				<div style={{position: 'absolute', left: 0, right: 0, top: 126, textAlign: 'center', fontSize: 42, fontWeight: 800, color: colors.muted, opacity: appear(f, a0 + 12, 10)}}>{note}</div>
			</Stage>
		);
	} else if (beat === 3) {
		boxO = 0;
		rowsShown = 4;
		const onE = f < t(0.38);
		rangeO = onE ? appear(f, t(0.17), 8) : 0;
		colB = onE ? 0 : 1;
		const tick = (from: number, to: number) => Math.floor(interpolate(f, [t(from), t(to)], [0, 12], clamp));
		const c1 = tick(0.2, 0.34);
		const c3 = tick(0.73, 0.9);
		for (let i = 0; i < 12; i++) {
			if (onE && c1 > i) cells[`E${i + 2}`] = {v: String(TOTALS[i]), bold: true, bg: '#CFEBDB'};
			if (f >= t(0.71) && c3 > i) cells[`B${i + 2}`] = {v: SALES[i][1], bold: true, bg: '#CFEBDB'};
		}
		const line = (i: number, at: number, name: string, rng: string, res: React.ReactNode, note: string, resAt: number, good: boolean) => {
			const live = f >= t(at);
			return (
				<div key={i} style={{position: 'absolute', left: 910, top: i * 214, width: 790, height: 196, boxSizing: 'border-box', background: 'white', borderRadius: 26, border: `5px solid ${good ? topic.accent : '#E0A100'}`, transform: `scale(${live ? pop(f, fps, t(at)) : 0})`}}>
					<div style={{position: 'absolute', left: 30, top: 18, fontFamily: mono, fontSize: 62, fontWeight: 800, whiteSpace: 'pre'}}>
						=<span style={{color: topic.accent}}>{name}</span>(<span style={{color: rng[0] === 'B' ? CELL_TEXT : BLUE}}>{rng}</span>)
					</div>
					<div style={{position: 'absolute', left: 30, top: 112, fontSize: 44, fontWeight: 700, color: colors.muted}}>{note}</div>
					<div style={{position: 'absolute', right: 26, top: 24, height: 140, display: 'flex', alignItems: 'center', gap: 14, fontSize: 100, fontWeight: 800, color: BLUE, opacity: appear(f, t(resAt), 6)}}>{res}</div>
				</div>
			);
		};
		right = (
			<>
				{line(0, 0.01, 'COUNT', 'E2:E13', c1, 'numbers only', 0.2, true)}
				{line(1, 0.38, 'COUNT', 'B2:B13', <>0<span style={{fontSize: 96}}>🤔</span></>, 'crops are words', 0.51, false)}
				{line(2, 0.71, 'COUNTA', 'B2:B13', c3, 'not empty', 0.74, true)}
			</>
		);
	} else {
		const ent = t(0.33);
		const n = Math.floor(interpolate(f, [t(0.26), t(0.31)], [0, 2], clamp));
		const c13 = f < t(0.22) ? '25' : f < ent ? '35'.slice(0, n) : '35';
		const v = (from: number, to: number, a: number, b: number) => String(Math.round(interpolate(f, [t(a), t(b)], [from, to], clamp)));
		cells.C13 = {v: c13, bold: true, bg: f >= ent ? '#DCE9F8' : YELLOW};
		const e13 = v(3250, 4550, 0.5, 0.58);
		const tot = v(21500, 22800, 0.69, 0.8);
		const big = v(3250, 4550, 0.87, 0.93);
		cells.E13 = {v: e13, bold: true, bg: e13 === '4550' ? '#CFEBDB' : undefined};
		rowsShown = 5;
		box[16] = {v: tot, bold: true, bg: tot === '22800' ? '#CFEBDB' : undefined};
		box[17] = {v: f >= t(0.8) ? '1900' : '1791.67', bold: true};
		box[18] = {v: '900', bold: true};
		box[19] = {v: big, bold: true, bg: big === '4550' ? '#CFEBDB' : undefined};
		box[20] = {v: '12', bold: true};
		const c = g.cell('C13');
		const e = g.cell('E13');
		const wave = (r: Rect, at: number) => {
			const p = (f - t(at)) / 28;
			return p > 0 && p < 1 ? <Ring r={r} pad={p * 26} o={1 - p} color={colors.good} w={8} /> : null;
		};
		const hop = kf(f, [[ent, 0], [t(0.47), 1]]);
		over = (
			<>
				<Ring r={c} color={BLUE} w={6} pulse={f < ent ? pulse : 0} />
				{hop > 0 && hop < 1 ? <div style={{position: 'absolute', left: c.cx + (e.cx - c.cx) * hop - 16, top: c.cy - 16 - Math.sin(hop * Math.PI) * 50, width: 32, height: 32, borderRadius: 16, background: BLUE, zIndex: 20}} /> : null}
				{wave(e, 0.47)}
				{wave(SUMBOX.cell('B16'), 0.69)}
				{wave(SUMBOX.cell('B19'), 0.87)}
				<Path a={e} b={SUMBOX.cell('B16')} p={kf(f, [[t(0.6), 0], [t(0.69), 1]])} color={BLUE} fade={appear(f, t(0.78), 12)} />
				<Path a={e} b={SUMBOX.cell('B19')} p={kf(f, [[t(0.8), 0], [t(0.87), 1]])} color={colors.good} fade={appear(f, t(0.95), 10)} />
			</>
		);
		const step = (label: string, a: string, b: string, at: number, x: number, w: number) => (
			<div style={{position: 'absolute', left: x, top: 14, width: w, textAlign: 'center', transform: `scale(${pop(f, fps, t(at))})`}}>
				<div style={{fontSize: 40, fontWeight: 800, color: colors.muted}}>{label}</div>
				<div style={{fontSize: 42, fontWeight: 700, color: colors.muted, textDecoration: 'line-through'}}>{a}</div>
				<div style={{fontSize: 60, fontWeight: 800, color: colors.good, lineHeight: 1}}>{b}</div>
			</div>
		);
		right = (
			<Stage>
				{step('kg', '25', '35', 0.24, 10, 150)}
				{step('this sale', '3250', '4550', 0.52, 165, 200)}
				{step('total', '21500', '22800', 0.72, 370, 210)}
				{step('biggest', '3250', '4550', 0.89, 580, 195)}
			</Stage>
		);
	}

	const headHot: Record<string, number> = {E: beat < 3 ? rangeO : beat === 3 ? rangeO : 0, B: colB};
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			<Calc
				g={g}
				fs={32}
				colHot={{}}
				cell={(a) => {
					if (cells[a]) return cells[a];
					const {c, r} = splitAddr(a);
					const v = salesCell(a, true);
					if (v === undefined) return undefined;
					if (r === 1) return {v, bold: true, bg: headHot[c] > 0.5 ? '#D3EEEB' : undefined};
					return {v, bg: c === 'B' && colB ? '#F3E4D0' : c === 'E' && rangeO > 0.5 ? '#D3EEEB' : undefined};
				}}
			>
				{rangeO > 0 ? <Ring r={range} o={rangeO} w={7} pad={-3.5} pulse={beat === 1 && f < t(0.86) ? pulse : 0} /> : null}
				{colB ? <Ring r={g.range('B2', 'B13')} color={CELL_TEXT} w={7} pad={-3.5} pulse={f < t(0.7) ? pulse : 0} /> : null}
			</Calc>
			{rowsShown > 0 && boxO > 0 ? (
				<div style={{position: 'absolute', inset: 0, opacity: boxO}}>
					<Calc
						g={SUMBOX}
						fs={46}
						cell={(a) => {
							const {c, r} = splitAddr(a);
							if (r > 15 + rowsShown) return undefined;
							return c === 'A' ? {v: LABELS[r]} : box[r];
						}}
					/>
				</div>
			) : null}
			{right}
			{over}
			{beat === 1 ? <div style={{position: 'absolute', left: 1000, top: 196, fontSize: 34, fontWeight: 700, color: colors.muted, opacity: boxO}}>↓ same sheet, lower down (rows 16 to 20)</div> : null}
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* TornSheet: first and last sales with a torn gap (Try it / quiz).    */
/* props.col: column to outline. props.quiz: COUNT 0, then COUNTA 12.  */
/* ------------------------------------------------------------------ */

export const TornSheet: Visual = ({beatFrame: f, beats, col = 'C', quiz = false, share = 0.4}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const Q = quiz as boolean;
	const C = col as string;
	const rh = Q ? 40 : 48;
	const hh = Q ? 36 : 42;
	const cols: [string, number][] = [['A', 190], ['B', 170], ['C', 110], ['D', 210], ['E', 150]];
	const w = 60 + 830;
	const x = Q ? 40 : 0;
	const top = calcGeom({x, y: 0, w, h: hh + 3 * rh, cols, rows: 3, rowH: rh, hdrH: hh, hdrW: 60});
	const gap = 24;
	const bot = calcGeom({x, y: hh + 3 * rh + gap - hh, w, h: hh + 2 * rh, cols, first: 12, rows: 2, rowH: rh, hdrH: hh, hdrW: 60});
	const c = C === 'B' ? CELL_TEXT : BLUE;
	const a = top.cell(`${C}2`);
	const b = bot.cell(`${C}13`);
	const R = quizReveal(beats[0].dur, share as number);
	const fix = R + (beats[0].dur - R) * 0.6;
	const o = appear(f, 26, 12);
	const yTear = hh + 3 * rh;
	const zig = Array.from({length: 45}, (_, i) => `${x + (i * w) / 44},${yTear + gap / 2 + (i % 2 ? 9 : -9)}`).join(' ');
	const cellFn = (ad: string): CellSpec | undefined => {
		const {c: cc, r} = splitAddr(ad);
		const v = salesCell(ad, true);
		return {v, bold: r === 1, bg: cc === C && r > 1 ? (C === 'B' ? '#F3E4D0' : '#DCE9F8') : undefined};
	};
	const count = Math.floor(interpolate(f, [fix + 4, fix + 34], [0, 12], clamp));
	return (
		<div style={{position: 'relative', width: Q ? 1700 : w, height: Q ? 240 : 300}}>
			<div style={{position: 'absolute', left: 0, top: yTear + gap - 2, width: x + w + 20, height: 2 * rh + 30, overflow: 'hidden'}}>
				<div style={{position: 'absolute', left: 0, top: -(yTear + gap - 2)}}>
					<Calc g={bot} fs={Q ? 28 : 32} cell={cellFn} />
				</div>
			</div>
			<Calc g={top} fs={Q ? 28 : 32} cell={cellFn} />
			<div style={{position: 'absolute', left: x - 4, top: yTear - 1, width: w + 8, height: gap + 2, background: colors.bg}} />
			<svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
				<polyline points={zig} fill="none" stroke="#B9B2A2" strokeWidth={4} />
			</svg>
			<Ring r={{x: a.x, y: a.y, w: a.w, h: b.y + b.h - a.y, cx: 0, cy: 0}} o={o} color={c} w={6} pad={-3} pulse={(Math.sin(f / 8) + 1) / 4} />
			{Q ? (
				<div style={{position: 'absolute', left: 1000, top: 0, width: 660}}>
					<div style={{fontFamily: mono, fontSize: 52, fontWeight: 800, whiteSpace: 'nowrap', opacity: appear(f, 20)}}>
						=COUNT(B2:B13) → <span style={{color: BLUE}}>0</span> {f < R ? '🤔' : ''}
					</div>
					<div style={{fontSize: 44, fontWeight: 800, color: CELL_TEXT, marginTop: 20, opacity: appear(f, R + 6)}}>Maize, Beans… are words</div>
					<div style={{fontFamily: mono, fontSize: 52, fontWeight: 800, whiteSpace: 'nowrap', marginTop: 20, transform: `scale(${pop(f, fps, fix)})`, transformOrigin: 'left center'}}>
						=<span style={{color: topic.accent}}>COUNTA</span>(B2:B13) → <span style={{color: colors.good}}>{count}</span>
					</div>
				</div>
			) : null}
		</div>
	);
};

export const visuals = {LongSum, SumFriends, TornSheet};
