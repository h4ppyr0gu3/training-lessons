import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {beatClock, Callout, Cursor, glide, Keycap, kf, Ripple, TITLE_H, TitleBar} from './1-13';

/*
 * Lesson 3.1 "From exercise book to spreadsheet", plus the shared toolkit for
 * the spreadsheet videos (topic 3):
 *
 *   Calc         a LibreOffice Calc window (title bar, Name Box, formula bar,
 *                column letters, row numbers, cells). calcGeom() gives the
 *                exact place of every cell, so arrows and pointers line up.
 *   CELL_TEXT    brown text, BLUE numbers: the topic's look
 *   SALES        the 12 practice sales; salesCell() reads them by address
 *   TypedText    text typed between two frames
 *   Ring         a coloured outline round a cell or range
 *   Paper        a ruled exercise book page, HAND the pen font
 *   quizReveal   the frame when a quiz picture may show the answer
 */

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const BLUE = '#1F5FA8';
export const CELL_TEXT = '#7A4A1E';
export const YELLOW = '#FCE9A8';
export const HAND = '"Z003", "URW Chancery L", cursive';
export const PEN = '#27408B';

/* ---------------- data ---------------- */

/** Date, Crop, Kg, Price per kg, Buyer, Paid (rows 2-13 of the Sales sheet). */
export const SALES: [string, string, number, number, string, string][] = [
	['2026-01-05', 'Maize', 50, 40, 'Hillside School', 'Yes'],
	['2026-01-12', 'Beans', 20, 120, "Rose's Shop", 'Yes'],
	['2026-01-19', 'Maize', 30, 40, 'Town Trader', 'No'],
	['2026-01-26', 'Tomatoes', 15, 60, "Rose's Shop", 'Yes'],
	['2026-02-02', 'Maize', 40, 45, 'Hillside School', 'Yes'],
	['2026-02-09', 'Beans', 10, 120, 'Town Trader', 'Yes'],
	['2026-02-16', 'Tomatoes', 25, 50, "Rose's Shop", 'No'],
	['2026-02-23', 'Maize', 60, 45, 'Town Trader', 'Yes'],
	['2026-03-02', 'Beans', 15, 130, 'Hillside School', 'Yes'],
	['2026-03-09', 'Tomatoes', 20, 55, "Rose's Shop", 'Yes'],
	['2026-03-16', 'Maize', 35, 50, 'Town Trader', 'No'],
	['2026-03-23', 'Beans', 25, 130, "Rose's Shop", 'Yes'],
];
const HEAD6 = ['Date', 'Crop', 'Kg', 'Price per kg', 'Buyer', 'Paid'];
const HEAD7 = ['Date', 'Crop', 'Kg', 'Price per kg', 'Total', 'Buyer', 'Paid'];

export const splitAddr = (addr: string) => {
	const m = /^([A-Z]+)(\d+)$/.exec(addr)!;
	return {c: m[1], r: Number(m[2])};
};

/** Text of a cell of the Sales sheet. withTotal: E is Total, Buyer moves to F. */
export const salesCell = (addr: string, withTotal = false, lastRow = 13): string | undefined => {
	const {c, r} = splitAddr(addr);
	const i = c.charCodeAt(0) - 65;
	const heads = withTotal ? HEAD7 : HEAD6;
	if (r === 1) return heads[i];
	if (r > lastRow || r < 2 || i >= heads.length) return undefined;
	const s = SALES[r - 2];
	if (!s) return undefined;
	const row = withTotal ? [s[0], s[1], s[2], s[3], s[2] * s[3], s[4], s[5]] : s;
	return String(row[i]);
};

/** Calc pushes numbers and dates to the right, text to the left. */
export const isNumber = (v: string) => /^-?\d+(\.\d+)?$/.test(v) || /^\d{4}-\d\d-\d\d$/.test(v);

/* ---------------- Calc window ---------------- */

export type CellSpec = {
	v?: string;
	side?: 'l' | 'r';
	color?: string;
	bg?: string;
	bold?: boolean;
	o?: number;
	/** 0 = middle of the cell, 1 = pushed to its side */
	push?: number;
	caret?: boolean;
	mono?: boolean;
	node?: React.ReactNode;
};

export type CalcSpec = {
	x?: number;
	y?: number;
	w: number;
	h: number;
	cols: [string, number][];
	/** first row number */
	first?: number;
	/** how many rows to draw */
	rows: number;
	rowH: number;
	hdrH?: number;
	hdrW?: number;
	title?: string;
	/** height of the formula bar; 0 = none */
	barH?: number;
	/** how far the sheet has scrolled, in px */
	scroll?: {x: number; y: number};
};

export type Rect = {x: number; y: number; w: number; h: number; cx: number; cy: number};
const rect = (x: number, y: number, w: number, h: number): Rect => ({x, y, w, h, cx: x + w / 2, cy: y + h / 2});

export const calcGeom = (s: CalcSpec) => {
	const x = s.x ?? 0;
	const y = s.y ?? 0;
	const hdrW = s.hdrW ?? 60;
	const hdrH = s.hdrH ?? 48;
	const barH = s.barH ?? 0;
	const titleH = s.title ? TITLE_H : 0;
	const first = s.first ?? 1;
	const sx = s.scroll?.x ?? 0;
	const sy = s.scroll?.y ?? 0;
	const gx = x + hdrW;
	const gy = y + titleH + barH + hdrH;
	const col = (l: string) => {
		let cx = gx - sx;
		for (const [c, w] of s.cols) {
			if (c === l) return {x: cx, w};
			cx += w;
		}
		return {x: cx, w: 0};
	};
	const rowY = (r: number) => gy - sy + (r - first) * s.rowH;
	const cell = (addr: string) => {
		const {c, r} = splitAddr(addr);
		const k = col(c);
		return rect(k.x, rowY(r), k.w, s.rowH);
	};
	const range = (a: string, b: string) => {
		const p = cell(a);
		const q = cell(b);
		return rect(p.x, p.y, q.x + q.w - p.x, q.y + q.h - p.y);
	};
	const nameW = Math.max(110, barH * 2);
	return {
		spec: s,
		x,
		y,
		hdrW,
		hdrH,
		barH,
		titleH,
		first,
		gx,
		gy,
		col,
		rowY,
		cell,
		range,
		nameBox: rect(x + 14, y + titleH + 8, nameW, barH - 16),
		bar: rect(x + 14 + nameW + 76, y + titleH + 8, s.w - nameW - 76 - 28, barH - 16),
	};
};
export type CalcGeom = ReturnType<typeof calcGeom>;

export const Caret: React.FC<{f?: number; h: number}> = ({f = 0, h}) => (
	<span
		style={{
			display: 'inline-block',
			width: 4,
			height: h,
			background: colors.ink,
			marginLeft: 3,
			verticalAlign: 'middle',
			opacity: Math.floor(f / 9) % 2 === 0 ? 1 : 0,
		}}
	/>
);

export const Calc: React.FC<{
	g: CalcGeom;
	fs: number;
	cell: (addr: string) => CellSpec | string | undefined;
	sel?: string;
	/** Name Box text (defaults to sel) and formula bar text */
	name?: string;
	bar?: React.ReactNode;
	nameHot?: number;
	barHot?: number;
	/** 0..1 glow of a column letter / a row number and its band */
	colHot?: Record<string, number>;
	rowHot?: Record<number, number>;
	hotColor?: string;
	children?: React.ReactNode;
}> = ({g, fs, cell, sel, name, bar, nameHot = 0, barHot = 0, colHot = {}, rowHot = {}, hotColor, children}) => {
	const topic = useTopic();
	const s = g.spec;
	const hot = hotColor ?? topic.accent;
	const selA = sel ? splitAddr(sel) : undefined;
	const selR = sel ? g.cell(sel) : undefined;
	const lx = (v: number) => v - g.x;
	const ly = (v: number) => v - g.y;
	const bodyTop = g.titleH + g.barH;
	const rowNums = Array.from({length: s.rows}, (_, i) => g.first + i);
	const hdr = Math.min(fs, g.hdrH * 0.72);
	return (
		<>
			<div
				style={{
					position: 'absolute',
					left: g.x,
					top: g.y,
					width: s.w,
					height: s.h,
					background: 'white',
					borderRadius: 12,
					overflow: 'hidden',
					boxShadow: '0 0 0 3px #C7C2B6, 0 14px 0 3px rgba(0,0,0,0.07)',
				}}
			>
				{s.title ? <TitleBar title={s.title} w={s.w} /> : null}
				{g.barH ? (
					<div style={{position: 'absolute', left: 0, top: g.titleH, width: s.w, height: g.barH, background: '#F6F5F3', borderBottom: '2px solid #D5D0C5', boxSizing: 'border-box'}}>
						{[
							{r: g.nameBox, v: name ?? sel ?? '', h: nameHot, m: false},
							{r: g.bar, v: bar ?? '', h: barHot, m: true},
						].map((b, i) => (
							<div
								key={i}
								style={{
									position: 'absolute',
									left: lx(b.r.x),
									top: 8,
									width: b.r.w,
									height: b.r.h,
									boxSizing: 'border-box',
									border: `${b.h > 0.05 ? 4 : 2}px solid ${b.h > 0.05 ? hot : '#BDB8AD'}`,
									boxShadow: `0 0 0 ${8 * b.h}px ${topic.soft}`,
									borderRadius: 6,
									background: 'white',
									display: 'flex',
									alignItems: 'center',
									padding: '0 14px',
									fontFamily: b.m ? mono : undefined,
									fontSize: Math.min(fs * 1.05, b.r.h * 0.72),
									fontWeight: 700,
									color: colors.ink,
									whiteSpace: 'pre',
									overflow: 'hidden',
								}}
							>
								{b.v}
							</div>
						))}
						<div style={{position: 'absolute', left: lx(g.nameBox.x + g.nameBox.w) + 22, top: 8, height: g.nameBox.h, display: 'flex', alignItems: 'center', fontSize: 30, fontStyle: 'italic', color: '#777'}}>
							fx
						</div>
					</div>
				) : null}
				{/* sheet body */}
				<div style={{position: 'absolute', left: g.hdrW, top: bodyTop + g.hdrH, right: 0, bottom: 0, overflow: 'hidden'}}>
					{rowNums.map((r) =>
						rowHot[r] ? (
							<div key={`h${r}`} style={{position: 'absolute', left: 0, right: 0, top: g.rowY(r) - g.gy, height: s.rowH, background: topic.soft, opacity: rowHot[r]}} />
						) : null,
					)}
					{s.cols.map(([l]) =>
						colHot[l] ? (
							<div key={`c${l}`} style={{position: 'absolute', top: 0, bottom: 0, left: g.col(l).x - g.gx, width: g.col(l).w, background: topic.soft, opacity: colHot[l]}} />
						) : null,
					)}
					{rowNums.map((r) => (
						<div key={r} style={{position: 'absolute', left: 0, right: 0, top: g.rowY(r) - g.gy + s.rowH - 1, height: 2, background: '#DEDAD1'}} />
					))}
					{s.cols.map(([l]) => (
						<div key={l} style={{position: 'absolute', top: 0, bottom: 0, left: g.col(l).x - g.gx + g.col(l).w - 1, width: 2, background: '#DEDAD1'}} />
					))}
					{rowNums.map((r) =>
						s.cols.map(([l]) => {
							const raw = cell(`${l}${r}`);
							if (raw === undefined) return null;
							const c: CellSpec = typeof raw === 'string' ? {v: raw, bold: r === 1} : raw;
							const p = g.cell(`${l}${r}`);
							const v = c.v ?? '';
							const num = isNumber(v);
							const side = c.side ?? (num ? 'r' : 'l');
							const push = c.push ?? 1;
							return (
								<div
									key={`${l}${r}`}
									style={{
										position: 'absolute',
										left: p.x - g.gx + 1,
										top: p.y - g.gy + 1,
										width: p.w - 2,
										height: p.h - 2,
										background: c.bg,
										overflow: 'hidden',
										opacity: c.o ?? 1,
									}}
								>
									<div
										style={{
											position: 'absolute',
											top: 0,
											height: '100%',
											display: 'flex',
											alignItems: 'center',
											whiteSpace: 'pre',
											fontSize: fs,
											fontWeight: c.bold ? 800 : 600,
											fontFamily: c.mono ? mono : undefined,
											color: c.color ?? (r === 1 && g.first === 1 ? colors.ink : num ? BLUE : CELL_TEXT),
											...(side === 'l'
												? {left: `${50 * (1 - push)}%`, transform: `translateX(${-50 * (1 - push)}%)`, paddingLeft: fs * 0.28 * push}
												: {right: `${50 * (1 - push)}%`, transform: `translateX(${50 * (1 - push)}%)`, paddingRight: fs * 0.28 * push}),
										}}
									>
										{c.node ?? v}
									</div>
								</div>
							);
						}),
					)}
					{selR ? (
						<div
							style={{
								position: 'absolute',
								left: selR.x - g.gx - 3,
								top: selR.y - g.gy - 3,
								width: selR.w + 6,
								height: selR.h + 6,
								border: `5px solid ${colors.ink}`,
								boxSizing: 'border-box',
							}}
						/>
					) : null}
				</div>
				{/* column letters */}
				<div style={{position: 'absolute', left: g.hdrW, right: 0, top: bodyTop, height: g.hdrH, background: '#F1EFEA', borderBottom: '2px solid #CFCABF', boxSizing: 'border-box', overflow: 'hidden'}}>
					{s.cols.map(([l]) => {
						const h = Math.max(colHot[l] ?? 0, 0);
						const isSel = selA?.c === l;
						return (
							<div
								key={l}
								style={{
									position: 'absolute',
									left: g.col(l).x - g.gx,
									width: g.col(l).w,
									top: 0,
									bottom: 0,
									display: 'flex',
									alignItems: 'center',
									justifyContent: 'center',
									fontSize: hdr,
									fontWeight: h > 0.3 || isSel ? 800 : 600,
									color: h > 0.3 ? 'white' : '#4A4A44',
									background: h > 0.3 ? hot : isSel ? '#DAD5C9' : undefined,
									borderRight: '2px solid #D5D0C5',
									boxSizing: 'border-box',
								}}
							>
								{l}
							</div>
						);
					})}
				</div>
				{/* row numbers */}
				<div style={{position: 'absolute', left: 0, width: g.hdrW, top: bodyTop + g.hdrH, bottom: 0, background: '#F1EFEA', borderRight: '2px solid #CFCABF', boxSizing: 'border-box', overflow: 'hidden'}}>
					{rowNums.map((r) => {
						const h = rowHot[r] ?? 0;
						const isSel = selA?.r === r;
						return (
							<div
								key={r}
								style={{
									position: 'absolute',
									left: 0,
									right: 0,
									top: g.rowY(r) - g.gy,
									height: s.rowH,
									display: 'flex',
									alignItems: 'center',
									justifyContent: 'center',
									fontSize: hdr,
									fontWeight: h > 0.3 || isSel ? 800 : 600,
									color: h > 0.3 ? 'white' : '#4A4A44',
									background: h > 0.3 ? hot : isSel ? '#DAD5C9' : undefined,
									borderBottom: '2px solid #D5D0C5',
									boxSizing: 'border-box',
								}}
							>
								{r}
							</div>
						);
					})}
				</div>
				<div style={{position: 'absolute', left: 0, top: bodyTop, width: g.hdrW, height: g.hdrH, background: '#E6E2D9', borderRight: '2px solid #CFCABF', borderBottom: '2px solid #CFCABF', boxSizing: 'border-box'}} />
			</div>
			{children}
		</>
	);
};

/** A coloured outline round a cell or a range. */
export const Ring: React.FC<{r: Rect; o?: number; color?: string; pad?: number; w?: number; pulse?: number; fill?: string}> = ({r, o = 1, color, pad = 2, w = 7, pulse = 0, fill}) => {
	const topic = useTopic();
	const p = pad + pulse * 8;
	return (
		<div
			style={{
				position: 'absolute',
				left: r.x - p - w / 2,
				top: r.y - p - w / 2,
				width: r.w + 2 * p + w,
				height: r.h + 2 * p + w,
				boxSizing: 'border-box',
				border: `${w}px solid ${color ?? topic.accent}`,
				borderRadius: 10,
				background: fill,
				opacity: o,
			}}
		/>
	);
};

/** How much of `text` has been typed at frame f. */
export const typed = (text: string, f: number, a: number, b: number) =>
	text.slice(0, Math.floor(interpolate(f, [a, Math.max(a + 1, b)], [0, text.length], clamp) + 0.001));

/** Word chip used beside a sheet. */
export const Tag: React.FC<{x: number; y: number; text: React.ReactNode; s?: number; size?: number; bg?: string; color?: string; align?: 'l' | 'c'}> = ({x, y, text, s = 1, size = 46, bg, color = 'white', align = 'l'}) => {
	const topic = useTopic();
	return (
		<div
			style={{
				position: 'absolute',
				left: x,
				top: y,
				transform: `translate(${align === 'c' ? '-50%' : '0'}, -50%) scale(${s})`,
				transformOrigin: align === 'c' ? 'center' : 'left center',
				background: bg ?? topic.accent,
				color,
				fontSize: size,
				fontWeight: 800,
				padding: '8px 26px',
				borderRadius: 18,
				whiteSpace: 'nowrap',
			}}
		>
			{text}
		</div>
	);
};

/** Frame when a quiz picture may show the answer. share = question / (question + answer) speech time. */
export const quizReveal = (dur: number, share: number, seconds = 5) => 31 + seconds * 30 + share * (dur - 81 - seconds * 30) + 8;

/* ---------------- exercise book ---------------- */

export const Paper: React.FC<{x?: number; y?: number; w: number; h: number; line?: number; top?: number; margin?: number; o?: number; children?: React.ReactNode}> = ({x = 0, y = 0, w, h, line = 60, top = 60, margin = 0, o = 1, children}) => (
	<div
		style={{
			position: 'absolute',
			left: x,
			top: y,
			width: w,
			height: h,
			background: '#FFFBEA',
			borderRadius: 10,
			boxShadow: '0 0 0 2px #E1D6B4, 10px 12px 0 #EADFC0, 12px 22px 22px rgba(90,70,30,0.18)',
			overflow: 'hidden',
			opacity: o,
		}}
	>
		{Array.from({length: Math.ceil((h - top) / line) + 1}).map((_, i) => (
			<div key={i} style={{position: 'absolute', left: 0, right: 0, top: top + i * line, height: 2, background: '#B9D3E6'}} />
		))}
		{margin ? <div style={{position: 'absolute', left: margin, top: 0, bottom: 0, width: 3, background: '#E59A94'}} /> : null}
		{children}
	</div>
);

const Wipe: React.FC<{p: number; children: React.ReactNode; style?: React.CSSProperties}> = ({p, children, style}) => (
	<div style={{clipPath: `inset(-10px ${(1 - p) * 100}% -10px 0)`, whiteSpace: 'nowrap', ...style}}>{children}</div>
);

const HOOK_COLS = [20, 168, 278, 338, 440, 656];
const HOOK_HEAD = ['Date', 'Crop', 'Kg', 'Price', 'Buyer', 'Paid'];

/** Hook: the book page is written line by line, then moves onto a laptop. */
export const BookPage: Visual = ({beatFrame: f, beats}) => {
	const topic = useTopic();
	const D = beats[0].dur - 65;
	const t = (p: number) => 20 + p * D;
	const go = kf(f, [[t(0.8), 0], [t(0.93), 1]]);
	const words = [0.43, 0.5, 0.57, 0.63, 0.7]; // date, crop, kilos, price, buyer
	const s = 1 - go * 0.48;
	return (
		<div style={{position: 'relative', width: 760, height: 460}}>
			{/* laptop */}
			<div style={{position: 'absolute', left: 130, top: 40, opacity: appear(f, t(0.77), 10)}}>
				<div style={{width: 500, height: 316, background: '#2C3430', borderRadius: 22}} />
				<div style={{position: 'absolute', left: 20, top: 20, width: 460, height: 276, background: '#DDE9E7', borderRadius: 6}} />
				<div style={{position: 'absolute', left: -60, top: 316, width: 620, height: 34, background: '#8B938E', borderRadius: '6px 6px 26px 26px'}} />
			</div>
			<div style={{position: 'absolute', left: 0, top: 0, transform: `translate(${go * 182}px, ${go * 80}px) scale(${s}) rotate(${(1 - go) * -1.5}deg)`, transformOrigin: '0 0'}}>
				<Paper w={740} h={400} line={64} top={84}>
					{words.map((w, i) => {
						const x = HOOK_COLS[i] - 8;
						return (
							<div
								key={i}
								style={{
									position: 'absolute',
									left: x,
									width: HOOK_COLS[i + 1] - HOOK_COLS[i],
									top: 18,
									bottom: 0,
									borderRadius: 10,
									background: topic.accent,
									opacity: interpolate(f, [t(w) - 4, t(w) + 4, t(w + 0.06), t(w + 0.09)], [0, 0.22, 0.22, 0], clamp),
								}}
							/>
						);
					})}
					{HOOK_HEAD.map((h, i) => (
						<div key={h} style={{position: 'absolute', left: HOOK_COLS[i], top: 38, fontSize: 32, fontWeight: 800, color: colors.bad, fontFamily: HAND, opacity: appear(f, 6)}}>
							{h}
						</div>
					))}
					{SALES.slice(0, 4).map((r, i) => {
						const p = interpolate(f, [t(0.12 + i * 0.07), t(0.12 + i * 0.07 + 0.08)], [0, 1], clamp);
						return (
							<Wipe key={i} p={p} style={{position: 'absolute', left: 0, right: 0, top: 104 + i * 64, height: 44}}>
								{r.map((c, j) => (
									<span key={j} style={{position: 'absolute', left: HOOK_COLS[j], fontFamily: HAND, fontSize: 31, color: PEN}}>
										{c}
									</span>
								))}
							</Wipe>
						);
					})}
				</Paper>
			</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* BookToSheet: the page morphs into a sheet. Row, column, cell.       */
/* ------------------------------------------------------------------ */

const B2S = {x: 20, hw: 80, hh: 64, rh: 98, cols: [250, 215, 115, 270, 315, 130]};

export const BookToSheet: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const t = beatClock(beats, beat);
	const m = beat === 0 ? kf(f, [[t(0.33), 0], [t(0.44), 1]]) : 1;
	const {x, hw, hh, rh, cols} = B2S;
	const gx = x + hw;
	const cx = (i: number) => gx + cols.slice(0, i).reduce((a, b) => a + b, 0);
	const W = cols.reduce((a, b) => a + b, 0);
	const band = (a: number, b: number) => (beat < 2 ? interpolate(f, [t(a), t(a) + 8, t(b), t(b) + 8], [0, 1, 1, 0], clamp) : 0);

	const row2 = beat === 0 ? (appear(f, t(0.46), 10)) : beat === 1 ? 1 - appear(f, 0, 14) : 0;
	const colB = beat === 1 ? appear(f, t(0.7), 14) : beat === 2 ? 1 : 0;
	const row3 = beat === 2 ? appear(f, t(0.02), 12) : 0;
	const cellP = beat === 2 ? pop(f, fps, t(0.3)) : 0;
	const pulse = beat === 2 && f > t(0.3) ? (Math.sin((f - t(0.3)) / 6) + 1) / 2 : 0;
	const colGlow = beat === 1 ? [band(0.34, 0.43), band(0.45, 0.54), band(0.55, 0.65)] : [0, 0, 0];
	const colWord = ['all the dates', 'all the crops', 'all the kilos'];

	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			<div style={{position: 'absolute', inset: 0, transform: `rotate(${(1 - m) * -1.2}deg)`}}>
				{/* the page, then the sheet */}
				<Paper x={gx - 20} y={hh - 20} w={W + 40} h={rh * 5 + 40} line={rh} top={rh + 18} o={1 - m} />
				<div style={{position: 'absolute', left: x, top: 0, width: hw + W, height: hh + rh * 5, background: 'white', opacity: m, boxShadow: '0 0 0 3px #C7C2B6, 0 14px 0 3px rgba(0,0,0,0.07)', borderRadius: 8}} />
				{/* bands */}
				{beat === 0
					? [1, 2, 3, 4].map((r) => {
							const a = 0.04 + (r - 1) * 0.065;
							return <div key={r} style={{position: 'absolute', left: gx, width: W, top: hh + r * rh + 4, height: rh - 8, borderRadius: 10, background: topic.soft, opacity: band(a, a + 0.05)}} />;
						})
					: null}
				<div style={{position: 'absolute', left: gx, width: W, top: hh + rh, height: rh, background: topic.soft, opacity: row2, boxShadow: `inset 0 0 0 6px ${topic.accent}`}} />
				<div style={{position: 'absolute', left: gx, width: W * row3, top: hh + 2 * rh, height: rh, background: topic.soft}} />
				{colGlow.map((o, i) => (
					<div key={i} style={{position: 'absolute', left: cx(i), width: cols[i], top: hh, height: rh * (1 + 4 * Math.min(1, o + 0.001)), background: topic.soft, boxShadow: `inset 0 0 0 6px ${topic.accent}`, opacity: o}} />
				))}
				<div style={{position: 'absolute', left: cx(1), width: cols[1], top: hh, height: rh * 5 * colB, background: topic.soft, boxShadow: beat === 1 ? `inset 0 0 0 6px ${topic.accent}` : undefined}} />
				{beat === 2 ? <div style={{position: 'absolute', left: cx(1), width: cols[1], top: hh + 2 * rh, height: rh, background: '#A9DAD5', opacity: row3}} /> : null}
				{/* grid lines */}
				{[1, 2, 3, 4, 5].map((r) => (
					<div key={r} style={{position: 'absolute', left: x, width: hw + W, top: hh + r * rh - 1, height: 2, background: '#D5D0C5', opacity: m}} />
				))}
				{cols.map((c, i) => (
					<div key={i} style={{position: 'absolute', left: cx(i) + c - 1, width: 2, top: 0, height: hh + 5 * rh, background: '#D5D0C5', opacity: m}} />
				))}
				{/* row numbers */}
				{[1, 2, 3, 4, 5].map((r) => {
					const p = beat === 0 ? pop(f, fps, t(r === 1 ? 0.82 : r === 2 ? 0.87 : r === 3 ? 0.92 : 0.95 + (r - 4) * 0.02)) : 1;
					const on = (r === 2 && row2 > 0.5) || (r === 3 && row3 > 0.5);
					return (
						<div
							key={r}
							style={{position: 'absolute', left: x, width: hw, top: hh + (r - 1) * rh, height: rh, display: 'flex', alignItems: 'center', justifyContent: 'center', background: on ? topic.accent : '#F1EFEA', opacity: m}}
						>
							<span style={{fontSize: 50, fontWeight: 800, color: on ? 'white' : '#4A4A44', transform: `scale(${p})`}}>{r}</span>
						</div>
					);
				})}
				{/* letters */}
				<div style={{position: 'absolute', left: x, width: hw + W, top: 0, height: hh, background: '#F1EFEA', opacity: m, borderBottom: '2px solid #CFCABF', boxSizing: 'border-box'}} />
				{['A', 'B', 'C', 'D', 'E', 'F'].map((l, i) => {
					const at = [0.83, 0.87, 0.92, 0.95, 0.965, 0.98][i];
					const p = beat === 0 ? 0 : beat === 1 ? pop(f, fps, t(at)) : 1;
					const on = l === 'B' && beat >= 1 && colB > 0.5;
					return (
						<div key={l} style={{position: 'absolute', left: cx(i), width: cols[i] - 2, top: 0, height: hh, display: 'flex', alignItems: 'center', justifyContent: 'center', background: on ? topic.accent : undefined, opacity: Math.min(1, p * 1.5)}}>
							<span style={{fontSize: 46, fontWeight: 800, color: on ? 'white' : '#4A4A44', transform: `translateY(${(1 - p) * -60}px)`}}>{l}</span>
						</div>
					);
				})}
				{/* contents: handwriting fades into type */}
				{[1, 2, 3, 4, 5].map((r) =>
					['A', 'B', 'C', 'D', 'E', 'F'].map((l, i) => {
						const v = salesCell(`${l}${r}`)!;
						const num = isNumber(v);
						const dim = beat === 2 && !(l === 'B' || r === 3) ? 1 - 0.65 * row3 : 1;
						const base: React.CSSProperties = {position: 'absolute', left: cx(i) + 14, width: cols[i] - 28, top: hh + (r - 1) * rh, height: rh, display: 'flex', alignItems: 'center', whiteSpace: 'nowrap'};
						const zoom = l === 'B' && r === 3 ? 1 + cellP * 0.18 : 1;
						return (
							<React.Fragment key={l + r}>
								<div style={{...base, fontFamily: HAND, fontSize: 46, color: r === 1 ? colors.bad : PEN, opacity: 1 - m}}>{v}</div>
								<div style={{...base, justifyContent: num ? 'flex-end' : 'flex-start', fontSize: 40, fontWeight: r === 1 ? 800 : 600, color: r === 1 ? colors.ink : num ? BLUE : CELL_TEXT, opacity: m * dim, transform: `scale(${zoom})`, transformOrigin: 'left center'}}>{v}</div>
							</React.Fragment>
						);
					}),
				)}
				{beat === 2 && cellP > 0.01 ? <Ring r={{x: cx(1), y: hh + 2 * rh, w: cols[1], h: rh, cx: 0, cy: 0}} o={Math.min(1, cellP)} w={9} pulse={pulse} color={topic.accent} /> : null}
			</div>
			{/* side words */}
			{beat === 0 ? <Tag x={1432} y={hh + 1.5 * rh} text="← ROW" s={pop(f, fps, t(0.52))} size={52} /> : null}
			{beat === 1
				? colWord.map((w, i) => (
						<div key={w} style={{position: 'absolute', left: cx(i) + cols[i] / 2, top: hh + rh * 5 + 44, transform: 'translate(-50%, -50%)', fontSize: 46, fontWeight: 800, color: topic.accent, opacity: colGlow[i], whiteSpace: 'nowrap'}}>
							↑ {w}
						</div>
					))
				: null}
			{beat === 1 ? <Tag x={cx(1) + cols[1] / 2} y={hh + rh * 5 + 44} text="COLUMN" align="c" s={pop(f, fps, t(0.72))} /> : null}
			{beat === 2 ? (
				<>
					<div style={{position: 'absolute', inset: 0, opacity: appear(f, t(0.54), 10)}}>
						<Callout x={cx(1) + 420} y={hh + 3.55 * rh} tx={cx(1) + cols[1] + 16} ty={hh + 2.75 * rh} text="CELL" size={52} />
					</div>
					<div style={{position: 'absolute', left: 1450, top: 170, width: 240, fontSize: 48, fontWeight: 800, lineHeight: 1.25, color: topic.accent, opacity: appear(f, t(0.76), 12)}}>
						1 box
						<br />1 thing
					</div>
				</>
			) : null}
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* CellAddress: B3 in the Name Box; then H20 + Enter jumps the sheet.  */
/* ------------------------------------------------------------------ */

const ADDR_COLS: [string, number][] = [['A', 220], ['B', 200], ['C', 100], ['D', 230], ['E', 290], ['F', 100], ['G', 200], ['H', 200], ['I', 200], ['J', 200]];

export const CellAddress: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const t = beatClock(beats, beat);
	const jump = beat === 1 ? kf(f, [[t(0.8), 0], [t(0.88), 1]]) : 0;
	const spec: CalcSpec = {
		w: 1200,
		h: 640,
		cols: ADDR_COLS,
		rows: 26,
		rowH: 68,
		hdrH: 52,
		title: 'market-sales.ods – LibreOffice Calc',
		barH: 74,
		scroll: {x: jump * 420, y: jump * 16 * 68},
	};
	const g = calcGeom(spec);
	const nb = g.nameBox;
	let sel = 'A1';
	let name: string | undefined;
	let nameHot = 0;
	let colHot: Record<string, number> = {};
	let rowHot: Record<number, number> = {};
	let overlay: React.ReactNode = null;
	let side: React.ReactNode = null;

	if (beat === 0) {
		const typedName = typed('B3', f, t(0.8), t(0.85));
		const landed = f >= t(0.87);
		sel = landed ? 'B3' : 'A1';
		name = landed ? 'B3' : f >= t(0.78) ? typedName : 'A1';
		nameHot = interpolate(f, [t(0.76), t(0.8)], [0, 1], clamp);
		colHot = {B: appear(f, t(0.63), 10)};
		rowHot = {3: appear(f, t(0.72), 10)};
		const r = g.cell('B3');
		overlay = landed ? <Ring r={r} o={appear(f, t(0.87), 6)} w={8} pulse={(Math.sin(f / 6) + 1) / 2} /> : null;
		const swap = appear(f, t(0.34), 10);
		const part = (l: string, word: string, at: number, left: number) => (
			<div style={{position: 'absolute', left, top: 40, width: 200, textAlign: 'center', transform: `scale(${pop(f, fps, t(at))})`}}>
				<div style={{fontSize: 180, fontWeight: 800, lineHeight: 1, color: topic.accent, fontFamily: mono}}>{l}</div>
				<div style={{fontSize: 46, fontWeight: 800, marginTop: 10}}>{word}</div>
			</div>
		);
		side = (
			<>
				<div style={{position: 'absolute', inset: 0, opacity: 1 - swap}}>
					<div style={{fontSize: 250, textAlign: 'center', transform: `scale(${pop(f, fps, t(0.05))})`}}>🏡</div>
					<div style={{position: 'absolute', left: 230, top: 320, transform: `translateX(-50%) scale(${pop(f, fps, t(0.18))})`}}>
						<div style={{background: '#8A5A2B', color: 'white', fontSize: 56, fontWeight: 800, borderRadius: 12, padding: '14px 34px', whiteSpace: 'nowrap'}}>Plot 14</div>
						<div style={{width: 18, height: 100, background: '#6B4423', margin: '0 auto'}} />
					</div>
				</div>
				{swap > 0 ? (
					<>
						{part('B', 'column', 0.37, 20)}
						{part('3', 'row', 0.54, 240)}
						<div style={{position: 'absolute', left: 0, right: 0, top: 340, textAlign: 'center', fontSize: 58, fontWeight: 800, opacity: appear(f, t(0.92), 10)}}>
							B3 → <span style={{color: CELL_TEXT}}>Beans</span>
						</div>
						<div style={{position: 'absolute', left: 0, right: 0, top: 440, textAlign: 'center', fontSize: 42, fontWeight: 700, color: colors.muted, opacity: appear(f, t(0.6), 10)}}>
							letter, then number
						</div>
					</>
				) : null}
			</>
		);
	} else {
		const clickD = t(0.38);
		const clickN = t(0.55);
		const enter = t(0.77);
		const landed = f >= t(0.8);
		sel = landed ? 'H20' : f >= clickD ? 'D4' : 'B3';
		const ty = typed('H20', f, t(0.6), t(0.69));
		name = landed ? 'H20' : f >= t(0.59) ? ty : f >= clickD ? 'D4' : 'B3';
		nameHot = f < t(0.26) ? appear(f, 4, 10) : f < clickD ? 1 - appear(f, t(0.26), 10) : f < t(0.5) ? appear(f, clickD, 6) : 1;
		const d4 = g.cell('D4');
		const p = glide(f, [
			[t(0.24), 900, 560],
			[clickD - 3, d4.cx, d4.cy + 8],
			[t(0.47), d4.cx, d4.cy + 8],
			[clickN - 3, nb.cx + 20, nb.cy + 6],
			[t(0.8), nb.cx + 20, nb.cy + 6],
			[t(0.86), 560, 600],
		]);
		if (landed) {
			colHot = {H: 1};
			rowHot = {20: 1};
		}
		const selNow = !landed && f > clickN && f < t(0.6);
		overlay = (
			<>
				{selNow ? <div style={{position: 'absolute', left: nb.x + 12, top: nb.y + 10, width: 56, height: nb.h - 20, background: 'rgba(53,132,228,0.35)'}} /> : null}
				{f < t(0.24) ? (
					<div style={{opacity: Math.min(appear(f, 6, 10), 1 - appear(f, t(0.21), 8))}}>
						<Callout x={345} y={nb.cy} tx={nb.x + nb.w + 16} ty={nb.cy} text="Name Box" size={50} />
					</div>
				) : null}
				<Ripple x={d4.cx} y={d4.cy} f={f} at={clickD} />
				<Ripple x={nb.cx} y={nb.cy} f={f} at={clickN} />
				{f > t(0.24) && f < t(0.86) ? <Cursor x={p.x} y={p.y} size={64} opacity={appear(f, t(0.24), 6)} /> : null}
				{jump > 0.95 ? <Ring r={g.cell('H20')} w={8} pulse={(Math.sin(f / 6) + 1) / 2} /> : null}
			</>
		);
		const step = (i: number, at: number, node: React.ReactNode) => (
			<div style={{position: 'absolute', left: 10, top: 40 + i * 185, display: 'flex', alignItems: 'center', gap: 24, transform: `scale(${pop(f, fps, t(at))})`, transformOrigin: 'left center'}}>
				<div style={{width: 64, height: 64, borderRadius: 32, background: topic.accent, color: 'white', fontSize: 38, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{i + 1}</div>
				{node}
			</div>
		);
		const down = interpolate(f, [enter - 4, enter, enter + 8, enter + 12], [0, 1, 1, 0], clamp);
		side = (
			<>
				<div style={{position: 'absolute', left: 0, right: 0, top: 90, textAlign: 'center', opacity: Math.min(appear(f, 6, 10), 1 - appear(f, t(0.46), 8))}}>
					<div style={{fontSize: 44, fontWeight: 800, color: colors.muted}}>You are in</div>
					<div key={sel} style={{fontFamily: mono, fontSize: 190, lineHeight: 1.15, fontWeight: 800, color: topic.accent, transform: `scale(${f >= clickD ? 0.7 + 0.3 * pop(f, fps, clickD) : 1})`}}>{sel}</div>
				</div>
				{step(0, 0.5, <div style={{fontSize: 46, fontWeight: 800, lineHeight: 1.15}}>Click the<br />Name Box</div>)}
				{step(1, 0.58, <div style={{fontSize: 46, fontWeight: 800}}>Type <span style={{fontFamily: mono, color: topic.accent, fontSize: 60}}>H20</span></div>)}
				{step(2, 0.7, <Keycap label="Enter ↵" size={58} down={down} />)}
			</>
		);
	}

	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			<Calc g={g} fs={36} sel={sel} name={name} nameHot={nameHot} bar={sel === 'H20' || sel === 'A1' ? (sel === 'A1' ? 'Date' : '') : (salesCell(sel, false, 5) ?? '')} colHot={colHot} rowHot={rowHot} cell={(a) => salesCell(a, false, 5)}>
				{overlay}
			</Calc>
			<div style={{position: 'absolute', left: 1240, top: 40, width: 460, height: 600}}>{side}</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* SalesSheet: the four sales as a sheet (Try it). props.find: cells   */
/* to light up, props.at: when (beat fractions), props.big: show size. */
/* ------------------------------------------------------------------ */

export const SalesSheet: Visual = ({beat, beatFrame: f, beats, find = [], at = [], big = false}) => {
	const {fps} = useVideoConfig();
	const t = beatClock(beats, beat);
	const B = big as boolean;
	const F = find as string[];
	const A = at as number[];
	const w = B ? [290, 235, 120, 300, 340, 150] : [168, 148, 66, 186, 220, 84];
	const spec: CalcSpec = {
		x: B ? 20 : 0,
		y: B ? 20 : 0,
		w: (B ? 85 : 50) + w.reduce((a, b) => a + b, 0),
		h: B ? 62 + 5 * 100 : 44 + 5 * 50,
		cols: w.map((v, i) => [String.fromCharCode(65 + i), v] as [string, number]),
		rows: 5,
		rowH: B ? 100 : 50,
		hdrH: B ? 62 : 44,
		hdrW: B ? 85 : 50,
	};
	const g = calcGeom(spec);
	const colHot: Record<string, number> = {};
	const rowHot: Record<number, number> = {};
	F.forEach((a, i) => {
		const {c, r} = splitAddr(a);
		const o = appear(f, t(A[i]), 10);
		colHot[c] = Math.max(colHot[c] ?? 0, o);
		rowHot[r] = o;
	});
	return (
		<div style={{position: 'relative', width: B ? 1700 : 930, height: B ? 640 : 300}}>
			<Calc g={g} fs={B ? 46 : 28} colHot={colHot} rowHot={rowHot} cell={(a) => salesCell(a, false, 5)}>
				{F.map((a, i) => {
					const r = g.cell(a);
					const s = pop(f, fps, t(A[i]) + 4);
					if (f < t(A[i])) return null;
					return (
						<React.Fragment key={a}>
							<Ring r={r} w={9} o={Math.min(1, s)} pulse={(Math.sin(f / 6) + 1) / 3} color={colors.good} />
							<Tag x={g.x + spec.w + 18} y={r.cy} text={a} s={s} size={56} bg={colors.good} />
						</React.Fragment>
					);
				})}
			</Calc>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* AddressParts: quiz picture. D7 on a small sheet; the answer glows.  */
/* ------------------------------------------------------------------ */

export const AddressParts: Visual = ({beatFrame: f, beats, share = 0.5}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const R = quizReveal(beats[0].dur, share as number);
	const on = appear(f, R, 12);
	const g = calcGeom({
		x: 640,
		w: 60 + 5 * 170,
		h: 44 + 4 * 48,
		cols: ['B', 'C', 'D', 'E', 'F'].map((l) => [l, 170] as [string, number]),
		first: 5,
		rows: 4,
		rowH: 48,
		hdrH: 44,
	});
	return (
		<div style={{position: 'relative', width: 1700, height: 240}}>
			<div style={{position: 'absolute', left: 110, top: 0, display: 'flex', gap: 16, fontFamily: mono, fontWeight: 800, fontSize: 190, lineHeight: '190px', transform: `scale(${pop(f, fps, 14)})`}}>
				{['D', '7'].map((c, i) => (
					<div key={c} style={{position: 'relative', width: 180, textAlign: 'center', color: on > 0 && i === 0 ? colors.good : topic.accent}}>
						{c}
						<div style={{position: 'absolute', left: 0, right: 0, top: 186, fontSize: 44, lineHeight: '50px', fontFamily: '"Ubuntu Sans", sans-serif', color: i === 0 ? colors.good : colors.muted, opacity: on}}>{i === 0 ? 'column' : 'row'}</div>
					</div>
				))}
			</div>
			<Calc g={g} fs={30} cell={() => undefined} colHot={{D: on}} hotColor={colors.good}>
				<Ring r={g.cell('D7')} w={6} o={appear(f, 24)} color={topic.accent} pulse={(Math.sin(f / 7) + 1) / 4} />
			</Calc>
		</div>
	);
};

export const visuals = {BookPage, BookToSheet, CellAddress, SalesSheet, AddressParts};
