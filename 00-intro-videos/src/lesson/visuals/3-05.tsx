import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual, VisualProps} from '../registry';
import {BLUE, Keycap, Pointer, Ripple, clamp, ease, glide, tap} from './1-05';

/* ================================================================== */
/* Spreadsheet kit shared by 3-05 … 3-08: Sheet, SelBox, Curve, Fx,   */
/* TabBar, Badge, PriceBoard, and the 12 market sales.                */
/* ================================================================== */

/** Frame inside the beat when fraction `f` of the narration is being spoken. */
export const cues = (beats: VisualProps['beats'], beat: number) => {
	const dur = beats[beat]?.dur ?? 200;
	return (f: number) => 6 + f * Math.max(40, dur - 18);
};

export type Sale = {date: string; crop: string; kg: number; price: number; total: number; buyer: string; paid: string};
const s = (date: string, crop: string, kg: number, price: number, buyer: string, paid: string): Sale => ({date, crop, kg, price, total: kg * price, buyer, paid});
/** The market sales, sheet rows 2 to 13 (SALES[0] is row 2). */
export const SALES: Sale[] = [
	s('2026-01-05', 'Maize', 50, 40, 'Hillside School', 'Yes'),
	s('2026-01-12', 'Beans', 20, 120, "Rose's Shop", 'Yes'),
	s('2026-01-19', 'Maize', 30, 40, 'Town Trader', 'No'),
	s('2026-01-26', 'Tomatoes', 15, 60, "Rose's Shop", 'Yes'),
	s('2026-02-02', 'Maize', 40, 45, 'Hillside School', 'Yes'),
	s('2026-02-09', 'Beans', 10, 120, 'Town Trader', 'Yes'),
	s('2026-02-16', 'Tomatoes', 25, 50, "Rose's Shop", 'No'),
	s('2026-02-23', 'Maize', 60, 45, 'Town Trader', 'Yes'),
	s('2026-03-02', 'Beans', 15, 130, 'Hillside School', 'Yes'),
	s('2026-03-09', 'Tomatoes', 20, 55, "Rose's Shop", 'Yes'),
	s('2026-03-16', 'Maize', 35, 50, 'Town Trader', 'No'),
	s('2026-03-23', 'Beans', 25, 130, "Rose's Shop", 'Yes'),
];
export const SALES_HEAD = ['Date', 'Crop', 'Kg', 'Price per kg', 'Total', 'Buyer', 'Paid'];
export const SALES_COLS = [160, 134, 60, 160, 90, 208, 80];
/** Text of the sales sheet at column c (0 = A) and sheet row r (1 = header). */
export const saleCell = (c: number, r: number): string | number => {
	if (r === 1) return SALES_HEAD[c] ?? '';
	const x = SALES[r - 2];
	return x ? [x.date, x.crop, x.kg, x.price, x.total, x.buyer, x.paid][c] ?? '' : '';
};

export type Geo = {x: number; y: number; cols: number[]; rows: number; rowH: number; fs: number; headH: number; barH: number; gutter: number};
export const geo = (o: Partial<Geo> & {cols: number[]; rows: number}): Geo => ({x: 0, y: 0, rowH: 40, fs: 27, headH: 34, barH: 56, gutter: 48, ...o});
export const geoW = (g: Geo) => g.gutter + g.cols.reduce((a, b) => a + b, 0);
export const geoH = (g: Geo) => g.barH + g.headH + g.rows * g.rowH;
/** Pixel box of column c (0 = A), sheet row r (1-based). */
export const cellBox = (g: Geo, c: number, r: number) => {
	const x = g.x + g.gutter + g.cols.slice(0, c).reduce((a, b) => a + b, 0);
	const y = g.y + g.barH + g.headH + (r - 1) * g.rowH;
	const w = g.cols[c];
	return {x, y, w, h: g.rowH, cx: x + w / 2, cy: y + g.rowH / 2, r: x + w, b: y + g.rowH};
};

export type CellLook = {v: React.ReactNode; color?: string; bg?: string; bold?: boolean; o?: number; scale?: number; align?: 'left' | 'right' | 'center'};
type CellValue = string | number | CellLook | null | undefined;

/** A Calc-like sheet: name box, formula bar, column letters, row numbers, cells. */
export const Sheet: React.FC<{
	g: Geo;
	cell: (c: number, r: number) => CellValue;
	addr?: string;
	formula?: React.ReactNode;
	header?: boolean;
	hotCol?: number;
	hotRow?: number;
	opacity?: number;
	barFs?: number;
}> = ({g, cell, addr = '', formula, header = true, hotCol = -1, hotRow = -1, opacity = 1, barFs}) => {
	const topic = useTopic();
	const W = geoW(g);
	const line = '#D9DEDB';
	const headCell: React.CSSProperties = {background: '#E9EDEB', color: colors.muted, fontWeight: 700, fontSize: Math.min(g.fs, g.headH * 0.75), display: 'flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box', borderRight: `1px solid ${line}`, borderBottom: `1px solid ${line}`};
	return (
		<div style={{position: 'absolute', left: g.x, top: g.y, width: W, height: geoH(g), background: 'white', borderRadius: 14, overflow: 'hidden', boxShadow: `0 0 0 3px #C9D1CD, 0 12px 0 rgba(0,0,0,0.06)`, opacity}}>
			{g.barH ? (
				<div style={{height: g.barH, display: 'flex', alignItems: 'center', gap: 12, padding: '0 12px', background: '#F3F5F4', borderBottom: `2px solid ${line}`, boxSizing: 'border-box'}}>
					<div style={{width: 84, height: g.barH - 10, border: `2px solid ${line}`, background: 'white', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 28, flexShrink: 0}}>{addr}</div>
					<div style={{fontStyle: 'italic', color: colors.muted, fontSize: 26, flexShrink: 0}}>fx</div>
					<div style={{flex: 1, height: g.barH - 10, border: `2px solid ${line}`, background: 'white', borderRadius: 6, padding: '0 12px', display: 'flex', alignItems: 'center', fontFamily: mono, fontSize: barFs ?? 34, lineHeight: 1.2, fontWeight: 700, whiteSpace: 'pre', overflow: 'hidden'}}>{formula}</div>
				</div>
			) : null}
			<div style={{display: 'flex', height: g.headH}}>
				<div style={{...headCell, width: g.gutter}} />
				{g.cols.map((w, c) => (
					<div key={c} style={{...headCell, width: w, ...(c === hotCol ? {background: topic.accent, color: 'white'} : {})}}>{String.fromCharCode(65 + c)}</div>
				))}
			</div>
			{Array.from({length: g.rows}).map((_, i) => {
				const r = i + 1;
				return (
					<div key={r} style={{display: 'flex', height: g.rowH}}>
						<div style={{...headCell, width: g.gutter, ...(r === hotRow ? {background: topic.accent, color: 'white'} : {})}}>{r}</div>
						{g.cols.map((w, c) => {
							const raw = cell(c, r);
							const look: CellLook = raw !== null && typeof raw === 'object' ? raw : {v: raw ?? ''};
							const num = typeof look.v === 'number';
							const isHead = header && r === 1;
							return (
								<div
									key={c}
									style={{
										width: w,
										boxSizing: 'border-box',
										padding: '0 9px',
										borderRight: `1px solid ${line}`,
										borderBottom: `1px solid ${line}`,
										display: 'flex',
										alignItems: 'center',
										justifyContent: look.align === 'center' ? 'center' : look.align === 'right' || (!look.align && num) ? 'flex-end' : 'flex-start',
										background: look.bg ?? (isHead ? topic.soft : 'white'),
										color: look.color ?? (num ? BLUE : colors.ink),
										fontWeight: look.bold || isHead ? 800 : 500,
										fontSize: g.fs * (isHead ? 0.92 : 1),
										whiteSpace: 'nowrap',
									}}
								>
									<span style={{opacity: look.o ?? 1, transform: `scale(${look.scale ?? 1})`, transformOrigin: num ? 'right center' : 'left center'}}>{look.v}</span>
								</div>
							);
						})}
					</div>
				);
			})}
		</div>
	);
};

/** Border around a cell or range, with the fill handle. */
export const SelBox: React.FC<{g: Geo; c: number; r: number; c2?: number; r2?: number; handle?: boolean; dashed?: boolean; color?: string; fill?: string; o?: number}> = ({g, c, r, c2, r2, handle, dashed, color, fill, o = 1}) => {
	const topic = useTopic();
	const a = cellBox(g, c, r);
	const b = cellBox(g, c2 ?? c, r2 ?? r);
	const col = color ?? topic.accent;
	return (
		<div style={{position: 'absolute', left: a.x - 3, top: a.y - 3, width: b.r - a.x + 5, height: b.b - a.y + 5, border: `5px ${dashed ? 'dashed' : 'solid'} ${col}`, background: fill, boxSizing: 'border-box', borderRadius: 4, opacity: o}}>
			{handle ? <div style={{position: 'absolute', right: -11, bottom: -11, width: 16, height: 16, background: col, border: '3px solid white'}} /> : null}
		</div>
	);
};

/** Curved arrow drawn from (x1,y1) to (x2,y2); (bx,by) pushes the middle out. */
export const Curve: React.FC<{x1: number; y1: number; x2: number; y2: number; bx?: number; by?: number; p?: number; color?: string; w?: number; o?: number; head?: boolean}> = ({x1, y1, x2, y2, bx = 0, by = 0, p = 1, color = colors.ink, w = 6, o = 1, head = true}) => {
	if (p <= 0) return null;
	const qx = (x1 + x2) / 2 + bx;
	const qy = (y1 + y2) / 2 + by;
	const at = (t: number) => ({x: (1 - t) ** 2 * x1 + 2 * (1 - t) * t * qx + t * t * x2, y: (1 - t) ** 2 * y1 + 2 * (1 - t) * t * qy + t * t * y2});
	const n = 30;
	const pts = Array.from({length: n + 1}, (_, i) => at((i / n) * p));
	const e = pts[n];
	const d = pts[n - 3];
	const ang = (Math.atan2(e.y - d.y, e.x - d.x) * 180) / Math.PI;
	return (
		<svg width={1} height={1} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: o, pointerEvents: 'none'}}>
			<polyline points={pts.map((q) => `${q.x},${q.y}`).join(' ')} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
			{head ? <path d={`M 4 0 L ${-w * 3} ${-w * 1.9} L ${-w * 3} ${w * 1.9} Z`} fill={color} transform={`translate(${e.x},${e.y}) rotate(${ang})`} /> : null}
		</svg>
	);
};

/** Coloured formula: parts are strings or [text, colour, background?]. */
export type FxPart = string | [string, string, string?];
export const Fx: React.FC<{parts: FxPart[]; chars?: number}> = ({parts, chars = 999}) => {
	let left = Math.floor(chars);
	return (
		<span style={{fontFamily: mono, whiteSpace: 'pre'}}>
			{parts.map((p, i) => {
				const [t, c, bg] = typeof p === 'string' ? [p, undefined, undefined] : p;
				const show = t.slice(0, Math.max(0, left));
				left -= t.length;
				return <span key={i} style={{color: c, background: bg, borderRadius: 8}}>{show}</span>;
			})}
		</span>
	);
};
export const typed = (f: number, at: number, len: number, speed = 1.5) => Math.max(0, Math.min(len, (f - at) / speed));

/** Round ✓ / ✗ badge centred on x, y. */
export const Badge: React.FC<{x: number; y: number; ok: boolean; size?: number; scale?: number}> = ({x, y, ok, size = 90, scale = 1}) => (
	<div style={{position: 'absolute', left: x - size / 2, top: y - size / 2, width: size, height: size, borderRadius: size, background: ok ? colors.good : colors.bad, color: 'white', fontSize: size * 0.6, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${scale})`, boxShadow: '0 6px 0 rgba(0,0,0,0.12)'}}>
		{ok ? '✓' : '✗'}
	</div>
);

/** White rounded box at an absolute position. */
export const Box: React.FC<{x: number; y: number; w?: number; h?: number; border?: string; bg?: string; fs?: number; o?: number; scale?: number; children?: React.ReactNode; style?: React.CSSProperties}> = ({x, y, w, h, border, bg = 'white', fs = 40, o = 1, scale = 1, children, style}) => (
	<div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', background: bg, border: `5px solid ${border ?? colors.line}`, borderRadius: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, fontSize: fs, fontWeight: 800, whiteSpace: 'nowrap', opacity: o, transform: `scale(${scale})`, padding: '0 18px', ...style}}>
		{children}
	</div>
);

/** Sheet tabs along the bottom of a sheet. */
export const TabBar: React.FC<{x: number; y: number; w: number; names: string[]; active: string; h?: number; fs?: number}> = ({x, y, w, names, active, h = 46, fs = 28}) => {
	const topic = useTopic();
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, height: h, background: '#E9EDEB', boxShadow: '0 0 0 3px #C9D1CD', borderRadius: '0 0 14px 14px', display: 'flex', gap: 6, paddingLeft: 40, boxSizing: 'border-box'}}>
			{names.map((n) => (
				<div key={n} style={{padding: '0 22px', height: h - 6, display: 'flex', alignItems: 'center', fontSize: fs, fontWeight: 800, borderRadius: '0 0 12px 12px', background: n === active ? topic.accent : 'white', color: n === active ? 'white' : colors.muted}}>{n}</div>
			))}
		</div>
	);
};

/** One price on a wooden board on a pole (x = centre, y = top). */
export const PoleBoard: React.FC<{x: number; y: number; price: React.ReactNode; scale?: number; pole?: number; glow?: number}> = ({x, y, price, scale = 1, pole = 160, glow = 0}) => (
	<div style={{position: 'absolute', left: x - 130, top: y, width: 260, transform: `scale(${scale})`, transformOrigin: 'top center'}}>
		<div style={{position: 'absolute', left: 119, top: 130, width: 22, height: pole, background: '#8A5A33', borderRadius: 6}} />
		<div style={{position: 'relative', width: 260, height: 170, boxSizing: 'border-box', background: '#3C2A1C', border: '10px solid #A9713F', borderRadius: 18, color: 'white', textAlign: 'center', boxShadow: `0 0 0 ${glow * 14}px rgba(242,194,48,0.55)`}}>
			<div style={{fontSize: 34, fontWeight: 700, marginTop: 8}}>1 kg</div>
			<div style={{fontSize: 86, fontWeight: 800, lineHeight: 1, color: '#FFE08A'}}>{price}</div>
		</div>
	</div>
);

/* ------------------------------------------------------------------ */
/* Hook: six customers, one price board                                */
/* ------------------------------------------------------------------ */

const PEOPLE = ['👩🏾', '👨🏿', '👵🏾', '👨🏾', '👩🏿', '👴🏾'];
const PriceBoardCrowd: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const c = cues(beats, 0);
	const pos = [[70, 210], [200, 300], [330, 345], [480, 345], [610, 300], [740, 210]].map(([x, y]) => [x - 25, y]);
	const stay = f > c(0.6);
	return (
		<div style={{position: 'relative', width: 760, height: 460}}>
			<PoleBoard x={380} y={0} price={45} pole={110} scale={pop(f, fps, 4)} glow={stay ? 0.5 + 0.5 * Math.sin(f / 6) : 0} />
			{pos.map(([x, y], i) => {
				const start = 14 + i * 10;
				const k = pop(f, fps, start);
				const look = appear(f, c(0.14) + i * 7, 14);
				const bag = pop(f, fps, c(0.44) + i * 5);
				const tx = 380 + (x - 380) * 0.36;
				const ty = 95 + Math.abs(x - 380) * 0.02 + (Math.abs(x - 380) < 130 ? 80 : 0);
				return (
					<React.Fragment key={i}>
						<svg width={1} height={1} style={{position: 'absolute', overflow: 'visible'}}>
							<line x1={x} y1={y + 6} x2={x + (tx - x) * look} y2={y + 6 + (ty - y - 6) * look} stroke={topic.accent} strokeWidth={5} strokeDasharray="4 12" strokeLinecap="round" opacity={look ? 1 : 0} />
						</svg>
						<div style={{position: 'absolute', left: x - 45, top: y, fontSize: 78, width: 100, textAlign: 'center', transform: `scale(${k})`}}>{PEOPLE[i]}</div>
						<div style={{position: 'absolute', left: x + 14, top: y + 58, fontSize: 48, transform: `scale(${bag})`}}>{['🧺', '🛍️', '👜', '🎒', '🧺', '👜'][i]}</div>
					</React.Fragment>
				);
			})}
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* FillHandle: drag E2 down to E13, then trace the relative addresses  */
/* ------------------------------------------------------------------ */

const FillHandle: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const c = cues(beats, beat);
	const g = geo({x: 4, y: 4, cols: [170, 145, 80, 165, 130], rows: 13, fs: 29});
	const e2 = cellBox(g, 4, 2);
	const e13 = cellBox(g, 4, 13);
	const drag = beat === 0 ? ease(f, c(0.7), c(0.84)) : 1;
	const released = beat > 0 || f >= c(0.86);
	const selRow = 2 + Math.round(drag * 11);

	// beat 1: which row is being traced
	const steps = [0.14, 0.31, 0.47];
	let row = 2;
	if (beat === 1) {
		if (f >= c(0.31)) row = 3;
		if (f >= c(0.47)) row = 4;
		if (f >= c(0.64)) row = Math.min(13, 5 + Math.floor(((f - c(0.64)) / Math.max(1, c(0.84) - c(0.64))) * 9));
	}
	const clicked = beat > 0 || f >= c(0.11);
	const ptr = glide(f, [
		[0, e2.x + 260, e2.y + 330],
		[c(0.1), e2.cx + 10, e2.cy + 2],
		[c(0.6), e2.cx + 10, e2.cy + 2],
		[c(0.69), e2.r, e2.b],
		[c(0.7), e2.r, e2.b],
		[c(0.84), e2.r, e13.b],
	]);
	const plus = f >= c(0.66);
	const lens = pop(f, fps, c(0.2));
	const pulse = 1 + 0.25 * Math.sin(f / 4);
	const cr = cellBox(g, 2, row);
	const dr = cellBox(g, 3, row);
	const er = cellBox(g, 4, row);
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			<Sheet
				g={g}
				addr={beat === 0 ? (clicked ? 'E2' : 'A1') : `E${row}`}
				formula={beat === 0 ? (clicked ? '=C2*D2' : 'Date') : <Fx parts={['=', [`C${row}`, BLUE], '*', [`D${row}`, colors.good]]} />}
				cell={(cc, r) => {
					if (cc === 4 && r > 2 && beat === 0) {
						const o = released ? appear(f, c(0.86) + (r - 3) * 1.5, 6) : 0;
						return {v: saleCell(cc, r), o};
					}
					return saleCell(cc, r);
				}}
			/>
			{beat === 0 && clicked ? <SelBox g={g} c={4} r={2} r2={released ? 13 : 2} handle fill={released ? 'rgba(27,127,121,0.12)' : undefined} /> : null}
			{beat === 0 && drag > 0 && !released ? <SelBox g={g} c={4} r={2} r2={selRow} dashed /> : null}
			{beat === 0 ? <Ripple x={e2.cx + 10} y={e2.cy} frame={f} at={c(0.11)} /> : null}
			{beat === 0 ? (
				plus ? (
					<div style={{position: 'absolute', left: ptr.x - 20, top: ptr.y - 32, fontSize: 60, lineHeight: 1, fontWeight: 400, color: colors.ink, textShadow: '0 0 4px white, 0 0 4px white'}}>+</div>
				) : (
					<Pointer x={ptr.x} y={ptr.y} />
				)
			) : null}

			{beat === 0 ? (
				<>
					{/* magnified corner */}
					<Curve x1={e2.r + 14} y1={e2.b} x2={890} y2={200} by={-30} p={appear(f, c(0.2), 12)} color={topic.accent} w={5} />
					<div style={{position: 'absolute', left: 900, top: 40, width: 760, height: 330, borderRadius: 36, background: 'white', border: `8px solid ${topic.accent}`, boxSizing: 'border-box', overflow: 'hidden', transform: `scale(${lens})`}}>
						<div style={{position: 'absolute', left: 60, top: 50, width: 520, height: 170, border: `12px solid ${topic.accent}`, boxSizing: 'border-box', fontSize: 100, fontWeight: 700, color: BLUE, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', paddingRight: 44}}>2000</div>
						<div style={{position: 'absolute', left: 580 - 34, top: 220 - 34, width: 56, height: 56, background: topic.accent, border: '8px solid white', transform: `scale(${f > c(0.28) ? pulse : 1})`}} />
						<div style={{position: 'absolute', left: 30, top: 244, fontSize: 36, fontWeight: 700, color: colors.muted}}>cell E2, very large</div>
						{plus ? <div style={{position: 'absolute', left: 536, top: 130, fontSize: 150, lineHeight: 1, fontWeight: 300, opacity: appear(f, c(0.66), 6)}}>+</div> : null}
					</div>
					<Box x={1150} y={400} h={84} fs={48} border={topic.accent} scale={pop(f, fps, c(0.53))} style={{color: topic.accent}}>■ fill handle</Box>
					<Curve x1={1500} y1={396} x2={1481} y2={292} bx={30} p={appear(f, c(0.55), 12)} color={topic.accent} />
					<Box x={930} y={520} w={700} h={92} fs={46} border={colors.good} scale={pop(f, fps, c(0.9))}>
						1 drag → 11 copies <span style={{color: colors.good}}>✓</span>
					</Box>
				</>
			) : (
				<>
					<SelBox g={g} c={2} r={row} color={BLUE} fill="rgba(31,95,168,0.14)" />
					<SelBox g={g} c={3} r={row} color={colors.good} fill="rgba(46,139,87,0.14)" />
					<SelBox g={g} c={4} r={row} fill="rgba(27,127,121,0.14)" />
					<Curve x1={cr.cx} y1={cr.y} x2={er.x + 24} y2={er.y + 4} by={-30} color={BLUE} w={5} />
					<Curve x1={dr.cx} y1={dr.b} x2={er.x + 24} y2={er.b - 4} by={34} color={colors.good} w={5} />
					{[2, 3, 4].map((r, i) => {
						const k = pop(f, fps, c(steps[i]) - 4);
						const on = row === r;
						return (
							<React.Fragment key={r}>
								{i > 0 ? (
									<div style={{position: 'absolute', left: 1110, top: 20 + i * 152 - 47, fontSize: 32, fontWeight: 700, color: colors.muted, opacity: k}}>↓ one row down</div>
								) : null}
								<Box x={860} y={20 + i * 152} w={800} h={100} border={on ? topic.accent : colors.line} scale={k} fs={60} style={{justifyContent: 'space-between', padding: '0 32px'}}>
									<span style={{color: colors.muted, fontSize: 44}}>E{r}</span>
									<Fx parts={['=', [`C${r}`, BLUE], '*', [`D${r}`, colors.good]]} />
									<span style={{color: BLUE}}>{SALES[r - 2].total}</span>
								</Box>
							</React.Fragment>
						);
					})}
					<Box x={860} y={476} w={800} h={64} fs={36} border="transparent" bg="transparent" o={appear(f, c(0.64))} style={{color: colors.muted}}>
						… and so on, down to <Fx parts={['=', ['C13', BLUE], '*', ['D13', colors.good]]} />
					</Box>
					<Box x={860} y={548} w={800} h={84} fs={42} border={topic.accent} bg={topic.accent} scale={pop(f, fps, c(0.83))} style={{color: 'white'}}>
						relative = moves with the row
					</Box>
				</>
			)}
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* PinPrice: B1 not pinned (wrong), pinned, then the price changes     */
/* ------------------------------------------------------------------ */

const KG = [10, 20, 30, 40, 50, 60];
const pg = geo({x: 4, y: 4, cols: [230, 190, 210], rows: 9, rowH: 54, fs: 36, headH: 40, barH: 64, gutter: 56});
const practice = (c: number, r: number, price: React.ReactNode): CellValue => {
	if (r === 1) return c === 0 ? {v: 'Price per kg', bold: true} : c === 1 ? {v: price, color: BLUE, align: 'right', bold: true} : '';
	if (r === 3) return c === 0 ? {v: 'Kg', bold: true} : c === 1 ? {v: 'Money', bold: true} : '';
	if (r >= 4 && c === 0) return KG[r - 4];
	return '';
};
const ORANGE = '#B4570C';

const PinPrice: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = cues(beats, beat);
	const b1 = cellBox(pg, 1, 1);
	if (beat === 0) {
		const wrong = ['', '0', '#VALUE!', '0', '0', '0'];
		const isWrong = f >= c(0.55);
		const r = f < c(0.59) ? 4 : f < c(0.7) ? 5 : f < c(0.82) ? 6 : 7;
		const tgt = cellBox(pg, 1, r - 3);
		const src = cellBox(pg, 2, r);
		const start = [c(0.36), c(0.6), c(0.7), c(0.82)];
		const cards = [
			{cell: 'C4', a: 'A4', b: 'B1', res: '450', ok: true, why: 'the price ✓'},
			{cell: 'C5', a: 'A5', b: 'B2', res: '0', ok: false, why: 'B2 is empty'},
			{cell: 'C6', a: 'A6', b: 'B3', res: '#VALUE!', ok: false, why: 'B3 is a word'},
			{cell: 'C7', a: 'A7', b: 'B4', res: '0', ok: false, why: 'B4 is empty'},
		];
		return (
			<div style={{position: 'relative', width: 1700, height: 640}}>
				<Sheet
					g={pg}
					header={false}
					addr={`C${r}`}
					formula={f < c(0.29) ? '' : <Fx parts={['=', [`A${r}`, BLUE], '*', [`B${r - 3}`, ORANGE]]} chars={typed(f, c(0.29), 6, 2.5)} />}
					cell={(cc, row) => {
						if (cc === 2 && row >= 4) {
							if (row === 4) return {v: 450, o: appear(f, c(0.41), 8), bold: true};
							const bad = isWrong;
							return {v: wrong[row - 4], align: 'right', bold: true, color: bad ? colors.bad : BLUE, bg: bad ? '#FBE4E0' : undefined, o: appear(f, c(0.45) + (row - 5) * 3, 6)};
						}
						return practice(cc, row, 45);
					}}
				/>
				<SelBox g={pg} c={1} r={1} color={ORANGE} o={f < c(0.29) ? 0.5 + 0.5 * Math.sin(f / 5) : 0} />
				{f >= c(0.29) ? (
					<>
						<SelBox g={pg} c={0} r={r} color={BLUE} />
						<SelBox g={pg} c={1} r={r - 3} color={r === 4 ? ORANGE : colors.bad} fill={r === 4 ? undefined : 'rgba(192,57,43,0.14)'} />
						<SelBox g={pg} c={2} r={r} handle={r === 4} />
						<Curve x1={src.cx + 30} y1={src.y} x2={tgt.r + 6} y2={tgt.cy} bx={50} by={-20} color={r === 4 ? ORANGE : colors.bad} w={7} />
					</>
				) : null}
				<PoleBoard x={1560} y={6} price={45} pole={70} scale={pop(f, fps, c(0.08))} glow={f > c(0.2) && f < c(0.32) ? 1 : 0} />
				<div style={{position: 'absolute', left: 780, top: 20, fontSize: 40, fontWeight: 800, color: colors.muted, opacity: appear(f, c(0.29))}}>Write in C4, then copy down:</div>
				{cards.map((k, i) => (
					<Box key={i} x={780} y={(i === 0 ? 90 : 112) + i * 124} w={i === 0 ? 610 : 880} h={100} border={k.ok ? colors.good : colors.bad} scale={pop(f, fps, start[i])} fs={46} style={{justifyContent: 'flex-start', gap: 22}}>
						<span style={{color: colors.muted, fontSize: 38}}>{k.cell}</span>
						<Fx parts={['=', [k.a, BLUE], '*', [k.b, k.ok ? ORANGE : colors.bad, k.ok ? undefined : '#FBE4E0']]} />
						<span>→</span>
						<span style={{color: k.ok ? BLUE : colors.bad, fontFamily: mono}}>{k.res}</span>
						{i ? <span style={{marginLeft: 'auto', fontSize: 34, color: colors.muted}}>{k.why}</span> : <span style={{color: colors.good}}>✓</span>}
					</Box>
				))}
				<Badge x={766} y={624} ok={false} size={76} scale={pop(f, fps, c(0.55))} />
			</div>
		);
	}

	const p5 = beat === 2;
	const change = p5 ? c(0.14) : Infinity;
	const price = f >= change ? 50 : 45;
	const show = (r: number) => (p5 ? 1 : appear(f, c(0.33) + (r - 4) * 4, 8));
	const rip = (r: number) => c(0.3) + (r - 4) * 5;
	const val = (r: number) => KG[r - 4] * (p5 && f >= rip(r) ? 50 : 45);
	const d1 = p5 ? 1 : appear(f, c(0.2), 10);
	const d2 = p5 ? 1 : appear(f, c(0.27), 10);
	const lock = p5 ? 1 : pop(f, fps, c(0.31));
	const pin = (o: number, left: number) => (
		<span style={{position: 'relative', display: 'inline-block', width: `${o}ch`, overflow: 'visible', color: ORANGE}}>
			<span style={{opacity: o}}>$</span>
			<span style={{position: 'absolute', left, top: -58 - (1 - o) * 90, fontSize: 56, opacity: o}}>📌</span>
		</span>
	);
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			<Sheet
				g={pg}
				header={false}
				addr={p5 && f < c(0.28) ? 'B1' : 'B4'}
				formula={p5 && f < c(0.28) ? String(price) : <Fx parts={['=', ['A4', BLUE], '*', [d1 > 0.5 ? '$B' : 'B', ORANGE], [d2 > 0.5 ? '$1' : '1', ORANGE]]} />}
				cell={(cc, r) => {
					if (cc === 1 && r >= 4) {
						const hit = p5 ? interpolate(f, [rip(r) - 1, rip(r) + 3, rip(r) + 20], [0, 1, 0], clamp) : 0;
						return {v: val(r), o: show(r), bold: true, color: colors.good, bg: hit > 0 ? `rgba(242,194,48,${hit * 0.7})` : show(r) > 0.5 ? '#E3F3EA' : undefined};
					}
					return practice(cc, r, price);
				}}
			/>
			{KG.map((_, i) => {
				const r = i + 4;
				const b = cellBox(pg, 1, r);
				const p = p5 ? 1 : appear(f, c(0.56) + i * 4, 12);
				return <Curve key={r} x1={b.r - 4} y1={b.cy} x2={b1.r + 10} y2={b1.cy + 6} bx={90 + i * 38} p={p} color={ORANGE} w={4} o={p5 ? 0.45 : 0.9} />;
			})}
			<SelBox g={pg} c={1} r={1} color={ORANGE} fill={p5 && f > change && f < c(0.3) ? 'rgba(242,194,48,0.35)' : undefined} />
			<div style={{position: 'absolute', left: b1.x + 10, top: b1.y - 2, fontSize: 42, transform: `scale(${lock})`}}>🔒</div>
			{!p5 && f > c(0.4) && f < c(0.56) ? <SelBox g={pg} c={0} r={Math.min(9, 4 + Math.floor(((f - c(0.4)) / (c(0.56) - c(0.4))) * 6))} color={BLUE} fill="rgba(31,95,168,0.15)" /> : null}

			<PoleBoard x={1560} y={6} price={price} pole={70} glow={p5 ? interpolate(f, [change - 2, change + 6, change + 30], [0, 1, 0], clamp) : 0} />
			<div style={{position: 'absolute', left: 770, top: 52, fontFamily: mono, fontSize: 112, fontWeight: 700, lineHeight: 1, whiteSpace: 'pre'}}>
				=<span style={{color: BLUE}}>A4</span>*{pin(d1, -6)}<span style={{color: ORANGE}}>B</span>{pin(d2, -6)}<span style={{color: ORANGE}}>1</span>
			</div>
			{/* the six copies */}
			<div style={{position: 'absolute', left: 780, top: 205, width: p5 ? 860 : 560}}>
				{KG.map((k, i) => {
					const r = i + 4;
					const done = p5 && f >= rip(r);
					const big = p5 && i === 5 && f >= c(0.57);
					return (
						<div key={r} style={{display: 'flex', alignItems: 'center', gap: 24, height: 68, fontSize: 42, fontWeight: 700, fontFamily: mono, opacity: show(r), background: big ? '#E3F3EA' : undefined, boxShadow: big ? `0 0 0 5px ${colors.good}` : undefined, borderRadius: 14, padding: '0 14px'}}>
							{p5 ? (
								<>
									<span style={{color: BLUE, width: 150, textAlign: 'right'}}>{k} kg</span>
									<span style={{color: colors.muted, width: 110, textAlign: 'right', textDecoration: done ? 'line-through' : undefined}}>{k * 45}</span>
									<span style={{opacity: done ? 1 : 0}}>→</span>
									<span style={{color: colors.good, fontWeight: 800, opacity: done ? 1 : 0, fontSize: big ? 54 : 42}}>{k * 50}</span>
								</>
							) : (
								<>
									<Fx parts={['=', [`A${r}`, BLUE], '*', ['$B$1', ORANGE]]} />
									<span>→</span>
									<span style={{color: colors.good, fontWeight: 800}}>{k * 45}</span>
									<span style={{color: colors.good}}>✓</span>
								</>
							)}
						</div>
					);
				})}
			</div>
			{!p5 ? (
				<>
					<Box x={1340} y={300} w={340} h={130} border={colors.bad} fs={44} scale={pop(f, fps, c(0.74))}>
						<span style={{color: ORANGE, fontFamily: mono, fontSize: 64}}>$</span> not 💵
					</Box>
					<Box x={1340} y={460} w={340} h={130} border={colors.good} fs={44} scale={pop(f, fps, c(0.9))}>
						<span style={{color: ORANGE, fontFamily: mono, fontSize: 64}}>$</span> = 📌 pin
					</Box>
				</>
			) : (
				<Box x={1270} y={380} w={400} h={92} fs={37} border={colors.good} bg={colors.good} scale={pop(f, fps, c(0.82))} style={{color: 'white'}}>1 change, 6 answers</Box>
			)}
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* KeyCycle: Shift+F4 goes round $B$1, B$1, $B1, B1                    */
/* ------------------------------------------------------------------ */

const KeyCycle: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const c = cues(beats, beat);
	const press = [0.36, 0.54, 0.76, 0.9].map(c);
	const n = press.filter((p) => f >= p + 3).length;
	const forms = [
		{t: '$B$1', w: 'all pinned', pins: [1, 1]},
		{t: 'B$1', w: 'row pinned', pins: [0, 1]},
		{t: '$B1', w: 'column pinned', pins: [1, 0]},
		{t: 'B1', w: 'nothing pinned', pins: [0, 0]},
	];
	const cur = n === 0 ? 'B1' : forms[n - 1].t;
	const down = Math.max(...press.map((p) => tap(f, p, 6)));
	const caret = Math.floor(f / 9) % 2 === 0;
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			<Box x={60} y={40} w={700} h={180} fs={104} border={topic.accent} scale={pop(f, fps, 2)} style={{fontFamily: mono, justifyContent: 'flex-start', padding: '0 40px'}}>
				<span style={{whiteSpace: 'pre'}}>
					=<span style={{color: BLUE}}>A4</span>*<span style={{color: ORANGE, background: f > c(0.1) ? '#FCE9A8' : undefined, borderRadius: 10}}>{cur}</span>
					<span style={{color: topic.accent, opacity: caret && f > c(0.1) ? 1 : 0}}>|</span>
				</span>
			</Box>
			<div style={{position: 'absolute', left: 60, top: 232, fontSize: 36, fontWeight: 700, color: colors.muted, opacity: appear(f, c(0.12))}}>cursor on the address</div>
			<div style={{position: 'absolute', left: 860, top: 30, display: 'flex', alignItems: 'center', gap: 26, opacity: appear(f, c(0.09))}}>
				<Keycap label="Shift" size={170} w={270} down={down} glow={down > 0.4} />
				<span style={{fontSize: 80, fontWeight: 800}}>+</span>
				<Keycap label="F4" size={170} down={down} glow={down > 0.4} />
				<span style={{fontSize: 46, fontWeight: 800, color: colors.muted}}>Calc</span>
			</div>
			<div style={{position: 'absolute', left: 1204, top: 228, display: 'flex', alignItems: 'center', gap: 22, transform: `scale(${pop(f, fps, c(0.6))})`, transformOrigin: 'left center'}}>
				<Keycap label="F4" size={92} glow={false} />
				<span style={{fontSize: 42, fontWeight: 800, color: colors.muted}}>Excel</span>
			</div>
			{forms.map((o, i) => {
				const x = 60 + i * 410;
				const on = n === i + 1;
				const k = appear(f, 10 + i * 6);
				return (
					<React.Fragment key={i}>
						<div style={{position: 'absolute', left: x, top: 370, width: 340, height: 200, boxSizing: 'border-box', borderRadius: 24, background: on ? topic.accent : 'white', border: `6px solid ${on || n > i ? topic.accent : colors.line}`, color: on ? 'white' : colors.ink, textAlign: 'center', opacity: k, transform: `scale(${on ? 1.06 : 1})`}}>
							<div style={{fontFamily: mono, fontSize: 80, fontWeight: 700, marginTop: 18}}>{o.t}</div>
							<div style={{fontSize: 38, fontWeight: 700}}>{o.pins[0] || o.pins[1] ? '📌 ' : ''}{o.w}</div>
						</div>
						{i < 3 ? <div style={{position: 'absolute', left: x + 350, top: 436, fontSize: 56, fontWeight: 800, color: topic.accent, opacity: n > i + 1 ? 1 : 0.35 * k}}>→</div> : null}
					</React.Fragment>
				);
			})}
			<Curve x1={1450} y1={582} x2={240} y2={584} by={70} p={appear(f, press[3] + 6, 14)} color={topic.accent} />
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* Answer to the Try-it: B9                                             */
/* ------------------------------------------------------------------ */

const PinAnswer: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = cues(beats, beat);
	const a9 = cellBox(pg, 0, 9);
	const b9 = cellBox(pg, 1, 9);
	const b1 = cellBox(pg, 1, 1);
	const n = typed(f, 8, 8, 5);
	const done = f > c(0.6);
	const parts: FxPart[] = ['=', ['A9', BLUE], '*', ['$B$1', ORANGE]];
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			<Sheet g={pg} header={false} addr="B9" formula={<Fx parts={parts} chars={n} />} cell={(cc, r) => (cc === 1 && r === 9 ? {v: 2700, bold: true, color: colors.good, bg: '#E3F3EA', o: appear(f, c(0.6), 8)} : practice(cc, r, 45))} />
			<SelBox g={pg} c={0} r={9} color={BLUE} o={appear(f, 20)} />
			<SelBox g={pg} c={1} r={1} color={ORANGE} o={appear(f, c(0.18))} />
			<SelBox g={pg} c={1} r={9} handle />
			<Curve x1={b9.r - 2} y1={b9.cy} x2={b1.r + 10} y2={b1.cy} bx={190} p={appear(f, c(0.2), 16)} color={ORANGE} />
			<div style={{position: 'absolute', left: a9.x, top: a9.y}} />
			<div style={{position: 'absolute', left: 860, top: 70, fontFamily: mono, fontSize: 110, fontWeight: 700}}><Fx parts={parts} chars={n} /></div>
			<div style={{position: 'absolute', left: 860, top: 270, fontSize: 92, fontWeight: 800, color: BLUE, opacity: appear(f, c(0.37))}}>
				60 × 45{done ? <span style={{color: colors.good}}> = 2700</span> : null}
			</div>
			<Box x={860} y={450} w={760} h={100} fs={44} border={ORANGE} scale={pop(f, fps, c(0.7))}>🔒 B1 stays pinned when copied</Box>
		</div>
	);
};

export const visuals = {PriceBoardCrowd, FillHandle, PinPrice, KeyCycle, PinAnswer};
