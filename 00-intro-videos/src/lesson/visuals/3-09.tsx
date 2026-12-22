import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {BLUE, Btn, Cursor, Dialog, KeyCombo, Mark, Ripple, TitleBar, UI, beatClock, glide, kf} from './1-13';

/*
 * Lesson 3.9 "Cleaning messy text", plus a small spreadsheet toolkit used by
 * 3.10, 3.11 and 3.12 (and free for other lessons):
 *
 *   CalcSheet / sheetGeom   LibreOffice Calc window with your own cells
 *   Spaced                  a text whose hidden (extra) spaces show as boxes
 *   CharTiles               a text as one tile per character, with counters
 *   makeSteps               one component per beat, chosen by props.steps
 *   typing, F, Arrow, Chip  small helpers
 */

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const PAPER = '#FFFBEF';
export const GOLDEN = '#FFF1C2';
export const SHADOW = '0 12px 0 rgba(0,0,0,0.07)';

/** Text typed between frames a and b. */
export const typing = (f: number, a: number, b: number, s: string) =>
	s.slice(0, Math.floor(interpolate(f, [a, Math.max(a + 1, b)], [0, s.length], clamp)));

/** One component per beat, picked by props.steps[beat]. */
export const makeSteps = (map: Record<string, Visual>): Visual => {
	const Steps: Visual = (p) => {
		const C = map[((p.steps as string[]) ?? [])[p.beat]];
		return C ? <C {...p} key={p.beat} /> : null;
	};
	return Steps;
};

/** A rounded label. */
export const Chip: React.FC<{x: number; y: number; children: React.ReactNode; bg?: string; color?: string; size?: number; o?: number; s?: number; center?: boolean; code?: boolean}> = ({
	x,
	y,
	children,
	bg = '#FCE9A8',
	color = colors.ink,
	size = 40,
	o = 1,
	s = 1,
	center,
	code,
}) => (
	<div
		style={{
			position: 'absolute',
			left: x,
			top: y,
			transform: `${center ? 'translate(-50%, 0) ' : ''}scale(${s})`,
			background: bg,
			color,
			fontSize: size,
			fontWeight: 800,
			fontFamily: code ? mono : undefined,
			borderRadius: 16,
			padding: '8px 24px',
			whiteSpace: 'pre',
			opacity: o,
			zIndex: 30,
		}}
	>
		{children}
	</div>
);

/** A drawn arrow from (x1,y1) to (x2,y2), growing with p (0..1). */
export const Arrow: React.FC<{x1: number; y1: number; x2: number; y2: number; p?: number; color?: string; w?: number}> = ({x1, y1, x2, y2, p = 1, color = colors.muted, w = 8}) => {
	if (p <= 0.02) return null;
	const x = x1 + (x2 - x1) * p;
	const y = y1 + (y2 - y1) * p;
	const a = Math.atan2(y2 - y1, x2 - x1);
	const h = w * 3.2;
	return (
		<svg width={1} height={1} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', zIndex: 29}}>
			<path
				d={`M ${x1} ${y1} L ${x} ${y} M ${x - Math.cos(a - 0.6) * h} ${y - Math.sin(a - 0.6) * h} L ${x} ${y} L ${x - Math.cos(a + 0.6) * h} ${y - Math.sin(a + 0.6) * h}`}
				stroke={color}
				strokeWidth={w}
				fill="none"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</svg>
	);
};

/* ------------------------------------------------------------------ */
/* CalcSheet                                                           */
/* ------------------------------------------------------------------ */

export type SheetCol = {n: string; w: number};
export type SheetCell = {t?: React.ReactNode; num?: boolean; bold?: boolean; bg?: string; color?: string; s?: React.CSSProperties};
const TITLE = 42;
const MENUH = 38;
const BAR = 56;
const HEAD = 38;
const ROWW = 54;
const MENUS = ['File', 'Edit', 'View', 'Insert', 'Format', 'Styles', 'Sheet', 'Data', 'Tools', 'Window', 'Help'];
const MENUX = 88;

/** Pixel positions inside a CalcSheet, relative to its top-left corner. */
export const sheetGeom = (cols: SheetCol[], rh: number, menus = false) => {
	const top = TITLE + (menus ? MENUH : 0) + BAR + HEAD;
	const x = (c: number) => ROWW + cols.slice(0, c).reduce((a, b) => a + b.w, 0);
	return {
		x,
		/** top of row r (1-based) */
		y: (r: number) => top + (r - 1) * rh,
		cx: (c: number) => x(c) + cols[c].w / 2,
		cy: (r: number) => top + (r - 0.5) * rh,
		w: x(cols.length),
		h: (rows: number) => top + rows * rh,
		/** left edge of a menu word, and the y where its menu opens */
		menuX: (name: string) => 12 + MENUS.indexOf(name) * MENUX,
		menuY: TITLE + MENUH,
	};
};

export const CalcSheet: React.FC<{
	x?: number;
	y?: number;
	cols: SheetCol[];
	rows: number;
	/** number shown on the first row (default 1) */
	first?: number;
	rh?: number;
	fs?: number;
	title?: string;
	menus?: boolean;
	menuHot?: string;
	/** cell address and formula shown in the formula bar */
	at?: string;
	formula?: string;
	caret?: boolean;
	cell: (col: number, row: number) => SheetCell | undefined;
	/** selected cell or range [c1, r1, c2, r2] (1-based rows) */
	sel?: [number, number, number, number] | null;
	ants?: boolean;
	o?: number;
	children?: React.ReactNode;
}> = ({x = 0, y = 0, cols, rows, first = 1, rh = 50, fs = 32, title = 'market-sales.ods - LibreOffice Calc', menus, menuHot, at = '', formula = '', caret, cell, sel, ants, o = 1, children}) => {
	const g = sheetGeom(cols, rh, menus);
	const line = '1.5px solid #D5D5D5';
	return (
		<div style={{position: 'absolute', left: x, top: y, width: g.w, height: g.h(rows), opacity: o}}>
			<div style={{position: 'absolute', inset: -2, background: 'white', border: '2px solid #C9C5BE', borderRadius: 12, boxShadow: SHADOW}} />
			<div style={{position: 'absolute', left: 0, top: 0, borderRadius: '10px 10px 0 0', overflow: 'hidden'}}>
				<TitleBar title={title} w={g.w} />
			</div>
			{menus ? (
				<div style={{position: 'absolute', left: 0, top: TITLE, height: MENUH, width: g.w, background: '#F6F5F4', overflow: 'hidden'}}>
					{MENUS.filter((m, i) => 12 + i * MENUX + m.length * 13 + 18 <= g.w).map((m, i) => (
						<div
							key={m}
							style={{
								position: 'absolute',
								left: 12 + i * MENUX,
								top: 2,
								height: MENUH - 4,
								lineHeight: `${MENUH - 4}px`,
								padding: '0 9px',
								fontFamily: UI,
								fontSize: 22,
								borderRadius: 6,
								background: m === menuHot ? '#3584E4' : undefined,
								color: m === menuHot ? 'white' : '#222',
							}}
						>
							{m}
						</div>
					))}
				</div>
			) : null}
			{/* formula bar */}
			<div style={{position: 'absolute', left: 0, top: g.y(1) - HEAD - BAR, width: g.w, height: BAR, display: 'flex', alignItems: 'center', borderBottom: line, borderTop: line, boxSizing: 'border-box', overflow: 'hidden', background: 'white'}}>
				<div style={{width: 84, textAlign: 'center', fontFamily: mono, fontSize: 30, color: colors.muted, flexShrink: 0}}>{at}</div>
				<div style={{fontStyle: 'italic', color: colors.muted, fontSize: 28, padding: '0 14px', borderLeft: line, flexShrink: 0}}>fx</div>
				<div style={{fontFamily: mono, fontSize: 36, fontWeight: 700, whiteSpace: 'pre', color: colors.ink}}>
					{formula}
					{caret ? <span style={{borderLeft: `3px solid ${colors.ink}`, marginLeft: 2}} /> : null}
				</div>
			</div>
			{/* column letters */}
			{[{n: '', w: ROWW}, ...cols].map((c, i) => (
				<div
					key={i}
					style={{
						position: 'absolute',
						left: i === 0 ? 0 : g.x(i - 1),
						top: g.y(1) - HEAD,
						width: c.w,
						height: HEAD,
						lineHeight: `${HEAD}px`,
						textAlign: 'center',
						fontSize: 26,
						color: colors.muted,
						background: '#EFEEEC',
						borderRight: line,
						borderBottom: line,
						boxSizing: 'border-box',
					}}
				>
					{c.n}
				</div>
			))}
			{Array.from({length: rows}).map((_, ri) => (
				<React.Fragment key={ri}>
					<div style={{position: 'absolute', left: 0, top: g.y(ri + 1), width: ROWW, height: rh, lineHeight: `${rh}px`, textAlign: 'center', fontSize: Math.min(26, fs), color: colors.muted, background: '#EFEEEC', borderRight: line, borderBottom: line, boxSizing: 'border-box'}}>
						{first + ri}
					</div>
					{cols.map((c, ci) => {
						const v = cell(ci, first + ri) ?? {};
						return (
							<div
								key={ci}
								style={{
									position: 'absolute',
									left: g.x(ci),
									top: g.y(ri + 1),
									width: c.w,
									height: rh,
									boxSizing: 'border-box',
									borderRight: line,
									borderBottom: line,
									display: 'flex',
									alignItems: 'center',
									justifyContent: v.num ? 'flex-end' : 'flex-start',
									padding: '0 10px',
									fontSize: fs,
									fontWeight: v.bold ? 800 : 500,
									color: v.color ?? (v.num ? BLUE : colors.ink),
									background: v.bg,
									whiteSpace: 'pre',
									overflow: 'hidden',
									...v.s,
								}}
							>
								{v.t}
							</div>
						);
					})}
				</React.Fragment>
			))}
			{sel ? (
				<div
					style={{
						position: 'absolute',
						left: g.x(sel[0]) - 2,
						top: g.y(sel[1]) - 2,
						width: g.x(sel[2] + 1) - g.x(sel[0]) + 3,
						height: (sel[3] - sel[1] + 1) * rh + 3,
						border: `4px ${ants ? 'dashed' : 'solid'} #1E6FD9`,
						background: sel[0] === sel[2] && sel[1] === sel[3] ? undefined : 'rgba(30,111,217,0.05)',
						boxSizing: 'border-box',
						zIndex: 5,
					}}
				/>
			) : null}
			{children}
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* texts with visible spaces                                           */
/* ------------------------------------------------------------------ */

/** Is character i an extra space (start, end, or second of a double)? */
export const isExtra = (s: string, i: number) =>
	s[i] === ' ' && (s.slice(0, i + 1).trim() === '' || s.slice(i).trim() === '' || s[i - 1] === ' ');

/** Mono text; extra spaces appear as red dashed boxes with opacity `show`. */
export const Spaced: React.FC<{s: string; size?: number; show?: number}> = ({s, size = 40, show = 1}) => (
	<span style={{fontFamily: mono, fontSize: size, whiteSpace: 'pre'}}>
		{[...s].map((c, i) =>
			isExtra(s, i) ? (
				<span key={i} style={{display: 'inline-block', width: size * 0.5, height: size * 0.72, verticalAlign: '-8%', boxSizing: 'border-box', border: `3px dashed ${colors.bad}`, borderRadius: 4, opacity: show}} />
			) : (
				<span key={i}>{c}</span>
			),
		)}
	</span>
);

/** One tile per character. `count` tiles have been counted so far. */
export const CharTiles: React.FC<{s: string; x: number; y: number; tile?: number; count?: number; hot?: number; o?: number}> = ({s, x, y, tile = 88, count = 0, hot = 0, o = 1}) => (
	<div style={{position: 'absolute', left: x, top: y, opacity: o}}>
		{[...s].map((c, i) => {
			const sp = c === ' ';
			const extra = isExtra(s, i);
			const on = i < count;
			const last = i === count - 1;
			return (
				<div key={i} style={{position: 'absolute', left: i * tile, top: 0, width: tile - 8, transform: `translateY(${last ? -8 : 0}px)`}}>
					<div
						style={{
							height: tile,
							borderRadius: 14,
							background: sp ? (extra && hot > 0 ? '#FBDAD6' : '#F4ECD9') : 'white',
							border: `4px ${sp ? 'dashed' : 'solid'} ${extra && hot > 0 ? colors.bad : sp ? '#B58A2A' : on ? BLUE : colors.line}`,
							boxSizing: 'border-box',
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'center',
							fontFamily: mono,
							fontWeight: 700,
							fontSize: tile * 0.66,
							transform: `scale(${extra ? 1 + hot * 0.08 : 1})`,
						}}
					>
						{c}
					</div>
					<div style={{textAlign: 'center', marginTop: 8, fontSize: tile * 0.4, fontWeight: 800, color: extra && hot > 0 ? colors.bad : BLUE, opacity: on ? 1 : 0}}>{i + 1}</div>
				</div>
			);
		})}
	</div>
);

/* ------------------------------------------------------------------ */
/* Hook: three clerks                                                  */
/* ------------------------------------------------------------------ */

const MESSY = ['  john banda', 'JOHN BANDA', 'John  Banda '];

const ThreeClerks: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const d = beats[0].dur - 65;
	const t = (p: number) => 20 + p * d;
	const at = [0.19, 0.42, 0.56];
	const man = pop(f, fps, t(0.75));
	const pc = pop(f, fps, t(0.88));
	return (
		<div style={{position: 'absolute', inset: 0}}>
			{MESSY.map((m, i) => {
				const s = pop(f, fps, 6 + i * 6);
				return (
					<React.Fragment key={i}>
						<div style={{position: 'absolute', left: 0, top: i * 112, fontSize: 80, transform: `scale(${s})`}}>{['👩🏾', '👨🏿', '👩🏿'][i]}</div>
						<div style={{position: 'absolute', left: 116, top: 6 + i * 112, width: 610, height: 90, background: PAPER, border: '3px solid #D8CBA6', borderRadius: 12, boxShadow: SHADOW, transform: `scale(${s})`, overflow: 'hidden'}}>
							<div style={{position: 'absolute', left: 0, right: 0, top: 70, height: 2, background: '#B9D2E8'}} />
							<div style={{position: 'absolute', left: 50, top: 0, bottom: 0, width: 2, background: '#E9A7A0'}} />
							<div style={{position: 'absolute', left: 74, top: 16}}>
								<Spaced s={typing(f, t(at[i]), t(at[i]) + 30, m)} size={58} show={appear(f, t(at[i]) + 34)} />
							</div>
						</div>
					</React.Fragment>
				);
			})}
			<div style={{position: 'absolute', left: 40, top: 356, display: 'flex', alignItems: 'center', gap: 16, transform: `scale(${man})`, fontSize: 84}}>
				👨🏾<b style={{fontSize: 64, color: colors.good}}>= 1</b>
			</div>
			<div style={{position: 'absolute', left: 400, top: 356, display: 'flex', alignItems: 'center', gap: 16, transform: `scale(${pc})`, fontSize: 84}}>
				💻<b style={{fontSize: 64, color: colors.bad}}>= 3</b>
			</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* Beat 1: COUNTIF finds only one                                      */
/* ------------------------------------------------------------------ */

const LIST = [...MESSY, 'grace MWANGI', 'peter phiri  '];
const CLEAN = ['John Banda', 'John Banda', 'John Banda', 'Grace Mwangi', 'Peter Phiri'];
const COUNTF = '=COUNTIF(A2:A6,"John Banda")';

const Count: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const t = beatClock(beats, beat);
	const cols = [{n: 'A', w: 430}, {n: 'B', w: 330}];
	const rh = 56;
	const g = sheetGeom(cols, rh);
	const scan = interpolate(f, [t(0.2), t(0.32)], [2, 7], clamp);
	const done = f >= t(0.33);
	const spaces = appear(f, t(0.58));
	const missed = f >= t(0.76);
	const X = 60;
	return (
		<div style={{position: 'absolute', inset: 0}}>
			<CalcSheet
				x={X}
				y={6}
				cols={cols}
				rows={8}
				rh={rh}
				fs={38}
				title="coop-ledger.ods - LibreOffice Calc"
				at="B8"
				formula={typing(f, 8, t(0.18), COUNTF)}
				caret={!done && Math.floor(f / 8) % 2 === 0}
				sel={[1, 8, 1, 8]}
				cell={(c, r) => {
					if (r === 1) return c === 0 ? {t: 'Name', bold: true} : {};
					if (r <= 6 && c === 0) {
						const passing = !done && f > t(0.2) && Math.floor(scan) === r;
						const hit = r === 3 && f > t(0.24);
						const miss = missed && (r === 2 || r === 4);
						return {t: <Spaced s={LIST[r - 2]} size={42} show={spaces} />, bg: hit ? '#CDEBD8' : miss ? '#FBDAD6' : passing ? GOLDEN : undefined};
					}
					if (r === 8) return c === 0 ? {t: 'John Banda, how many?', s: {fontSize: 34}} : {t: done ? '1' : '', num: true, bold: true, s: {fontSize: 46}};
					return {};
				}}
			/>
			{/* notes at the right */}
			<Chip x={940} y={g.cy(3) - 38 + 6} bg="#CDEBD8" o={appear(f, t(0.36))}>
				✓ capitals do not matter
			</Chip>
			<Arrow x1={930} y1={g.cy(3) + 6} x2={X + g.x(1) + 20} y2={g.cy(3) + 6} p={appear(f, t(0.38))} color={colors.good} />
			<Chip x={940} y={g.cy(2) - 60 + 6} bg="#FBDAD6" o={appear(f, t(0.62))}>
				✗ 2 extra spaces in front
			</Chip>
			<Arrow x1={930} y1={g.cy(2) - 22} x2={X + g.x(1) + 20} y2={g.cy(2) + 2} p={appear(f, t(0.63))} color={colors.bad} />
			<Chip x={940} y={g.cy(4) - 14 + 6} bg="#FBDAD6" o={appear(f, t(0.68))}>
				✗ 2 in the middle, 1 at the end
			</Chip>
			<Arrow x1={930} y1={g.cy(4) + 28} x2={X + g.x(1) + 20} y2={g.cy(4) + 6} p={appear(f, t(0.69))} color={colors.bad} />
			<div style={{position: 'absolute', left: 950, top: 470, display: 'flex', alignItems: 'center', gap: 30, fontSize: 60, fontWeight: 800, opacity: appear(f, t(0.8))}}>
				<span style={{color: colors.bad}}>1 ✗</span>
				<span>should be</span>
				<span style={{color: colors.good, fontSize: 84, display: 'inline-block', transform: `scale(${pop(f, fps, t(0.86))})`}}>3</span>
			</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* Beat 2: LEN                                                         */
/* ------------------------------------------------------------------ */

const Len: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const t = beatClock(beats, beat);
	const n1 = Math.floor(interpolate(f, [t(0.28), t(0.5)], [0, 10.001], clamp));
	const n2 = Math.floor(interpolate(f, [t(0.56), t(0.78)], [0, 12.001], clamp));
	const hot = appear(f, t(0.84));
	const row = (y: number, s: string, label: string, n: number, full: number, a: number) => (
		<>
			<div style={{position: 'absolute', left: 60, top: y - 74, fontSize: 46, fontFamily: mono, fontWeight: 700, opacity: a}}>{label}</div>
			<CharTiles s={s} x={60} y={y} tile={100} count={n} hot={s === MESSY[0] ? hot : 0} o={a} />
			<div style={{position: 'absolute', left: 1330, top: y - 18, fontSize: 110, fontWeight: 800, color: BLUE, opacity: n > 0 ? 1 : 0, transform: `scale(${n === full ? 0.85 + 0.15 * pop(f, fps, full === 10 ? t(0.5) : t(0.78)) : 0.85})`, transformOrigin: 'left center'}}>
				→ {n}
			</div>
		</>
	);
	return (
		<div style={{position: 'absolute', inset: 0}}>
			{row(94, 'John Banda', '=LEN("John Banda")', n1, 10, appear(f, 4))}
			{row(370, MESSY[0], '=LEN(A2)', n2, 12, appear(f, t(0.48)))}
			<Chip x={60} y={550} bg={colors.bad} color="white" size={46} o={hot} s={0.9 + 0.1 * pop(f, fps, t(0.84))}>
				2 hidden spaces
			</Chip>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* Beat 3: TRIM is a broom                                             */
/* ------------------------------------------------------------------ */

const Trim: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const t = beatClock(beats, beat);
	const T = 100;
	const row = (s: string, y: number, label: string, gone: Record<number, number>, sweep: [number, number, number][], doneAt: number) => {
		let shift = 0;
		const out = [...s].map((c, i) => {
			const g = gone[i];
			const p = g === undefined ? 0 : interpolate(f, [g, g + 18], [0, 1], clamp);
			const x = i * T - shift;
			shift += p * T;
			const dir = i < 2 ? -1 : 1;
			return (
				<div
					key={i}
					style={{
						position: 'absolute',
						left: 280 + x + dir * p * 90,
						top: y - p * 40 + p * p * 130,
						width: T - 8,
						height: T,
						boxSizing: 'border-box',
						borderRadius: 14,
						border: `4px ${c === ' ' ? 'dashed' : 'solid'} ${g !== undefined ? colors.bad : c === ' ' ? '#B58A2A' : BLUE}`,
						background: g !== undefined ? '#FBDAD6' : c === ' ' ? '#F4ECD9' : 'white',
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
						fontFamily: mono,
						fontSize: 64,
						fontWeight: 700,
						opacity: 1 - p,
						transform: `rotate(${dir * p * 60}deg)`,
						zIndex: g !== undefined ? 3 : 1,
					}}
				>
					{c}
				</div>
			);
		});
		const b = glide(f, sweep);
		const vis = interpolate(f, [sweep[0][0], sweep[0][0] + 8, sweep[sweep.length - 1][0], sweep[sweep.length - 1][0] + 10], [0, 1, 1, 0], clamp);
		return (
			<>
				<div style={{position: 'absolute', left: 40, top: y + 16, fontSize: 48, fontWeight: 700, fontFamily: mono}}>{label}</div>
				{out}
				<div style={{position: 'absolute', left: b.x, top: b.y, fontSize: 150, opacity: vis, zIndex: 10, transform: `rotate(${Math.sin(f / 3) * 14}deg)`}}>🧹</div>
				<div style={{position: 'absolute', left: 280, top: y + T + 14, fontSize: 40, fontWeight: 800, color: colors.good, opacity: appear(f, doneAt), transform: `scale(${pop(f, fps, doneAt)})`, transformOrigin: 'left'}}>
					✓ 12 characters → 10
				</div>
			</>
		);
	};
	const a = t(0.3);
	const b = t(0.5);
	const c = t(0.74);
	return (
		<div style={{position: 'absolute', inset: 0}}>
			<div style={{position: 'absolute', left: 40, top: 0, display: 'flex', alignItems: 'center', gap: 24, opacity: appear(f, 2)}}>
				<span style={{fontSize: 66, fontWeight: 800}}>TRIM = 🧹</span>
				<span style={{fontFamily: mono, fontSize: 50, fontWeight: 700, color: BLUE}}>=TRIM(A2)</span>
			</div>
			{row(MESSY[0], 150, 'A2', {0: a + 6, 1: a}, [[t(0.12), 700, 90], [a - 8, 460, 90], [a + 18, 170, 90]], a + 34)}
			{row(MESSY[2], 410, 'A4', {11: b, 5: c}, [[t(0.4), 1050, 350], [b - 8, 1320, 350], [b + 10, 1460, 350], [c - 14, 640, 330], [c + 8, 800, 330]], c + 26)}
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* Beat 4: PROPER, UPPER, LOWER: letters flip                           */
/* ------------------------------------------------------------------ */

const Case: Visual = ({beat, beatFrame: f, beats}) => {
	const t = beatClock(beats, beat);
	const rows = [
		{fn: 'PROPER', from: 'john banda', to: 'John Banda', at: 0.12, note: 'First Letter Big'},
		{fn: 'UPPER', from: 'john banda', to: 'JOHN BANDA', at: 0.56, note: 'ALL BIG'},
		{fn: 'LOWER', from: 'JOHN BANDA', to: 'john banda', at: 0.78, note: 'all small'},
	];
	return (
		<div style={{position: 'absolute', inset: 0}}>
			{rows.map((r, k) => {
				const y = 26 + k * 204;
				const start = t(r.at);
				const a = appear(f, start - 14);
				return (
					<div key={k} style={{position: 'absolute', left: 0, top: y, opacity: a, transform: `translateY(${(1 - a) * 24}px)`}}>
						<div style={{position: 'absolute', left: 30, top: 24, fontSize: 64, fontWeight: 800, fontFamily: mono, color: BLUE}}>{r.fn}</div>
						{[...r.from].map((c, i) => {
							const changes = c !== r.to[i];
							const p = changes ? interpolate(f, [start + i * 3, start + i * 3 + 16], [0, 1], clamp) : 0;
							const ch = p > 0.5 ? r.to[i] : c;
							const big = ch !== ch.toLowerCase();
							return (
								<div
									key={i}
									style={{
										position: 'absolute',
										left: 300 + i * 100,
										top: 0,
										width: 92,
										height: 116,
										borderRadius: 14,
										boxSizing: 'border-box',
										border: c === ' ' ? 'none' : `4px solid ${p > 0.5 ? colors.good : colors.line}`,
										background: c === ' ' ? undefined : p > 0.5 ? '#E3F3EA' : 'white',
										display: 'flex',
										alignItems: 'center',
										justifyContent: 'center',
										fontFamily: mono,
										fontWeight: 700,
										fontSize: big ? 88 : 70,
										transform: `rotateX(${(p > 0.5 ? p - 1 : p) * 180}deg)`,
									}}
								>
									{ch}
								</div>
							);
						})}
						<div style={{position: 'absolute', left: 1330, top: 28, fontSize: 44, fontWeight: 700, color: colors.muted, whiteSpace: 'nowrap', opacity: appear(f, start + 40)}}>{r.note}</div>
					</div>
				);
			})}
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* Beat 5: TRIM then PROPER                                            */
/* ------------------------------------------------------------------ */

const Machine: React.FC<{x: number; label: string; icon: string; on: number; f: number}> = ({x, label, icon, on, f}) => (
	<div style={{position: 'absolute', left: x, top: 110, width: 230, height: 500, zIndex: 10}}>
		<svg width={230} height={500} style={{position: 'absolute', overflow: 'visible'}}>
			<path d="M0 0 L230 60 L230 440 L0 500 Z" fill="#1B7F79" stroke="#125C58" strokeWidth={6} strokeLinejoin="round" />
		</svg>
		<div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'white', fontFamily: mono, fontWeight: 700, fontSize: 56, gap: 16}}>
			<div style={{fontSize: 100, transform: `rotate(${on * Math.sin(f / 3) * 14}deg)`}}>{icon}</div>
			{label}
		</div>
	</div>
);

const Funnels: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const t = beatClock(beats, beat);
	const mid = ['john banda', 'JOHN BANDA', 'John Banda'];
	const full = '=PROPER(TRIM(A2))';
	const go = t(0.38);
	const len = Math.max(70, t(0.86) - go - 24);
	const active = f > go && f < go + len + 24 ? 1 : 0;
	const inner = appear(f, t(0.16));
	return (
		<div style={{position: 'absolute', inset: 0}}>
			<div style={{position: 'absolute', left: 0, right: 0, top: 6, textAlign: 'center', fontFamily: mono, fontSize: 66, fontWeight: 700, color: colors.ink}}>
				{typing(f, 6, t(0.3), full)}
				<span style={{color: BLUE, opacity: appear(f, t(0.88))}}>{'  →  John Banda'}</span>
			</div>
			<Machine x={480} label="TRIM" icon="🧹" on={active} f={f} />
			<Machine x={1010} label="PROPER" icon="Aa" on={0} f={f} />
			{MESSY.map((m, i) => {
				const y = 180 + i * 140;
				const s0 = go + i * 12;
				const x = kf(f, [
					[s0, 40],
					[s0 + len * 0.28, 430],
					[s0 + len * 0.45, 740],
					[s0 + len * 0.62, 760],
					[s0 + len * 0.8, 1010],
					[s0 + len, 1300],
				]);
				const stage = x < 520 ? 0 : x < 1060 ? 1 : 2;
				const card = stage === 2;
				const endP = pop(f, fps, s0 + len);
				return (
					<div
						key={i}
						style={{
							position: 'absolute',
							left: x,
							top: y,
							height: 84,
							padding: '0 20px',
							display: 'flex',
							alignItems: 'center',
							background: card ? '#CDEBD8' : 'white',
							border: `5px solid ${card ? colors.good : '#B9B0A0'}`,
							borderRadius: 18,
							opacity: appear(f, 4 + i * 6) * interpolate(inner, [0, 1], [1, 1]),
							transform: `scale(${card && f > s0 + len ? 0.94 + 0.06 * endP : 1})`,
							zIndex: 5,
						}}
					>
						<Spaced s={stage === 0 ? m : stage === 1 ? mid[i] : 'John Banda'} size={stage === 1 ? 40 : 56} />
					</div>
				);
			})}
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* Beat 6: paste values only, count is right, clean first               */
/* ------------------------------------------------------------------ */

const Paste: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const t = beatClock(beats, beat);
	const cols = [{n: 'A', w: 420}, {n: 'B', w: 380}];
	const rh = 56;
	const g = sheetGeom(cols, rh);
	const X = 20;
	const copyAt = t(0.05);
	const vAt = t(0.17);
	const dlg = t(0.24);
	const click = t(0.32);
	const pasted = f >= click + 6;
	const counted = f >= t(0.38);
	const copied = f > copyAt + 14 && !pasted;
	const cur = glide(f, [[dlg, X + g.cx(1), 360], [click - 4, 1190, 262], [t(0.4), 1190, 262]]);
	const thumb = pop(f, fps, t(0.5));
	return (
		<div style={{position: 'absolute', inset: 0}}>
			<CalcSheet
				x={X}
				y={6}
				cols={cols}
				rows={8}
				rh={rh}
				fs={38}
				title="coop-ledger.ods - LibreOffice Calc"
				at={counted ? 'B8' : pasted || f > vAt - 12 ? 'A2' : 'B2'}
				formula={counted ? COUNTF : pasted ? 'John Banda' : f > vAt - 12 ? MESSY[0] : '=PROPER(TRIM(A2))'}
				sel={copied ? [1, 2, 1, 6] : counted ? [1, 8, 1, 8] : pasted ? [0, 2, 0, 6] : [1, 2, 1, 6]}
				ants={copied}
				cell={(c, r) => {
					if (r === 1) return {t: c === 0 ? 'Name' : 'Name (clean)', bold: true};
					if (r <= 6) {
						if (c === 1) return {t: <Spaced s={CLEAN[r - 2]} size={42} />, color: colors.good};
						return {t: <Spaced s={pasted ? CLEAN[r - 2] : LIST[r - 2]} size={42} />, bg: pasted ? (counted && r <= 4 ? '#CDEBD8' : f < click + 30 ? GOLDEN : undefined) : undefined};
					}
					if (r === 8) return c === 0 ? {t: 'John Banda, how many?', s: {fontSize: 34}} : {t: counted ? '3 ✓' : '1', num: true, bold: true, color: counted ? colors.good : colors.bad, s: {fontSize: 46}};
					return {};
				}}
			>
				{f > vAt - 12 && !pasted ? <div style={{position: 'absolute', left: g.x(0) - 2, top: g.y(2) - 2, width: 423, height: rh + 3, border: '4px solid #1E6FD9', boxSizing: 'border-box', zIndex: 6}} /> : null}
			</CalcSheet>
			<KeyCombo keys={['Ctrl', 'C']} f={f} at={copyAt} hold={vAt - copyAt - 22} x={940} y={40} size={52} />
			<KeyCombo keys={['Ctrl', 'Shift', 'V']} f={f} at={vAt} hold={click - vAt + 10} x={940} y={40} size={52} />
			{f > dlg && f < click + 24 ? (
				<>
					<Dialog x={940} y={190} w={560} h={250} title="Paste Special" opacity={Math.min(appear(f, dlg, 8), 1 - appear(f, click + 12, 10))}>
						<div style={{position: 'absolute', left: 30, top: 34}}>
							<Btn label="Values Only" primary hot={appear(f, click - 6, 6)} w={260} />
						</div>
						<div style={{position: 'absolute', left: 30, top: 108}}>
							<Btn label="Values & Formats" w={260} />
						</div>
					</Dialog>
					<Cursor x={cur.x} y={cur.y} />
					<Ripple x={1190} y={262} f={f} at={click} />
				</>
			) : null}
			{f > t(0.36) && f < t(0.5) ? <Mark x={1200} y={300} ok s={pop(f, fps, t(0.38))} size={170} /> : null}
			{/* thumbnail of video 1.10 */}
			<div style={{position: 'absolute', left: 930, top: 40, width: 730, height: 390, background: 'white', border: `6px solid ${topic.accent}`, borderRadius: 26, boxShadow: SHADOW, transform: `scale(${thumb})`, opacity: thumb > 0.02 ? 1 : 0}}>
				<div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '20px 28px'}}>
					<span style={{background: '#2E7D4F', color: 'white', fontSize: 34, fontWeight: 800, borderRadius: 12, padding: '6px 18px'}}>1.10</span>
					<span style={{fontSize: 38, fontWeight: 700, color: colors.muted}}>Capitals and searching</span>
				</div>
				<div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 34, marginTop: 34, fontFamily: mono, fontSize: 96, fontWeight: 700}}>
					<span>John</span>
					<span style={{color: colors.bad, transform: `scale(${pop(f, fps, t(0.68))})`}}>≠</span>
					<span>JOHN</span>
				</div>
				<div style={{textAlign: 'center', fontSize: 38, color: colors.muted, marginTop: 20, opacity: appear(f, t(0.76))}}>in some programs</div>
			</div>
			<div style={{position: 'absolute', left: 930, width: 742, top: 470, textAlign: 'center', fontSize: 76, fontWeight: 800, color: topic.accent, opacity: appear(f, t(0.9)), transform: `scale(${pop(f, fps, t(0.9))})`}}>
				🧹 Clean first
			</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* Try and quiz pictures                                               */
/* ------------------------------------------------------------------ */

/** Try-it: a few cells and one to fill in. `secs` is the countdown. */
export const TryCells: Visual = ({beatFrame: f, beats, cols = [], cells = {}, target = 'B1', answer = '', formula = '', rows = 2, first = 1, secs = 10}) => {
	const {fps} = useVideoConfig();
	const C = cols as SheetCol[];
	const V = cells as Record<string, string>;
	const showAt = beats[0].dur - 35 - (secs as number) * 30 - 45;
	const A = Array.isArray(answer) ? (answer as string[]) : [answer as string];
	const col = String(target).replace(/\d+/, '');
	const row0 = Number(String(target).replace(/\D+/, ''));
	return (
		<CalcSheet
			cols={C}
			rows={rows as number}
			first={first as number}
			rh={56}
			fs={38}
			title="Practice - LibreOffice Calc"
			at={target as string}
			formula={formula as string}
			cell={(c, r) => {
				const k = `${C[c].n}${r}`;
				const i = r - row0;
				if (C[c].n === col && i >= 0 && i < A.length) {
					const on = f > showAt + i * 8;
					return {t: <span style={{display: 'inline-block', transform: `scale(${on ? pop(f, fps, showAt + i * 8) : 1})`}}>{on ? A[i] : '?'}</span>, bold: true, num: /^\d/.test(A[i]), color: on ? colors.good : '#B5AE9F', bg: GOLDEN};
				}
				const v = V[k];
				if (v === undefined) return {};
				return {t: [...v].some((_, i) => isExtra(v, i)) ? <Spaced s={v} size={42} /> : v, num: /^\d/.test(v)};
			}}
		/>
	);
};

/** Quiz: the letters to count; the counter ticks `back` frames before the end. */
const QuizLen: Visual = ({beatFrame: f, beats, back = 130}) => {
	const s = beats[0].dur - (back as number);
	return <CharTiles s="John Banda" x={40} y={30} tile={110} count={Math.floor(interpolate(f, [s, s + 45], [0, 10.001], clamp))} />;
};

export const visuals = {ThreeClerks, Steps: makeSteps({Count, Len, Trim, Case, Funnels, Paste}), TryCells, QuizLen};
