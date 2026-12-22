import React from 'react';
import {interpolate, spring, useVideoConfig} from 'remotion';
import lesson from '../../lessons/3-13.json';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {BLUE, Btn, Cursor, Dialog, KeyCombo, Mark, Menu, Ripple, TitleBar, UI, glide, kf, measure, menuRowY} from './1-13';

/*
 * Lesson 3.13 "Protecting the sheet", plus the shared Calc toolkit used by
 * 3.13-3.17 (and free for any later lesson to import):
 *
 *   makeCue / makeHookCue  frame at which a phrase of the narration is spoken
 *   CalcWindow, calcGeom   LibreOffice Calc window: title, menus, formula bar,
 *                          grid (chosen rows and columns), coloured sheet tabs;
 *                          calcGeom gives the pixel box of any cell, menu or tab
 *   salesCells             the 12 market sales used all through topic 3
 *   DlgRow, Check, Panel   big dialog rows, tick boxes, white panels
 */

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const BROWN = '#7A4A21';
export const HAND = '"Z003", "URW Chancery L", "Liberation Serif", serif';
export const TAB_COLORS = {green: '#4FA66A', orange: '#E8912D', blue: '#4A86D8', yellow: '#EBC22F', grey: '#9A9A9A'};

/* ------------------------------------------------------------------ */
/* narration cues                                                      */
/* ------------------------------------------------------------------ */

type LessonLike = {scenes: {kind: string; visual?: string; narration?: string; beats?: {narration: string}[]}[]};
const weight = (s: string) => [...s].reduce((n, ch) => n + 1 + ('.?!:'.includes(ch) ? 5 : ch === ',' ? 3 : 0), 0);
const fraction = (text: string, phrase: string, end: boolean) => {
	const i = text.indexOf(phrase);
	if (i < 0) {
		console.error(`CUE MISS "${phrase}"`);
		return 0.5;
	}
	return weight(text.slice(0, i + (end ? phrase.length : 0))) / weight(text);
};

/** cue(beats, beat)("phrase") = frame of that beat at which the phrase starts (or ends) being spoken. */
export const makeCue = (l: unknown, visual: string) => {
	const scene = (l as LessonLike).scenes.find((s) => s.visual === visual);
	return (beats: {from: number; dur: number}[], beat: number) => {
		const text = scene?.beats?.[beat]?.narration ?? '';
		const dur = beats[beat].dur;
		return (phrase: string, end = false) => 6 + fraction(text, phrase, end) * Math.max(60, dur - 18);
	};
};
/** The same for a hook picture (scene 0). */
export const makeHookCue = (l: unknown) => (beats: {from: number; dur: number}[]) => {
	const text = (l as LessonLike).scenes[0].narration ?? '';
	return (phrase: string, end = false) => 20 + fraction(text, phrase, end) * Math.max(60, beats[0].dur - 65);
};

/** Letters of `s` typed between frames a and b. */
export const typed = (s: string, f: number, a: number, b: number) => s.slice(0, Math.round(kf(f, [[a, 0], [b, s.length]])));

/* ------------------------------------------------------------------ */
/* CalcWindow                                                          */
/* ------------------------------------------------------------------ */

export type CellSpec = {
	v?: React.ReactNode;
	color?: string;
	bg?: string;
	bold?: boolean;
	link?: boolean;
	mono?: boolean;
	al?: 'left' | 'right' | 'center';
	o?: number;
	dx?: number;
	dy?: number;
	ring?: number;
	z?: number;
	overflow?: boolean;
};
export type Cells = Record<string, string | number | CellSpec | undefined>;
export type TabSpec = {name: string; color?: string; /** 0..1 width, for popping in */ grow?: number; dx?: number; dy?: number; editing?: boolean; glow?: number};
export type CalcOpts = {
	w: number;
	h: number;
	cols: [string, number][];
	rows: number[];
	rowH?: number;
	fs?: number;
	title?: string;
	menu?: boolean;
	bar?: boolean;
	tabs?: TabSpec[];
	tabFs?: number;
};

export const CALC_MENUS = ['File', 'Edit', 'View', 'Insert', 'Format', 'Styles', 'Sheet', 'Data', 'Tools', 'Window', 'Help'];
const MENU_H = 42;
const BAR_H = 52;
const HEAD_H = 36;
const GUT = 54;
const M_FS = 25;

const tabWidth = (t: TabSpec, fs: number) => (measure(t.name || ' ', fs, UI, 700) + 48) * (t.grow ?? 1);

export const calcGeom = (o: CalcOpts) => {
	const rowH = o.rowH ?? 46;
	const tabFs = o.tabFs ?? 28;
	const titleH = o.title ? 42 : 0;
	const menuH = o.menu ? MENU_H : 0;
	const barH = o.bar === false ? 0 : BAR_H;
	const headY = titleH + menuH + barH;
	const gridY = headY + HEAD_H;
	const tabH = o.tabs ? tabFs + 28 : 0;
	const colX: Record<string, number> = {};
	const colW: Record<string, number> = {};
	let x = GUT;
	o.cols.forEach(([c, w]) => {
		colX[c] = x;
		colW[c] = w;
		x += w;
	});
	const menuX: Record<string, number> = {};
	let mx = 14;
	CALC_MENUS.forEach((m) => {
		menuX[m] = mx;
		mx += measure(m, M_FS, UI, 400) + 28;
	});
	const tabs: {x: number; w: number; cx: number; cy: number}[] = [];
	let tx = 70;
	(o.tabs ?? []).forEach((t) => {
		const w = tabWidth(t, tabFs);
		tabs.push({x: tx, w, cx: tx + w / 2, cy: o.h - tabH / 2});
		tx += w + 6 * (t.grow ?? 1);
	});
	const rect = (ref: string) => {
		const m = /^([A-Z]+)(\d+)$/.exec(ref)!;
		const ri = o.rows.indexOf(Number(m[2]));
		const rx = colX[m[1]] ?? 0;
		const w = colW[m[1]] ?? 0;
		const y = gridY + ri * rowH;
		return {x: rx, y, w, h: rowH, cx: rx + w / 2, cy: y + rowH / 2, r: rx + w, b: y + rowH};
	};
	return {rowH, tabFs, titleH, menuH, barH, headY, gridY, tabH, tabY: o.h - tabH, colX, colW, gridR: x, menuX, menuY: titleH, tabs, rect};
};

export const CalcWindow: React.FC<
	CalcOpts & {
		cells: Cells;
		sel?: string;
		range?: [string, string];
		rangeColor?: string;
		/** dashed "marching" outline instead of a filled selection */
		rangeDash?: boolean;
		name?: string;
		formula?: React.ReactNode;
		formulaGlow?: number;
		active?: number;
		menuHot?: string;
		children?: React.ReactNode;
		style?: React.CSSProperties;
	}
> = (p) => {
	const topic = useTopic();
	const g = calcGeom(p);
	const fs = p.fs ?? 30;
	const {rowH} = g;
	const a = p.range ? g.rect(p.range[0]) : null;
	const b = p.range ? g.rect(p.range[1]) : null;
	const s = p.sel ? g.rect(p.sel) : null;
	const sc = p.sel ? /^([A-Z]+)(\d+)$/.exec(p.sel)! : null;
	const inR = (c: string, r: number) => {
		if (!p.range) return [false, false];
		const m = p.range.map((q) => /^([A-Z]+)(\d+)$/.exec(q)!);
		return [c >= m[0][1] && c <= m[1][1], r >= Number(m[0][2]) && r <= Number(m[1][2])];
	};
	return (
		<div
			style={{
				position: 'relative',
				width: p.w,
				height: p.h,
				background: 'white',
				borderRadius: 12,
				overflow: 'hidden',
				border: '1px solid #B9B4AC',
				boxShadow: '0 16px 36px rgba(0,0,0,0.22)',
				fontFamily: UI,
				boxSizing: 'content-box',
				...p.style,
			}}
		>
			{p.title ? <TitleBar title={p.title} w={p.w} /> : null}
			{p.menu ? (
				<div style={{position: 'absolute', left: 0, top: g.menuY, width: p.w, height: MENU_H, background: '#F6F5F4'}}>
					{CALC_MENUS.map((m) => (
						<div
							key={m}
							style={{
								position: 'absolute',
								left: g.menuX[m] - 10,
								top: 3,
								padding: '0 10px',
								height: MENU_H - 6,
								lineHeight: `${MENU_H - 6}px`,
								borderRadius: 6,
								fontSize: M_FS,
								background: p.menuHot === m ? '#3584E4' : 'transparent',
								color: p.menuHot === m ? 'white' : '#222',
							}}
						>
							{m}
						</div>
					))}
				</div>
			) : null}
			{p.bar === false ? null : (
				<div
					style={{
						position: 'absolute',
						left: 0,
						top: g.titleH + g.menuH,
						width: p.w,
						height: BAR_H,
						background: '#EFEDEA',
						borderTop: '1px solid #DDD8D0',
						display: 'flex',
						alignItems: 'center',
						gap: 14,
						padding: '0 12px',
						boxSizing: 'border-box',
					}}
				>
					<div style={{minWidth: 110, height: 38, lineHeight: '36px', background: 'white', border: '1px solid #C6C1BA', borderRadius: 5, padding: '0 12px', fontSize: 27, fontWeight: 700, color: '#222', boxSizing: 'border-box', whiteSpace: 'nowrap'}}>
						{p.name ?? p.sel ?? ''}
					</div>
					<div style={{fontSize: 26, fontStyle: 'italic', color: '#666'}}>fx</div>
					<div
						style={{
							flex: 1,
							height: 38,
							lineHeight: '36px',
							background: 'white',
							border: '1px solid #C6C1BA',
							borderRadius: 5,
							padding: '0 12px',
							fontSize: 30,
							fontFamily: mono,
							fontWeight: 700,
							color: colors.ink,
							boxSizing: 'border-box',
							whiteSpace: 'pre',
							overflow: 'hidden',
							boxShadow: p.formulaGlow ? `0 0 0 ${6 * p.formulaGlow}px #F2B705` : 'none',
						}}
					>
						{p.formula ?? ''}
					</div>
				</div>
			)}
			{/* column letters */}
			<div style={{position: 'absolute', left: 0, top: g.headY, width: p.w, height: HEAD_H, background: '#E9E7E4'}} />
			{p.cols.map(([c, w]) => {
				const on = sc?.[1] === c || inR(c, 0)[0];
				return w < 2 ? null : (
					<div
						key={c}
						style={{
							position: 'absolute',
							left: g.colX[c],
							top: g.headY,
							width: w,
							height: HEAD_H,
							boxSizing: 'border-box',
							borderRight: '1px solid #C9C4BC',
							borderBottom: '1px solid #C9C4BC',
							background: on ? topic.soft : '#E9E7E4',
							color: on ? topic.accent : '#555',
							fontWeight: 700,
							fontSize: 25,
							textAlign: 'center',
							lineHeight: `${HEAD_H - 1}px`,
							overflow: 'hidden',
						}}
					>
						{c}
					</div>
				);
			})}
			{/* rows */}
			{p.rows.map((r, i) => {
				const on = (sc && Number(sc[2]) === r) || inR('A', r)[1];
				return (
					<React.Fragment key={r}>
						<div
							style={{
								position: 'absolute',
								left: 0,
								top: g.gridY + i * rowH,
								width: GUT,
								height: rowH,
								boxSizing: 'border-box',
								borderRight: '1px solid #C9C4BC',
								borderBottom: '1px solid #C9C4BC',
								background: on ? topic.soft : '#E9E7E4',
								color: on ? topic.accent : '#555',
								fontWeight: 700,
								fontSize: 25,
								textAlign: 'center',
								lineHeight: `${rowH - 1}px`,
							}}
						>
							{r}
						</div>
						{p.cols.map(([c, w]) => {
							const raw = p.cells[`${c}${r}`];
							const cell: CellSpec = raw !== null && typeof raw === 'object' ? (raw as CellSpec) : {v: raw as string | number | undefined};
							const num = typeof cell.v === 'number' || (typeof cell.v === 'string' && /^\d{4}-\d\d-\d\d$/.test(cell.v));
							return w < 2 ? null : (
								<div
									key={c}
									style={{
										position: 'absolute',
										left: g.colX[c],
										top: g.gridY + i * rowH,
										width: w,
										height: rowH,
										boxSizing: 'border-box',
										borderRight: '1px solid #DEDAD3',
										borderBottom: '1px solid #DEDAD3',
										background: cell.bg ?? 'transparent',
										boxShadow: cell.ring ? `inset 0 0 0 ${5 * cell.ring}px #F2B705` : 'none',
										zIndex: cell.z,
									}}
								>
									<div
										style={{
											padding: '0 10px',
											lineHeight: `${rowH - 1}px`,
											fontSize: fs,
											fontFamily: cell.mono ? mono : UI,
											fontWeight: cell.bold || r === 1 ? 800 : num ? 700 : 600,
											textAlign: cell.al ?? (num ? 'right' : 'left'),
											color: cell.link ? '#1A5FD0' : (cell.color ?? (num ? BLUE : r === 1 ? colors.ink : BROWN)),
											textDecoration: cell.link ? 'underline' : undefined,
											opacity: cell.o ?? 1,
											transform: `translate(${cell.dx ?? 0}px, ${cell.dy ?? 0}px)`,
											whiteSpace: 'pre',
											overflow: cell.overflow ? 'visible' : 'hidden',
										}}
									>
										{cell.v}
									</div>
								</div>
							);
						})}
					</React.Fragment>
				);
			})}
			{a && b ? (
				<div
					style={{
						position: 'absolute',
						left: a.x - 1,
						top: a.y - 1,
						width: b.r - a.x,
						height: b.b - a.y,
						background: p.rangeDash ? 'rgba(74,134,216,0.12)' : 'rgba(53,132,228,0.20)',
						border: `${p.rangeDash ? '4px dashed' : '3px solid'} ${p.rangeColor ?? '#3584E4'}`,
						boxSizing: 'border-box',
						zIndex: 5,
					}}
				/>
			) : null}
			{s ? (
				<div style={{position: 'absolute', left: s.x - 2, top: s.y - 2, width: s.w + 3, height: s.h + 3, border: '4px solid #1B7F79', boxSizing: 'border-box', zIndex: 6}} />
			) : null}
			{p.tabs ? (
				<div style={{position: 'absolute', left: 0, top: g.tabY, width: p.w, height: g.tabH, background: '#E4E1DC', borderTop: '2px solid #C9C4BC', boxSizing: 'border-box', zIndex: 7}}>
					<div style={{position: 'absolute', left: 18, top: 0, fontSize: 38, lineHeight: `${g.tabH - 4}px`, color: '#444', fontWeight: 700}}>+</div>
					{p.tabs.map((t, i) => {
						const on = i === p.active;
						return (
							<div
								key={i}
								style={{
									position: 'absolute',
									left: g.tabs[i].x + (t.dx ?? 0),
									top: (t.dy ?? 0) + (on ? 0 : 4),
									width: g.tabs[i].w,
									height: g.tabH - (on ? 4 : 10),
									boxSizing: 'border-box',
									background: on ? 'white' : (t.color ? `color-mix(in srgb, ${t.color} 55%, white)` : '#F3F1EE'),
									borderBottom: `7px solid ${t.color ?? (on ? '#777' : '#CFCAC2')}`,
									borderLeft: '1px solid #C9C4BC',
									borderRight: '1px solid #C9C4BC',
									borderRadius: '0 0 8px 8px',
									fontSize: g.tabFs,
									fontWeight: 700,
									color: on ? colors.ink : '#3E3A34',
									display: 'flex',
									alignItems: 'center',
									justifyContent: 'center',
									whiteSpace: 'nowrap',
									overflow: 'hidden',
									boxShadow: t.glow ? `0 0 0 ${6 * t.glow}px #F2B705` : t.dy ? '0 8px 14px rgba(0,0,0,0.35)' : 'none',
									zIndex: t.dy ? 9 : 8,
								}}
							>
								<span style={{background: t.editing ? '#A9CBF2' : 'transparent'}}>{t.name}</span>
							</div>
						);
					})}
				</div>
			) : null}
			{p.children}
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* data                                                                */
/* ------------------------------------------------------------------ */

const S: [string, string, number, number, string, string][] = [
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
/** The Sales sheet (rows 1-13, columns A-G). */
export const salesCells = (): Cells => {
	const c: Cells = {A1: 'Date', B1: 'Crop', C1: 'Kg', D1: 'Price', E1: 'Total', F1: 'Buyer', G1: 'Paid'};
	S.forEach(([d, crop, kg, p, who, paid], i) => {
		const r = i + 2;
		Object.assign(c, {[`A${r}`]: d, [`B${r}`]: crop, [`C${r}`]: kg, [`D${r}`]: p, [`E${r}`]: kg * p, [`F${r}`]: who, [`G${r}`]: paid});
	});
	return c;
};
export const PRICES: [string, number][] = [['Maize', 45], ['Beans', 130], ['Tomatoes', 55], ['Cassava', 30], ['Groundnuts', 150]];
export const priceCells = (): Cells => {
	const c: Cells = {A1: 'Crop', B1: 'Price per kg'};
	PRICES.forEach(([n, p], i) => Object.assign(c, {[`A${i + 2}`]: n, [`B${i + 2}`]: p}));
	return c;
};

/* ------------------------------------------------------------------ */
/* dialog parts                                                        */
/* ------------------------------------------------------------------ */

export const Check: React.FC<{on: number; size?: number}> = ({on, size = 38}) => (
	<div
		style={{
			width: size,
			height: size,
			borderRadius: 7,
			border: `3px solid ${on > 0 ? '#3584E4' : '#8A8577'}`,
			background: on > 0 ? '#3584E4' : 'white',
			color: 'white',
			fontSize: size * 0.8,
			fontWeight: 900,
			lineHeight: `${size - 6}px`,
			textAlign: 'center',
			boxSizing: 'border-box',
			flexShrink: 0,
		}}
	>
		<span style={{display: 'inline-block', transform: `scale(${on})`}}>✓</span>
	</div>
);

/** One row of a dialog: a label and a box (or a tick box) in big letters. */
export const DlgRow: React.FC<{y: number; label: string; labelW?: number; value?: string; w?: number; select?: boolean; check?: number; mono?: boolean; hot?: number; fs?: number; x?: number}> = ({
	y,
	label,
	labelW = 170,
	value = '',
	w = 480,
	select,
	check,
	mono: isMono,
	hot = 0,
	fs = 31,
	x = 30,
}) => (
	<div style={{position: 'absolute', left: x, top: y, display: 'flex', alignItems: 'center', gap: 16, fontSize: fs, fontFamily: UI, color: '#222', whiteSpace: 'nowrap'}}>
		{check === undefined ? (
			<>
				{label ? <div style={{width: labelW}}>{label}</div> : null}
				<div
					style={{
						width: w,
						height: fs + 25,
						lineHeight: `${fs + 19}px`,
						boxSizing: 'border-box',
						background: 'white',
						border: '3px solid #A9A49B',
						borderRadius: 8,
						padding: '0 14px',
						fontWeight: 700,
						fontFamily: isMono ? mono : UI,
						color: BLUE,
						display: 'flex',
						justifyContent: 'space-between',
						boxShadow: hot > 0 ? `0 0 0 ${6 * hot}px #F2B705` : 'none',
						overflow: 'hidden',
					}}
				>
					<span>{value}</span>
					{select ? <span style={{color: '#666', fontSize: fs * 0.7}}>▼</span> : null}
				</div>
			</>
		) : (
			<>
				<Check on={check} />
				<div style={{fontWeight: 700, padding: '2px 8px', borderRadius: 8, boxShadow: hot > 0 ? `0 0 0 ${6 * hot}px #F2B705` : 'none'}}>{label}</div>
			</>
		)}
	</div>
);

/** A short glow just after frame `at`. */
export const flash = (f: number, at: number, len = 34) => interpolate(f, [at, at + 6, at + len - 8, at + len], [0, 1, 1, 0], clamp);

export const Panel: React.FC<{x: number; y: number; w: number; h: number; o?: number; s?: number; border?: string; bg?: string; children?: React.ReactNode}> = ({x, y, w, h, o = 1, s = 1, border = colors.line, bg = 'white', children}) => (
	<div
		style={{
			position: 'absolute',
			left: x,
			top: y,
			width: w,
			height: h,
			boxSizing: 'border-box',
			background: bg,
			border: `5px solid ${border}`,
			borderRadius: 28,
			opacity: o,
			transform: `scale(${s})`,
			overflow: 'hidden',
			zIndex: 20,
		}}
	>
		{children}
	</div>
);

/* ------------------------------------------------------------------ */
/* Hook: messy page and tick-box form                                  */
/* ------------------------------------------------------------------ */

const PaperVsForm: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = makeHookCue(lesson)(beats);
	const words: [string, number, number, number, number, string, string][] = [
		['maize', 44, 90, -7, 56, HAND, '#26418F'],
		['Maize', 150, 164, 5, 64, HAND, '#1E1E1E'],
		['MAIZE', 40, 244, -4, 58, UI, '#8A2F2F'],
		['mahindi', 90, 326, 6, 66, HAND, '#26418F'],
	];
	const at = [c('maize'), c('Maize'), c('MAIZE'), c('mahindi')];
	const formAt = c('Give them three');
	const ticks = c('only three');
	return (
		<div style={{position: 'relative', width: 760, height: 460}}>
			<div
				style={{
					position: 'absolute',
					left: 10,
					top: 10,
					width: 350,
					height: 430,
					background: '#FFFEF6',
					borderRadius: 8,
					boxShadow: '0 12px 26px rgba(0,0,0,0.2)',
					transform: `rotate(-3deg) scale(${pop(f, fps, 2)})`,
					backgroundImage: 'repeating-linear-gradient(transparent 0 66px, #C9DCEB 66px 69px)',
				}}
			>
				<div style={{padding: '12px 22px', fontSize: 34, fontWeight: 800, color: colors.muted}}>Crop?</div>
				{words.map(([w, x, y, rot, fs, ff, col], i) => (
					<div key={w} style={{position: 'absolute', left: x, top: y, fontSize: fs, fontFamily: ff, color: col, fontStyle: 'italic', transform: `rotate(${rot}deg)`, clipPath: `inset(-20% ${100 - 100 * appear(f, at[i], 14)}% -20% -5%)`}}>
						{w}
					</div>
				))}
			</div>
			<div
				style={{
					position: 'absolute',
					left: 410,
					top: 40,
					width: 330,
					height: 380,
					background: 'white',
					border: `5px solid ${colors.good}`,
					borderRadius: 22,
					opacity: appear(f, formAt),
					transform: `translateX(${(1 - appear(f, formAt)) * 60}px)`,
				}}
			>
				<div style={{padding: '18px 26px 6px', fontSize: 38, fontWeight: 800}}>Crop</div>
				{['Maize', 'Beans', 'Tomatoes'].map((t, i) => (
					<div key={t} style={{display: 'flex', alignItems: 'center', gap: 18, padding: '18px 26px', fontSize: 42, fontWeight: 700, color: BROWN}}>
						<Check on={i === 0 ? pop(f, fps, ticks) : 0} size={52} />
						{t}
					</div>
				))}
			</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* CropDropDown                                                        */
/* ------------------------------------------------------------------ */

const SALES_COLS: [string, number][] = [['A', 190], ['B', 230], ['C', 110], ['D', 130], ['E', 130], ['F', 270], ['G', 110]];
const STD_TABS: TabSpec[] = [
	{name: 'Sales', color: TAB_COLORS.green},
	{name: 'Prices', color: TAB_COLORS.orange},
	{name: 'Summary', color: TAB_COLORS.blue},
];
const cropCue = makeCue(lesson, '3-13/CropDropDown');

const CropDropDown: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = cropCue(beats, beat);
	const cells = salesCells();
	const base = {w: 1700, h: 606, title: 'market-sales.ods — LibreOffice Calc', menu: true, cols: SALES_COLS, rowH: 46, tabs: STD_TABS};
	if (beat === 0) {
		const opts = {...base, rows: [1, 2, 3, 4, 5, 6, 7, 8]};
		const g = calcGeom(opts);
		const tSel = c('B two');
		const tData = c('Choose Data');
		const tVal = c('Validity');
		const tAllow = c('Cell range');
		const tSrc = c('The source');
		const tSrcEnd = c('Prices tab', true);
		const tTick = c('Show selection');
		const row = Math.min(8, Math.max(2, Math.round(kf(f, [[tSel, 2], [tSel + 24, 8]]))));
		const items = ['Sort...', 'AutoFilter', 'Pivot Table ›', '-', 'Validity...', 'Subtotals...'];
		const mx = g.menuX.Data - 10;
		const my = g.menuY + 42;
		const dlg = spring({frame: f - tVal - 16, fps, config: {damping: 16}});
		const menuOn = f > tData + 8 && f < tVal + 16;
		const B2 = g.rect('B2');
		const B8 = g.rect('B8');
		const dx = 890;
		const cur = glide(f, [
			[tSel - 10, B2.cx, B2.cy + 6],
			[tSel, B2.cx, B2.cy + 6],
			[tSel + 24, B2.cx, B8.cy],
			[tData + 4, mx + 40, g.menuY + 24],
			[tVal, mx + 90, my + menuRowY(items, 4)],
			[tVal + 20, mx + 90, my + menuRowY(items, 4)],
			[tTick - 12, dx + 50, 400],
			[tTick + 6, dx + 50, 352],
		]);
		return (
			<div style={{position: 'relative', width: 1700, height: 640}}>
				<CalcWindow {...opts} cells={cells} active={0} range={f >= tSel - 4 ? ['B2', `B${row}`] : undefined} name={f > tSel + 22 ? 'B2:B50' : 'B2'} formula="Maize" menuHot={menuOn ? 'Data' : undefined}>
					{f > tSel + 22 ? (
						<div style={{position: 'absolute', left: B8.cx - 22, top: B8.b - 18, fontSize: 40, fontWeight: 900, color: '#3584E4', zIndex: 8, transform: `translateY(${Math.sin(f / 6) * 4}px)`}}>↓</div>
					) : null}
				</CalcWindow>
				{menuOn ? <Menu x={mx} y={my} items={items} active={f > tVal - 8 ? 4 : -1} w={300} /> : null}
				{f > tVal + 14 ? (
					<Dialog x={dx} y={86} w={770} h={400} title="Validity" scale={0.85 + 0.15 * dlg} opacity={Math.min(1, dlg)}>
						<div style={{display: 'flex', gap: 34, padding: '10px 32px', fontSize: 27, fontWeight: 700, borderBottom: '2px solid #D5D0C8'}}>
							<span style={{color: '#1B6ACB', borderBottom: '5px solid #3584E4'}}>Criteria</span>
							<span style={{color: '#666'}}>Input Help</span>
							<span style={{color: '#666'}}>Error Alert</span>
						</div>
						<DlgRow y={76} label="Allow:" value={f > tAllow - 4 ? 'Cell range' : 'All values'} select hot={flash(f, tAllow - 4)} w={530} />
						<DlgRow y={152} label="Source:" value={typed('$Prices.$A$2:$A$6', f, tSrc, tSrcEnd)} mono hot={flash(f, tSrc, tSrcEnd - tSrc + 20)} w={530} />
						<DlgRow y={228} label="Show selection list" check={pop(f, fps, tTick + 6)} hot={flash(f, tTick + 4)} />
						<div style={{position: 'absolute', right: 26, bottom: 20}}>
							<Btn label="OK" primary />
						</div>
					</Dialog>
				) : null}
				{/* what the source means */}
				<div style={{position: 'absolute', left: dx, top: 506, width: 770, height: 128, background: '#FDF1E1', border: `5px solid ${TAB_COLORS.orange}`, borderRadius: 20, boxSizing: 'border-box', padding: '10px 18px', opacity: appear(f, tSrc + 14), zIndex: 46}}>
					<div style={{fontSize: 28, fontWeight: 800, color: colors.ink}}>Prices tab, A2 to A6</div>
					<div style={{display: 'flex', gap: 10, marginTop: 8}}>
						{PRICES.map(([n], i) => (
							<div key={n} style={{fontSize: 27, fontWeight: 800, color: BROWN, background: 'white', borderRadius: 10, padding: '6px 12px', transform: `scale(${pop(f, fps, tSrc + 20 + i * 6)})`}}>
								{n}
							</div>
						))}
					</div>
				</div>
				<Cursor x={cur.x} y={cur.y} />
				<Ripple x={cur.x} y={cur.y} f={f} at={[tData + 5, tVal + 6, tTick + 6]} />
			</div>
		);
	}
	const opts = {...base, rows: [1, 11, 12, 13, 14, 15, 16, 17]};
	const g = calcGeom(opts);
	const B14 = g.rect('B14');
	const B15 = g.rect('B15');
	const crops = PRICES.map(([n]) => n);
	if (beat === 1) {
		const tClick = c('Click a cell');
		const tArrow = c('A small arrow');
		const tPick = c('Pick a crop');
		const tDone = c('from the list', true);
		const tNo = c('No typing');
		const open = f > tPick - 6 && f < tDone + 6;
		const hi = f > tPick + 20 ? 1 : 0;
		if (f > tDone) cells.B14 = {v: 'Beans', ring: flash(f, tDone, 40)};
		const itemY = (i: number) => B14.b + 6 + i * 42 + 21;
		const cur = glide(f, [
			[tClick, 900, 520],
			[tClick + 14, B14.cx, B14.cy],
			[tArrow + 10, B14.cx, B14.cy],
			[tPick - 8, B14.r + 22, B14.cy + 4],
			[tPick + 6, B14.r + 22, B14.cy + 4],
			[tDone - 14, B14.cx, itemY(1)],
			[tDone + 14, B14.cx, itemY(1)],
			[tDone + 40, B14.cx + 420, itemY(2)],
		]);
		return (
			<div style={{position: 'relative', width: 1700, height: 640}}>
				<CalcWindow {...opts} cells={cells} active={0} sel={f > tClick + 14 ? 'B14' : 'A13'} formula={f > tDone ? 'Beans' : ''} />
				{f > tArrow ? (
					<div style={{position: 'absolute', left: B14.r + 2, top: B14.y, width: 44, height: 46, background: '#F0EEEC', border: '2px solid #8A8577', borderRadius: 4, textAlign: 'center', fontSize: 26, lineHeight: '42px', transform: `scale(${pop(f, fps, tArrow)})`, boxShadow: flash(f, tArrow, 50) ? `0 0 0 ${8 * flash(f, tArrow, 50)}px #F2B705` : 'none', zIndex: 9, boxSizing: 'border-box'}}>▼</div>
				) : null}
				{open ? (
					<div style={{position: 'absolute', left: B14.x, top: B14.b, width: B14.w + 46, background: 'white', border: '2px solid #8A8577', boxShadow: '0 10px 22px rgba(0,0,0,0.3)', padding: '4px 0', boxSizing: 'border-box', zIndex: 10}}>
						{crops.map((n, i) => (
							<div key={n} style={{height: 42, lineHeight: '42px', padding: '0 12px', fontSize: 31, fontWeight: 700, fontFamily: UI, background: i === hi && f > tPick + 14 ? '#3584E4' : 'white', color: i === hi && f > tPick + 14 ? 'white' : BROWN}}>{n}</div>
						))}
					</div>
				) : null}
				<Panel x={1000} y={356} w={640} h={230} o={appear(f, tDone)} s={0.9 + 0.1 * pop(f, fps, tDone)} border={colors.good}>
					<div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-around', height: '100%', textAlign: 'center', fontSize: 38, fontWeight: 800}}>
						<div>
							<div style={{fontSize: 84}}>🖱️</div>
							<span style={{color: colors.good}}>pick ✓</span>
						</div>
						<div style={{opacity: appear(f, tNo), position: 'relative'}}>
							<div style={{fontSize: 84}}>⌨️</div>
							<div style={{position: 'absolute', left: 0, right: 0, top: 52, height: 10, borderRadius: 5, background: colors.bad, transform: `rotate(-18deg) scaleX(${appear(f, tNo + 6)})`}} />
							<span style={{color: colors.bad}}>no typing</span>
						</div>
					</div>
				</Panel>
				<Cursor x={cur.x} y={cur.y} />
				<Ripple x={cur.x} y={cur.y} f={f} at={[tClick + 14, tPick - 7, tDone - 6]} />
			</div>
		);
	}
	const tType = c('Type mahindi');
	const tEnter = c('press Enter');
	const tRef = c('refuses');
	const tMsg = c('Choose a crop');
	const out = kf(f, [[tMsg + 30, 0], [tMsg + 58, 1]]);
	cells.B14 = 'Beans';
	cells.B15 = {v: out > 0 ? '' : typed('mahindi', f, tType + 8, tEnter - 4), color: colors.ink, bg: f > tRef ? `rgba(192,57,43,${0.22 * (1 - out)})` : undefined};
	const s = spring({frame: f - tRef, fps, config: {damping: 12}});
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			<CalcWindow {...opts} cells={cells} active={0} sel="B15" formula={out > 0 ? '' : typed('mahindi', f, tType + 8, tEnter - 4)} />
			{out > 0 && out < 1 ? (
				<div style={{position: 'absolute', left: B15.x + 12 + out * 330, top: B15.y - Math.sin(out * Math.PI) * 120 + out * 160, fontSize: 38, fontWeight: 800, color: colors.bad, opacity: 1 - out * out, transform: `rotate(${out * 50}deg)`, zIndex: 30}}>mahindi</div>
			) : null}
			<Mark x={B15.r + 44} y={B15.cy} ok={false} s={pop(f, fps, tRef + 4)} size={64} />
			<KeyCombo keys={['Enter ↵']} f={f} at={tEnter} hold={26} x={B15.r + 90} y={B15.y - 30} size={40} />
			{f > tRef ? (
				<Dialog x={850} y={150} w={780} h={330} title="Crop" scale={0.6 + 0.4 * s} opacity={Math.min(1, s)}>
					<div style={{position: 'absolute', left: 36, top: 54, fontSize: 120, transform: `scale(${1 + 0.06 * Math.sin(f / 5)})`}}>🛑</div>
					<div style={{position: 'absolute', left: 210, top: 62, width: 540, fontSize: 46, lineHeight: 1.25, fontWeight: 800, color: colors.ink, opacity: appear(f, tMsg - 6)}}>Choose a crop from the list.</div>
					<div style={{position: 'absolute', right: 30, bottom: 24}}>
						<Btn label="OK" primary />
					</div>
				</Dialog>
			) : null}
			<div style={{position: 'absolute', left: 850, top: 500, width: 780, textAlign: 'center', fontSize: 38, fontWeight: 800, color: 'white', background: colors.bad, borderRadius: 16, padding: '6px 0', opacity: appear(f, tMsg + 40), zIndex: 46}}>The wrong word stays out ✗</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* KgGate                                                              */
/* ------------------------------------------------------------------ */

const kgCue = makeCue(lesson, '3-13/KgGate');

const KgGate: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = kgCue(beats, beat);
	const t0 = c('A number rule');
	const tWhole = c('whole numbers');
	const tMin = c('from one');
	const tMax = c('one thousand');
	const tries = [
		{v: '0', at: c('Zero'), end: c('Zero is refused', true), ok: false, why: 'too small'},
		{v: '12.5', at: c('Twelve'), end: c('Twelve point five is refused', true), ok: false, why: 'not whole'},
		{v: '25', at: c('Twenty-five'), end: c('accepted', true), ok: true, why: 'whole, 1 to 1000'},
	];
	const GX = 1240;
	const Y = 230;
	const lift = kf(f, [[tries[2].at + 4, 0], [tries[2].at + 18, 1]]);
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			<Dialog x={0} y={40} w={620} h={420} title="Validity: C2:C50" opacity={appear(f, t0)}>
				<DlgRow y={34} label="Allow:" value={f > tWhole ? 'Whole Numbers' : 'All values'} select w={390} hot={flash(f, tWhole)} />
				<DlgRow y={120} label="Data:" value="valid range" select w={390} />
				<DlgRow y={206} label="Minimum:" value={f > tMin + 8 ? '1' : ''} w={390} hot={flash(f, tMin + 6)} />
				<DlgRow y={292} label="Maximum:" value={f > tMax ? '1000' : ''} w={390} hot={flash(f, tMax)} />
			</Dialog>
			{/* road to the cell */}
			<div style={{position: 'absolute', left: 690, top: Y + 62, width: 830, height: 12, borderRadius: 6, background: '#D8CDB6'}} />
			{/* gate */}
			<div style={{position: 'absolute', left: GX - 12, top: Y - 130, width: 24, height: 200, background: colors.ink, borderRadius: 8}} />
			<div style={{position: 'absolute', left: GX - 100, top: Y - 176, width: 200, textAlign: 'center', fontSize: 34, fontWeight: 800, color: colors.ink}}>1 to 1000</div>
			<div
				style={{
					position: 'absolute',
					left: GX - 15,
					top: Y - 104,
					width: 30,
					height: 160,
					borderRadius: 8,
					transformOrigin: '50% 0%',
					transform: `rotate(${-lift * 90}deg)`,
					background: 'repeating-linear-gradient(180deg, #C0392B 0 26px, white 26px 52px)',
					border: '3px solid #8E2A1F',
					zIndex: 4,
					boxSizing: 'border-box',
				}}
			/>
			{/* the Kg cell */}
			<div style={{position: 'absolute', left: 1430, top: Y - 116, width: 230, textAlign: 'center', fontSize: 34, fontWeight: 800, color: colors.muted}}>Kg · C14</div>
			<div style={{position: 'absolute', left: 1430, top: Y - 66, width: 230, height: 120, border: `6px solid ${f > tries[2].end - 6 ? colors.good : '#1B7F79'}`, background: 'white', borderRadius: 8, boxSizing: 'border-box'}} />
			{tries.map((t, i) => {
				const hit = t.at + 20;
				let x: number;
				let y = Y;
				let rot = 0;
				let o = appear(f, t.at - 8, 8);
				if (t.ok) x = kf(f, [[t.at - 6, 780], [hit + 26, 1545]]);
				else {
					x = kf(f, [[t.at - 6, 780], [hit, GX - 86]]);
					const b = kf(f, [[hit, 0], [hit + 26, 1]]);
					x -= b * 230;
					y = Y - Math.sin(b * Math.PI) * 90 + b * b * 150;
					rot = -b * 40;
					o *= 1 - appear(f, hit + 20, 10);
				}
				if (f < t.at - 8) return null;
				return (
					<div key={t.v} style={{position: 'absolute', left: x - 90, top: y - 55, width: 180, height: 100, textAlign: 'center', fontSize: 80, lineHeight: '100px', fontWeight: 800, color: BLUE, opacity: o, transform: `rotate(${rot}deg)`, zIndex: 6}}>
						{t.v}
					</div>
				);
			})}
			{/* results */}
			{tries.map((t, i) => {
				const at = t.at + 26;
				return (
					<div
						key={t.v}
						style={{
							position: 'absolute',
							left: 690 + i * 336,
							top: 420,
							width: 316,
							height: 170,
							boxSizing: 'border-box',
							borderRadius: 24,
							background: 'white',
							border: `5px solid ${t.ok ? colors.good : colors.bad}`,
							textAlign: 'center',
							transform: `scale(${pop(f, fps, at)})`,
						}}
					>
						<div style={{fontSize: 68, fontWeight: 800, color: BLUE}}>
							{t.v} <span style={{color: t.ok ? colors.good : colors.bad}}>{t.ok ? '✓' : '✗'}</span>
						</div>
						<div style={{fontSize: 34, fontWeight: 700, color: colors.muted}}>{t.why}</div>
					</div>
				);
			})}
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* PaidColours                                                         */
/* ------------------------------------------------------------------ */

const paidCue = makeCue(lesson, '3-13/PaidColours');

const PaidColours: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = paidCue(beats, beat);
	const tFmt = c('Format');
	const tCond = c('Conditional');
	const tCon2 = c('Condition.');
	const tVal = c('Cell value');
	const tEq = c('is equal');
	const tNo = c('No, in quotes');
	const tBad = c('Style: Bad');
	const tRed = c('The three unpaid');
	const tPaid = c('When one is paid');
	const tAway = c('goes away');
	const cells = salesCells();
	const red = [4, 8, 12];
	red.forEach((r, i) => {
		const on = appear(f, tRed + i * 10, 8) * (r === 4 ? 1 - appear(f, tAway - 14, 14) : 1);
		const yes = r === 4 && f > tPaid + 14;
		cells[`G${r}`] = {v: yes ? 'Yes' : 'No', bg: `rgba(255,150,150,${on * 0.75})`, color: on > 0.5 ? '#B00000' : BROWN, bold: on > 0.5};
	});
	const opts = {w: 960, h: 640, cols: [['A', 170], ['B', 150], ['C', 70], ['D', 90], ['E', 95], ['F', 225], ['G', 100]] as [string, number][], rows: Array.from({length: 13}, (_, i) => i + 1), rowH: 38, tabs: STD_TABS};
	const g = calcGeom(opts);
	const crumbs: [string, number][] = [['Format', tFmt], ['Conditional', tCond], ['Condition...', tCon2]];
	const left = f > tAway ? 2 : 3;
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			<CalcWindow {...opts} fs={27} cells={cells} active={0} range={f < tRed ? ['G2', 'G13'] : undefined} name={f > tPaid ? 'G4' : 'G2:G50'} sel={f > tPaid ? 'G4' : undefined} formula={f > tPaid + 14 ? 'Yes' : f > tPaid ? 'No' : 'Yes'}>
				{red.map((r, i) => {
					const q = g.rect(`G${r}`);
					const o = appear(f, tRed + i * 10) * (r === 4 ? 1 - appear(f, tAway - 14) : 1);
					return <div key={r} style={{position: 'absolute', left: q.x - 6, top: q.y - 4, width: q.w + 12, height: q.h + 8, border: `5px solid ${colors.bad}`, borderRadius: 12, boxSizing: 'border-box', opacity: o, transform: `scale(${1.5 - 0.5 * o})`, zIndex: 9}} />;
				})}
			</CalcWindow>
			<div style={{position: 'absolute', left: 1000, top: 0, display: 'flex', alignItems: 'center', gap: 10}}>
				{crumbs.map(([t, at], i) => (
					<React.Fragment key={t}>
						{i ? <span style={{fontSize: 34, fontWeight: 800, color: colors.muted, opacity: appear(f, at)}}>›</span> : null}
						<div style={{background: '#3584E4', color: 'white', borderRadius: 10, padding: '8px 18px', fontSize: 34, fontWeight: 700, transform: `scale(${pop(f, fps, at)})`}}>{t}</div>
					</React.Fragment>
				))}
			</div>
			<Dialog x={1000} y={90} w={700} h={320} title="Conditional Formatting for G2:G50" opacity={appear(f, tCon2 + 8)}>
				<DlgRow y={26} label="" value={f > tVal ? 'Cell value' : ''} select w={260} hot={flash(f, tVal, 26)} />
				<DlgRow x={306} y={26} label="" value={f > tEq ? 'is equal to' : ''} select w={280} hot={flash(f, tEq, 26)} />
				<DlgRow y={106} label="" value={typed('"No"', f, tNo, tNo + 14)} mono w={260} hot={flash(f, tNo, 44)} />
				<DlgRow y={190} label="Apply Style:" value={f > tBad + 10 ? 'Bad' : ''} select w={240} hot={flash(f, tBad)} />
				<div style={{position: 'absolute', left: 478, top: 190, width: 170, height: 56, borderRadius: 8, background: '#FFC7C7', color: '#B00000', fontWeight: 800, fontSize: 32, textAlign: 'center', lineHeight: '56px', opacity: appear(f, tBad + 10)}}>No</div>
			</Dialog>
			<Panel x={1000} y={440} w={700} h={190} o={appear(f, tRed + 24)} border={f > tAway ? colors.good : colors.bad}>
				<div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 34, height: '100%'}}>
					<div style={{fontSize: 110, fontWeight: 800, color: BLUE, transform: `scale(${f > tAway ? pop(f, fps, tAway) : 1})`}}>{left}</div>
					<div style={{fontSize: 44, fontWeight: 800, lineHeight: 1.2}}>
						sales not paid
						<div style={{color: colors.good, fontSize: 36, opacity: appear(f, tAway)}}>G4 is paid: no more red</div>
					</div>
				</div>
			</Panel>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* PasteAround                                                         */
/* ------------------------------------------------------------------ */

const pasteCue = makeCue(lesson, '3-13/PasteAround');

const PasteAround: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = pasteCue(beats, beat);
	const tCopy = c('copies');
	const tPaste = c('pastes');
	const tSkip = c('the rule is skipped');
	const tSign = c('Spreadsheet rules');
	const tDoor = c('polite signs');
	const tDb = c('A database');
	const tCheck = c('checks every');
	const fly = kf(f, [[tPaste, 0], [tPaste + 30, 1]]);
	const wx = interpolate(fly, [0, 0.5, 1], [60, 440, 250]);
	const wy = interpolate(fly, [0, 0.5, 1], [96, 210, 372]);
	const walk = kf(f, [[tDoor + 8, 0], [tDoor + 50, 1]]);
	// sacks for the store keeper: two good, one bad
	const sacks = [
		{ok: true, t: 'Maize'},
		{ok: false, t: 'mahindi'},
		{ok: true, t: 'Beans'},
	];
	const cap = (txt: string, at: number, col: string) => (
		<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 76, lineHeight: '76px', background: col, color: 'white', textAlign: 'center', fontSize: 37, fontWeight: 800, opacity: appear(f, at)}}>{txt}</div>
	);
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			{/* 1: paste */}
			<Panel x={0} y={10} w={545} h={610} border={colors.bad}>
				<div style={{position: 'absolute', left: 36, top: 24, fontSize: 32, fontWeight: 800, color: colors.muted}}>Any cell (L1)</div>
				<div style={{position: 'absolute', left: 36, top: 72, width: 230, height: 70, border: `4px ${f > tCopy ? 'dashed #3584E4' : 'solid #BBB'}`, fontSize: 42, fontWeight: 700, color: BROWN, lineHeight: '62px', paddingLeft: 16, boxSizing: 'border-box'}}>mahindi</div>
				<div style={{position: 'absolute', left: 36, top: 290, fontSize: 32, fontWeight: 800, color: colors.muted}}>Crop, with a rule (B15)</div>
				<div style={{position: 'absolute', left: 36, top: 340, width: 400, height: 84, border: '5px solid #1B7F79', background: fly > 0.95 ? '#FBE0DC' : 'white', boxSizing: 'border-box'}} />
				<div style={{position: 'absolute', left: 436, top: 340, width: 56, height: 84, background: '#F0EEEC', border: '2px solid #8A8577', textAlign: 'center', lineHeight: '80px', fontSize: 30, boxSizing: 'border-box'}}>▼</div>
				<div style={{position: 'absolute', left: 60, top: 180, fontSize: 84, transform: `rotate(${f > tPaste + 12 ? -8 : 0}deg)`}}>💂🏾</div>
				<div style={{position: 'absolute', left: 170, top: 208, fontSize: 32, fontWeight: 800, color: colors.ink, opacity: 1 - appear(f, tPaste - 4)}}>guards typing only</div>
				{f > tPaste - 2 ? <div style={{position: 'absolute', left: wx - 24, top: wy - 26 + (fly >= 1 ? 6 : 0), fontSize: 46, fontWeight: 800, color: colors.bad, zIndex: 9}}>mahindi</div> : null}
				<KeyCombo keys={['Ctrl', 'C']} f={f} at={tCopy} hold={Math.max(26, tPaste - tCopy - 16)} x={290} y={62} size={34} />
				<KeyCombo keys={['Ctrl', 'V']} f={f} at={tPaste} hold={40} x={290} y={440} size={34} />
				<Mark x={90} y={478} ok={false} s={pop(f, fps, tSkip + 8)} size={76} />
				{cap('Paste skips the rule', tSkip, colors.bad)}
			</Panel>
			{/* 2: polite sign */}
			<Panel x={577} y={10} w={545} h={610} o={0.16 + 0.84 * appear(f, tSign)} border={'#D98E04'}>
				<div style={{position: 'absolute', left: 150, top: 40, width: 250, height: 440, background: '#A8713C', border: '10px solid #7A4A21', borderBottom: 'none', boxSizing: 'border-box', borderRadius: '10px 10px 0 0'}}>
					<div style={{position: 'absolute', right: 14, top: 230, width: 24, height: 24, borderRadius: 12, background: '#F2C94C'}} />
				</div>
				<div style={{position: 'absolute', left: 176, top: 90, width: 198, background: '#FFFDF0', border: '4px solid #7A4A21', textAlign: 'center', padding: '12px 4px', boxSizing: 'border-box', transform: `rotate(${-4 + 3 * Math.sin(f / 12)}deg) scale(${pop(f, fps, tDoor)})`, transformOrigin: '50% 0'}}>
					<div style={{fontSize: 46, fontWeight: 800, color: colors.ink}}>Please</div>
					<div style={{fontSize: 30, fontWeight: 700, color: colors.muted, lineHeight: 1.15}}>label your sacks</div>
				</div>
				<div style={{position: 'absolute', left: -120 + walk * 350, top: 360, fontSize: 110, opacity: 1 - kf(f, [[tDoor + 44, 0], [tDoor + 54, 1]])}}>🚶🏾</div>
				<div style={{position: 'absolute', left: 60, top: 480, right: 60, height: 8, background: '#7A4A21', borderRadius: 4}} />
				{cap('Spreadsheet: a sign', tDoor, '#B87503')}
			</Panel>
			{/* 3: the database */}
			<Panel x={1155} y={10} w={545} h={610} o={0.16 + 0.84 * appear(f, tDb)} border={colors.good}>
				<div style={{position: 'absolute', left: 0, right: 0, top: 24, textAlign: 'center', fontSize: 130, transform: `scale(${pop(f, fps, tDb)})`}}>🕵🏾</div>
				{sacks.map((s, i) => {
					const at = tDb + 10 + i * 14;
					const chk = tCheck + 4 + i * 12;
					const away = s.ok ? 0 : kf(f, [[chk + 8, 0], [chk + 30, 1]]);
					return (
						<div key={s.t} style={{position: 'absolute', left: 14 + i * 172, top: 230 + away * 20, width: 165, textAlign: 'center', opacity: appear(f, at)}}>
							<div style={{fontSize: 100, opacity: 1 - away * 0.6}}>🌾</div>
							<div style={{fontSize: 34, fontWeight: 800, color: BROWN}}>{s.t}</div>
							<div style={{fontSize: 64, fontWeight: 900, color: s.ok ? colors.good : colors.bad, transform: `scale(${pop(f, fps, chk)})`}}>{s.ok ? '✓' : '✗'}</div>
						</div>
					);
				})}
				{cap('Database: checks every one', tCheck, colors.good)}
			</Panel>
		</div>
	);
};

export const visuals = {PaperVsForm, CropDropDown, KgGate, PaidColours, PasteAround};
