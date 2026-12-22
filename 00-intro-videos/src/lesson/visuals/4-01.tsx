import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import lesson from '../../lessons/4-01.json';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual, VisualProps} from '../registry';
import {Mark, TITLE_H, TitleBar, UI, kf} from './1-13';
import {HAND, Paper} from './3-01';

/*
 * Lesson 4.1 "Why databases?", plus the shared DATABASE toolkit for topic 4
 * (free for any later lesson, e.g. Storage and Big O, to import):
 *
 *   timeline(lesson, visual)(props)  -> {F, at, on}: one clock for the whole scene;
 *                                    at(beat, 'phrase') = frame that phrase is spoken
 *   DbTable + dbGeom   a database table. Rows can appear, slide, sort (slot), glow,
 *                      fade out (filter), be scanned; columns can glow; key columns
 *                      carry a gold (primary) or teal (foreign) key; type badges.
 *                      dbGeom gives the pixel box of any row, column or cell.
 *   SqlPanel, typeSql  SQL editor: coloured words, typing, highlighted parts
 *   DbWindow           a DB Browser for SQLite window (tabs, Write Changes button)
 *   Strings            glowing strings between rows (foreign keys)
 *   KeyIcon, TypeBadge, Tag, Note, ErrorBox, SheetMini, Laptop, Clerk
 *   MEMBERS, PAYMENTS  the 8 members and 15 payments of the class coop.db
 */

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const BLUE = '#1F5FA8';
export const BROWN = '#7A4A1E';
export const HOT = '#FFE08A';
export const GOLD = '#D39B12';
export const TEAL = '#1C7C84';
export const PAPER_PEN = ['#27408B', '#7A2E1D', '#1F2A24'];

/* ------------------------------------------------------------------ */
/* class data (coop.db)                                                */
/* ------------------------------------------------------------------ */

export type Row = Record<string, string | number>;
export const MEMBERS: Row[] = [
	['M001', 'Amina Okello', 'Riverside', '0700000101', '2024-01-15'],
	['M002', 'John Banda', 'Hillside', '0700000102', '2024-01-15'],
	['M003', 'Grace Mwangi', 'Valley', '0700000103', '2024-02-03'],
	['M004', 'Peter Phiri', 'Riverside', '0700000104', '2024-03-10'],
	['M005', 'Mary Achieng', 'Hillside', '0700000105', '2024-03-10'],
	['M006', 'Joseph Tembo', 'Valley', '0700000106', '2024-05-21'],
	['M007', 'Esther Njeri', 'Riverside', '0700000107', '2024-06-02'],
	['M008', 'Samuel Mensah', 'Hillside', '0700000108', '2024-08-19'],
].map(([member_no, full_name, village, phone, joined]) => ({member_no, full_name, village, phone, joined}));

export const PAYMENTS: Row[] = (
	[
		['M001', '2026-01-10', 500, 'cash'],
		['M002', '2026-01-12', 500, 'mobile money'],
		['M003', '2026-01-15', 300, 'cash'],
		['M004', '2026-02-05', 500, 'mobile money'],
		['M001', '2026-02-10', 500, 'cash'],
		['M005', '2026-02-20', 200, 'cash'],
		['M002', '2026-03-08', 500, 'mobile money'],
		['M006', '2026-03-15', 400, 'mobile money'],
		['M007', '2026-04-02', 300, 'cash'],
		['M001', '2026-04-11', 500, 'mobile money'],
		['M003', '2026-05-06', 300, 'cash'],
		['M004', '2026-06-18', 1000, 'mobile money'],
		['M007', '2026-07-01', 300, 'mobile money'],
		['M005', '2026-08-09', 200, 'cash'],
		['M002', '2026-09-14', 500, 'cash'],
	] as [string, string, number, string][]
).map(([member_no, paid_on, amount, method], i) => ({contribution_id: i + 1, member_no, paid_on, amount, method}));

/* ------------------------------------------------------------------ */
/* timing                                                              */
/* ------------------------------------------------------------------ */

type LessonLike = {scenes: {kind: string; visual?: string; picture?: {visual: string}; narration?: string; reveal?: string; beats?: {narration: string}[]}[]};
const spoken = (t: string) => t.replace(/\{[^|{}]*\|([^{}]*)\}/g, '$1');
const weight = (s: string) => [...s].reduce((n, ch) => n + 1 + ('.?!:'.includes(ch) ? 6 : ch === ',' ? 3 : 0), 0);
const fraction = (raw: string, phrase: string, end: boolean) => {
	const text = spoken(raw);
	const i = text.indexOf(phrase);
	if (i < 0) {
		console.error(`CUE MISS "${phrase}"`);
		return 0.5;
	}
	return weight(text.slice(0, i + (end ? phrase.length : 0))) / weight(text);
};

/**
 * One clock for a whole show scene, so things from earlier beats stay in place.
 * F counts from the start of the first beat; at(beat, phrase) is the F at which
 * the voice reaches that phrase (spoken form); on(a) eases 0..1 from frame a.
 */
export const timeline = (l: unknown, visual: string) => {
	const scene = (l as LessonLike).scenes.find((s) => s.visual === visual);
	return ({beat, beatFrame, beats}: Pick<VisualProps, 'beat' | 'beatFrame' | 'beats'>) => {
		const F = beatFrame + beats[beat].from - beats[0].from;
		const at = (b: number, phrase: string, end = false) => {
			const text = scene?.beats?.[b]?.narration ?? '';
			return beats[b].from - beats[0].from + 6 + fraction(text, phrase, end) * Math.max(60, beats[b].dur - 18);
		};
		return {F, at, on: (a: number, len = 12) => appear(F, a, len), start: (b: number) => beats[b].from - beats[0].from};
	};
};
/** The same for a hook picture. */
export const hookCue = (l: unknown) => (beats: {from: number; dur: number}[]) => {
	const text = (l as LessonLike).scenes[0].narration ?? '';
	return (phrase: string, end = false) => 20 + fraction(text, phrase, end) * Math.max(60, beats[0].dur - 65);
};
/** Frame at which a quiz picture may show the answer. */
export const quizRevealAt = (l: unknown, visual: string, dur: number, seconds = 5) => {
	const s = (l as LessonLike).scenes.find((x) => x.kind === 'quiz' && x.picture?.visual === visual);
	const q = weight(spoken(s?.narration ?? ''));
	const r = weight(spoken(s?.reveal ?? ''));
	return 31 + seconds * 30 + (q / (q + r)) * (dur - 81 - seconds * 30) + 14;
};

/* ------------------------------------------------------------------ */
/* small parts                                                         */
/* ------------------------------------------------------------------ */

export const KeyIcon: React.FC<{size?: number; color?: string; style?: React.CSSProperties}> = ({size = 34, color = GOLD, style}) => (
	<svg width={size} height={size} viewBox="0 0 48 48" style={{flexShrink: 0, display: 'block', ...style}}>
		<g transform="rotate(-45 24 24)" fill={color} stroke="rgba(0,0,0,0.28)" strokeWidth={1.5}>
			<path d="M20 20 H45 V28 H41 V34 H36 V28 H32 V32 H28 V28 H20 Z" />
			<path fillRule="evenodd" d="M12 13 a11 11 0 1 0 0.01 0 Z M11 19.5 a4.5 4.5 0 1 1 -0.01 0 Z" />
		</g>
	</svg>
);

const TYPE_COL: Record<string, string> = {TEXT: BROWN, INTEGER: BLUE, REAL: TEAL};
export const TypeBadge: React.FC<{type: string; size?: number; s?: number; style?: React.CSSProperties}> = ({type, size = 30, s = 1, style}) => (
	<div
		style={{
			display: 'inline-block',
			background: TYPE_COL[type.split(' ')[0]] ?? colors.muted,
			color: 'white',
			fontFamily: mono,
			fontWeight: 700,
			fontSize: size,
			lineHeight: 1.2,
			padding: `${size * 0.1}px ${size * 0.42}px`,
			borderRadius: size * 0.36,
			transform: `scale(${s})`,
			whiteSpace: 'nowrap',
			...style,
		}}
	>
		{type}
	</div>
);

/** Solid word chip. (x, y) is its left-middle or centre. */
export const Tag: React.FC<{x: number; y: number; s?: number; size?: number; bg?: string; color?: string; center?: boolean; mono?: boolean; children?: React.ReactNode}> = ({x, y, s = 1, size = 42, bg, color = 'white', center, mono: m, children}) => {
	const topic = useTopic();
	return (
		<div
			style={{
				position: 'absolute',
				left: x,
				top: y,
				transform: `translate(${center ? '-50%' : '0'}, -50%) scale(${s})`,
				transformOrigin: center ? 'center' : 'left center',
				background: bg ?? topic.accent,
				color,
				fontSize: size,
				fontWeight: 800,
				fontFamily: m ? mono : undefined,
				padding: `${size * 0.16}px ${size * 0.55}px`,
				borderRadius: size * 0.42,
				whiteSpace: 'nowrap',
				zIndex: 20,
				opacity: Math.min(1, Math.max(0, s * 2)),
			}}
		>
			{children}
		</div>
	);
};

/** White outlined card. */
export const Note: React.FC<{x: number; y: number; w: number; h?: number; s?: number; o?: number; border?: string; bg?: string; pad?: string; children?: React.ReactNode; style?: React.CSSProperties}> = ({x, y, w, h, s = 1, o, border, bg = 'white', pad = '14px 24px', children, style}) => {
	const topic = useTopic();
	return (
		<div
			style={{
				position: 'absolute',
				left: x,
				top: y,
				width: w,
				height: h,
				boxSizing: 'border-box',
				background: bg,
				border: `5px solid ${border ?? topic.accent}`,
				borderRadius: 24,
				padding: pad,
				transform: `scale(${s})`,
				opacity: o ?? Math.min(1, Math.max(0, s * 2)),
				...style,
			}}
		>
			{children}
		</div>
	);
};

/** The database's own error words, in a red box. */
export const ErrorBox: React.FC<{x: number; y: number; w: number; text: string; s?: number; size?: number}> = ({x, y, w, text, s = 1, size = 36}) => (
	<div
		style={{
			position: 'absolute',
			left: x,
			top: y,
			width: w,
			boxSizing: 'border-box',
			display: 'flex',
			alignItems: 'center',
			gap: 22,
			background: '#FDECEA',
			border: `5px solid ${colors.bad}`,
			borderRadius: 20,
			padding: '14px 24px',
			fontFamily: mono,
			fontSize: size,
			fontWeight: 700,
			lineHeight: 1.2,
			color: '#8E2217',
			transform: `scale(${s})`,
			opacity: Math.min(1, Math.max(0, s * 2)),
			zIndex: 30,
		}}
	>
		<span style={{fontSize: size * 1.5, lineHeight: 1, color: colors.bad}}>✗</span>
		<span>{text}</span>
	</div>
);

/** A clerk behind a desk. Drawn from the top of the head; about 260 x 300 at size 1. */
export const Clerk: React.FC<{x: number; y: number; size?: number; face?: string; sign?: string}> = ({x, y, size = 1, face = '👩🏾‍💼', sign = 'CLERK'}) => (
	<div style={{position: 'absolute', left: x, top: y, width: 260, height: 300, transform: `scale(${size})`, transformOrigin: 'left top'}}>
		<div style={{position: 'absolute', left: 0, width: 260, top: 0, textAlign: 'center', fontSize: 168, lineHeight: '190px'}}>{face}</div>
		<div style={{position: 'absolute', left: 0, top: 176, width: 260, height: 124, background: '#A87646', borderTop: '18px solid #8C5E33', borderRadius: 12, boxSizing: 'border-box', color: 'white', textAlign: 'center', fontSize: 38, fontWeight: 800, letterSpacing: 2, lineHeight: '98px'}}>
			{sign}
		</div>
	</div>
);

/** A laptop; children are drawn on its screen (w x h). */
export const Laptop: React.FC<{x: number; y: number; w: number; h: number; children?: React.ReactNode; o?: number; s?: number}> = ({x, y, w, h, children, o = 1, s = 1}) => (
	<div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, transform: `scale(${s})`}}>
		<div style={{width: w, height: h, boxSizing: 'border-box', border: '12px solid #3A413D', borderRadius: 18, background: 'white', position: 'relative', overflow: 'hidden'}}>{children}</div>
		<div style={{width: w + 40, marginLeft: -20, height: 22, background: '#A9B0AC', borderRadius: '4px 4px 20px 20px'}} />
	</div>
);

/** A plain spreadsheet: column letters, row numbers, any text in any cell. */
export const SheetMini: React.FC<{
	x?: number;
	y?: number;
	cols: number[];
	rows: (string | number)[][];
	rowH?: number;
	fs?: number;
	style?: (r: number, c: number) => React.CSSProperties | undefined;
	o?: number;
}> = ({x = 0, y = 0, cols, rows, rowH = 58, fs = 36, style, o = 1}) => {
	const hw = rowH * 0.9;
	const border = '2px solid #D9D5CC';
	return (
		<div style={{position: 'absolute', left: x, top: y, width: hw + cols.reduce((a, b) => a + b, 0), background: 'white', borderRadius: 12, overflow: 'hidden', boxShadow: '0 0 0 3px #BFBAAE, 0 12px 0 3px rgba(0,0,0,0.07)', fontFamily: UI, opacity: o}}>
			<div style={{display: 'flex', height: rowH * 0.75, background: '#E6E4DE', color: colors.muted, fontWeight: 700, fontSize: fs * 0.78}}>
				<div style={{width: hw}} />
				{cols.map((w, i) => (
					<div key={i} style={{width: w, textAlign: 'center', borderLeft: border, boxSizing: 'border-box', lineHeight: `${rowH * 0.75}px`}}>
						{String.fromCharCode(65 + i)}
					</div>
				))}
			</div>
			{rows.map((r, i) => (
				<div key={i} style={{display: 'flex', height: rowH, borderTop: border, boxSizing: 'border-box'}}>
					<div style={{width: hw, background: '#E6E4DE', textAlign: 'center', lineHeight: `${rowH}px`, color: colors.muted, fontWeight: 700, fontSize: fs * 0.78}}>{i + 1}</div>
					{cols.map((w, c) => {
						const v = r[c];
						const num = typeof v === 'number';
						return (
							<div
								key={c}
								style={{
									width: w,
									borderLeft: border,
									boxSizing: 'border-box',
									padding: '0 14px',
									lineHeight: `${rowH - 4}px`,
									fontSize: fs,
									fontWeight: i === 0 ? 800 : 700,
									color: num ? BLUE : i === 0 ? colors.ink : BROWN,
									textAlign: num ? 'right' : 'left',
									whiteSpace: 'nowrap',
									overflow: 'hidden',
									...style?.(i, c),
								}}
							>
								{v ?? ''}
							</div>
						);
					})}
				</div>
			))}
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* DbTable                                                             */
/* ------------------------------------------------------------------ */

export type DbCol = {k: string; w: number; label?: string; key?: 'pk' | 'fk'; type?: string; align?: 'l' | 'r'};
export type DbSpec = {
	x?: number;
	y?: number;
	/** table name, shown on a tab above the table */
	name?: string;
	cols: DbCol[];
	rowH?: number;
	fs?: number;
	/** height of the type-badge line under the headings (0 = no badges) */
	badgeH?: number;
	nameH?: number;
	headH?: number;
	/** letter size of the headings (default a little under fs) */
	headFs?: number;
};
export type Box = {x: number; y: number; w: number; h: number; cx: number; cy: number};
const box = (x: number, y: number, w: number, h: number): Box => ({x, y, w, h, cx: x + w / 2, cy: y + h / 2});

export const dbGeom = (s: DbSpec) => {
	const x = s.x ?? 0;
	const y = s.y ?? 0;
	const rowH = s.rowH ?? 62;
	const fs = s.fs ?? 36;
	const nameH = s.name ? s.nameH ?? 54 : 0;
	const headH = s.headH ?? rowH;
	const badgeH = s.badgeH ?? 0;
	const w = s.cols.reduce((n, c) => n + c.w, 0);
	const bodyY = y + nameH + headH + badgeH;
	const colBox = (k: string) => {
		let cx = x;
		for (const c of s.cols) {
			if (c.k === k) return {x: cx, w: c.w};
			cx += c.w;
		}
		return {x: cx, w: 0};
	};
	return {
		...s,
		x,
		y,
		w,
		rowH,
		fs,
		nameH,
		headH,
		badgeH,
		bodyY,
		top: y + nameH,
		/** full column, heading to the last of n rows */
		col: (k: string, n: number) => {
			const c = colBox(k);
			return box(c.x, y + nameH, c.w, headH + badgeH + n * rowH);
		},
		head: (k: string) => {
			const c = colBox(k);
			return box(c.x, y + nameH, c.w, headH);
		},
		row: (slot: number) => box(x, bodyY + slot * rowH, w, rowH),
		cell: (slot: number, k: string) => {
			const c = colBox(k);
			return box(c.x, bodyY + slot * rowH, c.w, rowH);
		},
		/** whole table with n rows, without the name tab */
		all: (n: number) => box(x, y + nameH, w, headH + badgeH + n * rowH),
	};
};
export type DbGeom = ReturnType<typeof dbGeom>;

export type RowState = {
	/** opacity */
	o?: number;
	/** 0..1 yellow glow */
	hot?: number;
	tint?: string;
	/** where the row sits; change it over time to sort or close gaps after a filter */
	slot?: number;
	dx?: number;
	dy?: number;
	rot?: number;
	z?: number;
};
export type CellState = {hot?: number; tint?: string; color?: string; o?: number; node?: React.ReactNode; scale?: number};

/** A database table. All 0..1 values may be animated. Numbers are blue on the right, text is brown. */
export const DbTable: React.FC<{
	g: DbGeom;
	rows: Row[];
	/** number of row places drawn (default: all rows) */
	slots?: number;
	row?: (i: number) => RowState | undefined;
	cell?: (i: number, k: string) => CellState | undefined;
	/** 0..1 glow of a whole column */
	colHot?: Record<string, number>;
	/** 0..1 opacity of each column (default 1) */
	colO?: Record<string, number>;
	/** 0..1 size of key icons and type badges (for popping in) */
	keyS?: number | Record<string, number>;
	badge?: (k: string) => {type?: string; s?: number; dy?: number} | undefined;
	nameHot?: number;
	/** row place being read now, e.g. 2.4, or undefined */
	scan?: number;
	scanColor?: string;
	o?: number;
}> = ({g, rows, slots, row, cell, colHot = {}, colO = {}, keyS = 1, badge, nameHot = 0, scan, scanColor, o = 1}) => {
	const topic = useTopic();
	const n = slots ?? rows.length;
	const a = g.all(n);
	const line = '#DCCFBA';
	return (
		<div style={{position: 'absolute', left: 0, top: 0, opacity: o, fontFamily: UI}}>
			{g.name ? (
				<div
					style={{
						position: 'absolute',
						left: g.x,
						top: g.y,
						height: g.nameH + 14,
						padding: '0 26px',
						borderRadius: '16px 16px 0 0',
						background: topic.accent,
						color: 'white',
						fontFamily: mono,
						fontWeight: 700,
						fontSize: Math.min(40, g.nameH * 0.72),
						lineHeight: `${g.nameH}px`,
						boxShadow: `0 0 0 ${nameHot * 10}px ${HOT}`,
						whiteSpace: 'nowrap',
					}}
				>
					{g.name}
				</div>
			) : null}
			<div style={{position: 'absolute', left: a.x, top: a.y, width: a.w, height: a.h, background: 'white', borderRadius: g.name ? '0 14px 14px 14px' : 14, boxShadow: `0 0 0 4px ${topic.accent}, 0 14px 0 4px rgba(0,0,0,0.07)`, overflow: 'hidden'}}>
				<div style={{height: g.headH + g.badgeH, background: topic.soft, borderBottom: `4px solid ${topic.accent}`, boxSizing: 'border-box'}} />
				{g.cols.map((c, i) => {
					const b = g.head(c.k);
					return (
						<React.Fragment key={c.k}>
							<div style={{position: 'absolute', left: b.x - a.x, top: 0, bottom: 0, width: b.w, background: HOT, opacity: (colHot[c.k] ?? 0) * 0.75}} />
							{i ? <div style={{position: 'absolute', left: b.x - a.x - 1, top: 0, bottom: 0, width: 2, background: line}} /> : null}
						</React.Fragment>
					);
				})}
			</div>
			{g.cols.map((c) => {
				const b = g.head(c.k);
				const bd = badge?.(c.k);
				const type = bd?.type ?? c.type;
				const ks = typeof keyS === 'number' ? keyS : keyS[c.k] ?? 1;
				return (
					<div key={c.k} style={{position: 'absolute', left: b.x, top: b.y, width: b.w, opacity: colO[c.k] ?? 1}}>
						<div style={{height: g.headH, display: 'flex', alignItems: 'center', gap: 8, padding: `0 ${g.fs * 0.35}px`, fontFamily: mono, fontWeight: 700, fontSize: g.headFs ?? g.fs * 0.92, color: colors.ink, whiteSpace: 'nowrap'}}>
							{c.key && ks > 0.01 ? <KeyIcon size={g.fs * 1.05} color={c.key === 'pk' ? GOLD : TEAL} style={{transform: `scale(${ks})`}} /> : null}
							{c.label ?? c.k}
						</div>
						{g.badgeH && type ? (
							<div style={{paddingLeft: g.fs * 0.35, transform: `translateY(${bd?.dy ?? 0}px)`, opacity: Math.min(1, (bd?.s ?? 1) * 1.6)}}>
								<TypeBadge type={type} size={Math.min(32, g.badgeH * 0.58)} s={bd?.s ?? 1} style={{transformOrigin: 'left center'}} />
							</div>
						) : null}
					</div>
				);
			})}
			{rows.map((r, i) => {
				const st = row?.(i) ?? {};
				const op = st.o ?? 1;
				if (op <= 0.01) return null;
				const b = g.row(st.slot ?? i);
				return (
					<div
						key={i}
						style={{
							position: 'absolute',
							left: b.x,
							top: b.y,
							width: b.w,
							height: b.h,
							display: 'flex',
							opacity: op,
							zIndex: st.z,
							transform: `translate(${st.dx ?? 0}px, ${st.dy ?? 0}px) rotate(${st.rot ?? 0}deg)`,
							borderBottom: `2px solid ${line}`,
							boxSizing: 'border-box',
							background: st.dx || st.dy || st.z ? 'white' : undefined,
						}}
					>
						<div style={{position: 'absolute', inset: 0, background: st.tint ?? HOT, opacity: st.hot ?? 0}} />
						{g.cols.map((c) => {
							const v = r[c.k];
							const cs = cell?.(i, c.k) ?? {};
							const num = typeof v === 'number';
							return (
								<div
									key={c.k}
									style={{
										position: 'relative',
										width: c.w,
										padding: `0 ${g.fs * 0.35}px`,
										boxSizing: 'border-box',
										fontSize: g.fs,
										fontWeight: 700,
										lineHeight: `${g.rowH - 2}px`,
										color: cs.color ?? (num ? BLUE : BROWN),
										textAlign: (c.align ?? (num ? 'r' : 'l')) === 'r' ? 'right' : 'left',
										whiteSpace: 'nowrap',
										opacity: (cs.o ?? 1) * (colO[c.k] ?? 1),
									}}
								>
									{cs.hot ? <div style={{position: 'absolute', inset: 3, borderRadius: 8, background: cs.tint ?? HOT, opacity: cs.hot}} /> : null}
									<span style={{position: 'relative', display: 'inline-block', transform: cs.scale ? `scale(${cs.scale})` : undefined}}>{cs.node ?? v}</span>
								</div>
							);
						})}
					</div>
				);
			})}
			{scan !== undefined ? (
				<div style={{position: 'absolute', left: g.x - 10, top: g.row(scan).y - 3, width: g.w + 20, height: g.rowH + 4, boxSizing: 'border-box', border: `6px solid ${scanColor ?? BLUE}`, borderRadius: 12, zIndex: 12}} />
			) : null}
		</div>
	);
};

/** Outline round any box from dbGeom. */
export const Outline: React.FC<{b: Box; o?: number; color?: string; pad?: number; w?: number}> = ({b, o = 1, color, pad = 6, w = 8}) => {
	const topic = useTopic();
	return <div style={{position: 'absolute', left: b.x - pad, top: b.y - pad, width: b.w + 2 * pad, height: b.h + 2 * pad, boxSizing: 'border-box', border: `${w}px solid ${color ?? topic.accent}`, borderRadius: 16, opacity: o, zIndex: 15}} />;
};

/* ------------------------------------------------------------------ */
/* Strings                                                             */
/* ------------------------------------------------------------------ */

export type StringLine = {from: [number, number]; to: [number, number]; p?: number; color?: string; o?: number; w?: number; glow?: number; sag?: number};
/** Strings tied between points; p (0..1) draws them from -> to. */
export const Strings: React.FC<{lines: StringLine[]; w?: number; h?: number}> = ({lines, w = 1700, h = 670}) => {
	const topic = useTopic();
	return (
		<svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', zIndex: 10}}>
			{lines.map((l, i) => {
				const p = l.p ?? 1;
				if (p <= 0.001 || (l.o ?? 1) <= 0.01) return null;
				const [x1, y1] = l.from;
				const [x2, y2] = l.to;
				const dx = (x2 - x1) * 0.45;
				const sag = l.sag ?? 14;
				const d = `M${x1} ${y1} C${x1 + dx} ${y1 + sag} ${x2 - dx} ${y2 + sag} ${x2} ${y2}`;
				const c = l.color ?? topic.accent;
				return (
					<g key={i} opacity={l.o ?? 1}>
						{l.glow ? <path d={d} fill="none" stroke={HOT} strokeWidth={(l.w ?? 6) + 12 * l.glow} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} /> : null}
						<path d={d} fill="none" stroke={c} strokeWidth={l.w ?? 6} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />
						<circle cx={x1} cy={y1} r={9} fill={c} />
						{p > 0.98 ? <circle cx={x2} cy={y2} r={9} fill={c} /> : null}
					</g>
				);
			})}
		</svg>
	);
};

/* ------------------------------------------------------------------ */
/* SQL                                                                 */
/* ------------------------------------------------------------------ */

const KW = /^(SELECT|FROM|WHERE|ORDER|GROUP|BY|LIMIT|DESC|ASC|AND|OR|NOT|IN|BETWEEN|LIKE|ILIKE|IS|NULL|CREATE|TABLE|PRIMARY|KEY|UNIQUE|CHECK|REFERENCES|INSERT|INTO|VALUES|UPDATE|SET|DELETE|JOIN|LEFT|INNER|ON|AS|HAVING|COUNT|SUM|AVG|MIN|MAX|LOWER|TRIM|INDEX|DROP)$/;
const TY = /^(TEXT|INTEGER|REAL)$/;
/** Coloured SQL: command words purple, types teal, 'text' brown, numbers blue. */
export const SqlText: React.FC<{t: string}> = ({t}) => (
	<>
		{(t.match(/'[^']*'?|[A-Za-z_][A-Za-z_0-9]*|\d+(?:\.\d+)?|\s+|[^\sA-Za-z0-9_']/g) ?? []).map((w, i) => {
			const color = w[0] === "'" ? '#A2521B' : KW.test(w) ? '#7A2A8C' : TY.test(w) ? TEAL : /^\d/.test(w) ? BLUE : colors.ink;
			return (
				<span key={i} style={{color, fontWeight: KW.test(w) || TY.test(w) ? 700 : 400}}>
					{w}
				</span>
			);
		})}
	</>
);

/** How many letters of each line are typed at frame f. seg[i] = [start, end] frames of line i. */
export const typeSql = (f: number, lines: string[], seg: [number, number][]) =>
	lines.map((l, i) => Math.floor(interpolate(f, [seg[i][0], Math.max(seg[i][0] + 1, seg[i][1])], [0, l.length], clamp) + 0.001));

export type SqlMark = {line: number; text: string; p: number; color?: string};
/** SQL editor. shown[i] = letters of line i already typed; marks highlight a piece of a line. */
export const SqlPanel: React.FC<{
	x?: number;
	y?: number;
	w: number;
	h: number;
	lines: string[];
	shown?: number[];
	fs?: number;
	marks?: SqlMark[];
	title?: string;
	/** frame, for the blinking caret; leave out for no caret */
	f?: number;
	o?: number;
	bare?: boolean;
	lineO?: number[];
}> = ({x = 0, y = 0, w, h, lines, shown, fs = 44, marks = [], title, f, o = 1, bare, lineO}) => {
	const topic = useTopic();
	const lh = fs * 1.42;
	const n = shown ?? lines.map((l) => l.length);
	let last = 0;
	n.forEach((c, i) => {
		if (c > 0) last = i;
	});
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', background: 'white', borderRadius: bare ? 0 : 18, boxShadow: bare ? undefined : `0 0 0 4px ${topic.accent}, 0 14px 0 4px rgba(0,0,0,0.07)`, overflow: 'hidden', opacity: o}}>
			{title ? <div style={{background: topic.accent, color: 'white', fontWeight: 800, fontSize: 30, lineHeight: '50px', height: 50, paddingLeft: 22}}>{title}</div> : null}
			<div style={{position: 'absolute', left: 0, top: title ? 50 : 0, bottom: 0, width: fs * 1.15, background: '#F1EDE4', borderRight: '2px solid #DDD5C5'}} />
			<div style={{position: 'relative', paddingTop: fs * 0.35, fontFamily: mono, fontSize: fs}}>
				{lines.map((l, i) => (
					<div key={i} style={{position: 'relative', height: lh, lineHeight: `${lh}px`, whiteSpace: 'pre', opacity: lineO?.[i] ?? 1}}>
						<span style={{position: 'absolute', left: 0, width: fs * 0.95, textAlign: 'right', color: '#A49C8C', fontSize: fs * 0.75}}>{i + 1}</span>
						<div style={{position: 'absolute', left: fs * 1.45, top: 0}}>
							{marks
								.filter((m) => m.line === i && m.p > 0.01 && l.includes(m.text))
								.map((m, j) => (
									<div key={j} style={{position: 'absolute', left: `calc(${l.indexOf(m.text)}ch - 5px)`, width: `calc(${m.text.length}ch + 10px)`, top: lh * 0.06, height: lh * 0.88, borderRadius: 10, background: m.color ?? HOT, opacity: m.p}} />
								))}
							<span style={{position: 'relative'}}>
								<SqlText t={l.slice(0, n[i])} />
							</span>
							{f !== undefined && i === last ? <span style={{position: 'absolute', left: `${n[i]}ch`, top: lh * 0.14, width: 4, height: lh * 0.72, background: colors.ink, opacity: Math.floor(f / 9) % 2 ? 0 : 1}} /> : null}
						</div>
					</div>
				))}
			</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* DB Browser for SQLite                                               */
/* ------------------------------------------------------------------ */

const DB_TABS = ['Database Structure', 'Browse Data', 'Edit Pragmas', 'Execute SQL'];
const DB_BTNS = ['New Database', 'Open Database', 'Write Changes', 'Revert Changes'];
const BTN_W = [250, 262, 262, 268];
const TAB_W = [308, 208, 218, 206];
export const DBW = {top: TITLE_H + 62 + 60, BAR: 62, TAB: 60};
/** Centre of a toolbar button or a tab, from the window's corner. */
export const dbButton = (name: string) => {
	const i = DB_BTNS.indexOf(name);
	return {x: 14 + BTN_W.slice(0, i).reduce((a, b) => a + b + 8, 0) + BTN_W[i] / 2, y: TITLE_H + DBW.BAR / 2};
};
export const dbTab = (name: string) => {
	const i = DB_TABS.indexOf(name);
	return {x: 14 + TAB_W.slice(0, i).reduce((a, b) => a + b + 6, 0) + TAB_W[i] / 2, y: TITLE_H + DBW.BAR + DBW.TAB / 2 + 4};
};
/** DB Browser window. Children are placed from the top left of the area under the tabs. dirty = unsaved changes. */
export const DbWindow: React.FC<{x?: number; y?: number; w: number; h: number; file?: string; tab: string; dirty?: boolean; hot?: Record<string, number>; children?: React.ReactNode}> = ({x = 0, y = 0, w, h, file = 'coop.db', tab, dirty, hot = {}, children}) => (
	<div style={{position: 'absolute', left: x, top: y, width: w, height: h, background: '#F3F2F0', borderRadius: 14, overflow: 'hidden', boxShadow: '0 0 0 3px #BDB8AD, 0 14px 0 3px rgba(0,0,0,0.07)', fontFamily: UI}}>
		<TitleBar title={`DB Browser for SQLite - ${file}`} w={w} />
		<div style={{position: 'absolute', left: 14, top: TITLE_H + 6, display: 'flex', gap: 8}}>
			{DB_BTNS.map((b, i) => {
				const off = i > 1 && !dirty;
				return (
					<div key={b} style={{width: BTN_W[i], height: 50, boxSizing: 'border-box', borderRadius: 8, border: `2px solid ${hot[b] ? '#C98A00' : '#CFCBC3'}`, background: hot[b] ? HOT : 'white', color: off ? '#ADA89E' : '#2B2F2D', fontSize: 29, fontWeight: 700, lineHeight: '46px', textAlign: 'center', whiteSpace: 'nowrap', boxShadow: `0 0 0 ${(hot[b] ?? 0) * 7}px ${HOT}`}}>
						{b}
					</div>
				);
			})}
		</div>
		<div style={{position: 'absolute', left: 14, top: TITLE_H + DBW.BAR + 8, display: 'flex', gap: 6}}>
			{DB_TABS.map((t, i) => (
				<div key={t} style={{width: TAB_W[i], height: 52, boxSizing: 'border-box', borderRadius: '8px 8px 0 0', background: t === tab ? 'white' : '#E1DED8', border: '2px solid #CFCBC3', borderBottom: 'none', fontSize: 30, fontWeight: t === tab ? 800 : 600, lineHeight: '50px', textAlign: 'center', color: t === tab ? '#1F2A24' : '#6A6F6B', whiteSpace: 'nowrap', boxShadow: `inset 0 0 0 ${(hot[t] ?? 0) * 5}px #E0A100`}}>
					{t}
				</div>
			))}
		</div>
		<div style={{position: 'absolute', left: 0, right: 0, top: DBW.top, bottom: 0, background: 'white', borderTop: '2px solid #CFCBC3'}}>{children}</div>
	</div>
);

/* ================================================================== */
/* Lesson 4.1                                                          */
/* ================================================================== */

/** The thick register book, about 330 x 250 at size 1. */
export const RegisterBook: React.FC<{x: number; y: number; size?: number; label?: string}> = ({x, y, size = 1, label = 'MEMBERS'}) => (
	<svg width={330 * size} height={260 * size} viewBox="0 0 330 260" style={{position: 'absolute', left: x, top: y, overflow: 'visible'}}>
		<path d="M20 210 L20 40 Q20 18 42 18 L300 18 L300 188 L42 188 Q20 190 20 210 Q20 236 42 236 L304 236 L304 188" fill="#6B3517" />
		<path d="M44 194 H298 V230 H44 Q28 228 28 212 Q28 196 44 194 Z" fill="#FBF3DC" />
		{[202, 210, 218].map((yy) => (
			<path key={yy} d={`M36 ${yy} H298`} stroke="#D9CBA6" strokeWidth={2} />
		))}
		<path d="M20 40 Q20 18 42 18 H306 V188 H42 Q20 190 20 210 Z" fill="#8F4A22" />
		<path d="M44 18 V188" stroke="#6B3517" strokeWidth={5} />
		<rect x={82} y={52} width={196} height={92} rx={8} fill="#FBF3DC" />
		<text x={180} y={88} textAnchor="middle" fontSize={30} fontWeight={800} fill="#5A2C12" fontFamily={UI}>CO-OP</text>
		<text x={180} y={126} textAnchor="middle" fontSize={34} fontWeight={800} fill="#5A2C12" fontFamily={UI}>{label}</text>
	</svg>
);

const BookClerks: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = hookCue(lesson)(beats);
	const tBook = 6;
	const tOffice = c('kept at');
	const tMany = c('what happens');
	const drop = pop(f, fps, tBook);
	const glow = appear(f, c('It is the register')) * (1 - appear(f, tOffice));
	const people = [
		{face: '👩🏾‍💼', x: 0, from: -160, y: 150, flip: false},
		{face: '👨🏿‍💼', x: 590, from: 200, y: 150, flip: true},
		{face: '👨🏾‍💼', x: 300, from: 0, y: 0, flip: false},
	];
	return (
		<div style={{position: 'relative', width: 760, height: 460}}>
			<div style={{position: 'absolute', left: 0, right: 0, top: 384, height: 76, background: '#A87646', borderTop: '14px solid #8C5E33', borderRadius: 14, boxSizing: 'border-box'}} />
			<div style={{position: 'absolute', left: 0, top: 0, background: '#33594A', color: 'white', fontWeight: 800, fontSize: 40, letterSpacing: 4, padding: '6px 28px', borderRadius: 10, transform: `scale(${pop(f, fps, tOffice)})`}}>OFFICE</div>
			{people.map((p, i) => {
				const a = appear(f, tMany + i * 14, 22);
				const bob = a > 0 && a < 1 ? Math.abs(Math.sin(f / 3)) * 10 : 0;
				return (
					<div key={i} style={{position: 'absolute', left: p.x + (1 - a) * p.from, top: p.y - bob + (i === 2 ? (1 - a) * 60 : 0), width: 170, textAlign: 'center', fontSize: 150, lineHeight: '170px', opacity: a}}>
						{p.face}
						<div style={{position: 'absolute', top: i === 2 ? 60 : 120, left: i === 1 ? -30 : 130, fontSize: 80, lineHeight: '80px', transform: `scaleX(${i === 1 ? 1 : -1}) rotate(${Math.sin(f / 7 + i) * 9}deg)`}}>✏️</div>
					</div>
				);
			})}
			<div style={{position: 'absolute', left: 210, top: 142 - (1 - drop) * 160, opacity: Math.min(1, drop * 2), width: 330, height: 250, borderRadius: 26, boxShadow: `0 0 0 ${glow * 14}px ${HOT}`}}>
				<RegisterBook x={0} y={0} />
			</div>
		</div>
	);
};

/* ---------------- 1. two clerks, one messy book ---------------- */

const MESSY = [
	{t: ['John Banda', 'Hillside', '0700000102', '500'], pen: 0},
	{t: ['JOHN BANDA', 'hillside', '700000102', '500'], pen: 1},
	{t: ['john banda', 'Hillside', '0700000102', '-500'], pen: 1},
	{t: ['Mary', 'Hill side', '0700000105', 'two hundred'], pen: 1},
];
const MX = [36, 372, 590, 862];

const MessyBook: Visual = (props) => {
	const {fps} = useVideoConfig();
	const {F, at, on, start} = timeline(lesson, '4-01/MessyBook')(props);
	const t = [at(0, 'John Banda.'), at(0, 'JOHN BANDA in'), at(0, 'john banda in'), start(1) + 2];
	const tOne = at(0, 'Is that one');
	const words = at(1, "'two hundred'");
	const add = at(1, 'You cannot');
	const minus = at(1, 'minus five');
	const phone = at(1, 'And one phone');
	const bad: [number, number, number][] = [[3, 3, words], [2, 3, minus], [1, 2, phone]];
	const lh = 112;
	const pulse = 0.55 + 0.45 * Math.sin(F / 5);
	const namesRed = on(tOne) * (1 - on(start(1)));
	return (
		<>
			<Paper x={0} y={6} w={1130} h={640} line={lh} top={lh - 12} margin={0}>
				{['Name', 'Village', 'Phone', 'Paid'].map((h, i) => (
					<div key={h} style={{position: 'absolute', left: MX[i], top: 34, fontSize: 42, fontWeight: 800, color: colors.ink}}>{h}</div>
				))}
				{MESSY.map((r, i) => {
					const w = interpolate(F, [t[i], t[i] + 34], [0, 1], clamp);
					return (
						<div key={i} style={{position: 'absolute', left: 0, right: 0, top: lh - 12 + i * lh, height: lh, clipPath: `inset(0 ${(1 - w) * 100}% 0 0)`}}>
							{r.t.map((v, k) => {
								const e = bad.find(([br, bc]) => br === i && bc === k);
								const eo = e ? on(e[2]) : 0;
								const red = k === 0 && i < 3 ? namesRed : 0;
								return (
									<div key={k} style={{position: 'absolute', left: MX[k] - 14, top: 18, height: lh - 30, padding: '0 14px', borderRadius: 14, fontFamily: k < 2 && !(i === 1 && k === 0) ? HAND : undefined, fontStyle: k < 2 && !(i === 1 && k === 0) ? undefined : 'italic', fontSize: k < 2 && !(i === 1 && k === 0) ? 58 : 42, lineHeight: `${lh - 30}px`, fontWeight: 700, whiteSpace: 'nowrap', color: eo > 0.5 || red > 0.5 ? colors.bad : PAPER_PEN[r.pen], background: `rgba(192,57,43,${0.2 * eo + 0.24 * red * pulse})`, boxShadow: eo ? `0 0 0 ${4 * eo}px ${colors.bad}` : undefined}}>
										{v}
									</div>
								);
							})}
						</div>
					);
				})}
			</Paper>
			{bad.map(([r, k, a], i) => (
				<Mark key={i} x={k === 3 ? (r === 3 ? 1112 : 978) : 846} y={6 + lh - 12 + r * lh + 18} ok={false} size={54} s={pop(F, fps, a + 6)} />
			))}
			{/* beat 1: one man or three? */}
			<div style={{position: 'absolute', left: 1190, top: 60, width: 510, textAlign: 'center', opacity: 1 - on(start(1), 8)}}>
				<div style={{display: 'flex', justifyContent: 'center', gap: 6, height: 190}}>
					{[0, 1, 2].map((i) => (
						<div key={i} style={{fontSize: 140, lineHeight: '190px', transform: `scale(${pop(F, fps, t[i] + 6)})`, filter: i && F > tOne ? `grayscale(${on(tOne)})` : undefined}}>👨🏾</div>
					))}
				</div>
				<div style={{fontSize: 84, fontWeight: 800, color: colors.bad, marginTop: 24, opacity: on(tOne, 5), transform: `scale(${pop(F, fps, tOne)})`}}>1 man?</div>
				<div style={{fontSize: 84, fontWeight: 800, color: colors.bad, opacity: on(at(0, 'or three'), 5), transform: `scale(${pop(F, fps, at(0, 'or three'))})`}}>Or 3?</div>
			</div>
			{/* beat 2: three notes */}
			<Note x={1190} y={20} w={510} h={190} s={pop(F, fps, add)} border={colors.bad}>
				<div style={{fontSize: 44, fontWeight: 800, color: BLUE}}>500 + <span style={{color: colors.bad}}>two hundred</span></div>
				<div style={{fontSize: 40, fontWeight: 700, marginTop: 14}}>Cannot add words</div>
			</Note>
			<Note x={1190} y={232} w={510} h={190} s={pop(F, fps, at(1, 'A minus'))} border={colors.bad}>
				<div style={{fontSize: 56, fontWeight: 800, color: BLUE}}>-500</div>
				<div style={{fontSize: 40, fontWeight: 700, marginTop: 4}}>A minus payment?</div>
			</Note>
			<Note x={1190} y={444} w={510} h={190} s={pop(F, fps, phone)} border={colors.bad}>
				<div style={{fontSize: 52, fontWeight: 800, color: BROWN}}>
					<span style={{display: 'inline-block', color: colors.bad, opacity: 1 - 0.75 * on(at(1, 'lost its')), transform: `translateY(${on(at(1, 'lost its')) * 16}px) rotate(${on(at(1, 'lost its')) * -30}deg)`}}>0</span>700000102
				</div>
				<div style={{fontSize: 40, fontWeight: 700, marginTop: 8}}>Lost its first 0</div>
			</Note>
		</>
	);
};

/* ---------------- 2. five copies ---------------- */

const FiveCopies: Visual = (props) => {
	const {fps} = useVideoConfig();
	const {F, at, on} = timeline(lesson, '4-01/FiveCopies')(props);
	const tAdd = at(0, 'adds up');
	const tBad = at(0, 'does not stop');
	const tFive = at(0, 'And if five');
	const tDiff = at(0, 'soon there');
	const totals = [1300, 1500, 800, 1350, 2300];
	const typedN = Math.floor(interpolate(F, [tBad, tBad + 28], [0, 11], clamp));
	const away = on(tFive, 20);
	const lapX = (i: number) => 20 + i * 340;
	return (
		<>
			<div style={{position: 'absolute', left: 0, top: 0, opacity: 1 - away, transform: `translate(${300 * away}px, ${130 * away}px) scale(${1 - 0.6 * away})`, transformOrigin: '600px 300px'}}>
				<SheetMini
					x={180}
					y={30}
					cols={[380, 330]}
					rowH={86}
					fs={50}
					rows={[['Member', 'Paid'], ['Amina', 500], ['John', 500], ['Grace', 300], ['Mary', 'two hundred'.slice(0, typedN)], ['TOTAL', F > tAdd ? 1300 : '']]}
					style={(r, c) => {
						if (r === 5) return {background: '#EAF3EC', fontWeight: 800, color: c ? BLUE : colors.ink, boxShadow: c && F > tAdd ? `inset 0 0 0 ${5 * (1 - on(tAdd + 30))}px ${colors.good}` : undefined};
						if (r === 4 && c === 1 && F > tBad) return {background: '#FBE3DF', color: colors.bad};
						return undefined;
					}}
				/>
				<Tag x={1030} y={555} s={pop(F, fps, tAdd + 6)} bg={colors.good} size={50}>Adds up ✓</Tag>
				<Note x={1030} y={300} w={600} s={pop(F, fps, tBad + 32)} border={colors.bad}>
					<div style={{fontSize: 46, fontWeight: 800, color: colors.bad}}>Nobody said no</div>
					<div style={{fontSize: 40, fontWeight: 700}}>The sheet takes any words</div>
				</Note>
			</div>
			{totals.map((tot, i) => {
				const a = pop(F, fps, tFive + 10 + i * 9);
				const x = interpolate(Math.min(1, a), [0, 1], [700, lapX(i)]);
				return (
					<React.Fragment key={i}>
						<Laptop x={x} y={150} w={300} h={270} s={Math.max(0.01, a)} o={Math.min(1, a * 2)}>
							<div style={{padding: '12px 18px', fontWeight: 800}}>
								<div style={{fontSize: 34, color: colors.muted}}>TOTAL</div>
								<div style={{fontSize: 84, lineHeight: '100px', color: BLUE, transform: `scale(${pop(F, fps, tDiff - 14 + i * 9)})`}}>{tot}</div>
								{[0, 1, 2].map((k) => (
									<div key={k} style={{height: 12, borderRadius: 6, background: '#E6DFD0', marginTop: 12, width: `${88 - ((i * 13 + k * 22) % 50)}%`}} />
								))}
							</div>
						</Laptop>
						<div style={{position: 'absolute', left: lapX(i), top: 22, width: 300, textAlign: 'center', fontSize: 104, lineHeight: '120px', opacity: on(tFive + 14 + i * 9)}}>{['👩🏾', '👨🏿', '👨🏾', '👩🏿', '👨🏾‍🦳'][i]}</div>
					</React.Fragment>
				);
			})}
			<div style={{position: 'absolute', left: 0, width: 1700, top: 500, textAlign: 'center', fontSize: 76, fontWeight: 800, color: colors.bad, transform: `scale(${pop(F, fps, at(0, 'five different'))})`}}>Which one is true?</div>
		</>
	);
};

/* ---------------- 3. the careful clerk ---------------- */

const SLIPS = [
	{name: 'John Banda', paid: '500', ok: true},
	{name: '', paid: '300', ok: false},
	{name: 'Mary Achieng', paid: '-50', ok: false},
];

const CarefulClerk: Visual = (props) => {
	const {fps} = useVideoConfig();
	const {F, at, on} = timeline(lesson, '4-01/CarefulClerk')(props);
	const topic = useTopic();
	const tClerk = at(0, 'It has a careful');
	const arrive = [at(0, 'The clerk checks'), at(0, 'No name?') - 4, at(0, 'Minus fifty') - 4];
	const verdict = [at(0, 'every line') + 4, at(0, 'Refused') + 2, at(0, 'Minus fifty? Refused') + 26];
	const GX = 470;
	const g = dbGeom({x: 1130, y: 110, name: 'payments', cols: [{k: 'name', w: 330}, {k: 'paid', w: 180}], rowH: 78, fs: 46});
	const inDb = on(verdict[0] + 18, 16);
	const stored: Row[] = [{name: 'Amina Okello', paid: 500}, {name: 'John Banda', paid: 500}];
	const gate = kf(F, [[verdict[0], 0], [verdict[0] + 8, 1], [verdict[0] + 34, 1], [verdict[0] + 44, 0]]);
	const bubble = [0, 1, 2].map((i) => on(verdict[i], 6) * (1 - (i < 2 ? on(arrive[i + 1] - 2, 6) : 0)));
	return (
		<>
			{/* the book on a computer */}
			<div style={{position: 'absolute', left: 1090, top: 70, width: 590, height: 420, borderRadius: 26, background: '#3A413D', transform: `scale(${pop(F, fps, at(0, 'kept by') - 4)})`}}>
				<div style={{position: 'absolute', inset: 16, borderRadius: 14, background: colors.bg}} />
				<div style={{position: 'absolute', left: 230, top: 420, width: 130, height: 50, background: '#8B938E'}} />
				<div style={{position: 'absolute', left: 150, top: 466, width: 290, height: 24, background: '#A9B0AC', borderRadius: 12}} />
			</div>
			<div style={{position: 'absolute', left: 0, top: 0, opacity: on(at(0, 'by a computer') + 4)}}>
				<DbTable g={g} rows={stored} slots={3} row={(i) => (i === 1 ? {o: inDb, hot: inDb * (1 - on(verdict[0] + 70, 20))} : {})} />
			</div>
			<div style={{position: 'absolute', left: 1385 - 165, top: 150, opacity: 1 - on(at(0, 'by a computer') + 2), transform: `scale(${pop(F, fps, 4)})`}}>
				<RegisterBook x={0} y={0} />
			</div>
			<Tag x={1385} y={612} center s={pop(F, fps, at(0, 'kept by'))} size={44}>The database</Tag>
			{/* clerk at the gate */}
			<div style={{position: 'absolute', left: 0, top: 0, transform: `translateY(${(1 - on(tClerk, 16)) * -40}px)`, opacity: on(tClerk, 14)}}>
				<Clerk x={770} y={70} />
				<div style={{position: 'absolute', left: 880, top: 366, width: 30, height: 270, background: '#5B6660', borderRadius: 8}} />
				<div style={{position: 'absolute', left: 893, top: 440, width: 26, height: 200, transformOrigin: '13px 14px', transform: `rotate(${-gate * 150}deg)`, borderRadius: 13, background: `repeating-linear-gradient(180deg, ${colors.bad} 0 34px, white 34px 68px)`, boxShadow: '0 0 0 3px #7D241A'}} />
			</div>
			<div style={{position: 'absolute', left: 0, top: 640, width: 1040, height: 14, background: colors.line, borderRadius: 7}} />
			{/* speech */}
			{['OK ✓', 'No name? Refused.', '-50? Refused.'].map((s, i) => (
				<div key={i} style={{position: 'absolute', right: 1700 - 760, top: 60, background: i ? '#FDECEA' : '#E3F3EA', border: `5px solid ${i ? colors.bad : colors.good}`, color: i ? '#8E2217' : colors.good, borderRadius: '26px 26px 0 26px', padding: '14px 28px', fontSize: 54, fontWeight: 800, whiteSpace: 'nowrap', opacity: bubble[i], transform: `scale(${0.8 + 0.2 * bubble[i]})`, transformOrigin: 'right bottom'}}>
					{s}
				</div>
			))}
			{/* the slips */}
			{SLIPS.map((s, i) => {
				const v = verdict[i];
				const enter = on(tClerk + 8 + i * 6, 14);
				const from = i === 0 ? GX - 350 : GX - 350 * (i === 1 ? 1 : 2);
				let x = i === 0 ? kf(F, [[tClerk + 8, from], [arrive[0] + 6, GX]]) : i === 1 ? kf(F, [[arrive[0], GX - 700], [arrive[0] + 20, GX - 350], [arrive[1] - 22, GX - 350], [arrive[1], GX]]) : kf(F, [[arrive[1] - 16, GX - 700], [arrive[1] + 6, GX - 350], [arrive[2] - 22, GX - 350], [arrive[2], GX]]);
				let y = 430;
				let rot = 0;
				let o = i === 0 ? enter : interpolate(x, [GX - 640, GX - 380], [0, 1], clamp);
				if (s.ok) {
					const go = kf(F, [[v + 4, 0], [v + 24, 1]]);
					x += go * 660;
					y -= go * 190;
					o *= 1 - on(v + 16, 10);
				} else if (F > v) {
					const d = F - v;
					x += Math.sin(d * 1.3) * 16 * Math.exp(-d / 10) - kf(F, [[v + 14, 0], [v + 44, 330]]);
					y += kf(F, [[v + 14, 0], [v + 44, 90]]);
					rot = kf(F, [[v + 14, 0], [v + 44, -16]]);
					o *= 1 - (i === 2 ? 0.45 : 1) * on(v + 26, 18);
				}
				const red = !s.ok && F > v;
				return (
					<div key={i} style={{position: 'absolute', left: x, top: y, width: 320, height: 200, boxSizing: 'border-box', background: 'white', border: `5px solid ${red ? colors.bad : s.ok && F > v ? colors.good : topic.accent}`, borderRadius: 18, padding: '12px 22px', opacity: o, transform: `rotate(${rot}deg)`, boxShadow: '0 8px 0 rgba(0,0,0,0.08)'}}>
						<div style={{fontSize: 30, fontWeight: 700, color: colors.muted}}>Name</div>
						<div style={{fontSize: 42, lineHeight: '50px', height: 50, fontWeight: 800, color: BROWN, whiteSpace: 'nowrap', background: !s.name ? '#FBE3DF' : undefined, borderRadius: 8}}>{s.name}</div>
						<div style={{fontSize: 48, fontWeight: 800, marginTop: 14, color: s.paid === '-50' ? colors.bad : BLUE}}><span style={{fontSize: 30, fontWeight: 700, color: colors.muted}}>Paid </span>{s.paid}</div>
						{red || (s.ok && F > v) ? <Mark x={306} y={10} ok={s.ok} size={80} s={pop(F, fps, v)} /> : null}
					</div>
				);
			})}
		</>
	);
};

/* ---------------- 4. four gifts ---------------- */

const FourGifts: Visual = (props) => {
	const {fps} = useVideoConfig();
	const {F, at, on} = timeline(lesson, '4-01/FourGifts')(props);
	const topic = useTopic();
	const t = [at(0, 'One shared truth'), at(0, 'Rules that'), at(0, 'Many people'), at(0, 'And fast')];
	const heads = ['One shared truth', 'Rules', 'Many users', 'Fast search'];
	const now = t.filter((a) => F >= a).length - 1;
	const phones: [number, number][] = [[0, 10], [145, -20], [290, 10], [30, 240], [262, 240]];
	const sweep = t[3];
	return (
		<>
			{heads.map((h, i) => (
				<div key={h} style={{position: 'absolute', left: i * 430, top: 20, width: 410, height: 610, boxSizing: 'border-box', border: `5px dashed ${colors.line}`, borderRadius: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 190, fontWeight: 800, color: '#D9CDB8', opacity: on(4 + i * 10) * (1 - on(t[i], 8))}}>{i + 1}</div>
			))}
			{heads.map((h, i) => {
				const s = pop(F, fps, t[i]);
				return (
					<div key={h} style={{position: 'absolute', left: i * 430, top: 20, width: 410, height: 610, boxSizing: 'border-box', background: 'white', border: `5px solid ${i === now ? topic.accent : colors.line}`, borderRadius: 32, transform: `scale(${s})`, opacity: Math.min(1, s * 2), boxShadow: i === now ? `0 14px 0 ${topic.soft}` : undefined}}>
						<div style={{position: 'absolute', left: 0, right: 0, bottom: 22, textAlign: 'center', fontSize: 46, fontWeight: 800, color: topic.accent, whiteSpace: 'nowrap'}}>{h}</div>
						<div style={{position: 'absolute', left: 20, top: 40, width: 360, height: 440}}>
							{i === 0 ? (
								<>
									<RegisterBook x={30} y={20} size={0.92} />
									<div style={{position: 'absolute', left: 0, width: 360, top: 300, display: 'flex', justifyContent: 'center', gap: 8, opacity: on(at(0, 'not five'))}}>
										{[0, 1, 2, 3, 4].map((k) => (
											<div key={k} style={{position: 'relative', fontSize: 56, opacity: 0.6}}>📄</div>
										))}
									</div>
									<svg width={360} height={100} style={{position: 'absolute', left: 0, top: 290}}>
										<path d="M10 50 H350" stroke={colors.bad} strokeWidth={12} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - on(at(0, 'copies.'), 14)} opacity={F > at(0, 'copies.') ? 1 : 0} />
									</svg>
									<div style={{position: 'absolute', left: 0, width: 360, top: 384, textAlign: 'center', fontSize: 40, fontWeight: 800, color: colors.muted, opacity: on(at(0, 'not five'))}}>not 5 copies</div>
								</>
							) : i === 1 ? (
								<>
									<div style={{fontSize: 170, lineHeight: '190px', textAlign: 'center'}}>👩🏾‍💼</div>
									{[['500', true], ['-50', false], ['two', false]].map(([v, ok], k) => (
										<div key={k} style={{position: 'absolute', left: 30, top: 206 + k * 82, width: 300, height: 68, boxSizing: 'border-box', border: `4px solid ${ok ? colors.good : colors.bad}`, borderRadius: 14, fontSize: 44, fontWeight: 800, lineHeight: '58px', paddingLeft: 22, color: ok ? BLUE : colors.bad}}>
											{v}
											<Mark x={262} y={30} ok={ok as boolean} size={48} s={pop(F, fps, t[1] + 10 + k * 14)} />
										</div>
									))}
								</>
							) : i === 2 ? (
								<>
									<svg width={360} height={440} style={{position: 'absolute', overflow: 'visible'}}>
										{phones.map(([x, y], k) => (
											<path key={k} d={`M${x + 40} ${y + 90} L180 200`} stroke={topic.accent} strokeWidth={7} strokeDasharray="16 12" strokeDashoffset={-F * 1.4} opacity={on(t[2] + 8 + k * 6)} />
										))}
									</svg>
									<div style={{position: 'absolute', left: 95, top: 130}}><RegisterBook x={0} y={0} size={0.52} label="DATA" /></div>
									{phones.map(([x, y], k) => (
										<div key={k} style={{position: 'absolute', left: x - 6, top: y, fontSize: 88, lineHeight: '100px', transform: `scale(${pop(F, fps, t[2] + 4 + k * 6)})`}}>📱</div>
									))}
									<div style={{position: 'absolute', left: 0, width: 360, top: 372, textAlign: 'center', fontSize: 38, fontWeight: 800, color: colors.muted, opacity: on(at(0, 'at the same time'))}}>at the same time</div>
								</>
							) : (
								<>
									{Array.from({length: 11}).map((_, k) => {
										const found = k === 7;
										const hit = found ? on(sweep + 34) : 0;
										return <div key={k} style={{position: 'absolute', left: 14, top: k * 31, width: 332, height: 21, borderRadius: 8, background: hit > 0.5 ? colors.good : '#E6DFD0'}} />;
									})}
									<div style={{position: 'absolute', left: kf(F, [[sweep, 30], [sweep + 32, 180]]), top: kf(F, [[sweep, -20], [sweep + 32, 170]]), fontSize: 140, lineHeight: '150px'}}>🔍</div>
									<div style={{position: 'absolute', left: -14, width: 388, top: 368, textAlign: 'center', fontSize: 42, fontWeight: 800, color: BLUE, whiteSpace: 'nowrap', transform: `scale(${pop(F, fps, at(0, 'one hundred'))})`}}>100,000 lines</div>
								</>
							)}
						</div>
					</div>
				);
			})}
		</>
	);
};

/* ---------------- try it: the book at home ---------------- */

const RuleBook: Visual = ({beatFrame: f}) => {
	const {fps} = useVideoConfig();
	return (
		<div style={{position: 'relative', width: 1000, height: 300}}>
			<Paper x={0} y={0} w={960} h={280} line={78} top={80} margin={90}>
				{[1, 2, 3].map((n, i) => (
					<div key={n} style={{position: 'absolute', left: 30, top: 84 + i * 78 - 78 + 8, fontSize: 46, fontWeight: 800, color: BLUE}}>
						{n}
						{i === 0 ? <span style={{position: 'absolute', left: 82, whiteSpace: 'nowrap', color: PAPER_PEN[0], fontFamily: HAND, fontSize: 54, lineHeight: '60px', clipPath: `inset(0 ${(1 - appear(f, 200, 50)) * 100}% 0 0)`}}>Every row must have a date.</span> : null}
					</div>
				))}
			</Paper>
			<div style={{position: 'absolute', left: 800, top: 120, fontSize: 130, transform: `scale(${pop(f, fps, 24)}) rotate(${Math.sin(f / 14) * 6}deg)`}}>✏️</div>
		</div>
	);
};

export const visuals = {BookClerks, MessyBook, FiveCopies, CarefulClerk, FourGifts, RuleBook};
