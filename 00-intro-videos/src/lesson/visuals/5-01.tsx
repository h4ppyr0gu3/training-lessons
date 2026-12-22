import React from 'react';
import {interpolate, random, useVideoConfig} from 'remotion';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {Mark, beatClock, glide, kf} from './1-13';
import {HAND, quizReveal} from './3-01';

/*
 * Topic 5 building blocks (exported for the other storage videos):
 *   CropPhoto     a drawn crop photo (yellow maize, maize, beans, tomatoes, cassava)
 *   PhotoFile     that photo as a file card with a folded corner
 *   KeyTag        paper tag with a hole: the key, with optional lit prefix or coloured slashes
 *   StoredObject  PhotoFile + KeyTag: one object
 *   Bucket        see-through bucket with a name plate; put anything inside as children
 *   BucketView    lesson visual: a bucket of objects given as data (see its comment)
 *   DbTable, RegisterBook, Phone, Sack, StoreRoom, FlowArrow, At, Chip
 * All are drawn on a 1700 x 640 stage. Mono text is about 0.5625 x size wide per letter:
 * a full 33-letter key at size 34 is about 690 px wide as a KeyTag, 442 px with `two`; allow 660 px for it in a DbTable column.
 */

export const W = 1700;
export const H = 640;
export const BLUE = '#1F5FA8';
export const PETER_KEY = 'farmers/M004/2026-12-22-maize.jpg';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const Stage: React.FC<{children?: React.ReactNode; w?: number; h?: number}> = ({children, w = W, h = H}) => (
	<div style={{position: 'relative', width: w, height: h, margin: '0 auto'}}>{children}</div>
);

/** Place children with their centre at (x, y). */
export const At: React.FC<{x: number; y: number; s?: number; o?: number; r?: number; z?: number; children?: React.ReactNode}> = ({x, y, s = 1, o = 1, r = 0, z, children}) =>
	o <= 0.001 || s <= 0.001 ? null : (
		<div style={{position: 'absolute', left: x, top: y, width: 0, height: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: o, zIndex: z}}>
			<div style={{flexShrink: 0, transform: `rotate(${r}deg) scale(${s})`}}>{children}</div>
		</div>
	);

export const Chip: React.FC<{children?: React.ReactNode; size?: number; bg?: string; color?: string; border?: string}> = ({children, size = 42, bg = 'white', color = colors.ink, border}) => (
	<div style={{background: bg, color, fontSize: size, fontWeight: 800, padding: '8px 24px', borderRadius: 18, whiteSpace: 'nowrap', border: `4px solid ${border ?? bg}`, lineHeight: 1.2}}>
		{children}
	</div>
);

/* ---------------- photos ---------------- */

export type Crop = 'yellow' | 'maize' | 'beans' | 'tomatoes' | 'cassava';

export const CropPhoto: React.FC<{kind?: Crop; w: number; h: number}> = ({kind = 'yellow', w, h}) => {
	const yellow = kind === 'yellow';
	const leaf = yellow ? '#E8C52E' : '#4E9A3B';
	const edge = yellow ? '#B98A1B' : '#2F6B27';
	return (
		<svg width={w} height={h} viewBox="0 0 200 144" preserveAspectRatio="xMidYMid slice" style={{display: 'block'}}>
			<rect width={200} height={144} fill="#BFE1F2" />
			<path d="M0 96 Q 60 80 200 94 L200 144 L0 144 Z" fill="#8DB86B" />
			<path d="M0 118 Q 90 108 200 118 L200 144 L0 144 Z" fill="#9B6B43" />
			{kind === 'yellow' || kind === 'maize' ? (
				<g>
					<path d="M100 132 L100 26" stroke={yellow ? '#A9A443' : '#3F7A2C'} strokeWidth={7} strokeLinecap="round" />
					{[
						'M100 104 Q 60 62 22 96 Q 62 84 100 114 Z',
						'M100 96 Q 142 52 182 88 Q 140 76 100 106 Z',
						'M100 70 Q 66 26 34 50 Q 70 48 100 80 Z',
						'M100 62 Q 134 18 168 44 Q 132 42 100 72 Z',
					].map((d, i) => (
						<path key={i} d={d} fill={leaf} stroke={edge} strokeWidth={2.5} />
					))}
					{yellow
						? [[40, 84], [160, 78], [52, 45], [150, 38]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={8} ry={4} fill="#8A5A1C" />)
						: null}
					<path d="M100 28 L92 10 M100 28 L100 6 M100 28 L108 10" stroke="#C9A24A" strokeWidth={4} strokeLinecap="round" />
					<ellipse cx={110} cy={82} rx={8} ry={17} fill={yellow ? '#D9B53A' : '#F2C14E'} stroke={edge} strokeWidth={2.5} />
				</g>
			) : (
				<g>
					{[[46, 104], [100, 96], [154, 104]].map(([x, y], i) => (
						<g key={i}>
							<path d={`M${x} ${y + 28} L${x} ${y - 48}`} stroke="#3F7A2C" strokeWidth={5} />
							{[-1, 1].map((d) => (
								<path key={d} d={`M${x} ${y - 20} q ${d * 12} -28 ${d * 36} -14 q ${-d * 12} 22 ${-d * 36} 14 M${x} ${y + 8} q ${d * 12} -24 ${d * 32} -12 q ${-d * 10} 20 ${-d * 32} 12`} fill="#4E9A3B" stroke="#2F6B27" strokeWidth={1.5} />
							))}
							{kind === 'tomatoes'
								? [[-16, -2], [15, 4], [2, -30]].map(([a, b], j) => <circle key={j} cx={x + a} cy={y + b} r={10} fill="#D93A2B" stroke="#9E2318" strokeWidth={2} />)
								: kind === 'beans'
									? [[-14, 0], [12, 2], [2, -28]].map(([a, b], j) => <path key={j} d={`M${x + a} ${y + b} q 9 14 1 28`} stroke="#BFD75A" strokeWidth={8} strokeLinecap="round" fill="none" />)
									: [[-14, 24], [0, 30], [14, 24]].map(([a, b], j) => <ellipse key={j} cx={x + a} cy={y + b} rx={6} ry={14} fill="#8A5A34" transform={`rotate(${-a * 2} ${x + a} ${y + b})`} />)}
						</g>
					))}
				</g>
			)}
		</svg>
	);
};

export const PhotoFile: React.FC<{kind?: Crop; w?: number; glow?: number}> = ({kind = 'yellow', w = 200, glow = 0}) => {
	const topic = useTopic();
	const c = Math.min(34, w * 0.17);
	const ph = w * 0.72;
	return (
		<div style={{position: 'relative', width: w, filter: `drop-shadow(0 6px 0 rgba(0,0,0,0.13)) ${glow ? `drop-shadow(0 0 ${18 * glow}px ${topic.accent})` : ''}`}}>
			<div style={{background: 'white', padding: w * 0.045, borderRadius: 10, clipPath: `polygon(0 0, calc(100% - ${c}px) 0, 100% ${c}px, 100% 100%, 0 100%)`}}>
				<CropPhoto kind={kind} w={w * 0.91} h={ph} />
			</div>
			<div style={{position: 'absolute', right: 0, top: 0, width: c, height: c, background: '#C9C2B2', clipPath: 'polygon(0 0, 100% 100%, 0 100%)'}} />
		</div>
	);
};

/* ---------------- the key tag ---------------- */

/** text: the key. two: break after the last slash. lit: this many first letters highlighted (lo = strength). slash: 0..1 colours the slashes. */
export const KeyTag: React.FC<{text: string; size?: number; two?: boolean; lit?: number; lo?: number; slash?: number; glow?: number; bg?: string; tone?: 'good' | 'bad'}> = ({text, size = 34, two, lit = 0, lo = 1, slash = 0, glow = 0, bg = '#FFF6DC', tone}) => {
	const topic = useTopic();
	const cut = two ? text.lastIndexOf('/') + 1 : 0;
	const border = tone === 'good' ? colors.good : tone === 'bad' ? colors.bad : topic.accent;
	const letters = (from: number, to: number) =>
		text.slice(from, to).split('').map((ch, j) => {
			const i = from + j;
			return (
				<span
					key={i}
					style={{
						background: i < lit ? `rgba(252,214,92,${lo})` : undefined,
						color: ch === '/' && slash > 0.3 ? topic.accent : colors.ink,
						fontWeight: ch === '/' && slash > 0.3 ? 900 : 700,
					}}
				>
					{ch}
				</span>
			);
		});
	return (
		<div
			style={{
				display: 'inline-flex',
				alignItems: 'center',
				gap: size * 0.3,
				background: bg,
				border: `4px solid ${border}`,
				borderRadius: `${size * 0.7}px 12px 12px ${size * 0.7}px`,
				padding: `${size * 0.16}px ${size * 0.4}px ${size * 0.16}px ${size * 0.3}px`,
				fontFamily: mono,
				fontSize: size,
				lineHeight: 1.18,
				whiteSpace: 'pre',
				boxShadow: glow ? `0 0 ${26 * glow}px ${6 * glow}px ${border}66` : '0 4px 0 rgba(0,0,0,0.12)',
			}}
		>
			<span style={{width: size * 0.36, height: size * 0.36, borderRadius: '50%', background: colors.bg, border: `3px solid ${border}`, flexShrink: 0}} />
			<span>
				{cut ? (
					<>
						<div>{letters(0, cut)}</div>
						<div>{letters(cut, text.length)}</div>
					</>
				) : (
					letters(0, text.length)
				)}
			</span>
		</div>
	);
};

export const StoredObject: React.FC<{kind?: Crop; text?: string; w?: number; size?: number; two?: boolean; lit?: number; lo?: number; slash?: number; glow?: number; tone?: 'good' | 'bad'; tag?: number}> = ({kind, text, w = 200, size = 34, two, lit, lo, slash, glow, tone, tag = 1}) => (
	<div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
		<PhotoFile kind={kind} w={w} glow={glow} />
		{text ? (
			<div style={{marginTop: -10, transform: `scale(${tag})`, transformOrigin: 'top center', position: 'relative'}}>
				<KeyTag text={text} size={size} two={two} lit={lit} lo={lo} slash={slash} tone={tone} />
			</div>
		) : null}
	</div>
);

/* ---------------- the bucket ---------------- */

/** See-through bucket. Children use coordinates inside its w x h box. The rim is at y = 28, the name plate at the foot. */
export const Bucket: React.FC<{x: number; y: number; w: number; h: number; name?: string; o?: number; s?: number; glow?: number; handle?: boolean; size?: number; children?: React.ReactNode}> = ({x, y, w, h, name, o = 1, s = 1, glow = 0, handle, size = 40, children}) => {
	const topic = useTopic();
	const ry = 28;
	const inset = Math.min(70, w * 0.07);
	const foot = h - 34;
	const body = `M6 ${ry} L${inset} ${foot - 16} Q ${w / 2} ${foot + 34} ${w - inset} ${foot - 16} L${w - 6} ${ry}`;
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, transform: `scale(${s})`, filter: glow ? `drop-shadow(0 0 ${26 * glow}px ${topic.accent}99)` : undefined}}>
			<svg width={w} height={h} style={{position: 'absolute', overflow: 'visible'}}>
				{handle ? <path d={`M10 ${ry} C ${w * 0.15} -110 ${w * 0.85} -110 ${w - 10} ${ry}`} fill="none" stroke="#8B8F8C" strokeWidth={10} /> : null}
				<path d={`${body} Z`} fill={topic.soft} />
				<ellipse cx={w / 2} cy={ry} rx={w / 2 - 6} ry={ry - 5} fill={topic.accent} opacity={0.32} />
			</svg>
			{children}
			<svg width={w} height={h} style={{position: 'absolute', overflow: 'visible', pointerEvents: 'none'}}>
				<path d={body} fill="rgba(255,255,255,0.10)" stroke={topic.accent} strokeWidth={8} strokeLinejoin="round" />
				<path d={`M6 ${ry} A ${w / 2 - 6} ${ry - 5} 0 0 0 ${w - 6} ${ry}`} fill="none" stroke={topic.accent} strokeWidth={8} />
				<path d={`M6 ${ry} A ${w / 2 - 6} ${ry - 5} 0 0 1 ${w - 6} ${ry}`} fill="none" stroke={topic.accent} strokeWidth={5} opacity={0.6} />
			</svg>
			{name ? (
				<At x={w / 2} y={h - 24}>
					<div style={{background: topic.accent, color: 'white', fontFamily: mono, fontWeight: 700, fontSize: size, padding: '4px 28px', borderRadius: 14, whiteSpace: 'nowrap'}}>{name}</div>
				</At>
			) : null}
		</div>
	);
};

/* ---------------- table, book, phone, arrow ---------------- */

export type Col = {name: string; w: number};

/** Database table on screen. rowS / rowLit / colLit give 0..1 for each row or column. Header 58 px, rows rowH. */
export const DbTable: React.FC<{
	x: number;
	y: number;
	title?: string;
	cols: Col[];
	rows: React.ReactNode[][];
	size?: number;
	rowH?: number;
	o?: number;
	rowO?: (i: number) => number;
	rowLit?: (i: number) => number;
	colLit?: (j: number) => number;
	minRows?: number;
}> = ({x, y, title, cols, rows, size = 34, rowH = 62, o = 1, rowO, rowLit, colLit, minRows = 0}) => {
	const topic = useTopic();
	const w = cols.reduce((n, c) => n + c.w, 0);
	const n = Math.max(rows.length, minRows);
	return o <= 0.001 ? null : (
		<div style={{position: 'absolute', left: x, top: y, width: w, opacity: o}}>
			{title ? (
				<div style={{display: 'inline-block', background: BLUE, color: 'white', fontFamily: mono, fontWeight: 700, fontSize: size, padding: '4px 22px', borderRadius: '14px 14px 0 0', height: 48, boxSizing: 'border-box'}}>
					🗄️ {title}
				</div>
			) : null}
			<div style={{border: `4px solid ${BLUE}`, borderRadius: title ? '0 14px 14px 14px' : 14, overflow: 'hidden', background: 'white', boxShadow: '0 10px 0 rgba(0,0,0,0.07)'}}>
				<div style={{display: 'flex', background: '#E3ECF7'}}>
					{cols.map((c, j) => {
						const l = colLit?.(j) ?? 0;
						return (
							<div key={j} style={{width: c.w, height: 58, boxSizing: 'border-box', padding: '0 14px', display: 'flex', alignItems: 'center', fontFamily: mono, fontWeight: 700, fontSize: size, color: l > 0.5 ? 'white' : BLUE, background: l > 0 ? `rgba(${hex(topic.accent)},${l})` : undefined, borderRight: j < cols.length - 1 ? '2px solid #BFD0E6' : undefined}}>
								{c.name}
							</div>
						);
					})}
				</div>
				{Array.from({length: n}).map((_, i) => {
					const l = rowLit?.(i) ?? 0;
					return (
						<div key={i} style={{display: 'flex', borderTop: '2px solid #D5DFEC', height: rowH, background: l > 0 ? `rgba(252,226,130,${l})` : undefined}}>
							{cols.map((c, j) => (
								<div key={j} style={{width: c.w, boxSizing: 'border-box', padding: '0 14px', display: 'flex', alignItems: 'center', fontFamily: mono, fontWeight: 700, fontSize: size, whiteSpace: 'pre', borderRight: j < cols.length - 1 ? '2px solid #D5DFEC' : undefined, background: (colLit?.(j) ?? 0) > 0 ? `rgba(${hex(topic.accent)},${0.14 * (colLit?.(j) ?? 0)})` : undefined}}>
									<span style={{opacity: rowO?.(i) ?? 1}}>{rows[i]?.[j] ?? ''}</span>
								</div>
							))}
						</div>
					);
				})}
			</div>
		</div>
	);
};

const hex = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)).join(',');

/** The paper register, handwritten. rowO: how much of each row is written (0..1). */
export const RegisterBook: React.FC<{x: number; y: number; title: string; cols: Col[]; rows: string[][]; rowH?: number; size?: number; o?: number; rowO?: (i: number) => number; rowLit?: (i: number) => number; colLit?: (j: number) => number}> = ({x, y, title, cols, rows, rowH = 66, size = 42, o = 1, rowO, rowLit, colLit}) => {
	const w = cols.reduce((n, c) => n + c.w, 0);
	return o <= 0.001 ? null : (
		<div style={{position: 'absolute', left: x, top: y, opacity: o, background: '#7A4A1E', borderRadius: 18, padding: '14px 14px 18px 30px', boxShadow: '0 10px 0 rgba(0,0,0,0.12)'}}>
			<div style={{background: '#FFFBEF', width: w, borderRadius: 8, overflow: 'hidden'}}>
				<div style={{fontSize: 38, fontWeight: 800, color: '#7A4A1E', padding: '8px 18px'}}>📒 {title}</div>
				<div style={{display: 'flex', borderBottom: '3px solid #C97B7B'}}>
					{cols.map((c, j) => (
						<div key={j} style={{width: c.w, boxSizing: 'border-box', padding: '2px 14px', fontSize: 34, fontWeight: 700, color: colors.muted, background: `rgba(252,226,130,${colLit?.(j) ?? 0})`}}>
							{c.name}
						</div>
					))}
				</div>
				{rows.map((r, i) => (
					<div key={i} style={{display: 'flex', height: rowH, borderBottom: '2px solid #A9C4DE', background: `rgba(252,226,130,${rowLit?.(i) ?? 0})`}}>
						{r.map((c, j) => {
							const p = interpolate(rowO?.(i) ?? 1, [j / r.length, (j + 1) / r.length], [0, 1], clamp);
							return (
								<div key={j} style={{width: cols[j].w, boxSizing: 'border-box', padding: '0 14px', display: 'flex', alignItems: 'center', fontFamily: HAND, fontSize: size, color: '#27408B', whiteSpace: 'nowrap', background: `rgba(252,226,130,${colLit?.(j) ?? 0})`}}>
									<span style={{clipPath: p >= 1 ? undefined : `inset(-10px ${100 - p * 100}% -10px 0)`}}>{c}</span>
								</div>
							);
						})}
					</div>
				))}
				<div style={{height: 22}} />
			</div>
		</div>
	);
};

export const Phone: React.FC<{w: number; h: number; children?: React.ReactNode}> = ({w, h, children}) => (
	<div style={{width: w, height: h, borderRadius: w * 0.13, background: '#22282B', padding: w * 0.05, boxSizing: 'border-box', boxShadow: '0 10px 0 rgba(0,0,0,0.14)'}}>
		<div style={{position: 'relative', width: '100%', height: '100%', borderRadius: w * 0.09, overflow: 'hidden', background: 'white'}}>{children}</div>
	</div>
);

/** Curved arrow drawn from a to b as p goes 0 → 1. bend lifts the middle (px). */
export const FlowArrow: React.FC<{a: [number, number]; b: [number, number]; p: number; bend?: number; color?: string; width?: number; o?: number}> = ({a, b, p, bend = 0, color, width = 9, o = 1}) => {
	const topic = useTopic();
	if (p <= 0.01 || o <= 0) return null;
	const c = color ?? topic.accent;
	const q: [number, number] = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - bend * 2];
	const t = Math.min(1, p);
	const at = (u: number) => [0, 1].map((k) => (1 - u) ** 2 * a[k] + 2 * u * (1 - u) * q[k] + u * u * b[k]);
	const pts = Array.from({length: 61}, (_, i) => at((i / 60) * t));
	const [ex, ey] = pts[60];
	const [px, py] = pts[55];
	const ang = (Math.atan2(ey - py, ex - px) * 180) / Math.PI;
	return (
		<svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: o, zIndex: 20}} width={10} height={10}>
			<path d={'M' + pts.filter((r, i) => i === 0 || Math.hypot(r[0] - ex, r[1] - ey) > 18).map((r) => r.join(' ')).join(' L')} fill="none" stroke={c} strokeWidth={width} strokeLinecap="round" />
			<path d="M8 0 L-26 -19 L-26 19 Z" fill={c} transform={`translate(${ex} ${ey}) rotate(${ang})`} />
		</svg>
	);
};

/* ---------------- the store room ---------------- */

export const Sack: React.FC<{w?: number; label?: string; lo?: number; size?: number; glow?: number}> = ({w = 170, label, lo = 1, size = 38, glow = 0}) => {
	const topic = useTopic();
	return (
		<div style={{position: 'relative', width: w, height: w * 1.12, filter: glow ? `drop-shadow(0 0 ${16 * glow}px ${topic.accent})` : undefined}}>
			<svg width={w} height={w * 1.12} viewBox="0 0 100 112">
				<path d="M34 18 Q 22 4 32 4 Q 50 12 68 4 Q 78 4 66 18 Q 100 42 94 88 Q 90 108 50 108 Q 10 108 6 88 Q 0 42 34 18 Z" fill="#D2A565" stroke="#8C6430" strokeWidth={3} />
				<path d="M32 19 Q 50 25 68 19" stroke="#7A4A1E" strokeWidth={5} fill="none" strokeLinecap="round" />
				<path d="M20 44 Q 50 56 82 44 M12 92 Q 50 102 88 92" stroke="#B58747" strokeWidth={2.5} fill="none" />
			</svg>
			{label ? (
				<At x={w / 2} y={w * 0.72} o={lo}>
					<div style={{background: '#FFF6DC', border: `4px solid ${topic.accent}`, borderRadius: 8, fontFamily: mono, fontWeight: 700, fontSize: size, padding: '0 12px', whiteSpace: 'nowrap', lineHeight: 1.25}}>{label}</div>
				</At>
			) : null}
		</div>
	);
};

export const StoreRoom: React.FC<{x: number; y: number; w: number; h: number; o?: number; s?: number; sign?: string; children?: React.ReactNode}> = ({x, y, w, h, o = 1, s = 1, sign = 'STORE ROOM', children}) =>
	o <= 0.001 ? null : (
		<div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, transform: `scale(${s})`}}>
			<svg width={w} height={h} style={{position: 'absolute', overflow: 'visible'}}>
				<path d={`M-14 130 L${w / 2} 0 L${w + 14} 130 Z`} fill="#9C5A3C" stroke="#6E3B25" strokeWidth={6} strokeLinejoin="round" />
				<rect x={14} y={130} width={w - 28} height={h - 140} fill="#EFE0C2" stroke="#8C6430" strokeWidth={8} />
				<rect x={14} y={h - 46} width={w - 28} height={36} fill="#B89768" />
			</svg>
			<At x={w / 2} y={88}>
				<div style={{fontSize: 38, fontWeight: 800, color: 'white', whiteSpace: 'nowrap'}}>{sign}</div>
			</At>
			{children}
		</div>
	);

/* ------------------------------------------------------------------ */
/* BucketView (reusable): props.name, props.objects = [{key, kind,      */
/* beat, at, tone}] : each drops in at fraction `at` of its beat.       */
/* props.lit[beat] = a prefix to highlight, or null. props.note[beat].  */
/* 1-2 objects: key on one line; 3: two lines; 4-6: two rows.      */
/* ------------------------------------------------------------------ */

type Obj = {key: string; kind?: Crop; beat?: number; at?: number; tone?: 'good' | 'bad'};

export const BucketView: Visual = ({beat, beatFrame: f, beats, name = 'coop-photos', objects = [], lit = [], note = []}) => {
	const {fps} = useVideoConfig();
	const T = beatClock(beats, beat);
	const list = objects as Obj[];
	const n = Math.max(1, list.length);
	const prefix = (lit as (string | null)[])[beat];
	const words = (note as (string | null)[])[beat];
	const l = appear(f, T(0.25));
	return (
		<Stage>
			<Bucket x={0} y={40} w={W} h={580} name={name as string}>
				{list.map((ob, i) => {
					const b = ob.beat ?? 0;
					if (b > beat) return null;
					const s = b < beat ? 1 : pop(f, fps, T(ob.at ?? 0.1 + i * 0.15));
					const hit = prefix ? ob.key.startsWith(prefix) : true;
					const cols = n > 3 ? Math.ceil(n / 2) : n;
					const y = n > 3 ? 165 + Math.floor(i / cols) * 236 : 280;
					return (
						<At key={ob.key} x={((W - 200) / cols) * ((i % cols) + 0.5) + 100} y={y - (1 - s) * 420} o={Math.min(1, s * 2) * (hit ? 1 : 1 - 0.65 * l)}>
							<StoredObject kind={ob.kind} text={ob.key} w={n > 3 ? 160 : n > 2 ? 250 : 320} two={n > 2} lit={prefix && hit ? prefix.length : 0} lo={l} tone={ob.tone} />
						</At>
					);
				})}
			</Bucket>
			{words ? <At x={W / 2} y={28} s={pop(f, fps, T(0.3))} z={30}><Chip border={colors.ink}>{words}</Chip></At> : null}
		</Stage>
	);
};

/* ================================================================== */
/* 5.1                                                                 */
/* ================================================================== */

/** Hook: the phone takes the photo, then a question mark pulses. */
export const PhonePhoto: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const d = beats[0].dur;
	const snap = d * 0.24;
	const flash = interpolate(f, [snap, snap + 3, snap + 14], [0, 1, 0], clamp);
	const taken = f > snap + 3;
	const q = pop(f, fps, d * 0.55);
	return (
		<Stage w={760} h={460}>
			<At x={200} y={230} s={pop(f, fps, 4)}>
				<Phone w={250} h={450}>
					<div style={{transform: `scale(${taken ? 1 : 1.12 + Math.sin(f / 9) * 0.03})`}}>
						<CropPhoto w={226} h={426} />
					</div>
					{!taken ? <div style={{position: 'absolute', inset: 46, border: '4px dashed white', borderRadius: 12}} /> : null}
					<div style={{position: 'absolute', left: 78, bottom: 18, width: 64, height: 64, borderRadius: 40, border: '6px solid white', background: taken ? 'transparent' : colors.bad}} />
					<div style={{position: 'absolute', inset: 0, background: 'white', opacity: flash}} />
				</Phone>
			</At>
			<At x={480 + 0 * f} y={160} s={pop(f, fps, snap + 12)} r={5}>
				<PhotoFile w={250} />
			</At>
			<At x={560} y={350} s={q * (1 + Math.sin(f / 7) * 0.08)}>
				<div style={{fontSize: 210, fontWeight: 900, color: '#A63D57', lineHeight: 1}}>?</div>
			</At>
		</Stage>
	);
};

const MEMBERS = [
	['M001', 'Amina Okello', 'Riverside', '2024-01-15'],
	['M002', 'John Banda', 'Hillside', '2024-01-15'],
	['M004', 'Peter Phiri', 'Riverside', '2024-03-10'],
];

/** Pile of paper tied with string. */
const Bundle: React.FC<{w?: number; t?: number}> = ({w = 230, t = 90}) => (
	<svg width={w} height={t} style={{display: 'block'}}>
		<rect x={2} y={2} width={w - 4} height={t - 4} rx={5} fill="#FFFDF5" stroke="#A89F8A" strokeWidth={3} />
		{Array.from({length: Math.floor(t / 7)}).map((_, i) => (
			<path key={i} d={`M5 ${6 + i * 7} H${w - 5}`} stroke="#D6CDB8" strokeWidth={2} />
		))}
		<rect x={w * 0.26} width={9} height={t} fill="#B0713A" />
		<rect x={w * 0.68} width={9} height={t} fill="#B0713A" />
	</svg>
);

/** Closed register seen from the side; t = thickness of the pages; photos stick out. */
const SideBook: React.FC<{w?: number; t: number; photos?: number}> = ({w = 380, t, photos = 0}) => (
	<div style={{position: 'relative', width: w, height: t + 44}}>
		{Array.from({length: photos}).map((_, i) => (
			<div key={i} style={{position: 'absolute', left: i % 2 ? w - 90 : -50, top: 16 + ((i + 0.3) * (t - 60)) / photos, transform: `rotate(${(random(`p${i}`) - 0.5) * 30}deg)`}}>
				<PhotoFile w={140} kind={(['yellow', 'beans', 'tomatoes', 'maize', 'cassava'] as Crop[])[i % 5]} />
			</div>
		))}
		<div style={{position: 'absolute', left: 14, right: 26, top: 20, height: t, background: 'repeating-linear-gradient(#FFFDF5 0 7px, #D6CDB8 7px 9px)', border: '3px solid #A89F8A', boxSizing: 'border-box'}} />
		<div style={{position: 'absolute', left: 0, top: 0, width: w, height: 24, borderRadius: 8, background: '#7A4A1E'}} />
		<div style={{position: 'absolute', left: 0, bottom: 0, width: w, height: 24, borderRadius: 8, background: '#7A4A1E'}} />
		<div style={{position: 'absolute', left: 0, top: 0, width: 20, height: t + 44, borderRadius: 8, background: '#633A15'}} />
	</div>
);

/** Beats: 0 register and database, 1 how heavy a photo is, 2 what goes wrong. */
export const RegisterPhotos: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const T = beatClock(beats, beat);
	if (beat === 0) {
		const colAt = [0.36, 0.45, 0.51, 0.57, 0.63];
		const colLit = (j: number) => appear(f, T(colAt[j]), 5) * (1 - appear(f, T(colAt[j + 1]), 6));
		const lit = (i: number) => {
			const a = T(0.76 + i * 0.07);
			return appear(f, a, 6) * (i < 2 ? 1 - appear(f, a + T(0.07) - 6, 6) : 1);
		};
		const db = pop(f, fps, T(0.63));
		return (
			<Stage>
				<div style={{position: 'absolute', left: 0, top: 0, transform: `scale(${pop(f, fps, 2)})`, transformOrigin: '400px 300px'}}>
					<RegisterBook x={0} y={90} title="Register" cols={[{name: 'No.', w: 125}, {name: 'Name', w: 235}, {name: 'Village', w: 175}, {name: 'Date', w: 200}]} rows={MEMBERS} size={38} rowO={(i) => kf(f, [[T(0.05 + i * 0.09), 0], [T(0.14 + i * 0.09), 1]])} rowLit={lit} colLit={colLit} />
				</div>
				<div style={{position: 'absolute', left: 0, top: 0, transform: `scale(${db})`, transformOrigin: '1280px 300px'}}>
					<DbTable x={812} y={110} title="members" size={34} rowH={70} cols={[{name: 'member_no', w: 202}, {name: 'full_name', w: 260}, {name: 'village', w: 202}, {name: 'joined', w: 222}]} rows={MEMBERS} rowLit={lit} />
				</div>
				<At x={410} y={525} o={appear(f, T(0.24))}><Chip size={46} bg={topic.soft}>one short line each</Chip></At>
				<At x={1255} y={525} s={pop(f, fps, T(0.68))}><Chip size={46} bg="#E3ECF7" color={BLUE}>the database: the same</Chip></At>
			</Stage>
		);
	}
	if (beat === 1) {
		const ground = 500;
		const glue = T(0.74);
		const n = (i: number) => pop(f, fps, T(0.5) + i * 4);
		const flown = (i: number) => kf(f, [[glue + 12 + i * 5, 0], [glue + 32 + i * 5, 1]]);
		const total = Array.from({length: 10}).reduce<number>((a, _, i) => a + (flown(i) > 0.98 ? 1 : 0), 0);
		const thick = 40 + total * 25;
		return (
			<Stage>
				<div style={{position: 'absolute', left: 0, right: 0, top: ground, height: 10, borderRadius: 5, background: colors.line}} />
				<At x={190} y={ground - 60} s={pop(f, fps, 4)}><div style={{width: 260, height: 8, background: '#FFFDF5', border: '3px solid #A89F8A', marginTop: 104}} /></At>
				<At x={190} y={ground - 40} o={appear(f, 8)}><div style={{fontFamily: HAND, fontSize: 40, color: '#27408B', whiteSpace: 'nowrap'}}>M004 Peter Phiri</div></At>
				<At x={190} y={ground + 55} o={appear(f, 8)}><div style={{fontSize: 42, fontWeight: 800, whiteSpace: 'nowrap'}}>1 register line</div></At>

				<At x={590} y={ground - 45} s={pop(f, fps, T(0.26))}><Bundle /></At>
				<At x={590} y={ground - 200} s={pop(f, fps, T(0.08))}><PhotoFile w={190} /></At>
				<At x={590} y={ground + 55} s={pop(f, fps, T(0.08))}><div style={{fontSize: 42, fontWeight: 800, whiteSpace: 'nowrap'}}>1 photo</div></At>

				{Array.from({length: 10}).map((_, i) => {
					const p = flown(9 - i);
					const s = n(i);
					const home = {x: 1000, y: ground - 21 - i * 41};
					return (
						<At key={i} x={interpolate(p, [0, 1], [home.x, 1440])} y={interpolate(p, [0, 1], [home.y - (1 - s) * 200, ground - 60 - (9 - i) * 25]) - Math.sin(p * Math.PI) * 70} o={Math.min(1, s * 2) * (p > 0.98 ? 0 : 1)} z={5}>
							<Bundle t={40} />
						</At>
					);
				})}
				<At x={1000} y={ground + 55} s={pop(f, fps, T(0.46))}><div style={{fontSize: 42, fontWeight: 800, whiteSpace: 'nowrap'}}>1 short video = <span style={{color: BLUE}}>10</span> bundles</div></At>
				<At x={800} y={ground - 90} s={pop(f, fps, T(0.44))}><div style={{fontSize: 130}}>🎬</div></At>

				<At x={1450} y={ground - (thick + 44) / 2} s={pop(f, fps, glue - 8)} z={6}><SideBook w={360} t={thick} photos={Math.floor(total / 2)} /></At>
				<At x={1450} y={ground + 55} s={pop(f, fps, glue - 8)}><div style={{fontSize: 42, fontWeight: 800, color: colors.bad, whiteSpace: 'nowrap'}}>glue it all in?</div></At>
			</Stage>
		);
	}
	const torn = kf(f, [[T(0.74), 0], [T(0.84), 1]]);
	const shake = f > T(0.7) && f < T(0.76) ? Math.sin(f * 2) * 8 : 0;
	const half = (side: number) => (
		<At x={350 + side * torn * 75 + shake} y={350} r={side * torn * 11}>
			<div style={{clipPath: side < 0 ? 'polygon(-40% -20%, 50% -20%, 44% 15%, 54% 35%, 45% 60%, 53% 80%, 48% 120%, -40% 120%)' : 'polygon(140% -20%, 50% -20%, 44% 15%, 54% 35%, 45% 60%, 53% 80%, 48% 120%, 140% 120%)'}}>
				<SideBook w={420} t={360} photos={8} />
			</div>
		</At>
	);
	const card = (i: number, at: number, icon: React.ReactNode, big: string, small: React.ReactNode) => {
		const s = pop(f, fps, T(at));
		return (
			<At x={1215} y={110 + i * 208} s={s}>
				<div style={{width: 940, height: 184, boxSizing: 'border-box', background: 'white', border: `5px solid ${colors.bad}`, borderRadius: 28, display: 'flex', alignItems: 'center', gap: 30, padding: '0 30px', position: 'relative'}}>
					<div style={{width: 150, display: 'flex', justifyContent: 'center', fontSize: 110, flexShrink: 0}}>{icon}</div>
					<div>
						<div style={{fontSize: 56, fontWeight: 800}}>{big}</div>
						<div style={{fontSize: 38, color: colors.muted, fontWeight: 600}}>{small}</div>
					</div>
					<Mark x={860} y={88} ok={false} size={90} s={pop(f, fps, T(at) + 10)} />
				</div>
			</At>
		);
	};
	const word = (t: string, at: number) => <span style={{color: f > T(at) ? colors.ink : '#C9C2B2', fontWeight: 800}}>{t}</span>;
	return (
		<Stage>
			<div style={{position: 'absolute', left: 60, width: 600, top: 566, height: 10, borderRadius: 5, background: colors.line}} />
			{half(-1)}
			{half(1)}
			{card(0, 0.04, (
				<svg width={130} height={130} viewBox="0 0 100 100">
					<circle cx={50} cy={22} r={13} fill="none" stroke="#3B4246" strokeWidth={9} />
					<path d="M28 36 H72 L92 94 H8 Z" fill="#3B4246" />
					<text x={50} y={78} textAnchor="middle" fontSize={27} fontWeight={800} fill="white">KG</text>
				</svg>
			), 'Too heavy', 'to carry')}
			{card(1, 0.24, <span style={{display: 'inline-block', transform: `translateX(${kf(f, [[T(0.24), 30], [T(0.7), -14]])}px)`}}>🐌</span>, 'Slow', <>{word('to open', 0.27)} · {word('to search', 0.36)} · {word('to copy', 0.47)}</>)}
			{card(2, 0.7, <div style={{position: 'relative', width: 130, height: 130}}>{[-1, 1].map((d) => <div key={d} style={{position: 'absolute', left: 0, transform: `translateX(${d * torn * 14}px) rotate(${d * torn * 12}deg)`, clipPath: d < 0 ? 'polygon(-20% -20%,55% -20%,45% 40%,55% 70%,45% 120%,-20% 120%)' : 'polygon(120% -20%,55% -20%,45% 40%,55% 70%,45% 120%,120% 120%)', lineHeight: 1.18}}>📕</div>)}</div>, 'One accident', 'names and photos lost together')}
		</Stage>
	);
};

const DB_COLS = [{name: 'member', w: 145}, {name: 'key', w: 662}];

/** Beats: 0 the store room, 1 the computer words, 2 the whole picture. */
export const StoreToBucket: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const T = beatClock(beats, beat);
	const R = 880; // left edge of the store / bucket
	const RW = 810;
	const book = (o: number, w3: number, lit: number) => (
		<RegisterBook x={0} y={20} title="Register" o={o} cols={[{name: 'Member', w: 170}, {name: 'Crop', w: 170}, {name: 'Date', w: 180}, {name: 'Label', w: 200}]} rows={[['M001', 'beans', '18 Dec', 'sack 40'], ['M002', 'maize', '20 Dec', 'sack 41'], ['M004', 'maize', '22 Dec', 'sack 42']]} rowO={(i) => (i < 2 ? 1 : w3)} rowLit={(i) => (i === 2 ? lit : 0)} />
	);
	if (beat === 0) {
		const p = glide(f, [
			[T(0.12), 380, 520],
			[T(0.26), 380, 340],
			[T(0.44), 380, 340],
			[T(0.62), R + 640, 500],
		]);
		const no = appear(f, T(0.32), 6) * (1 - appear(f, T(0.44), 6));
		const label = pop(f, fps, T(0.7));
		const write = kf(f, [[T(0.85), 0], [T(0.97), 1]]);
		return (
			<Stage>
				{book(1, write, appear(f, T(0.84)))}
				<StoreRoom x={R} y={0} w={RW} h={620} s={0.96 + 0.04 * appear(f, 0)}>
					<At x={170} y={500}><Sack label="40" /></At>
					<At x={400} y={500}><Sack label="41" /></At>
					<At x={285} y={325}><Sack w={150} label="39" /></At>
				</StoreRoom>
				<At x={p.x} y={p.y} s={pop(f, fps, T(0.06))} z={10}><Sack label={label > 0.05 ? '42' : undefined} lo={Math.min(1, label)} glow={label > 0.05 ? 1 - appear(f, T(0.84)) : 0} /></At>
				<Mark x={510} y={300} ok={false} s={no} />
				<FlowArrow a={[R + 560, 450]} b={[735, 345]} bend={90} p={kf(f, [[T(0.8), 0], [T(0.88), 1]])} />
				<At x={380} y={520} o={appear(f, T(0.86))}><Chip size={44} bg={topic.soft}>The register writes down the label</Chip></At>
			</Stage>
		);
	}
	const b1 = beat === 1;
	const toBucket = b1 ? kf(f, [[T(0.1), 0], [T(0.24), 1]]) : 1;
	const toFile = b1 ? kf(f, [[T(0.36), 0], [T(0.48), 1]]) : 1;
	const toKey = b1 ? pop(f, fps, T(0.7)) : 1;
	const toDb = b1 ? kf(f, [[T(0.84), 0], [T(0.92), 1]]) : 1;
	const send = b1 ? 0 : kf(f, [[T(0.74), 0], [T(0.86), 1]]);
	const back = b1 ? 0 : kf(f, [[T(0.86), 0], [T(0.97), 1]]);
	const link = b1 ? 0 : kf(f, [[T(0.4), 0], [T(0.54), 1]]);
	const mainX = R + RW / 2;
	const small = (label: string, kind: Crop, x0: number, x1: number) => (
		<At x={interpolate(toFile, [0, 1], [x0, x1])} y={interpolate(toFile, [0, 1], [500, 232])} s={interpolate(toFile, [0, 1], [1, 0.8])} o={1 - 0.45 * toFile}>
			{toFile < 0.5 ? <Sack label={label} /> : <PhotoFile w={190} kind={kind} />}
		</At>
	);
	const pairs: [string, string, number][] = [
		['store room', 'bucket', 0.16],
		['sack', 'object', 0.42],
		['label', 'key', 0.72],
		['register', 'database', 0.9],
	];
	return (
		<Stage>
			{b1 ? book(1 - toDb, 1, 0) : null}
			<DbTable x={0} y={60} o={toDb} title="database" size={34} rowH={72} cols={DB_COLS} rows={[['M001', 'farmers/M001/2026-12-18-beans.jpg'], ['M002', 'farmers/M002/2026-12-20-maize.jpg'], ['M004', PETER_KEY]]} rowLit={(i) => (i === 2 ? (b1 ? 0 : appear(f, T(0.08))) : 0)} />
			<StoreRoom x={R} y={0} w={RW} h={620} o={1 - toBucket} s={1 - toBucket * 0.1}>
				<At x={285} y={325}><Sack w={150} label="39" /></At>
			</StoreRoom>
			<Bucket x={R} y={20} w={RW} h={600} o={toBucket} s={0.9 + toBucket * 0.1} name="bucket" size={44} glow={b1 ? 0 : appear(f, T(0.38)) * (1 - appear(f, T(0.62)))} />
			{small('40', 'beans', R + 170, R + 190)}
			{small('41', 'maize', R + 400, R + RW - 190)}
			<At x={interpolate(toFile, [0, 1], [R + 640, mainX])} y={interpolate(toFile, [0, 1], [500, 385])} z={4}>
				{toFile < 0.5 ? (
					<Sack label="42" />
				) : (
					<div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${0.6 + toFile * 0.4})`}}>
						<PhotoFile w={280} glow={send > 0.95 && back < 1 ? 1 : 0} />
						<div style={{marginTop: -8, position: 'relative', height: 60}}>
							{toKey < 0.1 ? <KeyTag text="42" /> : <div style={{transform: `scale(${toKey})`}}><KeyTag text={PETER_KEY} size={34} glow={b1 && f > T(0.7) && f < T(0.86) ? 1 : 0} /></div>}
						</div>
					</div>
				)}
			</At>
			{b1
				? pairs.map(([a, b, at], i) => (
						<At key={a} x={207 + (i % 2) * 420} y={470 + Math.floor(i / 2) * 100} s={pop(f, fps, T(at))}>
							<div style={{width: 408, boxSizing: 'border-box', background: 'white', border: `4px solid ${topic.accent}`, borderRadius: 20, textAlign: 'center', fontSize: 36, fontWeight: 700, padding: '10px 0', whiteSpace: 'nowrap'}}>
								{a} → <span style={{color: topic.accent, fontWeight: 800}}>{b}</span>
							</div>
						</At>
					))
				: null}
			{!b1 ? (
				<>
					<At x={560} y={76} s={pop(f, fps, T(0.12))}><Chip size={44} bg="#E3ECF7" color={BLUE}>keeps the key</Chip></At>
					<At x={mainX} y={120} s={pop(f, fps, T(0.4))} z={25}><Chip size={44} bg={topic.accent} color="white">keeps the file</Chip></At>
					<FlowArrow a={[815, 335]} b={[R + 255, 330]} bend={50} p={link} />
					<At x={860} y={222} o={link * (1 - send)} z={21}><Chip size={40} bg={topic.accent} color="white">key</Chip></At>
					<At x={interpolate(send, [0, 1], [480, mainX])} y={interpolate(send, [0, 1], [303, 505]) - Math.sin(send * Math.PI) * 60} o={send > 0 && send < 1 ? 1 : 0} z={30}><KeyTag text={PETER_KEY} glow={1} /></At>
					<At x={interpolate(back, [0, 1], [mainX, 400])} y={interpolate(back, [0, 1], [350, 520])} s={0.7 + back * 0.35} o={back > 0 ? 1 : 0} z={31}><PhotoFile w={270} glow={back} /></At>
				</>
			) : null}
		</Stage>
	);
};

/** Try-it picture: hints drift past. */
export const HeavyDrift: Visual = ({beatFrame: f}) => {
	const items = ['📷', '🎬', 'PDF', 'voice', '📷', '🎬', 'PDF', 'voice'];
	const span = 1240;
	return (
		<div style={{position: 'relative', width: '100%', height: 260, overflow: 'hidden', maskImage: 'linear-gradient(90deg, transparent, black 90px, black calc(100% - 90px), transparent)'}}>
			{items.slice(0, 4).map((it, i) => {
				const x = (((i * span) / 4 + f * 1.6) % span) - 120;
				return (
					<div key={i} style={{position: 'absolute', left: x, top: 40 + Math.sin(f / 22 + i * 1.7) * 20, width: 190, height: 180, borderRadius: 30, background: 'white', border: '4px solid #A63D57', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 110}}>
						{it === 'PDF' ? (
							<div style={{width: 104, height: 134, border: '5px solid #5B6660', borderRadius: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10}}>
								<div style={{fontSize: 40, fontWeight: 800, color: colors.bad, lineHeight: 1}}>PDF</div>
								{[60, 60, 40].map((w, j) => <div key={j} style={{width: w, height: 6, background: '#C9C2B2'}} />)}
							</div>
						) : it === 'voice' ? (
							<div style={{display: 'flex', gap: 8, alignItems: 'center'}}>
								{Array.from({length: 9}).map((_, j) => <div key={j} style={{width: 9, borderRadius: 5, background: colors.good, height: 24 + Math.abs(Math.sin(f / 6 + j * 1.3)) * 80}} />)}
							</div>
						) : it}
					</div>
				);
			})}
		</div>
	);
};

/** Quiz picture: photo → database? bucket? After the reveal each thing goes home. */
export const WhatIsKept: Visual = ({beatFrame: f, beats, share = 0.6}) => {
	const {fps} = useVideoConfig();
	const r = quizReveal(beats[0].dur, share as number);
	const p = kf(f, [[r, 0], [r + 26, 1]]);
	return (
		<div style={{position: 'relative', width: 1500, height: 240, margin: '0 auto'}}>
			<div style={{position: 'absolute', left: 0, top: 20, width: 740, height: 200, boxSizing: 'border-box', border: `5px solid ${BLUE}`, borderRadius: 24, background: 'white'}}>
				<div style={{fontSize: 40, fontWeight: 800, color: BLUE, textAlign: 'center', paddingTop: 12}}>🗄️ Database</div>
				<At x={365} y={135} s={1 - p}><div style={{fontSize: 90, fontWeight: 900, color: BLUE, transform: `scale(${1 + Math.sin(f / 8) * 0.08})`}}>?</div></At>
				<At x={365} y={100} o={p}><div style={{fontSize: 36, fontWeight: 700, whiteSpace: 'nowrap', marginTop: -10}}>M004 · 2026-12-22</div></At>
				<At x={365} y={150} s={p > 0 ? pop(f, fps, r + 10) : 0}><KeyTag text={PETER_KEY} /></At>
			</div>
			<At x={interpolate(p, [0, 1], [890, 1290])} y={interpolate(p, [0, 1], [125, 105]) - Math.sin(p * Math.PI) * 60} s={pop(f, fps, 12)} z={3}><PhotoFile w={p > 0.5 ? 190 : 210} /></At>
			<Bucket x={1060} y={20} w={440} h={215} name="bucket" size={34} />
		</div>
	);
};

export const visuals = {BucketView, PhonePhoto, RegisterPhotos, StoreToBucket, HeavyDrift, WhatIsKept};
